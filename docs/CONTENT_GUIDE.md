# Przewodnik tworzenia treści — Podręcznik XXI

Ten dokument jest instrukcją dla autorów — ludzi i agentów AI — którzy piszą podręczniki. Czytaj go **przed** pierwszą zmianą w `content/textbooks/`.

## 1. Skąd bierzemy wymagania

Każdy podręcznik jest przypięty do **jednej wersji podstawy programowej** (`pp2024`, `pp2025`, `pp2026`, `pp2027`) i **jednej klasy**.

- Wymagania (cele ogólne + wymagania szczegółowe z oficjalną numeracją) są w `content/curricula/<wersja>/<szkoła>/<przedmiot>[.<poziom>].json`.
- Ten katalog jest **generowany** z bazy wiedzy (`knowledge/structured/`) poleceniem `npm run content:import`. Nie edytuj go ręcznie — poprawki rób w `knowledge/structured/`.
- Podgląd wymagań w portalu: `/podstawa/<wersja>/<szkoła>/<przedmiot>?level=…`.
- Pełne teksty rozporządzeń: `knowledge/text/…`, notatki prawne: `knowledge/notes/`.

Kod wymagania (`code`) to oficjalna numeracja z rozporządzenia połączona kropkami, np. `I.1.3.a` = dział I, punkt 1, podpunkt 3), litera a).
Gdy rozporządzenie dzieli treści na grupy klas, kod ma prefiks grupy: `kl4-6.1.17` = klasy IV–VI, dział 1, punkt 17), `kl7-8.II.3` = klasy VII–VIII.
**Tych kodów używasz w lekcjach** — najprościej skopiować je z przeglądarki podstawy w portalu.

## 2. Zakładanie podręcznika

```bash
npm run content:new-textbook -- pp2026 sp 4 matematyka
npm run content:new-textbook -- pp2027 lo 1 fizyka rozszerzony
```

Skrypt tworzy `content/textbooks/<id>/` ze szkieletem spisu treści wygenerowanym z podstawy:

```
content/textbooks/pp2026-sp-4-matematyka/
  textbook.json      ← spis treści + metadane (wersja SemVer, status, autorzy)
  CHANGELOG.md       ← historia zmian podręcznika
  lessons/<id>.md    ← lekcje (Markdown + widżety)
```

Szkielet jest **punktem wyjścia**, nie gotowym rozkładem. Zespół przedmiotowy:

1. grupuje wymagania w sensowne rozdziały i tematy na 45 minut,
2. decyduje, które wymagania wieloletnie (np. „klasy IV–VI”) realizuje w tej klasie,
3. nadaje tematom tytuły zrozumiałe dla ucznia (nie przepisuje treści wymagania),
4. dodaje lekcje powtórkowe (`kind: "powtorka"`), projekty (`"projekt"`), laboratoria (`"laboratorium"`) i sprawdziany (`"sprawdzian"`).

## 3. `textbook.json`

```jsonc
{
  "id": "pp2026-sp-4-matematyka",        // = nazwa katalogu: <wersja>-<szkoła>-<klasa>-<przedmiot>[-<poziom>]
  "versionId": "pp2026", "school": "sp", "grade": 4, "subjectId": "matematyka",
  "level": null,                          // "podstawowy" | "rozszerzony" | null
  "variant": null,                        // np. "III.1.R" dla języków obcych
  "title": "Matematyka",
  "version": "0.1.0",                     // SemVer — patrz §6
  "status": "w-budowie",                  // plan | w-budowie | recenzja | opublikowany
  "updated": "2026-11-27",
  "authors": ["…"],
  "description": "…",
  "chapters": [
    {
      "id": "ulamki-zwykle", "title": "Ułamki zwykłe", "summary": "…",
      "sections": ["1"],                  // działy podstawy, z których wyrasta rozdział
      "lessons": [
        {
          "id": "ulamek-jako-czesc-calosci",   // = nazwa pliku lessons/<id>.md
          "title": "Ułamek — część całości",
          "kind": "lekcja",                    // lekcja | powtorka | projekt | sprawdzian | laboratorium
          "status": "szkic",                   // plan | szkic | recenzja | gotowa
          "minutes": 45,
          "requirements": ["1.17"]             // kody wymagań realizowanych w lekcji
        }
      ]
    }
  ]
}
```

Identyfikatory (`id`) — małe litery, cyfry, myślniki, bez polskich znaków. Nie zmieniaj `id` opublikowanych lekcji (psuje linki i postęp uczniów).

## 4. Lekcja: `lessons/<id>.md`

```markdown
---
title: Ułamek — część całości
requirements: ["1.17"]
minutes: 45
status: szkic
goals:
  - dowiesz się, czym jest ułamek,
  - nazwiesz licznik i mianownik.
keywords: [ułamek, licznik, mianownik]
---

## Pizza dla czterech osób

Tekst lekcji w Markdownie. Wzory w KaTeX: $\frac{3}{4}$ w tekście, a wzór wyróżniony w osobnych liniach:

$$
\frac{1}{4} + \frac{1}{4} = \frac{2}{4}
$$
```

Zasady redakcyjne:

- **Nagłówki `##`** dzielą lekcję na etapy — tworzą boczny spis lekcji. Typowy rytm: *zaciekawienie (historia, problem) → pojęcia → odkrywanie (widżet) → ćwiczenie → sprawdź się → podsumowanie*.
- Pisz do ucznia w 2. osobie, **neutralnie płciowo** („Twoja kolej”, „Ania zjadła…”, a nie „zjadłeś”).
- Język dopasowany do wieku: kl. I–III krótkie zdania i dużo obrazu; kl. IV–VI konkret i historie; kl. VII–VIII i LO — precyzja pojęć i rozumowanie.
- Każda lekcja kończy się sekcją **Podsumowanie** (3–5 punktów).
- Fakty muszą być zgodne ze źródłami. Liczby, daty i definicje sprawdzaj; w razie wątpliwości oznacz lekcję `status: szkic` i opisz wątpliwość w `CHANGELOG.md`.
- Nie kopiuj treści z podręczników wydawnictw ani z innych materiałów objętych prawem autorskim.

## 5. Widżety interaktywne

Widżet to blok kodu z nazwą widżetu i konfiguracją w YAML. **Tekst ze wzorami (`\frac` itp.) zawsze w pojedynczych cudzysłowach** (`'…'`), bo w podwójnych YAML traktuje `\f` jako znak specjalny. Tekst zawierający dwukropek ze spacją (`: `) też musi być w cudzysłowie.

### `quiz` — pytania z natychmiastową informacją zwrotną

````markdown
```quiz
title: Sprawdź się
questions:
  - question: 'Ile to $\frac{1}{2}$ pizzy?'
    options:
      - text: połowa
        correct: true
      - text: ćwierć
        feedback: 'Ćwierć to $\frac{1}{4}$.'
    explanation: Wyjaśnienie pokazywane po odpowiedzi.
  - question: Zaznacz wszystkie liczby parzyste.
    multiple: true
    options:
      - { text: "2", correct: true }
      - { text: "3" }
      - { text: "4", correct: true }
```
````

Pojedyncze pytanie można zapisać bez `questions:` (pola `question`, `options`, `explanation` na górnym poziomie).

### `fraction` — laboratorium ułamków

```yaml
title: Laboratorium
task: Zamaluj trzy czwarte koła.
denominator: 4          # startowy mianownik
numerator: 0            # ile części zamalowanych na start
shape: circle           # circle | bar
maxDenominator: 12
lockDenominator: true   # ukrywa suwak mianownika
target: { numerator: 3, denominator: 4 }   # akceptuje też ułamki równe (6/8)
```

### `numberline` — oś liczbowa

```yaml
task: Zaznacz na osi 5/4.
min: 0
max: 2
subdivisions: 4         # na ile części dzielimy jednostkę
target: 1.25
tolerance: 0.01
```

### `flashcards` — fiszki

```yaml
title: Słowniczek
cards:
  - { front: licznik, back: liczba nad kreską ułamkową }
```

### `reveal` — zadanie z podpowiedzią i rozwiązaniem

```yaml
title: Zadanie 1
prompt: Treść zadania.
hint: Podpowiedź (opcjonalnie).
answer: Pełne rozwiązanie z uzasadnieniem.
```

### `callout` — ramka

```yaml
kind: definicja        # definicja | zapamietaj | ciekawostka | uwaga | wskazowka
title: Tytuł (opcjonalnie)
text: Treść w **Markdownie**.
```

### `timeline` — oś czasu (historia, biologia, literatura…)

```yaml
title: Polska Piastów
events:
  - { year: 966, label: Chrzest Polski, text: Opis w **Markdownie**. }
  - { year: 1025, label: Koronacja Bolesława Chrobrego }
  - { year: -753, label: Legendarne założenie Rzymu }   # lata p.n.e. jako liczby ujemne
```

### `match` — dopasuj pary

```yaml
title: Połącz pojęcie z definicją
pairs:
  - { left: fotosynteza, right: wytwarzanie glukozy z udziałem światła }
  - { left: oddychanie komórkowe, right: uwalnianie energii z glukozy }
```

### `order` — ułóż w kolejności

```yaml
task: Ułóż etapy mitozy.
items: [profaza, metafaza, anafaza, telofaza]   # w POPRAWNEJ kolejności — widżet sam miesza
```

Nowe widżety dodajemy w `apps/web/src/components/widgets/` i rejestrujemy w `LessonMarkdown.tsx` (`WIDGETS`) oraz w `scripts/validate-content.ts`.

## 6. Wersjonowanie podręczników

Każdy podręcznik ma własną wersję **SemVer** w `textbook.json` i wpis w `CHANGELOG.md`:

| zmiana | wersja |
|---|---|
| zmiana układu rozdziałów, przejście na inną wersję podstawy | **MAJOR** (`1.0.0 → 2.0.0`) |
| nowe lekcje, widżety, rozdziały | **MINOR** (`0.1.0 → 0.2.0`) |
| poprawki merytoryczne, językowe, literówki | **PATCH** (`0.1.0 → 0.1.1`) |

Nowa podstawa programowa = **nowy podręcznik** (nowy katalog z innym `versionId`), a nie nadpisanie starego — szkoły uczą według różnych podstaw w różnych klasach jednocześnie.

Status lekcji: `plan` (tylko temat) → `szkic` (napisana, niezrecenzowana) → `recenzja` (czeka na nauczyciela) → `gotowa`.

## 7. Zanim oddasz pracę

```bash
npm run content:validate   # schematy, kody wymagań, YAML widżetów, frontmatter
npm run typecheck
npm test
```

Walidator zgłasza m.in. nieznane kody wymagań, błędny YAML w widżetach i niezgodność `id` z nazwą katalogu.
Potem obejrzyj lekcję w portalu (`npm run dev` → `http://localhost:5273`).
