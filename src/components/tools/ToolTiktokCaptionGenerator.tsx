import React, { useState } from 'react';
import { Check, Copy, RotateCcw, Sparkles } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/browserHelpers';

export const ToolTiktokCaptionGenerator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [keywords, setKeywords] = useState('');
  const [tone, setTone] = useState('Curiosity');
  const [drafts, setDrafts] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleGenerate = () => {
    const t = topic.trim();
    if (!t) {
      setError('Describe your TikTok video topic to generate captions.');
      return;
    }
    setError('');
    const kwTags = keywords
      .split(',')
      .map((k) => k.trim().toLowerCase().replace(/[^a-z0-9]/g, ''))
      .filter(Boolean)
      .slice(0, 4)
      .map((k) => `#${k}`)
      .join(' ');
    const tagSuffix = kwTags ? `\n\n${kwTags}` : '';

    const sets: Record<string, string[]> = {
      Curiosity: [
        `Wait until the end of this ${t} tip—most people miss step 2.${tagSuffix}`,
        `I tested a simpler way to do ${t} so you don't have to guess.${tagSuffix}`,
        `Why nobody talks about this detail when starting ${t}.${tagSuffix}`,
      ],
      Educational: [
        `Quick breakdown: how to get better results with ${t} in 3 steps. Save for later.${tagSuffix}`,
        `3 practical lessons I learned about ${t} that actually stick.${tagSuffix}`,
        `Beginner checklist for ${t}—which step would you add?${tagSuffix}`,
      ],
      Casual: [
        `POV: you finally figured out ${t} without overcomplicating it.${tagSuffix}`,
        `Today's quick experiment with ${t}—honestly surprised how smooth this felt.${tagSuffix}`,
        `Drop your favorite tip for ${t} below so everyone can learn.${tagSuffix}`,
      ],
    };

    setDrafts(sets[tone] || sets.Curiosity);
  };

  const handleUpdate = (idx: number, val: string) => {
    setDrafts((prev) => prev.map((d, i) => (i === idx ? val : d)));
  };

  const handleCopy = async (text: string, idx: number) => {
    if (await copyTextToClipboard(text)) {
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1500);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="tt-topic" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Video Topic *
          </label>
          <input
            id="tt-topic"
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. desk cable management"
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="tt-kw" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Keywords (comma-separated)
          </label>
          <input
            id="tt-kw"
            type="text"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            placeholder="e.g. desksetup, tech, tips"
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="tt-tone" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Tone
          </label>
          <select
            id="tt-tone"
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          >
            <option>Curiosity</option>
            <option>Educational</option>
            <option>Casual</option>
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
          <span>Generate TikTok Captions</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setTopic('');
            setKeywords('');
            setDrafts([]);
            setError('');
          }}
          className="px-4 py-2.5 rounded-xl border border-[#E9DDF5] dark:border-purple-800 text-sm font-semibold text-[#24133F] dark:text-purple-100 inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>

      {drafts.length > 0 && (
        <div className="space-y-4">
          {drafts.map((draft, idx) => (
            <div key={idx} className="rounded-2xl border border-[#E9DDF5] dark:border-purple-800/70 bg-[#FAF5FF] dark:bg-[#160D2B] p-4 space-y-2.5">
              <textarea
                rows={3}
                value={draft}
                onChange={(e) => handleUpdate(idx, e.target.value)}
                aria-label={`Generated TikTok caption ${idx + 1}`}
                className="w-full rounded-xl bg-white dark:bg-[#20143B] border border-[#E9DDF5] dark:border-purple-800 p-3 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
              />
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className={`font-mono ${draft.length > 4000 ? 'text-red-600 font-bold' : 'text-[#78678F] dark:text-purple-300'}`}>
                  {draft.length} / 4,000 characters
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(draft, idx)}
                  className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#20143B] border border-[#E9DDF5] dark:border-purple-700 font-semibold text-[#24133F] dark:text-white inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedIdx === idx ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedIdx === idx ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
