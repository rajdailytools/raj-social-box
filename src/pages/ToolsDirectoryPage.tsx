import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';
import { TOOLS } from '../data/tools';
import { ToolExplorer } from '../components/ToolExplorer';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';

export const ToolsDirectoryPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const handleQueryChange = (value: string) => {
    if (value.trim()) {
      setSearchParams({ q: value }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  return (
    <>
      <SeoHead
        title={`All ${TOOLS.length} Free Social Media Tools – RajSocialBox Directory`}
        description={`Search and filter all ${TOOLS.length} free browser-based social media tools across Instagram, YouTube, Facebook, TikTok, LinkedIn, Pinterest, and 10 international countries.`}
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
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#78678F] dark:text-purple-300/75 flex items-center gap-2">
            <Link to="/" className="hover:text-[#6D28D9]">Home</Link>
            <span>/</span>
            <span className="text-[#24133F] dark:text-white font-semibold">All Tools</span>
          </nav>

          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] mb-1.5">
              Tools-Only Directory · {TOOLS.length} Utilities
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#24133F] dark:text-white tracking-tight">
              All {TOOLS.length} Social Media Tools
            </h1>
            <p className="mt-2.5 text-base text-[#78678F] dark:text-purple-200/80">
              Filter by country, platform, category, tool type, or content type. All tools run privately in your browser across {CATEGORIES.length} categories.
            </p>
          </div>
        </header>

        <ToolExplorer initialQuery={initialQuery} onQueryChange={handleQueryChange} />
      </div>
    </>
  );
};
