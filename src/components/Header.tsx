import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { GlobalSearchModal } from './GlobalSearchModal';
import { useAppContext } from '../context/AppContext';
import { CATEGORIES } from '../data/categories';
import { COUNTRIES } from '../data/countries';

export const Header: React.FC = () => {
  const { theme, toggleTheme, setSearchOpen, selectedCountryData } = useAppContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { label: 'All Tools', to: '/tools' },
    { label: 'Categories', to: '/categories' },
    { label: 'Countries', to: '/#countries' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 h-16 md:h-[72px] bg-white/95 dark:bg-[#160D2B]/95 backdrop-blur-md border-b border-[#E9DDF5] dark:border-purple-900/50 transition-colors">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D28D9] rounded-xl"
            aria-label="RajSocialBox Home"
          >
            <BrandLogo size="sm" />
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#24133F]/80 dark:text-purple-100/80"
          >
            {navItems.map((item) => {
              const active =
                item.to === '/#countries'
                  ? location.pathname.startsWith('/country/')
                  : location.pathname === item.to ||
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

          <div className="flex items-center gap-2.5 shrink-0">
            {selectedCountryData && (
              <Link
                to={`/country/${selectedCountryData.slug}`}
                title={`Preferred country: ${selectedCountryData.name}`}
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 h-10 rounded-xl border border-[#E9DDF5] dark:border-purple-800/70 bg-[#FAF5FF] dark:bg-[#20143B] text-xs font-bold text-[#24133F] dark:text-purple-100 hover:border-[#6D28D9] transition-colors whitespace-nowrap"
              >
                <span aria-hidden="true">{selectedCountryData.flag}</span>
                <span>{selectedCountryData.code}</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search social media tools"
              title="Search (Ctrl+K)"
              className="w-10 h-10 rounded-xl border border-[#E9DDF5] dark:border-purple-800/70 bg-white dark:bg-[#20143B] text-[#6D28D9] dark:text-purple-200 hover:border-[#6D28D9]/40 hover:bg-purple-50/70 dark:hover:bg-purple-900/40 shadow-[0_1px_3px_rgba(109,40,217,0.06)] inline-flex items-center justify-center transition-all cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-xl border border-[#E9DDF5] dark:border-purple-800/70 bg-white dark:bg-[#20143B] text-[#EC4899] dark:text-cyan-300 hover:border-[#EC4899]/40 hover:bg-pink-50/60 dark:hover:bg-purple-900/40 shadow-[0_1px_3px_rgba(109,40,217,0.06)] inline-flex items-center justify-center transition-all cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-10 h-10 rounded-xl border border-[#E9DDF5] dark:border-purple-800/70 bg-white dark:bg-[#20143B] text-[#24133F] dark:text-white hover:border-[#6D28D9]/40 shadow-[0_1px_3px_rgba(109,40,217,0.06)] inline-flex items-center justify-center transition-all cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-[#1B1033] border-b border-[#E9DDF5] dark:border-purple-900/60 shadow-xl px-4 pt-3 pb-6 space-y-4 max-h-[82vh] overflow-y-auto">
            <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-2.5 rounded-xl text-base font-semibold text-[#24133F] dark:text-purple-50 hover:bg-purple-50 dark:hover:bg-purple-900/40 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="pt-3 border-t border-[#E9DDF5] dark:border-purple-800/50">
              <p className="px-3.5 mb-2 text-xs font-bold tracking-wider uppercase text-[#0891B2] dark:text-[#06B6D4]">
                Countries (10)
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {COUNTRIES.map((c) => (
                  <Link
                    key={c.slug}
                    to={`/country/${c.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-lg text-xs font-medium text-[#24133F]/85 dark:text-purple-200 hover:bg-purple-50 dark:hover:bg-purple-900/40 truncate"
                  >
                    {c.flag} {c.shortName}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#E9DDF5] dark:border-purple-800/50">
              <p className="px-3.5 mb-2 text-xs font-bold tracking-wider uppercase text-[#EC4899]">
                Categories
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/category/${cat.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-lg text-xs font-medium text-[#24133F]/80 dark:text-purple-200 hover:bg-purple-50 dark:hover:bg-purple-900/40 truncate"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      <GlobalSearchModal />
    </>
  );
};
