import React, { useEffect } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Calendar, Clock, DollarSign, Globe, Languages, ShieldCheck } from 'lucide-react';
import {
  COUNTRIES,
  getCountryBySlug,
  getCurrentLocalTimeLabel,
} from '../data/countries';
import { getCategoryBySlug } from '../data/categories';
import { useAppContext } from '../context/AppContext';
import { CategoryCardGrid } from '../components/CategoryCardGrid';
import { ToolExplorer } from '../components/ToolExplorer';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { AdsterraBanner, AdsterraNativeBanner } from '../components/ads/AdsterraAds';
import { NotFoundPage } from './NotFoundPage';

export const CountryDetailPage: React.FC = () => {
  const { slug = '' } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'all';
  const country = getCountryBySlug(slug);
  const { setSelectedCountry, rememberCountry, setRememberCountry } = useAppContext();

  useEffect(() => {
    if (country && rememberCountry) {
      setSelectedCountry(country.slug);
    }
  }, [country, rememberCountry, setSelectedCountry]);

  if (!country) {
    return <NotFoundPage />;
  }

  const localNow = getCurrentLocalTimeLabel(country);
  const selectedCatObj = activeCategory !== 'all' ? getCategoryBySlug(activeCategory) : undefined;

  const handleCategoryChange = (catSlug: string) => {
    const next = new URLSearchParams(searchParams);
    if (catSlug && catSlug !== 'all') {
      next.set('category', catSlug);
    } else {
      next.delete('category');
    }
    setSearchParams(next, { replace: true });
  };

  return (
    <>
      <SeoHead
        title={country.seoTitle}
        description={country.seoDescription}
        canonicalPath={`/country/${country.slug}`}
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Countries', path: '/countries' },
            { name: country.name, path: `/country/${country.slug}` },
          ]),
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-10">
        <header className="space-y-5">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-medium text-slate-500 dark:text-[#AAB4C5] flex flex-wrap items-center gap-2"
          >
            <Link to="/" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF]">
              Home
            </Link>
            <span>/</span>
            <Link to="/countries" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF]">
              Countries
            </Link>
            <span>/</span>
            <span className="text-[#0F172A] dark:text-white font-semibold">{country.name}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
            <div className="flex items-start gap-4 max-w-3xl">
              <div
                className="w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full p-[2.5px] shrink-0"
                style={{
                  background: 'linear-gradient(135deg, #00E5FF 0%, #FF6B00 60%, #FF1744 100%)',
                  boxShadow: '0 0 24px rgba(0,229,255,0.35)',
                }}
              >
                <div className="w-full h-full rounded-full bg-[#071426] flex items-center justify-center text-4xl">
                  <span role="img" aria-label={`${country.name} flag`}>
                    {country.flag}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-xs font-extrabold tracking-widest uppercase text-[#00E5FF] mb-1">
                  {country.regionLabel} · LOCALIZED SETTINGS
                </p>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
                  Social Media Tools for {country.name}
                </h1>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-[#AAB4C5] leading-relaxed">
                  {country.description}
                </p>
              </div>
            </div>

            <label className="self-start inline-flex items-center gap-2 px-4 py-2.5 rounded-xl rsb-glass text-xs font-bold text-[#0F172A] dark:text-slate-100 cursor-pointer select-none whitespace-nowrap">
              <input
                type="checkbox"
                checked={rememberCountry}
                onChange={(e) => setRememberCountry(e.target.checked)}
                className="accent-[#FF1744] w-3.5 h-3.5 rounded cursor-pointer"
              />
              <span>Remember My Country</span>
            </label>
          </div>

          {/* Country Localization Info Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="rsb-glass rounded-2xl p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#AAB4C5] flex items-center gap-1.5">
                <Languages className="w-3.5 h-3.5 text-[#00E5FF]" />
                <span>Language / Locale</span>
              </p>
              <p className="mt-1.5 text-sm font-bold text-[#0F172A] dark:text-white">
                {country.language}
              </p>
              <p className="text-[11px] font-mono text-slate-500 dark:text-[#AAB4C5]">
                {country.locale}
              </p>
            </div>
            <div className="rsb-glass rounded-2xl p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#AAB4C5] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#FF1744]" />
                <span>Time Zone</span>
              </p>
              <p className="mt-1.5 text-sm font-bold text-[#0F172A] dark:text-white">
                {country.timeZoneLabel}
              </p>
              <p className="text-[11px] font-mono text-slate-500 dark:text-[#AAB4C5]">
                Now approx. {localNow}
              </p>
            </div>
            <div className="rsb-glass rounded-2xl p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#AAB4C5] flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-[#FF6B00]" />
                <span>Currency</span>
              </p>
              <p className="mt-1.5 text-sm font-bold text-[#0F172A] dark:text-white">
                {country.currencyCode} ({country.currencySymbol.trim()})
              </p>
              <p className="text-[11px] text-slate-500 dark:text-[#AAB4C5]">
                Used in rate &amp; revenue estimators
              </p>
            </div>
            <div className="rsb-glass rounded-2xl p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#AAB4C5] flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#168BFF]" />
                <span>Date Format</span>
              </p>
              <p className="mt-1.5 text-sm font-bold font-mono text-[#0F172A] dark:text-white">
                {country.dateFormatExample}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-[#AAB4C5]">
                Regional formatting guide
              </p>
            </div>
          </div>

          <p className="rounded-xl rsb-glass px-4 py-3 text-xs text-slate-600 dark:text-[#AAB4C5] flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-[#00E6A8] shrink-0 mt-0.5" />
            <span>{country.localizationNote}</span>
          </p>
        </header>

        {/* All 15 Circular Category Cards Scoped to this Country */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div className="space-y-1.5">
              <h2 className="text-lg sm:text-xl font-extrabold text-[#0F172A] dark:text-white">
                Filter {country.shortName} Tools by Category
              </h2>
              <div
                aria-hidden="true"
                className="h-1 w-20 rounded-full bg-gradient-to-r from-[#FF1744] via-[#FF6B00] to-[#00E5FF]"
              />
            </div>
            {selectedCatObj && (
              <button
                type="button"
                onClick={() => handleCategoryChange('all')}
                className="text-xs font-bold text-[#FF1744] dark:text-[#FF6B00] hover:underline cursor-pointer"
              >
                Clear category: {selectedCatObj.shortLabel}
              </button>
            )}
          </div>
          <CategoryCardGrid
            countrySlug={country.slug}
            activeCategorySlug={activeCategory}
            compact
          />
        </section>

        {/* Mobile-only 320x50 Banner */}
        <div className="md:hidden -mx-4 sm:mx-0">
          <AdsterraBanner key={`${country.slug}-320x50`} unit="320x50" viewport="mobile" />
        </div>

        {/* Full Interactive Tool Explorer locked to this country + optional category */}
        <ToolExplorer
          fixedCountry={country.slug}
          initialCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
        />

        {/* Native Ad Placement */}
        <AdsterraNativeBanner key={`${country.slug}-native`} />

        {/* Switch Country Links */}
        <section className="pt-8 border-t border-slate-200/70 dark:border-[#1E2E4A]/70 space-y-4">
          <h2 className="text-lg font-bold text-[#0F172A] dark:text-white flex items-center gap-2">
            <Globe className="w-5 h-5 text-[#00E5FF]" />
            <span>Explore Other Countries</span>
          </h2>
          <div className="flex flex-wrap gap-2">
            {COUNTRIES.filter((c) => c.slug !== country.slug).map((c) => (
              <Link
                key={c.slug}
                to={`/country/${c.slug}`}
                className="px-3.5 py-2 rounded-xl rsb-glass text-xs font-semibold text-[#0F172A] dark:text-slate-100 hover:border-[#00E5FF] transition-colors"
              >
                {c.flag} {c.name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};
