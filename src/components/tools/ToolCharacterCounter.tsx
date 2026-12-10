import React, { useMemo, useState } from 'react';
import { Check, Copy, RotateCcw, Sparkles } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/browserHelpers';

interface LimitSpec {
  name: string;
  limit: number;
  note: string;
}

const PLATFORM_LIMITS: LimitSpec[] = [
  { name: 'TikTok Bio', limit: 80, note: 'Profile bio field' },
  { name: 'YouTube Title', limit: 100, note: 'Keep key words under 60 chars for mobile' },
  { name: 'Instagram Bio', limit: 150, note: 'Main profile bio limit' },
  { name: 'X (Twitter) Bio', limit: 160, note: 'Standard profile description' },
  { name: 'LinkedIn Headline', limit: 220, note: 'Displayed below your profile name' },
  { name: 'X (Twitter) Post', limit: 280, note: 'Standard free-tier post ceiling' },
  { name: 'Pinterest Description', limit: 500, note: 'First ~60 chars show in feed' },
  { name: 'Instagram Caption', limit: 2200, note: 'Folds after ~125 chars on mobile' },
  { name: 'LinkedIn Feed Post', limit: 3000, note: 'Folds after ~210 chars on feed' },
  { name: 'TikTok Caption', limit: 4000, note: 'Expanded caption limit' },
  { name: 'YouTube Description', limit: 5000, note: 'First ~150 chars visible above fold' },
  { name: 'Facebook Post', limit: 63206, note: 'Standard status update ceiling' },
];

export const ToolCharacterCounter: React.FC = () => {
  const [text, setText] = useState(
    'Creating consistent social content is easier when every post starts with one clear idea. Check your exact length before publishing!'
  );
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s/g, '').length;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const sentences = text.trim() ? text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length : 0;
    const paragraphs = text.trim() ? text.split(/\n+/).filter((p) => p.trim().length > 0).length : 0;
    const hashtags = (text.match(/#[\w]+/g) || []).length;
    const mentions = (text.match(/@[\w.]+/g) || []).length;
    return { chars, charsNoSpaces, words, sentences, paragraphs, hashtags, mentions };
  }, [text]);

  const handleCopy = async () => {
    if (!text) return;
    if (await copyTextToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }
  };

  const handleCleanWhitespace = () => {
    setText((prev) => prev.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim());
  };

  return (
    <div className="space-y-6">
      {/* Live Metric Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: 'Characters', value: stats.chars },
          { label: 'No Spaces', value: stats.charsNoSpaces },
          { label: 'Words', value: stats.words },
          { label: 'Sentences', value: stats.sentences },
          { label: 'Hashtags', value: stats.hashtags },
          { label: 'Mentions', value: stats.mentions },
        ].map((metric) => (
          <div
            key={metric.label}
            className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-xl border border-purple-100 dark:border-purple-800/60 p-3.5 text-center"
          >
            <p className="text-xl sm:text-2xl font-extrabold font-mono tabular-nums text-[#6D28D9] dark:text-[#06B6D4]">
              {metric.value.toLocaleString()}
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-purple-300/75 mt-0.5">
              {metric.label}
            </p>
          </div>
        ))}
      </div>

      {/* Text Editor */}
      <div className="space-y-3">
        <label htmlFor="cc-editor" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200">
          Paste or Type Your Social Media Draft
        </label>
        <textarea
          id="cc-editor"
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start typing or paste a caption, bio, title, or thread..."
          className="w-full rounded-2xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 p-4 text-sm sm:text-base text-[#24143D] dark:text-white leading-relaxed focus:border-[#6D28D9] focus:outline-none"
        />

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="brand-gradient-bg text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied Text' : 'Copy Text'}</span>
          </button>
          <button
            type="button"
            onClick={handleCleanWhitespace}
            className="px-4 py-2.5 rounded-xl border border-purple-200 dark:border-purple-800 text-xs sm:text-sm font-semibold text-[#6D28D9] dark:text-[#06B6D4] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Clean Extra Spaces</span>
          </button>
          <button
            type="button"
            onClick={() => setText('')}
            className="px-4 py-2.5 rounded-xl border border-purple-200 dark:border-purple-800 text-xs sm:text-sm font-semibold text-slate-600 dark:text-purple-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Platform Limit Matrix */}
      <div className="pt-4 border-t border-purple-100 dark:border-purple-800/60 space-y-3">
        <h2 className="text-base font-bold text-[#24143D] dark:text-white">
          Platform Character Limit Status
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {PLATFORM_LIMITS.map((spec) => {
            const remaining = spec.limit - stats.chars;
            const over = remaining < 0;
            const pct = Math.min(100, (stats.chars / spec.limit) * 100);
            return (
              <div
                key={spec.name}
                className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-xl border border-purple-100 dark:border-purple-800/60 p-3.5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#24143D] dark:text-white">{spec.name}</span>
                  <span
                    className={`text-xs font-mono font-bold tabular-nums ${
                      over ? 'text-red-600 dark:text-red-400' : 'text-emerald-700 dark:text-emerald-400'
                    }`}
                  >
                    {over ? `${Math.abs(remaining).toLocaleString()} over` : `${remaining.toLocaleString()} left`}
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-purple-200/70 dark:bg-purple-900 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      over ? 'bg-red-500' : pct > 85 ? 'bg-amber-500' : 'bg-[#6D28D9] dark:bg-[#06B6D4]'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-purple-300/75">
                  <span className="truncate">{spec.note}</span>
                  <span className="font-mono shrink-0 tabular-nums">/{spec.limit.toLocaleString()}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
