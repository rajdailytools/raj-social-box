export type IgLanguageCode = 'en' | 'hi' | 'es' | 'fr' | 'pt' | 'de' | 'ar';

export interface IgLanguageOption {
  code: IgLanguageCode;
  nativeLabel: string;
  englishLabel: string;
  dir: 'ltr' | 'rtl';
}

export interface IgFeatureItem {
  title: string;
  description: string;
}

export interface IgArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface IgVisualGuide {
  id: 'reels' | 'stories' | 'videos' | 'photos' | 'carousel';
  code: 'Guide A' | 'Guide B' | 'Guide C' | 'Guide D' | 'Guide E';
  title: string;
  subtitle: string;
  imagePath: string;
  imageAlt: string;
  steps: string[];
  androidNote: string;
  iphoneNote: string;
  desktopNote: string;
}

export interface IgExampleItem {
  title: string;
  scenario: string;
  workflow: string;
  permissionNote: string;
}

export interface IgMistakeItem {
  title: string;
  cause: string;
  solution: string;
}

export interface IgFaqItem {
  question: string;
  answer: string;
}

export interface IgDownloaderTranslation {
  code: IgLanguageCode;
  languageLabel: string;
  dir: 'ltr' | 'rtl';
  ui: {
    languageSelectorLabel: string;
    languageSelectorHint: string;
    featuresHeading: string;
    featuresSubheading: string;
    visualGuidesHeading: string;
    visualGuidesSubheading: string;
    androidLabel: string;
    iphoneLabel: string;
    desktopLabel: string;
    examplesHeading: string;
    examplesSubheading: string;
    workflowLabel: string;
    permissionLabel: string;
    mistakesHeading: string;
    mistakesSubheading: string;
    causeLabel: string;
    solutionLabel: string;
    faqHeading: string;
    faqSubheading: string;
    faqSearchPlaceholder: string;
    expandAll: string;
    collapseAll: string;
    showingCount: string;
    noFaqMatch: string;
    disclaimerHeading: string;
    heroImageAlt: string;
    heroImageCaption: string;
  };
  features: IgFeatureItem[];
  article: {
    title: string;
    lead: string;
    sections: IgArticleSection[];
  };
  guides: IgVisualGuide[];
  examples: IgExampleItem[];
  mistakes: IgMistakeItem[];
  faqs: IgFaqItem[];
  disclaimerParagraphs: string[];
}

export const IG_LANGUAGES: IgLanguageOption[] = [
  { code: 'en', nativeLabel: 'English', englishLabel: 'English', dir: 'ltr' },
  { code: 'hi', nativeLabel: 'हिन्दी', englishLabel: 'Hindi', dir: 'ltr' },
  { code: 'es', nativeLabel: 'Español', englishLabel: 'Spanish', dir: 'ltr' },
  { code: 'fr', nativeLabel: 'Français', englishLabel: 'French', dir: 'ltr' },
  { code: 'pt', nativeLabel: 'Português', englishLabel: 'Portuguese', dir: 'ltr' },
  { code: 'de', nativeLabel: 'Deutsch', englishLabel: 'German', dir: 'ltr' },
  { code: 'ar', nativeLabel: 'العربية', englishLabel: 'Arabic', dir: 'rtl' },
];

export const GUIDE_IMAGES = {
  hero: '/src/assets/images/ig_downloader_hero_thumb_1798199065262.jpg',
  reels: '/src/assets/images/ig_guide_reels_1798199069163.jpg',
  stories: '/src/assets/images/ig_guide_stories_1798199066309.jpg',
  videos: '/src/assets/images/ig_guide_videos_1798199068617.jpg',
  photos: '/src/assets/images/ig_guide_photos_1798199069270.jpg',
  carousel: '/src/assets/images/ig_guide_carousel_1798199070523.jpg',
} as const;
