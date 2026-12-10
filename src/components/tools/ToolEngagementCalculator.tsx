import React, { useMemo, useState } from 'react';
import { Check, Copy, Info, RotateCcw } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/browserHelpers';

export const ToolEngagementCalculator: React.FC = () => {
  const [followers, setFollowers] = useState('12500');
  const [likes, setLikes] = useState('420');
  const [comments, setComments] = useState('35');
  const [saves, setSaves] = useState('85');
  const [shares, setShares] = useState('40');
  const [reach, setReach] = useState('8400');
  const [postsCount, setPostsCount] = useState('1');
  const [copied, setCopied] = useState(false);

  const calc = useMemo(() => {
    const f = Number(followers);
    const l = Math.max(0, Number(likes) || 0);
    const c = Math.max(0, Number(comments) || 0);
    const sv = Math.max(0, Number(saves) || 0);
    const sh = Math.max(0, Number(shares) || 0);
    const r = Math.max(0, Number(reach) || 0);
    const p = Math.max(1, Number(postsCount) || 1);

    if (!Number.isFinite(f) || f <= 0) {
      return { error: 'Enter a follower count greater than 0 to calculate engagement rate.' };
    }

    const totalEngagements = l + c + sv + sh;
    const avgEngagementsPerPost = totalEngagements / p;
    const erByFollowers = (avgEngagementsPerPost / f) * 100;
    const basicEr = ((l + c) / p / f) * 100;
    const erByReach = r > 0 ? (avgEngagementsPerPost / r) * 100 : null;

    let benchmarkLabel = 'Moderate (typical for general brand pages)';
    if (erByFollowers >= 6) benchmarkLabel = 'High engagement relative to general public benchmarks';
    else if (erByFollowers >= 3) benchmarkLabel = 'Solid / healthy engagement range';
    else if (erByFollowers < 1) benchmarkLabel = 'Low engagement — review hooks, timing, and saveable value';

    return {
      error: '',
      followers: f,
      totalEngagements,
      avgEngagementsPerPost,
      erByFollowers,
      basicEr,
      erByReach,
      posts: p,
      reach: r,
      benchmarkLabel,
    };
  }, [followers, likes, comments, saves, shares, reach, postsCount]);

  const handleCopyReport = async () => {
    if (calc.error) return;
    const report = [
      `Instagram Engagement Rate Report (RajSocialBox)`,
      `Followers: ${calc.followers?.toLocaleString()}`,
      `Posts Averaged: ${calc.posts}`,
      `Total Engagements: ${calc.totalEngagements?.toLocaleString()} (Avg ${calc.avgEngagementsPerPost?.toFixed(1)}/post)`,
      `Engagement Rate by Followers (Full): ${calc.erByFollowers?.toFixed(2)}%`,
      `Engagement Rate (Likes + Comments only): ${calc.basicEr?.toFixed(2)}%`,
      typeof calc.erByReach === 'number' ? `Engagement Rate by Reach (ERR): ${calc.erByReach.toFixed(2)}%` : '',
    ]
      .filter(Boolean)
      .join('\n');

    if (await copyTextToClipboard(report)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleReset = () => {
    setFollowers('');
    setLikes('0');
    setComments('0');
    setSaves('0');
    setShares('0');
    setReach('');
    setPostsCount('1');
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-purple-50/80 dark:bg-purple-950/40 border border-purple-200/70 dark:border-purple-800/60 p-3.5 flex items-start gap-2.5 text-xs text-[#24143D]/85 dark:text-purple-100">
        <Info className="w-4 h-4 text-[#6D28D9] dark:text-[#06B6D4] shrink-0 mt-0.5" />
        <p>
          <strong>Privacy-first manual calculator:</strong> RajSocialBox does not scrape private Instagram accounts or require login. Enter verified numbers from Instagram Insights to calculate transparent engagement rates.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="er-followers" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Total Followers *
          </label>
          <input
            id="er-followers"
            type="number"
            min={1}
            value={followers}
            onChange={(e) => setFollowers(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#24143D] dark:text-white"
          />
        </div>
        <div>
          <label htmlFor="er-likes" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Likes
          </label>
          <input
            id="er-likes"
            type="number"
            min={0}
            value={likes}
            onChange={(e) => setLikes(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#24143D] dark:text-white"
          />
        </div>
        <div>
          <label htmlFor="er-comments" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Comments
          </label>
          <input
            id="er-comments"
            type="number"
            min={0}
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#24143D] dark:text-white"
          />
        </div>
        <div>
          <label htmlFor="er-posts" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Number of Posts
          </label>
          <input
            id="er-posts"
            type="number"
            min={1}
            value={postsCount}
            onChange={(e) => setPostsCount(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#24143D] dark:text-white"
          />
        </div>
        <div>
          <label htmlFor="er-saves" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Saves (Optional)
          </label>
          <input
            id="er-saves"
            type="number"
            min={0}
            value={saves}
            onChange={(e) => setSaves(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#24143D] dark:text-white"
          />
        </div>
        <div>
          <label htmlFor="er-shares" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Shares (Optional)
          </label>
          <input
            id="er-shares"
            type="number"
            min={0}
            value={shares}
            onChange={(e) => setShares(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#24143D] dark:text-white"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="er-reach" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Post Reach (Optional — unlocks Engagement Rate by Reach)
          </label>
          <input
            id="er-reach"
            type="number"
            min={0}
            value={reach}
            onChange={(e) => setReach(e.target.value)}
            placeholder="Leave empty if unknown"
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#24143D] dark:text-white"
          />
        </div>
      </div>

      {calc.error ? (
        <p role="alert" className="text-sm font-semibold text-red-600 dark:text-red-400">
          {calc.error}
        </p>
      ) : (
        <div className="pt-5 border-t border-purple-100 dark:border-purple-800/60 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-purple-300">
                Engagement Rate (Followers)
              </p>
              <p className="mt-2 text-3xl font-extrabold font-mono tabular-nums text-[#6D28D9] dark:text-[#EC4899]">
                {calc.erByFollowers!.toFixed(2)}%
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-purple-200/75">
                Likes + Comments only: <strong className="font-mono">{calc.basicEr!.toFixed(2)}%</strong>
              </p>
            </div>

            <div className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-purple-300">
                Engagement Rate by Reach
              </p>
              <p className="mt-2 text-3xl font-extrabold font-mono tabular-nums text-[#0891B2] dark:text-[#06B6D4]">
                {typeof calc.erByReach === 'number' ? `${calc.erByReach.toFixed(2)}%` : '—'}
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-purple-200/75">
                {typeof calc.erByReach === 'number' ? `Based on ${calc.reach!.toLocaleString()} reach` : 'Enter reach above to calculate'}
              </p>
            </div>

            <div className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-purple-300">
                Avg. Engagements / Post
              </p>
              <p className="mt-2 text-3xl font-extrabold font-mono tabular-nums text-[#24143D] dark:text-white">
                {calc.avgEngagementsPerPost!.toLocaleString(undefined, { maximumFractionDigits: 1 })}
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-purple-200/75">
                {calc.benchmarkLabel}
              </p>
            </div>
          </div>

          {/* Transparent Formula Breakdown */}
          <div className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-4 space-y-1.5 text-xs font-mono text-[#24143D] dark:text-purple-100">
            <p className="font-sans font-bold text-sm mb-1.5">Step-by-Step Calculation Method</p>
            <p>
              1. Total Engagements = {Number(likes) || 0} likes + {Number(comments) || 0} comments + {Number(saves) || 0} saves + {Number(shares) || 0} shares = <strong>{calc.totalEngagements!.toLocaleString()}</strong>
            </p>
            <p>
              2. Average Engagements per Post = {calc.totalEngagements!.toLocaleString()} ÷ {calc.posts} = <strong>{calc.avgEngagementsPerPost!.toFixed(2)}</strong>
            </p>
            <p>
              3. ER by Followers = ({calc.avgEngagementsPerPost!.toFixed(2)} ÷ {calc.followers!.toLocaleString()}) × 100 = <strong>{calc.erByFollowers!.toFixed(2)}%</strong>
            </p>
            {typeof calc.erByReach === 'number' && (
              <p>
                4. ER by Reach = ({calc.avgEngagementsPerPost!.toFixed(2)} ÷ {calc.reach!.toLocaleString()}) × 100 = <strong>{calc.erByReach.toFixed(2)}%</strong>
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyReport}
              className="brand-gradient-bg text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied Report' : 'Copy Summary Report'}</span>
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
