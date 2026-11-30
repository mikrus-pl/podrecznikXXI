---
title: 'Sprawdzian półroczny: liczby, działania, czas i figury'
requirements: []
minutes: 45
status: szkic
goals:
  - sprawdzisz umiejętności z całego pierwszego półrocza klasy czwartej,
  - połączysz w zadaniach liczby naturalne, cztery działania, obliczenia zegarowe, kalendarzowe, pieniężne i figury geometryczne,
  - ocenisz swoją gotowość i zaplanujesz ewentualną krótką powtórkę przed drugim półroczem.
keywords: [sprawdzian półroczny, liczby naturalne, działania, kolejność działań, czas, pieniądze, figury, obwód, okrąg]
---

## Jak korzystać ze sprawdzianu

Masz już za sobą pięć wielkich rozdziałów klasy czwartej: **liczby naturalne**, **dodawanie i odejmowanie**, **mnożenie i dzielenie**, **czas i pieniądze** oraz **figury na płaszczyźnie**. Ten sprawdzian to świetna okazja, aby zobaczyć, jak wiele już potrafisz!

- Przygotuj kartkę w kratkę, długopis lub ołówek i linijkę – obliczenia pisemne oraz małe rysunki pomocnicze są bardzo mile widziane.
- Zaplanuj około **45 minut** spokojnej pracy.
- Nie spiesz się z odsłanianiem odpowiedzi w zadaniach otwartych – najpierw zapisz całe własne rozwiązanie, a dopiero potem porównaj krok po kroku ze wzorem.

## Część I – test z całego półrocza

Rozwiąż osiem pytań przekrojowych obejmujących wszystkie pięć rozdziałów.

```quiz
title: Sprawdzian półroczny – test (8 pytań)
questions:
  - question: Jaką liczbę otrzymasz po zaokrągleniu liczby 48 630 do tysięcy?
    options:
      - text: '49 000'
        correct: true
      - text: '48 000'
        feedback: Cyfra setek to 6, więc zaokrąglamy w górę!
      - text: '48 600'
        feedback: To zaokrąglenie do setek, a pytamy o tysiące.
      - text: '50 000'
        feedback: To zaokrąglenie do dziesiątek tysięcy.
    explanation: Patrzymy na cyfrę setek (6). Ponieważ 6 należy do grupy 5–9, zaokrąglamy w górę do 49 000.
  - question: Zapisz liczbę rzymską CXLV w systemie dziesiątkowym.
    options:
      - text: '145'
        correct: true
      - text: '165'
        feedback: 'XL oznacza $50 - 10 = 40$, a nie 60 (60 to LX).'
      - text: '155'
      - text: '95'
        feedback: Litera C stoi na początku i oznacza 100.
    explanation: |
      Rozkładamy zapis rzymski na części:

      $$
      \text{C} = 100, \qquad \text{XL} = 40, \qquad \text{V} = 5
      $$

      Dodajemy części razem:

      $$
      100 + 40 + 5 = 145
      $$
  - question: Od pewnej ukrytej liczby odjęto 347 i otrzymano 568. Jaka to była liczba?
    options:
      - text: '915'
        correct: true
      - text: '221'
        feedback: Od ukrytej liczby odejmowano, więc ukryta liczba musiała być większa niż 568! Użyj działania odwrotnego (dodawania).
      - text: '905'
        feedback: 'Sprawdź przeniesienie w słupku jedności ($8 + 7 = 15$) oraz dziesiątek ($6 + 4 + 1 = 11$).'
      - text: '815'
    explanation: |
      Działanie odwrotne do odejmowania to dodawanie:

      $$
      568 + 347 = 915
      $$

      Sprawdzenie:

      $$
      915 - 347 = 568
      $$
  - question: 'Oblicz wartość wyrażenia, pamiętając o kolejności działań: $50 - 3 \cdot (4 + 2^2)$.'
    options:
      - text: '26'
        correct: true
      - text: '32'
        feedback: 'Potęga $2^2$ to $2 \cdot 2$, czyli $4$, więc w nawiasie jest $4 + 4 = 8$, a nie $6$.'
      - text: '376'
        feedback: Najpierw wykonujemy nawias, potem mnożenie, a dopiero na końcu odejmowanie!
      - text: '2'
    explanation: |
      Liczymy zgodnie z kolejnością działań.

      Najpierw potęga w nawiasie:

      $$
      2^2 = 4
      $$

      Następnie dodawanie w nawiasie:

      $$
      4 + 4 = 8
      $$

      Potem mnożenie:

      $$
      3 \cdot 8 = 24
      $$

      Na koniec odejmowanie:

      $$
      50 - 24 = 26
      $$
  - question: Sadownik zebrał 62 jabłka i pakuje je do skrzynek po 8 sztuk. Ile najmniej skrzynek potrzebuje, aby zmieścić WSZYSTKIE jabłka?
    options:
      - text: '8 skrzynek'
        correct: true
      - text: '7 skrzynek'
        feedback: 'W $7$ skrzynkach zmieści się $7 \cdot 8 = 56$ jabłek, więc $6$ jabłek zostanie na ziemi! Potrzeba jeszcze jednej skrzynki.'
      - text: '6 skrzynek'
      - text: '9 skrzynek'
    explanation: '$62 : 8 = 7$ reszty $6$. Siedem skrzynek będzie pełnych, a dla pozostałych $6$ jabłek potrzebna jest ósma skrzynka.'
  - question: Pociąg odjeżdża ze stacji o godzinie 14:35, a podróż trwa 1 godzinę i 45 minut. O której godzinie pociąg dotrze na miejsce?
    options:
      - text: '16:20'
        correct: true
      - text: '15:80'
        feedback: Godzina ma 60 minut! Zamień 80 minut na 1 godzinę i 20 minut.
      - text: '16:10'
      - text: '15:20'
        feedback: Pamiętaj, że po dodaniu 1 godziny jest już 15:35, a dodanie 45 minut przeskakuje kolejną pełną godzinę.
    explanation: |
      Najpierw dodajemy pełną godzinę:

      $$
      14{:}35 + 1\text{ h} = 15{:}35
      $$

      Z $45\text{ min}$ dokładamy $25\text{ min}$ do pełnej godziny:

      $$
      15{:}35 + 25\text{ min} = 16{:}00
      $$

      Zostaje jeszcze $20\text{ min}$, więc pociąg dotrze o:

      $$
      16{:}00 + 20\text{ min} = 16{:}20
      $$
  - question: Który z poniższych prostokątów ma obwód równy 54 cm?
    options:
      - text: Prostokąt o bokach 2 dm i 7 cm
        correct: true
      - text: Prostokąt o bokach 20 cm i 70 cm
        feedback: Obwód tego prostokąta wynosi aż 180 cm.
      - text: Prostokąt o bokach 27 cm i 27 cm
        feedback: To kwadrat o obwodzie 108 cm! 27 cm to połowa obwodu, a nie długość każdego boku.
      - text: Prostokąt o bokach 9 cm i 6 cm
        feedback: 'Obwód wynosi $2 \cdot (9 + 6) = 30\text{ cm}$.'
    explanation: |
      Najpierw zamieniamy decymetry na centymetry:

      $$
      2\text{ dm} = 20\text{ cm}
      $$

      Dodajemy długości dwóch sąsiednich boków:

      $$
      20\text{ cm} + 7\text{ cm} = 27\text{ cm}
      $$

      Mnożymy przez $2$, aby otrzymać cały obwód:

      $$
      2 \cdot 27\text{ cm} = 54\text{ cm}
      $$
  - question: Zaznacz wszystkie zdania prawdziwe z działu „Figury na płaszczyźnie”.
    multiple: true
    options:
      - text: Każdy kwadrat jest prostokątem.
        correct: true
      - text: Jeśli średnica okręgu wynosi 16 cm, to jego promień ma 8 cm.
        correct: true
      - text: 'Środek $S$ należy do okręgu o środku $S$.'
        feedback: Środek należy do koła, ale nie leży na brzegu, czyli na okręgu.
      - text: Kąt prosty jest mniejszy od kąta rozwartego.
        correct: true
```

## Część II – zadania otwarte

Każde z trzech zadań łączy kilka umiejętności z całego półrocza. Rozwiąż je dokładnie na kartce!

```reveal
title: Zadanie otwarte 1 – zakupy w sklepie papierniczym (4 punkty)
prompt: Franek kupił 3 zeszyty po 4 zł 50 gr, 2 ołówki po 2 zł 25 gr oraz cyrkiel za 16 zł. Zapłacił w kasie banknotem 50 zł. Ile reszty otrzymał?
hint: Policz osobno koszt zeszytów i koszt ołówków (zamieniając każde 100 groszy na 1 złoty), dodaj cenę cyrkla, a na koniec odejmij sumę od 50 zł.
idea: 'Policz osobno zeszyty i ołówki – złote i grosze oddzielnie, a każde $100\text{ gr}$ wymieniaj na $1\text{ zł}$. Potem dodaj cyrkiel i odejmij cały rachunek od $50\text{ zł}$.'
steps:
  - eq: '3 \cdot 4\text{ zł} = 12\text{ zł}, \qquad 3 \cdot 50\text{ gr} = 150\text{ gr}'
    op: 'Wymieniamy $100\text{ gr}$ na $1\text{ zł}$'
    why: '$150\text{ gr}$ to więcej niż złotówka: $150\text{ gr} = 1\text{ zł } 50\text{ gr}$.'
  - eq: '12\text{ zł} + 1\text{ zł } 50\text{ gr} = 13\text{ zł } 50\text{ gr}'
  - eq: '2 \cdot 2\text{ zł} = 4\text{ zł}, \qquad 2 \cdot 25\text{ gr} = 50\text{ gr}'
    note: 'Dwa ołówki kosztują razem $4\text{ zł } 50\text{ gr}$.'
    op: 'Dodajemy zeszyty i ołówki'
    why: '$50\text{ gr} + 50\text{ gr}$ to równa złotówka, więc wyjdą same pełne złote.'
  - eq: '13\text{ zł } 50\text{ gr} + 4\text{ zł } 50\text{ gr} = 18\text{ zł}'
    op: 'Doliczamy cyrkiel'
  - eq: '18\text{ zł} + 16\text{ zł} = 34\text{ zł}'
    op: 'Odejmujemy rachunek od $50\text{ zł}$'
final: '50\text{ zł} - 34\text{ zł} = 16\text{ zł}'
result: 'Franek otrzymał **$16\text{ zł}$** reszty.'
```

```reveal
title: Zadanie otwarte 2 – wyjazd harcerski Julii (3 punkty)
prompt: Julia wyjeżdża na obóz harcerski we wtorek 12 maja o godzinie 9:00. Powrót zaplanowano dokładnie 10 dób później, czyli również o godzinie 9:00. Jakiego dnia miesiąca i w jaki dzień tygodnia Julia wróci do domu?
hint: Sprawdź najpierw, ile dni ma maj, żeby dodać 10 dni do daty. Potem użyj dzielenia z resztą przez 7 (liczba dni w tygodniu), aby wyznaczyć dzień tygodnia!
parts:
  - label: 'a) Jakiego dnia miesiąca?'
    idea: 'Maj ma $31$ dni, więc po dodaniu $10$ dni do $12$ maja wciąż jesteśmy w maju.'
    final: '12\text{ maja} + 10\text{ dni} = 22\text{ maja}'
  - label: 'b) W jaki dzień tygodnia?'
    idea: 'Po każdym pełnym tygodniu ($7$ dni) znów wypada wtorek. Podziel $10$ przez $7$ z resztą – reszta mówi, o ile dni przesunąć się za wtorek.'
    steps:
      - eq: '10 : 7 = 1\text{ reszty } 3'
        op: 'Odliczamy $3$ dni po wtorku: środa, czwartek, piątek'
    final: '\text{wtorek} + 3\text{ dni} = \text{piątek}'
result: 'Julia wróci w **piątek 22 maja**.'
```

```reveal
title: Zadanie otwarte 3 – szkolny klomb (4 punkty)
prompt: Staś projektuje prostokątny klomb kwiatowy o wymiarach 4 m na 2 m 50 cm. a) Ile metrów drewnianego obrzeża trzeba kupić, aby otoczyć klomb dookoła? b) W samym środku klombu Staś chce wysypać kamykami okrągłą rabatę o promieniu 80 cm. Czy taka rabata zmieści się wewnątrz klombu bez wychodzenia poza obrzeże? Uzasadnij odpowiedź obliczeniami!
hint: W podpunkcie a zamień wymiary na centymetry, policz obwód i wróć do metrów. W podpunkcie b sprawdź, jaką średnicę ma koło o promieniu 80 cm, i porównaj ją z krótszym bokiem klombu!
parts:
  - label: 'a) Ile metrów obrzeża?'
    idea: 'Obrzeże idzie dookoła klombu, więc liczymy obwód. Zamień wymiary na centymetry, dodaj dwa sąsiednie boki, pomnóż przez $2$ i wróć do metrów.'
    steps:
      - eq: '4\text{ m} = 400\text{ cm}, \qquad 2\text{ m } 50\text{ cm} = 250\text{ cm}'
        op: 'Dodajemy dwa sąsiednie boki'
      - eq: '400\text{ cm} + 250\text{ cm} = 650\text{ cm}'
        op: 'Mnożymy przez $2$'
        why: 'Prostokąt ma dwie pary równych boków, więc obwód to dwa razy suma dwóch sąsiednich boków.'
      - eq: 'O = 2 \cdot 650\text{ cm} = 1300\text{ cm}'
        op: 'Wracamy do metrów: $100\text{ cm} = 1\text{ m}$'
    final: '1300\text{ cm} = 13\text{ m}'
  - label: 'b) Czy rabata się zmieści?'
    idea: 'Sprawdź, jak szerokie jest koło – to jego średnica, czyli dwa promienie – i porównaj ją z krótszym bokiem klombu.'
    steps:
      - eq: 'd = 2 \cdot 80\text{ cm} = 160\text{ cm}'
        op: 'Porównujemy z krótszym bokiem klombu'
        why: 'Jeśli koło mieści się w krótszym boku ($250\text{ cm}$), to w dłuższym ($400\text{ cm}$) zmieści się tym bardziej.'
    final: '160\text{ cm} < 250\text{ cm}'
result: 'Rabata **zmieści się** w klombie – z każdej strony zostanie jeszcze zapas miejsca.'
```

## Co warto powtórzyć?

Sprawdź poniżej, z których rozdziałów masz najmocniejsze punkty, a gdzie warto zrobić jeszcze krótką rozgrzewkę przed drugim półroczem!

| Rozdział | Zadania ze sprawdzianu | Na co zwrócić uwagę? |
| :--- | :--- | :--- |
| 1. Liczby naturalne | pytania 1, 2 | Reguła zaokrąglania (0–4 w dół, 5–9 w górę) i pary odejmowania w zapisie rzymskim (IV, IX, XL, XC) |
| 2. Dodawanie i odejmowanie | pytanie 3, zadanie 1 | Działania odwrotne przy szukaniu ukrytej liczby i staranne przeniesienia w słupkach |
| 3. Mnożenie i dzielenie | pytania 4, 5, zadania 1, 2 | Kolejność działań z potęgami oraz interpretacja reszty z dzielenia w zadaniach z życia |
| 4. Czas i pieniądze | pytanie 6, zadania 1, 2 | Zamiana $1\text{ godz.} = 60\text{ min}$, $1\text{ zł} = 100\text{ gr}$ i liczenie dni tygodnia z resztą przez 7 |
| 5. Figury na płaszczyźnie | pytania 7, 8, zadanie 3 | Jednakowe jednostki w obwodach, relacja kwadrat–prostokąt oraz $d = 2 \cdot r$ |

Gratulacje za wytrwałą pracę przez całe pierwsze półrocze! Przed Tobą drugi semestr – a w nim między innymi ułamki zwykłe, ułamki dziesiętne i pola figur. Wszystko, czego udało się już nauczyć, bardzo się tam przyda!
