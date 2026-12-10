import React, { useEffect, useMemo, useState } from 'react';
import { Download, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { downloadTextFile, escapeCsvCell } from '../../utils/browserHelpers';

interface Deliverable {
  id: string;
  item: string;
  platform: string;
  dueDate: string;
  status: 'Planned' | 'In Progress' | 'Approved';
}

interface CampaignState {
  name: string;
  objective: string;
  platforms: string[];
  startDate: string;
  endDate: string;
  currency: string;
  budgetProduction: number;
  budgetPaid: number;
  budgetCreators: number;
  budgetTools: number;
  kpiNotes: string;
  deliverables: Deliverable[];
}

const STORAGE_KEY = 'rsb-campaign-planner-v1';
const PLATFORM_OPTIONS = ['Instagram', 'YouTube', 'Facebook', 'LinkedIn', 'X', 'TikTok', 'Pinterest'];
const OBJECTIVES = ['Brand Awareness', 'Product Launch', 'Lead Generation', 'Community Engagement', 'Website Traffic'];

function createDefaultCampaign(): CampaignState {
  const start = new Date();
  const end = new Date(Date.now() + 21 * 86400000);
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  return {
    name: 'Q1 Creator Toolkit Launch',
    objective: 'Product Launch',
    platforms: ['Instagram', 'YouTube', 'LinkedIn'],
    startDate: iso(start),
    endDate: iso(end),
    currency: 'USD',
    budgetProduction: 450,
    budgetPaid: 650,
    budgetCreators: 300,
    budgetTools: 100,
    kpiNotes: 'Primary target: 2,500 landing page clicks and 4% average engagement rate on launch Reels.',
    deliverables: [
      { id: 'd1', item: 'Launch Teaser Reel (30s)', platform: 'Instagram', dueDate: iso(start), status: 'In Progress' },
      { id: 'd2', item: 'Full Feature Walkthrough Video', platform: 'YouTube', dueDate: iso(new Date(Date.now() + 5 * 86400000)), status: 'Planned' },
      { id: 'd3', item: 'Founder Story Carousel', platform: 'LinkedIn', dueDate: iso(new Date(Date.now() + 9 * 86400000)), status: 'Planned' },
    ],
  };
}

export const ToolCampaignPlanner: React.FC = () => {
  const [plan, setPlan] = useState<CampaignState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return createDefaultCampaign();
  });

  const [newItem, setNewItem] = useState('');
  const [newPlatform, setNewPlatform] = useState('Instagram');
  const [newDue, setNewDue] = useState(() => new Date().toISOString().slice(0, 10));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
    } catch {
      // ignore
    }
  }, [plan]);

  const metrics = useMemo(() => {
    const startMs = new Date(plan.startDate).getTime();
    const endMs = new Date(plan.endDate).getTime();
    const durationDays =
      Number.isFinite(startMs) && Number.isFinite(endMs) && endMs >= startMs
        ? Math.max(1, Math.round((endMs - startMs) / 86400000) + 1)
        : 1;
    const totalBudget =
      (Number(plan.budgetProduction) || 0) +
      (Number(plan.budgetPaid) || 0) +
      (Number(plan.budgetCreators) || 0) +
      (Number(plan.budgetTools) || 0);
    const dailySpend = totalBudget / durationDays;
    return { durationDays, totalBudget, dailySpend };
  }, [plan]);

  const togglePlatform = (p: string) => {
    setPlan((prev) => ({
      ...prev,
      platforms: prev.platforms.includes(p)
        ? prev.platforms.filter((item) => item !== p)
        : [...prev.platforms, p],
    }));
  };

  const addDeliverable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    setPlan((prev) => ({
      ...prev,
      deliverables: [
        ...prev.deliverables,
        {
          id: `del-${Date.now()}`,
          item: newItem.trim(),
          platform: newPlatform,
          dueDate: newDue,
          status: 'Planned',
        },
      ],
    }));
    setNewItem('');
  };

  const removeDeliverable = (id: string) => {
    setPlan((prev) => ({
      ...prev,
      deliverables: prev.deliverables.filter((d) => d.id !== id),
    }));
  };

  const updateDeliverableStatus = (id: string, status: Deliverable['status']) => {
    setPlan((prev) => ({
      ...prev,
      deliverables: prev.deliverables.map((d) => (d.id === id ? { ...d, status } : d)),
    }));
  };

  const exportMarkdown = () => {
    const md = [
      `# Social Media Campaign Plan: ${plan.name}`,
      ``,
      `- **Objective:** ${plan.objective}`,
      `- **Target Platforms:** ${plan.platforms.join(', ') || 'None selected'}`,
      `- **Timeline:** ${plan.startDate} to ${plan.endDate} (${metrics.durationDays} days)`,
      `- **Total Planned Budget:** ${plan.currency} ${metrics.totalBudget.toLocaleString()} (${plan.currency} ${metrics.dailySpend.toFixed(2)}/day)`,
      ``,
      `## Budget Allocation`,
      `- Content Production: ${plan.currency} ${plan.budgetProduction}`,
      `- Paid Promotion: ${plan.currency} ${plan.budgetPaid}`,
      `- Creator Partnerships: ${plan.currency} ${plan.budgetCreators}`,
      `- Tools & Software: ${plan.currency} ${plan.budgetTools}`,
      ``,
      `## Deliverables`,
      ...plan.deliverables.map((d) => `- [${d.status === 'Approved' ? 'x' : ' '}] ${d.dueDate} | ${d.platform} | ${d.item} (${d.status})`),
      ``,
      `## Success Metrics / KPIs`,
      plan.kpiNotes || 'Not specified.',
    ].join('\n');
    downloadTextFile(`${plan.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'campaign'}-brief.md`, md, 'text/markdown;charset=utf-8');
  };

  const exportCsv = () => {
    const header = ['Campaign', 'Objective', 'Due Date', 'Platform', 'Deliverable', 'Status'].join(',');
    const rows = plan.deliverables.map((d) =>
      [plan.name, plan.objective, d.dueDate, d.platform, d.item, d.status].map(escapeCsvCell).join(',')
    );
    downloadTextFile('rajsocialbox-campaign-deliverables.csv', [header, ...rows].join('\n'), 'text/csv;charset=utf-8');
  };

  return (
    <div className="space-y-6">
      {/* Core Campaign Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-2">
          <label htmlFor="cp-name" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Campaign Name
          </label>
          <input
            id="cp-name"
            type="text"
            value={plan.name}
            onChange={(e) => setPlan((p) => ({ ...p, name: e.target.value }))}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white"
          />
        </div>

        <div>
          <label htmlFor="cp-obj" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Primary Objective
          </label>
          <select
            id="cp-obj"
            value={plan.objective}
            onChange={(e) => setPlan((p) => ({ ...p, objective: e.target.value }))}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white"
          >
            {OBJECTIVES.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>

        <div>
          <label htmlFor="cp-curr" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Currency
          </label>
          <select
            id="cp-curr"
            value={plan.currency}
            onChange={(e) => setPlan((p) => ({ ...p, currency: e.target.value }))}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono text-[#24143D] dark:text-white"
          >
            <option value="USD">USD ($)</option>
            <option value="INR">INR (₹)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
          </select>
        </div>
      </div>

      {/* Dates & Platform Selector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="cp-start" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Start Date
            </label>
            <input
              id="cp-start"
              type="date"
              value={plan.startDate}
              onChange={(e) => setPlan((p) => ({ ...p, startDate: e.target.value }))}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3 py-2 text-sm font-mono text-[#24143D] dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="cp-end" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              End Date
            </label>
            <input
              id="cp-end"
              type="date"
              value={plan.endDate}
              onChange={(e) => setPlan((p) => ({ ...p, endDate: e.target.value }))}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3 py-2 text-sm font-mono text-[#24143D] dark:text-white"
            />
          </div>
        </div>

        <div className="lg:col-span-2">
          <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Target Platforms
          </span>
          <div className="flex flex-wrap gap-2">
            {PLATFORM_OPTIONS.map((p) => {
              const active = plan.platforms.includes(p);
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => togglePlatform(p)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#6D28D9] text-white border-[#6D28D9]'
                      : 'bg-[#FAF5FF] dark:bg-[#160D2B] text-[#24143D] dark:text-purple-100 border-purple-200 dark:border-purple-800'
                  }`}
                >
                  {p}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Budget Breakdown */}
      <div className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-[#24143D] dark:text-white">
            Campaign Budget Allocation ({plan.currency})
          </h2>
          <div className="text-xs font-mono tabular-nums space-x-3">
            <span className="text-slate-600 dark:text-purple-200">
              Duration: <strong>{metrics.durationDays} days</strong>
            </span>
            <span className="text-[#6D28D9] dark:text-[#06B6D4]">
              Total: <strong>{plan.currency} {metrics.totalBudget.toLocaleString()}</strong>
            </span>
            <span className="text-[#EC4899]">
              Daily: <strong>{plan.currency} {metrics.dailySpend.toFixed(2)}</strong>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: 'Content Production', key: 'budgetProduction' as const },
            { label: 'Paid Promotion / Ads', key: 'budgetPaid' as const },
            { label: 'Creator Partnerships', key: 'budgetCreators' as const },
            { label: 'Tools & Software', key: 'budgetTools' as const },
          ].map((b) => {
            const val = Number(plan[b.key]) || 0;
            const pct = metrics.totalBudget > 0 ? Math.round((val / metrics.totalBudget) * 100) : 0;
            return (
              <div key={b.key}>
                <label htmlFor={`cp-${b.key}`} className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-purple-200 mb-1">
                  <span>{b.label}</span>
                  <span className="font-mono text-[#6D28D9] dark:text-[#06B6D4]">{pct}%</span>
                </label>
                <input
                  id={`cp-${b.key}`}
                  type="number"
                  min={0}
                  value={plan[b.key]}
                  onChange={(e) => setPlan((p) => ({ ...p, [b.key]: Math.max(0, Number(e.target.value) || 0) }))}
                  className="w-full rounded-xl bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-800 px-3 py-2 text-sm font-mono tabular-nums text-[#24143D] dark:text-white"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Content Plan Deliverables */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold text-[#24143D] dark:text-white">
          Content Deliverables ({plan.deliverables.length})
        </h2>

        <form onSubmit={addDeliverable} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
          <input
            type="text"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            placeholder="Add deliverable (e.g., Launch Day Carousel)"
            className="sm:col-span-5 rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2 text-sm text-[#24143D] dark:text-white"
          />
          <select
            value={newPlatform}
            onChange={(e) => setNewPlatform(e.target.value)}
            aria-label="Deliverable platform"
            className="sm:col-span-3 rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3 py-2 text-sm text-[#24143D] dark:text-white"
          >
            {PLATFORM_OPTIONS.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
          <input
            type="date"
            value={newDue}
            onChange={(e) => setNewDue(e.target.value)}
            aria-label="Deliverable due date"
            className="sm:col-span-2 rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3 py-2 text-xs font-mono text-[#24143D] dark:text-white"
          />
          <button
            type="submit"
            className="sm:col-span-2 brand-gradient-bg text-white text-xs font-bold px-3 py-2 rounded-xl inline-flex items-center justify-center gap-1 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </form>

        <div className="overflow-x-auto bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-purple-200/70 dark:border-purple-800 text-slate-500 dark:text-purple-300">
                <th className="py-2.5 px-4 font-semibold">Deliverable</th>
                <th className="py-2.5 px-4 font-semibold">Platform</th>
                <th className="py-2.5 px-4 font-semibold">Due Date</th>
                <th className="py-2.5 px-4 font-semibold">Status</th>
                <th className="py-2.5 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-100 dark:divide-purple-900/50">
              {plan.deliverables.map((d) => (
                <tr key={d.id}>
                  <td className="py-2.5 px-4 font-semibold text-[#24143D] dark:text-white">{d.item}</td>
                  <td className="py-2.5 px-4 text-[#EC4899] font-medium">{d.platform}</td>
                  <td className="py-2.5 px-4 font-mono tabular-nums text-slate-600 dark:text-purple-200">{d.dueDate}</td>
                  <td className="py-2.5 px-4">
                    <select
                      aria-label={`Status for ${d.item}`}
                      value={d.status}
                      onChange={(e) => updateDeliverableStatus(d.id, e.target.value as Deliverable['status'])}
                      className="rounded-lg bg-white dark:bg-[#20143B] border border-purple-200 dark:border-purple-700 px-2 py-1 text-xs font-semibold text-[#24143D] dark:text-white"
                    >
                      <option value="Planned">Planned</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Approved">Approved</option>
                    </select>
                  </td>
                  <td className="py-2.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => removeDeliverable(d.id)}
                      aria-label={`Remove ${d.item}`}
                      className="p-1.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* KPI Notes & Export Actions */}
      <div className="space-y-3">
        <label htmlFor="cp-kpi" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200">
          Target KPIs &amp; Campaign Notes
        </label>
        <textarea
          id="cp-kpi"
          rows={2}
          value={plan.kpiNotes}
          onChange={(e) => setPlan((p) => ({ ...p, kpiNotes: e.target.value }))}
          className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 p-3 text-sm text-[#24143D] dark:text-white"
        />

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={exportMarkdown}
            className="brand-gradient-bg text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export Brief (.md)</span>
          </button>
          <button
            type="button"
            onClick={exportCsv}
            className="px-4 py-2.5 rounded-xl border border-purple-200 dark:border-purple-800 text-xs sm:text-sm font-bold text-[#6D28D9] dark:text-[#06B6D4] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export Deliverables CSV</span>
          </button>
          <button
            type="button"
            onClick={() => setPlan(createDefaultCampaign())}
            className="px-4 py-2.5 rounded-xl border border-purple-200 dark:border-purple-800 text-xs sm:text-sm font-semibold text-slate-600 dark:text-purple-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Template</span>
          </button>
        </div>
      </div>
    </div>
  );
};
