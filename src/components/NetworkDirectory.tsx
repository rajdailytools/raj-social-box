import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Baby,
  Briefcase,
  Building2,
  Calculator,
  CloudSun,
  Code2,
  Cpu,
  ExternalLink,
  FileText,
  Gauge,
  Globe2,
  GraduationCap,
  HeartPulse,
  Home,
  Languages,
  Music,
  Package,
  PawPrint,
  Plane,
  Printer,
  Share2,
  Shirt,
  Sprout,
  Sun,
  TrendingUp,
  Users,
  Video,
  Youtube,
} from 'lucide-react';
import { NETWORK_WEBSITES, PARENT_NETWORK } from '../data/network';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Code2,
  FileText,
  Users,
  GraduationCap,
  Briefcase,
  Building2,
  HeartPulse,
  Gauge,
  Package,
  Share2,
  Video,
  Music,
  Youtube,
  Sun,
  Plane,
  CloudSun,
  Sprout,
  TrendingUp,
  Cpu,
  Shirt,
  Home,
  PawPrint,
  Printer,
  Languages,
  Calculator,
  Baby,
};

interface NetworkDirectoryProps {
  id?: string;
  showHeader?: boolean;
  showActions?: boolean;
  compact?: boolean;
}

export const NetworkDirectory: React.FC<NetworkDirectoryProps> = ({
  id = 'network',
  showHeader = true,
  showActions = true,
  compact = false,
}) => {
  return (
    <section
      id={id}
      className={
        compact
          ? 'space-y-6'
          : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-slate-200/70 dark:border-[#1E2E4A]/70 space-y-8'
      }
    >
      {showHeader && (
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#0088AA] dark:text-[#00E5FF] inline-flex items-center gap-1.5">
              <Globe2 className="w-3.5 h-3.5" />
              <span>{PARENT_NETWORK.name}</span>
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              Explore the RajToolBox Network
            </h2>
            <p className="text-sm sm:text-base font-semibold text-[#FF1744] dark:text-[#FF6B00]">
              {PARENT_NETWORK.subtitle}
            </p>
            <p className="text-sm sm:text-[15px] text-slate-600 dark:text-[#AAB4C5] leading-relaxed">
              {PARENT_NETWORK.description}
            </p>
          </div>

          {showActions && (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={PARENT_NETWORK.url}
                target="_blank"
                rel="noopener noreferrer"
                className="brand-gradient-bg rsb-btn-glow text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>Visit Main Network</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <Link
                to="/about-founder"
                className="rsb-glass text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white px-5 py-2.5 rounded-xl hover:border-[#00E5FF] transition-colors whitespace-nowrap"
              >
                Meet the Founder
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Responsive Grid: Mobile 1–2/row, Tablet 3/row, Desktop 4–5/row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3.5 sm:gap-4 items-stretch">
        {NETWORK_WEBSITES.map((site) => {
          const Icon = ICON_MAP[site.iconName] || Globe2;
          return (
            <article
              key={site.id}
              className={`group relative rsb-glass rsb-sheen rounded-2xl p-4 sm:p-4.5 flex flex-col justify-between gap-3 transition-all duration-300 hover:-translate-y-1 ${
                site.isCurrent
                  ? 'border-[#FF1744]/60 dark:border-[#00E5FF]/60 shadow-[0_0_24px_rgba(0,229,255,0.14)]'
                  : ''
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-0 h-[2px] rounded-full opacity-40 group-hover:opacity-100 transition-opacity"
                style={{
                  background: `linear-gradient(90deg, transparent 0%, ${site.accentHex} 50%, transparent 100%)`,
                }}
              />

              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <span
                    className="w-10 h-10 rounded-xl inline-flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105"
                    style={{
                      background: `${site.accentHex}1F`,
                      border: `1px solid ${site.accentHex}55`,
                      color: site.accentHex,
                    }}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-[#AAB4C5]/70 tabular-nums">
                    {String(site.id).padStart(2, '0')}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-sm font-extrabold text-[#0F172A] dark:text-white group-hover:text-[#FF1744] dark:group-hover:text-[#00E5FF] transition-colors leading-snug">
                    {site.name}
                  </h3>
                  <p
                    className="text-[11px] font-bold tracking-wide"
                    style={{ color: site.accentHex }}
                  >
                    {site.category}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-[#AAB4C5]">
                    {site.description}
                  </p>
                </div>
              </div>

              <div className="pt-2.5 border-t border-slate-200/70 dark:border-white/10">
                {site.isCurrent ? (
                  <Link
                    to="/"
                    className="inline-flex items-center justify-between w-full text-xs font-bold text-[#FF1744] dark:text-[#00E5FF] hover:underline"
                  >
                    <span>Current Platform</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                ) : site.url ? (
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full text-xs font-bold text-[#0F172A] dark:text-white hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors"
                  >
                    <span>Visit Website</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                ) : (
                  <span className="inline-flex items-center justify-between w-full text-[11px] font-semibold text-slate-500 dark:text-[#AAB4C5]/80">
                    <span>{site.urlNote || 'Link pending verification'}</span>
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {showActions && (
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={PARENT_NETWORK.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rsb-glass px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white hover:border-[#00E5FF] inline-flex items-center gap-2 transition-colors"
          >
            <span>View All Websites on RajToolBox.com</span>
            <ExternalLink className="w-4 h-4 text-[#00E5FF]" />
          </a>
        </div>
      )}
    </section>
  );
};
