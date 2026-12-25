import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  AtSign,
  Bookmark,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  Clock,
  Copy,
  Globe,
  Hash,
  Heart,
  Instagram,
  Layers,
  LayoutGrid,
  Palette,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Smile,
  Sparkles,
  Type,
  User,
  Users,
  Zap,
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { FOUNDER_INFO } from '../data/network';
import { getToolBySlug, ToolDefinition } from '../data/tools';
import { IG_NAME_GEN_IMAGES, IgNameLang } from '../data/igNameGenConfig';
import { IG_NAME_GEN_CONTENT } from '../data/igNameGenContent';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildSoftwareAppSchema,
  SeoHead,
} from '../components/SeoHead';
import { NameGenWorkspace } from '../components/instagram/NameGenWorkspace';
import { IgFaqSection } from '../components/instagram/IgFaqSection';
import { ShareToolBar } from '../components/instagram/ShareToolBar';
import { ToolCard } from '../components/ToolCard';
import { AdsterraNativeBanner } from '../components/ads/AdsterraAds';

const TOOL_SLUG = 'instagram-name-username-generator';
const CANONICAL_PATH = '/instagram-name-username-generator';
const CANONICAL_URL = 'https://rajsocialbox.online/instagram-name-username-generator';
const LANG_STORAGE_KEY = 'rsb-ig-name-gen-lang';

const SEO_TITLE = 'Instagram Name & Username Generator – Create 25 Unique Ideas Free';
const SEO_DESCRIPTION =
  'Generate 25 Instagram names and 25 usernames instantly. Create stylish, aesthetic, professional and business Instagram name ideas with our free generator.';

// Strictly existing, published RajSocialBox tools only (zero broken links)
const EXISTING_RELATED_SLUGS = [
  'social-media-bio-generator',
  'instagram-caption-generator',
  'hashtag-generator',
  'instagram-username-generator',
  'instagram-reel-idea-generator',
  'instagram-video-downloader',
];

const PLANNED_TOOLS = [
  { title: 'Instagram Reel Hashtag Generator', desc: 'Planned utility for Reel-specific hashtag sets.' },
  { title: 'Instagram Font Generator', desc: 'Planned standalone Unicode font converter.' },
];

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  User,
  Search,
  Briefcase,
  Layers,
  Users,
  Sparkles,
  Type,
  Hash,
  Smile,
  SlidersHorizontal,
  Zap,
  LayoutGrid,
  AtSign,
  Copy,
  ShieldCheck,
  CheckCircle2,
  Palette,
  ClipboardList,
  Heart,
  RefreshCw,
  BookOpen,
  Smartphone,
  Clock,
};

export const InstagramNameUsernameGeneratorPage: React.FC = () => {
  const { isBookmarked, toggleBookmark } = useAppContext();
  const saved = isBookmarked(TOOL_SLUG);

  const [lang, setLang] = useState<IgNameLang>(() => {
    if (typeof window === 'undefined') return 'en';
    try {
      const stored = window.sessionStorage.getItem(LANG_STORAGE_KEY);
      if (stored === 'hi' || stored === 'en') return stored;
    } catch {
      // ignore storage errors
    }
    return 'en';
  });

  const [guideLang, setGuideLang] = useState<IgNameLang>(lang);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      window.sessionStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
    setGuideLang(lang);
  }, [lang]);

  const content = IG_NAME_GEN_CONTENT[lang];
  const guideContent = IG_NAME_GEN_CONTENT[guideLang];
  const enRef = IG_NAME_GEN_CONTENT.en;
  const ui = content.ui;

  const relatedTools: ToolDefinition[] = EXISTING_RELATED_SLUGS.map((slug) =>
    getToolBySlug(slug)
  ).filter((item): item is ToolDefinition => Boolean(item));

  const schemas = [
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Instagram Tools', path: '/category/instagram-tools' },
      { name: 'Instagram Name & Username Generator', path: CANONICAL_PATH },
    ]),
    buildSoftwareAppSchema(
      'Instagram Name & Username Generator',
      SEO_DESCRIPTION,
      CANONICAL_PATH,
      'Instagram Tools'
    ),
    buildFaqSchema(enRef.faqs),
  ];

  const markImgErr = (key: string) =>
    setImgErrors((prev) => ({ ...prev, [key]: true }));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-12">
      <SeoHead
        title={SEO_TITLE}
        description={SEO_DESCRIPTION}
        canonicalPath={CANONICAL_PATH}
        ogType="website"
        ogImage={IG_NAME_GEN_IMAGES.hero}
        schemas={schemas}
      />

      {/* Breadcrumb & Utility Bar */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[#4B5B73] dark:text-[#AAB4C5]">
            <ol className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <li>
                <Link to="/" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  to="/category/instagram-tools"
                  className="hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors"
                >
                  Instagram Tools
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-[#0F172A] dark:text-white" aria-current="page">
                Instagram Name &amp; Username Generator
              </li>
            </ol>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              to="/category/instagram-tools"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-[#0B1220] border border-slate-200 dark:border-[#1E2E4A] text-[#0F172A] dark:text-white hover:border-[#00E5FF]/55 transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Instagram Tools</span>
            </Link>

            <button
              type="button"
              onClick={() => toggleBookmark(TOOL_SLUG)}
              aria-label={saved ? 'Remove from saved tools' : 'Save Instagram Name & Username Generator'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap cursor-pointer ${
                saved
                  ? 'bg-[#FF1744]/14 border-[#FF1744]/40 text-[#FF1744] dark:text-[#FF8DA1]'
                  : 'bg-slate-100 dark:bg-[#0B1220] border-slate-200 dark:border-[#1E2E4A] text-[#0F172A] dark:text-white hover:border-[#00E5FF]/55'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
              <span>{saved ? 'Saved Tool' : 'Save Tool'}</span>
            </button>
          </div>
        </div>

        {/* Hero Header */}
        <header className="text-center max-w-3xl mx-auto space-y-3.5">
          <p className="text-xs font-semibold text-[#E1306C] dark:text-[#00E5FF]">
            {ui.kicker}
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-tight text-balance">
            {ui.h1}
          </h1>
          <p className="text-sm sm:text-base text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
            {ui.intro}
          </p>
          <p className="text-xs sm:text-sm text-[#4B5B73] dark:text-[#AAB4C5]/90">
            {ui.shortDesc}
          </p>
        </header>

        {/* Primary Interactive Generator Workspace */}
        <NameGenWorkspace lang={lang} onLangChange={setLang} content={content} />
      </div>

      {/* Hero Visual & Name vs Username Comparison */}
      <section aria-labelledby="ig-diff-heading" className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <figure className="lg:col-span-6 rsb-glass rounded-2xl overflow-hidden border border-slate-200 dark:border-[#1E2E4A] flex flex-col">
            {!imgErrors.hero ? (
              <img
                src={IG_NAME_GEN_IMAGES.hero}
                alt="Editorial illustration of Instagram profile cards, display names, and @handle icons"
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={() => markImgErr('hero')}
                className="w-full aspect-[16/9] lg:flex-1 object-cover"
              />
            ) : (
              <div className="w-full aspect-[16/9] lg:flex-1 bg-gradient-to-br from-[#071426] via-[#0B1220] to-[#1A0D18] flex items-center justify-center p-8 text-center">
                <Instagram className="w-10 h-10 text-[#00E5FF]" />
              </div>
            )}
          </figure>

          <div className="lg:col-span-6 rsb-glass rounded-2xl border border-slate-200 dark:border-[#1E2E4A] overflow-hidden flex flex-col">
            {!imgErrors.nameVsUsername ? (
              <img
                src={IG_NAME_GEN_IMAGES.nameVsUsername}
                alt="Visual comparison between Instagram Display Name card and strict @username handle card"
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={() => markImgErr('nameVsUsername')}
                className="w-full aspect-[4/3] max-h-56 object-cover"
              />
            ) : null}
            <div className="p-5 sm:p-6 space-y-4 flex-1">
              <h2 id="ig-diff-heading" className="text-xl font-extrabold text-[#0F172A] dark:text-white">
                {ui.diffHeading}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="space-y-1">
                  <h3 className="font-bold text-[#C13584] dark:text-[#FF9AC2]">
                    {ui.diffNameTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
                    {ui.diffNameBody}
                  </p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-[#0088AA] dark:text-[#00E5FF]">
                    {ui.diffUsernameTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
                    {ui.diffUsernameBody}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Real-Life Illustrative Examples */}
      <section aria-labelledby="ig-examples-heading" className="space-y-6">
        <div className="max-w-2xl space-y-1.5">
          <h2 id="ig-examples-heading" className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            {ui.examplesHeading}
          </h2>
          <p className="text-sm text-[#4B5B73] dark:text-[#AAB4C5]">{ui.examplesSubheading}</p>
          <p className="text-xs font-medium text-[#FF6B00]">{ui.examplesDisclaimer}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {content.examples.map((ex) => {
            const imgUrl = ex.imageKey ? IG_NAME_GEN_IMAGES[ex.imageKey] : null;
            return (
              <article
                key={ex.id}
                className="rsb-glass rounded-2xl border border-slate-200 dark:border-[#1E2E4A] overflow-hidden flex flex-col"
              >
                {imgUrl && !imgErrors[ex.id] && (
                  <img
                    src={imgUrl}
                    alt={`${ex.accountLabel} branding illustration`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => markImgErr(ex.id)}
                    className="w-full aspect-[4/3] object-cover"
                  />
                )}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-medium text-[#0088AA] dark:text-[#00E5FF]">
                        {ex.badge}
                      </p>
                      <h3 className="text-base font-bold text-[#0F172A] dark:text-white mt-0.5">
                        {ex.accountLabel}
                      </h3>
                      <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5] mt-1">
                        {ex.nameInput} · {ex.categoryInput} · {ex.toneInput}
                      </p>
                    </div>

                    <div className="space-y-1 text-xs">
                      <p className="font-bold text-[#0F172A] dark:text-white">
                        {ui.examplesDisplayLabel}
                      </p>
                      <p className="text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
                        {ex.displayNames.join(' · ')}
                      </p>
                    </div>

                    <div className="space-y-1 text-xs">
                      <p className="font-bold text-[#0F172A] dark:text-white">
                        {ui.examplesUsernameLabel}
                      </p>
                      <p className="font-mono text-[#0088AA] dark:text-[#00E5FF] leading-relaxed break-words">
                        {ex.usernames.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed pt-3 border-t border-slate-200/70 dark:border-white/10">
                    <strong className="text-[#0F172A] dark:text-white">
                      {ui.examplesWhyLabel}:
                    </strong>{' '}
                    {ex.whyItWorks}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 17-Step How to Use Guide */}
      <section aria-labelledby="ig-howto-heading" className="space-y-6">
        <div className="max-w-2xl space-y-1.5">
          <h2 id="ig-howto-heading" className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            {ui.howToHeading}
          </h2>
          <p className="text-sm text-[#4B5B73] dark:text-[#AAB4C5]">{ui.howToSubheading}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {content.howToSteps.map((step) => {
            const StepIcon = ICON_MAP[step.iconKey] ?? Sparkles;
            return (
              <div
                key={`step-${step.number}`}
                className="rsb-glass rounded-2xl border border-slate-200 dark:border-[#1E2E4A] p-5 space-y-2.5 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold tabular-nums text-[#E1306C] dark:text-[#00E5FF]">
                      Step {String(step.number).padStart(2, '0')}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-[#071426] border border-slate-200 dark:border-[#1E2E4A] flex items-center justify-center">
                      <StepIcon className="w-4 h-4 text-[#0088AA] dark:text-[#00E5FF]" />
                    </div>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5] pt-2 border-t border-slate-200/70 dark:border-white/5">
                  <strong className="text-[#0F172A] dark:text-white">
                    {ui.howToExampleLabel}:
                  </strong>{' '}
                  {step.example}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Complete Guide to Instagram Names and Usernames (Independent EN / HI Guide Switch) */}
      <section
        aria-labelledby="ig-full-guide-heading"
        className="rsb-glass rounded-[24px] border border-slate-200 dark:border-[#1E2E4A] p-6 sm:p-8 lg:p-10 space-y-8"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/80 dark:border-white/10 pb-6">
          <div className="space-y-1">
            <h2 id="ig-full-guide-heading" className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              Complete Guide to Instagram Names and Usernames
            </h2>
            <p className="text-sm text-[#4B5B73] dark:text-[#AAB4C5]">
              {guideContent.ui.guideSubheading}
            </p>
          </div>

          <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-[#071426] border border-slate-200 dark:border-[#1E2E4A] shrink-0">
            <button
              type="button"
              onClick={() => setGuideLang('en')}
              aria-pressed={guideLang === 'en'}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                guideLang === 'en'
                  ? 'bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] text-white'
                  : 'text-[#4B5B73] dark:text-[#AAB4C5] hover:text-[#0F172A] dark:hover:text-white'
              }`}
            >
              English Guide
            </button>
            <button
              type="button"
              onClick={() => setGuideLang('hi')}
              aria-pressed={guideLang === 'hi'}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                guideLang === 'hi'
                  ? 'bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] text-white'
                  : 'text-[#4B5B73] dark:text-[#AAB4C5] hover:text-[#0F172A] dark:hover:text-white'
              }`}
            >
              Hindi Guide
            </button>
          </div>
        </div>

        {/* Common Mistakes Visual Banner inside Guide */}
        {!imgErrors.mistakes && (
          <figure className="rounded-2xl overflow-hidden border border-slate-200 dark:border-[#1E2E4A]">
            <img
              src={IG_NAME_GEN_IMAGES.mistakes}
              alt="Illustration showing username character checks and common mistakes to avoid"
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => markImgErr('mistakes')}
              className="w-full max-h-72 object-cover"
            />
          </figure>
        )}

        <div className="space-y-7">
          {guideContent.guideTopics.map((topic) => (
            <div
              key={`guide-${guideLang}-${topic.number}`}
              className="space-y-2.5 pb-6 border-b border-slate-200/70 dark:border-white/5 last:border-b-0 last:pb-0"
            >
              <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] dark:text-white">
                {topic.number}. {topic.heading}
              </h3>
              {topic.paragraphs.map((p, pIdx) => (
                <p
                  key={`gp-${pIdx}`}
                  className="text-sm sm:text-base text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed"
                >
                  {p}
                </p>
              ))}
              {topic.examples.length > 0 && (
                <p className="text-xs sm:text-sm font-mono text-[#0088AA] dark:text-[#00E5FF] pt-1 break-words">
                  {guideContent.ui.guideExamplesLabel}: {topic.examples.join('  ·  ')}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 18 Features Section */}
      <section aria-labelledby="ig-features-heading" className="space-y-6">
        <div className="max-w-2xl space-y-1.5">
          <h2 id="ig-features-heading" className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            {ui.featuresHeading}
          </h2>
          <p className="text-sm text-[#4B5B73] dark:text-[#AAB4C5]">{ui.featuresSubheading}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {content.features.map((feat, idx) => {
            const FeatIcon = ICON_MAP[feat.iconKey] ?? Sparkles;
            return (
              <div
                key={`feat-${idx}`}
                className="rsb-glass rounded-2xl border border-slate-200 dark:border-[#1E2E4A] p-5 space-y-2"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#E1306C]/10 border border-[#E1306C]/25 flex items-center justify-center shrink-0">
                    <FeatIcon className="w-4 h-4 text-[#E1306C] dark:text-[#00E5FF]" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-white">
                    {feat.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SEO-Optimized Article Sections */}
      <article className="rsb-glass rounded-[24px] border border-slate-200 dark:border-[#1E2E4A] p-6 sm:p-8 lg:p-10 space-y-7">
        {content.articleSections.map((sec, idx) => (
          <section key={`seo-sec-${idx}`} className="space-y-2.5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              {sec.heading}
            </h2>
            {sec.paragraphs.map((p, pIdx) => (
              <p
                key={`ap-${pIdx}`}
                className="text-sm sm:text-base text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed"
              >
                {p}
              </p>
            ))}
            {sec.bullets && (
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#4B5B73] dark:text-[#AAB4C5]">
                {sec.bullets.map((b, bIdx) => (
                  <li key={`ab-${bIdx}`}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>

      {/* 18 FAQs Section */}
      <IgFaqSection
        faqs={content.faqs}
        heading={ui.faqHeading}
        subheading={ui.faqSubheading}
        searchPlaceholder={ui.faqSearchPlaceholder}
        expandAllLabel={ui.expandAll}
        collapseAllLabel={ui.collapseAll}
        showingCountLabel={ui.showingCount}
        noMatchLabel={ui.noFaqMatch}
      />

      {/* Disclaimer */}
      <section
        aria-labelledby="ig-name-disclaimer-heading"
        className="rounded-2xl bg-slate-50/90 dark:bg-[#071426]/90 border border-slate-200 dark:border-[#1E2E4A] p-6 space-y-2.5"
      >
        <div className="flex items-center gap-2.5">
          <ShieldAlert className="w-5 h-5 text-[#FF6B00] shrink-0" />
          <h2 id="ig-name-disclaimer-heading" className="text-lg font-bold text-[#0F172A] dark:text-white">
            {ui.disclaimerHeading}
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
          {ui.disclaimerText}
        </p>
      </section>

      {/* Author Card (Verified Project Information Only) */}
      <section
        aria-label="About the author"
        className="rsb-glass rounded-2xl border border-slate-200 dark:border-[#1E2E4A] p-5 sm:p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5"
      >
        <img
          src={FOUNDER_INFO.photo}
          alt={FOUNDER_INFO.photoAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="w-20 h-20 rounded-2xl object-cover border border-slate-200 dark:border-[#00E5FF]/40 shrink-0"
        />
        <div className="space-y-2 text-center sm:text-left flex-1">
          <div>
            <p className="text-xs font-medium text-[#E1306C] dark:text-[#00E5FF]">
              RajSocialBox · {FOUNDER_INFO.role}
            </p>
            <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-white">
              {FOUNDER_INFO.name}
            </h2>
            <p className="text-xs font-mono text-[#4B5B73] dark:text-[#AAB4C5]">
              {FOUNDER_INFO.education}
            </p>
          </div>
          <p className="text-xs sm:text-sm text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
            {FOUNDER_INFO.shortBio}
          </p>
          <Link
            to={FOUNDER_INFO.aboutPath}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF1744] dark:text-[#00E5FF] hover:underline"
          >
            <span>View Founder Profile</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* Share This Tool */}
      <ShareToolBar
        canonicalUrl={CANONICAL_URL}
        shareTitle={SEO_TITLE}
        description={ui.shareDesc}
      />

      {/* Existing Adsterra Native Banner */}
      <AdsterraNativeBanner />

      {/* Related Published Instagram Tools + Clearly Marked Planned Tools */}
      <section aria-labelledby="related-ig-tools-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="related-ig-tools-heading" className="text-2xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              {ui.relatedHeading}
            </h2>
            <p className="text-sm text-[#4B5B73] dark:text-[#AAB4C5] mt-1">
              {ui.relatedSubheading}
            </p>
          </div>
          <Link
            to="/category/instagram-tools"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF1744] dark:text-[#00E5FF] hover:underline"
          >
            <span>All Instagram Tools</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {relatedTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {PLANNED_TOOLS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-dashed border-slate-300 dark:border-[#1E2E4A] bg-slate-50/50 dark:bg-[#071426]/40 p-4 space-y-1"
            >
              <p className="text-xs font-medium text-[#4B5B73] dark:text-[#AAB4C5]">
                {ui.plannedLabel}
              </p>
              <h3 className="text-sm font-bold text-[#0F172A] dark:text-white">{item.title}</h3>
              <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Back Link */}
      <div className="pt-2 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/category/instagram-tools"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#0F172A] dark:text-white hover:text-[#FF1744] dark:hover:text-[#00E5FF] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Instagram Tools</span>
        </Link>
        <Link
          to="/tools"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4B5B73] dark:text-[#AAB4C5] hover:text-[#00E5FF] transition-colors"
        >
          <span>Explore All Tools</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
