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
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#0088AA] dark:text-[#00E5FF] mb-1.5 inline-flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5" />
            <span>International Creator Network</span>
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            Explore Tools by <span className="cyan-gradient-text">Country</span>
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-[#4B5B73] dark:text-[#AAB4C5] max-w-2xl">
            Select any of our 10 supported regions for localized currency display, date formatting, and timezone conversion.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl rsb-glass text-[#0F172A] dark:text-white cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberCountry}
              onChange={(e) => setRememberCountry(e.target.checked)}
              className="accent-[#FF1744] w-3.5 h-3.5 rounded cursor-pointer"
            />
            <span className="font-semibold">Remember My Country</span>
          </label>

          {selectedCountry !== 'all' && (
            <button
              type="button"
              onClick={() => setSelectedCountry('all')}
              className="px-3.5 py-2 rounded-xl rsb-glass font-bold text-[#0088AA] dark:text-[#00E5FF] hover:border-[#00E5FF] cursor-pointer transition-colors"
            >
              Show All Countries
            </button>
          )}
        </div>
      </div>

      {/* 10 visible country cards: circular flag medallions with neon rings */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 sm:gap-4">
        {COUNTRIES.map((country) => {
          const isSelected = selectedCountry === country.slug;
          return (
            <Link
              key={country.slug}
              to={`/country/${country.slug}`}
              onClick={() => handlePickCountry(country.slug)}
              className={`group rsb-glass rounded-2xl p-4 transition-all duration-200 flex flex-col items-center text-center ${
                isSelected
                  ? 'border-[#FF1744] dark:border-[#FF1744] shadow-[0_0_24px_rgba(255,23,68,0.28)]'
                  : 'hover:border-[#00E5FF] hover:-translate-y-0.5'
              }`}
            >
              <div
                className="relative w-14 h-14 rounded-full p-[2px] mb-3 transition-transform duration-200 group-hover:scale-105"
                style={{
                  background: isSelected
                    ? 'linear-gradient(135deg, #FF1744, #FF6B00)'
                    : 'linear-gradient(135deg, #00E5FF, #168BFF)',
                  boxShadow: isSelected
                    ? '0 0 18px rgba(255,23,68,0.45)'
                    : '0 0 14px rgba(0,229,255,0.28)',
                }}
              >
                <div className="w-full h-full rounded-full bg-white dark:bg-[#071426] flex items-center justify-center text-2xl">
                  <span role="img" aria-label={`${country.name} flag`}>
                    {country.flag}
                  </span>
                </div>
                {isSelected && (
                  <CheckCircle2
                    className="w-4 h-4 text-[#FF1744] bg-white dark:bg-[#05070D] rounded-full absolute -bottom-0.5 -right-0.5"
                    aria-label="Selected country"
                  />
                )}
              </div>

              <h3 className="text-sm font-bold text-[#0F172A] dark:text-white group-hover:text-[#FF1744] dark:group-hover:text-[#00E5FF] transition-colors leading-tight">
                {country.shortName}
              </h3>
              <p className="mt-1 text-[11px] font-mono text-[#4B5B73] dark:text-[#AAB4C5]">
                {country.currencyCode} · {country.timeZoneLabel.split(' ')[0]}
              </p>
              <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#FF1744] dark:text-[#FF6B00]">
                <span>{isSelected ? 'Selected' : 'Explore'}</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
};
