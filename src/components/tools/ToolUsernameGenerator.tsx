import React, { useMemo, useState } from 'react';
import { AtSign, Check, Copy, Info, RotateCcw } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/browserHelpers';

type HandleStyle = 'Minimalist' | 'Aesthetic' | 'Brand / Studio' | 'Creator / Vlog' | 'Playful' | 'Professional';

function sanitizeWord(input: string): string {
  return input.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function validateInstagramHandle(handle: string): { valid: boolean; reason: string } {
  if (!handle) return { valid: false, reason: 'Empty handle' };
  if (handle.length > 30) return { valid: false, reason: 'Exceeds 30 characters' };
  if (!/^[a-z0-9._]+$/.test(handle)) return { valid: false, reason: 'Invalid characters' };
  if (handle.startsWith('.') || handle.endsWith('.')) return { valid: false, reason: 'Cannot start or end with a period' };
  if (handle.includes('..')) return { valid: false, reason: 'Cannot contain consecutive periods' };
  return { valid: true, reason: 'Valid Instagram format' };
}

function generateHandles(keyword: string, niche: string, style: HandleStyle, separator: '' | '.' | '_'): string[] {
  const base = sanitizeWord(keyword);
  const sub = sanitizeWord(niche);
  if (!base) return [];

  const s = separator;
  const sets: Record<HandleStyle, string[]> = {
    Minimalist: [
      `by${s}${base}`,
      `${base}${s}co`,
      `its${s}${base}`,
      `${base}${s}notes`,
      `only${s}${base}`,
      `hey${s}${base}`,
      `${base}${s}daily`,
      `real${s}${base}`,
      `${base}${s}edit`,
      `the${s}${base}`,
      `${base}${s}line`,
      `${base}${s}space`,
    ],
    Aesthetic: [
      `${base}${s}aura`,
      `${base}${s}journal`,
      `soft${s}${base}`,
      `${base}${s}muse`,
      `velvet${s}${base}`,
      `${base}${s}archive`,
      `dear${s}${base}`,
      `${base}${s}mood`,
      `studio${s}${base}`,
      `${base}${s}frames`,
      `pure${s}${base}`,
      `${base}${s}atelier`,
    ],
    'Brand / Studio': [
      `${base}${s}hq`,
      `${base}${s}studio`,
      `shop${s}${base}`,
      `${base}${s}official`,
      `get${s}${base}`,
      `${base}${s}labs`,
      `${base}${s}works`,
      `meet${s}${base}`,
      `${base}${s}brand`,
      `${base}${s}craft`,
      `${base}${s}group`,
      `try${s}${base}`,
    ],
    'Creator / Vlog': [
      `${base}${s}creates`,
      `${base}${s}vlogs`,
      `${base}${s}stories`,
      `${base}${s}media`,
      `watch${s}${base}`,
      `${base}${s}clips`,
      `${base}${s}hub`,
      `with${s}${base}`,
      `${base}${s}reels`,
      `lifeof${s}${base}`,
      `${base}${s}lens`,
      `${base}${s}onair`,
    ],
    Playful: [
      `hello${s}${base}`,
      `ohhey${s}${base}`,
      `${base}${s}vibes`,
      `${base}${s}spark`,
      `go${s}${base}`,
      `${base}${s}pop`,
      `heythere${s}${base}`,
      `${base}${s}club`,
      `${base}${s}joy`,
      `team${s}${base}`,
      `${base}${s}buzz`,
      `my${s}${base}`,
    ],
    Professional: [
      `${base}${s}pro`,
      `${base}${s}digital`,
      `${base}${s}advisory`,
      `${base}${s}insights`,
      `${base}${s}strategy`,
      `ask${s}${base}`,
      `${base}${s}consult`,
      `${base}${s}media`,
      `${base}${s}network`,
      `${base}${s}desk`,
      `${base}${s}guide`,
      `${base}${s}expert`,
    ],
  };

  const candidates = [...sets[style]];
  if (sub) {
    candidates.unshift(
      `${base}${s}${sub}`,
      `${sub}${s}by${s}${base}`,
      `${base}${s}${sub}${s}hq`,
      `${base}${s}${sub}${s}studio`
    );
  }

  return Array.from(
    new Set(
      candidates
        .map((c) => c.replace(/\.{2,}/g, '.').replace(/^\.+|\.+$/g, '').slice(0, 30))
        .filter((c) => validateInstagramHandle(c).valid)
    )
  );
}

export const ToolUsernameGenerator: React.FC = () => {
  const [keyword, setKeyword] = useState('rajsocial');
  const [niche, setNiche] = useState('creator');
  const [style, setStyle] = useState<HandleStyle>('Minimalist');
  const [separator, setSeparator] = useState<'' | '.' | '_'>('.');
  const [customCheck, setCustomCheck] = useState('');
  const [copiedHandle, setCopiedHandle] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handles = useMemo(
    () => generateHandles(keyword, niche, style, separator),
    [keyword, niche, style, separator]
  );

  const customValidation = customCheck.trim()
    ? validateInstagramHandle(customCheck.trim().replace(/^@/, ''))
    : null;

  const handleCopy = async (handle: string) => {
    if (await copyTextToClipboard(`@${handle}`)) {
      setCopiedHandle(handle);
      setTimeout(() => setCopiedHandle(null), 1600);
    }
  };

  const handleReset = () => {
    setKeyword('');
    setNiche('');
    setStyle('Minimalist');
    setSeparator('.');
    setCustomCheck('');
    setError('');
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-purple-50/80 dark:bg-purple-950/40 border border-purple-200/70 dark:border-purple-800/60 p-3.5 flex items-start gap-2.5 text-xs text-[#24143D]/85 dark:text-purple-100">
        <Info className="w-4 h-4 text-[#6D28D9] dark:text-[#06B6D4] shrink-0 mt-0.5" />
        <p>
          <strong>Format validation vs. availability:</strong> Every handle below is validated against Instagram’s 30-character and syntax rules. Because Instagram does not offer a public bulk availability API, please confirm live availability inside Instagram before committing.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label htmlFor="un-keyword" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Name or Brand Word
          </label>
          <input
            id="un-keyword"
            type="text"
            value={keyword}
            onChange={(e) => {
              setKeyword(e.target.value);
              setError('');
            }}
            placeholder="e.g., priya, novacraft"
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="un-niche" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Niche Word (Optional)
          </label>
          <input
            id="un-niche"
            type="text"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            placeholder="e.g., design, fitness, coffee"
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="un-style" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Handle Style
          </label>
          <select
            id="un-style"
            value={style}
            onChange={(e) => setStyle(e.target.value as HandleStyle)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          >
            {(['Minimalist', 'Aesthetic', 'Brand / Studio', 'Creator / Vlog', 'Playful', 'Professional'] as HandleStyle[]).map(
              (s) => (
                <option key={s} value={s}>{s}</option>
              )
            )}
          </select>
        </div>

        <div>
          <label htmlFor="un-sep" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Separator
          </label>
          <select
            id="un-sep"
            value={separator}
            onChange={(e) => setSeparator(e.target.value as '' | '.' | '_')}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          >
            <option value=".">Period (name.studio)</option>
            <option value="_">Underscore (name_studio)</option>
            <option value="">None (namestudio)</option>
          </select>
        </div>
      </div>

      {/* Custom Username Validator */}
      <div className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex-1">
          <label htmlFor="un-validate" className="block text-xs font-bold text-[#24143D] dark:text-white mb-1">
            Validate Your Own Handle Idea
          </label>
          <input
            id="un-validate"
            type="text"
            value={customCheck}
            onChange={(e) => setCustomCheck(e.target.value)}
            placeholder="Type any handle to check Instagram syntax rules..."
            className="w-full rounded-xl bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-800 px-3.5 py-2 text-sm font-mono text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
        {customValidation && (
          <div className="text-xs font-mono shrink-0 sm:pt-5">
            <span className={customValidation.valid ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-red-600 dark:text-red-400 font-bold'}>
              {customValidation.valid ? 'PASS' : 'INVALID'}: {customValidation.reason} ({customCheck.trim().replace(/^@/, '').length}/30)
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => {
            if (!keyword.trim()) setError('Enter a name or brand word above to generate username ideas.');
          }}
          className="brand-gradient-bg text-white text-sm font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-2 cursor-pointer"
        >
          <AtSign className="w-4 h-4" />
          <span>Refresh Ideas</span>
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

      {error && <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">{error}</p>}

      {handles.length > 0 && (
        <div className="pt-5 border-t border-purple-100 dark:border-purple-800/60">
          <h2 className="text-base font-bold text-[#24143D] dark:text-white mb-4">
            Rule-Validated Username Ideas ({handles.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {handles.map((handle) => (
              <div
                key={handle}
                className="flex items-center justify-between gap-2 bg-[#FAF5FF] dark:bg-[#160D2B] rounded-xl border border-purple-100 dark:border-purple-800/60 px-3.5 py-2.5"
              >
                <div className="min-w-0">
                  <p className="text-sm font-mono font-semibold text-[#24143D] dark:text-white truncate">
                    @{handle}
                  </p>
                  <p className="text-[11px] font-mono text-slate-500 dark:text-purple-300/70 tabular-nums">
                    {handle.length}/30 chars · Valid syntax
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(handle)}
                  className="shrink-0 px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-700 text-xs font-bold text-[#6D28D9] dark:text-[#EC4899] inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedHandle === handle ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedHandle === handle ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
