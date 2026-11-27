import { useMemo, useState, type CSSProperties } from "react";
import { plural, type TextbookChapter, type TextbookLesson } from "@podrecznik/shared";
import "./KnowledgeMap.css";
import { subjectTint } from "../lib/color";

const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const DOT_SPACING = 12;

interface Placed {
  lesson: TextbookLesson;
  chapterIndex: number;
  lessonIndex: number;
  x: number;
  y: number;
}

/**
 * „Mapa wiedzy” — galaktyka podręcznika: rozdziały to gwiazdy na orbicie wokół przedmiotu,
 * tematy to planety ułożone w spiralę słonecznika wokół swojego rozdziału.
 */
export function KnowledgeMap(props: {
  chapters: TextbookChapter[];
  color: string;
  symbol: string;
  isDone: (lessonId: string) => boolean;
  onSelect: (lesson: TextbookLesson, chapter: TextbookChapter) => void;
}) {
  const { chapters, color, symbol, isDone, onSelect } = props;
  const [hover, setHover] = useState<{ chapter: number; lesson?: number } | null>(null);

  const layout = useMemo(() => {
    const clusterR = chapters.map((c) => DOT_SPACING * Math.sqrt(Math.max(1, c.lessons.length)) + 26);
    const maxCluster = Math.max(40, ...clusterR);
    const n = Math.max(1, chapters.length);
    // promień orbity tak, by klastry się nie nakładały
    const needed = (n * (maxCluster * 2 + 16)) / (2 * Math.PI);
    const R = Math.max(160, needed);
    const width = 2 * (R + maxCluster + 44);
    const topPad = 96;
    const height = width + topPad;
    const cx = width / 2;
    const cy = width / 2 + topPad;
    const nodes = chapters.map((ch, i) => {
      const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
      const x = n === 1 ? cx : cx + R * Math.cos(a);
      const y = n === 1 ? cy : cy + R * Math.sin(a);
      const dots: Placed[] = ch.lessons.map((lesson, j) => {
        const rr = DOT_SPACING * Math.sqrt(j + 1) + 22;
        const t = j * GOLDEN + a;
        return { lesson, chapterIndex: i, lessonIndex: j, x: x + rr * Math.cos(t), y: y + rr * Math.sin(t) };
      });
      return { x, y, a, dots };
    });
    return { width, height, cx, cy, R, nodes };
  }, [chapters]);

  const hoveredChapter = hover ? chapters[hover.chapter] : undefined;
  const hoveredLesson = hover?.lesson !== undefined ? hoveredChapter?.lessons[hover.lesson] : undefined;

  return (
    <div className="kmap" style={{ "--el": subjectTint(color) } as CSSProperties}>
      <div className="kmap-info glass" aria-live="polite">
        {hoveredChapter ? (
          <>
            <span className="eyebrow">Rozdział {hover!.chapter + 1}</span>
            <strong>{hoveredChapter.title}</strong>
            {hoveredLesson ? (
              <span className="kmap-lesson">
                {hover!.chapter + 1}.{hover!.lesson! + 1} {hoveredLesson.title}
                {hoveredLesson.hasContent ? "" : " (w przygotowaniu)"}
              </span>
            ) : (
              <span className="muted">
                {hoveredChapter.lessons.length}{" "}
                {plural(hoveredChapter.lessons.length, "temat", "tematy", "tematów")}
              </span>
            )}
          </>
        ) : (
          <>
            <span className="eyebrow">mapa wiedzy</span>
            <span className="muted">Najedź na gwiazdę rozdziału albo planetę tematu. Kliknij kropkę, żeby otworzyć temat.</span>
          </>
        )}
      </div>
      <div className="kmap-legend" aria-hidden="true">
        <span>
          <i className="kmap-swatch content" /> gotowa lekcja
        </span>
        <span>
          <i className="kmap-swatch done" /> ukończona
        </span>
        <span>
          <i className="kmap-swatch" /> w planie
        </span>
      </div>
      <svg viewBox={`0 0 ${layout.width} ${layout.height}`} className="kmap-svg" role="group" aria-label="Mapa wiedzy podręcznika">
        <defs>
          <radialGradient id="kmap-core" cx="40%" cy="35%" r="70%">
            <stop offset="0" stopColor="#fff" />
            <stop offset=".25" stopColor={color} />
            <stop offset="1" stopColor="#120f2a" />
          </radialGradient>
          <filter id="kmap-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx={layout.cx} cy={layout.cy} r={layout.R} className="kmap-orbit" />
        <circle cx={layout.cx} cy={layout.cy} r={layout.R * 0.55} className="kmap-orbit faint" />

        {layout.nodes.map((n, i) => (
          <line
            key={`l${i}`}
            x1={layout.cx}
            y1={layout.cy}
            x2={n.x}
            y2={n.y}
            className={`kmap-spoke${hover?.chapter === i ? " on" : ""}`}
          />
        ))}

        <g className="kmap-center">
          <circle cx={layout.cx} cy={layout.cy} r={58} fill="url(#kmap-core)" filter="url(#kmap-glow)" />
          <text x={layout.cx} y={layout.cy} dominantBaseline="central" textAnchor="middle" className="kmap-symbol">
            {symbol}
          </text>
        </g>

        {layout.nodes.map((n, i) => {
          const ch = chapters[i]!;
          const done = ch.lessons.filter((l) => isDone(l.id)).length;
          return (
            <g
              key={ch.id}
              className={`kmap-cluster${hover && hover.chapter !== i ? " dim" : ""}`}
              onMouseLeave={() => setHover(null)}
            >
              {n.dots.map((d) => {
                const doneL = isDone(d.lesson.id);
                return (
                  <circle
                    key={d.lesson.id}
                    cx={d.x}
                    cy={d.y}
                    r={d.lesson.hasContent ? 6 : 4.2}
                    className={`kmap-dot${d.lesson.hasContent ? " content" : ""}${doneL ? " done" : ""}`}
                    style={{ animationDelay: `${(i * 0.06 + d.lessonIndex * 0.012).toFixed(3)}s` }}
                    tabIndex={0}
                    role="button"
                    aria-label={`${i + 1}.${d.lessonIndex + 1} ${d.lesson.title}`}
                    onMouseEnter={() => setHover({ chapter: i, lesson: d.lessonIndex })}
                    onFocus={() => setHover({ chapter: i, lesson: d.lessonIndex })}
                    onClick={() => onSelect(d.lesson, ch)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onSelect(d.lesson, ch);
                      }
                    }}
                  />
                );
              })}
              <g
                onMouseEnter={() => setHover({ chapter: i })}
                onFocus={() => setHover({ chapter: i })}
                onClick={() => setHover({ chapter: i })}
                tabIndex={0}
                role="button"
                aria-label={`Rozdział ${i + 1}: ${ch.title}`}
                className="kmap-node"
              >
                <circle cx={n.x} cy={n.y} r={19} className="kmap-node-bg" />
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={19}
                  className="kmap-node-ring"
                  strokeDasharray={`${(2 * Math.PI * 19 * done) / Math.max(1, ch.lessons.length)} 999`}
                  transform={`rotate(-90 ${n.x} ${n.y})`}
                />
                <text x={n.x} y={n.y} dominantBaseline="central" textAnchor="middle" className="kmap-node-label">
                  {i + 1}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
