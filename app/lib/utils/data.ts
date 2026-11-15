import fs from "fs/promises";
import path from "node:path";

import Yaml from "yaml";

import type {
  Article,
  ArticleDetail,
  ArticleSummary,
} from "../types/articles";
import { timeTransformer } from "./timeTransformer";
import { extractToc } from "./toc";

const MD_DIR_PATH = path.join(process.cwd(), "data", "markdown");

const cache: Record<string, number> = {};

const filesInfo = (await fs
  .readdir(MD_DIR_PATH)
  .then((files) => files.filter((fileName) => fileName.endsWith(".md")))
  .then((files) =>
    Promise.all(
      files.map(async (fileName) => {
        const filePath = path.join(MD_DIR_PATH, fileName);
        const [meta, content] = (await fs.readFile(filePath, "utf-8")).split(
          "=== meta ===",
        );
        const metaInfo = Yaml.parse(meta) as {
          title: string;
          description: string;
          createdAt: number;
          updatedAt: number | null;
          slug: string;
        };

        if (!metaInfo) {
          throw new Error(`metaInfo is not defined in ${fileName}`);
        }

        return {
          ...metaInfo,
          title: metaInfo.title || fileName,
          description: metaInfo?.description || "",
          updatedAt: metaInfo.updatedAt
            ? timeTransformer(metaInfo.updatedAt)
            : null,
          content,
        };
      }),
    ),
  )
  .then((articles) =>
    articles
      .sort((a, b) => b.createdAt - a.createdAt)
      .map((article, index) => {
        cache[article.slug] = index;
        return {
          ...article,
          createdAt: timeTransformer(article.createdAt),
        };
      }),
  )) as Article[];

const summaries: ArticleSummary[] = filesInfo.map((article) => {
  const { content: _content, ...summary } = article;
  return summary;
});

export const getArticles = (): ArticleSummary[] => {
  return summaries;
};

export const getArticle = (mdId: string): ArticleDetail | null => {
  const index = cache[mdId];
  if (index === undefined) {
    return null;
  }
  const article = filesInfo[index];
  if (!article) {
    return null;
  }
  return {
    ...article,
    toc: extractToc(article.content),
  };
};
