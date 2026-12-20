import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';
import { SocialPlatform, TOOLS } from '../data/tools';
import { SOCIAL_PLATFORMS } from '../data/toolTaxonomy';
import { ToolExplorer } from '../components/ToolExplorer';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';

export const ToolsDirectoryPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialCategory = searchParams.get('category') || 'all';
  const rawPlatform = searchParams.get('platform') || 'all';
  const initialPlatform: SocialPlatform | 'all' = SOCIAL_PLATFORMS.includes(
    rawPlatform as SocialPlatform
  )
    ? (rawPlatform as SocialPlatform)
    : 'all';
  const initialSavedOnly = searchParams.get('filter') === 'saved';

  const updateParam = (key: string, value: string, emptyVal = '') => {
    const next = new URLSearchParams(searchParams);
    if (value && value !== emptyVal) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next, { replace: true });
  };

  return (
    <>
      <SeoHead
        title={`All ${TOOLS.length} Free Social Media Tools – RajSocialBox Directory`}
        description={`Search and filter all ${TOOLS.length} free browser-based social media tools across ${CATEGORIES.length} categories, major social platforms, and 10 countries.`}
        canonicalPath="/tools"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'All Tools', path: '/tools' },
          ]),
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
        <header className="space-y-4">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-medium text-slate-500 dark:text-[#AAB4C5] flex items-center gap-2"
          >
            <Link to="/" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF]">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#0F172A] dark:text-white font-semibold">All Tools</span>
          </nav>

          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#FF1744] dark:text-[#00E5FF] mb-1.5">
              Tools-Only Directory · {TOOLS.length} Utilities
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              All {TOOLS.length} Social Media Tools
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-[#AAB4C5]">
              Filter by country, platform, category, workflow, tool type, or content type. All tools
              run privately in your browser across {CATEGORIES.length} categories.
            </p>
          </div>
        </header>

        <ToolExplorer
          initialQuery={initialQuery}
          initialCategory={initialCategory}
          initialPlatform={initialPlatform}
          initialSavedOnly={initialSavedOnly}
          onQueryChange={(q) => updateParam('q', q.trim(), '')}
          onCategoryChange={(slug) => updateParam('category', slug, 'all')}
          onPlatformChange={(p) => updateParam('platform', p, 'all')}
        />
      </div>
    </>
  );
};
