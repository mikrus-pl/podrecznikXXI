---
title: "Pokazy: prawo Pascala i ciśnienie w głębi cieczy"
requirements: ["V.9.d", "V.5", "V.6"]
minutes: 45
status: szkic
goals:
  - pokażesz doświadczalnie prawo Pascala za pomocą kuli Pascala albo worka z wodą,
  - pokażesz, że ciśnienie w cieczy rośnie wraz z wysokością słupa cieczy nad danym miejscem,
  - pokażesz, że w danym miejscu cieczy ciśnienie działa jednakowo we wszystkich kierunkach,
  - opiszesz przebieg pokazu, rolę przyrządów i zapiszesz wniosek.
keywords: [prawo Pascala, kula Pascala, ciśnienie hydrostatyczne, wysokość słupa cieczy, sonda, manometr, pokaz, doświadczenie]
---

```recap
title: Zanim zaczniesz – przypomnij sobie
prompt: Te pokazy sprawdzają dwie własności cieczy z poprzedniej lekcji.
tabs:
  - label: Prawo Pascala
    text: 'Gdy naciskamy na zamkniętą ciecz (albo gaz), ciśnienie wzrasta o tyle samo w całej jej objętości. Na tym działa podnośnik hydrauliczny.'
    link: /lekcja/pp2025-sp-7-fizyka/t-3-p1-4
    linkLabel: Wróć do lekcji o ciśnieniu w cieczach
  - label: Ciśnienie hydrostatyczne
    text: 'Ciśnienie wywierane przez ciecz rośnie z głębokością: $p = \rho \cdot g \cdot h$. W wodzie to $10\ \text{kPa}$ na każdy metr głębokości.'
    link: /lekcja/pp2025-sp-7-fizyka/t-3-p1-4
    linkLabel: Wróć do lekcji o ciśnieniu w cieczach
```

## Czy prawo trzeba zobaczyć?

Na poprzedniej lekcji poznaliśmy dwie własności cieczy. **Prawo Pascala**: nacisk na zamkniętą ciecz zwiększa ciśnienie jednakowo w całej cieczy. **Ciśnienie hydrostatyczne**: im głębiej, tym większe ciśnienie.

W fizyce prawo jest coś warte dopiero wtedy, gdy zgadza się z doświadczeniem. Dziś zobaczysz trzy pokazy, które da się zrobić w klasie, a jeden z nich – nawet w domu.

```callout
kind: uwaga
title: Bezpieczeństwo podczas pokazów
text: 'Pokazy z wodą robimy nad zlewem, miską albo tacką. Rozlaną wodę od razu wycieramy – mokra podłoga jest śliska. Otworki w butelce lub worku robi osoba dorosła (gorącą igłą albo szpikulcem). Szklaną kulę Pascala obsługuje nauczyciel.'
```

## Pokaz 1: kula Pascala

**Przyrządy:** kula Pascala – kula z kilkoma otworkami połączona z cylindrem, w którym przesuwa się tłok (jak w dużej strzykawce). Kulę i cylinder napełniamy wodą.

**Przebieg:** naciskamy tłok i obserwujemy, jak woda wypływa z otworków.

**Co przewidujemy?** Gdyby ciśnienie rosło tylko „na wprost” tłoka, woda tryskałaby najmocniej z otworka naprzeciw cylindra. Gdyby słuszne było prawo Pascala, woda tryskałaby jednakowo ze wszystkich otworków.

```scene
model: fizyka/pokazy-cisnienia-cieczy
title: Kula Pascala
caption: 'Pole tłoka wynosi 5 cm². Suwak ustawia siłę nacisku na tłok. Długość strumieni na rysunku odpowiada prędkości wypływu wody (umownie). Różnicę ciśnień między górą a dołem małej kuli pomijamy – jest dużo mniejsza niż ciśnienie od tłoka.'
height: 440
params: { tryb: kula, F: 0, osrodek: woda }
controls:
  - { id: F, label: Nacisk na tłok, type: slider, min: 0, max: 30, step: 5, value: 0, unit: N }
  - id: osrodek
    label: W kuli jest
    type: choice
    options: [{ value: woda, label: woda }, { value: dym, label: powietrze z dymem }]
steps:
  - title: Przed naciśnięciem
    text: 'Kula i cylinder są pełne wody. Tłok nie naciska, więc woda tylko lekko sączy się z otworków – na rysunku nic nie tryska.'
    state: { F: 0, osrodek: woda }
    focus: kula
  - title: Naciskamy tłok
    text: 'Naciskamy tłok siłą $10\ \text{N}$. Tłok ma pole $5\ \text{cm}^2$, więc ciśnienie wody wzrasta o $\Delta p = 10\ \text{N} : 0{,}0005\ \text{m}^2 = 20\ \text{kPa}$.'
    state: { F: 10, osrodek: woda }
    focus: rachunek
  - title: Strumienie są jednakowe
    text: 'Woda tryska ze **wszystkich** otworków tak samo – w górę, w dół, w bok i do tyłu, w stronę tłoka. Ciśnienie wzrosło o tyle samo w każdym miejscu kuli.'
    state: { F: 10, osrodek: woda }
    focus: strumienie
  - title: Mocniejszy nacisk
    text: 'Przy $25\ \text{N}$ ciśnienie rośnie o $50\ \text{kPa}$. Strumienie są dłuższe, ale nadal jednakowe.'
    state: { F: 25, osrodek: woda }
    focus: strumienie
  - title: Gaz też
    text: 'Kula wypełniona powietrzem z dymem: po naciśnięciu tłoka dym wydobywa się jednakowo ze wszystkich otworków. Prawo Pascala działa w cieczach i w gazach.'
    state: { F: 20, osrodek: dym }
    focus: strumienie
parts:
  - id: tlok
    name: Tłok i cylinder
    text: 'Naciskamy tłok siłą $F$. Na każdy centymetr kwadratowy tłoka przypada część tej siły – to ciśnienie, które przekazujemy wodzie.'
  - id: kula
    name: Kula
    text: 'Szklana kula połączona z cylindrem, pełna wody (albo powietrza z dymem).'
  - id: otworki
    name: Otworki
    text: 'Siedem otworków rozmieszczonych dookoła kuli – w górę, w dół, w bok i do tyłu.'
  - id: strumienie
    name: Strumienie
    text: 'Jednakowej długości, bo ciśnienie przy każdym otworku wzrosło o tyle samo.'
  - id: rachunek
    name: Przyrost ciśnienia
    text: 'Siła nacisku podzielona przez pole tłoka: $\Delta p = F : S$.'
```

**Wniosek:** ciśnienie wywołane naciskiem tłoka rozchodzi się w zamkniętej cieczy (i w gazie) **jednakowo we wszystkich kierunkach**. Pokaz potwierdza prawo Pascala.

```callout
kind: wskazowka
title: Kula Pascala z worka foliowego
text: 'W domu zastąpi ją woreczek foliowy z wodą. Osoba dorosła robi w nim gorącą igłą kilka małych dziurek w różnych miejscach. Trzymaj woreczek nad zlewem, zakręć jego górę i lekko ściśnij. Z każdej dziurki tryska strumyk – tym mocniej, im mocniej ściskasz, i tak samo we wszystkie strony.'
```

## Pokaz 2: im wyższy słup wody, tym mocniej tryska

**Przyrządy:** plastikowa butelka z otworem przy dnie, podstawka, tacka z linijką, dzbanek z wodą.

**Przebieg:** nalewamy wodę do różnej wysokości nad otworem i patrzymy, jak daleko sięga strumień. Wysokość słupa wody $h$ mierzymy od otworu do powierzchni wody.

```scene
model: fizyka/wyplyw-z-butelki
title: Strumień z otworu przy dnie butelki
caption: 'Butelka stoi na podstawce, otwór jest 12 cm nad tacką. Suwak zmienia wysokość słupa wody nad otworem. Linijka na tacce pokazuje, jak daleko spada strumień.'
height: 460
params: { h: 5, d: 5, seria: '' }
controls:
  - { id: h, label: Wysokość słupa wody h, type: slider, min: 5, max: 20, step: 1, value: 5, unit: cm }
steps:
  - title: Niski słup wody
    text: 'Nad otworem jest tylko $5\ \text{cm}$ wody. Ciśnienie przy otworze jest małe, strumień wypływa powoli i spada blisko butelki – około 15 cm od niej.'
    state: { h: 5, seria: '', mierz: false }
    focus: strumien
  - title: Wyższy słup wody
    text: 'Dolewamy wody do $20\ \text{cm}$ nad otworem. Ciśnienie przy otworze jest cztery razy większe, woda wylatuje szybciej, a strumień sięga dwa razy dalej – około 30 cm.'
    state: { h: 20, seria: '', mierz: false }
    focus: strumien
  - title: Cała seria
    text: 'Tabela pokazuje zasięg strumienia dla 5, 10, 15 i 20 cm wody nad otworem. Im wyższy słup wody, tym dalej sięga strumień.'
    state: { h: 20, seria: h, mierz: false }
    focus: tabela
parts:
  - id: butelka
    name: Butelka i słup wody
    text: 'Wysokość słupa wody $h$ liczymy od otworu do powierzchni wody.'
  - id: strumien
    name: Strumień
    text: 'Im większe ciśnienie przy otworze, tym szybciej woda wylatuje i tym dalej spada.'
  - id: linijka
    name: Linijka na tacce
    text: 'Pokazuje zasięg strumienia – odległość od butelki do miejsca, w którym woda spada na tackę.'
  - id: tabela
    name: Tabela pomiarów
    text: 'Zasięg strumienia dla różnych wysokości słupa wody (przy tym samym otworze).'
```

```callout
kind: uwaga
title: Butelka z trzema otworami – uwaga na pułapkę
text: 'Często robi się butelkę z trzema otworami jeden nad drugim. Najszybciej wypływa woda z **najniższego** otworu, bo nad nim jest najwyższy słup wody. Ale to, gdzie strumień spadnie na stół, zależy też od tego, jak wysoko nad stołem jest otwór. Gdy butelka stoi na stole, dalej może sięgnąć strumień ze środkowego otworu! Dlatego postaw butelkę na wysokiej podstawce albo porównuj strumienie tuż przy otworach.'
```

**Wniosek:** ciśnienie wody przy otworze jest tym większe, im wyższy słup wody jest nad nim. Ciśnienie hydrostatyczne zależy od wysokości słupa cieczy.

## Pokaz 3: sonda i manometr

Strumienie pokazują ciśnienie tylko „na oko”. Do pomiaru potrzebny jest przyrząd.

**Przyrządy:** wysokie naczynie z wodą i podziałką, **sonda** – mały lejek zakryty gumową błoną, oraz **manometr** – szklana rurka w kształcie litery U z zabarwioną wodą. Sondę łączymy z manometrem gumowym wężykiem.

**Jak działa manometr?** Woda naciska na błonę sondy i lekko ją wgniata. Powietrze w wężyku jest ściskane i przepycha zabarwioną wodę w rurce: w ramieniu połączonym z sondą poziom opada, w otwartym – się podnosi. Różnica poziomów mówi, jak duże jest ciśnienie.

```scene
model: fizyka/pokazy-cisnienia-cieczy
title: Sonda w wodzie i manometr
caption: 'Sondę można przeciągać w górę i w dół albo ustawić suwakiem. Przyciski pod sceną obracają błonę sondy. W manometrze jest zabarwiona woda; podziałka naczynia jest w centymetrach. Przyjmujemy g = 10 N/kg i pomijamy sprężystość błony.'
height: 460
params: { tryb: sonda, h: 2, kierunek: gora }
controls:
  - { id: h, label: Głębokość sondy, type: slider, min: 0, max: 35, step: 1, value: 2, unit: cm }
  - id: kierunek
    label: Błona skierowana
    type: choice
    options: [{ value: gora, label: w górę }, { value: bok, label: w bok }, { value: dol, label: w dół }]
steps:
  - title: Tuż pod powierzchnią
    text: 'Sonda jest 2 cm pod wodą. Poziomy w manometrze różnią się tylko o 2 cm – ciśnienie jest małe.'
    state: { h: 2, kierunek: gora }
    focus: sonda
  - title: 10 cm pod wodą
    text: 'Opuszczamy sondę na głębokość 10 cm. Różnica poziomów w manometrze rośnie do 10 cm. Ciśnienie wody: $p = 1000 \cdot 10 \cdot 0{,}10 = 1000\ \text{Pa}$.'
    state: { h: 10, kierunek: gora }
    focus: roznica
  - title: Dwa razy głębiej
    text: 'Na głębokości 20 cm różnica poziomów wynosi 20 cm, a ciśnienie – $2000\ \text{Pa}$. Dwa razy głębiej – dwa razy większe ciśnienie.'
    state: { h: 20, kierunek: gora }
    focus: roznica
  - title: Błona w bok
    text: 'Obracamy sondę, nie zmieniając głębokości. Błona jest teraz skierowana w bok, a manometr pokazuje to samo – 20 cm.'
    state: { h: 20, kierunek: bok }
    focus: blona
  - title: Błona w dół
    text: 'Błona skierowana w dół – odczyt znowu ten sam. Na danej głębokości woda naciska **jednakowo we wszystkich kierunkach**.'
    state: { h: 20, kierunek: dol }
    focus: manometr
  - title: Twoja kolej
    text: 'Przeciągnij sondę na różne głębokości i zapisz odczyty manometru w tabeli. Czy różnica poziomów jest proporcjonalna do głębokości?'
    state: { h: 30, kierunek: gora }
parts:
  - id: naczynie
    name: Naczynie z wodą
    text: 'Podziałka w centymetrach mierzy głębokość od powierzchni wody.'
  - id: sonda
    name: Sonda
    text: 'Lejek zakryty gumową błoną, połączony wężykiem z manometrem. Można ją przeciągać.'
  - id: blona
    name: Gumowa błona
    text: 'Woda naciska na nią i lekko ją wgniata. Błonę można skierować w górę, w bok albo w dół.'
  - id: manometr
    name: Manometr
    text: 'Rurka w kształcie litery U z zabarwioną wodą. Lewe ramię łączy się z sondą, prawe jest otwarte.'
  - id: roznica
    name: Różnica poziomów
    text: 'Mówi, jak duże jest ciśnienie przy sondzie. W manometrze jest woda, więc różnica poziomów równa się głębokości sondy.'
  - id: rachunek
    name: Ciśnienie
    text: 'Ciśnienie hydrostatyczne $p = \rho \cdot g \cdot h$ dla wody ($\rho = 1000\ \text{kg/m}^3$).'
```

Tak mogą wyglądać wyniki pokazu:

| głębokość sondy $h$ | 5 cm | 10 cm | 15 cm | 20 cm | 25 cm |
|---|---|---|---|---|---|
| różnica poziomów w manometrze | 5 cm | 10 cm | 15 cm | 20 cm | 25 cm |
| ciśnienie $p = \rho \cdot g \cdot h$ | 500 Pa | 1000 Pa | 1500 Pa | 2000 Pa | 2500 Pa |

Ile razy większa głębokość, tyle razy większe ciśnienie. Na wykresie $p(h)$ punkty ułożą się na prostej przechodzącej przez początek układu – to **proporcjonalność prosta**.

**Wniosek:** ciśnienie w cieczy rośnie proporcjonalnie do głębokości, czyli do wysokości słupa cieczy nad danym miejscem. Na tej samej głębokości jest jednakowe we wszystkich kierunkach.

```callout
kind: zapamietaj
title: Wnioski z pokazów
text: '**Kula Pascala:** nacisk na zamkniętą ciecz (lub gaz) zwiększa ciśnienie jednakowo w całej jej objętości – prawo Pascala. **Butelka i sonda z manometrem:** ciśnienie hydrostatyczne rośnie wraz z wysokością słupa cieczy, $p = \rho \cdot g \cdot h$, a w danym miejscu działa jednakowo we wszystkich kierunkach.'
```

## Twoja kolej

```reveal
title: Zadanie 1 – odczyt manometru
prompt: 'Sondę zanurzono w wodzie na głębokość $12\ \text{cm}$. a) Jaka będzie różnica poziomów w manometrze z zabarwioną wodą? b) Jakie jest ciśnienie wody przy sondzie? Przyjmij $g = 10\ \text{N/kg}$.'
hint: 'W manometrze i w naczyniu jest woda. Głębokość zamień na metry.'
parts:
  - label: 'a) różnica poziomów'
    task: '\Delta h_{\text{manometru}}'
    idea: 'Ciśnienie wody przy sondzie przepycha wodę w manometrze. Słup wody, który to ciśnienie utrzyma, ma taką samą wysokość jak słup wody nad sondą.'
    steps:
      - eq: '\Delta h_{\text{manometru}} = h = 12\ \text{cm}'
    final: '\Delta h_{\text{manometru}} = 12\ \text{cm}'
  - label: 'b) ciśnienie'
    task: 'p = \rho \cdot g \cdot h'
    steps:
      - eq: 'h = 12\ \text{cm} = 0{,}12\ \text{m}'
        op: 'Podstawiamy do wzoru'
      - eq: 'p = 1000\ \tfrac{\text{kg}}{\text{m}^3} \cdot 10\ \tfrac{\text{N}}{\text{kg}} \cdot 0{,}12\ \text{m} = 1200\ \text{Pa}'
    final: 'p = 1200\ \text{Pa} = 1{,}2\ \text{kPa}'
```

```reveal
title: Zadanie 2 – notatka z pokazu
prompt: 'Napisz notatkę z pokazu 1 (kula Pascala): cel, przyrządy, przebieg, obserwacje i wniosek. Każdy punkt – jedno lub dwa zdania.'
hint: 'Rolę każdego przyrządu opisz jednym zdaniem: do czego służy tłok, a do czego otworki?'
answer: '**Cel:** sprawdzić, czy ciśnienie wywołane naciskiem rozchodzi się w cieczy jednakowo we wszystkich kierunkach. **Przyrządy:** kula Pascala – tłok w cylindrze zwiększa ciśnienie wody, a otworki rozmieszczone dookoła kuli pokazują, w których kierunkach woda jest wypychana. **Przebieg:** kulę i cylinder napełniono wodą i naciśnięto tłok. **Obserwacje:** woda trysnęła ze wszystkich otworków jednakowymi strumieniami, także w górę i do tyłu. **Wniosek:** nacisk na zamkniętą ciecz zwiększa ciśnienie jednakowo w całej cieczy – to prawo Pascala.'
```

## Sprawdź się

```quiz
title: Pokazy z ciśnieniem w cieczach
questions:
  - question: 'Co pokazuje kula Pascala?'
    options:
      - text: 'że nacisk na zamkniętą ciecz zwiększa ciśnienie jednakowo w całej cieczy'
        correct: true
      - text: 'że ciśnienie rośnie z głębokością'
        feedback: 'To pokazują butelka i sonda z manometrem. Kula Pascala jest mała, a woda tryska z niej tak samo we wszystkie strony.'
      - text: 'że woda tryska najmocniej w kierunku, w którym pchamy tłok'
        feedback: 'Strumienie są jednakowe we wszystkich kierunkach – także w górę i do tyłu.'
  - question: 'Sondę przeniesiono z głębokości 10 cm na 30 cm. Jak zmieni się ciśnienie wody przy sondzie?'
    options:
      - text: 'wzrośnie 3 razy'
        correct: true
      - text: 'wzrośnie o 20 Pa'
        feedback: 'W wodzie ciśnienie rośnie o 100 Pa na każdy centymetr głębokości. Ciśnienie jest proporcjonalne do głębokości: 3 razy głębiej – 3 razy większe.'
      - text: 'nie zmieni się'
        feedback: 'Na głębokości 30 cm nad sondą jest wyższy słup wody, więc ciśnienie rośnie.'
  - question: 'Na głębokości 20 cm obrócono sondę tak, że błona jest skierowana w dół. Co pokaże manometr?'
    options:
      - text: 'to samo co przy błonie skierowanej w górę'
        correct: true
      - text: 'zero, bo woda naciska tylko z góry'
        feedback: 'Na danej głębokości woda naciska jednakowo ze wszystkich stron – także od dołu.'
      - text: 'dwa razy więcej'
        feedback: 'Obrót błony nie zmienia ciśnienia. Liczy się tylko głębokość sondy.'
  - question: 'Butelka ma trzy otwory jeden nad drugim. Z którego otworu woda wypływa najszybciej?'
    options:
      - text: 'z najniższego'
        correct: true
      - text: 'z najwyższego'
        feedback: 'Nad najwyższym otworem jest najniższy słup wody, więc ciśnienie przy nim jest najmniejsze.'
      - text: 'ze wszystkich tak samo'
        feedback: 'Tak byłoby w kuli Pascala, gdzie decyduje nacisk tłoka. W butelce ciśnienie zależy od wysokości słupa wody nad otworem.'
  - question: 'Na tłok kuli Pascala o polu $5\ \text{cm}^2$ naciśnięto siłą $15\ \text{N}$. O ile wzrosło ciśnienie wody w kuli?'
    options:
      - text: '$30\ \text{kPa}$'
        correct: true
      - text: '$3\ \text{Pa}$'
        feedback: 'Pole tłoka trzeba zamienić na metry kwadratowe: $5\ \text{cm}^2 = 0{,}0005\ \text{m}^2$.'
      - text: '$75\ \text{kPa}$'
        feedback: 'Siłę dzielimy przez pole, a nie mnożymy.'
    explanation: '$\Delta p = F : S = 15\ \text{N} : 0{,}0005\ \text{m}^2 = 30\,000\ \text{Pa} = 30\ \text{kPa}$.'
```

## Podsumowanie

- **Kula Pascala** pokazuje prawo Pascala: po naciśnięciu tłoka woda (albo dym) wydostaje się jednakowo ze wszystkich otworków – ciśnienie wzrosło tak samo w całej objętości.
- **Butelka z otworem**: im wyższy słup wody nad otworem, tym większe ciśnienie i tym szybciej woda wypływa.
- **Sonda z manometrem** mierzy ciśnienie w cieczy: rośnie ono proporcjonalnie do głębokości, $p = \rho \cdot g \cdot h$, a na danej głębokości jest jednakowe we wszystkich kierunkach.
- Każdy pokaz opisujemy tak samo: cel, przyrządy i ich rola, przebieg, obserwacje, wniosek.
