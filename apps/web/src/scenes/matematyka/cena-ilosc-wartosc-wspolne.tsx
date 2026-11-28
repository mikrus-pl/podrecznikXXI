/**
 * Wspólne drobiazgi scen zakupowych kl. IV (plik pomocniczy – bez `.scene`, więc nie jest sceną):
 * `cena-ilosc-wartosc`, `paragon`, `tabela-proporcji`. Bez three.js – tylko SVG.
 *
 * - kolory znaczeniowe zakupów (te same we wszystkich trzech scenach):
 *   ilość – niebieski (`P.x`), cena jednej sztuki – złoty (moneta), wartość / wynik – akcent,
 * - zapis kwot po polsku (przecinek dziesiętny, „zł”, grosze),
 * - kolorowa linia wzoru, przycisk w scenie, małe ikony towarów.
 */
import type { ReactNode } from "react";
import { FONT, P } from "./plansza";

export const ILOSC = P.x;
export const CENA = "#f2c94c";
export const WARTOSC = P.accent;
export const DARK = "#0b0a17";
export const MONO = "ui-monospace, 'SF Mono', Menlo, Consolas, monospace";

/** Kwota: całe złote bez groszy („3 zł”), inaczej dwa miejsca po przecinku („1,50 zł”). */
export function zl(v: number, zawszeGrosze = false): string {
  const r = Math.round(v * 100) / 100;
  if (Number.isInteger(r) && !zawszeGrosze) return `${r} zł`;
  return `${r.toFixed(2).replace(".", ",")} zł`;
}
/** Kwota jak na paragonie: zawsze dwa miejsca po przecinku, bez „zł”. */
export const kw = (v: number) => (Math.round(v * 100) / 100).toFixed(2).replace(".", ",");
/** Liczba groszy jako tekst („340 gr”). */
export const gr = (v: number) => `${Math.round(v * 100)} gr`;

/** Szacunkowa szerokość tekstu (Inter ok. 0,56 em na znak). */
export const tw = (s: string, fs: number, k = 0.56) => s.length * fs * k;
/** Rozmiar czcionki, przy którym tekst zmieści się w `maxW`. */
export const fit = (s: string, maxW: number, fs: number, k = 0.56) => Math.min(fs, maxW / Math.max(1, s.length * k));

export type Kawalek = { s: string; c?: string; b?: boolean };

/** Linia złożona z kolorowych kawałków (wzór), zmniejszana, gdy się nie mieści. */
export function Wzor({ parts, x, y, fs: fs0, maxW, anchor = "middle", weight = 700, opacity }: { parts: Kawalek[]; x: number; y: number; fs: number; maxW: number; anchor?: "middle" | "start" | "end"; weight?: number; opacity?: number }) {
  const len = parts.reduce((a, p) => a + p.s.length, 0);
  const fs = Math.min(fs0, maxW / (len * 0.56));
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={fs} fontWeight={weight} fontFamily={FONT} opacity={opacity} style={{ fontVariantNumeric: "tabular-nums" }}>
      {parts.map((p, i) => (
        <tspan key={i} fill={p.c ?? P.text} fontWeight={p.b === false ? 500 : undefined}>
          {p.s}
        </tspan>
      ))}
    </text>
  );
}

/** Przycisk w scenie (min. 40 jednostek wysokości), wzór: waga-rownan. */
export function Przycisk({ x, y, label, onClick, tone = P.accent, fs = 17, h = 42 }: { x: number; y: number; label: string; onClick: () => void; tone?: string; fs?: number; h?: number }) {
  const w = tw(label, fs) + 28;
  return (
    <g
      className="ciw-btn"
      role="button"
      aria-label={label}
      tabIndex={0}
      style={{ cursor: "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <rect x={x - w / 2} y={y} width={w} height={h} rx={h / 2} fill={tone} fillOpacity={0.14} stroke={tone} strokeWidth={1.6} />
      <text x={x} y={y + h / 2 + fs * 0.36} textAnchor="middle" fontSize={fs} fontWeight={600} fill={tone} fontFamily={FONT}>
        {label}
      </text>
    </g>
  );
}
export const szerPrzycisku = (label: string, fs = 17) => tw(label, fs) + 28;

export type Ikona = "woda" | "jablko" | "bulka" | "zeszyt" | "dlugopis" | "sok" | "bilet" | "jajko" | "kartonik" | "karton" | "orzechy";

/**
 * Prosta ikona towaru w pudełku s × s (środek u dołu w (0, 0), rysunek idzie w górę).
 * Spokojne, jednolite kolory – znaczenie niosą metki i monety, nie towary.
 */
export function Towar({ ikona, s, ghost = false }: { ikona: Ikona; s: number; ghost?: boolean }) {
  const st = ghost ? P.faint : P.line;
  const fill = ghost ? "none" : "rgba(242,241,248,0.10)";
  const sw = Math.max(1.2, s * 0.035);
  const k = s / 50;
  let g: ReactNode;
  switch (ikona) {
    case "woda":
      g = (
        <path d="M-9,0 L-9,-28 Q-9,-34 -4,-37 L-4,-44 L4,-44 L4,-37 Q9,-34 9,-28 L9,0 Z M-9,-22 L9,-22 M-9,-12 L9,-12" />
      );
      break;
    case "jablko":
      g = (
        <path d="M0,-30 C-6,-36 -20,-34 -20,-20 C-20,-8 -10,0 -5,0 C-2,0 -1,-2 0,-2 C1,-2 2,0 5,0 C10,0 20,-8 20,-20 C20,-34 6,-36 0,-30 Z M0,-30 Q1,-38 6,-42" />
      );
      break;
    case "bulka":
      g = <path d="M-21,0 Q-23,-22 0,-24 Q23,-22 21,0 Z M-8,-21 Q-6,-10 -9,-2 M8,-21 Q6,-10 9,-2" />;
      break;
    case "zeszyt":
      g = <path d="M-14,0 L-14,-40 L14,-40 L14,0 Z M-9,-40 L-9,0 M-4,-30 L9,-30 M-4,-24 L9,-24" />;
      break;
    case "dlugopis":
      g = <path d="M-3,0 L-5,-6 L-5,-40 L5,-40 L5,-6 L3,0 Z M-5,-34 L5,-34 M5,-38 L8,-38 L8,-22" />;
      break;
    case "sok":
      g = <path d="M-12,0 L-12,-30 L-6,-38 L6,-38 L12,-30 L12,0 Z M-12,-30 L12,-30 M6,-38 L6,-44 L9,-44" />;
      break;
    case "kartonik":
      g = <path d="M-8,0 L-8,-18 L-4,-23 L4,-23 L8,-18 L8,0 Z M-8,-18 L8,-18 M3,-23 L5,-30" />;
      break;
    case "karton":
      g = <path d="M-12,0 L-12,-34 L-6,-42 L6,-42 L12,-34 L12,0 Z M-12,-34 L12,-34 M6,-42 L6,-47 L9,-47" />;
      break;
    case "orzechy":
      g = <path d="M-14,0 Q-16,-16 -10,-30 L10,-30 Q16,-16 14,0 Z M-10,-30 L-12,-35 L12,-35 L10,-30 M-5,-16 a3,4 0 1,0 0.1,0 M5,-10 a3,4 0 1,0 0.1,0" />;
      break;
    case "bilet":
      g = <path d="M-18,-6 L-18,-30 L18,-30 L18,-6 Z M6,-30 L6,-6" strokeDasharray="" />;
      break;
    case "jajko":
      g = <path d="M0,-34 C-12,-34 -14,-14 -14,-10 C-14,-3 -8,0 0,0 C8,0 14,-3 14,-10 C14,-14 12,-34 0,-34 Z" />;
      break;
  }
  return (
    <g transform={`scale(${k})`} fill={fill} stroke={st} strokeWidth={sw / k} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={ghost ? "3 3" : undefined}>
      {g}
    </g>
  );
}

/** Moneta 1 zł widziana z boku (warstwa w stosie) – szerokość w, grubość h. */
export function Moneta({ x, y, w, h, pol = false }: { x: number; y: number; w: number; h: number; pol?: boolean }) {
  const ww = pol ? w * 0.72 : w;
  return <rect x={x - ww / 2} y={y - h} width={ww} height={Math.max(1, h - 1)} rx={h / 2} fill={CENA} fillOpacity={pol ? 0.6 : 0.88} stroke={DARK} strokeWidth={0.8} />;
}

export function CiwCss() {
  return (
    <style>{`
      .ciw-btn:hover rect { fill-opacity: .28; }
      .ciw-mv { transition: transform .55s cubic-bezier(.3,.7,.2,1), opacity .45s, width .55s cubic-bezier(.3,.7,.2,1), x .55s cubic-bezier(.3,.7,.2,1); }
      .ciw-row { cursor: pointer; }
      .ciw-row:hover .ciw-hl { fill-opacity: .08; }
      @media (prefers-reduced-motion: reduce) { .ciw-mv { transition: none; } }
    `}</style>
  );
}
