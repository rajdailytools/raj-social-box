import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardPaste,
  Clock,
  Download,
  Film,
  HardDrive,
  Image as ImageIcon,
  Info,
  Instagram,
  Layers,
  Loader2,
  PlaySquare,
  ServerCog,
  Sparkles,
  Trash2,
  Video,
} from 'lucide-react';
import {
  buildServerDownloadUrl,
  formatDuration,
  formatFileSize,
  IG_MEDIA_TABS,
  IgMediaTab,
  NormalizedMediaItem,
  ProviderStatusResponse,
  ResolveMediaError,
  ResolveMediaSuccess,
  validateInstagramUrlForTab,
} from '../../utils/instagramUrl';

const TAB_ICONS: Record<IgMediaTab, React.ComponentType<{ className?: string }>> = {
  reels: PlaySquare,
  stories: Clock,
  videos: Video,
  photos: ImageIcon,
  carousel: Layers,
};

interface MediaItemCardProps {
  item: NormalizedMediaItem;
  index: number;
  total: number;
  sourceHandle?: string;
}

const MediaItemCard: React.FC<MediaItemCardProps> = ({ item, index, total, sourceHandle }) => {
  const [selectedQualityIndex, setSelectedQualityIndex] = useState(0);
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

  return (
    <div className="rsb-glass rounded-2xl overflow-hidden border border-slate-200/80 dark:border-[#1E2E4A] flex flex-col">
      <div className="relative bg-slate-950/90 aspect-[4/5] sm:aspect-video w-full overflow-hidden flex items-center justify-center">
        {item.type === 'video' ? (
          <video
            controls
            playsInline
            preload="metadata"
            poster={item.thumbnailUrl}
            src={selectedQuality.url}
            className="w-full h-full object-contain bg-black"
          />
        ) : (
          <img
            src={selectedQuality.url}
            alt={total > 1 ? `Carousel photo slide ${index + 1}` : 'Instagram photo preview'}
            loading="lazy"
            className="w-full h-full object-contain bg-slate-950"
          />
        )}

        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide bg-black/75 text-white border border-white/15 backdrop-blur-sm">
            {item.type === 'video' ? <Film className="w-3 h-3 text-[#00E5FF]" /> : <ImageIcon className="w-3 h-3 text-[#FF6B00]" />}
            {total > 1 ? `Slide ${index + 1}` : item.type === 'video' ? 'Video' : 'Photo'}
          </span>
          <span className="inline-flex items-center px-2 py-1 rounded-full text-[11px] font-mono font-semibold bg-black/75 text-[#00E5FF] border border-white/15 backdrop-blur-sm">
            {selectedQuality.format}
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-5 flex flex-col gap-4 flex-1 justify-between">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#4B5B73] dark:text-[#AAB4C5]">
            {durationLabel && (
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#00E5FF]" />
                {durationLabel}
              </span>
            )}
            {dimensions && (
              <span className="font-mono text-[11px]">{dimensions}</span>
            )}
            {sizeLabel && (
              <span className="inline-flex items-center gap-1">
                <HardDrive className="w-3.5 h-3.5 text-[#FF6B00]" />
                {sizeLabel}
              </span>
            )}
          </div>

          {item.qualities.length > 1 && (
            <div className="space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#4B5B73] dark:text-[#AAB4C5]">
                Available quality
              </p>
              <div className="flex flex-wrap gap-2">
                {item.qualities.map((q, qIdx) => (
                  <button
                    key={`${q.label}-${qIdx}`}
                    type="button"
                    onClick={() => setSelectedQualityIndex(qIdx)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      qIdx === selectedQualityIndex
                        ? 'bg-[#FF1744]/15 border-[#FF1744]/50 text-[#FF1744] dark:text-white'
                        : 'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-[#4B5B73] dark:text-[#AAB4C5] hover:border-[#00E5FF]/50'
                    }`}
                  >
                    {q.label} ({q.format})
                  </button>
                ))}
              </div>
            </div>
          )}

          {item.qualities.length === 1 && (
            <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5]">
              Quality: <span className="font-semibold text-[#0F172A] dark:text-white">{selectedQuality.label}</span>
            </p>
          )}
        </div>

        <a
          href={downloadHref}
          download
          className="brand-gradient-bg rsb-btn-glow w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-white transition-transform active:scale-[0.99]"
        >
          <Download className="w-4 h-4" />
          <span>
            Download {selectedQuality.label} ({selectedQuality.format})
          </span>
        </a>
      </div>
    </div>
  );
};

export const DownloaderWorkspace: React.FC = () => {
  const [activeTab, setActiveTab] = useState<IgMediaTab>('reels');
  const [urlInput, setUrlInput] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [clipboardNotice, setClipboardNotice] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [tabNotice, setTabNotice] = useState<string | null>(null);
  const [apiError, setApiError] = useState<ResolveMediaError | null>(null);
  const [result, setResult] = useState<ResolveMediaSuccess | null>(null);
  const [providerStatus, setProviderStatus] = useState<ProviderStatusResponse | null>(null);

  const currentTabMeta = IG_MEDIA_TABS.find((t) => t.id === activeTab) ?? IG_MEDIA_TABS[0];

  useEffect(() => {
    let active = true;
    fetch('/api/instagram/status', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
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

  const handleTabChange = (tab: IgMediaTab) => {
    setActiveTab(tab);
    setValidationError(null);
    setTabNotice(null);
    if (urlInput.trim()) {
      const check = validateInstagramUrlForTab(urlInput, tab);
      if (!check.valid) {
        setValidationError(check.error || null);
      } else if (check.tabWarning) {
        setTabNotice(check.tabWarning);
      }
    }
  };

  const handlePasteLink = async () => {
    setClipboardNotice(null);
    setValidationError(null);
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
      setClipboardNotice('Link pasted from clipboard.');
      const check = validateInstagramUrlForTab(text.trim(), activeTab);
      if (!check.valid) {
        setValidationError(check.error || null);
        setTabNotice(null);
      } else {
        setTabNotice(check.tabWarning || null);
      }
      window.setTimeout(() => setClipboardNotice(null), 2600);
    } catch {
      setClipboardNotice('Clipboard permission was blocked. Paste manually with Ctrl+V or long-press.');
    }
  };

  const handleClear = () => {
    setUrlInput('');
    setValidationError(null);
    setTabNotice(null);
    setApiError(null);
    setResult(null);
    setClipboardNotice(null);
    setStatusMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);
    setResult(null);
    setTabNotice(null);

    const check = validateInstagramUrlForTab(urlInput, activeTab);
    if (!check.valid) {
      setValidationError(check.error || 'Please paste a valid Instagram link.');
      return;
    }

    setValidationError(null);
    if (check.tabWarning) {
      setTabNotice(check.tabWarning);
    }

    setIsLoading(true);
    setStatusMessage('Validating link and checking public media availability...');

    try {
      const response = await fetch('/api/instagram/resolve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: check.normalizedUrl || urlInput.trim(),
          mediaTab: activeTab,
        }),
      });

      const payload = (await response.json()) as ResolveMediaSuccess | ResolveMediaError;

      if (!response.ok || !payload.ok) {
        const errPayload = payload as ResolveMediaError;
        setApiError({
          ok: false,
          status: response.status,
          code: errPayload.code || 'UPSTREAM_ERROR',
          message: errPayload.message || 'Could not process this Instagram link right now.',
          missingEnvVars: errPayload.missingEnvVars,
        });
        setStatusMessage(null);
        return;
      }

      setResult(payload);
      setStatusMessage(
        payload.items.length > 1
          ? `Found ${payload.items.length} downloadable items in this Carousel post.`
          : 'Media ready. Preview below and click Download to save.'
      );
    } catch {
      setApiError({
        ok: false,
        code: 'UPSTREAM_ERROR',
        message: 'Network error while reaching the server. Please check your connection and try again.',
      });
      setStatusMessage(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      aria-label="Instagram media downloader tool"
      className="rsb-glass rounded-[26px] border border-slate-200/90 dark:border-[#1E2E4A] p-5 sm:p-7 md:p-8 shadow-xl shadow-slate-900/5 dark:shadow-black/40"
    >
      {/* 5 Interactive Media-Type Tabs */}
      <div
        role="tablist"
        aria-label="Select Instagram media type"
        className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-5"
      >
        {IG_MEDIA_TABS.map((tab) => {
          const Icon = TAB_ICONS[tab.id];
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabChange(tab.id)}
              className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                isActive
                  ? 'brand-gradient-bg text-white border-transparent shadow-lg shadow-[#FF1744]/25'
                  : 'bg-slate-50 dark:bg-[#071426]/80 text-[#4B5B73] dark:text-[#AAB4C5] border-slate-200 dark:border-[#1E2E4A] hover:border-[#00E5FF]/55 hover:text-[#0F172A] dark:hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Tab Contextual Guidance */}
      <div className="mb-5 rounded-2xl bg-slate-50/90 dark:bg-[#071426]/75 border border-slate-200/80 dark:border-[#1E2E4A]/80 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#0F172A] dark:text-white flex items-center gap-2">
            <Instagram className="w-4 h-4 text-[#FF1744] dark:text-[#00E5FF] shrink-0" />
            <span>{currentTabMeta.shortDesc}</span>
          </p>
          <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5]">{currentTabMeta.instructions}</p>
        </div>
        <span className="text-[11px] font-mono text-[#0088AA] dark:text-[#00E5FF] bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-[#1E2E4A] px-2.5 py-1.5 rounded-lg shrink-0 truncate max-w-full sm:max-w-[260px]">
          {currentTabMeta.exampleUrl}
        </span>
      </div>

      {/* URL Form */}
      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <label htmlFor="ig-downloader-url" className="sr-only">
              Instagram link URL
            </label>
            <input
              id="ig-downloader-url"
              type="url"
              inputMode="url"
              autoComplete="off"
              spellCheck={false}
              value={urlInput}
              onChange={(e) => {
                setUrlInput(e.target.value);
                if (validationError) setValidationError(null);
                if (apiError) setApiError(null);
              }}
              placeholder="Paste your Instagram video, Reel, Story or photo link here..."
              className="w-full h-14 pl-4 pr-12 rounded-2xl bg-white dark:bg-[#05070D] border-2 border-slate-200 dark:border-[#1E2E4A] focus:border-[#00E5FF] dark:focus:border-[#00E5FF] focus:outline-none text-sm sm:text-base text-[#0F172A] dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#AAB4C5]/55 transition-colors"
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
              className="brand-gradient-bg rsb-btn-glow h-14 px-6 sm:px-8 rounded-2xl text-sm sm:text-base font-extrabold text-white inline-flex items-center justify-center gap-2 shrink-0 flex-1 md:flex-initial disabled:opacity-70 disabled:cursor-not-allowed transition-transform active:scale-[0.98] cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Checking...</span>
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

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4B5B73] dark:text-[#AAB4C5]">
          <span>{currentTabMeta.acceptedPatternHint}</span>
          {urlInput && (
            <button
              type="button"
              onClick={handleClear}
              className="font-semibold text-[#FF1744] dark:text-[#FF6B00] hover:underline cursor-pointer"
            >
              Clear Input
            </button>
          )}
        </div>
      </form>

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

      {/* Tab mismatch gentle notice */}
      {tabNotice && !validationError && (
        <div className="mt-4 rounded-xl bg-amber-50 dark:bg-[#FF6B00]/10 border border-amber-200 dark:border-[#FF6B00]/30 px-4 py-2.5 text-xs font-medium text-amber-800 dark:text-[#FFB37A] flex items-center gap-2">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>{tabNotice}</span>
        </div>
      )}

      {/* Client Validation Error */}
      {validationError && (
        <div
          role="alert"
          className="mt-4 rounded-2xl bg-red-50 dark:bg-[#FF1744]/10 border border-red-200 dark:border-[#FF1744]/35 px-4 py-3.5 text-sm text-red-700 dark:text-[#FF8DA1] flex items-start gap-2.5"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{validationError}</span>
        </div>
      )}

      {/* Loading / Processing Status */}
      {isLoading && statusMessage && (
        <div
          role="status"
          className="mt-5 rounded-2xl bg-slate-50 dark:bg-[#071426] border border-slate-200 dark:border-[#1E2E4A] px-5 py-4 flex items-center gap-3 text-sm text-[#0F172A] dark:text-white"
        >
          <Loader2 className="w-5 h-5 text-[#00E5FF] animate-spin shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Honest API Error / Configuration Required State */}
      {apiError && !isLoading && (
        <div
          role="alert"
          className={`mt-5 rounded-2xl border p-5 sm:p-6 ${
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
                {apiError.code === 'PROVIDER_NOT_CONFIGURED'
                  ? 'Media Provider Setup Required for Live Downloads'
                  : apiError.code === 'EXPIRED_STORY'
                    ? 'Story Unavailable or Expired'
                    : apiError.code === 'PRIVATE_OR_UNAVAILABLE'
                      ? 'Public Media Not Available'
                      : apiError.code === 'RATE_LIMITED'
                        ? 'Too Many Requests'
                        : 'Unable to Fetch This Link'}
              </h2>
              <p className="text-sm text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
                {apiError.message}
              </p>

              {apiError.code === 'PROVIDER_NOT_CONFIGURED' && (
                <div className="pt-2 space-y-2">
                  <p className="text-xs font-semibold text-[#0F172A] dark:text-white">
                    Configure these server-side environment variables to enable live media fetching:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                    <div className="rounded-lg bg-white/80 dark:bg-[#05070D] border border-amber-200 dark:border-[#FF6B00]/30 px-3 py-2 text-[#0F172A] dark:text-[#FFD6B0]">
                      INSTAGRAM_MEDIA_API_URL
                    </div>
                    <div className="rounded-lg bg-white/80 dark:bg-[#05070D] border border-amber-200 dark:border-[#FF6B00]/30 px-3 py-2 text-[#0F172A] dark:text-[#FFD6B0]">
                      INSTAGRAM_MEDIA_API_KEY
                    </div>
                    <div className="rounded-lg bg-white/80 dark:bg-[#05070D] border border-slate-200 dark:border-white/10 px-3 py-2 text-[#4B5B73] dark:text-[#AAB4C5]">
                      INSTAGRAM_MEDIA_API_HOST (optional)
                    </div>
                    <div className="rounded-lg bg-white/80 dark:bg-[#05070D] border border-slate-200 dark:border-white/10 px-3 py-2 text-[#4B5B73] dark:text-[#AAB4C5]">
                      INSTAGRAM_ALLOWED_CDN_HOSTS (optional)
                    </div>
                  </div>
                  <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5]">
                    Your link format passed validation. No fake download link is shown while live provider credentials are unset.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Subtle pre-submission notice if backend reports unconfigured */}
      {!apiError && !result && !isLoading && providerStatus && !providerStatus.configured && (
        <div className="mt-5 rounded-2xl bg-slate-50/90 dark:bg-[#071426]/80 border border-slate-200 dark:border-[#1E2E4A] px-4 py-3 flex items-start gap-2.5 text-xs text-[#4B5B73] dark:text-[#AAB4C5]">
          <Info className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-[#0F172A] dark:text-white">Live API pending configuration:</strong>{' '}
            URL validation works immediately, while live media resolution requires setting{' '}
            <code className="font-mono text-[#0F172A] dark:text-[#FFD6B0]">INSTAGRAM_MEDIA_API_URL</code> and{' '}
            <code className="font-mono text-[#0F172A] dark:text-[#FFD6B0]">INSTAGRAM_MEDIA_API_KEY</code> on the server.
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
    </section>
  );
};
