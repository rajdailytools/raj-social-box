import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { getToolsByCategory } from '../data/tools';
import { ToolIcon } from '../components/ToolIcon';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';

export const CategoriesPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Social Media Tool Categories – RajSocialBox"
        description={`Explore all ${CATEGORIES.length} social media tool categories on RajSocialBox across Instagram, YouTube, Facebook, TikTok, LinkedIn, Pinterest, Analytics, and Planning.`}
        canonicalPath="/categories"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Categories', path: '/categories' },
          ]),
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500 dark:text-purple-300/75 mb-5 flex items-center gap-2">
          <Link to="/" className="hover:text-[#6D28D9]">Home</Link>
          <span>/</span>
          <span className="text-[#24143D] dark:text-white font-semibold">Categories</span>
        </nav>

        <div className="max-w-3xl mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#24143D] dark:text-white tracking-tight">
            Social Media Tool Categories
          </h1>
          <p className="mt-2.5 text-base text-slate-600 dark:text-purple-200/80">
            Every creator workflow organized into {CATEGORIES.length} focused collections across platforms and marketing stages.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CATEGORIES.map((cat) => {
            const tools = getToolsByCategory(cat.slug);
            return (
              <div
                key={cat.slug}
                className="bg-white dark:bg-[#20143B] rounded-[20px] border border-purple-100 dark:border-purple-800/50 p-6 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-950/70 text-[#6D28D9] dark:text-[#EC4899] inline-flex items-center justify-center shrink-0">
                      <ToolIcon name={cat.iconName} className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-semibold text-slate-500 dark:text-purple-300/75 tabular-nums">
                      {tools.length} {tools.length === 1 ? 'tool' : 'tools'}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-[#24143D] dark:text-white mb-2">
                    <Link to={`/category/${cat.slug}`} className="hover:text-[#6D28D9] dark:hover:text-[#EC4899]">
                      {cat.name}
                    </Link>
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-purple-200/75 leading-relaxed mb-5">
                    {cat.description}
                  </p>

                  <div className="space-y-1.5 mb-5">
                    {tools.map((tool) => (
                      <Link
                        key={tool.slug}
                        to={`/${tool.slug}`}
                        className="flex items-center justify-between text-sm font-medium text-[#24143D]/85 dark:text-purple-100 hover:text-[#6D28D9] dark:hover:text-[#EC4899] py-1"
                      >
                        <span>{tool.name}</span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-70" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-purple-100/80 dark:border-purple-800/50">
                  <Link
                    to={`/category/${cat.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6D28D9] dark:text-[#EC4899] hover:underline"
                  >
                    <span>Open {cat.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};
