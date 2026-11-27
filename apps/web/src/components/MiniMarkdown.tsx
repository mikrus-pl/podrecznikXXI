import ReactMarkdown from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";

const remarkPlugins = [remarkGfm, remarkMath];
const rehypePlugins = [rehypeKatex];

/** Markdown + wzory ($…$) wewnątrz widżetów. `inline` usuwa otaczający akapit. */
export function MiniMarkdown({ text, inline }: { text: string; inline?: boolean }) {
  return (
    <ReactMarkdown
      remarkPlugins={remarkPlugins}
      rehypePlugins={rehypePlugins}
      components={inline ? { p: ({ children }) => <>{children}</> } : undefined}
    >
      {String(text ?? "")}
    </ReactMarkdown>
  );
}
