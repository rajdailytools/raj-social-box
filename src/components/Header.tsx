import React, { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X, ArrowRight, BookOpen, Wrench } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { ToolIcon } from './ToolIcon';
import { useAppContext } from '../context/AppContext';
import { TOOLS } from '../data/tools';
import { ARTICLES } from '../data/articles';
import { CATEGORIES } from '../data/categories';

export const Header: React.FC = () => {
  const { theme, toggleTheme, searchOpen, setSearchOpen } = useAppContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { label: 'All Tools', to: '/tools' },
    { label: 'Categories', to: '/categories' },
    { label: 'Guides', to: '/articles' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ];

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        tools: TOOLS.slice(0, 6),
        articles: ARTICLES.slice(0, 3),
      };
    }
    return {
      tools: TOOLS.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.badgeLabel.toLowerCase().includes(q)
      ).slice(0, 8),
      articles: ARTICLES.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
      ).slice(0, 4),
    };
  }, [query]);

  const handleSelectResult = (path: string) => {
    setSearchOpen(false);
    setQuery('');
    setMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-16 md:h-[72px] bg-white/95 dark:bg-[#160D2B]/95 backdrop-blur-md border-b border-purple-100/90 dark:border-purple-900/50 transition-colors">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Left: RajSocialBox Logo (matches RajToolBox placement & height) */}
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D28D9] rounded-xl"
            aria-label="RajSocialBox Home"
          >
            <BrandLogo size="sm" />
          </Link>

          {/* Center: Clean single-line desktop nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#24143D]/80 dark:text-purple-100/80"
          >
            {navItems.map((item) => {
              const active =
                location.pathname === item.to ||
                (item.to !== '/' && location.pathname.startsWith(item.to));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#6D28D9] dark:hover:text-[#EC4899] ${
                    active ? 'text-[#6D28D9] dark:text-[#EC4899]' : ''
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Exact RajToolBox rounded-xl outlined square action buttons */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search tools and guides"
              title="Search (Ctrl+K)"
              className="w-10 h-10 rounded-xl border border-purple-100 dark:border-purple-800/70 bg-white dark:bg-[#20143B] text-[#6D28D9] dark:text-purple-200 hover:border-[#6D28D9]/40 hover:bg-purple-50/70 dark:hover:bg-purple-900/40 shadow-[0_1px_3px_rgba(109,40,217,0.06)] inline-flex items-center justify-center transition-all cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-xl border border-purple-100 dark:border-purple-800/70 bg-white dark:bg-[#20143B] text-[#EC4899] dark:text-cyan-300 hover:border-[#EC4899]/40 hover:bg-pink-50/60 dark:hover:bg-purple-900/40 shadow-[0_1px_3px_rgba(109,40,217,0.06)] inline-flex items-center justify-center transition-all cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-10 h-10 rounded-xl border border-purple-100 dark:border-purple-800/70 bg-white dark:bg-[#20143B] text-[#24143D] dark:text-white hover:border-[#6D28D9]/40 shadow-[0_1px_3px_rgba(109,40,217,0.06)] inline-flex items-center justify-center transition-all cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Down Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-[#1B1033] border-b border-purple-100 dark:border-purple-900/60 shadow-xl px-4 pt-3 pb-6 space-y-4">
            <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-2.5 rounded-xl text-base font-semibold text-[#24143D] dark:text-purple-50 hover:bg-purple-50 dark:hover:bg-purple-900/40 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="pt-3 border-t border-purple-100 dark:border-purple-800/50">
              <p className="px-3.5 mb-2 text-xs font-bold tracking-wider uppercase text-[#EC4899]">
                Categories
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/category/${cat.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-lg text-xs font-medium text-[#24143D]/80 dark:text-purple-200 hover:bg-purple-50 dark:hover:bg-purple-900/40 truncate"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Global Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#160D2B]/60 backdrop-blur-sm flex items-start justify-center p-4 pt-16 sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Search RajSocialBox"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-white dark:bg-[#20143B] rounded-2xl border border-purple-100 dark:border-purple-800/70 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-purple-100 dark:border-purple-800/60">
              <Search className="w-5 h-5 text-[#6D28D9] dark:text-[#EC4899] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 18 social media tools or 30 creator guides..."
                className="w-full bg-transparent text-base text-[#24143D] dark:text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-500 hover:bg-purple-50 dark:hover:bg-purple-900/50 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6D28D9] dark:text-purple-300 mb-2 px-2">
                  <Wrench className="w-3.5 h-3.5" />
                  <span>Social Media Tools ({searchResults.tools.length})</span>
                </div>
                {searchResults.tools.length === 0 ? (
                  <p className="px-2 py-2 text-sm text-slate-500 dark:text-purple-200/70">
                    No matching tools found for "{query}".
                  </p>
                ) : (
                  <div className="space-y-1">
                    {searchResults.tools.map((tool) => (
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
                            <p className="text-sm font-semibold text-[#24143D] dark:text-white truncate">
                              {tool.name}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-purple-200/70 truncate">
                              {tool.description}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#EC4899] shrink-0" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {searchResults.articles.length > 0 && (
                <div className="pt-3 border-t border-purple-100 dark:border-purple-800/50">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#EC4899] mb-2 px-2">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Guides & Articles</span>
                  </div>
                  <div className="space-y-1">
                    {searchResults.articles.map((article) => (
                      <button
                        key={article.slug}
                        type="button"
                        onClick={() => handleSelectResult(`/articles/${article.slug}`)}
                        className="w-full text-left flex items-center justify-between gap-3 px-3 py-2 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-900/40 transition-colors cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#24143D] dark:text-white truncate">
                            {article.title}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-purple-200/70">
                            {article.category} · {article.readTime}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
