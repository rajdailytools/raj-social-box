import React, { useEffect, useMemo, useState } from 'react';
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
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { COUNTRIES, CountrySlug, getCountryBySlug } from '../data/countries';
import { ToolCard } from './ToolCard';
import { useAppContext } from '../context/AppContext';

interface ToolExplorerProps {
  initialQuery?: string;
  initialCategory?: string;
  initialPlatform?: SocialPlatform | 'all';
  initialSavedOnly?: boolean;
  fixedCountry?: CountrySlug | null;
  fixedCategory?: string | null;
  onQueryChange?: (q: string) => void;
  onCategoryChange?: (slug: string) => void;
  onPlatformChange?: (platform: SocialPlatform | 'all') => void;
}

const SUGGESTIONS = [
  'Instagram Caption',
  'Hashtag',
  'YouTube Title',
  'TikTok',
  'Reels',
  'Influencer Rate',
  'ROI',
];

export const ToolExplorer: React.FC<ToolExplorerProps> = ({
  initialQuery = '',
  initialCategory = 'all',
  initialPlatform = 'all',
  initialSavedOnly = false,
  fixedCountry = null,
  fixedCategory = null,
  onQueryChange,
  onCategoryChange,
  onPlatformChange,
}) => {
  const { bookmarks, selectedCountry, setSelectedCountry } = useAppContext();
  const [query, setQuery] = useState(initialQuery);
  const [countryFilter, setCountryFilter] = useState<CountrySlug | 'all'>(
    fixedCountry || selectedCountry || 'all'
  );
  const [platformFilter, setPlatformFilter] = useState<SocialPlatform | 'all'>(initialPlatform);
  const [categorySlugFilter, setCategorySlugFilter] = useState<string>(
    fixedCategory || initialCategory || 'all'
  );
  const [taxonomyFilter, setTaxonomyFilter] = useState<ToolFilterCategory | 'all'>('all');
  const [toolTypeFilter, setToolTypeFilter] = useState<ToolType | 'all'>('all');
  const [contentTypeFilter, setContentTypeFilter] = useState<ContentType | 'all'>('all');
  const [sortBy, setSortBy] = useState<ToolSortOption>('relevant');
  const [savedOnly, setSavedOnly] = useState(initialSavedOnly);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    if (!fixedCategory && initialCategory !== undefined) {
      setCategorySlugFilter(initialCategory || 'all');
    }
  }, [initialCategory, fixedCategory]);

  useEffect(() => {
    if (initialPlatform !== undefined) {
      setPlatformFilter(initialPlatform || 'all');
    }
  }, [initialPlatform]);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const effectiveCountry = fixedCountry || countryFilter;
  const effectiveCategorySlug = fixedCategory || categorySlugFilter;

  const filteredTools = useMemo(() => {
    return searchAndFilterTools({
      query,
      country: effectiveCountry,
      platform: platformFilter,
      categorySlug: effectiveCategorySlug,
      filterCategory: taxonomyFilter,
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
    effectiveCategorySlug,
    taxonomyFilter,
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

  const handleCategoryChange = (val: string) => {
    setCategorySlugFilter(val);
    onCategoryChange?.(val);
  };

  const handlePlatformChange = (val: SocialPlatform | 'all') => {
    setPlatformFilter(val);
    onPlatformChange?.(val);
  };

  const clearAll = () => {
    handleQueryInput('');
    if (!fixedCountry) setCountryFilter('all');
    handlePlatformChange('all');
    if (!fixedCategory) handleCategoryChange('all');
    setTaxonomyFilter('all');
    setToolTypeFilter('all');
    setContentTypeFilter('all');
    setSortBy('relevant');
    setSavedOnly(false);
  };

  const activeChips: { label: string; onRemove: () => void }[] = [];
  if (query.trim()) {
    activeChips.push({
      label: `Search: "${query.trim()}"`,
      onRemove: () => handleQueryInput(''),
    });
  }
  if (!fixedCountry && countryFilter !== 'all') {
    const c = getCountryBySlug(countryFilter);
    activeChips.push({
      label: `${c?.flag || ''} ${c?.shortName || countryFilter}`.trim(),
      onRemove: () => handleCountryChange('all'),
    });
  }
  if (platformFilter !== 'all') {
    activeChips.push({
      label: `Platform: ${platformFilter}`,
      onRemove: () => handlePlatformChange('all'),
    });
  }
  if (!fixedCategory && categorySlugFilter !== 'all') {
    const cat = getCategoryBySlug(categorySlugFilter);
    activeChips.push({
      label: `Category: ${cat?.shortLabel || categorySlugFilter}`,
      onRemove: () => handleCategoryChange('all'),
    });
  }
  if (taxonomyFilter !== 'all') {
    activeChips.push({
      label: `Workflow: ${taxonomyFilter}`,
      onRemove: () => setTaxonomyFilter('all'),
    });
  }
  if (toolTypeFilter !== 'all') {
    activeChips.push({
      label: `Type: ${toolTypeFilter}`,
      onRemove: () => setToolTypeFilter('all'),
    });
  }
  if (contentTypeFilter !== 'all') {
    activeChips.push({
      label: `Content: ${contentTypeFilter}`,
      onRemove: () => setContentTypeFilter('all'),
    });
  }
  if (savedOnly) {
    activeChips.push({
      label: 'Saved Only',
      onRemove: () => setSavedOnly(false),
    });
  }

  return (
    <div className="space-y-6">
      {/* Search + Sort + Mobile Filter Toggle */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-5 h-5 text-[#FF1744] dark:text-[#00E5FF] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => handleQueryInput(e.target.value)}
            placeholder="Search social tools, calculators or categories..."
            aria-label="Search social tools, calculators or categories"
            className="w-full pl-12 pr-20 py-3.5 rounded-2xl bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-[#1E2E4A] text-sm text-[#0F172A] dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#AAB4C5]/70 focus:border-[#00E5FF] focus:outline-none shadow-sm"
          />
          {query && (
            <button
              type="button"
              onClick={() => handleQueryInput('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-500 dark:text-[#AAB4C5] hover:text-[#FF1744] dark:hover:text-[#00E5FF] cursor-pointer"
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
            className="flex-1 md:flex-initial px-3.5 py-3.5 rounded-2xl bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-[#1E2E4A] text-sm font-semibold text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none"
          >
            <option value="relevant">Sort: Most Relevant</option>
            <option value="recent">Sort: Recently Added</option>
            <option value="alphabetical">Sort: Alphabetical</option>
          </select>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-gradient-to-r from-[#FF1744] to-[#FF6B00] text-white text-sm font-bold shadow-[0_6px_18px_rgba(255,23,68,0.35)] cursor-pointer shrink-0"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      {/* Quick Search Suggestions */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#AAB4C5] mr-1">
          Popular:
        </span>
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => handleQueryInput(s)}
            className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-[#1E2E4A] text-xs font-semibold text-[#0F172A] dark:text-slate-200 hover:border-[#00E5FF] hover:text-[#168BFF] dark:hover:text-[#00E5FF] cursor-pointer transition-colors"
          >
            {s}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setSavedOnly((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
            savedOnly
              ? 'brand-gradient-bg text-white border-transparent shadow-[0_4px_14px_rgba(255,23,68,0.35)]'
              : 'bg-white dark:bg-[#0B1220] border-slate-200 dark:border-[#1E2E4A] text-[#0F172A] dark:text-slate-200 hover:border-[#FF1744] dark:hover:border-[#00E5FF]'
          }`}
        >
          <Bookmark className="w-3 h-3" />
          <span>Saved ({bookmarks.length})</span>
        </button>
      </div>

      {/* Combined Filters Panel */}
      <div
        className={`${
          mobileFiltersOpen ? 'block' : 'hidden'
        } md:block rsb-glass rounded-[20px] p-4 sm:p-5 space-y-4`}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#168BFF] dark:text-[#00E5FF] inline-flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5" />
            <span>Combined Tool Filters</span>
          </p>
          {activeChips.length > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="text-xs font-bold text-[#FF1744] dark:text-[#FF6B00] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Clear All Filters</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
          {!fixedCountry && (
            <div>
              <label
                htmlFor="flt-country"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#AAB4C5] mb-1"
              >
                Country
              </label>
              <select
                id="flt-country"
                value={countryFilter}
                onChange={(e) => handleCountryChange(e.target.value as CountrySlug | 'all')}
                className="w-full rounded-xl bg-slate-50 dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] px-3 py-2 text-xs font-semibold text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none"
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
            <label
              htmlFor="flt-platform"
              className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#AAB4C5] mb-1"
            >
              Social Platform
            </label>
            <select
              id="flt-platform"
              value={platformFilter}
              onChange={(e) => handlePlatformChange(e.target.value as SocialPlatform | 'all')}
              className="w-full rounded-xl bg-slate-50 dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] px-3 py-2 text-xs font-semibold text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none"
            >
              <option value="all">All Platforms</option>
              {SOCIAL_PLATFORMS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          {!fixedCategory && (
            <div>
              <label
                htmlFor="flt-category-slug"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#AAB4C5] mb-1"
              >
                Category (15)
              </label>
              <select
                id="flt-category-slug"
                value={categorySlugFilter}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full rounded-xl bg-slate-50 dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] px-3 py-2 text-xs font-semibold text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none"
              >
                <option value="all">All 15 Categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label
              htmlFor="flt-taxonomy"
              className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#AAB4C5] mb-1"
            >
              Workflow
            </label>
            <select
              id="flt-taxonomy"
              value={taxonomyFilter}
              onChange={(e) => setTaxonomyFilter(e.target.value as ToolFilterCategory | 'all')}
              className="w-full rounded-xl bg-slate-50 dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] px-3 py-2 text-xs font-semibold text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none"
            >
              <option value="all">All Workflows</option>
              {TOOL_FILTER_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="flt-type"
              className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#AAB4C5] mb-1"
            >
              Tool Type
            </label>
            <select
              id="flt-type"
              value={toolTypeFilter}
              onChange={(e) => setToolTypeFilter(e.target.value as ToolType | 'all')}
              className="w-full rounded-xl bg-slate-50 dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] px-3 py-2 text-xs font-semibold text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none"
            >
              <option value="all">All Types</option>
              {TOOL_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="flt-content"
              className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#AAB4C5] mb-1"
            >
              Content Type
            </label>
            <select
              id="flt-content"
              value={contentTypeFilter}
              onChange={(e) => setContentTypeFilter(e.target.value as ContentType | 'all')}
              className="w-full rounded-xl bg-slate-50 dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] px-3 py-2 text-xs font-semibold text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none"
            >
              <option value="all">All Content Types</option>
              {CONTENT_TYPES.map((ct) => (
                <option key={ct} value={ct}>
                  {ct}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Result Count & Active Filter Chips */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-[#0F172A] dark:text-slate-100">
          Showing{' '}
          <span className="font-mono font-bold text-[#FF1744] dark:text-[#00E5FF]">
            {filteredTools.length}
          </span>{' '}
          of {TOOLS.length} published tools
        </p>

        {activeChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {activeChips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={chip.onRemove}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#00E5FF]/10 border border-[#00E5FF]/35 text-xs font-semibold text-[#0D5BB8] dark:text-[#00E5FF] cursor-pointer hover:border-[#FF1744] hover:text-[#FF1744] transition-colors"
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
        <div className="rsb-glass rounded-[20px] p-10 text-center space-y-3">
          <p className="text-base font-bold text-[#0F172A] dark:text-white">
            No social media tools matched your selected filters
          </p>
          <p className="text-sm text-slate-600 dark:text-[#AAB4C5] max-w-md mx-auto">
            Try clearing one or more filters—or explore all {TOOLS.length} free browser-based creator
            utilities across 15 categories.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={clearAll}
              className="brand-gradient-bg rsb-btn-glow text-white text-sm font-bold px-5 py-2.5 rounded-xl cursor-pointer"
            >
              Clear All Filters
            </button>
            <Link
              to="/categories"
              className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-[#1E2E4A] text-sm font-bold text-[#0F172A] dark:text-white hover:border-[#00E5FF] transition-colors"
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
