import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardPaste,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Film,
  HardDrive,
  Image as ImageIcon,
  Info,
  Instagram,
  Layers,
  Link2,
  Loader2,
  PlaySquare,
  ServerCog,
  Share2,
  Sparkles,
  Trash2,
  Video,
} from 'lucide-react';
import {
  buildServerDownloadUrl,
  formatContentTypeBadge,
  formatDuration,
  formatFileSize,
  IG_ERROR_GUIDANCE,
  IG_MEDIA_TABS,
  IgMediaTab,
  mapContentTypeToTab,
  NormalizedMediaItem,
  ProviderStatusResponse,
  ResolveMediaError,
  ResolveMediaSuccess,
  UrlResolutionInfo,
  validateInstagramUrlForTab,
} from '../../utils/instagramUrl';

const TOOL_CANONICAL_URL = 'https://rajsocialbox.online/instagram-video-downloader';

const TAB_ICONS: Record<IgMediaTab, React.ComponentType<{ className?: string }>> = {
  reels: PlaySquare,
  stories: Clock,
  videos: Video,
  photos: ImageIcon,
  carousel: Layers,
};

async function copyTextSafely(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
}

interface MediaItemCardProps {
  item: NormalizedMediaItem;
  index: number;
  total: number;
  sourceHandle?: string;
}

const MediaItemCard: React.FC<MediaItemCardProps> = ({ item, index, total, sourceHandle }) => {
  const [selectedQualityIndex, setSelectedQualityIndex] = useState(0);
  const [previewFailed, setPreviewFailed] = useState(false);
  const [copiedMedia, setCopiedMedia] = useState(false);
  const selectedQuality = item.qualities[selectedQualityIndex] ?? item.qualities[0];
  const durationLabel = formatDuration(item.durationSeconds);
  const sizeLabel = formatFileSize(selectedQuality?.fileSizeBytes ?? item.fileSizeBytes);
  const dimensions =
    selectedQuality?.width && selectedQuality?.height
      ? `${selectedQuality.width}×${selectedQuality.height}`
      : item.width && item.height
        ? `${item.width}×${item.height}`
        : null;

  const baseName = [
    'rajsocialbox',
    sourceHandle ? sourceHandle.replace(/[^a-z0-9._-]/gi, '') : 'instagram',
    item.type,
    total > 1 ? `slide-${index + 1}` : null,
  ]
    .filter(Boolean)
    .join('-');

  const downloadHref = buildServerDownloadUrl(selectedQuality.url, baseName);

  const handleCopyMediaUrl = async () => {
    const ok = await copyTextSafely(selectedQuality.url);
    if (ok) {
      setCopiedMedia(true);
      window.setTimeout(() => setCopiedMedia(false), 2000);
    }
  };

  return (
    <div className="rsb-glass rounded-2xl overflow-hidden border border-slate-200/80 dark:border-[#1E2E4A] flex flex-col">
      <div className="relative bg-slate-950/95 aspect-[4/5] sm:aspect-video w-full overflow-hidden flex items-center justify-center">
        {previewFailed ? (
          <div className="p-6 text-center space-y-2">
            {item.thumbnailUrl ? (
              <img
                src={item.thumbnailUrl}
                alt={total > 1 ? `Slide ${index + 1} thumbnail` : 'Media thumbnail'}
                className="max-h-44 mx-auto rounded-lg object-contain"
              />
            ) : item.type === 'video' ? (
              <Film className="w-10 h-10 text-[#00E5FF] mx-auto" />
            ) : (
              <ImageIcon className="w-10 h-10 text-[#FF6B00] mx-auto" />
            )}
            <p className="text-xs text-[#AAB4C5]">
              Browser preview could not play this file directly. Use Download or Open Direct Media below.
            </p>
          </div>
        ) : item.type === 'video' ? (
          <video
            controls
            playsInline
            preload="metadata"
            poster={item.thumbnailUrl}
            src={selectedQuality.url}
            onError={() => setPreviewFailed(true)}
            className="w-full h-full object-contain bg-black"
          />
        ) : (
          <img
            src={selectedQuality.url}
            alt={total > 1 ? `Carousel photo slide ${index + 1}` : 'Instagram photo preview'}
            loading="lazy"
            onError={() => setPreviewFailed(true)}
            className="w-full h-full object-contain bg-slate-950"
          />
        )}

        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide bg-black/75 text-white border border-white/15 backdrop-blur-sm">
            {item.type === 'video' ? (
              <Film className="w-3 h-3 text-[#00E5FF]" />
            ) : (
              <ImageIcon className="w-3 h-3 text-[#FF6B00]" />
            )}
            {total > 1 ? `Slide ${index + 1}` : item.type === 'video' ? 'Video' : 'Photo'}
          </span>
          <span className="inline-flex items-center px-2 py-1 rounded-full text-[11px] font-mono font-semibold bg-black/75 text-[#00E5FF] border border-white/15 backdrop-blur-sm">
            {selectedQuality.format}
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-5 flex flex-col gap-3.5 flex-1 justify-between">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#4B5B73] dark:text-[#AAB4C5]">
            {durationLabel && (
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#00E5FF]" />
                {durationLabel}
              </span>
            )}
            {dimensions && <span className="font-mono text-[11px]">{dimensions}</span>}
            {sizeLabel && (
              <span className="inline-flex items-center gap-1">
                <HardDrive className="w-3.5 h-3.5 text-[#FF6B00]" />
                {sizeLabel}
              </span>
            )}
          </div>

          {item.qualities.length > 1 ? (
            <div className="space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#4B5B73] dark:text-[#AAB4C5]">
                Available quality
              </p>
              <div className="flex flex-wrap gap-2">
                {item.qualities.map((q, qIdx) => (
                  <button
                    key={`${q.label}-${qIdx}`}
                    type="button"
                    onClick={() => {
                      setSelectedQualityIndex(qIdx);
                      setPreviewFailed(false);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      qIdx === selectedQualityIndex
                        ? 'bg-[#E1306C]/15 border-[#E1306C]/50 text-[#E1306C] dark:text-white'
                        : 'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-[#4B5B73] dark:text-[#AAB4C5] hover:border-[#00E5FF]/50'
                    }`}
                  >
                    {q.label} ({q.format})
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5]">
              Quality:{' '}
              <span className="font-semibold text-[#0F172A] dark:text-white">
                {selectedQuality.label}
              </span>
            </p>
          )}
        </div>

        <div className="space-y-2">
          <a
            href={downloadHref}
            download
            className="bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] hover:brightness-110 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-white shadow-lg shadow-[#E1306C]/20 transition-all active:scale-[0.99]"
          >
            <Download className="w-4 h-4" />
            <span>
              Download {selectedQuality.label} ({selectedQuality.format})
            </span>
          </a>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={selectedQuality.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-[11px] font-semibold bg-slate-50 dark:bg-[#071426] border border-slate-200 dark:border-[#1E2E4A] text-[#4B5B73] dark:text-[#AAB4C5] hover:text-[#0F172A] dark:hover:text-white hover:border-[#00E5FF]/50 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open Direct Media</span>
            </a>
            <button
              type="button"
              onClick={handleCopyMediaUrl}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-[11px] font-semibold bg-slate-50 dark:bg-[#071426] border border-slate-200 dark:border-[#1E2E4A] text-[#4B5B73] dark:text-[#AAB4C5] hover:text-[#0F172A] dark:hover:text-white hover:border-[#00E5FF]/50 transition-colors cursor-pointer"
            >
              {copiedMedia ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedMedia ? 'Copied' : 'Copy Media URL'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ResolutionSummaryProps {
  resolution: UrlResolutionInfo;
  apiPending?: boolean;
}

const ResolutionSummaryCard: React.FC<ResolutionSummaryProps> = ({ resolution, apiPending }) => {
  const [copiedResolved, setCopiedResolved] = useState(false);

  const targetUrl = resolution.resolvedUrl || resolution.normalizedInputUrl;
  const badgeLabel = formatContentTypeBadge(resolution.detectedContentType);

  const handleCopy = async () => {
    const ok = await copyTextSafely(targetUrl);
    if (ok) {
      setCopiedResolved(true);
      window.setTimeout(() => setCopiedResolved(false), 2000);
    }
  };

  return (
    <div className="mt-5 rounded-2xl bg-slate-50/90 dark:bg-[#071426]/90 border border-slate-200 dark:border-[#1E2E4A] p-4 sm:p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0088AA] dark:text-[#00E5FF]">
          <Link2 className="w-4 h-4 shrink-0" />
          <span>{resolution.wasShareLink ? 'Share Link Resolved' : 'Validated Instagram Link'}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-gradient-to-r from-[#833AB4]/15 via-[#E1306C]/15 to-[#F77737]/15 border border-[#E1306C]/35 text-[#C13584] dark:text-[#FF9AC2]">
            {badgeLabel}
          </span>
          {resolution.wasShareLink && (
            <span className="px-2 py-1 rounded-full text-[11px] font-mono bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-400/30 text-emerald-700 dark:text-emerald-300">
              {resolution.hopCount} {resolution.hopCount === 1 ? 'redirect' : 'redirects'}
              {resolution.fromCache ? ' · cached' : ''}
            </span>
          )}
          {apiPending && (
            <span className="px-2 py-1 rounded-full text-[11px] font-semibold bg-amber-50 dark:bg-[#FF6B00]/10 border border-amber-200 dark:border-[#FF6B00]/35 text-amber-800 dark:text-[#FFD6B0]">
              API Pending
            </span>
          )}
        </div>
      </div>

      <div className="space-y-2 text-xs">
        {resolution.wasShareLink && (
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 text-[#4B5B73] dark:text-[#AAB4C5]">
            <span className="font-semibold shrink-0">Original share URL:</span>
            <code className="font-mono break-all text-[11px]">{resolution.originalUrl}</code>
          </div>
        )}

        {resolution.resolvedUrl && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-white dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] px-3 py-2.5">
            <div className="min-w-0 flex items-center gap-2">
              {resolution.wasShareLink && (
                <ArrowRight className="w-3.5 h-3.5 text-[#00E5FF] shrink-0" />
              )}
              <code className="font-mono text-[11px] sm:text-xs text-[#0F172A] dark:text-white break-all">
                {resolution.resolvedUrl}
              </code>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-slate-100 dark:bg-[#0B1220] border border-slate-200 dark:border-[#1E2E4A] text-[#0F172A] dark:text-white hover:border-[#00E5FF]/55 transition-colors cursor-pointer"
              >
                {copiedResolved ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                <span>{copiedResolved ? 'Copied' : 'Copy'}</span>
              </button>
              <a
                href={resolution.resolvedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-slate-100 dark:bg-[#0B1220] border border-slate-200 dark:border-[#1E2E4A] text-[#0F172A] dark:text-white hover:border-[#E1306C]/55 transition-colors"
              >
                <ExternalLink className="w-3 h-3" />
                <span>Open</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const DownloaderWorkspace: React.FC = () => {
  const [activeTab, setActiveTab] = useState<IgMediaTab>('reels');
  const [detectedTab, setDetectedTab] = useState<IgMediaTab | null>(null);
  const [urlInput, setUrlInput] = useState('');
  const [stage, setStage] = useState<'idle' | 'validating' | 'resolving' | 'fetching' | 'done'>('idle');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [clipboardNotice, setClipboardNotice] = useState<string | null>(null);
  const [copiedInput, setCopiedInput] = useState(false);
  const [sharedTool, setSharedTool] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [tabNotice, setTabNotice] = useState<string | null>(null);
  const [apiError, setApiError] = useState<ResolveMediaError | null>(null);
  const [resolutionInfo, setResolutionInfo] = useState<UrlResolutionInfo | null>(null);
  const [result, setResult] = useState<ResolveMediaSuccess | null>(null);
  const [providerStatus, setProviderStatus] = useState<ProviderStatusResponse | null>(null);

  const currentTabMeta = IG_MEDIA_TABS.find((t) => t.id === activeTab) ?? IG_MEDIA_TABS[0];

  useEffect(() => {
    let active = true;
    fetch('/api/instagram/status', { cache: 'no-store' })
      .then(async (res) => {
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !contentType.includes('application/json')) return null;
        return (await res.json()) as ProviderStatusResponse;
      })
      .then((data: ProviderStatusResponse | null) => {
        if (active && data && typeof data.configured === 'boolean') {
          setProviderStatus(data);
        }
      })
      .catch(() => {
        // Keep silent if status check fails; user still gets clear feedback on submit
      });
    return () => {
      active = false;
    };
  }, []);

  const applyClientPreviewValidation = (raw: string, tab: IgMediaTab) => {
    if (!raw.trim()) {
      setValidationError(null);
      setTabNotice(null);
      setDetectedTab(null);
      return;
    }
    const check = validateInstagramUrlForTab(raw, tab);
    if (!check.valid) {
      setValidationError(check.error || null);
      setTabNotice(null);
      setDetectedTab(null);
    } else {
      setValidationError(null);
      setTabNotice(check.tabNotice || null);
      const matched =
        check.detectedKind === 'share' && check.shareHint
          ? mapContentTypeToTab(check.shareHint)
          : check.detectedKind && check.detectedKind !== 'share'
            ? mapContentTypeToTab(check.detectedKind)
            : null;
      setDetectedTab(matched);
    }
  };

  const handleTabChange = (tab: IgMediaTab) => {
    setActiveTab(tab);
    applyClientPreviewValidation(urlInput, tab);
  };

  const handlePasteLink = async () => {
    setClipboardNotice(null);
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.readText !== 'function') {
        setClipboardNotice('Press Ctrl+V (or long-press and tap Paste) inside the link box.');
        return;
      }
      const text = await navigator.clipboard.readText();
      if (!text.trim()) {
        setClipboardNotice('Your clipboard appears empty. Copy an Instagram link first.');
        return;
      }
      setUrlInput(text.trim());
      setApiError(null);
      setResult(null);
      setResolutionInfo(null);
      setClipboardNotice('Link pasted from clipboard.');
      applyClientPreviewValidation(text.trim(), activeTab);
      window.setTimeout(() => setClipboardNotice(null), 2600);
    } catch {
      setClipboardNotice('Clipboard permission was blocked. Paste manually with Ctrl+V or long-press.');
    }
  };

  const handleCopyInputLink = async () => {
    const value = resolutionInfo?.resolvedUrl || urlInput.trim();
    if (!value) {
      setClipboardNotice('Paste a link first before copying.');
      window.setTimeout(() => setClipboardNotice(null), 2200);
      return;
    }
    const ok = await copyTextSafely(value);
    if (ok) {
      setCopiedInput(true);
      window.setTimeout(() => setCopiedInput(false), 2000);
    }
  };

  const handleShareTool = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'Instagram Video Downloader – RajSocialBox',
          text: 'Free online Instagram Video Downloader for Reels, Stories, Videos, Photos, and Carousel posts.',
          url: TOOL_CANONICAL_URL,
        });
        return;
      } catch {
        // User dismissed native share dialog
      }
    }
    const ok = await copyTextSafely(TOOL_CANONICAL_URL);
    if (ok) {
      setSharedTool(true);
      setClipboardNotice('Tool link copied so you can share it anywhere.');
      window.setTimeout(() => {
        setSharedTool(false);
        setClipboardNotice(null);
      }, 2400);
    }
  };

  const handleClear = () => {
    setUrlInput('');
    setValidationError(null);
    setTabNotice(null);
    setDetectedTab(null);
    setApiError(null);
    setResult(null);
    setResolutionInfo(null);
    setClipboardNotice(null);
    setStatusMessage(null);
    setStage('idle');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);
    setResult(null);
    setResolutionInfo(null);

    const check = validateInstagramUrlForTab(urlInput, activeTab);
    if (!check.valid) {
      setValidationError(check.error || 'Please paste a valid Instagram link.');
      setTabNotice(null);
      setStage('idle');
      return;
    }

    setValidationError(null);
    setTabNotice(check.tabNotice || null);

    const isShare = check.detectedKind === 'share';
    setIsLoading(true);
    setStage(isShare ? 'resolving' : 'fetching');
    setStatusMessage(
      isShare
        ? 'Resolving Instagram share link redirect securely on the server...'
        : 'Checking public media availability with the server...'
    );

    try {
      const response = await fetch('/api/instagram/resolve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: check.normalizedUrl || urlInput.trim(),
          mediaTab: activeTab,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setApiError({
          ok: false,
          status: response.status,
          code: 'BACKEND_UNREACHABLE',
          message: `Expected a JSON API response from /api/instagram/resolve, but received HTTP ${response.status} (${contentType || 'non-JSON response'}). Make sure the Express backend or serverless /api/instagram/ functions are deployed on this host.`,
        });
        setStatusMessage(null);
        setStage('idle');
        return;
      }

      const payload = (await response.json()) as ResolveMediaSuccess | ResolveMediaError;

      if (payload.resolution) {
        setResolutionInfo(payload.resolution);
        const autoTab = mapContentTypeToTab(payload.resolution.detectedContentType);
        if (autoTab) {
          setActiveTab(autoTab);
          setDetectedTab(autoTab);
        }
      }

      if (!response.ok || !payload.ok) {
        const errPayload = payload as ResolveMediaError;
        setApiError({
          ok: false,
          status: response.status,
          code: errPayload.code || 'UPSTREAM_ERROR',
          message: errPayload.message || 'Could not process this Instagram link right now.',
          missingEnvVars: errPayload.missingEnvVars,
          resolution: errPayload.resolution,
        });
        setStatusMessage(null);
        setStage('idle');
        return;
      }

      setResult(payload);
      setStage('done');
      setStatusMessage(
        payload.items.length > 1
          ? `Found ${payload.items.length} downloadable items in this Carousel post.`
          : 'Media ready. Preview below and click Download to save.'
      );
    } catch {
      setApiError({
        ok: false,
        code: 'BACKEND_UNREACHABLE',
        message:
          'Could not reach the backend endpoint (/api/instagram/resolve). This usually happens when the app is served statically without the backend server or /api/instagram/ functions deployed, or if your connection dropped.',
      });
      setStatusMessage(null);
      setStage('idle');
    } finally {
      setIsLoading(false);
    }
  };

  const activeErrorGuidance = apiError ? IG_ERROR_GUIDANCE[apiError.code] : null;

  return (
    <section
      aria-label="Instagram media downloader tool"
      className="relative rsb-glass rounded-[26px] border border-slate-200/90 dark:border-[#1E2E4A] overflow-hidden shadow-xl shadow-slate-900/5 dark:shadow-black/40"
    >
      {/* Signature Instagram gradient top accent bar */}
      <div
        aria-hidden="true"
        className="h-1.5 w-full bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737]"
      />

      <div className="p-5 sm:p-7 md:p-8">
        {/* 5 Interactive Content Selection Tabs */}
        <div
          role="tablist"
          aria-label="Select Instagram content type"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 mb-5"
        >
          {IG_MEDIA_TABS.map((tab) => {
            const Icon = TAB_ICONS[tab.id];
            const isActive = tab.id === activeTab;
            const isAutoDetected = detectedTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleTabChange(tab.id)}
                className={`relative flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs sm:text-[13px] font-bold border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] text-white border-transparent shadow-lg shadow-[#E1306C]/25'
                    : 'bg-slate-50 dark:bg-[#071426]/80 text-[#4B5B73] dark:text-[#AAB4C5] border-slate-200 dark:border-[#1E2E4A] hover:border-[#E1306C]/55 hover:text-[#0F172A] dark:hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline truncate">{tab.label.replace(/^Instagram /, '')}</span>
                {isAutoDetected && (
                  <span
                    className={`hidden xl:inline-flex text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-md font-extrabold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-[#00E5FF]/15 text-[#0088AA] dark:text-[#00E5FF]'
                    }`}
                  >
                    Auto
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Tab Contextual Guidance */}
        <div className="mb-5 rounded-2xl bg-slate-50/90 dark:bg-[#071426]/75 border border-slate-200/80 dark:border-[#1E2E4A]/80 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#0F172A] dark:text-white flex items-center gap-2">
              <Instagram className="w-4 h-4 text-[#E1306C] dark:text-[#FF7EB3] shrink-0" />
              <span>{currentTabMeta.label}: {currentTabMeta.shortDesc}</span>
            </p>
            <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5]">{currentTabMeta.instructions}</p>
          </div>
          <span className="text-[11px] font-mono text-[#0088AA] dark:text-[#00E5FF] bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-[#1E2E4A] px-2.5 py-1.5 rounded-lg shrink-0 truncate max-w-full sm:max-w-[270px]">
            {currentTabMeta.exampleUrl}
          </span>
        </div>

        {/* URL Input Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <label htmlFor="ig-downloader-url" className="sr-only">
                Instagram link URL
              </label>
              <input
                id="ig-downloader-url"
                type="text"
                inputMode="url"
                autoComplete="off"
                spellCheck={false}
                value={urlInput}
                onChange={(e) => {
                  const val = e.target.value;
                  setUrlInput(val);
                  setApiError(null);
                  setResult(null);
                  setResolutionInfo(null);
                  applyClientPreviewValidation(val, activeTab);
                }}
                placeholder="Paste any Instagram Reel, Story, Video, Photo, or /share/ link..."
                className="w-full h-14 pl-4 pr-12 rounded-2xl bg-white dark:bg-[#05070D] border-2 border-slate-200 dark:border-[#1E2E4A] focus:border-[#E1306C] dark:focus:border-[#E1306C] focus:outline-none text-sm sm:text-base text-[#0F172A] dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#AAB4C5]/55 transition-colors"
              />
              {urlInput && (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label="Clear input"
                  title="Clear input"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-xl inline-flex items-center justify-center text-slate-400 hover:text-[#FF1744] hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={handlePasteLink}
                className="h-14 px-4 sm:px-5 rounded-2xl bg-slate-100 dark:bg-[#0B1220] hover:bg-slate-200 dark:hover:bg-[#16233B] border border-slate-200 dark:border-[#1E2E4A] text-sm font-bold text-[#0F172A] dark:text-white inline-flex items-center justify-center gap-2 shrink-0 transition-colors cursor-pointer"
              >
                <ClipboardPaste className="w-4 h-4 text-[#0088AA] dark:text-[#00E5FF]" />
                <span>Paste Link</span>
              </button>

              <button
                type="submit"
                disabled={isLoading}
                className="bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] hover:brightness-110 h-14 px-6 sm:px-8 rounded-2xl text-sm sm:text-base font-extrabold text-white inline-flex items-center justify-center gap-2 shrink-0 flex-1 md:flex-initial shadow-lg shadow-[#E1306C]/25 disabled:opacity-70 disabled:cursor-not-allowed transition-all active:scale-[0.98] cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Download</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Utility Row: Accepted patterns + Quick Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 text-xs text-[#4B5B73] dark:text-[#AAB4C5]">
            <span>
              Supports <code className="font-mono text-[#0F172A] dark:text-white">/share/</code>,{' '}
              <code className="font-mono text-[#0F172A] dark:text-white">/reel/</code>,{' '}
              <code className="font-mono text-[#0F172A] dark:text-white">/reels/</code>,{' '}
              <code className="font-mono text-[#0F172A] dark:text-white">/p/</code>,{' '}
              <code className="font-mono text-[#0F172A] dark:text-white">/stories/</code>, and{' '}
              <code className="font-mono text-[#0F172A] dark:text-white">/tv/</code>.
            </span>

            <div className="flex flex-wrap items-center gap-2">
              {urlInput && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold text-[#FF1744] dark:text-[#FF8DA1] hover:bg-[#FF1744]/10 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear Input</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleCopyInputLink}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold text-[#0F172A] dark:text-white bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-[#00E5FF]/50 transition-colors cursor-pointer"
              >
                {copiedInput ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedInput ? 'Copied Link' : 'Copy Link'}</span>
              </button>
              <button
                type="button"
                onClick={handleShareTool}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold text-[#0F172A] dark:text-white bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-[#E1306C]/50 transition-colors cursor-pointer"
              >
                {sharedTool ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{sharedTool ? 'Shared' : 'Share Tool'}</span>
              </button>
            </div>
          </div>
        </form>

        {/* Step-by-step progress bar while running */}
        {isLoading && (
          <div
            role="status"
            className="mt-5 rounded-2xl bg-slate-50 dark:bg-[#071426] border border-slate-200 dark:border-[#1E2E4A] p-4 space-y-3"
          >
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0F172A] dark:text-white">
              <Loader2 className="w-4 h-4 text-[#E1306C] animate-spin shrink-0" />
              <span>{statusMessage || 'Processing Instagram link...'}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-[11px] font-semibold">
              <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>1. Validated</span>
              </div>
              <div
                className={`flex items-center gap-1.5 ${
                  stage === 'resolving'
                    ? 'text-[#E1306C]'
                    : 'text-emerald-600 dark:text-emerald-400'
                }`}
              >
                {stage === 'resolving' ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>2. Resolve URL</span>
              </div>
              <div
                className={`flex items-center gap-1.5 ${
                  stage === 'fetching'
                    ? 'text-[#00E5FF]'
                    : 'text-[#4B5B73] dark:text-[#AAB4C5]/60'
                }`}
              >
                {stage === 'fetching' ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                ) : (
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>3. Fetch Media</span>
              </div>
            </div>
          </div>
        )}

        {/* Clipboard confirmation */}
        {clipboardNotice && (
          <div
            role="status"
            className="mt-4 rounded-xl bg-cyan-50 dark:bg-[#00E5FF]/10 border border-cyan-200 dark:border-[#00E5FF]/30 px-4 py-2.5 text-xs font-medium text-[#006680] dark:text-[#7CEEFF] flex items-center gap-2"
          >
            <Info className="w-4 h-4 shrink-0" />
            <span>{clipboardNotice}</span>
          </div>
        )}

        {/* Auto-detection / share-link guidance notice */}
        {tabNotice && !validationError && !isLoading && (
          <div className="mt-4 rounded-xl bg-gradient-to-r from-[#833AB4]/10 via-[#E1306C]/10 to-[#F77737]/10 border border-[#E1306C]/30 px-4 py-2.5 text-xs font-medium text-[#0F172A] dark:text-[#FFE0EC] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#E1306C] shrink-0" />
            <span>{tabNotice}</span>
          </div>
        )}

        {/* Client Validation Error */}
        {validationError && !isLoading && (
          <div
            role="alert"
            className="mt-4 rounded-2xl bg-red-50 dark:bg-[#FF1744]/10 border border-red-200 dark:border-[#FF1744]/35 px-4 py-3.5 text-sm text-red-700 dark:text-[#FF8DA1] flex items-start gap-2.5"
          >
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold">{IG_ERROR_GUIDANCE.INVALID_URL.title}</p>
              <p className="text-xs sm:text-sm opacity-95">{validationError}</p>
            </div>
          </div>
        )}

        {/* Resolved Share URL / Validated URL Summary Card */}
        {resolutionInfo && !isLoading && (
          <ResolutionSummaryCard
            resolution={resolutionInfo}
            apiPending={apiError?.code === 'PROVIDER_NOT_CONFIGURED'}
          />
        )}

        {/* Honest API Error / Troubleshooting Card */}
        {apiError && !isLoading && activeErrorGuidance && (
          <div
            role="alert"
            className={`mt-4 rounded-2xl border p-5 sm:p-6 ${
              apiError.code === 'PROVIDER_NOT_CONFIGURED'
                ? 'bg-amber-50/90 dark:bg-[#1A1308]/90 border-amber-300 dark:border-[#FF6B00]/45'
                : 'bg-red-50/90 dark:bg-[#1D0B12]/90 border-red-200 dark:border-[#FF1744]/40'
            }`}
          >
            <div className="flex items-start gap-3">
              {apiError.code === 'PROVIDER_NOT_CONFIGURED' ? (
                <ServerCog className="w-6 h-6 text-[#FF6B00] shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-6 h-6 text-[#FF1744] shrink-0 mt-0.5" />
              )}
              <div className="space-y-2.5 flex-1">
                <h2 className="text-base font-bold text-[#0F172A] dark:text-white">
                  {activeErrorGuidance.title}
                </h2>
                <p className="text-sm text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
                  {apiError.message}
                </p>
                <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5]/90 leading-relaxed">
                  <strong className="text-[#0F172A] dark:text-white">Tip:</strong>{' '}
                  {activeErrorGuidance.tip}
                </p>

                {apiError.code === 'PROVIDER_NOT_CONFIGURED' && (
                  <div className="pt-2 space-y-2">
                    <p className="text-xs font-semibold text-[#0F172A] dark:text-white">
                      Primary server-side environment variable for live SaveAPI media downloads:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                      <div className="sm:col-span-2 rounded-lg bg-white/80 dark:bg-[#05070D] border border-amber-300 dark:border-[#FF6B00]/45 px-3 py-2 text-[#0F172A] dark:text-[#FFD6B0] font-semibold">
                        SAVEAPI_KEY (primary)
                      </div>
                      <div className="rounded-lg bg-white/80 dark:bg-[#05070D] border border-slate-200 dark:border-white/10 px-3 py-2 text-[#4B5B73] dark:text-[#AAB4C5]">
                        INSTAGRAM_MEDIA_API_URL (optional fallback)
                      </div>
                      <div className="rounded-lg bg-white/80 dark:bg-[#05070D] border border-slate-200 dark:border-white/10 px-3 py-2 text-[#4B5B73] dark:text-[#AAB4C5]">
                        INSTAGRAM_MEDIA_API_KEY (optional fallback)
                      </div>
                      <div className="sm:col-span-2 rounded-lg bg-white/80 dark:bg-[#05070D] border border-slate-200 dark:border-white/10 px-3 py-2 text-[#4B5B73] dark:text-[#AAB4C5]">
                        INSTAGRAM_ALLOWED_CDN_HOSTS (optional extra CDN hosts)
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Pre-submission notice if backend reports API unconfigured */}
        {!apiError && !result && !isLoading && !resolutionInfo && providerStatus && !providerStatus.configured && (
          <div className="mt-5 rounded-2xl bg-slate-50/90 dark:bg-[#071426]/80 border border-slate-200 dark:border-[#1E2E4A] px-4 py-3 flex items-start gap-2.5 text-xs text-[#4B5B73] dark:text-[#AAB4C5]">
            <Info className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-[#0F172A] dark:text-white">Share link resolution is live.</strong>{' '}
              To enable actual media previews and MP4 downloads via SaveAPI.org, set{' '}
              <code className="font-mono text-[#0F172A] dark:text-[#FFD6B0]">SAVEAPI_KEY</code> on the server.
            </p>
          </div>
        )}

        {/* Real Resolved Media Preview & Download Results */}
        {result && !isLoading && (
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl bg-emerald-50/80 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-400/30 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{statusMessage}</span>
              </div>
              {result.authorHandle && (
                <span className="text-xs font-mono text-emerald-700 dark:text-emerald-200">
                  @{result.authorHandle.replace(/^@/, '')}
                </span>
              )}
            </div>

            {result.title && (
              <p className="text-sm text-[#4B5B73] dark:text-[#AAB4C5] line-clamp-2">
                {result.title}
              </p>
            )}

            <div
              className={`grid gap-5 ${
                result.items.length === 1
                  ? 'grid-cols-1 max-w-xl mx-auto'
                  : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {result.items.map((item, idx) => (
                <MediaItemCard
                  key={item.id || `media-${idx}`}
                  item={item}
                  index={idx}
                  total={result.items.length}
                  sourceHandle={result.authorHandle}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
