---
title: "Wykładniki ujemne: co właściwie znaczy potęga z minusem?"
requirements: ["kl7-8.1.4", "kl7-8.5.3.c"]
minutes: 45
status: szkic
goals:
  - 'zrozumiesz na drabinie dzielenia, co naprawdę oznacza potęga o wykładniku ujemnym (np. $2^{-3}$),'
  - 'zapamiętasz raz na zawsze, że minus w wykładniku odwraca podstawę, a nie zmienia znaku wyniku na ujemny,'
  - 'zamienisz potęgi liczb całkowitych, ułamków zwykłych i dziesiętnych o wykładniku ujemnym na wykładnik dodatni,'
  - 'odróżnisz działanie minusa w wykładniku od działania minusa w podstawie potęgi.'
keywords: [wykładnik ujemny, odwrotność liczby, potęga, ułamek, drabina potęg]
---

## Jak pomnożyć dwójkę „minus trzy razy”?

Wiemy już, że $2^3 = 2 \cdot 2 \cdot 2 = 8$, bo mnożymy trzy dwójki. Ale co niby ma znaczyć zapis **$2^{-3}$**? Przecież nie da się napisać na kartce „minus trzech dwójek”! Pierwszy, bardzo naturalny odruch wielu osób to zgadywanie: *„Może to jest $-8$? Albo $-6$?”*

**Oba strzały są pudłem!** Żeby zobaczyć prawdziwą wartość $2^{-3}$, nie zgadujmy – po prostu **zejdźmy po drabinie potęg poniżej zera**, tak samo jak zrobiliśmy to przy $2^0 = 1$.

## Przedłużamy drabinę potęg w dół

Pamiętasz regułę z poprzedniej lekcji? Na drabinie potęg dwójki **każdy krok o jeden szczebel w dół to dzielenie przez $2$**. Zobacz, co dzieje się, gdy nie zatrzymamy się na zerze i zejdziemy jeszcze trzy szczeble niżej:

| wykładnik | potęga dwójki | dzielenie przez $2$ | wynik jako ułamek |
|---|---|---|---|
| $3$ | $2^3$ | start | $8$ |
| $2$ | $2^2$ | $8 : 2$ | $4$ |
| $1$ | $2^1$ | $4 : 2$ | $2$ |
| $0$ | $2^0$ | $2 : 2$ | $1$ |
| **$-1$** | **$2^{-1}$** | **$1 : 2$** | **$\frac{1}{2}$** |
| **$-2$** | **$2^{-2}$** | **$\frac{1}{2} : 2$** | **$\frac{1}{4} = \frac{1}{2^2}$** |
| **$-3$** | **$2^{-3}$** | **$\frac{1}{4} : 2$** | **$\frac{1}{8} = \frac{1}{2^3}$** |

Spójrz na ostatnią kolumnę! Czy pojawiła się tam choć jedna liczba ujemna? **ANI JEDNA!** Liczby stają się coraz mniejszymi ułamkami dodatnimi ($\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \dots$), ale nigdy nie spadają poniżej zera!

Dokładnie tak samo działa drabina dla dziesiątki:
$$10^2 = 100 \xrightarrow{:10} 10^1 = 10 \xrightarrow{:10} 10^0 = 1 \xrightarrow{:10} 10^{-1} = \frac{1}{10} = 0{,}1 \xrightarrow{:10} 10^{-2} = \frac{1}{100} = 0{,}01 \xrightarrow{:10} 10^{-3} = 0{,}001$$

```callout
kind: definicja
title: Złota reguła wykładnika ujemnego
text: '**Minus w wykładniku NIE robi z liczby liczby ujemnej – on ODWRACA podstawę!** Dla każdej liczby $a \neq 0$ i liczby naturalnej $n$: $a^{-n} = \frac{1}{a^n} = \left(\frac{1}{a}\right)^n$. W szczególności $a^{-1} = \frac{1}{a}$ (odwrotność liczby $a$).'
```

## Wykładnik ujemny dla ułamków – błyskawiczny „fikołek”

Skoro minus w wykładniku zamienia podstawę na jej **odwrotność**, to co dzieje się, gdy w podstawie stoi już ułamek zwykły, np. $\left(\frac{2}{3}\right)^{-2}$?

Odwrotnością ułamka $\frac{2}{3}$ jest po prostu ułamek do góry nogami, czyli $\frac{3}{2}$! A gdy odwrócimy ułamek, **minus w wykładniku znika** (spełnił już swoje zadanie!):

$$
\left(\frac{2}{3}\right)^{-2} = \left(\frac{3}{2}\right)^{2} = \frac{9}{4} = 2\frac{1}{4}
$$

Dla każdych liczb $a \neq 0$ i $b \neq 0$:

$$
\left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^n
$$

Zobacz, jak szybko liczy się dzięki temu pozornie trudne przykłady:

- $\left(\frac{1}{4}\right)^{-3} = \left(\frac{4}{1}\right)^3 = 4^3 = 64$ (z ułamka robi się duża liczba całkowita!),
- $(0{,}5)^{-2} = \left(\frac{1}{2}\right)^{-2} = 2^2 = 4$ (ułamek dziesiętny najlepiej zamienić najpierw na ułamek zwykły!),
- $\left(1\frac{1}{2}\right)^{-2} = \left(\frac{3}{2}\right)^{-2} = \left(\frac{2}{3}\right)^2 = \frac{4}{9}$ (liczbę mieszaną zawsze najpierw zamień na ułamek niewłaściwy!).

```steps
title: 'Uniwersalny przepis na każdą potęgę z ujemnym wykładnikiem'
steps:
  - icon: 🔄
    title: 'Krok 1: Zapisz podstawę jako ułamek zwykły'
    text: 'Liczbę całkowitą $5$ widzisz jako $\frac{5}{1}$, ułamek dziesiętny $0{,}2$ jako $\frac{1}{5}$, a liczbę mieszaną $1\frac{1}{3}$ jako $\frac{4}{3}$.'
  - icon: 🤸
    title: 'Krok 2: Zrób „fikołek” podstawy i skasuj minus w wykładniku'
    text: 'Odwracasz ułamek do góry nogami, a wykładnik staje się dodatni: $\left(\frac{4}{3}\right)^{-2} = \left(\frac{3}{4}\right)^2$.'
  - icon: ✨
    title: 'Krok 3: Policz zwykłą potęgę o dodatnim wykładniku'
    text: '$\left(\frac{3}{4}\right)^2 = \frac{9}{16}$. Gotowe – zero pomyłek!'
done: Odwracasz ułamek, znika minus w wykładniku i liczysz jak zwykle!
```

## Dwa minusy o zupełnie różnych rolach!

Co zrobić, gdy minus pojawi się jednocześnie **w podstawie** i **w wykładniku**, na przykład $(-2)^{-3}$ albo $(-2)^{-2}$? Pamiętaj, że te dwa minusy wykonują **zupełnie inną pracę** – nigdy się nawzajem „nie znoszą”!

- **Minus w wykładniku** $\to$ odwraca podstawę (robi fikołek).
- **Minus w podstawie** $\to$ pilnuje znaku liczby (znika tylko przy parzystym wykładniku, jeśli stoi w nawiasie!).

Porównaj uważnie cztery podobne zapisy w tabeli:

| zapis | co robi minus w wykładniku? | co dzieje się ze znakiem? | wynik |
|---|---|---|---|
| $2^{-3}$ | odwraca $2 \to \frac{1}{2}$ | brak minusa w podstawie | $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$ |
| $(-2)^{-3}$ | odwraca $-2 \to -\frac{1}{2}$ | wykładnik $3$ nieparzysty $\to$ minus zostaje | $\left(-\frac{1}{2}\right)^3 = -\frac{1}{8}$ |
| $(-2)^{-2}$ | odwraca $-2 \to -\frac{1}{2}$ | wykładnik $2$ parzysty (w nawiasie!) $\to$ plus! | $\left(-\frac{1}{2}\right)^2 = +\frac{1}{4}$ |
| $-2^{-2}$ | odwraca tylko $2 \to \frac{1}{2}$ | brak nawiasu $\to$ minus czeka z przodu! | $-\left(\frac{1}{2}\right)^2 = -\frac{1}{4}$ |

```callout
kind: uwaga
title: Nie skracaj minusa z podstawy z minusem z wykładnika!
text: 'Błąd, na który trzeba szczególnie uważać: $(-2)^{-3}$ to **NIE jest** $2^3 = 8$! Minus w podstawie mówi, że liczba leży po lewej stronie zera, a minus w wykładniku mówi, że mamy wziąć odwrotność. Liczymy kolejno: odwracamy $-\frac{1}{2}$ i podnosimy do trzeciej potęgi: $-\frac{1}{8}$.'
```

## Poćwicz odwracanie potęg

```match
title: Połącz potęgę o ujemnym wykładniku z jej wartością
pairs:
  - { left: '$5^{-2}$', right: '$\frac{1}{25}$' }
  - { left: '$\left(\frac{2}{3}\right)^{-2}$', right: '$\frac{9}{4}$' }
  - { left: '$\left(\frac{1}{3}\right)^{-3}$', right: '$27$' }
  - { left: '$(-2)^{-3}$', right: '$-\frac{1}{8}$' }
  - { left: '$(0{,}5)^{-2}$', right: '$4$' }
```

```reveal
title: 'Zadanie 1: Różnica dwóch potęg z ujemnym wykładnikiem'
prompt: 'Oblicz wartość wyrażenia $\left(\frac{2}{5}\right)^{-2} - 4^{-1}$.'
hint: 'W pierwszym składniku odwróć ułamek i podnieś do kwadratu. W drugim zamień $4^{-1}$ na $\frac{1}{4}$.'
answer: '$\left(\frac{2}{5}\right)^{-2} = \left(\frac{5}{2}\right)^2 = \frac{25}{4}$, a $4^{-1} = \frac{1}{4}$. Odejmujemy: $\frac{25}{4} - \frac{1}{4} = \frac{24}{4} = 6$.'
```

```reveal
title: 'Zadanie 2: Ujemne podstawy i ułamek dziesiętny'
prompt: 'Oblicz wartość wyrażenia $(-2)^{-2} + (-2)^{-3} + (0{,}5)^{-1}$.'
hint: 'Policz każdy składnik osobno: sprawdź znak dla wykładnika parzystego i nieparzystego oraz zamień $0{,}5$ na $\frac{1}{2}$.'
answer: 'Mamy kolejno: $(-2)^{-2} = \left(-\frac{1}{2}\right)^2 = \frac{1}{4}$, $(-2)^{-3} = \left(-\frac{1}{2}\right)^3 = -\frac{1}{8}$ oraz $(0{,}5)^{-1} = \left(\frac{1}{2}\right)^{-1} = 2$. Sprowadzamy ułamki do mianownika $8$: $\frac{2}{8} - \frac{1}{8} + 2 = 2\frac{1}{8}$.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Ile wynosi wartość potęgi $3^{-2}$?'
    options:
      - text: '$\frac{1}{9}$'
        correct: true
      - text: '$-9$'
        feedback: 'Minus w wykładniku NIE zmienia znaku na ujemny! On odwraca podstawę: $3^{-2} = \frac{1}{3^2} = \frac{1}{9}$.'
      - text: '$-6$'
        feedback: 'Nie mnożymy $3 \cdot (-2)$! Wykładnik ujemny odwraca liczbę: $3^{-2} = \frac{1}{3^2} = \frac{1}{9}$.'
      - text: '$\frac{1}{6}$'
        feedback: 'W mianowniku stoi $3^2 = 3 \cdot 3 = 9$, a nie $3 \cdot 2 = 6$. Poprawny wynik to $\frac{1}{9}$.'
  - question: 'Ile wynosi $\left(\frac{2}{3}\right)^{-2}$?'
    options:
      - text: '$\frac{9}{4}$'
        correct: true
      - text: '$-\frac{4}{9}$'
        feedback: 'Minus w wykładniku odwraca ułamek ($\frac{2}{3} \to \frac{3}{2}$), a nie stawia minusa przed wynikiem! $\left(\frac{3}{2}\right)^2 = \frac{9}{4}$.'
      - text: '$\frac{4}{9}$'
        feedback: 'To byłaby wartość $\left(\frac{2}{3}\right)^2$ z dodatnim wykładnikiem. Z minusem w wykładniku najpierw odwracamy ułamek: $\left(\frac{3}{2}\right)^2 = \frac{9}{4}$.'
      - text: '$\frac{3}{2}$'
        feedback: 'Ułamek odwrócono, ale zapomniano podnieść go do drugiej potęgi! $\left(\frac{3}{2}\right)^2 = \frac{9}{4}$.'
  - question: 'Ile wynosi $\left(\frac{1}{5}\right)^{-3}$?'
    options:
      - text: '$125$'
        correct: true
      - text: '$\frac{1}{125}$'
        feedback: 'Odwrotnością ułamka $\frac{1}{5}$ jest liczba całkowita $5$! Zatem $\left(\frac{1}{5}\right)^{-3} = 5^3 = 125$.'
      - text: '$-125$'
        feedback: 'Podstawa $\frac{1}{5}$ jest dodatnia, więc potęga też jest dodatnia! Minus w wykładniku tylko odwraca ułamek.'
      - text: '$15$'
        feedback: 'Po odwróceniu ułamka liczymy $5^3 = 5 \cdot 5 \cdot 5 = 125$, a nie $5 \cdot 3 = 15$.'
  - question: 'Ile wynosi $(-2)^{-3}$?'
    options:
      - text: '$-\frac{1}{8}$'
        correct: true
      - text: '$8$'
        feedback: 'Minus z podstawy i minus z wykładnika nie kasują się nawzajem! Odwracamy podstawę do $-\frac{1}{2}$ i podnosimy do trzeciej potęgi: $-\frac{1}{8}$.'
      - text: '$\frac{1}{8}$'
        feedback: 'Wykładnik $-3$ jest nieparzysty, więc ujemna podstawa zachowuje znak minus: $\left(-\frac{1}{2}\right)^3 = -\frac{1}{8}$.'
      - text: '$-8$'
        feedback: 'Nie zapominaj o działaniu minusa w wykładniku – odwraca on dwójkę na $\frac{1}{2}$, dając $-\frac{1}{8}$.'
  - question: 'Która z poniższych liczb jest NAJWIĘKSZA?'
    options:
      - text: '$\left(\frac{1}{2}\right)^{-2}$'
        correct: true
      - text: '$2^{-3}$'
        feedback: '$2^{-3} = \frac{1}{8}$, natomiast $\left(\frac{1}{2}\right)^{-2} = 2^2 = 4$.'
      - text: '$3^{-2}$'
        feedback: '$3^{-2} = \frac{1}{9}$, a odwrócenie ułamka $\frac{1}{2}$ w $\left(\frac{1}{2}\right)^{-2}$ daje aż $4$.'
      - text: '$10^{-1}$'
        feedback: '$10^{-1} = 0{,}1$, podczas gdy $\left(\frac{1}{2}\right)^{-2} = 2^2 = 4$.'
```

## Podsumowanie

- **Wykładnik ujemny nie zmienia znaku liczby na ujemny – odwraca podstawę:** $a^{-n} = \frac{1}{a^n}$ (dla $a \neq 0$).
- Dla ułamka zwykłego minus w wykładniku robi prosty „fikołek”: $\left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^n$.
- Ułamki dziesiętne (np. $0{,}5 = \frac{1}{2}$) oraz liczby mieszane (np. $1\frac{1}{2} = \frac{3}{2}$) zamieniaj najpierw na ułamki zwykłe, a dopiero potem odwracaj.
- Minus w podstawie i minus w wykładniku wykonują dwie różne prace i **nigdy się nawzajem nie kasują**: $(-2)^{-3} = -\frac{1}{8}$, $(-2)^{-2} = \frac{1}{4}$, $-2^{-2} = -\frac{1}{4}$.
