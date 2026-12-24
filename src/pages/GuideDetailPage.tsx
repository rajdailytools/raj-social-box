import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Calendar, CheckCircle2, Clock, User } from 'lucide-react';
import { getGuideBySlug, GuideDefinition } from '../data/guides';
import { getToolBySlug, ToolDefinition } from '../data/tools';
import { SITE_CONFIG } from '../data/categories';
import { FOUNDER_INFO } from '../data/network';
import { ToolCard } from '../components/ToolCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { SeoHead, buildBreadcrumbSchema, buildFaqSchema } from '../components/SeoHead';
import { AdsterraBanner, AdsterraNativeBanner } from '../components/ads/AdsterraAds';
import { NotFoundPage } from './NotFoundPage';

export const GuideDetailPage: React.FC = () => {
  const { slug = '' } = useParams();
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return <NotFoundPage />;
  }

  const relatedTools = guide.relatedToolSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is ToolDefinition => Boolean(t));

  const relatedGuides = guide.relatedArticleSlugs
    .map((s) => getGuideBySlug(s))
    .filter((g): g is GuideDefinition => Boolean(g));

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.metaDescription,
    datePublished: guide.publishedDate,
    dateModified: guide.publishedDate,
    articleSection: guide.guideCategory,
    author: {
      '@type': 'Person',
      name: FOUNDER_INFO.name,
      url: `${SITE_CONFIG.domain}/about-founder`,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      url: `${SITE_CONFIG.domain}/`,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_CONFIG.domain}/guides/${guide.slug}`,
    },
  };

  return (
    <>
      <SeoHead
        title={guide.seoTitle}
        description={guide.metaDescription}
        canonicalPath={`/guides/${guide.slug}`}
        ogType="article"
        schemas={[
          articleSchema,
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Guides', path: '/guides' },
            { name: guide.title, path: `/guides/${guide.slug}` },
          ]),
          buildFaqSchema(guide.faqs),
        ]}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 xl:flex xl:items-start xl:justify-center xl:gap-8">
        <article className="w-full max-w-4xl mx-auto xl:mx-0 min-w-0 space-y-10">
          <header className="space-y-4">
            <nav
              aria-label="Breadcrumb"
              className="text-xs font-medium text-slate-500 dark:text-[#AAB4C5] flex flex-wrap items-center gap-2"
            >
              <Link to="/" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF]">
                Home
              </Link>
              <span>/</span>
              <Link to="/guides" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF]">
                Guides
              </Link>
              <span>/</span>
              <span className="text-[#0F172A] dark:text-white font-semibold truncate">
                {guide.title}
              </span>
            </nav>

            <p className="text-xs font-extrabold uppercase tracking-widest text-[#FF1744] dark:text-[#00E5FF]">
              {guide.guideCategory}
            </p>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-tight [text-wrap:balance]">
              {guide.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-[#AAB4C5] pt-1">
              <Link
                to="/about-founder"
                className="inline-flex items-center gap-1.5 hover:text-[#00E5FF] transition-colors"
              >
                <User className="w-3.5 h-3.5 text-[#FF1744] dark:text-[#00E5FF]" />
                <span>By {FOUNDER_INFO.name}</span>
              </Link>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#FF1744] dark:text-[#00E5FF]" />
                <span>Updated {guide.publishedDate}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#FF1744] dark:text-[#00E5FF]" />
                <span>{guide.readTime}</span>
              </span>
            </div>
          </header>

          {/* Mobile-only 320x50 Banner below guide header */}
          <div className="md:hidden -mx-4 sm:mx-0">
            <AdsterraBanner key={`${guide.slug}-320x50`} unit="320x50" viewport="mobile" />
          </div>

          <div className="rsb-glass rounded-[24px] p-6 sm:p-9 space-y-8">
            <p className="text-base sm:text-lg leading-relaxed text-[#0F172A] dark:text-slate-100 font-medium">
              {guide.intro}
            </p>

            {guide.sections.map((section, sectionIdx) => (
              <React.Fragment key={section.h2}>
                <section className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
                    {section.h2}
                  </h2>
                  {section.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className="text-[15px] sm:text-base leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                      {p}
                    </p>
                  ))}
                  {section.subSections && (
                    <div className="space-y-4 pt-1">
                      {section.subSections.map((sub) => (
                        <div key={sub.h3} className="space-y-1.5">
                          <h3 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-white">
                            {sub.h3}
                          </h3>
                          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                            {sub.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                {sectionIdx === 0 && guide.sections.length > 1 && (
                  <div className="py-2 -mx-4 sm:mx-0">
                    <AdsterraBanner
                      key={`${guide.slug}-300x250`}
                      unit="300x250"
                      viewport="all"
                    />
                  </div>
                )}
              </React.Fragment>
            ))}

            <section className="rounded-2xl bg-slate-50 dark:bg-[#05070D]/80 border border-slate-200 dark:border-[#00E5FF]/25 p-5 sm:p-6 space-y-2.5">
              <h2 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#0088AA] dark:text-[#00E5FF] shrink-0" />
                <span>{guide.practicalExample.heading}</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-[#AAB4C5]">
                <strong>Scenario:</strong> {guide.practicalExample.scenario}
              </p>
              <p className="text-sm sm:text-[15px] text-[#0F172A] dark:text-slate-100 leading-relaxed">
                {guide.practicalExample.walkthrough}
              </p>
            </section>
          </div>

          <AdsterraNativeBanner key={`${guide.slug}-native`} />

          {relatedTools.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-2xl font-extrabold text-[#0F172A] dark:text-white">
                Try the Related Tools
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {relatedTools.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} />
                ))}
              </div>
            </section>
          )}

          <section className="space-y-4">
            <h2 className="text-2xl font-extrabold text-[#0F172A] dark:text-white">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={guide.faqs} />
          </section>

          {relatedGuides.length > 0 && (
            <section className="pt-6 border-t border-slate-200/70 dark:border-white/10 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xl font-extrabold text-[#0F172A] dark:text-white">
                  Continue Reading
                </h2>
                <Link
                  to="/guides"
                  className="text-xs font-bold text-[#FF1744] dark:text-[#00E5FF] hover:underline"
                >
                  All guides →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedGuides.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/guides/${rel.slug}`}
                    className="rsb-glass rounded-2xl p-5 hover:border-[#00E5FF] transition-colors flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-[#AAB4C5] mb-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-[#FF6B00]" />
                        <span>{rel.guideCategory}</span>
                        <span>·</span>
                        <span>{rel.readTime}</span>
                      </div>
                      <h3 className="text-base font-bold text-[#0F172A] dark:text-white">
                        {rel.title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#FF1744] dark:text-[#00E5FF]">
                      <span>Read guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        <div className="hidden xl:block w-[176px] shrink-0 sticky top-24">
          <AdsterraBanner
            key={`${guide.slug}-160x300`}
            unit="160x300"
            viewport="xl-desktop"
          />
        </div>
      </div>
    </>
  );
};
