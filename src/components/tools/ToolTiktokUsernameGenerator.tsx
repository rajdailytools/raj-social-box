import React, { useState } from 'react';
import { Check, Copy, RotateCcw, Sparkles } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/browserHelpers';

export const ToolTiktokUsernameGenerator: React.FC = () => {
  const [name, setName] = useState('');
  const [niche, setNiche] = useState('');
  const [style, setStyle] = useState('Creator');
  const [handles, setHandles] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const sanitize = (str: string) =>
    str
      .toLowerCase()
      .replace(/[^a-z0-9._]/g, '')
      .replace(/\.{2,}/g, '.')
      .replace(/^\.+|\.+$/g, '')
      .slice(0, 24);

  const handleGenerate = () => {
    const base = name.toLowerCase().replace(/[^a-z0-9]/g, '');
    const n = niche.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!base) {
      setError('Enter your name, brand, or keyword using letters or numbers.');
      return;
    }
    setError('');
    const suffixes: Record<string, string[]> = {
      Creator: ['tok', 'daily', 'clips', 'creates', 'hq', 'vids', 'notes', 'live'],
      Minimal: ['studio', 'co', 'edit', 'lab', 'by', 'it', 'now', 'space'],
      Playful: ['vibes', 'mode', 'corner', 'world', 'crew', 'club', 'spark', 'flow'],
    };
    const pool = suffixes[style] || suffixes.Creator;
    const raw = [
      `${base}${n}`,
      `${base}.${n || pool[0]}`,
      `${base}_${pool[1]}`,
      `its${base}`,
      `${base}${pool[2]}`,
      `real${base}`,
      `${base}.${pool[3]}`,
      `${base}${pool[4]}`,
      `hey${base}`,
      `${base}_${pool[5]}`,
    ];
    const clean = Array.from(new Set(raw.map(sanitize).filter((h) => h.length >= 2 && h.length <= 24)));
    setHandles(clean);
  };

  const handleCopy = async (handle: string, idx: number) => {
    if (await copyTextToClipboard(`@${handle}`)) {
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1500);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="tt-u-name" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Name / Brand Keyword *
          </label>
          <input
            id="tt-u-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. maya"
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="tt-u-niche" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Niche Word (optional)
          </label>
          <input
            id="tt-u-niche"
            type="text"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            placeholder="e.g. tech, bake, fitness"
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="tt-u-style" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Handle Style
          </label>
          <select
            id="tt-u-style"
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          >
            <option>Creator</option>
            <option>Minimal</option>
            <option>Playful</option>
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
          <span>Generate TikTok Handles</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setName('');
            setNiche('');
            setHandles([]);
            setError('');
          }}
          className="px-4 py-2.5 rounded-xl border border-[#E9DDF5] dark:border-purple-800 text-sm font-semibold text-[#24133F] dark:text-purple-100 inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>

      {handles.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs text-[#78678F] dark:text-purple-300">
            All handles validated against TikTok’s 24-character limit (letters, digits, periods, underscores). Verify live availability inside TikTok.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {handles.map((h, idx) => (
              <div
                key={h}
                className="flex items-center justify-between gap-2 rounded-xl border border-[#E9DDF5] dark:border-purple-800/70 bg-[#FAF5FF] dark:bg-[#160D2B] p-3.5"
              >
                <div className="min-w-0">
                  <p className="text-sm font-mono font-bold text-[#24133F] dark:text-white truncate">@{h}</p>
                  <p className="text-[11px] text-[#78678F] dark:text-purple-300/80">{h.length} / 24 chars</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(h, idx)}
                  className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#20143B] border border-[#E9DDF5] dark:border-purple-700 text-xs font-semibold shrink-0 cursor-pointer"
                >
                  {copiedIdx === idx ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
