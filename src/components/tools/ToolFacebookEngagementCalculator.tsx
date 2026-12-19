import React, { useMemo, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/browserHelpers';
import { useAppContext } from '../../context/AppContext';
import { formatNumberForCountry } from '../../data/countries';

export const ToolFacebookEngagementCalculator: React.FC = () => {
  const { selectedCountryData } = useAppContext();
  const [followers, setFollowers] = useState('8500');
  const [reactions, setReactions] = useState('190');
  const [comments, setComments] = useState('34');
  const [shares, setShares] = useState('22');
  const [reach, setReach] = useState('4200');
  const [copied, setCopied] = useState(false);

  const calc = useMemo(() => {
    const f = Number(followers);
    const r = Number(reactions);
    const c = Number(comments);
    const s = Number(shares);
    const re = Number(reach);
    if (!Number.isFinite(f) || f <= 0 || r < 0 || c < 0 || s < 0 || re < 0) {
      return { error: 'Enter a follower count above zero and non-negative interaction numbers.' };
    }
    const total = r + c + s;
    const byFollowers = (total / f) * 100;
    const byReach = re > 0 ? (total / re) * 100 : null;
    return { error: '', total, byFollowers, byReach, f, re };
  }, [followers, reactions, comments, shares, reach]);

  const handleCopy = async () => {
    if (calc.error) return;
    const txt = `Facebook Page Engagement Summary\nTotal Interactions: ${calc.total}\nER by Followers: ${calc.byFollowers?.toFixed(2)}%${typeof calc.byReach === 'number' ? `\nER by Reach: ${calc.byReach.toFixed(2)}%` : ''}`;
    if (await copyTextToClipboard(txt)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { id: 'fb-f', label: 'Page Followers *', value: followers, set: setFollowers },
          { id: 'fb-r', label: 'Reactions / Likes', value: reactions, set: setReactions },
          { id: 'fb-c', label: 'Comments', value: comments, set: setComments },
          { id: 'fb-s', label: 'Shares', value: shares, set: setShares },
          { id: 'fb-re', label: 'Post Reach (opt.)', value: reach, set: setReach },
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
              <p className="text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-300">Total Interactions</p>
              <p className="mt-1 text-2xl font-extrabold font-mono text-[#24133F] dark:text-white tabular-nums">
                {formatNumberForCountry(calc.total || 0, selectedCountryData)}
              </p>
            </div>
            <div className="rounded-2xl border border-[#E9DDF5] dark:border-purple-800 bg-[#FAF5FF] dark:bg-[#160D2B] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-300">ER by Followers</p>
              <p className="mt-1 text-2xl font-extrabold font-mono text-[#6D28D9] dark:text-[#06B6D4] tabular-nums">
                {(calc.byFollowers || 0).toFixed(2)}%
              </p>
            </div>
            <div className="rounded-2xl border border-[#E9DDF5] dark:border-purple-800 bg-[#FAF5FF] dark:bg-[#160D2B] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-300">ER by Reach</p>
              <p className="mt-1 text-2xl font-extrabold font-mono text-[#EC4899] tabular-nums">
                {typeof calc.byReach === 'number' ? `${calc.byReach.toFixed(2)}%` : '—'}
              </p>
            </div>
          </div>
          <p className="text-xs font-mono text-[#78678F] dark:text-purple-300/80">
            Formula: (({reactions} + {comments} + {shares}) ÷ {followers}) × 100 = {(calc.byFollowers || 0).toFixed(2)}%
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
          <span>{copied ? 'Copied' : 'Copy Result'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setFollowers('');
            setReactions('0');
            setComments('0');
            setShares('0');
            setReach('0');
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
