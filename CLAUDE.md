# Podręcznik XXI — instrukcje dla agentów

Projekt: interaktywne podręczniki (SP kl. I–VIII, LO kl. 1–4) na podstawie polskich podstaw programowych 2024–2027.
Język projektu, treści, komentarzy w kodzie i commitów: **polski**.

## Najważniejsze zasady

- **Treść = pliki w Git.** Źródło prawdy portalu to `content/`. Baza wiedzy (`knowledge/`) to surowce.
- `content/curricula/` jest **generowane** (`npm run content:import`) — poprawki wymagań rób w `knowledge/structured/`, potem import.
- Każda lekcja wskazuje kody wymagań z podstawy (`requirements`). Kody muszą istnieć — sprawdza to `npm run content:validate`.
- Format podręczników i lekcji, widżety, wersjonowanie SemVer: **[docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md)** — przeczytaj przed pisaniem treści.
- Konwencje bazy wiedzy (identyfikatory, formaty JSON): **[knowledge/README.md](knowledge/README.md)**.
- Architektura i API: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
- Nie kopiuj materiałów objętych prawem autorskim (podręczniki wydawnictw). Akty prawne (podstawy programowe) można cytować dosłownie.
- Pisz do ucznia neutralnie płciowo („Twoja kolej”, nie „zrobiłeś”).
- **Dydaktyka:** od najprostszego pojęcia, małymi kawałkami, najpierw obraz, potem słowo. Budowę i procesy pokazuj
  scenami interaktywnymi (widżet `scene`, three.js/SVG) i przewodnikami `steps` — CONTENT_GUIDE §4a i §5.

## Polecenia

```bash
npm run dev                  # API :4000 + portal :5273 (treść przeładowuje się na żywo)
npm run content:import       # knowledge/structured → content/
npm run content:validate     # walidacja całej treści (kody wymagań, YAML widżetów)
npm run content:new-textbook -- <wersja> <sp|lo> <klasa> <przedmiot> [poziom] [wariant]
npm run typecheck && npm test && npm run build
npm run check:bundle         # po buildzie: sceny SVG i strona startowa nie ładują three.js
```

## Układ

- `packages/shared/src/schemas.ts` — schematy zod: jedno źródło prawdy dla formatu treści.
- `apps/api/src/content/store.ts` — ładowanie treści; `toc.ts` — szkice spisów treści z podstawy; `routes.ts` — API.
- `apps/web/src/components/widgets/` — widżety lekcji; rejestr w `LessonMarkdown.tsx`.
- `apps/web/src/components/shell/` — rama widoków nauki (menu boczne, motyw jasny i ciemny); żetony motywu działają tylko
  pod `<html data-shell="app">`, reszta portalu ma stały ciemny wygląd. Kolory w stylach widżetów bierz z żetonów (`var(--…)`).
- `apps/web/src/components/subject-icons/` — animowane ikony przedmiotów (`icons/<id-przedmiotu>.tsx` + `.css`, rejestracja
  automatyczna; zasady w `README.md`, przegląd na `/podreczniki/ikony`). Nowy przedmiot z lekcjami = nowa ikona.
- `apps/web/src/pages/Library.tsx` — wejście ucznia `/podreczniki`: wybór klasy i półka przedmiotów. Klasa dostaje podręczniki
  do podstawy, która obowiązuje ją w bieżącym roku szkolnym (`lib/library.ts`: `listClasses`, `coverageOf`); tej samej logiki
  używają mapa na stronie głównej, spis tematów i wyszukiwarka. Nie wybieraj wersji podstawy „po liczbie lekcji”.
- Ten sam przedmiot i klasa mogą mieć dwa podręczniki: do podstawy obecnej i do nadchodzącej (np. `pp2025-sp-7-fizyka`
  i `pp2026-sp-7-fizyka`). Poprawka lekcji istniejącej w obu trafia do obu. Opis: `docs/PRZENIESIENIE_LEKCJI_2026-12.md`.
- Ruch w interfejsie ma być szybki, ale miękki: treść rozwijaj przez `components/Collapse.tsx` (`Collapse`, `Disclosure`)
  zamiast `{open && …}` i `<details>`, a przełączniki segmentowe rób komponentem `components/Segmented.tsx`.
- `apps/web/src/scenes/<przedmiot>/<nazwa>.scene.tsx` — sceny 3D/SVG (rejestracja automatyczna); zestaw w `scenes/kit/`,
  instrukcja w `apps/web/src/scenes/README.md`, przykłady na stronie `/pracownia`.
- `apps/web/src/world3d/` — strona „Świat 3D” (`/swiat-3d`); modele i widok tematu są w `gesty/src/topics/` (czysty three.js,
  konwencje w tamtejszym `README.md`), ładowane dopiero po otwarciu tematu. Ten sam model można wstawić do lekcji
  (`scenes/fizyka/slonce-znika.scene.tsx`).
- `apps/web/src/hero/` — scena otwarcia strony głównej (czysty WebGL, bez three.js; instrukcja w `hero/README.md`).
- Wzorcowy podręcznik: `content/textbooks/pp2026-sp-4-matematyka/` (lekcje o ułamkach pokazują docelowy styl).

## Praca równoległa (zespoły przedmiotowe)

Jeden agent = jeden podręcznik (`content/textbooks/<id>/`) i katalog scen swojego przedmiotu
(`apps/web/src/scenes/<przedmiot>/`) — nie edytuj cudzych katalogów. Zmiany we wspólnych plikach
(`content/catalog/`, `packages/shared`, widżety) rób osobno i ostrożnie. Po pracy: `content:validate`, wpis w `CHANGELOG.md`
podręcznika i podbicie `version` w `textbook.json`.
