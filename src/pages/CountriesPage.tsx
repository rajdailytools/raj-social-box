import React from 'react';
import { Link } from 'react-router-dom';
import { CountrySection } from '../components/CountrySection';
import { SeoHead, buildBreadcrumbSchema } from '../components/SeoHead';

export const CountriesPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="International Social Media Tools by Country (10 Markets) | RajSocialBox"
        description="Choose from 10 supported countries—India, USA, UK, Canada, Australia, Germany, France, UAE, Singapore, and Japan—for localized formatting, timezones, and currency display."
        canonicalPath="/countries"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Countries', path: '/countries' },
          ]),
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 md:pt-12">
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#4B5B73] dark:text-[#AAB4C5] flex items-center gap-2">
          <Link to="/" className="hover:text-[#FF1744] dark:hover:text-[#00E5FF]">Home</Link>
          <span>/</span>
          <span className="text-[#0F172A] dark:text-white font-semibold">Countries</span>
        </nav>
      </div>

      <CountrySection />
    </>
  );
};
