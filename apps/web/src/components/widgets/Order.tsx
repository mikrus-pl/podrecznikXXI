import { useMemo, useState } from "react";
import { MiniMarkdown } from "../MiniMarkdown";

export interface OrderSpec {
  title?: string;
  task?: string;
  /** elementy w POPRAWNEJ kolejności – widżet sam je pomiesza */
  items: string[];
}

/** Ułóż w kolejności: przesuwaj elementy strzałkami, potem sprawdź. */
export function Order({ spec }: { spec: OrderSpec }) {
  const items = spec.items ?? [];
  const initial = useMemo(() => {
    const idx = items.map((_, i) => i);
    // deterministyczne mieszanie: odwrócenie par – nigdy nie zostawia poprawnej kolejności (dla n ≥ 2)
    for (let i = 0; i + 1 < idx.length; i += 2) [idx[i], idx[i + 1]] = [idx[i + 1]!, idx[i]!];
    if (idx.length % 2 === 1 && idx.length > 2) [idx[0], idx[idx.length - 1]] = [idx[idx.length - 1]!, idx[0]!];
    return idx;
  }, [items]);
  const [order, setOrder] = useState(initial);
  const [checked, setChecked] = useState(false);
  const correct = order.every((v, i) => v === i);

  const move = (pos: number, d: number) => {
    const t = pos + d;
    if (t < 0 || t >= order.length) return;
    setChecked(false);
    setOrder((o) => {
      const n = [...o];
      [n[pos], n[t]] = [n[t]!, n[pos]!];
      return n;
    });
  };

  return (
    <div className={`widget order${checked && correct ? " is-hit" : ""}`}>
      <div className="widget-label">
        <span>⇅</span> {spec.title ?? "Ułóż w kolejności"}
      </div>
      {spec.task && (
        <p className="fraction-task">
          <MiniMarkdown text={spec.task} inline />
        </p>
      )}
      <ol className="order-list">
        {order.map((v, pos) => (
          <li key={v} className={`order-item${checked ? (v === pos ? " ok" : " bad") : ""}`}>
            <span className="order-n mono">{pos + 1}</span>
            <span className="grow">
              <MiniMarkdown text={items[v]!} inline glossary={false} />
            </span>
            <button className="btn btn-sm btn-ghost" onClick={() => move(pos, -1)} disabled={pos === 0} aria-label="Przesuń w górę">
              ↑
            </button>
            <button
              className="btn btn-sm btn-ghost"
              onClick={() => move(pos, 1)}
              disabled={pos === order.length - 1}
              aria-label="Przesuń w dół"
            >
              ↓
            </button>
          </li>
        ))}
      </ol>
      <div className="row wrap">
        <button className="btn btn-sm btn-primary" onClick={() => setChecked(true)}>
          Sprawdź
        </button>
        {checked && correct && (
          <button
            className="btn btn-sm"
            onClick={() => {
              setOrder(initial);
              setChecked(false);
            }}
          >
            ↺ Od nowa
          </button>
        )}
        {checked && <strong className={correct ? "ok-text" : "warn-text"}>{correct ? "✓ Idealnie!" : "Jeszcze nie – popraw czerwone pozycje."}</strong>}
      </div>
    </div>
  );
}
