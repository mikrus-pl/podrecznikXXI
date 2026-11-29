---
title: "Potęgi liczb wymiernych, znaki i tajemnica wykładnika zero"
requirements: ["kl7-8.1.3", "kl7-8.5.3.c"]
minutes: 45
status: szkic
goals:
  - 'zrozumiesz sens potęgowania liczb całkowitych, ułamków zwykłych, liczb mieszanych i ułamków dziesiętnych,'
  - 'odróżnisz bezbłędnie zapis $(-2)^2$ od $-2^2$ i ustalisz znak potęgi liczby ujemnej przed jej obliczeniem,'
  - 'wyjaśnisz na drabinie dzielenia, dlaczego $a^0 = 1$ dla każdej liczby $a \neq 0$,'
  - 'unikniesz najczęstszych błędów przy potęgowaniu ułamków i liczb mieszanych.'
keywords: [potęga, podstawa potęgi, wykładnik, wykładnik zerowy, potęgowanie ułamków, znak potęgi]
---

## Ile warstw ma kartka złożona dziesięć razy?

Weź w myślach zwykłą kartkę papieru z zeszytu (jej grubość to zaledwie ok. $0{,}1\ \text{mm}$). Złóż ją na pół – masz $2$ warstwy. Złóż drugi raz – masz $4$ warstwy. Trzeci raz – $8$ warstw. Za każdym złożeniem liczba warstw podwaja się. Ile warstw powstanie po $10$ złożeniach?

Trzeba pomnożyć dwójkę przez samą siebie $10$ razy:

$$
\underbrace{2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2}_{10\ \text{czynników}} = 2^{10} = 1024
$$

Kartka miałaby już ponad $10\ \text{cm}$ grubości – tyle co gruba encyklopedia! Aby nie pisać tasiemców z mnożeniem tej samej liczby, matematycy wymyślili krótki zapis zwany **potęgą**.

```callout
kind: definicja
title: Podstawa i wykładnik potęgi
text: 'W zapisie $a^n$ (czytamy: „$a$ do potęgi $n$”): duża liczba $a$ na dole to **podstawa potęgi** – mówi, **jaką liczbę** mnożymy; mała liczba $n$ na górze to **wykładnik** – dla liczb naturalnych $n \ge 1$ mówi, **ile jednakowych czynników** mnożymy przez siebie. Uwaga: $2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$, a NIE $2 \cdot 5 = 10$!'
```

## Potęgowanie ułamków i liczb mieszanych

Potęgować można nie tylko liczby całkowite, ale każdą liczbę wymierną – ułamki zwykłe, liczby mieszane i ułamki dziesiętne. Wystarczy pamiętać o trzech prostych zasadach:

1. **Ułamek zwykły w nawiasie:** mnożymy licznik przez licznik, a mianownik przez mianownik.
   $$\left(\frac{2}{3}\right)^2 = \frac{2}{3} \cdot \frac{2}{3} = \frac{4}{9}, \qquad \left(\frac{2}{3}\right)^3 = \frac{2}{3} \cdot \frac{2}{3} \cdot \frac{2}{3} = \frac{8}{27}$$
   **Uwaga na brak nawiasu!** Jeśli zapis wygląda tak: $\frac{2^2}{3}$, wykładnik stoi tylko nad dwójką w liczniku, więc $\frac{2^2}{3} = \frac{4}{3} \neq \frac{4}{9}$!
2. **Liczba mieszana – najpierw zamień na ułamek niewłaściwy!**
   Częsta pokusa to policzenie osobno całości i osobno ułamka, np. $\left(1\frac{1}{2}\right)^2 \stackrel{?}{=} 1\frac{1}{4}$. To błąd! Przecież $1\frac{1}{2} = 1{,}5$, a $1{,}5 \cdot 1{,}5 = 2{,}25 = 2\frac{1}{4}$! Zawsze zamieniaj liczbę mieszaną na ułamek niewłaściwy:
   $$\left(1\frac{1}{2}\right)^2 = \left(\frac{3}{2}\right)^2 = \frac{9}{4} = 2\frac{1}{4}$$
3. **Ułamek dziesiętny – pilnuj liczby miejsc po przecinku!**
   $$(0{,}3)^2 = 0{,}3 \cdot 0{,}3 = 0{,}09 \quad (\text{a nie } 0{,}9!)$$
   $$(0{,}2)^3 = 0{,}2 \cdot 0{,}2 \cdot 0{,}2 = 0{,}008 \quad (\text{trzy cyfry po przecinku!})$$

## Największa pułapka potęg: (−2)² kontra −2²

Te dwa napisy wyglądają prawie tak samo, ale mają **przeciwne znaki**! Dlaczego?

Zasada jest absolutnie żelazna: **wykładnik działa wyłącznie na to, co stoi bezpośrednio przed nim.**

- W zapisie **$(-2)^2$** bezpośrednio przed wykładnikiem $2$ stoi **cały nawias**. Do kwadratu podnosimy całą liczbę ujemną razem z minusem:
  $$(-2)^2 = (-2) \cdot (-2) = +4$$
- W zapisie **$-2^2$** bezpośrednio przed wykładnikiem $2$ stoi **tylko sama cyfra $2$**! Minus czeka z przodu tak jak w zapisie $-(2^2)$:
  $$-2^2 = -(2 \cdot 2) = -4$$

### Jaki znak ma potęga liczby ujemnej w nawiasie?

Spójrz na kolejne potęgi liczby $-2$:

- $(-2)^1 = -2$ (jeden minus $\to$ wynik **ujemny**)
- $(-2)^2 = (-2) \cdot (-2) = +4$ (para minusów daje plus $\to$ wynik **dodatni**)
- $(-2)^3 = (-2) \cdot (-2) \cdot (-2) = (+4) \cdot (-2) = -8$ (jedna para i jeden samotny minus $\to$ wynik **ujemny**)
- $(-2)^4 = (-2) \cdot (-2) \cdot (-2) \cdot (-2) = (+4) \cdot (+4) = +16$ (dwie pary minusów $\to$ wynik **dodatni**)

```callout
kind: zapamietaj
title: Znak potęgi liczby ujemnej
text: 'Jeśli liczba ujemna stoi **w nawiasie**: dla wykładnika **parzystego** ($2, 4, 6, \dots$) wszystkie minusy łączą się w pary i wynik jest **dodatni** (np. $(-1)^{100} = 1$). Dla wykładnika **nieparzystego** ($1, 3, 5, \dots$) jeden minus zostaje bez pary i wynik jest **ujemny** (np. $(-1)^{99} = -1$). Jeśli nawiasu **nie ma** (np. $-3^4$), minus z przodu ZAWSZE zostaje i wynik jest ujemny ($-81$)!'
```

## Tajemnica wykładnika zero: dlaczego a⁰ = 1?

Gdy ktoś pierwszy raz słyszy, że $7^0 = 1$ oraz $1000^0 = 1$, często myśli: *„Jak to?! Zero siódemek pomnożonych przez siebie powinno chyba dać zero!”*

Zamiast uczyć się tego na pamięć, zejdźmy po **drabinie potęg** dwójki i trójki – jeden szczebel w dół to zawsze **dzielenie przez podstawę**:

| wykładnik | potęga dwójki | ruch o szczebel w dół | potęga trójki | ruch o szczebel w dół |
|---|---|---|---|---|
| $4$ | $2^4 = 16$ | start | $3^4 = 81$ | start |
| $3$ | $2^3 = 8$ | $16 : 2 = 8$ | $3^3 = 27$ | $81 : 3 = 27$ |
| $2$ | $2^2 = 4$ | $8 : 2 = 4$ | $3^2 = 9$ | $27 : 3 = 9$ |
| $1$ | $2^1 = 2$ | $4 : 2 = 2$ | $3^1 = 3$ | $9 : 3 = 3$ |
| **$0$** | **$2^0 = 1$** | **$2 : 2 = 1$** | **$3^0 = 1$** | **$3 : 3 = 1$** |

Teraz to widać jak na dłoni! Jeśli $a^1 = a$, to żeby zejść o jeden szczebel niżej (do $a^0$), dzielimy przez $a$. A każda liczba różna od zera podzielona przez samą siebie daje dokładnie **$1$**!

Dlatego dla każdej liczby **$a \neq 0$** przyjmujemy:

$$
a^0 = 1
$$

Sprawdź uważnie przykłady z nawiasem i bez nawiasu:
- $7^0 = 1$, $\left(\frac{3}{4}\right)^0 = 1$, $(-5)^0 = 1$,
- ale **$-5^0 = -(5^0) = -1$** (brak nawiasu – wykładnik $0$ działa tylko na piątkę!).

```callout
kind: ciekawostka
title: A dlaczego zastrzegamy a ≠ 0? Co z 0⁰?
text: 'Na drabinie dzielenia dla podstawy $a = 0$ trzeba by przy zejściu z $0^1 = 0$ do $0^0$ wykonać działanie $0 : 0$ – a przez zero dzielić nie wolno! Ponadto $0^n = 0$ dla $n > 0$ sugerowałoby wynik $0$, a reguła $a^0 = 1$ sugerowałaby wynik $1$. Dlatego w arytmetyce szkolnej wyrażenie $0^0$ pozostawia się jako nieokreślone.'
```

## Poćwicz znaki i ułamki

```flashcards
title: Fiszki na najczęstsze pułapki potęg
cards:
  - { front: 'Ile wynosi $(-3)^2$, a ile $-3^2$?', back: '$(-3)^2 = (-3) \cdot (-3) = 9$, natomiast $-3^2 = -(3 \cdot 3) = -9$.' }
  - { front: 'Ile wynosi $\left(1\frac{1}{2}\right)^2$?', back: 'Zamieniamy na ułamek niewłaściwy: $\left(\frac{3}{2}\right)^2 = \frac{9}{4} = 2\frac{1}{4}$ (a nie $1\frac{1}{4}$!).' }
  - { front: 'Ile wynosi $(0{,}4)^2$, a ile $(0{,}1)^3$?', back: '$(0{,}4)^2 = 0{,}16$ (dwa miejsca po przecinku), a $(0{,}1)^3 = 0{,}001$ (trzy miejsca po przecinku).' }
  - { front: 'Ile wynosi $(-1)^{2026}$, a ile $(-1)^{2027}$?', back: '$2026$ jest parzyste, więc $(-1)^{2026} = 1$. $2027$ jest nieparzyste, więc $(-1)^{2027} = -1$.' }
  - { front: 'Ile wynosi $(-8)^0$, a ile $-8^0$?', back: '$(-8)^0 = 1$ (cała liczba w nawiasie do zerowej potęgi), ale $-8^0 = -(8^0) = -1$.' }
```

```reveal
title: 'Zadanie 1: Liczba mieszana i ujemna potęga nieparzysta'
prompt: 'Oblicz wartość wyrażenia $\left(-1\frac{1}{3}\right)^2 - (-2)^3$.'
hint: 'Zamień $-1\frac{1}{3}$ na ułamek niewłaściwy $-\frac{4}{3}$, podnieś do kwadratu (wynik będzie dodatni!), a potem pamiętaj o odejmowaniu liczby ujemnej $(-2)^3 = -8$.'
answer: '$\left(-1\frac{1}{3}\right)^2 = \left(-\frac{4}{3}\right)^2 = \frac{16}{9} = 1\frac{7}{9}$. Druga potęga: $(-2)^3 = -8$. Zatem $1\frac{7}{9} - (-8) = 1\frac{7}{9} + 8 = 9\frac{7}{9}$.'
```

```reveal
title: 'Zadanie 2: Zestaw wszystkich pułapek znakowych'
prompt: 'Oblicz wartość wyrażenia $-3^2 + (-3)^2 - 7^0 + (-1)^{25}$.'
hint: 'Policz każdą potęgę z osobna, sprawdzając uważnie nawiasy: $-3^2$, $(-3)^2$, $7^0$ oraz $(-1)^{25}$.'
answer: 'Mamy kolejno: $-3^2 = -9$, $(-3)^2 = 9$, $7^0 = 1$ oraz $(-1)^{25} = -1$ (wykładnik nieparzysty). Podstawiamy: $-9 + 9 - 1 + (-1) = 0 - 1 - 1 = -2$.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Ile wynosi wartość wyrażenia $-4^2$?'
    options:
      - text: '$-16$'
        correct: true
      - text: '$16$'
        feedback: 'Brakuje nawiasu wokół $-4$! Wykładnik $2$ dotyczy tylko samej czwórki, a minus stoi przed wynikiem: $-(4 \cdot 4) = -16$.'
      - text: '$-8$'
        feedback: 'Potęga $4^2$ oznacza $4 \cdot 4 = 16$, a nie $4 \cdot 2 = 8$. Z minusem z przodu daje $-16$.'
      - text: '$8$'
        feedback: 'Ani znak, ani mnożenie nie pasują: $4^2 = 16$, a minus bez nawiasu zostaje z przodu, dając $-16$.'
  - question: 'Ile wynosi $\left(1\frac{1}{2}\right)^2$?'
    options:
      - text: '$2\frac{1}{4}$'
        correct: true
      - text: '$1\frac{1}{4}$'
        feedback: 'Nie wolno osobno podnosić do kwadratu jedynki i ułamka $\frac{1}{2}$! Zamień liczbę mieszaną na $\frac{3}{2}$, a wtedy $\left(\frac{3}{2}\right)^2 = \frac{9}{4} = 2\frac{1}{4}$.'
      - text: '$3$'
        feedback: 'To wynik mnożenia $1\frac{1}{2} \cdot 2$, a potęga druga to mnożenie liczby przez samą siebie: $\frac{3}{2} \cdot \frac{3}{2} = \frac{9}{4} = 2\frac{1}{4}$.'
      - text: '$1\frac{1}{2}$'
        feedback: 'Liczba większa od $1$ podniesiona do kwadratu rośnie: $\left(\frac{3}{2}\right)^2 = \frac{9}{4} = 2\frac{1}{4}$.'
  - question: 'Ile wynosi $(0{,}2)^3$?'
    options:
      - text: '$0{,}008$'
        correct: true
      - text: '$0{,}8$'
        feedback: 'Policz miejsca po przecinku: $0{,}2 \cdot 0{,}2 \cdot 0{,}2$ ma razem $3$ cyfry po przecinku, czyli $0{,}008$.'
      - text: '$0{,}08$'
        feedback: 'Tu są tylko dwie cyfry po przecinku. Mnożymy trzy ułamki z jedną cyfrą po przecinku, więc wynik ma trzy cyfry: $0{,}008$.'
      - text: '$0{,}6$'
        feedback: '$0{,}6$ to wynik mnożenia $0{,}2 \cdot 3$, a tu mamy trzecią potęgę: $0{,}2 \cdot 0{,}2 \cdot 0{,}2 = 0{,}008$.'
  - question: 'Ile wynosi suma $(-5)^0 + (-1)^{15}$?'
    options:
      - text: '$0$'
        correct: true
      - text: '$2$'
        feedback: 'Sprawdź drugi składnik: wykładnik $15$ jest nieparzysty, więc $(-1)^{15} = -1$. Zatem $1 + (-1) = 0$.'
      - text: '$-2$'
        feedback: 'W pierwszym składniku minus jest W NAWIASIE, więc $(-5)^0 = +1$. Zatem $1 + (-1) = 0$.'
      - text: '$-1$'
        feedback: 'Każda liczba różna od zera do potęgi $0$ daje $1$ (nie $0$!). Zatem $1 + (-1) = 0$.'
  - question: 'Która z poniższych liczb jest UJEMNA?'
    options:
      - text: '$-2^4$'
        correct: true
      - text: '$(-3)^4$'
        feedback: 'Nawias z parzystym wykładnikiem $4$ daje liczbę dodatnią ($+81$).'
      - text: '$(-2)^6$'
        feedback: 'Wykładnik $6$ jest parzysty, a minus stoi w nawiasie, więc wynik to $+64$.'
      - text: '$(-5)^0$'
        feedback: 'Każda liczba różna od zera (w nawiasie) podniesiona do potęgi $0$ daje $+1$.'
```

## Podsumowanie

- **Potęga $a^n$** to skrócony zapis mnożenia $n$ jednakowych czynników równych $a$ – nigdy nie myl $a^n$ z $a \cdot n$.
- Przed potęgowaniem **liczby mieszanej** zawsze zamień ją na ułamek niewłaściwy, a przy **ułamku dziesiętnym** pilnuj liczby cyfr po przecinku.
- **Wykładnik działa tylko na to, co stoi bezpośrednio przed nim** – dlatego $(-2)^2 = 4$, ale $-2^2 = -4$.
- Potęga liczby ujemnej w nawiasie jest **dodatnia** dla wykładnika parzystego i **ujemna** dla nieparzystego.
- Z drabiny dzielenia przez podstawę wynika w naturalny sposób, że **$a^0 = 1$** dla każdego $a \neq 0$.
