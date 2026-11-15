import { useState, useCallback, useEffect } from "react";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import oneDark from "react-syntax-highlighter/dist/esm/styles/prism/one-dark";
import oneLight from "react-syntax-highlighter/dist/esm/styles/prism/one-light";
import bash from "react-syntax-highlighter/dist/esm/languages/prism/bash";
import css from "react-syntax-highlighter/dist/esm/languages/prism/css";
import docker from "react-syntax-highlighter/dist/esm/languages/prism/docker";
import go from "react-syntax-highlighter/dist/esm/languages/prism/go";
import graphql from "react-syntax-highlighter/dist/esm/languages/prism/graphql";
import javascript from "react-syntax-highlighter/dist/esm/languages/prism/javascript";
import json from "react-syntax-highlighter/dist/esm/languages/prism/json";
import jsx from "react-syntax-highlighter/dist/esm/languages/prism/jsx";
import lua from "react-syntax-highlighter/dist/esm/languages/prism/lua";
import markdown from "react-syntax-highlighter/dist/esm/languages/prism/markdown";
import python from "react-syntax-highlighter/dist/esm/languages/prism/python";
import sql from "react-syntax-highlighter/dist/esm/languages/prism/sql";
import swift from "react-syntax-highlighter/dist/esm/languages/prism/swift";
import toml from "react-syntax-highlighter/dist/esm/languages/prism/toml";
import tsx from "react-syntax-highlighter/dist/esm/languages/prism/tsx";
import typescript from "react-syntax-highlighter/dist/esm/languages/prism/typescript";
import yaml from "react-syntax-highlighter/dist/esm/languages/prism/yaml";
import type { ThemeMode } from "./index";

SyntaxHighlighter.registerLanguage("bash", bash);
SyntaxHighlighter.registerLanguage("css", css);
SyntaxHighlighter.registerLanguage("docker", docker);
SyntaxHighlighter.registerLanguage("go", go);
SyntaxHighlighter.registerLanguage("graphql", graphql);
SyntaxHighlighter.registerLanguage("javascript", javascript);
SyntaxHighlighter.registerLanguage("json", json);
SyntaxHighlighter.registerLanguage("jsx", jsx);
SyntaxHighlighter.registerLanguage("lua", lua);
SyntaxHighlighter.registerLanguage("markdown", markdown);
SyntaxHighlighter.registerLanguage("python", python);
SyntaxHighlighter.registerLanguage("sql", sql);
SyntaxHighlighter.registerLanguage("swift", swift);
SyntaxHighlighter.registerLanguage("toml", toml);
SyntaxHighlighter.registerLanguage("tsx", tsx);
SyntaxHighlighter.registerLanguage("typescript", typescript);
SyntaxHighlighter.registerLanguage("yaml", yaml);

/* ---------- 语言显示名映射 ---------- */
const LANG_LABELS: Record<string, string> = {
  js: "JavaScript",
  jsx: "JSX",
  javascript: "JavaScript",
  ts: "TypeScript",
  tsx: "TSX",
  typescript: "TypeScript",
  py: "Python",
  python: "Python",
  css: "CSS",
  scss: "SCSS",
  less: "Less",
  html: "HTML",
  xml: "XML",
  json: "JSON",
  yaml: "YAML",
  yml: "YAML",
  md: "Markdown",
  mdx: "MDX",
  bash: "Bash",
  sh: "Shell",
  zsh: "Zsh",
  sql: "SQL",
  graphql: "GraphQL",
  go: "Go",
  lua: "Lua",
  dockerfile: "Dockerfile",
  toml: "TOML",
};

/* ---------- 语言标识色 ---------- */
const LANG_COLORS: Record<string, string> = {
  javascript: "#f7df1e",
  jsx: "#61dafb",
  typescript: "#3178c6",
  tsx: "#3178c6",
  python: "#3776ab",
  css: "#264de4",
  html: "#e34c26",
  json: "#292929",
  go: "#00add8",
  swift: "#fa7343",
  sql: "#e38c00",
  bash: "#4eaa25",
  shell: "#4eaa25",
};

/* ---------- 语言标识：首字母大写 ---------- */
function toTitleCase(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
}

/* ---------- Props ---------- */
interface CodeBlockProps {
  language?: string;
  filename?: string;
  theme: ThemeMode;
  children: string;
  showLineNumbers?: boolean;
}

export default function CodeBlock({
  language = "",
  filename,
  theme,
  children,
  showLineNumbers = true,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(children);
    } catch {
      // fallback
      const ta = document.createElement("textarea");
      ta.value = children;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
  }, [children]);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const langKey = language.toLowerCase();
  const label = LANG_LABELS[langKey] || toTitleCase(language) || "Text";
  const dotColor = LANG_COLORS[langKey] || (theme === "dark" ? "#888" : "#aaa");
  const syntaxTheme = theme === "dark" ? oneDark : oneLight;
  const lineCount = children.trim().split("\n").length;

  return (
    <div className="my-[1.5em] rounded-lg overflow-hidden border border-(--md-border)">
      {/* ---- 眉头 ---- */}
      <div className="flex items-center justify-between px-4 py-[0.55em] bg-(--md-code-header-bg) border-b border-(--md-border)">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="size-2 rounded-full shrink-0 shadow-[0_0_0_2px_var(--md-code-header-bg)]"
            style={{ background: dotColor }}
          />
          {filename ? (
            <span className="font-(family-name:--md-font-mono) text-[0.72rem] text-(--md-text-muted) truncate">
              {filename}
            </span>
          ) : (
            <span className="font-(family-name:--md-font-mono) text-xs tracking-wider text-(--md-code-header-text)">
              {label}
            </span>
          )}
        </div>
        <button
          className={
            "flex items-center gap-[0.35em] px-[0.65em] py-[0.3em] border rounded-[5px] bg-transparent font-(family-name:--md-font-mono) text-[0.7rem] cursor-pointer whitespace-nowrap shrink-0 transition-all duration-200 " +
            (copied
              ? "text-green-500 border-green-500"
              : "border-(--md-border) text-(--md-code-header-text) hover:bg-(--md-code-copy-hover) hover:text-(--md-text) hover:border-(--md-text-muted)")
          }
          onClick={handleCopy}
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <CheckIcon /> Copied
            </>
          ) : (
            <>
              <CopyIcon /> Copy
            </>
          )}
        </button>
      </div>

      {/* ---- 代码 ---- */}
      <div className="bg-(--md-code-body-bg) overflow-x-auto">
        <SyntaxHighlighter
          language={language || "text"}
          style={syntaxTheme}
          showLineNumbers={showLineNumbers && lineCount > 3}
          customStyle={{
            margin: 0,
            padding: "1.2rem 1.4rem",
            fontSize: "0.84rem",
            lineHeight: 1.75,
            background: "transparent",
            borderRadius: 0,
            fontFamily: "var(--md-font-mono)",
          }}
          codeTagProps={{
            style: {
              fontFamily: "var(--md-font-mono)",
            },
          }}
          lineNumberStyle={{
            minWidth: "2.5em",
            paddingRight: "1em",
            color: theme === "dark" ? "#444" : "#ccc",
            fontSize: "0.72rem",
            userSelect: "none",
            fontFamily: "var(--md-font-mono)",
          }}
        >
          {children.trimEnd()}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}

/* ---------- 小图标 ---------- */
function CopyIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
