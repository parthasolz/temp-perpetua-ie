// scripts/generate-pages-html.js
// Full prerender snapshots for crawlers that only read raw HTML.

const fs = require('fs');
const path = require('path');
const http = require('http');
const { execSync } = require('child_process');
const puppeteer = require('puppeteer');

const repoRoot = path.join(__dirname, '..');
const buildDir = path.join(repoRoot, 'build');
const buildIndexFile = path.join(buildDir, 'index.html');
const prerenderRoutesFile = path.join(repoRoot, 'public', 'prerender-routes.json');
const staticRoutesFile = path.join(__dirname, 'static-routes.json');
const PORT = Number(process.env.PRERENDER_PORT || 45731);
const CHANGED_ONLY = process.argv.includes('--changed') || process.env.PRERENDER_CHANGED_ONLY === '1';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
};

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizeSnapshotUrls(html, baseUrl) {
  const basePattern = new RegExp(escapeRegExp(baseUrl), 'g');
  const localhostPattern = new RegExp(`http://localhost:${PORT}`, 'g');
  return html
    .replace(basePattern, 'https://perpetua.ie')
    .replace(localhostPattern, 'https://perpetua.ie')
    .replace(/<html([^>]*?)\sclass="([^"]*?)"([^>]*)>/i, (match, pre, classes, post) => {
      const cleaned = classes
        .split(/\s+/)
        .filter(Boolean)
        .filter((name) => name !== 'app-ready' && name !== 'app-ready-fallback')
        .join(' ');

      if (cleaned) {
        return `<html${pre} class="${cleaned}"${post}>`;
      }

      return `<html${pre}${post}>`;
    })
    .replace(/class="([^"]*?)\bis-hidden\b([^"]*?)"\s+id="app-loading-overlay"/gi, (_match, before, after) => {
      const cleaned = `${before} ${after}`.replace(/\s+/g, ' ').trim();
      return cleaned
        ? `class="${cleaned}" id="app-loading-overlay"`
        : 'id="app-loading-overlay"';
    });
}

function loadRoutes() {
  const pick = (raw) => raw.filter(Boolean).filter((r) => r !== '*').filter((r) => !r.includes(':'));

  if (fs.existsSync(prerenderRoutesFile)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(prerenderRoutesFile, 'utf8'));
      if (Array.isArray(parsed)) {
        return [...new Set(pick(parsed))];
      }
    } catch (error) {
      console.warn('Could not parse public/prerender-routes.json:', error.message);
    }
  }

  if (fs.existsSync(staticRoutesFile)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(staticRoutesFile, 'utf8'));
      if (Array.isArray(parsed)) {
        const list = parsed.map((item) => (item && typeof item.path === 'string' ? item.path : null));
        return [...new Set(pick(list))];
      }
    } catch (error) {
      console.warn('Could not parse scripts/static-routes.json:', error.message);
    }
  }

  return ['/'];
}

function toPosix(value) {
  return value.replace(/\\/g, '/');
}

function safeExec(command) {
  try {
    return execSync(command, { cwd: repoRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return '';
  }
}

function getChangedFiles() {
  const unstaged = safeExec('git diff --name-only -- src scripts public');
  const staged = safeExec('git diff --cached --name-only -- src scripts public');
  const files = `${unstaged}\n${staged}`
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map(toPosix);
  return [...new Set(files)];
}

function resolveImportFile(importPath) {
  const full = path.resolve(path.join(repoRoot, 'src'), importPath);
  const candidates = [full, `${full}.js`, `${full}.jsx`];
  return candidates.find((candidate) => fs.existsSync(candidate)) || null;
}

function extractRouteComponentMap() {
  const appJsPath = path.join(repoRoot, 'src', 'App.js');
  if (!fs.existsSync(appJsPath)) {
    return new Map();
  }

  const source = fs.readFileSync(appJsPath, 'utf8');

  const importMap = new Map();
  const importRegex = /^import\s+([A-Za-z_$][\w$]*)\s+from\s+['"](.+?)['"];?$/gm;
  let importMatch;
  while ((importMatch = importRegex.exec(source)) !== null) {
    const [, symbol, importPath] = importMatch;
    if (!importPath.startsWith('.')) continue;
    const file = resolveImportFile(importPath);
    if (file) {
      importMap.set(symbol, toPosix(path.relative(repoRoot, file)));
    }
  }

  const routeToComponent = new Map();
  const routeRegex = /<Route\s+path=['"]([^'"]+)['"][\s\S]*?element=\{([\s\S]*?)\}\s*\/>/g;
  const wrapperComponents = new Set(['CorporateRouteGuard']);
  let routeMatch;

  while ((routeMatch = routeRegex.exec(source)) !== null) {
    const routePath = routeMatch[1];
    const elementExpr = routeMatch[2];

    if (routePath === '*' || routePath.includes(':')) continue;

    const componentTags = [...elementExpr.matchAll(/<([A-Z][A-Za-z0-9_]*)\b/g)]
      .map((m) => m[1])
      .filter((name) => !wrapperComponents.has(name));

    if (componentTags.length === 0) continue;

    const componentName = componentTags[0];
    const componentFile = importMap.get(componentName);
    if (!componentFile) continue;

    routeToComponent.set(routePath, componentFile);
  }

  return routeToComponent;
}

function routesForChangedFiles(allRoutes) {
  const changedFiles = getChangedFiles();

  if (changedFiles.length === 0) {
    return [];
  }

  // If core app shell or generic components changed, snapshot everything.
  const fullRenderSignals = [
    'src/App.js',
    'src/index.js',
    'public/index.html',
    'src/component/',
  ];

  if (changedFiles.some((file) => fullRenderSignals.some((signal) => file.startsWith(signal)))) {
    return allRoutes;
  }

  const routeComponentMap = extractRouteComponentMap();

  const changedPageFiles = new Set(
    changedFiles.filter((file) => file.startsWith('src/pages/') || file.startsWith('src/LandingPage/'))
  );

  const selected = [];
  for (const route of allRoutes) {
    const routeComponentFile = routeComponentMap.get(route);
    if (routeComponentFile && changedPageFiles.has(routeComponentFile)) {
      selected.push(route);
    }
  }

  // Blog details pages are dynamic in App.js, so map edited blog detail components to all blog post routes.
  const blogDetailChanged = changedFiles.some((file) =>
    ['src/pages/BlogDeatilsNew.jsx', 'src/pages/BlogDetails.jsx'].includes(file)
  );
  if (blogDetailChanged) {
    for (const route of allRoutes) {
      if (route.startsWith('/blog/') && route !== '/blog/all') {
        selected.push(route);
      }
    }
  }

  const teamDetailChanged = changedFiles.some((file) => file === 'src/pages/TeamDetails.jsx');
  if (teamDetailChanged) {
    for (const route of allRoutes) {
      if (route.startsWith('/team-') && route.split('/').length > 2) {
        selected.push(route);
      }
    }
  }

  return [...new Set(selected)];
}

function resolvePathname(urlPath) {
  const pathname = decodeURIComponent(urlPath.split('?')[0].split('#')[0]);
  const normalized = pathname === '/' ? '/index.html' : pathname;
  const target = path.normalize(path.join(buildDir, normalized));

  if (!target.startsWith(buildDir)) {
    return null;
  }

  if (fs.existsSync(target) && fs.statSync(target).isFile()) {
    return target;
  }

  return buildIndexFile;
}

function startStaticServer() {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const target = resolvePathname(req.url || '/');
      if (!target) {
        res.statusCode = 400;
        res.end('Bad Request');
        return;
      }

      const ext = path.extname(target).toLowerCase();
      const type = MIME[ext] || 'application/octet-stream';

      try {
        const data = fs.readFileSync(target);
        res.setHeader('Content-Type', type);
        res.statusCode = 200;
        res.end(data);
      } catch (error) {
        res.statusCode = 500;
        res.end(`Server Error: ${error.message}`);
      }
    });

    server.on('error', reject);
    server.listen(PORT, '127.0.0.1', () => resolve(server));
  });
}

function writeRouteHtml(routePath, html) {
  const content = `<!doctype html>\n${html}`;
  if (routePath === '/') {
    fs.writeFileSync(buildIndexFile, content, 'utf8');
    return;
  }

  const outDir = path.join(buildDir, ...routePath.replace(/^\//, '').split('/').filter(Boolean));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), content, 'utf8');
}

async function prerenderRoute(page, routePath, baseUrl) {
  await page.goto(`${baseUrl}${routePath}`, {
    waitUntil: 'domcontentloaded',
    timeout: 90000,
  });

  await page.waitForFunction(
    () => {
      const root = document.querySelector('#root');
      if (!root) return false;
      return root.textContent && root.textContent.trim().length > 40;
    },
    { timeout: 30000 }
  ).catch(() => null);

  // Let async React effects settle without waiting for total network idle.
  await sleep(1800);

  let html = await page.content();
  html = normalizeSnapshotUrls(html, baseUrl);
  if (html.includes('<div id="root"></div>')) {
    throw new Error('Root content remained empty after render');
  }

  writeRouteHtml(routePath, html);
}

async function main() {
  if (!fs.existsSync(buildIndexFile)) {
    console.error('build/index.html not found - run `npm run build` first');
    process.exit(1);
  }

  // const allRoutes = loadRoutes();
  // const routes = CHANGED_ONLY ? routesForChangedFiles(allRoutes) : allRoutes;
  
  const EXCLUDED_ROUTES = [
    '/timetable',
    '/sign-up',
    '/team-', // Team details pages are dynamic and not fully prerenderable
  ];

  const allRoutes = loadRoutes().filter(
    route => !EXCLUDED_ROUTES.some(pattern => route.startsWith(pattern))
  );

  const routes = CHANGED_ONLY ? routesForChangedFiles(allRoutes) : allRoutes;

  if (CHANGED_ONLY) {
    if (routes.length === 0) {
      console.log('No page-affecting changes detected. Skipping incremental prerender.');
      return;
    }
    console.log(`Incremental prerender mode: ${routes.length} route(s) selected.`);
  }
  const server = await startStaticServer();
  const baseUrl = `http://127.0.0.1:${PORT}`;

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 2200 });

  await page.setRequestInterception(true);
  page.on('request', (req) => {
    const url = req.url();
    const type = req.resourceType();

    if (type === 'image' || type === 'media' || type === 'font') {
      req.abort();
      return;
    }

    if (url.includes('googletagmanager.com') || url.includes('facebook.net') || url.includes('tiktok.com')) {
      req.abort();
      return;
    }

    req.continue();
  });

  let success = 0;
  let failed = 0;

  try {
    for (const route of routes) {
      try {
        await prerenderRoute(page, route, baseUrl);
        success += 1;
        console.log(`Rendered ${route}`);
      } catch (error) {
        failed += 1;
        console.warn(`Failed ${route}: ${error.message}`);
      }
    }
  } finally {
    await browser.close();
    await new Promise((resolve, reject) => server.close((err) => (err ? reject(err) : resolve())));
  }

  console.log(`Prerender complete. Success: ${success}, Failed: ${failed}`);

  if (failed > 0) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error('Fatal prerender error:', error.message);
  process.exit(1);
});
