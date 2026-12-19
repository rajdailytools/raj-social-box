import React, { useState } from 'react';
import { Check, Copy, RotateCcw, Sparkles } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/browserHelpers';

const STYLE_PATTERNS: Record<string, (k: string, n: string) => string[]> = {
  Authority: (k, n) => [
    `${k} Lab`,
    `${k} Blueprint`,
    `Inside ${k}`,
    `The ${k} Briefing`,
    `${k} with ${n}`,
    `Mastering ${k}`,
    `${k} Strategy Hub`,
    `Practical ${k}`,
  ],
  Creator: (k, n) => [
    `${k} Daily`,
    `Simply ${k}`,
    `${k} & ${n}`,
    `Built by ${k}`,
    `Hey ${k}`,
    `${k} Unfiltered`,
    `The ${k} Edit`,
    `${k} Notes`,
  ],
  Tech: (k, n) => [
    `${k}HQ`,
    `${k}OS`,
    `Open${k}`,
    `${k} Stack`,
    `${k} Explained`,
    `${k} Works`,
    `${k} Flow`,
    `Beyond ${k}`,
  ],
  Minimal: (k, n) => [
    `${k}.`,
    `Studio ${k}`,
    `North ${k}`,
    `${k} Co.`,
    `Kind ${k}`,
    `Pure ${k}`,
    `${k} Journal`,
    `${n} by ${k}`,
  ],
};

export const ToolYoutubeChannelNameGenerator: React.FC = () => {
  const [keyword, setKeyword] = useState('');
  const [niche, setNiche] = useState('Tutorials');
  const [style, setStyle] = useState<string>('Creator');
  const [names, setNames] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleGenerate = () => {
    const clean = keyword.trim();
    if (!clean) {
      setError('Enter a brand word, topic, or creator name to generate channel name ideas.');
      return;
    }
    setError('');
    const cap = clean.charAt(0).toUpperCase() + clean.slice(1);
    const capNiche = niche.trim()
      ? niche.trim().charAt(0).toUpperCase() + niche.trim().slice(1)
      : 'Studio';
    const generator = STYLE_PATTERNS[style] || STYLE_PATTERNS.Creator;
    const raw = generator(cap, capNiche);
    const unique = Array.from(new Set(raw.map((s) => s.replace(/\s+/g, ' ').trim())));
    setNames(unique);
  };

  const toHandle = (name: string) =>
    '@' + name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 30);

  const handleCopy = async (value: string, idx: number) => {
    const ok = await copyTextToClipboard(value);
    if (ok) {
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1500);
    }
  };

  const handleReset = () => {
    setKeyword('');
    setNiche('Tutorials');
    setStyle('Creator');
    setNames([]);
    setError('');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="yt-ch-keyword" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Brand / Topic Keyword *
          </label>
          <input
            id="yt-ch-keyword"
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="e.g. Pixel, Focus, Aarav"
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="yt-ch-niche" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Secondary Word / Niche
          </label>
          <input
            id="yt-ch-niche"
            type="text"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            placeholder="e.g. Code, Travel, Finance"
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="yt-ch-style" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Channel Style
          </label>
          <select
            id="yt-ch-style"
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          >
            {Object.keys(STYLE_PATTERNS).map((key) => (
              <option key={key} value={key}>{key}</option>
            ))}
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
          <span>Generate Channel Names</span>
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="px-4 py-2.5 rounded-xl border border-[#E9DDF5] dark:border-purple-800 text-sm font-semibold text-[#24133F] dark:text-purple-100 inline-flex items-center gap-1.5 cursor-pointer hover:border-[#6D28D9]"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>

      {names.length > 0 && (
        <div className="space-y-3 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#78678F] dark:text-purple-300">
            <span>Generated {names.length} channel name &amp; handle previews.</span>
            <span>Verify live availability inside YouTube Studio before launching.</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {names.map((name, idx) => (
              <div
                key={name}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#E9DDF5] dark:border-purple-800/70 bg-[#FAF5FF] dark:bg-[#160D2B] p-4"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#24133F] dark:text-white truncate">{name}</p>
                  <p className="text-xs font-mono text-[#6D28D9] dark:text-[#06B6D4] truncate">{toHandle(name)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(`${name} (${toHandle(name)})`, idx)}
                  className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#20143B] border border-[#E9DDF5] dark:border-purple-700 text-xs font-semibold text-[#24133F] dark:text-white inline-flex items-center gap-1.5 shrink-0 cursor-pointer hover:border-[#6D28D9]"
                >
                  {copiedIdx === idx ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedIdx === idx ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
