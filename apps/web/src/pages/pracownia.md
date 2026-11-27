Tu widać, jak działają widżety lekcji. Każdy przykład ma obok swój zapis YAML — autorzy podręczników kopiują go do lekcji i zmieniają treść. Pełny opis jest w `docs/CONTENT_GUIDE.md`.

## Scena 3D: budowa pantofelka

Scena łączy **przewodnik krok po kroku** (kamera sama podlatuje do kolejnych elementów, a model pokazuje, co się dzieje) ze **swobodnym odkrywaniem**: uczeń obraca model, klika elementy albo numerowane znaczniki i zbiera „odkrycia”.

```scene
model: biologia/pantofelek
title: Pantofelek — jedna komórka, która wszystko potrafi
caption: Przejdź przewodnik albo przełącz się na „Odkrywaj” i klikaj elementy modelu.
height: 470
controls:
  - { id: swim, label: Pantofelek płynie, type: toggle }
  - { id: feeding, label: Pobieranie pokarmu, type: toggle }
steps:
  - title: Kropla wody ze stawu
    state: { swim: false, feeding: false }
    text: W kropli wody ze stawu żyją istoty tak małe, że zobaczysz je dopiero pod mikroskopem. Jedną z nich jest **pantofelek**. Ma około 0,2 mm długości — mniej więcej tyle, ile grubość dwóch kartek papieru.
  - title: Całe ciało to jedna komórka
    text: Pantofelek to **jedna komórka**. Ta jedna komórka sama się porusza, odżywia, oddycha, pozbywa się zbędnych substancji i rozmnaża. Z zewnątrz okrywa ją **błona komórkowa**.
    focus: blona
  - title: Tysiące rzęsek
    text: Ciało pokrywają **rzęski** — krótkie, cienkie wypustki. Biją po kolei, falami, jak łan zboża na wietrze. Odpychają wodę, a pantofelek płynie, obracając się wokół własnej osi.
    focus: rzeski
    state: { swim: true, feeding: false }
  - title: Bruzda gębowa
    text: Po jednej stronie ciała jest zagłębienie — **bruzda gębowa**. Rzęski w bruździe wytwarzają wir wody, który zagarnia bakterie i drobiny pokarmu.
    focus: bruzda
    state: { swim: false, feeding: true }
  - title: Otwór gębowy
    text: Na końcu bruzdy pokarm wpada przez **otwór gębowy** do krótkiej gardzieli i dostaje się do wnętrza komórki.
    focus: cytostom
    state: { feeding: true }
  - title: Wodniczki pokarmowe
    text: Pokarm zamyka się w pęcherzykach — **wodniczkach pokarmowych**. Cytoplazma krąży i niesie je przez całą komórkę, a pokarm w środku się trawi. Wodniczki są coraz mniejsze.
    focus: wodniczka-pokarmowa
    state: { feeding: false }
  - title: Otwór odbytowy
    text: Tego, czego nie da się strawić, komórka pozbywa się przez **otwór odbytowy** w tylnej części ciała.
    focus: otwor-odbytowy
  - title: Wodniczki tętniące
    text: Do komórki ciągle wnika woda ze stawu. **Wodniczki tętniące** zbierają jej nadmiar promienistymi kanalikami i rytmicznie wypychają na zewnątrz. Popatrz, jak na zmianę się kurczą.
    focus: wodniczka-tetniaca
  - title: Dwa jądra
    text: Pantofelek ma dwa jądra. **Jądro duże** kieruje codziennymi czynnościami życiowymi komórki. **Jądro małe** jest ważne przy rozmnażaniu.
    focus: jadro-duze
parts:
  - id: rzeski
    name: Rzęski
    text: Tysiące krótkich wypustek na całej powierzchni. Biją falami — dzięki nim pantofelek **pływa** i **zagarnia pokarm** do bruzdy gębowej.
  - id: blona
    name: Błona komórkowa
    text: Okrywa komórkę i oddziela jej wnętrze od wody dookoła. Pod nią jest sprężysta warstwa, dzięki której pantofelek ma stały kształt — jak podeszwa buta.
  - id: cytoplazma
    name: Cytoplazma
    text: Półpłynne wnętrze komórki. Zachodzą w niej procesy życiowe. Cytoplazma powoli **krąży** i przenosi wodniczki pokarmowe.
  - id: jadro-duze
    name: Jądro duże
    text: Kieruje codziennymi czynnościami życiowymi komórki — odżywianiem, ruchem, wydalaniem.
  - id: jadro-male
    name: Jądro małe
    text: Odgrywa ważną rolę przy **rozmnażaniu** pantofelka.
  - id: bruzda
    name: Bruzda gębowa
    text: Zagłębienie na boku ciała. Rzęski w bruździe kierują wodę z pokarmem do otworu gębowego.
  - id: cytostom
    name: Otwór gębowy
    text: Miejsce na końcu bruzdy, przez które pokarm (głównie bakterie) dostaje się do wnętrza komórki.
  - id: wodniczka-pokarmowa
    name: Wodniczki pokarmowe
    text: Pęcherzyki z pokarmem. Krążą z cytoplazmą, a pokarm w nich jest **trawiony**.
  - id: otwor-odbytowy
    name: Otwór odbytowy
    text: Przez to miejsce komórka usuwa **niestrawione resztki** pokarmu.
  - id: wodniczka-tetniaca
    name: Wodniczki tętniące
    text: Dwa pęcherzyki z promienistymi kanalikami. Rytmicznie **usuwają nadmiar wody**, który stale wnika do komórki.
```

Pod modelem są przełączniki (`controls`) — uczeń sam włącza pływanie i pobieranie pokarmu. Kroki przewodnika ustawiają je automatycznie.

Zapis tej sceny w lekcji (fragment):

```yaml
model: biologia/pantofelek          # plik apps/web/src/scenes/biologia/pantofelek.scene.tsx
title: Pantofelek — jedna komórka, która wszystko potrafi
controls:                           # suwaki (slider), przełączniki (toggle), wybór (choice)
  - { id: swim, label: Pantofelek płynie, type: toggle }
steps:                              # przewodnik: małe kroki, kamera leci do `focus`
  - title: Tysiące rzęsek
    text: Ciało pokrywają **rzęski**…
    focus: rzeski                   # id elementu w scenie
    state: { swim: true }           # parametry, na które reaguje scena
parts:                              # elementy do samodzielnego odkrywania
  - id: rzeski
    name: Rzęski
    text: Tysiące krótkich wypustek…
```

## Scena 2D (SVG): budowa ułamka

Ten sam widżet działa z rysunkami SVG — do schematów, wykresów i geometrii płaskiej.

```scene
model: matematyka/budowa-ulamka
title: Z czego składa się ułamek?
height: 360
start: explore
params: { n: 3, d: 4 }
parts:
  - id: licznik
    name: Licznik
    text: 'Liczba **nad** kreską. Mówi, **ile części bierzemy**. W $\frac{3}{4}$ bierzemy 3 części.'
  - id: kreska
    name: Kreska ułamkowa
    text: Oddziela licznik od mianownika. Można ją czytać jak znak dzielenia.
  - id: mianownik
    name: Mianownik
    text: 'Liczba **pod** kreską. Mówi, **na ile równych części** podzielono całość. W $\frac{3}{4}$ — na 4 części.'
  - id: calosc
    name: Całość
    text: Koło to jedna cała pizza. Zamalowane kawałki to część, o której mówi ułamek.
```

## Krok po kroku

Wyjaśnienie podane małymi porcjami: uczeń sam odsłania kolejny kawałek, a poprzednie zostają na ekranie.

```steps
title: Skąd się bierze ułamek?
steps:
  - icon: 🍫
    text: Masz **jedną** tabliczkę czekolady.
  - text: Dzielisz ją na **4 równe** kawałki — tak, żeby żaden nie był większy.
  - text: 'Bierzesz **1** kawałek. To **jedna czwarta** czekolady: $\frac{1}{4}$.'
  - text: 'Bierzesz jeszcze dwa. Masz już **3** z **4** kawałków, czyli $\frac{3}{4}$.'
  - title: Wniosek
    text: Mianownik mówi, na ile równych części dzielisz całość. Licznik mówi, ile tych części bierzesz.
```

```yaml
title: Skąd się bierze ułamek?
steps:
  - icon: 🍫
    text: Masz **jedną** tabliczkę czekolady.
  - text: Dzielisz ją na **4 równe** kawałki…
  - title: Wniosek
    text: Mianownik mówi…
```
