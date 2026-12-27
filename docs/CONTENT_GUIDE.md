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
  "withoutLesson": [                      // opcjonalnie: wymagania celowo bez własnej lekcji (patrz niżej)
    { "codes": ["kl4-6.I.1", "kl4-6.I.2"], "reason": "Materiał klasy IV dotychczasowej podstawy…" }
  ],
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

**`withoutLesson`** — wymagania etapu, które w tym cyklu podręczników celowo nie mają własnej lekcji: materiał klasy,
której cykl nie obejmuje (np. klasa IV dotychczasowej podstawy), albo umiejętności przekrojowe ćwiczone we wszystkich
lekcjach. Portal pokazuje uczniowi „Materiał klasy: gotowy w X%” – bez tego wpisu takie wymagania wyglądałyby jak brakujące
lekcje. Wpis w jednym podręczniku działa dla całego cyklu (ten sam etap, przedmiot i zakres); kod grupy obejmuje jej
podpunkty; `reason` jest obowiązkowy. Nie wpisuj tu wymagań, do których lekcja ma dopiero powstać.

**Dwie podstawy naraz.** Ten sam przedmiot i klasa mogą mieć dwa podręczniki: do podstawy obowiązującej klasę dziś
i do nadchodzącej (`pp2025-sp-7-fizyka` i `pp2026-sp-7-fizyka`). To osobne podręczniki z własnymi kodami wymagań, wersją
i dziennikiem zmian. Poprawka treści lekcji, która istnieje w obu, powinna trafić do obu plików.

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
- **Wzór wyróżniony** zawsze z `$$` w osobnych liniach (jak wyżej). Jednoliniowe `$$…$$` wyświetla się w tekście, a na telefonie długi wzór poszerza stronę — walidator to zgłasza. Przecinek dziesiętny we wzorze: `0{,}25`. Długie przekształcenia łam na kilka linii (`\begin{aligned}`, `\begin{gathered}`).
- Fakty muszą być zgodne ze źródłami. Liczby, daty i definicje sprawdzaj; w razie wątpliwości oznacz lekcję `status: szkic` i opisz wątpliwość w `CHANGELOG.md`.
- Nie kopiuj treści z podręczników wydawnictw ani z innych materiałów objętych prawem autorskim.

## 4a. Jak uczymy: od najprostszego, małymi kawałkami

To najważniejsza zasada projektu — ważniejsza niż liczba widżetów.

1. **Zaczynaj od najprostszego pojęcia.** Najpierw to, co uczeń zna albo widzi (kropla wody, pizza, piłka), potem jedno nowe słowo, dopiero potem następne. Nigdy dwóch nowych pojęć w jednym akapicie.
2. **Małe kawałki.** Jedna myśl = jeden krótki akapit (2–4 zdania) albo jeden krok widżetu `steps`. Długie wyjaśnienia dziel na kroki, które uczeń sam odsłania.
3. **Najpierw obraz, potem słowo.** Gdy da się coś pokazać — pokaż: scena 3D, rysunek z klikalnymi elementami, animacja. Definicja przychodzi *po* obejrzeniu, jako nazwa dla tego, co uczeń już zobaczył.
4. **Interakcja to odkrywanie, nie tylko zadanie.** Uczeń obraca model, klika elementy budowy i czyta, do czego służą; przesuwa suwak i patrzy, co się zmienia; przechodzi przewodnik krok po kroku. Quizy i zadania są na końcu, jako „Sprawdź się”.
5. **Każda lekcja ma co najmniej jedną scenę albo przewodnik** (`scene` lub `steps`), jeśli temat na to pozwala. Budowa czegokolwiek (komórka, oko, obwód, bryła) → scena z klikalnymi elementami. Proces (fotosynteza, ruch, dzielenie) → scena z krokami (`steps` + `state`).
6. **Ładnie i spokojnie.** Animacja ma tłumaczyć, a nie rozpraszać. Scena pokazuje jedną rzecz naraz — reszta przygasa (robi to sam widżet).

Typowy rytm lekcji: **zaciekawienie** (obraz, pytanie) → **krok po kroku** (`steps`) → **odkrywanie** (`scene`) → **nazwy i definicje** (`callout`) → **ćwiczenie** → **Sprawdź się** (`quiz`) → **Podsumowanie**.

## 5. Widżety interaktywne

Widżet to blok kodu z nazwą widżetu i konfiguracją w YAML. **Tekst ze wzorami (`\frac` itp.) zawsze w pojedynczych cudzysłowach** (`'…'`), bo w podwójnych YAML traktuje `\f` jako znak specjalny. Tekst zawierający dwukropek ze spacją (`: `) też musi być w cudzysłowie.

Żywe przykłady wszystkich widżetów są w portalu na stronie **`/pracownia`** (Pracownia widżetów).

### `scene` — scena interaktywna (three.js albo SVG)

Model 3D lub rysunek, który uczeń obraca, przybliża i klika. Dwa tryby: **przewodnik krok po kroku** (kamera sama
podlatuje do elementu, model pokazuje proces) i **odkrywanie** (numerowane znaczniki, licznik „odkryto 4 z 10”).

```yaml
model: biologia/pantofelek     # plik apps/web/src/scenes/biologia/pantofelek.scene.tsx
title: Budowa pantofelka
caption: Krótka instrukcja pod tytułem (opcjonalnie).
height: 460                    # wysokość sceny w px (opcjonalnie)
start: steps                   # steps | explore — od czego zacząć, gdy są oba
params: { n: 3, d: 4 }         # parametry dla sceny (opcjonalnie)
steps:                         # przewodnik — małe kroki, od najprostszego
  - title: Tysiące rzęsek
    text: Ciało pokrywają **rzęski**…
    focus: rzeski              # element, do którego leci kamera (id z sceny)
    state: { swim: true }      # stan, na który reaguje scena (animacje procesu)
    # distance: 2.5            # odległość kamery od elementu w tym kroku (gdy element jest mały/duży)
    # camera: [x, y, z]        # zamiast focus: dokładne ustawienie kamery
    # target: [x, y, z]
parts:                         # elementy do odkrycia — kolejność = numeracja znaczników
  - id: rzeski
    name: Rzęski
    text: Opis w **Markdownie**, krótko (2–3 zdania).
controls:                      # suwaki i przełączniki pod modelem — uczeń sam zmienia warunki
  - { id: temperatura, label: Temperatura, type: slider, min: -20, max: 120, step: 1, value: 20, unit: "°C" }
  - { id: wektory, label: Pokaż siły, type: toggle, value: true }
  - id: stan
    label: Stan skupienia
    type: choice
    options: [{ value: stały, label: ciało stałe }, { value: ciecz, label: ciecz }, { value: gaz, label: gaz }]
```

Wartości `controls` scena czyta tak samo jak `state` (`useSceneValue("temperatura", 20)`). Krok przewodnika może je
ustawić (`state: { temperatura: 100 }`) — suwak przesunie się sam.

W scenie z osobnym przykładem dla każdego wariantu można włączyć
`syncSteps: true`. Wybór wariantu pod rysunkiem otwiera odpowiadający mu krok.
Każdy krok potrzebuje innej wartości pierwszej kontrolki w `state`. Dodatkowe kontrolki
pozostają niezależne, więc pomiń je w `state`. Na przykład przy zmianie typu przepływu
można zachować ten sam odcinek obserwacji. Podaj też pytanie `experiment`,
które pojawi się na końcu oraz przy ustawieniu suwaka pomiędzy przykładami.
W tym drugim przypadku pytanie zastępuje opis poprzedniego przykładu do czasu powrotu do kroku.

Walidator sprawdza, czy plik sceny istnieje i czy każde `id` z `parts` i `focus` występuje w kodzie sceny.
Jak napisać nową scenę — [apps/web/src/scenes/README.md](../apps/web/src/scenes/README.md).

### `steps` — krok po kroku

Wyjaśnienie w małych porcjach. Uczeń klika „Dalej”, kolejny kawałek wpływa na ekran, poprzednie zostają.

```yaml
title: Skąd się bierze ułamek?
steps:
  - icon: 🍫                 # opcjonalnie zamiast numeru
    text: Masz **jedną** tabliczkę czekolady.
  - text: Dzielisz ją na **4 równe** kawałki.
  - title: Wniosek           # opcjonalny pogrubiony nagłówek kroku
    text: 'Mianownik mówi, na ile części dzielisz całość: $\frac{1}{4}$.'
done: Rozumiem!              # napis po ostatnim kroku (opcjonalnie)
```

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

Zadania rachunkowe i dowodowe zapisujemy z listą `steps`, tak aby **każde równanie stało w osobnej linii**, a przejścia między liniami miały krótki opis `op` (co robimy) i – tylko gdy jest co wyjaśnić – `why` (dlaczego; rozwija się kliknięciem lub dotknięciem, na szerokim ekranie jako dymek obok widżetu). Zasady pisania kroków i układ zadania z kilkoma podpunktami – niżej, „Jak pisać rozwiązania krok po kroku”. Dla prostych odpowiedzi słownych można użyć samego `answer`.

```yaml
title: Zadanie 1
prompt: 'Rozwiąż równanie $2x + 6 = 14$.'
hint: Najpierw przenieś liczbę bez niewiadomej na prawą stronę.
idea: 'Odejmij $6$ od obu stron, a potem podziel przez $2$ – po lewej zostanie samo $x$.'
steps:
  - eq: 2x + 6 = 14
    op: Odejmujemy $6$ od obu stron
  - eq: 2x = 8
    op: Dzielimy obie strony przez $2$
    why: '$2x$ to dwa razy $x$ – połowa z tego to jedno $x$.'
  - eq: x = 4
final: x = 4
```

Zadanie z kilkoma **osobnymi podpunktami** (a, b, c…) – każdy podpunkt we własnej karcie, bez strzałek między nimi:

```yaml
title: Zadanie 1 – mnożenie i dzielenie na skróty
prompt: 'Policz w pamięci: a) $4 \cdot 23$, b) $14 \cdot 5$.'
parts:
  - label: 'a)'
    task: '4 \cdot 23'
    idea: 'Razy $4$ to dwa razy podwoić, bo $4 = 2 \cdot 2$.'
    steps:
      - eq: '2 \cdot 23 = 46'
        op: 'Podwajamy jeszcze raz'
      - eq: '2 \cdot 46 = 92'
    final: '4 \cdot 23 = 92'
  - label: 'b)'
    task: '14 \cdot 5'
    idea: 'Zamiast razy $5$ policz razy $10$, a potem weź połowę – bo $5$ to połowa z $10$.'
    steps:
      - eq: '14 \cdot 10 = 140'
        op: 'Bierzemy połowę'
        why: 'Pomnożyliśmy przez $10$, a $10$ to dwa razy więcej niż $5$ – wynik wyszedł dwa razy za duży.'
      - eq: '140 : 2 = 70'
    final: '14 \cdot 5 = 70'
```

### Rysunek do zadania

W pojedynczym pytaniu `quiz` lub w `reveal` dodaj opcjonalne pole `figure`. W `reveal` pole
`solutionFigure` umieszcza rysunek wyłącznie w rozwijanym rozwiązaniu. Przykład dla pytania o wykres słupkowy

```yaml
figure:
  model: matematyka/skala-slupkow
  alt: 'Oś pionowa od 48 do 56. Słupek A sięga 50, słupek B sięga 56.'
```

Każdy rysunek ma osobny moduł `apps/web/src/scenes/<przedmiot>/<nazwa>.figure.tsx` z domyślnym eksportem
komponentu. Wartość `answered` pozwala dodać objaśnienia po sprawdzeniu pytania lub otwarciu rozwiązania.
Po ponowieniu próby lub zamknięciu odpowiedzi rysunek pytania powinien wrócić do stanu bez objaśnień.
Opis `alt` przekazuje dane potrzebne do rozwiązania również osobom używającym czytnika ekranu.
W pytaniu nie umieszczaj podpowiedzi w tym opisie. Walidator sprawdza obecność modułu i opisu.

### `derivation` — przekształcenie równania krok po kroku (z przypisami przejść)

Używaj zawsze w przykładach rozwiązanych i wyprowadzeniach wzorów (matematyka, fizyka, chemia), aby nigdy nie zbijać ciągu przekształceń w jedną linijkę tekstu.

```yaml
title: Wyprowadzenie wzoru krok po kroku
intro: Krótkie wprowadzenie (opcjonalnie).
steps:
  - label: Krok 1 – Punkt wyjścia
    text: Krótki komentarz (opcjonalnie).
    eq: E_k = \frac{1}{2} m v^2
    note: Opcjonalna uwaga pod wzorem.
    op: Mnożymy obie strony przez $2$
    why: 'Pozbywamy się ułamka $\frac{1}{2}$, aby łatwiej wyznaczyć prędkość $v$.'
  - eq: 2 E_k = m v^2
result: Końcowy wniosek (opcjonalnie).
```

Przykład rozwiązany z liczbami – zadanie na górze, sposób, kroki, wynik:

```yaml
title: Przykład – dodawanie kwot
task: '7{,}85\text{ zł} + 4{,}40\text{ zł}'
idea: 'Dodaj osobno złote i osobno grosze. Gdy groszy uzbiera się $100$ albo więcej, wymień $100\text{ gr}$ na $1\text{ zł}$.'
steps:
  - eq: '7\text{ zł} + 4\text{ zł} = 11\text{ zł}'
    op: 'Teraz grosze'
  - eq: '85\text{ gr} + 40\text{ gr} = 125\text{ gr}'
    op: 'Wymieniamy $100\text{ gr}$ na $1\text{ zł}$'
    why: '$125\text{ gr}$ to więcej niż złotówka. Odkładamy $100\text{ gr}$ – to $1\text{ zł}$ – i zostaje $25\text{ gr}$.'
  - eq: '125\text{ gr} = 1\text{ zł}\ 25\text{ gr}'
    op: 'Doliczamy tę złotówkę do $11\text{ zł}$'
  - eq: '11\text{ zł} + 1\text{ zł}\ 25\text{ gr} = 12\text{ zł}\ 25\text{ gr}'
final: '7{,}85\text{ zł} + 4{,}40\text{ zł} = 12{,}25\text{ zł}'
```

#### Jak pisać rozwiązania krok po kroku (`derivation`, `reveal`)

Pola: `task` – zadanie do policzenia (czysty LaTeX, na górze karty); `idea` – sposób jednym zdaniem (wyświetla się
z etykietą „Sposób”); `steps` – wiersze rachunku; `final` – pełna równość z wynikiem (czysty LaTeX, etykieta „Wynik”);
`parts` – lista osobnych podpunktów, każdy z własnymi `label`, `task`, `idea`, `steps`, `final` (wspólne dla wszystkich
podpunktów `task` i `idea` na najwyższym poziomie bloku wyświetlają się nad kartami). W `reveal` zadaniem
jest `prompt`, więc dla jednego zadania wystarczą `idea`, `steps` i `final`.

1. **Najpierw zadanie z liczbami** (`task` albo `prompt`), nie hasło. Nagłówki kroków typu „Krok 1 – Dodajemy złote”
   czy „Podpunkt b) – Razy 10 i na pół” nie mówią, co liczymy – w kl. IV–VI nie używamy `label` w krokach.
2. **Sposób nazwany wprost** (`idea`): jedno pełne zdanie z liczbami tego zadania i powodem
   („Zamiast razy 5 policz razy 10, a potem weź połowę – bo 5 to połowa z 10”).
3. **`op` mówi, co robimy** – krótko, językiem ucznia („Bierzemy połowę”, „Teraz grosze”). Bez „Przechodzimy do…”.
4. **`why` tylko wtedy, gdy wyjaśnia decyzję albo regułę**, której nie widać ze wzoru. Nie powtarzamy słowami
   rachunku („Łączymy 85 gr oraz 40 gr”). Zwykle jedno, najwyżej dwa `why` na zadanie; bez `why` opis przejścia jest
   zwykłym tekstem (bez „?” do klikania).
5. **Każdy wiersz wynika z poprzedniego.** Proste kroki łączymy w jeden łańcuch (`70 : 7 + 28 : 7 = 10 + 4 = 14`).
6. **Na końcu `final`** – pełna równość odpowiadająca na zadanie (z jednostką). `result` („Wniosek”) tylko wtedy,
   gdy jest coś więcej niż liczba (odpowiedź słowna w zadaniu tekstowym, porównanie, sprawdzenie).
7. **Osobne podpunkty = osobne karty (`parts`)**. Strzałka łączy tylko wiersze, które z siebie wynikają.
   W zadaniu tekstowym z kilkoma pytaniami każde pytanie to osobny podpunkt (`label: 'a) Ile zapłaci Ola?'`).

### `recap` — zakładka przypomnienia wcześniejszych powiązanych pojęć

Domyślnie zwinięta zakładka z kartami przypominającymi pojęcia z wcześniejszych lekcji (np. z poziomu podstawowego na poziomie rozszerzonym) i łączącymi je z nowym tematem.

```yaml
title: Zanim zaczniesz – przypomnij sobie podstawy
prompt: Jeśli któreś z tych pojęć wymaga odświeżenia, wybierz odpowiednią kartę.
tabs:
  - label: Wyróżnik delta
    text: 'Dla równania $ax^2 + bx + c = 0$ liczymy $\Delta = b^2 - 4ac$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/funkcja-kwadratowa-postac-ogolna-i-kanoniczna
    linkLabel: Wróć do funkcji kwadratowej (klasa I)
  - label: Jak to się łączy?
    text: Znak wyróżnika decyduje o tym, czy wzory Viète'a mają sens w zbiorze liczb rzeczywistych.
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
Nowa **scena** nie wymaga rejestracji — wystarczy plik `apps/web/src/scenes/<przedmiot>/<nazwa>.scene.tsx`.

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
