import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  assertSafeBuildContents,
  collectFilesRecursive,
  createFtpClient,
  detectBuildDir,
  formatBytes,
  loadDeployEnv,
  validateDeployConfig,
} from './deploy-utils.mjs';

const PRESERVED_BACKEND_NAMES = new Set([
  'api',
  'backend',
  'server',
  'uploads',
  'index.php',
  '.htaccess',
  'web.config',
  'wp-json',
  'wp-content',
]);

// Explicit obsolete frontend placeholder files safe to prune from server root
const OBSOLETE_ROOT_FILES = new Set(['myindex.html', 'comingsoon.png']);

const STATIC_CACHE_WEB_CONFIG = `<?xml version="1.0" encoding="UTF-8"?>
<configuration>
  <system.webServer>
    <staticContent>
      <clientCache cacheControlMode="UseMaxAge" cacheControlMaxAge="30.00:00:00" />
    </staticContent>
  </system.webServer>
</configuration>
`;

async function pruneStaleSubdir(client, remoteSubdir, expectedFilesSet) {
  try {
    const entries = await client.list(remoteSubdir);
    let removed = 0;
    for (const entry of entries) {
      if (!entry.isDirectory && !expectedFilesSet.has(entry.name)) {
        await client.cd(remoteSubdir);
        await client.remove(entry.name);
        removed += 1;
      }
    }
    return removed;
  } catch {
    return 0;
  }
}

async function fetchWithTimeout(url, timeoutMs = 15000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
    });
    const buf = await res.arrayBuffer();
    return {
      status: res.status,
      contentType: res.headers.get('content-type') || 'unknown',
      cacheStatus: res.headers.get('cf-cache-status') || '',
      cacheControl: res.headers.get('cache-control') || '',
      bytes: buf.byteLength,
    };
  } finally {
    clearTimeout(timer);
  }
}

async function prewarmEdgeCache(liveSiteUrl, relPaths) {
  const base = liveSiteUrl.replace(/\/+$/, '');
  const targets = relPaths.filter((p) => p !== 'web.config' && !p.endsWith('/web.config'));
  let warmed = 0;
  let failed = 0;
  let cursor = 0;
  const concurrency = 2;

  async function worker() {
    while (cursor < targets.length) {
      const idx = cursor;
      cursor += 1;
      const rel = targets[idx];
      const url = `${base}/${rel === 'index.html' ? '' : rel}`;
      let ok = false;
      for (let attempt = 0; attempt < 3; attempt += 1) {
        try {
          const info = await fetchWithTimeout(url, 22000);
          if (info.status === 200 && info.bytes > 0) {
            ok = true;
            break;
          }
        } catch {
          // Retry politely if throttled origin times out on cold fetch
        }
        await new Promise((r) => setTimeout(r, 800 * (attempt + 1)));
      }
      if (ok) warmed += 1;
      else failed += 1;
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  return { warmed, failed, total: targets.length };
}

async function verifyLiveSite(liveSiteUrl) {
  const info = await fetchWithTimeout(liveSiteUrl, 15000);
  console.log(`\n🌐 Live Site Check: GET ${liveSiteUrl} -> HTTP ${info.status} (${info.contentType})`);
  if (info.status !== 200) {
    throw new Error(`Expected HTTP 200 from ${liveSiteUrl}, got ${info.status}`);
  }
}

async function run() {
  const dryRun = process.argv.includes('--dry-run');
  const buildDir = detectBuildDir(process.cwd());

  if (!buildDir) {
    throw new Error(
      'No compiled build folder found (checked dist/, build/, out/). Run npm run build first.'
    );
  }

  const files = collectFilesRecursive(buildDir.absPath);
  if (files.length === 0) {
    throw new Error(`Compiled folder "${buildDir.name}/" is empty. Aborting.`);
  }

  // Strictly reject .env*, .git/, node_modules/, src/, package*.json inside output
  assertSafeBuildContents(buildDir.absPath, files);

  const totalBytes = files.reduce((sum, f) => sum + f.size, 0);
  const { loadedFrom, env } = loadDeployEnv();
  const config = validateDeployConfig(env, { requireFtp: !dryRun });

  console.log('=== OVNTA Safe Compiled-Only Deploy ===');
  console.log(`Mode: ${dryRun ? 'DRY RUN (no FTP upload)' : 'LIVE FTP UPLOAD'}`);
  console.log(`Compiled folder: ${buildDir.name}/ (${files.length} files, ${formatBytes(totalBytes)})`);
  if (loadedFrom) console.log(`Config source: ${path.basename(loadedFrom)}`);

  if (dryRun) {
    console.log(
      `Target: ${config.host || 'host2.dnswind.com'} -> ${config.remoteDir} (existing backend dirs preserved)\n`
    );
    files.forEach((file, idx) => {
      console.log(
        `   ${String(idx + 1).padStart(3, ' ')}. ${file.relPath} (${formatBytes(file.size)})`
      );
    });
    console.log(
      `\nDry-run summary: ${files.length} compiled files (${formatBytes(totalBytes)}) verified safe for upload.`
    );
    return;
  }

  let client;
  let uploadedCount = 0;
  let uploadedBytes = 0;
  let prunedCount = 0;
  const failed = [];
  const preservedEntries = [];

  const tmpCacheCfg = path.join(os.tmpdir(), 'ovnta-static-cache.web.config');
  fs.writeFileSync(tmpCacheCfg, STATIC_CACHE_WEB_CONFIG, 'utf8');

  try {
    client = await createFtpClient(config);
    await client.ensureDir(config.remoteDir);

    const existingRemote = await client.list(config.remoteDir);
    for (const entry of existingRemote) {
      if (PRESERVED_BACKEND_NAMES.has(entry.name.toLowerCase())) {
        preservedEntries.push(entry.name);
      }
      if (!entry.isDirectory && OBSOLETE_ROOT_FILES.has(entry.name.toLowerCase())) {
        await client.cd(config.remoteDir);
        await client.remove(entry.name);
        prunedCount += 1;
        console.log(`Removed obsolete placeholder file: ${entry.name}`);
      }
    }

    // Group files by relative directory so we only ensureDir/cd once per folder cleanly
    const filesByDir = new Map();
    for (const file of files) {
      const relDir = path.posix.dirname(file.relPath);
      if (!filesByDir.has(relDir)) filesByDir.set(relDir, []);
      filesByDir.get(relDir).push(file);
    }

    for (const [relDir, dirFiles] of filesByDir.entries()) {
      await client.cd(config.remoteDir);
      if (relDir !== '.') {
        await client.ensureDir(relDir);
      }
      for (const file of dirFiles) {
        const fileName = path.posix.basename(file.relPath);
        try {
          await client.uploadFrom(file.absPath, fileName);
          uploadedCount += 1;
          uploadedBytes += file.size;
        } catch (err) {
          failed.push({
            file: file.relPath,
            error: err instanceof Error ? err.message : String(err),
          });
        }
      }
    }

    // Remove orphaned stale hashed bundles & unused images inside assets/ and images/
    const expectedAssets = new Set(
      files.filter((f) => f.relPath.startsWith('assets/')).map((f) => path.posix.basename(f.relPath))
    );
    const expectedImages = new Set(
      files.filter((f) => f.relPath.startsWith('images/')).map((f) => path.posix.basename(f.relPath))
    );

    // Try enabling 30-day IIS static caching ONLY inside assets/ and images/ subdirs
    let subCacheAllowed = false;
    try {
      await client.cd(path.posix.join(config.remoteDir, 'images'));
      await client.uploadFrom(tmpCacheCfg, 'web.config');
      const probe = await fetchWithTimeout(`${config.liveSiteUrl.replace(/\/+$/, '')}/images/logo-header.webp`, 15000);
      if (probe.status === 200) {
        subCacheAllowed = true;
        await client.cd(path.posix.join(config.remoteDir, 'assets'));
        await client.uploadFrom(tmpCacheCfg, 'web.config');
        expectedAssets.add('web.config');
        expectedImages.add('web.config');
        console.log(`Enabled 30-day IIS/CDN static cache (${probe.cacheControl || 'active'}) for assets/ and images/.`);
      } else {
        await client.cd(path.posix.join(config.remoteDir, 'images'));
        await client.remove('web.config');
      }
    } catch {
      try {
        await client.cd(path.posix.join(config.remoteDir, 'images'));
        await client.remove('web.config');
      } catch {
        // Ignore rollback cleanup errors
      }
      if (!subCacheAllowed) {
        console.log('ℹ️  Host locks <staticContent> in web.config; using Cloudflare default cache TTL.');
      }
    }

    prunedCount += await pruneStaleSubdir(client, path.posix.join(config.remoteDir, 'assets'), expectedAssets);
    prunedCount += await pruneStaleSubdir(client, path.posix.join(config.remoteDir, 'images'), expectedImages);
  } finally {
    client?.close();
    if (fs.existsSync(tmpCacheCfg)) fs.unlinkSync(tmpCacheCfg);
  }

  console.log('\n=== Upload Summary ===');
  console.log(`Target: ${config.host}:${config.remoteDir}`);
  console.log(`Uploaded: ${uploadedCount}/${files.length} files (${formatBytes(uploadedBytes)})`);
  if (prunedCount > 0) {
    console.log(`Cleaned stale/obsolete files on server: ${prunedCount}`);
  }
  if (preservedEntries.length > 0) {
    console.log(`Preserved existing backend/server items: ${preservedEntries.join(', ')}`);
  }

  if (failed.length > 0) {
    console.error(`Failed uploads (${failed.length}):`);
    for (const f of failed) {
      console.error(`   - ${f.file}: ${f.error}`);
    }
    process.exit(1);
  }

  await verifyLiveSite(config.liveSiteUrl);

  console.log('🔥 Pre-warming Cloudflare Edge cache for all static bundles & images...');
  const warmStats = await prewarmEdgeCache(
    config.liveSiteUrl,
    files.map((f) => f.relPath)
  );
  console.log(`✅ Pre-warm complete: ${warmStats.warmed}/${warmStats.total} URLs cached cleanly (failed: ${warmStats.failed}).`);
  console.log('Deployment completed safely.');
  process.exit(0);
}

run().catch((err) => {
  console.error(`\n[deploy] Aborted: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
});
