# Architektura — Podręcznik XXI

## Założenia

1. **Treść jest kodem.** Podstawy programowe, spisy treści i lekcje to pliki w Git (`content/`). Każda zmiana ma autora, datę, recenzję (PR) i historię. Nie ma bazy danych z treścią.
2. **Podstawa programowa jest źródłem wymagań.** Każda lekcja wskazuje kody wymagań, które realizuje — z tego liczymy pokrycie podstawy.
3. **Wersje podstawy żyją równolegle.** Reformy wchodzą rocznikami, więc portal obsługuje kilka wersji (`pp2024`–`pp2027`) jednocześnie.
4. **Agentom łatwo pisać, trudno zepsuć.** Prosty format (JSON + Markdown + YAML), schematy zod, walidator, szkielety generowane z podstawy.

## Komponenty

```
knowledge/structured  ──(npm run content:import)──▶  content/  ──▶  apps/api (ContentStore, w pamięci)  ──HTTP──▶  apps/web
        ▲                                               ▲
  agenci badawczy                              autorzy / agenci przedmiotowi
  (parsery PDF → JSON)                          (textbooks/*, lessons/*.md)
```

- **`packages/shared`** — schematy zod (`schemas.ts`), kształty odpowiedzi API (`api.ts`), narzędzia (`util.ts`: cyfry rzymskie, `textbookId`, `slugify`, spłaszczanie wymagań, odmiana liczebników).
- **`apps/api`** — Fastify 5:
  - `content/store.ts` — ładuje i waliduje `content/`, indeksuje wymagania, rozwiązuje dziedziczenie wersji (`inheritsFrom`), czyta lekcje (gray-matter).
  - `content/toc.ts` — generator szkicu spisu treści z podstawy: rozdział = dział, temat = wymaganie; rozkład działów na klasy spiralny lub sekwencyjny (pole `distribution` przedmiotu), z poszanowaniem jawnych `grades` z rozporządzenia.
  - `routes.ts` — REST API (niżej). W trybie dev serwer przeładowuje treść po zmianie pliku; w produkcji serwuje też zbudowany frontend.
- **`apps/web`** — React 19, React Router, TanStack Query, react-markdown + KaTeX, własny system wizualny (CSS, bez frameworka UI).

## Model danych

```
CurriculumVersion (pp2026)          ← content/catalog/versions.json
  └─ SchoolIndex (pp2026 × sp)      ← content/curricula/pp2026/sp/_index.json
       └─ Offering (matematyka, etap sp-4-8, klasy 4–8, poziom, wariant, inheritsFrom?)
            └─ RequirementSet       ← content/curricula/pp2026/sp/matematyka.json
                 ├─ generalGoals[]  (cele kształcenia — wymagania ogólne)
                 └─ sections[] → items[] → items[]   (wymagania szczegółowe, kody "1.17", "I.1.3.a")

Textbook (pp2026-sp-4-matematyka)   ← content/textbooks/<id>/textbook.json   (SemVer + CHANGELOG.md)
  └─ chapters[] → lessons[] (requirements: ["1.17"], status, kind)
                    └─ lessons/<id>.md   (frontmatter + Markdown + widżety YAML)

ImplementationMatrix                ← content/catalog/implementation-matrix.json
  rok szkolny → szkoła → klasa → versionId
```

## API

| metoda i ścieżka | opis |
|---|---|
| `GET /api/health` | status, rewizja treści, liczba problemów |
| `GET /api/content/issues` | problemy walidacji treści |
| `GET /api/catalog` | wersje podstawy, szkoły, przedmioty, opracowane podręczniki (z liczbą lekcji i lekcji ze sceną), statystyki |
| `GET /api/implementation` | macierz wdrażania reform |
| `GET /api/map` | mapa projektu: każda podstawa × szkoła × klasa × przedmiot ze stanem (lekcje / rozkład / szkic z podstawy / brak danych), liczbą lekcji i lekcji ze sceną (`lessonsWithScene` – treść lekcji zawiera blok ` ```scene `); w `totals` także liczba podręczników |
| `GET /api/offerings?versionId&school&grade` | przedmioty dostępne w konfiguracji (poziomy, warianty, liczba wymagań) |
| `GET /api/curricula/:versionId/:school/:subjectId?level&variant` | zestaw wymagań (z rozwiązanym dziedziczeniem) |
| `GET /api/toc/:versionId/:school/:grade/:subjectId?level&variant` | spis treści: podręcznik opracowany albo szkic z podstawy + indeks wymagań + pokrycie (liczone z planu wszystkich opracowanych podręczników etapu – `gradeCoverage` w `content/toc.ts`: brak przypada klasie, która uczy najbliższej grupy wymagań; kody z `withoutLesson` w `textbook.json` nie są brakiem) |
| `GET /api/lessons/:textbookId/:lessonId` | lekcja (frontmatter, Markdown, wymagania, poprzednia/następna) |
| `GET /api/search?q=` | wyszukiwarka: przedmioty, tematy lekcji, wymagania; wynik-lekcja podaje klasę i podstawę (`curriculum`: obecna / nowa), lekcje z podręczników obowiązujących w bieżącym roku szkolnym idą pierwsze |

## Portal — trasy

| trasa | widok |
|---|---|
| `/` | strona główna: scena otwarcia (`hero/`), próbka lekcji z tezą i wymaganiem podstawy (`components/HomeDemo.tsx`), „Otwórz podręcznik” – przełącznik szkoła podstawowa / liceum i mapa pokrycia (`components/CoverageMap.tsx`; każda klasa ze swoją podstawą z bieżącego roku szkolnego), manifest, tabela przedmiotów. Licznik lekcji w otwarciu liczy podręczniki bieżącego roku (`coverageOf`), nie wszystkie – lekcje przeniesione między podstawami liczą się raz |
| `/nauka?v&s&g&subject&level&variant` | moduł nauczania (sekwencja startowa) — stan w adresie URL |
| `/podreczniki`, `/podreczniki/:s/:g?podstawa` | wejście ucznia: wybór klasy, potem półka przedmiotów z animowanymi ikonami, postępem i gotowością materiału; w liceum przełącznik „Podstawa / Rozszerzenie” (`pages/Library.tsx`, `lib/library.ts`). Półka pokazuje podręczniki do podstawy, która obowiązuje klasę w bieżącym roku szkolnym (macierz wdrażania + data); gdy klasa ma lekcje także do innej podstawy, nad półką jest przełącznik „Podstawa programowa: Obecna / Nowa” (`?podstawa=pp2026`) |
| `/podreczniki/ikony` | strona robocza: przegląd ikon przedmiotów (`?only=`, `?t=` zatrzymuje animacje) |
| `/podrecznik/:v/:s/:g/:subject?level&variant` | interaktywny spis treści: lista + mapa wiedzy, postęp, gotowość materiału; kody wymagań i pokrycie podstawy w „Widoku nauczyciela”. Mówi, do której podstawy jest podręcznik (obecna / nowa od roku…), i odsyła do odpowiednika w drugiej |
| `/lekcja/:textbookId/:lessonId` | lekcja w arkuszach (część po części albo cała), menu boczne z częściami lekcji, oznaczanie ukończenia; wymagania pod „Dla nauczyciela i rodzica” |
| `/podstawa/:v/:s/:subject?level&variant&code` | przeglądarka podstawy programowej |
| `/wersje` | kalkulator „która podstawa obowiązuje” + macierz wdrażania + karty wersji |

Widoki nauki (`/podreczniki…`, `/podrecznik/…`, `/lekcja/…`) mają własną ramę: `components/shell/AppFrame.tsx` – pływające menu boczne
(zwijane do listwy, na telefonie szuflada) i motyw jasny albo ciemny. Żetony motywu działają pod `<html data-shell="app" data-theme>`
(`components/shell/shell.css`, `lib/theme.ts`; atrybuty ustawia skrypt w `index.html` jeszcze przed pierwszym rysowaniem).
Pozostałe strony zachowują ciemny wygląd z górnym paskiem.

Postęp ucznia, wybrana klasa, zakres i motyw są na razie tylko w `localStorage` (bez kont, bez danych osobowych).

## Ładowanie i pamięć podręczna

- **Treść lekcji na żądanie.** Serwer trzyma w pamięci katalog, podstawy i spisy treści podręczników; plik `.md`
  lekcji czyta dopiero przy `GET /api/lessons/…`. Spis treści ma tylko tytuły, kody wymagań i `hasContent`.
- **Frontend w częściach.** Strona startowa ładuje tylko powłokę portalu. Widoki lekcji, podstawy, mapy, wersji
  i pracowni ładują się leniwie (`router.tsx`); Markdown, KaTeX i widżety są w chunku lekcji.
- **Sceny.** Każda scena to osobny chunk, pobierany dopiero, gdy lekcja ma widżet `scene` (`scenes/registry.ts`).
  three.js (~200 KB po kompresji) pobierają tylko sceny 3D: część zestawu bez three.js (`kit/Svg.tsx`, `kit/math.ts`)
  ma własny chunk `scena-svg`, a pliki `kit/` są oznaczone jako wolne od efektów ubocznych (`vite.config.ts`).
  Pilnuje tego `npm run check:bundle` (po buildzie).
- **Scena otwarcia strony głównej** (`apps/web/src/hero/`) – kilkadziesiąt tysięcy cząstek w czystym WebGL 1,
  bez three.js: własny silnik (ok. 13 kB po kompresji) ładuje się osobną paczką dopiero na stronie głównej.
  Pętla staje, gdy sceny nie widać; opis i instrukcja dodawania rysunków: `apps/web/src/hero/README.md`.
- **Tło portalu** (`components/CosmicBackground.tsx`) jest rysowane raz na płótnie 2D i nie animuje się.
- **Kompresja.** Build zapisuje obok plików tekstowych gotowe `.br` i `.gz`; serwer wybiera je wg `Accept-Encoding`
  (`@fastify/static`, `preCompressed`). JSON z API kompresuje w locie `@fastify/compress`.
- **Pamięć podręczna.**
  - `/assets/*` (nazwy z hashem): `Cache-Control: public, max-age=31536000, immutable`.
  - `index.html` i trasy SPA: `no-cache` – po wdrożeniu przeglądarka od razu bierze nową wersję.
  - API: `ETag: W/"<rewizja treści>-<wersja kodu>"` i `no-cache`, więc zwykle `304 Not Modified` bez ciała
    (`apps/api/src/cache.ts`). `/api/health` nie jest cache'owane.
  - W przeglądarce TanStack Query trzyma odpowiedzi 30 s.

## Kierunki rozwoju

- Konta uczniów/nauczycieli i synchronizacja postępu (wtedy dopiero baza danych — np. PostgreSQL).
- Kolejne widżety: symulacje fizyczne, geometria dynamiczna, mapy, oś czasu historii, dyktanda, nagrania wymowy.
- Tryb nauczyciela: plan lekcji, przydział tematów klasie, raport pokrycia podstawy.
- Zgodność z wymaganiami dopuszczenia podręcznika do użytku szkolnego i WCAG 2.1 AA (zob. `knowledge/notes/materialy.md`).
