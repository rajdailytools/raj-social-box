import React, { useMemo, useState } from 'react';
import { Check, Copy, DollarSign, RotateCcw } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { COUNTRIES, formatCurrencyFromUsd } from '../../data/countries';
import { copyTextToClipboard } from '../../utils/browserHelpers';

export const ToolInfluencerRateEstimator: React.FC = () => {
  const { selectedCountryData } = useAppContext();
  const [platform, setPlatform] = useState<'Instagram Reel' | 'YouTube Dedicated' | 'TikTok Video' | 'Facebook Post' | 'LinkedIn Post'>('Instagram Reel');
  const [avgViews, setAvgViews] = useState('18000');
  const [engagementPct, setEngagementPct] = useState('4.2');
  const [cpmLow, setCpmLow] = useState('15');
  const [cpmHigh, setCpmHigh] = useState('35');
  const [deliverables, setDeliverables] = useState('1');
  const [currencySlug, setCurrencySlug] = useState(selectedCountryData?.slug || 'usa');
  const [copied, setCopied] = useState(false);

  const activeCountry = COUNTRIES.find((c) => c.slug === currencySlug) || COUNTRIES[1];

  const calc = useMemo(() => {
    const views = Number(avgViews);
    const eng = Number(engagementPct);
    const low = Number(cpmLow);
    const high = Number(cpmHigh);
    const qty = Number(deliverables);
    if (
      !Number.isFinite(views) || views < 0 ||
      !Number.isFinite(eng) || eng < 0 ||
      !Number.isFinite(low) || low < 0 ||
      !Number.isFinite(high) || high < low ||
      !Number.isFinite(qty) || qty < 1
    ) {
      return { error: 'Enter valid non-negative numbers (with High CPM ≥ Low CPM and Deliverables ≥ 1).' };
    }
    // Engagement modifier strictly transparent (1.0x baseline at 3%, +5% per 1% above, capped 0.85–1.5x)
    const engFactor = Math.min(1.5, Math.max(0.85, 1 + (eng - 3) * 0.05));
    const lowUsd = (views / 1000) * low * engFactor * qty;
    const midUsd = ((low + high) / 2) * (views / 1000) * engFactor * qty;
    const highUsd = (views / 1000) * high * engFactor * qty;
    return { error: '', engFactor, lowUsd, midUsd, highUsd };
  }, [avgViews, engagementPct, cpmLow, cpmHigh, deliverables]);

  const handleCopy = async () => {
    if (calc.error || calc.lowUsd === undefined) return;
    const text = `Sponsorship Rate Estimate (${platform})\nDeliverables: ${deliverables}\nAvg Views: ${avgViews} | Engagement: ${engagementPct}% (factor ${calc.engFactor?.toFixed(2)}×)\nEstimated Range: ${formatCurrencyFromUsd(calc.lowUsd, activeCountry)} – ${formatCurrencyFromUsd(calc.highUsd || 0, activeCountry)}\nMidpoint: ${formatCurrencyFromUsd(calc.midUsd || 0, activeCountry)}\nNote: Mathematical estimate based on user-entered CPM assumptions, not guaranteed brand payouts.`;
    if (await copyTextToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="inf-plat" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#AAB4C5] mb-1.5">
            Deliverable Platform
          </label>
          <select
            id="inf-plat"
            value={platform}
            onChange={(e) => setPlatform(e.target.value as typeof platform)}
            className="w-full rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/25 px-3.5 py-2.5 text-sm text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none"
          >
            <option>Instagram Reel</option>
            <option>YouTube Dedicated</option>
            <option>TikTok Video</option>
            <option>Facebook Post</option>
            <option>LinkedIn Post</option>
          </select>
        </div>

        <div>
          <label htmlFor="inf-views" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#AAB4C5] mb-1.5">
            Avg. Views per Post
          </label>
          <input
            id="inf-views"
            type="number"
            min="0"
            value={avgViews}
            onChange={(e) => setAvgViews(e.target.value)}
            className="w-full rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/25 px-3.5 py-2.5 text-sm font-mono text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="inf-eng" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#AAB4C5] mb-1.5">
            Engagement Rate (%)
          </label>
          <input
            id="inf-eng"
            type="number"
            step="0.1"
            min="0"
            value={engagementPct}
            onChange={(e) => setEngagementPct(e.target.value)}
            className="w-full rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/25 px-3.5 py-2.5 text-sm font-mono text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="inf-low" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#AAB4C5] mb-1.5">
            Low CPM Assumption (USD)
          </label>
          <input
            id="inf-low"
            type="number"
            min="0"
            value={cpmLow}
            onChange={(e) => setCpmLow(e.target.value)}
            className="w-full rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/25 px-3.5 py-2.5 text-sm font-mono text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="inf-high" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#AAB4C5] mb-1.5">
            High CPM Assumption (USD)
          </label>
          <input
            id="inf-high"
            type="number"
            min="0"
            value={cpmHigh}
            onChange={(e) => setCpmHigh(e.target.value)}
            className="w-full rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/25 px-3.5 py-2.5 text-sm font-mono text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="inf-qty" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#AAB4C5] mb-1.5">
              Deliverables
            </label>
            <input
              id="inf-qty"
              type="number"
              min="1"
              value={deliverables}
              onChange={(e) => setDeliverables(e.target.value)}
              className="w-full rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/25 px-3.5 py-2.5 text-sm font-mono text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="inf-cur" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#AAB4C5] mb-1.5">
              Currency
            </label>
            <select
              id="inf-cur"
              value={currencySlug}
              onChange={(e) => setCurrencySlug(e.target.value as typeof currencySlug)}
              className="w-full rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/25 px-2.5 py-2.5 text-sm text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none"
            >
              {COUNTRIES.map((c) => (
                <option key={c.slug} value={c.slug}>{c.currencyCode}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {calc.error ? (
        <p role="alert" className="text-xs font-semibold text-red-600 dark:text-red-400">{calc.error}</p>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-50 dark:bg-[#0B1220] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#AAB4C5]">Low Estimate</p>
              <p className="mt-1 text-2xl font-extrabold font-mono text-[#0F172A] dark:text-white tabular-nums">
                {formatCurrencyFromUsd(calc.lowUsd || 0, activeCountry)}
              </p>
            </div>
            <div className="rounded-2xl border border-[#FF1744]/40 bg-red-50/60 dark:bg-[#FF1744]/10 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FF1744] dark:text-[#FF6B00] flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5" />
                <span>Midpoint Estimate</span>
              </p>
              <p className="mt-1 text-2xl font-extrabold font-mono text-[#FF1744] dark:text-[#FF6B00] tabular-nums">
                {formatCurrencyFromUsd(calc.midUsd || 0, activeCountry)}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-50 dark:bg-[#0B1220] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#AAB4C5]">High Estimate</p>
              <p className="mt-1 text-2xl font-extrabold font-mono text-[#0088AA] dark:text-[#00E5FF] tabular-nums">
                {formatCurrencyFromUsd(calc.highUsd || 0, activeCountry)}
              </p>
            </div>
          </div>

          <p className="text-[11px] font-mono text-slate-500 dark:text-[#AAB4C5]">
            Formula: (Avg Views ÷ 1,000) × CPM × Engagement Factor ({(calc.engFactor || 1).toFixed(2)}×) × Deliverables. Purely illustrative estimate using fixed reference exchange rates.
          </p>
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleCopy}
          disabled={Boolean(calc.error)}
          className="brand-gradient-bg rsb-btn-glow text-white text-sm font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'Copied Estimate' : 'Copy Rate Sheet'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setAvgViews('18000');
            setEngagementPct('4.2');
            setCpmLow('15');
            setCpmHigh('35');
            setDeliverables('1');
          }}
          className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-cyan-500/25 text-sm font-semibold text-[#0F172A] dark:text-white inline-flex items-center gap-1.5 cursor-pointer hover:border-[#00E5FF]"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
};
