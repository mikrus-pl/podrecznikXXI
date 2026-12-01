---
title: "Sosna, świerk, jodła… Nasze drzewa iglaste"
requirements: ["II.4.3.b", "II.4.3.c"]
minutes: 45
status: szkic
goals:
  - 'rozpoznasz sosnę, świerk, jodłę, modrzew, cis i jałowiec po igłach i szyszkach,'
  - 'posłużysz się kluczem do oznaczania drzew iglastych,'
  - 'wyjaśnisz, jakie znaczenie mają rośliny nagonasienne w przyrodzie,'
  - 'podasz przykłady wykorzystania roślin nagonasiennych przez człowieka.'
keywords: [nagonasienne, drzewa iglaste, sosna zwyczajna, świerk pospolity, jodła pospolita, modrzew europejski, cis pospolity, jałowiec pospolity, igły, szyszka, żywica, drewno, bursztyn]
---

## Czy każda choinka to świerk?

W grudniu każde drzewko z igłami nazywamy choinką. A przecież choinką bywa świerk, jodła albo sosna. W lesie warto umieć je odróżnić.

Wszystkie nasze drzewa iglaste to **rośliny nagonasienne**. Ich nasiona leżą odkryte na łuskach szyszek – nie okrywa ich owoc. Budowę sosny znasz z lekcji [Od mchów i paproci do roślin nasiennych](/lekcja/pp2025-sp-5-biologia/mchy-paprocie-i-nasienne).

Najwięcej jest u nas sosen. Porastają ponad połowę powierzchni polskich lasów. Rodzimych drzew i krzewów iglastych jest jednak więcej – poznasz sześć najważniejszych.

## Na co patrzeć?

```steps
title: 'Pięć wskazówek do rozpoznawania'
steps:
  - title: '1. Jak wyrastają igły?'
    text: 'Policz igły, które wyrastają z jednego miejsca. Mogą rosnąć **pęczkami** po kilkadziesiąt, **po dwie**, **po trzy** albo **pojedynczo**.'
  - title: '2. Jaka jest igła?'
    text: 'Weź pojedynczą igłę w palce. Sztywna, kłująca igła **świerka** ma cztery krawędzie i turla się między palcami jak ołówek. **Płaska** igła jodły i cisa nie turla się.'
  - title: '3. Jak wygląda spód igły?'
    text: 'Odwróć gałązkę. Igły **jodły** mają od spodu dwa białe paski i wcięty koniec. Igły **cisa** są od spodu jasnozielone, bez pasków, i mają ostry koniec.'
  - title: '4. Jakie są szyszki?'
    text: 'Szyszki świerka **zwisają** i spadają w całości. Szyszki jodły **stoją** na gałęziach i rozpadają się na drzewie. Cis w ogóle nie ma szyszek, a jałowiec ma granatowe **szyszkojagody** – miękkie szyszki podobne do jagód.'
  - title: '5. Jaka jest kora?'
    text: 'Kora sosny w górnej części pnia jest **rdzawa**, czyli pomarańczowobrązowa, i łuszczy się cienkimi płatkami. Kora jodły jest **gładka i jasnoszara**.'
done: 'Rozumiem'
```

## Klucz do drzew iglastych

```scene
model: biologia/drzewa-rodzime
title: 'Klucz do drzew iglastych'
caption: 'Rysunki schematyczne, nie w skali: po lewej gałązka, po prawej szyszka albo nasiona. Przy jodle i cisie jedna igła leży odwrócona spodem do góry.'
height: 520
start: steps
markers: false
params: { widok: klucz, grupa: iglaste, okaz: auto, sciezka: "" }
controls:
  - id: okaz
    label: Okaz
    type: choice
    value: auto
    options:
      - { value: auto, label: wszystkie }
      - { value: sosna, label: sosna }
      - { value: swierk, label: świerk }
      - { value: jodla, label: jodła }
      - { value: modrzew, label: modrzew }
      - { value: cis, label: cis }
      - { value: jalowiec, label: jałowiec }
steps:
  - title: Sześć gałązek
    text: 'Oto gałązki i szyszki sześciu rodzimych drzew i krzewów iglastych. Klucz zacznie od tego, jak wyrastają igły.'
    state: { okaz: auto, sciezka: "" }
  - title: Pęczki, pary, trójki
    text: 'Już po pierwszym pytaniu rozpoznasz trzy gatunki. Pęczki igieł ma **modrzew**, igły po dwie – **sosna**, po trzy w okółku – **jałowiec**.'
    focus: pytanie
    state: { okaz: auto, sciezka: "" }
  - title: Igły pojedynczo
    text: 'Pojedyncze igły mają świerk, jodła i cis. Teraz liczy się kształt igły: kłująca czy płaska.'
    state: { okaz: auto, sciezka: "pojedynczo" }
  - title: Spód igły
    text: 'Płaskie igły mają jodła i cis. Rozróżnisz je, gdy spojrzysz na igłę od spodu.'
    state: { okaz: auto, sciezka: "pojedynczo/plaska" }
  - title: Twoja kolej
    text: 'Teraz rozpoznaj jedno drzewo – jego nazwa pojawi się na końcu. Odpowiadaj na pytania klucza samodzielnie, a potem wybierz pod sceną inny okaz.'
    state: { okaz: modrzew, sciezka: "" }
parts:
  - id: okaz
    name: Okazy
    text: 'Gałązki z igłami i szyszki. Świeci cecha, o którą pyta klucz.'
  - id: pytanie
    name: Pytanie klucza
    text: 'Jedno pytanie o jedną cechę igieł albo szyszek.'
  - id: wynik
    name: Karta gatunku
    text: 'Nazwa drzewa i jego trzy najważniejsze cechy.'
```

## Sześć gatunków w jednej tabeli

| gatunek | igły | szyszki | gdzie rośnie |
|---|---|---|---|
| sosna zwyczajna | po dwie, długie (4–7 cm) | 3–7 cm, dojrzewają przez dwa lata | w całym kraju, nawet na suchych piaskach |
| świerk pospolity | pojedyncze, kłujące, czworograniaste | zwisające, spadają w całości | w górach i na północnym wschodzie, sadzony w całym kraju |
| jodła pospolita | płaskie, wcięte, od spodu dwa białe paski | stojące, rozpadają się na drzewie | w górach i na wyżynach na południu |
| modrzew europejski | miękkie, w pęczkach, opadają na zimę | małe, jajowate, stojące | naturalnie na południu, sadzony w całym kraju |
| cis pospolity | płaskie, od spodu jasnozielone, ostre | brak – nasiona w czerwonej osnówce | rzadko w lasach, często w parkach i ogrodach |
| jałowiec pospolity | kłujące, po trzy w okółkach | szyszkojagody, dojrzałe granatowe | w borach sosnowych i na wrzosowiskach |

```callout
kind: uwaga
title: 'Cis jest trujący'
text: 'Igły, kora i nasiona cisa są trujące – także dla zwierząt domowych. Czerwonej osnówki – mięsistej otoczki nasienia – nie zbieraj i nie próbuj. Cis rośnie bardzo wolno i może żyć ponad tysiąc lat. W lasach występuje rzadko, dlatego jest pod ochroną.'
```

```callout
kind: ciekawostka
title: 'Iglaste w Tatrach'
text: 'Wysoko w Tatrach rosną jeszcze dwa nasze gatunki iglaste: **limba** o igłach po pięć w pęczku i **kosodrzewina** – sosna górska, która płoży się po zboczach jak gęsty krzew.'
```

## Znaczenie roślin nagonasiennych w przyrodzie

```steps
title: 'Co dają lasy iglaste?'
steps:
  - icon: 🐿️
    title: 'Pokarm z szyszek'
    text: 'Nasiona sosny i świerka jedzą wiewiórki, myszy i ptaki. Krzyżodziób ma skrzyżowane końce dzioba i wyłuskuje nimi nasiona. Dzięcioł wciska szyszkę w szczelinę kory i wydziobuje z niej nasiona.'
  - icon: 🏠
    title: 'Schronienie'
    text: 'W lasach iglastych mieszkają sarny, jelenie, dziki, sowy i wiele owadów. Gęste gałęzie, zielone przez całą zimę, chronią ptaki przed mrozem i drapieżnikami.'
  - icon: 🏜️
    title: 'Ochrona gleby'
    text: 'Sosna rośnie nawet na ubogich piaskach. Jej korzenie trzymają piasek – dlatego sadzi się ją na wydmach, żeby wiatr ich nie przesuwał.'
  - icon: 🌬️
    title: 'Tlen i czyste powietrze'
    text: 'Drzewa iglaste wytwarzają tlen i zamieniają dwutlenek węgla w drewno. Igły zostają na gałęziach zimą, więc fotosynteza zachodzi w każdy cieplejszy dzień. Na igłach osiada też pył z powietrza.'
  - icon: 💧
    title: 'Woda'
    text: 'Las zatrzymuje wodę z deszczu i topniejącego śniegu. Ściółka z igieł działa jak gąbka i oddaje wodę powoli.'
done: 'Rozumiem'
```

## Znaczenie dla człowieka

- **Drewno** – z sosny i świerka buduje się domy, robi meble, podłogi i papier. Ze świerka powstają nawet płyty wierzchnie skrzypiec i gitar, bo jego drewno dobrze przenosi dźwięk.
- **Żywica** – z żywicy sosny otrzymuje się kalafonię, którą naciera się włosie smyczka, oraz terpentynę do rozcieńczania farb.
- **Bursztyn** – skamieniała żywica drzew iglastych, które rosły około 40 milionów lat temu.
- **Przyprawy** – szyszkojagody jałowca dodaje się do mięs i bigosu.
- **Ozdoba i wypoczynek** – świerki i jodły to choinki, z cisa robi się żywopłoty. Lasy iglaste to miejsca wycieczek i grzybobrania.

```reveal
title: 'Zadanie – spacer po lesie'
prompt: 'Na ścieżce w górach Ola znalazła pod drzewem całą, wydłużoną szyszkę długości dłoni. Drzewo ma pojedyncze, kłujące igły. Jakie to drzewo? Uzasadnij.'
hint: 'Pomyśl, które drzewo ma pojedyncze kłujące igły i które szyszki spadają w całości.'
answer: 'To **świerk pospolity**. Ma pojedyncze, sztywne, kłujące igły, a jego długie szyszki zwisają i spadają na ziemię w całości. Szyszki jodły rozpadają się na drzewie, więc całej szyszki jodły pod drzewem by nie było.'
```

## Sprawdź się

```quiz
title: 'Pięć pytań o drzewa iglaste'
questions:
  - question: 'Które nasze drzewo iglaste zrzuca igły na zimę?'
    options:
      - text: 'modrzew'
        correct: true
      - text: 'sosna'
        feedback: 'Sosna jest zielona przez cały rok – stare igły wymienia stopniowo.'
      - text: 'jodła'
        feedback: 'Jodła ma igły także zimą.'
  - question: 'Igły wyrastają po dwie z jednego miejsca. Jakie to drzewo?'
    options:
      - text: 'sosna zwyczajna'
        correct: true
      - text: 'świerk pospolity'
        feedback: 'Świerk ma igły pojedyncze.'
      - text: 'jałowiec pospolity'
        feedback: 'Jałowiec ma igły po trzy w okółkach.'
  - question: 'Dlaczego pod jodłą nie znajdziesz całych szyszek?'
    options:
      - text: 'Bo szyszki jodły rozpadają się na drzewie i na gałęzi zostaje tylko pionowy trzpień.'
        correct: true
      - text: 'Bo jodła nie ma szyszek.'
        feedback: 'Jodła ma szyszki – stojące na gałęziach.'
      - text: 'Bo wiewiórki zjadają je w całości.'
        feedback: 'Wiewiórki zjadają nasiona, ale szyszki jodły rozpadają się same, jeszcze na drzewie.'
  - question: 'Zaznacz wszystkie przykłady znaczenia roślin nagonasiennych dla człowieka.'
    multiple: true
    options:
      - text: 'drewno na meble i papier'
        correct: true
      - text: 'kalafonia do smyczków z żywicy sosny'
        correct: true
      - text: 'przyprawa z szyszkojagód jałowca'
        correct: true
      - text: 'jabłka i gruszki'
        feedback: 'Jabłonie i grusze to rośliny okrytonasienne – mają owoce.'
  - question: 'Dlaczego sosny sadzi się na wydmach?'
    options:
      - text: 'Bo rosną na ubogim piasku, a ich korzenie trzymają go w miejscu.'
        correct: true
      - text: 'Bo potrzebują dużo wody.'
        feedback: 'Na wydmach jest sucho. Sosna znosi suszę lepiej niż większość drzew.'
      - text: 'Bo zrzucają igły na zimę.'
        feedback: 'Sosna nie zrzuca igieł na zimę.'
```

## Podsumowanie

- Nasze drzewa iglaste to **rośliny nagonasienne** – nasiona leżą na łuskach szyszek bez okrywy owocu.
- **Sosna** ma igły po dwie, **modrzew** – w pęczkach (i zrzuca je na zimę), **jałowiec** – po trzy w okółkach.
- **Świerk** ma pojedyncze, kłujące igły i zwisające szyszki, **jodła** – płaskie igły z białymi paskami od spodu i stojące szyszki, a **cis** – płaskie igły i nasiona w czerwonej osnówce.
- W przyrodzie lasy iglaste dają pokarm i schronienie zwierzętom, chronią glebę i wodę, wytwarzają tlen.
- Człowiek korzysta z drewna, żywicy, bursztynu i przypraw. **Cis jest trujący** i chroniony.
