import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Layers,
  Lock,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from 'lucide-react';
import { CATEGORIES, SITE_CONFIG } from '../data/categories';
import { TOOLS, getToolsByCategory } from '../data/tools';
import { ARTICLES } from '../data/articles';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { FaqAccordion } from '../components/FaqAccordion';
import { ResilientImage } from '../components/ResilientImage';
import { useAppContext } from '../context/AppContext';
import {
  SeoHead,
  buildFaqSchema,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from '../components/SeoHead';
import { AdsterraBanner, AdsterraNativeBanner } from '../components/ads/AdsterraAds';

const HOME_FAQS = [
  {
    question: 'Are all 18 social media tools on RajSocialBox completely free to use?',
    answer:
      'Yes. Every tool on RajSocialBox—from caption and hashtag builders to the browser image resizer, content calendar, and campaign planner—is 100% free with no mandatory sign-up or paywall.',
  },
  {
    question: 'Do I need to connect my Instagram, YouTube, or Facebook account?',
    answer:
      'No. RajSocialBox runs entirely inside your web browser. We never ask for your social media login credentials, never scrape private profiles, and never auto-post without your authorization.',
  },
  {
    question: 'Where are my uploaded images and content calendars stored?',
    answer:
      'Image resizing and YouTube thumbnail checks happen locally in browser memory via HTML5 Canvas, so your files never leave your device. Content calendars, post queues, and campaign plans save privately in your browser local storage and can be exported anytime.',
  },
  {
    question: 'Is RajSocialBox officially affiliated with Instagram, Meta, YouTube, or X?',
    answer:
      'No. RajSocialBox is an independent creator utility platform founded by Raj Singh Sengar as part of the RajToolBox Network. All platform names belong to their respective owners.',
  },
  {
    question: 'How does RajSocialBox generate hashtags, captions, and bios without fabricating analytics?',
    answer:
      'Our text tools use transparent, structured editorial frameworks and niche taxonomies directly in your browser. We clearly label heuristic suggestions and never display fake live search volumes or made-up trend rankings.',
  },
];

export const HomePage: React.FC = () => {
  const [heroQuery, setHeroQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const { bookmarks } = useAppContext();
  const navigate = useNavigate();

  const featuredTools = useMemo(() => TOOLS.filter((t) => t.featured).slice(0, 6), []);
  const recentTools = useMemo(() => TOOLS.filter((t) => t.recentlyAdded).slice(0, 6), []);

  const heroMatches = useMemo(() => {
    const q = heroQuery.trim().toLowerCase();
    if (!q) return [];
    return TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.badgeLabel.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [heroQuery]);

  const popularFilteredTools = useMemo(() => {
    if (activeFilter === 'saved') {
      return TOOLS.filter((t) => bookmarks.includes(t.slug));
    }
    if (activeFilter === 'all') {
      return TOOLS.filter((t) => t.popular);
    }
    return getToolsByCategory(activeFilter);
  }, [activeFilter, bookmarks]);

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroMatches.length === 1) {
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
        title="RajSocialBox – Free Social Media Tools to Create, Manage & Grow"
        description="Create engaging captions, generate hashtags, resize images, plan content calendars, and calculate growth with 18 free browser-based social media tools on RajSocialBox."
        canonicalPath="/"
        schemas={[
          buildOrganizationSchema(),
          buildWebSiteSchema(),
          buildFaqSchema(HOME_FAQS),
        ]}
      />

      {/* 1. HERO SECTION — Exact RajToolBox Centered Architecture + Mandatory Hero Image */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#FAF5FF] to-[#FAF5FF] dark:from-[#1A1034] dark:via-[#160D2B] dark:to-[#160D2B] pt-12 pb-14 md:pt-16 md:pb-20 border-b border-purple-100/80 dark:border-purple-900/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs sm:text-[13px] font-extrabold tracking-[0.16em] uppercase text-[#EC4899] mb-4">
              CLIENT-SIDE CREATOR &amp; SOCIAL UTILITIES
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-[3.5rem] font-extrabold tracking-tight text-[#24143D] dark:text-white leading-[1.12] [text-wrap:balance]">
              Free Social Media Tools to{' '}
              <span className="brand-gradient-text block sm:inline">
                Create, Manage &amp; Grow
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-purple-200/80 leading-relaxed max-w-2xl mx-auto">
              Create engaging captions, generate hashtags, plan content and manage your social media
              workflow with powerful online tools. All running privately in your browser.
            </p>

            {/* Elevated Search Bar matching RajToolBox Screenshot 3 */}
            <div className="relative mt-8 max-w-xl mx-auto">
              <form
                onSubmit={handleHeroSearchSubmit}
                className="flex items-center gap-2 bg-white dark:bg-[#20143B] rounded-full border border-purple-200/80 dark:border-purple-800/70 p-1.5 pl-4 shadow-[0_8px_28px_rgba(109,40,217,0.09)] focus-within:border-[#6D28D9] transition-colors"
              >
                <Search className="w-5 h-5 text-[#EC4899] shrink-0" aria-hidden="true" />
                <input
                  type="text"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="Search 18 free social media tools..."
                  aria-label="Search social media tools"
                  className="w-full bg-transparent text-sm sm:text-base text-[#24143D] dark:text-white placeholder:text-slate-400 focus:outline-none py-2"
                />
                <button
                  type="submit"
                  className="brand-gradient-bg text-white text-sm font-bold px-5 sm:px-6 py-2.5 rounded-full shadow-sm transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  Search
                </button>
              </form>

              {heroMatches.length > 0 && (
                <div className="absolute left-0 right-0 mt-2 bg-white dark:bg-[#20143B] rounded-2xl border border-purple-100 dark:border-purple-800/70 shadow-xl p-2 z-20 text-left">
                  {heroMatches.map((tool) => (
                    <Link
                      key={tool.slug}
                      to={`/${tool.slug}`}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-900/40 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-950 text-[#6D28D9] dark:text-purple-300 inline-flex items-center justify-center shrink-0">
                          <ToolIcon name={tool.iconName} className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#24143D] dark:text-white truncate">
                            {tool.name}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-purple-200/70 truncate">
                            {tool.description}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#EC4899] shrink-0" />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Primary & Secondary CTAs matching RajToolBox Screenshot 3 */}
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                to="/tools"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 brand-gradient-bg text-white font-bold text-sm sm:text-base px-7 py-3.5 rounded-2xl shadow-[0_10px_24px_rgba(109,40,217,0.28)] hover:shadow-[0_12px_28px_rgba(236,72,153,0.34)] transition-all whitespace-nowrap"
              >
                <span>Explore All Tools ({TOOLS.length})</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#popular-tools"
                className="w-full sm:w-auto inline-flex items-center justify-center bg-white dark:bg-[#20143B] text-[#24143D] dark:text-white font-bold text-sm sm:text-base px-7 py-3.5 rounded-2xl border border-purple-200/80 dark:border-purple-800/70 hover:border-[#6D28D9] shadow-xs transition-all whitespace-nowrap"
              >
                Popular Tools
              </a>
            </div>

            {/* 4-Item Trust Feature Strip matching RajToolBox Screenshot 3 */}
            <div className="mt-10 pt-8 border-t border-purple-200/60 dark:border-purple-800/50 grid grid-cols-2 sm:grid-cols-4 gap-y-4 gap-x-6 max-w-3xl mx-auto">
              <div className="flex items-center justify-center gap-2 text-sm font-semibold text-[#24143D]/85 dark:text-purple-100">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>100% In-Browser</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm font-semibold text-[#24143D]/85 dark:text-purple-100">
                <Zap className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Zero Waiting Time</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm font-semibold text-[#24143D]/85 dark:text-purple-100">
                <Smartphone className="w-4 h-4 text-[#EC4899] shrink-0" />
                <span>Mobile Optimized</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm font-semibold text-[#24143D]/85 dark:text-purple-100">
                <Layers className="w-4 h-4 text-[#06B6D4] shrink-0" />
                <span>{CATEGORIES.length} Categories</span>
              </div>
            </div>
          </div>

          {/* MANDATORY HOMEPAGE HERO IMAGE — Bespoke Social Media Creator Workspace */}
          <div className="mt-10 sm:mt-12 max-w-5xl mx-auto">
            <figure className="bg-white dark:bg-[#20143B] p-2 sm:p-3 rounded-[24px] border border-purple-100 dark:border-purple-800/60 shadow-[0_18px_48px_rgba(109,40,217,0.12)]">
              <div className="rounded-[18px] overflow-hidden">
                <ResilientImage
                  src={SITE_CONFIG.heroImage}
                  alt={SITE_CONFIG.heroImageAlt}
                  aspectClass="aspect-[16/9]"
                  fallbackTitle="RajSocialBox Social Media Creator Dashboard"
                />
              </div>
              <figcaption className="px-3 pt-3 pb-1 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-purple-200/70">
                <span>
                  Plan calendars, resize visuals, draft captions, and track engagement metrics in one browser workspace.
                </span>
                <span className="font-mono text-[#6D28D9] dark:text-[#06B6D4]">
                  rajsocialbox.online · 18 creator tools
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Mobile-only 320x50 Ad Placement (below hero, well away from CTAs) */}
      <div className="md:hidden max-w-7xl mx-auto px-0 sm:px-4 pt-8">
        <AdsterraBanner unit="320x50" viewport="mobile" />
      </div>

      {/* 2. FEATURED TOOLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#6D28D9] dark:text-[#EC4899] mb-1.5">
              Creator Essentials
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#24143D] dark:text-white tracking-tight">
              Featured Social Media Tools
            </h2>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6D28D9] dark:text-[#EC4899] hover:underline whitespace-nowrap"
          >
            <span>View all 18 tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* 3. POPULAR TOOLS WITH INTERACTIVE CATEGORY FILTERING */}
      <section
        id="popular-tools"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-purple-100/80 dark:border-purple-900/40"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] mb-1.5">
              Most Used Utilities
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#24143D] dark:text-white tracking-tight">
              Popular Tools
            </h2>
          </div>

          <div
            className="flex items-center gap-1.5 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Filter popular tools by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => setActiveFilter('all')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeFilter === 'all'
                  ? 'brand-gradient-bg text-white shadow-sm'
                  : 'bg-white dark:bg-[#20143B] text-[#24143D]/80 dark:text-purple-100 border border-purple-100 dark:border-purple-800/60 hover:border-[#6D28D9]/40'
              }`}
            >
              Popular ({TOOLS.filter((t) => t.popular).length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'saved'}
              onClick={() => setActiveFilter('saved')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeFilter === 'saved'
                  ? 'brand-gradient-bg text-white shadow-sm'
                  : 'bg-white dark:bg-[#20143B] text-[#24143D]/80 dark:text-purple-100 border border-purple-100 dark:border-purple-800/60 hover:border-[#6D28D9]/40'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Saved ({bookmarks.length})</span>
            </button>
            {CATEGORIES.slice(0, 5).map((cat) => (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={activeFilter === cat.slug}
                onClick={() => setActiveFilter(cat.slug)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeFilter === cat.slug
                    ? 'brand-gradient-bg text-white shadow-sm'
                    : 'bg-white dark:bg-[#20143B] text-[#24143D]/80 dark:text-purple-100 border border-purple-100 dark:border-purple-800/60 hover:border-[#6D28D9]/40'
                }`}
              >
                {cat.name.replace(' Tools', '')}
              </button>
            ))}
          </div>
        </div>

        {popularFilteredTools.length === 0 ? (
          <div className="bg-white dark:bg-[#20143B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-10 text-center">
            <p className="text-base font-semibold text-[#24143D] dark:text-white mb-2">
              No saved tools yet
            </p>
            <p className="text-sm text-slate-600 dark:text-purple-200/75 mb-5">
              Tap the bookmark icon on any tool card to pin your daily creator utilities here.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className="brand-gradient-bg text-white text-sm font-bold px-5 py-2.5 rounded-xl cursor-pointer"
            >
              Browse Popular Tools
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularFilteredTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        )}
      </section>

      {/* 4. TOOL CATEGORIES (All 8 Categories + Bespoke Visual Spotlights) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-purple-100/80 dark:border-purple-900/40">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#0891B2] dark:text-[#06B6D4] mb-1.5">
              Browse by Workflow
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#24143D] dark:text-white tracking-tight">
              Tool Categories
            </h2>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6D28D9] dark:text-[#EC4899] hover:underline"
          >
            <span>All 8 categories</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORIES.map((cat) => {
            const count = getToolsByCategory(cat.slug).length;
            const iconStyle =
              cat.accentColor === 'pink'
                ? 'bg-[#FDF2F8] dark:bg-pink-950/50 text-[#EC4899]'
                : cat.accentColor === 'cyan'
                  ? 'bg-[#ECFEFF] dark:bg-cyan-950/50 text-[#0891B2] dark:text-[#06B6D4]'
                  : 'bg-[#F3EEFF] dark:bg-purple-950/60 text-[#6D28D9] dark:text-purple-300';
            return (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className="group bg-white dark:bg-[#20143B] rounded-[20px] border border-purple-100 dark:border-purple-800/50 p-5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className={`w-11 h-11 rounded-xl ${iconStyle} inline-flex items-center justify-center`}>
                      <ToolIcon name={cat.iconName} className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-mono font-semibold text-slate-400 dark:text-purple-300/70 tabular-nums">
                      {count} {count === 1 ? 'tool' : 'tools'}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#24143D] dark:text-white group-hover:text-[#6D28D9] dark:group-hover:text-[#EC4899] transition-colors mb-1.5">
                    {cat.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-purple-200/75 line-clamp-2">
                    {cat.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-purple-50 dark:border-purple-800/40 flex items-center text-xs font-bold text-[#6D28D9] dark:text-[#EC4899]">
                  <span>Browse category</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Visual Niche Spotlights using bespoke generated category photography */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            to="/category/instagram-tools"
            className="group bg-white dark:bg-[#20143B] rounded-[20px] border border-purple-100 dark:border-purple-800/50 overflow-hidden shadow-xs hover:shadow-md transition-all"
          >
            <ResilientImage
              src={SITE_CONFIG.categoryImages.content}
              alt="Creator studio desk with smartphone tripod, camera, and planning notebook"
              aspectClass="aspect-[4/3]"
              fallbackTitle="Instagram & Content Creation"
            />
            <div className="p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#EC4899] mb-1">
                Instagram &amp; Copywriting
              </p>
              <h3 className="text-base font-bold text-[#24143D] dark:text-white group-hover:text-[#6D28D9] transition-colors">
                Captions, Bios, Handles &amp; Resizing
              </h3>
            </div>
          </Link>

          <Link
            to="/category/youtube-tools"
            className="group bg-white dark:bg-[#20143B] rounded-[20px] border border-purple-100 dark:border-purple-800/50 overflow-hidden shadow-xs hover:shadow-md transition-all"
          >
            <ResilientImage
              src={SITE_CONFIG.categoryImages.youtube}
              alt="YouTube video creator editing workstation with timeline screen and condenser microphone"
              aspectClass="aspect-[4/3]"
              fallbackTitle="YouTube Studio Toolkit"
            />
            <div className="p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] dark:text-purple-300 mb-1">
                YouTube Creator Suite
              </p>
              <h3 className="text-base font-bold text-[#24143D] dark:text-white group-hover:text-[#6D28D9] transition-colors">
                Titles, Descriptions, Tags &amp; Thumbnails
              </h3>
            </div>
          </Link>

          <Link
            to="/category/content-planning-tools"
            className="group bg-white dark:bg-[#20143B] rounded-[20px] border border-purple-100 dark:border-purple-800/50 overflow-hidden shadow-xs hover:shadow-md transition-all"
          >
            <ResilientImage
              src={SITE_CONFIG.categoryImages.analytics}
              alt="Laptop and tablet showing social media growth charts and monthly content calendar"
              aspectClass="aspect-[4/3]"
              fallbackTitle="Analytics & Planning"
            />
            <div className="p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0891B2] dark:text-[#06B6D4] mb-1">
                Planning &amp; Analytics
              </p>
              <h3 className="text-base font-bold text-[#24143D] dark:text-white group-hover:text-[#6D28D9] transition-colors">
                Calendars, Campaigns &amp; Growth Math
              </h3>
            </div>
          </Link>
        </div>
      </section>

      {/* 5. RECENTLY ADDED TOOLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-purple-100/80 dark:border-purple-900/40">
        <div className="mb-8">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#6D28D9] dark:text-purple-300 mb-1.5">
            Latest Releases
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#24143D] dark:text-white tracking-tight">
            Recently Added Tools
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* 6. HOW RAJSOCIALBOX WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-purple-100/80 dark:border-purple-900/40">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] mb-1.5">
            Simple Workflow
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#24143D] dark:text-white tracking-tight">
            How RajSocialBox Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              title: 'Select Your Creator Tool',
              body: 'Pick any of our 18 specialized utilities for Instagram, YouTube, Facebook, LinkedIn, X, or cross-platform campaign planning.',
            },
            {
              step: '02',
              title: 'Draft, Calculate, or Process Locally',
              body: 'Enter your topic, paste post metrics, or drop an image. Everything runs immediately inside your browser without logins or uploads.',
            },
            {
              step: '03',
              title: 'Edit, Copy, or Export Cleanly',
              body: 'Refine outputs inline, copy formatted copy in one click, or download resized images, CSV calendars, ICS reminders, and campaign briefs.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="bg-white dark:bg-[#20143B] rounded-[20px] border border-purple-100 dark:border-purple-800/50 p-6"
            >
              <span className="font-mono text-sm font-bold text-[#6D28D9] dark:text-[#06B6D4]">
                {item.step}.
              </span>
              <h3 className="mt-2 text-lg font-bold text-[#24143D] dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-purple-200/75">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. WHY USE RAJSOCIALBOX? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-purple-100/80 dark:border-purple-900/40">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#0891B2] dark:text-[#06B6D4] mb-1.5">
            Built for Trust &amp; Speed
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#24143D] dark:text-white tracking-tight">
            Why Use RajSocialBox?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: Lock,
              title: 'Browser-Local Privacy',
              text: 'Photos, thumbnails, and drafts stay on your device. No account credentials required.',
            },
            {
              icon: Sparkles,
              title: 'Zero Fake Analytics',
              text: 'Transparent formulas and honest suggestions—never fabricated trend scores or scraped user data.',
            },
            {
              icon: Zap,
              title: 'Instant Utility Speed',
              text: 'Open a tool, run your task, copy or download the output, and get back to publishing.',
            },
            {
              icon: ShieldCheck,
              title: 'RajToolBox Network',
              text: 'Built and maintained by Raj Singh Sengar with the same clean, reliable experience across every page.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white dark:bg-[#20143B] rounded-[20px] border border-purple-100 dark:border-purple-800/50 p-6"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/70 text-[#6D28D9] dark:text-[#EC4899] inline-flex items-center justify-center mb-4">
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#24143D] dark:text-white mb-1.5">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-purple-200/75">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Native Ad Placement between content sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <AdsterraNativeBanner />
      </div>

      {/* 8. RELATED INFORMATION & CREATOR GUIDES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-purple-100/80 dark:border-purple-900/40">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#6D28D9] dark:text-purple-300 mb-1.5">
              Creator Knowledge Base
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#24143D] dark:text-white tracking-tight">
              Practical Social Media Guides
            </h2>
          </div>
          <Link
            to="/articles"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6D28D9] dark:text-[#EC4899] hover:underline"
          >
            <span>Read all {ARTICLES.length} guides</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ARTICLES.slice(0, 6).map((article) => (
            <Link
              key={article.slug}
              to={`/articles/${article.slug}`}
              className="group bg-white dark:bg-[#20143B] rounded-[20px] border border-purple-100 dark:border-purple-800/50 p-6 hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-purple-300/75 mb-3">
                  <BookOpen className="w-3.5 h-3.5 text-[#EC4899]" />
                  <span>{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="text-base font-bold text-[#24143D] dark:text-white group-hover:text-[#6D28D9] dark:group-hover:text-[#EC4899] transition-colors mb-2 leading-snug">
                  {article.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-purple-200/75 line-clamp-2 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-purple-50 dark:border-purple-800/40 text-xs font-bold text-[#6D28D9] dark:text-[#EC4899] inline-flex items-center gap-1">
                <span>Read guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 9. FAQS */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-t border-purple-100/80 dark:border-purple-900/40">
        <div className="text-center mb-8">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] mb-1.5">
            Common Questions
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#24143D] dark:text-white tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <FaqAccordion items={HOME_FAQS} />
      </section>
    </>
  );
};
