import { useQuery } from "@tanstack/react-query";
import type {
  CatalogResponse,
  GlossaryResponse,
  ImplementationResponse,
  Level,
  LessonResponse,
  MapResponse,
  OfferingsResponse,
  RequirementSetResponse,
  SchoolId,
  SearchResponse,
  TocResponse,
} from "@podrecznik/shared";

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public notice?: string,
  ) {
    super(message);
  }
}

async function get<T>(path: string): Promise<T> {
  const res = await fetch(path, { headers: { accept: "application/json" } });
  if (!res.ok) {
    let body: { error?: string; notice?: string } = {};
    try {
      body = await res.json();
    } catch {
      /* brak treści */
    }
    throw new ApiError(res.status, body.error ?? res.statusText, body.notice);
  }
  return res.json() as Promise<T>;
}

const qs = (params: Record<string, string | number | null | undefined>) => {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v !== null && v !== undefined && v !== "") p.set(k, String(v));
  const s = p.toString();
  return s ? `?${s}` : "";
};

export const useCatalog = () =>
  useQuery({ queryKey: ["catalog"], queryFn: () => get<CatalogResponse>("/api/catalog"), staleTime: 60_000 });

export const useGlossary = () =>
  useQuery({ queryKey: ["glossary"], queryFn: () => get<GlossaryResponse>("/api/glossary"), staleTime: 300_000 });

export const useImplementation = () =>
  useQuery({ queryKey: ["implementation"], queryFn: () => get<ImplementationResponse>("/api/implementation"), staleTime: 300_000 });

export const useProjectMap = () =>
  useQuery({ queryKey: ["map"], queryFn: () => get<MapResponse>("/api/map"), staleTime: 60_000 });

export const useOfferings = (versionId?: string, school?: SchoolId, grade?: number) =>
  useQuery({
    queryKey: ["offerings", versionId, school, grade],
    queryFn: () => get<OfferingsResponse>(`/api/offerings${qs({ versionId, school, grade })}`),
    enabled: Boolean(versionId && school && grade),
  });

export const useToc = (p: {
  versionId?: string;
  school?: SchoolId;
  grade?: number;
  subjectId?: string;
  level?: Level | null;
  variant?: string | null;
}) =>
  useQuery({
    queryKey: ["toc", p],
    queryFn: () =>
      get<TocResponse>(`/api/toc/${p.versionId}/${p.school}/${p.grade}/${p.subjectId}${qs({ level: p.level, variant: p.variant })}`),
    enabled: Boolean(p.versionId && p.school && p.grade && p.subjectId),
    retry: (count, err) => !(err instanceof ApiError && err.status === 404) && count < 2,
  });

export const useRequirements = (p: {
  versionId?: string;
  school?: SchoolId;
  subjectId?: string;
  level?: Level | null;
  variant?: string | null;
  stage?: string | null;
}) =>
  useQuery({
    queryKey: ["requirements", p],
    queryFn: () =>
      get<RequirementSetResponse>(
        `/api/curricula/${p.versionId}/${p.school}/${p.subjectId}${qs({ level: p.level, variant: p.variant, stage: p.stage })}`,
      ),
    enabled: Boolean(p.versionId && p.school && p.subjectId),
    retry: (count, err) => !(err instanceof ApiError && err.status === 404) && count < 2,
  });

export const useLesson = (textbookId?: string, lessonId?: string) =>
  useQuery({
    queryKey: ["lesson", textbookId, lessonId],
    queryFn: () => get<LessonResponse>(`/api/lessons/${textbookId}/${lessonId}`),
    enabled: Boolean(textbookId && lessonId),
    retry: (count, err) => !(err instanceof ApiError && err.status === 404) && count < 2,
  });

export const fetchSearch = (q: string) => get<SearchResponse>(`/api/search${qs({ q })}`);
