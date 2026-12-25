import type { IncomingMessage, ServerResponse } from 'node:http';
import { getProviderStatus } from '../../server/instagramService.ts';

function setJsonHeaders(res: ServerResponse, statusCode: number) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
}

export default function handler(req: IncomingMessage, res: ServerResponse) {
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

  const status = getProviderStatus();
  setJsonHeaders(res, 200);
  res.end(
    JSON.stringify({
      ok: true,
      backendOnline: true,
      configured: status.configured,
      provider: status.provider,
      missingEnvVars: status.missingEnvVars,
    })
  );
}
