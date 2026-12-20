import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CATEGORIES, SITE_CONFIG } from '../data/categories';
import { COUNTRIES } from '../data/countries';
import { TOOLS } from '../data/tools';

export const Footer: React.FC = () => {
  const popularTools = TOOLS.filter((t) => t.popular).slice(0, 6);

  return (
    <footer className="relative border-t border-slate-200 dark:border-[#00E5FF]/20 bg-white/90 dark:bg-[#05070D]/90 backdrop-blur-md mt-16 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block" aria-label="RajSocialBox Home">
              <BrandLogo size="lg" />
            </Link>

            <p className="text-sm font-bold tracking-wide text-[#0088AA] dark:text-[#00E5FF]">
              {SITE_CONFIG.tagline}
            </p>

            <p className="text-sm leading-relaxed text-[#4B5B73] dark:text-[#AAB4C5] max-w-sm">
              {SITE_CONFIG.description} Tools-only platform running privately inside your browser across {CATEGORIES.length} categories and {COUNTRIES.length} countries.
            </p>

            <div className="pt-2 space-y-2.5 text-sm">
              <a
                href={`mailto:${SITE_CONFIG.networkEmail}`}
                className="flex items-center gap-2.5 text-[#0F172A] dark:text-white hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#FF1744] shrink-0" />
                <span className="underline underline-offset-4 decoration-slate-300 dark:decoration-cyan-500/40">
                  {SITE_CONFIG.networkEmail}
                </span>
              </a>
              <div className="flex items-center gap-2.5 text-[#4B5B73] dark:text-[#AAB4C5]">
                <ShieldCheck className="w-4 h-4 text-[#00E5FF] shrink-0" />
                <span>
                  Founder: <strong className="font-semibold text-[#0F172A] dark:text-white">{SITE_CONFIG.founder}</strong> · {SITE_CONFIG.network}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3.5">
            <h2 className="text-xs font-extrabold tracking-widest uppercase text-[#FF1744] dark:text-[#FF6B00]">
              Categories
            </h2>
            <ul className="space-y-2.5 text-sm text-[#4B5B73] dark:text-[#AAB4C5]">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-1.5 font-bold text-[#FF1744] dark:text-[#00E5FF] hover:underline"
                >
                  <span>View All {CATEGORIES.length} Categories</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3.5">
            <h2 className="text-xs font-extrabold tracking-widest uppercase text-[#FF1744] dark:text-[#FF6B00]">
              Popular Tools
            </h2>
            <ul className="space-y-2.5 text-sm text-[#4B5B73] dark:text-[#AAB4C5]">
              {popularTools.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    to={`/${tool.slug}`}
                    className="hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-1.5 font-bold text-[#FF1744] dark:text-[#00E5FF] hover:underline"
                >
                  <span>Explore All {TOOLS.length} Tools</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3.5">
            <h2 className="text-xs font-extrabold tracking-widest uppercase text-[#FF1744] dark:text-[#FF6B00]">
              Platform &amp; Legal
            </h2>
            <ul className="space-y-2.5 text-sm text-[#4B5B73] dark:text-[#AAB4C5]">
              <li><Link to="/saved" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors">Saved Tools</Link></li>
              <li><Link to="/countries" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors">Countries (10)</Link></li>
              <li><Link to="/about" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors">Contact Us</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link to="/disclaimer" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors">Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-white/10">
          <p className="text-[11px] font-extrabold tracking-widest uppercase text-[#0088AA] dark:text-[#00E5FF] mb-3">
            Explore Tools by Country
          </p>
          <div className="flex flex-wrap gap-2">
            {COUNTRIES.map((c) => (
              <Link
                key={c.slug}
                to={`/country/${c.slug}`}
                className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#0B1220] border border-slate-200 dark:border-[#00E5FF]/20 text-xs font-semibold text-[#0F172A] dark:text-white hover:border-[#FF1744] dark:hover:border-[#00E5FF] transition-colors"
              >
                {c.flag} {c.shortName}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#4B5B73] dark:text-[#AAB4C5]">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName} ({SITE_CONFIG.domain.replace('https://', '')}). Founder: {SITE_CONFIG.founder} · {SITE_CONFIG.network}.
          </p>
          <p>
            Independent creator utilities. Detailed guides live on RajSocialBox.info.
          </p>
        </div>
      </div>
    </footer>
  );
};
