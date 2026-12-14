import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, BookOpen, CheckCircle2, ShieldCheck } from 'lucide-react';
import { ToolDefinition, getToolBySlug } from '../data/tools';
import { getCategoryBySlug } from '../data/categories';
import { getArticleBySlug } from '../data/articles';
import { ToolIcon } from '../components/ToolIcon';
import { ToolCard } from '../components/ToolCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { useAppContext } from '../context/AppContext';
import {
  SeoHead,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildSoftwareAppSchema,
} from '../components/SeoHead';
import { AdsterraNativeBanner } from '../components/ads/AdsterraAds';

import { ToolBioGenerator } from '../components/tools/ToolBioGenerator';
import { ToolCaptionGenerator } from '../components/tools/ToolCaptionGenerator';
import { ToolHashtagGenerator } from '../components/tools/ToolHashtagGenerator';
import { ToolUsernameGenerator } from '../components/tools/ToolUsernameGenerator';
import { ToolPostIdeaGenerator } from '../components/tools/ToolPostIdeaGenerator';
import { ToolContentCalendar } from '../components/tools/ToolContentCalendar';
import { ToolPostScheduler } from '../components/tools/ToolPostScheduler';
import { ToolImageResizer } from '../components/tools/ToolImageResizer';
import { ToolCharacterCounter } from '../components/tools/ToolCharacterCounter';
import { ToolEngagementCalculator } from '../components/tools/ToolEngagementCalculator';
import { ToolGrowthCalculator } from '../components/tools/ToolGrowthCalculator';
import { ToolYoutubeTitleGenerator } from '../components/tools/ToolYoutubeTitleGenerator';
import { ToolYoutubeDescriptionGenerator } from '../components/tools/ToolYoutubeDescriptionGenerator';
import { ToolYoutubeTagGenerator } from '../components/tools/ToolYoutubeTagGenerator';
import { ToolYoutubeThumbnailChecker } from '../components/tools/ToolYoutubeThumbnailChecker';
import { ToolFacebookFormatter } from '../components/tools/ToolFacebookFormatter';
import { ToolLinkGenerator } from '../components/tools/ToolLinkGenerator';
import { ToolCampaignPlanner } from '../components/tools/ToolCampaignPlanner';

const TOOL_COMPONENTS: Record<string, React.ComponentType> = {
  'social-media-bio-generator': ToolBioGenerator,
  'instagram-caption-generator': ToolCaptionGenerator,
  'hashtag-generator': ToolHashtagGenerator,
  'instagram-username-generator': ToolUsernameGenerator,
  'social-media-post-idea-generator': ToolPostIdeaGenerator,
  'social-media-content-calendar': ToolContentCalendar,
  'social-media-post-scheduler': ToolPostScheduler,
  'social-media-image-resizer': ToolImageResizer,
  'social-media-character-counter': ToolCharacterCounter,
  'instagram-engagement-rate-calculator': ToolEngagementCalculator,
  'social-media-growth-calculator': ToolGrowthCalculator,
  'youtube-title-generator': ToolYoutubeTitleGenerator,
  'youtube-description-generator': ToolYoutubeDescriptionGenerator,
  'youtube-tag-generator': ToolYoutubeTagGenerator,
  'youtube-thumbnail-size-checker': ToolYoutubeThumbnailChecker,
  'facebook-post-formatter': ToolFacebookFormatter,
  'social-media-link-generator': ToolLinkGenerator,
  'social-media-campaign-planner': ToolCampaignPlanner,
};

interface ToolDetailPageProps {
  tool: ToolDefinition;
}

export const ToolDetailPage: React.FC<ToolDetailPageProps> = ({ tool }) => {
  const { isBookmarked, toggleBookmark } = useAppContext();
  const saved = isBookmarked(tool.slug);
  const primaryCat = getCategoryBySlug(tool.primaryCategory);
  const ActiveToolComponent = TOOL_COMPONENTS[tool.slug];

  const relatedTools = tool.relatedToolSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is ToolDefinition => Boolean(t));

  const relatedArticles = tool.relatedArticleSlugs
    .map((s) => getArticleBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    ...(primaryCat ? [{ name: primaryCat.name, path: `/category/${primaryCat.slug}` }] : []),
    { name: tool.name, path: `/${tool.slug}` },
  ];

  return (
    <>
      <SeoHead
        title={tool.metaTitle}
        description={tool.metaDescription}
        canonicalPath={`/${tool.slug}`}
        schemas={[
          buildBreadcrumbSchema(breadcrumbs),
          buildSoftwareAppSchema(
            tool.name,
            tool.metaDescription,
            `/${tool.slug}`,
            primaryCat?.name || 'Social Media Utilities'
          ),
          buildFaqSchema(tool.faqs),
        ]}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-12">
        {/* 1. Breadcrumb & Tool Header (Exact RajToolBox Tool Page Architecture) */}
        <header className="space-y-5">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500 dark:text-purple-300/75 flex flex-wrap items-center gap-2">
            <Link to="/" className="hover:text-[#6D28D9]">Home</Link>
            <span>/</span>
            {primaryCat && (
              <>
                <Link to={`/category/${primaryCat.slug}`} className="hover:text-[#6D28D9]">
                  {primaryCat.name}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="text-[#24143D] dark:text-white font-semibold">{tool.name}</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-purple-100/80 dark:bg-purple-950 text-[#6D28D9] dark:text-[#EC4899] inline-flex items-center justify-center shrink-0 shadow-xs">
                <ToolIcon name={tool.iconName} className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs font-extrabold tracking-widest uppercase text-[#EC4899] mb-1">
                  {tool.badgeLabel} · 100% FREE IN-BROWSER
                </p>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-[#24143D] dark:text-white tracking-tight">
                  {tool.name}
                </h1>
                <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-purple-200/80 max-w-3xl leading-relaxed">
                  {tool.description}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => toggleBookmark(tool.slug)}
              className={`self-start inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                saved
                  ? 'bg-pink-50 dark:bg-pink-950/50 border-[#EC4899]/40 text-[#EC4899]'
                  : 'bg-white dark:bg-[#20143B] border-purple-200 dark:border-purple-800 text-[#24143D] dark:text-purple-100 hover:border-[#6D28D9]'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
              <span>{saved ? 'Saved' : 'Save Tool'}</span>
            </button>
          </div>
        </header>

        {/* 2. Main Interactive Tool Workspace */}
        <section
          aria-label={`${tool.name} Workspace`}
          className="bg-white dark:bg-[#20143B] rounded-[24px] border border-purple-100 dark:border-purple-800/60 p-5 sm:p-8 shadow-[0_8px_32px_rgba(109,40,217,0.06)]"
        >
          {ActiveToolComponent && <ActiveToolComponent />}

          <div className="mt-8 pt-4 border-t border-purple-100/80 dark:border-purple-800/50 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-purple-300/75">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Runs privately in your browser — no account sign-in or server file storage.</span>
            </span>
            <span className="font-mono">rajsocialbox.online/{tool.slug}</span>
          </div>
        </section>

        {/* 3. How to Use + Practical Examples */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-[#20143B] rounded-[20px] border border-purple-100 dark:border-purple-800/50 p-6 space-y-4">
            <h2 className="text-xl font-bold text-[#24143D] dark:text-white">
              How to Use {tool.shortTitle}
            </h2>
            <ol className="space-y-3">
              {tool.howToSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-600 dark:text-purple-200/85 leading-relaxed">
                  <span className="w-6 h-6 rounded-lg bg-purple-50 dark:bg-purple-950 text-[#6D28D9] dark:text-[#EC4899] font-mono text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-white dark:bg-[#20143B] rounded-[20px] border border-purple-100 dark:border-purple-800/50 p-6 space-y-4">
            <h2 className="text-xl font-bold text-[#24143D] dark:text-white">
              Practical Examples
            </h2>
            <div className="space-y-4">
              {tool.examples.map((ex) => (
                <div
                  key={ex.title}
                  className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-xl border border-purple-100 dark:border-purple-800/60 p-4 space-y-1.5"
                >
                  <p className="text-sm font-bold text-[#24143D] dark:text-white flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0891B2] dark:text-[#06B6D4] shrink-0" />
                    <span>{ex.title}</span>
                  </p>
                  <p className="text-xs text-slate-500 dark:text-purple-300/80">
                    <strong>Input:</strong> {ex.inputSummary}
                  </p>
                  <p className="text-xs text-[#24143D] dark:text-purple-100">
                    <strong>Output:</strong> {ex.outputSummary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Optional Reference Table */}
        {tool.referenceRows && tool.referenceColumns && (
          <section className="bg-white dark:bg-[#20143B] rounded-[20px] border border-purple-100 dark:border-purple-800/50 p-6 space-y-4">
            <h2 className="text-xl font-bold text-[#24143D] dark:text-white">
              {tool.referenceTitle || 'Platform Reference Guide'}
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-purple-100 dark:border-purple-800 text-xs uppercase tracking-wider text-slate-500 dark:text-purple-300">
                    {tool.referenceColumns.map((col) => (
                      <th key={col} className="py-3 pr-4 font-bold">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-purple-50 dark:divide-purple-900/50">
                  {tool.referenceRows.map((row) => (
                    <tr key={row.label}>
                      <td className="py-3 pr-4 font-semibold text-[#24143D] dark:text-white">{row.label}</td>
                      <td className="py-3 pr-4 font-mono text-xs sm:text-sm text-[#6D28D9] dark:text-[#06B6D4] tabular-nums">
                        {row.value}
                      </td>
                      <td className="py-3 text-slate-600 dark:text-purple-200/80">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* 5. Detailed SEO Educational Content */}
        <section className="bg-white dark:bg-[#20143B] rounded-[20px] border border-purple-100 dark:border-purple-800/50 p-6 sm:p-8 space-y-6">
          {tool.seoSections.map((sec) => (
            <div key={sec.heading} className="space-y-3">
              <h2 className="text-xl font-bold text-[#24143D] dark:text-white">{sec.heading}</h2>
              {sec.paragraphs.map((para, i) => (
                <p key={i} className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-purple-200/85">
                  {para}
                </p>
              ))}
            </div>
          ))}

          {relatedArticles.length > 0 && (
            <div className="pt-5 border-t border-purple-100 dark:border-purple-800/50">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#EC4899] mb-3">
                Related Creator Guides
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {relatedArticles.map((art) => (
                  <Link
                    key={art.slug}
                    to={`/articles/${art.slug}`}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-100 dark:border-purple-800/60 hover:border-[#6D28D9] transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <BookOpen className="w-4 h-4 text-[#6D28D9] dark:text-[#06B6D4] shrink-0" />
                      <span className="text-sm font-semibold text-[#24143D] dark:text-white truncate">
                        {art.title}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#EC4899] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Native Banner well below the interactive workspace and educational guide */}
        <AdsterraNativeBanner key={`${tool.slug}-native`} />

        {/* 6. Tool FAQs */}
        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-[#24143D] dark:text-white">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={tool.faqs} />
        </section>

        {/* 7. Related Tools */}
        {relatedTools.length > 0 && (
          <section className="space-y-5 pt-4 border-t border-purple-100 dark:border-purple-900/50">
            <h2 className="text-2xl font-extrabold text-[#24143D] dark:text-white">
              Related Social Media Tools
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedTools.map((rel) => (
                <ToolCard key={rel.slug} tool={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
};
