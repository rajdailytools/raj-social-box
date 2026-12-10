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
            className="bg-white dark:bg-[#20143B] rounded-2xl border border-purple-100 dark:border-purple-800/50 overflow-hidden transition-colors"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full text-left px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 cursor-pointer hover:bg-purple-50/50 dark:hover:bg-purple-900/20 transition-colors"
            >
              <span className="text-base font-semibold text-[#24143D] dark:text-white leading-snug">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#6D28D9] dark:text-[#EC4899] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-purple-200/80 border-t border-purple-50 dark:border-purple-900/40">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
