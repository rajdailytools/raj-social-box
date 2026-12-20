import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';
import { TOOLS } from '../data/tools';
import { CategoryCardGrid } from '../components/CategoryCardGrid';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';

export const CategoriesPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title={`All ${CATEGORIES.length} Social Media Tool Categories – RajSocialBox`}
        description={`Explore all ${CATEGORIES.length} social media tool categories and ${TOOLS.length} free browser-based creator utilities on RajSocialBox.`}
        canonicalPath="/categories"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Categories', path: '/categories' },
          ]),
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8 sm:space-y-10">
        <div className="space-y-3.5 max-w-3xl">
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
            {CATEGORIES.length} Categories · {TOOLS.length} Published Tools
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            Popular Social Media Categories
          </h1>
          <div
            aria-hidden="true"
            className="h-1 w-24 rounded-full bg-gradient-to-r from-[#FF1744] via-[#FF6B00] to-[#00E5FF]"
          />
          <p className="text-sm sm:text-base text-slate-600 dark:text-[#AAB4C5]">
            Browse all {CATEGORIES.length} creator workflows below. Tap any category card to open
            its dedicated tools, search bar, and combined filters.
          </p>
        </div>

        {/* Exact same two-column mobile circular card grid design */}
        <CategoryCardGrid />
      </div>
    </>
  );
};
