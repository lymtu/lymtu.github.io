import { type ArticleSummary } from "~/lib/types/articles";

import { NavLink } from "react-router";

let markdownPreloaded = false;

function preloadMarkdown() {
  if (markdownPreloaded) return;
  markdownPreloaded = true;
  void import("~/components/markdown");
}

export function ArticleList({
  articles,
  compact = false,
}: {
  articles: ArticleSummary[];
  compact?: boolean;
}) {
  if (!articles.length)
    return <p className="py-12 text-center text-muted-foreground">暂无文章</p>;
  return (
    <div className={compact ? "space-y-1" : "divide-y"}>
      {articles.map((article) => (
        <NavLink
          key={article.slug}
          to={`/articles/${article.slug}`}
          prefetch="intent"
          onMouseEnter={preloadMarkdown}
          onFocus={preloadMarkdown}
          onTouchStart={preloadMarkdown}
          viewTransition
          className={
            compact
              ? "block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground aria-[current=page]:bg-muted aria-[current=page]:text-foreground"
              : "group flex flex-col gap-1 py-5 sm:flex-row sm:justify-between sm:gap-6"
          }
        >
          <div className="min-w-0">
            <div
              className={
                compact
                  ? "line-clamp-2 wrap-anywhere"
                  : "font-semibold group-hover:underline underline-offset-4 wrap-anywhere"
              }
              title={article.title}
            >
              {article.title}
            </div>
            {!compact && article.description && (
              <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-muted-foreground wrap-anywhere">
                {article.description}
              </p>
            )}
          </div>
          {!compact && (
            <time
              className="mt-1 shrink-0 font-mono text-xs text-muted-foreground"
              title={
                article.updatedAt
                  ? "更新于 " + article.updatedAt
                  : article.createdAt
              }
            >
              {article.createdAt.slice(0, 10)}
            </time>
          )}
        </NavLink>
      ))}
    </div>
  );
}
