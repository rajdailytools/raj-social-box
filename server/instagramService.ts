import { Readable } from 'node:stream';
import type { ReadableStream as WebReadableStream } from 'node:stream/web';

export type IgMediaTab = 'reels' | 'stories' | 'videos' | 'photos' | 'carousel';
export type IgDetectedType = 'share' | 'reel' | 'story' | 'video' | 'photo' | 'carousel' | 'post';

export type IgErrorCode =
  | 'INVALID_URL'
  | 'SHARE_RESOLVE_FAILED'
  | 'PRIVATE_ACCOUNT'
  | 'LOGIN_REQUIRED'
  | 'EXPIRED_STORY'
  | 'CONTENT_DELETED'
  | 'UNSUPPORTED_LINK'
  | 'INSTAGRAM_UNAVAILABLE'
  | 'RATE_LIMITED'
  | 'PROVIDER_NOT_CONFIGURED'
  | 'UPSTREAM_ERROR'
  | 'UPSTREAM_TIMEOUT';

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

export interface UrlResolutionInfo {
  originalUrl: string;
  wasShareLink: boolean;
  normalizedInputUrl: string;
  resolvedUrl: string | null;
  redirectChain: string[];
  hopCount: number;
  detectedContentType: IgDetectedType | 'unknown';
  shortcode?: string;
  httpStatus?: number;
  fromCache?: boolean;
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
  resolution: UrlResolutionInfo;
}

export interface ResolveMediaError {
  ok: false;
  status: number;
  code: IgErrorCode;
  message: string;
  missingEnvVars?: string[];
  resolution?: UrlResolutionInfo;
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

const LOGIN_REQUIRED_PATHS = [
  '/accounts/login',
  '/accounts/emailsignup',
  '/challenge/',
  '/consent/',
  '/auth/',
  '/login/',
];

const UNSUPPORTED_PATHS = [
  '/accounts/',
  '/direct/',
  '/explore/',
  '/notifications/',
  '/settings/',
  '/privacy/',
  '/legal/',
  '/about/',
  '/developer/',
  '/directory/',
  '/web/',
];

const TRACKING_QUERY_PARAMS = new Set([
  'igsh',
  'igshid',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'fbclid',
  'fqnt',
  'bqrl',
  'hl',
  'img_index',
]);

const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_RESOLVE_PER_WINDOW = 20;
const MAX_DOWNLOAD_PER_WINDOW = 20;
const MAX_DOWNLOAD_BYTES = 150 * 1024 * 1024; // 150 MB hard ceiling
const SHARE_RESOLVE_TIMEOUT_MS = 10_000;
const SHARE_MAX_REDIRECTS = 5;
const UPSTREAM_TIMEOUT_MS = 15_000;
const DOWNLOAD_TIMEOUT_MS = 60_000;
const SHARE_CACHE_TTL_MS = 5 * 60_000;
const SHARE_CACHE_MAX_ENTRIES = 500;

const rateBuckets = new Map<string, number[]>();

interface ShareCacheEntry {
  expiresAt: number;
  result: ShareResolveOutcome;
}

const shareResolutionCache = new Map<string, ShareCacheEntry>();

function pruneShareCache() {
  const now = Date.now();
  for (const [key, entry] of shareResolutionCache.entries()) {
    if (entry.expiresAt <= now) {
      shareResolutionCache.delete(key);
    }
  }
  if (shareResolutionCache.size > SHARE_CACHE_MAX_ENTRIES) {
    const oldestKeys = Array.from(shareResolutionCache.keys()).slice(
      0,
      shareResolutionCache.size - SHARE_CACHE_MAX_ENTRIES
    );
    oldestKeys.forEach((k) => shareResolutionCache.delete(k));
  }
}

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
  if (
    h === '::1' ||
    h === '0.0.0.0' ||
    h.startsWith('fe80:') ||
    h.startsWith('fc') ||
    h.startsWith('fd')
  ) {
    return true;
  }
  const ipv4Match = h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    return true;
  }
  if (h.includes(':')) {
    return true;
  }
  return false;
}

function isVerifiedInstagramUrl(rawUrl: string): { ok: true; url: URL } | { ok: false; reason: string } {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return { ok: false, reason: 'Invalid URL format.' };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return { ok: false, reason: 'Only HTTP/HTTPS Instagram URLs are allowed.' };
  }

  const host = parsed.hostname.toLowerCase();
  if (isIpOrLocalHostname(host)) {
    return { ok: false, reason: 'Local or direct IP addresses are blocked.' };
  }

  if (!ALLOWED_INSTAGRAM_HOSTS.has(host)) {
    return { ok: false, reason: 'Redirect left verified Instagram domains.' };
  }

  // Upgrade http -> https for verified Instagram hosts
  if (parsed.protocol === 'http:') {
    parsed.protocol = 'https:';
  }

  return { ok: true, url: parsed };
}

export function isSafeMediaDownloadUrl(
  rawUrl: string
): { ok: true; url: URL } | { ok: false; reason: string } {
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
  shareHint?: 'reel' | 'post' | 'video' | 'story';
}

function sanitizeRawUrlInput(rawInput: string): string {
  const trimmed = (rawInput || '').trim();
  if (!trimmed) return '';

  // If copied from a mobile share sheet containing extra text, extract the first Instagram URL
  const embeddedMatch = trimmed.match(/https?:\/\/(?:www\.|m\.)?(?:instagram\.com|instagr\.am)\/[^\s"'<>]+/i);
  let candidate = embeddedMatch ? embeddedMatch[0] : trimmed;

  // Strip surrounding quotes/brackets and trailing sentence punctuation
  candidate = candidate
    .replace(/^[<("'\s]+/, '')
    .replace(/[>)"'.,;!\s]+$/, '');

  // Prepend https:// if user pasted a bare Instagram hostname
  if (/^(?:www\.|m\.)?(?:instagram\.com|instagr\.am)\//i.test(candidate)) {
    candidate = `https://${candidate}`;
  }

  return candidate;
}

function stripTrackingParams(url: URL): string {
  const clean = new URL(url.toString());
  for (const key of Array.from(clean.searchParams.keys())) {
    if (TRACKING_QUERY_PARAMS.has(key.toLowerCase())) {
      clean.searchParams.delete(key);
    }
  }
  return clean.toString();
}

export function validateAndParseInstagramUrl(
  rawInput: string
):
  | { ok: true; parsed: ParsedInstagramUrl }
  | { ok: false; code: 'INVALID_URL' | 'UNSUPPORTED_LINK' | 'LOGIN_REQUIRED'; message: string } {
  const sanitized = sanitizeRawUrlInput(rawInput);
  if (!sanitized) {
    return {
      ok: false,
      code: 'INVALID_URL',
      message: 'Please paste a public Instagram URL first.',
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(sanitized);
  } catch {
    return {
      ok: false,
      code: 'INVALID_URL',
      message:
        'That does not look like a valid Instagram URL. Make sure it starts with instagram.com/ or https://www.instagram.com/.',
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
  if (isIpOrLocalHostname(host) || !ALLOWED_INSTAGRAM_HOSTS.has(host)) {
    return {
      ok: false,
      code: 'INVALID_URL',
      message: 'Please enter a link from instagram.com or instagr.am.',
    };
  }

  const pathname = parsed.pathname.replace(/\/+$/, '') || '/';
  const lowerPath = pathname.toLowerCase();

  // Detect explicit login / challenge redirects
  if (LOGIN_REQUIRED_PATHS.some((prefix) => lowerPath === prefix.replace(/\/$/, '') || lowerPath.startsWith(prefix))) {
    return {
      ok: false,
      code: 'LOGIN_REQUIRED',
      message:
        'Instagram requires login to view this link. Private, age-restricted, or session-gated posts cannot be downloaded.',
    };
  }

  if (UNSUPPORTED_PATHS.some((prefix) => lowerPath.startsWith(prefix))) {
    return {
      ok: false,
      code: 'UNSUPPORTED_LINK',
      message: 'Account menus, direct messages, explore feeds, and settings pages cannot be downloaded.',
    };
  }

  // Share links: /share/{token} or /share/{kind}/{token}
  const typedShareMatch = pathname.match(/^\/share\/(reel|reels|p|video|tv|story|stories)\/([A-Za-z0-9._=-]{4,64})$/i);
  if (typedShareMatch) {
    const rawKind = typedShareMatch[1].toLowerCase();
    const token = typedShareMatch[2];
    const shareHint: ParsedInstagramUrl['shareHint'] =
      rawKind === 'reel' || rawKind === 'reels'
        ? 'reel'
        : rawKind === 'story' || rawKind === 'stories'
          ? 'story'
          : rawKind === 'video' || rawKind === 'tv'
            ? 'video'
            : 'post';
    return {
      ok: true,
      parsed: {
        normalizedUrl: `https://www.instagram.com/share/${rawKind}/${token}`,
        detectedType: 'share',
        shareHint,
      },
    };
  }

  const shareMatch = pathname.match(/^\/share\/([A-Za-z0-9._=-]{4,64})$/i);
  if (shareMatch) {
    return {
      ok: true,
      parsed: {
        normalizedUrl: `https://www.instagram.com/share/${shareMatch[1]}`,
        detectedType: 'share',
      },
    };
  }

  // Reels (/reel/:code, /reels/:code, /:username/reel/:code)
  const reelMatch = pathname.match(/^(?:\/[A-Za-z0-9._]{1,40})?\/(?:reel|reels)\/([A-Za-z0-9_-]{5,32})$/i);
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

  // Standard posts (/p/:code or /:username/p/:code)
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

  // Generic single-segment profile URL check (clearly explain why unsupported)
  if (/^\/[A-Za-z0-9._]{1,30}$/.test(pathname)) {
    return {
      ok: false,
      code: 'UNSUPPORTED_LINK',
      message:
        'Instagram profile pages cannot be downloaded directly. Open a specific Reel, Story, Video, or Post and copy its link.',
    };
  }

  return {
    ok: false,
    code: 'UNSUPPORTED_LINK',
    message:
      'Unsupported Instagram link format. Accepted formats include /share/..., /reel/..., /reels/..., /p/..., /stories/..., and /tv/....',
  };
}

type ShareResolveOutcome =
  | {
      ok: true;
      parsed: ParsedInstagramUrl;
      resolution: UrlResolutionInfo;
    }
  | {
      ok: false;
      status: number;
      code: IgErrorCode;
      message: string;
      resolution: UrlResolutionInfo;
    };

function buildSanitizedHopUrl(url: URL): string {
  return stripTrackingParams(url);
}

/**
 * Safely resolves an Instagram /share/ URL by following only verified
 * Instagram domain redirects with strict hop limits and timeouts.
 * Never guesses shortcodes and never bypasses logins or access controls.
 */
export async function resolveInstagramShareUrl(
  originalRawUrl: string,
  normalizedShareUrl: string
): Promise<ShareResolveOutcome> {
  pruneShareCache();
  const cached = shareResolutionCache.get(normalizedShareUrl);
  if (cached && cached.expiresAt > Date.now()) {
    if (cached.result.ok) {
      return {
        ...cached.result,
        resolution: {
          ...cached.result.resolution,
          originalUrl: originalRawUrl,
          fromCache: true,
        },
      };
    }
    return {
      ...cached.result,
      resolution: {
        ...cached.result.resolution,
        originalUrl: originalRawUrl,
        fromCache: true,
      },
    };
  }

  const redirectChain: string[] = [normalizedShareUrl];
  let currentUrl = normalizedShareUrl;
  let lastHttpStatus: number | undefined;
  let resolvedParsed: ParsedInstagramUrl | null = null;
  let failCode: IgErrorCode | null = null;
  let failStatus = 502;
  let failMessage = '';

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SHARE_RESOLVE_TIMEOUT_MS);

  try {
    for (let hop = 0; hop < SHARE_MAX_REDIRECTS; hop++) {
      const checkSafe = isVerifiedInstagramUrl(currentUrl);
      if (!checkSafe.ok) {
        failCode = 'SHARE_RESOLVE_FAILED';
        failStatus = 400;
        failMessage = `The share link redirected to an unverified destination and was blocked for safety (${checkSafe.reason}).`;
        break;
      }

      // Use HEAD first to minimize bandwidth; retry with GET if server rejects HEAD
      let response = await fetch(checkSafe.url.toString(), {
        method: 'HEAD',
        redirect: 'manual',
        signal: controller.signal,
        headers: {
          'User-Agent':
            'Mozilla/5.0 (compatible; RajSocialBoxLinkResolver/1.0; +https://rajsocialbox.online)',
          Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.8',
        },
      });

      if (response.status === 405 || response.status === 403 || response.status === 400) {
        await response.body?.cancel().catch(() => {});
        response = await fetch(checkSafe.url.toString(), {
          method: 'GET',
          redirect: 'manual',
          signal: controller.signal,
          headers: {
            'User-Agent':
              'Mozilla/5.0 (compatible; RajSocialBoxLinkResolver/1.0; +https://rajsocialbox.online)',
            Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.8',
          },
        });
      }

      lastHttpStatus = response.status;
      const locationHeader = response.headers.get('location');
      await response.body?.cancel().catch(() => {});

      if (response.status >= 300 && response.status < 400 && locationHeader) {
        let nextUrlObj: URL;
        try {
          nextUrlObj = new URL(locationHeader, checkSafe.url.toString());
        } catch {
          failCode = 'SHARE_RESOLVE_FAILED';
          failStatus = 502;
          failMessage = 'Instagram returned an invalid redirect address for this share link.';
          break;
        }

        const safeNext = isVerifiedInstagramUrl(nextUrlObj.toString());
        if (!safeNext.ok) {
          failCode = 'SHARE_RESOLVE_FAILED';
          failStatus = 400;
          failMessage = 'This share link redirected outside Instagram and was stopped for security.';
          break;
        }

        const cleanNextStr = buildSanitizedHopUrl(safeNext.url);
        if (!redirectChain.includes(cleanNextStr)) {
          redirectChain.push(cleanNextStr);
        }

        const nextParsed = validateAndParseInstagramUrl(cleanNextStr);
        if (!nextParsed.ok) {
          if (nextParsed.code === 'LOGIN_REQUIRED') {
            failCode = 'LOGIN_REQUIRED';
            failStatus = 403;
            failMessage = nextParsed.message;
            break;
          }
          failCode = 'UNSUPPORTED_LINK';
          failStatus = 400;
          failMessage = `The share link resolved to an unsupported Instagram page (${safeNext.url.pathname}).`;
          break;
        }

        if (nextParsed.parsed.detectedType !== 'share') {
          resolvedParsed = nextParsed.parsed;
          break;
        }

        // Still another /share/ hop — follow it
        currentUrl = nextParsed.parsed.normalizedUrl;
        continue;
      }

      if (response.status === 404 || response.status === 410) {
        failCode = 'CONTENT_DELETED';
        failStatus = 404;
        failMessage =
          'This Instagram share link appears to be expired, removed, or invalid (Instagram returned not found).';
        break;
      }

      if (response.status === 429) {
        failCode = 'RATE_LIMITED';
        failStatus = 429;
        failMessage =
          'Instagram temporarily rate-limited link resolution. Please wait a minute and try again.';
        break;
      }

      if (response.status >= 500) {
        failCode = 'INSTAGRAM_UNAVAILABLE';
        failStatus = 502;
        failMessage =
          'Instagram appears temporarily unavailable right now. Please try again in a few moments.';
        break;
      }

      // Non-redirect 200 without leaving /share/ indicates restricted/interstitial response
      failCode = 'SHARE_RESOLVE_FAILED';
      failStatus = 422;
      failMessage =
        'Instagram did not return a direct redirect for this share link. It may require login, be expired, or belong to a private account. Try copying the direct post/Reel link from the browser address bar.';
      break;
    }

    if (!resolvedParsed && !failCode) {
      failCode = 'SHARE_RESOLVE_FAILED';
      failStatus = 502;
      failMessage =
        'This share link exceeded the maximum redirect limit without reaching a valid post or Reel.';
    }
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      failCode = 'UPSTREAM_TIMEOUT';
      failStatus = 504;
      failMessage = 'Resolving the Instagram share link timed out. Please try again shortly.';
    } else {
      failCode = 'SHARE_RESOLVE_FAILED';
      failStatus = 502;
      failMessage =
        'Unable to reach Instagram to resolve this share link right now. Please check your connection or paste the direct post/Reel URL.';
    }
  } finally {
    clearTimeout(timer);
  }

  const outcome: ShareResolveOutcome = resolvedParsed
    ? {
        ok: true,
        parsed: resolvedParsed,
        resolution: {
          originalUrl: originalRawUrl,
          wasShareLink: true,
          normalizedInputUrl: normalizedShareUrl,
          resolvedUrl: resolvedParsed.normalizedUrl,
          redirectChain,
          hopCount: Math.max(0, redirectChain.length - 1),
          detectedContentType: resolvedParsed.detectedType,
          shortcode: resolvedParsed.shortcode,
          httpStatus: lastHttpStatus,
          fromCache: false,
        },
      }
    : {
        ok: false,
        status: failStatus,
        code: failCode || 'SHARE_RESOLVE_FAILED',
        message: failMessage || 'The Instagram share link could not be resolved.',
        resolution: {
          originalUrl: originalRawUrl,
          wasShareLink: true,
          normalizedInputUrl: normalizedShareUrl,
          resolvedUrl: redirectChain.length > 1 ? redirectChain[redirectChain.length - 1] : null,
          redirectChain,
          hopCount: Math.max(0, redirectChain.length - 1),
          detectedContentType: 'unknown',
          httpStatus: lastHttpStatus,
          fromCache: false,
        },
      };

  // Cache only definitive results or short-lived failures (skip timeouts/5xx)
  if (outcome.ok || outcome.code === 'CONTENT_DELETED' || outcome.code === 'LOGIN_REQUIRED') {
    shareResolutionCache.set(normalizedShareUrl, {
      expiresAt: Date.now() + SHARE_CACHE_TTL_MS,
      result: outcome,
    });
  }

  return outcome;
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
  } else if (
    typeof root.url === 'string' ||
    typeof root.video_url === 'string' ||
    typeof root.download_url === 'string'
  ) {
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
      (detectedType === 'reel' || detectedType === 'video'
        ? !rawType.includes('image') && !rawType.includes('photo')
        : false);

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
          format:
            typeof qr.format === 'string' ? qr.format.toUpperCase() : inferFormatFromUrl(qUrl, type),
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
    thumbnailUrl:
      rootThumbnail && isSafeMediaDownloadUrl(rootThumbnail).ok
        ? rootThumbnail
        : items[0]?.thumbnailUrl,
  };
}

function classifyProviderErrorText(rawText: string, detectedType: IgDetectedType): {
  code: IgErrorCode;
  status: number;
  message: string;
} {
  const lower = rawText.toLowerCase();
  if (lower.includes('private')) {
    return {
      code: 'PRIVATE_ACCOUNT',
      status: 403,
      message: 'This Instagram account or post is private and cannot be downloaded.',
    };
  }
  if (lower.includes('login') || lower.includes('checkpoint') || lower.includes('challenge')) {
    return {
      code: 'LOGIN_REQUIRED',
      status: 403,
      message: 'Instagram requires login or verification to access this content.',
    };
  }
  if (detectedType === 'story' && (lower.includes('expire') || lower.includes('not found'))) {
    return {
      code: 'EXPIRED_STORY',
      status: 404,
      message: 'This Instagram Story could not be found or has expired after 24 hours.',
    };
  }
  if (lower.includes('deleted') || lower.includes('not found') || lower.includes('removed')) {
    return {
      code: 'CONTENT_DELETED',
      status: 404,
      message: 'This Instagram post appears to be deleted or unavailable.',
    };
  }
  return {
    code: 'UPSTREAM_ERROR',
    status: 502,
    message: 'The media processing API could not retrieve this content right now.',
  };
}

export async function resolveInstagramMedia(
  rawUrl: string,
  options?: { resolveOnly?: boolean }
): Promise<ResolveMediaResult> {
  const originalRawUrl = (rawUrl || '').trim();
  const validated = validateAndParseInstagramUrl(originalRawUrl);
  if (!validated.ok) {
    return {
      ok: false,
      status: validated.code === 'LOGIN_REQUIRED' ? 403 : 400,
      code: validated.code,
      message: validated.message,
    };
  }

  let effectiveParsed = validated.parsed;
  let resolution: UrlResolutionInfo = {
    originalUrl: originalRawUrl,
    wasShareLink: validated.parsed.detectedType === 'share',
    normalizedInputUrl: validated.parsed.normalizedUrl,
    resolvedUrl: validated.parsed.detectedType === 'share' ? null : validated.parsed.normalizedUrl,
    redirectChain: [validated.parsed.normalizedUrl],
    hopCount: 0,
    detectedContentType: validated.parsed.detectedType,
    shortcode: validated.parsed.shortcode,
  };

  // Step 1: Securely resolve /share/ URLs through verified Instagram redirects FIRST
  if (validated.parsed.detectedType === 'share') {
    const shareOutcome = await resolveInstagramShareUrl(
      originalRawUrl,
      validated.parsed.normalizedUrl
    );
    if (!shareOutcome.ok) {
      return {
        ok: false,
        status: shareOutcome.status,
        code: shareOutcome.code,
        message: shareOutcome.message,
        resolution: shareOutcome.resolution,
      };
    }
    effectiveParsed = shareOutcome.parsed;
    resolution = shareOutcome.resolution;
  }

  // Step 2: Check whether an authorized server-side media provider is configured
  const status = getProviderStatus();
  if (!status.configured) {
    return {
      ok: false,
      status: 503,
      code: 'PROVIDER_NOT_CONFIGURED',
      message: resolution.wasShareLink
        ? `Share link resolved successfully to ${resolution.resolvedUrl} (${resolution.detectedContentType.toUpperCase()}). Live media preview and downloads require configuring the server-side media provider credentials.`
        : 'Link validation passed. Live Instagram media downloads are not yet active because the server-side media provider credentials have not been configured.',
      missingEnvVars: status.missingEnvVars,
      resolution,
    };
  }

  if (options?.resolveOnly) {
    return {
      ok: false,
      status: 200,
      code: 'UPSTREAM_ERROR',
      message: 'Link resolved successfully.',
      resolution,
    };
  }

  // Step 3: Call configured media provider API with the final validated canonical URL
  const apiUrlRaw = process.env.INSTAGRAM_MEDIA_API_URL!.trim();
  const apiKey = process.env.INSTAGRAM_MEDIA_API_KEY!.trim();
  const apiHost = process.env.INSTAGRAM_MEDIA_API_HOST?.trim();

  let targetUrl: URL;
  try {
    if (apiUrlRaw.includes('{url}')) {
      targetUrl = new URL(apiUrlRaw.replace('{url}', encodeURIComponent(effectiveParsed.normalizedUrl)));
    } else {
      targetUrl = new URL(apiUrlRaw);
      if (!targetUrl.searchParams.has('url')) {
        targetUrl.searchParams.set('url', effectiveParsed.normalizedUrl);
      }
    }
  } catch {
    return {
      ok: false,
      status: 500,
      code: 'UPSTREAM_ERROR',
      message: 'The configured server media API URL is invalid.',
      resolution,
    };
  }

  if (targetUrl.protocol !== 'https:' && targetUrl.protocol !== 'http:') {
    return {
      ok: false,
      status: 500,
      code: 'UPSTREAM_ERROR',
      message: 'The configured server media API URL must use HTTP or HTTPS.',
      resolution,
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
        code: effectiveParsed.detectedType === 'story' ? 'EXPIRED_STORY' : 'CONTENT_DELETED',
        message:
          effectiveParsed.detectedType === 'story'
            ? 'This Instagram Story could not be found or has already expired (Stories expire after 24 hours).'
            : 'This Instagram post appears to be deleted, expired, or unavailable.',
        resolution,
      };
    }

    if (upstream.status === 429) {
      return {
        ok: false,
        status: 429,
        code: 'RATE_LIMITED',
        message: 'The media processing service rate limit was reached. Please try again in a minute.',
        resolution,
      };
    }

    if (upstream.status === 401 || upstream.status === 403) {
      const bodyText = await upstream.text().catch(() => '');
      const classified = classifyProviderErrorText(bodyText, effectiveParsed.detectedType);
      return {
        ok: false,
        status: classified.code === 'UPSTREAM_ERROR' ? 502 : classified.status,
        code: classified.code,
        message:
          classified.code === 'UPSTREAM_ERROR'
            ? 'The configured media API rejected the request. Verify INSTAGRAM_MEDIA_API_KEY and INSTAGRAM_MEDIA_API_HOST on the server.'
            : classified.message,
        resolution,
      };
    }

    if (upstream.status >= 500) {
      return {
        ok: false,
        status: 502,
        code: 'INSTAGRAM_UNAVAILABLE',
        message: 'The media service or Instagram is temporarily unavailable. Please try again shortly.',
        resolution,
      };
    }

    if (!upstream.ok) {
      return {
        ok: false,
        status: 502,
        code: 'UPSTREAM_ERROR',
        message: 'The media processing API returned an unexpected error.',
        resolution,
      };
    }

    const payload = (await upstream.json()) as Record<string, unknown>;
    const normalized = extractItemsFromProviderPayload(payload, effectiveParsed.detectedType);

    if (normalized.items.length === 0) {
      const msgHint =
        typeof payload.message === 'string'
          ? payload.message
          : typeof payload.error === 'string'
            ? payload.error
            : '';
      const classified = classifyProviderErrorText(msgHint, effectiveParsed.detectedType);
      return {
        ok: false,
        status: classified.status === 502 ? 404 : classified.status,
        code:
          classified.code !== 'UPSTREAM_ERROR'
            ? classified.code
            : effectiveParsed.detectedType === 'story'
              ? 'EXPIRED_STORY'
              : 'PRIVATE_ACCOUNT',
        message:
          classified.code !== 'UPSTREAM_ERROR'
            ? classified.message
            : 'No downloadable public media was returned for this link. The account may be private, login-restricted, or unsupported.',
        resolution,
      };
    }

    const finalMediaType: ResolveMediaSuccess['mediaType'] =
      normalized.items.length > 1
        ? 'carousel'
        : effectiveParsed.detectedType === 'reel'
          ? 'reel'
          : effectiveParsed.detectedType === 'story'
            ? 'story'
            : normalized.items[0].type === 'video'
              ? 'video'
              : 'photo';

    return {
      ok: true,
      sourceUrl: effectiveParsed.normalizedUrl,
      mediaType: finalMediaType,
      title: normalized.title,
      authorHandle: normalized.authorHandle,
      thumbnailUrl: normalized.thumbnailUrl,
      items: normalized.items,
      providerName: targetUrl.hostname,
      resolution: {
        ...resolution,
        detectedContentType: finalMediaType,
      },
    };
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return {
        ok: false,
        status: 504,
        code: 'UPSTREAM_TIMEOUT',
        message: 'The request timed out while processing media details. Please try again.',
        resolution,
      };
    }
    return {
      ok: false,
      status: 502,
      code: 'UPSTREAM_ERROR',
      message: 'Unable to reach the configured media API right now. Please try again later.',
      resolution,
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

  const cleanBase =
    base.replace(/\.(mp4|mov|webm|jpg|jpeg|png|webp)$/i, '') || 'rajsocialbox-instagram';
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
        return {
          ok: false,
          status: 502,
          message: 'The media file could not be retrieved from the source.',
        };
      }

      const contentType = (response.headers.get('content-type') || 'application/octet-stream')
        .split(';')[0]
        .trim()
        .toLowerCase();
      const allowedMime =
        contentType.startsWith('video/') ||
        contentType.startsWith('image/') ||
        contentType === 'application/octet-stream';

      if (!allowedMime) {
        clearTimeout(timer);
        return {
          ok: false,
          status: 400,
          message: 'The requested file type is not supported for download.',
        };
      }

      const lengthHeader = response.headers.get('content-length');
      const contentLength = lengthHeader ? Number(lengthHeader) : undefined;
      if (contentLength && Number.isFinite(contentLength) && contentLength > MAX_DOWNLOAD_BYTES) {
        clearTimeout(timer);
        return {
          ok: false,
          status: 413,
          message: 'This media file exceeds the maximum supported download size.',
        };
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
    return {
      ok: false,
      status: 502,
      message: 'Too many redirects while loading the media file.',
    };
  } catch (err) {
    clearTimeout(timer);
    if (err instanceof Error && err.name === 'AbortError') {
      return {
        ok: false,
        status: 504,
        message: 'Download timed out. Please check your connection and try again.',
      };
    }
    return {
      ok: false,
      status: 502,
      message: 'Unable to stream the requested media file right now.',
    };
  }
}
