import { ALL_COUNTRY_SLUGS, CountrySlug } from './countries';

export type SocialPlatform =
  | 'Instagram'
  | 'YouTube'
  | 'Facebook'
  | 'TikTok'
  | 'X / Twitter'
  | 'LinkedIn'
  | 'Pinterest'
  | 'Snapchat'
  | 'WhatsApp'
  | 'Threads';

export type ToolFilterCategory =
  | 'Bio Tools'
  | 'Caption Tools'
  | 'Hashtag Tools'
  | 'Username Tools'
  | 'Content Idea Generators'
  | 'Content Calendar Tools'
  | 'Image and Design Utilities'
  | 'Engagement Calculators'
  | 'Growth Calculators'
  | 'YouTube SEO Tools'
  | 'Post Formatting Tools'
  | 'Campaign Planning Tools'
  | 'Social Media Analytics';

export type ToolType =
  | 'Generators'
  | 'Calculators'
  | 'Analyzers'
  | 'Planners'
  | 'Converters'
  | 'Checkers'
  | 'Formatters';

export type ContentType =
  | 'Reels'
  | 'Shorts'
  | 'Posts'
  | 'Stories'
  | 'Videos'
  | 'Captions'
  | 'Hashtags'
  | 'Profiles'
  | 'Campaigns';

export type ToolStatus = 'published' | 'draft';

export const SOCIAL_PLATFORMS: SocialPlatform[] = [
  'Instagram',
  'YouTube',
  'Facebook',
  'TikTok',
  'X / Twitter',
  'LinkedIn',
  'Pinterest',
  'Snapchat',
  'WhatsApp',
  'Threads',
];

export const TOOL_FILTER_CATEGORIES: ToolFilterCategory[] = [
  'Bio Tools',
  'Caption Tools',
  'Hashtag Tools',
  'Username Tools',
  'Content Idea Generators',
  'Content Calendar Tools',
  'Image and Design Utilities',
  'Engagement Calculators',
  'Growth Calculators',
  'YouTube SEO Tools',
  'Post Formatting Tools',
  'Campaign Planning Tools',
  'Social Media Analytics',
];

export const TOOL_TYPES: ToolType[] = [
  'Generators',
  'Calculators',
  'Analyzers',
  'Planners',
  'Converters',
  'Checkers',
  'Formatters',
];

export const CONTENT_TYPES: ContentType[] = [
  'Reels',
  'Shorts',
  'Posts',
  'Stories',
  'Videos',
  'Captions',
  'Hashtags',
  'Profiles',
  'Campaigns',
];

export interface ToolTaxonomyMeta {
  status: ToolStatus;
  platforms: SocialPlatform[];
  filterCategories: ToolFilterCategory[];
  toolType: ToolType;
  contentTypes: ContentType[];
  countries: CountrySlug[];
  keywords: string[];
  /**
   * Optional verified link to a matching guide on RajSocialBox.info.
   * Leave undefined unless a real live matching page exists.
   */
  externalGuideUrl?: string;
}

export const EXISTING_TOOL_TAXONOMY: Record<string, ToolTaxonomyMeta> = {
  'social-media-bio-generator': {
    status: 'published',
    platforms: ['Instagram', 'X / Twitter', 'LinkedIn', 'TikTok', 'Facebook', 'YouTube', 'Threads', 'Snapchat'],
    filterCategories: ['Bio Tools'],
    toolType: 'Generators',
    contentTypes: ['Profiles'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['bio', 'profile bio', 'about', 'headline', 'instagram bio', 'x bio', 'tiktok bio', 'linkedin bio'],
  },
  'instagram-caption-generator': {
    status: 'published',
    platforms: ['Instagram', 'Threads', 'Facebook'],
    filterCategories: ['Caption Tools'],
    toolType: 'Generators',
    contentTypes: ['Captions', 'Posts', 'Reels'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['caption', 'instagram caption', 'facebook caption', 'hook', 'cta', 'copywriting'],
  },
  'hashtag-generator': {
    status: 'published',
    platforms: ['Instagram', 'TikTok', 'YouTube', 'LinkedIn', 'X / Twitter', 'Facebook', 'Threads'],
    filterCategories: ['Hashtag Tools', 'YouTube SEO Tools'],
    toolType: 'Generators',
    contentTypes: ['Hashtags', 'Reels', 'Shorts', 'Posts', 'Videos'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['hashtag', 'instagram hashtags', 'tiktok hashtags', 'youtube hashtags', 'tags'],
  },
  'instagram-username-generator': {
    status: 'published',
    platforms: ['Instagram', 'Threads'],
    filterCategories: ['Username Tools'],
    toolType: 'Generators',
    contentTypes: ['Profiles'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['username', 'handle', 'instagram username', 'aesthetic handle', 'brand handle'],
  },
  'social-media-post-idea-generator': {
    status: 'published',
    platforms: ['Instagram', 'Facebook', 'LinkedIn', 'X / Twitter', 'YouTube', 'Pinterest', 'TikTok'],
    filterCategories: ['Content Idea Generators'],
    toolType: 'Generators',
    contentTypes: ['Posts', 'Reels', 'Shorts', 'Stories', 'Videos'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['post ideas', 'content ideas', 'brainstorming', 'topics', 'facebook post ideas'],
  },
  'social-media-content-calendar': {
    status: 'published',
    platforms: ['Instagram', 'YouTube', 'Facebook', 'TikTok', 'X / Twitter', 'LinkedIn', 'Pinterest'],
    filterCategories: ['Content Calendar Tools', 'Campaign Planning Tools'],
    toolType: 'Planners',
    contentTypes: ['Posts', 'Reels', 'Shorts', 'Videos', 'Campaigns'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['calendar', 'content calendar', 'schedule', 'monthly planner', 'csv export'],
  },
  'social-media-post-scheduler': {
    status: 'published',
    platforms: ['Instagram', 'YouTube', 'Facebook', 'TikTok', 'X / Twitter', 'LinkedIn', 'Pinterest', 'Threads'],
    filterCategories: ['Content Calendar Tools', 'Campaign Planning Tools'],
    toolType: 'Planners',
    contentTypes: ['Posts', 'Reels', 'Shorts', 'Stories', 'Videos', 'Campaigns'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['scheduler', 'queue', 'drafts', 'ics reminder', 'publish queue'],
  },
  'social-media-image-resizer': {
    status: 'published',
    platforms: ['Instagram', 'YouTube', 'Facebook', 'TikTok', 'X / Twitter', 'LinkedIn', 'Pinterest', 'Snapchat'],
    filterCategories: ['Image and Design Utilities'],
    toolType: 'Converters',
    contentTypes: ['Posts', 'Stories', 'Reels', 'Shorts', 'Videos', 'Profiles'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['resize', 'crop', 'image resizer', 'aspect ratio', '1080x1350', '1280x720', 'canvas'],
  },
  'social-media-character-counter': {
    status: 'published',
    platforms: ['Instagram', 'X / Twitter', 'LinkedIn', 'Facebook', 'YouTube', 'TikTok', 'Pinterest', 'Threads'],
    filterCategories: ['Post Formatting Tools'],
    toolType: 'Checkers',
    contentTypes: ['Captions', 'Posts', 'Profiles', 'Videos'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['character counter', 'word count', 'limit checker', 'x character counter', 'twitter limit'],
  },
  'instagram-engagement-rate-calculator': {
    status: 'published',
    platforms: ['Instagram'],
    filterCategories: ['Engagement Calculators', 'Social Media Analytics'],
    toolType: 'Calculators',
    contentTypes: ['Posts', 'Reels', 'Stories', 'Profiles'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['engagement rate', 'instagram engagement', 'likes', 'comments', 'saves', 'reach'],
  },
  'social-media-growth-calculator': {
    status: 'published',
    platforms: ['Instagram', 'YouTube', 'Facebook', 'TikTok', 'X / Twitter', 'LinkedIn', 'Pinterest'],
    filterCategories: ['Growth Calculators', 'Social Media Analytics'],
    toolType: 'Calculators',
    contentTypes: ['Profiles', 'Campaigns'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['growth calculator', 'follower growth', 'daily pace', 'compound rate', 'milestones'],
  },
  'youtube-title-generator': {
    status: 'published',
    platforms: ['YouTube'],
    filterCategories: ['YouTube SEO Tools', 'Content Idea Generators'],
    toolType: 'Generators',
    contentTypes: ['Videos', 'Shorts'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['youtube title', 'video title', 'seo title', 'click clarity'],
  },
  'youtube-description-generator': {
    status: 'published',
    platforms: ['YouTube'],
    filterCategories: ['YouTube SEO Tools'],
    toolType: 'Generators',
    contentTypes: ['Videos', 'Shorts'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['youtube description', 'chapters', 'timestamps', 'video description'],
  },
  'youtube-tag-generator': {
    status: 'published',
    platforms: ['YouTube'],
    filterCategories: ['YouTube SEO Tools', 'Hashtag Tools'],
    toolType: 'Generators',
    contentTypes: ['Videos', 'Shorts'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['youtube tags', 'video tags', '500 characters', 'youtube studio'],
  },
  'youtube-thumbnail-size-checker': {
    status: 'published',
    platforms: ['YouTube'],
    filterCategories: ['Image and Design Utilities', 'YouTube SEO Tools'],
    toolType: 'Checkers',
    contentTypes: ['Videos'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['thumbnail', '1280x720', '2mb limit', '16:9', 'thumbnail checker'],
  },
  'facebook-post-formatter': {
    status: 'published',
    platforms: ['Facebook', 'LinkedIn'],
    filterCategories: ['Post Formatting Tools'],
    toolType: 'Formatters',
    contentTypes: ['Posts'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['facebook formatter', 'bold text', 'italic unicode', 'paragraph spacing'],
  },
  'social-media-link-generator': {
    status: 'published',
    platforms: ['Facebook', 'X / Twitter', 'LinkedIn', 'WhatsApp', 'Pinterest'],
    filterCategories: ['Campaign Planning Tools', 'Post Formatting Tools'],
    toolType: 'Generators',
    contentTypes: ['Posts', 'Campaigns'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['share link', 'utm builder', 'whatsapp link', 'tweet intent', 'url encoder'],
  },
  'social-media-campaign-planner': {
    status: 'published',
    platforms: ['Instagram', 'YouTube', 'Facebook', 'TikTok', 'LinkedIn', 'X / Twitter', 'Pinterest'],
    filterCategories: ['Campaign Planning Tools', 'Content Calendar Tools'],
    toolType: 'Planners',
    contentTypes: ['Campaigns', 'Posts', 'Videos'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['campaign planner', 'budget', 'deliverables', 'marketing brief', 'export markdown'],
  },
};
