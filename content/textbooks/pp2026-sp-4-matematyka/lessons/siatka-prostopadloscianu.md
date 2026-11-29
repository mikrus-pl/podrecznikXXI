---
title: "Siatka prostopadłościanu – model z kartonu"
kind: laboratorium
requirements: ["kl4-6.4.20"]
minutes: 45
status: szkic
goals:
  - zaplanujesz siatkę prostopadłościanu o zadanych wymiarach, dopasowując długości stykających się krawędzi,
  - narysujesz siatkę wraz ze skrzydełkami do klejenia,
  - wykonasz z kartonu własny, starannie sklejony model prostopadłościanu.
keywords: [laboratorium, siatka prostopadłościanu, model z kartonu, skrzydełka do klejenia, stykające się krawędzie]
---

## Wyzwanie konstruktorskie

Bartek i Pola chcą zrobić własne pudełeczka z kartonu na karty kolekcjonerskie i znalezione nad morzem kamyki. Zamiast kupować gotowe pudełko, zaprojektują je od zera: narysują dokładną **siatkę prostopadłościanu** o wymiarach **$6\text{ cm} \times 4\text{ cm} \times 2\text{ cm}$**, wytną ją i skleją prawdziwy model!

To lekcja laboratoryjna – przygotuj miejsce na biurku i sprawdź, czy masz wszystkie potrzebne narzędzia.

### Co przygotować?

- kartkę z bloku technicznego (cienki karton lepiej trzyma kształt niż zwykły papier; na próbę świetnie sprawdzi się też kartka w kratkę, bo dwie kratki to dokładnie $1\text{ cm}$!),
- linijkę z wyraźną podziałką w centymetrach i milimetrach,
- ekierkę (do pilnowania kątów prostych),
- ostro zatemperowany ołówek i gumkę,
- nożyczki oraz klej w sztyfcie (nie marszczy papieru tak jak klej w płynie).

## Złota zasada siatki prostopadłościanu

W sześcianie wszystkie ściany są jednakowymi kwadratami, więc każdy bok pasuje do każdego innego boku. W prostopadłościanie krawędzie mają różne długości, dlatego przed narysowaniem choćby jednej kreski trzeba zapamiętać dwie zasady:

1. Siatka musi zawierać **6 prostokątów**: dokładnie **3 pary jednakowych ścian**.
2. **Zasada stykających się krawędzi**: każde dwie krawędzie, które po złożeniu mają się ze sobą połączyć, **muszą mieć identyczną długość**! Jeśli krawędź $4\text{ cm}$ spotka się z krawędzią $2\text{ cm}$, pudełko nie zamknie się równo.

```callout
kind: definicja
title: Plan ścian naszego modelu (6 cm × 4 cm × 2 cm)
text: 'Każde pudełko o wymiarach $6\text{ cm} \times 4\text{ cm} \times 2\text{ cm}$ składa się z trzech par prostokątów: **2 podstaw** ($6\text{ cm} \times 4\text{ cm}$), **2 długich ścian bocznych** ($6\text{ cm} \times 2\text{ cm}$) i **2 krótkich ścian bocznych** ($4\text{ cm} \times 2\text{ cm}$).'
```

Sprawdź wszystkie sześć ścian w tabeli projektowej Bartka i Poli:

| Nazwa ściany w modelu | Szerokość na rysunku | Wysokość na rysunku | Do czego przylega w siatce? |
|---|---|---|---|
| **Dół** (podstawa dolna) | $6\text{ cm}$ | $4\text{ cm}$ | pośrodku – trzyma tył, przód, lewą i prawą ścianę |
| **Tył** (długa ściana boczna) | $6\text{ cm}$ | $2\text{ cm}$ | przy górnym boku dna ($6\text{ cm}$) |
| **Góra** (podstawa górna) | $6\text{ cm}$ | $4\text{ cm}$ | przy górnym boku tyłu ($6\text{ cm}$) |
| **Przód** (długa ściana boczna) | $6\text{ cm}$ | $2\text{ cm}$ | przy górnym boku góry ($6\text{ cm}$) |
| **Lewa ściana** (krótka) | $2\text{ cm}$ | $4\text{ cm}$ | z lewej strony dna (wzdłuż boku $4\text{ cm}$) |
| **Prawa ściana** (krótka) | $2\text{ cm}$ | $4\text{ cm}$ | z prawej strony dna (wzdłuż boku $4\text{ cm}$) |

Sprawdź na schemacie, jak pięknie zgadzają się długości!

```text
               6 cm
         +--------------+
         |    PRZÓD     | 2 cm
         +--------------+
         |              |
         |     GÓRA     | 4 cm
         |              |
         +--------------+
         |     TYŁ      | 2 cm
   2 cm  +--------------+  2 cm
+--------+--------------+--------+
|        |              |        |
|  LEWA  |     DÓŁ      | PRAWA  | 4 cm
|        |              |        |
+--------+--------------+--------+
```

Złóż tę siatkę na modelu i sprawdź, które krawędzie się spotkają.

```scene
model: matematyka/skladana-siatka
title: Siatka pudełka 6 cm × 4 cm × 2 cm
caption: Suwak „Para krawędzi” podświetla na biało dwie krawędzie, które po złożeniu się zetkną. Liczby na ścianach to ich wymiary w centymetrach.
height: 470
params: { bryla: prostopadloscian, a: 6, b: 4, c: 2, napisy: nazwy }
controls:
  - { id: zloz, label: Złóż, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
  - { id: para, label: Para krawędzi, type: slider, min: 0, max: 7, step: 1, value: 0 }
  - id: kolory
    label: Kolory ścian
    type: choice
    value: jeden
    options:
      - { value: jeden, label: jeden kolor }
      - { value: pary, label: trzy pary }
steps:
  - title: Sześć prostokątów
    text: Siatka z tabeli leży na stole. **DÓŁ** jest w zielonej ramce – to on zostanie na stole. Zielone linie to 5 zgięć.
    state: { zloz: 0, para: 0, kolory: jeden }
  - title: Trzy pary jednakowych ścian
    text: Te same kolory to jednakowe ściany – DÓŁ i GÓRA (6 × 4), TYŁ i PRZÓD (6 × 2), LEWA i PRAWA (2 × 4).
    state: { zloz: 0, para: 0, kolory: pary }
  - title: LEWA spotyka TYŁ
    text: Białe krawędzie mają po **2 cm**. Gdy obie ściany staną pionowo, te krawędzie zetkną się na całej długości.
    state: { zloz: 0, para: 3, kolory: jeden }
  - title: Pasują do siebie
    text: Ściany stoją. Dwie białe krawędzie po 2 cm tworzą teraz jedną pionową krawędź pudełka.
    state: { zloz: 34, para: 3, kolory: jeden }
  - title: LEWA spotyka GÓRĘ
    text: Zewnętrzny bok LEWEJ ściany ma **4 cm**, lewy bok GÓRY też **4 cm**. Spotkają się, gdy GÓRA zamknie pudełko.
    state: { zloz: 67, para: 4, kolory: jeden }
  - title: PRZÓD domyka pudełko
    text: Wolny bok PRZODU ma **6 cm**, tak samo jak dolny bok DNA. To ostatnie połączenie.
    state: { zloz: 100, para: 1, kolory: jeden }
  - title: Siedem par, siedem skrzydełek
    text: Rozłóż siatkę i przesuwaj suwak „Para krawędzi” od 1 do 7. W każdej parze obie krawędzie mają tę samą długość. Każda para to jedno skrzydełko do klejenia.
    state: { zloz: 0, para: 5, kolory: jeden }
parts:
  - id: dno
    name: Dół
    text: Podstawa dolna 6 cm × 4 cm. Trzyma tył, lewą i prawą ścianę.
  - id: sciany
    name: Pozostałe ściany
    text: TYŁ, GÓRA i PRZÓD tworzą pasek nad dnem. LEWA i PRAWA są doklejone po bokach dna.
  - id: zgiecia
    name: Zgięcia
    text: Pięć krawędzi, wzdłuż których karton się zgina. Pozostałe 7 krawędzi pudełka trzeba skleić.
  - id: sklejenie
    name: Para krawędzi do sklejenia
    text: Dwie krawędzie, które spotkają się po złożeniu. Muszą mieć tę samą długość.
```

Zauważ, jak działa **zasada stykających się krawędzi**:
- Gdy **LEWA** ściana i **TYŁ** podniosą się do pionu, zetkną się ich krawędzie o długości **$2\text{ cm}$** i **$2\text{ cm}$** – pasują idealnie!
- Górny bok **LEWEJ** ściany ma długość **$4\text{ cm}$**, a lewy bok **GÓRY** także ma **$4\text{ cm}$** – pasują idealnie!
- Na samym końcu **PRZÓD** domyka pudełko, łącząc swój wolny bok **$6\text{ cm}$** z dolnym bokiem **DNA** ($6\text{ cm}$), a boki **$2\text{ cm}$** z bokami **LEWEJ** i **PRAWEJ** ściany!

## Budujemy model krok po kroku

```steps
title: Instrukcja wykonania pudełka 6 cm × 4 cm × 2 cm
steps:
  - icon: 📐
    title: 'Krok 1: Narysuj środkowy pasek (6 cm × 12 cm)'
    text: 'Na środku kartki (zostaw po co najmniej $4\text{ cm}$ wolnego marginesu z lewej i prawej strony!) narysuj za pomocą linijki i ekierki pionowy prostokąt o szerokości **$6\text{ cm}$** i wysokości **$12\text{ cm}$**. Podziel go poziomymi liniami od dołu na odcinki: $4\text{ cm}$ (DÓŁ), $2\text{ cm}$ (TYŁ), $4\text{ cm}$ (GÓRA) i $2\text{ cm}$ (PRZÓD). Sprawdź: $4 + 2 + 4 + 2 = 12\text{ cm}$.'
  - icon: 📏
    title: 'Krok 2: Dorysuj lewą i prawą ścianę'
    text: 'Po lewej i po prawej stronie dolnego prostokąta (**DÓŁ**, który ma wysokość $4\text{ cm}$) dorysuj dwa prostokąty wystające na szerokość **$2\text{ cm}$**. Użyj ekierki, aby kąty były idealnie proste!'
  - icon: ✂️
    title: 'Krok 3: Dodaj 7 skrzydełek do klejenia'
    text: 'Do zewnętrznych wolnych boków ścian dorysuj wąskie trapezy o szerokości około **$1\text{ cm}$** z lekko ściętymi rogami (wtedy skrzydełka nie będą o siebie zahaczać w narożnikach!). Dokładnie ile ich trzeba? W prostopadłościanie jest 12 krawędzi, 5 zginamy, więc sklejamy dokładnie **$12 - 5 = 7$ krawędzi** – wystarczy **7 skrzydełek** (po 3 wokół LEWEJ i PRAWEJ ściany oraz 1 na wolnym boku PRZODU).'
  - icon: 🖍️
    title: 'Krok 4: Wytnij i zaznacz zgięcia (bigowanie)'
    text: 'Wytnij całą figurę wzdłuż zewnętrznego konturu (razem ze skrzydełkami – nie odcinaj ich!). Przyłóż linijkę do każdej linii zgięcia i delikatnie przejedź po niej końcówką wypisanego długopisu albo zamkniętymi nożyczkami. Karton zegnie się wtedy idealnie równo, jak z fabryki!'
  - icon: 🧪
    title: 'Krok 5: Próbne złożenie „na sucho” i klejenie'
    text: 'Zanim użyjesz kleju, zegnij wszystkie ściany i skrzydełka do środka. Sprawdź, czy krawędzie schodzą się bez szpar. Jeśli wszystko pasuje, posmaruj skrzydełka klejem, przytrzymaj każde złączenie przez kilka sekund i gotowe – masz własny model prostopadłościanu!'
done: Model gotowy!
```

```callout
kind: wskazowka
title: Chcesz mieć otwierane pudełko na skarby?
text: 'Jeśli nie przykleisz skrzydełek przy ścianie **GÓRA** i **PRZÓD** (zostawisz tylko jedno skrzydełko z przodu jako wsuwany języczek, dokładnie tak jak w pudełku po paście do zębów), powstanie prawdziwe otwierane pudełeczko!'
```

```callout
kind: uwaga
title: Najczęstsza pomyłka przy rysowaniu siatki
text: 'Nie dorysowuj skrzydełka po **obu** stronach pary krawędzi, które mają się skleić – wystarczy jedno skrzydełko, wklejane pod sąsiednią ścianę. Zawsze też sprawdzaj kąty ekierką: nawet drobne przekrzywienie sprawia, że pudełko będzie krzywe.'
```

## Sprawdzian projektu i obliczenia wzorcowe

```order
task: Ułóż etapy budowania kartonowego modelu prostopadłościanu w najlepszej kolejności.
items:
  - 'Spisz wymiary trzech par prostokątnych ścian.'
  - 'Narysuj środkowy pasek 4 ścian oraz dwie ściany boczne, sprawdzając długości stykających się krawędzi.'
  - 'Dorysuj 7 skrzydełek do klejenia ze ściętymi rogami.'
  - 'Wytnij siatkę wzdłuż zewnętrznego konturu i odgnieć linie zgięcia przy linijce.'
  - 'Złóż model próbnie bez kleju, a potem sklej skrzydełka.'
```

```reveal
title: Zadanie 1 – jak dużą kartkę wybrać?
prompt: 'Jakie są całkowite wymiary (szerokość i wysokość) naszej siatki pudełka $6\text{ cm} \times 4\text{ cm} \times 2\text{ cm}$ bez skrzydełek? A ile miejsca trzeba zarezerwować na kartce, jeśli każde skrzydełko ma szerokość $1\text{ cm}$?'
hint: 'Policz sumę szerokości w najszerszym miejscu (LEWA + DÓŁ + PRAWA) oraz długość pionowego paska (DÓŁ + TYŁ + GÓRA + PRZÓD).'
answer: 'Bez skrzydełek siatka ma szerokość $2 + 6 + 2 = 10\text{ cm}$ i wysokość $4 + 2 + 4 + 2 = 12\text{ cm}$. Jeśli na skrajnych brzegach dołożymy po $1\text{ cm}$ skrzydełek z lewej, z prawej oraz na górze paska, potrzebujemy prostokąta o wymiarach co najmniej **$12\text{ cm} \times 13\text{ cm}$** (warto zostawić mały zapas i wziąć kartkę np. $14\text{ cm} \times 15\text{ cm}$).'
```

```scene
model: matematyka/skladana-siatka
title: Zaprojektuj własne pudełko
caption: Ustaw wymiary i złóż siatkę. Przełącznik „Pomyłka Igora” obraca ściany boczne tak, jak na jego rysunku.
height: 470
params: { bryla: prostopadloscian, napisy: nazwy, kolory: pary }
controls:
  - { id: a, label: Długość, type: slider, min: 4, max: 8, step: 1, value: 6, unit: cm }
  - { id: b, label: Szerokość, type: slider, min: 3, max: 5, step: 1, value: 4, unit: cm }
  - { id: c, label: Wysokość, type: slider, min: 1, max: 3, step: 1, value: 2, unit: cm }
  - { id: zloz, label: Złóż, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
  - { id: blad, label: Pomyłka Igora, type: toggle, value: false }
steps:
  - title: Pudełko Poli
    text: Pola chce pudełko 5 cm × 3 cm × 2 cm. Siatka zmienia się razem z wymiarami. Odczytaj z niej wymiary wszystkich sześciu ścian.
    state: { a: 5, b: 3, c: 2, zloz: 0, blad: false }
  - title: Składa się
    text: Każda krawędź trafia na krawędź tej samej długości.
    state: { a: 5, b: 3, c: 2, zloz: 100, blad: false }
  - title: Rysunek Igora
    text: Igor rysował pudełko 6 cm × 4 cm × 2 cm, ale ściany boczne przyłożył do dna krótszym bokiem. Zanim przejdziesz dalej, pomyśl, co się stanie przy składaniu.
    state: { a: 6, b: 4, c: 2, zloz: 0, blad: true }
  - title: Nie pasuje
    text: Ściany boczne zakrywają tylko połowę boku dna i sterczą dwa razy wyżej niż TYŁ. Krawędź 4 cm trafiła na krawędź 2 cm.
    state: { a: 6, b: 4, c: 2, zloz: 34, blad: true }
  - title: Twój projekt
    text: Wyłącz pomyłkę, ustaw własne wymiary i sprawdź, czy siatka się składa. Potem narysuj ją w zeszycie.
    state: { a: 7, b: 4, c: 2, zloz: 0, blad: false }
parts:
  - id: dno
    name: Dół
    text: Podstawa dolna. Jej boki mają długość i szerokość pudełka.
  - id: sciany
    name: Pozostałe ściany
    text: Każda ściana ma naprzeciwko siebie jednakową – w tym samym kolorze.
  - id: zgiecia
    name: Zgięcia
    text: Pięć krawędzi, wzdłuż których karton się zgina.
```

```reveal
title: Zadanie 2 – własny projekt na kartce A5
prompt: 'Pola chce zrobić mniejsze pudełeczko o wymiarach $5\text{ cm} \times 3\text{ cm} \times 2\text{ cm}$. Wypisz wymiary wszystkich 6 ścian jej prostopadłościanu. Oblicz szerokość i wysokość siatki (bez skrzydełek) narysowanej według naszego wzoru. Czy zmieści się na zeszytowej kartce A5 ($14{,}8\text{ cm} \times 21\text{ cm}$)?'
hint: 'Środkowy pasek niech ma szerokość $5\text{ cm}$ i zawiera kolejno boki: $3\text{ cm}$, $2\text{ cm}$, $3\text{ cm}$ i $2\text{ cm}$.'
answer: 'Trzy pary ścian: dwie ściany $5\text{ cm} \times 3\text{ cm}$, dwie $5\text{ cm} \times 2\text{ cm}$ oraz dwie $3\text{ cm} \times 2\text{ cm}$. Wysokość środkowego paska: $3 + 2 + 3 + 2 = 10\text{ cm}$. Szerokość z bocznymi ścianami: $2 + 5 + 2 = 9\text{ cm}$. Siatka $9\text{ cm} \times 10\text{ cm}$ bez problemu zmieści się na kartce A5 (nawet z dużym zapasem na skrzydełka)!'
```

```reveal
title: Zadanie 3 – znajdź błąd na rysunku Igora
prompt: 'Igor rysował siatkę prostopadłościanu $6\text{ cm} \times 4\text{ cm} \times 2\text{ cm}$. Środkowy pasek o szerokości $6\text{ cm}$ podzielił poprawnie ($4$, $2$, $4$, $2$), ale po lewej i prawej stronie dna ($6 \times 4$) dorysował ściany $4\text{ cm} \times 2\text{ cm}$ tak, że przylegają do dna krótszym bokiem ($2\text{ cm}$), a wystają na $4\text{ cm}$ na zewnątrz. Co się stanie, gdy Igor spróbuje złożyć pudełko?'
hint: 'Porównaj długości krawędzi, które powinny się zetknąć przy zginaniu!'
answer: 'Po pierwsze, bok $2\text{ cm}$ nie przykrywa całego boku $4\text{ cm}$ dna (zostaje szpara $2\text{ cm}$). Po drugie, wystająca na $4\text{ cm}$ ściana po zgięciu będzie dwa razy wyższa niż sąsiednie ściany TYŁ i PRZÓD, które mają wysokość tylko $2\text{ cm}$! Boczne ściany muszą przylegać do dna krawędzią **$4\text{ cm}$**, a wystawać na **$2\text{ cm}$**.'
```

## Sprawdź się

```quiz
title: Cztery pytania z laboratorium siatek
questions:
  - question: Ile par jednakowych prostokątów tworzy siatkę każdego prostopadłościanu?
    options:
      - text: '3 pary (razem 6 prostokątów)'
        correct: true
      - text: '2 pary (razem 4 prostokąty)'
        feedback: 'Z 4 prostokątów powstanie tylko opaska – zabraknie dwóch ścian na zamknięcie pudełka.'
      - text: '6 par (razem 12 prostokątów)'
        feedback: '12 to liczba krawędzi, a ścian jest 6, czyli 3 pary.'
      - text: '1 para i 4 zupełnie różne ściany'
        feedback: 'Każda ściana prostopadłościanu ma dokładnie jedną jednakową ścianę naprzeciwko siebie.'
  - question: 'Prostopadłościan ma wymiary $8\text{ cm} \times 5\text{ cm} \times 3\text{ cm}$. Na siatce dwie krawędzie spotykają się po złożeniu. Jeśli jedna z nich ma długość $3\text{ cm}$, to jaką długość musi mieć druga?'
    options:
      - text: '3 cm'
        correct: true
      - text: '5 cm'
        feedback: 'Krawędzie różnej długości nie zejdą się równo – jedna będzie wystawać!'
      - text: '8 cm'
        feedback: 'Krawędź 8 cm może połączyć się po złożeniu tylko z inną krawędzią o długości 8 cm.'
      - text: 'dowolną, bo można ją przyciąć'
        feedback: 'Poprawna siatka składa się dokładnie bez żadnego docinania.'
    explanation: 'Każde dwie krawędzie siatki, które stykają się po złożeniu bryły, muszą mieć tę samą długość.'
  - question: Ile skrzydełek do klejenia wystarcza do szczelnego sklejenia całego zamkniętego prostopadłościanu z jednej siatki?
    options:
      - text: '7'
        correct: true
      - text: '5'
        feedback: '5 krawędzi zostaje zgiętych (nie były rozcinane), więc kleimy pozostałe krawędzie.'
      - text: '12'
        feedback: 'Gdy trzeba by sklejać aż 12 krawędzi, to żadna ściana nie byłaby połączona z inną w siatce!'
      - text: '14'
        feedback: 'Na każdą z 7 sklejanych par krawędzi wystarczy jedno skrzydełko, nie dwa.'
    explanation: 'Z 12 krawędzi prostopadłościanu 5 pozostaje zgięciami na siatce, więc sklejamy $12 - 5 = 7$ par krawędzi.'
  - question: 'W siatce prostopadłościanu o wymiarach $7\text{ cm} \times 4\text{ cm} \times 2\text{ cm}$ środkowy pasek ma szerokość $7\text{ cm}$ i składa się kolejno ze ścian o długościach $4\text{ cm}$, $2\text{ cm}$, $4\text{ cm}$ i $2\text{ cm}$. Jakie wymiary mają dwie brakujące ściany boczne?'
    options:
      - text: '4 cm × 2 cm'
        correct: true
      - text: '7 cm × 4 cm'
        feedback: 'Ściany 7 cm × 4 cm już są w środkowym pasku (dwie sztuki).'
      - text: '7 cm × 2 cm'
        feedback: 'Ściany 7 cm × 2 cm też już są w środkowym pasku (dwie sztuki).'
      - text: '4 cm × 4 cm'
        feedback: 'Krawędzie pudełka to 7, 4 i 2 cm – nie ma tu drugiej krawędzi o długości 4 cm w tej samej ścianie.'
    explanation: 'W pasku mamy już dwie ściany $7 \times 4$ i dwie $7 \times 2$. Brakuje trzeciej pary: dwóch ścian $4\text{ cm} \times 2\text{ cm}$.'
```

## Podsumowanie

- Siatka prostopadłościanu składa się z **6 prostokątów**: dokładnie **3 par jednakowych ścian**.
- Krawędzie, które po złożeniu bryły mają się ze sobą połączyć, muszą mieć **tę samą długość**.
- Do sklejenia zamkniętego modelu z jednej siatki wystarczy dokładnie **7 skrzydełek** (bo 5 z 12 krawędzi to zgięcia).
- Rysowanie kątów prostych ekierką, delikatne odgniecenie zgięć przy linijce i próbne złożenie bez kleju to sekret równego, estetycznego modelu z kartonu.
