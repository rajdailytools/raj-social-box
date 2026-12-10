import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark } from 'lucide-react';
import { ToolDefinition } from '../data/tools';
import { ToolIcon } from './ToolIcon';
import { useAppContext } from '../context/AppContext';

interface ToolCardProps {
  tool: ToolDefinition;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  const { isBookmarked, toggleBookmark } = useAppContext();
  const saved = isBookmarked(tool.slug);

  const iconPalette =
    tool.accentColor === 'pink'
      ? 'bg-[#FDF2F8] dark:bg-pink-950/50 text-[#EC4899]'
      : tool.accentColor === 'cyan'
        ? 'bg-[#ECFEFF] dark:bg-cyan-950/50 text-[#0891B2] dark:text-[#06B6D4]'
        : 'bg-[#F3EEFF] dark:bg-purple-950/60 text-[#6D28D9] dark:text-purple-300';

  const labelPalette =
    tool.accentColor === 'pink'
      ? 'text-[#EC4899]'
      : tool.accentColor === 'cyan'
        ? 'text-[#0891B2] dark:text-[#06B6D4]'
        : 'text-[#6D28D9] dark:text-purple-300';

  return (
    <article className="group bg-white dark:bg-[#20143B] rounded-[20px] border border-purple-100/90 dark:border-purple-800/50 p-6 shadow-[0_2px_12px_rgba(109,40,217,0.05)] hover:shadow-[0_12px_28px_rgba(109,40,217,0.12)] dark:hover:shadow-[0_12px_28px_rgba(0,0,0,0.35)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between">
      <div>
        {/* Top Row: Pastel Icon Box + Category Label & Bookmark (Exact RajToolBox Screenshot 2) */}
        <div className="flex items-start justify-between gap-3 mb-5">
          <Link
            to={`/${tool.slug}`}
            tabIndex={-1}
            className={`w-12 h-12 rounded-xl ${iconPalette} inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105`}
          >
            <ToolIcon name={tool.iconName} className="w-5 h-5" />
          </Link>

          <div className="flex items-center gap-2.5 pt-1">
            <span className={`text-xs font-bold tracking-wider uppercase ${labelPalette}`}>
              {tool.badgeLabel}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                toggleBookmark(tool.slug);
              }}
              aria-label={saved ? `Remove ${tool.name} from saved tools` : `Save ${tool.name}`}
              title={saved ? 'Remove bookmark' : 'Bookmark tool'}
              className={`w-8 h-8 rounded-lg inline-flex items-center justify-center transition-colors cursor-pointer ${
                saved
                  ? 'text-[#EC4899] bg-pink-50 dark:bg-pink-950/50'
                  : 'text-slate-400 hover:text-[#6D28D9] hover:bg-purple-50 dark:hover:bg-purple-900/40'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Title & 2-Line Description */}
        <Link to={`/${tool.slug}`} className="block group/link">
          <h3 className="text-[1.125rem] font-bold text-[#24143D] dark:text-white group-hover/link:text-[#6D28D9] dark:group-hover/link:text-[#EC4899] transition-colors mb-2 leading-snug">
            {tool.name}
          </h3>
          <p className="text-sm text-slate-600 dark:text-purple-200/75 leading-relaxed line-clamp-2">
            {tool.description}
          </p>
        </Link>
      </div>

      {/* Bottom Hairline Bar: Open Tool -> & 100% FREE */}
      <div className="mt-6 pt-4 border-t border-purple-100/80 dark:border-purple-800/50 flex items-center justify-between gap-2">
        <Link
          to={`/${tool.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6D28D9] dark:text-[#EC4899] group-hover:gap-2 transition-all"
        >
          <span>Open Tool</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-400 dark:text-purple-300/60">
          100% FREE
        </span>
      </div>
    </article>
  );
};
