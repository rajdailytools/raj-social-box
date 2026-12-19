import React, { useMemo, useState } from 'react';
import { Calculator, Check, Copy, RotateCcw } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/browserHelpers';
import { useAppContext } from '../../context/AppContext';
import { formatNumberForCountry } from '../../data/countries';

export const ToolYoutubeWatchTimeCalculator: React.FC = () => {
  const { selectedCountryData } = useAppContext();
  const [views, setViews] = useState('12000');
  const [minutes, setMinutes] = useState('4');
  const [seconds, setSeconds] = useState('30');
  const [targetHours, setTargetHours] = useState('4000');
  const [copied, setCopied] = useState(false);

  const calc = useMemo(() => {
    const v = Number(views);
    const m = Number(minutes);
    const s = Number(seconds);
    const target = Number(targetHours);
    if (!Number.isFinite(v) || v < 0 || !Number.isFinite(m) || m < 0 || !Number.isFinite(s) || s < 0 || s >= 60) {
      return { error: 'Enter valid non-negative views and minutes, with seconds between 0 and 59.' };
    }
    const avgDurationMinutes = m + s / 60;
    const totalMinutes = v * avgDurationMinutes;
    const totalHours = totalMinutes / 60;
    const totalDays = totalHours / 24;
    const validTarget = Number.isFinite(target) && target > 0 ? target : 4000;
    const progressPct = Math.min(100, (totalHours / validTarget) * 100);
    const remainingHours = Math.max(0, validTarget - totalHours);
    const viewsNeeded = avgDurationMinutes > 0 ? Math.ceil((remainingHours * 60) / avgDurationMinutes) : null;
    return {
      error: '',
      avgDurationMinutes,
      totalMinutes,
      totalHours,
      totalDays,
      validTarget,
      progressPct,
      remainingHours,
      viewsNeeded,
    };
  }, [views, minutes, seconds, targetHours]);

  const handleCopy = async () => {
    if (calc.error) return;
    const text = `YouTube Watch Time Summary\nViews: ${views}\nAverage View Duration: ${minutes}m ${seconds}s\nTotal Watch Time: ${calc.totalHours?.toFixed(2)} hours (${Math.round(calc.totalMinutes || 0)} mins)\nProgress to ${calc.validTarget} hrs: ${calc.progressPct?.toFixed(1)}%\nRemaining: ${calc.remainingHours?.toFixed(2)} hours`;
    if (await copyTextToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  const handleReset = () => {
    setViews('');
    setMinutes('0');
    setSeconds('0');
    setTargetHours('4000');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="yt-wt-views" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Total Video Views
          </label>
          <input
            id="yt-wt-views"
            type="number"
            min="0"
            value={views}
            onChange={(e) => setViews(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="yt-wt-min" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Avg. View Minutes
          </label>
          <input
            id="yt-wt-min"
            type="number"
            min="0"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="yt-wt-sec" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Avg. View Seconds
          </label>
          <input
            id="yt-wt-sec"
            type="number"
            min="0"
            max="59"
            value={seconds}
            onChange={(e) => setSeconds(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="yt-wt-target" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Goal Watch Hours
          </label>
          <input
            id="yt-wt-target"
            type="number"
            min="1"
            value={targetHours}
            onChange={(e) => setTargetHours(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
      </div>

      {calc.error ? (
        <p role="alert" className="text-xs font-semibold text-red-600 dark:text-red-400">{calc.error}</p>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-[#E9DDF5] dark:border-purple-800 bg-[#FAF5FF] dark:bg-[#160D2B] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-300">Total Watch Hours</p>
              <p className="mt-1 text-2xl font-extrabold font-mono text-[#6D28D9] dark:text-[#06B6D4] tabular-nums">
                {formatNumberForCountry(Number((calc.totalHours || 0).toFixed(2)), selectedCountryData)} hrs
              </p>
            </div>
            <div className="rounded-2xl border border-[#E9DDF5] dark:border-purple-800 bg-[#FAF5FF] dark:bg-[#160D2B] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-300">Total Minutes</p>
              <p className="mt-1 text-2xl font-extrabold font-mono text-[#24133F] dark:text-white tabular-nums">
                {formatNumberForCountry(Math.round(calc.totalMinutes || 0), selectedCountryData)}
              </p>
            </div>
            <div className="rounded-2xl border border-[#E9DDF5] dark:border-purple-800 bg-[#FAF5FF] dark:bg-[#160D2B] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-300">Equivalent Days</p>
              <p className="mt-1 text-2xl font-extrabold font-mono text-[#EC4899] tabular-nums">
                {(calc.totalDays || 0).toFixed(2)} days
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E9DDF5] dark:border-purple-800 bg-white dark:bg-[#160D2B] p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-bold text-[#24133F] dark:text-white inline-flex items-center gap-2">
                <Calculator className="w-4 h-4 text-[#6D28D9] dark:text-[#06B6D4]" />
                <span>Progress Toward {formatNumberForCountry(calc.validTarget || 4000, selectedCountryData)} Hours</span>
              </span>
              <span className="font-mono font-bold text-[#6D28D9] dark:text-[#06B6D4] tabular-nums">
                {(calc.progressPct || 0).toFixed(1)}%
              </span>
            </div>
            <div className="h-3 w-full rounded-full bg-purple-100 dark:bg-purple-950 overflow-hidden">
              <div
                className="h-full rounded-full brand-gradient-bg transition-all"
                style={{ width: `${calc.progressPct || 0}%` }}
              />
            </div>
            <p className="text-xs text-[#78678F] dark:text-purple-200/80">
              {calc.remainingHours === 0
                ? 'Target watch hours reached based on your entered figures.'
                : `Remaining: ${formatNumberForCountry(Number((calc.remainingHours || 0).toFixed(1)), selectedCountryData)} hours` +
                  (typeof calc.viewsNeeded === 'number'
                    ? ` (approx. ${formatNumberForCountry(calc.viewsNeeded, selectedCountryData)} more views at ${minutes}m ${seconds}s average duration).`
                    : '.')}
            </p>
            <p className="text-[11px] text-[#78678F] dark:text-purple-300/70 font-mono">
              Formula: (Views × (Minutes + Seconds ÷ 60)) ÷ 60 = Total Watch Hours
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleCopy}
          disabled={Boolean(calc.error)}
          className="brand-gradient-bg text-white text-sm font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'Copied Summary' : 'Copy Breakdown'}</span>
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="px-4 py-2.5 rounded-xl border border-[#E9DDF5] dark:border-purple-800 text-sm font-semibold text-[#24133F] dark:text-purple-100 inline-flex items-center gap-1.5 cursor-pointer hover:border-[#6D28D9]"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
};
