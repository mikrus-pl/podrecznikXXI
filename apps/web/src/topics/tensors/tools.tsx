import "./tools.css";

export const number = (n: number, digits = 2) => n.toLocaleString("pl-PL", { maximumFractionDigits: digits });

export function Select({ label, names, index, change }: {
  label: string; names: readonly string[]; index: number; change: (index: number) => void;
}) {
  return <div className="tensor-choices" role="group" aria-label={label}>
    {names.map((name, i) => <button key={name} type="button" aria-pressed={i === index} onClick={() => change(i)}>{name}</button>)}
  </div>;
}

export function Gauge({ label, min, max, step = 1, value, change, display }: {
  label: string; min: number; max: number; step?: number; value: number; change: (n: number) => void; display?: string;
}) {
  return <label className="tensor-gauge">
    <span>{label}</span><output>{display ?? number(value)}</output>
    <input type="range" min={min} max={max} step={step} value={value} aria-label={label}
      aria-valuetext={display ?? number(value)} onChange={e => change(e.currentTarget.valueAsNumber)}/>
  </label>;
}

export function Bars({ rows, max }: { rows: { label: string; n: number; text: string }[]; max: number }) {
  return <div className="tensor-bars">{rows.map(({ label, n, text }) => <div key={label}>
    <span>{label}</span><i><i style={{width: `${100 * n / max}%`}}/></i><b>{text}</b>
  </div>)}</div>;
}
