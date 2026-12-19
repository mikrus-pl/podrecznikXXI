# Podręcznik XXI

Interaktywne podręczniki do **szkoły podstawowej (klasy I–VIII)** i **liceum ogólnokształcącego (klasy 1–4)**, zbudowane
na polskich podstawach programowych **2024–2027** i wersjonowane w Git jak oprogramowanie.

- **Moduł nauczania** — wybór wersji podstawy → szkoły → klasy → przedmiotu → zakresu (podstawowy/rozszerzony) i wariantu.
- **Interaktywny spis treści** — lista z filtrami i podglądem wymagań każdej lekcji oraz „mapa wiedzy” (galaktyka tematów).
- **Lekcje** w Markdownie z widżetami: sceny interaktywne (three.js/SVG), przewodniki krok po kroku, quizy, laboratorium ułamków, oś liczbowa, fiszki, zadania z rozwiązaniem.
- **Mapa projektu** (`/mapa`) — co już jest (podręczniki, lekcje, lekcje ze sceną), a co w przygotowaniu, dla każdej podstawy, klasy i przedmiotu.
- **Przeglądarka podstawy programowej** i **macierz wdrażania** reform (która podstawa obowiązuje w której klasie).
- **Baza wiedzy** (`knowledge/`) — rozporządzenia MEN, teksty, dane strukturalne, notatki o reformie „Kompas Jutra”, ramowe plany, egzaminy CKE.

## Stan (2026-12-19)

**64 podręczniki, 1658 lekcji, 1567 z nich ze sceną interaktywną** (512 scen w `apps/web/src/scenes/`). Lekcji o różnej
treści jest 1045: 613 występuje w dwóch podręcznikach – do podstawy obowiązującej dziś i do nadchodzącej – z kodami
wymagań każdej z nich (opis przenosin: [docs/PRZENIESIENIE_LEKCJI_2026-12.md](docs/PRZENIESIENIE_LEKCJI_2026-12.md)).
Każda lekcja tematyczna zawiera scenę. Wśród 91 stron sprawdzianów i arkuszy bez samodzielnej sceny jest
18 stron ze specjalnymi rysunkami osadzonymi w pytaniach lub rozwiązaniach (22 rysunki, 30 osadzeń).
Dodatkowo fizyka rozszerzona w klasach II–IV LO ma 48 pytań o wybór metody i 16 interaktywnych rysunków przy wyprowadzeniach.
Rysunki zadań liczymy osobno, bo pojawiają się w obrębie quizu lub po odsłonięciu rozwiązania.

Uczeń po wyborze klasy dostaje podręczniki do podstawy, która obowiązuje jego klasę w bieżącym roku szkolnym
(2026/27: klasa IV – nowa podstawa PP 2026, klasy V–VIII – dotychczasowa PP 2025, liceum – PP 2026). Podręczniki do
podstawy nadchodzącej włącza przełącznik „Podstawa programowa” na półce klasy.

### Podstawa obowiązująca w roku szkolnym 2026/27

Matematyka, SP kl. IV (PP 2026) jest w tabeli niżej – w klasie IV nowa podstawa już obowiązuje. „Komplet” znaczy, że
lekcje obejmują wszystkie wymagania klasy; procent – jaką ich część.

| podręcznik | lekcje | ze sceną |
|---|---|---|
| Matematyka, SP kl. V (PP 2025) | 53 – komplet | 53 |
| Matematyka, SP kl. VI (PP 2025) | 44 – komplet | 38 |
| Matematyka, SP kl. VII (PP 2025) | 58 – komplet | 51 |
| Matematyka, SP kl. VIII (PP 2025) | 34 – komplet | 28 |
| Fizyka, SP kl. VII (PP 2025) | 48 – komplet | 46 |
| Fizyka, SP kl. VIII (PP 2025) | 40 – komplet | 39 |
| Biologia, SP kl. V (PP 2025) | 23 – komplet | 22 |
| Biologia, SP kl. VI (PP 2025) | 24 – komplet | 22 |
| Biologia, SP kl. VII (PP 2025) | 49 – komplet | 45 |
| Biologia, SP kl. VIII (PP 2025) | 23 – komplet | 22 |
| Chemia, SP kl. VII (PP 2025) | 53 – komplet | 49 |
| Chemia, SP kl. VIII (PP 2025) | 35 – komplet | 32 |
| Matematyka, LO kl. 1, podstawa (PP 2026) | 17 – komplet | 17 |
| Matematyka, LO kl. 2, podstawa (PP 2026) | 16 – komplet | 16 |
| Matematyka, LO kl. 3, podstawa (PP 2026) | 16 – komplet | 16 |
| Matematyka, LO kl. 4, podstawa (PP 2026) | 12 – komplet | 11 |
| Fizyka, LO kl. 1, podstawa (PP 2026) | 24 – komplet | 24 |
| Fizyka, LO kl. 2, podstawa (PP 2026) | 17 – komplet | 17 |
| Fizyka, LO kl. 3, podstawa (PP 2026) | 21 – komplet | 21 |
| Biologia, LO kl. 1, podstawa (PP 2026) | 14 – 32% wymagań klasy | 14 |
| Biologia, LO kl. 2, podstawa (PP 2026) | 15 – 59% wymagań klasy | 15 |
| Biologia, LO kl. 3, podstawa (PP 2026) | 9 – 30% wymagań klasy | 9 |
| Chemia, LO kl. 1, podstawa (PP 2026) | 26 – 57% wymagań klasy | 23 |
| Chemia, LO kl. 2, podstawa (PP 2026) | 9 – 39% wymagań klasy | 9 |
| Chemia, LO kl. 3, podstawa (PP 2026) | 13 – 42% wymagań klasy | 13 |
| Matematyka, LO kl. 1, rozszerzenie (PP 2026) | 12 – komplet | 12 |
| Matematyka, LO kl. 2, rozszerzenie (PP 2026) | 12 – komplet | 12 |
| Matematyka, LO kl. 3, rozszerzenie (PP 2026) | 13 – komplet | 13 |
| Matematyka, LO kl. 4, rozszerzenie (PP 2026) | 16 – komplet | 15 |
| Fizyka, LO kl. 1, rozszerzenie (PP 2026) | 15 – komplet | 15 |
| Fizyka, LO kl. 2, rozszerzenie (PP 2026) | 16 – komplet | 16 |
| Fizyka, LO kl. 3, rozszerzenie (PP 2026) | 15 – komplet | 15 |
| Fizyka, LO kl. 4, rozszerzenie (PP 2026) | 17 – komplet | 15 |
| Chemia, LO kl. 1, rozszerzenie (PP 2026) | 12 – komplet | 12 |
| Chemia, LO kl. 2, rozszerzenie (PP 2026) | 16 – komplet | 16 |
| Chemia, LO kl. 3, rozszerzenie (PP 2026) | 16 – komplet | 16 |
| Chemia, LO kl. 4, rozszerzenie (PP 2026) | 16 – komplet | 16 |

Szkoła podstawowa ma komplet we wszystkich czterech przedmiotach. Czego brakuje w liceum (całe działy, do decyzji):
[docs/PRZENIESIENIE_LEKCJI_2026-12.md](docs/PRZENIESIENIE_LEKCJI_2026-12.md).

### Podstawa nadchodząca (SP: PP 2026 w kolejnych rocznikach; liceum: projekt PP 2027)

| podręcznik | lekcje | ze sceną |
|---|---|---|
| Matematyka, SP kl. IV (PP 2026) | 106 – komplet | 98 |
| Matematyka, SP kl. V (PP 2026) | 56 – komplet | 56 |
| Matematyka, SP kl. VI (PP 2026) | 46 – komplet | 40 |
| Matematyka, SP kl. VII (PP 2026) | 48 – komplet | 41 |
| Matematyka, SP kl. VIII (PP 2026) | 36 – komplet | 30 |
| Fizyka, SP kl. VII (PP 2026) | 37 – komplet | 35 |
| Fizyka, SP kl. VIII (PP 2026) | 40 – komplet | 40 |
| Biologia, SP kl. VII (PP 2026) | 62 – komplet | 56 |
| Biologia, SP kl. VIII (PP 2026) | 33 – komplet | 32 |
| Chemia, SP kl. VII (PP 2026) | 28 – komplet | 25 |
| Chemia, SP kl. VIII (PP 2026) | 42 – komplet | 39 |
| Matematyka, LO kl. 1, podstawa (PP 2027, projekt) | 14 – komplet roku bazowego | 14 |
| Fizyka, LO kl. 1, podstawa (PP 2027, projekt) | 18 – komplet roku bazowego | 18 |
| Biologia, LO kl. 1, podstawa (PP 2027, projekt) | 15 – komplet roku bazowego | 15 |
| Chemia, LO kl. 1, podstawa (PP 2027, projekt) | 28 – komplet roku bazowego | 25 |
| Matematyka, LO kl. 2, podstawa (PP 2027, projekt) | 14 – komplet | 14 |
| Matematyka, LO kl. 3, podstawa (PP 2027, projekt) | 14 – komplet | 14 |
| Matematyka, LO kl. 4, podstawa (PP 2027, projekt) | 13 – komplet | 12 |
| Fizyka, LO kl. 2, podstawa (PP 2027, projekt) | 19 – komplet | 19 |
| Fizyka, LO kl. 3, podstawa (PP 2027, projekt) | 19 – komplet | 19 |
| Biologia, LO kl. 2, podstawa (PP 2027, projekt) | 17 – komplet | 17 |
| Biologia, LO kl. 3, podstawa (PP 2027, projekt) | 14 – komplet | 14 |
| Chemia, LO kl. 2, podstawa (PP 2027, projekt) | 11 – komplet | 11 |
| Chemia, LO kl. 3, podstawa (PP 2027, projekt) | 14 – komplet | 14 |
| Matematyka, LO kl. 2, rozszerzenie (PP 2027, projekt) | 15 – komplet | 15 |
| Matematyka, LO kl. 3, rozszerzenie (PP 2027, projekt) | 15 – komplet | 15 |
| Matematyka, LO kl. 4, rozszerzenie (PP 2027, projekt) | 15 – komplet | 14 |

Wszystkie lekcje mają na razie status `szkic` – czekają na recenzję merytoryczną i dydaktyczną z nauczycielem.
Runda jakości (2026-11-29): wszystkie lekcje przeszły automatyczny przegląd w przeglądarce przy 375 i 1280 px bez uwag.
Podręczniki LO kl. 2–4 (zakres podstawowy i matematyka rozszerzona) napisał Neon (Gemini); sceny i recenzja
merytoryczna – 2026-11-30. Rachunki i rozwiązania zadań są zapisane jako wyprowadzenia krok po kroku (widżet `derivation`).
Słownik pojęć ma 130 haseł.

Pozostałe przedmioty i klasy mają na razie szkic spisu tematów wygenerowany z podstawy. Aktualny stan na żywo: strona
`/mapa` w portalu; plan i „co dalej” dla każdego podręcznika: [docs/ROADMAP.md](docs/ROADMAP.md).

## Szybki start

```bash
nvm use            # Node 22+
npm install
npm run dev        # API :4000 + portal :5273
```

Portal: <http://localhost:5273> · API: <http://localhost:4000/api/catalog>

Produkcyjnie (jeden serwer podaje API i zbudowany frontend):

```bash
npm run build
NODE_ENV=production HOST=0.0.0.0 PORT=8080 npm start
```

`HOST=0.0.0.0` jest potrzebne w kontenerze i na serwerze (domyślnie serwer słucha tylko na 127.0.0.1). Bazy danych
ani sekretów nie ma; na serwer trafiają `apps/*/dist`, `content/` i zależności produkcyjne. Kompresja i pamięć
podręczna: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md#ładowanie-i-pamięć-podręczna).

## Struktura

```
apps/
  api/          Fastify (TypeScript) — czyta content/, waliduje, generuje szkice spisów treści, wyszukiwarka
  web/          React 19 + Vite + React Router — portal „Kosmos wiedzy”
packages/
  shared/       schematy zod + typy + narzędzia wspólne dla API, portalu i skryptów
content/        ŹRÓDŁO PRAWDY PORTALU (wersjonowane w Git)
  catalog/        wersje podstawy, szkoły, przedmioty, macierz wdrażania, ramowe plany
  curricula/      wymagania podstawy (GENEROWANE z knowledge/ przez content:import)
  textbooks/      podręczniki: textbook.json + CHANGELOG.md + lessons/*.md
knowledge/      baza wiedzy: oryginały aktów (Git LFS), teksty, dane strukturalne, notatki — zob. knowledge/README.md
scripts/        import bazy wiedzy, walidacja treści, zakładanie podręczników, parsery (scripts/knowledge/)
docs/           ARCHITECTURE.md, CONTENT_GUIDE.md, ROADMAP.md, FEEDBACK.md, dzienniki/ (dzienniki sesji agentów)
```

## Polecenia

| polecenie | co robi |
|---|---|
| `npm run dev` | API + portal w trybie deweloperskim (treść przeładowuje się po zapisie pliku) |
| `npm run content:import` | `knowledge/structured/` → `content/curricula/` + `content/catalog/` (z walidacją) |
| `npm run content:validate` | sprawdza całą treść: schematy, kody wymagań w lekcjach, YAML widżetów |
| `npm run content:new-textbook -- pp2026 sp 4 matematyka` | zakłada podręcznik ze szkieletem z podstawy |
| `npm run typecheck` / `npm test` / `npm run build` | jakość i build |
| `npm run film` | nagrywa scenę otwarcia jako film (poziomy 1920×1080 i pionowy 1080×1920) do `filmy/` – pełna jakość i lżejsza wersja `-social` do serwisów; z `-- --petla` wersja zapętlona, bez początku i końca; opis: `apps/web/src/hero/README.md` |
| `npm run film -- --promo` | nagrywa krótki film o projekcie: scena otwarcia, mapa gotowych podręczników, dwie lekcje z prawdziwymi panelami w ruchu i adres; opis: `apps/web/src/film/README.md` |

## Wersjonowanie

- **Podstawa programowa**: każda wersja (`pp2024`–`pp2027`) to osobny zestaw danych; przedmioty bez zmian dziedziczą dane (`inheritsFrom`).
- **Podręcznik**: SemVer w `textbook.json` + `CHANGELOG.md`; nowa podstawa = nowy podręcznik. Szczegóły: [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md).
- **Oryginały źródeł** (PDF) idą przez **Git LFS** — przed pierwszym `git push` upewnij się, że zdalne repozytorium obsługuje LFS.

## Dokumentacja

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — architektura, model danych, API
- [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md) — jak pisać podręczniki i lekcje (dla ludzi i agentów)
- [docs/ROADMAP.md](docs/ROADMAP.md) — stan podręczników, priorytety i plan prac
- [docs/FEEDBACK.md](docs/FEEDBACK.md) — przegląd portalu oczami ucznia, rodzica i nauczyciela; kierunki dalszych zmian
- [docs/dzienniki/](docs/dzienniki/) — dzienniki prac poszczególnych sesji (np. Gemini 3.1 Pro, 2026-11-28)
- [knowledge/README.md](knowledge/README.md) — konwencje bazy wiedzy
- [knowledge/INDEX.md](knowledge/INDEX.md) — co jest w bazie wiedzy
