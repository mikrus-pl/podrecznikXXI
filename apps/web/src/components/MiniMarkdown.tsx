import { useMemo, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import { Link } from "react-router";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { useGlossaryAnnotator } from "./GlossaryContext";

const remarkPlugins = [remarkGfm, remarkMath];
const rehypePlugins = [rehypeKatex];

/** Markdown + wzory ($…$) wewnątrz widżetów. `inline` usuwa otaczający akapit. */
export function MiniMarkdown({
  text,
  inline,
  glossary = true,
}: {
  text: string;
  inline?: boolean;
  glossary?: boolean;
}) {
  const annotate = useGlossaryAnnotator(glossary);
  const components = useMemo<Components>(
    () => ({
      p: ({ children }: { children?: ReactNode }) =>
        inline ? <>{annotate(children)}</> : <p>{annotate(children)}</p>,
      li: ({ children }: { children?: ReactNode }) => <li>{annotate(children)}</li>,
      // szeroka tabela w widżecie (np. w rozwiązaniu zadania) przewija się w swojej ramce, a nie rozpycha strony
      table: ({ children }: { children?: ReactNode }) => (
        <div className="table-wrap">
          <table>{children}</table>
        </div>
      ),
      a: ({ href, children }) => {
        if (href?.startsWith("/")) {
          return <Link to={href}>{children}</Link>;
        }
        const external = href?.startsWith("http");
        return (
          <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
            {children}
          </a>
        );
      },
    }),
    [inline, annotate],
  );

  return (
    <ReactMarkdown remarkPlugins={remarkPlugins} rehypePlugins={rehypePlugins} components={components}>
      {String(text ?? "")}
    </ReactMarkdown>
  );
}
