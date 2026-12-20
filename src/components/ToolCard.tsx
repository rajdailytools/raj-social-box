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

  const accentStyle =
    tool.accentColor === 'cyan'
      ? {
          iconBg: 'bg-cyan-50 dark:bg-[#00E5FF]/12 text-[#0088AA] dark:text-[#00E5FF] border border-cyan-200 dark:border-[#00E5FF]/30',
          kicker: 'text-[#0088AA] dark:text-[#00E5FF]',
          hoverBorder: 'hover:border-[#00E5FF]/55 dark:hover:border-[#00E5FF]/60',
        }
      : tool.accentColor === 'pink'
        ? {
            iconBg: 'bg-red-50 dark:bg-[#FF1744]/14 text-[#FF1744] dark:text-[#FF4D6D] border border-red-200 dark:border-[#FF1744]/35',
            kicker: 'text-[#FF1744] dark:text-[#FF6B00]',
            hoverBorder: 'hover:border-[#FF1744]/55 dark:hover:border-[#FF1744]/60',
          }
        : {
            iconBg: 'bg-blue-50 dark:bg-[#168BFF]/14 text-[#168BFF] dark:text-[#4DA3FF] border border-blue-200 dark:border-[#168BFF]/35',
            kicker: 'text-[#168BFF] dark:text-[#00E5FF]',
            hoverBorder: 'hover:border-[#168BFF]/55 dark:hover:border-[#168BFF]/60',
          };

  return (
    <article
      className={`group rsb-glass rsb-sheen rounded-2xl p-5 sm:p-6 ${accentStyle.hoverBorder} hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between`}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <Link
            to={`/${tool.slug}`}
            tabIndex={-1}
            className={`w-11 h-11 rounded-xl ${accentStyle.iconBg} inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105`}
          >
            <ToolIcon name={tool.iconName} className="w-5 h-5" />
          </Link>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleBookmark(tool.slug);
            }}
            aria-label={saved ? `Remove ${tool.name} from saved tools` : `Save ${tool.name}`}
            title={saved ? 'Remove bookmark' : 'Save tool'}
            className={`w-9 h-9 rounded-xl inline-flex items-center justify-center transition-colors cursor-pointer ${
              saved
                ? 'text-[#FF1744] bg-[#FF1744]/12 border border-[#FF1744]/30'
                : 'text-slate-400 hover:text-[#00E5FF] hover:bg-slate-100 dark:hover:bg-white/10'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
          </button>
        </div>

        <p className={`text-[11px] font-bold tracking-wider uppercase mb-1.5 ${accentStyle.kicker}`}>
          {tool.badgeLabel}
          {tool.platforms && tool.platforms.length > 0 ? ` · ${tool.platforms[0]}` : ''}
        </p>

        <Link to={`/${tool.slug}`} className="block group/link">
          <h3 className="text-[1.08rem] font-bold text-[#0F172A] dark:text-white group-hover/link:text-[#FF1744] dark:group-hover/link:text-[#00E5FF] transition-colors mb-1.5 leading-snug">
            {tool.name}
          </h3>
          <p className="text-sm text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed line-clamp-2">
            {tool.description}
          </p>
        </Link>
      </div>

      <div className="mt-5 pt-3.5 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-2">
        <Link
          to={`/${tool.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF1744] dark:text-[#FF6B00] group-hover:text-[#00E5FF] group-hover:gap-2 transition-all"
        >
          <span>Open Tool</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <span className="text-[11px] font-mono text-[#4B5B73] dark:text-[#AAB4C5]">
          {tool.toolType || 'Free'}
        </span>
      </div>
    </article>
  );
};
