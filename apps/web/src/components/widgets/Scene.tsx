import { Segmented } from "../Segmented";
import { Component, Suspense, useContext, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { MiniMarkdown } from "../MiniMarkdown";
import { getScene } from "../../scenes/registry";
import { SceneContext, ScenePausedContext, type SceneState, type SceneStepInfo, type ScenePartInfo, type Vec3 } from "../../scenes/kit/context";
import "./scene.css";

export interface SceneSpec {
  /** <przedmiot>/<nazwa> → apps/web/src/scenes/<przedmiot>/<nazwa>.scene.tsx */
  model: string;
  title?: string;
  /** krótka instrukcja pod tytułem */
  caption?: string;
  /** Pytanie do własnej próby, gdy uczeń zmieni parametry przykładu. */
  experiment?: string;
  /** Pierwsza kontrolka wybiera krok. Pozostałe warunki porównania zachowują wartości. */
  syncSteps?: boolean;
  height?: number;
  /** elementy do odkrycia (klikalne) */
  parts?: { id: string; name: string; text?: string }[];
  /** przewodnik krok po kroku */
  steps?: {
    title?: string;
    text: string;
    focus?: string | null;
    state?: Record<string, unknown>;
    camera?: Vec3;
    target?: Vec3;
    distance?: number;
  }[];
  /** parametry przekazywane scenie */
  params?: Record<string, unknown>;
  /** czy pokazywać numerowane znaczniki (domyślnie tak) */
  markers?: boolean;
  /** od czego zacząć, gdy są i kroki, i elementy */
  start?: "steps" | "explore";
  /** suwaki, przełączniki i wybory – ich wartości trafiają do stanu sceny (`useSceneValue(id)`) */
  controls?: SceneControl[];
}

export interface SceneControl {
  id: string;
  label: string;
  type?: "slider" | "toggle" | "choice";
  min?: number;
  max?: number;
  step?: number;
  value?: number | boolean | string;
  unit?: string;
  /** Czas jednokrotnego odtworzenia zakresu suwaka na życzenie ucznia. */
  playbackSeconds?: number;
  options?: { value: string | number; label: string }[];
}

function initialValue(c: SceneControl): unknown {
  if (c.value !== undefined) return c.value;
  if (c.type === "toggle") return false;
  if (c.type === "choice") return c.options?.[0]?.value ?? null;
  return c.min ?? 0;
}

const fmt = (v: number) => v.toLocaleString("pl-PL", { maximumFractionDigits: 2 });

function Controls({
  controls,
  values,
  set,
}: {
  controls: SceneControl[];
  values: Record<string, unknown>;
  set(id: string, v: unknown): void;
}) {
  return (
    <div className="scene-controls">
      {controls.map((c) => {
        const v = values[c.id];
        if (c.type === "toggle")
          return (
            <button key={c.id} className={`scene-toggle${v ? " is-on" : ""}`} onClick={() => set(c.id, !v)} aria-pressed={!!v}>
              <span className="scene-toggle-knob" aria-hidden="true" />
              {c.label}
            </button>
          );
        if (c.type === "choice")
          return (
            <div key={c.id} className="scene-choice" role="group" aria-label={c.label}>
              <span className="scene-control-label">{c.label}</span>
              <Segmented>
                {(c.options ?? []).map((o) => (
                  <button key={String(o.value)} aria-pressed={v === o.value} onClick={() => set(c.id, o.value)}>
                    {o.label}
                  </button>
                ))}
              </Segmented>
            </div>
          );
        const num = typeof v === "number" ? v : Number(v ?? 0);
        const min = c.min ?? 0;
        const max = c.max ?? 100;
        return (
          <label key={c.id} className="scene-slider" style={{ "--p": `${((num - min) / (max - min || 1)) * 100}%` } as CSSProperties}>
            <span className="scene-control-label">{c.label}</span>
            <input type="range" min={min} max={max} step={c.step ?? 1} value={num} onChange={(e) => set(c.id, Number(e.target.value))} />
            <output>
              {fmt(num)}
              {c.unit ? ` ${c.unit}` : ""}
            </output>
          </label>
        );
      })}
    </div>
  );
}

class SceneBoundary extends Component<{ children: ReactNode }, { error: string | null }> {
  override state = { error: null as string | null };
  static getDerivedStateFromError(err: Error) {
    return { error: err.message };
  }
  override render() {
    if (this.state.error)
      return (
        <div className="scene-fallback">
          Nie udało się wyświetlić modelu.
          <br />
          <span className="mono dim">{this.state.error}</span>
        </div>
      );
    return this.props.children;
  }
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/** Scena interaktywna: model 3D (three.js) lub rysunek SVG z klikalnymi elementami i przewodnikiem krok po kroku. */
export function Scene({ spec }: { spec: SceneSpec }) {
  const SceneComponent = getScene(spec.model);
  const steps = spec.steps ?? [];
  const partList = spec.parts ?? [];
  const hasSteps = steps.length > 0;
  const hasParts = partList.length > 0;

  const [mode, setMode] = useState<"steps" | "explore">(hasSteps && spec.start !== "explore" ? "steps" : "explore");
  const [step, setStep] = useState(0);
  const [active, setActiveRaw] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [visited, setVisited] = useState<Set<string>>(() => new Set());
  const [fullscreen, setFullscreen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const anchors = useRef(new Map()).current;
  const markerEls = useRef(new Map<string, HTMLElement>()).current;
  const reduced = useReducedMotion();
  const paused = useContext(ScenePausedContext);
  const controls = spec.controls ?? [];
  const [values, setValues] = useState<Record<string, unknown>>(() => Object.fromEntries(controls.map((c) => [c.id, initialValue(c)])));

  const [playing, setPlaying] = useState<string | null>(null);
  const playback = controls.find(c => c.id === playing);
  const { min, max, step: increment, playbackSeconds } = playback ?? {};
  useEffect(() => {
    if (paused || !playing || !playbackSeconds || min === undefined || max === undefined || !increment) return;
    const start = Number(values[playing]);
    const from = start === max ? min : start;
    const duration = playbackSeconds * 1000;
    const origin = performance.now();
    let frame: number;
    let previous = start;
    const advance = (time: number) => {
      const position = from + Math.max(0, time - origin) / duration * (max - min);
      const next = position >= max ? max : Number((min + increment * Math.floor((position - min) / increment)).toFixed(8));
      if (next !== previous) {
        setValues(old => ({ ...old, [playing]: next }));
        previous = next;
      }
      if (next < max) frame = requestAnimationFrame(advance);
      else setPlaying(null);
    }
    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, [paused, playing, min, max, increment, playbackSeconds]); // values odczytujemy tylko w chwili uruchomienia

  const parts = useMemo(() => {
    const m = new Map<string, ScenePartInfo>();
    partList.forEach((p, i) => m.set(p.id, { ...p, n: i + 1 }));
    return m;
  }, [partList]);

  const stepInfo: SceneStepInfo | null = mode === "steps" && hasSteps ? (steps[Math.min(step, steps.length - 1)] ?? null) : null;
  const focus = stepInfo?.focus ?? null;

  const markVisited = (id: string | null) => {
    if (!id || !parts.has(id)) return;
    setVisited((v) => (v.has(id) ? v : new Set(v).add(id)));
  };

  useEffect(() => markVisited(focus), [focus]); // eslint-disable-line react-hooks/exhaustive-deps

  // Krok przewodnika może ustawić suwaki (np. state: { temperatura: 80 }) – ale tylko w chwili wejścia w krok.
  // Zależność od treści stanu, a nie od obiektu kroku: opis sceny bywa parsowany na nowo przy każdym renderze
  // (np. podczas przewijania strony) i wtedy to, co uczeń sam przestawił, wracałoby do ustawień kroku.
  const preset = stepInfo?.state;
  const trialText = preset && controls.some(({ id }) => id in preset && preset[id] !== values[id])
    ? spec.experiment : undefined;
  const ownTrial = spec.syncSteps && !!trialText;
  const question = spec.syncSteps && step === steps.length - 1 ? spec.experiment : trialText;
  function changeControl(id: string, value: unknown) {
    setPlaying(null);
    if (spec.syncSteps && id === controls[0]?.id) {
      const match = steps.findIndex((s) => s.state?.[id] === value);
      if (match >= 0) setStep(match);
    }
    setValues((old) => ({ ...old, [id]: value }));
  }
  function restorePreset() {
    setPlaying(null);
    if (!preset) return;
    const patch = Object.fromEntries(Object.entries(preset).filter(([k]) => controls.some((c) => c.id === k)));
    if (Object.keys(patch).length) setValues((v) => ({ ...v, ...patch }));
  }
  const stepStateKey = stepInfo?.state ? JSON.stringify(stepInfo.state) : "";
  useEffect(() => {
    restorePreset();
  }, [mode, step, stepStateKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const setActive = (id: string | null) => {
    setActiveRaw(id);
    markVisited(id);
    if (id && mode === "steps" && hasParts) setMode("explore");
  };

  // Podpisy i odczyty nad modelem 3D to zwykły HTML o stałej wielkości – na dużej scenie (szeroki ekran, pełny ekran)
  // byłyby drobne. Podajemy stylom skalę względem sceny wyjściowej 700 × 440 px.
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const k = Math.min(el.clientWidth / 700, el.clientHeight / 440);
      el.style.setProperty("--scene-ui", String(Math.round(Math.min(2, Math.max(1, k)) * 100) / 100));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const on = () => setFullscreen(document.fullscreenElement === rootRef.current);
    document.addEventListener("fullscreenchange", on);
    return () => document.removeEventListener("fullscreenchange", on);
  }, []);

  const ctx: SceneState = {
    active: mode === "explore" ? active : null,
    hovered,
    setActive,
    setHovered,
    parts,
    visited,
    step: mode === "steps" ? step : -1,
    stepInfo,
    state: { ...(spec.params ?? {}), ...(stepInfo?.state ?? {}), ...values },
    setValue: (key, value) => setValues((o) => (o[key] === value ? o : { ...o, [key]: value })),
    focus,
    motion: reduced || paused ? 0 : 1,
    showMarkers: spec.markers !== false && mode === "explore",
    anchors,
    markerEls,
  };

  if (!SceneComponent) {
    return (
      <div className="widget widget-error">
        <div className="widget-label">⚠ Nie ma sceny „{spec.model}”</div>
        <p className="muted">
          Brakuje pliku <code>apps/web/src/scenes/{spec.model}.scene.tsx</code>.
        </p>
      </div>
    );
  }

  const activeInfo = ctx.active ? parts.get(ctx.active) : undefined;
  const hoverInfo = hovered && hovered !== ctx.active ? parts.get(hovered) : undefined;
  const doneAll = hasParts && visited.size >= parts.size;

  return (
    <div ref={rootRef} className={`widget scene-widget${fullscreen ? " is-fullscreen" : ""}`}>
      <div className="scene-head">
        <div className={spec.syncSteps ? "widget-label scene-scientific-title" : "widget-label"}>
          <span>◈</span> {spec.title ?? "Model"}
        </div>
        <div className="row" style={{ gap: 6 }}>
          {hasSteps && hasParts && (
            <Segmented className="segmented scene-tabs" role="tablist" aria-label="Tryb pracy z modelem">
              <button role="tab" aria-selected={mode === "steps"} onClick={() => setMode("steps")}>
                Krok po kroku
              </button>
              <button
                role="tab"
                aria-selected={mode === "explore"}
                onClick={() => {
                  setActiveRaw(null);
                  setMode("explore");
                }}
              >
                Odkrywaj
              </button>
            </Segmented>
          )}
          <button
            className="btn btn-sm scene-fs"
            onClick={() => (fullscreen ? document.exitFullscreen() : rootRef.current?.requestFullscreen?.())}
            aria-label={fullscreen ? "Zamknij pełny ekran" : "Powiększ na pełny ekran"}
            title={fullscreen ? "Zamknij pełny ekran (Esc)" : "Powiększ na pełny ekran"}
          >
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {fullscreen ? <path d="M7.5 3v4.5H3M12.5 3v4.5H17M7.5 17v-4.5H3M12.5 17v-4.5H17" /> : <path d="M3 7.5V3h4.5M17 7.5V3h-4.5M3 12.5V17h4.5M17 12.5V17h-4.5" />}
            </svg>
            <span>{fullscreen ? "Zamknij" : "Powiększ"}</span>
          </button>
        </div>
      </div>
      {spec.caption && (
        <p className="scene-caption">
          <MiniMarkdown text={spec.caption} inline />
        </p>
      )}

      <div className="scene-layout">
        <div className="scene-main">
          <div ref={stageRef} className="scene-stage" style={{ "--stage-h": `${spec.height ?? 440}px` } as CSSProperties}>
            <SceneContext.Provider value={ctx}>
              <SceneBoundary>
                <Suspense fallback={<div className="scene-loading">wczytuję model…</div>}>
                  <SceneComponent />
                </Suspense>
              </SceneBoundary>
            </SceneContext.Provider>
            {ctx.showMarkers && hasParts && (
              <div className="scene-markers">
                {partList.map((p, i) => {
                  const on = ctx.active === p.id;
                  return (
                    <button
                      key={p.id}
                      ref={(el) => {
                        if (el) markerEls.set(p.id, el);
                        else markerEls.delete(p.id);
                      }}
                      hidden
                      type="button"
                      className={`scene-marker${on ? " is-active" : ""}${hovered === p.id ? " is-hover" : ""}${visited.has(p.id) ? " is-visited" : ""}`}
                      onClick={() => setActive(on ? null : p.id)}
                      onPointerEnter={() => setHovered(p.id)}
                      onPointerLeave={() => setHovered(null)}
                      aria-label={`${i + 1}. ${p.name}`}
                      aria-pressed={on}
                    >
                      <span className="scene-marker-dot">{visited.has(p.id) && !on ? "✓" : i + 1}</span>
                      <span className="scene-marker-name">{p.name}</span>
                    </button>
                  );
                })}
              </div>
            )}
            {hoverInfo && <div className="scene-hover-pill">{hoverInfo.name}</div>}
          </div>
          {controls.length > 0 && <Controls controls={controls} values={values} set={changeControl} />}
          {controls.filter(c => c.playbackSeconds).map(c => (
            <div key={c.id} className="scene-playback">
              <button type="button" className="btn btn-sm" onClick={() => setPlaying(playing === c.id ? null : c.id)}>
                {playing === c.id ? "Pauza" : values[c.id] === c.max ? "Odtwórz ponownie" : "Odtwórz"}
              </button>
              <button type="button" className="btn btn-sm" onClick={() => {
                setPlaying(null);
                setValues(old => ({ ...old, [c.id]: c.min }));
              }}>Wróć na start</button>
            </div>
          ))}
        </div>

        <div className="scene-panel">
          {mode === "steps" && stepInfo ? (
            <div className="scene-step" key={step}>
              <div className="scene-step-top">
                <span className="scene-step-count">
                  krok {step + 1} / {steps.length}
                </span>
                <div className="scene-dots" aria-hidden="true">
                  {steps.map((_, i) => (
                    <span key={i} className={i === step ? "is-on" : i < step ? "is-past" : ""} />
                  ))}
                </div>
              </div>
              {!ownTrial && stepInfo.title && <h4 className="scene-step-title">{stepInfo.title}</h4>}
              {!ownTrial && (
                <div className="scene-step-text" aria-live="polite">
                  <MiniMarkdown text={stepInfo.text} />
                </div>
              )}
              {question && !playing && (
                <div className="scene-trial" aria-live="polite">
                  <strong className="scene-trial-tag">Twoja próba</strong>
                  <div className="scene-trial-text">
                    <MiniMarkdown text={question} />
                  </div>
                  {trialText && <button type="button" className="btn btn-sm" onClick={restorePreset}>Przywróć ustawienia kroku</button>}
                </div>
              )}
              <div className="scene-step-nav">
                <button className="btn btn-sm" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
                  ← Wstecz
                </button>
                {step < steps.length - 1 ? (
                  <button className="btn btn-sm btn-primary" onClick={() => setStep((s) => s + 1)}>
                    Dalej →
                  </button>
                ) : hasParts ? (
                  <button className="btn btn-sm btn-primary" onClick={() => setMode("explore")}>
                    Teraz Ty: odkrywaj →
                  </button>
                ) : (
                  <button className="btn btn-sm" onClick={() => setStep(0)}>
                    ↺ Od początku
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="scene-explore">
              {hasParts && (
                <div className="scene-progress">
                  <span>{doneAll ? "✓ Wszystko odkryte!" : `Odkryto ${visited.size} z ${parts.size}`}</span>
                  <span className="scene-progress-bar">
                    <span style={{ width: `${(visited.size / Math.max(1, parts.size)) * 100}%` }} />
                  </span>
                </div>
              )}
              <div className="scene-info" key={activeInfo?.id ?? "none"}>
                {activeInfo ? (
                  <>
                    <h4>
                      <span className="scene-info-n">{activeInfo.n}</span> {activeInfo.name}
                    </h4>
                    {activeInfo.text && <MiniMarkdown text={activeInfo.text} />}
                  </>
                ) : (
                  <p className="muted">
                    {hasParts ? (spec.markers === false ? "Kliknij element modelu albo nazwę z listy." : "Kliknij element modelu, numerowany znacznik albo nazwę z listy.") : "Obracaj i przybliżaj model."}
                  </p>
                )}
              </div>
              {hasParts && (
                <ul className="scene-parts">
                  {partList.map((p, i) => (
                    <li key={p.id}>
                      <button
                        className={`${ctx.active === p.id ? "is-active" : ""}${visited.has(p.id) ? " is-visited" : ""}`}
                        onClick={() => setActive(ctx.active === p.id ? null : p.id)}
                        onPointerEnter={() => setHovered(p.id)}
                        onPointerLeave={() => setHovered(null)}
                        aria-pressed={ctx.active === p.id}
                      >
                        <span className="scene-part-n">{visited.has(p.id) && ctx.active !== p.id ? "✓" : i + 1}</span>
                        {p.name}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
