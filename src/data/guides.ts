import { ARTICLES, ArticleDefinition } from './articles';

export const GUIDE_CATEGORIES = [
  'Social Media Marketing',
  'Instagram Growth',
  'Facebook Page Management',
  'YouTube Creator',
  'Social Media SEO',
  'Hashtag Research',
  'Content Creation',
  'Caption Writing',
  'Analytics',
  'Content Calendar Planning',
  'Brand Building',
  'Digital Marketing',
  'Social Media Strategy',
  'Creator Productivity',
] as const;

export type GuideCategory = (typeof GUIDE_CATEGORIES)[number];

export interface GuideDefinition extends ArticleDefinition {
  guideCategory: GuideCategory;
}

const SLUG_TO_GUIDE_CATEGORY: Record<string, GuideCategory> = {
  'what-are-social-media-tools': 'Social Media Strategy',
  'best-social-media-tools-for-content-creators': 'Creator Productivity',
  'how-to-write-better-instagram-captions': 'Caption Writing',
  'how-to-generate-relevant-instagram-hashtags': 'Hashtag Research',
  'how-to-create-an-effective-social-media-bio': 'Brand Building',
  'social-media-content-planning-guide': 'Content Calendar Planning',
  'how-to-create-a-monthly-content-calendar': 'Content Calendar Planning',
  'social-media-scheduling-explained': 'Creator Productivity',
  'how-to-improve-social-media-engagement': 'Instagram Growth',
  'what-is-instagram-engagement-rate': 'Analytics',
  'how-to-calculate-follower-growth': 'Analytics',
  'social-media-image-sizes-explained': 'Content Creation',
  'how-to-resize-images-for-social-media': 'Content Creation',
  'youtube-title-writing-guide': 'YouTube Creator',
  'how-to-write-youtube-descriptions': 'Social Media SEO',
  'youtube-tags-explained': 'Social Media SEO',
  'how-to-design-better-youtube-thumbnails': 'YouTube Creator',
  'facebook-post-formatting-guide': 'Facebook Page Management',
  'social-media-marketing-for-small-businesses': 'Social Media Marketing',
  'social-media-campaign-planning-guide': 'Digital Marketing',
  'how-to-build-a-content-strategy': 'Social Media Strategy',
  'social-media-content-ideas-for-beginners': 'Content Creation',
  'how-to-create-consistent-brand-content': 'Brand Building',
  'instagram-vs-facebook-for-business': 'Facebook Page Management',
  'youtube-vs-instagram-for-creators': 'Instagram Growth',
  'social-media-analytics-explained': 'Analytics',
  'organic-social-media-growth-strategies': 'Digital Marketing',
  'social-media-marketing-mistakes-to-avoid': 'Social Media Marketing',
  'how-to-manage-multiple-social-media-platforms': 'Creator Productivity',
  'complete-social-media-content-workflow': 'Creator Productivity',
};

export const GUIDES: GuideDefinition[] = ARTICLES.map((article) => ({
  ...article,
  guideCategory: SLUG_TO_GUIDE_CATEGORY[article.slug] || 'Social Media Strategy',
}));

export function getGuideBySlug(slug: string): GuideDefinition | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function getGuidesByCategory(category: GuideCategory): GuideDefinition[] {
  return GUIDES.filter((g) => g.guideCategory === category);
}
