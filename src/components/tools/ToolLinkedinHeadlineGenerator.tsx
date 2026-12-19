import React, { useState } from 'react';
import { Check, Copy, RotateCcw, Sparkles } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/browserHelpers';

export const ToolLinkedinHeadlineGenerator: React.FC = () => {
  const [role, setRole] = useState('');
  const [audience, setAudience] = useState('');
  const [outcome, setOutcome] = useState('');
  const [keywords, setKeywords] = useState('');
  const [headlines, setHeadlines] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleGenerate = () => {
    const r = role.trim();
    const a = audience.trim();
    const o = outcome.trim();
    if (!r || !a) {
      setError('Enter both your role/title and the audience you help.');
      return;
    }
    setError('');
    const kw = keywords.trim() ? ` | ${keywords.trim()}` : '';
    const goal = o || 'build sustainable systems and measurable growth';
    const raw = [
      `${r} | Helping ${a} ${goal}${kw}`,
      `Helping ${a} ${goal} | ${r}${kw}`,
      `${r} focused on ${goal} for ${a}${kw}`,
      `${r} for ${a} · Practical guidance to ${goal}${kw}`,
      `${r} | ${a} Strategy & Execution${kw}`,
    ].map((s) => s.slice(0, 220));
    setHeadlines(raw);
  };

  const handleCopy = async (txt: string, idx: number) => {
    if (await copyTextToClipboard(txt)) {
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1500);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="li-role" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Your Role or Title *
          </label>
          <input
            id="li-role"
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="e.g. Product Designer"
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="li-aud" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Audience You Help *
          </label>
          <input
            id="li-aud"
            type="text"
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            placeholder="e.g. SaaS founders & lean teams"
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="li-out" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Core Outcome / Value
          </label>
          <input
            id="li-out"
            type="text"
            value={outcome}
            onChange={(e) => setOutcome(e.target.value)}
            placeholder="e.g. simplify onboarding and improve retention"
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="li-kw" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Specialty Keywords (optional)
          </label>
          <input
            id="li-kw"
            type="text"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            placeholder="e.g. UX Research, Design Systems"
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
          <span>Generate LinkedIn Headlines</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setRole('');
            setAudience('');
            setOutcome('');
            setKeywords('');
            setHeadlines([]);
            setError('');
          }}
          className="px-4 py-2.5 rounded-xl border border-[#E9DDF5] dark:border-purple-800 text-sm font-semibold text-[#24133F] dark:text-purple-100 inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>

      {headlines.length > 0 && (
        <div className="space-y-3">
          {headlines.map((h, idx) => (
            <div key={idx} className="rounded-2xl border border-[#E9DDF5] dark:border-purple-800/70 bg-[#FAF5FF] dark:bg-[#160D2B] p-4 space-y-2.5">
              <textarea
                rows={2}
                value={h}
                onChange={(e) => setHeadlines((prev) => prev.map((x, i) => (i === idx ? e.target.value : x)))}
                aria-label={`Generated LinkedIn headline ${idx + 1}`}
                className="w-full rounded-xl bg-white dark:bg-[#20143B] border border-[#E9DDF5] dark:border-purple-800 p-3 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
              />
              <div className="flex items-center justify-between text-xs">
                <span className={`font-mono ${h.length > 220 ? 'text-red-600 font-bold' : 'text-[#78678F] dark:text-purple-300'}`}>
                  {h.length} / 220 characters
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(h, idx)}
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
