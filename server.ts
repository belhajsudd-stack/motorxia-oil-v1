import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const STORE_PATH = path.resolve(process.cwd(), '.data', 'motorxia-store.json');
const PRODUCTS_FALLBACK_PATH = path.resolve(process.cwd(), 'public', 'products.json');

function loadStoreProducts() {
  if (fs.existsSync(STORE_PATH)) {
    const parsed = JSON.parse(fs.readFileSync(STORE_PATH, 'utf8')) as { products?: unknown[] };
    if (Array.isArray(parsed.products) && parsed.products.length > 0) {
      return parsed.products;
    }
  }
  if (fs.existsSync(PRODUCTS_FALLBACK_PATH)) {
    const parsed = JSON.parse(fs.readFileSync(PRODUCTS_FALLBACK_PATH, 'utf8')) as unknown;
    if (Array.isArray(parsed)) {
      return parsed;
    }
  }
  return [];
}

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '64kb' }));

// Public read-only catalog endpoint backed by .data/motorxia-store.json
app.get('/api/products', (_req: Request, res: Response) => {
  try {
    res.status(200).json(loadStoreProducts());
  } catch {
    res.status(500).json({ error: 'Unable to load products' });
  }
});

app.use('/api/*', (_req: Request, res: Response) => {
  res.status(404).json({ error: 'Not found' });
});

async function startServer(): Promise<void> {
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use('*', async (req: Request, res: Response, next: NextFunction) => {
      try {
        const templatePath = path.resolve(process.cwd(), 'index.html');
        const template = fs.readFileSync(templatePath, 'utf8');
        const html = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    const indexPath = path.resolve(distDir, 'index.html');
    app.use(express.static(distDir, { index: false }));

    app.use('*', (_req: Request, res: Response) => {
      if (!fs.existsSync(indexPath)) {
        res.status(503).send('Build not found. Run npm run build first.');
        return;
      }
      res.status(200).sendFile(indexPath);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MOTORXIA OIL public shop running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
