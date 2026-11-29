---
title: "Pierwiastek kwadratowy i sześcienny: co właściwie znaczy symbol √?"
requirements: ["kl7-8.1.7"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz geometryczny sens pierwiastka kwadratowego (bok kwadratu) i sześciennego (krawędź sześcianu),'
  - 'obliczysz pierwiastki kwadratowe i sześcienne z liczb całkowitych, ułamków zwykłych, liczb mieszanych i ułamków dziesiętnych,'
  - 'unikniesz klasycznych pułapek z liczbami mieszanymi oraz liczbą cyfr po przecinku w ułamkach dziesiętnych,'
  - 'uzasadnisz, dlaczego pierwiastek sześcienny z liczby ujemnej istnieje, a pierwiastek kwadratowy z liczby ujemnej nie.'
keywords: [pierwiastek kwadratowy, pierwiastek sześcienny, potęgowanie, działanie odwrotne, kwadrat liczby, sześcian liczby, liczba ujemna]
---

## Działanie wsteczne – jak cofnąć potęgowanie?

Wyobraź sobie dwie codzienne zagadki:

1. Projektujesz kwadratowy pokój o polu $36\ \text{m}^2$. Jaką długość ma każdy z jego boków?
2. Pakujesz prezent do sześciennego pudełka o objętości $64\ \text{cm}^3$. Jaką długość ma krawędź tego pudełka?

```scene
model: matematyka/pierwiastek-kwadrat-i-szacowanie
title: Bok kwadratu i krawędź sześcianu
caption: 'Przesuń suwak – figura rośnie, a jej bok (krawędź) to pierwiastek z pola (z objętości). Sześcian narysowano w rzucie ukośnym.'
height: 440
params: { tryb: kwadrat, bok: 6, pokaz: 1, jedn: m }
controls:
  - { id: bok, label: 'Bok / krawędź', type: slider, min: 1, max: 10, step: 1, value: 6 }
  - id: tryb
    label: Figura
    type: choice
    value: kwadrat
    options: [{ value: kwadrat, label: kwadrat }, { value: szescian, label: sześcian }]
steps:
  - title: Pokój o polu 36 m²
    text: 'Kwadratowy pokój ma pole $36\ \text{m}^2$ – każda kratka to $1\ \text{m}^2$. Policz kratki wzdłuż jednego boku, zanim klikniesz dalej.'
    state: { tryb: kwadrat, bok: 6, pokaz: 0, jedn: m }
  - title: Bok to pierwiastek kwadratowy
    text: 'W rzędzie jest $6$ kratek i rzędów też jest $6$, bo $6 \cdot 6 = 36$. Bok ma $6\ \text{m}$ – zapisujemy $\sqrt{36} = 6$.'
    state: { tryb: kwadrat, bok: 6, pokaz: 1, jedn: m }
  - title: Inny kwadrat
    text: 'Kwadrat o polu $9$ ma bok $3$, bo $3 \cdot 3 = 9$. Czyli $\sqrt{9} = 3$. Przesuń suwak i odczytaj kolejne pary: pole i bok.'
    state: { tryb: kwadrat, bok: 3, pokaz: 1, jedn: '' }
  - title: Pudełko o objętości 64 cm³
    text: 'Sześcienne pudełko mieści $64$ kostki po $1\ \text{cm}^3$. Ile kostek leży wzdłuż jednej krawędzi?'
    state: { tryb: szescian, bok: 4, pokaz: 0, jedn: cm }
  - title: Krawędź to pierwiastek sześcienny
    text: 'Wzdłuż każdej krawędzi leżą $4$ kostki, bo $4 \cdot 4 \cdot 4 = 64$. Krawędź ma $4\ \text{cm}$ – zapisujemy $\sqrt[3]{64} = 4$.'
    state: { tryb: szescian, bok: 4, pokaz: 1, jedn: cm }
  - title: Twoja kolej
    text: 'Sześcian o krawędzi $5$ ma $5 \cdot 5 \cdot 5 = 125$ kostek, więc $\sqrt[3]{125} = 5$. Zmieniaj suwak i przełączaj figurę – tak powstaje cała tablica kwadratów i sześcianów.'
    state: { tryb: szescian, bok: 5, pokaz: 1, jedn: '' }
parts:
  - id: pole
    name: Pole albo objętość
    text: 'Liczba kratek w kwadracie (kostek w sześcianie). To ona stoi pod znakiem pierwiastka.'
  - id: bok
    name: Bok albo krawędź
    text: 'Długość boku kwadratu to $\sqrt{\text{pole}}$, a długość krawędzi sześcianu to $\sqrt[3]{\text{objętość}}$.'
  - id: zapis
    name: Zapis
    text: 'Potęgowanie i pierwiastkowanie to ta sama zależność czytana w dwie strony: $6^2 = 36$ i $\sqrt{36} = 6$.'
```

W pierwszej zagadce szukasz dodatniej liczby, która pomnożona przez samą siebie da $36$. Łatwo sprawdzić, że $6 \cdot 6 = 36$, czyli $6^2 = 36$. Bok pokoju ma więc $6\ \text{m}$.

W drugiej zagadce szukasz liczby, która pomnożona przez siebie trzykrotnie da $64$. Ponieważ $4 \cdot 4 \cdot 4 = 64$, czyli $4^3 = 64$, krawędź pudełka ma $4\ \text{cm}$.

Właśnie to robi **pierwiastkowanie** – cofa potęgowanie! Tak jak odejmowanie cofa dodawanie, a dzielenie cofa mnożenie, tak pierwiastek kwadratowy cofa podnoszenie do kwadratu, a pierwiastek sześcienny cofa podnoszenie do sześcianu.

```callout
kind: definicja
title: Pierwiastek kwadratowy i pierwiastek sześcienny
text: |-
  **Pierwiastkiem kwadratowym** (drugiego stopnia) z nieujemnej liczby $a$ nazywamy taką **nieujemną** liczbę $b$, której kwadrat jest równy $a$:

  $$\sqrt{a} = b \quad \text{oznacza} \quad b^2 = a \quad (a \ge 0,\ b \ge 0)$$

  **Pierwiastkiem sześciennym** (trzeciego stopnia) z dowolnej liczby $a$ nazywamy taką liczbę $b$, której sześcian jest równy $a$:

  $$\sqrt[3]{a} = b \quad \text{oznacza} \quad b^3 = a$$
```

Zwróć uwagę na bardzo ważny szczegół w definicji pierwiastka kwadratowego: wynik **musi być nieujemny**! Chociaż $(-6)^2 = 36$, to symbol $\sqrt{36}$ oznacza wyłącznie $+6$, nigdy $-6$. Skąd taka umowa? Dzięki niej wyrażenie $\sqrt{36}$ ma jedną konkretną wartość (długość boku kwadratu!), a nie dwie różne odpowiedzi naraz.

Jeśli jednak minus stoi **przed** symbolem pierwiastka, po prostu dopisujemy go do wyniku:
$$
-\sqrt{36} = -6
$$
Ten zapis oznacza liczbę przeciwną do $\sqrt{36}$ i jest jak najbardziej poprawny.

## Tablica kwadratów i sześcianów, które warto mieć w głowie

Znajomość kilkunastu pierwszych kwadratów i kilku sześcianów oszczędza mnóstwo czasu w zadaniach i pozwala natychmiast rozpoznawać dokładne pierwiastki.

| Liczba $n$ | Kwadrat $n^2$ | Pierwiastek kwadratowy | Sześcian $n^3$ | Pierwiastek sześcienny |
| :---: | :---: | :---: | :---: | :---: |
| $0$ | $0$ | $\sqrt{0} = 0$ | $0$ | $\sqrt[3]{0} = 0$ |
| $1$ | $1$ | $\sqrt{1} = 1$ | $1$ | $\sqrt[3]{1} = 1$ |
| $2$ | $4$ | $\sqrt{4} = 2$ | $8$ | $\sqrt[3]{8} = 2$ |
| $3$ | $9$ | $\sqrt{9} = 3$ | $27$ | $\sqrt[3]{27} = 3$ |
| $4$ | $16$ | $\sqrt{16} = 4$ | $64$ | $\sqrt[3]{64} = 4$ |
| $5$ | $25$ | $\sqrt{25} = 5$ | $125$ | $\sqrt[3]{125} = 5$ |
| $6$ | $36$ | $\sqrt{36} = 6$ | $216$ | $\sqrt[3]{216} = 6$ |
| $7$ | $49$ | $\sqrt{49} = 7$ | $343$ | $\sqrt[3]{343} = 7$ |
| $8$ | $64$ | $\sqrt{64} = 8$ | $512$ | $\sqrt[3]{512} = 8$ |
| $9$ | $81$ | $\sqrt{81} = 9$ | $729$ | $\sqrt[3]{729} = 9$ |
| $10$ | $100$ | $\sqrt{100} = 10$ | $1000$ | $\sqrt[3]{1000} = 10$ |

Dodatkowo bardzo często pojawiają się kwadraty liczb od $11$ do $15$ oraz $20$ i $25$:
- $\sqrt{121} = 11$, $\sqrt{144} = 12$, $\sqrt{169} = 13$, $\sqrt{196} = 14$, $\sqrt{225} = 15$,
- $\sqrt{400} = 20$, $\sqrt{625} = 25$, $\sqrt{900} = 30$.

```callout
kind: ciekawostka
title: Skąd wziął się symbol √?
text: 'Znak pierwiastka to stylizowana mała litera **r** od łacińskiego słowa *radix*, czyli „korzeń”. Matematycy przez wieki pytali o „korzeń” potęgi, czyli liczbę, z której potęga wyrosła. Z czasem kreskę nad liczbą przedłużono, żeby wyraźnie było widać, co dokładnie znajduje się pod pierwiastkiem.'
```

## Pierwiastki z ułamków zwykłych, liczb mieszanych i dziesiętnych

Jak obliczyć pierwiastek z ułamka zwykłego, na przykład $\sqrt{\frac{9}{25}}$? Pomyśl, co dzieje się przy podnoszeniu ułamka do potęgi: osobno potęgujemy licznik i osobno mianownik! Dlatego cofając potęgowanie, osobno pierwiastkujemy licznik i mianownik:
$$
\sqrt{\frac{9}{25}} = \frac{3}{5}, \quad \text{bo} \quad \left(\frac{3}{5}\right)^2 = \frac{9}{25}
$$
$$
\sqrt[3]{\frac{8}{125}} = \frac{2}{5}, \quad \text{bo} \quad \left(\frac{2}{5}\right)^3 = \frac{8}{125}
$$

A co z **liczbami mieszanymi** i **ułamkami dziesiętnymi**? Tu czekają dwie najsłynniejsze pułapki szkolne – poznaj je raz, a nigdy w nie nie wpadniesz!

```steps
title: Jak bezpiecznie pierwiastkować ułamki i liczby mieszane?
steps:
  - icon: '1️⃣'
    title: 'Liczbę mieszaną ZAWSZE zamień na ułamek niewłaściwy'
    text: 'Masz obliczyć $\sqrt{2\frac{1}{4}}$. Nie wolno wyciągać pierwiastka osobno z $2$ i osobno z $\frac{1}{4}$! Zamieniamy na ułamek niewłaściwy: $2\frac{1}{4} = \frac{9}{4}$. Dopiero teraz pierwiastkujemy: $\sqrt{\frac{9}{4}} = \frac{3}{2} = 1\frac{1}{2}$. Sprawdzenie: $\left(\frac{3}{2}\right)^2 = \frac{9}{4} = 2\frac{1}{4}$.'
  - icon: '2️⃣'
    title: 'Tak samo postępuj przy pierwiastku sześciennym'
    text: 'Dla $\sqrt[3]{3\frac{3}{8}}$ najpierw zamieniamy: $3\frac{3}{8} = \frac{27}{8}$. Teraz widać dokładne sześciany: $\sqrt[3]{\frac{27}{8}} = \frac{3}{2} = 1\frac{1}{2}$.'
  - icon: '3️⃣'
    title: 'W ułamku dziesiętnym policz cyfry po przecinku'
    text: 'Gdy mnożysz $0{,}2 \cdot 0{,}2$, wynik ma $1 + 1 = 2$ cyfry po przecinku: $0{,}04$. Dlatego $\sqrt{0{,}04} = 0{,}2$, ale $\sqrt{0{,}4}$ NIE jest równe $0{,}2$! Przy pierwiastku kwadratowym liczba cyfr po przecinku dzieli się na pół: $\sqrt{0{,}49} = 0{,}7$, $\sqrt{1{,}44} = 1{,}2$, $\sqrt{0{,}0009} = 0{,}03$.'
  - icon: '4️⃣'
    title: 'Dla pierwiastka sześciennego cyfry po przecinku dzielą się na 3'
    text: 'Ponieważ $0{,}2 \cdot 0{,}2 \cdot 0{,}2 = 0{,}008$ (trzy cyfry po przecinku), mamy $\sqrt[3]{0{,}008} = 0{,}2$ oraz $\sqrt[3]{0{,}027} = 0{,}3$. Jeśli masz wątpliwość, zawsze zamień ułamek dziesiętny na zwykły: $\sqrt[3]{0{,}125} = \sqrt[3]{\frac{125}{1000}} = \frac{5}{10} = 0{,}5$.'
done: Znam obie pułapki!
```

```callout
kind: uwaga
title: Pułapka ułamków dziesiętnych!
text: '$\sqrt{0{,}4} \neq 0{,}2$, ponieważ $0{,}2^2 = 0{,}04$, a nie $0{,}4$! Podobnie $\sqrt{0{,}9} \neq 0{,}3$ (bo $0{,}3^2 = 0{,}09$) oraz $\sqrt[3]{0{,}08} \neq 0{,}2$ (bo $0{,}2^3 = 0{,}008$). Zawsze sprawdź wynik w pamięci, podnosząc go z powrotem do potęgi!'
```

## Liczby ujemne pod pierwiastkiem – kiedy wolno, a kiedy nie?

Spróbuj obliczyć $\sqrt{-4}$. Szukamy liczby, której kwadrat wynosi $-4$. Sprawdźmy wszystkie możliwości:
- dodatnia razy dodatnia daje dodatnią, np. $2 \cdot 2 = +4$;
- ujemna razy ujemna też daje dodatnią, np. $(-2) \cdot (-2) = +4$;
- zero razy zero daje $0$.

Kwadrat żadnej znanej nam liczby nie jest ujemny! Dlatego **pierwiastek kwadratowy z liczby ujemnej nie istnieje** (w zbiorze liczb rzeczywistych). Zapis $\sqrt{-4}$ czy $\sqrt{-25}$ nie ma wartości liczbowej.

Zupełnie inaczej jest w przypadku **pierwiastka sześciennego**! Sprawdźmy $\sqrt[3]{-8}$:
$$
(-2)^3 = (-2) \cdot (-2) \cdot (-2) = 4 \cdot (-2) = -8
$$
Trzy minusy mnożone przez siebie dają minus! Zatem:
- $\sqrt[3]{-8} = -2$,
- $\sqrt[3]{-27} = -3$,
- $\sqrt[3]{-1000} = -10$,
- $\sqrt[3]{-\frac{1}{64}} = -\frac{1}{4}$,
- $\sqrt[3]{-0{,}001} = -0{,}1$.

```callout
kind: zapamietaj
title: Znak liczby pod pierwiastkiem
text: 'Pod pierwiastkiem **kwadratowym** $\sqrt{\phantom{x}}$ może stać tylko liczba **nieujemna** ($\ge 0$). Pod pierwiastkiem **sześciennym** $\sqrt[3]{\phantom{x}}$ może stać **każda** liczba – dodatnia, zero albo ujemna (a minus można po prostu przenieść przed pierwiastek: $\sqrt[3]{-a} = -\sqrt[3]{a}$).'
```

## Ćwiczenia do samodzielnego sprawdzenia

```match
title: Połącz pierwiastek z jego dokładną wartością
pairs:
  - { left: '$\sqrt{169}$', right: '$13$' }
  - { left: '$\sqrt{0{,}09}$', right: '$0{,}3$' }
  - { left: '$\sqrt{2\frac{1}{4}}$', right: '$1\frac{1}{2}$' }
  - { left: '$\sqrt[3]{-64}$', right: '$-4$' }
  - { left: '$\sqrt[3]{0{,}008}$', right: '$0{,}2$' }
  - { left: '$-\sqrt{49}$', right: '$-7$' }
```

```reveal
title: Zadanie 1 – oblicz z uzasadnieniem
prompt: 'Oblicz wartości wyrażeń: a) $\sqrt{1\frac{7}{9}}$, b) $\sqrt[3]{-3\frac{3}{8}}$, c) $\sqrt{0{,}0144}$, d) $\sqrt{81} + \sqrt[3]{-27}$.'
hint: 'Liczby mieszane zamień najpierw na ułamki niewłaściwe. W podpunkcie c) zwróć uwagę, że $0{,}0144$ ma cztery cyfry po przecinku.'
answer: 'a) $\sqrt{1\frac{7}{9}} = \sqrt{\frac{16}{9}} = \frac{4}{3} = 1\frac{1}{3}$, bo $\left(\frac{4}{3}\right)^2 = \frac{16}{9}$. b) $\sqrt[3]{-3\frac{3}{8}} = \sqrt[3]{-\frac{27}{8}} = -\frac{3}{2} = -1\frac{1}{2}$. c) $\sqrt{0{,}0144} = 0{,}12$, bo $0{,}12 \cdot 0{,}12 = 0{,}0144$ (dwie cyfry po przecinku w wyniku, cztery w kwadracie). d) $\sqrt{81} + \sqrt[3]{-27} = 9 + (-3) = 6$.'
```

```reveal
title: Zadanie 2 – akwarium i mata pod akwarium
prompt: 'Sześcienne akwarium ma pojemność $27$ litrów (czyli $27\ \text{dm}^3$). Jaką długość ma krawędź tego akwarium i jakie jest pole kwadratowej maty, którą trzeba podłożyć pod jego dno?'
hint: 'Objętość sześcianu o krawędzi $a$ to $V = a^3$, więc krawędź znajdziesz za pomocą pierwiastka sześciennego.'
answer: 'Krawędź akwarium wynosi $a = \sqrt[3]{27\ \text{dm}^3} = 3\ \text{dm} = 30\ \text{cm}$. Dno akwarium jest kwadratem o boku $3\ \text{dm}$, więc pole maty wynosi $P = 3^2 = 9\ \text{dm}^2$ (czyli $900\ \text{cm}^2$).'
```

## Sprawdź się

```quiz
title: 'Sprawdź, jak rozumiesz pierwiastki kwadratowe i sześcienne'
questions:
  - question: 'Ile wynosi wartość wyrażenia $\sqrt{1\frac{9}{16}}$?'
    options:
      - text: '$1\frac{1}{4}$'
        correct: true
      - text: '$1\frac{3}{4}$'
        feedback: 'Nie wyciągamy osobno pierwiastka z $1$ i osobno z $\frac{9}{16}$! Najpierw zamień liczbę mieszaną na ułamek niewłaściwy: $1\frac{9}{16} = \frac{25}{16}$.'
      - text: '$\frac{25}{16}$'
        feedback: 'To dopiero liczba pod pierwiastkiem zapisana jako ułamek niewłaściwy – teraz wyciągnij pierwiastek z $25$ i z $16$.'
      - text: '$1\frac{3}{8}$'
        feedback: 'Sprawdź kwadrat: $\left(\frac{5}{4}\right)^2 = \frac{25}{16} = 1\frac{9}{16}$.'
  - question: 'Która z poniższych równości jest PRAWDZIWA?'
    options:
      - text: '$\sqrt{0{,}04} = 0{,}2$'
        correct: true
      - text: '$\sqrt{0{,}4} = 0{,}2$'
        feedback: 'Sprawdź przez mnożenie: $0{,}2 \cdot 0{,}2 = 0{,}04$, a nie $0{,}4$!'
      - text: '$\sqrt{0{,}004} = 0{,}02$'
        feedback: 'Sprawdź: $0{,}02 \cdot 0{,}02 = 0{,}0004$ (cztery cyfry po przecinku), a nie $0{,}004$.'
      - text: '$\sqrt{49} = -7$'
        feedback: 'Pierwiastek kwadratowy jest z definicji liczbą nieujemną, więc $\sqrt{49} = 7$.'
  - question: 'Które z poniższych wyrażeń NIE ma wartości liczbowej w zbiorze liczb rzeczywistych?'
    options:
      - text: '$\sqrt{-16}$'
        correct: true
      - text: '$-\sqrt{16}$'
        feedback: 'Tu minus stoi przed pierwiastkiem, więc wynik istnieje i wynosi $-4$.'
      - text: '$\sqrt[3]{-8}$'
        feedback: 'Pierwiastek sześcienny z liczby ujemnej istnieje: $(-2)^3 = -8$, więc $\sqrt[3]{-8} = -2$.'
      - text: '$\sqrt{0}$'
        feedback: 'Zero do kwadratu daje zero, więc $\sqrt{0} = 0$.'
  - question: 'Ile wynosi wartość wyrażenia $\sqrt[3]{-125} + \sqrt{0{,}36}$?'
    options:
      - text: '$-4{,}4$'
        correct: true
      - text: '$-5{,}6$'
        feedback: 'Uważaj na znaki przy dodawaniu: $-5 + 0{,}6 = -4{,}4$, nie $-5{,}6$!'
      - text: '$5{,}6$'
        feedback: 'Pierwiastek sześcienny z $-125$ jest ujemny: $\sqrt[3]{-125} = -5$.'
      - text: '$-4{,}94$'
        feedback: 'Sprawdź pierwiastek z $0{,}36$: to $0{,}6$, bo $0{,}6 \cdot 0{,}6 = 0{,}36$ (nie $0{,}06$).'
  - question: 'Kwadratowa działka ma pole $225\ \text{m}^2$. Ile metrów ogrodzenia potrzeba, aby ją otoczyć ze wszystkich czterech stron?'
    options:
      - text: '$60\ \text{m}$'
        correct: true
      - text: '$15\ \text{m}$'
        feedback: '$15\ \text{m}$ to długość tylko jednego boku kwadratu. Obwód składa się z czterech równych boków!'
      - text: '$45\ \text{m}$'
        feedback: 'Kwadrat ma cztery boki po $15\ \text{m}$: $4 \cdot 15 = 60\ \text{m}$.'
      - text: '$900\ \text{m}$'
        feedback: 'Nie mnożymy pola przez $4$ – najpierw wyznacz bok jako $\sqrt{225} = 15\ \text{m}$.'
```

## Podsumowanie

- **Pierwiastek kwadratowy $\sqrt{a}$** dla $a \ge 0$ to nieujemna liczba, której kwadrat wynosi $a$ (bok kwadratu o polu $a$).
- **Pierwiastek sześcienny $\sqrt[3]{a}$** to liczba, której sześcian wynosi $a$ (krawędź sześcianu o objętości $a$).
- **Liczby mieszane** pod pierwiastkiem zawsze najpierw zamieniamy na ułamki niewłaściwe (np. $\sqrt{2\frac{1}{4}} = \sqrt{\frac{9}{4}} = \frac{3}{2}$).
- W **ułamkach dziesiętnych** zawsze sprawdzamy liczbę cyfr po przecinku przez podniesienie wyniku z powrotem do potęgi ($\sqrt{0{,}04} = 0{,}2$, $\sqrt[3]{0{,}008} = 0{,}2$).
- **Liczba ujemna** może stać pod pierwiastkiem sześciennym ($\sqrt[3]{-8} = -2$), ale nie może stać pod pierwiastkiem kwadratowym ($\sqrt{-4}$ nie istnieje).
