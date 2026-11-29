---
title: "Warsztat: łączenie praw działań na potęgach i notacji"
requirements: ["kl7-8.1.4", "kl7-8.1.5", "kl7-8.1.6"]
minutes: 45
status: szkic
goals:
  - 'uprościsz wielokrokowe ułamki z potęgami o różnych podstawach i wykładnikach ujemnych,'
  - 'porównasz ogromne potęgi bez kalkulatora przez sprowadzenie do wspólnej podstawy lub wspólnego wykładnika,'
  - 'pomnożysz i podzielisz liczby w notacji wykładniczej oraz zinterpretujesz wynik w zadaniach z fizyki i biologii.'
keywords: [upraszczanie potęg, wspólna podstawa, wspólny wykładnik, porównywanie potęg, działania w notacji wykładniczej]
---

## Czas połączyć wszystkie narzędzia w jednym warsztacie

Znasz już wszystkie pojedyncze prawa działań na potęgach oraz notację wykładniczą. Teraz pora na prawdziwy **warsztat matematyczny** – zobaczysz, jak trzy eleganckie strategie pozwalają w kilkanaście sekund rozbroić zadania, przed którymi wysiada nawet zwykły kalkulator (który przy $2^{30}$ lub $3^{20}$ pokazuje nieczytelne przybliżenia!).

## Umiejętność 1: Ułamki z potęgami krok po kroku

Spójrz na taki ułamek:

$$
\frac{4^5 \cdot 8^{-2}}{2^3}
$$

Nie licz $4^5 = 1024$! Zamiast tego zastosuj spokojny **plan 4 kroków**, który działa na każdy podobny ułamek:

```steps
title: 'Plan 4 kroków dla ułamka z potęgami'
steps:
  - icon: 🔎
    title: 'Krok 1: Sprowadź wszystkie liczby do jednej wspólnej podstawy'
    text: 'Widzimy rodzinę dwójki: $4 = 2^2$ oraz $8 = 2^3$. Podstawiamy w nawiasach: $\frac{(2^2)^5 \cdot (2^3)^{-2}}{2^3}$.'
  - icon: ✖️
    title: 'Krok 2: Zastosuj regułę potęgi potęgi (pomnóż wykładniki)'
    text: '$(2^2)^5 = 2^{10}$ oraz $(2^3)^{-2} = 2^{-6}$. Ułamek wygląda teraz przejrzyście: $\frac{2^{10} \cdot 2^{-6}}{2^3}$.'
  - icon: ➕
    title: 'Krok 3: Uprość licznik (i ewentualnie mianownik) przez dodanie wykładników'
    text: 'W liczniku mamy $2^{10 + (-6)} = 2^4$. Zostaje: $\frac{2^4}{2^3}$.'
  - icon: ➗
    title: 'Krok 4: Podziel licznik przez mianownik (odejmij wykładniki) i policz wynik'
    text: '$\frac{2^4}{2^3} = 2^{4 - 3} = 2^1 = 2$. Z całego groźnego ułamka została zwykła dwójka!'
done: Bez mnożenia wielkich liczb i bez ani jednego ułamka piętrowego!
```

Zobaczmy jeszcze jeden przykład z rodziną trójki:

$$
\frac{9^4 \cdot 27^{-1}}{3^3} = \frac{(3^2)^4 \cdot (3^3)^{-1}}{3^3} = \frac{3^8 \cdot 3^{-3}}{3^3} = \frac{3^5}{3^3} = 3^{5 - 3} = 3^2 = 9
$$

## Umiejętność 2: Porównywanie gigantycznych potęg bez kalkulatora

Która liczba jest większa: **$2^{30}$** czy **$3^{20}$**? Obie mają po około dziesięć cyfr! Żeby je porównać w pięć sekund, mamy dwie główne strategie:

### Strategia A: Sprowadź do wspólnej podstawy

*Przykład:* Porównaj **$4^{15}$** oraz **$8^{11}$**.
Obie należą do rodziny dwójki:
- $4^{15} = (2^2)^{15} = 2^{30}$,
- $8^{11} = (2^3)^{11} = 2^{33}$.

Ponieważ podstawa jest większa od $1$, większy wykładnik daje większą liczbę: $2^{30} < 2^{33}$, więc **$4^{15} < 8^{11}$**.

### Strategia B: Sprowadź do wspólnego wykładnika!

Wróćmy do zagadki **$2^{30}$ kontra $3^{20}$**. Liczb $2$ i $3$ NIE da się zapisać jako potęg jednej liczby naturalnej. Ale spójrz na ich wykładniki: **$30$ i $20$** mają wspólny dzielnik **$10$**! Wykorzystajmy regułę potęgi potęgi **w odwrotną stronę**:

- $2^{30} = 2^{3 \cdot 10} = (2^3)^{10} = 8^{10}$,
- $3^{20} = 3^{2 \cdot 10} = (3^2)^{10} = 9^{10}$.

Teraz obie potęgi mają **ten sam wykładnik $10$**, więc wystarczy porównać podstawy $8$ i $9$! Ponieważ $8 < 9$, mamy $8^{10} < 9^{10}$, czyli **$2^{30} < 3^{20}$**!

Sprawdźmy ten trik na kolejnej parze: **$5^{20}$ kontra $2^{50}$**.
- Wspólny wykładnik to znowu $10$:
  $5^{20} = (5^2)^{10} = 25^{10}$, natomiast $2^{50} = (2^5)^{10} = 32^{10}$.
- Ponieważ $32 > 25$, od razu widać, że **$2^{50} > 5^{20}$**!

```callout
kind: wskazowka
title: Kiedy wspólna podstawa, a kiedy wspólny wykładnik?
text: 'Jeśli podstawy należą do jednej rodziny (np. $4$ i $8$, albo $9$ i $27$) – sprowadzaj do **wspólnej podstawy**. Jeśli podstawy są z różnych rodzin (np. $2$ i $3$, albo $2$ i $5$), poszukaj wspólnego dzielnika wykładników (najczęściej $10$, $15$ lub $20$) i sprowadź do **wspólnego wykładnika**!'
```

## Umiejętność 3: Mnożenie i dzielenie w notacji wykładniczej

Jak pomnożyć albo podzielić dwie liczby w notacji wykładniczej? Rozbij rachunek na dwa łatwe kawałki: **osobno liczby z przodu, osobno potęgi dziesiątki**, a na końcu popraw zapis, jeśli czynnik z przodu wyskoczył poza przedział $1 \le a < 10$!

### Przykład 1: Mnożenie

$$
(4 \cdot 10^5) \cdot (3 \cdot 10^4) = (4 \cdot 3) \cdot (10^5 \cdot 10^4) = 12 \cdot 10^9 = 1{,}2 \cdot 10^{10}
$$

Zauważ ostatni krok! Wynik $12 \cdot 10^9$ nie był jeszcze w notacji wykładniczej, więc zmniejszyliśmy $12 \to 1{,}2$ i zwiększyliśmy wykładnik $9 \to 10$.

### Przykład 2: Jak długo leci światło ze Słońca na Ziemię?

Odległość Ziemi od Słońca wynosi około $1{,}5 \cdot 10^8\ \text{km}$, a światło biegnie z prędkością $3 \cdot 10^5\ \text{km/s}$. Dzielimy drogę przez prędkość:

$$
t = \frac{1{,}5 \cdot 10^8}{3 \cdot 10^5} = \frac{1{,}5}{3} \cdot \frac{10^8}{10^5} = 0{,}5 \cdot 10^{8 - 5} = 0{,}5 \cdot 10^3 = 5 \cdot 10^2 = 500\ \text{s}
$$

To około **$8$ minut i $20$ sekund** – patrząc na Słońce (oczywiście nigdy bezpośrednio!), widzimy je takim, jakie było ponad $8$ minut temu!

### Przykład 3: Ile wirusów zmieści się na szerokości ludzkiego włosa?

Grubość włosa to ok. $8 \cdot 10^{-5}\ \text{m}$, a średnica wirusa grypy to ok. $1 \cdot 10^{-7}\ \text{m}$. Dzielimy (uwaga na odejmowanie ujemnego wykładnika!):

$$
\frac{8 \cdot 10^{-5}}{1 \cdot 10^{-7}} = \frac{8}{1} \cdot 10^{-5 - (-7)} = 8 \cdot 10^{-5 + 7} = 8 \cdot 10^2 = 800
$$

Na grubości jednego cienkiego włosa zmieści się obok siebie aż **$800$ wirusów**!

## Trening warsztatowy

```reveal
title: 'Zadanie 1: Ułamek z rodziną piątki'
prompt: 'Sprowadź wszystkie potęgi do podstawy $5$ i oblicz wartość ułamka $\frac{25^3 \cdot 5^{-4}}{125}$.'
hint: 'Zamień $25$ na $5^2$ oraz $125$ na $5^3$. Potem zastosuj plan 4 kroków.'
answer: 'Zamiana na podstawę $5$: $25^3 = (5^2)^3 = 5^6$ oraz $125 = 5^3$. Licznik: $5^6 \cdot 5^{-4} = 5^{6 + (-4)} = 5^2$. Całość: $\frac{5^2}{5^3} = 5^{2 - 3} = 5^{-1} = \frac{1}{5} = 0{,}2$.'
```

```reveal
title: 'Zadanie 2: Pojedynek gigantów'
prompt: 'Która liczba jest większa: $3^{40}$ czy $4^{30}$? Uzasadnij bez użycia kalkulatora.'
hint: 'Podstawy $3$ i $4$ pochodzą z różnych rodzin, ale wykładniki $40$ i $30$ dzielą się przez $10$. Sprowadź obie liczby do wspólnego wykładnika $10$!'
answer: 'Zapisujemy obie liczby z wykładnikiem $10$: $3^{40} = (3^4)^{10} = 81^{10}$ oraz $4^{30} = (4^3)^{10} = 64^{10}$. Ponieważ $81 > 64$, mamy $81^{10} > 64^{10}$, czyli **$3^{40} > 4^{30}$**.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Ile wynosi wartość ułamka $\frac{4^4 \cdot 2^{-3}}{8^2}$?'
    options:
      - text: '$\frac{1}{2}$'
        correct: true
      - text: '$2$'
        feedback: 'Sprawdź wykładniki po zamianie na podstawę $2$: licznik to $2^8 \cdot 2^{-3} = 2^5$, mianownik to $(2^3)^2 = 2^6$. Iloraz to $2^{5 - 6} = 2^{-1} = \frac{1}{2}$.'
      - text: '$4$'
        feedback: 'Policz uważnie: $4^4 = (2^2)^4 = 2^8$, w liczniku $2^8 \cdot 2^{-3} = 2^5$, w mianowniku $8^2 = (2^3)^2 = 2^6$. Zatem $\frac{2^5}{2^6} = 2^{-1} = \frac{1}{2}$.'
      - text: '$\frac{1}{4}$'
        feedback: 'Różnica wykładników to $5 - 6 = -1$, więc wynik to $2^{-1} = \frac{1}{2}$ (nie $\frac{1}{4}$).'
  - question: 'Która z liczb $2^{30}$ czy $3^{20}$ jest większa?'
    options:
      - text: '$3^{20}$ jest większa, bo $(3^2)^{10} = 9^{10} > 8^{10} = (2^3)^{10}$.'
        correct: true
      - text: '$2^{30}$ jest większa, bo ma większy wykładnik ($30 > 20$).'
        feedback: 'Gdy podstawy są różne, sam większy wykładnik nie wystarcza! Sprowadzamy do wspólnego wykładnika $10$: $2^{30} = 8^{10}$, a $3^{20} = 9^{10}$.'
      - text: 'Obie liczby są równe, bo $2 \cdot 30 = 3 \cdot 20 = 60$.'
        feedback: 'Potęga to nie mnożenie podstawy przez wykładnik! Mamy $8^{10} < 9^{10}$, więc $3^{20} > 2^{30}$.'
      - text: 'Nie da się tego rozstrzygnąć bez kalkulatora.'
        feedback: 'Sprowadzenie do wspólnego wykładnika $10$ rozstrzyga to w pięć sekund bez kalkulatora: $8^{10} < 9^{10}$!'
  - question: 'Zapisz wynik mnożenia $(5 \cdot 10^4) \cdot (6 \cdot 10^3)$ w poprawnej notacji wykładniczej.'
    options:
      - text: '$3 \cdot 10^8$'
        correct: true
      - text: '$30 \cdot 10^7$'
        feedback: 'Rachunek jest poprawny, ale $30$ jest za duże jak na notację wykładniczą! Poprawiamy $30 \cdot 10^7 = 3 \cdot 10^8$.'
      - text: '$3 \cdot 10^7$'
        feedback: 'Gdy zamieniamy $30$ na $3$, wykładnik musi wzrosnąć z $7$ na $8$: $30 \cdot 10^7 = 3 \cdot 10^8$.'
      - text: '$3 \cdot 10^{13}$'
        feedback: 'Przy mnożeniu $10^4 \cdot 10^3$ wykładniki **dodajemy** ($4 + 3 = 7$), a nie mnożymy! Potem poprawiamy $30 \cdot 10^7$ na $3 \cdot 10^8$.'
  - question: 'Ile wynosi wynik dzielenia $\frac{6 \cdot 10^{-3}}{2 \cdot 10^{-6}}$?'
    options:
      - text: '$3 \cdot 10^3$'
        correct: true
      - text: '$3 \cdot 10^{-9}$'
        feedback: 'Przy dzieleniu odejmujemy wykładnik z dołu: $-3 - (-6) = -3 + 6 = +3$! Wynik to $3 \cdot 10^3 = 3000$.'
      - text: '$3 \cdot 10^{-3}$'
        feedback: 'Uwaga na odejmowanie minusa: $-3 - (-6) = -3 + 6 = +3$, a nie $-3$!'
      - text: '$3 \cdot 10^{0{,}5}$'
        feedback: 'Wykładników przy dzieleniu nie dzielimy – odejmujemy je: $-3 - (-6) = 3$.'
  - question: 'Ile wynosi wartość ułamka $\frac{9^3}{27^2}$?'
    options:
      - text: '$1$'
        correct: true
      - text: '$3$'
        feedback: 'Zamień obie liczby na potęgi trójki: $9^3 = (3^2)^3 = 3^6$ oraz $27^2 = (3^3)^2 = 3^6$. Zatem $\frac{3^6}{3^6} = 1$.'
      - text: '$\frac{1}{3}$'
        feedback: 'Sprawdź wykładniki po zamianie: $2 \cdot 3 = 6$ i $3 \cdot 2 = 6$, więc licznik i mianownik są identyczne ($3^6 : 3^6 = 1$).'
      - text: '$9$'
        feedback: 'W liczniku i w mianowniku kryje się ta sama liczba $729 = 3^6$, więc iloraz wynosi dokładnie $1$.'
```

## Podsumowanie

- Złożone ułamki z potęgami rozbrajaj **planem 4 kroków**: wspólna podstawa $\to$ potęga potęgi $\to$ uproszczenie licznika i mianownika $\to$ odejmowanie wykładników.
- Wielkie potęgi porównuj przez sprowadzenie do **wspólnej podstawy** (gdy należą do tej samej rodziny) albo do **wspólnego wykładnika** (np. $2^{30} = 8^{10} < 9^{10} = 3^{20}$).
- W działaniach na **notacji wykładniczej** licz osobno czynniki $a$ i osobno potęgi $10$, a na samym końcu pilnuj, by wynik spełniał warunek $1 \le a < 10$.
