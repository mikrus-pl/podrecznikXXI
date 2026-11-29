---
title: "Sprawdzian: wyrażenia algebraiczne"
requirements: ["kl7-8.2.1", "kl7-8.2.2", "kl7-8.2.3", "kl7-8.2.4", "kl7-8.2.5", "kl7-8.2.6", "kl7-8.2.7", "kl7-8.2.8"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz pełne opanowanie wszystkich zagadnień rozdziału 4 – od wyrażeń dwóch zmiennych po przekształcanie wzorów,'
  - 'rozwiążesz 9 zadań otwartych w zeszycie oraz 9-pytaniowy test przekrojowy,'
  - 'ocenisz swoje przygotowanie według punktacji (do 30 punktów) i wskażesz tematy do ewentualnej powtórki.'
keywords: [sprawdzian, wyrażenia algebraiczne, jednomiany, redukcja, nawiasy, wyłączanie przed nawias, mnożenie dwumianów, przekształcanie wzorów, samoocena]
---

## Jak pracować ze sprawdzianem?

Przed Tobą pełny sprawdzian z rozdziału 4 (**Wyrażenia algebraiczne i przekształcanie wzorów**). Aby uczciwie sprawdzić swoje umiejętności:

1. Przygotuj zeszyt i długopis (kalkulator nie jest potrzebny – wszystkie rachunki są całkowitoliczbowe!).
2. Najpierw rozwiąż w zeszycie wszystkie **9 zadań otwartych** z Części I (maks. **21 punktów**), a dopiero na końcu odsłoń wzorcowe rozwiązania i policz punkty.
3. Następnie wykonaj **9-pytaniowy test** w Części II (maks. **9 punktów**).
4. Zsumuj wynik (maks. **30 punktów**) i sprawdź rekomendacje w Części III.

```callout
kind: wskazowka
title: Pamiętaj o szybkiej samokontroli!
text: 'Zanim odsłonisz rozwiązania, przejrzyj swoje rachunki w poszukiwaniu trzech najczęstszych pułapek: nawiasów przy liczbach ujemnych, zmiany wszystkich znaków po minusie przed nawiasem oraz sprawdzenia wyłączania przed nawias przez wymnożenie z powrotem.'
```

## Część I – Dziewięć zadań otwartych (21 punktów)

```reveal
title: 'Zadanie 1 (2 pkt) – wyrażenie dwóch zmiennych w sytuacji z życia'
prompt: 'W sklepie sportowym piłka kosztuje $p$ złotych, a skakanka $s$ złotych. a) Zapisz wyrażenie opisujące łączny koszt zakupu $4$ piłek i $3$ skakanek. b) Zapisz wyrażenie opisujące resztę z banknotu $200\ \text{zł}$ po takim zakupie (po opuszczeniu nawiasu). c) Oblicz tę resztę dla $p = 35\ \text{zł}$ i $s = 12\ \text{zł}$.'
hint: 'Odejmując cały koszt zakupu od $200\ \text{zł}$, najpierw zapisz koszt zakupu w nawiasie.'
answer: 'a) **$4p + 3s$** ($0{,}5\ \text{pkt}$). b) $200 - (4p + 3s) = \mathbf{200 - 4p - 3s}$ ($0{,}5\ \text{pkt}$). c) $200 - 4 \cdot 35 - 3 \cdot 12 = 200 - 140 - 36 = \mathbf{24\ \text{zł}}$ ($1\ \text{pkt}$).'
```

```reveal
title: 'Zadanie 2 (2 pkt) – wartość liczbowa wyrażenia dla liczb ujemnych'
prompt: 'Oblicz wartość liczbową wyrażenia $3x^2 - 2xy - y^2$ dla $x = -2$ oraz $y = -3$.'
hint: 'Każdą wstawianą liczbę ujemną zapisz w nawiasie! Najpierw wykonaj potęgowanie, a potem mnożenie.'
answer: 'Podstawiamy z nawiasami: $3 \cdot (-2)^2 - 2 \cdot (-2) \cdot (-3) - (-3)^2$ ($1\ \text{pkt}$). Obliczamy: $3 \cdot 4 - 12 - 9 = 12 - 12 - 9 = \mathbf{-9}$ ($1\ \text{pkt}$).'
```

```reveal
title: 'Zadanie 3 (2 pkt) – porządkowanie jednomianu i redukcja'
prompt: 'a) Zapisz jednomian $(-4x) \cdot 2y \cdot (-x^2)$ w postaci uporządkowanej. b) Zredukuj wyrazy podobne w sumie $5a^2 - 3ab + 2b - 4a^2 + 7ba - 2b$.'
hint: 'W b) pamiętaj, że $7ba = 7ab$ – to wyraz podobny do $-3ab$!'
answer: 'a) $(-4) \cdot 2 \cdot (-1) \cdot x \cdot x^2 \cdot y = \mathbf{8x^3 y}$ ($1\ \text{pkt}$). b) $(5a^2 - 4a^2) + (-3ab + 7ab) + (2b - 2b) = \mathbf{a^2 + 4ab}$ ($1\ \text{pkt}$).'
```

```reveal
title: 'Zadanie 4 (2 pkt) – odejmowanie sum algebraicznych'
prompt: 'Opuść nawiasy i zredukuj wyrazy podobne: $(6x - 4y + 5) - (2x - 9y + 8) - (-x + 5y)$.'
hint: 'Przed drugim i trzecim nawiasem stoi minus – w obu tych nawiasach zmień znak każdego wyrazu!'
answer: 'Opuszczamy nawiasy: $6x - 4y + 5 - 2x + 9y - 8 + x - 5y$ ($1\ \text{pkt}$). Redukujemy: $(6x - 2x + x) + (-4y + 9y - 5y) + (5 - 8) = \mathbf{5x - 3}$ ($1\ \text{pkt}$; wszystkie wyrazy z $y$ się zniosły!).'
```

```reveal
title: 'Zadanie 5 (2 pkt) – mnożenie jednomianu przez sumę i redukcja'
prompt: 'Wykonaj mnożenie i zapisz wyrażenie w najprostszej postaci: $-2a(3a - 4) + 3a(2a - 5)$.'
hint: 'W pierwszym nawiasie mnożysz przez ujemny jednomian $-2a$, więc $(-2a) \cdot (-4) = +8a$!'
answer: 'Wymnażamy: $-6a^2 + 8a + 6a^2 - 15a$ ($1\ \text{pkt}$). Redukujemy: $(-6a^2 + 6a^2) + (8a - 15a) = \mathbf{-7a}$ ($1\ \text{pkt}$).'
```

```reveal
title: 'Zadanie 6 (2 pkt) – wyłączanie największego czynnika przed nawias'
prompt: 'Wyłącz możliwie największy jednomian przed nawias: a) $16x^2 - 24x$, b) $7a^2 b + 7ab$.'
hint: 'W a) znajdź $\text{NWD}(16, 24)$ i wspólne litery. W b) pamiętaj o jedynce w nawiasie, gdy wyłączasz cały drugi wyraz!'
answer: 'a) $\mathbf{8x(2x - 3)}$ ($1\ \text{pkt}$). b) $\mathbf{7ab(a + 1)}$ ($1\ \text{pkt}$).'
```

```reveal
title: 'Zadanie 7 (3 pkt) – mnożenie dwumianów, kwadrat dwumianu i nawias ochronny'
prompt: 'Wykonaj działania i uprość wyrażenie: $(2x - 3)(x + 5) - (x - 4)^2$.'
hint: 'Zapisz $(x - 4)^2 = (x - 4)(x - 4)$ i trzymaj wynik tego mnożenia w nawiasie ochronnym, zanim opuścisz minus!'
answer: '1) $(2x - 3)(x + 5) = 2x^2 + 10x - 3x - 15 = 2x^2 + 7x - 15$ ($1\ \text{pkt}$). 2) $(x - 4)^2 = (x - 4)(x - 4) = x^2 - 8x + 16$ ($1\ \text{pkt}$). 3) Odejmujemy z nawiasem ochronnym: $(2x^2 + 7x - 15) - (x^2 - 8x + 16) = 2x^2 + 7x - 15 - x^2 + 8x - 16 = \mathbf{x^2 + 15x - 31}$ ($1\ \text{pkt}$).'
```

```reveal
title: 'Zadanie 8 (3 pkt) – przekształcanie wzorów fizycznych i geometrycznych'
prompt: 'Wyznacz wskazaną literę z każdego wzoru (przy założeniu dodatnich wartości zmiennych): a) $F = m \cdot a$ – wyznacz $m$, b) $v = \frac{s}{t}$ – wyznacz $t$, c) $P = \frac{(a + b)h}{2}$ – wyznacz $a$.'
hint: 'W b) najpierw pomnóż obie strony przez $t$. W c) pomnóż przez $2$, podziel przez $h$ i odejmij $b$.'
answer: 'a) $\mathbf{m = \frac{F}{a}}$ ($1\ \text{pkt}$). b) $v \cdot t = s \implies \mathbf{t = \frac{s}{v}}$ ($1\ \text{pkt}$). c) $2P = (a + b)h \implies \frac{2P}{h} = a + b \implies \mathbf{a = \frac{2P}{h} - b}$ ($1\ \text{pkt}$).'
```

```reveal
title: 'Zadanie 9 (3 pkt) – zadanie przekrojowe z geometrią'
prompt: 'Prostokątny plakat ma boki długości $(x + 4)\ \text{cm}$ oraz $(2x - 1)\ \text{cm}$ (gdzie $x > 1$). a) Zapisz i uprość wyrażenie opisujące **obwód** plakatu. b) Zapisz i uprość wyrażenie opisujące **pole** plakatu. c) Oblicz obwód i pole tego plakatu dla $x = 10$.'
hint: 'Obwód to $2 \cdot (\text{pierwszy bok}) + 2 \cdot (\text{drugi bok})$, a pole to iloczyn obu boków.'
answer: 'a) Obwód: $2(x + 4) + 2(2x - 1) = 2x + 8 + 4x - 2 = \mathbf{6x + 6}$ ($\text{cm}$) ($1\ \text{pkt}$). b) Pole: $(x + 4)(2x - 1) = 2x^2 - x + 8x - 4 = \mathbf{2x^2 + 7x - 4}$ ($\text{cm}^2$) ($1\ \text{pkt}$). c) Dla $x = 10$: obwód $= 6 \cdot 10 + 6 = \mathbf{66\ \text{cm}}$, pole $= 2 \cdot 10^2 + 7 \cdot 10 - 4 = 200 + 70 - 4 = \mathbf{266\ \text{cm}^2}$ ($1\ \text{pkt}$; sprawdzenie z boków $14\ \text{cm}$ i $19\ \text{cm}$: $14 \cdot 19 = 266\ \text{cm}^2$!).'
```

## Część II – Test przekrojowy (9 punktów)

```quiz
title: Test końcowy – rozdział 4 (Wyrażenia algebraiczne i wzory)
questions:
  - question: 'Ile wynosi wartość wyrażenia $2x^2 - 5x$ dla $x = -2$?'
    options:
      - text: '$18$'
        correct: true
      - text: '$2$'
        feedback: 'Pamiętaj o nawiasie wokół $-2$: $2 \cdot (-2)^2 - 5 \cdot (-2) = 2 \cdot 4 + 10 = 8 + 10 = 18$!'
      - text: '$-2$'
        feedback: 'Oba wyrazy po podstawieniu są dodatnie: $+8$ oraz $+10$, razem $18$.'
      - text: '$-18$'
        feedback: 'Sprawdź znaki: $(-2)^2 = +4$ oraz $-5 \cdot (-2) = +10$.'
  - question: 'Jaką postać uporządkowaną ma jednomian $3a \cdot (-2b) \cdot 4a$?'
    options:
      - text: '$-24a^2 b$'
        correct: true
      - text: '$-24ab$'
        feedback: 'Litera $a$ występuje dwa razy w mnożeniu: $a \cdot a = a^2$!'
      - text: '$5a^2 b$'
        feedback: 'Liczby mnożymy ($3 \cdot (-2) \cdot 4 = -24$), a nie dodajemy!'
      - text: '$24a^2 b$'
        feedback: 'W iloczynie występuje jeden czynnik ujemny ($-2$), więc wynik jest ujemny!'
  - question: 'Które z poniższych wyrażeń jest równe $3x^2 - 2x + 5x - x^2$?'
    options:
      - text: '$2x^2 + 3x$'
        correct: true
      - text: '$5x^3$'
        feedback: 'Nie mieszaj $x^2$ z $x$ i nie zmieniaj wykładników przy dodawaniu!'
      - text: '$2x^2 + 7x$'
        feedback: 'Przed $2x$ stoi minus: $-2x + 5x = +3x$, a nie $+7x$.'
      - text: '$3x^2 + 3x$'
        feedback: 'Pamiętaj o odjęciu ostatniego $x^2$: $3x^2 - 1x^2 = 2x^2$.'
  - question: 'Jaki jest wynik działania $(4a - 7) - (a - 10)$?'
    options:
      - text: '$3a + 3$'
        correct: true
      - text: '$3a - 17$'
        feedback: 'Minus przed nawiasem zmienia $-10$ na $+10$, więc $-7 + 10 = +3$!'
      - text: '$5a + 3$'
        feedback: 'Odejmujemy $a$ od $4a$: $4a - a = 3a$.'
      - text: '$3a - 3$'
        feedback: 'Sprawdź: $-7 + 10 = +3$.'
  - question: 'Ile wynosi wynik mnożenia $-3x(x^2 - 2x + 1)$?'
    options:
      - text: '$-3x^3 + 6x^2 - 3x$'
        correct: true
      - text: '$-3x^3 - 6x^2 + 3x$'
        feedback: 'Ujemny czynnik $-3x$ zmienia znak KAŻDEGO wyrazu w nawiasie: $(-3x)\cdot(-2x) = +6x^2$ oraz $(-3x)\cdot 1 = -3x$!'
      - text: '$-3x^2 + 6x - 3$'
        feedback: 'Mnożąc przez $x$, zwiększamy potęgę $x$ w każdym wyrazie o $1$: $x \cdot x^2 = x^3$, $x \cdot x = x^2$, $x \cdot 1 = x$.'
      - text: '$-3x^3 + 6x^2 - 1$'
        feedback: 'Trzeci wyraz w nawiasie ($+1$) także trzeba pomnożyć przez $-3x$, co daje $-3x$!'
  - question: 'Który zapis jest poprawnym wynikiem wyłączenia największego wspólnego czynnika z sumy $15y^2 - 5y$?'
    options:
      - text: '$5y(3y - 1)$'
        correct: true
      - text: '$5y(3y)$'
        feedback: 'Po wymnożeniu $5y \cdot 3y = 15y^2$ – brakuje $-5y$! W nawiasie musi zostać $-1$.'
      - text: '$5(3y^2 - y)$'
        feedback: 'Można wyłączyć także wspólne $y$ – największy czynnik to $5y$.'
      - text: '$5y(3y - 5)$'
        feedback: 'Sprawdź przez wymnożenie: $5y \cdot (-5) = -25y \neq -5y$!'
  - question: 'Jaką postać po wymnożeniu i redukcji ma wyrażenie $(x - 6)(x + 2)$?'
    options:
      - text: '$x^2 - 4x - 12$'
        correct: true
      - text: '$x^2 + 4x - 12$'
        feedback: 'Sprawdź środkowe wyrazy: $+2x - 6x = -4x$ (minus przeważa)!'
      - text: '$x^2 - 12$'
        feedback: 'Zgubiono dwa środkowe prostokąty: $+2x$ i $-6x$!'
      - text: '$x^2 - 8x - 12$'
        feedback: 'Sprawdź znaki wyrazów środkowych: $x \cdot 2 = +2x$ oraz $(-6) \cdot x = -6x$, więc $2x - 6x = -4x$.'
  - question: 'Które wyrażenie jest równe $(2x - 3)^2$?'
    options:
      - text: '$4x^2 - 12x + 9$'
        correct: true
      - text: '$4x^2 - 9$'
        feedback: 'Rozpisz na dwa nawiasy: $(2x - 3)(2x - 3) = 4x^2 - 6x - 6x + 9 = 4x^2 - 12x + 9$!'
      - text: '$4x^2 - 6x + 9$'
        feedback: 'Środkowy iloczyn $-6x$ pojawia się dwa razy: $-6x - 6x = -12x$.'
      - text: '$4x^2 - 12x - 9$'
        feedback: 'Ostatni iloczyn to $(-3) \cdot (-3) = +9$ (dwa minusy dają plus)!'
  - question: 'Ze wzoru $R = \frac{U}{I}$ wyznacz natężenie prądu $I$.'
    options:
      - text: '$I = \frac{U}{R}$'
        correct: true
      - text: '$I = R \cdot U$'
        feedback: 'Szukane $I$ jest w mianowniku! Pomnóż obie strony przez $I$ ($R \cdot I = U$), a potem podziel przez $R$: $I = \frac{U}{R}$!'
      - text: '$I = \frac{R}{U}$'
        feedback: 'Sprawdź testem liczbowym: jeśli $U = 12, I = 3$, to $R = 4$. Wzór $\frac{R}{U}$ dałby $\frac{4}{12} = \frac{1}{3}$, a nie $3$!'
      - text: '$I = U - R$'
        feedback: 'Dzielenie we wzorze cofamy mnożeniem i dzieleniem, a nie odejmowaniem.'
```

## Część III – Samoocena i plan działania

Zsumuj punkty z Części I (maks. $21\ \text{pkt}$) oraz Części II (maks. $9\ \text{pkt}$ – po $1\ \text{pkt}$ za poprawną odpowiedź). Łącznie możesz zdobyć **$30\ \text{punktów}$**.

| Twój wynik | Poziom opanowania | Rekomendacja |
| :--- | :--- | :--- |
| **$26$–$30\ \text{pkt}$** | **Znakomicie!** | Algebra z rozdziału 4 opanowana bez zarzutu – masz świetną bazę przed kolejnym rozdziałem o równaniach! |
| **$20$–$25\ \text{pkt}$** | **Dobrze** | Bardzo solidny wynik! Przeanalizuj dokładnie tylko te 1–2 zadania, w których umknął znak lub czynnik. |
| **$14$–$19\ \text{pkt}$** | **Wymaga utrwalenia** | Wróć do wybranych lekcji według poniższej checklisty i przećwicz spokojnie po kilka przykładów. |
| **Poniżej $14\ \text{pkt}$** | **Czas na powtórkę** | Przejdź jeszcze raz fiszki i zadania z lekcji *Powtórka: wyrażenia algebraiczne i przekształcanie wzorów* – umiejętności z tego działu będą kluczowe w rozdziale o równaniach! |

```steps
title: Checklista – dokąd wrócić po ewentualnym błędzie?
steps:
  - icon: '1️⃣'
    title: 'Błąd w Zadaniu 1 lub 2 (budowanie wyrażeń i ujemne wartości)'
    text: 'Wróć do lekcji **Wyrażenia algebraiczne jednej i dwóch zmiennych oraz ich wartości** – utrwal nawiasy przy podstawianiu liczb ujemnych.'
  - icon: '2️⃣'
    title: 'Błąd w Zadaniu 3 lub 4 (redukcja i minus przed nawiasem)'
    text: 'Wróć do lekcji **Jednomiany i redukcja wyrazów podobnych** oraz **Dodawanie i odejmowanie sum algebraicznych**.'
  - icon: '3️⃣'
    title: 'Błąd w Zadaniu 5 lub 6 (mnożenie przez nawias i wyłączanie)'
    text: 'Wróć do lekcji **Mnożenie jednomianu przez sumę i wyłączanie przed nawias** – pamiętaj o sprawdzaniu przez wymnożenie!'
  - icon: '4️⃣'
    title: 'Błąd w Zadaniu 7 lub 9 (mnożenie dwumianów i nawias ochronny)'
    text: 'Wróć do lekcji **Mnożenie dwóch dwumianów: pole prostokąta w czterech kawałkach** – wypróbuj metodę tabelki $2 \times 2$.'
  - icon: '5️⃣'
    title: 'Błąd w Zadaniu 8 (przekształcanie wzorów)'
    text: 'Wróć do lekcji **Przekształcanie wzorów z geometrii, fizyki i chemii** – utrwal wyciąganie litery z mianownika i test liczbowy.'
done: Samoocena zakończona!
```
