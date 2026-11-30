import { useEffect, useMemo, useRef, type CSSProperties, type ReactNode } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { gradeLabel, plural, toRoman, type Level, type SchoolId, type SubjectOffer } from "@podrecznik/shared";
import { ElementTile } from "../components/ElementTile";
import { VersionStatusPill } from "../components/VersionStatusPill";
import { useCatalog, useImplementation, useOfferings } from "../lib/api";
import { useDocumentTitle, useTilt } from "../lib/hooks";
import { currentSchoolYear, variantLabel, versionYear } from "../lib/labels";
import "./Learn.css";

function Step(props: { n: string; title: string; hint?: ReactNode; locked?: boolean; children: ReactNode; id: string }) {
  return (
    <section id={props.id} className={`step${props.locked ? " is-locked" : ""}`} aria-disabled={props.locked}>
      <header className="step-head">
        <span className="step-num">{props.n}</span>
        <div>
          <h2>{props.title}</h2>
          {props.hint && <p className="muted step-hint">{props.hint}</p>}
        </div>
      </header>
      <div className="step-body">{props.children}</div>
    </section>
  );
}

function SchoolCard(props: { id: SchoolId; title: string; sub: string; range: string; selected: boolean; onClick: () => void; color: string }) {
  const ref = useTilt<HTMLButtonElement>(7);
  return (
    <button
      ref={ref}
      type="button"
      className={`school-card spotlight${props.selected ? " is-selected" : ""}`}
      style={{ "--accent": props.color } as CSSProperties}
      onClick={props.onClick}
      aria-pressed={props.selected}
    >
      <span className="school-range">{props.range}</span>
      <span className="school-title">{props.title}</span>
      <span className="muted">{props.sub}</span>
    </button>
  );
}

export function LearnPage() {
  useDocumentTitle("Nauka");
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const { data: catalog } = useCatalog();
  const { data: impl } = useImplementation();

  const v = params.get("v") ?? undefined;
  const s = (params.get("s") as SchoolId | null) ?? undefined;
  const g = params.get("g") ? Number(params.get("g")) : undefined;
  const subjectParam = params.get("subject") ?? undefined;
  const levelParam = (params.get("level") as Level | null) ?? null;
  const variantParam = params.get("variant");

  const offerings = useOfferings(v, s, g);
  const schoolYear = currentSchoolYear();

  const update = (patch: Record<string, string | number | null | undefined>, scrollTo?: string) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        for (const [k, val] of Object.entries(patch)) {
          if (val === null || val === undefined || val === "") next.delete(k);
          else next.set(k, String(val));
        }
        return next;
      },
      { replace: true },
    );
    if (scrollTo) {
      setTimeout(() => document.getElementById(scrollTo)?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
    }
  };

  const offer: SubjectOffer | undefined = offerings.data?.subjects.find((o) => o.subjectId === subjectParam);
  const levels = (offer?.levels ?? []).filter((l): l is Level => l !== null);
  const variants = (offer?.variants ?? []).filter((x): x is string => x !== null);
  const needsLevel = levels.length > 1;
  const needsVariant = variants.length > 1;
  const level: Level | null = levels.length === 1 ? levels[0]! : needsLevel ? (levelParam ?? null) : null;
  const variant = variants.length === 1 ? variants[0]! : needsVariant ? (variantParam ?? null) : null;
  const ready = Boolean(v && s && g && offer && (!needsLevel || level) && (!needsVariant || variant));

  const school = catalog?.schools.find((x) => x.id === s);
  const version = catalog?.versions.find((x) => x.versionId === v);
  const preselectedSubject = subjectParam ? catalog?.subjects.find((x) => x.id === subjectParam) : undefined;
  const outOfScope = new Set((catalog?.subjects ?? []).filter((x) => x.outOfScope).map((x) => x.id));

  const tocHref = useMemo(() => {
    if (!ready) return null;
    const q = new URLSearchParams();
    if (level) q.set("level", level);
    if (variant) q.set("variant", variant);
    const qs = q.toString();
    return `/podrecznik/${v}/${s}/${g}/${subjectParam}${qs ? `?${qs}` : ""}`;
  }, [ready, v, s, g, subjectParam, level, variant]);

  // Enter = otwórz spis treści
  const tocRef = useRef(tocHref);
  tocRef.current = tocHref;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" && e.target === document.body && tocRef.current) navigate(tocRef.current);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate]);

  const versionInForce = (school: SchoolId, grade: number) => impl?.matrix?.[schoolYear]?.[school]?.[String(grade)];

  return (
    <div className="learn page">
      <header className="learn-hero">
        <span className="eyebrow">moduł nauczania</span>
        <h1>
          Sekwencja <span className="gradient-text">startowa</span>
        </h1>
        <p className="muted">
          Wybierz podstawę programową, szkołę, klasę i przedmiot, aby otworzyć interaktywny spis treści. Każdy wybór zapisuje
          się w adresie strony – możesz go wysłać uczniom albo rodzicom.
        </p>
        <p className="learn-map-link">
          Nie wiesz, co już ma lekcje?{" "}
          <Link to="/mapa" className="step-link">
            Zobacz mapę podręczników →
          </Link>
        </p>
        {preselectedSubject && !g && (
          <p className="learn-preselected">
            Wybrany przedmiot: <strong>{preselectedSubject.name}</strong> – wskaż poniżej podstawę, szkołę i klasę.
          </p>
        )}
      </header>

      <Step
        id="krok-wersja"
        n="01"
        title="Podstawa programowa"
        hint={
          <>
            Rok wejścia w życie (bieżący rok szkolny: {schoolYear}). Nie wiesz, która obowiązuje?{" "}
            <Link to="/wersje" className="step-link">
              Sprawdź w kalkulatorze →
            </Link>
          </>
        }
      >
        <div className="versions">
          {(catalog?.versions ?? []).map((ver) => {
            const rollout = ver.rollout.filter((r) => r.schoolYear === schoolYear);
            return (
              <button
                key={ver.versionId}
                type="button"
                className={`version-card${v === ver.versionId ? " is-selected" : ""}`}
                aria-pressed={v === ver.versionId}
                onClick={() => update({ v: ver.versionId }, s ? (g ? "krok-przedmiot" : "krok-klasa") : "krok-szkola")}
              >
                <span className="version-year">{versionYear(ver.versionId)}</span>
                <VersionStatusPill status={ver.status} />
                <span className="version-name">{ver.shortName}</span>
                {rollout.length > 0 && (
                  <span className="version-rollout">
                    {schoolYear}:{" "}
                    {rollout.map((r) => `${r.school.toUpperCase()} ${r.grades.map((x) => (r.school === "sp" ? toRoman(x) : x)).join(", ")}`).join(" · ")}
                  </span>
                )}
                {!ver.verified && <span className="version-unverified">dane robocze</span>}
              </button>
            );
          })}
        </div>
        {version && (version.summary || version.highlights.length > 0) && (
          <details className="version-detail glass">
            <summary>Co zmienia {version.shortName}?</summary>
            <p>{version.summary}</p>
            {version.highlights.length > 0 && (
              <ul>
                {version.highlights.slice(0, 5).map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}
          </details>
        )}
      </Step>

      <Step id="krok-szkola" n="02" title="Szkoła" locked={!v}>
        <div className="schools">
          <SchoolCard
            id="sp"
            title="Szkoła podstawowa"
            sub="Klasy IV–VIII aż do egzaminu ósmoklasisty (klasy I–III poza planem projektu)."
            range="I–VIII"
            color="var(--lime)"
            selected={s === "sp"}
            onClick={() => update({ s: "sp", g: null, level: null, variant: null }, "krok-klasa")}
          />
          <SchoolCard
            id="lo"
            title="Liceum ogólnokształcące"
            sub="Zakres podstawowy i rozszerzony, droga do matury."
            range="1–4"
            color="var(--violet)"
            selected={s === "lo"}
            onClick={() => update({ s: "lo", g: null, level: null, variant: null }, "krok-klasa")}
          />
        </div>
      </Step>

      <Step id="krok-klasa" n="03" title="Klasa" locked={!s}>
        {school && (
          <div className="stages">
            {school.stages.map((stage) => {
              const stageOut = stage.id === "sp-1-3";
              return (
                <div key={stage.id} className={`stage${stageOut ? " is-out" : ""}`}>
                  <p className="eyebrow">
                    {stage.name}
                    {stageOut ? " · poza planem projektu" : ""}
                  </p>
                  <div className="grades">
                    {stage.grades.map((gr) => {
                      const inForce = s ? versionInForce(s, gr) : undefined;
                      return (
                        <button
                          key={gr}
                          type="button"
                          className={`grade-btn${g === gr ? " is-selected" : ""}`}
                          aria-pressed={g === gr}
                          aria-label={gradeLabel(school.id, gr)}
                          onClick={() => update({ g: gr }, "krok-przedmiot")}
                        >
                          <span className="grade-num">{school.id === "sp" ? toRoman(gr) : gr}</span>
                          {inForce && (
                            <span className={`grade-inforce${inForce === v ? " match" : ""}`} title={`W roku ${schoolYear} w tej klasie obowiązuje ${inForce}`}>
                              {schoolYear.slice(2, 4)}/{schoolYear.slice(7, 9)}: {inForce.replace("pp", "")}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Step>

      <Step
        id="krok-przedmiot"
        n="04"
        title="Przedmiot"
        locked={!g}
        hint={
          offerings.data && !offerings.data.notice
            ? `${offerings.data.subjects.length} ${plural(offerings.data.subjects.length, "przedmiot", "przedmioty", "przedmiotów")} w tej klasie · ★ opracowany podręcznik z lekcjami · wyszarzone – poza planem portalu`
            : undefined
        }
      >
        {offerings.isLoading && (
          <div className="subjects">
            {Array.from({ length: 10 }, (_, i) => (
              <div key={i} className="skeleton" style={{ aspectRatio: "1/1.08" }} />
            ))}
          </div>
        )}
        {offerings.data?.notice && <div className="empty">{offerings.data.notice}</div>}
        {offerings.data && offerings.data.subjects.length > 0 && (
          <div className="subjects">
            {/* przedmioty poza planem portalu (i całe kl. I–III SP) zostają w układzie, ale wyłączone i na końcu */}
            {[...offerings.data.subjects]
              .sort((a, b) => Number(outOfScope.has(a.subjectId) || a.stage === "sp-1-3") - Number(outOfScope.has(b.subjectId) || b.stage === "sp-1-3"))
              .map((o, i) => {
                const subj = catalog?.subjects.find((x) => x.id === o.subjectId) ?? {
                  id: o.subjectId,
                  name: o.name,
                  symbol: o.name.slice(0, 2),
                  color: "#c6ff3d",
                };
                const out = outOfScope.has(o.subjectId) || o.stage === "sp-1-3";
                const available = !out && (o.hasRequirements || o.hasCuratedTextbook);
                return (
                  <ElementTile
                    key={o.subjectId}
                    subject={subj}
                    number={i + 1}
                    size="md"
                    selected={subjectParam === o.subjectId}
                    disabled={!available}
                    title={
                      out
                        ? o.stage === "sp-1-3"
                          ? "Poza planem portalu – nie przygotowujemy lekcji dla klas I–III"
                          : "Poza planem portalu – nie przygotowujemy lekcji do tego przedmiotu"
                        : available
                          ? undefined
                          : "Wymagania tej podstawy są jeszcze importowane"
                    }
                    mass={out ? "poza planem" : available ? `${o.requirementCount} ${plural(o.requirementCount, "wymaganie", "wymagania", "wymagań")}` : "w przygotowaniu"}
                    badges={
                      <>
                        {o.isNew && <span className="mini new">NOWY</span>}
                        {!o.isNew && o.changed && <span className="mini" title={o.changeNote ?? "zmiany względem poprzedniej podstawy"}>Δ</span>}
                        {o.levels.includes("rozszerzony") && <span className="mini" title="dostępny zakres rozszerzony">R</span>}
                        {o.hasCuratedTextbook && <span className="mini" title="opracowany podręcznik z interaktywnymi lekcjami">★</span>}
                      </>
                    }
                    onClick={() => {
                      const hasExtra =
                        o.levels.filter((l) => l !== null).length > 1 || o.variants.filter((x) => x !== null).length > 1;
                      update({ subject: o.subjectId, level: null, variant: null }, hasExtra ? "krok-zakres" : undefined);
                    }}
                  />
                );
              })}
          </div>
        )}
        {offerings.data && offerings.data.subjects.length === 0 && !offerings.data.notice && (
          <div className="empty">Brak przedmiotów dla tej klasy w wybranej podstawie.</div>
        )}
      </Step>

      <Step id="krok-zakres" n="05" title="Zakres i wariant" locked={!offer} hint={!needsLevel && !needsVariant && offer ? "Ten przedmiot nie dzieli się na zakresy – możesz startować." : undefined}>
        {needsLevel && (
          <div className="levels">
            {(["podstawowy", "rozszerzony"] as const)
              .filter((l) => levels.includes(l))
              .map((l) => (
                <button
                  key={l}
                  type="button"
                  className={`level-card${level === l ? " is-selected" : ""}`}
                  aria-pressed={level === l}
                  onClick={() => update({ level: l })}
                >
                  <span className="level-letter">{l === "podstawowy" ? "P" : "R"}</span>
                  <span>
                    <strong>Zakres {l}</strong>
                    <span className="muted">
                      {l === "podstawowy" ? "Dla wszystkich uczniów – fundament przedmiotu." : "Pogłębiony – z myślą o maturze rozszerzonej i studiach."}
                    </span>
                  </span>
                </button>
              ))}
          </div>
        )}
        {needsVariant && (
          <div className="variants">
            {variants.map((x) => (
              <button
                key={x}
                type="button"
                className={`pill${variant === x ? " lime" : ""}`}
                style={{ height: 36, padding: "0 14px", fontSize: 13 }}
                aria-pressed={variant === x}
                onClick={() => update({ variant: x })}
              >
                <span className="mono">{x}</span> {variantLabel(x)}
              </button>
            ))}
          </div>
        )}
      </Step>

      <div className={`launch-dock glass${ready ? " is-ready" : ""}`}>
        <div className="dock-chips">
          <span className={`dock-chip${v ? " on" : ""}`}>{version ? `PP ${versionYear(version.versionId)}` : "podstawa"}</span>
          <span className={`dock-chip${s ? " on" : ""}`}>{school?.shortName ?? "szkoła"}</span>
          <span className={`dock-chip${g ? " on" : ""}`}>{g && s ? gradeLabel(s, g) : "klasa"}</span>
          <span className={`dock-chip${offer ? " on" : ""}`}>{offer?.name ?? "przedmiot"}</span>
          {level && <span className="dock-chip on">{level === "podstawowy" ? "P" : "R"}</span>}
          {variant && <span className="dock-chip on mono">{variant}</span>}
        </div>
        {tocHref ? (
          <Link to={tocHref} className="btn btn-primary">
            Otwórz spis treści <span className="arrow">→</span>
          </Link>
        ) : (
          <button className="btn" disabled>
            Otwórz spis treści
          </button>
        )}
      </div>
    </div>
  );
}
