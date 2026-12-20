import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Trash2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { TOOLS } from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';

export const SavedToolsPage: React.FC = () => {
  const { bookmarks, toggleBookmark } = useAppContext();
  const savedTools = TOOLS.filter((t) => bookmarks.includes(t.slug));

  const clearAll = () => {
    savedTools.forEach((t) => toggleBookmark(t.slug));
  };

  return (
    <>
      <SeoHead
        title="Saved Social Media Tools – RajSocialBox"
        description="Access your bookmarked social media tools, calculators, and generators saved privately in your browser."
        canonicalPath="/saved"
        noindex
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Saved Tools', path: '/saved' },
          ]),
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5">
            <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#4B5B73] dark:text-[#AAB4C5] flex items-center gap-2">
              <Link to="/" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF]">Home</Link>
              <span>/</span>
              <span className="text-[#0F172A] dark:text-white font-semibold">Saved Tools</span>
            </nav>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#FF1744] dark:text-[#00E5FF]">
              Local Browser Library · {savedTools.length} Saved
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
              Your Saved Tools
            </h1>
            <p className="text-sm sm:text-base text-[#4B5B73] dark:text-[#AAB4C5] max-w-2xl">
              Quick access to your bookmarked creator utilities. Saved privately in your browser with no account required.
            </p>
          </div>

          {savedTools.length > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl rsb-glass text-xs font-bold text-[#FF1744] hover:border-[#FF1744] cursor-pointer transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear All Saved</span>
            </button>
          )}
        </header>

        {savedTools.length === 0 ? (
          <div className="rsb-glass rounded-3xl p-10 sm:p-14 text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl brand-gradient-bg rsb-btn-glow text-white inline-flex items-center justify-center mx-auto">
              <Bookmark className="w-7 h-7" />
            </div>
            <h2 className="text-xl font-bold text-[#0F172A] dark:text-white">
              No saved tools yet
            </h2>
            <p className="text-sm text-[#4B5B73] dark:text-[#AAB4C5] max-w-md mx-auto">
              Tap the bookmark icon on any social media tool card or inside a tool page to pin it here for one-tap access.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/tools"
                className="brand-gradient-bg rsb-btn-glow text-white text-sm font-bold px-6 py-3 rounded-2xl inline-flex items-center gap-2"
              >
                <span>Explore All {TOOLS.length} Tools</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/categories"
                className="rsb-glass text-sm font-bold text-[#0F172A] dark:text-white px-6 py-3 rounded-2xl hover:border-[#00E5FF]"
              >
                Browse Categories
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        )}
      </div>
    </>
  );
};
