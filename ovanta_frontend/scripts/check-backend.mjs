import fs from 'node:fs';
import path from 'node:path';
import {
  createFtpClient,
  formatBytes,
  loadDeployEnv,
  validateDeployConfig,
} from './deploy-utils.mjs';

const BACKEND_INDICATOR_NAMES = new Set([
  'api',
  'backend',
  'server',
  'app',
  'node',
  'python',
  'wp-json',
  'wp-content',
  'wp-admin',
  'wp-includes',
  'index.php',
  'app.js',
  'server.js',
  'index.js',
  'main.py',
  'wsgi.py',
  'passenger_wsgi.py',
  '.htaccess',
  'web.config',
  'package.json',
  'composer.json',
  'requirements.txt',
  'cgi-bin',
]);

const PROBE_PATHS = ['/api', '/api/health', '/health', '/backend', '/api/v1'];

function classifyContentType(ct) {
  const low = String(ct || '').toLowerCase();
  if (!low) return 'None';
  if (low.includes('application/json') || low.includes('+json')) return `JSON (${ct})`;
  if (low.includes('text/html')) return `HTML (${ct})`;
  if (low.includes('text/plain')) return `Text (${ct})`;
  return ct;
}

async function probeEndpoint(url, { method = 'GET', origin }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const headers = {
      Accept: 'application/json, text/plain, */*',
    };
    if (origin) headers.Origin = origin;
    if (method === 'OPTIONS' && origin) {
      headers['Access-Control-Request-Method'] = 'GET';
      headers['Access-Control-Request-Headers'] = 'content-type,authorization';
    }
    const res = await fetch(url, {
      method,
      headers,
      redirect: 'manual',
      signal: controller.signal,
    });
    return {
      ok: true,
      status: res.status,
      contentType: res.headers.get('content-type') || '',
      acao: res.headers.get('access-control-allow-origin') || '',
      acam: res.headers.get('access-control-allow-methods') || '',
      location: res.headers.get('location') || '',
    };
  } catch (err) {
    return {
      ok: false,
      status: 'ERR',
      error: err instanceof Error ? err.message : String(err),
      contentType: '',
      acao: '',
      acam: '',
      location: '',
    };
  } finally {
    clearTimeout(timer);
  }
}

function listSrcFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listSrcFiles(abs));
    } else if (/\.(ts|tsx|js|jsx)$/i.test(entry.name)) {
      results.push(abs);
    }
  }
  return results;
}

function scanLocalEndpoints(srcDir) {
  const files = listSrcFiles(srcDir);
  const endpoints = new Map();
  let detectedApiBase = '/api';

  for (const abs of files) {
    const rel = path.relative(process.cwd(), abs).split(path.sep).join('/');
    const text = fs.readFileSync(abs, 'utf8');

    const baseMatch = text.match(
      /VITE_API_BASE[\s\S]{0,80}?\|\|\s*['"`]([^'"`]+)['"`]/
    );
    if (baseMatch) {
      detectedApiBase = baseMatch[1].replace(/\/+$/, '');
    }

    // 1. Detect apiFetch('/...') wrapper calls
    const apiFetchRe = /apiFetch(?:<[^>]*>)?\(\s*['"`]([^'"`]+)['"`]([\s\S]{0,160}?)\)/g;
    let m;
    while ((m = apiFetchRe.exec(text)) !== null) {
      const rawPath = m[1];
      const optsSnippet = m[2] || '';
      const methodMatch = optsSnippet.match(/method:\s*['"`](GET|POST|PUT|PATCH|DELETE)['"`]/i);
      const method = methodMatch ? methodMatch[1].toUpperCase() : 'GET';
      const fullPath = rawPath.startsWith('http')
        ? rawPath
        : `${detectedApiBase}${rawPath.startsWith('/') ? rawPath : `/${rawPath}`}`;
      const key = `${method} ${fullPath}`;
      if (!endpoints.has(key)) {
        endpoints.set(key, { method, endpoint: fullPath, source: rel });
      }
    }

    // 2. Detect direct fetch('/api/...') or full https:// URLs containing /api
    const fetchRe = /fetch\(\s*['"`]((?:https?:\/\/[^'"`]+|\/api[^'"`]*))['"`]([\s\S]{0,160}?)\)/g;
    while ((m = fetchRe.exec(text)) !== null) {
      const urlOrPath = m[1];
      const optsSnippet = m[2] || '';
      const methodMatch = optsSnippet.match(/method:\s*['"`](GET|POST|PUT|PATCH|DELETE)['"`]/i);
      const method = methodMatch ? methodMatch[1].toUpperCase() : 'GET';
      const key = `${method} ${urlOrPath}`;
      if (!endpoints.has(key)) {
        endpoints.set(key, { method, endpoint: urlOrPath, source: rel });
      }
    }
  }

  return {
    detectedApiBase,
    endpoints: Array.from(endpoints.values()),
  };
}

function printFtpEntries(label, entries) {
  console.log(`\n📂 ${label} (${entries.length} entries):`);
  if (entries.length === 0) {
    console.log('   (empty)');
    return;
  }
  for (const item of entries) {
    const kind = item.isDirectory ? '[DIR] ' : '[FILE]';
    const size = item.isDirectory ? '' : ` (${formatBytes(item.size || 0)})`;
    const indicator = BACKEND_INDICATOR_NAMES.has(item.name.toLowerCase())
      ? '  <-- backend/server indicator'
      : '';
    console.log(`   ${kind} ${item.name}${size}${indicator}`);
  }
}

async function run() {
  const { loadedFrom, env } = loadDeployEnv();
  console.log('=== OVNTA Plesk Server & Backend Integration Check (Read-Only) ===');
  console.log(
    `Config source: ${loadedFrom ? path.basename(loadedFrom) : 'process.env'}`
  );

  const config = validateDeployConfig(env, { requireFtp: true });
  console.log(`FTP Host: ${config.host}:${config.port} (secure=${config.secure})`);
  console.log(`Remote Dir: ${config.remoteDir}`);
  console.log(`Live Site: ${config.liveSiteUrl}`);
  if (config.apiBaseUrl) console.log(`Explicit API_BASE_URL: ${config.apiBaseUrl}`);

  // Part 1A: Read-only FTP inspection
  let client;
  let ftpFailedError = null;
  const detectedIndicators = [];
  try {
    client = await createFtpClient(config);
    console.log('\n[1/3] FTP Connection OK (read-only listing)');

    const httpdocsEntries = await client.list(config.remoteDir);
    printFtpEntries(`Remote ${config.remoteDir}`, httpdocsEntries);
    for (const item of httpdocsEntries) {
      if (BACKEND_INDICATOR_NAMES.has(item.name.toLowerCase())) {
        detectedIndicators.push(`${config.remoteDir}/${item.name}`);
      }
      if (/^(index\.php|default\.aspx|default\.asp|index\.aspx)$/i.test(item.name)) {
        console.log(
          `\n⚠️  Default Document Note: Found "${item.name}" in ${config.remoteDir}. Ensure Plesk prioritizes index.html or archive ${item.name} if the old site still loads at /.`
        );
      }
    }

    const parentDir = path.posix.dirname(config.remoteDir);
    if (parentDir && parentDir !== config.remoteDir) {
      try {
        const parentEntries = await client.list(parentDir);
        printFtpEntries(`Domain Root (${parentDir})`, parentEntries);
        for (const item of parentEntries) {
          if (BACKEND_INDICATOR_NAMES.has(item.name.toLowerCase())) {
            detectedIndicators.push(`${parentDir === '/' ? '' : parentDir}/${item.name}`);
          }
        }
      } catch (err) {
        console.log(
          `\n📂 Domain Root (${parentDir}): not accessible above ${config.remoteDir} (${err instanceof Error ? err.message : String(err)})`
        );
      }
    }

    console.log('\n🔎 Backend Indicators Found on Server:');
    if (detectedIndicators.length === 0) {
      console.log('   None detected in top-level FTP directory listings.');
    } else {
      for (const hit of detectedIndicators) {
        console.log(`   - ${hit}`);
      }
    }
  } catch (err) {
    ftpFailedError = err instanceof Error ? err.message : String(err);
    console.error(`\n[1/3] FTP Listing Failed: ${ftpFailedError}`);
    console.error('      Continuing with HTTP & src/ endpoint checks...');
  } finally {
    client?.close();
  }

  // Part 1B: Read-only HTTP & CORS probes
  const targetBases = [config.liveSiteUrl];
  if (config.apiBaseUrl && config.apiBaseUrl !== config.liveSiteUrl) {
    targetBases.push(config.apiBaseUrl);
  }

  console.log('\n[2/3] Probing Common Backend Endpoints (Read-Only GET + OPTIONS)');
  for (const base of targetBases) {
    console.log(`\n🌐 Base URL: ${base}`);
    for (const p of PROBE_PATHS) {
      const targetUrl = `${base}${p}`;
      const getRes = await probeEndpoint(targetUrl, {
        method: 'GET',
        origin: config.liveSiteUrl,
      });
      const optRes = await probeEndpoint(targetUrl, {
        method: 'OPTIONS',
        origin: config.liveSiteUrl,
      });

      const ctLabel = getRes.ok ? classifyContentType(getRes.contentType) : getRes.error;
      const acao = optRes.acao || getRes.acao || '(none)';
      const acam = optRes.acam || getRes.acam || '(none)';
      const corsNote =
        base === config.liveSiteUrl
          ? 'same-origin (CORS not required unless external)'
          : acao === '*' || acao === config.liveSiteUrl
          ? 'CORS OK'
          : 'CORS header missing/restricted';

      console.log(
        `   GET ${p.padEnd(12)} -> ${String(getRes.status).padEnd(4)} | Type: ${ctLabel}`
      );
      console.log(
        `   OPT ${p.padEnd(12)} -> ${String(optRes.status).padEnd(4)} | ACAO: ${acao} | ACAM: ${acam} | ${corsNote}`
      );
    }
  }

  // Part 1C: Local src/ API scanner & comparison checklist
  const srcDir = path.join(process.cwd(), 'src');
  const { detectedApiBase, endpoints } = scanLocalEndpoints(srcDir);
  const comparisonBase = config.apiBaseUrl || config.liveSiteUrl;

  console.log(
    `\n[3/3] Frontend src/ API Integration Checklist (detected base: ${detectedApiBase}, probing against: ${comparisonBase})`
  );
  if (endpoints.length === 0) {
    console.log('   No API calls detected in src/.');
  } else {
    for (const ep of endpoints) {
      const url = ep.endpoint.startsWith('http')
        ? ep.endpoint
        : `${comparisonBase}${ep.endpoint}`;
      // Use GET for GET routes and read-only OPTIONS for POST/write routes so nothing mutates server data
      const probeMethod = ep.method === 'GET' ? 'GET' : 'OPTIONS';
      const res = await probeEndpoint(url, {
        method: probeMethod,
        origin: config.liveSiteUrl,
      });

      let verdict = 'MISSING / UNREACHABLE';
      if (res.ok) {
        const isJson = String(res.contentType).toLowerCase().includes('json');
        const isHtml = String(res.contentType).toLowerCase().includes('html');
        if (probeMethod === 'GET' && res.status === 200 && isJson) {
          verdict = 'READY (200 JSON)';
        } else if (probeMethod === 'OPTIONS' && res.status >= 200 && res.status < 300) {
          verdict = `PREFLIGHT OK (${res.status})`;
        } else if (res.status === 404) {
          verdict = 'MISSING (404 Not Found)';
        } else if (isHtml) {
          verdict = `SPA/HTML FALLBACK (${res.status} HTML, backend route likely missing)`;
        } else if (res.status === 401 || res.status === 403) {
          verdict = `PROTECTED / BLOCKED (${res.status})`;
        } else {
          verdict = `HTTP ${res.status} (${classifyContentType(res.contentType)})`;
        }
      }

      console.log(
        `   ${ep.method.padEnd(5)} ${ep.endpoint.padEnd(22)} | ${probeMethod} -> ${String(res.status).padEnd(4)} | ${verdict} | (${ep.source})`
      );
    }
  }

  console.log('\nDone (no server files modified).');
  process.exit(ftpFailedError ? 1 : 0);
}

run().catch((err) => {
  console.error(`\n[check:server] Failed: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
});
