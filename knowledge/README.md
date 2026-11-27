# Baza wiedzy — Podręcznik XXI

Surowe źródła prawne i dydaktyczne, z których budujemy podręczniki. Portal (`apps/`) **nie czyta** tego katalogu bezpośrednio —
dane strukturalne są importowane do `content/` skryptem `npm run content:import` (patrz `scripts/`).

> Podstawa programowa jest aktem normatywnym (rozporządzenie MEN) — nie podlega prawu autorskiemu (art. 4 pr. aut.),
> więc przechowujemy pełne teksty. Materiałów komercyjnych (podręczniki wydawnictw) **nie pobieramy** — tylko metadane i linki.

## Układ katalogów

```
knowledge/
  README.md                         ← ten plik (konwencje)
  INDEX.md                          ← przegląd całej bazy (generowany/utrzymywany ręcznie)
  sources/<obszar>.json             ← manifest pobranych plików, jeden na obszar (sp | lo | context)
  raw/<obszar>/<wersja|temat>/...   ← oryginały (PDF/DOCX/HTML) — PDF/DOCX/ZIP idą przez Git LFS
  text/<obszar>/<wersja|temat>/...  ← tekst wyekstrahowany z oryginałów (.md / .txt), 1:1 z raw
  structured/
    _meta/                          ← metadane przekrojowe (wersje, harmonogram wdrażania, ramowe plany)
    <wersja>/<szkoła>/_index.json   ← spis przedmiotów danej wersji podstawy dla danej szkoły
    <wersja>/<szkoła>/<przedmiot>[.<poziom>][.<wariant>].json  ← wymagania (cele + treści)
  notes/                            ← syntezy i notatki badawcze (markdown, po polsku)
```

Skrypty pomocnicze (parsery, pobieracze) trzymamy w `scripts/knowledge/<obszar>/` — **nigdy** w katalogach z pobranymi plikami.

## Identyfikatory

| Pojęcie | Wartości |
|---|---|
| wersja podstawy (`versionId`) | `pp2024`, `pp2025`, `pp2026`, `pp2027` — stan podstawy obowiązujący od 1 września danego roku (snapshot) |
| szkoła (`school`) | `sp` (szkoła podstawowa, kl. 1–8), `lo` (liceum ogólnokształcące, kl. 1–4) |
| etap (`stage`) | `sp-1-3` (I etap, edukacja wczesnoszkolna), `sp-4-8` (II etap), `lo` (III etap) |
| poziom (`level`) | `podstawowy`, `rozszerzony` lub `null` (przedmiot bez podziału) |
| wariant (`variant`) | np. dla języków obcych `II.1`, `II.2`, `III.1.P`, `III.1.R`, `III.2.0` — oznaczenia z rozporządzenia |
| przedmiot (`subjectId`) | kebab-case bez polskich znaków (lista poniżej; nowe dodajemy tą samą konwencją i opisujemy w `notes/`) |

Kanoniczne `subjectId`:
`jezyk-polski`, `jezyk-obcy-nowozytny`, `drugi-jezyk-obcy`, `matematyka`, `historia`, `wiedza-o-spoleczenstwie`,
`historia-i-terazniejszosc`, `edukacja-obywatelska`, `przyroda`, `biologia`, `chemia`, `fizyka`, `geografia`,
`informatyka`, `technika`, `muzyka`, `plastyka`, `wychowanie-fizyczne`, `edukacja-dla-bezpieczenstwa`,
`edukacja-zdrowotna`, `biznes-i-zarzadzanie`, `filozofia`, `historia-muzyki`, `historia-sztuki`,
`jezyk-lacinski-i-kultura-antyczna`, `etyka`, `wychowanie-do-zycia-w-rodzinie`,
oraz obszary edukacji wczesnoszkolnej (`sp-1-3`): `edukacja-polonistyczna`, `edukacja-matematyczna`,
`edukacja-spoleczna`, `edukacja-przyrodnicza`, `edukacja-plastyczna`, `edukacja-techniczna`,
`edukacja-informatyczna`, `edukacja-muzyczna` (+ `wychowanie-fizyczne`, `jezyk-obcy-nowozytny`, `etyka`).

## Format: manifest źródeł — `sources/<obszar>.json`

```json
[
  {
    "id": "sp-pp2017-dzu-2017-356-ujednolicony",
    "title": "Rozporządzenie MEN z 14 lutego 2017 r. … (tekst ujednolicony)",
    "publisher": "ISAP / Kancelaria Sejmu",
    "url": "https://isap.sejm.gov.pl/...",
    "retrieved": "2026-11-27",
    "sha256": "…",
    "rawPath": "knowledge/raw/sp/pp2024/D20170356.pdf",
    "textPath": "knowledge/text/sp/pp2024/D20170356.md",
    "kind": "rozporzadzenie | projekt | tekst-ujednolicony | komentarz | informator | ramowy-plan | inne",
    "versionIds": ["pp2024"],
    "school": "sp",
    "notes": "co to jest i do czego służy"
  }
]
```

## Format: spis wersji dla szkoły — `structured/<wersja>/<szkoła>/_index.json`

```json
{
  "versionId": "pp2025",
  "school": "sp",
  "effectiveFrom": "2025-09-01",
  "legalBasis": [{ "title": "…", "dzU": "Dz.U. 2024 poz. 996", "date": "2024-06-28", "url": "…", "sourceId": "…" }],
  "summary": "Co się zmieniło względem poprzedniej wersji (3–10 zdań po polsku).",
  "subjects": [
    {
      "subjectId": "matematyka",
      "name": "Matematyka",
      "stage": "sp-4-8",
      "level": null,
      "variant": null,
      "grades": [4, 5, 6, 7, 8],
      "file": "matematyka.json",
      "inheritsFrom": null,
      "changed": true,
      "changeNote": "krótko: co zmieniono"
    }
  ]
}
```

Jeżeli przedmiot się nie zmienił względem poprzedniej wersji, wpis ma `"file": null` i `"inheritsFrom": "pp2024"` —
importer sam rozwiąże dziedziczenie. Dzięki temu nie dublujemy danych.

## Format: wymagania — `structured/<wersja>/<szkoła>/<przedmiot>[.<poziom>][.<wariant>].json`

```json
{
  "versionId": "pp2024",
  "school": "sp",
  "stage": "sp-4-8",
  "subjectId": "matematyka",
  "subjectName": "Matematyka",
  "level": null,
  "variant": null,
  "grades": [4, 5, 6, 7, 8],
  "source": { "sourceId": "…", "act": "Dz.U. 2017 poz. 356 (z późn. zm.)", "textPath": "knowledge/text/…", "pages": "…" },
  "generalGoals": [
    { "code": "I", "title": "Sprawność obliczeniowa", "text": "pełna treść celu" }
  ],
  "sections": [
    {
      "code": "I",
      "title": "Liczby naturalne w dziesiątkowym układzie pozycyjnym",
      "grades": [4, 5, 6],
      "intro": "Uczeń:",
      "items": [
        { "code": "I.1", "label": "1)", "text": "pełna treść wymagania", "items": [] }
      ]
    }
  ],
  "conditions": "Warunki i sposób realizacji — pełny tekst lub streszczenie (opcjonalnie)",
  "extraction": { "method": "pdftotext + parser v1 (scripts/knowledge/sp/…)", "confidence": "high | medium | low", "notes": "…" }
}
```

- `code` to ścieżka oficjalnych oznaczeń połączona kropkami (`I`, `I.1`, `I.1.3`, `I.1.3.a`); `label` — oryginalny zapis (`1)`, `a)`).
- `grades` na poziomie sekcji/wymagania tylko wtedy, gdy rozporządzenie samo dzieli treści na klasy (np. „klasy IV–VI” / „klasy VII–VIII”).
- Treść wymagań przepisujemy **dosłownie** (bez parafrazy), poprawiając jedynie łamanie wierszy i dzielenie wyrazów z PDF.

## Metadane przekrojowe — `structured/_meta/`

- `versions.json` — lista wersji `pp2024…pp2027`: nazwa, status (`archiwalna | obowiazujaca | wdrazana | projekt`), podstawa prawna, data wejścia w życie, streszczenie zmian, harmonogram wdrażania (`rollout`: rok szkolny → szkoła → klasy).
- `implementation-matrix.json` — dla lat szkolnych 2024/25 … 2030/31: która wersja podstawy obowiązuje w której klasie której szkoły.
- `ramowe-plany.json` — przedmioty i tygodniowa liczba godzin w poszczególnych klasach (oraz przedmioty rozszerzone w LO).
