---
title: "Masa, objętość i gęstość – obliczenia w pracowni"
requirements: ["I.10"]
minutes: 45
status: szkic
goals:
  - 'odróżnisz masę od objętości i zamienisz jednostki: g i kg, cm³, dm³, ml i l,'
  - 'wyjaśnisz, co oznacza gęstość substancji, i obliczysz ją ze wzoru $d = \frac{m}{V}$,'
  - 'obliczysz masę albo objętość substancji, gdy znasz jej gęstość,'
  - 'wyznaczysz gęstość metalu: zważysz próbkę i zmierzysz jej objętość w cylindrze z wodą.'
keywords: [masa, objętość, gęstość, cylinder miarowy, waga laboratoryjna, jednostki, metoda zanurzenia]
---

## Kilogram pierza i kilogram żelaza

Znasz pewnie zagadkę: co jest cięższe – kilogram pierza czy kilogram żelaza? Odpowiedź brzmi: ani jedno, ani drugie. Oba mają masę 1 kg.

Mimo to nikt nie pomyli worka pierza z małą żelazną sztabką. Ta sama masa zajmuje zupełnie inną **objętość**. Pierze wypełni duży worek, a kilogram żelaza zmieści się w dłoni.

W pracowni chemicznej masę mierzysz wagą, a objętość – cylindrem miarowym. Na tej lekcji połączysz oba pomiary w jedną wielkość – **gęstość**. Dzięki niej rozpoznasz niejedną substancję.

## Masa i objętość – dwa różne pomiary

**Masa** mówi, ile substancji jest w próbce. Mierzysz ją wagą laboratoryjną, zwykle w gramach (g). Większe masy podaje się w kilogramach: $1\ \text{kg} = 1000\ \text{g}$.

**Objętość** mówi, ile miejsca zajmuje próbka. Ciecz odmierzasz cylindrem miarowym. Jego podziałka jest w centymetrach sześciennych ($\text{cm}^3$), które w kuchni nazywamy mililitrami.

```callout
kind: zapamietaj
title: Jednostki, których użyjesz na lekcjach chemii
text: |
  - $1\ \text{cm}^3 = 1\ \text{ml}$
  - $1\ \text{dm}^3 = 1\ \text{l} = 1000\ \text{cm}^3$
  - $1\ \text{kg} = 1000\ \text{g}$

  Przykład: butelka wody o pojemności $1{,}5\ \text{l}$ mieści $1{,}5\ \text{dm}^3$, czyli $1500\ \text{cm}^3$ wody.
```

## Ile waży jeden centymetr sześcienny?

Postaw pusty cylinder miarowy na wadze i wyzeruj ją przyciskiem **TARE**. Od tej chwili waga pokazuje masę samej cieczy, którą wlewasz. Sprawdź, co się dzieje, gdy cieczy przybywa.

```scene
model: chemia/gestosc-masa-objetosc
title: Cylinder miarowy na wadze
caption: 'Waga jest wyzerowana z pustym cylindrem, więc pokazuje masę samej cieczy. Suwakiem dolewasz ciecz, przyciskami zmieniasz ciecz. Gęstości w 20 °C, zaokrąglone. Rozmiary przyrządów są umowne.'
height: 460
params: { tryb: ciecz }
controls:
  - id: substancja
    label: Ciecz
    type: choice
    value: woda
    options: [{ value: woda, label: woda }, { value: olej, label: olej }, { value: etanol, label: etanol }, { value: glicerol, label: glicerol }]
  - { id: objetosc, label: Objętość, type: slider, min: 0, max: 100, step: 5, value: 50, unit: " cm³" }
steps:
  - title: Pół cylindra wody
    text: 'W cylindrze jest $50\ \text{cm}^3$ wody. Waga pokazuje $50{,}0\ \text{g}$.'
    state: { substancja: woda, objetosc: 50 }
    focus: waga
  - title: Dwa razy więcej wody
    text: 'Dolewamy wodę do $100\ \text{cm}^3$. Masa też rośnie dwa razy: $100{,}0\ \text{g}$. Każdy $1\ \text{cm}^3$ wody waży $1\ \text{g}$.'
    state: { substancja: woda, objetosc: 100 }
  - title: Tyle samo oleju
    text: 'Teraz $100\ \text{cm}^3$ oleju roślinnego. Waga pokazuje tylko $92{,}0\ \text{g}$. Ta sama objętość, a mniejsza masa.'
    state: { substancja: olej, objetosc: 100 }
  - title: Etanol i glicerol
    text: '$100\ \text{cm}^3$ etanolu waży $79{,}0\ \text{g}$, a tyle samo glicerolu – aż $126{,}0\ \text{g}$. Każda ciecz ma własną masę jednego centymetra sześciennego.'
    state: { substancja: glicerol, objetosc: 100 }
  - title: Wykres to prosta
    text: 'Na wykresie masa rośnie razem z objętością – po linii prostej. Im bardziej stroma prosta, tym więcej waży $1\ \text{cm}^3$ cieczy.'
    state: { substancja: etanol, objetosc: 60 }
    focus: wykres
  - title: Twoja kolej
    text: 'Wybierz olej i ustaw $50\ \text{cm}^3$. Przewidź masę, zanim spojrzysz na wagę.'
    state: { substancja: woda, objetosc: 0 }
parts:
  - id: cylinder
    name: Cylinder miarowy
    text: 'Naczynie z podziałką do odmierzania cieczy. Objętość odczytujesz przy dolnej krawędzi wygiętej powierzchni cieczy, z oczami na jej wysokości.'
  - id: probka
    name: Ciecz w cylindrze
    text: 'Próbka, której masę i objętość mierzysz jednocześnie.'
  - id: waga
    name: Waga laboratoryjna
    text: 'Wyzerowana z pustym cylindrem (przycisk TARE), więc pokazuje masę samej cieczy.'
  - id: odczyty
    name: Odczyty
    text: 'Objętość, masa i ich iloraz – gęstość, czyli masa jednego centymetra sześciennego.'
  - id: wykres
    name: Wykres masy od objętości
    text: 'Dla każdej cieczy prosta wychodząca z zera. Wybrana ciecz ma prostą w kolorze akcentu, pozostałe są szare.'
```

Masa i objętość jednej substancji rosną razem. Dwa razy większa objętość wody ma dwa razy większą masę. Masa jednego centymetra sześciennego jest więc dla danej substancji stała – i to ona odróżnia wodę od oleju.

```callout
kind: definicja
title: Gęstość
text: '**Gęstość** substancji to masa jej jednostkowej objętości, na przykład jednego centymetra sześciennego. Obliczasz ją, dzieląc masę próbki przez jej objętość: $d = \frac{m}{V}$. W chemii gęstość oznaczamy literą $d$ i podajemy zwykle w $\frac{\text{g}}{\text{cm}^3}$. (W fizyce ta sama wielkość ma symbol $\rho$, czytaj: „ro”.)'
```

Zapis „gęstość oleju to $0{,}92\ \frac{\text{g}}{\text{cm}^3}$” znaczy po prostu: każdy centymetr sześcienny oleju ma masę $0{,}92\ \text{g}$.

## Trzy wzory z jednego

W zadaniach szukasz czasem gęstości, a czasem masy albo objętości. Nie musisz uczyć się trzech wzorów. Wystarczy przekształcić jeden.

```derivation
title: Masa i objętość ze wzoru na gęstość
intro: 'Punkt wyjścia to definicja gęstości.'
steps:
  - eq: 'd = \frac{m}{V}'
    op: 'Mnożymy obie strony przez $V$'
    why: 'Po prawej stronie $V$ w liczniku i w mianowniku się skraca – zostaje samo $m$.'
  - eq: 'm = d \cdot V'
    op: 'Dzielimy obie strony przez $d$'
  - eq: 'V = \frac{m}{d}'
result: 'Masa to gęstość razy objętość. Objętość to masa podzielona przez gęstość.'
```

```callout
kind: wskazowka
title: Sprawdzaj jednostki
text: 'Gdy gęstość jest w $\frac{\text{g}}{\text{cm}^3}$, objętość wstawiaj w $\text{cm}^3$, a masę w gramach. Wtedy jednostki same się skrócą: $\frac{\text{g}}{\text{cm}^3} \cdot \text{cm}^3 = \text{g}$.'
```

## Gęstość metalu: zważ i zanurz

Z cieczą jest łatwo: cylinder od razu pokazuje objętość. Jak jednak zmierzyć objętość bryłki metalu o nieregularnym kształcie? Pomaga woda. Zanurzona bryłka zajmuje miejsce wody, więc poziom wody w cylindrze podnosi się dokładnie o objętość bryłki.

```scene
model: chemia/gestosc-masa-objetosc
title: Pomiar gęstości metodą zanurzenia
caption: 'Najpierw ważysz próbkę, potem wkładasz ją do cylindra z 50 cm³ wody. Zmień etap przyciskami pod rysunkiem. Rozmiary próbek są umowne.'
height: 460
params: { tryb: bryla }
controls:
  - id: substancja
    label: Metal
    type: choice
    value: glin
    options: [{ value: glin, label: glin }, { value: cynk, label: cynk }, { value: zelazo, label: żelazo }, { value: miedz, label: miedź }]
  - id: etap
    label: Etap
    type: choice
    value: waga
    options: [{ value: waga, label: '1. ważenie' }, { value: cylinder, label: '2. zanurzenie' }]
  - { id: objetosc, label: Objętość próbki, type: slider, min: 5, max: 20, step: 1, value: 10, unit: " cm³" }
steps:
  - title: Ważenie
    text: 'Próbka glinu leży na wadze. Jej masa to $27{,}0\ \text{g}$. Zapisz ją, zanim cokolwiek zrobisz dalej.'
    state: { substancja: glin, etap: waga, objetosc: 10, wynik: false }
    focus: waga
  - title: Woda w cylindrze
    text: 'W cylindrze jest $50\ \text{cm}^3$ wody. Ostrożnie wsuń do niego próbkę – najlepiej przechyl cylinder i pozwól jej zsunąć się po ściance, żeby woda nie prysnęła.'
    state: { substancja: glin, etap: waga, objetosc: 10, wynik: false }
    focus: cylinder
  - title: Poziom wody rośnie
    text: 'Woda podniosła się do $60\ \text{cm}^3$. Przybyło $10\ \text{cm}^3$ – tyle miejsca zajmuje próbka. To jej objętość.'
    state: { substancja: glin, etap: cylinder, objetosc: 10, wynik: false }
  - title: Liczymy gęstość
    text: 'Dzielimy masę przez objętość: $d = \frac{27{,}0\ \text{g}}{10\ \text{cm}^3} = 2{,}70\ \frac{\text{g}}{\text{cm}^3}$. Taką gęstość ma glin.'
    state: { substancja: glin, etap: cylinder, objetosc: 10, wynik: true }
    focus: odczyty
  - title: Żelazo
    text: 'Bryłka żelaza tej samej wielkości podnosi wodę tak samo, ale waży prawie trzy razy więcej. Żelazo ma większą gęstość.'
    state: { substancja: zelazo, etap: cylinder, objetosc: 10, wynik: true }
  - title: Twoja kolej
    text: 'To próbka cynku. Zważ ją, zanurz i podziel masę przez objętość. Wynik porównaj z tabelą poniżej.'
    state: { substancja: cynk, etap: waga, objetosc: 14, wynik: false }
parts:
  - id: waga
    name: Waga
    text: 'Na niej ważysz próbkę – przed zanurzeniem, bo mokra próbka ważyłaby trochę więcej.'
  - id: probka
    name: Próbka metalu
    text: 'Bryłka o dowolnym kształcie. Musi zmieścić się w cylindrze i całkiem zanurzyć w wodzie.'
  - id: cylinder
    name: Cylinder z wodą
    text: 'Odczytujesz dwa poziomy: przed zanurzeniem ($V_1$) i po nim ($V_2$). Objętość próbki to różnica $V_2 - V_1$.'
  - id: odczyty
    name: Zapis pomiaru
    text: 'Kolejno: masa, dwa odczyty objętości, ich różnica i gęstość.'
```

Gęstość nie zależy od wielkości próbki. Mała i duża bryłka glinu mają tę samą gęstość, bo masa i objętość rosną razem. Dlatego gęstość pomaga rozpoznać substancję – tak jak barwa albo temperatura topnienia.

| Substancja (w 20 °C) | Gęstość $\left[\frac{\text{g}}{\text{cm}^3}\right]$ |
|---|---|
| etanol | $0{,}79$ |
| olej roślinny | $0{,}92$ |
| woda | $1{,}00$ |
| glicerol | $1{,}26$ |
| cukier (sacharoza) | $1{,}59$ |
| sól kuchenna | $2{,}16$ |
| glin | $2{,}70$ |
| cynk | $7{,}14$ |
| żelazo | $7{,}87$ |
| miedź | $8{,}96$ |

```callout
kind: uwaga
title: Gdy wynik nie zgadza się z tabelą
text: 'Wynik z pracowni różni się zwykle od tablicowego o kilka setnych. Najczęstsze przyczyny: pęcherzyk powietrza przyczepiony do próbki (woda podnosi się za wysoko), krople wody, które prysnęły na ścianki, albo odczyt z góry zamiast na wysokości oczu. Duża różnica oznacza, że trzeba powtórzyć pomiar albo że próbka nie jest czystym metalem.'
```

## Obliczenia krok po kroku

```derivation
title: Przykład 1 – masa oleju w butelce
task: 'm = ?\quad V = 250\ \text{cm}^3,\ d = 0{,}92\ \frac{\text{g}}{\text{cm}^3}'
idea: 'Znasz objętość i gęstość, więc mnożysz: każdy z $250\ \text{cm}^3$ oleju waży $0{,}92\ \text{g}$.'
steps:
  - eq: 'm = d \cdot V'
    op: 'Podstawiamy liczby'
  - eq: 'm = 0{,}92\ \frac{\text{g}}{\text{cm}^3} \cdot 250\ \text{cm}^3 = 230\ \text{g}'
final: 'm = 230\ \text{g}'
```

```derivation
title: Przykład 2 – ile miejsca zajmie etanol
task: 'V = ?\quad m = 395\ \text{g},\ d = 0{,}79\ \frac{\text{g}}{\text{cm}^3}'
idea: 'Znasz masę i gęstość, więc dzielisz: sprawdzasz, ile razy $0{,}79\ \text{g}$ mieści się w $395\ \text{g}$.'
steps:
  - eq: 'V = \frac{m}{d}'
    op: 'Podstawiamy liczby'
  - eq: 'V = \frac{395\ \text{g}}{0{,}79\ \frac{\text{g}}{\text{cm}^3}} = 500\ \text{cm}^3'
    op: 'Zamieniamy na decymetry sześcienne'
    why: 'W $1\ \text{dm}^3$ mieści się $1000\ \text{cm}^3$, więc $500\ \text{cm}^3$ to połowa decymetra sześciennego.'
  - eq: '500\ \text{cm}^3 = 0{,}5\ \text{dm}^3'
final: 'V = 500\ \text{cm}^3 = 0{,}5\ \text{dm}^3'
```

```reveal
title: Zadanie 1 – jaki to metal?
prompt: 'Ola zważyła bryłkę metalu: $44{,}5\ \text{g}$. Potem wrzuciła ją do cylindra, w którym było $40\ \text{cm}^3$ wody. Poziom wody podniósł się do $45\ \text{cm}^3$. Oblicz gęstość metalu i odszukaj go w tabeli.'
hint: 'Najpierw oblicz objętość bryłki z dwóch odczytów cylindra.'
parts:
  - label: 'a) Objętość bryłki'
    task: 'V = V_2 - V_1'
    idea: 'Woda podniosła się o tyle, ile miejsca zajmuje bryłka.'
    steps:
      - eq: 'V = 45\ \text{cm}^3 - 40\ \text{cm}^3 = 5\ \text{cm}^3'
    final: 'V = 5\ \text{cm}^3'
  - label: 'b) Gęstość i rozpoznanie'
    task: 'd = \frac{m}{V}'
    idea: 'Podziel masę przez objętość i porównaj wynik z tabelą gęstości.'
    steps:
      - eq: 'd = \frac{44{,}5\ \text{g}}{5\ \text{cm}^3} = 8{,}9\ \frac{\text{g}}{\text{cm}^3}'
    final: 'd = 8{,}9\ \frac{\text{g}}{\text{cm}^3}'
result: 'Najbliżej jest miedź ($8{,}96\ \frac{\text{g}}{\text{cm}^3}$). Mała różnica wynika z dokładności odczytu cylindra.'
```

```reveal
title: Zadanie 2 – woda w litrach i kilogramach
prompt: 'Ile kilogramów waży $1{,}5\ \text{l}$ wody? Gęstość wody to $1{,}00\ \frac{\text{g}}{\text{cm}^3}$.'
hint: 'Zamień litry na centymetry sześcienne, bo gęstość jest podana w gramach na centymetr sześcienny.'
idea: 'Zamień objętość na $\text{cm}^3$, pomnóż przez gęstość, a na końcu zamień gramy na kilogramy.'
steps:
  - eq: '1{,}5\ \text{l} = 1{,}5\ \text{dm}^3 = 1500\ \text{cm}^3'
    op: 'Mnożymy przez gęstość'
  - eq: 'm = 1{,}00\ \frac{\text{g}}{\text{cm}^3} \cdot 1500\ \text{cm}^3 = 1500\ \text{g}'
    op: 'Zamieniamy na kilogramy'
  - eq: '1500\ \text{g} = 1{,}5\ \text{kg}'
final: 'm = 1{,}5\ \text{kg}'
```

## Sprawdź się

```quiz
title: Masa, objętość i gęstość
questions:
  - question: 'Co oznacza zapis: gęstość glinu wynosi $2{,}70\ \frac{\text{g}}{\text{cm}^3}$?'
    options:
      - text: 'Każdy centymetr sześcienny glinu ma masę $2{,}70\ \text{g}$.'
        correct: true
      - text: 'Każdy gram glinu zajmuje $2{,}70\ \text{cm}^3$.'
        feedback: 'Odwrotnie. Gęstość to masa jednego centymetra sześciennego, a nie objętość jednego grama.'
      - text: 'Glin ma masę $2{,}70\ \text{g}$ bez względu na wielkość kawałka.'
        feedback: 'Masa zależy od wielkości kawałka. Stała jest masa jednego centymetra sześciennego.'
      - text: 'Glin topi się w temperaturze $2{,}70\ ^\circ\text{C}$.'
        feedback: 'Gęstość nie ma nic wspólnego z temperaturą topnienia. To stosunek masy do objętości.'
  - question: 'Ile centymetrów sześciennych ma $1\ \text{dm}^3$?'
    options:
      - text: '$1000\ \text{cm}^3$'
        correct: true
      - text: '$100\ \text{cm}^3$'
        feedback: 'Decymetr to $10\ \text{cm}$, a sześcian o krawędzi $10\ \text{cm}$ ma objętość $10 \cdot 10 \cdot 10 = 1000\ \text{cm}^3$.'
      - text: '$10\ \text{cm}^3$'
        feedback: 'Tyle centymetrów ma decymetr długości. Objętość liczy się w trzech wymiarach.'
  - question: 'Słoik mieści $300\ \text{cm}^3$ miodu. Gęstość miodu to około $1{,}4\ \frac{\text{g}}{\text{cm}^3}$. Ile waży miód w słoiku?'
    options:
      - text: 'około $420\ \text{g}$'
        correct: true
      - text: 'około $214\ \text{g}$'
        feedback: 'To wynik dzielenia. Masę obliczasz, mnożąc gęstość przez objętość.'
      - text: 'około $301{,}4\ \text{g}$'
        feedback: 'Gęstości nie dodajemy do objętości – mnożymy: $1{,}4 \cdot 300$.'
      - text: '$300\ \text{g}$'
        feedback: 'Tyle ważyłaby woda. Miód ma większą gęstość niż woda, więc waży więcej.'
    explanation: '$m = d \cdot V = 1{,}4\ \frac{\text{g}}{\text{cm}^3} \cdot 300\ \text{cm}^3 = 420\ \text{g}$.'
  - question: 'Kostka metalu ma krawędź $2\ \text{cm}$ i masę $21{,}6\ \text{g}$. Z jakiego metalu jest zrobiona?'
    options:
      - text: 'z glinu'
        correct: true
      - text: 'z żelaza'
        feedback: 'Kostka z żelaza o tej objętości ważyłaby około $63\ \text{g}$. Policz najpierw objętość kostki.'
      - text: 'z miedzi'
        feedback: 'Miedź jest ponad trzy razy gęstsza od tego metalu. Policz $d = \frac{m}{V}$.'
      - text: 'z cynku'
        feedback: 'Cynk ma gęstość $7{,}14\ \frac{\text{g}}{\text{cm}^3}$, a tu wychodzi znacznie mniej.'
    explanation: 'Objętość kostki: $2 \cdot 2 \cdot 2 = 8\ \text{cm}^3$. Gęstość: $\frac{21{,}6\ \text{g}}{8\ \text{cm}^3} = 2{,}7\ \frac{\text{g}}{\text{cm}^3}$ – to glin.'
  - question: 'Co zajmuje większą objętość: $100\ \text{g}$ wody czy $100\ \text{g}$ etanolu?'
    options:
      - text: '$100\ \text{g}$ etanolu'
        correct: true
      - text: '$100\ \text{g}$ wody'
        feedback: 'Woda ma większą gęstość, więc ta sama masa wody mieści się w mniejszej objętości.'
      - text: 'Obie próbki zajmują tyle samo miejsca, bo mają tę samą masę.'
        feedback: 'Taka sama masa nie oznacza takiej samej objętości – przypomnij sobie kilogram pierza i żelaza.'
    explanation: 'Etanol ma mniejszą gęstość niż woda ($0{,}79 < 1{,}00$). Jego $100\ \text{g}$ zajmuje około $127\ \text{cm}^3$, a $100\ \text{g}$ wody – $100\ \text{cm}^3$.'
```

## Podsumowanie

- **Masę** mierzysz wagą (g, kg), a **objętość** – cylindrem miarowym ($\text{cm}^3 = \text{ml}$, $\text{dm}^3 = \text{l}$). $1\ \text{dm}^3 = 1000\ \text{cm}^3$.
- **Gęstość** to masa jednego centymetra sześciennego substancji: $d = \frac{m}{V}$, zwykle w $\frac{\text{g}}{\text{cm}^3}$.
- Z tego samego wzoru obliczysz masę ($m = d \cdot V$) i objętość ($V = \frac{m}{d}$).
- Objętość bryłki mierzysz w cylindrze z wodą: to różnica dwóch odczytów, $V = V_2 - V_1$.
- Gęstość nie zależy od wielkości próbki, dlatego pomaga rozpoznać substancję.
