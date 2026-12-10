import React, { useState } from 'react';
import { Check, Copy, Download, Lightbulb, RotateCcw } from 'lucide-react';
import { copyTextToClipboard, downloadTextFile } from '../../utils/browserHelpers';

interface PostIdea {
  title: string;
  angle: string;
  outline: string;
}

const INDUSTRIES = [
  'E-Commerce & Retail',
  'Fitness & Wellness',
  'Tech & Productivity',
  'Food & Hospitality',
  'Education & Coaching',
  'Photography & Creative',
  'Personal Finance',
  'Real Estate & Local Business',
  'Travel & Lifestyle',
  'Marketing & Agency',
];

const PLATFORMS = ['Instagram', 'YouTube', 'LinkedIn', 'Facebook', 'X (Twitter)', 'TikTok', 'Pinterest'];
const CONTENT_TYPES = [
  'Educational Tutorial',
  'Carousel / Step-by-Step',
  'Short Video / Reel',
  'Behind-the-Scenes',
  'Myth vs. Reality',
  'Audience Poll & Q&A',
];

function buildIdeas(industry: string, customTopic: string, platform: string, contentType: string): PostIdea[] {
  const focus = customTopic.trim() || industry.toLowerCase();
  const baseAngles = [
    {
      title: `3 Beginner Mistakes in ${focus} (and How to Fix Them)`,
      angle: `Problem -> Fix (${contentType})`,
      outline: `Open with the most expensive or common mistake in ${focus}. Show a side-by-side comparison for ${platform} viewers, then close with a 1-sentence checklist.`,
    },
    {
      title: `My Honest 15-Minute Workflow for ${focus}`,
      angle: `Process Breakdown (${platform})`,
      outline: `Walk through the exact 3 tools or steps you actually use every week for ${focus}. Keep explanations concrete with real timeframes.`,
    },
    {
      title: `Before vs. After: Upgrading Your ${focus} Setup`,
      angle: `Visual Proof (${contentType})`,
      outline: `Show a clear starting state, explain the 2 changes that created the biggest difference, and ask your audience what they would tweak first.`,
    },
    {
      title: `Unpopular Truth About ${focus} Nobody Mentions`,
      angle: `Contrarian Insight`,
      outline: `Challenge a common cliché in ${industry} using calm, practical reasoning. Back it up with a real example from your own experience.`,
    },
    {
      title: `5 Essential Terms Every Beginner in ${focus} Should Know`,
      angle: `Saveable Reference`,
      outline: `Define 5 jargon terms in plain English (one sentence each). Encourage ${platform} readers to save or share with a teammate.`,
    },
    {
      title: `Answering Your Top Question About ${focus}`,
      angle: `Community Q&A`,
      outline: `Quote a real follower or customer question directly in the hook. Give a structured 3-part answer and invite new questions in the comments.`,
    },
    {
      title: `What $0 vs. Pro Approach Looks Like in ${focus}`,
      angle: `Budget Comparison`,
      outline: `Compare a starter free approach against a paid/advanced setup in ${focus} so beginners know where to invest first and what they can skip.`,
    },
    {
      title: `A Quick Weekly Checklist for Better ${focus}`,
      angle: `Actionable Habit`,
      outline: `List 4 small actions taking under 10 minutes each. Format cleanly for quick mobile scanning on ${platform}.`,
    },
  ];
  return baseAngles;
}

export const ToolPostIdeaGenerator: React.FC = () => {
  const [industry, setIndustry] = useState(INDUSTRIES[2]);
  const [customTopic, setCustomTopic] = useState('');
  const [platform, setPlatform] = useState('Instagram');
  const [contentType, setContentType] = useState('Carousel / Step-by-Step');
  const [ideas, setIdeas] = useState<PostIdea[]>(() =>
    buildIdeas(INDUSTRIES[2], '', 'Instagram', 'Carousel / Step-by-Step')
  );
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setIdeas(buildIdeas(industry, customTopic, platform, contentType));
  };

  const handleEditOutline = (idx: number, field: 'title' | 'outline', value: string) => {
    setIdeas((prev) => prev.map((item, i) => (i === idx ? { ...item, [field]: value } : item)));
  };

  const handleCopyOne = async (idx: number, idea: PostIdea) => {
    const text = `${idea.title}\nPlatform: ${platform} | Format: ${contentType}\nOutline: ${idea.outline}`;
    if (await copyTextToClipboard(text)) {
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1600);
    }
  };

  const handleExportTxt = () => {
    const text = ideas
      .map(
        (idea, i) =>
          `${i + 1}. ${idea.title}\nAngle: ${idea.angle}\nPlatform: ${platform} · Format: ${contentType}\nOutline: ${idea.outline}\n`
      )
      .join('\n---\n\n');
    downloadTextFile(`rajsocialbox-post-ideas-${platform.toLowerCase()}.txt`, text);
  };

  const handleReset = () => {
    setIndustry(INDUSTRIES[0]);
    setCustomTopic('');
    setPlatform('Instagram');
    setContentType('Educational Tutorial');
    setIdeas([]);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleGenerate} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor="pi-industry" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Industry
            </label>
            <select
              id="pi-industry"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            >
              {INDUSTRIES.map((ind) => (
                <option key={ind} value={ind}>{ind}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="pi-topic" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Specific Focus (Optional)
            </label>
            <input
              id="pi-topic"
              type="text"
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              placeholder="e.g., espresso brewing, Notion"
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="pi-platform" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Platform
            </label>
            <select
              id="pi-platform"
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            >
              {PLATFORMS.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="pi-type" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Content Type
            </label>
            <select
              id="pi-type"
              value={contentType}
              onChange={(e) => setContentType(e.target.value)}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            >
              {CONTENT_TYPES.map((ct) => (
                <option key={ct} value={ct}>{ct}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="brand-gradient-bg text-white font-bold text-sm px-6 py-2.5 rounded-xl inline-flex items-center gap-2 cursor-pointer"
          >
            <Lightbulb className="w-4 h-4" />
            <span>Generate Post Ideas</span>
          </button>
          {ideas.length > 0 && (
            <button
              type="button"
              onClick={handleExportTxt}
              className="px-4 py-2.5 rounded-xl border border-purple-200 dark:border-purple-800 text-sm font-semibold text-[#6D28D9] dark:text-[#06B6D4] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Export TXT</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2.5 rounded-xl border border-purple-200 dark:border-purple-800 text-sm font-semibold text-slate-600 dark:text-purple-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>
      </form>

      {ideas.length > 0 && (
        <div className="pt-5 border-t border-purple-100 dark:border-purple-800/60 grid grid-cols-1 md:grid-cols-2 gap-4">
          {ideas.map((idea, idx) => (
            <div
              key={idx}
              className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-purple-300/80">
                <span className="font-mono font-bold text-[#6D28D9] dark:text-[#EC4899]">
                  0{idx + 1}. {idea.angle}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyOne(idx, idea)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#6D28D9] dark:text-[#06B6D4] hover:underline cursor-pointer"
                >
                  {copiedIdx === idx ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedIdx === idx ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <input
                type="text"
                value={idea.title}
                onChange={(e) => handleEditOutline(idx, 'title', e.target.value)}
                aria-label={`Post idea ${idx + 1} title`}
                className="w-full bg-white dark:bg-[#20143B] rounded-xl border border-purple-100 dark:border-purple-800/70 px-3 py-2 text-sm font-bold text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
              />

              <textarea
                rows={3}
                value={idea.outline}
                onChange={(e) => handleEditOutline(idx, 'outline', e.target.value)}
                aria-label={`Post idea ${idx + 1} outline`}
                className="w-full bg-white dark:bg-[#20143B] rounded-xl border border-purple-100 dark:border-purple-800/70 p-3 text-xs text-slate-600 dark:text-purple-200 leading-relaxed focus:border-[#6D28D9] focus:outline-none"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
