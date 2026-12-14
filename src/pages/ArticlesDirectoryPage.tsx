import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Search } from 'lucide-react';
import { ARTICLES, ARTICLE_CATEGORIES } from '../data/articles';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { AdsterraNativeBanner } from '../components/ads/AdsterraAds';

export const ArticlesDirectoryPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((art) => {
      const catOk = selectedCategory === 'All' || art.category === selectedCategory;
      const qOk =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.excerpt.toLowerCase().includes(q) ||
        art.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [query, selectedCategory]);

  return (
    <>
      <SeoHead
        title="30 Social Media Guides & Creator Playbooks – RajSocialBox"
        description="Read 30 original, practical guides covering Instagram captions, hashtags, YouTube optimization, content calendars, analytics formulas, and organic growth."
        canonicalPath="/articles"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Creator Guides', path: '/articles' },
          ]),
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500 dark:text-purple-300/75 mb-5 flex items-center gap-2">
          <Link to="/" className="hover:text-[#6D28D9]">Home</Link>
          <span>/</span>
          <span className="text-[#24143D] dark:text-white font-semibold">Creator Guides</span>
        </nav>

        <div className="max-w-3xl mb-8">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] mb-1.5">
            Creator Knowledge Base
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#24143D] dark:text-white tracking-tight">
            Social Media Guides &amp; Playbooks ({ARTICLES.length})
          </h1>
          <p className="mt-2.5 text-base text-slate-600 dark:text-purple-200/80">
            Actionable tutorials, platform specifications, and honest organic growth frameworks paired directly with our 18 free tools.
          </p>
        </div>

        {/* Search & Category Filters */}
        <div className="space-y-4 mb-9">
          <div className="relative max-w-xl">
            <Search className="w-5 h-5 text-[#6D28D9] dark:text-[#EC4899] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 30 guides (e.g., YouTube thumbnails, Instagram captions)..."
              aria-label="Search guides"
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white dark:bg-[#20143B] border border-purple-200/80 dark:border-purple-800/70 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                selectedCategory === 'All'
                  ? 'brand-gradient-bg text-white'
                  : 'bg-white dark:bg-[#20143B] border border-purple-100 dark:border-purple-800/60 text-[#24143D]/80 dark:text-purple-100'
              }`}
            >
              All Guides ({ARTICLES.length})
            </button>
            {ARTICLE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  selectedCategory === cat
                    ? 'brand-gradient-bg text-white'
                    : 'bg-white dark:bg-[#20143B] border border-purple-100 dark:border-purple-800/60 text-[#24143D]/80 dark:text-purple-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white dark:bg-[#20143B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-10 text-center">
            <p className="text-base font-bold text-[#24143D] dark:text-white mb-2">No guides matched your search</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('All');
              }}
              className="mt-2 brand-gradient-bg text-white text-sm font-bold px-5 py-2.5 rounded-xl cursor-pointer"
            >
              Show All 30 Guides
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article) => (
              <Link
                key={article.slug}
                to={`/articles/${article.slug}`}
                className="group bg-white dark:bg-[#20143B] rounded-[20px] border border-purple-100 dark:border-purple-800/50 p-6 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-purple-300/80 mb-3">
                    <BookOpen className="w-3.5 h-3.5 text-[#EC4899]" />
                    <span className="font-semibold text-[#6D28D9] dark:text-[#06B6D4]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="text-lg font-bold text-[#24143D] dark:text-white group-hover:text-[#6D28D9] dark:group-hover:text-[#EC4899] transition-colors mb-2 leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-purple-200/75 line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-purple-50 dark:border-purple-800/40 flex items-center justify-between text-xs font-bold text-[#6D28D9] dark:text-[#EC4899]">
                  <span className="inline-flex items-center gap-1">
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-mono text-slate-400 font-normal">#{String(article.id).padStart(2, '0')}</span>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-12">
          <AdsterraNativeBanner />
        </div>
      </div>
    </>
  );
};
