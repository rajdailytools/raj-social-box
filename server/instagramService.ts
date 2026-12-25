import { Readable } from 'node:stream';
import type { ReadableStream as WebReadableStream } from 'node:stream/web';

export type IgMediaTab = 'reels' | 'stories' | 'videos' | 'photos' | 'carousel';
export type IgDetectedType = 'reel' | 'story' | 'video' | 'photo' | 'carousel' | 'post';

export interface MediaQualityOption {
  label: 'Original quality' | 'HD' | 'Standard quality';
  url: string;
  format: string;
  width?: number;
  height?: number;
  fileSizeBytes?: number;
}

export interface NormalizedMediaItem {
  id: string;
  type: 'video' | 'photo';
  thumbnailUrl?: string;
  previewUrl?: string;
  durationSeconds?: number;
  format: string;
  width?: number;
  height?: number;
  fileSizeBytes?: number;
  qualities: MediaQualityOption[];
  caption?: string;
}

export interface ResolveMediaSuccess {
  ok: true;
  sourceUrl: string;
  mediaType: 'reel' | 'story' | 'video' | 'photo' | 'carousel';
  title?: string;
  authorHandle?: string;
  thumbnailUrl?: string;
  items: NormalizedMediaItem[];
  providerName: string;
}

export interface ResolveMediaError {
  ok: false;
  status: number;
  code:
    | 'INVALID_URL'
    | 'UNSUPPORTED_LINK'
    | 'RATE_LIMITED'
    | 'PROVIDER_NOT_CONFIGURED'
    | 'PRIVATE_OR_UNAVAILABLE'
    | 'EXPIRED_STORY'
    | 'UPSTREAM_ERROR'
    | 'UPSTREAM_TIMEOUT';
  message: string;
  missingEnvVars?: string[];
}

export type ResolveMediaResult = ResolveMediaSuccess | ResolveMediaError;

const ALLOWED_INSTAGRAM_HOSTS = new Set([
  'instagram.com',
  'www.instagram.com',
  'm.instagram.com',
  'instagr.am',
]);

const DEFAULT_ALLOWED_CDN_SUFFIXES = [
  'cdninstagram.com',
  'fbcdn.net',
  'instagram.com',
  'fbsbx.com',
];

const UNSUPPORTED_PATHS = [
  '/accounts/',
  '/direct/',
  '/explore/',
  '/notifications/',
  '/settings/',
  '/challenge/',
  '/privacy/',
  '/legal/',
  '/about/',
];

const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_RESOLVE_PER_WINDOW = 15;
const MAX_DOWNLOAD_PER_WINDOW = 20;
const MAX_DOWNLOAD_BYTES = 150 * 1024 * 1024; // 150 MB hard ceiling
const UPSTREAM_TIMEOUT_MS = 15_000;
const DOWNLOAD_TIMEOUT_MS = 60_000;

const rateBuckets = new Map<string, number[]>();

export function checkRateLimit(bucketKey: string, maxRequests: number): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const existing = rateBuckets.get(bucketKey) || [];
  const active = existing.filter((ts) => ts > windowStart);

  if (active.length >= maxRequests) {
    rateBuckets.set(bucketKey, active);
    return false;
  }

  active.push(now);
  rateBuckets.set(bucketKey, active);

  // Light opportunistic pruning to keep memory bounded
  if (rateBuckets.size > 2000) {
    for (const [key, timestamps] of rateBuckets.entries()) {
      const kept = timestamps.filter((ts) => ts > windowStart);
      if (kept.length === 0) {
        rateBuckets.delete(key);
      } else {
        rateBuckets.set(key, kept);
      }
    }
  }
  return true;
}

export function checkResolveRateLimit(ip: string): boolean {
  return checkRateLimit(`resolve:${ip}`, MAX_RESOLVE_PER_WINDOW);
}

export function checkDownloadRateLimit(ip: string): boolean {
  return checkRateLimit(`download:${ip}`, MAX_DOWNLOAD_PER_WINDOW);
}

export function getProviderStatus(): {
  configured: boolean;
  missingEnvVars: string[];
  allowedExtraHosts: number;
} {
  const missingEnvVars: string[] = [];
  if (!process.env.INSTAGRAM_MEDIA_API_URL?.trim()) {
    missingEnvVars.push('INSTAGRAM_MEDIA_API_URL');
  }
  if (!process.env.INSTAGRAM_MEDIA_API_KEY?.trim()) {
    missingEnvVars.push('INSTAGRAM_MEDIA_API_KEY');
  }

  const extraHosts = parseExtraAllowedHosts(process.env.INSTAGRAM_ALLOWED_CDN_HOSTS);
  return {
    configured: missingEnvVars.length === 0,
    missingEnvVars,
    allowedExtraHosts: extraHosts.length,
  };
}

function parseExtraAllowedHosts(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(',')
    .map((h) => h.trim().toLowerCase().replace(/^\*\./, '').replace(/^\./, ''))
    .filter((h) => h.length > 0 && /^[a-z0-9.-]+$/.test(h));
}

function isIpOrLocalHostname(hostname: string): boolean {
  const h = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (!h || h === 'localhost' || h.endsWith('.localhost') || h.endsWith('.local')) {
    return true;
  }
  if (h === '::1' || h === '0.0.0.0' || h.startsWith('fe80:') || h.startsWith('fc') || h.startsWith('fd')) {
    return true;
  }
  // Reject IPv4 literals (loopback, RFC1918, link-local, metadata, or raw IPs)
  const ipv4Match = h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    return true;
  }
  // Reject IPv6 literals
  if (h.includes(':')) {
    return true;
  }
  return false;
}

export function isSafeMediaDownloadUrl(rawUrl: string): { ok: true; url: URL } | { ok: false; reason: string } {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return { ok: false, reason: 'Invalid media download URL.' };
  }

  if (parsed.protocol !== 'https:') {
    return { ok: false, reason: 'Only HTTPS media download links are permitted.' };
  }

  const host = parsed.hostname.toLowerCase();
  if (isIpOrLocalHostname(host)) {
    return { ok: false, reason: 'Local or direct IP destinations are not allowed.' };
  }

  const extraHosts = parseExtraAllowedHosts(process.env.INSTAGRAM_ALLOWED_CDN_HOSTS);
  const allSuffixes = [...DEFAULT_ALLOWED_CDN_SUFFIXES, ...extraHosts];
  const allowed = allSuffixes.some((suffix) => host === suffix || host.endsWith(`.${suffix}`));

  if (!allowed) {
    return {
      ok: false,
      reason: 'The media host is not on the approved download list.',
    };
  }

  return { ok: true, url: parsed };
}

export interface ParsedInstagramUrl {
  normalizedUrl: string;
  detectedType: IgDetectedType;
  shortcode?: string;
}

export function validateAndParseInstagramUrl(
  rawInput: string
): { ok: true; parsed: ParsedInstagramUrl } | { ok: false; code: 'INVALID_URL' | 'UNSUPPORTED_LINK'; message: string } {
  const trimmed = (rawInput || '').trim();
  if (!trimmed) {
    return {
      ok: false,
      code: 'INVALID_URL',
      message: 'Please paste a public Instagram URL first.',
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return {
      ok: false,
      code: 'INVALID_URL',
      message: 'That does not look like a valid URL. Make sure it starts with https://www.instagram.com/.',
    };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return {
      ok: false,
      code: 'INVALID_URL',
      message: 'Only http:// and https:// Instagram links are supported.',
    };
  }

  const host = parsed.hostname.toLowerCase();
  if (!ALLOWED_INSTAGRAM_HOSTS.has(host)) {
    return {
      ok: false,
      code: 'INVALID_URL',
      message: 'Please enter a link from instagram.com or instagr.am.',
    };
  }

  const pathname = parsed.pathname.replace(/\/+$/, '') || '/';
  const lowerPath = pathname.toLowerCase();

  if (UNSUPPORTED_PATHS.some((prefix) => lowerPath.startsWith(prefix))) {
    return {
      ok: false,
      code: 'UNSUPPORTED_LINK',
      message: 'Account, direct message, explore, and private Instagram pages cannot be processed.',
    };
  }

  // Reels
  const reelMatch = pathname.match(/^\/(?:reel|reels)\/([A-Za-z0-9_-]{5,32})$/i);
  if (reelMatch) {
    return {
      ok: true,
      parsed: {
        normalizedUrl: `https://www.instagram.com/reel/${reelMatch[1]}/`,
        detectedType: 'reel',
        shortcode: reelMatch[1],
      },
    };
  }

  // Stories & highlights
  const storyMatch = pathname.match(/^\/stories\/([A-Za-z0-9._]{1,40})\/(\d{5,32})$/i);
  if (storyMatch) {
    return {
      ok: true,
      parsed: {
        normalizedUrl: `https://www.instagram.com/stories/${storyMatch[1]}/${storyMatch[2]}/`,
        detectedType: 'story',
        shortcode: storyMatch[2],
      },
    };
  }

  const highlightMatch = pathname.match(/^\/s\/([A-Za-z0-9=_-]{5,64})$/i);
  if (highlightMatch) {
    return {
      ok: true,
      parsed: {
        normalizedUrl: `https://www.instagram.com/s/${highlightMatch[1]}`,
        detectedType: 'story',
        shortcode: highlightMatch[1],
      },
    };
  }

  // Videos / IGTV
  const tvMatch = pathname.match(/^\/(?:tv|video)\/([A-Za-z0-9_-]{5,32})$/i);
  if (tvMatch) {
    return {
      ok: true,
      parsed: {
        normalizedUrl: `https://www.instagram.com/tv/${tvMatch[1]}/`,
        detectedType: 'video',
        shortcode: tvMatch[1],
      },
    };
  }

  // Standard posts (/p/:code) or username-prefixed posts (/:username/p/:code or /:username/reel/:code)
  const postMatch = pathname.match(/^(?:\/[A-Za-z0-9._]{1,40})?\/p\/([A-Za-z0-9_-]{5,32})$/i);
  if (postMatch) {
    return {
      ok: true,
      parsed: {
        normalizedUrl: `https://www.instagram.com/p/${postMatch[1]}/`,
        detectedType: 'post',
        shortcode: postMatch[1],
      },
    };
  }

  const userReelMatch = pathname.match(/^\/[A-Za-z0-9._]{1,40}\/(?:reel|reels)\/([A-Za-z0-9_-]{5,32})$/i);
  if (userReelMatch) {
    return {
      ok: true,
      parsed: {
        normalizedUrl: `https://www.instagram.com/reel/${userReelMatch[1]}/`,
        detectedType: 'reel',
        shortcode: userReelMatch[1],
      },
    };
  }

  return {
    ok: false,
    code: 'UNSUPPORTED_LINK',
    message:
      'Please link directly to a public Instagram Reel (/reel/...), Story (/stories/...), Video (/tv/...), or Post (/p/...). Profile pages cannot be downloaded.',
  };
}

function asPositiveNumber(value: unknown): number | undefined {
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) return value;
  if (typeof value === 'string') {
    const num = Number(value);
    if (Number.isFinite(num) && num > 0) return num;
  }
  return undefined;
}

function inferFormatFromUrl(url: string, mediaType: 'video' | 'photo'): string {
  try {
    const p = new URL(url).pathname.toLowerCase();
    if (p.endsWith('.mp4')) return 'MP4';
    if (p.endsWith('.mov')) return 'MOV';
    if (p.endsWith('.webm')) return 'WEBM';
    if (p.endsWith('.png')) return 'PNG';
    if (p.endsWith('.webp')) return 'WEBP';
    if (p.endsWith('.jpg') || p.endsWith('.jpeg')) return 'JPG';
  } catch {
    // ignore
  }
  return mediaType === 'video' ? 'MP4' : 'JPG';
}

function normalizeQualityLabel(raw: unknown): MediaQualityOption['label'] | null {
  if (typeof raw !== 'string') return null;
  const s = raw.trim().toLowerCase();
  if (!s) return null;
  if (s.includes('original') || s.includes('source')) return 'Original quality';
  if (s.includes('hd') || s.includes('high')) return 'HD';
  if (s.includes('sd') || s.includes('standard') || s.includes('low')) return 'Standard quality';
  return null;
}

function extractItemsFromProviderPayload(
  payload: Record<string, unknown>,
  detectedType: IgDetectedType
): {
  items: NormalizedMediaItem[];
  title?: string;
  authorHandle?: string;
  thumbnailUrl?: string;
} {
  const root =
    payload && typeof payload.data === 'object' && payload.data !== null && !Array.isArray(payload.data)
      ? (payload.data as Record<string, unknown>)
      : payload;

  const title =
    typeof root.title === 'string'
      ? root.title
      : typeof root.caption === 'string'
        ? root.caption.slice(0, 140)
        : undefined;

  const authorHandle =
    typeof root.author === 'string'
      ? root.author
      : typeof root.username === 'string'
        ? root.username
        : typeof root.owner === 'object' &&
            root.owner !== null &&
            typeof (root.owner as Record<string, unknown>).username === 'string'
          ? ((root.owner as Record<string, unknown>).username as string)
          : undefined;

  const rootThumbnail =
    typeof root.thumbnail === 'string'
      ? root.thumbnail
      : typeof root.thumbnail_url === 'string'
        ? root.thumbnail_url
        : typeof root.cover === 'string'
          ? root.cover
          : undefined;

  const rawList: Record<string, unknown>[] = [];
  if (Array.isArray(root.items)) {
    rawList.push(...(root.items.filter((x) => x && typeof x === 'object') as Record<string, unknown>[]));
  } else if (Array.isArray(root.media)) {
    rawList.push(...(root.media.filter((x) => x && typeof x === 'object') as Record<string, unknown>[]));
  } else if (Array.isArray(payload.data)) {
    rawList.push(...(payload.data.filter((x) => x && typeof x === 'object') as Record<string, unknown>[]));
  } else if (Array.isArray(root.medias)) {
    rawList.push(...(root.medias.filter((x) => x && typeof x === 'object') as Record<string, unknown>[]));
  } else if (typeof root.url === 'string' || typeof root.video_url === 'string' || typeof root.download_url === 'string') {
    rawList.push(root);
  }

  const items: NormalizedMediaItem[] = [];

  rawList.forEach((entry, idx) => {
    const rawUrl =
      typeof entry.url === 'string'
        ? entry.url
        : typeof entry.video_url === 'string'
          ? entry.video_url
          : typeof entry.download_url === 'string'
            ? entry.download_url
            : typeof entry.image_url === 'string'
              ? entry.image_url
              : '';

    const rawType = typeof entry.type === 'string' ? entry.type.toLowerCase() : '';
    const isVideo =
      rawType.includes('video') ||
      rawType.includes('reel') ||
      entry.is_video === true ||
      typeof entry.video_url === 'string' ||
      (detectedType === 'reel' || detectedType === 'video' ? !rawType.includes('image') && !rawType.includes('photo') : false);

    const type: 'video' | 'photo' = isVideo ? 'video' : 'photo';

    const qualities: MediaQualityOption[] = [];
    if (Array.isArray(entry.qualities)) {
      for (const q of entry.qualities) {
        if (!q || typeof q !== 'object') continue;
        const qr = q as Record<string, unknown>;
        const qUrl = typeof qr.url === 'string' ? qr.url : '';
        if (!qUrl || !isSafeMediaDownloadUrl(qUrl).ok) continue;
        const label = normalizeQualityLabel(qr.quality ?? qr.label) ?? 'Original quality';
        qualities.push({
          label,
          url: qUrl,
          format: typeof qr.format === 'string' ? qr.format.toUpperCase() : inferFormatFromUrl(qUrl, type),
          width: asPositiveNumber(qr.width),
          height: asPositiveNumber(qr.height),
          fileSizeBytes: asPositiveNumber(qr.size ?? qr.file_size),
        });
      }
    }

    if (qualities.length === 0 && rawUrl && isSafeMediaDownloadUrl(rawUrl).ok) {
      const explicitLabel = normalizeQualityLabel(entry.quality ?? entry.label) ?? 'Original quality';
      qualities.push({
        label: explicitLabel,
        url: rawUrl,
        format:
          typeof entry.format === 'string'
            ? entry.format.toUpperCase()
            : typeof entry.extension === 'string'
              ? entry.extension.toUpperCase()
              : inferFormatFromUrl(rawUrl, type),
        width: asPositiveNumber(entry.width),
        height: asPositiveNumber(entry.height),
        fileSizeBytes: asPositiveNumber(entry.size ?? entry.file_size),
      });
    }

    if (qualities.length === 0) return;

    const thumb =
      typeof entry.thumbnail === 'string' && isSafeMediaDownloadUrl(entry.thumbnail).ok
        ? entry.thumbnail
        : typeof entry.thumbnail_url === 'string' && isSafeMediaDownloadUrl(entry.thumbnail_url).ok
          ? entry.thumbnail_url
          : rootThumbnail && isSafeMediaDownloadUrl(rootThumbnail).ok
            ? rootThumbnail
            : undefined;

    items.push({
      id: typeof entry.id === 'string' ? entry.id : `item-${idx + 1}`,
      type,
      thumbnailUrl: thumb,
      previewUrl: qualities[0].url,
      durationSeconds: asPositiveNumber(entry.duration ?? entry.video_duration),
      format: qualities[0].format,
      width: qualities[0].width,
      height: qualities[0].height,
      fileSizeBytes: qualities[0].fileSizeBytes,
      qualities,
      caption: typeof entry.caption === 'string' ? entry.caption : undefined,
    });
  });

  return {
    items,
    title,
    authorHandle,
    thumbnailUrl: rootThumbnail && isSafeMediaDownloadUrl(rootThumbnail).ok ? rootThumbnail : items[0]?.thumbnailUrl,
  };
}

export async function resolveInstagramMedia(rawUrl: string): Promise<ResolveMediaResult> {
  const validated = validateAndParseInstagramUrl(rawUrl);
  if (!validated.ok) {
    return {
      ok: false,
      status: 400,
      code: validated.code,
      message: validated.message,
    };
  }

  const status = getProviderStatus();
  if (!status.configured) {
    return {
      ok: false,
      status: 503,
      code: 'PROVIDER_NOT_CONFIGURED',
      message:
        'Live Instagram media downloads are not yet active because the server-side media provider credentials have not been configured.',
      missingEnvVars: status.missingEnvVars,
    };
  }

  const apiUrlRaw = process.env.INSTAGRAM_MEDIA_API_URL!.trim();
  const apiKey = process.env.INSTAGRAM_MEDIA_API_KEY!.trim();
  const apiHost = process.env.INSTAGRAM_MEDIA_API_HOST?.trim();

  let targetUrl: URL;
  try {
    if (apiUrlRaw.includes('{url}')) {
      targetUrl = new URL(apiUrlRaw.replace('{url}', encodeURIComponent(validated.parsed.normalizedUrl)));
    } else {
      targetUrl = new URL(apiUrlRaw);
      if (!targetUrl.searchParams.has('url')) {
        targetUrl.searchParams.set('url', validated.parsed.normalizedUrl);
      }
    }
  } catch {
    return {
      ok: false,
      status: 500,
      code: 'UPSTREAM_ERROR',
      message: 'The configured server media API URL is invalid.',
    };
  }

  if (targetUrl.protocol !== 'https:' && targetUrl.protocol !== 'http:') {
    return {
      ok: false,
      status: 500,
      code: 'UPSTREAM_ERROR',
      message: 'The configured server media API URL must use HTTP or HTTPS.',
    };
  }

  const headers: Record<string, string> = {
    Accept: 'application/json',
  };
  if (apiHost) {
    headers['X-RapidAPI-Key'] = apiKey;
    headers['X-RapidAPI-Host'] = apiHost;
  } else {
    headers['Authorization'] = `Bearer ${apiKey}`;
    headers['X-API-Key'] = apiKey;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  try {
    const upstream = await fetch(targetUrl.toString(), {
      method: 'GET',
      headers,
      signal: controller.signal,
    });

    if (upstream.status === 404 || upstream.status === 410) {
      return {
        ok: false,
        status: 404,
        code: validated.parsed.detectedType === 'story' ? 'EXPIRED_STORY' : 'PRIVATE_OR_UNAVAILABLE',
        message:
          validated.parsed.detectedType === 'story'
            ? 'This Instagram Story could not be found or has already expired (Stories expire after 24 hours).'
            : 'This Instagram post could not be accessed. It may be deleted, region-restricted, or from a private account.',
      };
    }

    if (upstream.status === 401 || upstream.status === 403) {
      return {
        ok: false,
        status: 502,
        code: 'UPSTREAM_ERROR',
        message: 'The configured media API rejected the request. Please verify the server API credentials.',
      };
    }

    if (!upstream.ok) {
      return {
        ok: false,
        status: 502,
        code: 'UPSTREAM_ERROR',
        message: 'The media service returned an unexpected error. Please try again shortly.',
      };
    }

    const payload = (await upstream.json()) as Record<string, unknown>;
    const normalized = extractItemsFromProviderPayload(payload, validated.parsed.detectedType);

    if (normalized.items.length === 0) {
      return {
        ok: false,
        status: 404,
        code: validated.parsed.detectedType === 'story' ? 'EXPIRED_STORY' : 'PRIVATE_OR_UNAVAILABLE',
        message:
          'No downloadable public media was returned for this link. Make sure the account is public and the link points directly to a Reel, Story, Video, Photo, or Carousel post.',
      };
    }

    const finalMediaType: ResolveMediaSuccess['mediaType'] =
      normalized.items.length > 1
        ? 'carousel'
        : validated.parsed.detectedType === 'reel'
          ? 'reel'
          : validated.parsed.detectedType === 'story'
            ? 'story'
            : normalized.items[0].type === 'video'
              ? 'video'
              : 'photo';

    return {
      ok: true,
      sourceUrl: validated.parsed.normalizedUrl,
      mediaType: finalMediaType,
      title: normalized.title,
      authorHandle: normalized.authorHandle,
      thumbnailUrl: normalized.thumbnailUrl,
      items: normalized.items,
      providerName: targetUrl.hostname,
    };
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return {
        ok: false,
        status: 504,
        code: 'UPSTREAM_TIMEOUT',
        message: 'The request timed out while fetching media details. Please try again.',
      };
    }
    return {
      ok: false,
      status: 502,
      code: 'UPSTREAM_ERROR',
      message: 'Unable to reach the configured media API right now. Please try again later.',
    };
  } finally {
    clearTimeout(timer);
  }
}

export function sanitizeDownloadFilename(rawName: string | undefined, fallbackExt: string): string {
  const safeExt = fallbackExt.toLowerCase().replace(/[^a-z0-9]/g, '') || 'mp4';
  const base = (rawName || 'rajsocialbox-instagram')
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[.-]+|[.-]+$/g, '')
    .slice(0, 64);

  const cleanBase = base.replace(/\.(mp4|mov|webm|jpg|jpeg|png|webp)$/i, '') || 'rajsocialbox-instagram';
  return `${cleanBase}.${safeExt}`;
}

export async function fetchSafeMediaStream(
  rawUrl: string
): Promise<
  | {
      ok: true;
      stream: Readable;
      contentType: string;
      contentLength?: number;
      extension: string;
    }
  | { ok: false; status: number; message: string }
> {
  let currentUrl = rawUrl;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), DOWNLOAD_TIMEOUT_MS);

  try {
    for (let redirectCount = 0; redirectCount < 4; redirectCount++) {
      const safe = isSafeMediaDownloadUrl(currentUrl);
      if (!safe.ok) {
        clearTimeout(timer);
        return { ok: false, status: 400, message: safe.reason };
      }

      const response = await fetch(safe.url.toString(), {
        method: 'GET',
        redirect: 'manual',
        signal: controller.signal,
        headers: {
          'User-Agent': 'RajSocialBox-MediaProxy/1.0',
        },
      });

      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get('location');
        if (!location) {
          clearTimeout(timer);
          return { ok: false, status: 502, message: 'Media redirect target was missing.' };
        }
        currentUrl = new URL(location, safe.url.toString()).toString();
        continue;
      }

      if (!response.ok || !response.body) {
        clearTimeout(timer);
        return { ok: false, status: 502, message: 'The media file could not be retrieved from the source.' };
      }

      const contentType = (response.headers.get('content-type') || 'application/octet-stream').split(';')[0].trim().toLowerCase();
      const allowedMime =
        contentType.startsWith('video/') ||
        contentType.startsWith('image/') ||
        contentType === 'application/octet-stream';

      if (!allowedMime) {
        clearTimeout(timer);
        return { ok: false, status: 400, message: 'The requested file type is not supported for download.' };
      }

      const lengthHeader = response.headers.get('content-length');
      const contentLength = lengthHeader ? Number(lengthHeader) : undefined;
      if (contentLength && Number.isFinite(contentLength) && contentLength > MAX_DOWNLOAD_BYTES) {
        clearTimeout(timer);
        return { ok: false, status: 413, message: 'This media file exceeds the maximum supported download size.' };
      }

      const ext = contentType.includes('png')
        ? 'png'
        : contentType.includes('webp')
          ? 'webp'
          : contentType.includes('jpeg') || contentType.includes('jpg')
            ? 'jpg'
            : contentType.includes('webm')
              ? 'webm'
              : contentType.includes('quicktime')
                ? 'mov'
                : contentType.startsWith('image/')
                  ? 'jpg'
                  : 'mp4';

      const nodeStream = Readable.fromWeb(response.body as unknown as WebReadableStream);
      nodeStream.once('close', () => clearTimeout(timer));
      nodeStream.once('error', () => clearTimeout(timer));

      return {
        ok: true,
        stream: nodeStream,
        contentType,
        contentLength: contentLength && Number.isFinite(contentLength) ? contentLength : undefined,
        extension: ext,
      };
    }

    clearTimeout(timer);
    return { ok: false, status: 502, message: 'Too many redirects while loading the media file.' };
  } catch (err) {
    clearTimeout(timer);
    if (err instanceof Error && err.name === 'AbortError') {
      return { ok: false, status: 504, message: 'Download timed out. Please check your connection and try again.' };
    }
    return { ok: false, status: 502, message: 'Unable to stream the requested media file right now.' };
  }
}
