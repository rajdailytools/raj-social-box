export type IgMediaTab = 'reels' | 'stories' | 'videos' | 'photos' | 'carousel';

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
  status?: number;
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

export interface ProviderStatusResponse {
  configured: boolean;
  missingEnvVars: string[];
}

export interface TabMeta {
  id: IgMediaTab;
  label: string;
  shortDesc: string;
  exampleUrl: string;
  instructions: string;
  acceptedPatternHint: string;
}

export const IG_MEDIA_TABS: TabMeta[] = [
  {
    id: 'reels',
    label: 'Reels',
    shortDesc: 'Save public vertical short-form Instagram Reels in original available MP4 quality.',
    exampleUrl: 'https://www.instagram.com/reel/EXAMPLECODE/',
    instructions: 'Open the Reel on Instagram, tap Share or the three dots, choose Copy Link, and paste it above.',
    acceptedPatternHint: 'Accepts /reel/... or /reels/... links from public accounts.',
  },
  {
    id: 'stories',
    label: 'Stories',
    shortDesc: 'Retrieve active public Stories and Highlights before they expire after 24 hours.',
    exampleUrl: 'https://www.instagram.com/stories/username/1234567890/',
    instructions: 'Copy the link of an active public Story or Highlight share URL. Private or expired Stories cannot be fetched.',
    acceptedPatternHint: 'Accepts /stories/username/id/ or /s/... links.',
  },
  {
    id: 'videos',
    label: 'Videos',
    shortDesc: 'Preview and save public feed videos and long-form Instagram TV clips.',
    exampleUrl: 'https://www.instagram.com/tv/EXAMPLECODE/',
    instructions: 'Open the video post on Instagram, tap Copy Link, and paste the full URL into the box above.',
    acceptedPatternHint: 'Accepts /tv/..., /video/..., or video /p/... links.',
  },
  {
    id: 'photos',
    label: 'Photos',
    shortDesc: 'Preview and download public single-image Instagram feed posts in their original resolution.',
    exampleUrl: 'https://www.instagram.com/p/EXAMPLECODE/',
    instructions: 'Tap the three dots above a public Instagram photo post, select Link / Copy Link, and paste it here.',
    acceptedPatternHint: 'Accepts public /p/... post links.',
  },
  {
    id: 'carousel',
    label: 'Carousel',
    shortDesc: 'View and save individual photos or videos inside a multi-slide public Instagram post.',
    exampleUrl: 'https://www.instagram.com/p/EXAMPLECODE/',
    instructions: 'Copy the link from any multi-slide public post. Each returned slide displays its own preview and download button.',
    acceptedPatternHint: 'Accepts public multi-media /p/... links.',
  },
];

const ALLOWED_HOSTS = new Set([
  'instagram.com',
  'www.instagram.com',
  'm.instagram.com',
  'instagr.am',
]);

const UNSUPPORTED_PREFIXES = [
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

export type DetectedIgKind = 'reel' | 'story' | 'video' | 'post';

export interface ClientUrlValidationResult {
  valid: boolean;
  detectedKind?: DetectedIgKind;
  normalizedUrl?: string;
  error?: string;
  tabWarning?: string;
}

export function validateInstagramUrlForTab(rawInput: string, activeTab: IgMediaTab): ClientUrlValidationResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {
      valid: false,
      error: 'Please paste a public Instagram link before clicking Download.',
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return {
      valid: false,
      error: 'That does not look like a complete URL. Copy the full link starting with https://www.instagram.com/.',
    };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return {
      valid: false,
      error: 'Only http:// and https:// links from Instagram are accepted.',
    };
  }

  const host = parsed.hostname.toLowerCase();
  if (!ALLOWED_HOSTS.has(host)) {
    return {
      valid: false,
      error: 'Only instagram.com and instagr.am links are supported here. Check that you copied the right URL.',
    };
  }

  const pathname = parsed.pathname.replace(/\/+$/, '') || '/';
  const lower = pathname.toLowerCase();

  if (UNSUPPORTED_PREFIXES.some((prefix) => lower.startsWith(prefix))) {
    return {
      valid: false,
      error: 'Private account menus, direct messages, and settings pages cannot be downloaded.',
    };
  }

  const reelMatch = pathname.match(/^(?:\/[A-Za-z0-9._]{1,40})?\/(?:reel|reels)\/([A-Za-z0-9_-]{5,32})$/i);
  if (reelMatch) {
    return {
      valid: true,
      detectedKind: 'reel',
      normalizedUrl: `https://www.instagram.com/reel/${reelMatch[1]}/`,
      tabWarning:
        activeTab !== 'reels'
          ? 'This looks like a Reel link. We will process it as a Reel for you.'
          : undefined,
    };
  }

  const storyMatch = pathname.match(/^\/stories\/([A-Za-z0-9._]{1,40})\/(\d{5,32})$/i);
  if (storyMatch) {
    return {
      valid: true,
      detectedKind: 'story',
      normalizedUrl: `https://www.instagram.com/stories/${storyMatch[1]}/${storyMatch[2]}/`,
      tabWarning:
        activeTab !== 'stories'
          ? 'This looks like a Story link. We will check it as a Story.'
          : undefined,
    };
  }

  const highlightMatch = pathname.match(/^\/s\/([A-Za-z0-9=_-]{5,64})$/i);
  if (highlightMatch) {
    return {
      valid: true,
      detectedKind: 'story',
      normalizedUrl: `https://www.instagram.com/s/${highlightMatch[1]}`,
      tabWarning:
        activeTab !== 'stories'
          ? 'This looks like a Story Highlight link. We will check it as a Story.'
          : undefined,
    };
  }

  const tvMatch = pathname.match(/^\/(?:tv|video)\/([A-Za-z0-9_-]{5,32})$/i);
  if (tvMatch) {
    return {
      valid: true,
      detectedKind: 'video',
      normalizedUrl: `https://www.instagram.com/tv/${tvMatch[1]}/`,
      tabWarning:
        activeTab !== 'videos'
          ? 'This looks like a video link. We will process it as a video.'
          : undefined,
    };
  }

  const postMatch = pathname.match(/^(?:\/[A-Za-z0-9._]{1,40})?\/p\/([A-Za-z0-9_-]{5,32})$/i);
  if (postMatch) {
    return {
      valid: true,
      detectedKind: 'post',
      normalizedUrl: `https://www.instagram.com/p/${postMatch[1]}/`,
      tabWarning:
        activeTab === 'stories'
          ? 'This is a regular post link (/p/), not a Story link (/stories/). We can still check this post.'
          : undefined,
    };
  }

  return {
    valid: false,
    error:
      'Please paste a direct link to a public Reel (/reel/...), Story (/stories/...), Video (/tv/...), or Post (/p/...). Profile pages are not supported.',
  };
}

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
