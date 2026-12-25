import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import {
  checkDownloadRateLimit,
  checkResolveRateLimit,
  fetchSafeMediaStream,
  getProviderStatus,
  resolveInstagramMedia,
  sanitizeDownloadFilename,
} from './server/instagramService.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

function getClientIp(req: express.Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  // Check whether the server-side Instagram media provider is configured
  app.get('/api/instagram/status', (_req, res) => {
    const status = getProviderStatus();
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      configured: status.configured,
      missingEnvVars: status.missingEnvVars,
    });
  });

  // Resolve a public Instagram link (including /share/ redirects) through the configured media provider
  app.post('/api/instagram/resolve', async (req, res) => {
    const clientIp = getClientIp(req);
    res.setHeader('Cache-Control', 'no-store');
    if (!checkResolveRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        message: 'Too many requests in a short time. Please wait a minute and try again.',
      });
      return;
    }

    const rawUrl = typeof req.body?.url === 'string' ? req.body.url : '';
    const resolveOnly = req.body?.resolveOnly === true;
    const result = await resolveInstagramMedia(rawUrl, { resolveOnly });

    if (!result.ok) {
      res.status(result.status).json(result);
      return;
    }

    res.json(result);
  });

  // Stream a verified CDN media file directly to the browser with zero disk retention
  app.get('/api/instagram/download', async (req, res) => {
    const clientIp = getClientIp(req);
    if (!checkDownloadRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        message: 'Download limit reached for this minute. Please wait a moment and try again.',
      });
      return;
    }

    const rawUrl = typeof req.query.url === 'string' ? req.query.url : '';
    const requestedName = typeof req.query.filename === 'string' ? req.query.filename : undefined;
    if (!rawUrl) {
      res.status(400).json({ ok: false, message: 'Missing media download URL.' });
      return;
    }

    const streamResult = await fetchSafeMediaStream(rawUrl);
    if (!streamResult.ok) {
      res.status(streamResult.status).json({ ok: false, message: streamResult.message });
      return;
    }

    const filename = sanitizeDownloadFilename(requestedName, streamResult.extension);
    res.setHeader('Content-Type', streamResult.contentType);
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'no-store');
    if (streamResult.contentLength) {
      res.setHeader('Content-Length', String(streamResult.contentLength));
    }

    streamResult.stream.on('error', () => {
      if (!res.headersSent) {
        res.status(502).json({ ok: false, message: 'Media stream interrupted.' });
      } else {
        res.end();
      }
    });

    req.on('close', () => {
      streamResult.stream.destroy();
    });

    streamResult.stream.pipe(res);
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ ok: false, message: 'API route not found.' });
        return;
      }
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`RajSocialBox server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
