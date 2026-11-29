---
title: "Mnożenie i dzielenie pierwiastków oraz wielka pułapka dodawania"
requirements: ["kl7-8.1.9", "kl7-8.1.9.a", "kl7-8.1.9.b", "kl7-8.5.3.d"]
minutes: 45
status: szkic
goals:
  - 'zastosujesz w dwie strony własności pierwiastka z iloczynu i ilorazu (dla pierwiastków kwadratowych i sześciennych),'
  - 'pomnożysz i podzielisz pierwiastki tego samego stopnia bez użycia kalkulatora,'
  - 'wyjaśnisz za pomocą kontrprzykładu, dlaczego pierwiastka z sumy lub różnicy NIE wolno rozbijać na osobne pierwiastki,'
  - 'zastosujesz regułę $(\sqrt{a})^2 = a$ oraz $(\sqrt[3]{a})^3 = a$ w rachunkach.'
keywords: [pierwiastek iloczynu, pierwiastek ilorazu, mnożenie pierwiastków, dzielenie pierwiastków, kontrprzykład, pułapka dodawania]
---

## Dwa sposoby na to samo działanie

Spróbuj obliczyć w pamięci dwa działania:
$$
\sqrt{4 \cdot 9} \qquad \text{oraz} \qquad \sqrt{4} \cdot \sqrt{9}
$$
W pierwszym najpierw mnożymy pod pierwiastkiem: $\sqrt{36} = 6$. W drugim najpierw wyciągamy pierwiastki, a potem mnożymy: $2 \cdot 3 = 6$. Wyniki są **identyczne**!

Sprawdźmy jeszcze dzielenie:
$$
\sqrt{\frac{100}{25}} = \sqrt{4} = 2 \qquad \text{oraz} \qquad \frac{\sqrt{100}}{\sqrt{25}} = \frac{10}{5} = 2
$$
Znów ten sam wynik! A dla pierwiastków sześciennych?
$$
\sqrt[3]{8 \cdot 27} = \sqrt[3]{216} = 6 \qquad \text{oraz} \qquad \sqrt[3]{8} \cdot \sqrt[3]{27} = 2 \cdot 3 = 6
$$

```scene
model: matematyka/pierwiastek-kwadrat-i-szacowanie
title: Dlaczego pierwiastek z iloczynu to iloczyn pierwiastków?
caption: 'Duży kwadrat układamy z jednakowych kwadratowych płytek. Odsłaniaj etapy suwakiem i zmieniaj liczby.'
height: 440
params: { tryb: iloczyn, para: '4,9', pokaz: 0 }
controls:
  - id: para
    label: Iloczyn pod pierwiastkiem
    type: choice
    value: '4,9'
    options:
      - { value: '4,9', label: '4 · 9' }
      - { value: '9,16', label: '9 · 16' }
      - { value: '4,25', label: '4 · 25' }
      - { value: '16,25', label: '16 · 25' }
  - { id: pokaz, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: Jedna płytka
    text: 'Kwadratowa płytka ma pole $4$, więc jej bok to $\sqrt{4} = 2$.'
    state: { para: '4,9', pokaz: 0 }
  - title: Rząd płytek
    text: 'Układamy $3$ płytki obok siebie. Rząd ma długość $3 \cdot 2 = 6$.'
    state: { para: '4,9', pokaz: 1 }
  - title: Trzy rzędy
    text: 'Trzy takie rzędy to $3 \cdot 3 = 9$ płytek. Każda ma pole $4$, więc duży kwadrat ma pole $4 \cdot 9 = 36$.'
    state: { para: '4,9', pokaz: 2 }
  - title: Bok dużego kwadratu
    text: 'Bok dużego kwadratu to $\sqrt{4 \cdot 9} = \sqrt{36} = 6$. Ten sam bok to $3$ płytki po $2$, czyli $\sqrt{4} \cdot \sqrt{9} = 2 \cdot 3 = 6$.'
    state: { para: '4,9', pokaz: 3 }
  - title: Większe liczby
    text: 'Płytka o polu $16$ (bok $4$), a płytek $25$ – po $5$ w rzędzie. Bok całości: $\sqrt{16 \cdot 25} = \sqrt{16} \cdot \sqrt{25} = 4 \cdot 5 = 20$.'
    state: { para: '16,25', pokaz: 3 }
parts:
  - id: plytka
    name: Płytka
    text: 'Mały kwadrat o polu równym pierwszemu czynnikowi. Jej bok to pierwiastek z tego czynnika.'
  - id: pole
    name: Duży kwadrat
    text: 'Liczba płytek to drugi czynnik, więc pole dużego kwadratu jest iloczynem obu liczb.'
  - id: bok
    name: Bok
    text: 'Liczba płytek w rzędzie razy bok jednej płytki – czyli iloczyn dwóch pierwiastków.'
  - id: zapis
    name: Rachunek
    text: 'Ten sam bok policzony na dwa sposoby daje ten sam wynik.'
```

To nie przypadek! Skoro przy potęgowaniu iloczynu i ilorazu możemy rozdzielać potęgę na każdy czynnik osobno ($(x \cdot y)^2 = x^2 \cdot y^2$), to cofając potęgowanie – czyli pierwiastkując – również możemy rozdzielać lub łączyć czynniki pod wspólnym dachem pierwiastka!

```callout
kind: definicja
title: Pierwiastek z iloczynu i pierwiastek z ilorazu
text: |-
  Dla liczb nieujemnych $a \ge 0$ i $b \ge 0$ (oraz $b > 0$ w mianowniku):

  $$\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b} \qquad \text{oraz} \qquad \sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}$$

  Analogicznie dla pierwiastków sześciennych (dla dowolnych liczb $a$ i $b$, przy $b \neq 0$ w mianowniku):

  $$\sqrt[3]{a \cdot b} = \sqrt[3]{a} \cdot \sqrt[3]{b} \qquad \text{oraz} \qquad \sqrt[3]{\frac{a}{b}} = \frac{\sqrt[3]{a}}{\sqrt[3]{b}}$$
```

## Siła tych wzorów: działają w OBIE strony!

Zapis z równością działa w dwie strony – w zależności od tego, co w danym zadaniu jest wygodniejsze.

### Kierunek 1: Rozbijamy wielką liczbę na łatwe kawałki

Zamiast zgadywać, jaka liczba do kwadratu daje $3600$ albo $16 \cdot 25$, rozbijamy iloczyn na dwa osobne pierwiastki:
- $\sqrt{3600} = \sqrt{36 \cdot 100} = \sqrt{36} \cdot \sqrt{100} = 6 \cdot 10 = 60$,
- $\sqrt{16 \cdot 25} = \sqrt{16} \cdot \sqrt{25} = 4 \cdot 5 = 20$,
- $\sqrt[3]{-27\,000} = \sqrt[3]{-27 \cdot 1000} = \sqrt[3]{-27} \cdot \sqrt[3]{1000} = (-3) \cdot 10 = -30$,
- $\sqrt{\frac{49}{81}} = \frac{\sqrt{49}}{\sqrt{81}} = \frac{7}{9}$.

### Kierunek 2: Łączymy dwa „brzydkie” pierwiastki pod jeden wspólny dach

Ani $\sqrt{2}$, ani $\sqrt{18}$ nie jest liczbą całkowitą. Gdy jednak mnożymy je przez siebie, wystarczy zaprosić obie liczby pod jeden znak pierwiastka:
- $\sqrt{2} \cdot \sqrt{18} = \sqrt{2 \cdot 18} = \sqrt{36} = 6$,
- $\sqrt{3} \cdot \sqrt{12} = \sqrt{3 \cdot 12} = \sqrt{36} = 6$,
- $\frac{\sqrt{50}}{\sqrt{2}} = \sqrt{\frac{50}{2}} = \sqrt{25} = 5$,
- $\sqrt[3]{4} \cdot \sqrt[3]{16} = \sqrt[3]{4 \cdot 16} = \sqrt[3]{64} = 4$,
- $\frac{\sqrt[3]{81}}{\sqrt[3]{3}} = \sqrt[3]{\frac{81}{3}} = \sqrt[3]{27} = 3$.

Szczególnie pożyteczny jest przypadek, gdy mnożymy taki sam pierwiastek przez siebie:
$$
\sqrt{7} \cdot \sqrt{7} = (\sqrt{7})^2 = \sqrt{49} = 7
$$
Ogólnie: dla każdego $a \ge 0$ mamy $(\sqrt{a})^2 = a$, a dla każdej liczby $a$ mamy $(\sqrt[3]{a})^3 = a$.

```callout
kind: uwaga
title: Tylko pierwiastki tego samego stopnia!
text: 'Pod jeden znak pierwiastka wolno łączyć **wyłącznie pierwiastki tego samego stopnia**: kwadratowy z kwadratowym albo sześcienny z sześciennym. Wyrażenia $\sqrt{2} \cdot \sqrt[3]{4}$ NIE można zapisać ani jako $\sqrt{8}$, ani jako $\sqrt[3]{8}$!'
```

## Wielka pułapka dodawania – moc kontrprzykładu!

Skoro rozbijanie działa tak pięknie przy mnożeniu i dzieleniu, wielu uczniów kusi, żeby napisać to samo dla dodawania:
$$
\sqrt{a + b} \stackrel{?}{=} \sqrt{a} + \sqrt{b}
$$

**Zatrzymaj się i sprawdź!** W matematyce, jeśli podejrzewasz, że jakiś wzór nie działa, wystarczy znaleźć **jeden** konkretny zestaw liczb, dla którego lewa i prawa strona dają różne wyniki. Taki przykład nazywamy **kontrprzykładem** – i on natychmiast obala nieprawdziwą regułę.

```scene
model: matematyka/pierwiastek-kwadrat-i-szacowanie
title: Kontrprzykład – suma pod pierwiastkiem
caption: 'Niebieskie i fioletowe kratki to te same kratki przed przełożeniem i po nim. Różowy kolor oznacza błędny rachunek.'
height: 440
params: { tryb: suma, para: '9,16', pokaz: 0 }
controls:
  - id: para
    label: Suma pod pierwiastkiem
    type: choice
    value: '9,16'
    options:
      - { value: '9,16', label: '9 + 16' }
      - { value: '36,64', label: '36 + 64' }
  - { id: pokaz, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: Dwa kwadraty
    text: 'Kwadrat o polu $9$ ma bok $\sqrt{9} = 3$, a kwadrat o polu $16$ ma bok $\sqrt{16} = 4$.'
    state: { para: '9,16', pokaz: 0 }
  - title: Sklejamy pola
    text: 'Przekładamy wszystkie kratki do jednego kwadratu. Jest ich $9 + 16 = 25$, więc nowy kwadrat ma bok $\sqrt{25} = 5$.'
    state: { para: '9,16', pokaz: 1 }
  - title: Porównaj boki
    text: 'Bok nowego kwadratu to $\sqrt{9 + 16} = 5$. Suma boków dwóch kwadratów to $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$. A przecież $5 \neq 7$!'
    state: { para: '9,16', pokaz: 2 }
  - title: Co by było, gdyby…
    text: 'Kwadrat o boku $7$ miałby pole $7 \cdot 7 = 49$ – prawie dwa razy więcej kratek, niż mamy. Pierwiastka z sumy nie wolno rozbijać.'
    state: { para: '9,16', pokaz: 3 }
  - title: Drugi kontrprzykład
    text: '$\sqrt{36 + 64} = \sqrt{100} = 10$, a $\sqrt{36} + \sqrt{64} = 6 + 8 = 14$. Znowu dwa różne wyniki.'
    state: { para: '36,64', pokaz: 2 }
parts:
  - id: skladniki
    name: Dwa kwadraty
    text: 'Ich pola to liczby, które dodajemy pod pierwiastkiem. Ich boki to osobne pierwiastki.'
  - id: suma
    name: Kwadrat sumy pól
    text: 'Zbudowany z tych samych kratek. Jego bok to pierwiastek z sumy.'
  - id: porownanie
    name: Suma boków
    text: 'Odcinek złożony z obu boków jest dłuższy niż bok kwadratu sumy – dlatego wzór z dodawaniem jest fałszywy.'
  - id: zapis
    name: Rachunek
    text: 'Lewa i prawa strona podejrzanego wzoru – policzone osobno.'
```

Podstawmy $a = 9$ oraz $b = 16$:
- **Lewa strona:** $\sqrt{9 + 16} = \sqrt{25} = \mathbf{5}$.
- **Prawa strona:** $\sqrt{9} + \sqrt{16} = 3 + 4 = \mathbf{7}$.

Ponieważ $5 \neq 7$, mamy niepodważalny dowód:
$$
\sqrt{9 + 16} \neq \sqrt{9} + \sqrt{16}
$$

To samo dotyczy odejmowania! Podstawmy $a = 25$ i $b = 16$:
- **Lewa strona:** $\sqrt{25 - 16} = \sqrt{9} = \mathbf{3}$.
- **Prawa strona:** $\sqrt{25} - \sqrt{16} = 5 - 4 = \mathbf{1}$.

Znów $3 \neq 1$! I w pierwiastku sześciennym również nie wolno rozbijać sumy: $\sqrt[3]{8 + 8} = \sqrt[3]{16}$ (leży między $2$ a $3$), podczas gdy $\sqrt[3]{8} + \sqrt[3]{8} = 2 + 2 = 4$.

```callout
kind: zapamietaj
title: 'Złota granica – mnożenie i dzielenie TAK, dodawanie i odejmowanie NIE!'
text: |-
  Pod znakiem pierwiastka wolno rozbijać i łączyć **iloczyn** oraz **iloraz**:
  - $\sqrt{9 \cdot 16} = \sqrt{9} \cdot \sqrt{16} = 3 \cdot 4 = 12$ (TAK!)

  **Nigdy** nie rozbijamy sumy ani różnicy pod pierwiastkiem! Gdy pod daszkiem stoi plus lub minus, zawsze **najpierw wykonaj działanie pod pierwiastkiem**:
  - $\sqrt{9 + 16} = \sqrt{25} = 5$ (a nie $3 + 4 = 7$!).
```

| Działanie pod pierwiastkiem | Czy można rozbić na dwa pierwiastki? | Poprawne obliczenie |
| :--- | :---: | :--- |
| Mnożenie: $\sqrt{4 \cdot 25}$ | **TAK** | $\sqrt{4} \cdot \sqrt{25} = 2 \cdot 5 = 10$ |
| Dzielenie: $\sqrt{\frac{144}{9}}$ | **TAK** | $\frac{\sqrt{144}}{\sqrt{9}} = \frac{12}{3} = 4$ |
| Dodawanie: $\sqrt{36 + 64}$ | **NIE!** | Najpierw dodajemy: $\sqrt{100} = 10$ (nie $6 + 8 = 14$!) |
| Odejmowanie: $\sqrt{100 - 36}$ | **NIE!** | Najpierw odejmujemy: $\sqrt{64} = 8$ (nie $10 - 6 = 4$!) |

## Ćwiczenia praktyczne

```match
title: Połącz wyrażenie z jego dokładną wartością
pairs:
  - { left: '$\sqrt{5} \cdot \sqrt{20}$', right: '$10$' }
  - { left: '$\frac{\sqrt{72}}{\sqrt{2}}$', right: '$6$' }
  - { left: '$\sqrt[3]{2} \cdot \sqrt[3]{32}$', right: '$4$' }
  - { left: '$\sqrt{36 + 64}$', right: '$10$' }
  - { left: '$\sqrt{36} + \sqrt{64}$', right: '$14$' }
  - { left: '$\frac{\sqrt[3]{-250}}{\sqrt[3]{2}}$', right: '$-5$' }
```

```reveal
title: Zadanie 1 – sprytne mnożenie i dzielenie bez kalkulatora
prompt: 'Oblicz bez użycia kalkulatora: a) $\sqrt{3} \cdot \sqrt{27}$, b) $\frac{\sqrt{128}}{\sqrt{2}}$, c) $\sqrt[3]{9} \cdot \sqrt[3]{-3}$, d) $(3\sqrt{5})^2$.'
hint: 'W podpunktach a)–c) połącz pierwiastki pod jeden znak. W podpunkcie d) podnieś do kwadratu osobno $3$ i osobno $\sqrt{5}$.'
answer: 'a) $\sqrt{3 \cdot 27} = \sqrt{81} = 9$. b) $\sqrt{\frac{128}{2}} = \sqrt{64} = 8$. c) $\sqrt[3]{9 \cdot (-3)} = \sqrt[3]{-27} = -3$. d) $(3\sqrt{5})^2 = 3^2 \cdot (\sqrt{5})^2 = 9 \cdot 5 = 45$.'
```

```reveal
title: Zadanie 2 – zdemaskuj fałszywy wzór kontrprzykładem
prompt: 'Bartek twierdzi, że dla dowolnych liczb dodatnich zachodzi wzór $\sqrt{a^2 + b^2} = a + b$. Podaj prosty **kontrprzykład**, który pokazuje, że Bartek nie ma racji.'
hint: 'Wybierz takie dwie liczby $a$ i $b$, żeby $a^2 + b^2$ było znanym kwadratem – na przykład $a = 3$ i $b = 4$ albo $a = 6$ i $b = 8$!'
answer: 'Weźmy $a = 3$ oraz $b = 4$. Lewa strona: $\sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5$. Prawa strona: $a + b = 3 + 4 = 7$. Ponieważ $5 \neq 7$, wzór Bartka jest fałszywy (zauważ, że nawet dla $a = 1, b = 1$ dostajemy $\sqrt{2} \neq 2$).'
```

## Sprawdź się

```quiz
title: 'Sprawdź, czy pewnie stosujesz własności pierwiastków'
questions:
  - question: 'Ile wynosi wartość wyrażenia $\sqrt{8} \cdot \sqrt{18}$?'
    options:
      - text: '$12$'
        correct: true
      - text: '$144$'
        feedback: '$8 \cdot 18 = 144$, ale to dopiero liczba **pod pierwiastkiem**! Jeszcze trzeba obliczyć $\sqrt{144} = 12$.'
      - text: '$\sqrt{26}$'
        feedback: 'Przy mnożeniu pierwiastków liczby pod pierwiastkami **mnożymy**, a nie dodajemy!'
      - text: '$6$'
        feedback: 'Sprawdź: $8 \cdot 18 = 144$, a $\sqrt{144} = 12$.'
  - question: 'Ile wynosi wartość ilorazu $\frac{\sqrt[3]{192}}{\sqrt[3]{3}}$?'
    options:
      - text: '$4$'
        correct: true
      - text: '$8$'
        feedback: '$192 : 3 = 64$, ale tu mamy pierwiastek **sześcienny**: $\sqrt[3]{64} = 4$, bo $4^3 = 64$!'
      - text: '$64$'
        feedback: '$64$ stoi jeszcze pod znakiem $\sqrt[3]{\phantom{x}}$ – oblicz pierwiastek sześcienny z $64$.'
      - text: '$3$'
        feedback: 'Sprawdź: $192 : 3 = 64$, a $3^3 = 27$, nie $64$.'
  - question: 'Ile wynosi wartość wyrażenia $\sqrt{100 - 64}$?'
    options:
      - text: '$6$'
        correct: true
      - text: '$2$'
        feedback: 'Uwaga! Tu właśnie działa pułapka odejmowania: NIE wolno liczyć $\sqrt{100} - \sqrt{64} = 10 - 8 = 2$. Najpierw odejmij pod pierwiastkiem: $100 - 64 = 36$, a $\sqrt{36} = 6$!'
      - text: '$18$'
        feedback: 'Pod pierwiastkiem jest odejmowanie, nie dodawanie – najpierw oblicz $100 - 64 = 36$.'
      - text: '$36$'
        feedback: 'Pamiętaj o wyciągnięciu pierwiastka z $36$: $\sqrt{36} = 6$.'
  - question: 'Która z poniższych równości jest FAŁSZYWA?'
    options:
      - text: '$\sqrt{16 + 9} = \sqrt{16} + \sqrt{9}$'
        correct: true
      - text: '$\sqrt{16 \cdot 9} = \sqrt{16} \cdot \sqrt{9}$'
        feedback: 'Ta równość jest prawdziwa: obie strony wynoszą $12$.'
      - text: '$\sqrt{\frac{16}{9}} = \frac{\sqrt{16}}{\sqrt{9}}$'
        feedback: 'Ta równość jest prawdziwa: obie strony wynoszą $\frac{4}{3}$.'
      - text: '$\sqrt[3]{8 \cdot 125} = \sqrt[3]{8} \cdot \sqrt[3]{125}$'
        feedback: 'Ta równość jest prawdziwa: obie strony wynoszą $10$.'
  - question: 'Ile wynosi $(2\sqrt{3})^2$?'
    options:
      - text: '$12$'
        correct: true
      - text: '$6$'
        feedback: 'Dwójkę przed pierwiastkiem też trzeba podnieść do kwadratu: $2^2 \cdot (\sqrt{3})^2 = 4 \cdot 3 = 12$!'
      - text: '$36$'
        feedback: 'Liczba $(\sqrt{3})^2$ to $3$, a nie $9$, więc $4 \cdot 3 = 12$.'
      - text: '$2\sqrt{9}$'
        feedback: 'Zapis $2\sqrt{9}$ daje $2 \cdot 3 = 6$, bo zapomniano o podniesieniu $2$ do kwadratu!'
```

## Podsumowanie

- **Mnożenie pierwiastków tego samego stopnia:** $\sqrt{a} \cdot \sqrt{b} = \sqrt{a \cdot b}$ (dla $a, b \ge 0$) oraz $\sqrt[3]{a} \cdot \sqrt[3]{b} = \sqrt[3]{a \cdot b}$.
- **Dzielenie pierwiastków tego samego stopnia:** $\frac{\sqrt{a}}{\sqrt{b}} = \sqrt{\frac{a}{b}}$ (dla $a \ge 0, b > 0$) oraz $\frac{\sqrt[3]{a}}{\sqrt[3]{b}} = \sqrt[3]{\frac{a}{b}}$ ($b \neq 0$).
- **Podnoszenie pierwiastka do potęgi:** $(\sqrt{a})^2 = a$ (dla $a \ge 0$) i $(\sqrt[3]{a})^3 = a$.
- **Wielka zasada bezpieczeństwa:** pierwiastka z sumy ani różnicy **nie wolno rozbijać**! Kontrprzykład: $\sqrt{9 + 16} = \sqrt{25} = 5$, podczas gdy $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$.
- Jeden poprawny **kontrprzykład** wystarcza, aby całkowicie obalić fałszywe twierdzenie matematyczne.
