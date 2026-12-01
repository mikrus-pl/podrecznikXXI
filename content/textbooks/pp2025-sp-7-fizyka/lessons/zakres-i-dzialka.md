---
title: "Jak odczytać przyrząd? Zakres i działka elementarna"
requirements: ["I.4", "I.5"]
minutes: 45
status: szkic
goals:
  - odczytasz zakres przyrządu i obliczysz jego działkę elementarną,
  - poprawnie odczytasz objętość cieczy w menzurce (menisk, wysokość oka),
  - zmierzysz objętość kamienia metodą zanurzania,
  - dobierzesz przyrząd do pomiaru.
keywords: [zakres, działka elementarna, menzurka, menisk, paralaksa, objętość, dokładność]
---

## 30 mililitrów oleju

Przepis na naleśniki: „dodaj **30 ml** oleju”. W kuchni jest tylko duży dzbanek z miarką, a na nim kreski: 100, 200, 300… Gdzie jest 30 ml? Między dnem a pierwszą kreską – ale gdzie dokładnie?

Każdy przyrząd ma swoje granice. Zanim zaczniesz mierzyć, sprawdź dwie rzeczy: **ile** przyrząd najwięcej zmierzy i **jak dokładnie**.

## Zakres i działka elementarna

```steps
title: Dwie liczby, które musisz znać
steps:
  - icon: 🔝
    text: '**Zakres** to największa wartość, jaką przyrząd może zmierzyć. Linijka szkolna ma zakres 30 cm, a menzurka poniżej – 100 ml.'
  - icon: 📐
    text: '**Działka elementarna** to wartość odpowiadająca odstępowi między dwiema **sąsiednimi** kreskami podziałki. Mówi, jak dokładny jest przyrząd.'
  - text: 'Jak ją obliczyć? Weź dwie kreski z liczbami, np. **10 ml** i **20 ml**. Policz odstępy między nimi – jest ich **5**.'
  - text: 'Różnica między kreskami to $20\ \text{ml} - 10\ \text{ml} = 10\ \text{ml}$. Po podzieleniu na $5$ równych odstępów wychodzi **$2\ \text{ml}$** – pełny rachunek krok po kroku znajdziesz w przykładzie poniżej.'
  - title: Dokładność
    text: 'Przyrząd nie poda wyniku dokładniej niż jego działka. Na linijce z działką 1 mm nie zmierzysz grubości włosa.'
done: Dalej
```

```derivation
title: 'Przykład – działka elementarna menzurki'
intro: 'Dane: sąsiednie liczby na podziałce menzurki to $10\ \text{ml}$ i $20\ \text{ml}$, a między nimi jest $5$ równych odstępów. Szukane: działka elementarna, czyli wartość jednego odstępu.'
task: '\text{działka} = \frac{\text{różnica dwóch liczb na podziałce}}{\text{liczba odstępów między nimi}}'
idea: 'Działka elementarna mówi, ile mililitrów przypada na jeden odstęp między sąsiednimi kreskami. Kreski stoją w równych odstępach, więc bierzemy cały odcinek od $10\ \text{ml}$ do $20\ \text{ml}$ i dzielimy go na tyle równych kawałków, ile jest odstępów.'
steps:
  - eq: '\text{działka} = \frac{20\ \text{ml} - 10\ \text{ml}}{5}'
    op: 'Odejmujemy liczby w liczniku'
    why: 'Różnica mówi, ile wody trzeba dolać, żeby poziom podniósł się od kreski $10\ \text{ml}$ do kreski $20\ \text{ml}$ – tyle mieści cały odcinek.'
  - eq: '\text{działka} = \frac{10\ \text{ml}}{5}'
    op: 'Dzielimy $10\ \text{ml}$ na $5$ odstępów'
    why: 'Odstępy są jednakowe, więc każdy dostaje taką samą część z $10\ \text{ml}$. Dzielimy przez $5$ samą liczbę – $5$ to liczba odstępów, a nie mililitry – więc jednostka $\text{ml}$ zostaje.'
final: '\text{działka} = 2\ \text{ml}'
result: 'Działka elementarna tej menzurki wynosi **$2\ \text{ml}$** – tyle dzieli dwie sąsiednie kreski na podziałce. Dokładniej niż co $2\ \text{ml}$ tą menzurką nie zmierzysz.'
```

```callout
kind: definicja
title: Zakres i działka elementarna
text: '**Zakres** przyrządu to największa wartość, jaką może on zmierzyć. **Działka elementarna** to wartość odpowiadająca najmniejszemu odstępowi na podziałce. Im mniejsza działka, tym dokładniejszy pomiar.'
```

## Menzurka z bliska

Menzurka (cylinder miarowy) to wysokie szklane naczynie z podziałką. Przy odczycie czekają na Ciebie dwie pułapki: **menisk** i **wysokość oka**.

```scene
model: fizyka/menzurka
title: Odczyt menzurki
caption: Dolewaj wody, zmieniaj wysokość oka i wrzuć kamień. Żółta przerywana linia pokazuje, jak biegnie wzrok.
height: 500
params: { naczynie: cylinder }
controls:
  - { id: woda, label: Woda, type: slider, min: 10, max: 90, step: 2, value: 50, unit: ml }
  - { id: oko, label: "Oko: niżej ↔ wyżej", type: slider, min: -1, max: 1, step: 0.1, value: 0 }
  - { id: kamien, label: Wrzuć kamień, type: toggle, value: false }
  - { id: dzialka, label: Pokaż działkę, type: toggle, value: false }
  - { id: odczyt, label: Pokaż odczyt, type: toggle, value: true }
steps:
  - title: Podziałka
    text: Na ściance menzurki jest **podziałka** z liczbami co 10 ml. Między liczbami są krótsze kreski.
    focus: skala
    state: { woda: 50, oko: 0, kamien: false, dzialka: false, odczyt: true }
  - title: Zakres
    text: 'Najwyższa liczba na podziałce to **100 ml** – to **zakres** menzurki. Więcej wody nie zmierzysz.'
    focus: zakres
  - title: Działka elementarna
    text: 'Między kreską 10 ml a 20 ml jest 5 odstępów. Jeden odstęp to $10\ \text{ml} : 5 = 2\ \text{ml}$ – to **działka elementarna**. Żółty pasek pokazuje jedną działkę.'
    focus: dzialka
    state: { dzialka: true }
  - title: Menisk
    text: 'Woda przy ściankach podchodzi lekko do góry, a jej powierzchnia jest wklęsła. To **menisk**. Wynik odczytujemy przy **dolnym brzegu menisku** (żółta kropka).'
    focus: menisk
    state: { dzialka: false }
  - title: Oko za wysoko
    text: 'Patrzysz z góry. Linia wzroku przecina podziałkę **powyżej** menisku – odczytujesz za dużo: **56 ml** zamiast 50 ml.'
    focus: oko
    camera: [-1.3, 1.4, 3.2]
    target: [0.45, 1.0, 0.4]
    state: { oko: 0.9 }
  - title: Oko za nisko
    text: 'Patrzysz z dołu – odczyt jest za mały: **44 ml**. Ten błąd, który bierze się z patrzenia pod kątem, nazywamy **błędem paralaksy**.'
    focus: oko
    camera: [-1.3, 1.4, 3.2]
    target: [0.45, 1.0, 0.4]
    state: { oko: -0.9 }
  - title: Oko na wysokości menisku
    text: 'Oko jest dokładnie na wysokości menisku. Linia wzroku jest pozioma, a odczyt poprawny: **50 ml**. Zawsze pochyl się albo podnieś menzurkę do oczu!'
    focus: oko
    camera: [-1.3, 1.4, 3.2]
    target: [0.45, 1.0, 0.4]
    state: { oko: 0 }
  - title: Objętość kamienia
    text: 'Wrzucamy kamień. Woda podnosi się z **50 ml** do **56 ml**. Kamień wypchnął tyle wody, ile sam zajmuje: $56\ \text{ml} - 50\ \text{ml} = 6\ \text{ml}$ (czyli $6\ \text{cm}^3$).'
    focus: kamien
    camera: [-1.3, 1.3, 3.5]
    target: [0.05, 0.8, 0]
    state: { oko: 0, kamien: true }
parts:
  - id: skala
    name: Podziałka
    text: Kreski i liczby na ściance. Liczby są co 10 ml, a najkrótsze kreski co 2 ml.
  - id: zakres
    name: Zakres
    text: 'Największa wartość na podziałce: **100 ml**. Pomiar większej objętości wymaga większej menzurki albo kilku pomiarów.'
  - id: dzialka
    name: Działka elementarna
    text: 'Odstęp między dwiema sąsiednimi kreskami: **2 ml**. Tej menzurki nie odczytasz dokładniej niż co 2 ml.'
  - id: menisk
    name: Menisk
    text: Wklęsła powierzchnia wody w wąskim naczyniu. Wynik odczytujemy przy **dolnym brzegu** menisku.
  - id: kamien
    name: Kamień
    text: 'Ciało zanurzone w wodzie wypycha tyle wody, ile samo zajmuje. Dlatego objętość kamienia = objętość po wrzuceniu − objętość przed wrzuceniem.'
  - id: oko
    name: Oko i linia wzroku
    text: 'Oko musi być **na wysokości menisku**. Gdy patrzysz z góry, odczytujesz za dużo, a gdy z dołu – za mało (błąd paralaksy).'
```

```callout
kind: uwaga
title: Co jest uproszczone w modelu?
text: Menzurka w modelu jest szersza niż prawdziwa, a oko jest bardzo blisko niej. Dzięki temu błąd paralaksy jest duży i dobrze widoczny. Przy prawdziwej menzurce błąd jest mniejszy – ale wciąż wystarczająco duży, żeby zepsuć pomiar.
```

```derivation
title: 'Przykład – objętość kamienia metodą zanurzania'
intro: 'Dane: przed wrzuceniem kamienia w menzurce było $V_1 = 50\ \text{ml}$ wody, a po zanurzeniu poziom podniósł się do $V_2 = 56\ \text{ml}$. Szukane: objętość kamienia $V$.'
task: 'V = V_2 - V_1'
idea: 'Kamień i woda nie mogą zajmować tego samego miejsca. Zanurzony kamień rozpycha wodę, a ta podnosi się dokładnie o tyle, ile miejsca zajmuje kamień – wystarczy sprawdzić, o ile wzrósł odczyt.'
steps:
  - eq: 'V = 56\ \text{ml} - 50\ \text{ml}'
    op: 'Odejmujemy odczyty'
    why: 'Do kreski $50\ \text{ml}$ sięga sama woda. Wszystko, co przybyło ponad nią, to miejsce zajęte przez kamień – dlatego od odczytu końcowego odejmujemy początkowy.'
  - eq: 'V = 6\ \text{ml}'
    op: 'Zamieniamy mililitry na centymetry sześcienne'
    why: '$1\ \text{ml}$ to dokładnie tyle samo co $1\ \text{cm}^3$ – sześcian o krawędzi $1\ \text{cm}$. Objętość ciał stałych, takich jak kamień, zwykle podajemy w $\text{cm}^3$.'
final: 'V = 6\ \text{ml} = 6\ \text{cm}^3'
```

## Twoja kolej: odczytaj samodzielnie

Wyłącz w modelu „Pokaż odczyt”, ustaw suwakiem dowolną ilość wody i odczytaj wynik. Potem włącz odczyt i sprawdź. Ile razy udało Ci się trafić?

## Który przyrząd wybrać?

Ten sam kamień wrzucamy teraz do **dzbanka z miarką**. Ma on zakres 500 ml i działkę 50 ml.

```scene
model: fizyka/menzurka
title: Kamień w dzbanku z miarką
caption: Wrzuć kamień do dzbanka i porównaj odczyt przed i po wrzuceniu.
height: 440
start: explore
params: { naczynie: dzbanek, oko: 0 }
controls:
  - { id: woda, label: Woda, type: slider, min: 50, max: 450, step: 50, value: 250, unit: ml }
  - { id: kamien, label: Wrzuć kamień, type: toggle, value: false }
  - { id: dzialka, label: Pokaż działkę, type: toggle, value: true }
parts:
  - id: zakres
    name: Zakres dzbanka
    text: 'Dzbanek ma zakres **500 ml** – pięć razy większy niż menzurka.'
  - id: dzialka
    name: Działka dzbanka
    text: 'Działka elementarna dzbanka to **50 ml**. To 25 razy więcej niż w menzurce!'
  - id: kamien
    name: Kamień
    text: 'Kamień ma objętość 6 ml. To dużo mniej niż jedna działka dzbanka – dlatego odczyt się nie zmienia.'
```

```reveal
title: Co się stało?
prompt: Po wrzuceniu kamienia odczyt w dzbanku się nie zmienił. Czy to znaczy, że kamień nie ma objętości?
hint: Porównaj objętość kamienia z działką elementarną dzbanka.
answer: 'Kamień ma objętość 6 ml, a działka dzbanka to 50 ml. Woda podniosła się o mniej niż jedną działkę, więc dzbanek „nie zauważył” zmiany. To nie kamień jest za mały – to **przyrząd jest za mało dokładny**. Do małych objętości wybierz menzurkę z małą działką. Do dużych (np. 2 litry zupy) wystarczy dzbanek.'
```

```callout
kind: zapamietaj
title: Dobór przyrządu
text: 'Wybierz przyrząd, którego **zakres** jest większy niż mierzona wartość, a **działka elementarna** jest dużo mniejsza niż wartość, którą chcesz zmierzyć.'
```

## Doświadczenie do domu: objętość jednej kropli

Kropla wody jest dużo mniejsza niż działka kuchennej miarki. Jak zmierzyć jej objętość? Sposób: zmierz **wiele** kropli naraz.

1. Weź strzykawkę lub miarkę do syropu (np. 5 ml z działką 0,5 ml) i zakraplacz albo słomkę.
2. Kapnij do miarki **100 kropli** wody. Odczytaj objętość – oko na wysokości menisku!
3. Podziel wynik przez 100. Wyszło Ci zapewne kilka setnych mililitra.

```callout
kind: wskazowka
title: Ten sam pomysł co przy wahadle
text: 'Gdy coś jest za małe, żeby zmierzyć to raz, mierzymy **wiele** sztuk naraz i dzielimy: 10 wahnięć, 10 kroków, 100 kropli. Tak samo zmierzysz grubość kartki – zmierz grubość ryzy (500 kartek) i podziel przez 500.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Na termometrze między kreskami z liczbami 20 °C i 30 °C jest 10 odstępów. Jaka jest działka elementarna?'
    options:
      - text: 1 °C
        correct: true
      - text: 10 °C
        feedback: To różnica między liczbami. Trzeba ją jeszcze podzielić przez liczbę odstępów.
      - text: 0,1 °C
    explanation: |
      Najpierw obliczamy różnicę między dwiema liczbami na podziałce:

      $$
      30\ ^\circ\text{C} - 20\ ^\circ\text{C} = 10\ ^\circ\text{C}
      $$

      Następnie dzielimy tę różnicę przez liczbę odstępów ($10$):

      $$
      \frac{10\ ^\circ\text{C}}{10} = 1\ ^\circ\text{C}
      $$
  - question: Jak należy odczytywać objętość wody w menzurce?
    options:
      - text: z oczami na wysokości dolnego brzegu menisku
        correct: true
      - text: patrząc z góry na powierzchnię wody
        feedback: Patrząc z góry, odczytasz za dużo (błąd paralaksy).
      - text: przy górnym brzegu menisku, przy ściance
        feedback: Wodę odczytujemy przy dolnym brzegu menisku.
  - question: W menzurce było 40 ml wody. Po wrzuceniu klucza poziom wzrósł do 47 ml. Jaka jest objętość klucza?
    options:
      - text: 7 cm³
        correct: true
      - text: 47 cm³
        feedback: To objętość wody razem z kluczem.
      - text: 87 cm³
    explanation: |
      Odejmujemy objętość wody przed wrzuceniem klucza od objętości po wrzuceniu:

      $$
      V = 47\ \text{ml} - 40\ \text{ml} = 7\ \text{ml}
      $$

      Ponieważ $1\ \text{ml} = 1\ \text{cm}^3$, zapisujemy wynik w centymetrach sześciennych:

      $$
      7\ \text{ml} = 7\ \text{cm}^3
      $$
  - question: Chcesz odmierzyć 15 ml syropu. Który przyrząd wybierzesz?
    options:
      - text: miarkę 25 ml z działką 1 ml
        correct: true
      - text: dzbanek 1 l z działką 100 ml
        feedback: Działka 100 ml jest dużo większa niż 15 ml.
      - text: wiadro 10 l z działką 1 l
    explanation: Zakres miarki (25 ml) jest większy niż 15 ml, a działka (1 ml) dużo mniejsza.
```

## Podsumowanie

- **Zakres** to największa wartość, jaką zmierzy przyrząd.
- **Działka elementarna** to wartość jednego najmniejszego odstępu na podziałce. Obliczasz ją, dzieląc różnicę dwóch liczb na podziałce przez liczbę odstępów między nimi.
- Ciecz w menzurce odczytujemy przy **dolnym brzegu menisku**, z oczami na jego wysokości – inaczej popełniamy **błąd paralaksy**.
- Objętość bryły mierzymy przez **zanurzenie**: odejmujemy objętość wody przed wrzuceniem od objętości po wrzuceniu.
- Przyrząd dobieramy tak, żeby zakres był wystarczający, a działka odpowiednio mała.
