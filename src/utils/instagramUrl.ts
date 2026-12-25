export type IgMediaTab = 'reels' | 'stories' | 'videos' | 'photos' | 'carousel';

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
  | 'QUOTA_EXCEEDED'
  | 'PROVIDER_NOT_CONFIGURED'
  | 'BACKEND_UNREACHABLE'
  | 'UPSTREAM_ERROR'
  | 'UPSTREAM_TIMEOUT';

export interface MediaQualityOption {
  label: string;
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
  detectedContentType: 'share' | 'reel' | 'story' | 'video' | 'photo' | 'carousel' | 'post' | 'unknown';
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
  status?: number;
  code: IgErrorCode;
  message: string;
  missingEnvVars?: string[];
  resolution?: UrlResolutionInfo;
}

export interface ProviderStatusResponse {
  configured: boolean;
  provider?: 'saveapi' | 'custom' | null;
  missingEnvVars: string[];
}

export interface TabMeta {
  id: IgMediaTab;
  label: string;
  shortLabel: string;
  shortDesc: string;
  exampleUrl: string;
  instructions: string;
  acceptedPatternHint: string;
}

export const IG_MEDIA_TABS: TabMeta[] = [
  {
    id: 'reels',
    label: 'Instagram Reels',
    shortLabel: 'Reels',
    shortDesc: 'Save public vertical short-form Instagram Reels in original available MP4 quality.',
    exampleUrl: 'https://www.instagram.com/reel/EXAMPLECODE/',
    instructions:
      'Open the Reel on Instagram, tap Share → Copy Link, and paste it above. Both direct /reel/ and mobile /share/ links are accepted.',
    acceptedPatternHint: 'Accepts /reel/..., /reels/..., and mobile /share/... links.',
  },
  {
    id: 'stories',
    label: 'Instagram Stories',
    shortLabel: 'Stories',
    shortDesc: 'Retrieve active public Stories and Highlights before they expire after 24 hours.',
    exampleUrl: 'https://www.instagram.com/stories/username/1234567890/',
    instructions:
      'Copy the link of an active public Story, Highlight, or Story /share/ URL. Private or expired Stories cannot be fetched.',
    acceptedPatternHint: 'Accepts /stories/username/id/, /s/..., and /share/... links.',
  },
  {
    id: 'videos',
    label: 'Instagram Videos',
    shortLabel: 'Videos',
    shortDesc: 'Preview and save public feed videos and long-form Instagram TV clips.',
    exampleUrl: 'https://www.instagram.com/tv/EXAMPLECODE/',
    instructions:
      'Open the video post on Instagram, tap Copy Link, and paste it here. Share links are resolved automatically.',
    acceptedPatternHint: 'Accepts /tv/..., /video/..., video /p/..., and /share/... links.',
  },
  {
    id: 'photos',
    label: 'Instagram Photos',
    shortLabel: 'Photos',
    shortDesc: 'Preview and download public single-image Instagram feed posts in original available resolution.',
    exampleUrl: 'https://www.instagram.com/p/EXAMPLECODE/',
    instructions:
      'Tap the three dots above a public Instagram photo post, select Copy Link, and paste it into the input box.',
    acceptedPatternHint: 'Accepts public /p/... and /share/... post links.',
  },
  {
    id: 'carousel',
    label: 'Instagram Carousel Posts',
    shortLabel: 'Carousel',
    shortDesc: 'View and save individual photos or videos inside a multi-slide public Instagram post.',
    exampleUrl: 'https://www.instagram.com/p/EXAMPLECODE/',
    instructions:
      'Copy the link from any multi-slide public post. Each returned slide displays its own preview and download button.',
    acceptedPatternHint: 'Accepts public multi-media /p/... and /share/... links.',
  },
];

const ALLOWED_HOSTS = new Set([
  'instagram.com',
  'www.instagram.com',
  'm.instagram.com',
  'instagr.am',
]);

const LOGIN_PATHS = [
  '/accounts/login',
  '/accounts/emailsignup',
  '/challenge/',
  '/consent/',
  '/auth/',
  '/login/',
];

const UNSUPPORTED_PREFIXES = [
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

export type DetectedIgKind = 'share' | 'reel' | 'story' | 'video' | 'post';

export interface ClientUrlValidationResult {
  valid: boolean;
  detectedKind?: DetectedIgKind;
  shareHint?: 'reel' | 'post' | 'video' | 'story';
  normalizedUrl?: string;
  error?: string;
  errorCode?: 'INVALID_URL' | 'UNSUPPORTED_LINK' | 'LOGIN_REQUIRED';
  tabNotice?: string;
}

export function extractInstagramUrlFromText(rawInput: string): string {
  const trimmed = rawInput.trim();
  if (!trimmed) return '';

  // Handle share text copied from mobile apps containing surrounding text
  const embedded = trimmed.match(/https?:\/\/(?:www\.|m\.)?(?:instagram\.com|instagr\.am)\/[^\s"'<>]+/i);
  let candidate = embedded ? embedded[0] : trimmed;

  candidate = candidate
    .replace(/^[<("'\s]+/, '')
    .replace(/[>)"'.,;!\s]+$/, '');

  // Handle bare domain without protocol (e.g., instagram.com/share/EPp6ptHlv)
  if (/^(?:www\.|m\.)?(?:instagram\.com|instagr\.am)\//i.test(candidate)) {
    candidate = `https://${candidate}`;
  }

  return candidate;
}

export function validateInstagramUrlForTab(
  rawInput: string,
  activeTab: IgMediaTab
): ClientUrlValidationResult {
  const cleaned = extractInstagramUrlFromText(rawInput);
  if (!cleaned) {
    return {
      valid: false,
      errorCode: 'INVALID_URL',
      error: 'Please paste a public Instagram link before clicking Download.',
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(cleaned);
  } catch {
    return {
      valid: false,
      errorCode: 'INVALID_URL',
      error:
        'That does not look like a complete Instagram URL. Paste a link such as https://www.instagram.com/share/..., /reel/..., /p/..., /stories/..., or /tv/....',
    };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return {
      valid: false,
      errorCode: 'INVALID_URL',
      error: 'Only http:// and https:// links from Instagram are accepted.',
    };
  }

  const host = parsed.hostname.toLowerCase();
  if (!ALLOWED_HOSTS.has(host)) {
    return {
      valid: false,
      errorCode: 'INVALID_URL',
      error: 'Only instagram.com and instagr.am links are supported. Check that you copied an Instagram link.',
    };
  }

  const pathname = parsed.pathname.replace(/\/+$/, '') || '/';
  const lower = pathname.toLowerCase();

  if (LOGIN_PATHS.some((prefix) => lower === prefix.replace(/\/$/, '') || lower.startsWith(prefix))) {
    return {
      valid: false,
      errorCode: 'LOGIN_REQUIRED',
      error:
        'This looks like an Instagram login or verification page. Paste a link to a public post, Reel, Story, Video, or /share/ URL instead.',
    };
  }

  if (UNSUPPORTED_PREFIXES.some((prefix) => lower.startsWith(prefix))) {
    return {
      valid: false,
      errorCode: 'UNSUPPORTED_LINK',
      error: 'Account menus, direct messages, explore feeds, and settings pages cannot be downloaded.',
    };
  }

  // Mobile & web Share URLs: /share/{kind}/{token} or /share/{token}
  const typedShareMatch = pathname.match(
    /^\/share\/(reel|reels|p|video|tv|story|stories)\/([A-Za-z0-9._=-]{4,64})$/i
  );
  if (typedShareMatch) {
    const rawKind = typedShareMatch[1].toLowerCase();
    const token = typedShareMatch[2];
    const shareHint: ClientUrlValidationResult['shareHint'] =
      rawKind === 'reel' || rawKind === 'reels'
        ? 'reel'
        : rawKind === 'story' || rawKind === 'stories'
          ? 'story'
          : rawKind === 'video' || rawKind === 'tv'
            ? 'video'
            : 'post';
    return {
      valid: true,
      detectedKind: 'share',
      shareHint,
      normalizedUrl: `https://www.instagram.com/share/${rawKind}/${token}`,
      tabNotice:
        'Instagram share link detected. We will securely resolve the final destination and detect the exact content type automatically.',
    };
  }

  const shareMatch = pathname.match(/^\/share\/([A-Za-z0-9._=-]{4,64})$/i);
  if (shareMatch) {
    return {
      valid: true,
      detectedKind: 'share',
      normalizedUrl: `https://www.instagram.com/share/${shareMatch[1]}`,
      tabNotice:
        'Instagram share link detected. Click Download to securely resolve the redirect and identify the content type automatically.',
    };
  }

  // Reels (/reel/:code, /reels/:code, /:username/reel/:code)
  const reelMatch = pathname.match(
    /^(?:\/[A-Za-z0-9._]{1,40})?\/(?:reel|reels)\/([A-Za-z0-9_-]{5,32})$/i
  );
  if (reelMatch) {
    return {
      valid: true,
      detectedKind: 'reel',
      normalizedUrl: `https://www.instagram.com/reel/${reelMatch[1]}/`,
      tabNotice:
        activeTab !== 'reels'
          ? 'Detected Instagram Reel link — we will process it automatically as a Reel.'
          : undefined,
    };
  }

  // Stories & highlights
  const storyMatch = pathname.match(/^\/stories\/([A-Za-z0-9._]{1,40})\/(\d{5,32})$/i);
  if (storyMatch) {
    return {
      valid: true,
      detectedKind: 'story',
      normalizedUrl: `https://www.instagram.com/stories/${storyMatch[1]}/${storyMatch[2]}/`,
      tabNotice:
        activeTab !== 'stories'
          ? 'Detected Instagram Story link — we will process it automatically as a Story.'
          : undefined,
    };
  }

  const highlightMatch = pathname.match(/^\/s\/([A-Za-z0-9=_-]{5,64})$/i);
  if (highlightMatch) {
    return {
      valid: true,
      detectedKind: 'story',
      normalizedUrl: `https://www.instagram.com/s/${highlightMatch[1]}`,
      tabNotice:
        activeTab !== 'stories'
          ? 'Detected Instagram Highlight link — we will check it as a Story.'
          : undefined,
    };
  }

  // Videos / IGTV
  const tvMatch = pathname.match(/^\/(?:tv|video)\/([A-Za-z0-9_-]{5,32})$/i);
  if (tvMatch) {
    return {
      valid: true,
      detectedKind: 'video',
      normalizedUrl: `https://www.instagram.com/tv/${tvMatch[1]}/`,
      tabNotice:
        activeTab !== 'videos'
          ? 'Detected Instagram Video (/tv/) link — we will process it automatically as a Video.'
          : undefined,
    };
  }

  // Standard posts (/p/:code or /:username/p/:code)
  const postMatch = pathname.match(/^(?:\/[A-Za-z0-9._]{1,40})?\/p\/([A-Za-z0-9_-]{5,32})$/i);
  if (postMatch) {
    return {
      valid: true,
      detectedKind: 'post',
      normalizedUrl: `https://www.instagram.com/p/${postMatch[1]}/`,
      tabNotice:
        activeTab === 'stories'
          ? 'Detected Instagram post link (/p/) instead of a Story link — we can still check this post.'
          : undefined,
    };
  }

  if (/^\/[A-Za-z0-9._]{1,30}$/.test(pathname)) {
    return {
      valid: false,
      errorCode: 'UNSUPPORTED_LINK',
      error:
        'Instagram profile pages cannot be downloaded directly. Open a specific Reel, Story, Video, or Post and copy its link.',
    };
  }

  return {
    valid: false,
    errorCode: 'UNSUPPORTED_LINK',
    error:
      'Supported link formats are /share/..., /reel/..., /reels/..., /p/..., /stories/..., and /tv/.... Check your link and try again.',
  };
}

export interface ErrorGuidance {
  title: string;
  tip: string;
}

export const IG_ERROR_GUIDANCE: Record<IgErrorCode, ErrorGuidance> = {
  INVALID_URL: {
    title: 'Invalid Instagram URL',
    tip: 'Copy the full link using Instagram’s Share → Copy Link button. Supported formats: /share/..., /reel/..., /reels/..., /p/..., /stories/..., and /tv/....',
  },
  SHARE_RESOLVE_FAILED: {
    title: 'Share URL Could Not Be Resolved',
    tip: 'The /share/ link did not redirect to a public Instagram post. Try opening the link in a browser, copying the final /reel/ or /p/ URL from the address bar, and pasting it here.',
  },
  PRIVATE_ACCOUNT: {
    title: 'Private Account or Restricted Media',
    tip: 'Private profiles and follower-only posts cannot be downloaded. Only publicly accessible content is supported.',
  },
  LOGIN_REQUIRED: {
    title: 'Instagram Login Required',
    tip: 'Instagram redirected this request to a login or verification screen. Logins, age-gated media, and Close Friends content cannot be accessed.',
  },
  EXPIRED_STORY: {
    title: 'Expired Story',
    tip: 'Standard Instagram Stories expire after 24 hours. Check whether the Story is still active or saved as a public Highlight.',
  },
  CONTENT_DELETED: {
    title: 'Deleted or Unavailable Content',
    tip: 'Open the link directly on Instagram to verify that the post has not been deleted, archived, or region-restricted.',
  },
  UNSUPPORTED_LINK: {
    title: 'Unsupported Instagram Content',
    tip: 'Profile pages, direct messages, Explore feeds, and account settings cannot be downloaded. Copy the link of an individual post, Reel, Story, or Video.',
  },
  INSTAGRAM_UNAVAILABLE: {
    title: 'Instagram Temporarily Unavailable',
    tip: 'Instagram or the upstream media provider returned a temporary error. Wait a minute and retry.',
  },
  RATE_LIMITED: {
    title: 'Rate Limit Reached',
    tip: 'Too many requests were made in a short time. Pause for 60 seconds before trying again.',
  },
  QUOTA_EXCEEDED: {
    title: 'API Quota Exhausted',
    tip: 'The server SaveAPI account has run out of credits for now. Top up credits in the SaveAPI dashboard to resume live media downloads.',
  },
  PROVIDER_NOT_CONFIGURED: {
    title: 'Media API Not Configured',
    tip: 'URL validation and share-link resolution work live right now. To enable actual media preview and MP4/image downloads, set SAVEAPI_KEY on the server.',
  },
  BACKEND_UNREACHABLE: {
    title: 'Backend API Endpoint Unavailable',
    tip: 'The frontend could not reach a running JSON backend at /api/instagram/resolve. If this site is hosted statically without the Node/Express server or serverless /api/instagram/ functions deployed, redeploy with the /api/instagram/ routes enabled.',
  },
  UPSTREAM_ERROR: {
    title: 'Media Processing Failed',
    tip: 'The configured media processing API encountered an error. Check your server API credentials and try again.',
  },
  UPSTREAM_TIMEOUT: {
    title: 'Request Timed Out',
    tip: 'Resolving the link or contacting the media provider took too long. Check your connection and retry.',
  },
};

export function formatDuration(seconds?: number): string | null {
  if (!seconds || !Number.isFinite(seconds) || seconds <= 0) return null;
  const total = Math.round(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function formatFileSize(bytes?: number): string | null {
  if (!bytes || !Number.isFinite(bytes) || bytes <= 0) return null;
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function buildServerDownloadUrl(mediaUrl: string, filenameBase: string): string {
  const params = new URLSearchParams({
    url: mediaUrl,
    filename: filenameBase,
  });
  return `/api/instagram/download?${params.toString()}`;
}

export function mapContentTypeToTab(
  type: UrlResolutionInfo['detectedContentType'] | undefined
): IgMediaTab | null {
  switch (type) {
    case 'reel':
      return 'reels';
    case 'story':
      return 'stories';
    case 'video':
      return 'videos';
    case 'photo':
      return 'photos';
    case 'carousel':
      return 'carousel';
    default:
      return null;
  }
}

export function formatContentTypeBadge(
  type: UrlResolutionInfo['detectedContentType'] | undefined
): string {
  switch (type) {
    case 'reel':
      return 'Instagram Reel';
    case 'story':
      return 'Instagram Story';
    case 'video':
      return 'Instagram Video';
    case 'photo':
      return 'Instagram Photo';
    case 'carousel':
      return 'Instagram Carousel';
    case 'post':
      return 'Instagram Post (/p/)';
    case 'share':
      return 'Instagram Share Link';
    default:
      return 'Unknown';
  }
}
