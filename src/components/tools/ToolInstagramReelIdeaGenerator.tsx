import React, { useState } from 'react';
import { Check, Copy, RotateCcw, Sparkles } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/browserHelpers';

interface ReelIdea {
  title: string;
  hook: string;
  scenes: string[];
  cta: string;
}

function buildReelIdeas(topic: string, goal: string, format: string): ReelIdea[] {
  const t = topic.trim();
  const ctas: Record<string, string> = {
    Saves: 'Save this Reel so you can revisit the steps before your next project.',
    Comments: 'Comment the step you struggle with most and I will reply with a tip.',
    Shares: 'Send this to a creator friend who is working on this right now.',
    Follows: 'Follow for practical weekly breakdowns without fluff.',
  };
  const cta = ctas[goal] || ctas.Saves;

  return [
    {
      title: `Quick ${format}: 3 Mistakes in ${t}`,
      hook: `Stop making these 3 common ${t} mistakes—#2 wastes the most time.`,
      scenes: [
        `0–3s: Show the frustrating "before" result on screen with bold text hook.`,
        `3–18s: Walk through 3 crisp fixes for ${t} (5 seconds per point).`,
        `18–25s: Flash the clean "after" result side-by-side.`,
      ],
      cta,
    },
    {
      title: `Step-by-Step Beginner Workflow for ${t}`,
      hook: `Here is the simplest 20-second workflow for ${t} if you are starting today.`,
      scenes: [
        `0–3s: Close-up action shot introducing the exact outcome.`,
        `3–20s: Three fast jump-cuts labeled Step 1, Step 2, Step 3.`,
        `20–28s: Hold on final checklist frame for easy screenshot/save.`,
      ],
      cta,
    },
    {
      title: `Before vs. After: ${t}`,
      hook: `Same ${t}, completely different result—watch what changed.`,
      scenes: [
        `0–4s: Split-screen or wipe transition showing old vs. improved version.`,
        `4–16s: Call out the 2 key adjustments using crisp captions.`,
        `16–22s: Prompt viewers to compare and test one tweak today.`,
      ],
      cta,
    },
    {
      title: `My Honest Setup / Checklist for ${t}`,
      hook: `Everything you actually need for ${t} (and what you can skip).`,
      scenes: [
        `0–3s: Overhead flat-lay or screen recording of your essentials.`,
        `3–18s: Highlight top 3 tools/habits with one-line on-screen captions.`,
        `18–24s: Quick recap card summarizing the shortlist.`,
      ],
      cta,
    },
  ];
}

export const ToolInstagramReelIdeaGenerator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [goal, setGoal] = useState('Saves');
  const [format, setFormat] = useState('Tutorial');
  const [ideas, setIdeas] = useState<ReelIdea[]>([]);
  const [error, setError] = useState('');
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleGenerate = () => {
    if (!topic.trim()) {
      setError('Enter your Reel niche or topic to build storyboard ideas.');
      return;
    }
    setError('');
    setIdeas(buildReelIdeas(topic, goal, format));
  };

  const handleCopy = async (idea: ReelIdea, idx: number) => {
    const text = `${idea.title}\nHook: ${idea.hook}\nScenes:\n${idea.scenes.map((s) => `- ${s}`).join('\n')}\nCTA: ${idea.cta}`;
    if (await copyTextToClipboard(text)) {
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1500);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="reel-topic" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Reel Niche or Topic *
          </label>
          <input
            id="reel-topic"
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. smartphone photography"
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="reel-format" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Format
          </label>
          <select
            id="reel-format"
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          >
            <option>Tutorial</option>
            <option>Behind the Scenes</option>
            <option>Myth Busting</option>
            <option>Comparison</option>
          </select>
        </div>
        <div>
          <label htmlFor="reel-goal" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Primary Goal
          </label>
          <select
            id="reel-goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          >
            <option>Saves</option>
            <option>Comments</option>
            <option>Shares</option>
            <option>Follows</option>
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
          <span>Generate Reel Storyboards</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setTopic('');
            setIdeas([]);
            setError('');
          }}
          className="px-4 py-2.5 rounded-xl border border-[#E9DDF5] dark:border-purple-800 text-sm font-semibold text-[#24133F] dark:text-purple-100 inline-flex items-center gap-1.5 cursor-pointer hover:border-[#6D28D9]"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>

      {ideas.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ideas.map((idea, idx) => (
            <div
              key={idea.title}
              className="rounded-2xl border border-[#E9DDF5] dark:border-purple-800/70 bg-[#FAF5FF] dark:bg-[#160D2B] p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-bold text-[#24133F] dark:text-white">{idea.title}</h3>
                <button
                  type="button"
                  onClick={() => handleCopy(idea, idx)}
                  className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#20143B] border border-[#E9DDF5] dark:border-purple-700 text-xs font-semibold shrink-0 inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedIdx === idx ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedIdx === idx ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <p className="text-xs text-[#6D28D9] dark:text-[#06B6D4] font-semibold">
                Opening Hook: &ldquo;{idea.hook}&rdquo;
              </p>
              <ul className="space-y-1 text-xs text-[#78678F] dark:text-purple-200/85 list-disc pl-4">
                {idea.scenes.map((scene) => (
                  <li key={scene}>{scene}</li>
                ))}
              </ul>
              <p className="text-xs text-[#24133F] dark:text-purple-100">
                <strong>CTA:</strong> {idea.cta}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
