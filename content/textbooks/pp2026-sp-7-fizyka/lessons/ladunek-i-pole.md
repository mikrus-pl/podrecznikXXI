---
title: "Siła bez dotyku: ładunek i jego pole"
requirements: ["3.1"]
minutes: 45
status: szkic
goals:
  - poznasz dwa rodzaje ładunku elektrycznego i sprawdzisz, jak na siebie działają,
  - dowiesz się, czym jest pole elektryczne i jak się je rysuje,
  - wyjaśnisz, dlaczego pole jest w przestrzeni także wtedy, gdy nic go „nie czuje”.
keywords: [ładunek elektryczny, elektron, proton, siła elektryczna, pole elektryczne, ładunek próbny, linie pola]
---

## Balon, który przyciąga włosy

Potrzyj balon o suche włosy albo o wełniany sweter. Potem powoli zbliż go do włosów.

Włosy podnoszą się i wyciągają w stronę balonu, zanim ten ich dotknie. Tak samo balon przyciągnie skrawki papieru i cienką strużkę wody z kranu.

Balon działa **na odległość**. Między nim a włosami jest tylko powietrze — a doświadczenie udałoby się też bez powietrza. Skąd włosy „wiedzą”, że obok jest balon?

## Dwa rodzaje ładunku

```steps
title: Skąd się bierze ta siła?
steps:
  - icon: ⚛️
    text: Wszystko jest zbudowane z atomów. W atomie są dwa rodzaje cząstek, które mają **ładunek elektryczny** — **elektrony** i **protony**.
  - icon: ➖
    text: 'Elektron ma ładunek **ujemny** (−). Proton ma ładunek **dodatni** (+), dokładnie tak samo duży.'
  - icon: ⚖️
    text: Zwykle elektronów jest tyle samo co protonów. Ładunki się równoważą i ciało jest **obojętne** — jak balon przed potarciem.
  - icon: 🎈
    text: Pocieranie przenosi trochę elektronów z włosów na balon. Balon ma teraz **nadmiar elektronów** — jest naładowany ujemnie. Włosom elektronów brakuje — są naładowane dodatnio.
  - title: Reguła
    text: 'Ładunki **różnych** znaków się **przyciągają**. Ładunki **tego samego** znaku się **odpychają**. Im dalej są od siebie, tym słabiej działają.'
done: Dalej!
```

```callout
kind: definicja
title: Ładunek elektryczny
text: '**Ładunek elektryczny** to cecha cząstek, dzięki której działają na siebie siłą elektryczną. Są dwa rodzaje ładunku: **dodatni** i **ujemny**. Różnoimienne się przyciągają, jednoimienne się odpychają.'
```

To dlatego włosy lgną do balonu (różne znaki), a jednocześnie odstają od siebie nawzajem (ten sam znak).

## Co jest między balonem a włosami?

Wróćmy do pytania z początku. Balon nie dotyka włosów. Nie wysyła do nich żadnych sznurków. A siła działa.

Fizycy tłumaczą to tak: **ładunek zmienia przestrzeń wokół siebie**. W każdym punkcie wokół ładunku czeka gotowe pchnięcie. Wystarczy położyć tam drugi ładunek, żeby je poczuł.

Zbadajmy to. Mały ładunek, którym sprawdzamy, co się dzieje w danym miejscu, nazywamy **ładunkiem próbnym**.

```scene
model: fizyka/pole-ladunku
title: "Pole elektryczne: mapa pchnięć"
caption: Złap mały ładunek próbny i przesuwaj go po stole. Odległość liczymy w kratkach stołu, a siła 1 to siła w odległości jednej kratki.
height: 500
controls:
  - id: zrodlo
    label: Ładunek
    type: choice
    value: plus
    options:
      - { value: plus, label: dodatni }
      - { value: minus, label: ujemny }
  - id: drugi
    label: Drugi ładunek
    type: choice
    value: brak
    options:
      - { value: brak, label: brak }
      - { value: plus, label: dodatni }
      - { value: minus, label: ujemny }
  - { id: probnik, label: Ładunek próbny, type: toggle, value: true }
  - { id: pole, label: Mapa pola, type: toggle, value: false }
  - { id: linie, label: Linie pola, type: toggle, value: false }
  - { id: przestrzen, label: W całej przestrzeni, type: toggle, value: false }
steps:
  - title: Sam w pustce
    text: To **ładunek dodatni**. Dookoła jest pusto i nic się nie dzieje. Czy w tej pustce naprawdę nic nie ma?
    focus: zrodlo
    distance: 6
    state: { zrodlo: plus, drugi: brak, probnik: false, pole: false, linie: false, przestrzen: false }
  - title: Ładunek próbny
    text: Kładziemy obok mały ładunek dodatni — **ładunek próbny**. Od razu coś go pcha, choć nic go nie dotyka. Żółta strzałka to **siła**. Dwa plusy się odpychają.
    camera: [0.5, 4.2, 5.6]
    target: [0.6, 0, 0.4]
    state: { zrodlo: plus, drugi: brak, probnik: true, pole: false, linie: false, przestrzen: false }
  - title: Przeciągnij go
    text: 'Złap ładunek próbny i przesuwaj go po stole. Strzałka zawsze wskazuje **od** dużego ładunku. Im dalej, tym jest krótsza. Sprawdź liczby: ile razy słabnie siła, gdy odległość rośnie 2 razy?'
    state: { zrodlo: plus, drugi: brak, probnik: true, pole: false, linie: false, przestrzen: false }
  - title: Zapytajmy o każde miejsce
    text: Rozstawiamy ładunki próbne po całym stole. Każdy pokazuje swoją strzałkę. Blisko dużego ładunku strzałki są długie i jasne, daleko — krótkie i ciemniejsze.
    state: { zrodlo: plus, drugi: brak, probnik: false, pole: true, probniki: true, linie: false, przestrzen: false }
  - title: Zabieramy próbniki
    text: Ładunki próbne znikają, a strzałki zostają. Opisują **samą przestrzeń** wokół ładunku — w każdym miejscu czeka gotowe pchnięcie. Tę mapę nazywamy **polem elektrycznym**. Pole jest tam także wtedy, gdy nic go nie czuje.
    state: { zrodlo: plus, drugi: brak, probnik: false, pole: true, probniki: false, linie: false, przestrzen: false }
  - title: Ładunek ujemny
    text: 'Zamieniamy ładunek na **ujemny**. Wszystkie strzałki się odwracają: plus i minus się przyciągają. Umowa fizyków: strzałka pola pokazuje, dokąd pole pcha ładunek **dodatni**.'
    state: { zrodlo: minus, drugi: brak, probnik: true, pole: true, probniki: false, linie: false, przestrzen: false }
  - title: Dwa ładunki
    text: Obok plusa stawiamy minus. Każdy ma swoje pole, a w każdym miejscu oba pchnięcia **dodają się** w jedno. Strzałki prowadzą od plusa do minusa. Przeciągnij ładunek próbny między nimi.
    state: { zrodlo: plus, drugi: minus, probnik: true, pole: true, probniki: false, linie: false, przestrzen: false }
  - title: Nie tylko na stole
    text: Stół pokazywał tylko jeden płaski przekrój. Pole wypełnia **całą przestrzeń** wokół ładunku, we wszystkich kierunkach. Obróć model i zobacz.
    camera: [0, 5.4, 8.4]
    target: [0, 0.5, 0]
    state: { zrodlo: plus, drugi: brak, probnik: false, pole: true, probniki: false, linie: false, przestrzen: true }
parts:
  - id: zrodlo
    name: Ładunek
    text: Źródło pola. **Dodatni** jest różowy i ma znak „+”, **ujemny** — niebieski ze znakiem „−”. Znak zmienisz pod modelem.
  - id: probnik
    name: Ładunek próbny
    text: Mały ładunek dodatni, którym „pytamy” pole, co dzieje się w danym miejscu. Możesz go przeciągać po stole.
  - id: sila
    name: Siła
    text: Żółta strzałka pokazuje, w którą stronę i jak mocno pole pcha ładunek próbny. Dwa razy dalej od ładunku siła jest **cztery razy** słabsza.
  - id: pole
    name: Mapa pola
    text: Strzałki pokazują pchnięcie, które czeka w każdym miejscu. Dłuższa i jaśniejsza strzałka to silniejsze pole. Długości są ściśnięte, żeby słabe pole też było widać.
  - id: linie
    name: Linie pola
    text: Inny sposób rysowania tego samego pola. Linia biegnie tak, jak wskazują strzałki — wychodzi z plusa i wchodzi do minusa. Tam, gdzie linie są gęsto, pole jest silne.
  - id: drugi
    name: Drugi ładunek
    text: Gdy ładunki są dwa, ich pola się **dodają**. Sprawdź dwa plusy, a potem plus i minus.
```

```callout
kind: definicja
title: Pole elektryczne
text: '**Pole elektryczne** to właściwość przestrzeni wokół ładunków. W każdym punkcie pole ma **kierunek** i **wartość**: mówi, w którą stronę i jak mocno zadziałałaby tam siła na ładunek. Rysujemy je strzałkami, które pokazują, dokąd pole popchnęłoby ładunek **dodatni**.'
```

## Pole jest tam naprawdę

Łatwo pomyśleć, że pole to tylko wygodny rysunek — coś jak mapa pogody ze strzałkami wiatru. To porównanie jest dobre na początek: na mapie wiatru też w każdym miejscu jest strzałka, która mówi, dokąd i jak mocno wieje.

Jest jednak ważna różnica.

```steps
title: Mapa czy coś prawdziwego?
steps:
  - icon: 🗺️
    text: Strzałka wiatru opisuje ruch **powietrza**. Gdyby zabrać powietrze, nie byłoby wiatru ani mapy.
  - icon: ✨
    text: Pole elektryczne nie jest ruchem niczego. Istnieje także w **próżni**, gdzie nie ma żadnej substancji.
  - icon: 🔋
    text: W polu jest **energia**. Gdy rozsuwasz dwa przyciągające się ładunki, wkładasz energię — i ona siedzi właśnie w polu między nimi.
  - title: Wniosek
    text: 'Pole to nie rysunek. To **prawdziwy składnik świata** — tak samo jak atomy. W następnych lekcjach zobaczysz, że pole potrafi nawet oderwać się od ładunku i polecieć w kosmos.'
done: Rozumiem!
```

```callout
kind: zapamietaj
title: Dwa kroki zamiast jednego
text: 'Ładunek nie działa na drugi ładunek „przez pustkę”. Dzieje się to w dwóch krokach: **ładunek wytwarza pole**, a **pole działa na inny ładunek**, który się w nim znajdzie.'
```

## Doświadczenie do domu: zakrzywiona strużka

Potrzebujesz: balonu (albo plastikowej linijki), suchych włosów lub wełny i kranu.

1. Odkręć kran tak, żeby woda płynęła **cienką, równą strużką**.
2. Potrzyj balon o włosy i zbliż go do strużki, ale jej nie dotykaj.
3. Zapisz, co się dzieje ze strużką. Potem odsuwaj balon coraz dalej.

```reveal
title: Co widać i dlaczego?
prompt: Strużka wody wygina się w stronę balonu. Im bliżej balon, tym mocniej. Jak to wyjaśnić polem?
hint: Woda jako całość jest obojętna, ale są w niej ładunki dodatnie i ujemne, które mogą się odrobinę przesunąć.
answer: 'Naładowany balon wytwarza wokół siebie pole elektryczne. W wodzie pole przyciąga bliżej balonu ładunki przeciwnego znaku, a ładunki tego samego znaku odpycha trochę dalej. Te bliższe są przyciągane mocniej, niż dalsze odpychane — i strużka skręca w stronę balonu. Dalej od balonu pole jest słabsze, tak jak krótsze strzałki w scenie, więc strużka wygina się mniej.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Dwa balony potarto o ten sam sweter. Jak działają na siebie?
    options:
      - text: odpychają się, bo mają ładunki tego samego znaku
        correct: true
      - text: przyciągają się
        feedback: Oba balony zebrały elektrony ze swetra, więc oba są naładowane ujemnie. Jednoimienne ładunki się odpychają.
      - text: nie działają na siebie
  - question: Czym jest pole elektryczne?
    options:
      - text: właściwością przestrzeni wokół ładunków — w każdym punkcie mówi, jaka siła zadziałałaby tam na ładunek
        correct: true
      - text: powietrzem naelektryzowanym przez ładunek
        feedback: Pole istnieje także w próżni. Nie jest zrobione z powietrza ani z żadnej substancji.
      - text: zbiorem ładunków próbnych
        feedback: Ładunki próbne tylko pokazują pole. Pole jest tam także wtedy, gdy je zabierzesz.
  - question: Ładunek próbny odsuwasz dwa razy dalej od ładunku. Co dzieje się z siłą?
    options:
      - text: maleje — cztery razy
        correct: true
      - text: maleje — dwa razy
        feedback: Sprawdź w scenie. Dla odległości 1 siła wynosi 1, a dla odległości 2 już tylko 0,25.
      - text: nie zmienia się
  - question: Strzałki pola wokół ładunku ujemnego są skierowane…
    options:
      - text: do ładunku
        correct: true
      - text: od ładunku
        feedback: Strzałka pokazuje, dokąd pole pcha ładunek dodatni. Ładunek ujemny przyciąga dodatni, więc strzałki celują w niego.
      - text: dookoła ładunku
  - question: Z naelektryzowanego balonu zabrano wszystkie skrawki papieru. Czy wokół balonu nadal jest pole?
    options:
      - text: tak — pole jest w przestrzeni niezależnie od tego, czy coś je „czuje”
        correct: true
      - text: nie — pole pojawia się dopiero, gdy jest na co działać
        feedback: Pole wytwarza sam ładunek. Skrawki papieru tylko je ujawniają.
```

## Podsumowanie

- Są dwa rodzaje **ładunku elektrycznego**: dodatni (protony) i ujemny (elektrony). Różnoimienne się przyciągają, jednoimienne odpychają.
- Ładunek wytwarza wokół siebie **pole elektryczne**. Pole działa siłą na każdy inny ładunek, który się w nim znajdzie.
- Pole rysujemy strzałkami: pokazują, dokąd pole pcha ładunek **dodatni**. Dłuższa strzałka to silniejsze pole. Im dalej od ładunku, tym pole słabsze.
- Pola kilku ładunków się **dodają**.
- Pole to nie rysunek. Istnieje w przestrzeni — także w próżni — i jest w nim energia.
