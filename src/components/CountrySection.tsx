import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe } from 'lucide-react';
import { COUNTRIES, CountrySlug } from '../data/countries';
import { useAppContext } from '../context/AppContext';

export const CountrySection: React.FC = () => {
  const {
    selectedCountry,
    setSelectedCountry,
    rememberCountry,
    setRememberCountry,
  } = useAppContext();

  const handlePickCountry = (slug: CountrySlug) => {
    setSelectedCountry(slug);
  };

  return (
    <section
      id="countries"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-[#E9DDF5] dark:border-purple-900/40"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#0891B2] dark:text-[#06B6D4] mb-1.5 inline-flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5" />
            <span>International Creator Network</span>
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#24133F] dark:text-white tracking-tight">
            Explore Social Media Tools by Country
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-[#78678F] dark:text-purple-200/80 max-w-2xl">
            Choose your country to discover relevant social media tools and creator utilities.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white dark:bg-[#20143B] border border-[#E9DDF5] dark:border-purple-800/70 text-[#24133F] dark:text-purple-100 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberCountry}
              onChange={(e) => setRememberCountry(e.target.checked)}
              className="accent-[#6D28D9] w-3.5 h-3.5 rounded cursor-pointer"
            />
            <span className="font-semibold">Remember My Country</span>
          </label>

          {selectedCountry !== 'all' && (
            <button
              type="button"
              onClick={() => setSelectedCountry('all')}
              className="px-3 py-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 border border-[#E9DDF5] dark:border-purple-800/70 font-bold text-[#6D28D9] dark:text-[#06B6D4] hover:border-[#6D28D9] cursor-pointer transition-colors"
            >
              All Countries
            </button>
          )}
        </div>
      </div>

      {/* 10 visible country cards: 2 columns on mobile, 5 columns on wide desktop */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 sm:gap-4">
        {COUNTRIES.map((country) => {
          const isSelected = selectedCountry === country.slug;
          return (
            <Link
              key={country.slug}
              to={`/country/${country.slug}`}
              onClick={() => handlePickCountry(country.slug)}
              className={`group relative rounded-[20px] border p-4 transition-all duration-200 flex flex-col justify-between min-h-[118px] ${
                isSelected
                  ? 'bg-purple-50/90 dark:bg-purple-950/50 border-[#6D28D9] dark:border-[#06B6D4] shadow-[0_8px_24px_rgba(109,40,217,0.14)]'
                  : 'bg-white dark:bg-[#20143B] border-[#E9DDF5] dark:border-purple-800/50 shadow-[0_2px_10px_rgba(109,40,217,0.04)] hover:border-[#9333EA] hover:shadow-[0_10px_24px_rgba(109,40,217,0.10)] hover:-translate-y-0.5'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-3xl leading-none" role="img" aria-label={`${country.name} flag`}>
                  {country.flag}
                </span>
                {isSelected && (
                  <CheckCircle2
                    className="w-4 h-4 text-[#6D28D9] dark:text-[#06B6D4] shrink-0"
                    aria-label="Selected country"
                  />
                )}
              </div>

              <div className="mt-3">
                <h3 className="text-sm font-bold text-[#24133F] dark:text-white group-hover:text-[#6D28D9] dark:group-hover:text-[#EC4899] transition-colors leading-tight">
                  {country.name}
                </h3>
                <p className="mt-1 text-[11px] font-mono text-[#78678F] dark:text-purple-300/75 truncate">
                  {country.currencyCode} · {country.timeZoneLabel.split(' ')[0]}
                </p>
              </div>

              <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#6D28D9] dark:text-[#06B6D4]">
                <span>{isSelected ? 'Selected' : 'View tools'}</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
};
