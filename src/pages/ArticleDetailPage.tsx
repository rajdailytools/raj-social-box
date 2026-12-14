import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Calendar, CheckCircle2, Clock, User } from 'lucide-react';
import { getArticleBySlug, ArticleDefinition } from '../data/articles';
import { getToolBySlug, ToolDefinition } from '../data/tools';
import { SITE_CONFIG } from '../data/categories';
import { ToolCard } from '../components/ToolCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { SeoHead, buildBreadcrumbSchema, buildFaqSchema } from '../components/SeoHead';
import { AdsterraBanner, AdsterraNativeBanner } from '../components/ads/AdsterraAds';
import { NotFoundPage } from './NotFoundPage';

export const ArticleDetailPage: React.FC = () => {
  const { slug = '' } = useParams();
  const article = getArticleBySlug(slug);

  if (!article) {
    return <NotFoundPage />;
  }

  const relatedTools = article.relatedToolSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is ToolDefinition => Boolean(t));

  const relatedArticles = article.relatedArticleSlugs
    .map((s) => getArticleBySlug(s))
    .filter((a): a is ArticleDefinition => Boolean(a));

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedDate,
    dateModified: article.publishedDate,
    author: {
      '@type': 'Person',
      name: SITE_CONFIG.founder,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      url: `${SITE_CONFIG.domain}/`,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_CONFIG.domain}/articles/${article.slug}`,
    },
  };

  return (
    <>
      <SeoHead
        title={article.seoTitle}
        description={article.metaDescription}
        canonicalPath={`/articles/${article.slug}`}
        ogType="article"
        schemas={[
          articleSchema,
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Creator Guides', path: '/articles' },
            { name: article.title, path: `/articles/${article.slug}` },
          ]),
          buildFaqSchema(article.faqs),
        ]}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 xl:flex xl:items-start xl:justify-center xl:gap-8">
        <article className="w-full max-w-4xl mx-auto xl:mx-0 min-w-0 space-y-10">
          {/* Breadcrumb & Header */}
        <header className="space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500 dark:text-purple-300/75 flex flex-wrap items-center gap-2">
            <Link to="/" className="hover:text-[#6D28D9]">Home</Link>
            <span>/</span>
            <Link to="/articles" className="hover:text-[#6D28D9]">Creator Guides</Link>
            <span>/</span>
            <span className="text-[#24143D] dark:text-white font-semibold truncate">{article.title}</span>
          </nav>

          <p className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899]">
            {article.category}
          </p>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#24143D] dark:text-white tracking-tight leading-tight [text-wrap:balance]">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-purple-300/80 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#6D28D9] dark:text-[#06B6D4]" />
              <span>By {SITE_CONFIG.founder}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#6D28D9] dark:text-[#06B6D4]" />
              <span>Updated {article.publishedDate}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#6D28D9] dark:text-[#06B6D4]" />
              <span>{article.readTime}</span>
            </span>
          </div>
        </header>

        {/* Mobile-only 320x50 Banner below article header */}
        <div className="md:hidden -mx-4 sm:mx-0">
          <AdsterraBanner key={`${article.slug}-320x50`} unit="320x50" viewport="mobile" />
        </div>

        {/* Main Content Body */}
        <div className="bg-white dark:bg-[#20143B] rounded-[24px] border border-purple-100 dark:border-purple-800/60 p-6 sm:p-9 space-y-8 shadow-xs">
          <p className="text-base sm:text-lg leading-relaxed text-[#24143D]/90 dark:text-purple-100 font-medium">
            {article.intro}
          </p>

          {article.sections.map((section, sectionIdx) => (
            <React.Fragment key={section.h2}>
              <section className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#24143D] dark:text-white tracking-tight">
                  {section.h2}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-[15px] sm:text-base leading-relaxed text-slate-600 dark:text-purple-200/85">
                    {p}
                  </p>
                ))}
                {section.subSections && (
                  <div className="space-y-4 pt-1">
                    {section.subSections.map((sub) => (
                      <div key={sub.h3} className="space-y-1.5">
                        <h3 className="text-base sm:text-lg font-bold text-[#24143D] dark:text-white">
                          {sub.h3}
                        </h3>
                        <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-purple-200/80">
                          {sub.body}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Single 300x250 in-article placement after the first meaningful content section */}
              {sectionIdx === 0 && article.sections.length > 1 && (
                <div className="py-2 -mx-4 sm:mx-0">
                  <AdsterraBanner
                    key={`${article.slug}-300x250`}
                    unit="300x250"
                    viewport="all"
                  />
                </div>
              )}
            </React.Fragment>
          ))}

          {/* Practical Example Box */}
          <section className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-200/70 dark:border-purple-800/70 p-5 sm:p-6 space-y-2.5">
            <h2 className="text-base sm:text-lg font-bold text-[#24143D] dark:text-white flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#6D28D9] dark:text-[#06B6D4] shrink-0" />
              <span>{article.practicalExample.heading}</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-purple-300/85">
              <strong>Scenario:</strong> {article.practicalExample.scenario}
            </p>
            <p className="text-sm sm:text-[15px] text-[#24143D] dark:text-purple-100 leading-relaxed">
              {article.practicalExample.walkthrough}
            </p>
          </section>
        </div>

        {/* Native Banner below main article content */}
        <AdsterraNativeBanner key={`${article.slug}-native`} />

        {/* Related Tools */}
        {relatedTools.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-2xl font-extrabold text-[#24143D] dark:text-white">
              Try the Related Tools
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {relatedTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          </section>
        )}

        {/* FAQs */}
        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-[#24143D] dark:text-white">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={article.faqs} />
        </section>

        {/* Internal Links to Related Guides */}
        {relatedArticles.length > 0 && (
          <section className="pt-6 border-t border-purple-100 dark:border-purple-900/50 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xl font-extrabold text-[#24143D] dark:text-white">
                Continue Reading
              </h2>
              <Link to="/articles" className="text-xs font-bold text-[#6D28D9] dark:text-[#EC4899] hover:underline">
                All 30 guides →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/articles/${rel.slug}`}
                  className="bg-white dark:bg-[#20143B] rounded-2xl border border-purple-100 dark:border-purple-800/50 p-5 hover:border-[#6D28D9] transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-purple-300/75 mb-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#EC4899]" />
                      <span>{rel.category}</span>
                      <span>·</span>
                      <span>{rel.readTime}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#24143D] dark:text-white">
                      {rel.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#6D28D9] dark:text-[#EC4899]">
                    <span>Read guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
        </article>

        {/* Optional Desktop Sidebar 160x300 Placement (xl screens only where spacious rail exists) */}
        <div className="hidden xl:block w-[176px] shrink-0 sticky top-24">
          <AdsterraBanner
            key={`${article.slug}-160x300`}
            unit="160x300"
            viewport="xl-desktop"
          />
        </div>
      </div>
    </>
  );
};
