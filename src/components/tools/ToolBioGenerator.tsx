import React, { useState } from 'react';
import { Check, Copy, RotateCcw, Sparkles } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/browserHelpers';

interface PlatformSpec {
  id: string;
  label: string;
  limit: number;
  guidance: string;
}

const PLATFORMS: PlatformSpec[] = [
  { id: 'instagram', label: 'Instagram', limit: 150, guidance: '3 concise lines: Niche + Value + CTA' },
  { id: 'x', label: 'X (Twitter)', limit: 160, guidance: 'Clear positioning + topic keywords + link cue' },
  { id: 'tiktok', label: 'TikTok', limit: 80, guidance: 'Ultra-short hook + upload cadence' },
  { id: 'linkedin', label: 'LinkedIn Headline', limit: 220, guidance: 'Role | Audience helped | Key specialty' },
  { id: 'facebook', label: 'Facebook Intro', limit: 101, guidance: 'Direct business summary + website note' },
  { id: 'youtube', label: 'YouTube About (Above Fold)', limit: 150, guidance: 'First 150 chars appear in YouTube search cards' },
];

const ACCOUNT_TYPES = ['Creator', 'Business', 'Educator', 'Personal Brand', 'Agency', 'Community'];
const TONES = ['Professional', 'Friendly', 'Bold & Direct', 'Minimalist', 'Creative'];

function buildBios(
  platform: PlatformSpec,
  accountType: string,
  tone: string,
  interests: string,
  description: string,
  cta: string,
  useEmojis: boolean
): string[] {
  const cleanInterests = interests
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const primaryTopic = cleanInterests[0] || 'digital content';
  const secondaryTopic = cleanInterests[1] || cleanInterests[0] || 'practical growth';
  const desc = description.trim() || `Helping audiences master ${primaryTopic}`;
  const callToAction = cta.trim() || 'Explore guides & links below';

  const e1 = useEmojis ? '✨ ' : '';
  const e2 = useEmojis ? '🎯 ' : '';
  const e3 = useEmojis ? '👇 ' : '';
  const sep = useEmojis ? ' • ' : ' | ';

  const templates: string[] = [];

  if (platform.limit <= 101) {
    templates.push(`${e1}${primaryTopic} ${accountType.toLowerCase()} | ${desc}`);
    templates.push(`${primaryTopic}${sep}${secondaryTopic} | ${callToAction}`);
    templates.push(`${desc}. ${e3}${callToAction}`);
    templates.push(`${e2}All things ${primaryTopic} & ${secondaryTopic}`);
    templates.push(`${tone === 'Bold & Direct' ? 'No-fluff' : 'Practical'} ${primaryTopic} tips. ${callToAction}`);
    templates.push(`${primaryTopic} made simple for everyday learners.`);
  } else {
    templates.push(
      `${e1}${primaryTopic} & ${secondaryTopic}\n${e2}${desc}\n${e3}${callToAction}`
    );
    templates.push(
      `${accountType === 'Business' ? 'Building' : 'Sharing'} ${primaryTopic} with clarity.\n${desc}.\n${callToAction}`
    );
    templates.push(
      `${cleanInterests.slice(0, 3).join(sep) || primaryTopic}\n${desc}\n${e3}${callToAction}`
    );
    templates.push(
      `${tone === 'Minimalist' ? `${primaryTopic} / ${secondaryTopic}` : `${e1}${accountType} focused on ${primaryTopic}`}\n${desc}\n${callToAction}`
    );
    templates.push(
      `Helping people level up in ${primaryTopic} without the overwhelm.\n${secondaryTopic !== primaryTopic ? `Also sharing ${secondaryTopic}.\n` : ''}${e3}${callToAction}`
    );
    templates.push(
      `${desc} ${sep} ${primaryTopic}${secondaryTopic !== primaryTopic ? ` & ${secondaryTopic}` : ''} ${sep} ${callToAction}`
    );
  }

  return templates.map((t) =>
    t.length > platform.limit ? `${t.slice(0, Math.max(20, platform.limit - 1)).trim()}` : t
  );
}

export const ToolBioGenerator: React.FC = () => {
  const [platformId, setPlatformId] = useState('instagram');
  const [accountType, setAccountType] = useState('Creator');
  const [tone, setTone] = useState('Friendly');
  const [interests, setInterests] = useState('content strategy, photography, creator tools');
  const [description, setDescription] = useState('Practical workflows to grow smarter every week');
  const [cta, setCta] = useState('Free templates & guides below');
  const [useEmojis, setUseEmojis] = useState(true);
  const [error, setError] = useState('');
  const [results, setResults] = useState<string[]>(() =>
    buildBios(
      PLATFORMS[0],
      'Creator',
      'Friendly',
      'content strategy, photography, creator tools',
      'Practical workflows to grow smarter every week',
      'Free templates & guides below',
      true
    )
  );
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const activePlatform = PLATFORMS.find((p) => p.id === platformId) || PLATFORMS[0];

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!interests.trim() && !description.trim()) {
      setError('Please enter at least one interest or a brief description.');
      return;
    }
    setError('');
    setResults(buildBios(activePlatform, accountType, tone, interests, description, cta, useEmojis));
  };

  const handleReset = () => {
    setPlatformId('instagram');
    setAccountType('Creator');
    setTone('Friendly');
    setInterests('');
    setDescription('');
    setCta('');
    setUseEmojis(true);
    setError('');
    setResults([]);
  };

  const handleEditResult = (idx: number, val: string) => {
    setResults((prev) => prev.map((item, i) => (i === idx ? val : item)));
  };

  const handleCopy = async (idx: number, text: string) => {
    if (await copyTextToClipboard(text)) {
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1800);
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleGenerate} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="bio-platform" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Platform
            </label>
            <select
              id="bio-platform"
              value={platformId}
              onChange={(e) => setPlatformId(e.target.value)}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            >
              {PLATFORMS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label} ({p.limit} chars)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="bio-account" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Account Type
            </label>
            <select
              id="bio-account"
              value={accountType}
              onChange={(e) => setAccountType(e.target.value)}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            >
              {ACCOUNT_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="bio-tone" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Voice &amp; Tone
            </label>
            <select
              id="bio-tone"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            >
              {TONES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="bio-interests" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Interests / Niche Topics (comma separated)
            </label>
            <input
              id="bio-interests"
              type="text"
              value={interests}
              onChange={(e) => setInterests(e.target.value)}
              placeholder="e.g., fitness coaching, home recipes, wellness"
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="bio-cta" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Call-to-Action (Optional)
            </label>
            <input
              id="bio-cta"
              type="text"
              value={cta}
              onChange={(e) => setCta(e.target.value)}
              placeholder="e.g., Shop new collection below"
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="bio-desc" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Short Value Proposition / Description
          </label>
          <textarea
            id="bio-desc"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Who do you help and what makes your profile worth following?"
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <label className="inline-flex items-center gap-2 text-sm font-medium text-[#24143D] dark:text-purple-100 cursor-pointer">
            <input
              type="checkbox"
              checked={useEmojis}
              onChange={(e) => setUseEmojis(e.target.checked)}
              className="w-4 h-4 accent-[#6D28D9] rounded"
            />
            <span>Include subtle line emojis</span>
          </label>

          <p className="text-xs text-slate-500 dark:text-purple-300/75">
            {activePlatform.label} limit:{' '}
            <strong className="font-mono text-[#6D28D9] dark:text-[#06B6D4]">{activePlatform.limit} chars</strong> · {activePlatform.guidance}
          </p>
        </div>

        {error && (
          <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="brand-gradient-bg text-white font-bold text-sm px-6 py-3 rounded-xl inline-flex items-center gap-2 shadow-sm cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate Bio Suggestions</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-3 rounded-xl border border-purple-200 dark:border-purple-800 text-sm font-semibold text-slate-600 dark:text-purple-200 hover:bg-purple-50 dark:hover:bg-purple-900/40 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>
      </form>

      {/* Results Panel */}
      {results.length > 0 && (
        <div className="pt-6 border-t border-purple-100 dark:border-purple-800/60 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[#24143D] dark:text-white">
              Editable {activePlatform.label} Bio Suggestions ({results.length})
            </h2>
            <span className="text-xs text-slate-500 dark:text-purple-300/70">
              Click inside any bio to edit before copying
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {results.map((bio, idx) => {
              const over = bio.length > activePlatform.limit;
              const remaining = activePlatform.limit - bio.length;
              return (
                <div
                  key={idx}
                  className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-4 flex flex-col justify-between gap-3"
                >
                  <textarea
                    value={bio}
                    onChange={(e) => handleEditResult(idx, e.target.value)}
                    rows={3}
                    aria-label={`Editable bio option ${idx + 1}`}
                    className="w-full bg-white dark:bg-[#20143B] rounded-xl border border-purple-100 dark:border-purple-800/70 p-3 text-sm text-[#24143D] dark:text-white leading-relaxed focus:border-[#6D28D9] focus:outline-none resize-y"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-mono tabular-nums font-medium ${
                        over ? 'text-red-600 dark:text-red-400' : 'text-slate-500 dark:text-purple-300/75'
                      }`}
                    >
                      {bio.length} / {activePlatform.limit} chars ({over ? `${Math.abs(remaining)} over` : `${remaining} left`})
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(idx, bio)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-700 text-xs font-bold text-[#6D28D9] dark:text-[#EC4899] hover:bg-purple-50 dark:hover:bg-purple-900/40 cursor-pointer"
                    >
                      {copiedIdx === idx ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedIdx === idx ? 'Copied' : 'Copy Bio'}</span>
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
