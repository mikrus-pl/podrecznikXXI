import type { CSSProperties } from "react";
import { MiniMarkdown } from "../MiniMarkdown";

export interface CalloutSpec {
  kind?: "definicja" | "zapamietaj" | "ciekawostka" | "uwaga" | "wskazowka";
  title?: string;
  text: string;
}

const KINDS = {
  definicja: { icon: "§", label: "Definicja", color: "var(--cyan)" },
  zapamietaj: { icon: "★", label: "Zapamiętaj", color: "var(--lime)" },
  ciekawostka: { icon: "✺", label: "Ciekawostka", color: "var(--pink)" },
  uwaga: { icon: "!", label: "Uwaga", color: "var(--sun)" },
  wskazowka: { icon: "➜", label: "Wskazówka", color: "var(--violet)" },
} as const;

export function Callout({ spec }: { spec: CalloutSpec }) {
  const k = KINDS[spec.kind ?? "zapamietaj"] ?? KINDS.zapamietaj;
  return (
    <aside className="callout" style={{ "--c": k.color } as CSSProperties}>
      <span className="callout-icon">{k.icon}</span>
      <div>
        <strong className="callout-title">{spec.title ?? k.label}</strong>
        <MiniMarkdown text={spec.text} />
      </div>
    </aside>
  );
}
