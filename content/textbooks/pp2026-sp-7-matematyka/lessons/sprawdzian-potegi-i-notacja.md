---
title: "Sprawdzian: potęgi i notacja wykładnicza"
requirements: ["kl7-8.1.3", "kl7-8.1.4", "kl7-8.1.5", "kl7-8.1.6"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz bezbłędność w obliczaniu potęg liczb wymiernych, znakach oraz wykładniku zerowym i ujemnym,'
  - 'zweryfikujesz sprawność stosowania wszystkich praw działań na potęgach w złożonych ułamkach,'
  - 'porównasz wielkie potęgi bez kalkulatora i rozwiążesz zadanie praktyczne z notacją wykładniczą,'
  - 'ocenisz swój wynik w skali punktowej przed przejściem do rozdziału o pierwiastkach.'
keywords: [sprawdzian, potęgi, wykładnik ujemny, prawa działań na potęgach, notacja wykładnicza, porównywanie potęg]
---

## Zasady sprawdzianu

Przygotuj czystą kartkę i długopis (tym razem pracujesz **bez kalkulatora** – wszystkie liczby zostały dobrane tak, żeby dało się je pięknie skrócić!). Czas na rozwiązanie całego sprawdzianu to **45 minut**.

- **Część I (zadania 1–9):** test wyboru – $9$ pytań po $1$ punkcie (maksymalnie **$9$ pkt**).
- **Część II (zadania 10–13):** zadania otwarte i obliczeniowe – $4$ zadania po $3$ punkty (maksymalnie **$12$ pkt**). Zapisz pełne rozwiązania na kartce, a dopiero potem odsłoń klucz i przyznaj sobie punkty!
- **Część III (zadanie 14):** porządkowanie wartości potęg – maksymalnie **$3$ pkt** (za bezbłędną kolejność wszystkich $5$ liczb przyznajesz $3$ pkt, za jedną zamianę sąsiednich liczb $2$ pkt, za dwie zamiany $1$ pkt).

Łącznie do zdobycia są **$24$ punkty**. Powodzenia!

## Część I – Zadania zamknięte (9 pkt)

```quiz
title: 'Część I: Test przekrojowy z Rozdziału 2 (9 pytań po 1 pkt)'
questions:
  - question: 'Zadanie 1. Ile wynosi wartość wyrażenia $-5^2 + (-5)^2$?'
    options:
      - text: '$0$'
        correct: true
      - text: '$50$'
        feedback: 'Pierwszy składnik nie ma nawiasu, więc $-5^2 = -25$. Drugi ma nawias i daje $+25$. Zatem $-25 + 25 = 0$.'
      - text: '$-50$'
        feedback: 'W drugim składniku minus siedzi w nawiasie z parzystym wykładnikiem: $(-5)^2 = +25$. Stąd $-25 + 25 = 0$.'
      - text: '$-20$'
        feedback: 'Pamiętaj, że $5^2 = 25$ (nie $10$!). Mamy $-25 + 25 = 0$.'
  - question: 'Zadanie 2. Ile wynosi $\left(\frac{3}{5}\right)^{-2}$?'
    options:
      - text: '$\frac{25}{9}$'
        correct: true
      - text: '$-\frac{9}{25}$'
        feedback: 'Wykładnik ujemny odwraca ułamek, a nie zmienia znaku wyniku na ujemny: $\left(\frac{5}{3}\right)^2 = \frac{25}{9}$.'
      - text: '$\frac{9}{25}$'
        feedback: 'To wartość z wykładnikiem dodatnim $+2$. Z minusem najpierw odwracamy ułamek: $\left(\frac{5}{3}\right)^2 = \frac{25}{9}$.'
      - text: '$\frac{5}{3}$'
        feedback: 'Po odwróceniu ułamka trzeba go jeszcze podnieść do kwadratu: $\left(\frac{5}{3}\right)^2 = \frac{25}{9}$.'
  - question: 'Zadanie 3. Ile wynosi wartość wyrażenia $(-3)^0 - (-1)^{21}$?'
    options:
      - text: '$2$'
        correct: true
      - text: '$0$'
        feedback: 'Sprawdź znak drugiego składnika: $(-1)^{21} = -1$, a odejmowanie $-1$ daje dodawanie $+1$! Zatem $1 - (-1) = 2$.'
      - text: '$-2$'
        feedback: 'W pierwszym składniku minus jest w nawiasie, więc $(-3)^0 = +1$. Potem $1 - (-1) = 2$.'
      - text: '$1$'
        feedback: 'Policz uważnie: $(-3)^0 = 1$ i $(-1)^{21} = -1$, zatem $1 - (-1) = 1 + 1 = 2$.'
  - question: 'Zadanie 4. Zapisz wyrażenie $\frac{3^5 \cdot 3^{-2}}{3^{-1}}$ w postaci jednej potęgi trójki.'
    options:
      - text: '$3^4$'
        correct: true
      - text: '$3^2$'
        feedback: 'Uwaga na odejmowanie ujemnego wykładnika! W liczniku mamy $3^3$, a potem $3^{3 - (-1)} = 3^{3 + 1} = 3^4$.'
      - text: '$3^8$'
        feedback: 'W liczniku dodajemy $5 + (-2) = 3$ (nie $5 + 2 = 7$!). Potem $3 - (-1) = 4$.'
      - text: '$3^{-4}$'
        feedback: 'Sprawdź znaki po kolei: licznik $5 + (-2) = 3$, dzielenie $3 - (-1) = +4$. Wynik to $3^4$.'
  - question: 'Zadanie 5. Ile wynosi wartość iloczynu $4^5 \cdot (0{,}25)^5$?'
    options:
      - text: '$1$'
        correct: true
      - text: '$1^{10}$'
        feedback: 'Co prawda $1^{10} = 1$, ale poprawna reguła zostawia ten sam wykładnik $5$: $(4 \cdot 0{,}25)^5 = 1^5 = 1$ – wybierz najprostszą postać $1$.'
      - text: '$4$'
        feedback: 'Wpakuj obie liczby pod wspólny wykładnik $5$: $(4 \cdot 0{,}25)^5 = 1^5 = 1$.'
      - text: '$5$'
        feedback: 'Pamiętaj, że $1^5 = 1 \cdot 1 \cdot 1 \cdot 1 \cdot 1 = 1$, a nie $5$!'
  - question: 'Zadanie 6. Która potęga liczby $3$ jest równa liczbie $27^4$?'
    options:
      - text: '$3^{12}$'
        correct: true
      - text: '$3^7$'
        feedback: 'Ponieważ $27 = 3^3$, mamy $(3^3)^4 = 3^{3 \cdot 4} = 3^{12}$ – w potędze potęgi wykładniki mnożymy!'
      - text: '$3^{81}$'
        feedback: 'Wykładniki $3$ i $4$ mnożymy ($3 \cdot 4 = 12$), nie podnosimy $3$ do potęgi $4$.'
      - text: '$3^8$'
        feedback: 'Liczba $27$ to $3^3$ (a nie $3^2$), więc $(3^3)^4 = 3^{12}$.'
  - question: 'Zadanie 7. Suma $3^6 + 3^6 + 3^6$ zapisana w postaci jednej potęgi trójki to:'
    options:
      - text: '$3^7$'
        correct: true
      - text: '$3^{18}$'
        feedback: 'Dodajemy trzy jednakowe składniki (nie mnożymy ich!): $3 \cdot 3^6 = 3^1 \cdot 3^6 = 3^7$.'
      - text: '$9^6$'
        feedback: 'Sprawdź na małych wykładnikach: $3^1 + 3^1 + 3^1 = 9 = 3^2$ (czyli wykładnik rośnie o $1$, a nie podstawa!).'
      - text: '$9^{18}$'
        feedback: 'Trzy kopie liczby $3^6$ zapisujemy jako $3 \cdot 3^6 = 3^{1 + 6} = 3^7$.'
  - question: 'Zadanie 8. Liczba $0{,}00062$ zapisana w notacji wykładniczej to:'
    options:
      - text: '$6{,}2 \cdot 10^{-4}$'
        correct: true
      - text: '$6{,}2 \cdot 10^{-3}$'
        feedback: 'Policz skoki przecinka: od miejsca po pierwszym zerze za szóstkę są $4$ miejsca (trzy zera i szóstka), więc $6{,}2 \cdot 10^{-4}$.'
      - text: '$62 \cdot 10^{-5}$'
        feedback: 'W notacji wykładniczej czynnik z przodu musi spełniać warunek $1 \le a < 10$. Poprawnie: $6{,}2 \cdot 10^{-4}$.'
      - text: '$6{,}2 \cdot 10^4$'
        feedback: 'Dodatni wykładnik daje liczbę $62\,000$, a nasza liczba jest mniejsza od $1$ – potrzebny jest minus: $6{,}2 \cdot 10^{-4}$.'
  - question: 'Zadanie 9. Która z poniższych liczb jest NAJMNIEJSZA?'
    options:
      - text: '$8{,}5 \cdot 10^{-7}$'
        correct: true
      - text: '$1{,}8 \cdot 10^{-5}$'
        feedback: 'Najpierw porównuj wykładniki! Wykładnik $-7$ jest mniejszy niż $-5$ i $-6$, więc $8{,}5 \cdot 10^{-7}$ jest najmniejsza.'
      - text: '$9{,}1 \cdot 10^{-6}$'
        feedback: 'Wykładnik $-7$ leży bardziej na lewo na osi liczbowej niż $-6$, więc $8{,}5 \cdot 10^{-7} < 9{,}1 \cdot 10^{-6}$.'
      - text: '$4{,}2 \cdot 10^{-5}$'
        feedback: 'To największa liczba w całym zestawie! Najmniejszy wykładnik ma $8{,}5 \cdot 10^{-7}$.'
```

## Część II – Zadania otwarte i obliczeniowe (12 pkt)

Rozwiąż każde zadanie na kartce, zapisując pośrednie kroki, a następnie sprawdź rozwiązanie i przyznaj punkty według klucza.

```reveal
title: 'Zadanie 10 (3 pkt) – Liczby wymierne, znaki i wykładnik ujemny'
prompt: 'Oblicz wartość wyrażenia $\left(-1\frac{1}{2}\right)^2 + \left(\frac{1}{2}\right)^{-3} - (-2)^2$.'
hint: 'Zamień liczbę mieszaną na ułamek niewłaściwy $-\frac{3}{2}$, odwróć ułamek z ujemnym wykładnikiem i pilnuj znaków.'
answer: 'Pierwszy składnik: $\left(-\frac{3}{2}\right)^2 = \frac{9}{4} = 2\frac{1}{4}$ (1 pkt). Drugi i trzeci składnik: $\left(\frac{1}{2}\right)^{-3} = 2^3 = 8$ oraz $(-2)^2 = 4$ (1 pkt). Ostateczny wynik: $2\frac{1}{4} + 8 - 4 = 6\frac{1}{4}$ (1 pkt).'
```

```reveal
title: 'Zadanie 11 (3 pkt) – Wielokrokowe upraszczanie ułamka potęgowego'
prompt: 'Sprowadź wszystkie potęgi do podstawy $2$ i oblicz wartość ułamka $\frac{8^4 \cdot 4^{-3}}{16 \cdot 2^{-1}}$.'
hint: 'Zapisz $8 = 2^3$, $4 = 2^2$ oraz $16 = 2^4$, użyj potęgi potęgi, uprość osobno licznik i mianownik, a na końcu odejmij wykładniki.'
answer: 'Zamiana na potęgi dwójki: $8^4 = (2^3)^4 = 2^{12}$, $4^{-3} = (2^2)^{-3} = 2^{-6}$, $16 = 2^4$ (1 pkt). Uproszczenie licznika i mianownika: licznik $2^{12} \cdot 2^{-6} = 2^6$, mianownik $2^4 \cdot 2^{-1} = 2^3$ (1 pkt). Dzielenie i wynik: $\frac{2^6}{2^3} = 2^{6 - 3} = 2^3 = 8$ (1 pkt).'
```

```reveal
title: 'Zadanie 12 (3 pkt) – Porównywanie trzech wielkich potęg'
prompt: 'Ustaw liczby $a = 2^{45}$, $b = 3^{30}$ oraz $c = 5^{15}$ w kolejności od najmniejszej do największej. Uzasadnij odpowiedź bez użycia kalkulatora.'
hint: 'Zauważ, że wszystkie trzy wykładniki ($45$, $30$ i $15$) dzielą się przez $15$. Sprowadź wszystkie liczby do wspólnego wykładnika $15$!'
answer: 'Wskazanie wspólnego wykładnika $15$ (1 pkt). Zapisanie liczb za pomocą potęgi potęgi: $a = (2^3)^{15} = 8^{15}$, $b = (3^2)^{15} = 9^{15}$, $c = 5^{15}$ (1 pkt). Ponieważ $5 < 8 < 9$, mamy $5^{15} < 8^{15} < 9^{15}$, czyli **$c < a < b$** (1 pkt).'
```

```reveal
title: 'Zadanie 13 (3 pkt) – Bakterie w notacji wykładniczej'
prompt: 'Masa jednej bakterii wynosi około $2 \cdot 10^{-12}\ \text{g}$. (a) Oblicz masę $3{,}5 \cdot 10^8$ takich bakterii. (b) Oblicz, ile takich bakterii ważyłoby razem dokładnie $1\ \text{g}$. Oba wyniki zapisz w poprawnej notacji wykładniczej.'
hint: 'W podpunkcie (a) pomnóż liczbę bakterii przez masę jednej. W podpunkcie (b) podziel $1\ \text{g}$ przez $2 \cdot 10^{-12}\ \text{g}$ i pamiętaj o poprawieniu $0{,}5 \cdot 10^{12}$ na notację wykładniczą!'
answer: '(a) Masa: $(2 \cdot 10^{-12}) \cdot (3{,}5 \cdot 10^8) = (2 \cdot 3{,}5) \cdot 10^{-12 + 8} = 7 \cdot 10^{-4}\ \text{g}$ (1 pkt). (b) Liczba bakterii: $\frac{1}{2 \cdot 10^{-12}} = \frac{1}{2} \cdot 10^{12} = 0{,}5 \cdot 10^{12}$ (1 pkt). Poprawienie do notacji wykładniczej: $0{,}5 \cdot 10^{12} = 5 \cdot 10^{11}$ bakterii (1 pkt).'
```

## Część III – Porządkowanie liczb (3 pkt)

```order
task: 'Zadanie 14 (3 pkt): Oblicz w pamięci i ustaw liczby od NAJMNIEJSZEJ do NAJWIĘKSZEJ.'
items:
  - '$-3^2$'
  - '$(-3)^{-2}$'
  - '$2 \cdot 10^{-1}$'
  - '$7^0$'
  - '$\left(\frac{1}{3}\right)^{-2}$'
```

## Tabela samooceny

Zlicz punkty ze wszystkich trzech części (maksymalnie $24$ pkt) i sprawdź swój poziom:

| liczba punktów | poziom opanowania rozdziału | rekomendacja |
|---|---|---|
| **$22$–$24$ pkt** ($92\%$–$100\%$) | **Celujący** – mistrzostwo potęg! | Masz pancerny fundament pod pierwiastki i algebrę. Czas na Rozdział 3! |
| **$18$–$21$ pkt** ($75\%$–$88\%$) | **Bardzo dobry / dobry** | Bardzo dobra znajomość reguł. Sprawdź tylko 1–2 drobne pułapki, na których uciekły punkty. |
| **$13$–$17$ pkt** ($54\%$–$71\%$) | **Dostateczny** | Rozumiesz podstawy, ale warto jeszcze poćwiczyć wykładniki ujemne i sprowadzanie do wspólnej podstawy. |
| **$0$–$12$ pkt** (poniżej $54\%$) | **Wymaga powtórki** | Wróć na spokojnie do lekcji [Powtórka: potęgi i notacja wykładnicza](/lekcja/pp2026-sp-7-matematyka/powtorka-potegi-i-notacja) i przećwicz sześć głównych pułapek. |

## Podsumowanie

- Ten sprawdzian przetestował cały zestaw umiejętności z potęgowania: **znaki i nawiasy**, **wykładnik $0$ i ujemny**, **wszystkie prawa działań**, **porównywanie gigantycznych potęg** oraz **notację wykładniczą**.
- Z potęgami będziesz się teraz spotykać w całej dalszej matematyce, fizyce i chemii – już w kolejnym rozdziale poznasz działanie odwrotne do potęgowania, czyli **pierwiastki**!
