import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Bookmark } from 'lucide-react';
import { TOOLS, getToolsByCategory } from '../data/tools';
import { CATEGORIES } from '../data/categories';
import { ToolCard } from '../components/ToolCard';
import { useAppContext } from '../context/AppContext';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';

export const ToolsDirectoryPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { bookmarks } = useAppContext();

  const filteredTools = useMemo(() => {
    const base =
      selectedCategory === 'all'
        ? TOOLS
        : selectedCategory === 'saved'
          ? TOOLS.filter((t) => bookmarks.includes(t.slug))
          : getToolsByCategory(selectedCategory);

    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.badgeLabel.toLowerCase().includes(q)
    );
  }, [query, selectedCategory, bookmarks]);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    if (value.trim()) {
      setSearchParams({ q: value }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  return (
    <>
      <SeoHead
        title="All 18 Free Social Media Tools – RajSocialBox Directory"
        description="Browse all 18 free browser-based social media tools on RajSocialBox for Instagram, YouTube, Facebook, content planning, image resizing, and analytics."
        canonicalPath="/tools"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'All Tools', path: '/tools' },
          ]),
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500 dark:text-purple-300/75 mb-5 flex items-center gap-2">
          <Link to="/" className="hover:text-[#6D28D9]">Home</Link>
          <span>/</span>
          <span className="text-[#24143D] dark:text-white font-semibold">All Tools</span>
        </nav>

        <div className="max-w-3xl mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#24143D] dark:text-white tracking-tight">
            All 18 Social Media Tools
          </h1>
          <p className="mt-2.5 text-base text-slate-600 dark:text-purple-200/80">
            Search or filter every free creator utility across Instagram, YouTube, Facebook, analytics, and campaign planning.
          </p>
        </div>

        {/* Search & Category Filter Toolbar */}
        <div className="space-y-4 mb-9">
          <div className="relative max-w-xl">
            <Search className="w-5 h-5 text-[#6D28D9] dark:text-[#EC4899] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Filter tools by name, platform, or task..."
              aria-label="Filter tools"
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white dark:bg-[#20143B] border border-purple-200/80 dark:border-purple-800/70 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none shadow-xs"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                selectedCategory === 'all'
                  ? 'brand-gradient-bg text-white'
                  : 'bg-white dark:bg-[#20143B] border border-purple-100 dark:border-purple-800/60 text-[#24143D]/80 dark:text-purple-100'
              }`}
            >
              All ({TOOLS.length})
            </button>
            <button
              type="button"
              onClick={() => setSelectedCategory('saved')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                selectedCategory === 'saved'
                  ? 'brand-gradient-bg text-white'
                  : 'bg-white dark:bg-[#20143B] border border-purple-100 dark:border-purple-800/60 text-[#24143D]/80 dark:text-purple-100'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Saved ({bookmarks.length})</span>
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  selectedCategory === cat.slug
                    ? 'brand-gradient-bg text-white'
                    : 'bg-white dark:bg-[#20143B] border border-purple-100 dark:border-purple-800/60 text-[#24143D]/80 dark:text-purple-100'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {filteredTools.length === 0 ? (
          <div className="bg-white dark:bg-[#20143B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-10 text-center">
            <p className="text-base font-bold text-[#24143D] dark:text-white mb-2">
              No tools matched your filter
            </p>
            <p className="text-sm text-slate-600 dark:text-purple-200/75 mb-5">
              Try clearing your search term or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                handleQueryChange('');
                setSelectedCategory('all');
              }}
              className="brand-gradient-bg text-white text-sm font-bold px-5 py-2.5 rounded-xl cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        )}
      </div>
    </>
  );
};
