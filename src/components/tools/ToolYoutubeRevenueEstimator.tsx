import React, { useMemo, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { COUNTRIES, CountrySlug, formatCurrencyFromUsd, formatNumberForCountry, getCountryBySlug } from '../../data/countries';
import { copyTextToClipboard } from '../../utils/browserHelpers';

export const ToolYoutubeRevenueEstimator: React.FC = () => {
  const { selectedCountry } = useAppContext();
  const [dailyViews, setDailyViews] = useState('5000');
  const [lowRpm, setLowRpm] = useState('1.5');
  const [highRpm, setHighRpm] = useState('4.5');
  const [currencyCountry, setCurrencyCountry] = useState<CountrySlug>(
    selectedCountry === 'all' ? 'usa' : selectedCountry
  );
  const [copied, setCopied] = useState(false);

  const countryData = getCountryBySlug(currencyCountry) || COUNTRIES[1];

  const calc = useMemo(() => {
    const dv = Number(dailyViews);
    const low = Number(lowRpm);
    const high = Number(highRpm);
    if (!Number.isFinite(dv) || dv < 0 || !Number.isFinite(low) || low < 0 || !Number.isFinite(high) || high < low) {
      return { error: 'Enter valid non-negative daily views and ensure High RPM is greater than or equal to Low RPM.' };
    }
    const monthlyViews = dv * 30;
    const yearlyViews = dv * 365;
    return {
      error: '',
      monthlyViews,
      yearlyViews,
      dailyLowUsd: (dv / 1000) * low,
      dailyHighUsd: (dv / 1000) * high,
      monthlyLowUsd: (monthlyViews / 1000) * low,
      monthlyHighUsd: (monthlyViews / 1000) * high,
      yearlyLowUsd: (yearlyViews / 1000) * low,
      yearlyHighUsd: (yearlyViews / 1000) * high,
    };
  }, [dailyViews, lowRpm, highRpm]);

  const handleCopy = async () => {
    if (calc.error) return;
    const txt = `YouTube Revenue Estimate (${countryData.currencyCode} display, approximate)\nDaily Views: ${dailyViews}\nRPM Range: $${lowRpm} – $${highRpm}\nEst. Monthly: ${formatCurrencyFromUsd(calc.monthlyLowUsd || 0, countryData)} – ${formatCurrencyFromUsd(calc.monthlyHighUsd || 0, countryData)}\nEst. Yearly: ${formatCurrencyFromUsd(calc.yearlyLowUsd || 0, countryData)} – ${formatCurrencyFromUsd(calc.yearlyHighUsd || 0, countryData)}\nNote: Mathematical estimate only; actual YouTube earnings vary.`;
    if (await copyTextToClipboard(txt)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="yt-rev-views" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Estimated Daily Views
          </label>
          <input
            id="yt-rev-views"
            type="number"
            min="0"
            value={dailyViews}
            onChange={(e) => setDailyViews(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="yt-rev-low" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Low RPM (USD / 1k views)
          </label>
          <input
            id="yt-rev-low"
            type="number"
            min="0"
            step="0.1"
            value={lowRpm}
            onChange={(e) => setLowRpm(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="yt-rev-high" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            High RPM (USD / 1k views)
          </label>
          <input
            id="yt-rev-high"
            type="number"
            min="0"
            step="0.1"
            value={highRpm}
            onChange={(e) => setHighRpm(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="yt-rev-country" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Display Currency
          </label>
          <select
            id="yt-rev-country"
            value={currencyCountry}
            onChange={(e) => setCurrencyCountry(e.target.value as CountrySlug)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          >
            {COUNTRIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.flag} {c.shortName} ({c.currencyCode})
              </option>
            ))}
          </select>
        </div>
      </div>

      {calc.error ? (
        <p role="alert" className="text-xs font-semibold text-red-600 dark:text-red-400">{calc.error}</p>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-[#E9DDF5] dark:border-purple-800 bg-[#FAF5FF] dark:bg-[#160D2B] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-300">Daily Estimate</p>
              <p className="mt-1 text-lg font-extrabold font-mono text-[#24133F] dark:text-white tabular-nums">
                {formatCurrencyFromUsd(calc.dailyLowUsd || 0, countryData)} – {formatCurrencyFromUsd(calc.dailyHighUsd || 0, countryData)}
              </p>
              <p className="text-[11px] text-[#78678F] dark:text-purple-300/75 mt-1">
                {formatNumberForCountry(Number(dailyViews), countryData)} views/day
              </p>
            </div>
            <div className="rounded-2xl border border-[#E9DDF5] dark:border-purple-800 bg-[#FAF5FF] dark:bg-[#160D2B] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-300">Monthly Estimate (30d)</p>
              <p className="mt-1 text-lg font-extrabold font-mono text-[#6D28D9] dark:text-[#06B6D4] tabular-nums">
                {formatCurrencyFromUsd(calc.monthlyLowUsd || 0, countryData)} – {formatCurrencyFromUsd(calc.monthlyHighUsd || 0, countryData)}
              </p>
              <p className="text-[11px] text-[#78678F] dark:text-purple-300/75 mt-1">
                {formatNumberForCountry(calc.monthlyViews || 0, countryData)} views/month
              </p>
            </div>
            <div className="rounded-2xl border border-[#E9DDF5] dark:border-purple-800 bg-[#FAF5FF] dark:bg-[#160D2B] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-300">Yearly Estimate (365d)</p>
              <p className="mt-1 text-lg font-extrabold font-mono text-[#EC4899] tabular-nums">
                {formatCurrencyFromUsd(calc.yearlyLowUsd || 0, countryData)} – {formatCurrencyFromUsd(calc.yearlyHighUsd || 0, countryData)}
              </p>
              <p className="text-[11px] text-[#78678F] dark:text-purple-300/75 mt-1">
                {formatNumberForCountry(calc.yearlyViews || 0, countryData)} views/year
              </p>
            </div>
          </div>

          <p className="rounded-xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-800/60 px-4 py-3 text-xs text-amber-900 dark:text-amber-200">
            <strong>Estimate Notice:</strong> Figures are illustrative mathematical calculations using your entered views, RPM range, and reference exchange rates for {countryData.name} ({countryData.currencyCode}). Actual YouTube AdSense payouts depend on viewer geography, niche, ad fill, Shorts vs. long-form mix, and monetization eligibility.
          </p>
        </>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleCopy}
          disabled={Boolean(calc.error)}
          className="brand-gradient-bg text-white text-sm font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'Copied Estimate' : 'Copy Estimate'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setDailyViews('5000');
            setLowRpm('1.5');
            setHighRpm('4.5');
          }}
          className="px-4 py-2.5 rounded-xl border border-[#E9DDF5] dark:border-purple-800 text-sm font-semibold text-[#24133F] dark:text-purple-100 inline-flex items-center gap-1.5 cursor-pointer hover:border-[#6D28D9]"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
};
