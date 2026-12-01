---
title: "Atlas: rozpoznaj mech, paproć, skrzyp i widłak"
requirements: ["II.4.1.b", "II.4.2.b"]
minutes: 45
status: szkic
goals:
  - 'wymienisz cechy, po których rozpoznasz mech,'
  - 'odróżnisz trzy grupy paprociowych: paprocie, skrzypy i widłaki,'
  - 'posłużysz się kluczem do rozpoznawania roślin zarodnikowych,'
  - 'rozpoznasz nieznaną roślinę jako mech albo roślinę paprociową.'
keywords: [mchy, paprociowe, paprocie, skrzypy, widłaki, zarodnie, chwytniki, kłącze, kłos zarodnionośny, okółek, klucz do oznaczania]
---

## Cztery zielone zagadki

Na leśnej wycieczce Ola i Tomek znaleźli cztery rośliny. Na kamieniu rosła miękka, zielona poduszka. Pod drzewami stała wysoka roślina z pierzastymi liśćmi. Na wilgotnej łące – coś jak maleńka choinka z wianuszkami cienkich gałązek. A po ziemi ciągnął się zielony „sznur” z drobniutkimi listkami.

Żadna z tych roślin nie miała kwiatów. Jak się dowiedzieć, czym są? Wystarczy kilka cech i klucz.

```recap
title: 'Przypomnij sobie mchy i paprocie'
prompt: 'Obie grupy znasz z lekcji o mchach, paprociach i roślinach nasiennych. Jeśli coś wymaga odświeżenia, wybierz kartę.'
tabs:
  - label: Mchy
    text: 'Niskie, bez korzeni – mają tylko nitkowate chwytniki. Wodę chłoną całą powierzchnią. Na cienkim trzonku wyrasta zarodnia z zarodnikami.'
    link: /lekcja/pp2025-sp-5-biologia/mchy-paprocie-i-nasienne
    linkLabel: Od mchów i paproci do roślin nasiennych
  - label: Paprocie
    text: 'Mają korzenie, podziemne kłącze i duże, pierzaste liście. Pod liśćmi są brązowe kupki zarodni.'
  - label: Zarodniki
    text: 'Mchy i paprocie nie mają kwiatów ani nasion. Rozmnażają się przez zarodniki, a do zapłodnienia potrzebują wody.'
```

## Po czym rozpoznać mech?

Mchy to najmniejsze rośliny lądowe w naszych lasach. Oto ich znaki rozpoznawcze:

- rosną **niskimi, gęstymi darniami** (płatami jak mały trawnik) albo poduszkami,
- mają cienkie łodyżki z **drobnymi listkami**,
- **nie mają korzeni** – tylko nitkowate chwytniki,
- na cienkich trzonkach wyrastają **zarodnie** z zarodnikami,
- rosną najczęściej w wilgotnych, cienistych miejscach.

W lesie często spotkasz **płonnik pospolity**, a na torfowiskach – **torfowiec**. Torfowiec jest bladozielony albo czerwonawy i chłonie wodę jak gąbka.

## Paprociowe – trzy grupy

Paprocie mają krewnych, którzy wcale ich nie przypominają: **skrzypy** i **widłaki**. Wszystkie trzy grupy razem nazywamy **paprociowymi**. W wielu książkach spotkasz też nazwę paprotniki.

```callout
kind: definicja
title: 'Paprociowe'
text: '**Paprociowe** to paprocie, skrzypy i widłaki. Mają korzenie, łodygi i liście, a w nich tkanki przewodzące wodę. Nie mają kwiatów ani nasion – rozmnażają się przez **zarodniki**.'
```

```steps
title: 'Paproć, skrzyp, widłak – znaki rozpoznawcze'
steps:
  - title: 'Paprocie'
    text: 'Mają **duże, zwykle pierzaste liście**. Młode liście są zwinięte jak muszla ślimaka. Na spodzie liści są brązowe kupki **zarodni**. Pod ziemią rośnie kłącze – podziemna łodyga. Przykłady: narecznica samcza, orlica pospolita, paprotka zwyczajna.'
  - title: 'Skrzypy'
    text: 'Łodyga jest **członowana** – składa się z odcinków połączonych kolankami. Jest szorstka i pusta w środku. Przy kolankach drobne liście zrastają się w ząbkowane **pochewki**. Z kolanek wyrastają też **okółki** – wianuszki cienkich, zielonych gałązek.'
  - title: 'Skrzyp polny wiosną'
    text: 'Wczesną wiosną skrzyp polny wypuszcza brunatne pędy bez gałązek. Na ich szczycie jest **kłos** z zarodniami. Zielone pędy z gałązkami wyrastają dopiero później.'
  - title: 'Widłaki'
    text: 'Łodyga **płoży się**, czyli ciągnie się po ziemi. Rozwidla się jak widły – stąd nazwa. Jest gęsto okryta drobnymi, łuskowatymi listkami i wygląda jak zielony sznur. Zarodnie są w **kłosach** na szczytach pędów.'
  - title: 'Widłak goździsty'
    text: 'Najczęstszy nasz widłak. Jego żółtawe kłosy rosną po dwa na długich, cienkich szypułkach. Widłaki rosną bardzo wolno – przez wiele lat.'
done: 'Rozumiem'
```

```callout
kind: ciekawostka
title: 'Garnki szorowane skrzypem'
text: 'Łodyga skrzypu jest szorstka, bo zawiera krzemionkę – tę samą substancję, z której składa się piasek. Dawniej pędami skrzypu szorowano garnki i polerowano drewno.'
```

## Klucz do roślin zarodnikowych

Klucz zadaje pytania po kolei. Najpierw sprawdza, czy roślina w ogóle jest zarodnikowa. Potem pyta o podstawę rośliny, o liście i o łodygę.

```scene
model: biologia/klucz-roslin-zarodnikowych
title: 'Klucz: mech czy roślina paprociowa?'
caption: 'Rysunki schematyczne, nie w skali. Cecha, o którą pyta klucz, świeci na rysunkach. Konwalia to roślina nasienna – jest tu do porównania.'
height: 520
start: steps
markers: false
params: { okaz: auto, sciezka: "" }
controls:
  - id: okaz
    label: Okaz
    type: choice
    value: auto
    options:
      - { value: auto, label: wszystkie }
      - { value: plonnik, label: płonnik }
      - { value: torfowiec, label: torfowiec }
      - { value: narecznica, label: narecznica }
      - { value: skrzyp, label: skrzyp }
      - { value: widlak, label: widłak }
      - { value: konwalia, label: konwalia }
steps:
  - title: Sześć roślin
    text: 'Na rysunkach jest sześć roślin. Klucz zada najwyżej cztery pytania.'
    state: { okaz: auto, sciezka: "" }
  - title: Kwiaty czy zarodnie?
    text: 'Pierwsze pytanie: czy roślina ma kwiaty, szyszki albo nasiona? Świecą kwiaty konwalii i zarodnie pozostałych roślin. Konwalia to roślina nasienna – odpada.'
    focus: pytanie
    state: { okaz: auto, sciezka: "" }
  - title: Co u podstawy?
    text: 'Zostały rośliny zarodnikowe. Mchy nie mają korzeni. Paprociowe mają korzenie.'
    state: { okaz: auto, sciezka: "zarodnie" }
  - title: Jakie liście?
    text: 'Paproć ma duże, pierzaste liście z zarodniami od spodu. Skrzyp i widłak mają liście drobne.'
    state: { okaz: auto, sciezka: "zarodnie/korzenie" }
  - title: Jaka łodyga?
    text: 'Skrzyp ma łodygę z kolankami i okółkami gałązek. Widłak płoży się po ziemi i jest gęsto okryty listkami.'
    state: { okaz: auto, sciezka: "zarodnie/korzenie/drobne" }
  - title: Twoja kolej
    text: 'Teraz rozpoznaj jedną roślinę – jej nazwa pojawi się na końcu. Odpowiadaj na pytania klucza samodzielnie. Potem wybierz pod sceną inny okaz.'
    state: { okaz: torfowiec, sciezka: "" }
parts:
  - id: okaz
    name: Okazy
    text: 'Rysunki roślin. Świeci cecha, o którą pyta klucz.'
  - id: pytanie
    name: Pytanie klucza
    text: 'Jedno pytanie o jedną cechę. Wybierz odpowiedź, która pasuje do rysunku.'
  - id: wynik
    name: Karta grupy
    text: 'Gdy klucz dojdzie do końca, karta podaje grupę roślin i jej znaki rozpoznawcze.'
```

## Mech czy paprociowa – porównanie

| cecha | mchy | paprocie | skrzypy | widłaki |
|---|---|---|---|---|
| korzenie | brak (chwytniki) | są, z kłączem | są, z kłączem | są |
| liście | drobne listki | duże, pierzaste | drobne, zrośnięte w pochewki | drobne, łuskowate, gęsto na łodydze |
| łodyga | cienka łodyżka | podziemne kłącze | członowana, z okółkami gałązek | płożąca się, rozwidlona |
| gdzie są zarodnie | w zarodni na trzonku | na spodzie liści | w kłosie na szczycie pędu | w kłosach na szczytach pędów |

## Atlas – sprawdź oko przyrodnika

```flashcards
title: 'Nieznane rośliny – mech czy paprociowa?'
cards:
  - { front: 'W lesie na ziemi leżą sinozielone, zbite poduszki. Roślina nie ma korzeni, a jej łodyżki pokrywają drobne listki.', back: 'Mech (to bielistka siwa).' }
  - { front: 'Jeden duży, pierzasty liść wyrasta wprost z ziemi i sięga dorosłemu do pasa, a nawet wyżej. Pod ziemią biegnie długie kłącze.', back: 'Paproć (to orlica pospolita).' }
  - { front: 'Mała roślina na murze. Pierzaste liście mają od spodu okrągłe, pomarańczowe kupki zarodni.', back: 'Paproć (to paprotka zwyczajna).' }
  - { front: 'Łodyga z kolankami, z których wyrastają okółki cienkich, rozgałęzionych i zwisających gałązek.', back: 'Skrzyp (to skrzyp leśny).' }
  - { front: 'Zielony „sznur” płoży się po ściółce, rozwidla się i jest gęsto okryty kłującymi listkami. Na szczytach pędów są kłosy bez szypułek.', back: 'Widłak (to widłak jałowcowaty).' }
```

```callout
kind: uwaga
title: 'Patrz, nie zrywaj'
text: 'Wszystkie widłaki w Polsce są pod ochroną – nie wolno ich zrywać ani wykopywać. Nie wyrywaj też kęp mchu. Do rozpoznawania wystarczą oczy, lupa i zdjęcie.'
```

## Sprawdź się

```quiz
title: 'Pięć zagadek z leśnej ścieżki'
questions:
  - question: 'Roślina tworzy niską, gęstą darń. Nie ma korzeni, a na cienkich trzonkach ma małe zarodnie. Co to jest?'
    options:
      - text: 'mech'
        correct: true
      - text: 'widłak'
        feedback: 'Widłak ma korzenie i płożącą się łodygę z kłosami zarodni.'
      - text: 'skrzyp'
        feedback: 'Skrzyp ma korzenie, kłącze i łodygę z kolankami.'
  - question: 'Zaznacz wszystkie grupy roślin, które należą do paprociowych.'
    multiple: true
    options:
      - text: 'paprocie'
        correct: true
      - text: 'skrzypy'
        correct: true
      - text: 'widłaki'
        correct: true
      - text: 'mchy'
        feedback: 'Mchy to osobna grupa – nie mają korzeni ani tkanek przewodzących.'
  - question: 'Po czym najłatwiej rozpoznać skrzyp?'
    options:
      - text: 'Po łodydze z kolankami, z których wyrastają okółki gałązek.'
        correct: true
      - text: 'Po dużych, pierzastych liściach.'
        feedback: 'Takie liście mają paprocie.'
      - text: 'Po kwiatach zebranych w kłos.'
        feedback: 'Skrzyp nie ma kwiatów. W kłosie na szczycie pędu są zarodnie.'
  - question: 'Gdzie paproć wytwarza zarodniki?'
    options:
      - text: 'W kupkach zarodni na spodzie liści.'
        correct: true
      - text: 'W kwiatach.'
        feedback: 'Paprocie nigdy nie mają kwiatów.'
      - text: 'W zarodni na cienkim trzonku.'
        feedback: 'Tak wygląda zarodnia mchu.'
  - question: 'Kuba znalazł roślinę z kwiatami, która wygląda trochę jak paproć. Co może powiedzieć na pewno?'
    options:
      - text: 'To nie jest paproć, bo paprocie nie mają kwiatów.'
        correct: true
      - text: 'To rzadka paproć z kwiatami.'
        feedback: 'Paprocie to rośliny zarodnikowe – nie wytwarzają kwiatów ani nasion.'
      - text: 'To mech.'
        feedback: 'Mchy też nie mają kwiatów. Roślina z kwiatami jest rośliną nasienną.'
```

## Podsumowanie

- **Mchy** rosną niskimi darniami, mają drobne listki, nie mają korzeni, a zarodnie wyrastają na cienkich trzonkach.
- **Paprociowe** to paprocie, skrzypy i widłaki. Mają korzenie i tkanki przewodzące, rozmnażają się przez zarodniki.
- **Paprocie** mają duże, pierzaste liście z kupkami zarodni od spodu.
- **Skrzypy** mają członowaną łodygę z kolankami i okółkami gałązek, a zarodnie w kłosie na szczycie pędu.
- **Widłaki** płożą się po ziemi, są gęsto okryte drobnymi listkami i mają zarodnie w kłosach. W Polsce są pod ochroną.
