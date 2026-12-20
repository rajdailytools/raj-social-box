import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { getToolsByCategory, TOOLS } from '../data/tools';
import { CategoryOrbVisual } from '../components/CategoryOrbVisual';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';

export const CategoriesPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title={`All ${CATEGORIES.length} Social Media Tool Categories – RajSocialBox`}
        description={`Explore all ${CATEGORIES.length} social media tool categories and ${TOOLS.length} browser-based creator utilities on RajSocialBox.`}
        canonicalPath="/categories"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Categories', path: '/categories' },
          ]),
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-10">
        <div className="space-y-4 max-w-3xl">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-medium text-slate-500 dark:text-[#AAB4C5] flex items-center gap-2"
          >
            <Link to="/" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF]">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#0F172A] dark:text-white font-semibold">Categories</span>
          </nav>

          <p className="text-xs font-extrabold uppercase tracking-widest text-[#00E5FF]">
            {CATEGORIES.length} Main Categories · {TOOLS.length} Published Tools
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            Social Media Tool Categories
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-[#AAB4C5]">
            Every creator workflow organized into {CATEGORIES.length} focused collections across
            content creation, platforms, video, analytics, SEO, and marketing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => {
            const tools = getToolsByCategory(cat.slug);
            return (
              <div
                key={cat.slug}
                className="group rsb-glass rsb-sheen rounded-[22px] p-6 flex flex-col justify-between transition-transform hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <Link to={`/category/${cat.slug}`} aria-label={`Open ${cat.name}`}>
                      <CategoryOrbVisual category={cat} size="sm" />
                    </Link>
                    <span
                      className="text-xs font-mono font-bold tabular-nums"
                      style={{ color: cat.accentHex }}
                    >
                      {tools.length} {tools.length === 1 ? 'tool' : 'tools'}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-[#0F172A] dark:text-white mb-2">
                    <Link
                      to={`/category/${cat.slug}`}
                      className="hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors"
                    >
                      {cat.name}
                    </Link>
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-[#AAB4C5] leading-relaxed mb-5">
                    {cat.description}
                  </p>

                  <div className="space-y-1.5 mb-5">
                    {tools.slice(0, 5).map((tool) => (
                      <Link
                        key={tool.slug}
                        to={`/${tool.slug}`}
                        className="flex items-center justify-between gap-2 text-sm font-medium text-[#0F172A]/85 dark:text-slate-200 hover:text-[#FF1744] dark:hover:text-[#00E5FF] py-1 transition-colors"
                      >
                        <span className="truncate">{tool.name}</span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
                      </Link>
                    ))}
                    {tools.length > 5 && (
                      <p className="text-xs font-semibold text-slate-500 dark:text-[#AAB4C5] pt-1">
                        +{tools.length - 5} more in this category
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200/70 dark:border-[#1E2E4A]/70">
                  <Link
                    to={`/category/${cat.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF1744] dark:text-[#FF6B00] hover:underline"
                  >
                    <span>Open {cat.shortLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};
