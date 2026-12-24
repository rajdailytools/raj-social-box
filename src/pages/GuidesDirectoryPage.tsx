import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import { GUIDES, GUIDE_CATEGORIES, GuideCategory } from '../data/guides';
import { TOOLS } from '../data/tools';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { AdsterraNativeBanner } from '../components/ads/AdsterraAds';

export const GuidesDirectoryPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | GuideCategory>('All');

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const g of GUIDES) {
      map[g.guideCategory] = (map[g.guideCategory] || 0) + 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GUIDES.filter((guide) => {
      const catOk = selectedCategory === 'All' || guide.guideCategory === selectedCategory;
      const qOk =
        !q ||
        guide.title.toLowerCase().includes(q) ||
        guide.excerpt.toLowerCase().includes(q) ||
        guide.guideCategory.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [query, selectedCategory]);

  return (
    <>
      <SeoHead
        title={`${GUIDES.length} Social Media Guides & Playbooks – RajSocialBox`}
        description={`Explore ${GUIDES.length} practical guides across ${GUIDE_CATEGORIES.length} categories covering Instagram growth, YouTube SEO, captions, hashtags, analytics, and creator productivity.`}
        canonicalPath="/guides"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Guides', path: '/guides' },
          ]),
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
        <header className="space-y-3.5 max-w-3xl">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-medium text-slate-500 dark:text-[#AAB4C5] flex items-center gap-2"
          >
            <Link to="/" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF]">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#0F172A] dark:text-white font-semibold">Guides</span>
          </nav>

          <p className="text-xs font-extrabold uppercase tracking-widest text-[#FF1744] dark:text-[#00E5FF]">
            Creator Knowledge Base · {GUIDE_CATEGORIES.length} Categories
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            Social Media Guides &amp; Playbooks ({GUIDES.length})
          </h1>
          <div
            aria-hidden="true"
            className="h-1 w-24 rounded-full bg-gradient-to-r from-[#FF1744] via-[#FF6B00] to-[#00E5FF]"
          />
          <p className="text-sm sm:text-base text-slate-600 dark:text-[#AAB4C5] leading-relaxed">
            Actionable tutorials, platform specifications, and practical growth frameworks paired
            directly with our {TOOLS.length} free browser-based social media tools.
          </p>
        </header>

        {/* Search & 14 Category Filters */}
        <div className="space-y-4">
          <div className="relative max-w-xl">
            <Search className="w-5 h-5 text-[#FF1744] dark:text-[#00E5FF] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${GUIDES.length} guides (e.g., captions, YouTube SEO, analytics)...`}
              aria-label="Search guides"
              className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-[#1E2E4A] text-sm text-[#0F172A] dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#AAB4C5]/70 focus:border-[#00E5FF] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear guide search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#FF1744] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                selectedCategory === 'All'
                  ? 'brand-gradient-bg text-white shadow-[0_4px_14px_rgba(255,23,68,0.35)]'
                  : 'rsb-glass text-[#0F172A] dark:text-slate-200 hover:border-[#00E5FF]'
              }`}
            >
              All Guides ({GUIDES.length})
            </button>
            {GUIDE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  selectedCategory === cat
                    ? 'brand-gradient-bg text-white shadow-[0_4px_14px_rgba(255,23,68,0.35)]'
                    : 'rsb-glass text-[#0F172A] dark:text-slate-200 hover:border-[#00E5FF]'
                }`}
              >
                {cat} ({categoryCounts[cat] || 0})
              </button>
            ))}
          </div>
        </div>

        {/* Guide Cards */}
        {filtered.length === 0 ? (
          <div className="rsb-glass rounded-[20px] p-10 text-center space-y-3">
            <p className="text-base font-bold text-[#0F172A] dark:text-white">
              No guides matched your search
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('All');
              }}
              className="brand-gradient-bg rsb-btn-glow text-white text-sm font-bold px-5 py-2.5 rounded-xl cursor-pointer"
            >
              Show All {GUIDES.length} Guides
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((guide) => (
              <Link
                key={guide.slug}
                to={`/guides/${guide.slug}`}
                className="group rsb-glass rsb-sheen rounded-[20px] p-6 hover:-translate-y-1 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-[#AAB4C5] mb-3">
                    <BookOpen className="w-3.5 h-3.5 text-[#FF1744] dark:text-[#FF6B00]" />
                    <span className="font-bold text-[#168BFF] dark:text-[#00E5FF]">
                      {guide.guideCategory}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{guide.readTime}</span>
                  </div>
                  <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-white group-hover:text-[#FF1744] dark:group-hover:text-[#00E5FF] transition-colors mb-2 leading-snug">
                    {guide.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-[#AAB4C5] line-clamp-3 leading-relaxed">
                    {guide.excerpt}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between text-xs font-bold text-[#FF1744] dark:text-[#FF6B00]">
                  <span className="inline-flex items-center gap-1">
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-mono text-slate-400 font-normal">
                    #{String(guide.id).padStart(2, '0')}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}

        <AdsterraNativeBanner />
      </div>
    </>
  );
};
