import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronsDownUp, ChevronsUpDown, Search } from 'lucide-react';
import { IgFaqItem } from '../../data/igDownloaderTranslations';

interface IgFaqSectionProps {
  faqs: IgFaqItem[];
  heading: string;
  subheading: string;
  searchPlaceholder: string;
  expandAllLabel: string;
  collapseAllLabel: string;
  showingCountLabel: string;
  noMatchLabel: string;
}

export const IgFaqSection: React.FC<IgFaqSectionProps> = ({
  faqs,
  heading,
  subheading,
  searchPlaceholder,
  expandAllLabel,
  collapseAllLabel,
  showingCountLabel,
  noMatchLabel,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openIndices, setOpenIndices] = useState<Set<number>>(() => new Set([0, 1]));

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return faqs
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => {
        if (!q) return true;
        return (
          item.question.toLowerCase().includes(q) ||
          item.answer.toLowerCase().includes(q)
        );
      });
  }, [faqs, searchQuery]);

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  };

  const expandAll = () => {
    setOpenIndices(new Set(filteredFaqs.map((x) => x.idx)));
  };

  const collapseAll = () => {
    setOpenIndices(new Set());
  };

  return (
    <section aria-labelledby="ig-faq-heading" className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 id="ig-faq-heading" className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            {heading}
          </h2>
          <p className="mt-1.5 text-sm text-[#4B5B73] dark:text-[#AAB4C5]">{subheading}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono font-bold px-3 py-1.5 rounded-xl bg-cyan-50 dark:bg-[#00E5FF]/10 border border-cyan-200 dark:border-[#00E5FF]/30 text-[#0088AA] dark:text-[#00E5FF]">
            {showingCountLabel}: {faqs.length}
          </span>
          <button
            type="button"
            onClick={expandAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-[#0B1220] border border-slate-200 dark:border-[#1E2E4A] text-[#0F172A] dark:text-white hover:border-[#00E5FF]/60 transition-colors cursor-pointer"
          >
            <ChevronsUpDown className="w-3.5 h-3.5" />
            <span>{expandAllLabel}</span>
          </button>
          <button
            type="button"
            onClick={collapseAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-[#0B1220] border border-slate-200 dark:border-[#1E2E4A] text-[#0F172A] dark:text-white hover:border-[#FF1744]/50 transition-colors cursor-pointer"
          >
            <ChevronsDownUp className="w-3.5 h-3.5" />
            <span>{collapseAllLabel}</span>
          </button>
        </div>
      </div>

      {/* Search FAQs */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={searchPlaceholder}
          aria-label={searchPlaceholder}
          className="w-full h-12 pl-11 pr-4 rounded-2xl bg-white dark:bg-[#071426] border border-slate-200 dark:border-[#1E2E4A] focus:border-[#00E5FF] focus:outline-none text-sm text-[#0F172A] dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#AAB4C5]/60"
        />
      </div>

      {filteredFaqs.length === 0 ? (
        <div className="rsb-glass rounded-2xl p-6 text-center text-sm text-[#4B5B73] dark:text-[#AAB4C5]">
          {noMatchLabel}
        </div>
      ) : (
        <div className="space-y-2.5">
          {filteredFaqs.map(({ item, idx }) => {
            const isOpen = openIndices.has(idx);
            return (
              <div
                key={`faq-${idx}`}
                className="rsb-glass rounded-2xl border border-slate-200/80 dark:border-[#1E2E4A] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 text-start flex items-center justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <span className="flex items-start gap-3">
                    <span className="text-xs font-mono font-bold text-[#FF1744] dark:text-[#00E5FF] mt-0.5 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-white leading-snug">
                      {item.question}
                    </span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#4B5B73] dark:text-[#AAB4C5] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#00E5FF]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 border-t border-slate-100 dark:border-white/5">
                    <p className="text-sm text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
