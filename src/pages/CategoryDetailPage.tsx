import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { getToolsByCategory } from '../data/tools';
import { CategoryOrbVisual } from '../components/CategoryOrbVisual';
import { ToolExplorer } from '../components/ToolExplorer';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { AdsterraBanner, AdsterraNativeBanner } from '../components/ads/AdsterraAds';
import { NotFoundPage } from './NotFoundPage';

export const CategoryDetailPage: React.FC = () => {
  const { slug = '' } = useParams();
  const category = getCategoryBySlug(slug);

  if (!category) {
    return <NotFoundPage />;
  }

  const tools = getToolsByCategory(category.slug);

  return (
    <>
      <SeoHead
        title={`${category.name} – Free Online Social Media Utilities | RajSocialBox`}
        description={category.description}
        canonicalPath={`/category/${category.slug}`}
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Categories', path: '/categories' },
            { name: category.name, path: `/category/${category.slug}` },
          ]),
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-10">
        <div className="space-y-5">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-medium text-slate-500 dark:text-[#AAB4C5] flex flex-wrap items-center gap-2"
          >
            <Link to="/" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF]">
              Home
            </Link>
            <span>/</span>
            <Link to="/categories" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF]">
              Categories
            </Link>
            <span>/</span>
            <span className="text-[#0F172A] dark:text-white font-semibold">{category.name}</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center gap-5 max-w-3xl">
            <CategoryOrbVisual category={category} size="lg" active />
            <div>
              <p
                className="text-xs font-extrabold tracking-widest uppercase mb-1"
                style={{ color: category.accentHex }}
              >
                {category.shortLabel} · {tools.length} {tools.length === 1 ? 'TOOL' : 'TOOLS'}
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
                {category.name}
              </h1>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-[#AAB4C5] leading-relaxed">
                {category.description}
              </p>
            </div>
          </div>
        </div>

        {/* Mobile-only 320x50 Banner below category intro */}
        <div className="md:hidden -mx-4 sm:mx-0">
          <AdsterraBanner key={`${category.slug}-320x50`} unit="320x50" viewport="mobile" />
        </div>

        {/* Category-level search & combined filters locked to this category */}
        <ToolExplorer fixedCategory={category.slug} />

        {/* Native Banner below category tool listing */}
        <AdsterraNativeBanner key={`${category.slug}-native`} />

        {/* Related Categories using Circular 3D Orbs */}
        <section className="pt-10 border-t border-slate-200/70 dark:border-[#1E2E4A]/70 space-y-5">
          <h2 className="text-lg sm:text-xl font-bold text-[#0F172A] dark:text-white">
            Explore Other Categories
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-4">
            {CATEGORIES.filter((c) => c.slug !== category.slug).map((c) => (
              <Link
                key={c.slug}
                to={`/category/${c.slug}`}
                className="group flex flex-col items-center text-center gap-2 p-2 rounded-2xl hover:bg-white/60 dark:hover:bg-[#0B1220]/70 transition-colors"
              >
                <CategoryOrbVisual category={c} size="sm" />
                <span className="text-xs font-bold text-[#0F172A] dark:text-white group-hover:text-[#FF1744] dark:group-hover:text-[#00E5FF] leading-tight line-clamp-2">
                  {c.shortLabel}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};
