import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, ShieldCheck, ArrowRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CATEGORIES, SITE_CONFIG } from '../data/categories';
import { COUNTRIES } from '../data/countries';
import { TOOLS } from '../data/tools';

export const Footer: React.FC = () => {
  const popularTools = TOOLS.filter((t) => t.popular).slice(0, 6);

  return (
    <footer className="bg-white dark:bg-[#120A24] border-t border-[#E9DDF5] dark:border-purple-900/50 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block" aria-label="RajSocialBox Home">
              <BrandLogo size="lg" />
            </Link>

            <p className="text-base font-medium text-[#24133F]/80 dark:text-purple-100/90">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </p>

            <p className="text-sm leading-relaxed text-[#78678F] dark:text-purple-200/75 max-w-sm">
              {SITE_CONFIG.description} Tools-only platform running privately inside your browser across 10 international markets.
            </p>

            <div className="pt-2 space-y-2.5 text-sm">
              <a
                href={`mailto:${SITE_CONFIG.networkEmail}`}
                className="flex items-center gap-2.5 text-[#24133F]/85 dark:text-purple-100 hover:text-[#6D28D9] dark:hover:text-[#EC4899] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#EC4899] shrink-0" />
                <span className="underline underline-offset-4 decoration-[#E9DDF5] dark:decoration-purple-700">
                  {SITE_CONFIG.networkEmail}
                </span>
              </a>
              <div className="flex items-center gap-2.5 text-[#78678F] dark:text-purple-200/80">
                <ShieldCheck className="w-4 h-4 text-[#06B6D4] shrink-0" />
                <span>
                  Founder: <strong className="font-semibold text-[#24133F] dark:text-white">{SITE_CONFIG.founder}</strong> · {SITE_CONFIG.network}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3.5">
            <h2 className="text-xs font-extrabold tracking-widest uppercase text-[#EC4899]">
              Categories
            </h2>
            <ul className="space-y-2.5 text-sm text-[#78678F] dark:text-purple-200/80">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="hover:text-[#6D28D9] dark:hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#6D28D9] dark:text-[#EC4899] hover:underline"
                >
                  <span>View All {CATEGORIES.length} Categories</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3.5">
            <h2 className="text-xs font-extrabold tracking-widest uppercase text-[#EC4899]">
              Popular Tools
            </h2>
            <ul className="space-y-2.5 text-sm text-[#78678F] dark:text-purple-200/80">
              {popularTools.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    to={`/${tool.slug}`}
                    className="hover:text-[#6D28D9] dark:hover:text-white transition-colors"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#6D28D9] dark:text-[#EC4899] hover:underline"
                >
                  <span>Explore All {TOOLS.length} Tools</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3.5">
            <h2 className="text-xs font-extrabold tracking-widest uppercase text-[#EC4899]">
              Company &amp; Legal
            </h2>
            <ul className="space-y-2.5 text-sm text-[#78678F] dark:text-purple-200/80">
              <li>
                <Link to="/about" className="hover:text-[#6D28D9] dark:hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#6D28D9] dark:hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#6D28D9] dark:hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:text-[#6D28D9] dark:hover:text-white transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="hover:text-[#6D28D9] dark:hover:text-white transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* International Countries Quick Bar */}
        <div className="mt-10 pt-6 border-t border-[#E9DDF5] dark:border-purple-900/50">
          <p className="text-[11px] font-extrabold tracking-widest uppercase text-[#0891B2] dark:text-[#06B6D4] mb-3">
            Explore Tools by Country
          </p>
          <div className="flex flex-wrap gap-2">
            {COUNTRIES.map((c) => (
              <Link
                key={c.slug}
                to={`/country/${c.slug}`}
                className="px-3 py-1.5 rounded-lg bg-[#FAF5FF] dark:bg-[#20143B] border border-[#E9DDF5] dark:border-purple-800/60 text-xs font-semibold text-[#24133F] dark:text-purple-100 hover:border-[#6D28D9] hover:text-[#6D28D9] transition-colors"
              >
                {c.flag} {c.shortName}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#E9DDF5] dark:border-purple-900/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#78678F] dark:text-purple-200/65">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName} ({SITE_CONFIG.domain.replace('https://', '')}). Founded by {SITE_CONFIG.founder} · {SITE_CONFIG.network}.
          </p>
          <p>
            Independent creator utilities. Not affiliated with Instagram, Meta, YouTube, TikTok, X, LinkedIn, or Pinterest.
          </p>
        </div>
      </div>
    </footer>
  );
};
