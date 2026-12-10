import React, { useState } from 'react';
import { Check, Copy, RotateCcw, Youtube } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/browserHelpers';

type TitleTone = 'How-To Tutorial' | 'Curiosity' | 'Listicle' | 'Authority & Review' | 'Comparison' | 'Story / Vlog';

function buildYoutubeTitles(topic: string, tone: TitleTone, audience: string, includeYear: boolean): string[] {
  const clean = topic.trim();
  const titleCase = clean.charAt(0).toUpperCase() + clean.slice(1);
  const forAud = audience.trim() ? ` for ${audience.trim()}` : '';
  const yr = includeYear ? ' (2026)' : '';

  const patterns: Record<TitleTone, string[]> = {
    'How-To Tutorial': [
      `How to Master ${titleCase}${forAud} (Step-by-Step Guide)${yr}`,
      `${titleCase} Explained Simply${forAud}${yr}`,
      `Complete ${titleCase} Tutorial${forAud} — Start Here`,
      `Learn ${titleCase} in 10 Minutes (No Fluff)${yr}`,
      `${titleCase}: The Beginner Workflow That Actually Works`,
      `How to Fix Common ${titleCase} Mistakes Fast`,
      `Step-by-Step ${titleCase} Setup${forAud}${yr}`,
      `The Only ${titleCase} Guide You Need${yr}`,
    ],
    Curiosity: [
      `Why Most People Get ${titleCase} Wrong`,
      `I Tested ${titleCase} for 30 Days — Honest Results`,
      `The Hidden Detail That Changes Everything in ${titleCase}`,
      `Stop Doing ${titleCase} Like This (Try This Instead)`,
      `What Nobody Tells You About ${titleCase}${forAud}`,
      `Is ${titleCase} Still Worth It${yr}?`,
      `I Simplified My ${titleCase} Setup and Here Is What Happened`,
      `The Real Reason Your ${titleCase} Feels Stuck`,
    ],
    Listicle: [
      `7 Practical ${titleCase} Tips${forAud}${yr}`,
      `5 ${titleCase} Mistakes Costing You Time`,
      `10 Essential ${titleCase} Rules for Better Results`,
      `6 Simple ${titleCase} Upgrades You Can Make Today`,
      `5 Things I Wish I Knew Before Starting ${titleCase}`,
      `8 Smart ${titleCase} Ideas${forAud}${yr}`,
      `4 Fast Wins to Improve Your ${titleCase}`,
      `Top 5 ${titleCase} Tools & Workflows${yr}`,
    ],
    'Authority & Review': [
      `Honest ${titleCase} Review After Real Daily Use${yr}`,
      `${titleCase} Deep Dive: Pros, Cons & Verdict`,
      `The Smart Way to Approach ${titleCase}${forAud}`,
      `Everything You Should Know About ${titleCase} Before Starting`,
      `${titleCase} Breakdown: What Works vs. What Wastes Time`,
      `My Unfiltered Opinion on ${titleCase}${yr}`,
      `A Realistic Guide to ${titleCase}${forAud}`,
      `${titleCase} Checklist: Quality Standards That Matter`,
    ],
    Comparison: [
      `Beginner vs. Pro: ${titleCase} Side by Side`,
      `Free vs. Paid ${titleCase} — Which Should You Pick?`,
      `${titleCase}: Simple Method vs. Advanced Method`,
      `Before & After Upgrading My ${titleCase} Workflow`,
      `Old Way vs. Modern Way to Handle ${titleCase}${yr}`,
      `Which ${titleCase} Strategy Fits${forAud || ' You'} Best?`,
      `Budget ${titleCase} vs. Studio Setup: Real Comparison`,
      `${titleCase} Myths vs. Proven Facts`,
    ],
    'Story / Vlog': [
      `Behind the Scenes of My ${titleCase} Process`,
      `How I Built a Consistent ${titleCase} Routine`,
      `A Week Practicing ${titleCase} (Real Lessons Learned)`,
      `Starting ${titleCase} From Scratch${forAud}`,
      `What Changed When I Took ${titleCase} Seriously`,
      `Inside My Real-World ${titleCase} Desk & Workflow`,
      `From Overwhelmed to Organized: My ${titleCase} Journey`,
      `Day in the Life Working on ${titleCase}${yr}`,
    ],
  };

  return patterns[tone].map((t) => t.replace(/\s+/g, ' ').trim());
}

export const ToolYoutubeTitleGenerator: React.FC = () => {
  const [topic, setTopic] = useState('smartphone video lighting');
  const [tone, setTone] = useState<TitleTone>('How-To Tutorial');
  const [audience, setAudience] = useState('Beginners');
  const [includeYear, setIncludeYear] = useState(true);
  const [error, setError] = useState('');
  const [titles, setTitles] = useState<string[]>(() =>
    buildYoutubeTitles('smartphone video lighting', 'How-To Tutorial', 'Beginners', true)
  );
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      setError('Enter your YouTube video topic first.');
      return;
    }
    setError('');
    setTitles(buildYoutubeTitles(topic, tone, audience, includeYear));
  };

  const handleCopy = async (idx: number, title: string) => {
    if (await copyTextToClipboard(title)) {
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1600);
    }
  };

  const handleReset = () => {
    setTopic('');
    setAudience('');
    setTone('How-To Tutorial');
    setIncludeYear(true);
    setTitles([]);
    setError('');
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleGenerate} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="yt-topic" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Video Topic / Core Keyword
            </label>
            <input
              id="yt-topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Notion weekly planner"
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white"
            />
          </div>

          <div>
            <label htmlFor="yt-tone" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Title Style / Tone
            </label>
            <select
              id="yt-tone"
              value={tone}
              onChange={(e) => setTone(e.target.value as TitleTone)}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white"
            >
              {(['How-To Tutorial', 'Curiosity', 'Listicle', 'Authority & Review', 'Comparison', 'Story / Vlog'] as TitleTone[]).map(
                (t) => <option key={t} value={t}>{t}</option>
              )}
            </select>
          </div>

          <div>
            <label htmlFor="yt-aud" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Target Audience (Optional)
            </label>
            <input
              id="yt-aud"
              type="text"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              placeholder="e.g., Beginners, Small Businesses"
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white"
            />
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-sm font-medium text-[#24143D] dark:text-purple-100 cursor-pointer">
          <input
            type="checkbox"
            checked={includeYear}
            onChange={(e) => setIncludeYear(e.target.checked)}
            className="w-4 h-4 accent-[#6D28D9]"
          />
          <span>Include freshness year tag (2026) where appropriate</span>
        </label>

        {error && <p role="alert" className="text-sm font-semibold text-red-600 dark:text-red-400">{error}</p>}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="brand-gradient-bg text-white text-sm font-bold px-6 py-2.5 rounded-xl inline-flex items-center gap-2 cursor-pointer"
          >
            <Youtube className="w-4 h-4" />
            <span>Generate Video Titles</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2.5 rounded-xl border border-purple-200 dark:border-purple-800 text-sm font-semibold text-slate-600 dark:text-purple-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>
      </form>

      {titles.length > 0 && (
        <div className="pt-5 border-t border-purple-100 dark:border-purple-800/60 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[#24143D] dark:text-white">
              Editable YouTube Title Ideas ({titles.length})
            </h2>
            <span className="text-xs text-slate-500 dark:text-purple-300/75">
              Optimal mobile length: ≤65 chars · YouTube hard cap: 100 chars
            </span>
          </div>

          <div className="space-y-2.5">
            {titles.map((title, idx) => {
              const len = title.length;
              const statusText =
                len > 100 ? 'Over 100-char limit' : len <= 65 ? 'Ideal mobile length' : 'May wrap on small screens';
              const statusColor =
                len > 100
                  ? 'text-red-600 dark:text-red-400'
                  : len <= 65
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-amber-400';

              return (
                <div
                  key={idx}
                  className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-xl border border-purple-100 dark:border-purple-800/60 p-3 flex flex-col sm:flex-row sm:items-center gap-2.5"
                >
                  <input
                    type="text"
                    value={title}
                    onChange={(e) =>
                      setTitles((prev) => prev.map((item, i) => (i === idx ? e.target.value : item)))
                    }
                    aria-label={`Editable YouTube title ${idx + 1}`}
                    className="flex-1 bg-white dark:bg-[#20143B] rounded-lg border border-purple-100 dark:border-purple-800/70 px-3 py-2 text-sm font-semibold text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
                  />
                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                    <span className={`text-xs font-mono tabular-nums font-semibold ${statusColor}`}>
                      {len}/100 · {statusText}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(idx, title)}
                      className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-700 text-xs font-bold text-[#6D28D9] dark:text-[#EC4899] inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedIdx === idx ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedIdx === idx ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
