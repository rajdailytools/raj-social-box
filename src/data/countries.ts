export type CountrySlug =
  | 'india'
  | 'usa'
  | 'uk'
  | 'canada'
  | 'australia'
  | 'germany'
  | 'france'
  | 'uae'
  | 'singapore'
  | 'japan';

export interface CountryDefinition {
  slug: CountrySlug;
  code: string;
  name: string;
  shortName: string;
  flag: string;
  language: string;
  locale: string;
  currencyCode: string;
  currencySymbol: string;
  usdToLocalRate: number;
  timeZone: string;
  timeZoneLabel: string;
  dateFormatExample: string;
  regionLabel: string;
  description: string;
  localizationNote: string;
  seoTitle: string;
  seoDescription: string;
}

/**
 * Reference exchange rates used strictly for rough local-currency display
 * inside the YouTube Revenue Estimator (labeled clearly as approximate estimates).
 */
export const COUNTRIES: CountryDefinition[] = [
  {
    slug: 'india',
    code: 'IN',
    name: 'India',
    shortName: 'India',
    flag: '🇮🇳',
    language: 'English (India)',
    locale: 'en-IN',
    currencyCode: 'INR',
    currencySymbol: '₹',
    usdToLocalRate: 84,
    timeZone: 'Asia/Kolkata',
    timeZoneLabel: 'IST (UTC+05:30)',
    dateFormatExample: 'DD/MM/YYYY',
    regionLabel: 'South Asia',
    description:
      'Use free browser-based social media tools localized with INR currency formatting, IST timezone planning, and Indian English number formatting for creators and businesses.',
    localizationNote:
      'All core social media tools work identically worldwide. Selecting India applies en-IN number formatting (lakhs/crores), IST (UTC+05:30) timezone conversion, and approximate INR currency display in estimators.',
    seoTitle: 'Social Media Tools for India – Free Creator Utilities (IST & INR) | RajSocialBox',
    seoDescription:
      'Explore 30 free social media tools for Indian creators, marketers, and brands with IST timezone planning, INR estimates, and Instagram, YouTube & Facebook utilities.',
  },
  {
    slug: 'usa',
    code: 'US',
    name: 'United States',
    shortName: 'USA',
    flag: '🇺🇸',
    language: 'English (US)',
    locale: 'en-US',
    currencyCode: 'USD',
    currencySymbol: '$',
    usdToLocalRate: 1,
    timeZone: 'America/New_York',
    timeZoneLabel: 'EST/EDT (UTC−5/−4)',
    dateFormatExample: 'MM/DD/YYYY',
    regionLabel: 'North America',
    description:
      'Free browser-based social media tools with US English formatting, USD currency estimators, and Eastern Time scheduling conversions for creators and agencies.',
    localizationNote:
      'All core social media tools work identically worldwide. Selecting United States applies en-US formatting, America/New_York timezone planning, and USD currency defaults.',
    seoTitle: 'Social Media Tools for USA – Free Creator Utilities (USD & EST) | RajSocialBox',
    seoDescription:
      'Access 30 free browser-based social media tools for US creators and agencies including caption generators, YouTube SEO tools, and USD revenue estimators.',
  },
  {
    slug: 'uk',
    code: 'GB',
    name: 'United Kingdom',
    shortName: 'UK',
    flag: '🇬🇧',
    language: 'English (UK)',
    locale: 'en-GB',
    currencyCode: 'GBP',
    currencySymbol: '£',
    usdToLocalRate: 0.79,
    timeZone: 'Europe/London',
    timeZoneLabel: 'GMT/BST (UTC+0/+1)',
    dateFormatExample: 'DD/MM/YYYY',
    regionLabel: 'Europe',
    description:
      'Browser-based creator utilities formatted with UK English dates, GBP estimates, and London GMT/BST timezone planning across major social platforms.',
    localizationNote:
      'All core social media tools work identically worldwide. Selecting United Kingdom applies en-GB formatting, Europe/London timezone planning, and approximate GBP currency display.',
    seoTitle: 'Social Media Tools for UK – Free Creator Utilities (GBP & GMT) | RajSocialBox',
    seoDescription:
      'Free social media tools for UK creators and small businesses with GMT/BST scheduling conversion, GBP estimates, and Instagram, TikTok & YouTube utilities.',
  },
  {
    slug: 'canada',
    code: 'CA',
    name: 'Canada',
    shortName: 'Canada',
    flag: '🇨🇦',
    language: 'English (Canada)',
    locale: 'en-CA',
    currencyCode: 'CAD',
    currencySymbol: 'C$',
    usdToLocalRate: 1.38,
    timeZone: 'America/Toronto',
    timeZoneLabel: 'EST/EDT (UTC−5/−4)',
    dateFormatExample: 'YYYY-MM-DD',
    regionLabel: 'North America',
    description:
      'Plan content calendars, write captions, calculate engagement, and estimate revenue with Canadian locale formatting, CAD display, and Toronto timezone support.',
    localizationNote:
      'All core social media tools work identically worldwide. Selecting Canada applies en-CA formatting, America/Toronto timezone planning, and approximate CAD currency display.',
    seoTitle: 'Social Media Tools for Canada – Free Creator Utilities (CAD & EST) | RajSocialBox',
    seoDescription:
      'Explore 30 free social media tools for Canadian creators with CAD currency estimates, Toronto timezone planning, and browser-local privacy.',
  },
  {
    slug: 'australia',
    code: 'AU',
    name: 'Australia',
    shortName: 'Australia',
    flag: '🇦🇺',
    language: 'English (Australia)',
    locale: 'en-AU',
    currencyCode: 'AUD',
    currencySymbol: 'A$',
    usdToLocalRate: 1.54,
    timeZone: 'Australia/Sydney',
    timeZoneLabel: 'AEST/AEDT (UTC+10/+11)',
    dateFormatExample: 'DD/MM/YYYY',
    regionLabel: 'Oceania',
    description:
      'Create, schedule, and analyze social media posts with Australian date formatting, AUD estimator display, and Sydney AEST/AEDT timezone conversion.',
    localizationNote:
      'All core social media tools work identically worldwide. Selecting Australia applies en-AU formatting, Australia/Sydney timezone planning, and approximate AUD currency display.',
    seoTitle: 'Social Media Tools for Australia – Free Creator Utilities (AUD & AEST) | RajSocialBox',
    seoDescription:
      'Free browser-based social media tools for Australian creators and marketers with AEST/AEDT scheduling conversion and AUD estimator formatting.',
  },
  {
    slug: 'germany',
    code: 'DE',
    name: 'Germany',
    shortName: 'Germany',
    flag: '🇩🇪',
    language: 'German / English',
    locale: 'de-DE',
    currencyCode: 'EUR',
    currencySymbol: '€',
    usdToLocalRate: 0.92,
    timeZone: 'Europe/Berlin',
    timeZoneLabel: 'CET/CEST (UTC+1/+2)',
    dateFormatExample: 'DD.MM.YYYY',
    regionLabel: 'Europe',
    description:
      'Privacy-focused browser social media tools featuring German locale formatting, EUR currency estimates, and Berlin CET/CEST timezone planning.',
    localizationNote:
      'All core social media tools work identically worldwide. Selecting Germany applies de-DE number/date formatting, Europe/Berlin timezone conversion, and approximate EUR currency display.',
    seoTitle: 'Social Media Tools for Germany – Free Creator Utilities (EUR & CET) | RajSocialBox',
    seoDescription:
      'Privacy-first browser social media tools for creators and teams in Germany with CET/CEST timezone planning and EUR currency formatting.',
  },
  {
    slug: 'france',
    code: 'FR',
    name: 'France',
    shortName: 'France',
    flag: '🇫🇷',
    language: 'French / English',
    locale: 'fr-FR',
    currencyCode: 'EUR',
    currencySymbol: '€',
    usdToLocalRate: 0.92,
    timeZone: 'Europe/Paris',
    timeZoneLabel: 'CET/CEST (UTC+1/+2)',
    dateFormatExample: 'DD/MM/YYYY',
    regionLabel: 'Europe',
    description:
      'Free social media generators, planners, and calculators with French locale formatting, EUR estimator display, and Paris CET/CEST timezone support.',
    localizationNote:
      'All core social media tools work identically worldwide. Selecting France applies fr-FR number formatting, Europe/Paris timezone conversion, and approximate EUR currency display.',
    seoTitle: 'Social Media Tools for France – Free Creator Utilities (EUR & CET) | RajSocialBox',
    seoDescription:
      'Access 30 free social media tools for creators in France with Paris CET/CEST scheduling conversion, EUR formatting, and local browser privacy.',
  },
  {
    slug: 'uae',
    code: 'AE',
    name: 'United Arab Emirates',
    shortName: 'UAE',
    flag: '🇦🇪',
    language: 'English / Arabic',
    locale: 'en-AE',
    currencyCode: 'AED',
    currencySymbol: 'AED ',
    usdToLocalRate: 3.67,
    timeZone: 'Asia/Dubai',
    timeZoneLabel: 'GST (UTC+04:00)',
    dateFormatExample: 'DD/MM/YYYY',
    regionLabel: 'Middle East',
    description:
      'Creator and brand marketing utilities localized with UAE Gulf Standard Time (GST) planning, AED currency estimates, and clean browser-local exports.',
    localizationNote:
      'All core social media tools work identically worldwide. Selecting UAE applies en-AE formatting, Asia/Dubai GST (UTC+04:00) timezone planning, and approximate AED currency display.',
    seoTitle: 'Social Media Tools for UAE – Free Creator Utilities (AED & GST) | RajSocialBox',
    seoDescription:
      'Explore 30 free social media tools for UAE creators, influencers, and agencies with Dubai GST timezone conversion and AED estimator display.',
  },
  {
    slug: 'singapore',
    code: 'SG',
    name: 'Singapore',
    shortName: 'Singapore',
    flag: '🇸🇬',
    language: 'English (Singapore)',
    locale: 'en-SG',
    currencyCode: 'SGD',
    currencySymbol: 'S$',
    usdToLocalRate: 1.34,
    timeZone: 'Asia/Singapore',
    timeZoneLabel: 'SGT (UTC+08:00)',
    dateFormatExample: 'DD/MM/YYYY',
    regionLabel: 'Southeast Asia',
    description:
      'Fast browser-based social media tools with Singapore locale formatting, SGD currency display, and SGT (UTC+08:00) cross-border timezone planning.',
    localizationNote:
      'All core social media tools work identically worldwide. Selecting Singapore applies en-SG formatting, Asia/Singapore SGT (UTC+08:00) timezone planning, and approximate SGD currency display.',
    seoTitle: 'Social Media Tools for Singapore – Free Creator Utilities (SGD & SGT) | RajSocialBox',
    seoDescription:
      'Free social media utilities for creators and marketers in Singapore featuring SGT timezone planning, SGD estimates, and multi-platform generators.',
  },
  {
    slug: 'japan',
    code: 'JP',
    name: 'Japan',
    shortName: 'Japan',
    flag: '🇯🇵',
    language: 'Japanese / English',
    locale: 'ja-JP',
    currencyCode: 'JPY',
    currencySymbol: '¥',
    usdToLocalRate: 152,
    timeZone: 'Asia/Tokyo',
    timeZoneLabel: 'JST (UTC+09:00)',
    dateFormatExample: 'YYYY/MM/DD',
    regionLabel: 'East Asia',
    description:
      'Clean social media utilities supporting Japan Standard Time (JST) scheduling conversion, JPY estimator display, and Japanese/UTF-16 character checks.',
    localizationNote:
      'All core social media tools work identically worldwide. Selecting Japan applies ja-JP number formatting, Asia/Tokyo JST (UTC+09:00) timezone planning, and approximate JPY currency display.',
    seoTitle: 'Social Media Tools for Japan – Free Creator Utilities (JPY & JST) | RajSocialBox',
    seoDescription:
      'Free browser-based social media tools for creators in Japan with JST timezone conversion, JPY estimates, and accurate character counting.',
  },
];

export const ALL_COUNTRY_SLUGS: CountrySlug[] = COUNTRIES.map((c) => c.slug);

export function getCountryBySlug(slug: string): CountryDefinition | undefined {
  return COUNTRIES.find((c) => c.slug === slug.toLowerCase());
}

export function formatNumberForCountry(value: number, country?: CountryDefinition | null): string {
  const locale = country?.locale || 'en-US';
  try {
    return new Intl.NumberFormat(locale).format(value);
  } catch {
    return value.toLocaleString('en-US');
  }
}

export function formatCurrencyFromUsd(
  usdAmount: number,
  country?: CountryDefinition | null
): string {
  const target = country || getCountryBySlug('usa')!;
  const converted = usdAmount * target.usdToLocalRate;
  try {
    return new Intl.NumberFormat(target.locale, {
      style: 'currency',
      currency: target.currencyCode,
      maximumFractionDigits: target.currencyCode === 'JPY' ? 0 : 2,
    }).format(converted);
  } catch {
    return `${target.currencySymbol}${converted.toFixed(target.currencyCode === 'JPY' ? 0 : 2)}`;
  }
}

export function getCurrentLocalTimeLabel(country: CountryDefinition): string {
  try {
    return new Intl.DateTimeFormat(country.locale, {
      timeZone: country.timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: country.locale === 'en-US' || country.locale === 'en-IN',
    }).format(new Date());
  } catch {
    return country.timeZoneLabel;
  }
}
