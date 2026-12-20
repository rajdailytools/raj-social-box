import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { getToolsByCategory } from '../data/tools';
import { CategoryOrbVisual } from './CategoryOrbVisual';
import { CountrySlug } from '../data/countries';

interface CategoryCarouselProps {
  countrySlug?: CountrySlug | null;
  activeCategorySlug?: string;
}

export const CategoryCarousel: React.FC<CategoryCarouselProps> = ({
  countrySlug = null,
  activeCategorySlug,
}) => {
  const [paused, setPaused] = useState(false);
  const [manualIndex, setManualIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [offsetX, setOffsetX] = useState(0);
  const dragStartRef = useRef<number | null>(null);
  const resumeTimerRef = useRef<number | null>(null);

  const scheduleResume = () => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      setPaused(false);
    }, 2800);
  };

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const stepCarousel = (dir: -1 | 1) => {
    setPaused(true);
    setManualIndex((prev) => (prev + dir + CATEGORIES.length) % CATEGORIES.length);
    setOffsetX((prev) => {
      const next = prev - dir * 156;
      const limit = CATEGORIES.length * 140;
      if (next < -limit) return 0;
      if (next > 0) return -limit + 156;
      return next;
    });
    scheduleResume();
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartRef.current = e.clientX;
    setIsDragging(true);
    setPaused(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (dragStartRef.current === null) return;
    const delta = e.clientX - dragStartRef.current;
    dragStartRef.current = e.clientX;
    setOffsetX((prev) => prev + delta);
  };

  const handlePointerUp = () => {
    dragStartRef.current = null;
    setIsDragging(false);
    scheduleResume();
  };

  const dotCount = 5;
  const activeDot = Math.floor((manualIndex / CATEGORIES.length) * dotCount) % dotCount;

  const getCategoryUrl = (slug: string) =>
    countrySlug ? `/country/${countrySlug}?category=${slug}` : `/category/${slug}`;

  return (
    <div className="space-y-4">
      <div
        className="relative group/carousel"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => {
          setIsDragging(false);
          dragStartRef.current = null;
          setPaused(false);
        }}
      >
        {/* Edge fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-12 z-10 bg-gradient-to-r from-[#F4F7FC] dark:from-[#05070D] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-12 z-10 bg-gradient-to-l from-[#F4F7FC] dark:from-[#05070D] to-transparent"
        />

        {/* Prev / Next Navigation Buttons */}
        <button
          type="button"
          onClick={() => stepCarousel(-1)}
          aria-label="Scroll categories left"
          className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full rsb-glass text-[#0F172A] dark:text-white hover:border-[#00E5FF] hover:text-[#00E5FF] absolute left-1 top-[38%] -translate-y-1/2 z-20 cursor-pointer transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => stepCarousel(1)}
          aria-label="Scroll categories right"
          className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full rsb-glass text-[#0F172A] dark:text-white hover:border-[#00E5FF] hover:text-[#00E5FF] absolute right-1 top-[38%] -translate-y-1/2 z-20 cursor-pointer transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Infinite marquee viewport */}
        <div
          className={`overflow-hidden py-3 select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <div
            style={{
              transform: offsetX ? `translate3d(${offsetX}px, 0, 0)` : undefined,
              transition: isDragging ? 'none' : 'transform 350ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <div className={`rsb-marquee-track ${paused || isDragging ? 'rsb-marquee-paused' : ''}`}>
              {/* Primary focusable track (15 real links) */}
              <div className="flex items-start gap-3 sm:gap-5 pr-3 sm:pr-5">
                {CATEGORIES.map((cat) => {
                  const count = getToolsByCategory(cat.slug).length;
                  const isActive = activeCategorySlug === cat.slug;
                  return (
                    <Link
                      key={cat.slug}
                      to={getCategoryUrl(cat.slug)}
                      draggable={false}
                      className="group flex flex-col items-center text-center w-[108px] sm:w-[132px] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00E5FF] rounded-2xl py-1"
                    >
                      <CategoryOrbVisual category={cat} size="md" active={isActive} />
                      <span className="mt-2.5 text-xs sm:text-[13px] font-bold text-[#0F172A] dark:text-white group-hover:text-[#FF1744] dark:group-hover:text-[#00E5FF] transition-colors leading-tight line-clamp-2 min-h-[2.1em]">
                        {cat.shortLabel}
                      </span>
                      <span className="mt-0.5 text-[10px] font-mono font-semibold text-[#4B5B73] dark:text-[#AAB4C5] tabular-nums">
                        {count} {count === 1 ? 'tool' : 'tools'}
                      </span>
                    </Link>
                  );
                })}
              </div>

              {/* Duplicated visual loop track — aria-hidden & non-focusable */}
              <div className="flex items-start gap-3 sm:gap-5 pr-3 sm:pr-5" aria-hidden="true">
                {CATEGORIES.map((cat) => {
                  const count = getToolsByCategory(cat.slug).length;
                  return (
                    <Link
                      key={`dup-${cat.slug}`}
                      to={getCategoryUrl(cat.slug)}
                      tabIndex={-1}
                      draggable={false}
                      className="group flex flex-col items-center text-center w-[108px] sm:w-[132px] shrink-0 rounded-2xl py-1"
                    >
                      <CategoryOrbVisual category={cat} size="md" />
                      <span className="mt-2.5 text-xs sm:text-[13px] font-bold text-[#0F172A] dark:text-white group-hover:text-[#FF1744] dark:group-hover:text-[#00E5FF] transition-colors leading-tight line-clamp-2 min-h-[2.1em]">
                        {cat.shortLabel}
                      </span>
                      <span className="mt-0.5 text-[10px] font-mono font-semibold text-[#4B5B73] dark:text-[#AAB4C5] tabular-nums">
                        {count} {count === 1 ? 'tool' : 'tools'}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pagination Dots + Mobile Quick Controls */}
      <div className="flex items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Category carousel pages">
          {Array.from({ length: dotCount }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={idx === activeDot}
              aria-label={`Jump to category group ${idx + 1}`}
              onClick={() => {
                setPaused(true);
                const target = Math.floor((idx / dotCount) * CATEGORIES.length);
                setManualIndex(target);
                setOffsetX(-target * 116);
                scheduleResume();
              }}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === activeDot
                  ? 'w-7 bg-gradient-to-r from-[#FF1744] to-[#FF6B00] shadow-[0_0_10px_rgba(255,23,68,0.55)]'
                  : 'w-2 bg-slate-400/50 dark:bg-slate-600 hover:bg-[#00E5FF]'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="text-[11px] font-semibold text-[#4B5B73] dark:text-[#AAB4C5] hover:text-[#00E5FF] cursor-pointer px-2 py-1"
          >
            {paused ? 'Resume' : 'Pause'}
          </button>
          <Link
            to="/categories"
            className="sm:hidden inline-flex items-center gap-1 text-xs font-bold text-[#FF1744] dark:text-[#FF6B00]"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
