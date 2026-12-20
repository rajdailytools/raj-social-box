import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Clapperboard,
  Hash,
  Lock,
  MessageSquareQuote,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { CATEGORIES, SITE_CONFIG } from '../data/categories';
import { TOOLS, getToolsByCategory, searchAndFilterTools } from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { CategoryCarousel } from '../components/CategoryCarousel';
import { CountrySection } from '../components/CountrySection';
import { FaqAccordion } from '../components/FaqAccordion';
import { useAppContext } from '../context/AppContext';
import {
  SeoHead,
  buildFaqSchema,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from '../components/SeoHead';
import { AdsterraBanner, AdsterraNativeBanner } from '../components/ads/AdsterraAds';

const QUICK_SHORTCUTS = [
  {
    label: 'Content Tools',
    to: '/category/social-media-content-creation',
    icon: Clapperboard,
    accent: '#FF1744',
    glow: 'rgba(255, 23, 68, 0.25)',
  },
  {
    label: 'Hashtag Tools',
    to: '/category/caption-hashtag-tools',
    icon: Hash,
    accent: '#00E5FF',
    glow: 'rgba(0, 229, 255, 0.25)',
  },
  {
    label: 'Caption Tools',
    to: '/instagram-caption-generator',
    icon: MessageSquareQuote,
    accent: '#FF6B00',
    glow: 'rgba(255, 107, 0, 0.25)',
  },
  {
    label: 'Analytics Tools',
    to: '/category/social-media-analytics',
    icon: BarChart3,
    accent: '#168BFF',
    glow: 'rgba(22, 139, 255, 0.25)',
  },
];

const PLATFORM_SHOWCASE = [
  { name: 'Instagram', accent: '#FF6B00', border: 'rgba(255,107,0,0.45)', note: 'Bios, captions, Reels & ER' },
  { name: 'YouTube', accent: '#EF233C', border: 'rgba(239,35,60,0.45)', note: 'Titles, tags, RPM & watch time' },
  { name: 'Facebook', accent: '#168BFF', border: 'rgba(22,139,255,0.45)', note: 'Formatter, ER & cover sizes' },
  { name: 'TikTok', accent: '#00E5FF', border: 'rgba(0,229,255,0.45)', note: 'Captions, handles & ER by views' },
  { name: 'Pinterest', accent: '#FF1744', border: 'rgba(255,23,68,0.45)', note: 'Pin SEO copy & 2:3 framing' },
  { name: 'LinkedIn', accent: '#168BFF', border: 'rgba(22,139,255,0.45)', note: 'Headlines, posts & limits' },
  { name: 'X', accent: '#AAB4C5', border: 'rgba(170,180,197,0.4)', note: '280-char counter & threads' },
  { name: 'Snapchat', accent: '#F5B400', border: 'rgba(245,180,0,0.42)', note: 'Vertical 9:16 ratios & ideas' },
];

const HOME_FAQS = [
  {
    question: `Are all ${TOOLS.length} social media tools on RajSocialBox completely free to use?`,
    answer: `Yes. Every tool on RajSocialBox—from caption, bio, and hashtag generators to the browser image resizer, video aspect ratio calculator, influencer rate estimator, ROI calculator, and 10-country posting time planner—is 100% free with no mandatory sign-up.`,
  },
  {
    question: 'Do I need to connect my Instagram, YouTube, TikTok, or Facebook account?',
    answer:
      'No. RajSocialBox runs entirely inside your web browser. We never ask for social media login credentials, never scrape private profiles, and never auto-post without your authorization.',
  },
  {
    question: 'How does the 10-country system work?',
    answer:
      'All core social media tools work worldwide. Selecting India, USA, UK, Canada, Australia, Germany, France, UAE, Singapore, or Japan applies localized number formatting, time zones, and approximate currency display where relevant.',
  },
  {
    question: 'Where are my saved tools, images, calendars, and preferences stored?',
    answer:
      'Image resizing and YouTube thumbnail checks happen locally via HTML5 Canvas so files never leave your device. Saved tools, content calendars, checklists, and your optional Remember My Country preference are stored privately in localStorage.',
  },
  {
    question: 'Is RajSocialBox officially affiliated with Instagram, YouTube, TikTok, or other networks?',
    answer:
      'No. RajSocialBox is an independent creator utility platform under the RajToolBox Network founded by Raj Singh Sengar. All platform names belong to their respective owners.',
  },
];

export const HomePage: React.FC = () => {
  const [heroQuery, setHeroQuery] = useState('');
  const [heroImgError, setHeroImgError] = useState(false);
  const { selectedCountryData } = useAppContext();
  const navigate = useNavigate();

  const featuredTools = useMemo(() => TOOLS.filter((t) => t.featured).slice(0, 6), []);
  const igFbTools = useMemo(() => {
    const slugs = new Set([
      ...getToolsByCategory('instagram-tools').map((t) => t.slug),
      ...getToolsByCategory('facebook-tools').map((t) => t.slug),
    ]);
    return TOOLS.filter((t) => slugs.has(t.slug)).slice(0, 6);
  }, []);
  const ytTiktokTools = useMemo(() => {
    const slugs = new Set([
      ...getToolsByCategory('youtube-creator-tools').map((t) => t.slug),
      ...getToolsByCategory('tiktok-tools').map((t) => t.slug),
    ]);
    return TOOLS.filter((t) => slugs.has(t.slug)).slice(0, 6);
  }, []);
  const reelsTools = useMemo(() => getToolsByCategory('reels-shorts-tools').slice(0, 6), []);
  const analyticsTools = useMemo(() => getToolsByCategory('social-media-analytics').slice(0, 6), []);
  const marketingTools = useMemo(() => getToolsByCategory('influencer-marketing-tools').slice(0, 6), []);
  const popularTools = useMemo(() => TOOLS.filter((t) => t.popular).slice(0, 6), []);
  const recentTools = useMemo(() => TOOLS.filter((t) => t.recentlyAdded).slice(0, 6), []);

  const heroMatches = useMemo(() => {
    const q = heroQuery.trim();
    if (!q) return [];
    return searchAndFilterTools({
      query: q,
      country: selectedCountryData?.slug || 'all',
      sortBy: 'relevant',
    }).slice(0, 5);
  }, [heroQuery, selectedCountryData]);

  const categoryMatches = useMemo(() => {
    const q = heroQuery.trim().toLowerCase();
    if (!q) return [];
    return CATEGORIES.filter(
      (c) => c.name.toLowerCase().includes(q) || c.shortLabel.toLowerCase().includes(q)
    ).slice(0, 3);
  }, [heroQuery]);

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroMatches.length === 1 && categoryMatches.length === 0) {
      navigate(`/${heroMatches[0].slug}`);
    } else if (heroQuery.trim()) {
      navigate(`/tools?q=${encodeURIComponent(heroQuery.trim())}`);
    } else {
      navigate('/tools');
    }
  };

  return (
    <>
      <SeoHead
        title="RajSocialBox – Free Online Social Media Tools & Calculators"
        description={`All-in-One Toolkit for Creators, Influencers & Businesses. ${TOOLS.length} free browser-based social media tools across ${CATEGORIES.length} categories and 10 countries.`}
        canonicalPath="/"
        schemas={[
          buildOrganizationSchema(),
          buildWebSiteSchema(),
          buildFaqSchema(HOME_FAQS),
        ]}
      />

      {/* 1. MIDNIGHT NEON HERO */}
      <section className="relative pt-8 pb-10 sm:pt-12 sm:pb-14 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <p className="text-[11px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#00E5FF]">
                {selectedCountryData
                  ? `${selectedCountryData.flag} ${selectedCountryData.name.toUpperCase()} · CREATE · GROW · ANALYZE`
                  : 'CREATE · GROW · ANALYZE · OPTIMIZE'}
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-[1.06] [text-wrap:balance]">
                Free Online{' '}
                <span className="brand-gradient-text">Social Media</span>{' '}
                Tools &amp; Calculators
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-[#AAB4C5] leading-relaxed max-w-xl mx-auto lg:mx-0">
                All-in-One Toolkit for Creators, Influencers &amp; Businesses. Run {TOOLS.length}{' '}
                fast utilities across {CATEGORIES.length} categories—100% in your browser.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-1">
                <Link
                  to="/tools"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 brand-gradient-bg rsb-btn-glow text-white font-bold text-sm sm:text-base px-7 py-3.5 rounded-full transition-all whitespace-nowrap"
                >
                  <span>Explore Social Tools</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/categories"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rsb-glass text-[#0F172A] dark:text-white font-bold text-sm sm:text-base px-6 py-3.5 rounded-full hover:border-[#00E5FF] transition-all whitespace-nowrap"
                >
                  <span>Browse Categories</span>
                </Link>
              </div>
            </div>

            {/* Right Floating 3D Smartphone Visual with Neon Energy Ring & Bars */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="relative w-full max-w-[340px] sm:max-w-[390px] aspect-square flex items-center justify-center">
                {/* Ambient radial energy glow */}
                <div
                  aria-hidden="true"
                  className="absolute inset-6 rounded-full opacity-55 dark:opacity-75 blur-2xl"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255,23,68,0.45) 0%, rgba(0,229,255,0.22) 55%, transparent 78%)',
                  }}
                />

                {/* Pulsing Neon Energy Ring */}
                <div
                  aria-hidden="true"
                  className="rsb-ring-pulse absolute w-[88%] h-[34%] bottom-6 rounded-[50%] border-2 border-[#FF1744]/80"
                  style={{
                    boxShadow:
                      '0 0 28px rgba(255,23,68,0.55), inset 0 0 18px rgba(0,229,255,0.3)',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute w-[74%] h-[26%] bottom-9 rounded-[50%] border border-[#00E5FF]/65"
                />

                {/* Animated subtle analytics bar chart on right edge */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex items-end gap-1.5 absolute right-1 bottom-20 z-10 p-2 rounded-xl rsb-glass"
                >
                  {[38, 58, 46, 78, 92].map((h, i) => (
                    <span
                      key={i}
                      className="rsb-bar-dance w-2 rounded-t-sm"
                      style={{
                        height: `${h * 0.42}px`,
                        animationDelay: `${i * 0.25}s`,
                        background:
                          i % 2 === 0
                            ? 'linear-gradient(180deg, #00E5FF 0%, #168BFF 100%)'
                            : 'linear-gradient(180deg, #FF6B00 0%, #FF1744 100%)',
                      }}
                    />
                  ))}
                </div>

                {/* Floating 3D Smartphone Render */}
                <div className="rsb-float relative z-[5] w-[86%] h-[86%] rounded-[28px] overflow-hidden border border-[#00E5FF]/35 shadow-[0_24px_60px_rgba(5,7,13,0.75)] bg-[#05070D]">
                  {!heroImgError ? (
                    <img
                      src={SITE_CONFIG.heroImage}
                      alt={SITE_CONFIG.heroImageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#071426] via-[#0B1220] to-[#05070D]">
                      <Zap className="w-12 h-12 text-[#00E5FF] mb-3" />
                      <p className="text-sm font-bold text-white">RajSocialBox Toolkit</p>
                      <p className="text-xs text-[#AAB4C5] mt-1">{TOOLS.length} Free Browser Tools</p>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070D]/45 via-transparent to-transparent"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 2. QUICK ACCESS SHORTCUTS (4-Card Row Below Hero) */}
          <div className="mt-8 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {QUICK_SHORTCUTS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="group rsb-glass rsb-sheen rounded-2xl p-4 sm:p-5 flex flex-col items-center justify-center text-center gap-2.5 transition-transform duration-200 hover:-translate-y-1"
                style={{ boxShadow: `0 8px 26px ${item.glow}` }}
              >
                <span
                  className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
                  style={{
                    background: `linear-gradient(135deg, ${item.accent}33 0%, rgba(11,18,32,0.85) 100%)`,
                    border: `1px solid ${item.accent}70`,
                    color: item.accent,
                  }}
                >
                  <item.icon className="w-5 h-5" />
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white group-hover:text-[#FF1744] dark:group-hover:text-[#00E5FF] transition-colors">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>

          {/* 3. GLOBAL SEARCH BAR WITH RED FILTER BUTTON */}
          <div className="relative mt-6 sm:mt-7 max-w-4xl mx-auto">
            <form
              onSubmit={handleHeroSearchSubmit}
              className="flex items-center gap-2 bg-white dark:bg-[#F8FAFC] rounded-full p-1.5 pl-4 sm:pl-5 shadow-[0_12px_36px_rgba(0,0,0,0.35)] border border-white/80 focus-within:ring-2 focus-within:ring-[#00E5FF]"
            >
              <Search className="w-5 h-5 text-[#071426] shrink-0" aria-hidden="true" />
              <input
                type="text"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                placeholder="Search social tools, calculators or categories..."
                aria-label="Search social tools, calculators or categories"
                className="w-full bg-transparent text-sm sm:text-[15px] font-medium text-[#071426] placeholder:text-slate-500 focus:outline-none py-2"
              />
              {heroQuery && (
                <button
                  type="button"
                  onClick={() => setHeroQuery('')}
                  aria-label="Clear search"
                  className="p-1.5 text-slate-500 hover:text-[#FF1744] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <Link
                to={heroQuery.trim() ? `/tools?q=${encodeURIComponent(heroQuery.trim())}` : '/tools'}
                aria-label="Open combined tool filters"
                title="Open combined filters"
                className="w-11 h-11 rounded-full bg-gradient-to-br from-[#FF1744] to-[#FF6B00] text-white inline-flex items-center justify-center shrink-0 shadow-[0_6px_18px_rgba(255,23,68,0.45)] hover:scale-105 transition-transform"
              >
                <SlidersHorizontal className="w-4 h-4" />
              </Link>
            </form>

            {heroQuery.trim() && (
              <div className="absolute left-0 right-0 mt-2.5 bg-white dark:bg-[#0B1220] rounded-2xl border border-slate-200 dark:border-[#1E2E4A] shadow-2xl p-2 z-30 text-left">
                {heroMatches.length === 0 && categoryMatches.length === 0 ? (
                  <p className="px-4 py-3 text-sm text-slate-500 dark:text-[#AAB4C5]">
                    No matches for &ldquo;{heroQuery.trim()}&rdquo;. Try &ldquo;caption&rdquo;,
                    &ldquo;youtube&rdquo;, &ldquo;roi&rdquo;, or &ldquo;reels&rdquo;.
                  </p>
                ) : (
                  <>
                    {categoryMatches.length > 0 && (
                      <div className="pb-1.5 mb-1.5 border-b border-slate-100 dark:border-[#1E2E4A]">
                        <p className="px-3 pt-1 pb-1 text-[10px] font-extrabold uppercase tracking-wider text-[#00E5FF]">
                          Matching Categories
                        </p>
                        {categoryMatches.map((cat) => (
                          <Link
                            key={cat.slug}
                            to={`/category/${cat.slug}`}
                            className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-[#111827] text-sm font-semibold text-[#0F172A] dark:text-white"
                          >
                            <span>{cat.name}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#00E5FF]" />
                          </Link>
                        ))}
                      </div>
                    )}
                    {heroMatches.map((tool) => (
                      <Link
                        key={tool.slug}
                        to={`/${tool.slug}`}
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-[#111827] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-8 h-8 rounded-lg bg-[#FF1744]/10 dark:bg-[#00E5FF]/15 text-[#FF1744] dark:text-[#00E5FF] inline-flex items-center justify-center shrink-0">
                            <ToolIcon name={tool.iconName} className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#0F172A] dark:text-white truncate">
                              {tool.name}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-[#AAB4C5] truncate">
                              {tool.platforms?.slice(0, 3).join(', ')} · {tool.badgeLabel}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#FF6B00] shrink-0" />
                      </Link>
                    ))}
                    <div className="pt-1.5 mt-1 border-t border-slate-100 dark:border-[#1E2E4A] px-2 pb-1">
                      <Link
                        to={`/tools?q=${encodeURIComponent(heroQuery.trim())}`}
                        className="text-xs font-bold text-[#168BFF] dark:text-[#00E5FF] hover:underline inline-flex items-center gap-1"
                      >
                        <span>View all matching results &amp; filters</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile-only 320x50 Ad Placement */}
      <div className="md:hidden max-w-7xl mx-auto px-0 sm:px-4 pt-2 pb-4">
        <AdsterraBanner unit="320x50" viewport="mobile" />
      </div>

      {/* 6. POPULAR SOCIAL MEDIA CATEGORIES — SLOW AUTO-SLIDING HORIZONTAL CAROUSEL (ALL 15) */}
      <section
        id="categories"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 border-t border-slate-200/70 dark:border-[#1E2E4A]/70 overflow-x-clip"
      >
        <div className="flex items-end justify-between gap-4 mb-4 sm:mb-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              Popular Social Media Categories
            </h2>
            <div
              aria-hidden="true"
              className="h-1 w-20 sm:w-24 rounded-full bg-gradient-to-r from-[#FF1744] via-[#FF6B00] to-[#00E5FF]"
            />
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#FF1744] dark:text-[#FF6B00] hover:text-[#00E5FF] transition-colors whitespace-nowrap shrink-0 pb-1"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <CategoryCarousel />
      </section>

      {/* 7. FEATURED SOCIAL MEDIA TOOLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-slate-200/70 dark:border-[#1E2E4A]/70">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#00E5FF] mb-1.5">
              Creator Essentials
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              Featured Social Media Tools
            </h2>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF1744] dark:text-[#FF6B00] hover:underline whitespace-nowrap"
          >
            <span>Explore all {TOOLS.length} tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* 8. INTERNATIONAL 10-COUNTRY SYSTEM */}
      <CountrySection />

      {/* 9. PLATFORM-WISE TOOLS SHOWCASE (8 PLATFORMS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-slate-200/70 dark:border-[#1E2E4A]/70">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B00] mb-1.5">
              Cross-Platform Toolkit
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              Tools by Social Platform
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-[#AAB4C5]">
            Independent creator utilities. Not affiliated with any platform.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
          {PLATFORM_SHOWCASE.map((plat) => (
            <Link
              key={plat.name}
              to={`/tools?platform=${encodeURIComponent(plat.name)}`}
              className="group rsb-glass rsb-sheen rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-2 transition-all hover:-translate-y-0.5"
              style={{ borderColor: plat.border }}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="text-base sm:text-lg font-extrabold tracking-tight"
                  style={{ color: plat.accent }}
                >
                  {plat.name}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 dark:text-[#AAB4C5] group-hover:text-white group-hover:translate-x-0.5 transition-all" />
              </div>
              <p className="text-xs text-slate-600 dark:text-[#AAB4C5]">{plat.note}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. INSTAGRAM & FACEBOOK TOOLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-slate-200/70 dark:border-[#1E2E4A]/70">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B00] mb-1.5">
              Meta Network Creators
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              Instagram &amp; Facebook Tools
            </h2>
          </div>
          <Link
            to="/category/instagram-tools"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF6B00] hover:underline whitespace-nowrap"
          >
            <span>Browse Instagram &amp; Facebook</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {igFbTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* 9. YOUTUBE & TIKTOK TOOLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-slate-200/70 dark:border-[#1E2E4A]/70">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#EF233C] mb-1.5">
              Video &amp; Creator Growth
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              YouTube &amp; TikTok Tools
            </h2>
          </div>
          <Link
            to="/category/youtube-creator-tools"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#EF233C] dark:text-[#00E5FF] hover:underline whitespace-nowrap"
          >
            <span>Browse YouTube Tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ytTiktokTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* 10. REELS & SHORTS TOOLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-slate-200/70 dark:border-[#1E2E4A]/70">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B00] mb-1.5">
              9:16 Vertical Video Workflow
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              Reels &amp; Shorts Tools
            </h2>
          </div>
          <Link
            to="/category/reels-shorts-tools"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF6B00] hover:underline whitespace-nowrap"
          >
            <span>All Reels &amp; Shorts tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reelsTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* 11. ANALYTICS & GROWTH CALCULATORS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-slate-200/70 dark:border-[#1E2E4A]/70">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#00E5FF] mb-1.5">
              Transparent Formulas
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              Analytics &amp; Growth Calculators
            </h2>
          </div>
          <Link
            to="/category/social-media-analytics"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#168BFF] dark:text-[#00E5FF] hover:underline whitespace-nowrap"
          >
            <span>All analytics calculators</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {analyticsTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* 12. INFLUENCER & MARKETING TOOLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-slate-200/70 dark:border-[#1E2E4A]/70">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#F5B400] mb-1.5">
              Monetization &amp; Campaigns
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              Influencer &amp; Marketing Tools
            </h2>
          </div>
          <Link
            to="/category/influencer-marketing-tools"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D97706] dark:text-[#F5B400] hover:underline whitespace-nowrap"
          >
            <span>All marketing tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {marketingTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* 10. POPULAR CREATOR TOOLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-slate-200/70 dark:border-[#1E2E4A]/70">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#FF6B00] mb-1.5">
              Most Used by Creators
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              Popular Creator Tools
            </h2>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF1744] dark:text-[#00E5FF] hover:underline whitespace-nowrap"
          >
            <span>Browse all {TOOLS.length} tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* 11. RECENTLY ADDED TOOLS */}
      {recentTools.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-slate-200/70 dark:border-[#1E2E4A]/70">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest text-[#FF1744] dark:text-[#FF6B00] mb-1.5">
                Latest Releases
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
                Recently Added Tools
              </h2>
            </div>
            <Link
              to="/tools"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF1744] dark:text-[#00E5FF] hover:underline whitespace-nowrap"
            >
              <span>Filter all {TOOLS.length} tools</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      )}

      {/* 14. WHY CHOOSE RAJSOCIALBOX */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-slate-200/70 dark:border-[#1E2E4A]/70">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#00E5FF] mb-1.5">
            Built for Trust &amp; Speed
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            Why Choose RajSocialBox?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: Lock,
              color: '#00E5FF',
              title: '100% Browser-Local',
              text: 'Images, calendars, checklists, and drafts stay on your device. No social logins required.',
            },
            {
              icon: Sparkles,
              color: '#FF6B00',
              title: 'Zero Fake Analytics',
              text: 'Transparent formulas and honest ranges—never fabricated trend scores or scraped user data.',
            },
            {
              icon: Zap,
              color: '#FF1744',
              title: 'Instant Utility Speed',
              text: 'Open a tool, run your calculation or copy your draft, and get back to publishing fast.',
            },
            {
              icon: ShieldCheck,
              color: '#168BFF',
              title: 'RajToolBox Network',
              text: `Founded by ${SITE_CONFIG.founder} with a focused tools-only experience across 10 countries.`,
            },
          ].map((item) => (
            <div key={item.title} className="rsb-glass rounded-[20px] p-6 space-y-3">
              <div
                className="w-11 h-11 rounded-xl inline-flex items-center justify-center"
                style={{
                  background: `${item.color}1F`,
                  border: `1px solid ${item.color}55`,
                  color: item.color,
                }}
              >
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0F172A] dark:text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-[#AAB4C5]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Native Ad Placement */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <AdsterraNativeBanner />
      </div>

      {/* 15. FAQS (Section 16 is Footer via Layout) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-slate-200/70 dark:border-[#1E2E4A]/70">
        <div className="text-center mb-8">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#FF1744] dark:text-[#FF6B00] mb-1.5">
            Common Questions
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <FaqAccordion items={HOME_FAQS} />
      </section>
    </>
  );
};
