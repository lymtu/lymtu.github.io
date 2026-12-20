import { Outlet, useMatch } from "react-router";
import { useState, useEffect, useDeferredValue } from "react";
import { Search, X } from "lucide-react";
import { ArticleList } from "~/components/articleList";
import { ReadingPanel } from "~/components/readingPanel";
import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import { getArticles } from "~/lib/utils/data";
import type { Route } from "./+types/articles";

export function meta() {
  return [
    { title: "归档" },
    { name: "description", content: "Lymtu 的个人博客全部文章列表。" },
  ];
}
export function loader() {
  return { articleList: getArticles() };
}

export default function ArticlesLayout({
  loaderData: { articleList },
}: Route.ComponentProps) {
  const detail = !!useMatch("/articles/:slug");
  const [search, setSearch] = useState("");
  useEffect(() => setSearch(sessionStorage.getItem("search") || ""), []);
  function update(value: string) {
    setSearch(value);
    if (value) sessionStorage.setItem("search", value);
    else sessionStorage.removeItem("search");
  }
  const query = useDeferredValue(search.trim().toLowerCase());
  const matches = articleList.filter((article) =>
    article.title.toLowerCase().includes(query),
  );
  const groups: Record<string, typeof articleList> = {};
  for (const article of matches)
    (groups[article.createdAt.slice(0, 4)] ??= []).push(article);
  const list = (
    <>
      <div className="relative">
        <Search className="absolute left-3 top-3 size-4 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => update(e.target.value)}
          placeholder="搜索文章标题"
          aria-label="搜索文章标题"
          className="h-10 px-9"
        />
        {search && (
          <Button
            variant="ghost"
            size="icon-sm"
            className="absolute right-1 top-1"
            aria-label="清除搜索"
            onClick={() => update("")}
          >
            <X />
          </Button>
        )}
      </div>
      {!matches.length && (
        <p
          role="status"
          className="py-10 text-center text-sm text-muted-foreground"
        >
          {query ? "没有匹配的文章" : "暂无文章"}
        </p>
      )}
      {Object.keys(groups)
        .sort()
        .reverse()
        .map((year) => (
          <section key={year}>
            <h2
              className={
                detail
                  ? "mt-6 mb-2 font-mono text-xs text-muted-foreground"
                  : "mt-10 border-b pb-3 font-mono text-xl font-semibold"
              }
            >
              {year}
            </h2>
            <ArticleList articles={groups[year]} compact={detail} />
          </section>
        ))}
    </>
  );
  if (!detail)
    return (
      <section className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
        <h1 className="mb-6 flex items-baseline gap-3 text-3xl font-semibold">
          归档
          <span className="text-sm font-normal text-muted-foreground">
            {matches.length} 篇文章
          </span>
        </h1>
        {list}
      </section>
    );
  return (
    <section className="mx-auto flex max-w-[1480px]">
      <ReadingPanel title="归档" side="left">
        {list}
      </ReadingPanel>
      <Outlet />
    </section>
  );
}
