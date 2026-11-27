import type { CSSProperties, ReactNode } from "react";
import type { Subject } from "@podrecznik/shared";
import { useSpotlight } from "../lib/hooks";
import "./ElementTile.css";

/** Przedmiot jako pierwiastek w „układzie okresowym przedmiotów”. */
export function ElementTile(props: {
  subject: Pick<Subject, "symbol" | "name" | "color"> & { id?: string };
  number?: number | string;
  mass?: ReactNode;
  badges?: ReactNode;
  selected?: boolean;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  as?: "button" | "div";
  title?: string;
}) {
  const ref = useSpotlight<HTMLButtonElement & HTMLDivElement>();
  const { subject, number, mass, badges, selected, disabled, size = "md", onClick } = props;
  const style = { "--el": subject.color } as CSSProperties;
  const content = (
    <>
      <span className="el-number mono">{number ?? ""}</span>
      <span className="el-badges">{badges}</span>
      <span className="el-symbol">{subject.symbol}</span>
      <span className="el-name">{subject.name}</span>
      {mass !== undefined && <span className="el-mass mono">{mass}</span>}
    </>
  );
  const cls = `element spotlight el-${size}${selected ? " is-selected" : ""}${disabled ? " is-disabled" : ""}`;
  if (props.as === "div" || !onClick) {
    return (
      <div ref={ref} className={cls} style={style} title={props.title}>
        {content}
      </div>
    );
  }
  return (
    <button
      ref={ref}
      type="button"
      className={cls}
      style={style}
      onClick={onClick}
      aria-pressed={selected}
      disabled={disabled}
      title={props.title}
    >
      {content}
    </button>
  );
}
