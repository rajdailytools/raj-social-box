import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Copy, ExternalLink, Info, Mail, Send, ShieldCheck } from 'lucide-react';
import { CATEGORIES, SITE_CONFIG } from '../data/categories';
import { FOUNDER_INFO, PARENT_NETWORK } from '../data/network';
import { GUIDES } from '../data/guides';
import { TOOLS } from '../data/tools';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';

const TrustWrapper: React.FC<{
  title: string;
  seoTitle: string;
  description: string;
  path: string;
  eyebrow: string;
  children: React.ReactNode;
}> = ({ title, seoTitle, description, path, eyebrow, children }) => (
  <>
    <SeoHead
      title={seoTitle}
      description={description}
      canonicalPath={path}
      schemas={[
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: title, path },
        ]),
      ]}
    />
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
      <header className="space-y-3">
        <nav
          aria-label="Breadcrumb"
          className="text-xs font-medium text-slate-500 dark:text-[#AAB4C5] flex items-center gap-2"
        >
          <Link to="/" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF]">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#0F172A] dark:text-white font-semibold">{title}</span>
        </nav>
        <p className="text-xs font-extrabold uppercase tracking-widest text-[#FF1744] dark:text-[#00E5FF]">
          {eyebrow}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
          {title}
        </h1>
      </header>
      <div className="rsb-glass rounded-[24px] p-6 sm:p-9 space-y-6 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
        {children}
      </div>
    </div>
  </>
);

export const AboutPage: React.FC = () => (
  <TrustWrapper
    title="About RajSocialBox"
    seoTitle="About RajSocialBox – Social Media Tools & Digital Productivity Platform"
    description="Learn about RajSocialBox, our free browser-based social media tools and creator guides, our relationship with RajToolBox Network, and founder Raj Singh Sengar."
    path="/about"
    eyebrow={PARENT_NETWORK.name}
  >
    <div className="space-y-2">
      <p className="text-xs font-extrabold uppercase tracking-widest text-[#0088AA] dark:text-[#00E5FF]">
        {SITE_CONFIG.positioning}
      </p>
      <p className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-white">
        {SITE_CONFIG.tagline}
      </p>
      <p className="pt-1">
        <strong>{SITE_CONFIG.brandName}</strong> ({SITE_CONFIG.domain.replace('https://', '')}) is an
        international social media tools, creator productivity, and digital marketing utilities
        platform offering <strong>{TOOLS.length} free browser-based tools</strong> across{' '}
        <strong>{CATEGORIES.length} categories</strong> plus <strong>{GUIDES.length} practical
        creator guides</strong>.
      </p>
    </div>

    <div className="space-y-2">
      <h2 className="text-xl font-bold text-[#0F172A] dark:text-white">Who RajSocialBox Serves</h2>
      <p>
        Designed for independent content creators, social media managers, influencers, students,
        marketers, and small businesses who need fast, reliable utilities without paywalls, account
        logins, or bloated dashboards.
      </p>
    </div>

    <div className="space-y-2">
      <h2 className="text-xl font-bold text-[#0F172A] dark:text-white">
        Utilities, Productivity &amp; Marketing Features
      </h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <strong>100% Browser-Local Privacy:</strong> Image resizing, thumbnail inspection, character
          counting, checklists, saved tools, and calendar storage run locally on your device.
        </li>
        <li>
          <strong>Transparent Formulas &amp; Workflows:</strong> Engagement rate calculators, RPM
          revenue ranges, watch-time planners, influencer rate estimators, and ROI calculators rely
          on honest user inputs—never scraped profiles or fabricated metrics.
        </li>
        <li>
          <strong>Actionable Educational Guides:</strong> Step-by-step tutorials paired directly with
          matching tools help creators build stronger captions, hashtags, bios, SEO metadata, and
          publishing routines.
        </li>
      </ul>
    </div>

    <div className="space-y-2">
      <h2 className="text-xl font-bold text-[#0F172A] dark:text-white">
        Part of the RajToolBox Network
      </h2>
      <p>
        RajSocialBox is one of <strong>26 specialized digital platforms</strong> inside the{' '}
        <a
          href={PARENT_NETWORK.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#168BFF] dark:text-[#00E5FF] hover:underline inline-flex items-center gap-1"
        >
          <span>{PARENT_NETWORK.name}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>{' '}
        ({PARENT_NETWORK.domainLabel})—an ecosystem focused on practical online tools across
        development, careers, education, business, video, marketing, and everyday digital life.
      </p>
    </div>

    {/* Founder Introduction Card */}
    <div className="rounded-2xl bg-slate-50 dark:bg-[#05070D]/80 border border-slate-200 dark:border-[#00E5FF]/25 p-5 flex flex-col sm:flex-row items-center sm:items-start gap-5">
      <img
        src={FOUNDER_INFO.photo}
        alt={FOUNDER_INFO.photoAlt}
        className="w-20 h-24 rounded-xl object-cover object-top border border-[#00E5FF]/40 shrink-0"
      />
      <div className="space-y-2 text-center sm:text-left">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#FF1744] dark:text-[#FF6B00]">
          Founder &amp; Creator
        </p>
        <h3 className="text-lg font-extrabold text-[#0F172A] dark:text-white">
          {FOUNDER_INFO.name}
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-[#AAB4C5]">
          {FOUNDER_INFO.shortBio}
        </p>
        <Link
          to="/about-founder"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#168BFF] dark:text-[#00E5FF] hover:underline pt-1"
        >
          <span>Read About the Founder</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>

    <div className="space-y-2">
      <h2 className="text-xl font-bold text-[#0F172A] dark:text-white">Official Contact</h2>
      <p>
        Questions, tool ideas, or feedback? Contact us directly at{' '}
        <a
          href={`mailto:${FOUNDER_INFO.email}`}
          className="font-semibold text-[#168BFF] dark:text-[#00E5FF] hover:underline"
        >
          {FOUNDER_INFO.email}
        </a>{' '}
        or visit our{' '}
        <Link to="/contact" className="font-semibold text-[#FF1744] dark:text-[#FF6B00] hover:underline">
          Contact Page
        </Link>
        .
      </p>
    </div>

    <div className="pt-4 border-t border-slate-200/70 dark:border-[#1E2E4A]/70 flex items-start gap-3 text-xs text-slate-500 dark:text-[#AAB4C5]">
      <ShieldCheck className="w-5 h-5 text-[#00E5FF] shrink-0 mt-0.5" />
      <span>
        <strong>Independent Platform Notice:</strong> RajSocialBox is not affiliated with, endorsed
        by, or officially connected to Meta, Instagram, Facebook, YouTube, Google, TikTok, LinkedIn,
        X, Pinterest, or Snapchat. All trademarks belong to their respective owners.
      </span>
    </div>
  </TrustWrapper>
);

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Tool Suggestion or Feedback');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [draftReady, setDraftReady] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !name.trim() ||
      !email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      !subject.trim() ||
      !message.trim()
    ) {
      setError('Please complete your full name, a valid email address, subject, and message.');
      return;
    }
    setError('');
    setDraftReady(true);
  };

  const mailtoHref = `mailto:${FOUNDER_INFO.email}?subject=${encodeURIComponent(
    `[RajSocialBox] ${subject.trim()}`
  )}&body=${encodeURIComponent(`From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`)}`;

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${FOUNDER_INFO.email}\nSubject: [RajSocialBox] ${subject.trim()}\nFrom: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <TrustWrapper
      title="Get in Touch"
      seoTitle="Contact Us – Get in Touch | RajSocialBox"
      description="Contact RajSocialBox and founder Raj Singh Sengar for tool suggestions, bug reports, guide feedback, or general inquiries via rajdailytools@gmail.com."
      path="/contact"
      eyebrow="Contact RajSocialBox"
    >
      <p>
        Have a suggestion for a new social media tool, spotted an updated platform specification, or
        want to share feedback with <strong>{FOUNDER_INFO.name}</strong>? Reach out directly using
        our official contact email below.
      </p>

      <div className="bg-slate-50 dark:bg-[#05070D]/80 rounded-2xl border border-slate-200 dark:border-[#1E2E4A] p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Mail className="w-5 h-5 text-[#FF6B00] shrink-0" />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#AAB4C5]">
              Official Contact Email
            </p>
            <a
              href={`mailto:${FOUNDER_INFO.email}`}
              className="text-sm font-bold text-[#168BFF] dark:text-[#00E5FF] hover:underline"
            >
              {FOUNDER_INFO.email}
            </a>
          </div>
        </div>
        <Link
          to="/about-founder"
          className="text-xs font-bold text-[#FF1744] dark:text-[#FF6B00] hover:underline"
        >
          About the Founder →
        </Link>
      </div>

      {draftReady ? (
        <div className="bg-cyan-500/10 border border-[#00E5FF]/40 rounded-2xl p-6 space-y-3 text-[#0F172A] dark:text-slate-100">
          <p className="font-bold flex items-center gap-2 text-[#0088AA] dark:text-[#00E5FF]">
            <Info className="w-5 h-5 shrink-0" />
            <span>Email Draft Ready — Not Yet Sent</span>
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            This static site does not send messages automatically from a server. Your details are
            validated and ready—click below to open them in your email app addressed to{' '}
            <strong>{FOUNDER_INFO.email}</strong>, or copy the text to send manually.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href={mailtoHref}
              className="brand-gradient-bg rsb-btn-glow text-white text-xs font-bold px-4 py-2.5 rounded-xl inline-flex items-center gap-1.5"
            >
              <Mail className="w-4 h-4" />
              <span>Open in Email App</span>
            </a>
            <button
              type="button"
              onClick={handleCopyDraft}
              className="rsb-glass text-xs font-bold px-4 py-2.5 rounded-xl inline-flex items-center gap-1.5 cursor-pointer hover:border-[#00E5FF]"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied Draft' : 'Copy Email Draft'}</span>
            </button>
            <button
              type="button"
              onClick={() => setDraftReady(false)}
              className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/20 text-xs font-semibold cursor-pointer"
            >
              Edit Message
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="ct-name"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#AAB4C5] mb-1.5"
              >
                Full Name *
              </label>
              <input
                id="ct-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-xl bg-white dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] px-3.5 py-2.5 text-sm text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="ct-email"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#AAB4C5] mb-1.5"
              >
                Email Address *
              </label>
              <input
                id="ct-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl bg-white dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] px-3.5 py-2.5 text-sm text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="ct-subject"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#AAB4C5] mb-1.5"
            >
              Subject *
            </label>
            <input
              id="ct-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Topic of your message"
              className="w-full rounded-xl bg-white dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] px-3.5 py-2.5 text-sm text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="ct-msg"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#AAB4C5] mb-1.5"
            >
              Message *
            </label>
            <textarea
              id="ct-msg"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share details of your question, bug report, or tool suggestion..."
              className="w-full rounded-xl bg-white dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] p-3.5 text-sm text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-semibold text-red-500">
              {error}
            </p>
          )}

          <p className="text-xs text-slate-500 dark:text-[#AAB4C5]">
            Submitting validates your details and prepares an email draft for your mail client—no
            messages are stored or sent on a server from this form.
          </p>

          <button
            type="submit"
            className="brand-gradient-bg rsb-btn-glow text-white text-sm font-bold px-6 py-3 rounded-xl inline-flex items-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Prepare Email Draft</span>
          </button>
        </form>
      )}
    </TrustWrapper>
  );
};

export const PrivacyPolicyPage: React.FC = () => (
  <TrustWrapper
    title="Privacy Policy"
    seoTitle="Privacy Policy – RajSocialBox"
    description="Read how RajSocialBox protects your privacy with client-side browser processing and local storage controls."
    path="/privacy-policy"
    eyebrow="Legal & Privacy"
  >
    <p className="text-xs font-mono text-slate-500 dark:text-[#AAB4C5]">
      Effective Date: December 24, 2026 · Domain: {SITE_CONFIG.domain}/
    </p>
    <p>
      At <strong>{SITE_CONFIG.brandName}</strong> (founded by{' '}
      <Link to="/about-founder" className="underline hover:text-[#00E5FF]">
        {FOUNDER_INFO.name}
      </Link>
      , part of the{' '}
      <a
        href={PARENT_NETWORK.url}
        target="_blank"
        rel="noopener noreferrer"
        className="underline hover:text-[#00E5FF]"
      >
        {PARENT_NETWORK.name}
      </a>
      ), protecting visitor privacy is foundational to how every tool is engineered.
    </p>

    <div className="space-y-2">
      <h2 className="text-lg font-bold text-[#0F172A] dark:text-white">
        1. Client-Side Tool Processing
      </h2>
      <p>
        All {TOOLS.length} tools on RajSocialBox—including the Social Media Image Resizer, YouTube
        Thumbnail Size Checker, Video Aspect Ratio Calculator, Bio/Caption Generators, and Analytics
        Calculators—execute locally inside your browser. Images you upload for resizing or validation
        are never transmitted to or stored on our servers.
      </p>
    </div>

    <div className="space-y-2">
      <h2 className="text-lg font-bold text-[#0F172A] dark:text-white">2. Local Browser Storage</h2>
      <p>
        Planning utilities (Content Calendar, Post Scheduler, Campaign Planner, Content Checklist),
        saved tools, and your Light/Dark theme preference are saved exclusively in your browser’s{' '}
        <code>localStorage</code>. You may clear this data at any time through your browser settings
        or each tool’s Reset control.
      </p>
    </div>

    <div className="space-y-2">
      <h2 className="text-lg font-bold text-[#0F172A] dark:text-white">
        3. No Social Account Credentials
      </h2>
      <p>
        RajSocialBox never requests your Instagram, Facebook, YouTube, X, LinkedIn, or TikTok
        passwords and never scrapes private user account data.
      </p>
    </div>

    <div className="space-y-2">
      <h2 className="text-lg font-bold text-[#0F172A] dark:text-white">
        4. Contact Regarding Privacy
      </h2>
      <p>
        If you have questions about this Privacy Policy, contact {FOUNDER_INFO.name} at{' '}
        <a
          href={`mailto:${FOUNDER_INFO.email}`}
          className="text-[#168BFF] dark:text-[#00E5FF] underline"
        >
          {FOUNDER_INFO.email}
        </a>
        .
      </p>
    </div>
  </TrustWrapper>
);

export const TermsPage: React.FC = () => (
  <TrustWrapper
    title="Terms & Conditions"
    seoTitle="Terms & Conditions – RajSocialBox"
    description="Terms of use governing access to RajSocialBox online social media tools, guides, and utilities."
    path="/terms-and-conditions"
    eyebrow="Legal Terms"
  >
    <p className="text-xs font-mono text-slate-500 dark:text-[#AAB4C5]">
      Effective Date: December 24, 2026 · Owner: {FOUNDER_INFO.name} ({PARENT_NETWORK.name})
    </p>
    <p>
      By accessing and using <strong>{SITE_CONFIG.brandName}</strong> ({SITE_CONFIG.domain}/), you
      agree to these Terms and Conditions.
    </p>

    <div className="space-y-2">
      <h2 className="text-lg font-bold text-[#0F172A] dark:text-white">1. Permitted Use</h2>
      <p>
        RajSocialBox provides free browser-based social media tools, utilities, and educational guides
        for lawful content creation, planning, formatting, and marketing analysis. You remain solely
        responsible for any content you publish to third-party social networks and for complying with
        each platform’s own terms of service.
      </p>
    </div>

    <div className="space-y-2">
      <h2 className="text-lg font-bold text-[#0F172A] dark:text-white">2. Intellectual Property</h2>
      <p>
        You retain full ownership of all captions, bios, calendars, campaign plans, and images you
        create or resize using our tools. The RajSocialBox brand identity and interface code belong to{' '}
        {FOUNDER_INFO.name} / {PARENT_NETWORK.name}.
      </p>
    </div>

    <div className="space-y-2">
      <h2 className="text-lg font-bold text-[#0F172A] dark:text-white">3. Service Availability</h2>
      <p>
        All tools are provided &ldquo;as is&rdquo; without warranties of uninterrupted availability.
        Because planners save locally in your browser, please export periodic CSV, JSON, or Markdown
        backups for important campaign work.
      </p>
    </div>
  </TrustWrapper>
);

export const DisclaimerPage: React.FC = () => (
  <TrustWrapper
    title="Disclaimer"
    seoTitle="Disclaimer – Independent Creator Utility Notice | RajSocialBox"
    description="Important non-affiliation and accuracy disclaimer for RajSocialBox social media tools, guides, and platform specifications."
    path="/disclaimer"
    eyebrow="Transparency & Disclosures"
  >
    <div className="space-y-2">
      <h2 className="text-lg font-bold text-[#0F172A] dark:text-white">
        1. No Official Platform Affiliation
      </h2>
      <p>
        <strong>{SITE_CONFIG.brandName}</strong> is an independent web utility platform owned by{' '}
        <strong>{FOUNDER_INFO.name}</strong> under the <strong>{PARENT_NETWORK.name}</strong>. It is{' '}
        <strong>not</strong> affiliated with, endorsed by, sponsored by, or officially connected to
        Instagram, Meta Platforms Inc., Facebook, YouTube, Google LLC, X Corp., LinkedIn, TikTok,
        Snapchat, or Pinterest. All product names, logos, and trademarks are the property of their
        respective owners.
      </p>
    </div>

    <div className="space-y-2">
      <h2 className="text-lg font-bold text-[#0F172A] dark:text-white">
        2. Platform Specifications &amp; Suggestions
      </h2>
      <p>
        Character limits, image dimensions, and thumbnail rules referenced across our tools and guides
        reflect published guidelines at the time of writing and may be updated by third-party networks
        at any time. Generated captions, bios, usernames, hashtags, and YouTube tags are editorial
        suggestions intended to assist human creators—they do not represent live scraped search
        volumes, guaranteed username availability, guaranteed sponsorship fees, or guaranteed social
        growth outcomes.
      </p>
    </div>

    <div className="space-y-2">
      <h2 className="text-lg font-bold text-[#0F172A] dark:text-white">
        3. No Automated Posting or Scraping
      </h2>
      <p>
        Our scheduling and analytics calculators operate strictly as honest manual-input planning and
        calculation tools inside your browser. They do not bypass platform restrictions, scrape
        private data, or automatically publish posts without official API authorization.
      </p>
    </div>
  </TrustWrapper>
);
