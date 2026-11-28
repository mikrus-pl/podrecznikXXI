---
title: Koło i okrąg
requirements: ["kl4-6.4.6"]
minutes: 45
status: szkic
goals:
  - odróżnisz okrąg od koła i wskażesz przykłady obu figur w otoczeniu,
  - wyjaśnisz, czym jest środek i promień koła oraz okręgu,
  - ustalisz na podstawie odległości od środka, czy punkt należy do okręgu, do koła, czy leży poza nimi.
keywords: [koło, okrąg, środek, promień, punkt na okręgu, wnętrze koła]
---

## Hula-hop czy moneta?

W pokoju Filipa leżą dwa okrągłe przedmioty: kolorowe **hula-hop** i **moneta pięciozłotowa**. Na pierwszy rzut oka oba są okrągłe, ale spróbuj przełożyć przez każdy z nich rękę.

Przez hula-hop ręka przejdzie bez problemu – bo w środku jest zupełnie pusto, a samo hula-hop to wyłącznie cienka obręcz. Przez monetę ręki nie przełożysz, bo oprócz brzegu ma ona wypełnione metalem wnętrze.

W matematyce ta różnica jest niezwykle ważna: **hula-hop** przypomina **okrąg**, a **moneta** przypomina **koło**!

## Jak narysować idealny okrąg na boisku?

Jak bez wielkiego cyrkla narysować na szkolnym asfalcie idealnie równą okrągłą linię do gry? Zobacz, jak poradzili sobie Hania i Antek, mając tylko sznurek i kawałek kredy.

```scene
model: matematyka/kolo-i-okrag
title: Sznurek i kreda
caption: Widok z góry na boisko. Przeciągnij kredę dookoła środka albo użyj suwaka – sznurek cały czas jest napięty.
height: 440
params: { tryb: sznurek, r: 2, jedn: m }
controls:
  - { id: obrot, label: Obchodzimy środek, type: slider, min: 0, max: 360, step: 5, value: 0, unit: "°" }
  - { id: promienie, label: Ślady sznurka, type: toggle, value: false }
  - { id: kolo, label: Zamaluj wnętrze, type: toggle, value: false }
steps:
  - title: Środek S
    text: 'Hania przytrzymuje koniec sznurka w jednym miejscu. Ten nieruchomy punkt to **środek** $S$.'
    focus: srodek
    state: { obrot: 0, promienie: false, kolo: false }
  - title: Napięty sznurek
    text: 'Antek naciąga sznurek długości **2 m** i przykłada kredę do jego końca.'
    focus: promien
    state: { obrot: 0, promienie: false, kolo: false }
  - title: Obchodzimy środek
    text: 'Antek idzie dookoła, a sznurek cały czas jest napięty. Kreda zostawia linię.'
    state: { obrot: 150, promienie: false, kolo: false }
  - title: Okrąg
    text: 'Antek wrócił na start. Linia się zamknęła – to **okrąg**. Długość sznurka to jego **promień**.'
    focus: okrag
    state: { obrot: 360, promienie: false, kolo: false }
  - title: Zawsze 2 metry
    text: 'Przerywane linie to sznurek w różnych chwilach. Każdy punkt okręgu leży **dokładnie 2 m** od $S$.'
    state: { obrot: 360, promienie: true, kolo: false }
  - title: A gdzie jest koło?
    text: 'Zamalowujemy całe wnętrze razem z brzegiem – powstaje **koło**.'
    focus: kolo
    state: { obrot: 360, promienie: false, kolo: true }
parts:
  - id: srodek
    name: Środek S
    text: 'Nieruchomy koniec sznurka. Od niego mierzymy odległości.'
  - id: promien
    name: Promień
    text: 'Napięty sznurek – odcinek od środka do punktu na okręgu. Zawsze ma tę samą długość.'
  - id: okrag
    name: Okrąg
    text: 'Sama linia: wszystkie punkty w odległości **dokładnie** $r$ od $S$.'
  - id: kolo
    name: Koło
    text: 'Okrąg razem z wnętrzem: punkty w odległości **mniejszej lub równej** $r$ od $S$.'
```

```steps
title: Eksperyment ze sznurkiem na boisku
steps:
  - icon: '📍'
    text: 'Hania staje w wybranym miejscu na boisku i mocno przytrzymuje jeden koniec sznurka przy ziemi. Ten nieruchomy punkt nazywamy **środkiem** i oznaczamy literą $S$.'
  - icon: '🧵'
    text: 'Antek bierze drugi koniec sznurka długości **2 metry**, przykłada do niego kredę i mocno go naciąga.'
  - icon: '✏️'
    text: 'Trzymając sznurek cały czas napięty, Antek obchodzi Hanię dookoła i rysuje kredą linię na asfalcie aż do powrotu na start.'
  - icon: '⭕'
    text: 'Każdy punkt białej linii kredowej leży w **dokładnie tej samej odległości 2 metrów** od punktu $S$. Ta linia to **okrąg**, a długość sznurka to jego **promień**.'
  - title: A gdzie jest koło?
    text: 'Gdyby teraz Hania i Antek pomalowali kredą całą powierzchnię **wewnątrz** tej linii razem z brzegiem, otrzymaliby **koło**!'
```

```callout
kind: definicja
title: Okrąg i koło
text: '**Okrąg** o środku $S$ i promieniu $r$ to sama linia – zbiór wszystkich punktów leżących w odległości **dokładnie $r$** od punktu $S$. **Koło** o środku $S$ i promieniu $r$ to okrąg **razem z jego wnętrzem** – zbiór wszystkich punktów leżących w odległości **mniejszej lub równej $r$** od punktu $S$.'
```

## Okrąg i koło w codziennym życiu

W języku codziennym często mówimy „koło ratunkowe” albo „koło rowerowe”, choć koło ratunkowe ma dziurę w środku. W matematyce pilnujemy precyzji – spójrz na porównanie poniżej.

| Cecha | Okrąg (tylko brzeg) | Koło (brzeg i wnętrze) |
| :--- | :--- | :--- |
| Co tworzy figurę? | tylko zamknięta linia brzegu | linia brzegu razem z całym wnętrzem |
| Odległość punktu od środka $S$ | dokładnie równa promieniowi $r$ | mniejsza od $r$ albo równa $r$ |
| Czy środek $S$ należy do figury? | **nie** | **tak** |
| Przykłady z otoczenia | hula-hop, pierścionek, gumka recepturka, obręcz kosza | moneta, okrągły naleśnik, tarcza zegara, spód szklanki |

## Gdzie mieszka punkt? Sprawdzamy odległość od środka

Wyobraź sobie, że na kartce narysowano koło i jego brzeg (okrąg) o środku $S$ i promieniu $r = 4\text{ cm}$. Zbadamy cztery punkty, mierząc linijką, jak daleko leżą od środka $S$:

```scene
model: matematyka/kolo-i-okrag
title: Detektor punktu
caption: Przeciągnij zielony punkt. Scena mierzy jego odległość od środka S i porównuje ją z promieniem r = 4 cm.
height: 460
params: { tryb: punkt, r: 4 }
controls:
  - { id: kolo, label: Wnętrze (koło), type: toggle, value: true }
  - { id: okrag, label: Brzeg (okrąg), type: toggle, value: true }
  - { id: promienie, label: Pokaż promień, type: toggle, value: true }
steps:
  - title: Punkt A
    text: '$|SA| = 4\text{ cm}$ – tyle, ile promień. $A$ leży na brzegu: należy do **okręgu** i do **koła**.'
    state: { odl: 4, kier: 40, litera: A, kolo: true, okrag: true, promienie: true }
  - title: Punkt B
    text: '$|SB| = 2\text{ cm}$, a $2\text{ cm} < 4\text{ cm}$. $B$ jest w środku placka: należy do koła, ale **nie** do okręgu.'
    state: { odl: 2, kier: 120, litera: B, kolo: true, okrag: true, promienie: true }
  - title: Punkt C
    text: '$|SC| = 5\text{ cm}$, a $5\text{ cm} > 4\text{ cm}$. $C$ uciekł na zewnątrz – nie należy ani do koła, ani do okręgu.'
    state: { odl: 5, kier: 330, litera: C, kolo: true, okrag: true, promienie: true }
  - title: Sam środek
    text: 'Odległość $S$ od środka to $0\text{ cm}$. Środek należy do **koła**, ale nie leży na okręgu!'
    focus: srodek
    state: { odl: 0, kier: 0, litera: S, kolo: true, okrag: true, promienie: true }
  - title: Hula-hop
    text: 'Zostawiamy sam brzeg, bez wnętrza – jak hula-hop. Do **okręgu** należą tylko punkty dokładnie 4 cm od $S$. Przeciągnij punkt na obręcz.'
    focus: okrag
    state: { odl: 2.5, kier: 150, litera: X, kolo: false, okrag: true, promienie: false }
  - title: Moneta
    text: 'Brzeg z wnętrzem – jak moneta. Do **koła** należy każdy punkt, który jest najwyżej 4 cm od $S$.'
    focus: kolo
    state: { odl: 3, kier: 230, litera: X, kolo: true, okrag: true, promienie: false }
parts:
  - id: srodek
    name: Środek S
    text: 'Należy do koła, ale nie do okręgu.'
  - id: okrag
    name: Okrąg
    text: 'Punkty w odległości **dokładnie** $r$ od środka.'
  - id: kolo
    name: Koło
    text: 'Okrąg z wnętrzem: odległość od środka **mniejsza lub równa** $r$.'
  - id: punkt
    name: Badany punkt
    text: 'Przeciągnij go. Gdy trafisz na okrąg, punkt sam się do niego przyklei.'
  - id: odleglosc
    name: Odległość od środka
    text: 'Tę liczbę porównujemy z promieniem: mniejsza, równa czy większa?'
```

- **Punkt $A$** leży w odległości **4 cm** od środka $S$. Leży więc dokładnie na brzegu: należy do **okręgu** i jednocześnie należy do **koła**!
- **Punkt $B$** leży w odległości **2 cm** od środka $S$. Ponieważ $2\text{ cm} < 4\text{ cm}$, punkt $B$ znajduje się w środku placka: należy do **koła**, ale **nie należy do okręgu**.
- **Punkt $C$** leży w odległości **5 cm** od środka $S$. Ponieważ $5\text{ cm} > 4\text{ cm}$, uciekł na zewnątrz: **nie należy** ani do koła, ani do okręgu.
- **Punkt $S$** to sam środek! Jego odległość od środka wynosi **0 cm**. Ponieważ $0\text{ cm} < 4\text{ cm}$, punkt $S$ należy do **koła**, ale **nie należy do okręgu**!

```callout
kind: uwaga
title: Najczęstsza pułapka ze środkiem S
text: 'Mimo że środek $S$ służy do narysowania okręgu, **punkt $S$ nie leży na okręgu** – leży w środku pustego wnętrza, daleko od obręczy! Należy natomiast do **koła**. Za to każdy punkt okręgu należy jednocześnie do koła, bo brzeg jest częścią koła.'
```

## Twoja kolej

Połącz opis przedmiotu lub położenia punktu z właściwym określeniem.

```match
title: Okrąg czy koło?
pairs:
  - { left: 'hula-hop albo obręcz kosza', right: 'przypomina okrąg (tylko brzeg)' }
  - { left: 'moneta albo okrągły naleśnik', right: 'przypomina koło (brzeg i wnętrze)' }
  - { left: 'punkt w odległości dokładnie r od środka S', right: 'należy i do okręgu, i do koła' }
  - { left: 'punkt w odległości mniejszej niż r od środka S', right: 'należy do koła, ale nie do okręgu' }
  - { left: 'punkt w odległości większej niż r od środka S', right: 'nie należy ani do koła, ani do okręgu' }
```

```reveal
title: Zadanie 1 – cztery punkty
prompt: 'Okrąg i koło mają wspólny środek $S$ i promień $r = 6\text{ cm}$. Zmierzono odległości punktów od środka $S$: punkt $K$ – 6 cm, punkt $L$ – 3 cm, punkt $M$ – 65 mm, punkt $N$ – 0 cm. Które punkty należą do okręgu, a które do koła?'
hint: Zamień 6 cm na milimetry (60 mm), żeby łatwo porównać z 65 mm!
answer: 'Promień wynosi $6\text{ cm} = 60\text{ mm}$. **Do okręgu** należy tylko punkt **$K$** (dokładnie 6 cm od środka). **Do koła** należą punkty **$K$** (na brzegu), **$L$** ($3\text{ cm} < 6\text{ cm}$) oraz **$N$** (sam środek, 0 cm od $S$). Punkt **$M$** ($65\text{ mm} > 60\text{ mm}$) leży poza kołem i poza okręgiem.'
```

```reveal
title: Zadanie 2 – piesek na trawniku
prompt: Piesek Burek jest przywiązany na środku dużego trawnika do palika linką o długości 3 m. Jaką figurę tworzą wszystkie miejsca na trawie, do których Burek może dobiec? A jaką figurę tworzą ślady jego łap, gdy biega cały czas z maksymalnie napiętą linką?
hint: Zastanów się, czy Burek może podejść blisko palika, czy biega wyłącznie po brzegu.
answer: 'Wszystkie miejsca, do których może dobiec Burek (w odległości do 3 m od palika włącznie), tworzą **koło** o promieniu 3 m. Natomiast ślad wydeptany przy maksymalnie napiętej lince (zawsze dokładnie 3 m od palika) tworzy **okrąg** o promieniu 3 m.'
```

```reveal
title: Zadanie 3 – koła na pasku papieru
prompt: Pola chce wyciąć z prostokątnego paska papieru o wymiarach 12 cm na 4 cm jak najwięcej pełnych kół o promieniu 2 cm. Ile takich kół zmieści się na tym pasku?
hint: Jeśli od środka koła do lewego brzegu są 2 cm i do prawego brzegu też są 2 cm, to jaką szerokość ma jedno całe koło?
answer: 'Jedno koło o promieniu 2 cm ma szerokość $2\text{ cm} + 2\text{ cm} = 4\text{ cm}$ – pasuje więc idealnie na wysokość paska (4 cm). Na długości 12 cm zmieszczą się obok siebie dokładnie $12 : 4 = 3$ takie koła. Pola wytnie **3 pełne koła**.'
```

## Sprawdź się

```quiz
title: Koło i okrąg
questions:
  - question: Który z tych przedmiotów najlepiej ilustruje matematyczny okrąg?
    options:
      - text: Obrączka lub pierścionek
        correct: true
      - text: Moneta dwuzłotowa
        feedback: Moneta jest wypełniona w środku – to model koła.
      - text: Okrągły naleśnik
        feedback: Naleśnik ma wypełnione wnętrze – to model koła.
      - text: Okrągła podkładka pod kubek
        feedback: Podkładka ma pełny środek – przypomina koło.
  - question: Okrąg ma środek $S$ i promień 5 cm. Punkt $P$ leży w odległości 4 cm od punktu $S$. Które zdanie jest prawdziwe?
    options:
      - text: Punkt $P$ należy do koła, ale nie należy do okręgu.
        correct: true
      - text: Punkt $P$ należy do okręgu i do koła.
        feedback: Na okręgu leżą tylko punkty odległe dokładnie o 5 cm od środka.
      - text: Punkt $P$ leży poza kołem.
        feedback: Odległość 4 cm jest mniejsza niż promień 5 cm, więc punkt leży wewnątrz koła.
      - text: Punkt $P$ należy do okręgu, ale nie należy do koła.
        feedback: Każdy punkt okręgu należy też do koła!
  - question: Czy środek $S$ należy do okręgu o środku $S$ i promieniu 3 cm?
    options:
      - text: Nie, środek należy do koła, ale nie należy do okręgu.
        correct: true
      - text: Tak, środek zawsze leży na okręgu.
        feedback: Środek leży w odległości 0 cm od samego siebie, a na okręgu są punkty w odległości 3 cm.
      - text: Nie należy ani do koła, ani do okręgu.
        feedback: Środek leży w samym wnętrzu koła, więc należy do koła.
  - question: Punkt $A$ leży na okręgu o środku $S$ i promieniu 7 cm. Jaka jest długość odcinka $SA$?
    options:
      - text: '7 cm'
        correct: true
      - text: '14 cm'
        feedback: Od środka do punktu na okręgu jest dokładnie jeden promień, czyli 7 cm.
      - text: '3 cm 5 mm'
      - text: Nie da się tego określić.
    explanation: Wszystkie punkty okręgu leżą w dokładnie takiej samej odległości od środka – równej promieniowi.
  - question: Zaznacz wszystkie zdania prawdziwe.
    multiple: true
    options:
      - text: Każdy punkt okręgu należy również do koła o tym samym środku i promieniu.
        correct: true
      - text: Wszystkie punkty okręgu są jednakowo odległe od jego środka.
        correct: true
      - text: Okrąg zawiera swoje wnętrze.
        feedback: Wnętrze zawiera koło; okrąg to sama linia brzegu.
      - text: Punkt odległy od środka o więcej niż długość promienia leży poza kołem.
        correct: true
```

## Podsumowanie

- **Okrąg** to sama zamknięta linia brzegu (jak hula-hop lub obrączka) – zbiór wszystkich punktów jednakowo odległych od środka $S$.
- **Koło** to okrąg razem z całym jego wnętrzem (jak moneta lub naleśnik).
- Stałą odległość od środka do dowolnego punktu okręgu nazywamy **promieniem** ($r$).
- Każdy punkt okręgu należy także do koła, natomiast **środek $S$ należy do koła, ale nie należy do okręgu**.
- Jeśli odległość punktu od środka jest mniejsza od $r$, punkt leży wewnątrz koła; równa $r$ – na okręgu; większa od $r$ – na zewnątrz koła.
