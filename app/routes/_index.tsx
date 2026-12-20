import { Link } from "react-router";
import { ArticleList } from "~/components/articleList";

import { Avatar } from "~/components/particleAvatar";
import { ArrowRight } from "lucide-react";
import { Contact } from "~/components/contact";
import { Button } from "~/components/ui/button";
import { Typewriter } from "~/components/typewriter";
import type { Route } from "./+types/_index";
import { getArticles } from "~/lib/utils/data";

export function meta() {
  return [
    { title: "Lymtu 的个人博客" },
    { name: "description", content: "Lymtu 的个人博客，记录、思考与分享。" },
  ];
}

export function loader() {
  const articleList = getArticles();
  return {
    articleList: articleList.slice(0, 10),
    haveMore: articleList.length > 10,
  };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { articleList, haveMore } = loaderData;

  return (
    <div className="mx-auto max-w-4xl px-5 pb-20 sm:px-8">
      <section className="relative my-8 grid items-center overflow-hidden rounded-2xl border px-6 py-10 sm:my-12 sm:grid-cols-2 sm:px-12">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-size-[16px_16px] mask-l-from-10% mask-l-to-85%"
        />
        <div className="relative">
          <p className="font-mono text-xs tracking-widest text-muted-foreground">
            FRONTEND DEVELOPER
          </p>
          <h1 className="mt-3 mb-4 text-5xl font-semibold tracking-tighter sm:text-6xl">
            Lymtu
          </h1>
          <Typewriter />
          <Contact />
        </div>
        <div className="pointer-events-auto absolute top-2 right-2 w-20 min-[350px]:w-24 sm:relative sm:inset-auto sm:w-full sm:max-w-64 sm:justify-self-end">
          <Avatar />
        </div>
      </section>
      <section>
        <div className="flex items-center justify-between border-b pb-4">
          <h2 className="text-xl font-semibold">近期文章</h2>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/articles" prefetch="intent">
              {haveMore ? "查看更多" : "全部文章"}
              <ArrowRight />
            </Link>
          </Button>
        </div>
        <ArticleList articles={articleList} />
      </section>
    </div>
  );
}
