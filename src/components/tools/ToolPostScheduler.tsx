import React, { useEffect, useState } from 'react';
import { CalendarPlus, Check, Clock, Copy, Download, Info, Plus, Trash2 } from 'lucide-react';
import { copyTextToClipboard, downloadTextFile, escapeCsvCell } from '../../utils/browserHelpers';

interface ScheduledPost {
  id: string;
  platform: string;
  date: string;
  time: string;
  caption: string;
  mediaNote: string;
  status: 'Draft' | 'Queued' | 'Ready to Publish' | 'Published';
}

const STORAGE_KEY = 'rsb-post-scheduler-v1';
const PLATFORMS = ['Instagram', 'Facebook', 'YouTube', 'LinkedIn', 'X (Twitter)', 'TikTok', 'Pinterest'];
const STATUSES: ScheduledPost['status'][] = ['Draft', 'Queued', 'Ready to Publish', 'Published'];

function buildDefaultQueue(): ScheduledPost[] {
  const tomorrow = new Date(Date.now() + 86400000);
  const iso = `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, '0')}-${String(tomorrow.getDate()).padStart(2, '0')}`;
  return [
    {
      id: 'sched-1',
      platform: 'Instagram',
      date: iso,
      time: '10:00',
      caption: 'Three practical workflow tweaks that cut our content editing time in half. Save for your next batch session.',
      mediaNote: 'carousel-slides-1080x1350.zip',
      status: 'Queued',
    },
    {
      id: 'sched-2',
      platform: 'LinkedIn',
      date: iso,
      time: '14:30',
      caption: 'Why consistent weekly publishing beats sporadic viral bursts for small business growth.',
      mediaNote: 'infographic-1200x627.png',
      status: 'Ready to Publish',
    },
  ];
}

function buildIcsFile(posts: ScheduledPost[]): string {
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//RajSocialBox//Post Scheduler//EN'];
  posts.forEach((post) => {
    const dt = `${post.date.replace(/-/g, '')}T${post.time.replace(':', '')}00`;
    lines.push('BEGIN:VEVENT');
    lines.push(`UID:${post.id}@rajsocialbox.online`);
    lines.push(`DTSTART:${dt}`);
    lines.push(`SUMMARY:Publish ${post.platform} Post`);
    lines.push(`DESCRIPTION:${post.caption.replace(/\n/g, '\\n')} ${post.mediaNote ? `(Asset: ${post.mediaNote})` : ''}`);
    lines.push('END:VEVENT');
  });
  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

export const ToolPostScheduler: React.FC = () => {
  const [queue, setQueue] = useState<ScheduledPost[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return buildDefaultQueue();
  });

  const [platform, setPlatform] = useState('Instagram');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [time, setTime] = useState('09:30');
  const [caption, setCaption] = useState('');
  const [mediaNote, setMediaNote] = useState('');
  const [status, setStatus] = useState<ScheduledPost['status']>('Queued');
  const [error, setError] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(queue));
    } catch {
      // ignore
    }
  }, [queue]);

  const sortedQueue = [...queue].sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!caption.trim() || !date || !time) {
      setError('Please enter a post draft, target date, and publishing time.');
      return;
    }
    setError('');
    setQueue((prev) => [
      ...prev,
      {
        id: `sched-${Date.now()}`,
        platform,
        date,
        time,
        caption: caption.trim(),
        mediaNote: mediaNote.trim(),
        status,
      },
    ]);
    setCaption('');
    setMediaNote('');
  };

  const handleStatusChange = (id: string, nextStatus: ScheduledPost['status']) => {
    setQueue((prev) => prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item)));
  };

  const handleDelete = (id: string) => {
    setQueue((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCopyCaption = async (id: string, text: string) => {
    if (await copyTextToClipboard(text)) {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    }
  };

  const handleExportCsv = () => {
    const header = ['Date', 'Time', 'Platform', 'Status', 'Media Note', 'Caption'].join(',');
    const rows = sortedQueue.map((p) =>
      [p.date, p.time, p.platform, p.status, p.mediaNote, p.caption].map(escapeCsvCell).join(',')
    );
    downloadTextFile('rajsocialbox-post-schedule.csv', [header, ...rows].join('\n'), 'text/csv;charset=utf-8');
  };

  const handleExportIcs = () => {
    downloadTextFile('rajsocialbox-publishing-reminders.ics', buildIcsFile(sortedQueue), 'text/calendar;charset=utf-8');
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-cyan-50/80 dark:bg-cyan-950/30 border border-cyan-200/80 dark:border-cyan-800/50 p-3.5 flex items-start gap-2.5 text-xs text-[#24143D] dark:text-cyan-100">
        <Info className="w-4 h-4 text-[#0891B2] dark:text-[#06B6D4] shrink-0 mt-0.5" />
        <p>
          <strong>Local Planning Workflow:</strong> This scheduler organizes your publishing queue privately inside your browser. It does <strong>not</strong> auto-publish posts to external social accounts without official API authorization. Export an <code>.ics</code> calendar reminder or copy ready drafts directly into Instagram, YouTube Studio, or Meta Business Suite.
        </p>
      </div>

      <form onSubmit={handleAdd} className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label htmlFor="ps-platform" className="block text-xs font-bold text-slate-600 dark:text-purple-200 mb-1">
              Platform
            </label>
            <select
              id="ps-platform"
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="w-full rounded-xl bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-800 px-3 py-2 text-sm text-[#24143D] dark:text-white"
            >
              {PLATFORMS.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="ps-date" className="block text-xs font-bold text-slate-600 dark:text-purple-200 mb-1">
              Date
            </label>
            <input
              id="ps-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-800 px-3 py-2 text-sm font-mono text-[#24143D] dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="ps-time" className="block text-xs font-bold text-slate-600 dark:text-purple-200 mb-1">
              Time
            </label>
            <input
              id="ps-time"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full rounded-xl bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-800 px-3 py-2 text-sm font-mono text-[#24143D] dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="ps-status" className="block text-xs font-bold text-slate-600 dark:text-purple-200 mb-1">
              Workflow Status
            </label>
            <select
              id="ps-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as ScheduledPost['status'])}
              className="w-full rounded-xl bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-800 px-3 py-2 text-sm text-[#24143D] dark:text-white"
            >
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="ps-caption" className="block text-xs font-bold text-slate-600 dark:text-purple-200 mb-1">
            Post Copy / Caption Draft
          </label>
          <textarea
            id="ps-caption"
            rows={3}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Write your post copy, hashtags, or key talking points..."
            className="w-full rounded-xl bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-800 p-3 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="ps-media" className="block text-xs font-bold text-slate-600 dark:text-purple-200 mb-1">
            Media / Asset Reference (Optional)
          </label>
          <input
            id="ps-media"
            type="text"
            value={mediaNote}
            onChange={(e) => setMediaNote(e.target.value)}
            placeholder="e.g., reel-final-v2.mp4 or thumbnail-1280x720.jpg"
            className="w-full rounded-xl bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-800 px-3.5 py-2 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>

        {error && <p role="alert" className="text-xs font-semibold text-red-600 dark:text-red-400">{error}</p>}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="submit"
            className="brand-gradient-bg text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add to Publishing Queue</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportIcs}
              className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-700 text-xs font-bold text-[#6D28D9] dark:text-[#06B6D4] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <CalendarPlus className="w-3.5 h-3.5" />
              <span>Export ICS Reminders</span>
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-700 text-xs font-bold text-[#24143D] dark:text-purple-100 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>
      </form>

      {/* Queue List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#24143D] dark:text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#6D28D9] dark:text-[#EC4899]" />
            <span>Planned Publishing Queue ({sortedQueue.length})</span>
          </h2>
        </div>

        {sortedQueue.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-purple-200/75 py-8 text-center">
            Your publishing queue is empty. Add your first planned post above.
          </p>
        ) : (
          sortedQueue.map((item) => (
            <div
              key={item.id}
              className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-4 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono font-bold text-[#6D28D9] dark:text-[#06B6D4] tabular-nums">
                    {item.date} · {item.time}
                  </span>
                  <span className="text-slate-300 dark:text-purple-700">/</span>
                  <span className="font-bold text-[#EC4899]">{item.platform}</span>
                  {item.mediaNote && (
                    <>
                      <span className="text-slate-300 dark:text-purple-700">/</span>
                      <span className="font-mono text-slate-500 dark:text-purple-300/80">{item.mediaNote}</span>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <select
                    aria-label={`Change status for ${item.platform} post on ${item.date}`}
                    value={item.status}
                    onChange={(e) => handleStatusChange(item.id, e.target.value as ScheduledPost['status'])}
                    className="rounded-lg bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-700 px-2.5 py-1 text-xs font-bold text-[#24143D] dark:text-white"
                  >
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <button
                    type="button"
                    onClick={() => handleCopyCaption(item.id, item.caption)}
                    className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-700 text-xs font-bold text-[#6D28D9] dark:text-[#EC4899] inline-flex items-center gap-1 cursor-pointer"
                  >
                    {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === item.id ? 'Copied' : 'Copy'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    aria-label="Remove scheduled post"
                    className="p-1.5 rounded-lg bg-white dark:bg-[#20143B] border border-red-200 dark:border-red-900/60 text-red-600 dark:text-red-400 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <p className="text-sm text-[#24143D] dark:text-purple-100 whitespace-pre-line leading-relaxed">
                {item.caption}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
