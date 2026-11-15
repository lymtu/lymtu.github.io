import { type ArticleSummary } from "~/lib/types/articles";

import { NavLink } from "react-router";

let markdownPreloaded = false;

function preloadMarkdown() {
  if (markdownPreloaded) return;
  markdownPreloaded = true;
  void import("~/components/markdown");
}

export const AtricleList = function ({
  showDescription = true,
  articles,
}: {
  showDescription?: boolean;
  articles: ArticleSummary[];
}) {
  return (
    <div className="flex flex-col gap-2 p-2">
      {articles.length > 0 ? (
        articles.map((article) => {
          return (
            <NavLink
              key={article.slug}
              to={`/articles/${article.slug}`}
              prefetch="intent"
              onMouseEnter={preloadMarkdown}
              onFocus={preloadMarkdown}
              onTouchStart={preloadMarkdown}
              className={({ isActive }) =>
                "shadow-black/20 dark:shadow-white/50 py-1 px-2 transition-shadow rounded cursor-pointer " +
                (isActive
                  ? "bg-white/20 shadow"
                  : "hover:bg-white/20 hover:shadow")
              }
              viewTransition
            >
              <div className="flex items-center gap-2 justify-between">
                <div className="truncate font-bold" title={article.title}>
                  {article.title}
                </div>
              </div>
              {showDescription && (
                <div className="truncate" title={article.description}>
                  {article.description}
                </div>
              )}

              <div className="text-end text-gray-500 text-xs">
                {article?.updatedAt ? (
                  <span>POST: {article.updatedAt}</span>
                ) : (
                  <span>PUT: {article.createdAt}</span>
                )}
              </div>
            </NavLink>
          );
        })
      ) : (
        <div className="m-auto mt-10">暂无文章</div>
      )}
    </div>
  );
};
