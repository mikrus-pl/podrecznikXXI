import type { LessonStatus, StageId } from "@podrecznik/shared";

/** pp2026 → "2026" — rok do dużych cyfr w interfejsie. */
export const versionYear = (versionId: string) => versionId.replace(/^pp/, "");

/** Przyjazna nazwa etapu edukacyjnego. */
export function stageLabel(stage: StageId): string {
  if (stage === "sp-1-3") return "klasy I–III";
  if (stage === "sp-4-8") return "klasy IV–VIII";
  return "liceum";
}

/** Rok szkolny zaczyna się 1 września: listopad 2026 → "2026/2027". */
export function currentSchoolYear(d = new Date()): string {
  const y = d.getFullYear();
  return d.getMonth() >= 8 ? `${y}/${y + 1}` : `${y - 1}/${y}`;
}

const VARIANTS: Record<string, string> = {
  "II.1": "pierwszy język obcy",
  "II.2": "drugi język obcy",
  "III.1.P": "kontynuacja — zakres podstawowy",
  "III.1.R": "kontynuacja — zakres rozszerzony",
  "III.1.DJ": "oddziały dwujęzyczne",
  "III.2": "drugi język — kontynuacja",
  "III.2.0": "drugi język — od podstaw",
  "II.1.DJ": "oddziały dwujęzyczne",
  "II.2.DJ": "oddziały dwujęzyczne",
  "III.DJ": "oddziały dwujęzyczne",
  A1: "poziom A1 (oczekiwany)",
  "A1+": "poziom A1+ (wyższy)",
  A2: "poziom A2 (oczekiwany)",
  B1: "poziom B1 (wyższy)",
  kontynuacja: "kontynuacja",
  "od-podstaw": "od podstaw",
};

export function variantLabel(v: string): string {
  return VARIANTS[v] ?? "";
}

export const LESSON_STATUS: Record<LessonStatus, { label: string; cls: string }> = {
  plan: { label: "w planie", cls: "" },
  szkic: { label: "szkic", cls: "sun" },
  recenzja: { label: "w recenzji", cls: "violet" },
  gotowa: { label: "gotowa", cls: "lime" },
};
