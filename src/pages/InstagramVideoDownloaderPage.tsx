import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Globe,
  Instagram,
  Laptop,
  ShieldAlert,
  Smartphone,
  Sparkles,
  TabletSmartphone,
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { FOUNDER_INFO } from '../data/network';
import { getToolBySlug, ToolDefinition } from '../data/tools';
import { getGuideBySlug, GuideDefinition } from '../data/guides';
import {
  getIgDownloaderTranslation,
  GUIDE_IMAGES,
  IG_LANGUAGES,
  IgLanguageCode,
} from '../data/igDownloaderTranslations';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildSoftwareAppSchema,
  SeoHead,
} from '../components/SeoHead';
import { DownloaderWorkspace } from '../components/instagram/DownloaderWorkspace';
import { ShareToolBar } from '../components/instagram/ShareToolBar';
import { IgFaqSection } from '../components/instagram/IgFaqSection';
import { ToolCard } from '../components/ToolCard';
import { AdsterraNativeBanner } from '../components/ads/AdsterraAds';

const TOOL_SLUG = 'instagram-video-downloader';
const CANONICAL_PATH = '/instagram-video-downloader';
const CANONICAL_URL = 'https://rajsocialbox.online/instagram-video-downloader';
const LANG_STORAGE_KEY = 'rsb-ig-dl-lang';

const SEO_TITLE = 'Instagram Video Downloader – Download Reels, Stories & Photos in HD';
const SEO_DESCRIPTION =
  'Download Instagram Reels, Stories, Videos and Photos online in HD. Preview supported media and save content easily with our free Instagram downloader.';

const RELATED_TOOL_SLUGS = [
  'instagram-caption-generator',
  'instagram-username-generator',
  'instagram-engagement-rate-calculator',
  'instagram-reel-idea-generator',
  'hashtag-generator',
  'social-media-bio-generator',
  'social-media-image-resizer',
  'video-aspect-ratio-calculator',
];

const RELATED_GUIDE_SLUGS = [
  'how-to-write-better-instagram-captions',
  'how-to-generate-relevant-instagram-hashtags',
  'how-to-improve-social-media-engagement',
  'what-is-instagram-engagement-rate',
  'social-media-image-sizes-explained',
  'how-to-resize-images-for-social-media',
];

export const InstagramVideoDownloaderPage: React.FC = () => {
  const { isBookmarked, toggleBookmark } = useAppContext();
  const saved = isBookmarked(TOOL_SLUG);

  const [lang, setLang] = useState<IgLanguageCode>(() => {
    if (typeof window === 'undefined') return 'en';
    try {
      const stored = window.sessionStorage.getItem(LANG_STORAGE_KEY);
      if (stored && IG_LANGUAGES.some((item) => item.code === stored)) {
        return stored as IgLanguageCode;
      }
    } catch {
      // ignore storage errors
    }
    return 'en';
  });

  const [openMistakes, setOpenMistakes] = useState<Set<number>>(() => new Set([0, 2]));
  const [heroImgError, setHeroImgError] = useState(false);
  const [guideImgErrors, setGuideImgErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      window.sessionStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const t = getIgDownloaderTranslation(lang);
  const enRef = getIgDownloaderTranslation('en');

  const relatedTools: ToolDefinition[] = RELATED_TOOL_SLUGS.map((slug) => getToolBySlug(slug)).filter(
    (item): item is ToolDefinition => Boolean(item)
  );

  const relatedGuides: GuideDefinition[] = RELATED_GUIDE_SLUGS.map((slug) => getGuideBySlug(slug)).filter(
    (item): item is GuideDefinition => Boolean(item)
  );

  const toggleMistake = (idx: number) => {
    setOpenMistakes((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const schemas = [
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Instagram Tools', path: '/category/instagram-tools' },
      { name: 'Instagram Video Downloader', path: CANONICAL_PATH },
    ]),
    buildSoftwareAppSchema(
      'Instagram Video Downloader',
      SEO_DESCRIPTION,
      CANONICAL_PATH,
      'Instagram Tools'
    ),
    buildFaqSchema(enRef.faqs),
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-12">
      <SeoHead
        title={SEO_TITLE}
        description={SEO_DESCRIPTION}
        canonicalPath={CANONICAL_PATH}
        ogType="website"
        ogImage={GUIDE_IMAGES.hero}
        schemas={schemas}
      />

      {/* Top Breadcrumb + Utility Actions */}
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
                Instagram Video Downloader
              </li>
            </ol>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              to="/category/instagram-tools"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-[#0B1220] border border-slate-200 dark:border-[#1E2E4A] text-[#0F172A] dark:text-white hover:border-[#00E5FF]/55 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Instagram Tools</span>
            </Link>

            <button
              type="button"
              onClick={() => toggleBookmark(TOOL_SLUG)}
              aria-label={saved ? 'Remove Instagram Video Downloader from saved tools' : 'Save Instagram Video Downloader'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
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

        {/* Hero Heading */}
        <header className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF1744] via-[#FF6B00] to-[#00E5FF] p-[1px] shadow-lg shadow-[#FF1744]/25">
            <div className="w-full h-full rounded-[15px] bg-white dark:bg-[#071426] flex items-center justify-center">
              <Instagram className="w-7 h-7 text-[#FF1744] dark:text-[#00E5FF]" />
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF1744] dark:text-[#00E5FF]">
              Instagram Tools · Free Browser Utility
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-tight">
              Instagram Video Downloader
            </h1>
            <p className="text-sm sm:text-base text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
              Validate and save supported public Instagram Reels, Stories, Videos, Photos, and Carousel posts directly in your browser. Preview media clearly before downloading—no Instagram login required.
            </p>
          </div>
        </header>

        {/* Primary Downloader Workspace */}
        <DownloaderWorkspace />
      </div>

      {/* Multilingual Article, Features, Guides, Examples, Mistakes, FAQs & Disclaimer */}
      <div dir={t.dir} className="space-y-12">
        {/* 9 Feature Highlights */}
        <section aria-labelledby="ig-features-heading" className="space-y-6">
          <div className="max-w-2xl">
            <h2 id="ig-features-heading" className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              {t.ui.featuresHeading}
            </h2>
            <p className="mt-1.5 text-sm text-[#4B5B73] dark:text-[#AAB4C5]">
              {t.ui.featuresSubheading}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {t.features.map((feat, idx) => (
              <div
                key={`feat-${idx}`}
                className="rsb-glass rounded-2xl border border-slate-200/80 dark:border-[#1E2E4A] p-5 space-y-2 hover:border-[#00E5FF]/50 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-[#00E5FF]/12 border border-[#00E5FF]/30 text-[#0088AA] dark:text-[#00E5FF] inline-flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-white leading-snug">
                    {feat.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Article Hero Thumbnail */}
        <figure className="rsb-glass rounded-[24px] overflow-hidden border border-slate-200/80 dark:border-[#1E2E4A]">
          {!heroImgError ? (
            <img
              src={GUIDE_IMAGES.hero}
              alt={t.ui.heroImageAlt}
              loading="lazy"
              onError={() => setHeroImgError(true)}
              className="w-full aspect-[16/9] object-cover"
            />
          ) : (
            <div className="w-full aspect-[16/9] bg-gradient-to-br from-[#071426] via-[#0B1220] to-[#1A0D18] flex items-center justify-center p-8 text-center">
              <div className="space-y-2">
                <Instagram className="w-10 h-10 text-[#00E5FF] mx-auto" />
                <p className="text-sm font-semibold text-white">{t.article.title}</p>
              </div>
            </div>
          )}
          <figcaption className="px-5 py-3 text-xs text-[#4B5B73] dark:text-[#AAB4C5] border-t border-slate-200/70 dark:border-white/10">
            {t.ui.heroImageCaption}
          </figcaption>
        </figure>

        {/* 7-Language Selector */}
        <section
          aria-label="Language selector for guide"
          className="rsb-glass rounded-2xl border border-slate-200/80 dark:border-[#1E2E4A] p-5 sm:p-6 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Globe className="w-5 h-5 text-[#0088AA] dark:text-[#00E5FF] shrink-0" />
              <h2 className="text-base font-bold text-[#0F172A] dark:text-white">
                {t.ui.languageSelectorLabel}
              </h2>
            </div>
            <span className="text-xs text-[#4B5B73] dark:text-[#AAB4C5]">{t.languageLabel}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {IG_LANGUAGES.map((item) => {
              const active = item.code === lang;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLang(item.code)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                    active
                      ? 'brand-gradient-bg text-white border-transparent shadow-md shadow-[#FF1744]/20'
                      : 'bg-slate-50 dark:bg-[#071426] text-[#0F172A] dark:text-white border-slate-200 dark:border-[#1E2E4A] hover:border-[#00E5FF]/55'
                  }`}
                >
                  {item.nativeLabel}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5]">{t.ui.languageSelectorHint}</p>
        </section>

        {/* Detailed Informational Article */}
        <article className="rsb-glass rounded-[24px] border border-slate-200/80 dark:border-[#1E2E4A] p-6 sm:p-8 lg:p-10 space-y-8">
          <div className="space-y-3 border-b border-slate-200/80 dark:border-white/10 pb-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-snug">
              {t.article.title}
            </h2>
            <p className="text-sm sm:text-base text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
              {t.article.lead}
            </p>
          </div>

          <div className="space-y-7">
            {t.article.sections.map((section, idx) => (
              <div key={`art-sec-${idx}`} className="space-y-3">
                <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] dark:text-white">
                  {section.heading}
                </h3>
                {section.paragraphs.map((p, pIdx) => (
                  <p key={`p-${pIdx}`} className="text-sm sm:text-base text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
                    {p}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2 pt-1">
                    {section.bullets.map((b, bIdx) => (
                      <li
                        key={`b-${bIdx}`}
                        className="flex items-start gap-2.5 text-sm text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed"
                      >
                        <Sparkles className="w-4 h-4 text-[#00E5FF] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </article>

        {/* Visual Step-by-Step Guides A–E */}
        <section aria-labelledby="ig-guides-heading" className="space-y-6">
          <div className="max-w-2xl">
            <h2 id="ig-guides-heading" className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              {t.ui.visualGuidesHeading}
            </h2>
            <p className="mt-1.5 text-sm text-[#4B5B73] dark:text-[#AAB4C5]">
              {t.ui.visualGuidesSubheading}
            </p>
          </div>

          <div className="space-y-6">
            {t.guides.map((guide) => (
              <div
                key={guide.id}
                className="rsb-glass rounded-[24px] border border-slate-200/80 dark:border-[#1E2E4A] p-5 sm:p-7"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-5">
                    <div className="rounded-2xl overflow-hidden border border-slate-200/80 dark:border-[#1E2E4A] bg-slate-950">
                      {!guideImgErrors[guide.id] ? (
                        <img
                          src={guide.imagePath}
                          alt={guide.imageAlt}
                          loading="lazy"
                          onError={() =>
                            setGuideImgErrors((prev) => ({ ...prev, [guide.id]: true }))
                          }
                          className="w-full aspect-[4/3] object-cover"
                        />
                      ) : (
                        <div className="w-full aspect-[4/3] flex items-center justify-center p-6 text-center text-white bg-gradient-to-br from-[#071426] to-[#1A0D18]">
                          <span className="text-sm font-bold">{guide.title}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <div>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#FF1744] dark:text-[#00E5FF]">
                        {guide.code}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white mt-0.5">
                        {guide.title}
                      </h3>
                      <p className="text-sm text-[#4B5B73] dark:text-[#AAB4C5] mt-1">
                        {guide.subtitle}
                      </p>
                    </div>

                    <ol className="space-y-2">
                      {guide.steps.map((step, sIdx) => (
                        <li key={`${guide.id}-step-${sIdx}`} className="flex items-start gap-3 text-sm text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
                          <span className="w-6 h-6 rounded-lg bg-[#FF1744]/12 dark:bg-[#00E5FF]/12 border border-[#FF1744]/30 dark:border-[#00E5FF]/30 text-[#FF1744] dark:text-[#00E5FF] font-mono text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                            {sIdx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>

                    {/* Separate Android / iPhone / Desktop Instructions */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                      <div className="rounded-xl bg-slate-50 dark:bg-[#071426] border border-slate-200/80 dark:border-[#1E2E4A] p-3 space-y-1">
                        <p className="text-xs font-bold text-[#0F172A] dark:text-white flex items-center gap-1.5">
                          <Smartphone className="w-3.5 h-3.5 text-emerald-500" />
                          <span>{t.ui.androidLabel}</span>
                        </p>
                        <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
                          {guide.androidNote}
                        </p>
                      </div>

                      <div className="rounded-xl bg-slate-50 dark:bg-[#071426] border border-slate-200/80 dark:border-[#1E2E4A] p-3 space-y-1">
                        <p className="text-xs font-bold text-[#0F172A] dark:text-white flex items-center gap-1.5">
                          <TabletSmartphone className="w-3.5 h-3.5 text-[#00E5FF]" />
                          <span>{t.ui.iphoneLabel}</span>
                        </p>
                        <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
                          {guide.iphoneNote}
                        </p>
                      </div>

                      <div className="rounded-xl bg-slate-50 dark:bg-[#071426] border border-slate-200/80 dark:border-[#1E2E4A] p-3 space-y-1">
                        <p className="text-xs font-bold text-[#0F172A] dark:text-white flex items-center gap-1.5">
                          <Laptop className="w-3.5 h-3.5 text-[#FF6B00]" />
                          <span>{t.ui.desktopLabel}</span>
                        </p>
                        <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
                          {guide.desktopNote}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Real-Life Examples (5 items) */}
        <section aria-labelledby="ig-examples-heading" className="space-y-6">
          <div className="max-w-2xl">
            <h2 id="ig-examples-heading" className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              {t.ui.examplesHeading}
            </h2>
            <p className="mt-1.5 text-sm text-[#4B5B73] dark:text-[#AAB4C5]">
              {t.ui.examplesSubheading}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.examples.map((ex, idx) => (
              <div
                key={`ex-${idx}`}
                className="rsb-glass rounded-2xl border border-slate-200/80 dark:border-[#1E2E4A] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <span className="text-xs font-mono font-bold text-[#FF1744] dark:text-[#00E5FF]">
                    0{idx + 1}
                  </span>
                  <h3 className="text-base font-bold text-[#0F172A] dark:text-white leading-snug">
                    {ex.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
                    {ex.scenario}
                  </p>
                  <div className="pt-1 space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#0088AA] dark:text-[#00E5FF]">
                      {t.ui.workflowLabel}
                    </p>
                    <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
                      {ex.workflow}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200/70 dark:border-white/10">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF6B00]">
                    {t.ui.permissionLabel}
                  </p>
                  <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5] mt-0.5 leading-relaxed">
                    {ex.permissionNote}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Common Mistakes & Solutions (10 expandable items) */}
        <section aria-labelledby="ig-mistakes-heading" className="space-y-5">
          <div className="max-w-2xl">
            <h2 id="ig-mistakes-heading" className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              {t.ui.mistakesHeading}
            </h2>
            <p className="mt-1.5 text-sm text-[#4B5B73] dark:text-[#AAB4C5]">
              {t.ui.mistakesSubheading}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {t.mistakes.map((item, idx) => {
              const isOpen = openMistakes.has(idx);
              return (
                <div
                  key={`mistake-${idx}`}
                  className="rsb-glass rounded-2xl border border-slate-200/80 dark:border-[#1E2E4A] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleMistake(idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-3.5 text-start flex items-center justify-between gap-3 hover:bg-slate-50/70 dark:hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <AlertTriangle className="w-4 h-4 text-[#FF6B00] shrink-0" />
                      <span className="text-sm font-bold text-[#0F172A] dark:text-white">
                        {item.title}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#4B5B73] dark:text-[#AAB4C5] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#00E5FF]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 border-t border-slate-100 dark:border-white/5 space-y-2 text-xs sm:text-sm">
                      <p className="text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
                        <strong className="text-[#0F172A] dark:text-white">{t.ui.causeLabel}:</strong>{' '}
                        {item.cause}
                      </p>
                      <p className="text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
                        <strong className="text-emerald-600 dark:text-emerald-400">{t.ui.solutionLabel}:</strong>{' '}
                        {item.solution}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* All 20 FAQs */}
        <IgFaqSection
          faqs={t.faqs}
          heading={t.ui.faqHeading}
          subheading={t.ui.faqSubheading}
          searchPlaceholder={t.ui.faqSearchPlaceholder}
          expandAllLabel={t.ui.expandAll}
          collapseAllLabel={t.ui.collapseAll}
          showingCountLabel={t.ui.showingCount}
          noMatchLabel={t.ui.noFaqMatch}
        />

        {/* Disclaimer */}
        <section
          aria-labelledby="ig-disclaimer-heading"
          className="rounded-2xl bg-slate-50/90 dark:bg-[#071426]/90 border border-slate-200 dark:border-[#1E2E4A] p-6 space-y-3"
        >
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="w-5 h-5 text-[#FF6B00] shrink-0" />
            <h2 id="ig-disclaimer-heading" className="text-lg font-bold text-[#0F172A] dark:text-white">
              {t.ui.disclaimerHeading}
            </h2>
          </div>
          {t.disclaimerParagraphs.map((paragraph, idx) => (
            <p key={`disc-${idx}`} className="text-xs sm:text-sm text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
              {paragraph}
            </p>
          ))}
        </section>
      </div>

      {/* Author Profile Card */}
      <section
        aria-label="About the author"
        className="rsb-glass rounded-2xl border border-slate-200/80 dark:border-[#1E2E4A] p-5 sm:p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5"
      >
        <img
          src={FOUNDER_INFO.photo}
          alt={FOUNDER_INFO.photoAlt}
          loading="lazy"
          className="w-20 h-20 rounded-2xl object-cover border-2 border-[#00E5FF]/40 shrink-0"
        />
        <div className="space-y-2 text-center sm:text-left flex-1">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF1744] dark:text-[#00E5FF]">
              Published by {FOUNDER_INFO.role}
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
      <ShareToolBar canonicalUrl={CANONICAL_URL} shareTitle={SEO_TITLE} />

      {/* Existing Adsterra Native Banner */}
      <AdsterraNativeBanner />

      {/* Related Instagram Tools */}
      {relatedTools.length > 0 && (
        <section aria-labelledby="related-ig-tools-heading" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="related-ig-tools-heading" className="text-2xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
                Related Instagram &amp; Creator Tools
              </h2>
              <p className="text-sm text-[#4B5B73] dark:text-[#AAB4C5] mt-1">
                Explore more free browser tools inside RajSocialBox.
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      )}

      {/* Related Guides */}
      {relatedGuides.length > 0 && (
        <section aria-labelledby="related-guides-heading" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="related-guides-heading" className="text-2xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
                Related Guides
              </h2>
              <p className="text-sm text-[#4B5B73] dark:text-[#AAB4C5] mt-1">
                Practical social media tutorials published on RajSocialBox.
              </p>
            </div>
            <Link
              to="/guides"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF1744] dark:text-[#00E5FF] hover:underline"
            >
              <span>Browse All Guides</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedGuides.map((guide) => (
              <Link
                key={guide.slug}
                to={`/guides/${guide.slug}`}
                className="group rsb-glass rounded-2xl border border-slate-200/80 dark:border-[#1E2E4A] p-5 hover:border-[#00E5FF]/55 transition-colors flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF1744] dark:text-[#00E5FF]">
                      {guide.guideCategory}
                    </span>
                    <BookOpen className="w-4 h-4 text-slate-400 group-hover:text-[#00E5FF] transition-colors" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-white group-hover:text-[#FF1744] dark:group-hover:text-[#00E5FF] transition-colors leading-snug">
                    {guide.title}
                  </h3>
                  <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5] line-clamp-2 leading-relaxed">
                    {guide.excerpt}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#FF1744] dark:text-[#FF6B00] group-hover:gap-2 transition-all">
                  Read Guide
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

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
