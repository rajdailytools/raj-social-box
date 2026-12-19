import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Calendar, Clock, DollarSign, Globe, Languages, ShieldCheck } from 'lucide-react';
import {
  COUNTRIES,
  getCountryBySlug,
  getCurrentLocalTimeLabel,
} from '../data/countries';
import { useAppContext } from '../context/AppContext';
import { ToolExplorer } from '../components/ToolExplorer';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { AdsterraBanner, AdsterraNativeBanner } from '../components/ads/AdsterraAds';
import { NotFoundPage } from './NotFoundPage';

export const CountryDetailPage: React.FC = () => {
  const { slug = '' } = useParams();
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

  return (
    <>
      <SeoHead
        title={country.seoTitle}
        description={country.seoDescription}
        canonicalPath={`/country/${country.slug}`}
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Countries', path: '/#countries' },
            { name: country.name, path: `/country/${country.slug}` },
          ]),
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-10">
        <header className="space-y-5">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#78678F] dark:text-purple-300/75 flex flex-wrap items-center gap-2">
            <Link to="/" className="hover:text-[#6D28D9]">Home</Link>
            <span>/</span>
            <Link to="/#countries" className="hover:text-[#6D28D9]">Countries</Link>
            <span>/</span>
            <span className="text-[#24133F] dark:text-white font-semibold">{country.name}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
            <div className="flex items-start gap-4 max-w-3xl">
              <div className="w-16 h-16 rounded-2xl bg-purple-50 dark:bg-purple-950 border border-[#E9DDF5] dark:border-purple-800 inline-flex items-center justify-center text-4xl shrink-0">
                <span role="img" aria-label={`${country.name} flag`}>
                  {country.flag}
                </span>
              </div>
              <div>
                <p className="text-xs font-extrabold tracking-widest uppercase text-[#0891B2] dark:text-[#06B6D4] mb-1">
                  {country.regionLabel} · LOCALIZED SETTINGS
                </p>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#24133F] dark:text-white tracking-tight">
                  Social Media Tools for {country.name}
                </h1>
                <p className="mt-2.5 text-sm sm:text-base text-[#78678F] dark:text-purple-200/80 leading-relaxed">
                  {country.description}
                </p>
              </div>
            </div>

            <label className="self-start inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#20143B] border border-[#E9DDF5] dark:border-purple-800 text-xs font-bold text-[#24133F] dark:text-purple-100 cursor-pointer select-none whitespace-nowrap">
              <input
                type="checkbox"
                checked={rememberCountry}
                onChange={(e) => setRememberCountry(e.target.checked)}
                className="accent-[#6D28D9] w-3.5 h-3.5 rounded cursor-pointer"
              />
              <span>Remember My Country</span>
            </label>
          </div>

          {/* Country Localization Info Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="rounded-2xl bg-white dark:bg-[#20143B] border border-[#E9DDF5] dark:border-purple-800/60 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-300 flex items-center gap-1.5">
                <Languages className="w-3.5 h-3.5 text-[#6D28D9] dark:text-[#06B6D4]" />
                <span>Language / Locale</span>
              </p>
              <p className="mt-1.5 text-sm font-bold text-[#24133F] dark:text-white">{country.language}</p>
              <p className="text-[11px] font-mono text-[#78678F] dark:text-purple-300/75">{country.locale}</p>
            </div>
            <div className="rounded-2xl bg-white dark:bg-[#20143B] border border-[#E9DDF5] dark:border-purple-800/60 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#EC4899]" />
                <span>Time Zone</span>
              </p>
              <p className="mt-1.5 text-sm font-bold text-[#24133F] dark:text-white">{country.timeZoneLabel}</p>
              <p className="text-[11px] font-mono text-[#78678F] dark:text-purple-300/75">Now approx. {localNow}</p>
            </div>
            <div className="rounded-2xl bg-white dark:bg-[#20143B] border border-[#E9DDF5] dark:border-purple-800/60 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-300 flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-[#0891B2] dark:text-[#06B6D4]" />
                <span>Currency</span>
              </p>
              <p className="mt-1.5 text-sm font-bold text-[#24133F] dark:text-white">
                {country.currencyCode} ({country.currencySymbol.trim()})
              </p>
              <p className="text-[11px] text-[#78678F] dark:text-purple-300/75">Used in revenue estimator</p>
            </div>
            <div className="rounded-2xl bg-white dark:bg-[#20143B] border border-[#E9DDF5] dark:border-purple-800/60 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-300 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#9333EA]" />
                <span>Date Format</span>
              </p>
              <p className="mt-1.5 text-sm font-bold font-mono text-[#24133F] dark:text-white">{country.dateFormatExample}</p>
              <p className="text-[11px] text-[#78678F] dark:text-purple-300/75">Regional formatting guide</p>
            </div>
          </div>

          <p className="rounded-xl bg-[#FAF5FF] dark:bg-[#20143B]/70 border border-[#E9DDF5] dark:border-purple-800/60 px-4 py-3 text-xs text-[#78678F] dark:text-purple-200/80 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <span>{country.localizationNote}</span>
          </p>
        </header>

        {/* Mobile-only 320x50 Banner below intro */}
        <div className="md:hidden -mx-4 sm:mx-0">
          <AdsterraBanner key={`${country.slug}-320x50`} unit="320x50" viewport="mobile" />
        </div>

        {/* Full Interactive Tool Explorer locked to this country */}
        <ToolExplorer fixedCountry={country.slug} />

        {/* Native Ad Placement below tools grid */}
        <AdsterraNativeBanner key={`${country.slug}-native`} />

        {/* Switch Country Links */}
        <section className="pt-8 border-t border-[#E9DDF5] dark:border-purple-900/50 space-y-4">
          <h2 className="text-lg font-bold text-[#24133F] dark:text-white flex items-center gap-2">
            <Globe className="w-5 h-5 text-[#6D28D9] dark:text-[#06B6D4]" />
            <span>Explore Other Countries</span>
          </h2>
          <div className="flex flex-wrap gap-2">
            {COUNTRIES.filter((c) => c.slug !== country.slug).map((c) => (
              <Link
                key={c.slug}
                to={`/country/${c.slug}`}
                className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#20143B] border border-[#E9DDF5] dark:border-purple-800/60 text-xs font-semibold text-[#24133F] dark:text-purple-100 hover:border-[#6D28D9] hover:text-[#6D28D9] transition-colors"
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
