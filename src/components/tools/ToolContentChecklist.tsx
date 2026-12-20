import React, { useEffect, useState } from 'react';
import { Check, CheckSquare, Copy, Plus, RotateCcw, Square, Trash2 } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/browserHelpers';

interface ChecklistItem {
  id: string;
  text: string;
  done: boolean;
}

const STORAGE_KEY = 'rsb-content-checklist-v1';

const DEFAULT_ITEMS: ChecklistItem[] = [
  { id: 'c1', text: 'Hook grabs attention within the first 2–3 seconds or first 125 characters', done: false },
  { id: 'c2', text: 'Visual aspect ratio checked (9:16 Reels/Shorts, 4:5 IG feed, 16:9 YouTube)', done: false },
  { id: 'c3', text: 'Audio levels clear and on-screen captions/subtitles proofread', done: false },
  { id: 'c4', text: 'Caption edited with clear call-to-action (save, comment, or share)', done: false },
  { id: 'c5', text: 'Relevant niche hashtags chosen without spammy stuffing', done: false },
  { id: 'c6', text: 'Target posting timezone double-checked for audience region', done: false },
  { id: 'c7', text: 'Links, UTM tags, or product mentions tested before publishing', done: false },
];

export const ToolContentChecklist: React.FC = () => {
  const [items, setItems] = useState<ChecklistItem[]>(() => {
    if (typeof window === 'undefined') return DEFAULT_ITEMS;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return DEFAULT_ITEMS;
  });
  const [newTask, setNewTask] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const completed = items.filter((i) => i.done).length;
  const pct = items.length > 0 ? Math.round((completed / items.length) * 100) : 0;

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setItems((prev) => [...prev, { id: `u-${Date.now()}`, text: newTask.trim(), done: false }]);
    setNewTask('');
  };

  const toggleItem = (id: string) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const copyMarkdown = async () => {
    const md = items.map((i) => `- [${i.done ? 'x' : ' '}] ${i.text}`).join('\n');
    if (await copyTextToClipboard(`Pre-Publish Checklist (${completed}/${items.length})\n${md}`)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm font-bold text-[#0F172A] dark:text-white">
          <span>Pre-Publish Progress</span>
          <span className="font-mono text-[#0088AA] dark:text-[#00E5FF] tabular-nums">
            {completed} / {items.length} ({pct}%)
          </span>
        </div>
        <div className="h-2.5 rounded-full bg-slate-200 dark:bg-[#0B1220] overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${pct}%`,
              background: 'linear-gradient(90deg, #FF1744 0%, #FF6B00 50%, #00E5FF 100%)',
            }}
          />
        </div>
      </div>

      <form onSubmit={addItem} className="flex gap-2.5">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a custom pre-publish task..."
          aria-label="Add checklist item"
          className="flex-1 rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/25 px-3.5 py-2.5 text-sm text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none"
        />
        <button
          type="submit"
          className="brand-gradient-bg text-white text-sm font-bold px-4 py-2.5 rounded-xl inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          <span>Add</span>
        </button>
      </form>

      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/20 px-3.5 py-3"
          >
            <button
              type="button"
              onClick={() => toggleItem(item.id)}
              className="flex items-center gap-3 text-left flex-1 cursor-pointer"
            >
              {item.done ? (
                <CheckSquare className="w-5 h-5 text-[#00E6A8] shrink-0" />
              ) : (
                <Square className="w-5 h-5 text-slate-400 dark:text-[#AAB4C5] shrink-0" />
              )}
              <span
                className={`text-sm ${
                  item.done
                    ? 'line-through text-slate-400 dark:text-slate-500'
                    : 'text-[#0F172A] dark:text-white'
                }`}
              >
                {item.text}
              </span>
            </button>
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              aria-label={`Remove ${item.text}`}
              className="p-1.5 rounded-lg text-slate-400 hover:text-[#FF1744] cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={copyMarkdown}
          className="brand-gradient-bg text-white text-sm font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-2 cursor-pointer"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'Copied Markdown' : 'Copy as Markdown'}</span>
        </button>
        <button
          type="button"
          onClick={() => setItems(DEFAULT_ITEMS)}
          className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-cyan-500/25 text-sm font-semibold text-[#0F172A] dark:text-white inline-flex items-center gap-1.5 cursor-pointer hover:border-[#00E5FF]"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset Defaults</span>
        </button>
      </div>
      <p className="text-[11px] text-slate-500 dark:text-[#AAB4C5]">
        Saved privately in your browser&apos;s localStorage. Does not publish to any external social network.
      </p>
    </div>
  );
};
