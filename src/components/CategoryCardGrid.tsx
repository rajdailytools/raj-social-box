import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CATEGORIES } from '../data/categories';
import { getToolsByCategory } from '../data/tools';
import type { CountrySlug } from '../data/countries';
import { CategoryOrbVisual } from './CategoryOrbVisual';

interface CategoryCardGridProps {
  countrySlug?: CountrySlug | null;
  activeCategorySlug?: string;
  excludeSlug?: string;
  compact?: boolean;
}

/**
 * Stable responsive circular category card grid:
 * - Mobile: EXACTLY 2 equal-width cards per row (grid-cols-2)
 * - Tablet: 3 columns (md:grid-cols-3)
 * - Desktop: 4 columns (xl:grid-cols-4)
 */
export const CategoryCardGrid: React.FC<CategoryCardGridProps> = ({
  countrySlug = null,
  activeCategorySlug,
  excludeSlug,
  compact = false,
}) => {
  const items = excludeSlug
    ? CATEGORIES.filter((c) => c.slug !== excludeSlug)
    : CATEGORIES;

  const getUrl = (slug: string) =>
    countrySlug ? `/country/${countrySlug}?category=${slug}` : `/category/${slug}`;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5 items-stretch">
      {items.map((cat, idx) => {
        const count = getToolsByCategory(cat.slug).length;
        const isActive = activeCategorySlug === cat.slug;

        return (
          <motion.div
            key={cat.slug}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{
              duration: 0.42,
              delay: Math.min((idx % 4) * 0.06, 0.2),
              ease: [0.22, 1, 0.36, 1],
            }}
            className="min-w-0 flex"
          >
            <Link
              to={getUrl(cat.slug)}
              className={`group relative w-full rsb-glass rsb-sheen rounded-[20px] sm:rounded-[24px] ${
                compact ? 'p-3.5 sm:p-5' : 'px-3 py-5 sm:px-5 sm:py-6'
              } flex flex-col items-center text-center transition-all duration-300 ease-out hover:-translate-y-1.5 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]`}
              style={{
                borderColor: isActive ? '#00E5FF' : undefined,
                boxShadow: isActive
                  ? `0 0 26px ${cat.glowHex}, 0 10px 28px rgba(0,0,0,0.45)`
                  : undefined,
              }}
            >
              {/* Subtle glowing bottom/top accent bar on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-[2px] rounded-full opacity-45 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(90deg, transparent 0%, ${cat.accentHex} 50%, transparent 100%)`,
                }}
              />

              {/* 1. Large Circular Category Image with double border + neon ring */}
              <CategoryOrbVisual
                category={cat}
                size={compact ? 'md' : 'card'}
                active={isActive}
                float
                floatDelay={(idx % 5) * 0.55}
              />

              {/* 2. Category Name */}
              <h3
                className={`mt-4 sm:mt-5 ${
                  compact ? 'text-[13px] sm:text-sm' : 'text-[13px] sm:text-[15px]'
                } font-extrabold tracking-tight text-[#0F172A] dark:text-white group-hover:text-[#FF1744] dark:group-hover:text-[#00E5FF] transition-colors leading-snug break-words w-full`}
              >
                {cat.name}
              </h3>

              {/* 3. Actual Published Tool Count */}
              <p
                className="mt-1.5 text-[11px] sm:text-xs font-mono font-bold tabular-nums"
                style={{ color: cat.accentHex }}
              >
                {count} {count === 1 ? 'Tool' : 'Tools'}
              </p>

              {/* 4. Short Category Description */}
              {!compact && (
                <p className="mt-2 text-[11px] sm:text-xs leading-relaxed text-[#4B5B73] dark:text-[#AAB4C5] line-clamp-2 w-full">
                  {cat.description}
                </p>
              )}
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
};
