---
title: "Masa i gęstość: kilogram żelaza czy kilogram pierza?"
requirements: ["V.1", "V.2"]
minutes: 45
status: szkic
goals:
  - posłużysz się jednostkami masy (g, kg, t) oraz gęstości (g/cm³, kg/m³) i przeliczysz je,
  - wyjaśnisz, czym jest gęstość substancji i dlaczego nie zależy od wielkości ciała,
  - wyjaśnisz, dlaczego gazy mają dużo mniejszą gęstość niż ciecze i ciała stałe,
  - 'obliczysz gęstość, masę albo objętość ze związku ρ = m : V.'
keywords: [masa, gęstość, objętość, kilogram, gram na centymetr sześcienny, kilogram na metr sześcienny, stany skupienia, budowa cząsteczkowa]
---

## Kilogram żelaza czy kilogram pierza?

Stara zagadka: co jest cięższe – kilogram żelaza czy kilogram pierza? Wiele osób odpowiada szybko: żelazo. A przecież kilogram to kilogram. Masa jest **taka sama**.

Czym więc różnią się te dwa kilogramy? Kilogram żelaza zmieści się w dłoni – to kostka o krawędzi około 5 cm. Kilogram pierza wypełni dużą poduszkę. Ta sama masa zajmuje bardzo różną **objętość**.

A teraz odwrotnie: weź kostkę żelaza i kostkę drewna tej samej wielkości. Żelazna jest dużo cięższa. Na tej lekcji nazwiemy tę różnicę i nauczymy się ją liczyć.

## Masa i jej jednostki

**Masę** mierzymy wagą. Jej jednostką jest **kilogram** ($\text{kg}$). Masa ciała nie zależy od tego, gdzie ono jest – na Księżycu kostka żelaza ma tę samą masę co na Ziemi (więcej o tym na lekcji [Masa a ciężar](/lekcja/pp2025-sp-7-fizyka/t-3-4)).

$$
1\ \text{t} = 1000\ \text{kg}, \qquad 1\ \text{kg} = 1000\ \text{g}, \qquad 1\ \text{g} = 1000\ \text{mg}
$$

## Kostki na wadze

Na wadze w scenie leżą sześcienne kostki o krawędzi 1 cm, czyli o objętości $1\ \text{cm}^3$ każda. Dokładaj kostki i zmieniaj substancję.

```scene
model: fizyka/gestosc
title: Ta sama objętość, różne masy
caption: 'Każda kostka ma objętość 1 cm³ (na rysunku jest powiększona). Suwak dokłada kostki, przyciski pod sceną zmieniają substancję. Waga pokazuje masę w gramach.'
height: 440
params: { tryb: porownanie, substancja: zelazo, V: 1 }
controls:
  - id: substancja
    label: Substancja
    type: choice
    options: [{ value: drewno, label: drewno }, { value: lod, label: lód }, { value: aluminium, label: aluminium }, { value: zelazo, label: żelazo }, { value: olow, label: ołów }, { value: zloto, label: złoto }]
  - { id: V, label: Objętość, type: slider, min: 1, max: 8, step: 1, value: 1, unit: cm³ }
steps:
  - title: Jedna kostka żelaza
    text: 'Na wadze leży jedna kostka żelaza o objętości $1\ \text{cm}^3$. Waga pokazuje $7{,}8\ \text{g}$.'
    state: { substancja: zelazo, V: 1 }
    focus: waga
  - title: Cztery kostki
    text: 'Cztery kostki to cztery razy większa objętość – i cztery razy większa masa: $31{,}2\ \text{g}$.'
    state: { substancja: zelazo, V: 4 }
    focus: kostki
  - title: Ta sama liczba
    text: 'Osiem kostek: $62{,}4\ \text{g}$. Podziel masę przez objętość: $62{,}4\ \text{g} : 8\ \text{cm}^3 = 7{,}8\ \text{g/cm}^3$. Wychodzi tyle samo co dla jednej kostki. Ta liczba opisuje samo żelazo, a nie wielkość kawałka.'
    state: { substancja: zelazo, V: 8 }
    focus: rachunek
  - title: Aluminium
    text: 'Osiem kostek aluminium ma masę tylko $21{,}6\ \text{g}$. Każdy centymetr sześcienny aluminium to $2{,}7\ \text{g}$ – prawie trzy razy mniej niż żelaza.'
    state: { substancja: aluminium, V: 8 }
    focus: rachunek
  - title: Drewno
    text: 'Drewno sosnowe: $0{,}5\ \text{g}$ na każdy centymetr sześcienny. To mniej niż woda ($1\ \text{g}$ na $1\ \text{cm}^3$) – dlatego drewno pływa.'
    state: { substancja: drewno, V: 8 }
    focus: rachunek
  - title: Twoja kolej
    text: 'Wybierz złoto i ołów. Jaką masę ma jedna kostka każdego z nich? Potem policz: ile kostek drewna miałoby razem taką masę jak jedna kostka żelaza? (Na wadze w scenie zmieści się tylko 8.)'
    state: { substancja: zloto, V: 1 }
parts:
  - id: waga
    name: Waga elektroniczna
    text: 'Pokazuje masę kostek w gramach, z dokładnością do 0,1 g.'
  - id: kostki
    name: Kostki 1 cm³
    text: 'Sześciany o krawędzi 1 cm. Ile kostek, tyle centymetrów sześciennych objętości.'
  - id: rachunek
    name: Masa przez objętość
    text: 'Iloraz $m : V$ – masa przypadająca na każdy centymetr sześcienny. Dla danej substancji jest stały.'
```

## Gęstość

Liczba, którą odkryliśmy, ma swoją nazwę.

```callout
kind: definicja
title: Gęstość
text: '**Gęstość** substancji to masa jednostki objętości tej substancji. Obliczamy ją, dzieląc masę ciała przez jego objętość. Gęstość oznaczamy grecką literą $\rho$ (czytaj: „ro”).'
```

$$
\rho = \frac{m}{V}
$$

Jednostki gęstości to **gram na centymetr sześcienny** ($\text{g/cm}^3$) albo **kilogram na metr sześcienny** ($\text{kg/m}^3$) – ta druga to jednostka układu SI.

Gęstość opisuje **substancję**, a nie ciało. Gwóźdź i stalowa belka mają różne masy, ale tę samą gęstość. Gdy przetniesz klocek drewna na pół, każda połowa ma o połowę mniejszą masę i o połowę mniejszą objętość – a gęstość się nie zmienia.

```steps
title: Dlaczego 1 g/cm³ to 1000 kg/m³?
steps:
  - icon: 🧊
    text: 'Weź sześcian o krawędzi $1\ \text{m} = 100\ \text{cm}$. Ile centymetrów sześciennych się w nim mieści?'
  - text: 'W jednym rzędzie: $100$ kostek. W jednej warstwie: $100 \cdot 100 = 10\,000$. Warstw jest $100$, więc razem $1\,000\,000$ kostek: $1\ \text{m}^3 = 1\,000\,000\ \text{cm}^3$.'
  - text: 'Jeśli substancja ma gęstość $1\ \text{g/cm}^3$, to każda kostka ma $1\ \text{g}$. Milion kostek to $1\,000\,000\ \text{g} = 1000\ \text{kg}$.'
  - title: Wniosek
    text: '$1\ \text{g/cm}^3 = 1000\ \text{kg/m}^3$. Z $\text{g/cm}^3$ na $\text{kg/m}^3$ mnożymy przez $1000$, w drugą stronę – dzielimy.'
done: Jasne
```

| substancja | gęstość w $\text{g/cm}^3$ | gęstość w $\text{kg/m}^3$ |
|---|---|---|
| powietrze (20 °C) | $0{,}0012$ | $1{,}2$ |
| drewno sosnowe | ok. $0{,}5$ | ok. $500$ |
| lód | $0{,}92$ | $920$ |
| olej jadalny | ok. $0{,}92$ | ok. $920$ |
| woda | $1{,}0$ | $1000$ |
| szkło | ok. $2{,}5$ | ok. $2500$ |
| aluminium | $2{,}7$ | $2700$ |
| żelazo, stal | $7{,}8$ | $7800$ |
| miedź | $8{,}9$ | $8900$ |
| ołów | $11{,}3$ | $11\,300$ |
| rtęć | $13{,}6$ | $13\,600$ |
| złoto | $19{,}3$ | $19\,300$ |

Teraz łatwo rozwiązać zagadkę z początku: żelazo ma dużą gęstość, więc kilogram zajmuje mało miejsca. Pierze ma bardzo małą gęstość – zwłaszcza że między piórkami jest mnóstwo powietrza – więc kilogram zajmuje ogromną objętość.

## Gęstość a budowa cząsteczkowa

Dlaczego substancje mają różną gęstość? Każda substancja składa się z drobin – cząsteczek albo atomów. Gęstość zależy od tego, **ile masy** mieści się w danej objętości: jak ciężkie są drobiny i jak ciasno są ułożone.

Najlepiej widać to na jednej substancji w trzech stanach skupienia. Cząsteczki są te same, zmienia się tylko ich ułożenie.

```scene
model: fizyka/gestosc
title: Woda w trzech stanach skupienia
caption: 'Trzy okienka tej samej wielkości w ogromnym powiększeniu. Kulki to cząsteczki wody. W parze wodnej cząsteczki są naprawdę dużo rzadziej, niż pokazuje rysunek: w tak małym okienku zwykle nie byłoby ani jednej. Gęstość wody podano w temperaturze pokojowej, pary – w 100 °C. Przycisk „ruch cząsteczek” pokazuje przez kilka sekund, jak się poruszają.'
height: 440
params: { tryb: stany }
steps:
  - title: Lód
    text: 'W lodzie cząsteczki tworzą uporządkowaną sieć sześciokątów. Każda cząsteczka drga, ale zostaje na swoim miejscu – dlatego lód ma stały kształt.'
    focus: lod
  - title: Woda
    text: 'W wodzie cząsteczki są tuż obok siebie, ale bez porządku. Mogą się przesuwać, dlatego woda płynie i przyjmuje kształt naczynia.'
    focus: woda
  - title: Para wodna
    text: 'W parze cząsteczki są daleko od siebie – średnio około 12 razy dalej niż w wodzie – i swobodnie latają. Między nimi jest pusta przestrzeń.'
    focus: para
  - title: Porównaj gęstości
    text: 'Gęstość pary wodnej to tylko około $0{,}6\ \text{kg/m}^3$ – ponad 1500 razy mniej niż wody. W tej samej objętości mieści się w parze dużo mniej cząsteczek, więc dużo mniej masy.'
    focus: gestosci
  - title: Woda jest wyjątkiem
    text: 'Zwykle ciało stałe jest trochę gęstsze od cieczy tej samej substancji. Woda jest wyjątkiem: sieć lodu ma puste miejsca między sześciokątami. Dlatego lód ($920\ \text{kg/m}^3$) ma mniejszą gęstość niż woda i pływa po jej powierzchni.'
    focus: lod
parts:
  - id: lod
    name: Lód
    text: 'Ciało stałe: cząsteczki w uporządkowanej, ażurowej sieci. Drgają wokół swoich miejsc.'
  - id: woda
    name: Woda
    text: 'Ciecz: cząsteczki blisko siebie, bez porządku, przesuwają się względem siebie.'
  - id: para
    name: Para wodna
    text: 'Gaz: cząsteczki daleko od siebie, poruszają się szybko we wszystkich kierunkach.'
  - id: gestosci
    name: Gęstości
    text: 'Słupki pokazują gęstość lodu, wody i pary wodnej w tej samej skali. Słupek pary jest tak mały, że go prawie nie widać.'
```

```callout
kind: zapamietaj
title: Gęstość w różnych stanach skupienia
text: 'W **gazach** drobiny są daleko od siebie, dlatego gazy mają bardzo małą gęstość (setki i tysiące razy mniejszą niż ciecze) i łatwo je ścisnąć. W **cieczach** i **ciałach stałych** drobiny leżą tuż obok siebie, więc ich gęstości są duże i podobne. Zwykle ciało stałe jest nieco gęstsze od cieczy tej samej substancji – stały wosk tonie w roztopionym wosku. **Woda jest wyjątkiem**: lód ma mniejszą gęstość niż woda.'
```

## Obliczenia z gęstością

Ze wzoru $\rho = \frac{m}{V}$ policzysz każdą z trzech wielkości, gdy znasz dwie pozostałe:

$$
\rho = \frac{m}{V}, \qquad m = \rho \cdot V, \qquad V = \frac{m}{\rho}
$$

```derivation
title: Przykład 1 – z czego jest sztabka?
intro: 'Sztabka metalu ma masę $579\ \text{g}$ i objętość $30{,}0\ \text{cm}^3$. Z jakiego metalu może być zrobiona?'
idea: 'Gęstość opisuje substancję. Obliczamy ją i szukamy w tabeli metalu o takiej gęstości.'
task: '\rho = \frac{m}{V}'
steps:
  - eq: '\rho = \frac{579\ \text{g}}{30{,}0\ \text{cm}^3} = 19{,}3\ \text{g/cm}^3'
    op: 'Szukamy w tabeli'
final: '\rho = 19{,}3\ \text{g/cm}^3'
result: 'Gęstość $19{,}3\ \text{g/cm}^3$ ma **złoto**. Żaden inny metal z tabeli nie ma takiej gęstości.'
```

```derivation
title: Przykład 2 – ile waży powietrze w klasie?
intro: 'Klasa ma wymiary $10\ \text{m} \times 6\ \text{m} \times 3\ \text{m}$. Gęstość powietrza to $1{,}2\ \text{kg/m}^3$. Jaka jest masa powietrza w klasie?'
idea: 'Najpierw objętość klasy (prostopadłościan), potem masa: gęstość mówi, ile kilogramów przypada na każdy metr sześcienny.'
steps:
  - eq: 'V = 10\ \text{m} \cdot 6\ \text{m} \cdot 3\ \text{m} = 180\ \text{m}^3'
    op: 'Mnożymy gęstość przez objętość'
    why: 'Każdy z $180$ metrów sześciennych zawiera $1{,}2\ \text{kg}$ powietrza, więc masę liczymy jak „$180$ razy po $1{,}2\ \text{kg}$”.'
  - eq: 'm = \rho \cdot V = 1{,}2\ \text{kg/m}^3 \cdot 180\ \text{m}^3 = 216\ \text{kg}'
final: 'm \approx 220\ \text{kg}'
result: 'Powietrze w klasie ma masę około **220 kg** – tyle co trzy dorosłe osoby. Gęstość powietrza jest mała, ale objętość klasy jest duża.'
```

```derivation
title: Przykład 3 – ile miejsca zajmuje kilogram żelaza?
intro: 'Jaką objętość ma $1\ \text{kg}$ żelaza ($\rho = 7{,}8\ \text{g/cm}^3$)?'
idea: 'Gęstość podano w gramach na centymetr sześcienny, więc masę zamieniamy na gramy. Każdy centymetr sześcienny to porcja $7{,}8\ \text{g}$, więc liczymy, ile takich porcji mieści się w $1000\ \text{g}$.'
steps:
  - eq: 'm = 1\ \text{kg} = 1000\ \text{g}'
    op: 'Dzielimy masę przez gęstość'
  - eq: 'V = \frac{m}{\rho} = \frac{1000\ \text{g}}{7{,}8\ \text{g/cm}^3} = 128{,}2\ldots\ \text{cm}^3'
final: 'V \approx 130\ \text{cm}^3'
result: 'Kilogram żelaza zajmuje około $130\ \text{cm}^3$ – to kostka o krawędzi trochę ponad 5 cm. Kilogram wody to aż $1000\ \text{cm}^3$, czyli kostka o krawędzi 10 cm.'
```

## Twoja kolej

```reveal
title: Zadanie 1 – butelka oleju
prompt: 'Butelka mieści $1{,}5\ \text{l}$ oleju o gęstości $0{,}92\ \text{g/cm}^3$. Jaka jest masa oleju? Pamiętaj: $1\ \text{l} = 1000\ \text{cm}^3$.'
hint: 'Zamień litry na centymetry sześcienne, a potem pomnóż gęstość przez objętość.'
steps:
  - eq: 'V = 1{,}5\ \text{l} = 1500\ \text{cm}^3'
    op: 'Mnożymy gęstość przez objętość'
  - eq: 'm = 0{,}92\ \text{g/cm}^3 \cdot 1500\ \text{cm}^3 = 1380\ \text{g}'
    op: 'Zamieniamy na kilogramy i zaokrąglamy do dwóch cyfr znaczących'
  - eq: '1380\ \text{g} \approx 1{,}4\ \text{kg}'
final: 'm \approx 1{,}4\ \text{kg}'
```

```reveal
title: Zadanie 2 – przelicz jednostki gęstości
prompt: 'Przelicz: a) $2{,}7\ \text{g/cm}^3$ na $\text{kg/m}^3$, b) $800\ \text{kg/m}^3$ na $\text{g/cm}^3$, c) $13{,}6\ \text{g/cm}^3$ na $\text{kg/m}^3$.'
hint: 'Z $\text{g/cm}^3$ na $\text{kg/m}^3$ mnożymy przez $1000$, w drugą stronę dzielimy.'
parts:
  - label: 'a)'
    task: '2{,}7\ \text{g/cm}^3'
    steps:
      - eq: '2{,}7 \cdot 1000 = 2700'
    final: '2{,}7\ \text{g/cm}^3 = 2700\ \text{kg/m}^3'
  - label: 'b)'
    task: '800\ \text{kg/m}^3'
    steps:
      - eq: '800 : 1000 = 0{,}8'
    final: '800\ \text{kg/m}^3 = 0{,}8\ \text{g/cm}^3'
  - label: 'c)'
    task: '13{,}6\ \text{g/cm}^3'
    steps:
      - eq: '13{,}6 \cdot 1000 = 13\,600'
    final: '13{,}6\ \text{g/cm}^3 = 13\,600\ \text{kg/m}^3'
```

```reveal
title: Zadanie 3 – rozpoznaj metal
prompt: 'Klocek ma masę $540\ \text{g}$ i objętość $200\ \text{cm}^3$. Z jakiego metalu może być zrobiony?'
hint: 'Oblicz gęstość i poszukaj jej w tabeli.'
steps:
  - eq: '\rho = \frac{540\ \text{g}}{200\ \text{cm}^3} = 2{,}7\ \text{g/cm}^3'
final: '\rho = 2{,}7\ \text{g/cm}^3'
result: 'Taką gęstość ma **aluminium**.'
```

## Sprawdź się

```quiz
title: Masa i gęstość
questions:
  - question: 'Co ma większą masę: kilogram żelaza czy kilogram pierza?'
    options:
      - text: 'oba mają taką samą masę'
        correct: true
      - text: 'kilogram żelaza'
        feedback: 'Kilogram to kilogram. Żelazo ma większą gęstość, więc ten sam kilogram zajmuje mniej miejsca.'
      - text: 'kilogram pierza'
        feedback: 'Pierze zajmuje więcej miejsca, ale masa jest ta sama – kilogram.'
  - question: 'Ile to jest $1\ \text{g/cm}^3$ w kilogramach na metr sześcienny?'
    options:
      - text: '$1000\ \text{kg/m}^3$'
        correct: true
      - text: '$1\ \text{kg/m}^3$'
        feedback: 'W $1\ \text{m}^3$ mieści się milion centymetrów sześciennych, czyli milion gramów – to $1000\ \text{kg}$.'
      - text: '$100\ \text{kg/m}^3$'
        feedback: 'Metr to $100\ \text{cm}$, ale metr sześcienny to $100 \cdot 100 \cdot 100 = 1\,000\,000\ \text{cm}^3$.'
  - question: 'Kostka o objętości $10\ \text{cm}^3$ ma masę $27\ \text{g}$. Jaka jest jej gęstość?'
    options:
      - text: '$2{,}7\ \text{g/cm}^3$'
        correct: true
      - text: '$270\ \text{g/cm}^3$'
        feedback: 'Masę dzielimy przez objętość, a nie mnożymy.'
      - text: '$0{,}37\ \text{g/cm}^3$'
        feedback: 'Podzielono objętość przez masę. Gęstość to masa podzielona przez objętość.'
  - question: 'Klocek drewna przecięto na dwie równe części. Jaka jest gęstość każdej części?'
    options:
      - text: 'taka sama jak całego klocka'
        correct: true
      - text: 'dwa razy mniejsza'
        feedback: 'Masa zmalała dwa razy, ale objętość też zmalała dwa razy. Ich iloraz się nie zmienił.'
      - text: 'dwa razy większa'
        feedback: 'Masa i objętość zmalały tak samo – dwa razy. Gęstość się nie zmieniła.'
  - question: 'Dlaczego para wodna ma dużo mniejszą gęstość niż woda?'
    options:
      - text: 'bo jej cząsteczki są daleko od siebie'
        correct: true
      - text: 'bo cząsteczki pary są mniejsze niż cząsteczki wody'
        feedback: 'To te same cząsteczki wody. Zmienia się tylko odległość między nimi.'
      - text: 'bo para nie ma masy'
        feedback: 'Para ma masę – składa się z tych samych cząsteczek co woda.'
  - question: 'Dlaczego lód pływa po wodzie?'
    options:
      - text: 'bo ma mniejszą gęstość niż woda – jego sieć ma puste miejsca'
        correct: true
      - text: 'bo jest zimniejszy od wody'
        feedback: 'Decyduje gęstość, a nie temperatura. Lód ma gęstość $920\ \text{kg/m}^3$, woda – $1000\ \text{kg/m}^3$.'
      - text: 'bo jest ciałem stałym, a ciała stałe zawsze pływają'
        feedback: 'Kawałek żelaza też jest ciałem stałym, a tonie.'
```

## Podsumowanie

- **Masę** mierzymy wagą w kilogramach: $1\ \text{t} = 1000\ \text{kg}$, $1\ \text{kg} = 1000\ \text{g}$.
- **Gęstość** to masa jednostki objętości: $\rho = \frac{m}{V}$. Opisuje substancję, a nie wielkość ciała.
- Jednostki gęstości: $\text{g/cm}^3$ i $\text{kg/m}^3$; $1\ \text{g/cm}^3 = 1000\ \text{kg/m}^3$.
- Gazy mają bardzo małą gęstość, bo ich drobiny są daleko od siebie. W cieczach i ciałach stałych drobiny leżą blisko, więc gęstość jest duża. Woda jest wyjątkiem: lód jest mniej gęsty niż woda.
- Ze związku $\rho = \frac{m}{V}$ liczymy gęstość, masę ($m = \rho \cdot V$) albo objętość ($V = \frac{m}{\rho}$).
