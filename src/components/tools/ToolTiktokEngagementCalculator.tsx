import React, { useMemo, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/browserHelpers';
import { useAppContext } from '../../context/AppContext';
import { formatNumberForCountry } from '../../data/countries';

export const ToolTiktokEngagementCalculator: React.FC = () => {
  const { selectedCountryData } = useAppContext();
  const [views, setViews] = useState('25000');
  const [followers, setFollowers] = useState('10000');
  const [likes, setLikes] = useState('1850');
  const [comments, setComments] = useState('92');
  const [shares, setShares] = useState('140');
  const [saves, setSaves] = useState('210');
  const [copied, setCopied] = useState(false);

  const calc = useMemo(() => {
    const v = Number(views);
    const f = Number(followers);
    const l = Number(likes);
    const c = Number(comments);
    const sh = Number(shares);
    const sv = Number(saves);
    if (v <= 0 && f <= 0) {
      return { error: 'Enter either Video Views or Followers greater than zero.' };
    }
    if (l < 0 || c < 0 || sh < 0 || sv < 0 || v < 0 || f < 0) {
      return { error: 'All inputs must be non-negative numbers.' };
    }
    const total = l + c + sh + sv;
    const byViews = v > 0 ? (total / v) * 100 : null;
    const byFollowers = f > 0 ? (total / f) * 100 : null;
    return { error: '', total, byViews, byFollowers };
  }, [views, followers, likes, comments, shares, saves]);

  const handleCopy = async () => {
    if (calc.error) return;
    const txt = `TikTok Engagement Rate Summary\nTotal Engagements: ${calc.total}${typeof calc.byViews === 'number' ? `\nER by Views: ${calc.byViews.toFixed(2)}%` : ''}${typeof calc.byFollowers === 'number' ? `\nER by Followers: ${calc.byFollowers.toFixed(2)}%` : ''}`;
    if (await copyTextToClipboard(txt)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { id: 'tt-v', label: 'Video Views', value: views, set: setViews },
          { id: 'tt-f', label: 'Followers (optional)', value: followers, set: setFollowers },
          { id: 'tt-l', label: 'Likes', value: likes, set: setLikes },
          { id: 'tt-c', label: 'Comments', value: comments, set: setComments },
          { id: 'tt-sh', label: 'Shares', value: shares, set: setShares },
          { id: 'tt-sv', label: 'Bookmarks / Saves', value: saves, set: setSaves },
        ].map((field) => (
          <div key={field.id}>
            <label htmlFor={field.id} className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
              {field.label}
            </label>
            <input
              id={field.id}
              type="number"
              min="0"
              value={field.value}
              onChange={(e) => field.set(e.target.value)}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            />
          </div>
        ))}
      </div>

      {calc.error ? (
        <p role="alert" className="text-xs font-semibold text-red-600 dark:text-red-400">{calc.error}</p>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-[#E9DDF5] dark:border-purple-800 bg-[#FAF5FF] dark:bg-[#160D2B] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-300">Total Engagements</p>
              <p className="mt-1 text-2xl font-extrabold font-mono text-[#24133F] dark:text-white tabular-nums">
                {formatNumberForCountry(calc.total || 0, selectedCountryData)}
              </p>
            </div>
            <div className="rounded-2xl border border-[#E9DDF5] dark:border-purple-800 bg-[#FAF5FF] dark:bg-[#160D2B] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-300">ER by Views</p>
              <p className="mt-1 text-2xl font-extrabold font-mono text-[#6D28D9] dark:text-[#06B6D4] tabular-nums">
                {typeof calc.byViews === 'number' ? `${calc.byViews.toFixed(2)}%` : '—'}
              </p>
            </div>
            <div className="rounded-2xl border border-[#E9DDF5] dark:border-purple-800 bg-[#FAF5FF] dark:bg-[#160D2B] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-300">ER by Followers</p>
              <p className="mt-1 text-2xl font-extrabold font-mono text-[#EC4899] tabular-nums">
                {typeof calc.byFollowers === 'number' ? `${calc.byFollowers.toFixed(2)}%` : '—'}
              </p>
            </div>
          </div>
          <p className="text-xs font-mono text-[#78678F] dark:text-purple-300/80">
            Formula: ((Likes + Comments + Shares + Saves) ÷ Views or Followers) × 100
          </p>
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
          <span>{copied ? 'Copied' : 'Copy Summary'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setViews('0');
            setFollowers('0');
            setLikes('0');
            setComments('0');
            setShares('0');
            setSaves('0');
          }}
          className="px-4 py-2.5 rounded-xl border border-[#E9DDF5] dark:border-purple-800 text-sm font-semibold text-[#24133F] dark:text-purple-100 inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
};
