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

const ALLOWED_CORS_ORIGINS = new Set([
  'https://rajsocialbox.online',
  'https://www.rajsocialbox.online',
]);

function getClientIp(req: express.Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function applyApiCors(req: express.Request, res: express.Response) {
  const origin = req.headers.origin;
  if (typeof origin === 'string' && (ALLOWED_CORS_ORIGINS.has(origin) || (!isProd && origin.startsWith('http://localhost')))) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  // Return clean JSON (not HTML) when a client sends malformed JSON
  app.use((err: unknown, req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (err instanceof SyntaxError && 'body' in err && req.path.startsWith('/api/')) {
      res.status(400).setHeader('Cache-Control', 'no-store').json({
        ok: false,
        code: 'INVALID_URL',
        message: 'Invalid JSON request payload. Send JSON containing a "url" field.',
      });
      return;
    }
    next(err);
  });

  app.use('/api', (req, res, next) => {
    applyApiCors(req, res);
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  });

  // Check whether the backend is reachable and whether the media provider is configured
  app.get('/api/instagram/status', (_req, res) => {
    const status = getProviderStatus();
    res.json({
      ok: true,
      backendOnline: true,
      configured: status.configured,
      provider: status.provider,
      missingEnvVars: status.missingEnvVars,
    });
  });

  // Resolve a public Instagram link (including /share/ redirects) through the configured media provider
  app.post('/api/instagram/resolve', async (req, res) => {
    const startedAt = Date.now();
    const clientIp = getClientIp(req);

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

    try {
      const result = await resolveInstagramMedia(rawUrl, { resolveOnly });
      const statusCode = result.ok ? 200 : result.status;

      // Structured log without secrets, credentials, or session tokens
      console.log(
        JSON.stringify({
          route: '/api/instagram/resolve',
          status: statusCode,
          code: result.ok ? 'OK' : result.code,
          wasShare: result.resolution?.wasShareLink ?? false,
          detected: result.resolution?.detectedContentType ?? null,
          hops: result.resolution?.hopCount ?? 0,
          ms: Date.now() - startedAt,
        })
      );

      if (!result.ok) {
        res.status(statusCode).json(result);
        return;
      }

      res.json(result);
    } catch (err) {
      console.error('Unhandled error in /api/instagram/resolve:', err instanceof Error ? err.message : 'unknown');
      res.status(500).json({
        ok: false,
        code: 'UPSTREAM_ERROR',
        message: 'Unexpected server error while processing this Instagram link.',
      });
    }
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

  // Catch unknown /api routes with JSON 404 instead of SPA HTML
  app.use('/api', (_req, res) => {
    res.status(404).json({ ok: false, message: 'API route not found.' });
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
    app.get('*', (_req, res) => {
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
