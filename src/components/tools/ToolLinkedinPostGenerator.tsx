import React, { useState } from 'react';
import { Check, Copy, RotateCcw, Sparkles } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/browserHelpers';

export const ToolLinkedinPostGenerator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [takeaway, setTakeaway] = useState('');
  const [format, setFormat] = useState('Lessons Learned');
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    const t = topic.trim();
    if (!t) {
      setError('Enter the main topic for your LinkedIn post.');
      return;
    }
    setError('');
    const lesson = takeaway.trim() || 'Clarity and consistent execution beat complexity every single week.';
    const templates: Record<string, string> = {
      'Lessons Learned': `Most teams overcomplicate ${t}.\n\nHere are 3 practical lessons from working through it firsthand:\n\n1. Start with the simplest repeatable process before adding tools.\n2. Track one clear signal that matches your actual business goal.\n3. Review progress weekly and remove friction early.\n\nKey takeaway: ${lesson}\n\nHow is your team approaching ${t} this quarter?`,
      'How-To Framework': `A practical 3-step framework for ${t}:\n\nStep 1: Define the outcome and audience clearly before drafting.\nStep 2: Build one focused workflow your team can maintain consistently.\nStep 3: Refine based on real feedback rather than assumptions.\n\n${lesson}\n\nBookmark this post if you are planning ${t} soon.`,
      'Short Insight': `One underrated truth about ${t}:\n\n${lesson}\n\nSmall, thoughtful improvements compound much faster than occasional big pushes.\n\nWhat would you add from your experience?`,
    };
    setDraft(templates[format] || templates['Lessons Learned']);
  };

  const handleCopy = async () => {
    if (!draft) return;
    if (await copyTextToClipboard(draft)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="lip-topic" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Post Topic *
          </label>
          <input
            id="lip-topic"
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. remote team onboarding"
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="lip-takeaway" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Main Takeaway (optional)
          </label>
          <input
            id="lip-takeaway"
            type="text"
            value={takeaway}
            onChange={(e) => setTakeaway(e.target.value)}
            placeholder="e.g. Written checklists save 5+ hours/week"
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="lip-fmt" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Post Structure
          </label>
          <select
            id="lip-fmt"
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          >
            <option>Lessons Learned</option>
            <option>How-To Framework</option>
            <option>Short Insight</option>
          </select>
        </div>
      </div>

      {error && <p role="alert" className="text-xs font-semibold text-red-600 dark:text-red-400">{error}</p>}

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleGenerate}
          className="brand-gradient-bg text-white text-sm font-bold px-6 py-2.5 rounded-xl inline-flex items-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>Generate Post Draft</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setTopic('');
            setTakeaway('');
            setDraft('');
            setError('');
          }}
          className="px-4 py-2.5 rounded-xl border border-[#E9DDF5] dark:border-purple-800 text-sm font-semibold text-[#24133F] dark:text-purple-100 inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>

      {draft && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#E9DDF5] dark:border-purple-800 bg-[#FAF5FF] dark:bg-[#160D2B] p-4 space-y-3">
            <textarea
              rows={9}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              aria-label="Editable LinkedIn post draft"
              className="w-full rounded-xl bg-white dark:bg-[#20143B] border border-[#E9DDF5] dark:border-purple-800 p-3.5 text-sm leading-relaxed text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className={`font-mono ${draft.length > 3000 ? 'text-red-600 font-bold' : 'text-[#78678F] dark:text-purple-300'}`}>
                {draft.length} / 3,000 characters
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="brand-gradient-bg text-white px-4 py-2 rounded-xl font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied Draft' : 'Copy Post'}</span>
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E9DDF5] dark:border-purple-800/60 bg-white dark:bg-[#20143B] p-4 space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#EC4899]">
              Approx. Feed Preview Before &ldquo;...see more&rdquo; (~210 chars)
            </p>
            <p className="text-sm text-[#24133F] dark:text-purple-100 whitespace-pre-line">
              {draft.slice(0, 210)}
              {draft.length > 210 ? ' ...see more' : ''}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
