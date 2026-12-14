import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { getToolsByCategory } from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';
import { AdsterraBanner, AdsterraNativeBanner } from '../components/ads/AdsterraAds';
import { NotFoundPage } from './NotFoundPage';

export const CategoryDetailPage: React.FC = () => {
  const { slug = '' } = useParams();
  const category = getCategoryBySlug(slug);

  if (!category) {
    return <NotFoundPage />;
  }

  const tools = getToolsByCategory(category.slug);

  return (
    <>
      <SeoHead
        title={`${category.name} – Free Online Social Media Utilities | RajSocialBox`}
        description={category.description}
        canonicalPath={`/category/${category.slug}`}
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Categories', path: '/categories' },
            { name: category.name, path: `/category/${category.slug}` },
          ]),
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500 dark:text-purple-300/75 mb-5 flex items-center gap-2">
          <Link to="/" className="hover:text-[#6D28D9]">Home</Link>
          <span>/</span>
          <Link to="/categories" className="hover:text-[#6D28D9]">Categories</Link>
          <span>/</span>
          <span className="text-[#24143D] dark:text-white font-semibold">{category.name}</span>
        </nav>

        <div className="flex items-start gap-4 max-w-3xl mb-10">
          <div className="w-14 h-14 rounded-2xl bg-purple-100/80 dark:bg-purple-950 text-[#6D28D9] dark:text-[#EC4899] inline-flex items-center justify-center shrink-0">
            <ToolIcon name={category.iconName} className="w-7 h-7" />
          </div>
          <div>
            <p className="text-xs font-extrabold tracking-widest uppercase text-[#EC4899] mb-1">
              {category.shortLabel} · {tools.length} {tools.length === 1 ? 'TOOL' : 'TOOLS'}
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#24143D] dark:text-white tracking-tight">
              {category.name}
            </h1>
            <p className="mt-2.5 text-base text-slate-600 dark:text-purple-200/80 leading-relaxed">
              {category.description}
            </p>
          </div>
        </div>

        {/* Mobile-only 320x50 Banner below category intro */}
        <div className="md:hidden mb-8 -mx-4 sm:mx-0">
          <AdsterraBanner key={`${category.slug}-320x50`} unit="320x50" viewport="mobile" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>

        {/* Native Banner below category tool listing */}
        <div className="mb-12">
          <AdsterraNativeBanner key={`${category.slug}-native`} />
        </div>

        <div className="pt-10 border-t border-purple-100 dark:border-purple-900/50">
          <h2 className="text-lg font-bold text-[#24143D] dark:text-white mb-4">
            Explore Other Categories
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {CATEGORIES.filter((c) => c.slug !== category.slug).map((c) => (
              <Link
                key={c.slug}
                to={`/category/${c.slug}`}
                className="px-4 py-2 rounded-xl bg-white dark:bg-[#20143B] border border-purple-100 dark:border-purple-800/60 text-sm font-semibold text-[#24143D]/85 dark:text-purple-100 hover:border-[#6D28D9] hover:text-[#6D28D9] transition-colors"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
