import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.disable('x-powered-by');

const BLOCKED_PATHS = new Set([
  '/server.js',
  '/package.json',
  '/package-lock.json',
  '/metadata.json',
  '/AGENTS.md',
  '/netlify.toml',
  '/.gitignore'
]);

app.use((req, res, next) => {
  if (BLOCKED_PATHS.has(req.path)) {
    return res.status(404).end();
  }
  next();
});

app.use(
  '/assets',
  express.static(path.join(__dirname, 'public', 'assets'), {
    dotfiles: 'ignore'
  })
);

app.use(
  express.static(__dirname, {
    dotfiles: 'ignore',
    extensions: ['html'],
    redirect: true,
    setHeaders(res, filePath) {
      if (filePath.endsWith('.webmanifest')) {
        res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
      } else if (filePath.endsWith('.wasm')) {
        res.setHeader('Content-Type', 'application/wasm');
      }
    }
  })
);

app.use((req, res) => {
  res.status(404).send('Not found');
});

if (!process.env.VERCEL) {
  app.listen(PORT, HOST, () => {
    console.log(`Fog Vision listening at http://${HOST}:${PORT}`);
  });
}

export default app;
