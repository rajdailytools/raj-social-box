import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Globe, Search, Wrench, X } from 'lucide-react';
import { ToolIcon } from './ToolIcon';
import { searchAndFilterTools, TOOLS } from '../data/tools';
import { COUNTRIES } from '../data/countries';
import { useAppContext } from '../context/AppContext';

const SEARCH_SUGGESTIONS = [
  'Instagram Caption',
  'Hashtag',
  'YouTube Title',
  'Engagement Rate',
  'TikTok',
  'LinkedIn',
  'Pinterest',
  'Content Calendar',
];

export const GlobalSearchModal: React.FC = () => {
  const { searchOpen, setSearchOpen, selectedCountryData } = useAppContext();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const matchingTools = useMemo(() => {
    const q = query.trim();
    if (!q) {
      return TOOLS.slice(0, 8);
    }
    return searchAndFilterTools({
      query: q,
      country: selectedCountryData?.slug || 'all',
      sortBy: 'relevant',
    }).slice(0, 10);
  }, [query, selectedCountryData]);

  const matchingCountries = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.shortName.toLowerCase().includes(q) ||
        c.currencyCode.toLowerCase().includes(q)
    ).slice(0, 4);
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
      className="fixed inset-0 z-50 bg-[#160D2B]/65 backdrop-blur-sm flex items-start justify-center p-4 pt-14 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Global Search RajSocialBox"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-[#20143B] rounded-2xl border border-[#E9DDF5] dark:border-purple-800/70 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSubmit} className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E9DDF5] dark:border-purple-800/60">
          <Search className="w-5 h-5 text-[#6D28D9] dark:text-[#EC4899] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search social media tools, captions, hashtags, bios, calculators..."
            aria-label="Search social media tools"
            className="w-full bg-transparent text-sm sm:text-base text-[#24133F] dark:text-white placeholder:text-[#78678F]/70 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="text-xs font-semibold text-[#78678F] hover:text-[#6D28D9] px-2 py-1 rounded-lg cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#78678F] hover:bg-purple-50 dark:hover:bg-purple-900/50 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </form>

        <div className="px-4 py-2.5 bg-[#FAF5FF] dark:bg-[#160D2B] border-b border-[#E9DDF5] dark:border-purple-800/50 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-300 mr-1">
            Try:
          </span>
          {SEARCH_SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setQuery(s)}
              className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#20143B] border border-[#E9DDF5] dark:border-purple-800 text-[11px] font-semibold text-[#24133F] dark:text-purple-100 hover:border-[#6D28D9] hover:text-[#6D28D9] cursor-pointer transition-colors"
            >
              {s}
            </button>
          ))}
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-5">
          {matchingCountries.length > 0 && (
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0891B2] dark:text-[#06B6D4] mb-2 px-2">
                <Globe className="w-3.5 h-3.5" />
                <span>Country Pages ({matchingCountries.length})</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {matchingCountries.map((country) => (
                  <button
                    key={country.slug}
                    type="button"
                    onClick={() => handleSelectResult(`/country/${country.slug}`)}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-900/40 text-left cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-[#24133F] dark:text-white">
                      {country.flag} {country.name}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#06B6D4]" />
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-[#6D28D9] dark:text-purple-300 mb-2 px-2">
              <span className="inline-flex items-center gap-2">
                <Wrench className="w-3.5 h-3.5" />
                <span>Published Tools ({matchingTools.length})</span>
              </span>
              {selectedCountryData && (
                <span className="text-[11px] font-medium normal-case text-[#78678F] dark:text-purple-300">
                  {selectedCountryData.flag} {selectedCountryData.shortName}
                </span>
              )}
            </div>

            {matchingTools.length === 0 ? (
              <div className="px-3 py-6 text-center space-y-2">
                <p className="text-sm font-semibold text-[#24133F] dark:text-white">
                  No published tools matched &ldquo;{query}&rdquo;.
                </p>
                <p className="text-xs text-[#78678F] dark:text-purple-300/80">
                  Try another keyword like &ldquo;caption&rdquo;, &ldquo;youtube&rdquo;, &ldquo;calculator&rdquo;, or &ldquo;calendar&rdquo;.
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                {matchingTools.map((tool) => (
                  <button
                    key={tool.slug}
                    type="button"
                    onClick={() => handleSelectResult(`/${tool.slug}`)}
                    className="w-full text-left flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-900/40 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-lg bg-purple-50 dark:bg-purple-950/70 text-[#6D28D9] dark:text-purple-300 inline-flex items-center justify-center shrink-0">
                        <ToolIcon name={tool.iconName} className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#24133F] dark:text-white truncate">
                          {tool.name}
                        </p>
                        <p className="text-[11px] text-[#78678F] dark:text-purple-200/75 truncate">
                          {tool.platforms?.slice(0, 3).join(', ')} · {tool.toolType} · {tool.badgeLabel}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#EC4899] shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-[#E9DDF5] dark:border-purple-800/50 flex justify-end">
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
