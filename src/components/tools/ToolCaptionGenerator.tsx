import React, { useState } from 'react';
import { Check, Copy, RotateCcw, Sparkles } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/browserHelpers';

type CaptionTone = 'Engaging' | 'Educational' | 'Storytelling' | 'Minimalist' | 'Promotional' | 'Witty';
type CaptionLength = 'Short' | 'Medium' | 'Long';

function generateCaptions(
  topic: string,
  tone: CaptionTone,
  length: CaptionLength,
  includeCta: boolean,
  includeEmojis: boolean
): string[] {
  const clean = topic.trim();
  const capTopic = clean.charAt(0).toUpperCase() + clean.slice(1);
  const e = (sym: string) => (includeEmojis ? `${sym} ` : '');

  const ctas: Record<CaptionTone, string> = {
    Engaging: 'Which part stood out most to you? Tell me in the comments.',
    Educational: 'Save this post so you have it handy next time you need a quick refresher.',
    Storytelling: 'Have you ever experienced something similar? Share your story below.',
    Minimalist: 'Thoughts below.',
    Promotional: 'Tap the link in bio to explore full details and availability.',
    Witty: 'Drop your honest take below—no wrong answers today.',
  };

  const hooks: Record<CaptionTone, string[]> = {
    Engaging: [
      `${e('✨')}Let’s talk honestly about ${clean}.`,
      `${e('💡')}Most people overlook one key detail about ${clean}.`,
      `${e('📌')}Quick reminder if you are focused on ${clean} right now:`,
      `${e('🔥')}Here is the simplest way to rethink ${clean}.`,
      `${e('👇')}Three minutes on ${clean} that can save you hours this week.`,
    ],
    Educational: [
      `${e('📘')}A practical breakdown of ${clean} you can apply today:`,
      `${e('✅')}Stop guessing with ${clean}—start with these fundamentals.`,
      `${e('🧭')}Step-by-step guide to getting better results from ${clean}.`,
      `${e('🔎')}What actually moves the needle with ${clean}?`,
      `${e('📝')}Bookmark this quick checklist for ${clean}.`,
    ],
    Storytelling: [
      `${e('🌿')}When I first started exploring ${clean}, I made every rookie mistake possible.`,
      `${e('⏳')}A few months ago, ${clean} felt far more complicated than it needed to be.`,
      `${e('📸')}Behind the scenes of how ${clean} came together today.`,
      `${e('✨')}Small daily habits around ${clean} quietly compound into big breakthroughs.`,
      `${e('💭')}Here is the lesson ${clean} taught me this season.`,
    ],
    Minimalist: [
      `${capTopic}, simplified.`,
      `Less noise. Better ${clean}.`,
      `Today’s focus: ${clean}.`,
      `Crafted with care — ${clean}.`,
      `Notes on ${clean}.`,
    ],
    Promotional: [
      `${e('🚀')}Meet a smarter approach to ${clean}.`,
      `${e('🎉')}Ready to upgrade your ${clean} routine?`,
      `${e('⭐')}Built specifically for people who care deeply about ${clean}.`,
      `${e('📦')}Now live: everything you need for ${clean} in one place.`,
      `${e('✨')}Designed to make ${clean} effortless from day one.`,
    ],
    Witty: [
      `${e('😄')}Me: I will keep ${clean} simple. Also me: obsessing over every detail.`,
      `${e('☕')}Unpopular opinion about ${clean}—hear me out.`,
      `${e('👀')}If nobody told you today: your ${clean} deserves better.`,
      `${e('🎯')}Friendly nudge to stop overthinking ${clean} and hit publish.`,
      `${e('⚡')}Plot twist: ${clean} works better when you keep it human.`,
    ],
  };

  const midBodies: Record<CaptionTone, string> = {
    Engaging: `Instead of trying to copy everyone else, narrow in on one repeatable improvement around ${clean} and test it consistently this week.`,
    Educational: `1. Clarify your single goal for ${clean}.\n2. Remove unnecessary friction from the process.\n3. Review what worked after 7 days and refine.`,
    Storytelling: `Once we slowed down and paid attention to the fundamentals of ${clean}, the work became lighter, clearer, and far more rewarding to share.`,
    Minimalist: `Focus on clarity, consistency, and honest craft in ${clean}.`,
    Promotional: `We listened to feedback and focused on the details that genuinely save time and improve results with ${clean}.`,
    Witty: `Turns out showing up consistently with a clear point of view beats waiting for perfection every single time.`,
  };

  const longExtra = `\n\nTakeaway: Consistency around ${clean} is built on small, practical systems you can repeat even on busy days. Keep your approach clear, review audience feedback honestly, and iterate one step at a time.`;

  return hooks[tone].map((hook) => {
    const parts = [hook];
    if (length === 'Medium' || length === 'Long') {
      parts.push(midBodies[tone]);
    }
    if (length === 'Long') {
      parts.push(longExtra.trim());
    }
    if (includeCta) {
      parts.push(ctas[tone]);
    }
    return parts.join('\n\n');
  });
}

export const ToolCaptionGenerator: React.FC = () => {
  const [topic, setTopic] = useState('minimalist desk setup for focused work');
  const [tone, setTone] = useState<CaptionTone>('Engaging');
  const [length, setLength] = useState<CaptionLength>('Medium');
  const [includeCta, setIncludeCta] = useState(true);
  const [includeEmojis, setIncludeEmojis] = useState(true);
  const [error, setError] = useState('');
  const [captions, setCaptions] = useState<string[]>(() =>
    generateCaptions('minimalist desk setup for focused work', 'Engaging', 'Medium', true, true)
  );
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      setError('Please enter your post topic or photo subject.');
      return;
    }
    setError('');
    setCaptions(generateCaptions(topic, tone, length, includeCta, includeEmojis));
  };

  const handleReset = () => {
    setTopic('');
    setTone('Engaging');
    setLength('Medium');
    setIncludeCta(true);
    setIncludeEmojis(true);
    setError('');
    setCaptions([]);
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
        <div>
          <label htmlFor="cap-topic" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Post Topic or Photo Context
          </label>
          <input
            id="cap-topic"
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., behind the scenes of roasting single-origin coffee"
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-4 py-3 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="cap-tone" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Caption Tone
            </label>
            <select
              id="cap-tone"
              value={tone}
              onChange={(e) => setTone(e.target.value as CaptionTone)}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            >
              {(['Engaging', 'Educational', 'Storytelling', 'Minimalist', 'Promotional', 'Witty'] as CaptionTone[]).map(
                (t) => (
                  <option key={t} value={t}>{t}</option>
                )
              )}
            </select>
          </div>

          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Caption Length
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(['Short', 'Medium', 'Long'] as CaptionLength[]).map((len) => (
                <button
                  key={len}
                  type="button"
                  onClick={() => setLength(len)}
                  className={`py-2.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    length === len
                      ? 'brand-gradient-bg text-white border-transparent'
                      : 'bg-[#FAF5FF] dark:bg-[#160D2B] border-purple-200 dark:border-purple-800 text-[#24143D] dark:text-purple-100'
                  }`}
                >
                  {len}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <label className="inline-flex items-center gap-2 text-sm font-medium text-[#24143D] dark:text-purple-100 cursor-pointer">
            <input
              type="checkbox"
              checked={includeCta}
              onChange={(e) => setIncludeCta(e.target.checked)}
              className="w-4 h-4 accent-[#6D28D9]"
            />
            <span>Include conversation CTA</span>
          </label>
          <label className="inline-flex items-center gap-2 text-sm font-medium text-[#24143D] dark:text-purple-100 cursor-pointer">
            <input
              type="checkbox"
              checked={includeEmojis}
              onChange={(e) => setIncludeEmojis(e.target.checked)}
              className="w-4 h-4 accent-[#6D28D9]"
            />
            <span>Include opening emojis</span>
          </label>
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
            <span>Generate Captions</span>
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

      {captions.length > 0 && (
        <div className="pt-6 border-t border-purple-100 dark:border-purple-800/60 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[#24143D] dark:text-white">
              Editable Caption Drafts ({captions.length})
            </h2>
            <span className="text-xs text-slate-500 dark:text-purple-300/75">
              Instagram cap: 2,200 chars · First ~125 chars show above &ldquo;more&rdquo;
            </span>
          </div>

          <div className="space-y-4">
            {captions.map((cap, idx) => (
              <div
                key={idx}
                className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-4 space-y-3"
              >
                <textarea
                  value={cap}
                  onChange={(e) =>
                    setCaptions((prev) => prev.map((c, i) => (i === idx ? e.target.value : c)))
                  }
                  rows={length === 'Long' ? 6 : length === 'Medium' ? 4 : 2}
                  aria-label={`Editable Instagram caption ${idx + 1}`}
                  className="w-full bg-white dark:bg-[#20143B] rounded-xl border border-purple-100 dark:border-purple-800/70 p-3.5 text-sm text-[#24143D] dark:text-white leading-relaxed focus:border-[#6D28D9] focus:outline-none"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-purple-300/75">
                    {cap.length} / 2,200 chars · {cap.trim().split(/\s+/).filter(Boolean).length} words
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(idx, cap)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-700 text-xs font-bold text-[#6D28D9] dark:text-[#EC4899] hover:bg-purple-50 dark:hover:bg-purple-900/40 cursor-pointer"
                  >
                    {copiedIdx === idx ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedIdx === idx ? 'Copied' : 'Copy Caption'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-slate-500 dark:text-purple-300/70">
            Note: RajSocialBox is an independent creator tool and is not officially affiliated with Instagram or Meta.
          </p>
        </div>
      )}
    </div>
  );
};
