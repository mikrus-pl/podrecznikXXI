---
title: "Duże liczby: tysiące i miliony"
requirements: ["kl4-6.1.1", "kl4-6.1.8"]
minutes: 45
status: szkic
goals:
  - poznasz rzędy od jedności do milionów,
  - podzielisz dużą liczbę na klasy po trzy cyfry,
  - przeczytasz i zapiszesz liczby do kilku milionów,
  - zobaczysz, jak wielki jest milion.
keywords: [tysiąc, milion, rząd, klasa, liczydło, zapis słowny]
---

## Od klasy do całego kraju

Liczby wokół nas bywają małe i bardzo duże. Odsłaniaj kolejne kroki — każda liczba jest większa od poprzedniej.

```steps
title: Coraz więcej ludzi
steps:
  - icon: 🏫
    text: 'W Twojej klasie jest kilkanaście albo dwadzieścia kilka osób, na przykład **24**.'
  - icon: 🏢
    text: 'W całej szkole może się uczyć kilkaset osób, na przykład **640**.'
  - icon: 🏟️
    text: 'Duży stadion mieści ponad **50 000** kibiców.'
  - icon: 🏙️
    text: 'W Warszawie mieszka prawie **2 000 000** osób.'
  - icon: 🇵🇱
    text: 'W całej Polsce mieszka około **37 000 000** osób.'
  - title: Pytanie
    text: 'Jak przeczytać takie liczby? I dlaczego w zapisie 37 000 000 są odstępy? Pomoże nam **liczydło**.'
```

## Liczydło: pręty to rzędy

Liczydło ma pręty z koralikami. Każdy pręt to jeden **rząd**. Pręt na lewo jest wart **10 razy więcej** niż pręt obok niego po prawej — tak samo jak kolumny klocków.

```scene
model: matematyka/liczydlo
title: Liczydło z siedmioma prętami
caption: Kliknij pręt, żeby dołożyć koralik, albo koralik, żeby go zdjąć — suwaki przesuną się same. Możesz też ustawiać pręty suwakami. Dziesiąty koralik zamienia się w jeden na pręcie po lewej.
height: 470
params: { liczba: 7 }
controls:
  - { id: miliony, label: Miliony, type: slider, min: 0, max: 9, value: 0 }
  - { id: setki-tysiecy, label: Setki tysięcy, type: slider, min: 0, max: 9, value: 0 }
  - { id: dziesiatki-tysiecy, label: Dziesiątki tysięcy, type: slider, min: 0, max: 9, value: 0 }
  - { id: tysiace, label: Tysiące, type: slider, min: 0, max: 9, value: 0 }
  - { id: setki, label: Setki, type: slider, min: 0, max: 9, value: 0 }
  - { id: dziesiatki, label: Dziesiątki, type: slider, min: 0, max: 9, value: 0 }
  - { id: jednosci, label: Jedności, type: slider, min: 0, max: 9, value: 7 }
  - { id: klasy, label: Pokaż klasy, type: toggle }
  - { id: slownie, label: Zapis słowny, type: toggle }
  - { id: licz, label: Dodawaj po 1, type: toggle }
steps:
  - title: Jedności
    text: 'Na pierwszym pręcie od prawej są **jedności**. 7 koralików to liczba **7**.'
    focus: jednosci
    state: { liczba: 7, klasy: false, slownie: false, licz: false }
  - title: Dziesiątki i setki
    text: 'Drugi pręt to **dziesiątki**, trzeci — **setki**. Liczba 352 to 3 koraliki na pręcie setek, 5 na pręcie dziesiątek i 2 na pręcie jedności.'
    focus: setki
    state: { liczba: 352 }
  - title: Dziesięć za jeden
    text: 'Zaczynamy od 998 i dodajemy po jednym: 999, a potem… Dziesięć koralików znika, a na pręcie po lewej pojawia się jeden. Tak z 999 robi się 1000.'
    state: { liczba: 998, licz: true }
  - title: Tysiące
    text: 'Czwarty pręt to **tysiące**. Liczba 2026 to 2 tysiące, 0 setek, 2 dziesiątki i 6 jedności.'
    focus: tysiace
    state: { liczba: 2026, licz: false }
  - title: Dziesiątki i setki tysięcy
    text: 'Dalej są **dziesiątki tysięcy** i **setki tysięcy**. W liczbie 52 019 jest 5 dziesiątek tysięcy, czyli 50 000.'
    focus: dziesiatki-tysiecy
    state: { liczba: 52019 }
  - title: Klasy po trzy
    text: 'Pręty łączymy w grupy po trzy — to **klasy**. Trzy pierwsze od prawej to **klasa jedności**, trzy następne to **klasa tysięcy**. Dlatego w zapisie robimy odstęp: **52 019**.'
    state: { liczba: 52019, klasy: true }
  - title: Czytamy klasami
    text: 'Czytamy od lewej, klasa po klasie. Najpierw liczba z klasy tysięcy i słowo „tysiące”, potem reszta: **pięćdziesiąt dwa tysiące dziewiętnaście**.'
    focus: klasa-tysiecy
    state: { liczba: 52019, klasy: true, slownie: true }
  - title: Miliony
    text: 'Siódmy pręt to **miliony** — początek **klasy milionów**. Milion to tysiąc tysięcy: 1 000 000. Ta liczba to cztery miliony pięćdziesiąt dwa tysiące dziewiętnaście.'
    focus: miliony
    state: { liczba: 4052019, klasy: true, slownie: true }
  - title: Prawie milion
    text: 'Liczba 999 998 jest bardzo blisko miliona. Patrz, jak koraliki zamieniają się po kolei na wszystkich prętach!'
    state: { liczba: 999998, klasy: true, slownie: true, licz: true }
parts:
  - id: jednosci
    name: Jedności (J)
    text: Pierwszy pręt od prawej. Każdy koralik oznacza **1**.
  - id: dziesiatki
    name: Dziesiątki (D)
    text: Każdy koralik oznacza **10**.
  - id: setki
    name: Setki (S)
    text: Każdy koralik oznacza **100**.
  - id: tysiace
    name: Tysiące (T)
    text: 'Każdy koralik oznacza **1000**. Od tego pręta zaczyna się klasa tysięcy.'
  - id: dziesiatki-tysiecy
    name: Dziesiątki tysięcy (DT)
    text: Każdy koralik oznacza **10 000** — dziesięć tysięcy.
  - id: setki-tysiecy
    name: Setki tysięcy (ST)
    text: Każdy koralik oznacza **100 000** — sto tysięcy.
  - id: miliony
    name: Miliony (M)
    text: 'Każdy koralik oznacza **1 000 000** — milion, czyli tysiąc tysięcy.'
  - id: klasa-jednosci
    name: Klasa jedności
    text: 'Trzy pierwsze rzędy od prawej: jedności, dziesiątki, setki. Czytamy je jak zwykłą liczbę trzycyfrową.'
  - id: klasa-tysiecy
    name: Klasa tysięcy
    text: 'Tysiące, dziesiątki tysięcy i setki tysięcy. Liczbę z tej klasy czytamy i dodajemy słowo **tysiąc, tysiące** albo **tysięcy**.'
  - id: klasa-milionow
    name: Klasa milionów
    text: 'Zaczyna się od milionów. Liczbę z tej klasy czytamy i dodajemy słowo **milion, miliony** albo **milionów**.'
```

## Jak czytać i pisać duże liczby

```callout
kind: wskazowka
title: Przepis na dużą liczbę
text: "1. Od **prawej** strony podziel cyfry na grupy po trzy — to klasy.  \n2. Czytaj od **lewej**: każdą grupę jak liczbę trzycyfrową i dodaj nazwę klasy (milionów, tysięcy).  \n3. Klasę złożoną z samych zer pomijasz."
```

Przykład: **3 405 060** → 3 | 405 | 060 → *trzy miliony czterysta pięć tysięcy sześćdziesiąt*.

Słowa „tysiąc” i „milion” zmieniają formę:

| ile | tysiące | miliony |
|---|---|---|
| 1 | tysiąc | milion |
| 2, 3, 4 (także 22, 23, 24, 32…) | dwa tysiące | dwa miliony |
| 5 i więcej (także 11–14, 25…) | pięć tysięcy | pięć milionów |

```callout
kind: uwaga
text: 'Gdy zamieniasz zapis słowny na cyfry, pamiętaj o **zerach**. „Dwa miliony trzysta tysięcy siedem” to 2 300 007 — w klasie jedności stoi 007, a nie samo 7.'
```

## Jak wielki jest milion?

Milion to tysiąc tysięcy. Łatwo to powiedzieć, ale trudno sobie wyobrazić. Zbudujmy milion z kostek — każdy krok to **10 razy** więcej klocków.

```scene
model: matematyka/milion
title: Od kostki do miliona
caption: Przesuwaj suwak „Ile razy po 10?” — klocki przylatują dziesiątkami, a widok się oddala.
height: 460
controls:
  - { id: poziom, label: Ile razy po 10?, type: slider, min: 0, max: 6, value: 0 }
  - { id: centymetry, label: Kostka ma 1 cm, type: toggle, value: true }
  - { id: uczen, label: Porównaj z uczniem, type: toggle }
steps:
  - title: Jedna kostka
    text: 'Zacznijmy od jednej małej kostki. Niech ma krawędź **1 cm** — jak kostka z zestawu klocków.'
    state: { poziom: 0, uczen: false }
  - title: Dziesięć
    text: '10 kostek tworzy słupek długości **10 cm** — tyle, ile pierwsze dziesięć centymetrów na Twojej linijce.'
    state: { poziom: 1 }
  - title: Sto
    text: '10 słupków to płytka: **100** kostek.'
    state: { poziom: 2 }
  - title: Tysiąc
    text: '10 płytek to sześcian: **1000** kostek. Jego krawędź ma 10 cm. Gdyby był pusty w środku, zmieściłby dokładnie **litr** wody.'
    state: { poziom: 3 }
  - title: Dziesięć tysięcy
    text: '10 takich sześcianów to słupek długości **1 metra** — już **10 000** kostek.'
    state: { poziom: 4, uczen: true }
  - title: Sto tysięcy
    text: '10 metrowych słupków to płytka o boku 1 metra: **100 000** kostek.'
    state: { poziom: 5 }
  - title: Milion!
    text: '10 płytek to sześcian o krawędzi **1 metra**: **1 000 000** małych kostek. Sięgałby dorosłej osobie mniej więcej do pasa.'
    state: { poziom: 6 }
```

```callout
kind: ciekawostka
title: Liczymy do miliona
text: 'Gdyby liczyć bez przerwy, w dzień i w nocy, po jednej liczbie na sekundę, do miliona liczylibyśmy ponad **11 dni**.'
```

## Twoja kolej

```match
title: Połącz liczbę z jej zapisem słownym
pairs:
  - { left: '40 500', right: czterdzieści tysięcy pięćset }
  - { left: '45 000', right: czterdzieści pięć tysięcy }
  - { left: '400 500', right: czterysta tysięcy pięćset }
  - { left: '4 000 050', right: cztery miliony pięćdziesiąt }
```

```reveal
title: Zadanie 1
prompt: Zapisz cyframi liczbę „dwa miliony trzysta tysięcy siedem”.
hint: 'Narysuj trzy klasy: miliony | tysiące | jedności. W każdej klasie muszą być trzy cyfry (oprócz pierwszej z lewej).'
answer: '2 | 300 | 007, czyli **2 300 007**.'
```

```reveal
title: Zadanie 2 — wyzwanie
prompt: Ile jest wszystkich liczb czterocyfrowych?
hint: Najmniejsza liczba czterocyfrowa to 1000, a największa to 9999. Ile jest liczb od 1 do 9999? Ile z nich ma mniej niż cztery cyfry?
answer: 'Od 1 do 9999 jest 9999 liczb. Liczb, które mają mniej niż cztery cyfry (od 1 do 999), jest 999. Zostaje 9999 − 999 = **9000** liczb czterocyfrowych.'
```

## Sprawdź się

```quiz
title: Duże liczby
questions:
  - question: Jak zapisać cyframi „sto dwa tysiące dwadzieścia”?
    options:
      - text: '102 020'
        correct: true
      - text: '120 020'
        feedback: To byłoby „sto dwadzieścia tysięcy dwadzieścia”.
      - text: '102 200'
        feedback: To byłoby „sto dwa tysiące dwieście”.
      - text: '1 020 020'
  - question: Ile tysięcy jest w milionie?
    options:
      - text: '1000'
        correct: true
      - text: '100'
      - text: '10'
      - text: '10 000'
    explanation: Milion to tysiąc tysięcy — dlatego zapisujemy go jako 1 000 000, z dwiema grupami zer.
  - question: W którym rzędzie stoi cyfra 3 w liczbie 7 384 615?
    options:
      - text: setek tysięcy
        correct: true
      - text: dziesiątek tysięcy
        feedback: Dziesiątki tysięcy to drugi rząd klasy tysięcy — stoi tam 8.
      - text: setek
      - text: milionów
        feedback: W rzędzie milionów stoi 7.
  - question: Która forma jest poprawna?
    options:
      - text: dwadzieścia dwa tysiące
        correct: true
      - text: dwadzieścia dwa tysięcy
        feedback: Gdy liczba kończy się na 2, 3 lub 4 (ale nie 12–14), mówimy „tysiące”.
      - text: dwadzieścia dwa tysiąc
  - question: 'Ile to jest 999 999 + 1?'
    options:
      - text: '1 000 000'
        correct: true
      - text: '999 1000'
        feedback: Dziesięć jedności to dziesiątka — trzeba zrobić wymianę na wszystkich prętach.
      - text: '1 000 999'
      - text: '100 000'
```

## Podsumowanie

- Rzędy od prawej: jedności, dziesiątki, setki, tysiące, dziesiątki tysięcy, setki tysięcy, miliony. Każdy jest 10 razy większy od poprzedniego.
- Rzędy łączymy po trzy w **klasy**: klasę jedności, klasę tysięcy, klasę milionów. Między klasami zostawiamy odstęp.
- Dużą liczbę czytamy od lewej, klasa po klasie, dodając słowa „tysięcy”, „milionów”.
- Milion to tysiąc tysięcy: 1 000 000. Milion kostek o krawędzi 1 cm tworzy sześcian o krawędzi 1 metra.
