import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className="rsb-glass rounded-2xl overflow-hidden transition-colors"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full text-left px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/70 dark:hover:bg-[#111827]/70 transition-colors"
            >
              <span className="text-base font-semibold text-[#0F172A] dark:text-white leading-snug">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#FF1744] dark:text-[#00E5FF] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 sm:px-6 pb-5 pt-2 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-[#AAB4C5] border-t border-slate-200/70 dark:border-[#1E2E4A]/70">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
