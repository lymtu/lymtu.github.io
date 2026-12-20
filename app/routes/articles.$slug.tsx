import { Skeleton } from "~/components/ui/skeleton";
import { lazy, Suspense } from "react";
import { getArticle } from "~/lib/utils/data";
import type { Route } from "./+types/articles.$slug";
import { MarkdownToc } from "~/components/markdown/Toc";
import { Comments } from "~/components/comments";

const MarkdownViewer = lazy(() => import("~/components/markdown"));

export function loader({ params }: Route.LoaderArgs) {
  return getArticle(params.slug)!;
}

export function meta({ loaderData }: Route.MetaArgs) {
  return [
    {
      title: `${loaderData.title} - Lymtu 的个人博客`,
    },
    {
      name: "description",
      content: loaderData.description,
    },
  ];
}

function ArticleContentSkeleton() {
  return (
    <div className="py-8 pb-16 space-y-4" aria-hidden="true">
      {[100, 92, 96, 88, 94, 70, 98, 60].map((width, index) => (
        <Skeleton key={index} className="h-4" style={{ width: `${width}%` }} />
      ))}
    </div>
  );
}

export default function ArticlePage({ loaderData }: Route.ComponentProps) {
  const { title, createdAt, updatedAt, content, toc } = loaderData;

  return (
    <div className="flex min-w-0 flex-1">
      <article className="mx-auto min-w-0 w-full max-w-[804px] px-5 pt-10 pb-20 sm:px-8">
        <header className="border-b pb-7">
          <h1 className="text-3xl sm:text-4xl font-semibold leading-tight wrap-anywhere mb-4">
            {title}
          </h1>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span>发布于 {createdAt}</span>
            {updatedAt && <span>更新于 {updatedAt}</span>}
          </div>
        </header>
        <Suspense fallback={<ArticleContentSkeleton />}>
          <MarkdownViewer content={content} />
        </Suspense>
        <Comments />
      </article>
      <MarkdownToc toc={toc} />
    </div>
  );
}
