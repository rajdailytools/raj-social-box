import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, LayoutGrid, Search, User, Wrench, X } from 'lucide-react';
import { ToolIcon } from './ToolIcon';
import { searchAndFilterTools, TOOLS } from '../data/tools';
import { CATEGORIES } from '../data/categories';
import { GUIDES } from '../data/guides';
import { useAppContext } from '../context/AppContext';

const SEARCH_SUGGESTIONS = [
  'Instagram Caption',
  'Hashtag',
  'YouTube Title',
  'Engagement Rate',
  'Influencer Rate',
  'ROI',
  'TikTok',
  'Founder',
];

export const GlobalSearchModal: React.FC = () => {
  const { searchOpen, setSearchOpen } = useAppContext();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const matchingTools = useMemo(() => {
    const q = query.trim();
    if (!q) return TOOLS.slice(0, 6);
    return searchAndFilterTools({
      query: q,
      sortBy: 'relevant',
    }).slice(0, 8);
  }, [query]);

  const matchingCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.shortLabel.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    ).slice(0, 4);
  }, [query]);

  const matchingGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return GUIDES.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.guideCategory.toLowerCase().includes(q) ||
        g.excerpt.toLowerCase().includes(q)
    ).slice(0, 4);
  }, [query]);

  const matchFounderOrNetwork = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return false;
    return (
      'raj singh sengar'.includes(q) ||
      q.includes('founder') ||
      q.includes('physics') ||
      q.includes('rajtoolbox') ||
      q.includes('network')
    );
  }, [query]);

  if (!searchOpen) return null;

  const handleSelectResult = (path: string) => {
    setSearchOpen(false);
    setQuery('');
    navigate(path);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      handleSelectResult(`/tools?q=${encodeURIComponent(query.trim())}`);
    } else {
      handleSelectResult('/tools');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-start justify-center p-4 pt-12 sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Global Search RajSocialBox"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-[#00E5FF]/35 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSubmit} className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-white/10">
          <Search className="w-5 h-5 text-[#FF1744] dark:text-[#00E5FF] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search social tools, guides, or categories..."
            aria-label="Search social tools, guides, or categories"
            className="w-full bg-transparent text-sm sm:text-base text-[#0F172A] dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#AAB4C5]/70 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="text-xs font-semibold text-[#4B5B73] dark:text-[#AAB4C5] hover:text-[#FF1744] px-2 py-1 rounded-lg cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#4B5B73] dark:text-[#AAB4C5] hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </form>

        <div className="px-4 py-2.5 bg-slate-50 dark:bg-[#05070D] border-b border-slate-200 dark:border-white/10 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#4B5B73] dark:text-[#AAB4C5] mr-1">
            Try:
          </span>
          {SEARCH_SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setQuery(s)}
              className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10 text-[11px] font-semibold text-[#0F172A] dark:text-white hover:border-[#00E5FF] cursor-pointer transition-colors"
            >
              {s}
            </button>
          ))}
        </div>

        <div className="max-h-[62vh] overflow-y-auto p-4 space-y-5">
          {matchFounderOrNetwork && (
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF6B00] mb-2 px-2">
                <User className="w-3.5 h-3.5" />
                <span>Founder &amp; Network</span>
              </p>
              <button
                type="button"
                onClick={() => handleSelectResult('/about-founder')}
                className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-left cursor-pointer"
              >
                <div>
                  <p className="text-sm font-semibold text-[#0F172A] dark:text-white">
                    Raj Singh Sengar – Founder of RajToolBox Network
                  </p>
                  <p className="text-[11px] text-[#4B5B73] dark:text-[#AAB4C5]">
                    B.Sc. Physics · 26 Specialized Digital Platforms
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#00E5FF] shrink-0" />
              </button>
            </div>
          )}

          {matchingCategories.length > 0 && (
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF1744] dark:text-[#FF6B00] mb-2 px-2">
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Categories ({matchingCategories.length})</span>
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {matchingCategories.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => handleSelectResult(`/category/${cat.slug}`)}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-left cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-[#0F172A] dark:text-white truncate">
                      {cat.name}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#FF6B00] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {matchingGuides.length > 0 && (
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#168BFF] dark:text-[#00E5FF] mb-2 px-2">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Creator Guides ({matchingGuides.length})</span>
              </p>
              <div className="space-y-1">
                {matchingGuides.map((guide) => (
                  <button
                    key={guide.slug}
                    type="button"
                    onClick={() => handleSelectResult(`/guides/${guide.slug}`)}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-left cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0F172A] dark:text-white truncate">
                        {guide.title}
                      </p>
                      <p className="text-[11px] text-[#4B5B73] dark:text-[#AAB4C5] truncate">
                        {guide.guideCategory} · {guide.readTime}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#00E5FF] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-[#0088AA] dark:text-[#00E5FF] mb-2 px-2">
              <span className="inline-flex items-center gap-2">
                <Wrench className="w-3.5 h-3.5" />
                <span>Published Tools ({matchingTools.length})</span>
              </span>
            </div>

            {matchingTools.length === 0 ? (
              <div className="px-3 py-6 text-center space-y-2">
                <p className="text-sm font-semibold text-[#0F172A] dark:text-white">
                  No published tools matched &ldquo;{query}&rdquo;.
                </p>
                <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5]">
                  Try &ldquo;caption&rdquo;, &ldquo;youtube&rdquo;, &ldquo;roi&rdquo;, &ldquo;aspect&rdquo;, or &ldquo;checklist&rdquo;.
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                {matchingTools.map((tool) => (
                  <button
                    key={tool.slug}
                    type="button"
                    onClick={() => handleSelectResult(`/${tool.slug}`)}
                    className="w-full text-left flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-lg bg-red-50 dark:bg-[#FF1744]/15 text-[#FF1744] dark:text-[#FF6B00] inline-flex items-center justify-center shrink-0">
                        <ToolIcon name={tool.iconName} className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#0F172A] dark:text-white truncate">
                          {tool.name}
                        </p>
                        <p className="text-[11px] text-[#4B5B73] dark:text-[#AAB4C5] truncate">
                          {tool.platforms?.slice(0, 3).join(', ')} · {tool.toolType}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#00E5FF] shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex justify-end">
            <button
              type="button"
              onClick={handleSubmit}
              className="brand-gradient-bg text-white text-xs font-bold px-4 py-2 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>Open Full Filter Directory</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
