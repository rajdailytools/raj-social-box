import React from 'react';
import { Link } from 'react-router-dom';
import {
  Atom,
  Code2,
  ExternalLink,
  GraduationCap,
  Mail,
  Network,
  Search,
  Share2,
  Sparkles,
  Target,
  Wrench,
} from 'lucide-react';
import { FOUNDER_INFO, FOUNDER_INTERESTS, PARENT_NETWORK } from '../data/network';
import { NetworkDirectory } from '../components/NetworkDirectory';
import {
  SeoHead,
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildPersonSchema,
  buildProfilePageSchema,
  buildWebSiteSchema,
} from '../components/SeoHead';

const INTEREST_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Code2,
  Wrench,
  Share2,
  Atom,
  Search,
  GraduationCap,
  Network,
};

export const AboutFounderPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Raj Singh Sengar – Founder of RajToolBox Network | B.Sc. Physics"
        description="Meet Raj Singh Sengar (B.Sc. Physics), Founder of RajToolBox Network—creator of 26 specialized online tool platforms including RajSocialBox."
        canonicalPath="/about-founder"
        ogType="profile"
        ogImage={FOUNDER_INFO.photo}
        schemas={[
          buildPersonSchema(),
          buildProfilePageSchema(),
          buildOrganizationSchema(),
          buildWebSiteSchema(),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
            { name: 'About the Founder', path: '/about-founder' },
          ]),
        ]}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-12">
        {/* Breadcrumb & Hero Profile Card */}
        <header className="space-y-6">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-medium text-slate-500 dark:text-[#AAB4C5] flex flex-wrap items-center gap-2"
          >
            <Link to="/" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF]">
              Home
            </Link>
            <span>/</span>
            <Link to="/about" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF]">
              About
            </Link>
            <span>/</span>
            <span className="text-[#0F172A] dark:text-white font-semibold">About the Founder</span>
          </nav>

          <div className="rsb-glass rounded-[28px] p-6 sm:p-9 grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-9 items-center">
            {/* Authentic Uploaded Founder Photograph */}
            <div className="md:col-span-4 flex justify-center md:justify-start">
              <div className="relative w-52 sm:w-60 aspect-[4/5] rounded-2xl overflow-hidden border-2 border-[#00E5FF]/50 shadow-[0_18px_42px_rgba(0,0,0,0.45),0_0_24px_rgba(0,229,255,0.18)] bg-[#05070D]">
                <img
                  src={FOUNDER_INFO.photo}
                  alt={FOUNDER_INFO.photoAlt}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="md:col-span-8 space-y-4 text-center md:text-left">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0088AA] dark:text-[#00E5FF]">
                {FOUNDER_INFO.education} · {PARENT_NETWORK.name}
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-tight">
                Raj Singh Sengar – Founder of RajToolBox Network
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-[#AAB4C5] leading-relaxed">
                {FOUNDER_INFO.shortBio}
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
                <a
                  href={`mailto:${FOUNDER_INFO.email}`}
                  className="brand-gradient-bg rsb-btn-glow text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>{FOUNDER_INFO.email}</span>
                </a>
                <a
                  href={PARENT_NETWORK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rsb-glass text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white px-5 py-2.5 rounded-xl hover:border-[#00E5FF] inline-flex items-center gap-2 transition-colors"
                >
                  <span>Visit RajToolBox.com</span>
                  <ExternalLink className="w-4 h-4 text-[#00E5FF]" />
                </a>
              </div>
            </div>
          </div>
        </header>

        {/* Required H2 Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="rsb-glass rounded-[24px] p-6 sm:p-8 space-y-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              Who Is Raj Singh Sengar?
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
              {FOUNDER_INFO.whoIs}
            </p>
          </section>

          <section className="rsb-glass rounded-[24px] p-6 sm:p-8 space-y-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              About the Founder
            </h2>
            {FOUNDER_INFO.aboutFounderParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300"
              >
                {paragraph}
              </p>
            ))}
          </section>

          <section className="rsb-glass rounded-[24px] p-6 sm:p-8 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#168BFF]/15 border border-[#168BFF]/40 text-[#168BFF] dark:text-[#00E5FF] inline-flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              Educational Background
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
              {FOUNDER_INFO.educationalBackground}
            </p>
          </section>

          <section className="rsb-glass rounded-[24px] p-6 sm:p-8 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-[#FF1744]/15 border border-[#FF1744]/40 text-[#FF1744] dark:text-[#FF6B00] inline-flex items-center justify-center">
              <Code2 className="w-5 h-5" />
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              Interest in Website Development
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
              {FOUNDER_INFO.webDevelopmentInterest}
            </p>
          </section>
        </div>

        {/* 7 Areas of Interest */}
        <section className="space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#FF1744] dark:text-[#FF6B00]">
              Core Focus
            </p>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-white">
              Areas of Interest &amp; Focus
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FOUNDER_INTERESTS.map((item) => {
              const Icon = INTEREST_ICON_MAP[item.iconName] || Sparkles;
              return (
                <div key={item.title} className="rsb-glass rounded-2xl p-5 space-y-2.5">
                  <span
                    className="w-10 h-10 rounded-xl inline-flex items-center justify-center"
                    style={{
                      background: `${item.accentHex}1F`,
                      border: `1px solid ${item.accentHex}55`,
                      color: item.accentHex,
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <h4 className="text-sm font-extrabold text-[#0F172A] dark:text-white">
                    {item.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-[#AAB4C5]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* RajToolBox Network Overview */}
        <section className="rsb-glass rounded-[28px] p-6 sm:p-9 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#0088AA] dark:text-[#00E5FF]">
                Parent Ecosystem
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
                RajToolBox Network
              </h2>
            </div>
            <a
              href={PARENT_NETWORK.url}
              target="_blank"
              rel="noopener noreferrer"
              className="brand-gradient-bg rsb-btn-glow text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-2 self-start sm:self-auto"
            >
              <span>Visit Main Network</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
          <p className="text-sm sm:text-base font-semibold text-[#FF1744] dark:text-[#FF6B00]">
            {PARENT_NETWORK.subtitle}
          </p>
          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
            {PARENT_NETWORK.description}
          </p>
        </section>

        {/* 26 Specialized Digital Platforms */}
        <section className="space-y-5">
          <div className="space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B00]">
              Connected Portfolio
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              26 Specialized Digital Platforms
            </h2>
          </div>
          <NetworkDirectory id="founder-network-platforms" showHeader={false} compact />
        </section>

        {/* Vision and Mission */}
        <section className="rsb-glass rounded-[28px] p-6 sm:p-9 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            Vision and Mission
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-slate-50 dark:bg-[#05070D]/80 border border-slate-200 dark:border-[#00E5FF]/25 p-5 sm:p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-[#0088AA] dark:text-[#00E5FF] font-extrabold text-sm uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Vision</span>
              </div>
              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                {FOUNDER_INFO.vision}
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 dark:bg-[#05070D]/80 border border-slate-200 dark:border-[#FF1744]/25 p-5 sm:p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-[#FF1744] dark:text-[#FF6B00] font-extrabold text-sm uppercase tracking-wider">
                <Target className="w-4 h-4" />
                <span>Mission</span>
              </div>
              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                {FOUNDER_INFO.mission}
              </p>
            </div>
          </div>
        </section>

        {/* Contact Raj Singh Sengar */}
        <section className="rsb-glass rounded-[28px] p-6 sm:p-9 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            Contact Raj Singh Sengar
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
            For feedback, tool suggestions, bug reports, or questions regarding RajSocialBox or any
            platform in the RajToolBox Network, reach out directly by email or use the contact page.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={`mailto:${FOUNDER_INFO.email}`}
              className="brand-gradient-bg rsb-btn-glow text-white text-sm font-bold px-6 py-3 rounded-xl inline-flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>{FOUNDER_INFO.email}</span>
            </a>
            <Link
              to="/contact"
              className="rsb-glass text-sm font-bold text-[#0F172A] dark:text-white px-6 py-3 rounded-xl hover:border-[#00E5FF] transition-colors"
            >
              Open Contact Page
            </Link>
          </div>
        </section>
      </div>
    </>
  );
};
