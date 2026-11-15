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
        <div
          key={index}
          className="h-4 animate-pulse rounded bg-black/10 dark:bg-white/10"
          style={{ width: `${width}%` }}
        />
      ))}
    </div>
  );
}

export default function Product({ loaderData }: Route.ComponentProps) {
  const { title, createdAt, updatedAt, content, toc } = loaderData;

  return (
    <div className="flex-1 min-w-0 flex gap-8 transition-[width] duration-300">
      <div className="flex-1 min-w-0 mt-10 px-[4vw]">
        <h1 className="text-4xl font-bold mb-4">{title}</h1>
        <div className="flex flex-col items-end lg:flex-row lg:items-center gap-4 justify-end">
          <span>PUT：{createdAt}</span>
          {updatedAt && <span>POST：{updatedAt}</span>}
        </div>

        {content && (
          <Suspense fallback={<ArticleContentSkeleton />}>
            <MarkdownViewer content={content} />
          </Suspense>
        )}
        <Comments />
      </div>
      <MarkdownToc toc={toc} />
    </div>
  );
}
