import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Mail, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SITE_CONFIG } from '../data/categories';
import { FOUNDER_INFO, PARENT_NETWORK } from '../data/network';

export const Footer: React.FC = () => {
  return (
    <footer className="relative border-t border-slate-200 dark:border-[#00E5FF]/20 bg-white/90 dark:bg-[#05070D]/90 backdrop-blur-md mt-16 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block" aria-label="RajSocialBox Home">
              <BrandLogo size="lg" />
            </Link>

            <p className="text-sm font-bold tracking-wide text-[#0088AA] dark:text-[#00E5FF]">
              {SITE_CONFIG.tagline}
            </p>

            <p className="text-sm leading-relaxed text-[#4B5B73] dark:text-[#AAB4C5] max-w-sm">
              {SITE_CONFIG.description}
            </p>

            <div className="pt-1 flex items-center gap-2.5 text-xs text-[#4B5B73] dark:text-[#AAB4C5]">
              <ShieldCheck className="w-4 h-4 text-[#00E5FF] shrink-0" />
              <span>
                Part of{' '}
                <a
                  href={PARENT_NETWORK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0F172A] dark:text-white hover:text-[#00E5FF] transition-colors"
                >
                  {PARENT_NETWORK.name}
                </a>
              </span>
            </div>
          </div>

          {/* Platform */}
          <div className="lg:col-span-2 space-y-3.5">
            <h2 className="text-xs font-extrabold tracking-widest uppercase text-[#FF1744] dark:text-[#FF6B00]">
              Platform
            </h2>
            <ul className="space-y-2.5 text-sm text-[#4B5B73] dark:text-[#AAB4C5]">
              <li><Link to="/" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors">Home</Link></li>
              <li><Link to="/tools" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors">Tools</Link></li>
              <li><Link to="/categories" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors">Categories</Link></li>
              <li><Link to="/guides" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors">Guides</Link></li>
              <li><Link to="/about" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors">About RajSocialBox</Link></li>
            </ul>
          </div>

          {/* Founder */}
          <div className="lg:col-span-2 space-y-3.5">
            <h2 className="text-xs font-extrabold tracking-widest uppercase text-[#FF1744] dark:text-[#FF6B00]">
              Founder
            </h2>
            <ul className="space-y-2.5 text-sm text-[#4B5B73] dark:text-[#AAB4C5]">
              <li>
                <Link to="/about-founder" className="font-semibold text-[#0F172A] dark:text-white hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors">
                  {FOUNDER_INFO.name}
                </Link>
              </li>
              <li>
                <Link to="/about-founder" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors">
                  About the Founder
                </Link>
              </li>
              <li>
                <a
                  href={PARENT_NETWORK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors"
                >
                  <span>{PARENT_NETWORK.name}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </li>
            </ul>
          </div>

          {/* Our Network */}
          <div className="lg:col-span-2 space-y-3.5">
            <h2 className="text-xs font-extrabold tracking-widest uppercase text-[#FF1744] dark:text-[#FF6B00]">
              Our Network
            </h2>
            <ul className="space-y-2.5 text-sm text-[#4B5B73] dark:text-[#AAB4C5]">
              <li>
                <Link to="/#network" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors">
                  View All 26 Websites
                </Link>
              </li>
              <li>
                <a
                  href={PARENT_NETWORK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors"
                >
                  <span>Visit RajToolBox.com</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </li>
            </ul>

            <div className="pt-2 space-y-2.5">
              <h2 className="text-xs font-extrabold tracking-widest uppercase text-[#FF1744] dark:text-[#FF6B00]">
                Contact
              </h2>
              <a
                href={`mailto:${FOUNDER_INFO.email}`}
                className="flex items-center gap-2 text-sm text-[#0F172A] dark:text-white hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#FF1744] shrink-0" />
                <span className="underline underline-offset-4 decoration-slate-300 dark:decoration-cyan-500/40">
                  {FOUNDER_INFO.email}
                </span>
              </a>
              <Link to="/contact" className="block text-sm text-[#4B5B73] dark:text-[#AAB4C5] hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors">
                Contact Form
              </Link>
            </div>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2 space-y-3.5">
            <h2 className="text-xs font-extrabold tracking-widest uppercase text-[#FF1744] dark:text-[#FF6B00]">
              Legal
            </h2>
            <ul className="space-y-2.5 text-sm text-[#4B5B73] dark:text-[#AAB4C5]">
              <li><Link to="/privacy-policy" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link to="/disclaimer" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors">Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#4B5B73] dark:text-[#AAB4C5]">
          <p>© 2026 RajSocialBox. Part of RajToolBox Network. All Rights Reserved.</p>
          <p>
            Independent creator utilities &amp; guides. Founded by{' '}
            <Link to="/about-founder" className="font-semibold text-[#0F172A] dark:text-white hover:text-[#00E5FF]">
              {FOUNDER_INFO.name}
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
};
