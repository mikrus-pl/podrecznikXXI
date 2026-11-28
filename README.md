# Podręcznik XXI

Interaktywne podręczniki do **szkoły podstawowej (klasy I–VIII)** i **liceum ogólnokształcącego (klasy 1–4)**, zbudowane
na polskich podstawach programowych **2024–2027** i wersjonowane w Git jak oprogramowanie.

- **Moduł nauczania** — wybór wersji podstawy → szkoły → klasy → przedmiotu → zakresu (podstawowy/rozszerzony) i wariantu.
- **Interaktywny spis treści** — lista z filtrami i podglądem wymagań każdej lekcji oraz „mapa wiedzy” (galaktyka tematów).
- **Lekcje** w Markdownie z widżetami: quizy, laboratorium ułamków, oś liczbowa, fiszki, zadania z rozwiązaniem.
- **Przeglądarka podstawy programowej** i **macierz wdrażania** reform (która podstawa obowiązuje w której klasie).
- **Baza wiedzy** (`knowledge/`) — rozporządzenia MEN, teksty, dane strukturalne, notatki o reformie „Kompas Jutra”, ramowe plany, egzaminy CKE.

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

## Wersjonowanie

- **Podstawa programowa**: każda wersja (`pp2024`–`pp2027`) to osobny zestaw danych; przedmioty bez zmian dziedziczą dane (`inheritsFrom`).
- **Podręcznik**: SemVer w `textbook.json` + `CHANGELOG.md`; nowa podstawa = nowy podręcznik. Szczegóły: [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md).
- **Oryginały źródeł** (PDF) idą przez **Git LFS** — przed pierwszym `git push` upewnij się, że zdalne repozytorium obsługuje LFS.

## Dokumentacja

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — architektura, model danych, API
- [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md) — jak pisać podręczniki i lekcje (dla ludzi i agentów)
- [docs/FEEDBACK.md](docs/FEEDBACK.md) — przegląd portalu oczami ucznia, rodzica i nauczyciela; kierunki dalszych zmian
- [docs/dzienniki/](docs/dzienniki/) — dzienniki prac poszczególnych sesji (np. Gemini 3.1 Pro, 2026-11-28)
- [knowledge/README.md](knowledge/README.md) — konwencje bazy wiedzy
- [knowledge/INDEX.md](knowledge/INDEX.md) — co jest w bazie wiedzy
