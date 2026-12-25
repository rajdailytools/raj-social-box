import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  checkDownloadRateLimit,
  fetchSafeMediaStream,
  sanitizeDownloadFilename,
} from '../../server/instagramService.ts';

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

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.setHeader('Allow', 'GET, OPTIONS');
    res.end();
    return;
  }

  if (req.method !== 'GET') {
    setJsonHeaders(res, 405);
    res.setHeader('Allow', 'GET, OPTIONS');
    res.end(JSON.stringify({ ok: false, message: 'Method not allowed. Use GET.' }));
    return;
  }

  const clientIp = getClientIp(req);
  if (!checkDownloadRateLimit(clientIp)) {
    setJsonHeaders(res, 429);
    res.end(
      JSON.stringify({
        ok: false,
        message: 'Download limit reached for this minute. Please wait a moment and try again.',
      })
    );
    return;
  }

  const urlObj = new URL(req.url || '/', 'https://rajsocialbox.online');
  const rawUrl = urlObj.searchParams.get('url') || '';
  const requestedName = urlObj.searchParams.get('filename') || undefined;

  if (!rawUrl) {
    setJsonHeaders(res, 400);
    res.end(JSON.stringify({ ok: false, message: 'Missing media download URL.' }));
    return;
  }

  const streamResult = await fetchSafeMediaStream(rawUrl);
  if (!streamResult.ok) {
    setJsonHeaders(res, streamResult.status);
    res.end(JSON.stringify({ ok: false, message: streamResult.message }));
    return;
  }

  const filename = sanitizeDownloadFilename(requestedName, streamResult.extension);
  res.statusCode = 200;
  res.setHeader('Content-Type', streamResult.contentType);
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');
  if (streamResult.contentLength) {
    res.setHeader('Content-Length', String(streamResult.contentLength));
  }

  streamResult.stream.on('error', () => {
    if (!res.headersSent) {
      setJsonHeaders(res, 502);
      res.end(JSON.stringify({ ok: false, message: 'Media stream interrupted.' }));
    } else {
      res.end();
    }
  });

  req.on('close', () => {
    streamResult.stream.destroy();
  });

  streamResult.stream.pipe(res);
}
