import fs from 'node:fs';
import path from 'node:path';
import { Client } from 'basic-ftp';

const SENSITIVE_TOP_LEVEL = new Set([
  'package.json',
  'package-lock.json',
  '.gitignore',
]);

const FORBIDDEN_SEGMENTS = new Set([
  '.git',
  'node_modules',
  'src',
  'admin',
  'ovanta_backend',
]);

/**
 * Parses KEY=VALUE lines safely without shell expansion, preserving special characters.
 */
function parseEnvFile(content) {
  const result = {};
  const lines = content.split(/\r?\n/);
  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    let val = trimmed.slice(eqIndex + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    result[key] = val;
  }
  return result;
}

/**
 * Loads deploy variables from `.env.deploy` (cwd first, then parent directory),
 * allowing explicit `process.env` overrides without ever hardcoding credentials.
 */
export function loadDeployEnv(cwd = process.cwd()) {
  const candidates = [
    path.join(cwd, '.env.deploy'),
    path.join(cwd, '..', '.env.deploy'),
  ];
  let loadedFrom = null;
  let fileVars = {};

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      fileVars = parseEnvFile(fs.readFileSync(candidate, 'utf8'));
      loadedFrom = candidate;
      break;
    }
  }

  return {
    loadedFrom,
    env: {
      ...fileVars,
      ...process.env,
    },
  };
}

export function validateDeployConfig(env, { requireFtp = true } = {}) {
  const host = String(env.FTP_HOST || '').trim();
  const user = String(env.FTP_USER || '').trim();
  const password = String(env.FTP_PASSWORD || '').trim();
  const port = Number(env.FTP_PORT || 21);
  const secureRaw = String(env.FTP_SECURE || 'false').trim().toLowerCase();
  const secure =
    secureRaw === 'true' ? true : secureRaw === 'implicit' ? 'implicit' : false;
  const remoteDir = path.posix.normalize(
    String(env.FTP_REMOTE_DIR || '/httpdocs').trim() || '/httpdocs'
  );
  const liveSiteUrl = String(env.LIVE_SITE_URL || '')
    .trim()
    .replace(/\/+$/, '');
  const apiBaseUrl = String(env.API_BASE_URL || '')
    .trim()
    .replace(/\/+$/, '');

  const missing = [];
  if (requireFtp) {
    if (!host || host.includes('YOUR_')) missing.push('FTP_HOST');
    if (!user || user.includes('YOUR_')) missing.push('FTP_USER');
    if (!password || password.includes('YOUR_')) missing.push('FTP_PASSWORD');
    if (!remoteDir) missing.push('FTP_REMOTE_DIR');
  }
  if (!liveSiteUrl) missing.push('LIVE_SITE_URL');

  if (missing.length > 0) {
    throw new Error(
      `Missing or placeholder deploy configuration in .env.deploy: ${missing.join(', ')}.\n` +
        'Create ovanta_frontend/.env.deploy from .env.deploy.example with valid credentials.'
    );
  }

  return {
    host,
    user,
    password,
    port: Number.isFinite(port) && port > 0 ? port : 21,
    secure,
    remoteDir: remoteDir.startsWith('/') ? remoteDir : `/${remoteDir}`,
    liveSiteUrl,
    apiBaseUrl,
  };
}

export async function createFtpClient(config) {
  const client = new Client(20000);
  client.ftp.verbose = false;
  await client.access({
    host: config.host,
    port: config.port,
    user: config.user,
    password: config.password,
    secure: config.secure,
  });
  return client;
}

export function detectBuildDir(rootDir = process.cwd()) {
  for (const dirName of ['dist', 'build', 'out']) {
    const abs = path.join(rootDir, dirName);
    if (fs.existsSync(abs) && fs.statSync(abs).isDirectory()) {
      return { name: dirName, absPath: abs };
    }
  }
  return null;
}

export function collectFilesRecursive(baseDir, currentDir = baseDir) {
  const out = [];
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));

  for (const entry of entries) {
    const absPath = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      out.push(...collectFilesRecursive(baseDir, absPath));
    } else if (entry.isFile()) {
      const relPath = path.relative(baseDir, absPath).split(path.sep).join('/');
      const size = fs.statSync(absPath).size;
      out.push({ absPath, relPath, size });
    }
  }
  return out;
}

export function assertSafeBuildContents(buildDirAbs, files) {
  if (!fs.existsSync(buildDirAbs)) {
    throw new Error(`Build directory not found: ${buildDirAbs}`);
  }

  // Check all directories/files directly so even empty forbidden folders trigger abort
  const walkAllNames = (dir) => {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const abs = path.join(dir, entry.name);
      const rel = path.relative(buildDirAbs, abs).split(path.sep).join('/');
      const lower = entry.name.toLowerCase();

      if (lower.startsWith('.env')) {
        throw new Error(`Safety abort: forbidden environment file in build output: ${rel}`);
      }
      if (FORBIDDEN_SEGMENTS.has(lower)) {
        throw new Error(`Safety abort: forbidden directory/segment in build output: ${rel}`);
      }
      if (entry.isFile() && SENSITIVE_TOP_LEVEL.has(lower) && !rel.includes('/')) {
        throw new Error(`Safety abort: forbidden project metadata file in build output: ${rel}`);
      }
      if (entry.isDirectory()) {
        walkAllNames(abs);
      }
    }
  };

  walkAllNames(buildDirAbs);

  for (const file of files) {
    const segments = file.relPath.split('/');
    for (const seg of segments) {
      const low = seg.toLowerCase();
      if (low.startsWith('.env') || FORBIDDEN_SEGMENTS.has(low)) {
        throw new Error(`Safety abort: unsafe file path queued for upload: ${file.relPath}`);
      }
    }
  }
}

export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
