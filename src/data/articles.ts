import { ARTICLES_PART_1 } from './articlesPart1';
import { ARTICLES_PART_2 } from './articlesPart2';
import { ArticleDefinition } from './articlesTypes';

export type { ArticleDefinition, ArticleFaq, ArticleSection } from './articlesTypes';

export const ARTICLES: ArticleDefinition[] = [...ARTICLES_PART_1, ...ARTICLES_PART_2];

export function getArticleBySlug(slug: string): ArticleDefinition | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export const ARTICLE_CATEGORIES: string[] = Array.from(new Set(ARTICLES.map((a) => a.category)));
