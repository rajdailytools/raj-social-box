import React, { useEffect, useMemo, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, Download, Edit3, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { downloadTextFile, escapeCsvCell } from '../../utils/browserHelpers';

interface CalendarEntry {
  id: string;
  title: string;
  platform: string;
  date: string; // YYYY-MM-DD
  format: string;
  status: 'Idea' | 'Drafting' | 'Ready' | 'Published';
  notes: string;
}

const STORAGE_KEY = 'rsb-content-calendar-v1';
const PLATFORMS = ['Instagram', 'YouTube', 'Facebook', 'LinkedIn', 'X', 'TikTok', 'Pinterest'];
const FORMATS = ['Carousel', 'Reel / Short', 'Long Video', 'Single Image', 'Text Post', 'Story'];
const STATUSES: CalendarEntry['status'][] = ['Idea', 'Drafting', 'Ready', 'Published'];

function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getDefaultEntries(): CalendarEntry[] {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();
  return [
    {
      id: 'sample-1',
      title: '5 Smartphone Lighting Tips Carousel',
      platform: 'Instagram',
      date: toIsoDate(new Date(y, m, Math.min(28, now.getDate()))),
      format: 'Carousel',
      status: 'Ready',
      notes: 'Export 1080x1350 slides and add 5 topic hashtags.',
    },
    {
      id: 'sample-2',
      title: 'Weekly Creator Workflow Tutorial',
      platform: 'YouTube',
      date: toIsoDate(new Date(y, m, Math.min(28, now.getDate() + 2))),
      format: 'Long Video',
      status: 'Drafting',
      notes: 'Validate 1280x720 thumbnail and include chapter timestamps.',
    },
    {
      id: 'sample-3',
      title: 'Community Question: Favorite Planning Tool',
      platform: 'LinkedIn',
      date: toIsoDate(new Date(y, m, Math.min(28, now.getDate() + 4))),
      format: 'Text Post',
      status: 'Idea',
      notes: 'Keep opening hook under 200 characters.',
    },
  ];
}

export const ToolContentCalendar: React.FC = () => {
  const [entries, setEntries] = useState<CalendarEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return getDefaultEntries();
  });

  const [viewMode, setViewMode] = useState<'monthly' | 'weekly'>('monthly');
  const [currentMonth, setCurrentMonth] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const [platformFilter, setPlatformFilter] = useState('All');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [platform, setPlatform] = useState('Instagram');
  const [date, setDate] = useState(() => toIsoDate(new Date()));
  const [format, setFormat] = useState('Carousel');
  const [status, setStatus] = useState<CalendarEntry['status']>('Idea');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // ignore
    }
  }, [entries]);

  const filteredEntries = useMemo(() => {
    return entries
      .filter((e) => (platformFilter === 'All' ? true : e.platform === platformFilter))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [entries, platformFilter]);

  const handleSaveEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date) {
      setError('Please enter both a content title and publishing date.');
      return;
    }
    setError('');
    if (editingId) {
      setEntries((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? { ...item, title: title.trim(), platform, date, format, status, notes: notes.trim() }
            : item
        )
      );
      setEditingId(null);
    } else {
      setEntries((prev) => [
        ...prev,
        {
          id: `cal-${Date.now()}`,
          title: title.trim(),
          platform,
          date,
          format,
          status,
          notes: notes.trim(),
        },
      ]);
    }
    setTitle('');
    setNotes('');
  };

  const handleEdit = (entry: CalendarEntry) => {
    setEditingId(entry.id);
    setTitle(entry.title);
    setPlatform(entry.platform);
    setDate(entry.date);
    setFormat(entry.format);
    setStatus(entry.status);
    setNotes(entry.notes);
  };

  const handleDelete = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setTitle('');
      setNotes('');
    }
  };

  const handleExportCsv = () => {
    const header = ['Date', 'Title', 'Platform', 'Format', 'Status', 'Notes'].join(',');
    const rows = filteredEntries.map((e) =>
      [e.date, e.title, e.platform, e.format, e.status, e.notes].map(escapeCsvCell).join(',')
    );
    downloadTextFile('rajsocialbox-content-calendar.csv', [header, ...rows].join('\n'), 'text/csv;charset=utf-8');
  };

  const handleExportJson = () => {
    downloadTextFile(
      'rajsocialbox-content-calendar.json',
      JSON.stringify(filteredEntries, null, 2),
      'application/json'
    );
  };

  const monthDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDayOfWeek = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: (Date | null)[] = [];
    for (let i = 0; i < firstDayOfWeek; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
    return cells;
  }, [currentMonth]);

  const monthLabel = currentMonth.toLocaleString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="space-y-6">
      {/* Add / Edit Entry Form */}
      <form
        onSubmit={handleSaveEntry}
        className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-4 sm:p-5 space-y-4"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-[#24143D] dark:text-white">
            {editingId ? 'Edit Calendar Entry' : 'Add Content Calendar Entry'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setTitle('');
                setNotes('');
              }}
              className="text-xs font-semibold text-slate-500 hover:underline cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="lg:col-span-2">
            <label htmlFor="cal-title" className="block text-xs font-bold text-slate-600 dark:text-purple-200 mb-1">
              Content Title
            </label>
            <input
              id="cal-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Product launch teaser Reel"
              className="w-full rounded-xl bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-800 px-3 py-2 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="cal-date" className="block text-xs font-bold text-slate-600 dark:text-purple-200 mb-1">
              Publish Date
            </label>
            <input
              id="cal-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-800 px-3 py-2 text-sm font-mono text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="cal-platform" className="block text-xs font-bold text-slate-600 dark:text-purple-200 mb-1">
              Platform
            </label>
            <select
              id="cal-platform"
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="w-full rounded-xl bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-800 px-3 py-2 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            >
              {PLATFORMS.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="cal-status" className="block text-xs font-bold text-slate-600 dark:text-purple-200 mb-1">
              Status
            </label>
            <select
              id="cal-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as CalendarEntry['status'])}
              className="w-full rounded-xl bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-800 px-3 py-2 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label htmlFor="cal-format" className="block text-xs font-bold text-slate-600 dark:text-purple-200 mb-1">
              Format
            </label>
            <select
              id="cal-format"
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              className="w-full rounded-xl bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-800 px-3 py-2 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            >
              {FORMATS.map((f) => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="cal-notes" className="block text-xs font-bold text-slate-600 dark:text-purple-200 mb-1">
              Production Notes (Optional)
            </label>
            <input
              id="cal-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="CTA, asset checklist, or caption reminder..."
              className="w-full rounded-xl bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-800 px-3 py-2 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            />
          </div>
        </div>

        {error && <p role="alert" className="text-xs font-semibold text-red-600 dark:text-red-400">{error}</p>}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="submit"
            className="brand-gradient-bg text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{editingId ? 'Save Changes' : 'Add to Calendar'}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportCsv}
              className="px-3 py-2 rounded-xl bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-700 text-xs font-bold text-[#6D28D9] dark:text-[#06B6D4] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              className="px-3 py-2 rounded-xl bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-700 text-xs font-bold text-[#24143D] dark:text-purple-100 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>JSON</span>
            </button>
            <button
              type="button"
              onClick={() => setEntries(getDefaultEntries())}
              className="px-3 py-2 rounded-xl border border-purple-200 dark:border-purple-800 text-xs font-semibold text-slate-500 inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Sample</span>
            </button>
          </div>
        </div>
      </form>

      {/* View Switcher & Platform Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 bg-[#FAF5FF] dark:bg-[#160D2B] p-1 rounded-xl border border-purple-100 dark:border-purple-800/60">
          <button
            type="button"
            onClick={() => setViewMode('monthly')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
              viewMode === 'monthly' ? 'bg-white dark:bg-[#20143B] text-[#6D28D9] dark:text-[#EC4899] shadow-xs' : 'text-slate-600 dark:text-purple-200'
            }`}
          >
            Monthly Grid
          </button>
          <button
            type="button"
            onClick={() => setViewMode('weekly')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
              viewMode === 'weekly' ? 'bg-white dark:bg-[#20143B] text-[#6D28D9] dark:text-[#EC4899] shadow-xs' : 'text-slate-600 dark:text-purple-200'
            }`}
          >
            Agenda List ({filteredEntries.length})
          </button>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="cal-filter" className="text-xs font-semibold text-slate-500 dark:text-purple-300">
            Filter:
          </label>
          <select
            id="cal-filter"
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value)}
            className="rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3 py-1.5 text-xs font-semibold text-[#24143D] dark:text-white"
          >
            <option value="All">All Platforms</option>
            {PLATFORMS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Monthly View */}
      {viewMode === 'monthly' ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#24143D] dark:text-white flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-[#6D28D9] dark:text-[#EC4899]" />
              <span>{monthLabel}</span>
            </h3>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous month"
                onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))}
                className="w-8 h-8 rounded-lg border border-purple-200 dark:border-purple-800 inline-flex items-center justify-center hover:bg-purple-50 dark:hover:bg-purple-900/40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next month"
                onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))}
                className="w-8 h-8 rounded-lg border border-purple-200 dark:border-purple-800 inline-flex items-center justify-center hover:bg-purple-50 dark:hover:bg-purple-900/40 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[640px] grid grid-cols-7 gap-1.5">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="text-center text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-purple-300/75 py-1.5">
                  {day}
                </div>
              ))}
              {monthDays.map((cellDate, i) => {
                if (!cellDate) {
                  return <div key={`empty-${i}`} className="min-h-[92px] rounded-xl bg-purple-50/40 dark:bg-purple-950/20" />;
                }
                const iso = toIsoDate(cellDate);
                const dayEntries = filteredEntries.filter((e) => e.date === iso);
                return (
                  <div
                    key={iso}
                    className="min-h-[92px] rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-100 dark:border-purple-800/50 p-2 flex flex-col gap-1"
                  >
                    <span className="text-xs font-mono font-bold text-slate-500 dark:text-purple-300/80 tabular-nums">
                      {cellDate.getDate()}
                    </span>
                    {dayEntries.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleEdit(item)}
                        className="w-full text-left px-1.5 py-1 rounded-md bg-white dark:bg-[#20143B] border border-purple-200/80 dark:border-purple-700 text-[11px] leading-tight hover:border-[#6D28D9] cursor-pointer"
                      >
                        <p className="font-bold text-[#6D28D9] dark:text-[#EC4899] truncate">{item.platform}</p>
                        <p className="text-[#24143D] dark:text-white truncate">{item.title}</p>
                      </button>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Agenda / Weekly List View */
        <div className="space-y-3">
          {filteredEntries.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-purple-200/75 py-6 text-center">
              No entries yet. Use the form above to schedule your first content item.
            </p>
          ) : (
            filteredEntries.map((entry) => (
              <div
                key={entry.id}
                className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-purple-300/80">
                    <span className="font-mono font-bold text-[#6D28D9] dark:text-[#06B6D4] tabular-nums">{entry.date}</span>
                    <span>·</span>
                    <span className="font-semibold text-[#EC4899]">{entry.platform}</span>
                    <span>·</span>
                    <span>{entry.format}</span>
                    <span>·</span>
                    <span className="font-semibold text-[#24143D] dark:text-white">{entry.status}</span>
                  </div>
                  <h3 className="text-sm font-bold text-[#24143D] dark:text-white">{entry.title}</h3>
                  {entry.notes && (
                    <p className="text-xs text-slate-600 dark:text-purple-200/75">{entry.notes}</p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleEdit(entry)}
                    aria-label={`Edit ${entry.title}`}
                    className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-700 text-xs font-semibold text-[#24143D] dark:text-purple-100 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(entry.id)}
                    aria-label={`Delete ${entry.title}`}
                    className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#20143B] border border-red-200 dark:border-red-900/60 text-xs font-semibold text-red-600 dark:text-red-400 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
