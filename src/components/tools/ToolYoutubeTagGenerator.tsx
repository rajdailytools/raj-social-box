import React, { useMemo, useState } from 'react';
import { Check, Copy, Info, RotateCcw, Tags } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/browserHelpers';

const CATEGORIES = ['Tutorial / How-To', 'Review & Gear', 'Vlog & Lifestyle', 'Business & Marketing', 'Gaming & Tech', 'Education'];

function generateYoutubeTags(topic: string, category: string): { group: string; tags: string[] }[] {
  const clean = topic.trim().toLowerCase().replace(/\s+/g, ' ');
  if (!clean) return [];

  const words = clean.split(' ').filter(Boolean);
  const shortCore = words.slice(0, 2).join(' ');

  const primary = Array.from(
    new Set([
      clean,
      `${clean} tutorial`,
      `${clean} guide`,
      `how to ${clean}`,
      `${clean} for beginners`,
      `${clean} tips`,
      `${clean} 2026`,
    ])
  );

  const longTail = Array.from(
    new Set([
      `${clean} step by step`,
      `best ${clean} workflow`,
      `${clean} mistakes to avoid`,
      `${clean} explained`,
      `${shortCore} tips and tricks`,
      `learn ${clean} fast`,
    ])
  );

  const categoryMap: Record<string, string[]> = {
    'Tutorial / How-To': ['step by step tutorial', 'beginner guide', 'how to video', 'practical tips'],
    'Review & Gear': ['honest review', 'pros and cons', 'gear comparison', 'worth buying'],
    'Vlog & Lifestyle': ['creator vlog', 'behind the scenes', 'daily routine', 'workspace setup'],
    'Business & Marketing': ['marketing strategy', 'small business tips', 'creator growth', 'digital workflow'],
    'Gaming & Tech': ['tech guide', 'setup walkthrough', 'software tips', 'productivity'],
    Education: ['study guide', 'concept explained', 'easy explanation', 'learning basics'],
  };

  return [
    { group: 'Primary Topic Tags', tags: primary },
    { group: 'Long-Tail Search Phrases', tags: longTail },
    { group: 'Category Support Tags', tags: categoryMap[category] || categoryMap['Tutorial / How-To'] },
  ];
}

export const ToolYoutubeTagGenerator: React.FC = () => {
  const [topic, setTopic] = useState('youtube thumbnail design');
  const [submittedTopic, setSubmittedTopic] = useState('youtube thumbnail design');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const groups = useMemo(() => generateYoutubeTags(submittedTopic, category), [submittedTopic, category]);
  const allTags = useMemo(() => Array.from(new Set(groups.flatMap((g) => g.tags))), [groups]);
  const activeTags = selectedTags.length > 0 ? selectedTags : allTags;

  const csvString = activeTags.join(', ');
  const charCount = csvString.length;
  const overLimit = charCount > 500;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      setError('Enter a video topic to generate YouTube tags.');
      return;
    }
    setError('');
    setSubmittedTopic(topic.trim());
    setSelectedTags([]);
  };

  const toggleTag = (tag: string) => {
    const current = selectedTags.length > 0 ? selectedTags : activeTags;
    if (current.includes(tag)) {
      setSelectedTags(current.filter((t) => t !== tag));
    } else {
      setSelectedTags([...current, tag]);
    }
  };

  const handleCopy = async () => {
    if (!csvString) return;
    if (await copyTextToClipboard(csvString)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleReset = () => {
    setTopic('');
    setSubmittedTopic('');
    setSelectedTags([]);
    setError('');
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-purple-50/80 dark:bg-purple-950/40 border border-purple-200/70 dark:border-purple-800/60 p-3.5 flex items-start gap-2.5 text-xs text-[#24143D]/85 dark:text-purple-100">
        <Info className="w-4 h-4 text-[#6D28D9] dark:text-[#06B6D4] shrink-0 mt-0.5" />
        <p>
          <strong>Editorial keyword suggestions:</strong> Generated tags are heuristic keyword combinations designed to help with spelling variations and topic clarity inside YouTube Studio’s 500-character box—they are not verified search-volume metrics from an external keyword API.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label htmlFor="ytg-topic" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Video Topic or Focus Keyword
            </label>
            <input
              id="ytg-topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., excel pivot tables, beginner guitar chords"
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-4 py-2.5 text-sm text-[#24143D] dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="ytg-cat" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Video Style
            </label>
            <select
              id="ytg-cat"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setSelectedTags([]);
              }}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white"
            >
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        {error && <p role="alert" className="text-sm font-semibold text-red-600 dark:text-red-400">{error}</p>}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="brand-gradient-bg text-white text-sm font-bold px-6 py-2.5 rounded-xl inline-flex items-center gap-2 cursor-pointer"
          >
            <Tags className="w-4 h-4" />
            <span>Generate YouTube Tags</span>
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
      </form>

      {groups.length > 0 && (
        <div className="pt-5 border-t border-purple-100 dark:border-purple-800/60 space-y-5">
          {groups.map((grp) => (
            <div key={grp.group} className="space-y-2">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-purple-300">
                {grp.group}
              </h3>
              <div className="flex flex-wrap gap-2">
                {grp.tags.map((tag) => {
                  const isSelected = activeTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      aria-pressed={isSelected}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#6D28D9] text-white border-[#6D28D9]'
                          : 'bg-[#FAF5FF] dark:bg-[#160D2B] text-[#24143D] dark:text-purple-100 border-purple-200 dark:border-purple-800'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* YouTube 500-char Tag Box Preview */}
          <div className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#24143D] dark:text-white">
                Comma-Separated Tags ({activeTags.length} selected)
              </span>
              <span className={`text-xs font-mono font-bold tabular-nums ${overLimit ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                {charCount} / 500 chars {overLimit ? '(Exceeds YouTube limit)' : '(Within YouTube limit)'}
              </span>
            </div>

            <div className="w-full h-1.5 rounded-full bg-purple-200/70 dark:bg-purple-900 overflow-hidden">
              <div
                className={`h-full rounded-full ${overLimit ? 'bg-red-500' : 'bg-[#6D28D9] dark:bg-[#06B6D4]'}`}
                style={{ width: `${Math.min(100, (charCount / 500) * 100)}%` }}
              />
            </div>

            <textarea
              readOnly
              rows={3}
              value={csvString}
              aria-label="Selected YouTube tags comma separated"
              className="w-full bg-white dark:bg-[#20143B] rounded-xl border border-purple-100 dark:border-purple-800/70 p-3 text-xs font-mono text-[#24143D] dark:text-purple-100"
            />

            <button
              type="button"
              onClick={handleCopy}
              className="brand-gradient-bg text-white text-xs font-bold px-4 py-2.5 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied Tags' : 'Copy Selected Tags'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
