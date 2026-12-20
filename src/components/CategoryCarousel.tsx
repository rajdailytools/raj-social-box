import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { getToolsByCategory } from '../data/tools';
import { CategoryOrbVisual } from './CategoryOrbVisual';
import type { CountrySlug } from '../data/countries';

interface CategoryCarouselProps {
  countrySlug?: CountrySlug | null;
}

const CYCLE_DURATION_SECONDS = 40; // ~40s gentle full cycle across all 15 categories
const IDLE_RESUME_MS = 3200;

export const CategoryCarousel: React.FC<CategoryCarouselProps> = ({ countrySlug = null }) => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const firstSetRef = useRef<HTMLDivElement | null>(null);

  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [centerIdx, setCenterIdx] = useState(1);

  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const dragMovedRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);
  const exactScrollRef = useRef(0);
  const centerIdxRef = useRef(1);

  const getUrl = (slug: string) =>
    countrySlug ? `/country/${countrySlug}?category=${slug}` : `/category/${slug}`;

  const pauseTemporarily = useCallback(() => {
    setIsInteracting(true);
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      setIsInteracting(false);
    }, IDLE_RESUME_MS);
  }, []);

  // Measure which category card is closest to the viewport center for subtle active scaling
  const updateCenterCard = useCallback(() => {
    const scroller = scrollerRef.current;
    const setEl = firstSetRef.current;
    if (!scroller || !setEl) return;

    const singleWidth = setEl.offsetWidth;
    if (singleWidth <= 0) return;

    const cardWidth = singleWidth / CATEGORIES.length;
    const viewportCenter = (scroller.scrollLeft + scroller.clientWidth / 2) % singleWidth;
    const normalized = viewportCenter < 0 ? viewportCenter + singleWidth : viewportCenter;
    const idx = Math.floor(normalized / cardWidth) % CATEGORIES.length;

    if (idx !== centerIdxRef.current) {
      centerIdxRef.current = idx;
      setCenterIdx(idx);
    }
  }, []);

  // Respect prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReducedMotion(mq.matches);
    apply();
    mq.addEventListener?.('change', apply);
    return () => mq.removeEventListener?.('change', apply);
  }, []);

  // Pause when browser tab is inactive
  useEffect(() => {
    const handleVis = () => setIsTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', handleVis);
    return () => document.removeEventListener('visibilitychange', handleVis);
  }, []);

  // Pause when section leaves viewport
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.08 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Cleanup idle resume timer
  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, []);

  // Initialize exact scroll ref + center indicator
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    exactScrollRef.current = scroller.scrollLeft;
    updateCenterCard();
  }, [updateCenterCard]);

  // Smooth slow continuous rAF auto-scroll loop (~40s full cycle across 15 categories)
  useEffect(() => {
    const scroller = scrollerRef.current;
    const setEl = firstSetRef.current;
    if (!scroller || !setEl) return;

    const shouldAutoPlay =
      !isUserPaused && !isHovering && !isInteracting && isInView && isTabVisible && !reducedMotion;

    if (!shouldAutoPlay) return;

    let rafId = 0;
    let lastTs = performance.now();
    exactScrollRef.current = scroller.scrollLeft;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.1);
      lastTs = now;

      const singleWidth = setEl.offsetWidth;
      if (singleWidth > 0 && !isDraggingRef.current) {
        const pxPerSecond = singleWidth / CYCLE_DURATION_SECONDS;
        exactScrollRef.current += pxPerSecond * dt;

        // Seamless loop wrap without jump or blank space
        if (exactScrollRef.current >= singleWidth) {
          exactScrollRef.current -= singleWidth;
        }
        scroller.scrollLeft = exactScrollRef.current;
        updateCenterCard();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isUserPaused, isHovering, isInteracting, isInView, isTabVisible, reducedMotion, updateCenterCard]);

  // Keep native touch swipe / trackpad scroll seamlessly looped too
  const handleNativeScroll = () => {
    const scroller = scrollerRef.current;
    const setEl = firstSetRef.current;
    if (!scroller || !setEl) return;

    const singleWidth = setEl.offsetWidth;
    if (singleWidth <= 0) return;

    if (scroller.scrollLeft >= singleWidth * 1.02) {
      scroller.scrollLeft -= singleWidth;
      exactScrollRef.current = scroller.scrollLeft;
    } else if (isDraggingRef.current || isInteracting || isHovering || isUserPaused) {
      exactScrollRef.current = scroller.scrollLeft;
    }
    updateCenterCard();
  };

  // Mouse drag handlers (desktop smooth drag without blocking normal click or touch swipe)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') {
      pauseTemporarily();
      return;
    }
    const scroller = scrollerRef.current;
    if (!scroller) return;
    isDraggingRef.current = true;
    dragMovedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartScrollRef.current = scroller.scrollLeft;
    pauseTemporarily();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !scrollerRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 6) dragMovedRef.current = true;
    scrollerRef.current.scrollLeft = dragStartScrollRef.current - dx;
    exactScrollRef.current = scrollerRef.current.scrollLeft;
    updateCenterCard();
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    pauseTemporarily();
    window.setTimeout(() => {
      dragMovedRef.current = false;
    }, 80);
  };

  const stepBy = (dir: -1 | 1) => {
    const scroller = scrollerRef.current;
    const setEl = firstSetRef.current;
    if (!scroller || !setEl) return;
    pauseTemporarily();

    const singleWidth = setEl.offsetWidth;
    const cardStep = singleWidth > 0 ? singleWidth / CATEGORIES.length : 240;

    if (dir === -1 && scroller.scrollLeft < cardStep) {
      scroller.scrollLeft += singleWidth;
      exactScrollRef.current = scroller.scrollLeft;
    }

    scroller.scrollBy({ left: dir * cardStep, behavior: 'smooth' });
  };

  const jumpToGroup = (groupIdx: number, dotCount: number) => {
    const scroller = scrollerRef.current;
    const setEl = firstSetRef.current;
    if (!scroller || !setEl) return;
    pauseTemporarily();

    const targetCard = Math.floor((groupIdx / dotCount) * CATEGORIES.length);
    const cardWidth = setEl.offsetWidth / CATEGORIES.length;
    const targetLeft = Math.max(0, targetCard * cardWidth - (scroller.clientWidth - cardWidth) / 2);
    scroller.scrollTo({ left: targetLeft, behavior: 'smooth' });
  };

  const dotCount = 5;
  const activeDot = Math.floor((centerIdx / CATEGORIES.length) * dotCount) % dotCount;

  const renderCard = (cat: (typeof CATEGORIES)[number], idx: number, isDuplicate: boolean) => {
    const count = getToolsByCategory(cat.slug).length;
    const isCentered = idx === centerIdx;

    return (
      <div
        key={isDuplicate ? `dup-${cat.slug}` : cat.slug}
        className="w-[43vw] min-w-[148px] max-w-[174px] sm:w-[214px] sm:max-w-none md:w-[232px] lg:w-[252px] xl:w-[268px] shrink-0 pr-3 sm:pr-4 md:pr-5 flex"
      >
        <Link
          to={getUrl(cat.slug)}
          tabIndex={isDuplicate ? -1 : 0}
          draggable={false}
          onClick={(e) => {
            if (dragMovedRef.current) e.preventDefault();
          }}
          className={`group relative w-full rsb-glass rsb-sheen rounded-[22px] sm:rounded-[26px] px-3 py-4 sm:px-5 sm:py-6 flex flex-col items-center text-center transition-all duration-300 ease-out active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF] ${
            isCentered
              ? 'scale-[1.03] z-10'
              : 'scale-[0.97] opacity-95 hover:opacity-100 hover:scale-[1.02]'
          }`}
          style={{
            borderColor: isCentered ? `${cat.accentHex}88` : undefined,
            boxShadow: isCentered
              ? `0 0 26px ${cat.glowHex}, 0 12px 30px rgba(0,0,0,0.45)`
              : undefined,
          }}
        >
          {/* Accent top glow line */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-5 top-0 h-[2px] rounded-full transition-opacity duration-300 ${
              isCentered ? 'opacity-100' : 'opacity-35 group-hover:opacity-100'
            }`}
            style={{
              background: `linear-gradient(90deg, transparent 0%, ${cat.accentHex} 50%, transparent 100%)`,
            }}
          />

          {/* Large Circular Category Image with double neon rings */}
          <CategoryOrbVisual category={cat} size="card" active={isCentered} />

          {/* Category Name */}
          <h3 className="mt-3.5 sm:mt-4 text-[12.5px] sm:text-[15px] font-extrabold tracking-tight text-[#0F172A] dark:text-white group-hover:text-[#FF1744] dark:group-hover:text-[#00E5FF] transition-colors leading-snug line-clamp-2 w-full">
            {cat.name}
          </h3>

          {/* Actual Published Tool Count */}
          <p
            className="mt-1 text-[11px] sm:text-xs font-mono font-bold tabular-nums"
            style={{ color: cat.accentHex }}
          >
            {count} {count === 1 ? 'Tool' : 'Tools'}
          </p>

          {/* Short Category Description */}
          <p className="mt-1.5 text-[10.5px] sm:text-xs leading-relaxed text-[#4B5B73] dark:text-[#AAB4C5] line-clamp-2 w-full">
            {cat.description}
          </p>
        </Link>
      </div>
    );
  };

  return (
    <div
      ref={sectionRef}
      className="space-y-4"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => {
        setIsHovering(false);
        isDraggingRef.current = false;
      }}
      onFocus={() => setIsInteracting(true)}
      onBlur={() => pauseTemporarily()}
    >
      <div className="relative">
        {/* Soft edge fades matching background */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-10 z-20 bg-gradient-to-r from-[#F4F7FC] dark:from-[#05070D] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-10 z-20 bg-gradient-to-l from-[#F4F7FC] dark:from-[#05070D] to-transparent"
        />

        {/* Prev / Next Navigation Arrows */}
        <button
          type="button"
          onClick={() => stepBy(-1)}
          aria-label="Previous category"
          className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full rsb-glass text-[#0F172A] dark:text-white hover:border-[#00E5FF] hover:text-[#00E5FF] absolute left-1.5 top-1/2 -translate-y-1/2 z-30 cursor-pointer transition-all shadow-lg active:scale-95"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => stepBy(1)}
          aria-label="Next category"
          className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full rsb-glass text-[#0F172A] dark:text-white hover:border-[#00E5FF] hover:text-[#00E5FF] absolute right-1.5 top-1/2 -translate-y-1/2 z-30 cursor-pointer transition-all shadow-lg active:scale-95"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Scrollable Seamless Horizontal Carousel Track */}
        <div
          ref={scrollerRef}
          onScroll={handleNativeScroll}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onTouchStart={pauseTemporarily}
          role="region"
          aria-roledescription="carousel"
          aria-label="Popular Social Media Categories Carousel"
          className="overflow-x-auto no-scrollbar py-4 cursor-grab active:cursor-grabbing select-none"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          <div className="flex w-max items-stretch">
            {/* Primary track: all 15 unique focusable category cards */}
            <div ref={firstSetRef} className="flex items-stretch">
              {CATEGORIES.map((cat, idx) => renderCard(cat, idx, false))}
            </div>

            {/* Duplicate visual tail for seamless looping (non-focusable & aria-hidden) */}
            <div className="flex items-stretch" aria-hidden="true">
              {CATEGORIES.map((cat, idx) => renderCard(cat, idx, true))}
            </div>
          </div>
        </div>
      </div>

      {/* Pagination Dots + Mobile Arrows + Pause/Resume */}
      <div className="flex items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Category carousel groups">
          {Array.from({ length: dotCount }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={idx === activeDot}
              aria-label={`Show category group ${idx + 1}`}
              onClick={() => jumpToGroup(idx, dotCount)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeDot
                  ? 'w-7 bg-gradient-to-r from-[#FF1744] via-[#FF6B00] to-[#00E5FF] shadow-[0_0_10px_rgba(255,23,68,0.55)]'
                  : 'w-2 bg-slate-400/50 dark:bg-slate-600 hover:bg-[#00E5FF]'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="Scroll categories left"
            className="sm:hidden w-8 h-8 rounded-full rsb-glass inline-flex items-center justify-center text-[#0F172A] dark:text-white active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="Scroll categories right"
            className="sm:hidden w-8 h-8 rounded-full rsb-glass inline-flex items-center justify-center text-[#0F172A] dark:text-white active:scale-95 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsUserPaused((p) => !p)}
            aria-label={isUserPaused ? 'Resume automatic carousel' : 'Pause automatic carousel'}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full rsb-glass text-[11px] font-semibold text-[#4B5B73] dark:text-[#AAB4C5] hover:text-[#00E5FF] cursor-pointer transition-colors"
          >
            {isUserPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
            <span>{isUserPaused ? 'Play' : 'Pause'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
