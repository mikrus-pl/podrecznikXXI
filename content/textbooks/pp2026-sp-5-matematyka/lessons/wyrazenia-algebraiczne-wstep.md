---
title: 'Litery zamiast liczb: pierwsze wyrażenia algebraiczne'
requirements: ["kl4-6.3.1", "kl4-6.3.2", "kl4-6.3.3"]
minutes: 45
status: szkic
goals:
  - zapiszesz codzienne zależności za pomocą prostych wyrażeń algebraicznych z literą,
  - obliczysz wartość wyrażenia algebraicznego po podstawieniu konkretnej liczby za literę,
  - przeanalizujesz, jak zmienia się wynik wyrażenia przy różnych wartościach zmiennej,
  - zastosujesz znane i nowe wzory z oznaczeniami literowymi w zadaniach praktycznych.
keywords: [wyrażenie algebraiczne, zmienna, wartość liczbowa, podstawianie, wzór, algebra]
---

## Ile zapłaci grupa za wyjście na basen?

Filip i Hania organizują sobotnie wyjście na basen dla znajomych ze szkoły. Na tablicy przed kasą wisi krótki cennik:
- **1 bilet wejściowy:** $14\text{ zł}$,
- **wypożyczenie wspólnej piłki wodnej dla całej grupy:** jednorazowo $5\text{ zł}$.

Hania nie wie jeszcze dokładnie, ile osób ostatecznie przyjdzie – może $3$, może $5$, a może $8$? Zamiast liczyć za każdym razem od zera, możemy zapisać **jeden wspólny przepis** na cały rachunek!

```steps
title: Od konkretnych liczb do przepisu z literą
steps:
  - icon: '🏊'
    title: 'Sprawdź dla kilku konkretnych liczb osób'
    text: |-
      - Dla $3$ osób rachunek to $14 \cdot 3 + 5 = 42 + 5 = 47\text{ zł}$.
      - Dla $5$ osób rachunek to $14 \cdot 5 + 5 = 70 + 5 = 75\text{ zł}$.
      - Dla $8$ osób rachunek to $14 \cdot 8 + 5 = 112 + 5 = 117\text{ zł}$.
  - icon: '📦'
    title: 'Zauważ, co się zmienia, a co stoi w miejscu'
    text: 'Cena biletu ($14\text{ zł}$) i opłata za piłkę ($5\text{ zł}$) są zawsze takie same. Zmienia się tylko **liczba osób**. W młodszych klasach w to miejsce wstawialiśmy puste okienko: $14 \cdot \square + 5$.'
  - icon: '🔤'
    title: 'Wstaw literę zamiast pustego okienka'
    text: 'Matematycy zamiast rysować kwadraciki wstawiają literę, na przykład $n$ (liczba osób). Nasz przepis ma wtedy postać: **$14 \cdot n + 5$**, albo jeszcze krócej **$14n + 5$**.'
  - icon: '🔍'
    title: 'Zobacz, jak rośnie wynik'
    text: 'Każda kolejna osoba, która dołączy do grupy, zwiększa rachunek dokładnie o **$14\text{ zł}$**, podczas gdy $5\text{ zł}$ za piłkę płacicie tylko raz!'
done: Rozumiem, po co są litery!
```

## Czym jest wyrażenie algebraiczne?

```scene
model: matematyka/waga-rownan
title: Pudełko o nieznanej zawartości
caption: Przesuń suwak x i zajrzyj do pudełek. Prawa szalka pokazuje, ile waży lewa, czyli wartość wyrażenia 2x + 5.
height: 440
params: { tryb: wyrazenie, a: 2, b: 5 }
controls:
  - { id: x, label: 'x – ile kostek w pudełku', type: slider, min: 0, max: 10, step: 1, value: 3 }
  - { id: zajrzyj, label: Zajrzyj do pudełek, type: toggle, value: false }
steps:
  - title: Zamknięte pudełka
    text: 'Na szalce leżą dwa jednakowe pudełka $x$ i $5$ kostek. Ile to waży? Nie wiadomo – zapisujemy $2x + 5$.'
    focus: pudelko
    state: { x: 3, zajrzyj: false }
  - title: W pudełku 1 kostka
    text: 'Gdy $x = 1$: $2 \cdot 1 + 5 = 7$.'
    state: { x: 1, zajrzyj: true }
  - title: W pudełku 3 kostki
    text: 'Gdy $x = 3$: $2 \cdot 3 + 5 = 11$. Każda kostka więcej w pudełku to $2$ kostki więcej na szalce – bo pudełka są dwa.'
    state: { x: 3, zajrzyj: true }
  - title: W pudełku 6 kostek
    text: 'Gdy $x = 6$: $2 \cdot 6 + 5 = 17$. To samo wyrażenie, inna liczba w pudełku – inna wartość.'
    state: { x: 6, zajrzyj: true }
  - title: Puste pudełka
    text: 'Gdy $x = 0$, zostaje samo $5$. Litera to miejsce na liczbę, także na zero.'
    state: { x: 0, zajrzyj: true }
parts:
  - id: pudelko
    name: Pudełko x
    text: 'Zmienna – pudełko na liczbę. Oba pudełka mają w środku tyle samo kostek.'
  - id: odwaznik
    name: Kostka
    text: 'Jedna kostka to $1$. Pięć luźnych kostek to część $+ 5$ wyrażenia.'
  - id: prawa
    name: Prawa szalka
    text: 'Po zajrzeniu do pudełek leży na niej tyle kostek, ile waży lewa szalka – to **wartość wyrażenia**.'
  - id: zapis
    name: Zapis
    text: 'Wyrażenie z liczbą wstawioną w miejsce litery i obliczony wynik.'
```

Litera w matematyce (taka jak $x$, $a$, $n$, $t$) nie jest tajemniczym szyfrem. To po prostu **pudełko na liczbę**, do którego w każdej chwili możesz włożyć dowolną pasującą wartość. Taką literę nazywamy **zmienną**.

```callout
kind: definicja
title: Wyrażenie algebraiczne
text: |
  **Wyrażenie algebraiczne** to zapis zbudowany z liczb, liter (zmiennych), znaków działań oraz ewentualnie nawiasów – na przykład:

  $$
  x + 7 \qquad 3a - 2 \qquad 14n + 5 \qquad \frac{m}{2}
  $$

  Każde wyrażenie algebraiczne to gotowy **przepis na obliczenie liczby**, gdy już poznasz wartość litery.
```

W zapisie wyrażeń algebraicznych matematycy lubią zwięzłość, dlatego **między liczbą a literą często nie pisze się kropki mnożenia**:
- zamiast $3 \cdot x$ piszemy krótko **$3x$**,
- zamiast $14 \cdot n + 5$ piszemy **$14n + 5$**,
- zamiast $2 \cdot a + 2 \cdot b$ piszemy **$2a + 2b$**.

```callout
kind: uwaga
title: Kiedy NIE wolno opuścić znaku mnożenia?
text: |-
  Kropkę mnożenia możesz pominąć między liczbą a literą ($5x$) albo między dwiema literami ($ab$), ale **nigdy między dwiema liczbami**!

  Gdy za $x$ podstawiasz $4$ do wyrażenia $5x$, kropka mnożenia wraca na swoje miejsce: $5 \cdot 4 = 20$. Gdyby zniknęła, zamiast $20$ wyszłaby liczba $54$!
```

## Tłumaczymy zdania na język algebry

Każdą słowną informację o tym, że coś jest większe, mniejsze, kilka razy dłuższe albo podzielone po równo, można zapisać jednym krótkim wyrażeniem. Zwróć uwagę na różnicę między „o ileś więcej” (dodawanie) a „ileś razy więcej” (mnożenie)!

| opis słowny | wyrażenie algebraiczne | uwaga |
|---|---|---|
| liczba o $5$ większa od $x$ | $x + 5$ | dodajemy |
| liczba o $3$ mniejsza od $a$ | $a - 3$ | kolejność ma znaczenie! ($3 - a$ to co innego) |
| liczba $4$ razy większa od $k$ | $4k$ | czyli $4 \cdot k$ |
| połowa liczby $m$ | $m : 2$ albo $\frac{m}{2}$ | dzielenie przez $2$ |
| liczba o $2$ większa niż potrojona liczba $x$ | $3x + 2$ | najpierw mnożymy, potem dodajemy |
| podwojona suma liczb $a$ i $b$ | $2 \cdot (a + b)$ | nawias jest konieczny! |

## Obliczanie wartości wyrażenia algebraicznego

Gdy wiesz już, jaka konkretna liczba kryje się pod literą, możesz obliczyć **wartość liczbową wyrażenia**. Wystarczy:
1. Wpisać liczbę w miejsce litery (pamiętając o przywróceniu ukrytego znaku mnożenia!).
2. Wykonać obliczenia zgodnie z **kolejnością działań** (najpierw nawiasy, potem potęgi, mnożenie i dzielenie, a na końcu dodawanie i odejmowanie).

### Przykład: dwa pomysły na wynajem hulajnogi

Bartek porównuje dwie aplikacje z hulajnogami elektrycznymi. Czas jazdy w minutach oznaczmy literą $t$:
- **Aplikacja A** pobiera $4\text{ zł}$ na start i $1\text{ zł}$ za każdą minutę: koszt to **$4 + t$** (w złotych).
- **Aplikacja B** nie ma opłaty startowej, ale kosztuje $2\text{ zł}$ za minutę: koszt to **$2t$** (w złotych).

Sprawdźmy wartości obu wyrażeń dla różnych czasów przejazdu:

| czas jazdy $t$ | koszt Aplikacji A ($4 + t$) | koszt Aplikacji B ($2t$) | która tańsza? |
|---:|---:|---:|---|
| $2\text{ min}$ | $4 + 2 = 6\text{ zł}$ | $2 \cdot 2 = 4\text{ zł}$ | Aplikacja B (o $2\text{ zł}$) |
| $4\text{ min}$ | $4 + 4 = 8\text{ zł}$ | $2 \cdot 4 = 8\text{ zł}$ | tyle samo! |
| $10\text{ min}$ | $4 + 10 = 14\text{ zł}$ | $2 \cdot 10 = 20\text{ zł}$ | Aplikacja A (o $6\text{ zł}$) |

Spójrz, jaką moc daje zapis algebraiczny: od razu widać, że na krótkie przejazdy (poniżej $4$ minut) wygrywa Aplikacja B, a na dłuższe trasy opłaca się Aplikacja A!

```callout
kind: wskazowka
title: Nie zapomnij o kolejności działań przy podstawianiu
text: |
  Jeśli obliczasz wartość wyrażenia $3x + 4$ dla $x = 5$, najpierw wykonujesz mnożenie, a dopiero potem dodawanie (nigdy odwrotnie, bo $3 \cdot 9 = 27$ byłoby błędem!):

  $$
  3 \cdot 5 + 4 = 15 + 4
  $$

  $$
  15 + 4 = 19
  $$
```

## Wzory z literami już dobrze znasz!

Wzory w matematyce i przyrodzie to nic innego jak bardzo przydatne wyrażenia algebraiczne z nazwą wyniku po lewej stronie znaku równości. Znasz już przecież:
- **obwód kwadratu** o boku $a$: $O = 4a$,
- **obwód prostokąta** o bokach $a$ i $b$: $O = 2a + 2b$,
- **pole prostokąta** o bokach $a$ i $b$: $P = a \cdot b$,
- **pole trójkąta** o podstawie $a$ i wysokości $h$: $P = \frac{a \cdot h}{2}$.

Jak korzystać z dowolnego, nawet całkiem nowego wzoru? Na przykład w kuchni przelicznik wagi makaronu na liczbę osób bywa zapisywany jako $M = 80n + 40$ (w gramach, gdzie $n$ to liczba osób, a $40\text{ g}$ to porcja „na dokładkę”). Jeśli gotujesz obiad dla $n = 4$ osób, podstawiasz $4$ za $n$:

```derivation
title: 'Przykład – Obliczanie ilości makaronu ze wzoru M = 80n + 40'
intro: 'Sprawdźmy krok po kroku, ile gramów makaronu trzeba ugotować dla $n = 4$ osób.'
steps:
  - label: 'Krok 1 – Wzór wyjściowy'
    eq: 'M = 80n + 40'
    op: 'Podstawiamy $n = 4$ i przywracamy znak mnożenia'
    why: 'Między dwiema liczbami zawsze piszemy kropkę mnożenia, żeby $80n$ nie zamieniło się w $804$.'
  - label: 'Krok 2 – Podstawienie liczby'
    eq: 'M = 80 \cdot 4 + 40'
    op: 'Najpierw wykonujemy mnożenie $80 \cdot 4$'
    why: 'Zgodnie z kolejnością działań mnożenie ma pierwszeństwo przed dodawaniem.'
  - eq: 'M = 320 + 40'
    op: 'Dodajemy porcję „na dokładkę” ($40\text{ g}$)'
    why: 'Zostało już tylko końcowe dodawanie.'
  - eq: 'M = 360\text{ g}'
result: 'Dla $4$ osób potrzeba **$360\text{ g}$** makaronu.'
```

Nie musisz zgadywać, jak działa wzór – wystarczy uważnie przeczytać, co oznacza każda litera, i podstawić liczby!

## Poćwicz w praktyce

```match
title: Połącz opis słowny z właściwym wyrażeniem algebraicznym
pairs:
  - { left: 'liczba o 6 większa niż $x$', right: '$x + 6$' }
  - { left: 'liczba 6 razy większa niż $x$', right: '$6x$' }
  - { left: 'liczba o 6 mniejsza niż $x$', right: '$x - 6$' }
  - { left: 'liczba o 4 większa od podwojonej liczby $x$', right: '$2x + 4$' }
  - { left: 'połowa liczby $x$', right: '$\frac{x}{2}$' }
  - { left: 'koszt $x$ biletów po 12 zł', right: '$12x$' }
```

```reveal
title: Zadanie 1 – wiek rodzeństwa Hani
prompt: 'Hania ma $a$ lat. Jej starszy brat jest od niej o 4 lata starszy, a kuzynka ma dokładnie 2 razy mniej lat niż Hania. a) Zapisz za pomocą wyrażeń algebraicznych wiek brata i wiek kuzynki. b) Oblicz, ile lat ma brat i ile lat ma kuzynka, gdy Hania ma $a = 12$ lat.'
hint: '„O 4 lata starszy” oznacza dodawanie, a „2 razy mniej” oznacza dzielenie przez 2.'
steps:
  - label: 'Podpunkt a) – Zapisujemy wyrażenia algebraiczne'
    text: 'Starszy o $4$ lata to dodawanie $4$, a $2$ razy młodsza to dzielenie przez $2$:'
    eq: '\text{brat: } a + 4 \qquad \text{kuzynka: } \frac{a}{2}'
    op: 'Podstawiamy $a = 12$ do obu wyrażeń'
    why: 'W podpunkcie b) znamy już konkretny wiek Hani ($12$ lat), więc możemy obliczyć wartości liczbowe.'
  - label: 'Podpunkt b) – Wiek brata dla $a = 12$'
    eq: '12 + 4 = 16'
    op: 'Obliczamy wiek kuzynki dla $a = 12$'
    why: 'Dzielimy wiek Hani przez $2$.'
  - label: 'Wiek kuzynki dla $a = 12$'
    eq: '12 : 2 = 6'
result: 'Odpowiedź: a) brat: **$a + 4$**, kuzynka: **$a : 2$** (czyli **$\frac{a}{2}$**); b) brat ma **$16$ lat**, a kuzynka ma **$6$ lat**.'
```

```reveal
title: Zadanie 2 – porównanie wartości wyrażeń
prompt: 'Oblicz wartości wyrażeń $3x + 5$ oraz $5x - 3$ dla: a) $x = 2$, b) $x = 4$, c) $x = 6$. Dla którego z tych podstawień oba wyrażenia dają ten sam wynik?'
hint: 'Pamiętaj, że $3x$ oznacza $3 \cdot x$, a $5x$ oznacza $5 \cdot x$. Najpierw wykonuj mnożenie!'
steps:
  - label: 'Podpunkt a) – Pierwsze wyrażenie dla $x = 2$'
    eq: '3 \cdot 2 + 5'
    op: 'Najpierw mnożymy $3 \cdot 2 = 6$, potem dodajemy $5$'
    why: 'Mnożenie wykonujemy przed dodawaniem.'
  - eq: '6 + 5 = 11'
  - label: 'Podpunkt a) – Drugie wyrażenie dla $x = 2$'
    eq: '5 \cdot 2 - 3'
    op: 'Najpierw mnożymy $5 \cdot 2 = 10$, potem odejmujemy $3$'
    why: 'Mnożenie wykonujemy przed odejmowaniem.'
  - eq: '10 - 3 = 7'
  - label: 'Podpunkt b) – Pierwsze wyrażenie dla $x = 4$'
    eq: '3 \cdot 4 + 5'
    op: 'Mnożymy $3 \cdot 4 = 12$ i dodajemy $5$'
    why: 'Zachowujemy kolejność działań.'
  - eq: '12 + 5 = 17'
  - label: 'Podpunkt b) – Drugie wyrażenie dla $x = 4$'
    eq: '5 \cdot 4 - 3'
    op: 'Mnożymy $5 \cdot 4 = 20$ i odejmujemy $3$'
    why: 'Zachowujemy kolejność działań.'
  - eq: '20 - 3 = 17'
    note: 'Oba wyrażenia dały ten sam wynik: $17$!'
  - label: 'Podpunkt c) – Pierwsze wyrażenie dla $x = 6$'
    eq: '3 \cdot 6 + 5'
    op: 'Mnożymy $3 \cdot 6 = 18$ i dodajemy $5$'
    why: 'Zachowujemy kolejność działań.'
  - eq: '18 + 5 = 23'
  - label: 'Podpunkt c) – Drugie wyrażenie dla $x = 6$'
    eq: '5 \cdot 6 - 3'
    op: 'Mnożymy $5 \cdot 6 = 30$ i odejmujemy $3$'
    why: 'Zachowujemy kolejność działań.'
  - eq: '30 - 3 = 27'
result: 'Wyniki: a) $11$ i $7$; b) $17$ i $17$; c) $23$ i $27$. Oba wyrażenia dają dokładnie ten sam wynik ($17$) dla **$x = 4$**!'
```

```reveal
title: Zadanie 3 – wzór na listwy przypodłogowe
prompt: 'Do wykończenia prostokątnego pokoju o wymiarach $a$ na $b$ (w metrach), w którym drzwi mają szerokość $1\text{ m}$, potrzeba listwy o długości opisanej wzorem $L = 2a + 2b - 1$. Ile metrów listwy trzeba kupić do pokoju o wymiarach $a = 4\text{ m}$ i $b = 3{,}5\text{ m}$?'
hint: 'Podstaw $a = 4$ oraz $b = 3{,}5$ do wzoru i policz zgodnie z kolejnością działań.'
steps:
  - label: 'Krok 1 – Wzór na długość listwy'
    eq: 'L = 2a + 2b - 1'
    op: 'Podstawiamy $a = 4$ oraz $b = 3{,}5$ i przywracamy znaki mnożenia'
    why: 'Zapisy $2a$ oraz $2b$ oznaczają mnożenie długości obu boków przez $2$.'
  - label: 'Krok 2 – Podstawienie wymiarów pokoju'
    eq: 'L = 2 \cdot 4 + 2 \cdot 3{,}5 - 1'
    op: 'Wykonujemy oba mnożenia: $2 \cdot 4 = 8$ oraz $2 \cdot 3{,}5 = 7$'
    why: 'Mnożenie wykonujemy przed dodawaniem i odejmowaniem.'
  - eq: 'L = 8 + 7 - 1'
    op: 'Dodajemy $8 + 7 = 15$ (od lewej do prawej)'
    why: 'Dodawanie i odejmowanie wykonujemy w kolejności od lewej do prawej.'
  - eq: 'L = 15 - 1'
    op: 'Odejmujemy szerokość drzwi ($1\text{ m}$)'
    why: 'W miejscu drzwi nie montujemy listwy przypodłogowej.'
  - eq: 'L = 14\text{ m}'
result: 'Trzeba kupić **$14$ metrów** listwy przypodłogowej.'
```

## Sprawdź się

```quiz
title: Pierwsze wyrażenia algebraiczne
questions:
  - question: 'Jedna paczka kredek kosztuje $9\text{ zł}$, a blok rysunkowy kosztuje $7\text{ zł}$. Które wyrażenie opisuje koszt zakupu $k$ paczek kredek i jednego bloku?'
    options:
      - text: '$9k + 7$'
        correct: true
      - text: '$7k + 9$'
        feedback: 'Kupujemy $k$ paczek kredek po $9\text{ zł}$ (czyli $9k$) i tylko jeden blok za $7\text{ zł}$.'
      - text: '$(9 + 7) \cdot k$'
        feedback: 'Taki zapis oznaczałby zakup $k$ paczek kredek oraz $k$ bloków rysunkowych.'
      - text: '$k + 16$'
    explanation: 'Za $k$ paczek kredek zapłacimy $9 \cdot k = 9k$, a po dodaniu jednego bloku za $7\text{ zł}$ otrzymujemy $9k + 7$.'
  - question: 'Jaka jest wartość wyrażenia $4x - 3$ dla $x = 5$?'
    options:
      - text: '$17$'
        correct: true
      - text: '$42$'
        feedback: 'Zapis $4x$ oznacza mnożenie $4 \cdot 5 = 20$, a nie sklejenie cyfr $4$ i $5$ w liczbę $45$!'
      - text: '$8$'
      - text: '$23$'
    explanation: |
      Podstawiamy $x = 5$ i przywracamy znak mnożenia:

      $$
      4 \cdot 5 - 3 = 20 - 3
      $$

      $$
      20 - 3 = 17
      $$
  - question: 'Które wyrażenie opisuje zdanie: „liczba o $8$ mniejsza niż podwojona liczba $n$”?'
    options:
      - text: '$2n - 8$'
        correct: true
      - text: '$8 - 2n$'
        feedback: '„O $8$ mniejsza od…” oznacza, że odejmujemy $8$, więc ósemka stoi po znaku minus!'
      - text: '$2 \cdot (n - 8)$'
        feedback: 'Nawias oznaczałby „podwojoną liczbę o $8$ mniejszą niż $n$”, a tu najpierw podwajamy $n$, potem odejmujemy $8$.'
      - text: '$n + 2 - 8$'
    explanation: 'Podwojona liczba $n$ to $2n$. Liczba o $8$ od niej mniejsza to $2n - 8$.'
  - question: 'Korzystając ze wzoru na pole trójkąta $P = \frac{a \cdot h}{2}$, oblicz pole trójkąta dla $a = 10\text{ cm}$ i $h = 6\text{ cm}$.'
    options:
      - text: '$30\text{ cm}^2$'
        correct: true
      - text: '$60\text{ cm}^2$'
        feedback: 'Pamiętaj o podzieleniu wyniku przez $2$ z mianownika wzoru!'
      - text: '$16\text{ cm}^2$'
      - text: '$8\text{ cm}^2$'
    explanation: |
      Podstawiamy $a = 10\text{ cm}$ i $h = 6\text{ cm}$ do wzoru:

      $$
      P = \frac{10 \cdot 6}{2}
      $$

      Mnożymy w liczniku i dzielimy przez $2$:

      $$
      P = \frac{60}{2} = 30\text{ cm}^2
      $$
  - question: 'W kinie bilet ulgowy kosztuje $18\text{ zł}$. Wyrażenie $18n$ określa koszt $n$ biletów. O ile złotych wzrośnie ten koszt, jeśli do grupy dołączą 2 nowe osoby?'
    options:
      - text: 'o $36\text{ zł}$'
        correct: true
      - text: 'o $2\text{ zł}$'
        feedback: 'Każda dodatkowa osoba potrzebuje biletu za $18\text{ zł}$, więc dwie osoby to $2 \cdot 18\text{ zł}$.'
      - text: 'o $18\text{ zł}$'
      - text: 'zależy od tego, ile osób było na początku'
    explanation: 'Niezależnie od początkowej liczby osób $n$, dwie dodatkowe osoby oznaczają dwa dodatkowe bilety: $2 \cdot 18 = 36\text{ zł}$.'
```

## Podsumowanie

- **Wyrażenie algebraiczne** zapisuje za pomocą liter (zmiennych), liczb i znaków działań ogólny przepis na obliczenie szukanej wielkości.
- Między liczbą a literą możemy opuścić kropkę mnożenia ($3x$ oznacza $3 \cdot x$), ale przy podstawianiu konkretnej liczby kropkę mnożenia przywracamy.
- Aby obliczyć **wartość liczbową wyrażenia**, wstawiamy liczbę za literę i liczymy zgodnie z **kolejnością działań**.
- Wzory (np. $O = 2a + 2b$, $P = \frac{a \cdot h}{2}$) działają dokładnie tak samo: sprawdź, co oznacza każda litera, podstaw dane i policz wynik.
