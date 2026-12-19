import React, { useState } from 'react';
import { Check, Copy, RotateCcw, Sparkles } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/browserHelpers';

interface PinDraft {
  title: string;
  description: string;
}

export const ToolPinterestPinGenerator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [keyword, setKeyword] = useState('');
  const [audience, setAudience] = useState('beginners');
  const [pins, setPins] = useState<PinDraft[]>([]);
  const [error, setError] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleGenerate = () => {
    const t = topic.trim();
    if (!t) {
      setError('Enter your Pin topic to generate titles and descriptions.');
      return;
    }
    setError('');
    const kw = keyword.trim() || t;
    const aud = audience.trim() || 'creators';
    const generated: PinDraft[] = [
      {
        title: `${t}: Simple Step-by-Step Guide for ${aud}`.slice(0, 100),
        description: `Looking for practical ideas for ${kw}? Save this quick guide to ${t} built specifically for ${aud}. Explore clear tips, checklists, and actionable inspiration you can apply right away. Tap to read the full resource.`.slice(0, 500),
      },
      {
        title: `Easy ${t} Ideas You Can Try Today`.slice(0, 100),
        description: `Discover simple, clutter-free ${kw} inspiration designed to help ${aud} save time and get better results. Pin this to your board so it is always easy to find when planning your next project.`.slice(0, 500),
      },
      {
        title: `Complete ${t} Checklist (${kw})`.slice(0, 100),
        description: `Stay organized with this straightforward ${t} checklist covering the essentials of ${kw}. Ideal for ${aud} who want clean, practical steps without overwhelm. Save this Pin for future reference.`.slice(0, 500),
      },
    ];
    setPins(generated);
  };

  const handleCopy = async (text: string, key: string) => {
    if (await copyTextToClipboard(text)) {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1500);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="pin-topic" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Pin Topic *
          </label>
          <input
            id="pin-topic"
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. Small Home Office Layout"
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="pin-kw" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Primary Search Keyword
          </label>
          <input
            id="pin-kw"
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="e.g. desk setup ideas"
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="pin-aud" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Target Audience
          </label>
          <input
            id="pin-aud"
            type="text"
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            placeholder="e.g. remote workers"
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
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
          <span>Generate Pin Copy</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setTopic('');
            setKeyword('');
            setPins([]);
            setError('');
          }}
          className="px-4 py-2.5 rounded-xl border border-[#E9DDF5] dark:border-purple-800 text-sm font-semibold text-[#24133F] dark:text-purple-100 inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>

      {pins.length > 0 && (
        <div className="space-y-4">
          {pins.map((pin, idx) => (
            <div key={idx} className="rounded-2xl border border-[#E9DDF5] dark:border-purple-800/70 bg-[#FAF5FF] dark:bg-[#160D2B] p-5 space-y-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold uppercase tracking-wider text-[#EC4899]">Pin Title ({pin.title.length}/100)</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(pin.title, `t-${idx}`)}
                    className="text-[#6D28D9] dark:text-[#06B6D4] font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    {copiedKey === `t-${idx}` ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === `t-${idx}` ? 'Copied' : 'Copy Title'}</span>
                  </button>
                </div>
                <input
                  type="text"
                  value={pin.title}
                  onChange={(e) => setPins((prev) => prev.map((p, i) => (i === idx ? { ...p, title: e.target.value } : p)))}
                  aria-label={`Pin title ${idx + 1}`}
                  className="w-full rounded-xl bg-white dark:bg-[#20143B] border border-[#E9DDF5] dark:border-purple-800 px-3 py-2 text-sm font-semibold text-[#24133F] dark:text-white"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold uppercase tracking-wider text-[#6D28D9] dark:text-purple-300">Pin Description ({pin.description.length}/500)</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(pin.description, `d-${idx}`)}
                    className="text-[#6D28D9] dark:text-[#06B6D4] font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    {copiedKey === `d-${idx}` ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === `d-${idx}` ? 'Copied' : 'Copy Description'}</span>
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={pin.description}
                  onChange={(e) => setPins((prev) => prev.map((p, i) => (i === idx ? { ...p, description: e.target.value } : p)))}
                  aria-label={`Pin description ${idx + 1}`}
                  className="w-full rounded-xl bg-white dark:bg-[#20143B] border border-[#E9DDF5] dark:border-purple-800 p-3 text-sm text-[#24133F] dark:text-white"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
