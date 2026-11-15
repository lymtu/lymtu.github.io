import type { TocItem } from "~/lib/utils/toc";

export type ArticleBase = {
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string | null;
  slug: string;
};

export type Article = ArticleBase & {
  content: string;
};

export type ArticleSummary = ArticleBase;

export type ArticleDetail = Article & {
  toc: TocItem[];
};
