import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Filter, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import {
  ContentType,
  SocialPlatform,
  ToolFilterCategory,
  ToolSortOption,
  ToolType,
  searchAndFilterTools,
  TOOLS,
} from '../data/tools';
import {
  CONTENT_TYPES,
  SOCIAL_PLATFORMS,
  TOOL_FILTER_CATEGORIES,
  TOOL_TYPES,
} from '../data/toolTaxonomy';
import { COUNTRIES, CountrySlug, getCountryBySlug } from '../data/countries';
import { ToolCard } from './ToolCard';
import { useAppContext } from '../context/AppContext';

interface ToolExplorerProps {
  initialQuery?: string;
  fixedCountry?: CountrySlug | null;
  onQueryChange?: (q: string) => void;
}

const SUGGESTIONS = ['Instagram Caption', 'Hashtag', 'YouTube Title', 'TikTok', 'LinkedIn', 'Pinterest', 'Engagement'];

export const ToolExplorer: React.FC<ToolExplorerProps> = ({
  initialQuery = '',
  fixedCountry = null,
  onQueryChange,
}) => {
  const { bookmarks, selectedCountry, setSelectedCountry } = useAppContext();
  const [query, setQuery] = useState(initialQuery);
  const [countryFilter, setCountryFilter] = useState<CountrySlug | 'all'>(
    fixedCountry || selectedCountry || 'all'
  );
  const [platformFilter, setPlatformFilter] = useState<SocialPlatform | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<ToolFilterCategory | 'all'>('all');
  const [toolTypeFilter, setToolTypeFilter] = useState<ToolType | 'all'>('all');
  const [contentTypeFilter, setContentTypeFilter] = useState<ContentType | 'all'>('all');
  const [sortBy, setSortBy] = useState<ToolSortOption>('relevant');
  const [savedOnly, setSavedOnly] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const effectiveCountry = fixedCountry || countryFilter;

  const filteredTools = useMemo(() => {
    return searchAndFilterTools({
      query,
      country: effectiveCountry,
      platform: platformFilter,
      filterCategory: categoryFilter,
      toolType: toolTypeFilter,
      contentType: contentTypeFilter,
      sortBy,
      savedOnly,
      bookmarks,
    });
  }, [
    query,
    effectiveCountry,
    platformFilter,
    categoryFilter,
    toolTypeFilter,
    contentTypeFilter,
    sortBy,
    savedOnly,
    bookmarks,
  ]);

  const handleQueryInput = (val: string) => {
    setQuery(val);
    onQueryChange?.(val);
  };

  const handleCountryChange = (val: CountrySlug | 'all') => {
    setCountryFilter(val);
    if (!fixedCountry) {
      setSelectedCountry(val);
    }
  };

  const clearAll = () => {
    handleQueryInput('');
    if (!fixedCountry) setCountryFilter('all');
    setPlatformFilter('all');
    setCategoryFilter('all');
    setToolTypeFilter('all');
    setContentTypeFilter('all');
    setSortBy('relevant');
    setSavedOnly(false);
  };

  const activeChips: { label: string; onRemove: () => void }[] = [];
  if (query.trim()) {
    activeChips.push({ label: `Search: "${query.trim()}"`, onRemove: () => handleQueryInput('') });
  }
  if (!fixedCountry && countryFilter !== 'all') {
    const c = getCountryBySlug(countryFilter);
    activeChips.push({
      label: `${c?.flag || ''} ${c?.shortName || countryFilter}`.trim(),
      onRemove: () => handleCountryChange('all'),
    });
  }
  if (platformFilter !== 'all') {
    activeChips.push({ label: `Platform: ${platformFilter}`, onRemove: () => setPlatformFilter('all') });
  }
  if (categoryFilter !== 'all') {
    activeChips.push({ label: `Category: ${categoryFilter}`, onRemove: () => setCategoryFilter('all') });
  }
  if (toolTypeFilter !== 'all') {
    activeChips.push({ label: `Type: ${toolTypeFilter}`, onRemove: () => setToolTypeFilter('all') });
  }
  if (contentTypeFilter !== 'all') {
    activeChips.push({ label: `Content: ${contentTypeFilter}`, onRemove: () => setContentTypeFilter('all') });
  }
  if (savedOnly) {
    activeChips.push({ label: 'Saved Only', onRemove: () => setSavedOnly(false) });
  }

  return (
    <div className="space-y-6">
      {/* Search + Sort + Mobile Filter Toggle */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-5 h-5 text-[#6D28D9] dark:text-[#EC4899] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => handleQueryInput(e.target.value)}
            placeholder="Search social media tools, captions, hashtags, bios, calculators..."
            aria-label="Search social media tools"
            className="w-full pl-12 pr-20 py-3 rounded-2xl bg-white dark:bg-[#20143B] border border-[#E9DDF5] dark:border-purple-800/70 text-sm text-[#24133F] dark:text-white placeholder:text-[#78678F]/75 focus:border-[#6D28D9] focus:outline-none shadow-xs"
          />
          {query && (
            <button
              type="button"
              onClick={() => handleQueryInput('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg text-xs font-semibold text-[#78678F] hover:text-[#6D28D9] cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as ToolSortOption)}
            aria-label="Sort tools"
            className="px-3.5 py-3 rounded-2xl bg-white dark:bg-[#20143B] border border-[#E9DDF5] dark:border-purple-800/70 text-sm font-semibold text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          >
            <option value="relevant">Sort: Most Relevant</option>
            <option value="recent">Sort: Recently Added</option>
            <option value="alphabetical">Sort: Alphabetical</option>
          </select>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white dark:bg-[#20143B] border border-[#E9DDF5] dark:border-purple-800/70 text-sm font-bold text-[#24133F] dark:text-white cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#EC4899]" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      {/* Quick Search Suggestions */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-300 mr-1">
          Popular:
        </span>
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => handleQueryInput(s)}
            className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#20143B] border border-[#E9DDF5] dark:border-purple-800/60 text-xs font-semibold text-[#24133F] dark:text-purple-100 hover:border-[#6D28D9] hover:text-[#6D28D9] cursor-pointer transition-colors"
          >
            {s}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setSavedOnly((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
            savedOnly
              ? 'brand-gradient-bg text-white border-transparent'
              : 'bg-white dark:bg-[#20143B] border-[#E9DDF5] dark:border-purple-800/60 text-[#24133F] dark:text-purple-100 hover:border-[#6D28D9]'
          }`}
        >
          <Bookmark className="w-3 h-3" />
          <span>Saved ({bookmarks.length})</span>
        </button>
      </div>

      {/* Combined Filters Panel (Always visible on desktop, collapsible on mobile) */}
      <div
        className={`${
          mobileFiltersOpen ? 'block' : 'hidden'
        } md:block bg-white dark:bg-[#20143B] rounded-[20px] border border-[#E9DDF5] dark:border-purple-800/60 p-4 sm:p-5 space-y-4 shadow-xs`}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#6D28D9] dark:text-[#06B6D4] inline-flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5" />
            <span>Combined Tool Filters</span>
          </p>
          {activeChips.length > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="text-xs font-bold text-[#EC4899] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Clear All Filters</span>
            </button>
          )}
        </div>

        <div className={`grid grid-cols-1 sm:grid-cols-2 ${fixedCountry ? 'lg:grid-cols-4' : 'lg:grid-cols-5'} gap-3`}>
          {!fixedCountry && (
            <div>
              <label htmlFor="flt-country" className="block text-[11px] font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-300 mb-1">
                Country
              </label>
              <select
                id="flt-country"
                value={countryFilter}
                onChange={(e) => handleCountryChange(e.target.value as CountrySlug | 'all')}
                className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3 py-2 text-xs font-semibold text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
              >
                <option value="all">All Countries</option>
                {COUNTRIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.flag} {c.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label htmlFor="flt-platform" className="block text-[11px] font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-300 mb-1">
              Social Platform
            </label>
            <select
              id="flt-platform"
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value as SocialPlatform | 'all')}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3 py-2 text-xs font-semibold text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            >
              <option value="all">All Platforms</option>
              {SOCIAL_PLATFORMS.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="flt-category" className="block text-[11px] font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-300 mb-1">
              Category
            </label>
            <select
              id="flt-category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as ToolFilterCategory | 'all')}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3 py-2 text-xs font-semibold text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            >
              <option value="all">All Categories</option>
              {TOOL_FILTER_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="flt-type" className="block text-[11px] font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-300 mb-1">
              Tool Type
            </label>
            <select
              id="flt-type"
              value={toolTypeFilter}
              onChange={(e) => setToolTypeFilter(e.target.value as ToolType | 'all')}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3 py-2 text-xs font-semibold text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            >
              <option value="all">All Tools</option>
              {TOOL_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="flt-content" className="block text-[11px] font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-300 mb-1">
              Content Type
            </label>
            <select
              id="flt-content"
              value={contentTypeFilter}
              onChange={(e) => setContentTypeFilter(e.target.value as ContentType | 'all')}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3 py-2 text-xs font-semibold text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            >
              <option value="all">All Content Types</option>
              {CONTENT_TYPES.map((ct) => (
                <option key={ct} value={ct}>{ct}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Result Count & Active Filter Chips */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-[#24133F] dark:text-purple-100">
          Showing <span className="font-mono font-bold text-[#6D28D9] dark:text-[#06B6D4]">{filteredTools.length}</span> of {TOOLS.length} published tools
        </p>

        {activeChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {activeChips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={chip.onRemove}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-purple-50 dark:bg-purple-950/60 border border-[#E9DDF5] dark:border-purple-800 text-xs font-semibold text-[#6D28D9] dark:text-purple-200 cursor-pointer hover:border-[#EC4899]"
              >
                <span>{chip.label}</span>
                <X className="w-3 h-3" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results Grid or Empty State */}
      {filteredTools.length === 0 ? (
        <div className="bg-white dark:bg-[#20143B] rounded-[20px] border border-[#E9DDF5] dark:border-purple-800/60 p-10 text-center space-y-3">
          <p className="text-base font-bold text-[#24133F] dark:text-white">
            No social media tools matched your selected filters
          </p>
          <p className="text-sm text-[#78678F] dark:text-purple-200/75 max-w-md mx-auto">
            Try clearing one or more filters—or jump back to view all {TOOLS.length} free browser-based creator utilities.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={clearAll}
              className="brand-gradient-bg text-white text-sm font-bold px-5 py-2.5 rounded-xl cursor-pointer"
            >
              Clear All Filters
            </button>
            <Link
              to="/categories"
              className="px-5 py-2.5 rounded-xl border border-[#E9DDF5] dark:border-purple-800 text-sm font-bold text-[#24133F] dark:text-white"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      )}
    </div>
  );
};
