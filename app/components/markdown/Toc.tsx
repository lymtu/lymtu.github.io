import { useEffect, useMemo, useState } from "react";
import { ReadingPanel } from "../readingPanel";
import type { TocItem } from "~/lib/utils/toc";

interface MarkdownTocProps {
  toc: TocItem[];
}

export function MarkdownToc({ toc }: MarkdownTocProps) {
  const [activeId, setActiveId] = useState<string>("");

  const minDepth = useMemo(() => {
    if (toc.length === 0) return 2;
    return Math.min(...toc.map((item) => item.depth));
  }, [toc]);

  /* ---------- 滚动高亮当前标题 ---------- */
  useEffect(() => {
    const headingIds = toc.map((item) => item.id).filter(Boolean);
    if (headingIds.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );

    // 正文可能在 Suspense 后才挂载。
    const article = document.querySelector("article");
    const ready = new MutationObserver(observeHeadings);
    function observeHeadings() {
      if (!article?.querySelector(".md-body")) return;
      ready.disconnect();
      for (const id of headingIds) {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }
    }
    if (article) ready.observe(article, { childList: true, subtree: true });
    observeHeadings();
    return () => {
      ready.disconnect();
      observer.disconnect();
    };
  }, [toc]);

  /* ---------- 滚动高亮当前标题 ---------- */
  useEffect(() => {
    const headingIds = toc.map((item) => item.id).filter(Boolean);
    if (headingIds.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );

    for (const id of headingIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [toc]);

  if (!toc.length) return null;
  return (
    <ReadingPanel side="right" title="目录">
      <nav aria-label="文章目录">
        {toc.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            title={item.text}
            style={{ paddingLeft: 8 + (item.depth - minDepth) * 12 }}
            aria-current={activeId === item.id ? "location" : undefined}
            className="block border-l py-1.5 text-sm text-muted-foreground wrap-anywhere hover:text-foreground aria-[current=location]:border-foreground aria-[current=location]:text-foreground"
          >
            {item.text}
          </a>
        ))}
      </nav>
    </ReadingPanel>
  );
}
