import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.disable('x-powered-by');

// Block access to server source/config and hidden files
app.use((req, res, next) => {
  let reqPath;
  try {
    reqPath = decodeURIComponent(req.path || '');
  } catch {
    return res.status(400).end();
  }
  if (
    reqPath === '/server.js' ||
    reqPath === '/package.json' ||
    reqPath === '/package-lock.json' ||
    reqPath.startsWith('/node_modules') ||
    /\/\./.test(reqPath)
  ) {
    return res.status(404).end();
  }
  next();
});

// Serve static multi-page site from project root
app.use(
  express.static(__dirname, {
    index: 'index.html',
    extensions: ['html'],
    dotfiles: 'ignore',
    maxAge: 0,
  })
);

// Explicit 404 handler for missing assets/routes
app.use((req, res) => {
  res.status(404).type('text/plain').send('Not Found');
});

app.listen(PORT, HOST, () => {
  console.log(`M-Tech site listening on http://${HOST}:${PORT}`);
});
