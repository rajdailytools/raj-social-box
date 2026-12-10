import React, { useMemo, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/browserHelpers';

export const ToolGrowthCalculator: React.FC = () => {
  const [startFollowers, setStartFollowers] = useState('4200');
  const [endFollowers, setEndFollowers] = useState('5040');
  const [periodValue, setPeriodValue] = useState('30');
  const [periodUnit, setPeriodUnit] = useState<'days' | 'weeks' | 'months'>('days');
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const start = Number(startFollowers);
    const end = Number(endFollowers);
    const period = Number(periodValue);

    if (!Number.isFinite(start) || start <= 0) {
      return { error: 'Starting followers must be greater than 0.' };
    }
    if (!Number.isFinite(end) || end < 0) {
      return { error: 'Ending followers must be 0 or greater.' };
    }
    if (!Number.isFinite(period) || period <= 0) {
      return { error: 'Time period must be greater than 0.' };
    }

    const totalDays = periodUnit === 'days' ? period : periodUnit === 'weeks' ? period * 7 : period * 30;
    const netGrowth = end - start;
    const growthPct = (netGrowth / start) * 100;
    const avgDaily = netGrowth / totalDays;
    const avgWeekly = avgDaily * 7;
    const avgMonthly = avgDaily * 30;
    const compoundDailyPct = end > 0 ? (Math.pow(end / start, 1 / totalDays) - 1) * 100 : -100;

    return {
      error: '',
      start,
      end,
      totalDays,
      netGrowth,
      growthPct,
      avgDaily,
      avgWeekly,
      avgMonthly,
      compoundDailyPct,
      proj30: Math.max(0, Math.round(end + avgDaily * 30)),
      proj90: Math.max(0, Math.round(end + avgDaily * 90)),
      proj180: Math.max(0, Math.round(end + avgDaily * 180)),
    };
  }, [startFollowers, endFollowers, periodValue, periodUnit]);

  const handleCopy = async () => {
    if (result.error) return;
    const text = [
      `Social Media Growth Summary (RajSocialBox)`,
      `Period: ${result.totalDays} days (${result.start?.toLocaleString()} -> ${result.end?.toLocaleString()})`,
      `Net Follower Growth: ${result.netGrowth! >= 0 ? '+' : ''}${result.netGrowth!.toLocaleString()}`,
      `Growth Percentage: ${result.growthPct! >= 0 ? '+' : ''}${result.growthPct!.toFixed(2)}%`,
      `Average Daily Growth: ${result.avgDaily! >= 0 ? '+' : ''}${result.avgDaily!.toFixed(2)} / day`,
      `Average Monthly Pace: ${result.avgMonthly! >= 0 ? '+' : ''}${Math.round(result.avgMonthly!).toLocaleString()} / 30 days`,
    ].join('\n');

    if (await copyTextToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleReset = () => {
    setStartFollowers('');
    setEndFollowers('');
    setPeriodValue('30');
    setPeriodUnit('days');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="gc-start" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Starting Followers
          </label>
          <input
            id="gc-start"
            type="number"
            min={1}
            value={startFollowers}
            onChange={(e) => setStartFollowers(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#24143D] dark:text-white"
          />
        </div>

        <div>
          <label htmlFor="gc-end" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Ending Followers
          </label>
          <input
            id="gc-end"
            type="number"
            min={0}
            value={endFollowers}
            onChange={(e) => setEndFollowers(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#24143D] dark:text-white"
          />
        </div>

        <div>
          <label htmlFor="gc-period" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Time Period
          </label>
          <input
            id="gc-period"
            type="number"
            min={1}
            value={periodValue}
            onChange={(e) => setPeriodValue(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#24143D] dark:text-white"
          />
        </div>

        <div>
          <label htmlFor="gc-unit" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Period Unit
          </label>
          <select
            id="gc-unit"
            value={periodUnit}
            onChange={(e) => setPeriodUnit(e.target.value as 'days' | 'weeks' | 'months')}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white"
          >
            <option value="days">Days</option>
            <option value="weeks">Weeks (×7 days)</option>
            <option value="months">Months (×30 days)</option>
          </select>
        </div>
      </div>

      {result.error ? (
        <p role="alert" className="text-sm font-semibold text-red-600 dark:text-red-400">
          {result.error}
        </p>
      ) : (
        <div className="pt-5 border-t border-purple-100 dark:border-purple-800/60 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-purple-300">
                Net Follower Growth
              </p>
              <p className={`mt-1.5 text-2xl font-extrabold font-mono tabular-nums ${result.netGrowth! >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                {result.netGrowth! >= 0 ? '+' : ''}{result.netGrowth!.toLocaleString()}
              </p>
              <p className="text-xs text-slate-500 dark:text-purple-300/75 mt-1">
                Over {result.totalDays} days
              </p>
            </div>

            <div className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-purple-300">
                Growth Percentage
              </p>
              <p className="mt-1.5 text-2xl font-extrabold font-mono tabular-nums text-[#6D28D9] dark:text-[#EC4899]">
                {result.growthPct! >= 0 ? '+' : ''}{result.growthPct!.toFixed(2)}%
              </p>
              <p className="text-xs text-slate-500 dark:text-purple-300/75 mt-1">
                Compound daily: {result.compoundDailyPct!.toFixed(3)}%
              </p>
            </div>

            <div className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-purple-300">
                Average Daily Growth
              </p>
              <p className="mt-1.5 text-2xl font-extrabold font-mono tabular-nums text-[#0891B2] dark:text-[#06B6D4]">
                {result.avgDaily! >= 0 ? '+' : ''}{result.avgDaily!.toFixed(1)}
              </p>
              <p className="text-xs text-slate-500 dark:text-purple-300/75 mt-1">
                Weekly avg: {result.avgWeekly! >= 0 ? '+' : ''}{Math.round(result.avgWeekly!).toLocaleString()}
              </p>
            </div>

            <div className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-purple-300">
                30-Day Pace
              </p>
              <p className="mt-1.5 text-2xl font-extrabold font-mono tabular-nums text-[#24143D] dark:text-white">
                {result.avgMonthly! >= 0 ? '+' : ''}{Math.round(result.avgMonthly!).toLocaleString()}
              </p>
              <p className="text-xs text-slate-500 dark:text-purple-300/75 mt-1">
                Linear monthly run rate
              </p>
            </div>
          </div>

          {/* Linear Pace Projection Table */}
          <div className="overflow-x-auto bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-4">
            <h3 className="text-sm font-bold text-[#24143D] dark:text-white mb-2.5">
              Linear Milestone Projection (Assuming Constant Daily Pace)
            </h3>
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-purple-200/70 dark:border-purple-800 text-slate-500 dark:text-purple-300">
                  <th className="py-2 font-semibold">Horizon</th>
                  <th className="py-2 font-semibold text-right">Projected Followers</th>
                  <th className="py-2 font-semibold text-right">Est. Added</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-100 dark:divide-purple-900/50 font-mono tabular-nums">
                {[
                  { label: '+30 Days', total: result.proj30!, diff: result.proj30! - result.end! },
                  { label: '+90 Days', total: result.proj90!, diff: result.proj90! - result.end! },
                  { label: '+180 Days', total: result.proj180!, diff: result.proj180! - result.end! },
                ].map((row) => (
                  <tr key={row.label}>
                    <td className="py-2 font-sans font-semibold text-[#24143D] dark:text-white">{row.label}</td>
                    <td className="py-2 text-right text-[#6D28D9] dark:text-[#06B6D4] font-bold">{row.total.toLocaleString()}</td>
                    <td className="py-2 text-right text-slate-600 dark:text-purple-200">
                      {row.diff >= 0 ? '+' : ''}{row.diff.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="brand-gradient-bg text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied Growth Summary' : 'Copy Growth Summary'}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2.5 rounded-xl border border-purple-200 dark:border-purple-800 text-xs sm:text-sm font-semibold text-slate-600 dark:text-purple-200 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
