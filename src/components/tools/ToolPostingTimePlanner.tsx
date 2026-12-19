import React, { useMemo, useState } from 'react';
import { Check, Copy, Globe, RotateCcw } from 'lucide-react';
import { COUNTRIES, CountrySlug, getCountryBySlug } from '../../data/countries';
import { useAppContext } from '../../context/AppContext';
import { copyTextToClipboard } from '../../utils/browserHelpers';

export const ToolPostingTimePlanner: React.FC = () => {
  const { selectedCountry } = useAppContext();
  const [sourceCountry, setSourceCountry] = useState<CountrySlug>(
    selectedCountry === 'all' ? 'india' : selectedCountry
  );
  const [dateInput, setDateInput] = useState(() => new Date().toISOString().slice(0, 10));
  const [timeInput, setTimeInput] = useState('18:00');
  const [copied, setCopied] = useState(false);

  const source = getCountryBySlug(sourceCountry) || COUNTRIES[0];

  const rows = useMemo(() => {
    const [year, month, day] = dateInput.split('-').map(Number);
    const [hour, minute] = timeInput.split(':').map(Number);
    if (!year || !month || !day || Number.isNaN(hour) || Number.isNaN(minute)) {
      return [];
    }

    // Resolve exact UTC instant matching the selected wall time in source.timeZone
    const approxUtc = new Date(Date.UTC(year, month - 1, day, hour, minute, 0));
    const fmtParts = new Intl.DateTimeFormat('en-US', {
      timeZone: source.timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(approxUtc);

    const getPart = (type: string) => Number(fmtParts.find((p) => p.type === type)?.value || 0);
    const zonedHour = getPart('hour') === 24 ? 0 : getPart('hour');
    const zonedAsUtc = Date.UTC(getPart('year'), getPart('month') - 1, getPart('day'), zonedHour, getPart('minute'), 0);
    const targetUtc = new Date(approxUtc.getTime() - (zonedAsUtc - approxUtc.getTime()));

    return COUNTRIES.map((country) => {
      const localTime = new Intl.DateTimeFormat(country.locale, {
        timeZone: country.timeZone,
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }).format(targetUtc);

      const hourNumFmt = new Intl.DateTimeFormat('en-US', {
        timeZone: country.timeZone,
        hour: '2-digit',
        hour12: false,
      }).format(targetUtc);
      const hr = Number(hourNumFmt) % 24;
      const windowLabel =
        hr >= 6 && hr < 12
          ? 'Morning'
          : hr >= 12 && hr < 17
            ? 'Afternoon'
            : hr >= 17 && hr < 22
              ? 'Evening'
              : 'Overnight';

      return { country, localTime, windowLabel };
    });
  }, [dateInput, timeInput, source.timeZone]);

  const handleCopy = async () => {
    const summary =
      `Global Posting Slot (${source.flag} ${source.name}: ${dateInput} ${timeInput})\n` +
      rows.map((r) => `${r.country.name} (${r.country.timeZoneLabel}): ${r.localTime} [${r.windowLabel}]`).join('\n');
    if (await copyTextToClipboard(summary)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="pt-country" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Your Reference Country / Zone
          </label>
          <select
            id="pt-country"
            value={sourceCountry}
            onChange={(e) => setSourceCountry(e.target.value as CountrySlug)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          >
            {COUNTRIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.flag} {c.name} — {c.timeZoneLabel}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="pt-date" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Planned Date
          </label>
          <input
            id="pt-date"
            type="date"
            value={dateInput}
            onChange={(e) => setDateInput(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="pt-time" className="block text-xs font-bold uppercase tracking-wider text-[#78678F] dark:text-purple-200 mb-1.5">
            Planned Time ({source.shortName})
          </label>
          <input
            id="pt-time"
            type="time"
            value={timeInput}
            onChange={(e) => setTimeInput(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-[#E9DDF5] dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono text-[#24133F] dark:text-white focus:border-[#6D28D9] focus:outline-none"
          />
        </div>
      </div>

      <p className="text-xs text-[#78678F] dark:text-purple-300/85 flex items-start gap-2">
        <Globe className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
        <span>
          Converts your exact planned publishing time accurately across all 10 supported countries using your browser’s IANA time zone database (DST-aware). No fabricated “magic best time” claims—check your native platform Insights to pick the hours your audience is actually active.
        </span>
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {rows.map(({ country, localTime, windowLabel }) => {
          const isSource = country.slug === sourceCountry;
          const badgeColor =
            windowLabel === 'Morning'
              ? 'text-amber-700 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-300'
              : windowLabel === 'Afternoon'
                ? 'text-[#0891B2] bg-[#ECFEFF] dark:bg-cyan-950/40 dark:text-[#06B6D4]'
                : windowLabel === 'Evening'
                  ? 'text-[#6D28D9] bg-[#F3EEFF] dark:bg-purple-950/50 dark:text-purple-300'
                  : 'text-slate-500 bg-slate-100 dark:bg-slate-800 dark:text-slate-300';
          return (
            <div
              key={country.slug}
              className={`rounded-2xl border p-4 space-y-2 ${
                isSource
                  ? 'border-[#6D28D9] bg-purple-50/70 dark:bg-purple-950/40'
                  : 'border-[#E9DDF5] dark:border-purple-800/70 bg-[#FAF5FF] dark:bg-[#160D2B]'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-sm font-bold text-[#24133F] dark:text-white truncate">
                  {country.flag} {country.shortName}
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${badgeColor}`}>
                  {windowLabel}
                </span>
              </div>
              <p className="text-sm font-mono font-bold text-[#24133F] dark:text-white tabular-nums">
                {localTime}
              </p>
              <p className="text-[11px] font-mono text-[#78678F] dark:text-purple-300/75">
                {country.timeZoneLabel}
              </p>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleCopy}
          className="brand-gradient-bg text-white text-sm font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-2 cursor-pointer"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? 'Copied Schedule' : 'Copy All 10 Time Zones'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setDateInput(new Date().toISOString().slice(0, 10));
            setTimeInput('18:00');
          }}
          className="px-4 py-2.5 rounded-xl border border-[#E9DDF5] dark:border-purple-800 text-sm font-semibold text-[#24133F] dark:text-purple-100 inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
};
