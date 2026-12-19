import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, ShieldCheck, Send } from 'lucide-react';
import { SITE_CONFIG } from '../data/categories';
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
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500 dark:text-purple-300/75 flex items-center gap-2">
          <Link to="/" className="hover:text-[#6D28D9]">Home</Link>
          <span>/</span>
          <span className="text-[#24143D] dark:text-white font-semibold">{title}</span>
        </nav>
        <p className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899]">{eyebrow}</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#24143D] dark:text-white tracking-tight">
          {title}
        </h1>
      </header>
      <div className="bg-white dark:bg-[#20143B] rounded-[24px] border border-purple-100 dark:border-purple-800/60 p-6 sm:p-9 space-y-6 shadow-xs text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-purple-200/85">
        {children}
      </div>
    </div>
  </>
);

export const AboutPage: React.FC = () => (
  <TrustWrapper
    title="About RajSocialBox"
    seoTitle="About Us – RajSocialBox by Raj Singh Sengar | RajToolBox Network"
    description="Learn about RajSocialBox, our mission to provide free, honest, browser-based social media tools for creators and businesses, and founder Raj Singh Sengar."
    path="/about"
    eyebrow="RajToolBox Network"
  >
    <p className="text-base font-medium text-[#24143D] dark:text-white">
      <strong>{SITE_CONFIG.brandName}</strong> ({SITE_CONFIG.domain.replace('https://', '')}) is a
      dedicated social media utility platform built to help content creators, marketers, influencers,
      and small businesses create better content and grow smarter—without paywalls, login barriers, or
      fabricated metrics.
    </p>

    <div className="space-y-2">
      <h2 className="text-xl font-bold text-[#24143D] dark:text-white">Founder &amp; Network</h2>
      <p>
        RajSocialBox was founded and is maintained by <strong>{SITE_CONFIG.founder}</strong> as part of
        the <strong>{SITE_CONFIG.network}</strong>. Just like our flagship RajToolBox utility suite,
        every tool on RajSocialBox prioritizes speed, clarity, responsive mobile usability, and
        respect for user privacy.
      </p>
    </div>

    <div className="space-y-2">
      <h2 className="text-xl font-bold text-[#24143D] dark:text-white">Our Product Philosophy</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <strong>100% Browser-Local Privacy:</strong> Image resizing, thumbnail inspection, character
          counting, and calendar storage run locally on your device.
        </li>
        <li>
          <strong>Honest, Transparent Workflows:</strong> We never scrape private user profiles, bypass
          platform rules, automate spam engagement, or show made-up search volumes.
        </li>
        <li>
          <strong>Practical, Tools-Only Utility:</strong> Every tool includes real inputs, clear validation,
          examples, and platform specifications—keeping RajSocialBox.online fast and focused.
        </li>
      </ul>
    </div>

    <div className="pt-4 border-t border-purple-100 dark:border-purple-800/50 flex items-center gap-3 text-xs text-slate-500 dark:text-purple-300">
      <ShieldCheck className="w-5 h-5 text-[#6D28D9] dark:text-[#06B6D4] shrink-0" />
      <span>
        Owned &amp; Operated by {SITE_CONFIG.founder} · {SITE_CONFIG.network}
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
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setError('Please enter your name, a valid email address, and your message.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <TrustWrapper
      title="Contact Us"
      seoTitle="Contact Us – RajSocialBox Support & Feedback"
      description="Reach out to RajSocialBox founder Raj Singh Sengar for tool suggestions, bug reports, or partnership inquiries."
      path="/contact"
      eyebrow="Get in Touch"
    >
      <p>
        Have a suggestion for a new social media tool, spotted an updated platform character limit, or
        need help using a utility? Reach out to <strong>{SITE_CONFIG.founder}</strong> and the{' '}
        {SITE_CONFIG.network} team directly.
      </p>

      <div className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Mail className="w-5 h-5 text-[#EC4899] shrink-0" />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-purple-300">
              Direct Support Email
            </p>
            <a
              href={`mailto:${SITE_CONFIG.networkEmail}`}
              className="text-sm font-bold text-[#6D28D9] dark:text-[#06B6D4] hover:underline"
            >
              {SITE_CONFIG.networkEmail}
            </a>
          </div>
        </div>
        <span className="text-xs text-slate-500 dark:text-purple-300/75">
          Typical response: 1–2 business days
        </span>
      </div>

      {submitted ? (
        <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 rounded-2xl p-6 space-y-2 text-emerald-900 dark:text-emerald-200">
          <p className="font-bold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span>Message Prepared Successfully</span>
          </p>
          <p className="text-sm">
            Thank you, {name}. Your inquiry regarding &ldquo;{subject}&rdquo; has been validated. To
            send directly from your email client, click the button below or email{' '}
            <strong>{SITE_CONFIG.networkEmail}</strong>.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href={`mailto:${SITE_CONFIG.networkEmail}?subject=${encodeURIComponent(`[RajSocialBox] ${subject}`)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`}
              className="brand-gradient-bg text-white text-xs font-bold px-4 py-2.5 rounded-xl inline-flex items-center gap-1.5"
            >
              <Mail className="w-4 h-4" />
              <span>Open in Email App</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setName('');
                setEmail('');
                setMessage('');
              }}
              className="px-4 py-2.5 rounded-xl border border-emerald-300 dark:border-emerald-700 text-xs font-semibold cursor-pointer"
            >
              Send Another Inquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="ct-name" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
                Your Name *
              </label>
              <input
                id="ct-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white"
              />
            </div>
            <div>
              <label htmlFor="ct-email" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
                Email Address *
              </label>
              <input
                id="ct-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white"
              />
            </div>
          </div>

          <div>
            <label htmlFor="ct-subject" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Topic
            </label>
            <select
              id="ct-subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white"
            >
              <option>Tool Suggestion or Feedback</option>
              <option>Report a Bug or Spec Update</option>
              <option>Content / Editorial Inquiry</option>
              <option>General Question</option>
            </select>
          </div>

          <div>
            <label htmlFor="ct-msg" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Message *
            </label>
            <textarea
              id="ct-msg"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share details of your question or suggestion..."
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 p-3.5 text-sm text-[#24143D] dark:text-white"
            />
          </div>

          {error && <p role="alert" className="text-xs font-semibold text-red-600 dark:text-red-400">{error}</p>}

          <button
            type="submit"
            className="brand-gradient-bg text-white text-sm font-bold px-6 py-3 rounded-xl inline-flex items-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Prepare Message</span>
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
    description="Read how RajSocialBox protects your privacy with 100% client-side browser processing and local storage controls."
    path="/privacy-policy"
    eyebrow="Legal & Privacy"
  >
    <p className="text-xs font-mono text-slate-500 dark:text-purple-300">
      Effective Date: December 9, 2026 · Domain: {SITE_CONFIG.domain}/
    </p>
    <p>
      At <strong>{SITE_CONFIG.brandName}</strong> (founded by {SITE_CONFIG.founder}, part of the{' '}
      {SITE_CONFIG.network}), protecting visitor privacy is foundational to how every tool is engineered.
    </p>

    <div className="space-y-2">
      <h2 className="text-lg font-bold text-[#24143D] dark:text-white">1. Client-Side Tool Processing</h2>
      <p>
        All {TOOLS.length} tools on RajSocialBox—including the Social Media Image Resizer, YouTube Thumbnail Size
        Checker, Bio/Caption Generators, and Analytics Calculators—execute locally inside your browser.
        Images you upload for resizing or validation are never transmitted to or stored on our servers.
      </p>
    </div>

    <div className="space-y-2">
      <h2 className="text-lg font-bold text-[#24143D] dark:text-white">2. Local Browser Storage</h2>
      <p>
        Planning utilities (Content Calendar, Post Scheduler, Campaign Planner), bookmarked tools, your
        optional Remember My Country preference, and your Light/Dark theme preference are saved exclusively in
        your browser’s <code>localStorage</code>. You may clear this data at any time through your browser
        settings or each tool’s Reset control.
      </p>
    </div>

    <div className="space-y-2">
      <h2 className="text-lg font-bold text-[#24143D] dark:text-white">3. No Social Account Credentials</h2>
      <p>
        RajSocialBox never requests your Instagram, Facebook, YouTube, X, LinkedIn, or TikTok passwords
        and never scrapes private user account data.
      </p>
    </div>

    <div className="space-y-2">
      <h2 className="text-lg font-bold text-[#24143D] dark:text-white">4. Contact Regarding Privacy</h2>
      <p>
        If you have questions about this Privacy Policy, contact {SITE_CONFIG.founder} at{' '}
        <a href={`mailto:${SITE_CONFIG.networkEmail}`} className="text-[#6D28D9] dark:text-[#06B6D4] underline">
          {SITE_CONFIG.networkEmail}
        </a>
        .
      </p>
    </div>
  </TrustWrapper>
);

export const TermsPage: React.FC = () => (
  <TrustWrapper
    title="Terms and Conditions"
    seoTitle="Terms and Conditions – RajSocialBox"
    description="Terms of use governing access to RajSocialBox online social media tools and educational guides."
    path="/terms-and-conditions"
    eyebrow="Legal Terms"
  >
    <p className="text-xs font-mono text-slate-500 dark:text-purple-300">
      Effective Date: December 9, 2026 · Owner: {SITE_CONFIG.founder} ({SITE_CONFIG.network})
    </p>
    <p>
      By accessing and using <strong>{SITE_CONFIG.brandName}</strong> ({SITE_CONFIG.domain}/), you agree
      to these Terms and Conditions.
    </p>

    <div className="space-y-2">
      <h2 className="text-lg font-bold text-[#24143D] dark:text-white">1. Permitted Use</h2>
      <p>
        RajSocialBox provides free browser-based social media tools and utilities for lawful content
        creation, planning, formatting, and marketing analysis. You remain solely responsible for any
        content you publish to third-party social networks and for complying with each platform’s own
        terms of service.
      </p>
    </div>

    <div className="space-y-2">
      <h2 className="text-lg font-bold text-[#24143D] dark:text-white">2. Intellectual Property</h2>
      <p>
        You retain full ownership of all captions, bios, calendars, campaign plans, and images you create
        or resize using our tools. The RajSocialBox brand identity, interface code, and original guides
        belong to {SITE_CONFIG.founder} / {SITE_CONFIG.network}.
      </p>
    </div>

    <div className="space-y-2">
      <h2 className="text-lg font-bold text-[#24143D] dark:text-white">3. Service Availability</h2>
      <p>
        All tools are provided &ldquo;as is&rdquo; without warranties of uninterrupted availability. Because
        planners save locally in your browser, please export periodic CSV, JSON, or Markdown backups for
        important campaign work.
      </p>
    </div>
  </TrustWrapper>
);

export const DisclaimerPage: React.FC = () => (
  <TrustWrapper
    title="Disclaimer"
    seoTitle="Disclaimer – Independent Creator Utility Notice | RajSocialBox"
    description="Important non-affiliation and accuracy disclaimer for RajSocialBox social media tools and platform specifications."
    path="/disclaimer"
    eyebrow="Transparency & Disclosures"
  >
    <div className="space-y-2">
      <h2 className="text-lg font-bold text-[#24143D] dark:text-white">1. No Official Platform Affiliation</h2>
      <p>
        <strong>{SITE_CONFIG.brandName}</strong> is an independent web utility platform owned by{' '}
        <strong>{SITE_CONFIG.founder}</strong> under the <strong>{SITE_CONFIG.network}</strong>. It is{' '}
        <strong>not</strong> affiliated with, endorsed by, sponsored by, or officially connected to
        Instagram, Meta Platforms Inc., Facebook, YouTube, Google LLC, X Corp., LinkedIn, TikTok, or
        Pinterest. All product names, logos, and trademarks are the property of their respective owners.
      </p>
    </div>

    <div className="space-y-2">
      <h2 className="text-lg font-bold text-[#24143D] dark:text-white">2. Platform Specifications &amp; Suggestions</h2>
      <p>
        Character limits, image dimensions, and thumbnail rules referenced across our tools reflect
        published guidelines at the time of writing and may be updated by third-party networks at any
        time. Generated captions, bios, usernames, hashtags, and YouTube tags are editorial suggestions
        intended to assist human creators—they do not represent live scraped search volumes, guaranteed
        username availability, or guaranteed social growth outcomes.
      </p>
    </div>

    <div className="space-y-2">
      <h2 className="text-lg font-bold text-[#24143D] dark:text-white">3. No Automated Posting or Scraping</h2>
      <p>
        Our scheduling and analytics calculators operate strictly as honest manual-input planning and
        calculation tools inside your browser. They do not bypass platform restrictions, scrape private
        data, or automatically publish posts without official API authorization.
      </p>
    </div>
  </TrustWrapper>
);
