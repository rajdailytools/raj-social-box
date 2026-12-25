import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  checkResolveRateLimit,
  resolveInstagramMedia,
} from '../../server/instagramService.ts';

type ReqWithBody = IncomingMessage & {
  body?: unknown;
};

function setJsonHeaders(res: ServerResponse, statusCode: number) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
}

function getClientIp(req: IncomingMessage): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) {
    return fwd.split(',')[0].trim();
  }
  if (Array.isArray(fwd) && fwd[0]) {
    return fwd[0].split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

async function readJsonBody(req: ReqWithBody): Promise<Record<string, unknown> | null> {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string') {
    try {
      const parsed = JSON.parse(req.body);
      return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
    } catch {
      return null;
    }
  }

  return await new Promise((resolve) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    const maxBytes = 16 * 1024;

    req.on('data', (chunk: Buffer | string) => {
      const buf = typeof chunk === 'string' ? Buffer.from(chunk) : chunk;
      totalBytes += buf.length;
      if (totalBytes > maxBytes) {
        resolve(null);
        req.destroy();
        return;
      }
      chunks.push(buf);
    });
    req.on('end', () => {
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      try {
        const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        resolve(parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null);
      } catch {
        resolve(null);
      }
    });
    req.on('error', () => resolve(null));
  });
}

export default async function handler(req: ReqWithBody, res: ServerResponse) {
  const startedAt = Date.now();

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.setHeader('Allow', 'POST, OPTIONS');
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    setJsonHeaders(res, 405);
    res.setHeader('Allow', 'POST, OPTIONS');
    res.end(
      JSON.stringify({
        ok: false,
        code: 'UPSTREAM_ERROR',
        message: 'Method not allowed. Use POST.',
      })
    );
    return;
  }

  const clientIp = getClientIp(req);
  if (!checkResolveRateLimit(clientIp)) {
    setJsonHeaders(res, 429);
    res.end(
      JSON.stringify({
        ok: false,
        code: 'RATE_LIMITED',
        message: 'Too many requests in a short time. Please wait a minute and try again.',
      })
    );
    return;
  }

  const body = await readJsonBody(req);
  if (!body) {
    setJsonHeaders(res, 400);
    res.end(
      JSON.stringify({
        ok: false,
        code: 'INVALID_URL',
        message: 'Invalid request payload. Send JSON containing a "url" field.',
      })
    );
    return;
  }

  const rawUrl = typeof body.url === 'string' ? body.url : '';
  const resolveOnly = body.resolveOnly === true;

  try {
    const result = await resolveInstagramMedia(rawUrl, { resolveOnly });
    const statusCode = result.ok ? 200 : result.status;
    console.log(
      JSON.stringify({
        route: '/api/instagram/resolve',
        status: statusCode,
        code: result.ok ? 'OK' : result.code,
        wasShare: result.resolution?.wasShareLink ?? false,
        detected: result.resolution?.detectedContentType ?? null,
        ms: Date.now() - startedAt,
      })
    );
    setJsonHeaders(res, statusCode);
    res.end(JSON.stringify(result));
  } catch (err) {
    console.error('Unhandled error in /api/instagram/resolve:', err instanceof Error ? err.message : 'unknown');
    setJsonHeaders(res, 500);
    res.end(
      JSON.stringify({
        ok: false,
        code: 'UPSTREAM_ERROR',
        message: 'Unexpected server error while processing this Instagram link.',
      })
    );
  }
}
