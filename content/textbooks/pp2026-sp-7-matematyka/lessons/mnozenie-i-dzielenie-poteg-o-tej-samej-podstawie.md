---
title: "Mnożenie i dzielenie potęg o tej samej podstawie"
requirements: ["kl7-8.1.5", "kl7-8.1.5.a"]
minutes: 45
status: szkic
goals:
  - 'zrozumiesz przez rozpisanie czynników, dlaczego przy mnożeniu potęg o tej samej podstawie dodajemy wykładniki, a przy dzieleniu je odejmujemy,'
  - 'zastosujesz oba prawa także dla wykładników ujemnych – bez błędów przy odejmowaniu liczby ujemnej,'
  - 'unikniesz dwóch najczęstszych pułapek: mnożenia podstaw oraz stosowania reguł potęg do dodawania.'
keywords: [mnożenie potęg, dzielenie potęg, ta sama podstawa, wykładnik ujemny, prawa działań na potęgach]
---

## Zliczanie czynników zamiast wielkiego mnożenia

Wyobraź sobie, że trzeba policzyć $2^3 \cdot 2^4$. Oczywiście można policzyć osobno $8 \cdot 16 = 128$, ale co zrobić, gdy na kartce stoi $2^{15} \cdot 2^{20}$? Nikt nie chce mnożyć trzydziestu pięciu dwójek w słupku!

Wystarczy rozpisać pierwszy przykład na pojedyncze dwójki i policzyć, ile ich w sumie stoi w jednym rządku:

$$
2^3 \cdot 2^4 = (\underbrace{2 \cdot 2 \cdot 2}_{3\ \text{dwójki}}) \cdot (\underbrace{2 \cdot 2 \cdot 2 \cdot 2}_{4\ \text{dwójki}}) = \underbrace{2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2}_{3 + 4 = 7\ \text{dwójek}} = 2^7
$$

Sprawdźmy na liczbach: $8 \cdot 16 = 128$, a $2^7 = 128$! Wszystko się zgadza – i teraz od razu widzisz, że $2^{15} \cdot 2^{20} = 2^{35}$!

Zauważ jedną arcyważną rzecz: **podstawa potęgi ($2$) w ogóle się nie zmienia!** Bardzo częsty błąd w pośpiechu to napisanie $2^3 \cdot 2^4 = 4^7$. Sprawdź, jak bardzo byłoby to źle: $2^7 = 128$, podczas gdy $4^7 = 16\,384$!

## Skracanie czynników, czyli dzielenie potęg

Teraz zróbmy dokładnie to samo dla dzielenia: ile wynosi $\frac{2^6}{2^2}$? Rozpisujemy licznik i mianownik na pojedyncze dwójki i skracamy pary:

$$
\frac{2^6}{2^2} = \frac{\cancel{2} \cdot \cancel{2} \cdot 2 \cdot 2 \cdot 2 \cdot 2}{\cancel{2} \cdot \cancel{2}} = 2 \cdot 2 \cdot 2 \cdot 2 = 2^4
$$

Z sześciu dwójek w liczniku dwie się skróciły, więc zostały $6 - 2 = 4$ dwójki! A gdybyśmy w liczniku mieli mniej dwójek niż w mianowniku, np. $\frac{2^2}{2^5}$? Po skróceniu zostają trzy dwójki **w mianowniku**: $\frac{1}{2^3} = 2^{-3}$. A ze wzoru na odejmowanie wykładników: $2^{2 - 5} = 2^{-3}$!

```callout
kind: definicja
title: Dwa podstawowe prawa dla tej samej podstawy
text: 'Dla każdej liczby $a \neq 0$ oraz dowolnych liczb całkowitych $m$ i $n$ (dodatnich, zera lub ujemnych!): **mnożenie** to $a^m \cdot a^n = a^{m + n}$ (dodajemy wykładniki, podstawę przepisujemy bez zmian), a **dzielenie** to $\frac{a^m}{a^n} = a^m : a^n = a^{m - n}$ (odejmujemy wykładnik mianownika od wykładnika licznika).'
```

Pamiętaj też o **niewidzialnej jedynce** nad samotną liczbą: zapis $7 \cdot 7^4$ oznacza $7^1 \cdot 7^4 = 7^{1 + 4} = 7^5$ (a nie $7^4$!).

## Prawa te działają również dla wykładników ujemnych!

To właśnie piękno matematyki: wykładnik ujemny z poprzedniej lekcji zdefiniowano tak, żeby **wszystkie prawa działań na potęgach działały identycznie również z minusami!**

Sprawdźmy najpierw mnożenie z ujemnym wykładnikiem:

$$
5^4 \cdot 5^{-6} = 5^{4 + (-6)} = 5^{-2} = \frac{1}{25}
$$

Czy na pewno tak jest? Sprawdźmy „na piechotę” bez wzoru: $5^4 \cdot 5^{-6} = 5^4 \cdot \frac{1}{5^6} = \frac{5^4}{5^6} = \frac{1}{5^2} = \frac{1}{25}$. Idealnie!

### Uwaga na odejmowanie minusa przy dzieleniu!

Oto miejsce, w którym najłatwiej o drobną pomyłkę ze znakiem. Policzmy:

$$
\frac{2^3}{2^{-2}}
$$

Zgodnie ze wzorem odejmujemy dolny wykładnik ($-2$) od górnego ($3$). A **odjęcie liczby ujemnej to dodanie liczby dodatniej**!

$$
\frac{2^3}{2^{-2}} = 2^{3 - (-2)} = 2^{3 + 2} = 2^5 = 32
$$

Sprawdźmy bez wzoru, żeby mieć $100\%$ pewności:

$$
\frac{2^3}{2^{-2}} = \frac{8}{\frac{1}{4}} = 8 : \frac{1}{4} = 8 \cdot 4 = 32 = 2^5
$$

Zobacz jeszcze jeden przykład, gdzie oba wykładniki są ujemne:

$$
\frac{3^{-4}}{3^{-7}} = 3^{-4 - (-7)} = 3^{-4 + 7} = 3^3 = 27
$$

```steps
title: 'Bezpieczny schemat dzielenia potęg z minusami'
steps:
  - icon: 🔎
    title: 'Krok 1: Upewnij się, że podstawy są identyczne'
    text: 'Wzory działają tylko dla tej samej podstawy (np. obie potęgi to potęgi liczby $3$).'
  - icon: 📝
    title: 'Krok 2: Zapisz odejmowanie w nawiasie, gdy na dole jest minus'
    text: 'Zamiast zgadywać znak w pamięci, napisz jawnie: $3^{-4 - (-7)}$.'
  - icon: ➕
    title: 'Krok 3: Zamień dwa minusy obok siebie na plus'
    text: '$-4 - (-7) = -4 + 7 = 3$, więc wynik to $3^3 = 27$.'
done: Ten jeden nawias przy minusie ratuje przed niemal każdym błędem!
```

## Czego NIE WOLNO robić z tymi wzorami?

Te dwa prawa dotyczą **wyłącznie mnożenia i dzielenia**! Przy dodawaniu i odejmowaniu potęg **nie wolno** dodawać ani odejmować wykładników:

| błąd (NIE WOLNO!) | sprawdzenie na małych liczbach | jak zrobić poprawnie? |
|---|---|---|
| $2^3 \cdot 2^4 \stackrel{?}{=} 4^7$ | $8 \cdot 16 = 128$, ale $4^7 = 16\,384$ | podstawę przepisujemy: $2^3 \cdot 2^4 = 2^7 = 128$ |
| $\frac{4^6}{4^2} \stackrel{?}{=} 4^3$ | $4096 : 16 = 256 = 4^4$, ale $4^3 = 64$ | wykładniki odejmujemy (nie dzielimy!): $4^{6 - 2} = 4^4$ |
| $2^3 + 2^4 \stackrel{?}{=} 2^7$ | $8 + 16 = 24$, ale $2^7 = 128$ | po prostu policz wartości i dodaj: $8 + 16 = 24$ |

```callout
kind: wskazowka
title: Sprytny wyjątek przy dodawaniu IDENTYCZNYCH potęg!
text: 'Co prawda $2^3 + 2^4$ nie da się zapisać jako jednej potęgi dwójki, ale sumę **dwóch identycznych potęg dwójki** już tak! Policz sztuki: $2^3 + 2^3 = 2 \cdot 2^3 = 2^1 \cdot 2^3 = 2^4$ ($8 + 8 = 16$). A suma trzech identycznych potęg trójki? $3^5 + 3^5 + 3^5 = 3 \cdot 3^5 = 3^6$!'
```

## Poćwicz mnożenie i dzielenie potęg

```match
title: Połącz wyrażenie z jego prostszą postacią
pairs:
  - { left: '$2^3 \cdot 2^5$', right: '$2^8$' }
  - { left: '$\frac{2^3}{2^{-5}}$', right: '$2^8$' }
  - { left: '$2^3 \cdot 2^{-5}$', right: '$2^{-2}$' }
  - { left: '$\frac{2^8}{2^2}$', right: '$2^6$' }
  - { left: '$2 \cdot 2^5$', right: '$2^6$' }
```

```reveal
title: 'Zadanie 1: Ułamek z wykładnikiem ujemnym w liczniku'
prompt: 'Zapisz wyrażenie $\frac{3^5 \cdot 3^{-2}}{3^5}$ w postaci jednej potęgi liczby $3$, a następnie oblicz jego wartość.'
hint: 'Najpierw uprość licznik przez dodanie wykładników ($5 + (-2)$), a potem odejmij wykładnik mianownika (albo zauważ, że $3^5$ skraca się od razu z $3^5$!).'
answer: 'Licznik: $3^{5 + (-2)} = 3^3$. Całość: $\frac{3^3}{3^5} = 3^{3 - 5} = 3^{-2} = \frac{1}{9}$. (Jeszcze szybciej: skracamy $3^5$ z $3^5$ i od razu zostaje $3^{-2} = \frac{1}{9}$!)'
```

```reveal
title: 'Zadanie 2: Ułamek z dwoma wykładnikami ujemnymi'
prompt: 'Zapisz w postaci jednej potęgi piątki i oblicz: $\frac{5^{-2} \cdot 5^6}{5^{-1} \cdot 5^3}$.'
hint: 'Osobno dodaj wykładniki w liczniku i osobno w mianowniku, a na końcu odejmij wynik z dołu od wyniku z góry.'
answer: 'Licznik: $5^{-2 + 6} = 5^4$. Mianownik: $5^{-1 + 3} = 5^2$. Dzielimy: $\frac{5^4}{5^2} = 5^{4 - 2} = 5^2 = 25$.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Ile wynosi iloczyn $2^3 \cdot 2^5$ zapisany w postaci jednej potęgi?'
    options:
      - text: '$2^8$'
        correct: true
      - text: '$4^8$'
        feedback: 'Nie mnożymy podstaw! Podstawa zostaje równa $2$, a wykładniki dodajemy: $2^{3 + 5} = 2^8$.'
      - text: '$2^{15}$'
        feedback: 'Przy mnożeniu potęg o tej samej podstawie wykładniki **dodajemy** ($3 + 5 = 8$), a nie mnożymy!'
      - text: '$4^{15}$'
        feedback: 'Ani podstaw nie mnożymy, ani wykładników nie mnożymy – podstawę przepisujemy, a wykładniki dodajemy: $2^8$.'
  - question: 'Ile wynosi iloraz $\frac{7^4}{7^{-2}}$?'
    options:
      - text: '$7^6$'
        correct: true
      - text: '$7^2$'
        feedback: 'Uwaga na odejmowanie liczby ujemnej! $4 - (-2) = 4 + 2 = 6$, a nie $4 - 2 = 2$.'
      - text: '$7^{-2}$'
        feedback: 'Nie dzielimy wykładników ($4 : (-2)$)! Odejmujemy dolny wykładnik od górnego: $4 - (-2) = 6$.'
      - text: '$7^{-6}$'
        feedback: 'Zapisz dokładnie znak: $7^{4 - (-2)} = 7^{4 + 2} = 7^6$.'
  - question: 'Ile wynosi wartość wyrażenia $5^3 \cdot 5^{-5}$?'
    options:
      - text: '$\frac{1}{25}$'
        correct: true
      - text: '$25$'
        feedback: 'Dodaj wykładniki ze znakami: $3 + (-5) = -2$, a $5^{-2} = \frac{1}{5^2} = \frac{1}{25}$.'
      - text: '$-25$'
        feedback: 'Wykładnik wychodzi $-2$, ale minus w wykładniku odwraca liczbę zamiast zmieniać jej znak: $5^{-2} = \frac{1}{25}$.'
      - text: '$\frac{1}{125}$'
        feedback: 'Sprawdź dodawanie wykładników: $3 + (-5) = -2$, więc $5^{-2} = \frac{1}{25}$ (nie $\frac{1}{125}$).'
  - question: 'Dla $a \neq 0$ wyrażenie $a \cdot a^6 : a^2$ jest równe:'
    options:
      - text: '$a^5$'
        correct: true
      - text: '$a^4$'
        feedback: 'Pamiętaj o niewidzialnej jedynce przy pierwszym czynniku: $a = a^1$! Mamy więc $a^{1 + 6 - 2} = a^5$.'
      - text: '$a^3$'
        feedback: 'W dzieleniu odejmujemy wykładnik ($7 - 2 = 5$), a nie dzielimy przez $2$!'
      - text: '$a^9$'
        feedback: 'Przy dzieleniu przez $a^2$ wykładnik $2$ odejmujemy, a nie dodajemy: $1 + 6 - 2 = 5$.'
  - question: 'Która z poniższych równości jest PRAWDZIWA?'
    options:
      - text: '$2^4 + 2^4 = 2^5$'
        correct: true
      - text: '$3^2 + 3^2 = 3^4$'
        feedback: 'Sprawdź na liczbach: $3^2 + 3^2 = 9 + 9 = 18$, podczas gdy $3^4 = 81$. Przy dodawaniu nie dodajemy wykładników!'
      - text: '$5^3 \cdot 5^2 = 25^5$'
        feedback: 'Przy mnożeniu potęg o tej samej podstawie podstawę przepisujemy: $5^3 \cdot 5^2 = 5^5$ (nie $25^5$).'
      - text: '$\frac{4^6}{4^2} = 4^3$'
        feedback: 'Przy dzieleniu odejmujemy wykładniki ($6 - 2 = 4$), nie dzielimy ich ($6 : 2 = 3$). Poprawnie to $4^4$.'
```

## Podsumowanie

- **Mnożenie potęg o tej samej podstawie:** podstawę przepisujemy, a wykładniki **dodajemy** ($a^m \cdot a^n = a^{m + n}$).
- **Dzielenie potęg o tej samej podstawie:** podstawę przepisujemy, a wykładniki **odejmujemy** ($\frac{a^m}{a^n} = a^{m - n}$).
- Obie reguły działają identycznie dla wykładników ujemnych – pilnuj tylko nawiasu przy odejmowaniu minusa ($\frac{2^3}{2^{-2}} = 2^{3 - (-2)} = 2^5$).
- Samotna liczba $a$ ma ukryty wykładnik $1$: $a = a^1$.
- Reguły te **nie działają przy dodawaniu i odejmowaniu** potęg (wyjątkiem jest zliczanie identycznych składników, np. $2^4 + 2^4 = 2 \cdot 2^4 = 2^5$).
