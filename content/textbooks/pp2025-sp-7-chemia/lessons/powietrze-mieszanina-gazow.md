---
title: "Powietrze – mieszanina gazów"
requirements: ["IV.5"]
minutes: 45
status: szkic
goals:
  - 'zaplanujesz i opiszesz doświadczenie, które pokazuje, że powietrze jest mieszaniną,'
  - 'podasz skład powietrza: azot, tlen, argon, tlenek węgla(IV), para wodna,'
  - 'opiszesz właściwości powietrza i jego głównych składników,'
  - 'wyjaśnisz, dlaczego powietrze jest mieszaniną, a nie związkiem chemicznym.'
keywords: [powietrze, mieszanina, skład powietrza, azot, tlen, argon, tlenek węgla(IV), para wodna, wata stalowa]
---

## Coś, czego nie widać

Powietrza nie widać i zwykle go nie czujesz. A jednak jest materią: zajmuje miejsce i ma masę. Dmuchnij do balonu – powietrze rozpycha jego ścianki. Litr powietrza waży niewiele, około $1{,}3\ \text{g}$, ale w pokoju jest go kilkadziesiąt kilogramów.

Czy powietrze to jedna substancja, jak woda albo tlen, czy raczej mieszanina kilku substancji? Rozstrzygnie to doświadczenie z kawałkiem waty stalowej – tej samej, której używa się do szorowania garnków.

## Doświadczenie: wata stalowa w cylindrze

**Problem badawczy:** Czy powietrze jest jedną substancją, czy mieszaniną?

**Hipoteza:** Powietrze jest mieszaniną. Jeden z jego składników reaguje z żelazem, a pozostałe nie reagują.

**Potrzebne materiały:** cylinder miarowy $100\ \text{cm}^3$, kłębek waty stalowej (bez detergentu), szeroka miska z wodą (krystalizator), statyw z łapą, drewniane łuczywko, zapałki, szklana płytka, rękawice.

**Przebieg:**

1. Zwilż watę stalową wodą i wciśnij ją na samo dno cylindra, żeby nie wypadła.
2. Odwróć cylinder dnem do góry i wstaw go wylotem do wody w misce. Umocuj w łapie statywu.
3. Zapisz, ile powietrza jest w cylindrze na początku (u nas $100\ \text{cm}^3$).
4. Odczytuj poziom wody codziennie przez tydzień. Przed odczytem przesuń cylinder tak, żeby poziom wody w środku i w misce był taki sam.
5. Na koniec zamknij wylot cylindra pod wodą szklaną płytką, wyjmij go, odwróć i wsuń do środka płonące łuczywko.

```callout
kind: uwaga
title: Bezpieczeństwo
text: 'Wata stalowa łatwo się kruszy, a drobne włókna wbijają się w skórę – pracuj w rękawicach. Rozlaną wodę od razu wytrzyj. Płonące łuczywko trzymaj z dala od twarzy i włosów.'
```

```scene
model: chemia/rdzewienie-zelaza
title: Woda wchodzi w miejsce tlenu
caption: 'Suwak przewija czas doświadczenia. Podziałka liczy objętość powietrza od zamkniętego dna cylindra. Rozmiary i barwy są umowne.'
height: 460
params: { widok: cylinder }
controls:
  - { id: dni, label: Dzień, type: slider, min: 0, max: 7, step: 1, value: 0 }
steps:
  - title: Start
    text: 'Wilgotna wata stalowa jest przy dnie cylindra, nad wodą. W cylindrze jest $100\ \text{cm}^3$ powietrza.'
    state: { dni: 0 }
    focus: wata
  - title: Pierwszy dzień
    text: 'Wata zaczyna rdzewieć, a woda w cylindrze podnosi się. Coś z powietrza znika.'
    state: { dni: 1 }
    focus: poziom
  - title: Trzeci dzień
    text: 'Woda podniosła się już o około $20\ \text{cm}^3$. Wata jest wyraźnie rdzawa.'
    state: { dni: 3 }
  - title: Koniec tygodnia
    text: 'Od kilku dni poziom się nie zmienia. Ubyło $21\ \text{cm}^3$ – około jednej piątej powietrza. Żelazo zużyło cały tlen z cylindra.'
    state: { dni: 7 }
    focus: odczyt
  - title: Twoja kolej
    text: 'Przesuwaj suwak dzień po dniu. W którym dniu zmiana jest największa? Dlaczego później woda prawie się nie podnosi?'
    state: { dni: 0 }
parts:
  - id: wata
    name: Wata stalowa
    text: 'Cienkie włókna żelaza. Wilgotne żelazo reaguje z tlenem z powietrza – rdzewieje.'
  - id: cylinder
    name: Cylinder dnem do góry
    text: 'Zamknięta porcja powietrza. Podziałka pokazuje, ile go zostało.'
  - id: poziom
    name: Poziom wody w cylindrze
    text: 'Woda wchodzi w miejsce tlenu, który zużyło żelazo.'
  - id: krystalizator
    name: Miska z wodą
    text: 'Zamyka cylinder od dołu i dostarcza wody, która wchodzi do środka.'
  - id: odczyt
    name: Odczyt
    text: 'Objętość powietrza w cylindrze i to, ile go ubyło.'
```

**Obserwacje:** Wata stalowa pokryła się rdzą. Woda w cylindrze podniosła się o $21\ \text{cm}^3$, czyli o około jedną piątą objętości powietrza, a potem przestała się podnosić. Wsunięte do pozostałego gazu łuczywko zgasło.

**Wniosek:** Powietrze zawiera około $21\%$ tlenu – składnika, który reaguje z żelazem i podtrzymuje palenie. Pozostałe $79\%$ to inne gazy: nie reagują z żelazem i nie podtrzymują palenia (to głównie azot). Powietrze składa się więc z kilku substancji o różnych właściwościach – jest **mieszaniną**.

```callout
kind: wskazowka
title: Co, jeśli wynik wyjdzie inaczej?
text: 'Jeśli woda podniosła się mniej niż o jedną piątą, wata mogła nie zużyć całego tlenu (za mało waty, za krótki czas) albo wylot cylindra nie był cały czas pod wodą i wpadło powietrze. Jeśli więcej – zwykle winny jest odczyt przy różnych poziomach wody w cylindrze i w misce albo duża zmiana temperatury w pokoju. Wtedy powtórz pomiar.'
```

## Inne ślady mieszaniny

Doświadczenie z watą to nie jedyny dowód. Każda z tych obserwacji pokazuje, że w powietrzu jest kilka różnych substancji:

- **Para wodna.** Szklanka zimnego napoju wyjęta z lodówki szybko zaparowuje. Para wodna z powietrza skrapla się na zimnym szkle.
- **Tlenek węgla(IV).** Woda wapienna zostawiona na powietrzu powoli mętnieje. Gdy przepuścisz przez nią powietrze wydychane, zmętnieje w kilka sekund – w wydychanym powietrzu tlenku węgla(IV) jest dużo więcej.
- **Zmienny skład.** W suchy, mroźny dzień pary wodnej jest mało, a w łazience po kąpieli – dużo. Skład związku chemicznego nigdy się tak nie zmienia.
- **Rozdzielanie metodą fizyczną.** W przemyśle powietrze skrapla się, a potem destyluje. Ciekły azot wrze w $-196\ ^\circ\text{C}$, argon w $-186\ ^\circ\text{C}$, a tlen w $-183\ ^\circ\text{C}$ – dlatego odparowują po kolei.

## Skład powietrza

```scene
model: chemia/powloki-elektronowe
title: Suche powietrze w drobinach
caption: 'Każda drobina na rysunku to jedna cząsteczka albo jeden atom (argon). Udział gazu w objętości powietrza odpowiada udziałowi liczby drobin. Rozmiary i odstępy są umowne.'
height: 470
params: { widok: powietrze }
controls:
  - id: probka
    label: Wielkość próbki
    type: choice
    value: 100
    options: [{ value: 100, label: 100 drobin }, { value: 10000, label: 10 000 drobin }]
steps:
  - title: Sto drobin powietrza
    text: 'Wyobraź sobie, że z suchego powietrza wybierasz **100 drobin**. Są dokładnie wymieszane – to mieszanina jednorodna.'
    state: { probka: 100 }
  - title: Azot
    text: '**78 na 100** drobin to cząsteczki azotu $\text{N}_2$ (niebieskie pary).'
    state: { probka: 100 }
    focus: azot
  - title: Tlen
    text: '**21 na 100** drobin to cząsteczki tlenu $\text{O}_2$ (czerwone pary) – około jedna piąta, tak jak w doświadczeniu z watą.'
    state: { probka: 100 }
    focus: tlen
  - title: Argon
    text: 'Została jedna drobina: pojedynczy atom **argonu**, gazu szlachetnego.'
    state: { probka: 100 }
    focus: argon
  - title: Tlenek węgla(IV)
    text: 'Dopiero w próbce **10 000** drobin pojawiają się **4** cząsteczki $\text{CO}_2$ (w kółkach). To tylko $0{,}04\%$ – ale bez nich rośliny nie mogłyby prowadzić fotosyntezy.'
    state: { probka: 10000 }
    focus: dwutlenek-wegla
parts:
  - id: probka
    name: Próbka powietrza
    text: 'Drobiny suchego powietrza – bez pary wodnej, której ilość zmienia się z pogodą.'
  - id: azot
    name: Azot
    text: 'Cząsteczki $\text{N}_2$, ok. $78\%$ objętości suchego powietrza.'
  - id: tlen
    name: Tlen
    text: 'Cząsteczki $\text{O}_2$, ok. $21\%$. Podtrzymuje palenie i oddychanie.'
  - id: argon
    name: Argon
    text: 'Gaz szlachetny – pojedyncze atomy. Ok. $0{,}93\%$ powietrza.'
  - id: dwutlenek-wegla
    name: Tlenek węgla(IV)
    text: 'Ok. $0{,}04\%$. Jego ilość rośnie przez spalanie paliw.'
  - id: udzialy
    name: Udziały
    text: 'Procent objętości i liczba drobin każdego gazu w wybranej próbce.'
```

| Składnik | Wzór | Udział w objętości suchego powietrza |
|---|---|---|
| azot | $\text{N}_2$ | ok. $78\%$ |
| tlen | $\text{O}_2$ | ok. $21\%$ |
| argon | $\text{Ar}$ | ok. $0{,}93\%$ |
| tlenek węgla(IV) | $\text{CO}_2$ | ok. $0{,}04\%$ |
| inne gazy szlachetne: neon, hel, krypton, ksenon | $\text{Ne}$, $\text{He}$, $\text{Kr}$, $\text{Xe}$ | śladowe ilości |

Do tego dochodzi **para wodna** – od ułamka procenta w mroźny dzień do kilku procent w ciepły i wilgotny – oraz pyły. Ich ilość zależy od miejsca i pogody.

## Właściwości powietrza i jego składników

Powietrze jest bezbarwną, bezwonną mieszaniną gazów. Jego gęstość w temperaturze $0\ ^\circ\text{C}$ wynosi około $1{,}29\ \frac{\text{g}}{\text{dm}^3}$. Słabo rozpuszcza się w wodzie, ale to wystarcza rybom do oddychania. Każdy składnik zachowuje w powietrzu swoje właściwości – to cecha mieszaniny.

| Składnik | Właściwości | Do czego jest potrzebny lub używany |
|---|---|---|
| **azot** | bezbarwny, bezwonny gaz; nie pali się i nie podtrzymuje palenia; mało aktywny chemicznie | do produkcji amoniaku i nawozów; w opakowaniach żywności (chroni przed psuciem); ciekły azot do szybkiego zamrażania |
| **tlen** | bezbarwny, bezwonny gaz; podtrzymuje palenie; słabo rozpuszcza się w wodzie | do oddychania organizmów; w medycynie; do spawania i cięcia metali |
| **argon** | bezbarwny gaz szlachetny; prawie z niczym nie reaguje | jako osłona przy spawaniu; w żarówkach i oknach z podwójną szybą |
| **tlenek węgla(IV)** | bezbarwny, bezwonny gaz; nie podtrzymuje palenia; mętni wodę wapienną | do fotosyntezy roślin; w gaśnicach; do gazowania napojów |
| **para wodna** | gaz powstający przy parowaniu wody | tworzy chmury, mgłę, rosę i opady |

```callout
kind: zapamietaj
title: Dlaczego powietrze to mieszanina, a nie związek?
text: 'Powietrze można rozdzielić na składniki metodą fizyczną (skraplanie i destylacja). Jego skład nie jest stały – zmienia się ilość pary wodnej i tlenku węgla(IV). Każdy składnik zachowuje swoje właściwości: tlen nadal podtrzymuje palenie, a azot – nie. Związek chemiczny ma stały skład i nowe właściwości, więc powietrze nim nie jest.'
```

## Ćwiczenia

```reveal
title: Zadanie 1 – ile tlenu w pokoju?
prompt: 'Pokój ma $50\ \text{m}^3$ powietrza. Ile metrów sześciennych tlenu jest w tym powietrzu? Przyjmij, że tlen stanowi $21\%$ objętości powietrza.'
hint: 'Oblicz $21\%$ z $50\ \text{m}^3$.'
idea: 'Procent to setna część: $21\%$ to $0{,}21$ całości.'
steps:
  - eq: 'V_{\text{tlenu}} = 0{,}21 \cdot 50\ \text{m}^3'
  - eq: 'V_{\text{tlenu}} = 10{,}5\ \text{m}^3'
final: 'V_{\text{tlenu}} = 10{,}5\ \text{m}^3'
```

```reveal
title: Zadanie 2 – co zgasiło łuczywko?
prompt: 'Po tygodniu doświadczenia z watą stalową Antek wsunął płonące łuczywko do gazu, który został w cylindrze. Łuczywko zgasło. Jaki gaz był głównie w cylindrze i dlaczego łuczywko zgasło?'
hint: 'Którego składnika powietrza zabrakło i jaką rolę odgrywa on przy paleniu się drewna?'
answer: 'W cylindrze został głównie **azot** (z niewielką ilością argonu). Tlen, który podtrzymuje palenie, przereagował z żelazem waty stalowej. Bez tlenu drewno nie może się palić, a azot palenia nie podtrzymuje – dlatego łuczywko zgasło.'
```

## Sprawdź się

```quiz
title: Powietrze
questions:
  - question: 'Którego gazu jest w powietrzu najwięcej?'
    options:
      - text: 'azotu'
        correct: true
      - text: 'tlenu'
        feedback: 'Tlen to ok. $21\%$ powietrza. Azotu jest prawie cztery razy więcej – ok. $78\%$.'
      - text: 'tlenku węgla(IV)'
        feedback: 'Tlenek węgla(IV) to tylko ok. $0{,}04\%$ powietrza.'
      - text: 'argonu'
        feedback: 'Argon to niecały $1\%$ powietrza.'
  - question: 'W doświadczeniu z watą stalową woda w cylindrze podniosła się o około jedną piątą. O czym to świadczy?'
    options:
      - text: 'Żelazo zużyło jeden ze składników powietrza – tlen, którego jest ok. $21\%$.'
        correct: true
      - text: 'Woda rozpuściła jedną piątą powietrza.'
        feedback: 'Powietrze słabo rozpuszcza się w wodzie. Poziom rośnie, bo tlen przereagował z żelazem.'
      - text: 'Powietrze zamieniło się w wodę.'
        feedback: 'Powietrze nie zmienia się w wodę. Woda z miski weszła w miejsce zużytego tlenu.'
      - text: 'Cylinder był nieszczelny.'
        feedback: 'Przy nieszczelnym cylindrze do środka wpadałoby powietrze, a woda opadałaby. Stały wynik po kilku dniach świadczy o zużyciu tlenu.'
  - question: 'Które zdanie potwierdza, że powietrze jest mieszaniną?'
    options:
      - text: 'Ilość pary wodnej w powietrzu zmienia się z pogodą.'
        correct: true
      - text: 'Powietrze jest bezbarwne.'
        feedback: 'Wiele czystych substancji też jest bezbarwnych, np. tlen albo woda.'
      - text: 'Powietrze ma masę.'
        feedback: 'Masę ma każda substancja i każda mieszanina. To nie odróżnia jednej od drugiej.'
      - text: 'Powietrze jest gazem.'
        feedback: 'Gazem może być także czysta substancja, np. tlen.'
  - question: 'Który składnik powietrza podtrzymuje palenie?'
    options:
      - text: 'tlen'
        correct: true
      - text: 'azot'
        feedback: 'Azot nie podtrzymuje palenia – w doświadczeniu z watą łuczywko w nim zgasło.'
      - text: 'argon'
        feedback: 'Argon jest gazem szlachetnym i nie bierze udziału w spalaniu.'
      - text: 'tlenek węgla(IV)'
        feedback: 'Tlenek węgla(IV) gasi płomień – dlatego jest w gaśnicach.'
  - question: 'Dlaczego szklanka zimnego napoju wyjęta z lodówki zaparowuje?'
    options:
      - text: 'Para wodna z powietrza skrapla się na zimnym szkle.'
        correct: true
      - text: 'Napój przesiąka przez szkło.'
        feedback: 'Szkło nie przepuszcza cieczy. Krople pochodzą z powietrza wokół szklanki.'
      - text: 'Tlen z powietrza zamienia się w wodę.'
        feedback: 'To nie reakcja chemiczna. Para wodna, która już jest w powietrzu, skrapla się na zimnej powierzchni.'
```

## Podsumowanie

- Powietrze jest **mieszaniną** gazów: ok. $78\%$ azotu, ok. $21\%$ tlenu, ok. $0{,}93\%$ argonu, ok. $0{,}04\%$ tlenku węgla(IV), śladowe ilości innych gazów szlachetnych oraz zmienna ilość pary wodnej.
- Wilgotna wata stalowa zużywa tlen z zamkniętej porcji powietrza – woda wchodzi w jego miejsce i podnosi się o około jedną piątą. Pozostały gaz (głównie azot) gasi łuczywko.
- O tym, że powietrze jest mieszaniną, świadczą: zmienny skład, rozdzielanie metodą fizyczną i to, że składniki zachowują swoje właściwości.
- Powietrze jest bezbarwne i bezwonne. Tlen podtrzymuje palenie i oddychanie, azot jest mało aktywny, tlenek węgla(IV) jest potrzebny roślinom do fotosyntezy.
