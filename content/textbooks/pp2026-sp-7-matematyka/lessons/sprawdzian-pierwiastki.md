---
title: "Sprawdzian: pierwiastki"
requirements: ["kl7-8.1.7", "kl7-8.1.8", "kl7-8.1.9"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz pełne opanowanie umiejętności z rozdziału 3: obliczanie, szacowanie, porównywanie i upraszczanie pierwiastków,'
  - 'rozwiążesz 8 przekrojowych zadań egzaminacyjnych w zeszycie oraz test wielokrotnego wyboru,'
  - 'ocenisz swój wynik na podstawie jasnej punktacji i zaplanujesz ewentualną powtórkę.'
keywords: [sprawdzian, pierwiastki, pierwiastek kwadratowy, pierwiastek sześcienny, szacowanie, wyłączanie czynnika, samoocena]
---

## Jak pracować ze sprawdzianem?

Przed Tobą pełny sprawdzian podsumowujący rozdział 3 (**Pierwiastki – jak cofnąć potęgowanie**). Aby wynik był jak najbardziej wiarygodny:

1. Przygotuj czystą kartkę lub zeszyt i długopis. Z kalkulatora skorzystaj **wyłącznie w Zadaniu 8**!
2. Najpierw rozwiąż samodzielnie **wszystkie 8 zadań otwartych** z Części I – dopiero po zakończeniu odsłaniaj odpowiedzi i przyznawaj sobie punkty (łącznie do zdobycia **20 punktów**).
3. Następnie rozwiąż **8-pytaniowy test** w Części II.
4. Na końcu skorzystaj z tabeli samooceny, aby sprawdzić, które zagadnienia masz już w małym palcu, a co warto jeszcze poćwiczyć.

```callout
kind: wskazowka
title: Zasady przyznawania punktów w Części I
text: 'Za każdy w pełni poprawny podpunkt z pełnym tokiem rozumowania przyznaj sobie ułamek punktów przypisanych do zadania (np. w zadaniu za $2\ \text{pkt}$ z czterema podpunktami każdy podpunkt to $0{,}5\ \text{pkt}$). Jeśli wynik jest błędny wyłącznie z powodu drobnej pomyłki rachunkowej w ostatnim kroku, a metoda jest wzorowa – przyznaj połowę punktów za ten podpunkt.'
```

## Część I – Osiem zadań otwartych (20 punktów)

```reveal
title: 'Zadanie 1 (2 pkt) – dokładne pierwiastki ułamków i liczb ujemnych'
prompt: 'Oblicz bez użycia kalkulatora: a) $\sqrt{2\frac{7}{9}}$, b) $\sqrt{0{,}0169}$, c) $\sqrt[3]{-0{,}125}$, d) $\sqrt[3]{-1\frac{61}{64}}$.'
hint: 'Liczby mieszane zamień najpierw na ułamki niewłaściwe. Sprawdź wynik, podnosząc go z powrotem do kwadratu lub sześcianu.'
answer: 'a) $\sqrt{\frac{25}{9}} = \frac{5}{3} = \mathbf{1\frac{2}{3}}$ ($0{,}5\ \text{pkt}$). b) $\mathbf{0{,}13}$, bo $0{,}13^2 = 0{,}0169$ ($0{,}5\ \text{pkt}$). c) $\mathbf{-0{,}5}$, bo $(-0{,}5)^3 = -0{,}125$ ($0{,}5\ \text{pkt}$). d) $\sqrt[3]{-\frac{125}{64}} = -\frac{5}{4} = \mathbf{-1\frac{1}{4}}$ ($0{,}5\ \text{pkt}$).'
```

```reveal
title: 'Zadanie 2 (2 pkt) – szacowanie bez kalkulatora'
prompt: 'Znajdź dwie kolejne liczby całkowite, między którymi leży każda z liczb: a) $\sqrt{150}$, b) $\sqrt[3]{90}$, c) $14 - \sqrt{30}$.'
hint: 'Dla a) użyj kwadratów ($12^2$ i $13^2$), dla b) sześcianów ($4^3$ i $5^3$), a dla c) zacznij od oszacowania $\sqrt{30}$.'
answer: 'a) $144 < 150 < 169 \implies \mathbf{12 < \sqrt{150} < 13}$ ($0{,}5\ \text{pkt}$). b) $64 < 90 < 125 \implies \mathbf{4 < \sqrt[3]{90} < 5}$ ($0{,}5\ \text{pkt}$). c) $25 < 30 < 36 \implies 5 < \sqrt{30} < 6$, więc po odjęciu od $14$ mamy $\mathbf{8 < 14 - \sqrt{30} < 9}$ ($1\ \text{pkt}$).'
```

```reveal
title: 'Zadanie 3 (2 pkt) – porównywanie liczb z pierwiastkami'
prompt: 'Porównaj podane pary liczb bez użycia kalkulatora (wstaw znak $<$, $>$ lub $=$ i zapisz uzasadnienie): a) $3\sqrt{7}$ oraz $4\sqrt{4}$, b) $2\sqrt[3]{7}$ oraz $3\sqrt[3]{2}$.'
hint: 'Włącz czynniki stojące przed pierwiastkami z powrotem pod znak pierwiastka.'
answer: 'a) $3\sqrt{7} = \sqrt{9 \cdot 7} = \sqrt{63}$, natomiast $4\sqrt{4} = 4 \cdot 2 = 8 = \sqrt{64}$. Ponieważ $63 < 64$, mamy $\mathbf{3\sqrt{7} < 4\sqrt{4}}$ ($1\ \text{pkt}$). b) $2\sqrt[3]{7} = \sqrt[3]{8 \cdot 7} = \sqrt[3]{56}$, a $3\sqrt[3]{2} = \sqrt[3]{27 \cdot 2} = \sqrt[3]{54}$. Ponieważ $56 > 54$, mamy $\mathbf{2\sqrt[3]{7} > 3\sqrt[3]{2}}$ ($1\ \text{pkt}$).'
```

```reveal
title: 'Zadanie 4 (3 pkt) – mnożenie i dzielenie pierwiastków'
prompt: 'Oblicz bez kalkulatora: a) $\sqrt{12} \cdot \sqrt{27}$, b) $\frac{\sqrt{147}}{\sqrt{3}}$, c) $\frac{\sqrt[3]{-162}}{\sqrt[3]{6}}$.'
hint: 'Połącz pierwiastki tego samego stopnia pod jednym wspólnym znakiem.'
answer: 'a) $\sqrt{12 \cdot 27} = \sqrt{324} = \mathbf{18}$ ($1\ \text{pkt}$). b) $\sqrt{\frac{147}{3}} = \sqrt{49} = \mathbf{7}$ ($1\ \text{pkt}$). c) $\sqrt[3]{\frac{-162}{6}} = \sqrt[3]{-27} = \mathbf{-3}$ ($1\ \text{pkt}$).'
```

```reveal
title: 'Zadanie 5 (2 pkt) – uzasadnienie przez kontrprzykład'
prompt: 'Oceń, czy poniższe zdanie jest prawdziwe, czy fałszywe: „Dla dowolnych liczb dodatnich $a$ i $b$ zachodzi równość $\sqrt{a + b} = \sqrt{a} + \sqrt{b}$”. Swoją odpowiedź uzasadnij.'
hint: 'Sprawdź równość na parze znanych kwadratów, na przykład $a = 9, b = 16$ albo $a = 36, b = 64$.'
answer: 'Zdanie jest **fałszywe** ($1\ \text{pkt}$). **Kontrprzykład** ($1\ \text{pkt}$): przyjmijmy $a = 36$ i $b = 64$. Wówczas lewa strona wynosi $\sqrt{36 + 64} = \sqrt{100} = 10$, natomiast prawa strona wynosi $\sqrt{36} + \sqrt{64} = 6 + 8 = 14$. Ponieważ $10 \neq 14$, podana równość nie zachodzi (poprawny jest też każdy inny kontrprzykład, np. $a = 9, b = 16$ lub $a = 1, b = 1$).'
```

```reveal
title: 'Zadanie 6 (3 pkt) – wyłączanie czynnika i dodawanie pierwiastków'
prompt: 'Zapisz wyrażenia w najprostszej postaci: a) $\sqrt{75} + \sqrt{48} - \sqrt{27}$, b) $\sqrt[3]{40} + \sqrt[3]{135}$.'
hint: 'W a) szukaj kwadratów dających resztę $3$, a w b) sześcianów dających resztę $5$.'
answer: 'a) $\sqrt{25 \cdot 3} + \sqrt{16 \cdot 3} - \sqrt{9 \cdot 3} = 5\sqrt{3} + 4\sqrt{3} - 3\sqrt{3} = \mathbf{6\sqrt{3}}$ ($1{,}5\ \text{pkt}$). b) $\sqrt[3]{8 \cdot 5} + \sqrt[3]{27 \cdot 5} = 2\sqrt[3]{5} + 3\sqrt[3]{5} = \mathbf{5\sqrt[3]{5}}$ ($1{,}5\ \text{pkt}$).'
```

```reveal
title: 'Zadanie 7 (3 pkt) – łączenie potęg, nawiasów i pierwiastków'
prompt: 'Oblicz wartość wyrażenia krok po kroku: $\left(\frac{1}{2}\right)^{-3} + \sqrt[3]{-64} \cdot (3 - \sqrt{25}) - (-2)^2$.'
hint: 'Najpierw policz wnętrze nawiasu $(3 - \sqrt{25})$, zamień potęgę z ujemnym wykładnikiem i wyznacz pierwiastek sześcienny.'
answer: '1) $\left(\frac{1}{2}\right)^{-3} = 2^3 = 8$; $\sqrt[3]{-64} = -4$; $3 - \sqrt{25} = 3 - 5 = -2$; $(-2)^2 = 4$ ($1{,}5\ \text{pkt}$). 2) Podstawiamy i mnożymy: $8 + (-4) \cdot (-2) - 4 = 8 + 8 - 4$ ($1\ \text{pkt}$). 3) Końcowy wynik: $\mathbf{12}$ ($0{,}5\ \text{pkt}$).'
```

```reveal
title: 'Zadanie 8 (3 pkt) – zadanie praktyczne (tu użyj kalkulatora!)'
prompt: 'W ogrodzie znajduje się kwadratowa rabata kwiatowa o polu $30\ \text{m}^2$, a obok niej stoi sześcienna donica o objętości $0{,}216\ \text{m}^3$. a) Oblicz długość krawędzi donicy w centymetrach. b) Oblicz z pomocą kalkulatora obwód kwadratowej rabaty z dokładnością do $0{,}01\ \text{m}$ oraz podaj, ile pełnych jednometrowych obrzeży ogrodowych trzeba kupić, aby ją otoczyć.'
hint: 'Pamiętaj, że $1\ \text{m} = 100\ \text{cm}$. W podpunkcie b) najpierw pomnóż dokładniejszy wynik z kalkulatora przez $4$, a dopiero na końcu zaokrąglij!'
answer: 'a) Krawędź donicy: $a = \sqrt[3]{0{,}216\ \text{m}^3} = 0{,}6\ \text{m} = \mathbf{60\ \text{cm}}$ ($1\ \text{pkt}$). b) Bok rabaty to $\sqrt{30} \approx 5{,}4772\ \text{m}$, więc obwód wynosi $4 \cdot 5{,}4772 \approx \mathbf{21{,}91\ \text{m}}$ ($1\ \text{pkt}$). Ponieważ $21$ obrzeży to za mało (zabrakłoby ponad $90\ \text{cm}$), należy kupić **22 jednometrowe obrzeża** ($1\ \text{pkt}$).'
```

## Część II – Test przekrojowy (8 punktów)

```quiz
title: Test końcowy – rozdział 3 (Pierwiastki)
questions:
  - question: 'Ile wynosi wartość wyrażenia $\sqrt{1\frac{13}{36}}$?'
    options:
      - text: '$1\frac{1}{6}$'
        correct: true
      - text: '$1\frac{13}{6}$'
        feedback: 'Zamień liczbę mieszaną na ułamek niewłaściwy: $1\frac{13}{36} = \frac{49}{36}$, a $\sqrt{\frac{49}{36}} = \frac{7}{6} = 1\frac{1}{6}$!'
      - text: '$\frac{7}{36}$'
        feedback: 'Pierwiastek wyciągamy także z mianownika: $\sqrt{36} = 6$.'
      - text: '$1\frac{1}{3}$'
        feedback: 'Sprawdź kwadrat: $\left(\frac{7}{6}\right)^2 = \frac{49}{36} = 1\frac{13}{36}$.'
  - question: 'Która z poniższych równości jest PRAWDZIWA?'
    options:
      - text: '$\sqrt[3]{-0{,}001} = -0{,}1$'
        correct: true
      - text: '$\sqrt{0{,}9} = 0{,}3$'
        feedback: 'Sprawdź: $0{,}3^2 = 0{,}09$, a nie $0{,}9$!'
      - text: '$\sqrt{-25} = -5$'
        feedback: 'Pierwiastek kwadratowy z liczby ujemnej nie istnieje w zbiorze liczb rzeczywistych.'
      - text: '$\sqrt[3]{0{,}08} = 0{,}2$'
        feedback: 'Sprawdź: $0{,}2^3 = 0{,}008$ (trzy miejsca po przecinku), a nie $0{,}08$!'
  - question: 'Która liczba całkowita leży NAJBLIŻEJ wartości wyrażenia $\sqrt{62}$?'
    options:
      - text: '$8$'
        correct: true
      - text: '$7$'
        feedback: '$62$ leży bardzo blisko $64 = 8^2$ (różnica $2$) i daleko od $49 = 7^2$ (różnica $13$), więc $\sqrt{62}$ jest tuż poniżej $8$!'
      - text: '$6$'
        feedback: '$6^2 = 36$, to zdecydowanie za mało.'
      - text: '$31$'
        feedback: 'Pierwiastek kwadratowy to nie dzielenie przez $2$!'
  - question: 'Między jakimi kolejnymi liczbami całkowitymi leży liczba $11 - \sqrt{28}$?'
    options:
      - text: 'Między $5$ a $6$'
        correct: true
      - text: 'Między $6$ a $7$'
        feedback: 'Ponieważ $5 < \sqrt{28} < 6$, odejmując od $11$ „pięć z kawałkiem”, dostajemy „pięć z kawałkiem” – mniej niż $11 - 5 = 6$!'
      - text: 'Między $4$ a $5$'
        feedback: 'Odejmujemy mniej niż $6$, więc wynik jest większy od $11 - 6 = 5$.'
      - text: 'Między $16$ a $17$'
        feedback: 'W wyrażeniu jest odejmowanie, nie dodawanie!'
  - question: 'Ile wynosi wartość iloczynu $\sqrt[3]{4} \cdot \sqrt[3]{-16}$?'
    options:
      - text: '$-4$'
        correct: true
      - text: '$-8$'
        feedback: 'Łączymy pod pierwiastkiem **sześciennym**: $\sqrt[3]{-64} = -4$, bo $(-4)^3 = -64$ (nie $-8$, bo to byłby pierwiastek kwadratowy z $+64$)!'
      - text: '$4$'
        feedback: 'Iloczyn liczby dodatniej i ujemnej jest ujemny, więc pod pierwiastkiem sześciennym stoi $-64$.'
      - text: '$-64$'
        feedback: 'Pamiętaj o wyciągnięciu pierwiastka sześciennego z $-64$!'
  - question: 'Jak wygląda liczba $-5\sqrt{2}$ po włączeniu czynnika pod znak pierwiastka?'
    options:
      - text: '$-\sqrt{50}$'
        correct: true
      - text: '$\sqrt{-50}$'
        feedback: 'Minus zawsze zostaje na zewnątrz pierwiastka kwadratowego!'
      - text: '$-\sqrt{10}$'
        feedback: 'Wchodząc pod $\sqrt{\phantom{x}}$, piątka podnosi się do kwadratu: $5^2 \cdot 2 = 25 \cdot 2 = 50$.'
      - text: '$\sqrt{50}$'
        feedback: 'Zgubiony znak minus – liczba wyjściowa była ujemna!'
  - question: 'Ile wynosi wartość wyrażenia $\sqrt{80} - \sqrt{20}$?'
    options:
      - text: '$2\sqrt{5}$'
        correct: true
      - text: '$\sqrt{60}$'
        feedback: 'Nie odejmujemy liczb pod pierwiastkami! Wyłącz czynniki: $\sqrt{80} = 4\sqrt{5}$ i $\sqrt{20} = 2\sqrt{5}$, więc $4\sqrt{5} - 2\sqrt{5} = 2\sqrt{5}$.'
      - text: '$6\sqrt{5}$'
        feedback: 'W wyrażeniu jest odejmowanie, a nie dodawanie: $4\sqrt{5} - 2\sqrt{5} = 2\sqrt{5}$.'
      - text: '$2$'
        feedback: 'Nie gub $\sqrt{5}$ – od czterech pierwiastków z pięciu odejmujemy dwa pierwiastki z pięciu.'
  - question: 'Ile wynosi wartość wyrażenia $\sqrt{6^2 + 8^2} - 3^{-1} \cdot 12$?'
    options:
      - text: '$6$'
        correct: true
      - text: '$10$'
        feedback: 'Najpierw dodaj pod pierwiastkiem: $\sqrt{36 + 64} = \sqrt{100} = 10$ (nie $6 + 8 = 14$!). Następnie odejmij $\frac{1}{3} \cdot 12 = 4$: $10 - 4 = 6$.'
      - text: '$14$'
        feedback: 'Pamiętaj o odjęciu drugiego składnika: $3^{-1} \cdot 12 = 4$, oraz o dodaniu pod pierwiastkiem.'
      - text: '$-26$'
        feedback: 'Wykładnik $-1$ oznacza odwrotność ($\frac{1}{3}$), a nie mnożenie przez $-3$!'
```

## Część III – Samoocena i plan działania

Zsumuj punkty z Części I (maks. $20\ \text{pkt}$) oraz Części II (maks. $8\ \text{pkt}$ – po $1\ \text{pkt}$ za każdą dobrą odpowiedź). Łącznie można zdobyć **$28\ \text{punktów}$**.

| Twój wynik | Poziom opanowania | Co warto zrobić dalej? |
| :--- | :--- | :--- |
| **$25$–$28\ \text{pkt}$** | **Świetnie!** | Rozdział 3 opanowany wzorowo – śmiało ruszaj do rozdziału 4 (wyrażenia algebraiczne). |
| **$19$–$24\ \text{pkt}$** | **Dobrze** | Solidne podstawy! Sprawdź tylko te 1–2 zadania, w których pojawiły się błędy, i zanotuj, na jakiej pułapce się zatrzymały. |
| **$13$–$18\ \text{pkt}$** | **Warto utrwalić** | Wróć do konkretnych lekcji wskazanych niżej i rozwiąż ponownie po dwa przykłady z każdej słabszej strefy. |
| **Poniżej $13\ \text{pkt}$** | **Potrzebna spokojna powtórka** | Przejdź jeszcze raz fiszki i zadania z lekcji *Powtórka: pierwiastki kwadratowe i sześcienne*, krok po kroku, bez pośpiechu. |

```steps
title: 'Szybka checklista – gdzie zajrzeć, jeśli któreś zadanie sprawiło trudność?'
steps:
  - icon: '1️⃣'
    title: 'Błąd w Zadaniu 1 (ułamki, liczby mieszane, minusy)'
    text: 'Wróć do lekcji **Pierwiastek kwadratowy i sześcienny** – przećwicz zamianę liczb mieszanych na ułamki niewłaściwe i liczenie cyfr po przecinku.'
  - icon: '2️⃣'
    title: 'Błąd w Zadaniu 2 lub 8 (szacowanie i zaokrąglanie)'
    text: 'Wróć do lekcji **Szacowanie wartości pierwiastków i przybliżenia na kalkulatorze** – utrwal metodę „kanapki” między sąsiednimi kwadratami i sześcianami.'
  - icon: '3️⃣'
    title: 'Błąd w Zadaniu 4 lub 5 (mnożenie, dzielenie, kontrprzykład)'
    text: 'Wróć do lekcji **Mnożenie i dzielenie pierwiastków oraz wielka pułapka dodawania** – zapamiętaj granicę między mnożeniem a dodawaniem pod pierwiastkiem.'
  - icon: '4️⃣'
    title: 'Błąd w Zadaniu 3 lub 6 (wyłączanie i włączanie czynnika)'
    text: 'Wróć do lekcji **Wyłączanie liczby przed znak pierwiastka i włączanie pod pierwiastek** – potrenuj rozkład na pary i trójki czynników pierwszych.'
  - icon: '5️⃣'
    title: 'Błąd w Zadaniu 7 (kolejność działań i potęgi)'
    text: 'Wróć do lekcji **Warsztat: łączenie nawiasów, ułamków, potęg i pierwiastków** – zapisuj obliczenia spokojnie linijka pod linijką.'
done: Samoocena gotowa!
```
