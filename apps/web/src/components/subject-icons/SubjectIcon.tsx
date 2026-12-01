import type { ComponentType } from "react";
import "./subject-icons.css";

/**
 * Animowana ikona przedmiotu – mały rysunek nawiązujący do treści (wahadło w fizyce, wycinek koła w matematyce).
 * Każdy przedmiot ma własny plik `icons/<id-przedmiotu>.tsx` (rejestracja automatyczna); zasady rysowania: README.md.
 * Kolor bierze z `--el`, więc wystarczy, że element nadrzędny ma kolor przedmiotu (klasa `tinted` + `--subject`).
 */

const modules = import.meta.glob<{ default: ComponentType }>("./icons/*.tsx", { eager: true });
const ICONS = new Map(Object.entries(modules).map(([path, m]) => [path.slice("./icons/".length, -".tsx".length), m.default]));

/** Identyfikatory przedmiotów, które mają własną ikonę. */
export const SUBJECT_ICON_IDS = [...ICONS.keys()].sort();

/** Przedmiot bez własnej ikony: otwarta książka. */
function Fallback() {
  return (
    <>
      <path className="si-soft" d="M6 12c6-2.4 12-2.2 18 1.2 6-3.4 12-3.6 18-1.2v24c-6-2.4-12-2.2-18 1.2-6-3.4-12-3.6-18-1.2z" />
      <path d="M6 12c6-2.4 12-2.2 18 1.2 6-3.4 12-3.6 18-1.2v24c-6-2.4-12-2.2-18 1.2-6-3.4-12-3.6-18-1.2z" />
      <path d="M24 13.2v24" />
      <path className="si-dim" d="M11 18.6c3-.7 5.8-.5 8.4.6M11 24.6c3-.7 5.8-.5 8.4.6M28.6 19.2c2.6-1.1 5.4-1.3 8.4-.6M28.6 25.2c2.6-1.1 5.4-1.3 8.4-.6" />
    </>
  );
}

export function SubjectIcon({
  subjectId,
  size = 72,
  still = false,
  className,
}: {
  subjectId: string;
  /** bok ikony w pikselach */
  size?: number;
  /** nieruchoma – w menu bocznym i na listach, gdzie ruch by rozpraszał */
  still?: boolean;
  className?: string;
}) {
  const Icon = ICONS.get(subjectId) ?? Fallback;
  return (
    <svg
      className={`si${className ? ` ${className}` : ""}`}
      data-icon={subjectId}
      data-motion={still ? "still" : undefined}
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <Icon />
    </svg>
  );
}
