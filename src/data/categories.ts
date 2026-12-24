export type CategoryOrbVariant =
  | 'content'
  | 'hashtags'
  | 'instagram'
  | 'facebook'
  | 'youtube'
  | 'tiktok'
  | 'reels'
  | 'design'
  | 'video'
  | 'analytics'
  | 'scheduling'
  | 'seo'
  | 'profile'
  | 'marketing'
  | 'productivity';

export interface CategoryDefinition {
  id: string;
  slug: string;
  name: string;
  shortLabel: string;
  description: string;
  accentHex: string;
  glowHex: string;
  accentColor: 'purple' | 'pink' | 'cyan';
  iconName: string;
  orbVariant: CategoryOrbVariant;
  image?: string;
  imageAlt: string;
}

export const SITE_CONFIG = {
  brandName: 'RajSocialBox',
  domain: 'https://rajsocialbox.online',
  parentWebsite: 'https://www.rajtoolbox.com/',
  tagline: 'Create Better. Manage Smarter. Grow Digitally.',
  positioning: 'Social Media Tools & Digital Productivity Platform',
  description:
    'Free online social media tools, creator productivity utilities, digital marketing calculators, and practical guides—part of the RajToolBox Network.',
  founder: 'Raj Singh Sengar',
  founderEducation: 'B.Sc. Physics',
  founderPhoto: '/assets/aistudio/1798105788942_f4e31304.jpg',
  network: 'RajToolBox Network',
  email: 'rajdailytools@gmail.com',
  networkEmail: 'rajdailytools@gmail.com',
  heroImage: '/src/assets/images/hero_midnight_smartphone_1797752394420.jpg',
  heroImageAlt:
    'Futuristic 3D smartphone with glowing red and cyan neon energy rings, floating social media icons, and rising engagement bar chart',
};

/**
 * Exactly 15 main categories in the exact required order & naming.
 */
export const CATEGORIES: CategoryDefinition[] = [
  {
    id: 'social-media-content-creation',
    slug: 'social-media-content-creation',
    name: 'Social Media Content Creation',
    shortLabel: 'Content Creation',
    description:
      'Generate post ideas, Reel storyboards, content calendars, outlines, and structured creative briefs inside your browser.',
    accentHex: '#FF1744',
    glowHex: 'rgba(255, 23, 68, 0.52)',
    accentColor: 'pink',
    iconName: 'Clapperboard',
    orbVariant: 'content',
    image: '/src/assets/images/cat_content_creation_1797752395695.jpg',
    imageAlt: 'Glowing red and orange 3D clapperboard with dark glass storyboard cards',
  },
  {
    id: 'caption-hashtag-tools',
    slug: 'caption-hashtag-tools',
    name: 'Caption & Hashtag Tools',
    shortLabel: 'Caption & Hashtags',
    description:
      'Write engaging captions, draft TikTok and LinkedIn copy, build organized hashtag groups, and validate character counts.',
    accentHex: '#00E5FF',
    glowHex: 'rgba(0, 229, 255, 0.48)',
    accentColor: 'cyan',
    iconName: 'Hash',
    orbVariant: 'hashtags',
    image: '/src/assets/images/cat_caption_hashtags_1797752396296.jpg',
    imageAlt: 'Glowing neon cyan 3D hashtag symbol paired with a dark glass speech bubble',
  },
  {
    id: 'instagram-tools',
    slug: 'instagram-tools',
    name: 'Instagram Tools',
    shortLabel: 'Instagram',
    description:
      'Craft Instagram bios, rule-checked usernames, captions, Reel storyboards, engagement audits, and resized feed or story visuals.',
    accentHex: '#FF6B00',
    glowHex: 'rgba(255, 107, 0, 0.5)',
    accentColor: 'pink',
    iconName: 'Instagram',
    orbVariant: 'instagram',
    image: '/src/assets/images/cat_instagram_camera_1797752396578.jpg',
    imageAlt: 'Glowing orange and red 3D camera lens floating above reflective dark glass photo frames',
  },
  {
    id: 'facebook-tools',
    slug: 'facebook-tools',
    name: 'Facebook Tools',
    shortLabel: 'Facebook',
    description:
      'Format clean Facebook posts, measure Page engagement rate, resize feed and cover images, and create clean sharing links.',
    accentHex: '#168BFF',
    glowHex: 'rgba(22, 139, 255, 0.5)',
    accentColor: 'cyan',
    iconName: 'Share2',
    orbVariant: 'facebook',
    image: '/src/assets/images/cat_facebook_hub_1797753934411.jpg',
    imageAlt: 'Electric blue 3D translucent glass social cube with glowing chat bubble and network nodes',
  },
  {
    id: 'youtube-creator-tools',
    slug: 'youtube-creator-tools',
    name: 'YouTube Creator Tools',
    shortLabel: 'YouTube',
    description:
      'Create searchable YouTube titles, descriptions, tags, channel names, check thumbnails, and calculate watch time and RPM ranges.',
    accentHex: '#EF233C',
    glowHex: 'rgba(239, 35, 60, 0.55)',
    accentColor: 'pink',
    iconName: 'Youtube',
    orbVariant: 'youtube',
    image: '/src/assets/images/cat_youtube_play_1797752396323.jpg',
    imageAlt: 'Bold crimson 3D play button floating in front of a glowing video studio screen',
  },
  {
    id: 'tiktok-tools',
    slug: 'tiktok-tools',
    name: 'TikTok Tools',
    shortLabel: 'TikTok',
    description:
      'Draft searchable TikTok captions, build 24-character valid usernames, generate hashtags, and calculate engagement by views.',
    accentHex: '#00E5FF',
    glowHex: 'rgba(0, 229, 255, 0.5)',
    accentColor: 'cyan',
    iconName: 'Film',
    orbVariant: 'tiktok',
    image: '/src/assets/images/cat_tiktok_pulse_1797753923329.jpg',
    imageAlt: 'Neon cyan and electric red 3D dark glass sound note with equalizer bars',
  },
  {
    id: 'reels-shorts-tools',
    slug: 'reels-shorts-tools',
    name: 'Reels & Shorts Tools',
    shortLabel: 'Reels & Shorts',
    description:
      'Brainstorm vertical video hooks, timed storyboards, short-form captions, aspect ratios, and pre-publish checklists.',
    accentHex: '#FF6B00',
    glowHex: 'rgba(255, 107, 0, 0.52)',
    accentColor: 'pink',
    iconName: 'PlaySquare',
    orbVariant: 'reels',
    image: '/src/assets/images/cat_reels_vertical_1797753927631.jpg',
    imageAlt: 'Glowing orange and red 3D vertical video smartphone screen with clapper stripes and play icon',
  },
  {
    id: 'social-media-design-tools',
    slug: 'social-media-design-tools',
    name: 'Social Media Design Tools',
    shortLabel: 'Design Tools',
    description:
      'Resize images locally via HTML5 Canvas, verify YouTube thumbnail dimensions, and calculate exact video or graphic aspect ratios.',
    accentHex: '#5B7CFA',
    glowHex: 'rgba(91, 124, 250, 0.48)',
    accentColor: 'purple',
    iconName: 'Palette',
    orbVariant: 'design',
    image: '/src/assets/images/cat_design_studio_1797753926727.jpg',
    imageAlt: 'Translucent 3D design swatches in blue, cyan, and orange with a glowing stylus pen',
  },
  {
    id: 'video-creator-tools',
    slug: 'video-creator-tools',
    name: 'Video Creator Tools',
    shortLabel: 'Video Creator',
    description:
      'Calculate video aspect ratios and file size estimates, check watch time, optimize titles and thumbnails, and plan video checklists.',
    accentHex: '#FF1744',
    glowHex: 'rgba(255, 23, 68, 0.52)',
    accentColor: 'pink',
    iconName: 'Video',
    orbVariant: 'video',
    image: '/src/assets/images/cat_video_camera_1797753930401.jpg',
    imageAlt: 'Cinema camera lens with glowing crimson aperture ring and cyan video timeline bar',
  },
  {
    id: 'social-media-analytics',
    slug: 'social-media-analytics',
    name: 'Social Media Analytics',
    shortLabel: 'Analytics',
    description:
      'Transparently calculate engagement rates, watch time, RPM revenue ranges, follower growth, and marketing ROI from your own figures.',
    accentHex: '#00E5FF',
    glowHex: 'rgba(0, 229, 255, 0.5)',
    accentColor: 'cyan',
    iconName: 'BarChart3',
    orbVariant: 'analytics',
    image: '/src/assets/images/cat_analytics_bars_1797752397214.jpg',
    imageAlt: 'Translucent neon cyan and blue 3D bar chart columns with upward growth line',
  },
  {
    id: 'scheduling-planning-tools',
    slug: 'scheduling-planning-tools',
    name: 'Scheduling & Planning Tools',
    shortLabel: 'Scheduling',
    description:
      'Organize content calendars, build draft queues with ICS reminders, convert times across global time zones, and manage campaigns.',
    accentHex: '#FF6B00',
    glowHex: 'rgba(255, 107, 0, 0.5)',
    accentColor: 'pink',
    iconName: 'Calendar',
    orbVariant: 'scheduling',
    image: '/src/assets/images/cat_scheduling_calendar_1797753929831.jpg',
    imageAlt: '3D dark glass calendar grid with glowing orange header and neon cyan clock ring',
  },
  {
    id: 'social-media-seo-tools',
    slug: 'social-media-seo-tools',
    name: 'Social Media SEO Tools',
    shortLabel: 'Social SEO',
    description:
      'Optimize YouTube titles, descriptions, 500-char tags, Pinterest Pin SEO copy, and structured hashtag sets for clearer discoverability.',
    accentHex: '#168BFF',
    glowHex: 'rgba(22, 139, 255, 0.5)',
    accentColor: 'cyan',
    iconName: 'Search',
    orbVariant: 'seo',
    image: '/src/assets/images/cat_seo_search_1797754761494.jpg',
    imageAlt: 'Electric blue and cyan 3D magnifying glass with rising analytics sparkline',
  },
  {
    id: 'profile-bio-tools',
    slug: 'profile-bio-tools',
    name: 'Profile & Bio Tools',
    shortLabel: 'Profile & Bio',
    description:
      'Write bios, LinkedIn headlines, channel names, rule-checked Instagram/TikTok usernames, and clean profile links.',
    accentHex: '#FF4522',
    glowHex: 'rgba(255, 69, 34, 0.5)',
    accentColor: 'pink',
    iconName: 'UserCircle2',
    orbVariant: 'profile',
    image: '/src/assets/images/cat_profile_bio_1797754761001.jpg',
    imageAlt: 'Glowing orange-red 3D dark glass creator profile medallion with cyan sparkle',
  },
  {
    id: 'influencer-marketing-tools',
    slug: 'influencer-marketing-tools',
    name: 'Influencer & Marketing Tools',
    shortLabel: 'Influencer Marketing',
    description:
      'Estimate sponsorship rates, calculate campaign ROI and ROAS, organize deliverables, and create clean shareable UTM links.',
    accentHex: '#F5B400',
    glowHex: 'rgba(245, 180, 0, 0.45)',
    accentColor: 'pink',
    iconName: 'Megaphone',
    orbVariant: 'marketing',
    image: '/src/assets/images/cat_influencer_megaphone_1797754761203.jpg',
    imageAlt: 'Golden and orange 3D megaphone with glowing neon cyan soundwave arcs',
  },
  {
    id: 'social-media-productivity-tools',
    slug: 'social-media-productivity-tools',
    name: 'Social Media Productivity Tools',
    shortLabel: 'Productivity',
    description:
      'Speed up daily workflows with live character counters, post formatters, pre-publish checklists, link builders, and calendars.',
    accentHex: '#00E6A8',
    glowHex: 'rgba(0, 230, 168, 0.46)',
    accentColor: 'cyan',
    iconName: 'CheckSquare',
    orbVariant: 'productivity',
    image: '/src/assets/images/cat_productivity_check_1797754760459.jpg',
    imageAlt: 'Dark glass 3D productivity checklist clipboard with glowing emerald-cyan checkmarks',
  },
];

/**
 * Legacy category slug redirects so old bookmarks/links continue resolving seamlessly.
 */
export const LEGACY_CATEGORY_REDIRECTS: Record<string, string> = {
  'youtube-tools': '/category/youtube-creator-tools',
  'social-media-content-tools': '/category/social-media-content-creation',
  'hashtag-caption-tools': '/category/caption-hashtag-tools',
  'content-planning-tools': '/category/scheduling-planning-tools',
  'social-media-marketing-tools': '/category/influencer-marketing-tools',
  'linkedin-tools': '/tools?platform=LinkedIn',
  'pinterest-tools': '/tools?platform=Pinterest',
};

export function getCategoryBySlug(slug: string): CategoryDefinition | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
