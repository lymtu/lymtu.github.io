import { Contact } from "~/components/contact";
import { Badge } from "~/components/ui/badge";

const skillTags = [
  "React",
  "Next.js",
  "TypeScript",
  "Vite",
  "Vue",
  "Electron",
  "Node.js",
  "Bun / Elysia",
  "MongoDB",
  "WebSocket",
  "Tailwind CSS",
  "Docker",
];

export function meta() {
  return [
    { title: "关于" },
    { name: "description", content: "关于 Lymtu 与这个博客。" },
  ];
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-8">
      <section className="py-10">
        <h1 className="text-3xl font-bold">你好，我是 Lymtu</h1>
        <p className="mt-2 text-muted-foreground">
          前端开发工程师，主技术栈是 React / Next.js。灵活就业中...
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {skillTags.map((tag) => (
            <Badge variant="secondary" key={tag} className="px-3 py-1">
              {tag}
            </Badge>
          ))}
        </div>
      </section>

      <section className="py-8 border-t ">
        <h2 className="text-xl font-bold">这个博客</h2>
        <p className="mt-4 leading-relaxed">
          基于 React Router v8 Framework Mode 构建，使用
          TypeScript、react-markdown、 Tailwind CSS等。
        </p>
        <ul className="mt-4 list-disc pl-5 leading-7 text-muted-foreground">
          <li>作者/维护：Lymtu</li>
          <li>
            贡献：big-pickle
            <ul className="mt-1 list-disc pl-5 space-y-1">
              <li>Markdown 目录（TOC）</li>
              <li>代码块样式 Tailwind 迁移</li>
              <li>粒子头像图片数据迁移（生成 particlesData）</li>
              <li>后台管理增删改（参考 v7/ 移植）</li>
              <li>后台管理数据安全（前后端校验、ENOENT 容错、数据格式统一）</li>
              <li>路由预取与导航进度提示</li>
              <li>文章页拆包懒加载（Markdown、代码高亮 Suspense）</li>
              <li>代码高亮改用 PrismLight 按需注册语言</li>
              <li>列表与文章 loader 数据精简、TOC 构建时预计算</li>
            </ul>
          </li>
          <li>
            贡献：mimo
            <ul className="mt-1 list-disc pl-5 space-y-1">
              <li>编写 Markdown 排版样式</li>
            </ul>
          </li>
          <li>
            贡献：Codex
            <ul className="mt-1 list-disc pl-5 space-y-1">
              <li>引入 shadcn/ui，统一全站黑白主题与代码块样式</li>
              <li>重做首页和文章布局，优化归档搜索与移动端目录</li>
              <li>调整 Vite 依赖预构建，修复开发环境首次加载时的交互问题</li>
            </ul>
          </li>
        </ul>
      </section>

      <section className="py-8 border-t ">
        <h2 className="text-xl font-bold">联系方式</h2>
        <Contact />
      </section>
    </div>
  );
}
