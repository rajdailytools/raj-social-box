import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { GlobalSearchModal } from './GlobalSearchModal';
import { useAppContext } from '../context/AppContext';
import { CATEGORIES } from '../data/categories';
import { COUNTRIES } from '../data/countries';

export const Header: React.FC = () => {
  const { theme, toggleTheme, setSearchOpen, bookmarks, selectedCountryData } = useAppContext();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { label: 'Tools', to: '/tools' },
    { label: 'Categories', to: '/categories' },
    { label: 'Countries', to: '/countries' },
    { label: 'Saved', to: '/saved' },
    { label: 'About', to: '/about' },
  ];

  return (
    <>
      <div className="sticky top-0 z-40 px-2 sm:px-4 pt-2">
        <header className="max-w-7xl mx-auto h-14 md:h-16 rounded-2xl bg-white/92 dark:bg-gradient-to-r dark:from-[#05070D]/95 dark:via-[#071426]/95 dark:to-[#05070D]/95 backdrop-blur-xl border border-slate-200/90 dark:border-[#00E5FF]/30 shadow-[0_8px_28px_rgba(15,23,42,0.08)] dark:shadow-[0_10px_32px_rgba(0,0,0,0.6),0_0_24px_rgba(0,229,255,0.12)] transition-colors">
          <div className="h-full px-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-4">
            {/* Left Zone: Hamburger Menu + Brand Logo */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setDrawerOpen((prev) => !prev)}
                aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={drawerOpen}
                className="w-10 h-10 rounded-xl inline-flex items-center justify-center text-[#0F172A] dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <Link
                to="/"
                onClick={() => setDrawerOpen(false)}
                className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00E5FF] rounded-xl"
                aria-label="RajSocialBox Home"
              >
                <BrandLogo size="sm" />
              </Link>
            </div>

            {/* Center Zone: Clean Desktop Navigation Links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#4B5B73] dark:text-[#AAB4C5]"
            >
              {navItems.map((item) => {
                const active =
                  item.to === '/countries'
                    ? location.pathname === '/countries' || location.pathname.startsWith('/country/')
                    : item.to === '/categories'
                      ? location.pathname === '/categories' || location.pathname.startsWith('/category/')
                      : location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`relative whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#FF1744] dark:hover:text-[#00E5FF] ${
                      active ? 'text-[#FF1744] dark:text-white' : ''
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#FF1744] to-[#00E5FF]"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Zone: Search | Saved (Heart) | Light/Dark Mode Toggle */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              {selectedCountryData && (
                <Link
                  to={`/country/${selectedCountryData.slug}`}
                  title={`Selected country: ${selectedCountryData.name}`}
                  className="hidden xl:inline-flex items-center gap-1 px-2.5 h-9 rounded-xl border border-slate-200 dark:border-[#00E5FF]/25 bg-slate-50 dark:bg-[#0B1220] text-xs font-bold text-[#0F172A] dark:text-white hover:border-[#00E5FF] transition-colors whitespace-nowrap"
                >
                  <span aria-hidden="true">{selectedCountryData.flag}</span>
                  <span>{selectedCountryData.code}</span>
                </Link>
              )}

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search social tools"
                title="Search (Ctrl+K)"
                className="w-10 h-10 rounded-xl inline-flex items-center justify-center text-[#0F172A] dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 hover:text-[#00E5FF] transition-colors cursor-pointer"
              >
                <Search className="w-[19px] h-[19px]" />
              </button>

              <Link
                to="/saved"
                aria-label={`Saved tools (${bookmarks.length})`}
                title={`Saved tools (${bookmarks.length})`}
                className="relative w-10 h-10 rounded-xl inline-flex items-center justify-center text-[#0F172A] dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 hover:text-[#FF1744] transition-colors"
              >
                <Heart
                  className={`w-[19px] h-[19px] ${bookmarks.length > 0 ? 'fill-[#FF1744] text-[#FF1744]' : ''}`}
                />
                {bookmarks.length > 0 && (
                  <span className="absolute top-1.5 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#FF1744] text-white text-[9px] font-bold inline-flex items-center justify-center tabular-nums">
                    {bookmarks.length > 99 ? '99+' : bookmarks.length}
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                className="w-10 h-10 rounded-xl inline-flex items-center justify-center text-[#0F172A] dark:text-[#00E5FF] hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                {theme === 'dark' ? <Sun className="w-[19px] h-[19px]" /> : <Moon className="w-[19px] h-[19px]" />}
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Functional Navigation Drawer (accessible on mobile & desktop via hamburger) */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation Menu"
          onClick={() => setDrawerOpen(false)}
        >
          <aside
            className="w-[86vw] max-w-sm h-full bg-white dark:bg-[#07101F] border-r border-slate-200 dark:border-[#00E5FF]/30 shadow-2xl overflow-y-auto p-5 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-white/10">
              <Link to="/" onClick={() => setDrawerOpen(false)}>
                <BrandLogo size="sm" />
              </Link>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="w-9 h-9 rounded-xl inline-flex items-center justify-center text-[#0F172A] dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col space-y-1" aria-label="Drawer Navigation">
              {[
                { label: 'Home', to: '/' },
                { label: 'All Social Tools', to: '/tools' },
                { label: '15 Categories', to: '/categories' },
                { label: '10 Countries', to: '/countries' },
                { label: `Saved Tools (${bookmarks.length})`, to: '/saved' },
                { label: 'About RajSocialBox', to: '/about' },
                { label: 'Contact', to: '/contact' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setDrawerOpen(false)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    location.pathname === item.to
                      ? 'bg-[#FF1744]/15 text-[#FF1744] dark:text-white border border-[#FF1744]/35'
                      : 'text-[#0F172A] dark:text-[#AAB4C5] hover:bg-slate-100 dark:hover:bg-white/5 hover:text-[#00E5FF]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="pt-4 border-t border-slate-200 dark:border-white/10">
              <p className="px-2 mb-2.5 text-xs font-extrabold uppercase tracking-widest text-[#0088AA] dark:text-[#00E5FF]">
                All 15 Categories
              </p>
              <div className="grid grid-cols-1 gap-1">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/category/${cat.slug}`}
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-semibold text-[#0F172A] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: cat.accentHex }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{cat.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-white/10">
              <p className="px-2 mb-2.5 text-xs font-extrabold uppercase tracking-widest text-[#FF1744] dark:text-[#FF6B00]">
                10 Countries
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {COUNTRIES.map((c) => (
                  <Link
                    key={c.slug}
                    to={`/country/${c.slug}`}
                    onClick={() => setDrawerOpen(false)}
                    className="px-2.5 py-2 rounded-lg text-xs font-semibold text-[#0F172A] dark:text-slate-200 bg-slate-50 dark:bg-[#0B1220] hover:border-[#00E5FF] truncate"
                  >
                    {c.flag} {c.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}

      <GlobalSearchModal />
    </>
  );
};
