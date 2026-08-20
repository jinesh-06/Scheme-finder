import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import apiRouter from './server/routes/api';
import { securityHeaders } from './server/middleware/security';

dotenv.config();

const __filename_val = typeof __filename !== 'undefined' ? __filename : fileURLToPath(import.meta.url);
const __dirname_val = typeof __dirname !== 'undefined' ? __dirname : path.dirname(__filename_val);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '1mb' }));
app.use(securityHeaders);

// Mount central API router
app.use('/api', apiRouter);

// Vite / Static production middleware
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Scheme Finder server running on port ${PORT}`);
  });
}

startServer();
