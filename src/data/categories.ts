export interface CategoryDefinition {
  id: string;
  slug: string;
  name: string;
  shortLabel: string;
  description: string;
  accentColor: 'purple' | 'pink' | 'cyan';
  iconName:
    | 'Instagram'
    | 'Share2'
    | 'Youtube'
    | 'Sparkles'
    | 'Hash'
    | 'BarChart3'
    | 'Calendar'
    | 'Megaphone'
    | 'Film'
    | 'Briefcase'
    | 'Pin'
    | 'MessageSquareQuote';
  image?: string;
  imageAlt?: string;
}

export const SITE_CONFIG = {
  brandName: 'RajSocialBox',
  domain: 'https://rajsocialbox.online',
  guidesDomain: 'https://rajsocialbox.info',
  tagline: 'Create Better Content. Grow Smarter.',
  description:
    'Powerful online social media tools for creators, marketers, influencers and businesses.',
  founder: 'Raj Singh Sengar',
  network: 'RajToolBox Network',
  email: 'contact@rajsocialbox.online',
  networkEmail: 'rajtoolboxofficial@gmail.com',
  heroImage: '/src/assets/images/hero_social_workspace_1796876374237.jpg',
  heroImageAlt:
    'Modern creator workspace showing a social media content calendar, engagement analytics charts, and post previews with purple, pink, and cyan accents',
  categoryImages: {
    content: '/src/assets/images/category_content_creation_1796876378325.jpg',
    analytics: '/src/assets/images/category_analytics_growth_1796876378616.jpg',
    youtube: '/src/assets/images/category_video_youtube_1796876377099.jpg',
  },
};

export const CATEGORIES: CategoryDefinition[] = [
  {
    id: 'instagram-tools',
    slug: 'instagram-tools',
    name: 'Instagram Tools',
    shortLabel: 'INSTAGRAM',
    description:
      'Write standout captions, plan Reel ideas, discover structured username ideas, calculate engagement rates, and resize posts for Instagram.',
    accentColor: 'pink',
    iconName: 'Instagram',
    image: '/src/assets/images/category_content_creation_1796876378325.jpg',
    imageAlt: 'Creator smartphone tripod, camera, and planning notebook for Instagram content creation',
  },
  {
    id: 'youtube-tools',
    slug: 'youtube-tools',
    name: 'YouTube Tools',
    shortLabel: 'YOUTUBE',
    description:
      'Craft YouTube titles, descriptions, tags, channel names, check thumbnails, and calculate watch time and rough RPM revenue estimates.',
    accentColor: 'pink',
    iconName: 'Youtube',
    image: '/src/assets/images/category_video_youtube_1796876377099.jpg',
    imageAlt: 'YouTube creator editing workstation with timeline display and studio microphone',
  },
  {
    id: 'facebook-tools',
    slug: 'facebook-tools',
    name: 'Facebook Tools',
    shortLabel: 'FACEBOOK',
    description:
      'Format clean Facebook posts, calculate Page engagement rate, generate share links, and resize visuals for feed and cover dimensions.',
    accentColor: 'cyan',
    iconName: 'Share2',
  },
  {
    id: 'tiktok-tools',
    slug: 'tiktok-tools',
    name: 'TikTok Tools',
    shortLabel: 'TIKTOK',
    description:
      'Draft searchable TikTok captions, build rule-validated usernames, generate niche hashtags, and measure engagement rate by views or followers.',
    accentColor: 'cyan',
    iconName: 'Film',
  },
  {
    id: 'linkedin-tools',
    slug: 'linkedin-tools',
    name: 'LinkedIn Tools',
    shortLabel: 'LINKEDIN',
    description:
      'Write crisp 220-character LinkedIn headlines, structure high-clarity posts with preview fold checks, and craft professional bios.',
    accentColor: 'purple',
    iconName: 'Briefcase',
  },
  {
    id: 'pinterest-tools',
    slug: 'pinterest-tools',
    name: 'Pinterest Tools',
    shortLabel: 'PINTEREST',
    description:
      'Pair SEO-friendly Pinterest Pin titles and 500-character descriptions, resize vertical 2:3 pins, and generate clean Pin share links.',
    accentColor: 'pink',
    iconName: 'Pin',
  },
  {
    id: 'social-media-content-tools',
    slug: 'social-media-content-tools',
    name: 'Social Media Content Tools',
    shortLabel: 'CONTENT',
    description:
      'Generate profile bios, brainstorm fresh post topics, count characters against platform limits, and resize images locally right inside your browser.',
    accentColor: 'purple',
    iconName: 'Sparkles',
    image: '/src/assets/images/category_content_creation_1796876378325.jpg',
    imageAlt: 'Content creation workspace with color swatches, notebook, and camera equipment',
  },
  {
    id: 'hashtag-caption-tools',
    slug: 'hashtag-caption-tools',
    name: 'Hashtag & Caption Tools',
    shortLabel: 'HASHTAGS',
    description:
      'Pair engaging caption frameworks with relevant, well-organized hashtag groups tailored for discoverability across social platforms.',
    accentColor: 'purple',
    iconName: 'Hash',
  },
  {
    id: 'social-media-analytics',
    slug: 'social-media-analytics',
    name: 'Social Media Analytics',
    shortLabel: 'ANALYTICS',
    description:
      'Transparently calculate engagement rates, watch time, RPM estimates, and follower growth percentages with step-by-step mathematical formulas.',
    accentColor: 'cyan',
    iconName: 'BarChart3',
    image: '/src/assets/images/category_analytics_growth_1796876378616.jpg',
    imageAlt: 'Laptop and tablet showing social media growth charts and monthly content analytics',
  },
  {
    id: 'content-planning-tools',
    slug: 'content-planning-tools',
    name: 'Content Planning Tools',
    shortLabel: 'PLANNING',
    description:
      'Map out monthly and weekly publishing schedules, convert posting slots across 10 international time zones, and export calendar files.',
    accentColor: 'purple',
    iconName: 'Calendar',
    image: '/src/assets/images/category_analytics_growth_1796876378616.jpg',
    imageAlt: 'Content calendar and growth planner workspace on modern tablet and laptop',
  },
  {
    id: 'social-media-marketing-tools',
    slug: 'social-media-marketing-tools',
    name: 'Social Media Marketing Tools',
    shortLabel: 'MARKETING',
    description:
      'Build multi-platform marketing campaigns, allocate budgets, generate clean social sharing links, and coordinate deliverables in one workspace.',
    accentColor: 'pink',
    iconName: 'Megaphone',
  },
];

export function getCategoryBySlug(slug: string): CategoryDefinition | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
