import React, { useEffect } from 'react';
import { SITE_CONFIG } from '../data/categories';
import { FOUNDER_INFO, PARENT_NETWORK } from '../data/network';

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article' | 'profile';
  ogImage?: string;
  schemas?: Record<string, unknown>[];
  noindex?: boolean;
}

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
}

export const SeoHead: React.FC<SeoHeadProps> = ({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  ogImage,
  schemas = [],
  noindex = false,
}) => {
  useEffect(() => {
    const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
    const canonicalUrl = `${SITE_CONFIG.domain}${normalizedPath === '/' ? '/' : normalizedPath}`;

    document.title = title;

    upsertMeta('meta[name="description"]', { name: 'description', content: description });
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: title });
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: description });
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: ogType });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: SITE_CONFIG.brandName });
    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title });
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description });

    if (ogImage) {
      const fullImg = ogImage.startsWith('http') ? ogImage : `${SITE_CONFIG.domain}${ogImage}`;
      upsertMeta('meta[property="og:image"]', { property: 'og:image', content: fullImg });
      upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: fullImg });
    }

    if (noindex) {
      upsertMeta('meta[name="robots"]', { name: 'robots', content: 'noindex, follow' });
    } else {
      const existingRobots = document.head.querySelector('meta[name="robots"]');
      if (existingRobots) existingRobots.remove();
    }

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    document.head.querySelectorAll('script[data-rsb-schema="true"]').forEach((node) => node.remove());

    schemas.forEach((schema) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-rsb-schema', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });

    return () => {
      document.head.querySelectorAll('script[data-rsb-schema="true"]').forEach((node) => node.remove());
    };
  }, [title, description, canonicalPath, ogType, ogImage, noindex, JSON.stringify(schemas)]);

  return null;
};

export function buildPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_CONFIG.domain}/about-founder#person`,
    name: FOUNDER_INFO.name,
    jobTitle: FOUNDER_INFO.role,
    description: FOUNDER_INFO.shortBio,
    email: `mailto:${FOUNDER_INFO.email}`,
    image: `${SITE_CONFIG.domain}${FOUNDER_INFO.photo}`,
    url: `${SITE_CONFIG.domain}/about-founder`,
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: FOUNDER_INFO.education,
    },
    worksFor: {
      '@type': 'Organization',
      name: PARENT_NETWORK.name,
      url: PARENT_NETWORK.url,
    },
    knowsAbout: [
      'Website Development',
      'Digital Utility Platforms',
      'Social Media Tools',
      'Search Engine Optimization',
      'Creator Productivity',
      'Physics',
    ],
  };
}

export function buildProfilePageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: `${FOUNDER_INFO.name} – ${FOUNDER_INFO.role} | ${FOUNDER_INFO.education}`,
    url: `${SITE_CONFIG.domain}/about-founder`,
    description: FOUNDER_INFO.shortBio,
    mainEntity: {
      '@id': `${SITE_CONFIG.domain}/about-founder#person`,
    },
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_CONFIG.brandName,
      url: `${SITE_CONFIG.domain}/`,
    },
  };
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.brandName,
    url: `${SITE_CONFIG.domain}/`,
    email: FOUNDER_INFO.email,
    founder: {
      '@type': 'Person',
      name: FOUNDER_INFO.name,
      url: `${SITE_CONFIG.domain}/about-founder`,
    },
    parentOrganization: {
      '@type': 'Organization',
      name: PARENT_NETWORK.name,
      url: PARENT_NETWORK.url,
    },
    description: SITE_CONFIG.description,
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.brandName,
    url: `${SITE_CONFIG.domain}/`,
    description: SITE_CONFIG.description,
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      url: `${SITE_CONFIG.domain}/`,
    },
    creator: {
      '@type': 'Person',
      name: FOUNDER_INFO.name,
      url: `${SITE_CONFIG.domain}/about-founder`,
    },
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.domain}${item.path === '/' ? '/' : item.path}`,
    })),
  };
}

export function buildSoftwareAppSchema(name: string, description: string, path: string, category: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name,
    description,
    url: `${SITE_CONFIG.domain}${path}`,
    applicationCategory: 'UtilitiesApplication',
    applicationSubCategory: category,
    operatingSystem: 'All',
    browserRequirements: 'Requires JavaScript enabled web browser',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    creator: {
      '@type': 'Person',
      name: FOUNDER_INFO.name,
      url: `${SITE_CONFIG.domain}/about-founder`,
    },
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
