---
title: "Kąty i ich rodzaje"
requirements: ["kl4-6.4.2"]
minutes: 45
status: szkic
goals:
  - wskażesz wierzchołek i ramiona kąta oraz poprawnie zapiszesz kąt trzema literami,
  - sprawdzisz doświadczalnie, że wielkość kąta nie zależy od długości jego ramion,
  - rozpoznasz kąty ostry, prosty i rozwarty, korzystając ze wzorca kąta prostego.
keywords: [kąt, wierzchołek, ramiona kąta, łuk kąta, kąt ostry, kąt prosty, kąt rozwarty]
---

## Laboratorium: zbuduj własny kąt

Igor i Pola urządzają na biurku małe laboratorium kątów. Przygotuj razem z nimi proste przyrządy:

- dwie kredki lub dwa patyczki (albo dwa paski tektury spięte spinaczem w jednym końcu),
- jedną kartkę papieru (na wzorzec kąta prostego),
- zegar ze wskazówkami (albo wyobrażoną tarczę zegara).

Kiedy otwierasz nożyczki, uchylasz drzwi, rozkładasz wachlarz albo patrzysz na wskazówki zegara – za każdym razem tworzysz **kąt**. Przyjrzyjmy się mu jak prawdziwi badacze!

```callout
kind: definicja
title: Co to jest kąt?
text: 'Dwie półproste wychodzące z jednego punktu dzielą płaszczyznę na dwie części. Każda z tych części razem z półprostymi to **kąt**. Wspólny początek nazywamy **wierzchołkiem kąta**, a obie półproste – **ramionami kąta**. Część, o którą nam chodzi, zaznaczamy na rysunku małym **łukiem**.'
```

Zbuduj kąt na ekranie: jedno ramię leży nieruchomo, a drugie możesz obracać palcem albo myszą.

```scene
model: matematyka/kat-obrot
title: Kąt z dwóch ramion
caption: Przeciągnij zielone ramię. Suwak „Długość ramion” zmienia tylko długość kresek – zobacz, czy zmienia się kąt.
height: 440
params: { widok: kat }
controls:
  - { id: kat, label: Obrót ramienia, type: slider, min: 0, max: 180, step: 5, value: 50, unit: "°" }
  - { id: ramiona, label: Długość ramion, type: slider, min: 3, max: 10, step: 1, value: 8 }
  - { id: zapalki, label: Krótkie patyczki, type: toggle, value: false }
  - { id: litery, label: Litery A, B, C, type: toggle, value: false }
steps:
  - title: Wierzchołek
    text: 'Biała kropka to **wierzchołek** kąta. Z niego wychodzą dwie półproste – **ramiona kąta**.'
    focus: wierzcholek
    state: { kat: 50, ramiona: 8, zapalki: false, litery: false }
  - title: Dwa ramiona
    text: 'Niebieskie ramię stoi w miejscu. Zielone ramię możesz obracać wokół wierzchołka. Strzałki na końcach przypominają, że półprosta biegnie dalej bez końca.'
    state: { kat: 50, ramiona: 8, zapalki: false, litery: false }
  - title: Łuk pokazuje kąt
    text: 'Mały **łuk** zaznacza część płaszczyzny między ramionami – to jest nasz kąt. Im szerzej rozchylisz ramiona, tym większy łuk.'
    focus: luk
    state: { kat: 110, ramiona: 8, zapalki: false, litery: false }
  - title: Kąt ABC
    text: 'Na ramionach stawiamy punkty $A$ i $C$, a wierzchołek nazywamy $B$. Piszemy $\angle ABC$ – litera wierzchołka stoi **w środku**.'
    state: { kat: 60, ramiona: 8, zapalki: false, litery: true }
  - title: Krótsze ramiona
    text: 'Skracamy narysowane ramiona. Łuk i nazwa kąta zostają **takie same** – ramiona nadal rozchodzą się tak samo szeroko.'
    state: { kat: 60, ramiona: 3, zapalki: false, litery: false }
  - title: Patyczki na kredkach
    text: 'Długie ramiona i dwa krótkie patyczki przyłożone do wierzchołka. Patyczki leżą dokładnie na ramionach: **wielkość kąta nie zależy od długości ramion**.'
    focus: zapalki
    state: { kat: 60, ramiona: 10, zapalki: true, litery: false }
  - title: Zakład Igora i Poli
    text: 'Igor: kąt ostry, ramiona długie. Pola: kąt rozwarty, ramiona krótkie. Przesuń suwak „Długość ramion” – kąt Poli i tak jest większy!'
    state: { kat: 130, ramiona: 3, zapalki: false, litery: false }
parts:
  - id: wierzcholek
    name: Wierzchołek
    text: 'Wspólny początek obu ramion. W nazwie $\angle ABC$ to litera **środkowa**.'
  - id: ramie-stale
    name: Ramię nieruchome
    text: 'Pierwsze ramię kąta – **półprosta**. Na rysunku widać tylko jej kawałek.'
  - id: ramie-ruchome
    name: Ramię obracane
    text: 'Drugie ramię. Przeciągnij jego koniec – kąt się zmienia, gdy ramię się **obraca**, a nie gdy się wydłuża.'
  - id: luk
    name: Łuk
    text: 'Zaznacza, o którą część płaszczyzny chodzi. Łuk z kropką oznacza **kąt prosty**.'
  - id: zapalki
    name: Krótkie patyczki
    text: 'Krótkie patyczki przyłożone do wierzchołka rozchodzą się tak samo jak długie ramiona – to ten sam kąt.'
```

## Jak nazywamy i zapisujemy kąty?

Wyobraź sobie kąt o wierzchołku $B$, którego ramiona przechodzą przez punkty $A$ i $C$. Zapisujemy go za pomocą znaku kąta i trzech liter:

$$
\angle ABC \quad \text{albo} \quad \angle CBA
$$

Najważniejsza zasada: **litera przy wierzchołku ZAWSZE stoi w środku!** Jeśli napiszesz $\angle BAC$, to wierzchołkiem jest już punkt $A$ – a to zupełnie inny kąt.

Gdy z jednego wierzchołka $B$ wychodzą tylko dwa ramiona (i nie ma wątpliwości, o który kąt chodzi), można zapisać krócej: $\angle B$. Zamiast znaku $\angle$ w zeszytach często rysuje się także znak kąta z małym łuczkiem w środku – oba oznaczają dokładnie to samo.

## Doświadczenie 1: czy dłuższe ramiona dają większy kąt?

Igor otwiera duże nożyce krawieckie, a Pola małe nożyczki do papieru. Na pierwszy rzut oka nożyce Igora wydają się „szerzej” rozwarte, bo ich ostrza są bardzo długie. Czy kąt Igora naprawdę jest większy? Sprawdźmy to doświadczeniem!

```steps
title: Badamy, od czego zależy wielkość kąta
steps:
  - icon: 🖍️
    text: 'Ułóż na stole dwie **długie** kredki tak, żeby stykały się końcami w jednym punkcie i tworzyły literę V.'
  - icon: ✂️
    text: 'Teraz weź dwie **krótkie** zapałki (albo krótkie paski papieru) i przyłóż je dokładnie na wierzchołek i oba ramiona kąta z kredek.'
  - icon: 👀
    text: 'Popatrz na otwarcie w pobliżu wierzchołka. Krótkie patyczki rozchodzą się dokładnie tak samo szeroko jak długie kredki!'
  - text: 'Przypomnij sobie: w matematyce ramiona kąta to **półproste** – ciągną się w nieskończoność! Na kartce po prostu rysujemy raz krótszy, raz dłuższy ich fragment.'
  - title: Wniosek z doświadczenia
    text: '**Wielkość kąta zależy wyłącznie od rozwartości jego ramion**, a NIGDY od tego, jak długie kreski narysowano na kartce.'
done: Zaskakujące, ale logiczne!
```

```callout
kind: zapamietaj
title: Długość ramion nie zmienia kąta
text: 'Mały kąt narysowany z długimi ramionami po 10 cm nadal może być mniejszy od szeroko otwartego kąta z ramionami po 2 cm. Zawsze patrz na **rozwartość przy wierzchołku**, a nie na długość kresek!'
```

## Doświadczenie 2: sortujemy kąty wzorcem z kartki

Weź ekierkę albo złóż kartkę papieru dwa razy (tak jak w poprzedniej lekcji), żeby otrzymać wzorzec **kąta prostego**. Teraz sprawdź nim różne kąty w pokoju i na rysunkach!

```scene
model: matematyka/kat-obrot
title: Wzorzec kąta prostego
caption: Fioletowy róg kartki leży przy nieruchomym ramieniu. Obracaj zielone ramię i patrz, gdzie wypada względem wzorca.
height: 440
params: { widok: kat, ramiona: 9 }
controls:
  - { id: kat, label: Obrót ramienia, type: slider, min: 0, max: 180, step: 5, value: 40, unit: "°" }
  - { id: wzorzec, label: Wzorzec kąta prostego, type: toggle, value: true }
steps:
  - title: Przykładamy wzorzec
    text: 'Róg złożonej kartki to **kąt prosty**. Jego wierzchołek kładziemy na wierzchołku kąta, a jeden brzeg – wzdłuż nieruchomego ramienia.'
    focus: wzorzec
    state: { kat: 40, wzorzec: true }
  - title: Kąt ostry
    text: 'Drugie ramię **chowa się pod wzorcem**. Kąt jest mniejszy od prostego – to **kąt ostry**.'
    state: { kat: 40, wzorzec: true }
  - title: Kąt prosty
    text: 'Drugie ramię **pokrywa się** z brzegiem wzorca. To **kąt prosty** – zaznaczamy go łukiem z kropką.'
    state: { kat: 90, wzorzec: true }
  - title: Kąt rozwarty
    text: 'Drugie ramię **wystaje poza wzorzec**, ale ramiona nie tworzą jeszcze jednej prostej. To **kąt rozwarty**.'
    state: { kat: 135, wzorzec: true }
  - title: Prawie płasko
    text: 'Obracamy dalej. Gdy ramiona ułożą się w jedną prostą, kąt nie jest już rozwarty – takim kątem zajmiemy się w następnej lekcji.'
    state: { kat: 180, wzorzec: true }
parts:
  - id: wzorzec
    name: Wzorzec kąta prostego
    text: 'Róg kartki złożonej dwa razy (albo róg ekierki). Porównujemy z nim każdy kąt.'
  - id: ramie-ruchome
    name: Drugie ramię
    text: 'Pod wzorcem – **ostry**, na brzegu wzorca – **prosty**, poza wzorcem – **rozwarty**.'
  - id: luk
    name: Łuk
    text: 'Pokazuje, który kąt badamy. Przy kącie prostym ma w środku kropkę.'
```

Przyłóż wierzchołek wzorca do wierzchołka badanego kąta i wyrównaj jedną krawędź wzorca wzdłuż pierwszego ramienia. Zobacz, gdzie znajdzie się drugie ramię:

1. **Kąt ostry** – drugie ramię **chowa się pod wzorcem**. Kąt jest **mniejszy** od kąta prostego (przypomina ostry dziób ptaka albo grot strzały).
2. **Kąt prosty** – drugie ramię **dokładnie pokrywa się** z drugą krawędzią wzorca (jak róg kartki, drzwi albo litera L). Na rysunku oznaczamy go łukiem z kropką w środku (albo małym kwadracikiem).
3. **Kąt rozwarty** – drugie ramię **wystaje poza wzorzec**, ale oba ramiona nie tworzą jeszcze jednej linii prostej. Kąt jest **większy** od kąta prostego, a mniejszy od otwartej na płasko prostej (jak szeroko otwarty laptop albo rozłożony leżak).

Zobacz tabelę wyników z laboratorium Igora i Poli:

| badany obiekt (lub godzina na zegarze) | porównanie ze wzorcem kąta prostego | rodzaj kąta |
|---|---|---|
| róg zeszytu / godzina 3:00 | idealnie pokrywa się z wzorcem | **kąt prosty** |
| lekko uchylone nożyczki / godzina 1:00 | drugie ramię chowa się pod wzorcem | **kąt ostry** |
| kawałek pizzy pokrojonej na 6 części / godzina 2:00 | wyraźnie mniejszy niż wzorzec | **kąt ostry** |
| ekran otwartego laptopa / godzina 4:00 | drugie ramię wystaje poza wzorzec | **kąt rozwarty** |
| szeroko rozchylona książka (jeszcze nie płaska) / godzina 5:00 | wyraźnie większy niż wzorzec, ale nie jest linią prostą | **kąt rozwarty** |

## Posegreguj obserwacje z laboratorium

```match
title: Połącz codzienny przykład z rodzajem kąta
pairs:
  - { left: 'róg tablicy szkolnej', right: 'kąt prosty' }
  - { left: 'mniejszy kąt między wskazówkami zegara o 2:00', right: 'kąt ostry' }
  - { left: 'mniejszy kąt między wskazówkami zegara o 4:00', right: 'kąt rozwarty' }
  - { left: 'szpiczasty czubek ołówka', right: 'kąt ostry' }
  - { left: 'szeroko otwarty leżak plażowy', right: 'kąt rozwarty' }
```

```order
title: Od najmniejszego do największego otwarcia
task: 'Ułóż mniejsze kąty między wskazówkami zegara od najmniejszego do największego.'
items: ['godzina 1:00 (ostry)', 'godzina 2:00 (ostry)', 'godzina 3:00 (prosty)', 'godzina 4:00 (rozwarty)', 'godzina 5:00 (rozwarty)']
```

## Zadania badawcze

```reveal
title: Zadanie 1 – kto siedzi w środku?
prompt: 'Kąt ma wierzchołek w punkcie $K$, a jego ramionami są półproste $KP$ i $KM$. Zapisz ten kąt trzema literami na dwa poprawne sposoby. Czy zapis $\angle KPM$ oznacza ten sam kąt?'
hint: 'W zapisie trzyliterowym litera wierzchołka musi stać zawsze w samym środku.'
answer: 'Dwa poprawne zapisy to **$\angle PKM$** oraz **$\angle MKP$** (w obu wierzchołek $K$ stoi w środku). Zapis $\angle KPM$ oznacza **inny kąt**, bo ma wierzchołek w punkcie $P$.'
```

```reveal
title: Zadanie 2 – zakład Igora i Poli
prompt: 'Igor narysował w zeszycie kąt ostry, którego ramiona mają po 9 cm. Pola narysowała kąt rozwarty o ramionach długości 2 cm. Igor twierdzi, że jego kąt jest większy, bo zajmuje więcej miejsca na kartce. Kto ma rację?'
hint: 'Pamiętaj o Doświadczeniu 1! Co decyduje o wielkości kąta?'
answer: 'Rację ma **Pola**! Kąt rozwarty jest zawsze większy od kąta prostego, a kąt ostry – mniejszy od prostego, więc każdy kąt rozwarty jest większy od każdego kąta ostrego. Długość narysowanych odcinków ramion w ogóle nie wpływa na wielkość kąta.'
```

```reveal
title: Zadanie 3 – zegarowe śledztwo
prompt: 'Jaki rodzaj kąta (ostry, prosty czy rozwarty) tworzą wskazówki zegara (mniejszy kąt między nimi) o godzinie 9:00, a jaki o godzinie 10:00 oraz o 7:00?'
hint: 'Policz, ile „godzinnych odstępów” dzieli obie wskazówki na tarczy! O 3:00 są to dokładnie 3 odstępy – kąt prosty.'
answer: 'O **9:00** wskazówki dzieli dokładnie 3 odstępy (od 9 do 12) – to **kąt prosty**. O **10:00** dzielą je tylko 2 odstępy (od 10 do 12) – mniej niż 3, więc to **kąt ostry**. O **7:00** krótsza droga między 7 a 12 ma 5 odstępów – więcej niż 3, więc to **kąt rozwarty**.'
```

## Sprawdź się

```quiz
title: Kąty i ich rodzaje
questions:
  - question: 'Który punkt jest wierzchołkiem kąta $\angle RST$?'
    options:
      - text: 'punkt $S$'
        correct: true
      - text: 'punkt $R$'
        feedback: 'Punkt $R$ leży na jednym z ramion kąta.'
      - text: 'punkt $T$'
        feedback: 'Punkt $T$ leży na drugim ramieniu kąta.'
      - text: 'wszystkie trzy punkty'
    explanation: 'W nazwie trzyliterowej $\angle RST$ wierzchołek zawsze zapisujemy jako środkową literę.'
  - question: 'Co się stanie z wielkością kąta, gdy przedłużymy oba jego ramiona dwa razy?'
    options:
      - text: 'Kąt pozostanie dokładnie taki sam.'
        correct: true
      - text: 'Kąt stanie się dwa razy większy.'
        feedback: 'Rozwartość ramion przy wierzchołku w ogóle się nie zmienia!'
      - text: 'Kąt stanie się dwa razy mniejszy.'
      - text: 'Kąt ostry zamieni się w rozwarty.'
    explanation: 'Wielkość kąta zależy wyłącznie od rozwartości ramion, a nie od ich długości na rysunku.'
  - question: 'Po przyłożeniu rogu ekierki do wierzchołka kąta okazało się, że drugie ramię chowa się pod ekierką. Jaki to kąt?'
    options:
      - text: 'kąt ostry'
        correct: true
      - text: 'kąt prosty'
        feedback: 'Przy kącie prostym drugie ramię pokrywa się dokładnie z krawędzią ekierki.'
      - text: 'kąt rozwarty'
        feedback: 'Przy kącie rozwartym drugie ramię wystaje poza ekierkę.'
      - text: 'Nie da się tego sprawdzić ekierką.'
  - question: 'Który symbol na rysunku oznacza kąt prosty?'
    options:
      - text: 'mały łuk z kropką w środku (albo mały kwadracik w rogu)'
        correct: true
      - text: 'sam zwykły łuk bez kropki'
        feedback: 'Zwykły łuk zaznacza dowolny kąt.'
      - text: 'znak $\parallel$'
        feedback: 'To symbol prostych równoległych.'
      - text: 'dwie strzałki na ramionach'
  - question: 'Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: 'Ramionami kąta są dwie półproste o wspólnym początku.'
        correct: true
      - text: 'Kąt rozwarty jest większy od kąta prostego.'
        correct: true
      - text: 'Kąt $\angle ABC$ i kąt $\angle BAC$ to ten sam kąt.'
        feedback: 'Mają różne wierzchołki: pierwszy w punkcie $B$, drugi w punkcie $A$.'
      - text: 'Kąt między wskazówkami zegara o godzinie 3:00 jest kątem prostym.'
        correct: true
```

## Podsumowanie

- **Kąt** tworzą dwie półproste (**ramiona**) wychodzące ze wspólnego punktu (**wierzchołka**) wraz z zaznaczoną łukiem częścią płaszczyzny.
- W zapisie trzyliterowym (np. $\angle ABC$) litera wierzchołka stoi **zawsze w środku**.
- **Wielkość kąta nie zależy od długości narysowanych ramion**, lecz wyłącznie od ich rozwartości.
- Porównując kąt ze wzorcem kąta prostego (ekierką lub złożoną kartką), rozróżniamy: **kąt ostry** (mniejszy od prostego), **kąt prosty** (równy wzorcowi) i **kąt rozwarty** (większy od prostego, ale ramiona nie tworzą jeszcze jednej prostej).
