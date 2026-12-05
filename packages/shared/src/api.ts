/** Kształty odpowiedzi API — współdzielone przez backend i frontend. */
import type {
  CurriculumVersion,
  GeneralGoal,
  GlossaryEntry,
  ImplementationMatrix,
  Level,
  LessonFrontmatter,
  RequirementSection,
  School,
  SchoolId,
  StageId,
  Subject,
  Textbook,
  VersionId,
} from "./schemas.js";

export interface CuratedTextbookSummary {
  id: string;
  versionId: VersionId;
  school: SchoolId;
  grade: number;
  subjectId: string;
  level: Level | null;
  title: string;
  subtitle?: string | null;
  description: string;
  chapters: number;
  totalLessons: number;
  lessonsWithContent: number;
  /** lekcje z treścią, które mają scenę interaktywną (blok ```scene) */
  lessonsWithScene: number;
}

export interface CatalogResponse {
  versions: CurriculumVersion[];
  schools: School[];
  subjects: Subject[];
  textbooks?: CuratedTextbookSummary[];
  stats: {
    requirementSets: number;
    requirements: number;
    curatedTextbooks: number;
    lessonsWithContent: number;
    lessonsWithScene: number;
  };
  contentRevision: string;
}

/** Przedmiot dostępny w wybranej konfiguracji (wersja × szkoła × klasa). */
export interface SubjectOffer {
  subjectId: string;
  name: string;
  stage: StageId;
  levels: (Level | null)[];
  variants: (string | null)[];
  grades: number[];
  changed: boolean;
  /** przedmiot nie występował w poprzedniej wersji podstawy (dla tej szkoły) */
  isNew: boolean;
  changeNote?: string | null;
  inheritsFrom?: VersionId | null;
  /** czy mamy dane wymagań (z podstawy) dla tej oferty */
  hasRequirements: boolean;
  /** czy istnieje ręcznie opracowany podręcznik dla tej klasy */
  hasCuratedTextbook: boolean;
  requirementCount: number;
}

export interface OfferingsResponse {
  versionId: VersionId;
  school: SchoolId;
  grade: number;
  stage: StageId | null;
  subjects: SubjectOffer[];
  /** jeżeli brak danych, wyjaśnienie dla UI */
  notice?: string | null;
}

export interface RequirementSetResponse {
  versionId: VersionId;
  /** wersja, z której faktycznie pochodzą dane (dziedziczenie) */
  resolvedFrom: VersionId;
  school: SchoolId;
  stage: StageId;
  subjectId: string;
  subjectName: string;
  level: Level | null;
  variant: string | null;
  grades: number[];
  description?: string | null;
  source: Record<string, string | null | undefined>;
  generalGoals: GeneralGoal[];
  sections: RequirementSection[];
  conditions?: string | null;
  extraction?: Record<string, string | null | undefined> | null;
  requirementCount: number;
}

export interface TocResponse {
  textbook: Textbook;
  origin: "curated" | "generated";
  subject: Subject | null;
  version: CurriculumVersion | null;
  requirements: {
    available: boolean;
    resolvedFrom: VersionId | null;
    total: number;
    covered: number;
    /** płaska mapa kod → treść, do podpowiedzi przy lekcjach */
    index: Record<string, string>;
  };
  notice?: string | null;
}

export interface LessonResponse {
  textbookId: string;
  lessonId: string;
  frontmatter: LessonFrontmatter;
  markdown: string;
  requirements: { code: string; text: string }[];
  prev?: { id: string; title: string; hasContent?: boolean } | null;
  next?: { id: string; title: string; hasContent?: boolean } | null;
}

export interface ImplementationResponse extends ImplementationMatrix {
  verified: boolean;
}

export interface SearchHit {
  kind: "requirement" | "lesson" | "subject";
  title: string;
  snippet: string;
  versionId?: string;
  school?: SchoolId;
  subjectId?: string;
  level?: Level | null;
  code?: string;
  /** lekcja: klasa podręcznika */
  grade?: number;
  /**
   * lekcja: do której podstawy jest podręcznik z punktu widzenia tej klasy – „obecna” obowiązuje ją w bieżącym roku
   * szkolnym, „nowa” obejmie ją w kolejnych latach; null, gdy nie da się tego ustalić
   */
  curriculum?: "obecna" | "nowa" | null;
  /** lekcja: czy ma opracowaną treść */
  hasContent?: boolean;
  /** lekcja: czy ma interaktywną scenę */
  hasScene?: boolean;
  href: string;
}

export interface SearchResponse {
  q: string;
  hits: SearchHit[];
}

/** Stan przedmiotu w danej klasie na mapie projektu. */
export type MapCellStatus =
  /** podręcznik ma lekcje z treścią */
  | "lekcje"
  /** zespół opracował rozkład materiału, lekcji jeszcze nie ma */
  | "rozklad"
  /** spis tematów wygenerowany automatycznie z podstawy programowej */
  | "szkic"
  /** przedmiot jest w podstawie, ale nie mamy jeszcze jego wymagań */
  | "brak-danych";

export interface MapTextbookRef {
  id: string;
  level: Level | null;
  variant: string | null;
  title: string;
  version: string;
  status: "plan" | "w-budowie" | "recenzja" | "opublikowany";
  chapters: number;
  totalLessons: number;
  lessonsWithContent: number;
  /** lekcje z treścią, które mają scenę interaktywną (blok ```scene) */
  lessonsWithScene: number;
  href: string;
}

export interface MapCell {
  grade: number;
  status: MapCellStatus;
  /** spis treści (podręcznik opracowany albo szkic z podstawy); null, gdy nie ma czego otworzyć */
  href: string | null;
  totalLessons: number;
  lessonsWithContent: number;
  lessonsWithScene: number;
  textbooks: MapTextbookRef[];
  levels: (Level | null)[];
  variants: number;
  /** komórka poza planem projektu (np. kl. I–III SP dla przedmiotu obecnego także w starszych klasach) */
  outOfScope?: boolean;
}

export interface MapRow {
  subjectId: string;
  name: string;
  /** przedmiot poza planem projektu (`outOfScope` w katalogu) – mapa pokazuje go osobno, wyszarzony */
  outOfScope: boolean;
  /** tylko klasy, w których przedmiot występuje */
  cells: MapCell[];
}

export interface MapSchool {
  school: SchoolId;
  name: string;
  grades: number[];
  /** czy mamy w ogóle dane tej podstawy dla tej szkoły */
  hasData: boolean;
  rows: MapRow[];
}

export interface MapVersion {
  versionId: VersionId;
  shortName: string;
  status: CurriculumVersion["status"];
  verified: boolean;
  schools: MapSchool[];
  /** liczniki pól (`cells` i stany) liczą tylko przedmioty z planu projektu; lekcje i podręczniki – wszystkie */
  totals: {
    cells: number;
    withLessons: number;
    withPlan: number;
    sketches: number;
    missing: number;
    lessonsWithContent: number;
    lessonsWithScene: number;
    /** opracowane podręczniki (z textbook.json) w tej podstawie */
    textbooks: number;
  };
}

export interface MapResponse {
  versions: MapVersion[];
  contentRevision: string;
}

export interface GlossaryResponse {
  entries: GlossaryEntry[];
  contentRevision: string;
}
