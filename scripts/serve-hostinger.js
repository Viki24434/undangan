import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import process from 'node:process';
import { inject } from './invitationSharePlugin.js';
import { ciptalaAssetOrigin, publicAssetOrigin } from './publicAssetOrigin.js';

const backend = new URL(process.env.BACKEND_URL ?? 'http://127.0.0.1:3001');
const hasBundledAssets = existsSync(new URL('../dist/assets/brand/logo-symbol.png', import.meta.url));
const assetOrigin = publicAssetOrigin(process.env.PUBLIC_ASSET_ORIGIN) || (hasBundledAssets ? '' : ciptalaAssetOrigin);
if (!['http:', 'https:'].includes(backend.protocol) || backend.username || backend.password || backend.pathname !== '/' || backend.search || backend.hash) {
  throw new Error('BACKEND_URL harus berupa origin backend, misalnya https://api.ciptala.com.');
}

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const index = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
const app = express();
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.set('X-Content-Type-Options', 'nosniff');
  next();
});

app.use(createProxyMiddleware({
  target: backend.origin,
  pathFilter: (path) => /^\/api(?:\/|$)/.test(path),
  changeOrigin: true,
  proxyTimeout: 60000,
  on: {
    error(_error, _req, res) {
      if (res.headersSent) return res.end();
      res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify({ success: false, message: 'Backend belum dapat dihubungi.' }));
    },
  },
}));

app.get('/u/:slug', async (req, res) => {
  const slug = req.params.slug;
  let status = 404;
  let html = index;
  if (slug.length <= 80 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    try {
      const result = await fetch(new URL(`/api/share-meta/${slug}`, backend), { signal: AbortSignal.timeout(8000) });
      status = result.status;
      if (result.ok) {
        const { data } = await result.json();
        html = inject(index, data.head);
      }
    } catch {
      status = 503;
    }
  }
  if (status !== 200) res.set('X-Robots-Tag', 'noindex, nofollow');
  res.set('Cache-Control', 'no-store').status(status).type('html').send(html);
});

// Apache entry files are still used by the legacy deploy script.
app.use((req, res, next) => {
  if (/\.php(?:\/|$)/i.test(decodeURIComponent(req.path))) return res.sendStatus(404);
  next();
});
app.use(express.static(dist, { index: false }));
app.get('/{*path}', (req, res, next) => {
  if (assetOrigin && /^\/(?:assets|audio|downloads)\//.test(req.path)) {
    return res.redirect(302, assetOrigin + req.originalUrl);
  }
  if (/\.[^/]+$/.test(req.path)) return next();
  res.set('Cache-Control', 'no-store').type('html').send(index);
});

const port = Number(process.env.PORT || 4173);
app.listen(port, '0.0.0.0', () => console.log(`Frontend aktif di port ${port}`));
