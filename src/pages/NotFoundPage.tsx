import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { TOOLS } from '../data/tools';
import { SeoHead } from '../components/SeoHead';

export const NotFoundPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Page Not Found (404) – RajSocialBox"
        description={`The page you requested could not be found on RajSocialBox. Explore our ${TOOLS.length} free social media tools.`}
        canonicalPath="/404"
        noindex
      />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl brand-gradient-bg rsb-btn-glow text-white inline-flex items-center justify-center shadow-lg">
          <Compass className="w-8 h-8" />
        </div>
        <p className="font-mono text-sm font-bold uppercase tracking-widest text-[#FF1744] dark:text-[#00E5FF]">
          Error 404
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
          We Could Not Find That Page
        </h1>
        <p className="text-base text-slate-600 dark:text-[#AAB4C5] leading-relaxed">
          The tool URL may have moved or been typed incorrectly. Jump back to the homepage or
          browse all {TOOLS.length} free social media utilities below.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="brand-gradient-bg rsb-btn-glow text-white text-sm font-bold px-6 py-3 rounded-xl inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Homepage</span>
          </Link>
          <Link
            to="/tools"
            className="px-6 py-3 rounded-xl rsb-glass text-sm font-bold text-[#0F172A] dark:text-white hover:border-[#00E5FF]"
          >
            Browse All {TOOLS.length} Tools
          </Link>
        </div>
      </div>
    </>
  );
};
