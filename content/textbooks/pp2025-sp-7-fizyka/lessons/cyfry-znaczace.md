---
title: Ile cyfr w wyniku? Cyfry znaczące i zaokrąglanie
requirements: ["I.6"]
minutes: 45
status: szkic
goals:
  - wskażesz cyfry znaczące w liczbie i policzysz je,
  - zaokrąglisz wynik do zadanej liczby cyfr znaczących,
  - wyjaśnisz, dlaczego wynik obliczeń nie może być dokładniejszy niż pomiar,
  - zapiszesz wynik obliczeń z rozsądną liczbą cyfr.
keywords: [cyfry znaczące, zaokrąglanie, wynik obliczeń, dokładność pomiaru, kalkulator]
---

## Kalkulator podaje za dużo cyfr

Maja przeszła szkolny korytarz o długości **25 m**. Kuba zmierzył stoperem czas: **19 s**. Maja wpisała do kalkulatora $25 : 19$ i odczytała:

$$
25 : 19 = 1{,}315789473\ldots
$$

Czy prędkość Mai to $1{,}315789473\ \text{m/s}$? Taki zapis sugeruje, że prędkość znamy z dokładnością do miliardowych części metra na sekundę. A przecież Kuba mógł włączyć albo zatrzymać stoper o kilka dziesiątych sekundy za wcześnie lub za późno.

```scene
model: fizyka/cyfry-znaczace
title: Ile cyfr warto zostawić?
caption: Przesuń żółtą wskazówkę suwakiem. Porównaj obie próby, a potem dobierz liczbę cyfr dla pierwszej.
height: 478
controls:
  - { id: zmiana, label: Zmiana czasu, type: slider, min: -0.3, max: 0.3, step: 0.1, value: 0.2, unit: s }
  - id: cyfry
    label: Cyfry znaczące
    type: choice
    value: 2
    options:
      - { value: 1, label: "1" }
      - { value: 2, label: "2" }
      - { value: 3, label: "3" }
      - { value: 4, label: "4" }
  - { id: dokladniej, label: Dokładniejsze przyrządy, type: toggle, value: false }
  - { id: wozek, label: Wózek na torze, type: toggle, value: false }
steps:
  - title: Dwie dziesiąte sekundy
    text: 'Niebieska kreska to pierwotny odczyt. Żółta wskazówka pokazuje, co by było, gdyby Kuba zatrzymał stoper odrobinę później lub wcześniej. **Które cyfry na kalkulatorze się zmieniają?**'
    state: { zmiana: 0.2, cyfry: 2, dokladniej: false, wozek: false }
  - title: Gdzie postawić kreskę?
    text: 'W zapisie **25 m** i **19 s** mamy po dwie cyfry znaczące. Dla ilorazu przyjmujemy mniejszą z tych liczb. Wybierz dwie cyfry i spójrz na pierwszą odrzucaną, zaznaczoną na żółto. Czy trzeba zaokrąglić w górę?'
    state: { zmiana: -0.2, cyfry: 4, dokladniej: false, wozek: false }
  - title: Ta sama wartość, inna precyzja
    text: 'Nowe przyrządy dają **25,0 m** i **19,0 s**. Kalkulator pokazuje ten sam iloraz. Tym razem obie dane mają po trzy cyfry znaczące. Sprawdź, jak zapisać wynik.'
    state: { zmiana: 0.1, cyfry: 3, dokladniej: true, wozek: false }
  - title: Po co zero na końcu?
    text: 'Wózek pokonuje **12,5 m** w **4,2 s**. Czas ma tylko dwie cyfry znaczące. Zaokrąglając 2,976… do dwóch cyfr, dostajesz **3,0 m/s**. Porównaj z zapisem do jednej cyfry.'
    state: { zmiana: 0, cyfry: 2, dokladniej: false, wozek: true }
```

Rozrzut wyników pokazuje, jak wrażliwe są dalsze cyfry na zmianę czasu. O tym, jak zapisać wynik dzielenia, decyduje precyzja danych pomiarowych. Fizyk zapisze: $v \approx 1{,}3\ \text{m/s}$. Na tej lekcji zobaczysz, które cyfry warto zostawić i jak poprawnie zaokrąglić wynik.

## Które cyfry są znaczące?

**Cyfry znaczące** to cyfry, które mówią coś o zmierzonej wartości. Liczymy je od lewej, zaczynając od **pierwszej cyfry różnej od zera**.

```steps
title: Pięć reguł w pięciu przykładach
steps:
  - icon: 🔢
    text: 'Cyfry **różne od zera** są zawsze znaczące. Liczba $1{,}316$ ma **4** cyfry znaczące: 1, 3, 1 i 6.'
  - icon: ⬅️
    text: '**Zera na początku** liczby nie są znaczące. Pokazują tylko, gdzie stoi przecinek. W $0{,}0047\ \text{kg}$ są **2** cyfry znaczące: 4 i 7. Sprawdź: to samo to $4{,}7\ \text{g}$ – po zmianie jednostki zera znikają.'
  - icon: ↔️
    text: '**Zera między** innymi cyframi są znaczące. Liczba $205\ \text{cm}$ ma **3** cyfry znaczące, a $3{,}05\ \text{s}$ – też **3**.'
  - icon: ➡️
    text: '**Zera na końcu po przecinku** są znaczące. Zapis $2{,}50\ \text{m}$ mówi: „zmierzono z dokładnością do centymetra”. To **3** cyfry znaczące. Zapis $2{,}5\ \text{m}$ ma tylko **2**.'
  - icon: ❓
    text: '**Zera na końcu liczby bez przecinka** bywają niejasne. Czy $1500\ \text{m}$ to dokładnie tyle, czy „mniej więcej półtora kilometra”? Lepiej zmienić jednostkę: $1{,}5\ \text{km}$ (2 cyfry znaczące) albo $1{,}50\ \text{km}$ (3 cyfry znaczące).'
done: Rozumiem
```

Tak wygląda to na jednym przykładzie. Zera z przodu odcinamy, resztę liczymy:

$$
0{,}0\underbrace{470}_{\text{3 cyfry znaczące}}\ \text{m}
$$

| liczba | cyfry znaczące | ile ich jest |
|---|---|---|
| $1{,}316$ | 1, 3, 1, 6 | 4 |
| $0{,}0047$ | 4, 7 | 2 |
| $205$ | 2, 0, 5 | 3 |
| $2{,}50$ | 2, 5, 0 | 3 |
| $0{,}060$ | 6, 0 | 2 |

```callout
kind: definicja
title: Cyfry znaczące
text: '**Cyfry znaczące** liczby to wszystkie jej cyfry od pierwszej cyfry różnej od zera (licząc od lewej) do ostatniej zapisanej cyfry. Zera na początku nie są znaczące. Zera w środku i zera na końcu po przecinku są znaczące.'
```

```match
title: Połącz liczbę z liczbą jej cyfr znaczących
pairs:
  - { left: '0,7', right: 1 cyfra znacząca }
  - { left: '4,0', right: 2 cyfry znaczące }
  - { left: '0,0305', right: 3 cyfry znaczące }
  - { left: '20,04', right: 4 cyfry znaczące }
  - { left: '1200,5', right: 5 cyfr znaczących }
```

## Zaokrąglamy do zadanej liczby cyfr znaczących

Zadanie mówi: „Podaj wynik z dokładnością do dwóch cyfr znaczących”. Jak to zrobić?

```steps
title: Zaokrąglanie w czterech krokach
steps:
  - title: Policz cyfry
    text: 'Od pierwszej cyfry różnej od zera odlicz tyle cyfr, ile każe zadanie. Na przykład dla $1{,}3157$ i dwóch cyfr znaczących: $1{,}3\,|\,157$.'
  - title: Spójrz na następną cyfrę
    text: 'Pierwsza odrzucana cyfra decyduje o zaokrągleniu. W $1{,}3157$ to cyfra **1**.'
  - title: W dół czy w górę?
    text: 'Gdy ta cyfra to 0, 1, 2, 3 lub 4 – ostatnia zostawiona cyfra się nie zmienia. Gdy to 5, 6, 7, 8 lub 9 – zwiększamy ostatnią zostawioną cyfrę o 1.'
  - title: Odrzuć resztę
    text: 'Cyfry **po przecinku** po prostu skreślamy: $1{,}3157 \approx 1{,}3$. Cyfry **przed przecinkiem** zamieniamy na zera, żeby liczba nie zmalała: $3847 \approx 3800$.'
done: Do dzieła
```

```derivation
title: Przykład 1 – prędkość Mai
task: 'v = 25\ \text{m} : 19\ \text{s} = 1{,}315789\ldots\ \text{m/s}'
idea: 'Zaokrąglij ten sam wynik raz do dwóch, a raz do trzech cyfr znaczących. Za każdym razem patrz na pierwszą cyfrę, którą odrzucasz.'
parts:
  - label: 'a) dwie cyfry znaczące'
    task: '1{,}315789\ldots'
    steps:
      - eq: '1{,}3\,|\,15789\ldots'
        op: 'Pierwsza odrzucana cyfra to $1$ – zaokrąglamy w dół'
      - eq: '1{,}315789\ldots \approx 1{,}3'
    final: 'v \approx 1{,}3\ \text{m/s}'
  - label: 'b) trzy cyfry znaczące'
    task: '1{,}315789\ldots'
    steps:
      - eq: '1{,}31\,|\,5789\ldots'
        op: 'Pierwsza odrzucana cyfra to $5$ – zaokrąglamy w górę'
        why: 'Liczba $1{,}3157\ldots$ leży bliżej $1{,}32$ niż $1{,}31$, więc ostatnią zostawioną cyfrę zwiększamy o $1$.'
      - eq: '1{,}315789\ldots \approx 1{,}32'
    final: 'v \approx 1{,}32\ \text{m/s}'
```

```derivation
title: Przykład 2 – trzy pułapki
intro: 'Zaokrąglij do dwóch cyfr znaczących: a) $0{,}004728\ \text{kg}$, b) $3847\ \text{m}$, c) $0{,}0997\ \text{s}$.'
parts:
  - label: 'a) zera z przodu'
    task: '0{,}004728\ \text{kg}'
    idea: 'Zera na początku nie są znaczące, więc liczymy od cyfry $4$. Dwie cyfry znaczące to $4$ i $7$.'
    steps:
      - eq: '0{,}0047\,|\,28'
        op: 'Odrzucamy od cyfry $2$ – zaokrąglamy w dół'
      - eq: '0{,}004728 \approx 0{,}0047'
    final: '0{,}004728\ \text{kg} \approx 0{,}0047\ \text{kg} = 4{,}7\ \text{g}'
  - label: 'b) cyfry przed przecinkiem'
    task: '3847\ \text{m}'
    idea: 'Odrzucane cyfry stoją przed przecinkiem. Nie wolno ich skreślić, bo z $3847$ zrobiłoby się $38$ – liczba sto razy mniejsza. Zamieniamy je na zera.'
    steps:
      - eq: '38\,|\,47'
        op: 'Pierwsza odrzucana cyfra to $4$ – w dół; zamiast $47$ piszemy $00$'
      - eq: '3847 \approx 3800'
    final: '3847\ \text{m} \approx 3800\ \text{m} = 3{,}8\ \text{km}'
  - label: 'c) przeniesienie'
    task: '0{,}0997\ \text{s}'
    idea: 'Dwie cyfry znaczące to $9$ i $9$. Następna cyfra to $7$, więc zaokrąglamy w górę – a $99 + 1 = 100$.'
    steps:
      - eq: '0{,}099\,|\,7'
        op: 'Zwiększamy $0{,}099$ o jedną tysięczną'
        why: 'Ostatnia zostawiona cyfra to $9$ na miejscu tysięcznych. Gdy dodajemy do niej $1$, robi się $10$ – jedynka przechodzi na miejsce setnych, jak przy zwykłym dodawaniu.'
      - eq: '0{,}099 + 0{,}001 = 0{,}100'
        op: 'Zostawiamy dwie cyfry znaczące: $1$ i $0$'
        why: 'Zero na końcu po przecinku jest znaczące – mówi, że wynik ma dwie cyfry znaczące. Zapis $0{,}1$ miałby tylko jedną.'
      - eq: '0{,}0997 \approx 0{,}10'
    final: '0{,}0997\ \text{s} \approx 0{,}10\ \text{s}'
```

```callout
kind: uwaga
title: Zero na końcu też się liczy
text: 'Wynik $0{,}10\ \text{s}$ to nie to samo co $0{,}1\ \text{s}$. Pierwszy zapis ma dwie cyfry znaczące, drugi – jedną. Jeśli po zaokrągleniu na końcu wychodzi zero, **zapisz je**.'
```

## Ile cyfr zostawić, gdy zadanie tego nie mówi?

Pomiar ma ograniczoną dokładność. Obliczenia tego nie poprawią: z niedokładnych danych nie powstanie dokładniejszy wynik. Dlatego wynik zaokrąglamy tak, żeby nie udawał większej dokładności, niż mają dane.

```callout
kind: zapamietaj
title: Wynik obliczeń
text: 'Wynik mnożenia albo dzielenia zaokrąglij do tylu cyfr znaczących, ile ma **najmniej dokładna** dana (ta z najmniejszą liczbą cyfr znaczących). Zaokrąglaj **dopiero na końcu** – wyniki pośrednie zapisuj z jedną cyfrą zapasu.'
```

Wróćmy do Mai. Obie dane, $25\ \text{m}$ i $19\ \text{s}$, mają po dwie cyfry znaczące. Wynik też podajemy z dwiema: $v \approx 1{,}3\ \text{m/s}$.

```derivation
title: Przykład 3 – wózek na torze
task: 'v = 12{,}5\ \text{m} : 4{,}2\ \text{s}'
idea: 'Droga ma trzy cyfry znaczące ($1$, $2$, $5$), a czas – dwie ($4$, $2$). Najmniej dokładna dana to czas, więc wynik podajemy z dwiema cyframi znaczącymi.'
steps:
  - eq: 'v = 12{,}5 : 4{,}2 = 2{,}976\ldots\ \text{m/s}'
    op: 'Zostawiamy dwie cyfry znaczące'
  - eq: '2{,}9\,|\,76\ldots'
    op: 'Pierwsza odrzucana cyfra to $7$ – w górę'
    why: 'Zwiększamy $2{,}9$ o jedną dziesiątą i dostajemy $3{,}0$. Zero na końcu zostaje, bo wynik ma mieć dwie cyfry znaczące.'
  - eq: '2{,}976\ldots \approx 3{,}0'
final: 'v \approx 3{,}0\ \text{m/s}'
```

Gdy znasz **niepewność** pomiaru, zaokrąglij wynik do tego samego miejsca po przecinku co niepewność. Na lekcji [Każdy pomiar jest trochę niedokładny](/lekcja/pp2025-sp-7-fizyka/niepewnosc-pomiaru) okres wahadła zapisaliśmy jako $T = (2{,}02 \pm 0{,}09)\ \text{s}$. Niepewność dotyczy setnych części sekundy, więc i średnią podajemy do setnych.

## Twoja kolej

```reveal
title: Zadanie 1 – zaokrąglij
prompt: 'Zaokrąglij każdą liczbę do zadanej liczby cyfr znaczących: a) $7{,}846\ \text{kg}$ do trzech, b) $0{,}03519\ \text{m}$ do dwóch, c) $56\,280\ \text{m}$ do dwóch, d) $9{,}97\ \text{s}$ do dwóch.'
hint: 'Licz od pierwszej cyfry różnej od zera. Patrz na pierwszą cyfrę, którą odrzucasz. Odrzucane cyfry przed przecinkiem zamień na zera.'
parts:
  - label: 'a)'
    task: '7{,}846'
    steps:
      - eq: '7{,}84\,|\,6'
        op: 'Odrzucamy $6$ – w górę'
      - eq: '7{,}846 \approx 7{,}85'
    final: '7{,}846\ \text{kg} \approx 7{,}85\ \text{kg}'
  - label: 'b)'
    task: '0{,}03519'
    steps:
      - eq: '0{,}035\,|\,19'
        op: 'Odrzucamy od cyfry $1$ – w dół'
      - eq: '0{,}03519 \approx 0{,}035'
    final: '0{,}03519\ \text{m} \approx 0{,}035\ \text{m}'
  - label: 'c)'
    task: '56\,280'
    steps:
      - eq: '56\,|\,280'
        op: 'Odrzucamy od cyfry $2$ – w dół; zamiast $280$ piszemy $000$'
      - eq: '56\,280 \approx 56\,000'
    final: '56\,280\ \text{m} \approx 56\,000\ \text{m} = 56\ \text{km}'
  - label: 'd)'
    task: '9{,}97'
    idea: 'Odrzucamy $7$, więc $9{,}9$ zwiększamy o jedną dziesiątą. Wychodzi $10{,}0$ – a dwie cyfry znaczące to $1$ i $0$.'
    steps:
      - eq: '9{,}9 + 0{,}1 = 10{,}0'
        op: 'Zostawiamy dwie cyfry znaczące'
      - eq: '9{,}97 \approx 10'
    final: '9{,}97\ \text{s} \approx 10\ \text{s}'
result: 'a) $7{,}85\ \text{kg}$, b) $0{,}035\ \text{m}$, c) $56\,000\ \text{m}$, d) $10\ \text{s}$ – tu obie cyfry, $1$ i $0$, są znaczące. Żeby nie było wątpliwości, można napisać: „$10\ \text{s}$ (dwie cyfry znaczące)”.'
```

```reveal
title: Zadanie 2 – wynik z danych pomiarowych
prompt: 'Zosia zważyła klocek: $m = 86{,}4\ \text{g}$. Jego objętość wynosi $V = 32\ \text{cm}^3$. Oblicz iloraz $m : V$ i zapisz wynik z rozsądną liczbą cyfr znaczących.'
hint: 'Ile cyfr znaczących ma masa, a ile objętość? Która dana jest mniej dokładna?'
idea: 'Masa ma trzy cyfry znaczące, objętość – dwie. Wynik dzielenia podajemy więc z dwiema cyframi znaczącymi.'
steps:
  - eq: '86{,}4 : 32 = 2{,}7\ \text{g/cm}^3'
    op: 'Sprawdzamy, czy trzeba zaokrąglać'
    why: 'Dzielenie skończyło się na $2{,}7$ – to już są dokładnie dwie cyfry znaczące.'
final: 'm : V = 2{,}7\ \text{g/cm}^3'
result: 'Iloraz wynosi **$2{,}7\ \text{g/cm}^3$**. Na lekcji o gęstości zobaczysz, że tak wychodzi dla aluminium.'
```

## Sprawdź się

```quiz
title: Cyfry znaczące i zaokrąglanie
questions:
  - question: 'Ile cyfr znaczących ma liczba $0{,}0208$?'
    options:
      - text: '3'
        correct: true
      - text: '5'
        feedback: 'Zera na początku nie są znaczące. Liczymy od cyfry $2$: 2, 0, 8.'
      - text: '2'
        feedback: 'Zero między dwójką a ósemką jest znaczące.'
    explanation: 'Zera przed cyfrą $2$ pokazują tylko miejsce przecinka. Znaczące są cyfry $2$, $0$ i $8$ – trzy cyfry.'
  - question: 'Zaokrąglij $4{,}65\ \text{m}$ do dwóch cyfr znaczących.'
    options:
      - text: '$4{,}7\ \text{m}$'
        correct: true
      - text: '$4{,}6\ \text{m}$'
        feedback: 'Pierwsza odrzucana cyfra to $5$ – przy $5$ zaokrąglamy w górę.'
      - text: '$5\ \text{m}$'
        feedback: 'To jest zaokrąglenie do jednej cyfry znaczącej.'
  - question: 'Zaokrąglij $27\,630\ \text{m}$ do dwóch cyfr znaczących.'
    options:
      - text: '$28\,000\ \text{m}$'
        correct: true
      - text: '$28\ \text{m}$'
        feedback: 'Cyfr przed przecinkiem nie wolno skreślić – trzeba je zamienić na zera. Inaczej liczba zmaleje tysiąc razy.'
      - text: '$27\,000\ \text{m}$'
        feedback: 'Pierwsza odrzucana cyfra to $6$, więc zaokrąglamy w górę.'
  - question: 'Który zapis ma dokładnie trzy cyfry znaczące?'
    options:
      - text: '$5{,}00\ \text{kg}$'
        correct: true
      - text: '$5\ \text{kg}$'
        feedback: 'Tu jest tylko jedna cyfra znacząca.'
      - text: '$0{,}05\ \text{kg}$'
        feedback: 'Zera na początku nie są znaczące – jest tylko cyfra $5$.'
    explanation: 'Zera na końcu po przecinku są znaczące. Zapis $5{,}00\ \text{kg}$ mówi, że masę zmierzono do setnych części kilograma.'
  - question: 'Kalkulator pokazał $v = 3{,}478260\ \text{m/s}$, a dane miały po dwie cyfry znaczące. Jak zapiszesz wynik?'
    options:
      - text: '$v \approx 3{,}5\ \text{m/s}$'
        correct: true
      - text: '$v = 3{,}478260\ \text{m/s}$'
        feedback: 'Wynik nie może być dokładniejszy niż dane. Zostaw tyle cyfr znaczących, ile mają dane.'
      - text: '$v \approx 3{,}4\ \text{m/s}$'
        feedback: 'Pierwsza odrzucana cyfra to $7$ – zaokrąglamy w górę.'
```

## Podsumowanie

- **Cyfry znaczące** liczymy od pierwszej cyfry różnej od zera. Zera na początku nie są znaczące, zera w środku i na końcu po przecinku – są.
- Przy zaokrąglaniu decyduje **pierwsza odrzucana cyfra**: 0–4 w dół, 5–9 w górę.
- Odrzucane cyfry **przed przecinkiem** zamieniamy na zera, a **po przecinku** skreślamy. Zero, które zostaje na końcu po zaokrągleniu, zapisujemy.
- Wynik obliczeń podajemy z tyloma cyframi znaczącymi, ile ma **najmniej dokładna** dana. Zaokrąglamy dopiero na końcu.
