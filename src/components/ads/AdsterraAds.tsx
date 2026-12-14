import React, { useEffect, useId, useMemo, useRef, useState } from 'react';

/**
 * Centralized Adsterra ad configuration for RajSocialBox.online.
 * - Banner units execute inside isolated iframes so global `atOptions`
 *   definitions never collide across concurrent units or SPA route changes.
 * - `banner160x600` is intentionally disabled by default per layout guidelines.
 * - No popunders, redirects, auto-refresh loops, or deceptive overlays.
 */
export interface AdsterraBannerConfig {
  id: '160x300' | '160x600' | '300x250' | '320x50';
  key: string;
  format: 'iframe';
  width: number;
  height: number;
  scriptSrc: string;
  enabled: boolean;
}

export const ADSTERRA_BANNERS: Record<AdsterraBannerConfig['id'], AdsterraBannerConfig> = {
  '160x300': {
    id: '160x300',
    key: '33646214dc34391798e06c4c9237ba64',
    format: 'iframe',
    width: 160,
    height: 300,
    scriptSrc: 'https://bicea.org/22/33646214dc34391798e06c4c9237ba64',
    enabled: true,
  },
  '160x600': {
    id: '160x600',
    key: '2233b0f1e83ead9c515e540ac1ac2941',
    format: 'iframe',
    width: 160,
    height: 600,
    scriptSrc: 'https://bicea.org/22/2233b0f1e83ead9c515e540ac1ac2941',
    // Disabled by default unless a spacious skyscraper sidebar is explicitly enabled
    enabled: false,
  },
  '300x250': {
    id: '300x250',
    key: '350d53b7afada321c399bef1b378bd14',
    format: 'iframe',
    width: 300,
    height: 250,
    scriptSrc: 'https://bicea.org/22/350d53b7afada321c399bef1b378bd14',
    enabled: true,
  },
  '320x50': {
    id: '320x50',
    key: 'fa38aa31925a5147150b6dc3ac599fbe',
    format: 'iframe',
    width: 320,
    height: 50,
    scriptSrc: 'https://bicea.org/22/fa38aa31925a5147150b6dc3ac599fbe',
    enabled: true,
  },
};

export const ADSTERRA_NATIVE = {
  containerId: 'container-2a2e04abdc247ba2cb1d3e2e05f1a0bf',
  scriptSrc: 'https://bicea.org/21/2a2e04abdc247ba2cb1d3e2e05f1a0bf',
  enabled: true,
} as const;

type ViewportRule = 'all' | 'mobile' | 'desktop' | 'xl-desktop';

const VIEWPORT_QUERIES: Record<Exclude<ViewportRule, 'all'>, string> = {
  mobile: '(max-width: 767px)',
  desktop: '(min-width: 1024px)',
  'xl-desktop': '(min-width: 1280px)',
};

function useViewportMatch(rule: ViewportRule): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (rule === 'all') return true;
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia(VIEWPORT_QUERIES[rule]).matches;
  });

  useEffect(() => {
    if (rule === 'all') {
      setMatches(true);
      return;
    }
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mql = window.matchMedia(VIEWPORT_QUERIES[rule]);
    const handleChange = () => setMatches(mql.matches);
    handleChange();

    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', handleChange);
      return () => mql.removeEventListener('change', handleChange);
    }
    mql.addListener(handleChange);
    return () => mql.removeListener(handleChange);
  }, [rule]);

  return matches;
}

/**
 * Defers external ad loading until the slot is near the viewport so initial
 * paint and interactive tool responsiveness are never blocked.
 */
function useNearViewport(
  ref: React.RefObject<HTMLDivElement | null>,
  enabled: boolean
): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setReady(false);
      return;
    }
    if (ready) return;

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      const timer = window.setTimeout(() => setReady(true), 150);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: '240px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, enabled, ready]);

  return ready;
}

function buildBannerSrcDoc(config: AdsterraBannerConfig): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<style>
  html, body {
    margin: 0;
    padding: 0;
    width: ${config.width}px;
    height: ${config.height}px;
    overflow: hidden;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
</head>
<body>
<script>
  atOptions = {
    'key' : '${config.key}',
    'format' : '${config.format}',
    'height' : ${config.height},
    'width' : ${config.width},
    'params' : {}
  };
</script>
<script data-cfasync="false" src="${config.scriptSrc}"></script>
</body>
</html>`;
}

export interface AdsterraBannerProps {
  unit: AdsterraBannerConfig['id'];
  /**
   * Controls which viewport mounts and loads this ad script.
   * Non-matching viewports render nothing and never fetch the ad script.
   */
  viewport?: ViewportRule;
  className?: string;
  label?: string;
  /**
   * Optional override for units disabled by default (such as 160x600).
   */
  forceEnable?: boolean;
}

const BANNER_BOX_CLASSES: Record<AdsterraBannerConfig['id'], string> = {
  '160x300': 'w-[160px] max-w-full min-h-[300px]',
  '160x600': 'w-[160px] max-w-full min-h-[600px]',
  '300x250': 'w-[300px] max-w-full min-h-[250px]',
  '320x50': 'w-[320px] max-w-full min-h-[50px]',
};

const BANNER_IFRAME_CLASSES: Record<AdsterraBannerConfig['id'], string> = {
  '160x300': 'block border-0 w-[160px] h-[300px] max-w-full',
  '160x600': 'block border-0 w-[160px] h-[600px] max-w-full',
  '300x250': 'block border-0 w-[300px] h-[250px] max-w-full',
  '320x50': 'block border-0 w-[320px] h-[50px] max-w-full',
};

export const AdsterraBanner: React.FC<AdsterraBannerProps> = ({
  unit,
  viewport = 'all',
  className = '',
  label = 'Advertisement',
  forceEnable = false,
}) => {
  const config = ADSTERRA_BANNERS[unit];
  const isUnitActive = config.enabled || forceEnable;
  const viewportAllowed = useViewportMatch(viewport);
  const shouldRender = isUnitActive && viewportAllowed;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldLoad = useNearViewport(containerRef, shouldRender);
  const srcDoc = useMemo(() => buildBannerSrcDoc(config), [config]);

  if (!shouldRender) {
    return null;
  }

  return (
    <aside
      ref={containerRef}
      aria-label={label}
      data-adsterra-unit={config.id}
      className={`w-full max-w-full overflow-hidden flex flex-col items-center justify-center ${className}`}
    >
      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400 dark:text-purple-300/50 mb-1.5 select-none">
        {label}
      </span>
      <div
        className={`${BANNER_BOX_CLASSES[config.id]} overflow-hidden rounded-xl border border-purple-100/80 dark:border-purple-800/40 bg-white/70 dark:bg-[#20143B]/60 flex items-center justify-center`}
      >
        {shouldLoad && (
          <iframe
            title={`Advertisement ${config.id}`}
            srcDoc={srcDoc}
            width={config.width}
            height={config.height}
            loading="lazy"
            scrolling="no"
            frameBorder="0"
            referrerPolicy="no-referrer-when-downgrade"
            className={BANNER_IFRAME_CLASSES[config.id]}
          />
        )}
      </div>
    </aside>
  );
};

// Module-level active owner tracking to guarantee only one Native Banner container
// and script can be mounted in the DOM at any given time.
let activeNativeOwnerId: string | null = null;

export interface AdsterraNativeBannerProps {
  className?: string;
  label?: string;
}

export const AdsterraNativeBanner: React.FC<AdsterraNativeBannerProps> = ({
  className = '',
  label = 'Sponsored',
}) => {
  const ownerId = useId();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const scriptHostRef = useRef<HTMLDivElement | null>(null);
  const [isPrimaryInstance, setIsPrimaryInstance] = useState(false);

  useEffect(() => {
    if (!ADSTERRA_NATIVE.enabled) return;

    if (activeNativeOwnerId === null || activeNativeOwnerId === ownerId) {
      activeNativeOwnerId = ownerId;
      setIsPrimaryInstance(true);
    } else {
      setIsPrimaryInstance(false);
    }

    return () => {
      if (activeNativeOwnerId === ownerId) {
        activeNativeOwnerId = null;
      }
    };
  }, [ownerId]);

  const shouldLoad = useNearViewport(wrapperRef, ADSTERRA_NATIVE.enabled && isPrimaryInstance);

  useEffect(() => {
    if (!shouldLoad || !isPrimaryInstance) return;
    const host = scriptHostRef.current;
    if (!host) return;

    // Remove any previously injected native script before loading fresh for this route
    document
      .querySelectorAll('script[data-adsterra-native="true"]')
      .forEach((existing) => existing.remove());

    const script = document.createElement('script');
    script.async = true;
    script.src = ADSTERRA_NATIVE.scriptSrc;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.setAttribute('data-adsterra-native', 'true');
    host.appendChild(script);

    return () => {
      script.remove();
      const target = document.getElementById(ADSTERRA_NATIVE.containerId);
      if (target) {
        target.innerHTML = '';
      }
    };
  }, [shouldLoad, isPrimaryInstance]);

  if (!ADSTERRA_NATIVE.enabled || !isPrimaryInstance) {
    return null;
  }

  return (
    <aside
      ref={wrapperRef}
      aria-label={label}
      data-adsterra-unit="native"
      className={`w-full max-w-full overflow-hidden ${className}`}
    >
      <div className="bg-white/75 dark:bg-[#20143B]/65 rounded-[20px] border border-purple-100/90 dark:border-purple-800/50 p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400 dark:text-purple-300/55 select-none">
            {label}
          </span>
        </div>
        <div ref={scriptHostRef} className="w-full overflow-hidden">
          <div id={ADSTERRA_NATIVE.containerId} className="w-full min-h-[120px]" />
        </div>
      </div>
    </aside>
  );
};
