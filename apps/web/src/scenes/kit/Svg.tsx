import type { ReactNode, SVGProps } from "react";
import { partLook, useScene } from "./context";

/**
 * Sceny 2D (SVG) – ten sam widżet `scene`, te same `parts` i `steps` w YAML-u, tylko rysunek wektorowy
 * zamiast three.js. Dobre do schematów, wykresów, geometrii płaskiej.
 */

export interface SvgStageProps extends SVGProps<SVGSVGElement> {
  /** viewBox, np. "0 0 800 500" */
  viewBox: string;
  children: ReactNode;
}

export function SvgStage({ viewBox, children, className, ...rest }: SvgStageProps) {
  const scene = useScene();
  return (
    <svg
      viewBox={viewBox}
      className={`scene-svg${className ? ` ${className}` : ""}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) scene.setActive(null);
      }}
      {...rest}
    >
      {children}
    </svg>
  );
}

export interface SvgPartProps extends Omit<SVGProps<SVGGElement>, "id"> {
  id: string;
  /** położenie numerowanego znacznika (współrzędne viewBox) */
  anchor?: [number, number];
  children: ReactNode;
}

/** Klikalny element rysunku SVG: podświetla się, przygasa, ma numerowany znacznik. */
export function SvgPart({ id, anchor, children, className, ...rest }: SvgPartProps) {
  const scene = useScene();
  const info = scene.parts.get(id);
  const look = partLook(scene, id);
  const cls = ["svg-part", look.active && "is-active", look.hovered && "is-hover", look.dimmed && "is-dimmed", className]
    .filter(Boolean)
    .join(" ");
  const select = () => scene.setActive(scene.active === id ? null : id);
  return (
    <g
      className={cls}
      onClick={(e) => {
        e.stopPropagation();
        select();
      }}
      onPointerEnter={() => scene.setHovered(id)}
      onPointerLeave={() => scene.setHovered(null)}
      {...rest}
    >
      {children}
      {info && anchor && scene.showMarkers && (
        <g
          className={`svg-marker${scene.visited.has(id) ? " is-visited" : ""}`}
          transform={`translate(${anchor[0]} ${anchor[1]})`}
          role="button"
          tabIndex={0}
          aria-label={`${info.n}. ${info.name}`}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              select();
            }
          }}
        >
          <circle r={22} className="svg-marker-pulse" />
          <circle r={19} className="svg-marker-dot" />
          <text textAnchor="middle" dy="0.35em">
            {scene.visited.has(id) && !look.active ? "✓" : info.n}
          </text>
        </g>
      )}
    </g>
  );
}
