---
title: "Projekt: mierzymy i rysujemy plan pomieszczenia w skali"
requirements: ["kl4-6.p1.3", "kl4-6.2.1", "kl4-6.2.11", "kl4-6.2.14"]
minutes: 45
status: szkic
goals:
  - 'wykonasz w zespole dokładne pomiary wybranego pomieszczenia lub boiska z dokładnością do 1 mm,'
  - 'wykorzystasz proste aplikacje pomiarowe i kalkulator/arkusz do przeliczeń, krytycznie oceniając ich dokładność,'
  - 'dobierzesz wygodną skalę dopasowaną do formatu kartki A4 (np. 1 : 25, 1 : 50 lub 1 : 200),'
  - 'wykonasz czytelny plan w skali z legendą i opisem lub prosty model przestrzenny pomieszczenia.'
keywords: [projekt, plan pokoju, skala, pomiar do 1 mm, aplikacje pomiarowe, kartka A4, legenda planu, model przestrzenny]
---

## Zaprojektuj pokój albo boisko jak prawdziwy architekt!

Planujesz przemeblowanie pokoju i zastanawiasz się, czy szersze biurko nie zablokuje otwierania drzwi? A może Wasza grupa chce przygotować dokładny plan sali matematycznej, szkolnego boiska albo ogródka? Architekci nie przesuwają ciężkich szaf „na próbę” – najpierw robią **dokładne pomiary** i rysują **plan w skali** (albo budują model 3D)!

W tym projekcie zespołowym przejdziecie całą drogę od prawdziwej miarki i smartfona po profesjonalny plan techniczny na kartce A4 lub w darmowej aplikacji projektowej.

## Pięć etapów projektu architektonicznego

```steps
title: Jak stworzyć dokładny plan pomieszczenia lub boiska?
steps:
  - icon: '✏️'
    title: 'Etap 1: Szkic odręczny („mapa do zapisu pomiarów”)'
    text: 'Zanim weźmiecie do ręki miarkę, narysujcie na brudno kształt pomieszczenia z góry. Zaznaczcie wszystkie ściany, okna, drzwi (wraz z łukiem pokazującym, w którą stronę się otwierają!) oraz główne meble lub linie boiska.'
  - icon: '📏'
    title: 'Etap 2: Pomiary z dokładnością do 1 mm'
    text: 'Zmierzcie ściany taśmą mierniczą (miarką zwijaną), a mniejsze detale – linijką. Zapisujcie wyniki bezpośrednio na szkicu w jednej, spójnej jednostce (najlepiej w centymetrach z dokładnością do $0{,}1\ \text{cm}$, czyli $1\ \text{mm}$, np. $124{,}5\ \text{cm}$ albo $1245\ \text{mm}$). Pamiętajcie, aby zawsze przykładać **kreskę $0$**, a nie plastikowy brzeg linijki!'
  - icon: '📱'
    title: 'Etap 3: Wsparcie prostych aplikacji cyfrowych i kontrola błędu'
    text: 'Sprawdźcie wybrane wymiary za pomocą prostej aplikacji pomiarowej w telefonie (np. Miarka AR) oraz użyjcie arkusza kalkulacyjnego lub przelicznika jednostek, aby szybko podzielić całą tabelę wymiarów przez wybraną skalę. **Ważne:** porównajcie wynik z aplikacji z wynikiem z taśmy mierniczej!'
  - icon: '📐'
    title: 'Etap 4: Dobór wygodnej skali do kartki A4 (210 mm × 297 mm)'
    text: 'Sprawdźcie, czy narysowany plan zmieści się na kartce z wygodnym marginesem ($2$–$3\ \text{cm}$ na tytuł i legendę). Dla typowego pokoju ($4\ \text{m} \times 3{,}5\ \text{m}$) świetnie działa skala **$1 : 25$** (albo $1 : 20$ na większej kartce), dla klasy szkolnej ($8\ \text{m} \times 6\ \text{m}$) idealna jest skala **$1 : 50$**, a dla boiska ($40\ \text{m} \times 20\ \text{m}$) – skala **$1 : 200$**!'
  - icon: '🎨'
    title: 'Etap 5: Czystopis z dokładnością do 1 mm (lub model 3D)'
    text: 'Narysujcie plan ostrym ołówkiem za pomocą linijki i ekierki (kąty proste!) albo stwórzcie model przestrzenny z tektury / w aplikacji 2D–3D. Obowiązkowo dopiszcie **tytuł, skalę liczbową i mianowaną oraz czytelną legendę** symboli.'
done: Mamy instrukcję architekta – zobaczmy przykładową tabelę przeliczeń!
```

```callout
kind: uwaga
title: Jak mądrze korzystać z aplikacji pomiarowych w telefonie?
text: 'Aplikacje typu Miarka (korzystające z aparatu i rzeczywistości rozszerzonej AR) są świetne do szybkiego **oszacowania** wysokości ściany albo długości korytarza, gdy nie masz pod ręką pięciometrowej taśmy. Pamiętaj jednak, że przy słabym świetle lub gładkiej białej ścianie aplikacja potrafi pomylić się o **$2$–$5\ \text{cm}$**! Dlatego krytyczne wymiary (np. czy szafa zmieści się we wnęce) zawsze weryfikuj tradycyjną miarką z dokładnością do $1\ \text{mm}$!'
```

## Wzorcowa tabela pomiarów: pokój Mai (skala 1 : 25)

Maja zmierzyła swój pokój o wymiarach **$4\ \text{m}\ 25\ \text{cm} \times 3\ \text{m}\ 50\ \text{cm}$**. Chce narysować jego plan na kartce A4 ($21\ \text{cm} \times 29{,}7\ \text{cm}$).
```scene
model: matematyka/zegar-i-podroz
title: Pokój Mai na kartce A4
caption: Wymiar pokoju dzielimy przez drugą liczbę skali. Przerywana kreska to szerokość kartki A4 (21 cm) – od razu widać, czy rysunek się zmieści.
height: 440
params: { tryb: mapa, kierunek: teren, tlo: plan, kartka: 21, od: '', do: '' }
controls:
  - id: k
    label: Skala
    type: choice
    value: 25
    options: [{ value: 20, label: '1 : 20' }, { value: 25, label: '1 : 25' }, { value: 50, label: '1 : 50' }]
steps:
  - title: 'Skala 1 : 20 – za duży'
    text: 'Długość pokoju to $425\text{ cm}$. W skali $1 : 20$: $425 : 20 = 21{,}25\text{ cm}$ – więcej niż szerokość kartki A4 ($21\text{ cm}$).'
    state: { k: 20, teren: 4.25, cm: 21.25, obiekt: długość pokoju }
  - title: 'Skala 1 : 25 – w sam raz'
    text: 'W skali $1 : 25$ jeden centymetr to $25\text{ cm}$ pokoju: $425 : 25 = 17\text{ cm}$. Zostaje miejsce na marginesy.'
    focus: wynik
    state: { k: 25, teren: 4.25, cm: 17, obiekt: długość pokoju }
  - title: Szerokość pokoju
    text: '$350 : 25 = 14\text{ cm}$. Cały plan ma $17\text{ cm} \times 14\text{ cm}$.'
    focus: linijka
    state: { k: 25, teren: 3.5, cm: 14, obiekt: szerokość pokoju }
  - title: Biurko z dokładnością do 1 mm
    text: 'Biurko ma $120\text{ cm}$: $120 : 25 = 4{,}8\text{ cm} = 48\text{ mm}$. Łóżko $200\text{ cm}$ to $200 : 25 = 8\text{ cm}$.'
    focus: linijka
    state: { k: 25, teren: 1.2, cm: 4.8, obiekt: biurko }
  - title: 'Skala 1 : 50 – mały rysunek'
    text: 'W skali $1 : 50$ pokój ma tylko $425 : 50 = 8{,}5\text{ cm}$ długości. Zmieści się, ale meble będą drobne.'
    focus: odcinek
    state: { k: 50, teren: 4.25, cm: 8.5, obiekt: długość pokoju }
  - title: Twoja kolej
    text: 'Szafa ma $55\text{ cm}$ głębokości, w skali $1 : 25$ to $55 : 25 = 2{,}2\text{ cm}$. Przewidź, ile wyjdzie w skali $1 : 50$, i przełącz skalę.'
    state: { k: 25, teren: 0.55, cm: 2.2, obiekt: szafa }
parts:
  - id: odcinek
    name: Odcinek na rysunku
    text: 'Ta sama odległość: na rysunku krótka, w terenie (albo w pokoju) – $k$ razy dłuższa.'
  - id: linijka
    name: Linijka
    text: 'Mierzy długość na mapie lub planie w centymetrach (i milimetrach).'
  - id: skala
    name: 'Skala 1 : k'
    text: '$1\text{ cm}$ na rysunku odpowiada $k\text{ cm}$ w rzeczywistości.'
  - id: zera
    name: Odcinanie zer
    text: 'Na metry przecinek idzie o $2$ miejsca w lewo ($1\text{ m} = 100\text{ cm}$), na kilometry – o $5$ miejsc ($1\text{ km} = 100\,000\text{ cm}$). Zera po przecinku odpadają.'
  - id: wynik
    name: Wynik
    text: 'Z rysunku w teren **mnożymy**, z terenu na rysunek **dzielimy**.'
  - id: kartka
    name: Brzeg kartki
    text: 'Szerokość kartki A4 to $21\text{ cm}$. Rysunek dłuższy niż kartka się nie zmieści.'
```

- W skali $1 : 20$ długość pokoju wynosiłaby $425 : 20 = 21{,}25\ \text{cm}$ – na szerokość kartki A4 już by się nie zmieściła, a wzdłuż zostałoby mało miejsca na legendę!
- W skali **$1 : 25$** ($1\ \text{cm}$ na planie to $25\ \text{cm}$ w rzeczywistości) dzielenie przez $25$ jest błyskawiczne (można pomnożyć przez $4$ i odciąć dwa zera!), a plan ma idealne rozmiary **$17\ \text{cm} \times 14\ \text{cm}$**!

| Element pokoju | Wymiar rzeczywisty | Przeliczenie (dzielimy przez $25$) | Wymiar na planie (w $\text{cm}$ i $\text{mm}$) |
|---|---:|---|---:|
| Długość pokoju | $425\ \text{cm}$ ($4{,}25\ \text{m}$) | $425 : 25$ | **$17{,}0\ \text{cm}$ ($170\ \text{mm}$)** |
| Szerokość pokoju | $350\ \text{cm}$ ($3{,}50\ \text{m}$) | $350 : 25$ | **$14{,}0\ \text{cm}$ ($140\ \text{mm}$)** |
| Łóżko | $200\ \text{cm} \times 90\ \text{cm}$ | $200 : 25$ oraz $90 : 25$ | **$8{,}0\ \text{cm} \times 3{,}6\ \text{cm}$ ($80\ \text{mm} \times 36\ \text{mm}$)** |
| Biurko | $120\ \text{cm} \times 60\ \text{cm}$ | $120 : 25$ oraz $60 : 25$ | **$4{,}8\ \text{cm} \times 2{,}4\ \text{cm}$ ($48\ \text{mm} \times 24\ \text{mm}$)** |
| Szafa | $100\ \text{cm} \times 55\ \text{cm}$ | $100 : 25$ oraz $55 : 25$ | **$4{,}0\ \text{cm} \times 2{,}2\ \text{cm}$ ($40\ \text{mm} \times 22\ \text{mm}$)** |
| Skrzydło drzwi | $80\ \text{cm}$ | $80 : 25$ | **$3{,}2\ \text{cm}$ ($32\ \text{mm}$)** |

```callout
kind: wskazowka
title: Trik z kartką w kratkę i przeliczaniem w arkuszu
text: |-
  Na zwykłej szkolnej kartce w kratkę jedna kratka ma bok dokładnie **$5\ \text{mm}$ ($0{,}5\ \text{cm}$)**, a dwie kratki to **$1\ \text{cm}$**.
  - W skali **$1 : 50$** dwie kratki ($1\ \text{cm}$) odpowiadają $50\ \text{cm}$, więc **jedna kratka to równe $25\ \text{cm}$**!
  - Jeśli wpiszesz wszystkie pomiary do kolumny `B` w arkuszu kalkulacyjnym i w kolumnie `C` użyjesz wzoru `=B2/25` (dla skali $1 : 25$), arkusz przeliczy kilkanaście mebli w ułamku sekundy – a w razie zmiany skali na $1 : 50$ wystarczy zmienić jedną liczbę!
```

## Przećwicz wyzwania projektowe

```order
task: 'Ułóż etapy wykonania planu pomieszczenia w skali we właściwej kolejności.'
items:
  - 'Wykonanie odręcznego szkicu pomieszczenia z zaznaczeniem ścian, okien i drzwi'
  - 'Zmierzenie ścian i mebli z dokładnością do 1 mm oraz weryfikacja pomiarów'
  - 'Dobór wygodnej skali dopasowanej do rozmiaru kartki (z miejscem na marginesy)'
  - 'Przeliczenie wszystkich wymiarów na centymetry i milimetry w wybranej skali'
  - 'Wykonanie czystopisu planu (lub modelu) z legendą i opisem skali'
```

```reveal
title: Zadanie projektowe 1 – wybór skali dla sali matematycznej
prompt: 'Sala matematyczna ma wymiary $9\ \text{m} \times 6{,}5\ \text{m}$. Zespół chce narysować jej plan na kartce A4 ($21\ \text{cm} \times 29{,}7\ \text{cm}$) z marginesem co najmniej $2\ \text{cm}$ z każdej strony. Sprawdź, które z trzech skal zmieszczą się wygodnie na kartce: a) $1 : 20$, b) $1 : 50$, c) $1 : 100$. Którą skalę warto wybrać i dlaczego?'
hint: 'Policz długość i szerokość rysunku w każdej ze skal. Pamiętaj, że po odjęciu marginesów po $2\ \text{cm}$ z obu stron na rysunek zostaje ok. $17\ \text{cm} \times 25{,}7\ \text{cm}$.'
intro: 'Po odjęciu marginesów po $2\ \text{cm}$ z obu stron na rysunek na kartce A4 zostaje około $17\ \text{cm} \times 25{,}7\ \text{cm}$.'
idea: 'Skala $1 : 50$ znaczy: $1\ \text{cm}$ na planie to $50\ \text{cm}$ w rzeczywistości. Wymiar na planie dostajemy, dzieląc rzeczywisty wymiar przez to, ile metrów oznacza $1\ \text{cm}$ planu. Plan mieści się, gdy oba jego wymiary są mniejsze od miejsca na kartce.'
parts:
  - label: 'a) Skala $1 : 20$'
    idea: '$1\ \text{cm}$ na planie to $20\ \text{cm} = 0{,}2\ \text{m}$, więc wymiary w metrach dzielimy przez $0{,}2$.'
    steps:
      - eq: '9 : 0{,}2 = 45\ \text{cm}'
        op: 'Tak samo szerokość sali'
        why: 'Dzielenie przez $0{,}2$ pyta, ile odcinków po $0{,}2\ \text{m}$ mieści się w sali – w każdym metrze jest ich $5$, więc to to samo co mnożenie przez $5$.'
      - eq: '6{,}5 : 0{,}2 = 32{,}5\ \text{cm}'
        note: 'Już długość $45\ \text{cm}$ wykracza daleko poza kartkę A4.'
    final: '\text{plan } 45\ \text{cm} \times 32{,}5\ \text{cm} \to \text{za duży}'
  - label: 'b) Skala $1 : 50$'
    idea: '$1\ \text{cm}$ na planie to $50\ \text{cm} = 0{,}5\ \text{m}$, więc wymiary dzielimy przez $0{,}5$.'
    steps:
      - eq: '9 : 0{,}5 = 18\ \text{cm}'
        op: 'Tak samo szerokość sali'
        why: 'Dzielenie przez $0{,}5$ to mnożenie przez $2$ – w każdym metrze mieszczą się dwa odcinki po pół metra.'
      - eq: '6{,}5 : 0{,}5 = 13\ \text{cm}'
        note: 'Plan mieści się poziomo na kartce A4 ($18\ \text{cm} < 25{,}7\ \text{cm}$ oraz $13\ \text{cm} < 17\ \text{cm}$), a ławki będą dobrze widoczne.'
    final: '\text{plan } 18\ \text{cm} \times 13\ \text{cm} \to \text{mieści się}'
  - label: 'c) Skala $1 : 100$'
    idea: '$1\ \text{cm}$ na planie to $100\ \text{cm} = 1\ \text{m}$, więc każdy metr sali to $1\ \text{cm}$ na planie.'
    steps:
      - eq: '9\ \text{m} \to 9\ \text{cm}, \qquad 6{,}5\ \text{m} \to 6{,}5\ \text{cm}'
        note: 'Plan zmieści się na kartce, ale będzie dość mały (krzesło o szerokości $40\ \text{cm}$ miałoby tylko $4\ \text{mm}$!).'
    final: '\text{plan } 9\ \text{cm} \times 6{,}5\ \text{cm} \to \text{mieści się, ale mały}'
result: '**Rekomendacja:** Najlepsza jest skala **$1 : 50$**, bo plan ($18\ \text{cm} \times 13\ \text{cm}$) wygodnie mieści się na kartce A4 i pozostaje czytelny.'
```

```reveal
title: Zadanie projektowe 2 – test dokładności aplikacji pomiarowej
prompt: 'Antek zmierzył długość ściany w pokoju aplikacją Miarka AR w telefonie i otrzymał wynik $3{,}84\ \text{m}$. Następnie sprawdził tę samą ścianę stalową taśmą mierniczą i odczytał dokładnie $3\ \text{m}\ 80\ \text{cm}\ 5\ \text{mm}$. O ile milimetrów (i centymetrów) pomyliła się aplikacja w telefonie?'
hint: 'Zamień oba pomiary na milimetry ($1\ \text{m} = 1000\ \text{mm}$, $1\ \text{cm} = 10\ \text{mm}$) i oblicz różnicę.'
idea: 'Dwa pomiary odejmujemy dopiero w tej samej jednostce – najwygodniej w najmniejszej, w milimetrach: $1\ \text{m} = 1000\ \text{mm}$, $1\ \text{cm} = 10\ \text{mm}$.'
steps:
  - text: 'Pomiar z aplikacji – metry mnożymy przez $1000$:'
    eq: '3{,}84\ \text{m} = 3840\ \text{mm}'
    op: 'Zamieniamy na milimetry pomiar z taśmy'
    why: 'Każdą część zamieniamy osobno: $3\ \text{m} = 3000\ \text{mm}$, $80\ \text{cm} = 800\ \text{mm}$ (bo w każdym centymetrze jest $10\ \text{mm}$), i dokładamy $5\ \text{mm}$.'
  - eq: '3000\ \text{mm} + 800\ \text{mm} + 5\ \text{mm} = 3805\ \text{mm}'
    op: 'Odejmujemy mniejszy pomiar od większego'
  - eq: '3840\ \text{mm} - 3805\ \text{mm} = 35\ \text{mm}'
    op: 'Zamieniamy na centymetry – dzielimy przez $10$'
    why: '$1\ \text{cm} = 10\ \text{mm}$, więc centymetrów jest $10$ razy mniej niż milimetrów – przecinek przesuwa się o jedno miejsce w lewo.'
final: '35\ \text{mm} = 3{,}5\ \text{cm}'
result: 'Aplikacja pomyliła się o **$35\ \text{mm}$** (czyli **$3{,}5\ \text{cm}$**) – to świetny dowód, dlaczego przed zamówieniem mebla na wymiar trzeba sięgnąć po tradycyjną miarkę!'
```

```reveal
title: Zadanie projektowe 3 – czy nowe biurko zmieści się między łóżkiem a oknem?
prompt: 'Na dokładnie narysowanym planie pokoju w skali $1 : 50$ wolny odcinek przy ścianie między łóżkiem a regałem zmierzony linijką wynosi dokładnie $27\ \text{mm}$. Czy w to miejsce zmieści się nowe biurko o długości $1{,}4\ \text{m}$? Uzasadnij rachunkiem.'
hint: 'Zamień $27\ \text{mm}$ na $2{,}7\ \text{cm}$ (albo pomnóż wprost $27\ \text{mm} \cdot 50$) i porównaj z $1{,}4\ \text{m} = 140\ \text{cm}$.'
idea: 'Skala $1 : 50$ znaczy, że w rzeczywistości każdy odcinek jest $50$ razy dłuższy niż na planie. Przeliczamy wolny odcinek, zamieniamy go na metry i porównujemy z długością biurka.'
steps:
  - eq: '27\ \text{mm} \cdot 50 = 1350\ \text{mm}'
    op: 'Zamieniamy na centymetry – dzielimy przez $10$'
    why: 'W $1\ \text{cm}$ mieści się $10\ \text{mm}$, więc centymetrów jest $10$ razy mniej.'
  - eq: '1350\ \text{mm} = 135\ \text{cm}'
    op: 'Zamieniamy na metry – dzielimy przez $100$'
    why: 'Długość biurka podano w metrach, a porównywać można tylko w tej samej jednostce.'
  - eq: '135\ \text{cm} = 1{,}35\ \text{m}'
    op: 'Porównujemy z długością biurka $1{,}40\ \text{m}$'
    why: 'Biurko zmieści się tylko wtedy, gdy wolne miejsce jest co najmniej tak długie jak ono.'
  - eq: '1{,}35\ \text{m} < 1{,}40\ \text{m}'
    note: 'Zabraknie dokładnie $1{,}40 - 1{,}35 = 0{,}05\ \text{m}$, czyli $5\ \text{cm}$!'
final: '\text{biurko się nie zmieści – brakuje } 5\ \text{cm}'
result: '**Odpowiedź:** Biurko o długości $1{,}4\ \text{m}$ **nie zmieści się** w tym miejscu (zabraknie **$5\ \text{cm}$**) – warto wybrać model $120\ \text{cm}$ albo zmienić ustawienie łóżka.'
```

## Sprawdź się przed oddaniem projektu

```quiz
title: Kontrola jakości planu w skali
questions:
  - question: 'Biurko ma w rzeczywistości długość $125\ \text{cm}$. Jaką długość w milimetrach powinno mieć na planie w skali $1 : 25$?'
    options:
      - text: '$50\ \text{mm}$ ($5\ \text{cm}$)'
        correct: true
      - text: '$5\ \text{mm}$'
        feedback: '$125\ \text{cm} : 25 = 5\ \text{cm}$, a $5\ \text{cm}$ to $50\ \text{mm}$ (nie $5\ \text{mm}$!).'
      - text: '$25\ \text{mm}$'
        feedback: 'Podziel $125$ przez $25$: ile dwudziestek piątek mieści się w $125$?'
      - text: '$62{,}5\ \text{mm}$'
        feedback: '$62{,}5\ \text{mm}$ byłoby w skali $1 : 20$, tutaj mamy skalę $1 : 25$.'
    explanation: |
      Dzielimy rzeczywistą długość biurka przez $25$:

      $$
      125\ \text{cm} : 25 = 5\ \text{cm}
      $$

      Zamieniamy centymetry na milimetry ($1\ \text{cm} = 10\ \text{mm}$):

      $$
      5\ \text{cm} = 50\ \text{mm}
      $$
  - question: 'Która skala jest NAJWYGODNIEJSZA do narysowania planu szkolnego boiska o wymiarach $40\ \text{m} \times 20\ \text{m}$ na kartce A4 ($21\ \text{cm} \times 29{,}7\ \text{cm}$)?'
    options:
      - text: '$1 : 200$'
        correct: true
      - text: '$1 : 20$'
        feedback: 'W skali $1 : 20$ rysunek miałby aż $200\ \text{cm} \times 100\ \text{cm}$ – wielkości wielkiego stołu!'
      - text: '$1 : 50$'
        feedback: 'W skali $1 : 50$ rysunek miałby $80\ \text{cm} \times 40\ \text{cm}$ – nie zmieści się na kartce A4!'
      - text: '$1 : 10\,000$'
        feedback: 'W skali $1 : 10\,000$ boisko byłoby maleńkim prostokącikiem $4\ \text{mm} \times 2\ \text{mm}$ – nic nie byłoby widać!'
    explanation: |
      W skali $1 : 200$ odcinek $1\ \text{cm}$ na planie odpowiada $2\ \text{m}$ w terenie. Dzielimy oba wymiary boiska przez $2$:

      $$
      40 : 2 = 20\ \text{cm}
      $$

      $$
      20 : 2 = 10\ \text{cm}
      $$

      Prostokąt $20\ \text{cm} \times 10\ \text{cm}$ idealnie zmieści się na kartce A4!
  - question: 'Na kartce w kratkę (kratka ma bok $5\ \text{mm}$) rysujesz plan pokoju w skali $1 : 50$. Ile kratek odpowiada ścianie długości $3\ \text{m}$?'
    options:
      - text: '$12$ kratek'
        correct: true
      - text: '$6$ kratek'
        feedback: '$6\ \text{cm}$ to długość w centymetrach, a w każdym centymetrze mieszczą się $2$ kratki ($6 \cdot 2 = 12$ kratek)!'
      - text: '$3$ kratki'
        feedback: 'Jedna kratka ($0{,}5\ \text{cm}$) w skali $1 : 50$ to $25\ \text{cm}$, więc na $1\ \text{m}$ wypadają $4$ kratki, a na $3\ \text{m}$ aż $12$ kratek.'
      - text: '$15$ kratek'
        feedback: 'Sprawdź: $300\ \text{cm} : 50 = 6\ \text{cm}$, a $6\ \text{cm} = 12$ kratek po $0{,}5\ \text{cm}$.'
    explanation: |
      Najpierw przeliczamy długość ściany ($3\ \text{m} = 300\ \text{cm}$) na plan w skali $1 : 50$:

      $$
      300\ \text{cm} : 50 = 6\ \text{cm}
      $$

      W każdym centymetrze mieszczą się $2$ kratki po $0{,}5\ \text{cm}$:

      $$
      6 : 0{,}5 = 12\ \text{kratek}
      $$
  - question: 'Co powinien zawierać rzetelny plan pomieszczenia oddawany w projekcie? Zaznacz WSZYSTKIE właściwe elementy.'
    multiple: true
    options:
      - text: 'Wyraźnie zapisaną skalę (np. $1 : 25$ oraz $1\ \text{cm} \to 25\ \text{cm}$) i tytuł planu.'
        correct: true
      - text: 'Odcinki narysowane linijką z dokładnością do $1\ \text{mm}$ oraz tabelę pomiarów i przeliczeń.'
        correct: true
      - text: 'Czytelną legendę oznaczającą okna, drzwi (z kierunkiem otwierania) oraz meble.'
        correct: true
      - text: 'Różne skale dla ścian i dla mebli, aby meble ładniej wyglądały na rysunku.'
        feedback: 'Wszystkie elementy na jednym planie MUSZĄ być w tej samej skali – inaczej plan kłamie, czy meble się zmieszczą!'
```

## Podsumowanie

- Projekt planu w skali łączy **dokładny pomiar (do $1\ \text{mm}$)**, **świadomy dobór skali** do formatu kartki A4 i **precyzyjne wykonanie** rysunku lub modelu przestrzennego.
- Proste **aplikacje pomiarowe AR i arkusze kalkulacyjne** świetnie wspomagają szacowanie i szybkie przeliczanie tabel, ale najważniejsze wymiary warto zawsze sprawdzić tradycyjną miarką.
- Wszystkie elementy jednego planu (ściany, okna, drzwi i meble) muszą być narysowane w **jednej, wspólnej skali** i opisane w czytelnej **legendzie**.
