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

Sprawdźmy jeszcze dzielenie oraz pierwiastki sześcienne – policzmy każde działanie na dwa sposoby:

```derivation
title: Dwa sposoby na dzielenie i pierwiastek sześcienny
idea: 'To samo działanie liczymy na dwa sposoby: najpierw działanie pod pierwiastkiem, a potem pierwiastek – albo najpierw osobne pierwiastki, a potem działanie. Porównujemy wyniki.'
parts:
  - label: 'Dzielenie – sposób 1 (najpierw dzielimy pod pierwiastkiem)'
    task: '\sqrt{\frac{100}{25}}'
    steps:
      - eq: '\sqrt{\frac{100}{25}} = \sqrt{4}'
        op: 'Obliczamy pierwiastek z $4$'
        why: '$2 \cdot 2 = 4$, więc $\sqrt{4} = 2$.'
    final: '\sqrt{\frac{100}{25}} = 2'
  - label: 'Dzielenie – sposób 2 (najpierw pierwiastkujemy osobno)'
    task: '\frac{\sqrt{100}}{\sqrt{25}}'
    steps:
      - eq: '\frac{\sqrt{100}}{\sqrt{25}}'
        op: 'Obliczamy oba pierwiastki'
        why: '$10 \cdot 10 = 100$ i $5 \cdot 5 = 25$, więc $\sqrt{100} = 10$, a $\sqrt{25} = 5$.'
      - eq: '\frac{10}{5} = 2'
    final: '\frac{\sqrt{100}}{\sqrt{25}} = 2'
  - label: 'Pierwiastek sześcienny – sposób 1 (najpierw mnożymy)'
    task: '\sqrt[3]{8 \cdot 27}'
    steps:
      - eq: '\sqrt[3]{8 \cdot 27} = \sqrt[3]{216}'
        op: 'Szukamy liczby, której sześcian to $216$'
        why: '$6^3 = 6 \cdot 6 \cdot 6 = 36 \cdot 6 = 216$.'
    final: '\sqrt[3]{8 \cdot 27} = 6'
  - label: 'Pierwiastek sześcienny – sposób 2 (najpierw pierwiastkujemy osobno)'
    task: '\sqrt[3]{8} \cdot \sqrt[3]{27}'
    steps:
      - eq: '\sqrt[3]{8} \cdot \sqrt[3]{27}'
        op: 'Obliczamy oba pierwiastki'
        why: '$2^3 = 8$ i $3^3 = 27$ – małe sześciany znamy na pamięć, więc nie trzeba mnożyć $8 \cdot 27$.'
      - eq: '2 \cdot 3 = 6'
    final: '\sqrt[3]{8} \cdot \sqrt[3]{27} = 6'
result: 'Za każdym razem oba sposoby dają dokładnie ten sam wynik: **$2$** przy dzieleniu oraz **$6$** przy pierwiastku sześciennym!'
```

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

  $$
  \sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b}
  $$

  $$
  \sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}
  $$

  Analogicznie dla pierwiastków sześciennych (dla dowolnych liczb $a$ i $b$, przy $b \neq 0$ w mianowniku):

  $$
  \sqrt[3]{a \cdot b} = \sqrt[3]{a} \cdot \sqrt[3]{b}
  $$

  $$
  \sqrt[3]{\frac{a}{b}} = \frac{\sqrt[3]{a}}{\sqrt[3]{b}}
  $$
```

## Siła tych wzorów: działają w OBIE strony!

Zapis z równością działa w dwie strony – w zależności od tego, co w danym zadaniu jest wygodniejsze.

### Kierunek 1: Rozbijamy wielką liczbę na łatwe kawałki

Zamiast zgadywać, jaka liczba do kwadratu daje $3600$ albo $16 \cdot 25$, rozbijamy iloczyn lub iloraz na dwa osobne pierwiastki:

```derivation
title: 'Kierunek 1 – rozbijamy pierwiastek z iloczynu i ilorazu'
idea: 'Wzór $\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b}$ czytamy od lewej do prawej: dużą liczbę rozkładamy na iloczyn znanych kwadratów (albo sześcianów) i pierwiastkujemy każdy czynnik osobno.'
parts:
  - label: 'Przykład 1'
    task: '\sqrt{3600}'
    steps:
      - eq: '\sqrt{3600} = \sqrt{36 \cdot 100}'
        op: 'Rozbijamy iloczyn na dwa osobne pierwiastki'
        why: '$36 = 6^2$ i $100 = 10^2$ to znane kwadraty. Wolno rozbić, bo $(6 \cdot 10)^2 = 6^2 \cdot 10^2 = 36 \cdot 100$ – podnosząc iloczyn do kwadratu, podnosimy każdy czynnik.'
      - eq: '\sqrt{36} \cdot \sqrt{100}'
        op: 'Obliczamy oba pierwiastki i mnożymy wyniki'
      - eq: '6 \cdot 10 = 60'
    final: '\sqrt{3600} = 60'
  - label: 'Przykład 2'
    task: '\sqrt{16 \cdot 25}'
    steps:
      - eq: '\sqrt{16 \cdot 25} = \sqrt{16} \cdot \sqrt{25}'
        op: 'Obliczamy każdy pierwiastek osobno i mnożymy'
        why: 'Nie opłaca się mnożyć $16 \cdot 25 = 400$, skoro od razu znamy $\sqrt{16} = 4$ i $\sqrt{25} = 5$.'
      - eq: '4 \cdot 5 = 20'
    final: '\sqrt{16 \cdot 25} = 20'
  - label: 'Przykład 3'
    task: '\sqrt[3]{-27\,000}'
    steps:
      - eq: '\sqrt[3]{-27\,000} = \sqrt[3]{-27 \cdot 1000}'
        op: 'Rozdzielamy czynniki pod osobne pierwiastki sześcienne'
        why: 'Wyodrębniamy znane sześciany: $-27 = (-3)^3$ oraz $1000 = 10^3$.'
      - eq: '\sqrt[3]{-27} \cdot \sqrt[3]{1000}'
        op: 'Obliczamy oba pierwiastki sześcienne i mnożymy'
        why: 'Pierwiastek sześcienny z liczby ujemnej istnieje i jest ujemny: $(-3) \cdot (-3) \cdot (-3) = -27$, więc $\sqrt[3]{-27} = -3$.'
      - eq: '(-3) \cdot 10 = -30'
    final: '\sqrt[3]{-27\,000} = -30'
  - label: 'Przykład 4'
    task: '\sqrt{\frac{49}{81}}'
    steps:
      - eq: '\sqrt{\frac{49}{81}} = \frac{\sqrt{49}}{\sqrt{81}}'
        op: 'Pierwiastkujemy osobno licznik i mianownik'
        why: 'Licznik i mianownik to dokładne kwadraty: $49 = 7^2$ i $81 = 9^2$. Sprawdzenie: $\left(\frac{7}{9}\right)^2 = \frac{49}{81}$.'
    final: '\sqrt{\frac{49}{81}} = \frac{7}{9}'
result: 'Rozbicie iloczynu lub ilorazu zamienia trudny pierwiastek w dwa błyskawiczne rachunki w pamięci!'
```

### Kierunek 2: Łączymy dwa „brzydkie” pierwiastki pod jeden wspólny dach

Ani $\sqrt{2}$, ani $\sqrt{18}$ nie jest liczbą całkowitą. Gdy jednak mnożymy je przez siebie, wystarczy zaprosić obie liczby pod jeden znak pierwiastka:

```derivation
title: 'Kierunek 2 – łączymy pierwiastki tego samego stopnia pod jeden znak'
idea: 'Ten sam wzór czytamy od prawej do lewej: $\sqrt{a} \cdot \sqrt{b} = \sqrt{a \cdot b}$. Osobne pierwiastki nie są liczbami całkowitymi, ale po połączeniu pod jednym znakiem dostajemy dokładny kwadrat albo sześcian. Łączyć wolno tylko pierwiastki tego samego stopnia.'
parts:
  - label: 'Przykład 1'
    task: '\sqrt{2} \cdot \sqrt{18}'
    steps:
      - eq: '\sqrt{2} \cdot \sqrt{18} = \sqrt{2 \cdot 18}'
        op: 'Mnożymy pod pierwiastkiem: $2 \cdot 18 = 36$'
        why: 'Osobno $\sqrt{2}$ i $\sqrt{18}$ nie są liczbami całkowitymi, ale iloczyn $36 = 6^2$ jest dokładnym kwadratem.'
    final: '\sqrt{2} \cdot \sqrt{18} = \sqrt{36} = 6'
  - label: 'Przykład 2'
    task: '\sqrt{3} \cdot \sqrt{12}'
    steps:
      - eq: '\sqrt{3} \cdot \sqrt{12} = \sqrt{3 \cdot 12}'
        op: 'Mnożymy pod pierwiastkiem: $3 \cdot 12 = 36$'
    final: '\sqrt{3} \cdot \sqrt{12} = \sqrt{36} = 6'
  - label: 'Przykład 3'
    task: '\frac{\sqrt{50}}{\sqrt{2}}'
    steps:
      - eq: '\frac{\sqrt{50}}{\sqrt{2}} = \sqrt{\frac{50}{2}}'
        op: 'Dzielimy pod pierwiastkiem: $50 : 2 = 25$'
        why: 'Iloraz pierwiastków to pierwiastek z ilorazu, a $25 = 5^2$ jest dokładnym kwadratem.'
    final: '\frac{\sqrt{50}}{\sqrt{2}} = \sqrt{25} = 5'
  - label: 'Przykład 4'
    task: '\sqrt[3]{4} \cdot \sqrt[3]{16}'
    steps:
      - eq: '\sqrt[3]{4} \cdot \sqrt[3]{16} = \sqrt[3]{4 \cdot 16}'
        op: 'Mnożymy pod pierwiastkiem sześciennym: $4 \cdot 16 = 64$'
        why: 'Oba pierwiastki są tego samego, trzeciego stopnia, więc wolno je połączyć. A $64 = 4 \cdot 4 \cdot 4 = 4^3$.'
    final: '\sqrt[3]{4} \cdot \sqrt[3]{16} = \sqrt[3]{64} = 4'
  - label: 'Przykład 5'
    task: '\frac{\sqrt[3]{81}}{\sqrt[3]{3}}'
    steps:
      - eq: '\frac{\sqrt[3]{81}}{\sqrt[3]{3}} = \sqrt[3]{\frac{81}{3}}'
        op: 'Dzielimy pod pierwiastkiem sześciennym: $81 : 3 = 27$'
        why: '$27 = 3 \cdot 3 \cdot 3 = 3^3$ jest dokładnym sześcianem.'
    final: '\frac{\sqrt[3]{81}}{\sqrt[3]{3}} = \sqrt[3]{27} = 3'
result: 'Gdy pojedyncze pierwiastki nie są liczbami całkowitymi, połączenie ich pod wspólnym znakiem często od razu daje piękny, dokładny wynik!'
```

Szczególnie pożyteczny jest przypadek, gdy mnożymy taki sam pierwiastek przez siebie:
$$
\begin{aligned}
(\sqrt{7})^2 &= \sqrt{7} \cdot \sqrt{7} \\
&= \sqrt{49} \\
&= 7
\end{aligned}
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

```derivation
title: 'Kontrprzykład – dlaczego pierwiastka z sumy i różnicy nie wolno rozbijać?'
intro: 'Sprawdźmy podejrzane wzory na dwóch prostych parach liczb: dla dodawania $a = 9, b = 16$, a dla odejmowania $a = 25, b = 16$.'
idea: 'Liczymy osobno lewą i prawą stronę podejrzanego wzoru. Pierwiastek obejmuje całą sumę (różnicę) jak nawias, więc po lewej najpierw wykonujemy działanie pod nim. Jeśli strony dają różne wyniki, wzór jest fałszywy.'
parts:
  - label: 'Dodawanie'
    task: '\sqrt{9 + 16} \stackrel{?}{=} \sqrt{9} + \sqrt{16}'
    steps:
      - text: 'Lewa strona – najpierw dodajemy pod pierwiastkiem:'
        eq: '\sqrt{9 + 16} = \sqrt{25} = 5'
      - text: 'Prawa strona – osobne pierwiastki:'
        eq: '\sqrt{9} + \sqrt{16} = 3 + 4 = 7'
    final: '\sqrt{9 + 16} \neq \sqrt{9} + \sqrt{16}'
  - label: 'Odejmowanie'
    task: '\sqrt{25 - 16} \stackrel{?}{=} \sqrt{25} - \sqrt{16}'
    steps:
      - text: 'Lewa strona – najpierw odejmujemy pod pierwiastkiem:'
        eq: '\sqrt{25 - 16} = \sqrt{9} = 3'
      - text: 'Prawa strona – osobne pierwiastki:'
        eq: '\sqrt{25} - \sqrt{16} = 5 - 4 = 1'
    final: '\sqrt{25 - 16} \neq \sqrt{25} - \sqrt{16}'
result: 'Wyniki się różnią ($5 \neq 7$ oraz $3 \neq 1$), a jeden kontrprzykład wystarcza: **pierwiastka z sumy ani z różnicy NIE wolno rozbijać**! W pierwiastku sześciennym jest tak samo: $\sqrt[3]{8 + 8} = \sqrt[3]{16}$ (liczba między $2$ a $3$), podczas gdy $\sqrt[3]{8} + \sqrt[3]{8}$ daje $2 + 2 = 4$.'
```

```callout
kind: zapamietaj
title: 'Złota granica – mnożenie i dzielenie TAK, dodawanie i odejmowanie NIE!'
text: |-
  Pod znakiem pierwiastka wolno rozbijać i łączyć **iloczyn** oraz **iloraz**:
  - dla $\sqrt{9 \cdot 16}$ rozbijamy iloczyn na $\sqrt{9} \cdot \sqrt{16}$, czyli $3 \cdot 4 = 12$ (TAK!).

  **Nigdy** nie rozbijamy sumy ani różnicy pod pierwiastkiem! Gdy pod daszkiem stoi plus lub minus, zawsze **najpierw wykonaj działanie pod pierwiastkiem**:
  - dla $\sqrt{9 + 16}$ najpierw liczymy $9 + 16 = 25$, a dopiero potem $\sqrt{25} = 5$ (a nie $3 + 4 = 7$!).
```

| Działanie pod pierwiastkiem | Czy można rozbić na dwa pierwiastki? | Poprawne obliczenie |
| :--- | :---: | :--- |
| Mnożenie: $\sqrt{4 \cdot 25}$ | **TAK** | Rozbijamy na $\sqrt{4} \cdot \sqrt{25}$, czyli $2 \cdot 5 = 10$ |
| Dzielenie: $\sqrt{\frac{144}{9}}$ | **TAK** | Rozbijamy na $\frac{\sqrt{144}}{\sqrt{9}}$, czyli $\frac{12}{3} = 4$ |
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
idea: 'W a)–c) łączymy pierwiastki tego samego stopnia pod jeden znak – po pomnożeniu albo podzieleniu powstaje dokładny kwadrat lub sześcian. W d) do kwadratu podnosimy iloczyn, więc do kwadratu idzie każdy czynnik osobno.'
parts:
  - label: 'a)'
    task: '\sqrt{3} \cdot \sqrt{27}'
    steps:
      - eq: '\sqrt{3} \cdot \sqrt{27} = \sqrt{3 \cdot 27}'
        op: 'Mnożymy pod pierwiastkiem: $3 \cdot 27 = 81$'
        why: '$81 = 9 \cdot 9$ to dokładny kwadrat, choć osobno $\sqrt{3}$ i $\sqrt{27}$ nie są liczbami całkowitymi.'
    final: '\sqrt{3} \cdot \sqrt{27} = \sqrt{81} = 9'
  - label: 'b)'
    task: '\frac{\sqrt{128}}{\sqrt{2}}'
    steps:
      - eq: '\frac{\sqrt{128}}{\sqrt{2}} = \sqrt{\frac{128}{2}}'
        op: 'Dzielimy pod pierwiastkiem: $128 : 2 = 64$'
        why: 'Iloraz pierwiastków to pierwiastek z ilorazu, a $64 = 8 \cdot 8$.'
    final: '\frac{\sqrt{128}}{\sqrt{2}} = \sqrt{64} = 8'
  - label: 'c)'
    task: '\sqrt[3]{9} \cdot \sqrt[3]{-3}'
    steps:
      - eq: '\sqrt[3]{9} \cdot \sqrt[3]{-3} = \sqrt[3]{9 \cdot (-3)}'
        op: 'Mnożymy pod pierwiastkiem: $9 \cdot (-3) = -27$'
        why: 'Pierwiastek sześcienny z liczby ujemnej istnieje i jest ujemny: $(-3) \cdot (-3) \cdot (-3) = -27$.'
    final: '\sqrt[3]{9} \cdot \sqrt[3]{-3} = \sqrt[3]{-27} = -3'
  - label: 'd)'
    task: '(3\sqrt{5})^2'
    steps:
      - eq: '(3\sqrt{5})^2 = 3\sqrt{5} \cdot 3\sqrt{5}'
        op: 'Grupujemy trójki i pierwiastki'
        why: 'W iloczynie wolno zmieniać kolejność czynników: $3 \cdot \sqrt{5} \cdot 3 \cdot \sqrt{5} = (3 \cdot 3) \cdot (\sqrt{5} \cdot \sqrt{5})$. Do kwadratu idzie więc także trójka.'
      - eq: '3^2 \cdot (\sqrt{5})^2'
        op: 'Obliczamy $3^2 = 9$ oraz $(\sqrt{5})^2 = 5$'
        why: '$\sqrt{5}$ to liczba, której kwadrat wynosi $5$ – podnoszenie do kwadratu cofa pierwiastek kwadratowy.'
      - eq: '9 \cdot 5 = 45'
    final: '(3\sqrt{5})^2 = 45'
```

```reveal
title: Zadanie 2 – zdemaskuj fałszywy wzór kontrprzykładem
prompt: 'Bartek twierdzi, że dla dowolnych liczb dodatnich zachodzi wzór $\sqrt{a^2 + b^2} = a + b$. Podaj prosty **kontrprzykład**, który pokazuje, że Bartek nie ma racji.'
hint: 'Wybierz takie dwie liczby $a$ i $b$, żeby $a^2 + b^2$ było znanym kwadratem – na przykład $a = 3$ i $b = 4$ albo $a = 6$ i $b = 8$!'
idea: 'Żeby obalić wzór, wystarczy jedna para liczb, dla której lewa i prawa strona dają różne wyniki. Bierzemy $a = 3$ i $b = 4$, bo wtedy $a^2 + b^2 = 25$ to znany kwadrat.'
steps:
  - text: 'Lewa strona dla $a = 3$, $b = 4$ – pod pierwiastkiem stoi plus, więc najpierw liczymy całą sumę:'
    eq: '\sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5'
  - text: 'Prawa strona dla tych samych liczb:'
    eq: 'a + b = 3 + 4 = 7'
    note: 'Zauważ, że nawet dla $a = 1$ i $b = 1$ dostajemy $\sqrt{2} \neq 2$.'
final: '\sqrt{3^2 + 4^2} \neq 3 + 4'
result: 'Ponieważ **$5 \neq 7$**, wzór Bartka jest fałszywy – para $a = 3, b = 4$ jest poprawnym kontrprzykładem.'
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
    explanation: |
      Łączymy oba pierwiastki kwadratowe pod jeden znak i mnożymy:

      $$
      \sqrt{8} \cdot \sqrt{18} = \sqrt{8 \cdot 18}
      $$

      Obliczamy iloczyn i wyciągamy pierwiastek:

      $$
      \sqrt{144} = 12
      $$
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
    explanation: |
      Oba pierwiastki są sześcienne, więc możemy połączyć iloraz pod jednym znakiem:

      $$
      \frac{\sqrt[3]{192}}{\sqrt[3]{3}} = \sqrt[3]{\frac{192}{3}}
      $$

      Dzielimy $192$ przez $3$ i wyznaczamy pierwiastek sześcienny (bo $4^3 = 64$):

      $$
      \sqrt[3]{64} = 4
      $$
  - question: 'Ile wynosi wartość wyrażenia $\sqrt{100 - 64}$?'
    options:
      - text: '$6$'
        correct: true
      - text: '$2$'
        feedback: 'Uwaga! Tu działa pułapka odejmowania: NIE wolno liczyć $\sqrt{100} - \sqrt{64}$ (czyli $10 - 8 = 2$). Najpierw odejmij pod pierwiastkiem: $100 - 64 = 36$, a $\sqrt{36} = 6$!'
      - text: '$18$'
        feedback: 'Pod pierwiastkiem jest odejmowanie, nie dodawanie – najpierw oblicz $100 - 64 = 36$.'
      - text: '$36$'
        feedback: 'Pamiętaj o wyciągnięciu pierwiastka z $36$: $\sqrt{36} = 6$.'
    explanation: |
      Różnicy pod pierwiastkiem nie wolno rozbijać – najpierw odejmujemy:

      $$
      \sqrt{100 - 64} = \sqrt{36}
      $$

      Dopiero teraz obliczamy pierwiastek:

      $$
      \sqrt{36} = 6
      $$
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
    explanation: |
      Pierwiastka z sumy nie wolno rozbijać. Lewa strona wynosi:

      $$
      \sqrt{16 + 9} = \sqrt{25} = 5
      $$

      Prawa strona daje inny wynik:

      $$
      \sqrt{16} + \sqrt{9} = 4 + 3 = 7
      $$
  - question: 'Ile wynosi $(2\sqrt{3})^2$?'
    options:
      - text: '$12$'
        correct: true
      - text: '$6$'
        feedback: 'Dwójkę przed pierwiastkiem też trzeba podnieść do kwadratu: $2^2 \cdot (\sqrt{3})^2$ daje $4 \cdot 3 = 12$!'
      - text: '$36$'
        feedback: 'Liczba $(\sqrt{3})^2$ to $3$, a nie $9$, więc $4 \cdot 3 = 12$.'
      - text: '$2\sqrt{9}$'
        feedback: 'Zapis $2\sqrt{9}$ daje $2 \cdot 3 = 6$, bo zapomniano o podniesieniu $2$ do kwadratu!'
    explanation: |
      Podnosimy do kwadratu oba czynniki stojące w nawiasie:

      $$
      (2\sqrt{3})^2 = 2^2 \cdot (\sqrt{3})^2
      $$

      Obliczamy $2^2 = 4$ oraz $(\sqrt{3})^2 = 3$, a następnie mnożymy:

      $$
      4 \cdot 3 = 12
      $$
```

## Podsumowanie

- **Mnożenie pierwiastków tego samego stopnia:** $\sqrt{a} \cdot \sqrt{b} = \sqrt{a \cdot b}$ (dla $a, b \ge 0$) oraz $\sqrt[3]{a} \cdot \sqrt[3]{b} = \sqrt[3]{a \cdot b}$.
- **Dzielenie pierwiastków tego samego stopnia:** $\frac{\sqrt{a}}{\sqrt{b}} = \sqrt{\frac{a}{b}}$ (dla $a \ge 0, b > 0$) oraz $\frac{\sqrt[3]{a}}{\sqrt[3]{b}} = \sqrt[3]{\frac{a}{b}}$ ($b \neq 0$).
- **Podnoszenie pierwiastka do potęgi:** $(\sqrt{a})^2 = a$ (dla $a \ge 0$) i $(\sqrt[3]{a})^3 = a$.
- **Wielka zasada bezpieczeństwa:** pierwiastka z sumy ani różnicy **nie wolno rozbijać**! Kontrprzykład: najpierw dodajemy $9 + 16 = 25$ i dostajemy $\sqrt{25} = 5$, podczas gdy $\sqrt{9} + \sqrt{16}$ to $3 + 4 = 7$.
- Jeden poprawny **kontrprzykład** wystarcza, aby całkowicie obalić fałszywe twierdzenie matematyczne.
