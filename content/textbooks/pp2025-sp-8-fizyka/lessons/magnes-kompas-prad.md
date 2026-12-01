---
title: "Magnes, kompas i prąd: pole magnetyczne"
requirements: ["VII.1", "VII.2", "VII.4", "VII.7.a", "VII.7.b"]
minutes: 45
status: szkic
goals:
  - zbadasz kompasem pole magnetyczne wokół magnesu,
  - dowiesz się, dlaczego magnesu nie da się rozciąć na „sam biegun północny”,
  - odkryjesz, że pole magnetyczne wytwarzają ładunki w ruchu.
keywords: [magnes, biegun magnetyczny, kompas, pole magnetyczne, linie pola, prąd elektryczny, doświadczenie Oersteda, elektromagnes]
---

## Drugi sposób działania na odległość

Magnes przyciąga spinacz, zanim go dotknie. Dwa magnesy raz się przyciągają, a raz odpychają tak mocno, że trudno je do siebie docisnąć.

Wygląda to podobnie jak z naładowanym balonem, ale na pierwszy rzut oka to **dwie różne sprawy**: magnes nie przyciąga skrawków papieru ani suchych włosów, a naładowany balon nie ustawia igły kompasu w stronę północy.

Skoro wokół ładunku jest pole elektryczne, to może wokół magnesu też jest jakieś pole? Do badania pola elektrycznego służył ładunek próbny. Do badania pola magnesu weźmiemy **kompas**.

## Kompas jako próbnik

Igła kompasu sama jest małym, lekkim magnesem, który może się swobodnie obracać.

```steps
title: Co warto wiedzieć o magnesach?
steps:
  - icon: 🧲
    text: Każdy magnes ma dwa **bieguny**. Nazywamy je **północnym (N)** i **południowym (S)**.
  - icon: ↔️
    text: Bieguny **różnych** nazw się przyciągają. Bieguny **tej samej** nazwy się odpychają.
  - icon: 🧭
    text: Igła kompasu to mały magnes. Jej koniec północny w naszych scenach jest **fioletowy**.
  - icon: 🌍
    text: Bez magnesu w pobliżu igła ustawia się w kierunku północ–południe. Ziemia też jest wielkim magnesem!
done: Zbadajmy to
```

```scene
model: fizyka/pole-magnesu
title: Magnes i kompasy
caption: Przeciągaj duży kompas po stole i patrz, dokąd zwraca się fioletowy koniec igły. Możesz też obrócić magnes, przeciąć go albo rozsypać opiłki żelaza.
height: 500
controls:
  - { id: magnes, label: Magnes na stole, type: toggle, value: true }
  - { id: obrot, label: Obrót magnesu, type: slider, min: 0, max: 360, step: 5, value: 0, unit: "°" }
  - id: rozciety
    label: Magnes
    type: choice
    value: caly
    options:
      - { value: caly, label: cały }
      - { value: przeciety, label: przecięty }
  - { id: linie, label: Linie pola, type: toggle, value: false }
  - { id: opilki, label: Opiłki żelaza, type: toggle, value: false }
steps:
  - title: Kompasy bez magnesu
    text: Na stole stoją same kompasy. Wszystkie igły pokazują to samo – **północ**. Coś ustawia je w jednym kierunku, choć nic ich nie dotyka. To Ziemia, która jest wielkim magnesem.
    state: { magnes: false, obrot: 0, rozciety: caly, linie: false, opilki: false, igly: true }
  - title: Kładziemy magnes
    text: Na środku ląduje **magnes**. Igły same się obracają, każda trochę inaczej. Magnes zmienił przestrzeń wokół siebie.
    state: { magnes: true, obrot: 0, rozciety: caly, linie: false, opilki: false, igly: true }
  - title: Jeden kompas
    text: Zostaje jeden kompas. Przeciągaj go wokół magnesu. W każdym miejscu igła ustawia się w inną stronę, bo to właśnie pole w tym miejscu „mówi” jej, jak ma stanąć. Blisko magnesu igła obraca się szybko i zdecydowanie, a daleko od niego kręci się znacznie wolniej.
    state: { magnes: true, obrot: 0, rozciety: caly, linie: false, opilki: false, igly: false }
  - title: Mapa pola
    text: Wszystkie igły razem rysują mapę **pola magnetycznego**. Fioletowy koniec igły pokazuje kierunek pola. Na zewnątrz magnesu prowadzi on od bieguna **N** do bieguna **S**.
    state: { magnes: true, obrot: 0, rozciety: caly, linie: false, opilki: false, igly: true }
  - title: Linie pola
    text: Połączmy kierunki igieł w ciągłe ścieżki. To **linie pola**. Każda igła leży wzdłuż linii, która przez nią przechodzi. Przy biegunach linie są najgęstsze – tam pole jest najsilniejsze.
    state: { magnes: true, obrot: 0, rozciety: caly, linie: true, opilki: false, igly: true }
  - title: Obróć magnes
    text: Obracamy magnes o ćwierć obrotu. Igły i linie idą za nim. Pole należy do magnesu i wędruje razem z nim.
    state: { magnes: true, obrot: 90, rozciety: caly, linie: true, opilki: false, igly: true }
  - title: Przecinamy magnes
    text: Czy da się odciąć sam biegun N? Nie. Każda połówka od razu ma **oba bieguny**, N i S. Pojedynczych biegunów magnetycznych nikt nigdy nie znalazł – inaczej niż ładunki elektryczne, które mogą występować osobno (sam plus albo sam minus).
    state: { magnes: true, obrot: 0, rozciety: przeciety, linie: true, opilki: false, igly: true }
parts:
  - id: magnes
    name: Magnes sztabkowy
    text: Wytwarza wokół siebie **pole magnetyczne**. Pole jest najsilniejsze przy końcach magnesu – biegunach.
  - id: biegun-n
    name: Biegun północny (N)
    text: Z tego końca linie pola **wychodzą**. Fioletowe (północne) końce igieł odpychają się od niego i odwracają na zewnątrz. Kolor jest umowny.
  - id: biegun-s
    name: Biegun południowy (S)
    text: Do tego końca linie pola **wchodzą**. Fioletowe (północne) końce igieł zwracają się właśnie w jego stronę.
  - id: kompas
    name: Kompas
    text: Jego igła to mały, lekki magnes, który może się obracać. Ustawia się wzdłuż pola w miejscu, w którym stoi. Przeciągnij go.
  - id: igly
    name: Małe kompasy
    text: Każda igła pokazuje kierunek pola w swoim miejscu. Daleko od magnesu igły skręcają ku północy, bo pole magnesu słabnie, a pole Ziemi działa wszędzie tak samo.
  - id: linie
    name: Linie pola
    text: Rysunek pola. Linia biegnie tak, jak ustawiają się igły, a strzałka pokazuje kierunek – od N do S. Gdzie linie są gęsto, pole jest silne.
```

```callout
kind: definicja
title: Pole magnetyczne
text: '**Pole magnetyczne** to właściwość przestrzeni wokół magnesów. W każdym punkcie ma **kierunek** – ten, który wskazuje północny koniec igły kompasu – i **wartość**: im silniejsze pole, tym pewniej trzyma igłę. Na zewnątrz magnesu linie pola biegną od bieguna N do bieguna S.'
```

Kompasy i opiłki leżały na płaskim stole. A czy samo pole też jest płaskie?

```scene
model: fizyka/magnes-z-czastek
title: Pole magnesu nie jest płaskie
caption: 'Rysunek z cząstek światła – do oglądania; możesz go złapać i obrócić. Tutaj biegun N jest żółtozielony (po prawej), a światełka biegną po liniach pola od N do S.'
height: 420
steps:
  - title: Tyle widać na stole
    text: 'Kompasy i opiłki pokazały pole tylko w jednej, płaskiej warstwie. Jasne linie to właśnie ta warstwa: wychodzą z bieguna **N**, zataczają łuk i wracają do bieguna **S**.'
    state: { ksztalt: magnes-stol }
  - title: Pole jest dookoła
    text: 'Takie same linie biegną też nad magnesem, pod nim, przed nim i za nim. **Pole magnetyczne wypełnia całą przestrzeń wokół magnesu.** Przy biegunach linie są najgęstsze – tam pole jest najsilniejsze.'
    state: { ksztalt: magnes-przestrzen }
```

```callout
kind: uwaga
title: Bieguny to nie ładunki
text: 'Ładunek dodatni można oddzielić od ujemnego – tak robi balon potarty o włosy. Bieguna N **nie da się** oddzielić od bieguna S. Każdy kawałek rozciętego magnesu ma oba bieguny. Dlatego w scenach bieguny mają inne kolory niż ładunki.'
```

## Czy elektryczność i magnetyzm coś łączy?

Przez setki lat uważano, że elektryczność i magnetyzm to dwie zupełnie osobne sprawy. Nieruchomy naładowany balon przecież nie działa jak magnes.

W 1820 roku duński fizyk **Hans Christian Oersted** prowadził wykład. Na stole leżał kompas, a nad nim przewód podłączony do baterii. Gdy Oersted zamknął obwód, igła kompasu **drgnęła**.

Powtórzmy jego doświadczenie. Przewód biegnie pionowo, a kompasy leżą wokół niego.

```scene
model: fizyka/prad-i-kompasy
title: Prąd odchyla kompas
caption: Włącz prąd, zmieniaj jego natężenie i kierunek. Patrz, co robią igły kompasów.
height: 500
controls:
  - { id: prad, label: Prąd płynie, type: toggle, value: false }
  - { id: natezenie, label: Natężenie prądu, type: slider, min: 0, max: 10, step: 0.5, value: 6, unit: A }
  - id: kierunek
    label: Kierunek prądu
    type: choice
    value: gora
    options:
      - { value: gora, label: w górę }
      - { value: dol, label: w dół }
  - { id: linie, label: Linie pola, type: toggle, value: false }
steps:
  - title: Przewód i kompasy
    text: 'Miedziany przewód przechodzi przez szklaną płytkę. Dookoła stoją kompasy. Prąd **nie płynie**, więc wszystkie igły wskazują północ – ustawia je pole magnetyczne Ziemi.'
    state: { prad: false, natezenie: 6, kierunek: gora, linie: false }
  - title: Włączamy prąd
    text: 'Prąd płynie w górę. Igły **od razu się obracają**, choć nikt ich nie dotknął. Wokół przewodu z prądem pojawiło się **pole magnetyczne**.'
    state: { prad: true, natezenie: 8, kierunek: gora, linie: false }
  - title: Pole owija przewód
    text: 'Fioletowe linie pokazują kierunek tego pola. To **okręgi** wokół przewodu. Igły ustawiają się wzdłuż nich, jedna za drugą.'
    state: { prad: true, natezenie: 8, kierunek: gora, linie: true }
  - title: Słabszy prąd, słabsze pole
    text: 'Zmniejszamy natężenie prądu. Pole przewodu słabnie i przegrywa z polem Ziemi, więc igły odchylają się tylko trochę. Dalsze kompasy odchylają się najmniej, bo **dalej od przewodu pole jest słabsze**.'
    state: { prad: true, natezenie: 1, kierunek: gora, linie: true }
  - title: Odwracamy kierunek
    text: 'Teraz prąd płynie w dół. Wszystkie igły obróciły się **w przeciwną stronę**. Kierunek pola magnetycznego zależy od kierunku prądu.'
    state: { prad: true, natezenie: 8, kierunek: dol, linie: true }
  - title: Co płynie w przewodzie?
    text: 'W metalu poruszają się **elektrony**, czyli maleńkie ładunki ujemne. Ładunek, który stoi, ma wokół siebie tylko pole elektryczne. Ładunek **w ruchu** wytwarza też pole magnetyczne. (Zauważ, że niebieskie elektrony suną przeciwnie do strzałki „prąd” – to historyczna umowa fizyków, do której wrócimy w klasie VIII.)'
    focus: elektrony
    distance: 4.8
    state: { prad: true, natezenie: 8, kierunek: dol, linie: false }
  - title: Odkrycie Oersteda
    text: 'W 1820 roku duński fizyk Hans Christian Oersted zobaczył to samo podczas wykładu: igła kompasu drgnęła, gdy w przewodzie obok popłynął prąd. Wniosek: **magnetyzm bierze się z ruchu ładunków**.'
    state: { prad: true, natezenie: 8, kierunek: gora, linie: true }
parts:
  - id: przewod
    name: Przewód
    text: Miedziany drut. Gdy płynie w nim prąd, wokół powstaje pole magnetyczne. Gdy prąd wyłączysz, pole od razu znika.
  - id: elektrony
    name: Elektrony
    text: 'Ujemne ładunki, które poruszają się w metalu. Suną w stronę **przeciwną** do umownego kierunku prądu. W modelu są ogromne i szybkie – prawdziwych nie widać i suną bardzo powoli.'
  - id: kompasy
    name: Kompasy
    text: 'Igła kompasu to mały magnes. Ustawia się wzdłuż pola magnetycznego w miejscu, w którym stoi. Fioletowy koniec to biegun północny igły.'
  - id: linie
    name: Linie pola magnetycznego
    text: Linie pola przewodu z prądem to okręgi. Bliżej przewodu pole jest silniejsze, dlatego linie są tam jaśniejsze.
  - id: plytka
    name: Szklana płytka
    text: Podtrzymuje kompasy. Szkło nie zmienia pola magnetycznego, więc niczego nie zaburza.
```

```callout
kind: zapamietaj
title: Odkrycie Oersteda
text: 'Ładunek, który **stoi**, wytwarza tylko pole elektryczne. Ładunek, który **się porusza**, wytwarza dodatkowo **pole magnetyczne**. Prąd w przewodzie to właśnie ładunki w ruchu – dlatego wokół przewodu z prądem jest pole magnetyczne.'
```

O tym, czym dokładnie jest prąd i jak płynie, dowiesz się w następnym rozdziale. Na razie wystarczy zapamiętać jedną rzecz: **prąd elektryczny to uporządkowany ruch ładunków elektrycznych** (w metalowym przewodzie poruszają się elektrony).

## A skąd pole w zwykłym magnesie?

W magnesie sztabkowym nie ma baterii ani przewodów. Są za to atomy, a w nich elektrony.

```steps
title: Magnes od środka
steps:
  - icon: ⚛️
    text: Każdy elektron zachowuje się jak **maleńki magnes** – i jest w ciągłym ruchu wewnątrz atomu.
  - icon: 🔀
    text: W większości materiałów (jak drewno, plastik czy miedź) te maleńkie magnesiki są ustawione bezładnie, każdy w inną stronę – więc ich pola wzajemnie się znoszą.
  - icon: ➡️
    text: W żelazie i kilku innych metalach sąsiednie magnesiki potrafią ustawić się **w jedną stronę**. Ich słabiutkie pola dodają się wtedy w jedno silne pole – i mamy magnes.
  - title: Wniosek
    text: 'Także w zwykłym magnesie źródłem pola magnetycznego są **elektrony**. Nie istnieją osobne „magnetyczne cząstki”.'
done: Ciekawe!
```

```callout
kind: ciekawostka
title: Magnes na zawołanie
text: 'Jeśli przewód zwiniemy w zwój i puścimy przez niego prąd, pola wszystkich zwojów się dodadzą. Powstaje **elektromagnes** – magnes, który można włączać i wyłączać. Elektromagnesy pracują w dzwonkach, głośnikach, silnikach elektrycznych i w dźwigach, które przenoszą złom.'
```

## Doświadczenie do domu: igła na wodzie

Potrzebujesz: igły do szycia, magnesu (na przykład z lodówki), miseczki z wodą i kawałka korka albo styropianu. Igłą posługuj się ostrożnie.

1. Potrzyj igłę magnesem **kilkadziesiąt razy w jedną stronę**, zawsze tym samym biegunem.
2. Połóż igłę na kawałku korka pływającym po wodzie. Poczekaj, aż się uspokoi.
3. Obróć korek palcem i puść. Sprawdź, czy igła wraca do tego samego kierunku.
4. Zbliż z boku magnes. Co robi igła?

```reveal
title: Co zbudowaliśmy?
prompt: Igła po każdym obróceniu wraca do tego samego kierunku. Dlaczego? I w którą stronę pokazuje?
hint: Co się stało z maleńkimi magnesikami w stali igły, gdy pocierano ją magnesem?
answer: 'Pocieranie magnesem zawsze w jedną stronę uporządkowało maleńkie magnesiki w stali igły – ustawiły się zgodnie i sama igła stała się magnesem. Pływa swobodnie, więc ustawia się wzdłuż pola magnetycznego Ziemi, w kierunku północ–południe. To prawdziwy **kompas**. Gdy zbliżasz magnes, jego pole jest dużo silniejsze niż pole Ziemi i igła obraca się w jego stronę.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Czym można zbadać kierunek pola magnetycznego?
    options:
      - text: igłą kompasu
        correct: true
      - text: naelektryzowanym balonem
        feedback: Balon reaguje na pole elektryczne. Pole magnetyczne wskazuje igła kompasu.
      - text: termometrem
  - question: Magnes sztabkowy przecięto na pół. Co powstało?
    options:
      - text: dwa mniejsze magnesy, każdy z biegunem N i biegunem S
        correct: true
      - text: jeden kawałek z samym biegunem N i drugi z samym biegunem S
        feedback: Bieguna N nie da się oddzielić od bieguna S. To ważna różnica między biegunami a ładunkami.
      - text: dwa kawałki zwykłego żelaza
  - question: Co zobaczył Oersted w 1820 roku?
    options:
      - text: Igła kompasu odchyla się, gdy w pobliskim przewodzie płynie prąd.
        correct: true
      - text: Magnes przyciąga naelektryzowany balon.
        feedback: Tak się nie dzieje. Oersted zauważył, że na igłę działa przewód z prądem.
      - text: Kompas wskazuje północ.
        feedback: To wiedziano od dawna. Nowe było to, że igłę odchyla prąd.
  - question: Jak układają się igły kompasów wokół prostego przewodu z silnym prądem?
    options:
      - text: w okręgi wokół przewodu
        correct: true
      - text: wszystkie wskazują na przewód
        feedback: Pole magnetyczne nie biegnie do przewodu, tylko go owija.
      - text: wszystkie wzdłuż przewodu
  - question: Co jest źródłem pola magnetycznego – zarówno przewodu z prądem, jak i magnesu?
    options:
      - text: ładunki elektryczne w ruchu (i elektrony, które same są maleńkimi magnesami)
        correct: true
      - text: specjalne cząstki magnetyczne, inne niż elektrony i protony
        feedback: Takich cząstek nie znaleziono. Magnetyzm bierze się z elektronów.
      - text: powietrze wokół magnesu
```

## Podsumowanie

- Wokół magnesu jest **pole magnetyczne**. Jego kierunek pokazuje północny koniec igły kompasu.
- Magnes ma zawsze **dwa bieguny**: N i S. Nie da się ich rozdzielić.
- **Ładunki w ruchu wytwarzają pole magnetyczne.** Wokół przewodu z prądem linie pola są okręgami.
- Im silniejszy prąd i im bliżej przewodu, tym silniejsze pole. Zmiana kierunku prądu odwraca kierunek pola.
- Także w zwykłym magnesie pole magnetyczne wytwarzają elektrony w atomach. Elektryczność i magnetyzm mają więc wspólne źródło: **ładunek elektryczny**.
