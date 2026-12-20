import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, BookOpen, CheckCircle2, ShieldCheck } from 'lucide-react';
import { ToolDefinition, getToolBySlug } from '../data/tools';
import { getCategoryBySlug } from '../data/categories';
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
import { ToolYoutubeChannelNameGenerator } from '../components/tools/ToolYoutubeChannelNameGenerator';
import { ToolYoutubeWatchTimeCalculator } from '../components/tools/ToolYoutubeWatchTimeCalculator';
import { ToolYoutubeRevenueEstimator } from '../components/tools/ToolYoutubeRevenueEstimator';
import { ToolInstagramReelIdeaGenerator } from '../components/tools/ToolInstagramReelIdeaGenerator';
import { ToolFacebookEngagementCalculator } from '../components/tools/ToolFacebookEngagementCalculator';
import { ToolTiktokCaptionGenerator } from '../components/tools/ToolTiktokCaptionGenerator';
import { ToolTiktokUsernameGenerator } from '../components/tools/ToolTiktokUsernameGenerator';
import { ToolTiktokEngagementCalculator } from '../components/tools/ToolTiktokEngagementCalculator';
import { ToolLinkedinHeadlineGenerator } from '../components/tools/ToolLinkedinHeadlineGenerator';
import { ToolLinkedinPostGenerator } from '../components/tools/ToolLinkedinPostGenerator';
import { ToolPinterestPinGenerator } from '../components/tools/ToolPinterestPinGenerator';
import { ToolPostingTimePlanner } from '../components/tools/ToolPostingTimePlanner';
import { ToolInfluencerRateEstimator } from '../components/tools/ToolInfluencerRateEstimator';
import { ToolSocialMediaRoiCalculator } from '../components/tools/ToolSocialMediaRoiCalculator';
import { ToolVideoAspectRatioCalculator } from '../components/tools/ToolVideoAspectRatioCalculator';
import { ToolContentChecklist } from '../components/tools/ToolContentChecklist';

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
  'youtube-channel-name-generator': ToolYoutubeChannelNameGenerator,
  'youtube-watch-time-calculator': ToolYoutubeWatchTimeCalculator,
  'youtube-revenue-estimator': ToolYoutubeRevenueEstimator,
  'instagram-reel-idea-generator': ToolInstagramReelIdeaGenerator,
  'facebook-engagement-calculator': ToolFacebookEngagementCalculator,
  'tiktok-caption-generator': ToolTiktokCaptionGenerator,
  'tiktok-username-generator': ToolTiktokUsernameGenerator,
  'tiktok-engagement-calculator': ToolTiktokEngagementCalculator,
  'linkedin-headline-generator': ToolLinkedinHeadlineGenerator,
  'linkedin-post-generator': ToolLinkedinPostGenerator,
  'pinterest-pin-generator': ToolPinterestPinGenerator,
  'social-media-posting-time-planner': ToolPostingTimePlanner,
  'influencer-rate-estimator': ToolInfluencerRateEstimator,
  'social-media-roi-calculator': ToolSocialMediaRoiCalculator,
  'video-aspect-ratio-calculator': ToolVideoAspectRatioCalculator,
  'social-media-content-checklist': ToolContentChecklist,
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
        {/* 1. Breadcrumb & Tool Header */}
        <header className="space-y-5">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-medium text-slate-500 dark:text-[#AAB4C5] flex flex-wrap items-center gap-2"
          >
            <Link to="/" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF]">
              Home
            </Link>
            <span>/</span>
            {primaryCat && (
              <>
                <Link
                  to={`/category/${primaryCat.slug}`}
                  className="hover:text-[#FF1744] dark:hover:text-[#00E5FF]"
                >
                  {primaryCat.name}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="text-[#0F172A] dark:text-white font-semibold">{tool.name}</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div
                className="w-14 h-14 rounded-2xl inline-flex items-center justify-center shrink-0 border"
                style={{
                  background: primaryCat ? `${primaryCat.accentHex}1F` : 'rgba(255,23,68,0.14)',
                  borderColor: primaryCat ? `${primaryCat.accentHex}55` : 'rgba(255,23,68,0.45)',
                  color: primaryCat?.accentHex || '#FF1744',
                }}
              >
                <ToolIcon name={tool.iconName} className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs font-extrabold tracking-widest uppercase text-[#FF1744] dark:text-[#00E5FF] mb-1">
                  {tool.badgeLabel} · 100% FREE IN-BROWSER
                </p>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
                  {tool.name}
                </h1>
                <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-[#AAB4C5] max-w-3xl leading-relaxed">
                  {tool.description}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => toggleBookmark(tool.slug)}
              className={`self-start inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                saved
                  ? 'bg-[#FF1744]/15 border-[#FF1744]/50 text-[#FF1744]'
                  : 'rsb-glass text-[#0F172A] dark:text-slate-100 hover:border-[#00E5FF]'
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
          className="rsb-glass rounded-[24px] p-5 sm:p-8"
        >
          {ActiveToolComponent && <ActiveToolComponent />}

          <div className="mt-8 pt-4 border-t border-slate-200/70 dark:border-[#1E2E4A]/70 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-[#AAB4C5]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#00E6A8]" />
              <span>Runs privately in your browser — no account sign-in or server file storage.</span>
            </span>
            <span className="font-mono">rajsocialbox.online/{tool.slug}</span>
          </div>
        </section>

        {/* 3. How to Use + Practical Examples */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rsb-glass rounded-[20px] p-6 space-y-4">
            <h2 className="text-xl font-bold text-[#0F172A] dark:text-white">
              How to Use {tool.shortTitle}
            </h2>
            <ol className="space-y-3">
              {tool.howToSteps.map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                >
                  <span className="w-6 h-6 rounded-lg bg-[#FF1744]/10 dark:bg-[#00E5FF]/15 text-[#FF1744] dark:text-[#00E5FF] font-mono text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rsb-glass rounded-[20px] p-6 space-y-4">
            <h2 className="text-xl font-bold text-[#0F172A] dark:text-white">Practical Examples</h2>
            <div className="space-y-4">
              {tool.examples.map((ex) => (
                <div
                  key={ex.title}
                  className="bg-slate-50 dark:bg-[#05070D]/80 rounded-xl border border-slate-200 dark:border-[#1E2E4A] p-4 space-y-1.5"
                >
                  <p className="text-sm font-bold text-[#0F172A] dark:text-white flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#00E5FF] shrink-0" />
                    <span>{ex.title}</span>
                  </p>
                  <p className="text-xs text-slate-500 dark:text-[#AAB4C5]">
                    <strong>Input:</strong> {ex.inputSummary}
                  </p>
                  <p className="text-xs text-[#0F172A] dark:text-slate-200">
                    <strong>Output:</strong> {ex.outputSummary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Optional Reference Table */}
        {tool.referenceRows && tool.referenceColumns && (
          <section className="rsb-glass rounded-[20px] p-6 space-y-4">
            <h2 className="text-xl font-bold text-[#0F172A] dark:text-white">
              {tool.referenceTitle || 'Platform Reference Guide'}
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-[#1E2E4A] text-xs uppercase tracking-wider text-slate-500 dark:text-[#AAB4C5]">
                    {tool.referenceColumns.map((col) => (
                      <th key={col} className="py-3 pr-4 font-bold">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#1E2E4A]/50">
                  {tool.referenceRows.map((row) => (
                    <tr key={row.label}>
                      <td className="py-3 pr-4 font-semibold text-[#0F172A] dark:text-white">
                        {row.label}
                      </td>
                      <td className="py-3 pr-4 font-mono text-xs sm:text-sm text-[#FF1744] dark:text-[#00E5FF] tabular-nums">
                        {row.value}
                      </td>
                      <td className="py-3 text-slate-600 dark:text-[#AAB4C5]">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* 5. Detailed SEO Educational Content */}
        <section className="rsb-glass rounded-[20px] p-6 sm:p-8 space-y-6">
          {tool.seoSections.map((sec) => (
            <div key={sec.heading} className="space-y-3">
              <h2 className="text-xl font-bold text-[#0F172A] dark:text-white">{sec.heading}</h2>
              {sec.paragraphs.map((para, i) => (
                <p
                  key={i}
                  className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300"
                >
                  {para}
                </p>
              ))}
            </div>
          ))}

          {tool.externalGuideUrl && (
            <div className="pt-5 border-t border-slate-200/70 dark:border-[#1E2E4A]/70">
              <a
                href={tool.externalGuideUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] hover:border-[#00E5FF] text-sm font-bold text-[#168BFF] dark:text-[#00E5FF] transition-colors"
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>Learn how to use this social media tool</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          )}
        </section>

        {/* Native Banner below the interactive workspace and educational guide */}
        <AdsterraNativeBanner key={`${tool.slug}-native`} />

        {/* 6. Tool FAQs */}
        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-[#0F172A] dark:text-white">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={tool.faqs} />
        </section>

        {/* 7. Related Tools */}
        {relatedTools.length > 0 && (
          <section className="space-y-5 pt-4 border-t border-slate-200/70 dark:border-[#1E2E4A]/70">
            <h2 className="text-2xl font-extrabold text-[#0F172A] dark:text-white">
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
