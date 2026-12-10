export interface ArticleSection {
  h2: string;
  paragraphs: string[];
  subSections?: {
    h3: string;
    body: string;
  }[];
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleDefinition {
  id: number;
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  category: string;
  readTime: string;
  publishedDate: string;
  excerpt: string;
  intro: string;
  sections: ArticleSection[];
  practicalExample: {
    heading: string;
    scenario: string;
    walkthrough: string;
  };
  faqs: ArticleFaq[];
  relatedToolSlugs: string[];
  relatedArticleSlugs: string[];
}
