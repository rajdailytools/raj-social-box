import React, { useMemo, useState } from 'react';
import { Check, Copy, RotateCcw, TrendingUp } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { COUNTRIES } from '../../data/countries';
import { copyTextToClipboard } from '../../utils/browserHelpers';

export const ToolSocialMediaRoiCalculator: React.FC = () => {
  const { selectedCountryData } = useAppContext();
  const [currencyCode, setCurrencyCode] = useState(selectedCountryData?.currencyCode || 'USD');
  const [adSpend, setAdSpend] = useState('500');
  const [productionCost, setProductionCost] = useState('250');
  const [revenue, setRevenue] = useState('2100');
  const [clicks, setClicks] = useState('1400');
  const [conversions, setConversions] = useState('42');
  const [copied, setCopied] = useState(false);

  const calc = useMemo(() => {
    const ad = Number(adSpend);
    const prod = Number(productionCost);
    const rev = Number(revenue);
    const clk = Number(clicks);
    const conv = Number(conversions);
    if (
      !Number.isFinite(ad) || ad < 0 ||
      !Number.isFinite(prod) || prod < 0 ||
      !Number.isFinite(rev) || rev < 0 ||
      !Number.isFinite(clk) || clk < 0 ||
      !Number.isFinite(conv) || conv < 0
    ) {
      return { error: 'Please enter valid non-negative campaign figures.' };
    }
    const totalCost = ad + prod;
    const netProfit = rev - totalCost;
    const roiPct = totalCost > 0 ? (netProfit / totalCost) * 100 : null;
    const roas = ad > 0 ? rev / ad : null;
    const cpc = clk > 0 ? ad / clk : null;
    const cpa = conv > 0 ? totalCost / conv : null;
    const convRate = clk > 0 ? (conv / clk) * 100 : null;
    return { error: '', totalCost, netProfit, roiPct, roas, cpc, cpa, convRate };
  }, [adSpend, productionCost, revenue, clicks, conversions]);

  const fmt = (val: number | null) => {
    if (val === null) return '—';
    try {
      return new Intl.NumberFormat(selectedCountryData?.locale || 'en-US', {
        style: 'currency',
        currency: currencyCode,
        maximumFractionDigits: currencyCode === 'JPY' ? 0 : 2,
      }).format(val);
    } catch {
      return `${currencyCode} ${val.toFixed(2)}`;
    }
  };

  const handleCopy = async () => {
    if (calc.error) return;
    const text = `Social Media ROI Summary (${currencyCode})\nTotal Cost: ${fmt(calc.totalCost ?? null)}\nRevenue: ${fmt(Number(revenue))}\nNet Profit: ${fmt(calc.netProfit ?? null)}\nROI: ${calc.roiPct !== null && calc.roiPct !== undefined ? `${calc.roiPct.toFixed(1)}%` : '—'}\nROAS (Ad Spend): ${calc.roas !== null && calc.roas !== undefined ? `${calc.roas.toFixed(2)}×` : '—'}\nCPC: ${fmt(calc.cpc ?? null)} | CPA: ${fmt(calc.cpa ?? null)}`;
    if (await copyTextToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label htmlFor="roi-cur" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#AAB4C5] mb-1.5">
            Currency
          </label>
          <select
            id="roi-cur"
            value={currencyCode}
            onChange={(e) => setCurrencyCode(e.target.value)}
            className="w-full rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/25 px-3.5 py-2.5 text-sm text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none"
          >
            {Array.from(new Set(COUNTRIES.map((c) => c.currencyCode))).map((code) => (
              <option key={code} value={code}>{code}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="roi-ad" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#AAB4C5] mb-1.5">
            Ad Spend
          </label>
          <input id="roi-ad" type="number" min="0" value={adSpend} onChange={(e) => setAdSpend(e.target.value)} className="w-full rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/25 px-3.5 py-2.5 text-sm font-mono text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none" />
        </div>

        <div>
          <label htmlFor="roi-prod" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#AAB4C5] mb-1.5">
            Production / Creator Cost
          </label>
          <input id="roi-prod" type="number" min="0" value={productionCost} onChange={(e) => setProductionCost(e.target.value)} className="w-full rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/25 px-3.5 py-2.5 text-sm font-mono text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none" />
        </div>

        <div>
          <label htmlFor="roi-rev" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#AAB4C5] mb-1.5">
            Attributed Revenue
          </label>
          <input id="roi-rev" type="number" min="0" value={revenue} onChange={(e) => setRevenue(e.target.value)} className="w-full rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/25 px-3.5 py-2.5 text-sm font-mono text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none" />
        </div>

        <div>
          <label htmlFor="roi-clk" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#AAB4C5] mb-1.5">
            Total Link Clicks
          </label>
          <input id="roi-clk" type="number" min="0" value={clicks} onChange={(e) => setClicks(e.target.value)} className="w-full rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/25 px-3.5 py-2.5 text-sm font-mono text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none" />
        </div>

        <div>
          <label htmlFor="roi-conv" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#AAB4C5] mb-1.5">
            Conversions / Sales
          </label>
          <input id="roi-conv" type="number" min="0" value={conversions} onChange={(e) => setConversions(e.target.value)} className="w-full rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/25 px-3.5 py-2.5 text-sm font-mono text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none" />
        </div>
      </div>

      {calc.error ? (
        <p role="alert" className="text-xs font-semibold text-red-600 dark:text-red-400">{calc.error}</p>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="rounded-2xl border border-[#00E5FF]/35 bg-cyan-50/50 dark:bg-[#00E5FF]/10 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0088AA] dark:text-[#00E5FF] flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Campaign ROI</span>
              </p>
              <p className="mt-1 text-2xl font-extrabold font-mono text-[#0088AA] dark:text-[#00E5FF] tabular-nums">
                {typeof calc.roiPct === 'number' ? `${calc.roiPct.toFixed(1)}%` : '—'}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-50 dark:bg-[#0B1220] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#AAB4C5]">Net Profit</p>
              <p className="mt-1 text-2xl font-extrabold font-mono text-[#0F172A] dark:text-white tabular-nums">
                {fmt(calc.netProfit ?? null)}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-50 dark:bg-[#0B1220] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#AAB4C5]">ROAS</p>
              <p className="mt-1 text-2xl font-extrabold font-mono text-[#FF1744] dark:text-[#FF6B00] tabular-nums">
                {typeof calc.roas === 'number' ? `${calc.roas.toFixed(2)}×` : '—'}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-50 dark:bg-[#0B1220] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#AAB4C5]">Total Cost</p>
              <p className="mt-1 text-2xl font-extrabold font-mono text-[#0F172A] dark:text-white tabular-nums">
                {fmt(calc.totalCost ?? null)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/20 p-3">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-[#AAB4C5]">Cost / Click (CPC)</p>
              <p className="mt-0.5 text-sm font-bold font-mono text-[#0F172A] dark:text-white tabular-nums">{fmt(calc.cpc ?? null)}</p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/20 p-3">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-[#AAB4C5]">Cost / Sale (CPA)</p>
              <p className="mt-0.5 text-sm font-bold font-mono text-[#0F172A] dark:text-white tabular-nums">{fmt(calc.cpa ?? null)}</p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/20 p-3">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-[#AAB4C5]">Conv. Rate</p>
              <p className="mt-0.5 text-sm font-bold font-mono text-[#0F172A] dark:text-white tabular-nums">
                {typeof calc.convRate === 'number' ? `${calc.convRate.toFixed(2)}%` : '—'}
              </p>
            </div>
          </div>
          <p className="text-[11px] font-mono text-slate-500 dark:text-[#AAB4C5]">
            Formula: ROI = ((Revenue − Total Cost) ÷ Total Cost) × 100 · ROAS = Revenue ÷ Ad Spend.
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
          <span>{copied ? 'Copied Report' : 'Copy ROI Summary'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setAdSpend('500');
            setProductionCost('250');
            setRevenue('2100');
            setClicks('1400');
            setConversions('42');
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
