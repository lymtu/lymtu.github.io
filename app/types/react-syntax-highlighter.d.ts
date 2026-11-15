declare module "react-syntax-highlighter" {
  import type { CSSProperties, ComponentType } from "react";

  interface SyntaxHighlighterProps {
    language?: string;
    style?: Record<string, CSSProperties>;
    customStyle?: CSSProperties;
    codeTagProps?: { style?: CSSProperties };
    lineNumberStyle?: CSSProperties | ((lineNumber: number) => CSSProperties);
    showLineNumbers?: boolean;
    wrapLines?: boolean;
    startingLineNumber?: number;
    children?: string;
  }

  type SyntaxHighlighterComponent = ComponentType<SyntaxHighlighterProps> & {
    registerLanguage(name: string, language: unknown): void;
    alias(name: string, aliases: string | string[]): void;
  };

  const SyntaxHighlighter: SyntaxHighlighterComponent;
  export const Prism: SyntaxHighlighterComponent;
  export const PrismLight: SyntaxHighlighterComponent;
  export const PrismAsync: SyntaxHighlighterComponent;
  export const PrismAsyncLight: SyntaxHighlighterComponent;
  export default SyntaxHighlighter;
}

declare module "react-syntax-highlighter/dist/esm/styles/prism" {
  import type { CSSProperties } from "react";

  export const oneDark: Record<string, CSSProperties>;
  export const oneLight: Record<string, CSSProperties>;
}

declare module "react-syntax-highlighter/dist/esm/styles/prism/one-dark" {
  import type { CSSProperties } from "react";

  const style: Record<string, CSSProperties>;
  export default style;
}

declare module "react-syntax-highlighter/dist/esm/styles/prism/one-light" {
  import type { CSSProperties } from "react";

  const style: Record<string, CSSProperties>;
  export default style;
}

declare module "react-syntax-highlighter/dist/esm/languages/prism/*" {
  const language: unknown;
  export default language;
}
