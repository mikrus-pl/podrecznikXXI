---
title: "Powtórka przed egzaminem: algebra, wzory i równania"
requirements: ["kl7-8.2.4", "kl7-8.2.7", "kl7-8.2.8", "kl7-8.2.11", "kl7-8.2.12"]
minutes: 45
status: szkic
goals:
  - 'bezbłędnie uprościsz wyrażenia z minusem przed nawiasem, iloczynem dwumianów i wyłączaniem przed nawias,'
  - 'wyznaczysz wskazaną zmienną ze wzorów geometrycznych i fizycznych,'
  - 'rozwiążesz równania pierwszego stopnia z ułamkami i sprawdzisz wynik,'
  - 'ułożysz i rozwiążesz równanie do typowego zadania tekstowego z egzaminu ósmoklasisty.'
keywords: [wyrażenia algebraiczne, redukcja wyrazów podobnych, mnożenie dwumianów, wyłączanie przed nawias, przekształcanie wzorów, równania, zadania tekstowe]
---

## Trzy nawyki, które chronią 80% punktów w algebrze

Algebra na egzaminie ósmoklasisty przypomina szwajcarski scyzoryk: jedno dobrze zapisane równanie rozwiązuje zagadki o wieku, zakupach, prostokątach, biletach i trasach bez żmudnego zgadywania.

Co ciekawe, uczniowie rzadko nie wiedzą, *co* zrobić – większość straconych punktów bierze się z zaledwie **trzech drobnych poślizgów**:
1. pozostawienia starego znaku w nawiasie, przed którym stał minus,
2. pominięcia dwóch „środkowych” iloczynów przy mnożeniu dwumianów,
3. zapomnienia o pomnożeniu **wszystkich** wyrazów równania przez wspólny mianownik.

W tej powtórce rozbroimy wszystkie trzy pułapki i przećwiczymy pełny zestaw zadań egzaminacyjnych!

## Pigułka 1: Wyrażenia algebraiczne bez potknięć

```scene
model: matematyka/kafelek-algebry-nawiasy
title: 'Poślizgi na kafelkach – przypomnij i sprawdź'
caption: 'Duży kwadrat to $x^2$, pasek to $x$, kwadracik to $1$; niebieski kafelek jest dodatni, różowy z przerywaną ramką – ujemny. W każdej parze kroków najpierw pytanie, potem odpowiedź. Przyciski pod rysunkiem pozwalają sprawdzić się wcześniej.'
height: 460
params: { przyklad: minus-nawias, etap: 0 }
controls:
  - id: przyklad
    label: Zadanie
    type: choice
    options:
      - { value: minus-nawias, label: '−(3x − 5)' }
      - { value: ochronny-iloczyn, label: '(x − 2)(x + 3)' }
      - { value: wylacz-2x, label: '6x² − 10x' }
steps:
  - title: 'Przypomnij: minus przed nawiasem'
    text: 'Jak zapiszesz $-(3x - 5)$ bez nawiasu? Które kafelki zmienią kolor?'
    state: { przyklad: minus-nawias, etap: 0 }
  - title: Sprawdź
    text: 'Minus przed nawiasem odwraca kolor **każdego** kafelka w środku: trzy paski stają się ujemne, a pięć ujemnych jedynek – dodatnich. $-(3x - 5) = -3x + 5$.'
    state: { przyklad: minus-nawias, etap: 4 }
  - title: 'Przypomnij: dwa dwumiany'
    text: 'Boki prostokąta to $x - 2$ i $x + 3$. Ile pól („każdy z każdym”) powstanie i co zostanie po redukcji?'
    state: { przyklad: ochronny-iloczyn, etap: 0 }
  - title: Sprawdź
    text: 'Cztery pola: $x^2$, $3x$, $-2x$ i $-6$. Dwa środkowe iloczyny redukują się do $x$: $(x - 2)(x + 3) = x^2 + x - 6$, a nie $x^2 - 6$.'
    state: { przyklad: ochronny-iloczyn, etap: 3 }
  - title: 'Przypomnij: wyłączanie przed nawias'
    text: 'Kafelki $6x^2 - 10x$ układamy w prostokąt. Jaki jest wspólny bok, czyli czynnik przed nawiasem?'
    state: { przyklad: wylacz-2x, etap: 0 }
  - title: Sprawdź
    text: '$\text{NWD}(6, 10) = 2$, a $x$ stoi w obu wyrazach, więc wspólny bok to $2x$: $6x^2 - 10x = 2x(3x - 5)$. Wymnożenie z powrotem daje sumę z początku.'
    state: { przyklad: wylacz-2x, etap: 4 }
parts:
  - id: zapis
    name: Zapis
    text: 'Wyrażenie w bieżącym etapie.'
  - id: kafelki
    name: Kafelki
    text: 'Kliknij kafelek – podświetlą się wszystkie takie same (wyrazy podobne).'
  - id: nawias
    name: Nawias
    text: 'Minus przed nawiasem odwraca kolor każdego kafelka w środku.'
  - id: ruchy
    name: Przyciski
    text: 'Następny etap albo krok wstecz – można sprawdzić się samodzielnie.'
```

| Działanie | Pułapka (NIE rób tak!) | Poprawny zapis |
| :--- | :--- | :--- |
| **Minus przed nawiasem** | $-(3x - 5) = -3x - 5$ | $-(3x - 5) = -3x + 5$ (zmienia się znak KAŻDEGO wyrazu!) |
| **Mnożenie jednomianu przez sumę** | $-2x(x - 4) = -2x^2 - 8x$ | $-2x(x - 4) = -2x^2 + 8x$ |
| **Mnożenie dwóch dwumianów** | $(x + 3)(x - 2) = x^2 - 6$ | $(x + 3)(x - 2) = x^2 - 2x + 3x - 6 = x^2 + x - 6$ |
| **Wyłączanie przed nawias** | $6x^2 - 9x = 3x(2x - 9)$ | $6x^2 - 9x = 3x(2x - 3)$ (sprawdź przez wymnożenie!) |

```callout
kind: wskazowka
title: Błyskawiczny „test dwójki” na egzaminie
text: |-
  Nie masz pewności, czy dobrze uproszczono długie wyrażenie algebraiczne? Podstaw $x = 2$ (albo $x = 1$) do wyrażenia początkowego oraz do swojego wyniku końcowego. Jeśli obie liczby wyjdą identyczne, rachunek najprawdopodobniej jest bezbłędny! Jeśli się różnią – od razu wiadomo, że gdzieś uciekł znak!
```

## Pigułka 2: Przekształcanie wzorów jak rozpakowywanie prezentu

```scene
model: matematyka/kafelek-algebry-nawiasy
title: 'Wzór na wadze – przypomnij i sprawdź'
caption: 'Wzór to waga w równowadze: każdy ruch wykonujemy po obu stronach naraz. Szukana litera ma kolor akcentu. „Test liczbowy” wstawia $a = 5$, $b = 3$, $h = 4$ i liczy obie strony, a „Ruch tylko po lewej” pokazuje, co się dzieje przy błędzie.'
height: 460
params: { przyklad: trapez, etap: 0, test: false, blad: false }
controls:
  - { id: test, label: Test liczbowy, type: toggle, value: false }
  - { id: blad, label: Ruch tylko po lewej, type: toggle, value: false }
steps:
  - title: 'Przypomnij: od czego zacząć?'
    text: 'Z $P = \frac{(a + b)h}{2}$ chcemy wyznaczyć $a$. Które działanie jest najbardziej „na zewnątrz” i jak je cofnąć?'
    state: { przyklad: trapez, etap: 0, test: false, blad: false }
  - title: Sprawdź
    text: 'Dzielenie przez $2$ – cofamy je, mnożąc **obie** strony przez $2$: $2P = (a + b)h$.'
    state: { przyklad: trapez, etap: 1, test: false, blad: false }
  - title: 'Przypomnij: dwa kolejne ruchy'
    text: 'Co teraz trzyma cały nawias $a + b$, a co trzyma samo $a$? Zaplanuj dwa ruchy.'
    state: { przyklad: trapez, etap: 1, test: false, blad: false }
  - title: Sprawdź
    text: 'Dzielimy obie strony przez $h$, potem od obu odejmujemy $b$ i zamieniamy strony: $a = \frac{2P}{h} - b$.'
    state: { przyklad: trapez, etap: 4, test: false, blad: false }
  - title: Sprawdź liczbami
    text: 'Wstawiamy $a = 5$, $b = 3$, $h = 4$: pole $P = 16$, a nowy wzór daje $\frac{2 \cdot 16}{4} - 3 = 5$. Wróciła piątka – wzór jest dobry.'
    state: { przyklad: trapez, etap: 4, test: true, blad: false }
  - title: 'Pułapka: ruch tylko po jednej stronie'
    text: 'Tu przez $h$ podzielono tylko lewą stronę. Waga się przechyla – strony przestały być równe i dalsze przekształcenia nie mają sensu.'
    state: { przyklad: trapez, etap: 1, test: true, blad: true }
parts:
  - id: lewa
    name: Lewa strona
    text: 'Lewa strona wzoru.'
  - id: prawa
    name: Prawa strona
    text: 'Prawa strona wzoru – szukana litera ma kolor akcentu.'
  - id: belka
    name: Belka wagi
    text: 'Pozioma, gdy obie strony są równe. Ruch tylko po jednej stronie ją przechyla.'
  - id: test
    name: Test liczbowy
    text: 'Przykładowe liczby wstawione do obu stron – obie muszą dać ten sam wynik.'
  - id: ruchy
    name: Ruchy
    text: 'Następne działanie odwrotne, wykonywane po obu stronach.'
```

Wyznaczanie zmiennej ze wzoru fizycznego lub geometrycznego działa dokładnie jak rozwiązywanie równania – tylko zamiast konkretnych liczb przesuwamy litery. Zawsze zdejmujemy działania **od zewnątrz do środka**, wykonując działanie odwrotne na **obu stronach** wzoru.

```steps
title: Jak wyznaczyć podstawę a ze wzoru na pole trapezu?
steps:
  - icon: '📦'
    title: 'Wzór wyjściowy'
    text: 'Mamy wzór $P = \frac{(a + b)h}{2}$ i chcemy uwolnić literę $a$ (dla $h > 0$).'
  - icon: '✖️'
    title: 'Krok 1: Usuń dzielenie przez 2'
    text: 'Mnożymy obie strony przez $2$: $2P = (a + b)h$.'
  - icon: '➗'
    title: 'Krok 2: Usuń mnożenie przez h'
    text: 'Dzielimy obie strony przez $h$: $\frac{2P}{h} = a + b$.'
  - icon: '➖'
    title: 'Krok 3: Odejmij b od obu stron'
    text: 'Odejmujemy $b$ i dostajemy gotowy wzór: $a = \frac{2P}{h} - b$.'
done: Teraz każdy wzór geometryczny i fizyczny jest do rozpracowania!
```

## Pigułka 3: Równania z ułamkami i zadania tekstowe

```scene
model: matematyka/rownanie-krok-po-kroku
title: 'Równanie z ułamkami – przypomnij i sprawdź'
caption: 'Równanie podobne do wzorcowego przykładu poniżej, z innymi liczbami. Znaki $=$ stoją jeden pod drugim, za kreską – działanie wykonane na obu stronach. W każdej parze kroków najpierw pytanie, potem odpowiedź; przyciski w scenie odsłaniają kolejne wiersze.'
height: 470
params: { tryb: etapy, rownanie: ulamki, etap: 0 }
controls:
  - id: rownanie
    label: Równanie
    type: choice
    options:
      - { value: ulamki, label: 'z ułamkami' }
      - { value: nawiasy, label: 'z nawiasami' }
      - { value: kwadraty, label: 'x² się redukuje' }
steps:
  - title: 'Przypomnij: przez co mnożymy?'
    text: 'W równaniu $\frac{x + 1}{2} - \frac{x - 3}{3} = 2$ chcemy pozbyć się ułamków. Przez jaką liczbę pomnożysz obie strony? Co stanie się z $2$ po prawej stronie?'
    state: { tryb: etapy, rownanie: ulamki, etap: 0 }
  - title: Sprawdź
    text: '$\text{NWW}(2, 3) = 6$. Mnożymy **każdy** wyraz – także $2$ po prawej stronie: $6 \cdot 2 = 12$.'
    state: { tryb: etapy, rownanie: ulamki, etap: 1 }
  - title: 'Przypomnij: liczniki w nawiasach'
    text: 'Po skróceniu zostaje $3 \cdot (\dots) - 2 \cdot (\dots) = 12$. Dlaczego liczniki trzeba wziąć w nawiasy?'
    state: { tryb: etapy, rownanie: ulamki, etap: 1 }
  - title: Sprawdź
    text: 'Bo mnożymy **cały** licznik: $3(x + 1) - 2(x - 3) = 12$. Bez nawiasu dwójka i minus objęłyby tylko $x$, a liczba $-3$ zostałaby z błędnym znakiem.'
    state: { tryb: etapy, rownanie: ulamki, etap: 2 }
  - title: 'Przypomnij: minus przed dwójką'
    text: 'Ile wynosi $-2(x - 3)$ po opuszczeniu nawiasu?'
    state: { tryb: etapy, rownanie: ulamki, etap: 2 }
  - title: Sprawdź
    text: '$-2 \cdot x = -2x$ oraz $-2 \cdot (-3) = +6$. Cały wiersz: $3x + 3 - 2x + 6 = 12$.'
    state: { tryb: etapy, rownanie: ulamki, etap: 3 }
  - title: Do końca i sprawdzenie
    text: 'Po redukcji $x + 9 = 12$, więc $x = 3$. Sprawdzenie w równaniu wyjściowym: $L = \frac{4}{2} - \frac{0}{3} = 2 = P$.'
    state: { tryb: etapy, rownanie: ulamki, etap: 6 }
parts:
  - id: etap
    name: Etap
    text: 'Co robimy w tym wierszu.'
  - id: zapis
    name: Zapis
    text: 'Kolejne wiersze rozwiązania – każdy powstaje z poprzedniego.'
  - id: wniosek
    name: Sprawdzenie
    text: 'Rozwiązanie wstawiamy do równania wyjściowego: lewa strona musi równać się prawej.'
  - id: ruchy
    name: Dalej i wstecz
    text: 'Przejdź do następnego wiersza albo wróć do poprzedniego.'
```

Kiedy w równaniu pojawiają się ułamki z $x$ w liczniku, nie trać czasu na sprowadzanie każdego z osobna do wspólnego mianownika. Najczyściej jest **pomnożyć obustronnie całe równanie przez NWW wszystkich mianowników**.

```derivation
title: 'Wzorcowy przykład – równanie z ułamkami'
intro: 'Rozwiązujemy równanie z dwoma ułamkami, mnożąc obustronnie przez $\text{NWW}(3, 2) = 6$.'
steps:
  - label: 'Krok 1 – Równanie wyjściowe'
    eq: '\frac{2x - 1}{3} - \frac{x + 2}{2} = 1'
    op: 'Mnożymy każdy składnik (także $1$ po prawej stronie!) przez $6$'
    why: 'Liczba $6$ jest najmniejszą wspólną wielokrotnością mianowników $3$ i $2$, więc po skróceniu znikną wszystkie ułamki.'
  - label: 'Krok 2 – Pomnożenie obustronnie przez $6$'
    eq: '6 \cdot \frac{2x - 1}{3} - 6 \cdot \frac{x + 2}{2} = 6 \cdot 1'
    op: 'Skracamy mianowniki i **bezwzględnie zostawiamy nawiasy** przy licznikach'
    why: 'Bez nawiasu znak minus i czynnik $3$ objęłyby tylko $x$, a liczba $2$ dostałaby błędny znak.'
  - label: 'Krok 3 – Zapis z nawiasami po skróceniu'
    eq: '2(2x - 1) - 3(x + 2) = 6'
    op: 'Wymnażamy nawiasy, uważając na minus przed trójką'
    why: 'Mnożymy $-3 \cdot x = -3x$ oraz $-3 \cdot 2 = -6$.'
  - label: 'Krok 4 – Opuszczenie nawiasów'
    eq: '4x - 2 - 3x - 6 = 6'
    op: 'Redukujemy wyrazy podobne po lewej stronie'
    why: 'Łączymy $4x - 3x = x$ oraz $-2 - 6 = -8$.'
  - eq: 'x - 8 = 6'
    op: 'Dodajemy $8$ do obu stron równania'
    why: 'Przenosimy liczbę $-8$ na prawą stronę, aby po lewej zostało samo $x$.'
  - eq: 'x = 14'
    op: 'Szybkie sprawdzenie – podstawiamy $x = 14$ do równania wyjściowego'
    why: 'Porównanie lewej i prawej strony daje pewność, że w rachunku nie uciekł żaden znak.'
  - label: 'Krok 5 – Sprawdzenie wyniku'
    eq: '\begin{aligned} L &= \frac{2 \cdot 14 - 1}{3} - \frac{14 + 2}{2} \\ L &= \frac{27}{3} - \frac{16}{2} \\ L &= 9 - 8 = 1 = P \end{aligned}'
result: 'Rozwiązaniem równania jest **$x = 14$** (lewa strona równa się prawej – wynik jest w $100\%$ pewny!).'
```

```callout
kind: zapamietaj
title: Cztery kroki w każdym zadaniu tekstowym
text: |-
  1. **Oznacz niewiadomą** (np. $x$ – cena biletu ulgowego, krótszy bok, wiek Ani) i wypisz za jej pomocą pozostałe wielkości z treści.
  2. **Zbuduj równanie**, tłumacząc główne zdanie z treści na język matematyki („razem kosztowały...”, „pole wzrosło o...”, „za 5 lat będzie 2 razy starszy...”).
  3. **Rozwiąż równanie** i sprawdź, czy wynik ma sens w treści zadania (np. długość boku musi być dodatnia, a liczba biletów całkowita).
  4. **Przeczytaj pytanie jeszcze raz!** Czasem $x$ to tylko pośrednia wielkość, a zadanie pyta o $x + 5$ albo o obwód figury!
```

## Trening w stylu egzaminu ósmoklasisty

```match
title: Dopasuj przekształcenie wzoru do właściwego wyniku
pairs:
  - { left: 'Z $P = \frac{ah}{2}$ wyznacz $h$', right: '$h = \frac{2P}{a}$' }
  - { left: 'Z $v = \frac{s}{t}$ wyznacz $t$', right: '$t = \frac{s}{v}$' }
  - { left: 'Z $Obw = 2a + 2b$ wyznacz $b$', right: '$b = \frac{Obw - 2a}{2}$' }
  - { left: 'Z $F = m \cdot a$ wyznacz $a$', right: '$a = \frac{F}{m}$' }
  - { left: 'Z $E_p = mgh$ wyznacz $m$', right: '$m = \frac{E_p}{gh}$' }
```

```reveal
title: Zadanie 1 (E8) – Uproszczenie wyrażenia i wartość liczbowa
prompt: 'Doprowadź wyrażenie $(2x - 3)(x + 4) - 2x(x - 1)$ do najprostszej postaci, a następnie oblicz jego wartość dla $x = -2$.'
hint: 'Najpierw wymnóż dwa dwumiany (cztery iloczyny), a osobno wymnóż $-2x$ przez oba wyrazy drugiego nawiasu.'
steps:
  - label: 'Krok 1 – Wymnożenie pierwszego iloczynu dwumianów'
    eq: '(2x - 3)(x + 4) = 2x^2 + 8x - 3x - 12'
    op: 'Redukujemy dwa środkowe wyrazy podobne ($8x - 3x$)'
    why: 'Otrzymujemy uproszczoną postać pierwszej części wyrażenia.'
  - eq: '(2x - 3)(x + 4) = 2x^2 + 5x - 12'
    op: 'Osobno wymnażamy drugą część $-2x(x - 1)$, pilnując znaków'
    why: 'Minus razy minus daje plus: $-2x \cdot (-1) = +2x$.'
  - label: 'Krok 2 – Wymnożenie drugiej części wyrażenia'
    eq: '-2x(x - 1) = -2x^2 + 2x'
    op: 'Łączymy obie części i redukujemy wyrazy podobne'
    why: 'Wyrazy kwadratowe $2x^2$ i $-2x^2$ wzajemnie się znoszą!'
  - label: 'Krok 3 – Redukcja całego wyrażenia'
    eq: '2x^2 + 5x - 12 - 2x^2 + 2x = 7x - 12'
    op: 'Podstawiamy $x = -2$ do uproszczonej postaci $7x - 12$'
    why: 'W uproszczonym wyrażeniu rachunek jest krótki i mało podatny na pomyłkę.'
  - label: 'Krok 4 – Wartość wyrażenia dla $x = -2$'
    eq: '7 \cdot (-2) - 12 = -14 - 12 = -26'
    op: 'Szybkie sprawdzenie w wyrażeniu początkowym dla $x = -2$'
    why: 'Wstawiamy $x = -2$ przed uproszczeniem, aby upewnić się, że nie uciekł żaden znak.'
  - label: 'Krok 5 – Sprawdzenie'
    eq: '\begin{aligned} (2 \cdot (-2) - 3)(-2 + 4) - 2 \cdot (-2) \cdot (-2 - 1) &= (-7) \cdot 2 - (-4) \cdot (-3) \\ &= -14 - 12 = -26 \end{aligned}'
result: 'Najprostsza postać wyrażenia to **$7x - 12$**, a jego wartość dla $x = -2$ wynosi **$-26$**.'
```

```reveal
title: Zadanie 2 (E8) – Równanie z ułamkami
prompt: 'Rozwiąż równanie: $\frac{x + 3}{4} - \frac{2x - 5}{6} = \frac{1}{2}$.'
hint: 'Pomnóż obie strony równania przez $\text{NWW}(4, 6, 2) = 12$ i nie zapomnij o nawiasach przy licznikach!'
steps:
  - label: 'Krok 1 – Pomnożenie obu stron przez $\text{NWW}(4, 6, 2) = 12$'
    eq: '12 \cdot \frac{x + 3}{4} - 12 \cdot \frac{2x - 5}{6} = 12 \cdot \frac{1}{2}'
    op: 'Skracamy mianowniki i zapisujemy liczniki w nawiasach'
    why: 'Mamy $12 : 4 = 3$, $12 : 6 = 2$ oraz $12 : 2 = 6$. Nawiasy chronią przed błędem znaku przy odejmowaniu drugiego ułamka.'
  - label: 'Krok 2 – Równanie bez ułamków'
    eq: '3(x + 3) - 2(2x - 5) = 6'
    op: 'Opuszczamy nawiasy, uważając na minus przed dwójką'
    why: 'Mnożymy $-2 \cdot 2x = -4x$ oraz $-2 \cdot (-5) = +10$.'
  - eq: '3x + 9 - 4x + 10 = 6'
    op: 'Redukujemy wyrazy podobne po lewej stronie'
    why: 'Łączymy $3x - 4x = -x$ oraz $9 + 10 = 19$.'
  - eq: '-x + 19 = 6'
    op: 'Odejmujemy $19$ od obu stron równania'
    why: 'Zostawiamy wyraz z niewiadomą po lewej stronie.'
  - eq: '-x = -13'
    op: 'Mnożymy obie strony przez $-1$'
    why: 'Zmieniamy znak przy niewiadomej, aby dostać samo $x$.'
  - eq: 'x = 13'
    op: 'Sprawdzamy wynik, wstawiając $x = 13$ do równania wyjściowego'
    why: 'Porównujemy lewą stronę z prawą stroną ($P = \frac{1}{2}$).'
  - label: 'Krok 3 – Sprawdzenie'
    eq: '\begin{aligned} L &= \frac{13 + 3}{4} - \frac{2 \cdot 13 - 5}{6} \\ L &= \frac{16}{4} - \frac{21}{6} \\ L &= 4 - 3{,}5 = 0{,}5 = P \end{aligned}'
result: 'Rozwiązaniem równania jest **$x = 13$**.'
```

```reveal
title: Zadanie 3 (E8) – Zadanie tekstowe z geometrią
prompt: 'Jeden bok prostokąta jest o $5\text{ cm}$ dłuższy od drugiego. Gdyby krótszy bok zwiększyć o $3\text{ cm}$, a dłuższy zmniejszyć o $2\text{ cm}$, to pole prostokąta zwiększyłoby się o $14\text{ cm}^2$. Oblicz długości boków pierwotnego prostokąta.'
hint: 'Oznacz krótszy bok przez $x$, wtedy dłuższy ma $x + 5$. Zapisz pole przed zmianą i po zmianie – kwadraty $x^2$ pięknie się zredukują!'
steps:
  - label: 'Krok 1 – Oznaczenia i pole pierwotnego prostokąta ($x > 0$)'
    text: 'Krótszy bok oznaczamy przez $x$, wtedy dłuższy wynosi $x + 5$.'
    eq: 'P_1 = x(x + 5) = x^2 + 5x'
    op: 'Zapisujemy wymiary i pole prostokąta po zmianie boków'
    why: 'Nowe boki to $x + 3$ oraz $(x + 5) - 2 = x + 3$ (powstaje kwadrat!).'
  - label: 'Krok 2 – Pole po zmianie boków'
    eq: 'P_2 = (x + 3)(x + 3) = x^2 + 6x + 9'
    op: 'Układamy równanie z warunku „nowe pole jest o $14\ \text{cm}^2$ większe”'
    why: 'Do pierwotnego pola $P_1$ dodajemy $14$, aby zrównało się z nowym polem $P_2$.'
  - label: 'Krok 3 – Równanie na $x$'
    eq: 'x^2 + 6x + 9 = x^2 + 5x + 14'
    op: 'Odejmujemy $x^2$ od obu stron równania'
    why: 'Wyrazy $x^2$ po obu stronach są identyczne i całkowicie się redukują.'
  - eq: '6x + 9 = 5x + 14'
    op: 'Odejmujemy $5x$ oraz $9$ od obu stron'
    why: 'Przenosimy niewiadome na lewo, a liczby na prawo.'
  - eq: 'x = 5\ \text{cm}'
    op: 'Wyznaczamy drugi bok ($x + 5$) i sprawdzamy pola'
    why: 'Pytanie dotyczy obu boków pierwotnego prostokąta.'
  - label: 'Krok 4 – Drugi bok i sprawdzenie'
    eq: 'x + 5 = 10\ \text{cm}'
    note: 'Sprawdzenie: $5 \cdot 10 = 50\ \text{cm}^2$, po zmianie $8 \cdot 8 = 64\ \text{cm}^2$, a $64 - 50 = 14\ \text{cm}^2$.'
result: 'Pierwotny prostokąt ma boki długości **$5\ \text{cm}$** oraz **$10\ \text{cm}$**.'
```

```reveal
title: Zadanie 4 (E8) – Bilety normalne i ulgowe
prompt: 'Na wycieczkę klasową kupiono łącznie $24$ bilety: normalne po $35\text{ zł}$ oraz ulgowe po $20\text{ zł}$. Za wszystkie bilety zapłacono $570\text{ zł}$. Ile kupiono biletów normalnych, a ile ulgowych?'
hint: 'Jeśli biletów normalnych jest $x$, to ulgowych musi być $24 - x$.'
steps:
  - label: 'Krok 1 – Ułożenie równania na łączny koszt'
    text: 'Niech $x$ oznacza liczbę biletów normalnych. Wtedy biletów ulgowych jest $24 - x$.'
    eq: '35x + 20(24 - x) = 570'
    op: 'Wymnażamy nawias przez $20$'
    why: 'Obliczamy $20 \cdot 24 = 480$ oraz $20 \cdot (-x) = -20x$.'
  - eq: '35x + 480 - 20x = 570'
    op: 'Redukujemy wyrazy z $x$ ($35x - 20x = 15x$)'
    why: 'Porządkujemy lewą stronę równania.'
  - eq: '15x + 480 = 570'
    op: 'Odejmujemy $480$ od obu stron'
    why: 'Oddzielamy wyraz z niewiadomą od wyrazów wolnych.'
  - eq: '15x = 90'
    op: 'Dzielimy obie strony przez $15$'
    why: 'Wyznaczamy liczbę biletów normalnych.'
  - eq: 'x = 6'
    op: 'Obliczamy liczbę biletów ulgowych ($24 - x$)'
    why: 'Zadanie pyta o oba rodzaje biletów.'
  - label: 'Krok 2 – Liczba biletów ulgowych i sprawdzenie'
    eq: '24 - 6 = 18'
    note: 'Sprawdzenie kosztu: $6 \cdot 35 + 18 \cdot 20 = 210 + 360 = 570\ \text{zł}$.'
result: 'Kupiono **$6$ biletów normalnych** oraz **$18$ biletów ulgowych**.'
```

## Sprawdź się

```quiz
title: Powtórka E8 – algebra, wzory i równania
questions:
  - question: 'Po uproszczeniu wyrażenia $4a - (2a - 5b) - 3b$ otrzymamy:'
    options:
      - text: '$2a + 2b$'
        correct: true
      - text: '$2a - 8b$'
        feedback: 'Uwaga na minus przed nawiasem! Minus przed $-5b$ daje $+5b$, a $5b - 3b = 2b$.'
      - text: '$6a + 2b$'
        feedback: 'Sprawdź wyrazy z literą $a$: $4a - 2a = 2a$.'
      - text: '$2a - 2b$'
        feedback: 'Po opuszczeniu nawiasu mamy $+5b - 3b = +2b$.'
    explanation: |
      Opuszczamy nawias ze zmianą znaków każdego wyrazu w środku:

      $$
      4a - (2a - 5b) - 3b = 4a - 2a + 5b - 3b
      $$

      Redukujemy wyrazy podobne:

      $$
      2a + 2b
      $$
  - question: 'Które wyrażenie powstaje po wyłączeniu największego wspólnego czynnika przed nawias z sumy $12x^2 - 8x$?'
    options:
      - text: '$4x(3x - 2)$'
        correct: true
      - text: '$4x(3x - 8)$'
        feedback: 'Pomnóż na próbę: $4x \cdot 8 = 32x$, a nie $8x$! Drugi wyraz też dzielimy przez $4x$.'
      - text: '$2x(6x - 4)$'
        feedback: 'Równość jest prawdziwa, ale w nawiasie $6x - 4$ da się jeszcze wyłączyć $2$ – szukamy największego wspólnego czynnika!'
      - text: '$4(3x^2 - 2x)$'
        feedback: 'Oba wyrazy zawierają też wspólny czynnik $x$!'
    explanation: 'Największy wspólny dzielnik $12$ i $8$ to $4$, a oba wyrazy dzielą się przez $x$, więc wyłączamy $4x$: $4x(3x - 2)$.'
  - question: 'Iloczyn dwumianów $(3x - 2)(x + 5)$ po uproszczeniu jest równy:'
    options:
      - text: '$3x^2 + 13x - 10$'
        correct: true
      - text: '$3x^2 - 10$'
        feedback: 'Zabrakło dwóch środkowych iloczynów: $3x \cdot 5 = 15x$ oraz $-2 \cdot x = -2x$!'
      - text: '$3x^2 + 17x - 10$'
        feedback: 'Sprawdź znak drugiego wyrazu: $15x - 2x = 13x$, a nie $17x$.'
      - text: '$3x^2 - 13x - 10$'
        feedback: '$15x - 2x$ daje wynik dodatni: $+13x$.'
    explanation: |
      Mnożymy każdy wyraz pierwszego nawiasu przez każdy wyraz drugiego:

      $$
      (3x - 2)(x + 5) = 3x^2 + 15x - 2x - 10
      $$

      Redukujemy wyrazy podobne ($15x - 2x = 13x$):

      $$
      3x^2 + 13x - 10
      $$
  - question: 'Ze wzoru $T = 2m - 5n$ poprawnie wyznaczono zmienną $n$. Który wzór otrzymano?'
    options:
      - text: '$n = \frac{2m - T}{5}$'
        correct: true
      - text: '$n = \frac{T - 2m}{5}$'
        feedback: 'Uważaj na minus przed $5n$! Przenosząc $5n$ na lewą stronę, a $T$ na prawą, dostajemy $5n = 2m - T$.'
      - text: '$n = \frac{2m + T}{5}$'
        feedback: 'Przenosząc $T$ na drugą stronę, zmieniamy jego znak na przeciwny.'
      - text: '$n = 2m - T - 5$'
        feedback: 'Aby uwolnić $n$ z iloczynu $5n$, dzielimy przez $5$, a nie odejmujemy $5$.'
    explanation: |
      Dodajemy $5n$ do obu stron i odejmujemy $T$:

      $$
      5n = 2m - T
      $$

      Dzielimy obie strony przez $5$:

      $$
      n = \frac{2m - T}{5}
      $$
  - question: 'Rozwiązaniem równania $3(x - 2) = 5x + 4$ jest liczba:'
    options:
      - text: '$-5$'
        correct: true
      - text: '$5$'
        feedback: 'Sprawdź podstawiając $x = 5$: $L = 3 \cdot 3 = 9$, $P = 25 + 4 = 29 \neq 9$.'
      - text: '$-1$'
        feedback: 'Sprawdź podstawiając $x = -1$: $L = 3 \cdot (-3) = -9$, $P = -5 + 4 = -1 \neq -9$.'
      - text: '$-3$'
        feedback: 'Wymnóż nawias uważnie: dostaniesz $3x - 6 = 5x + 4$, czyli $-2x = 10$.'
    explanation: |
      Wymnażamy nawias po lewej stronie:

      $$
      3x - 6 = 5x + 4
      $$

      Przenosimy wyrazy z $x$ na prawo, a liczby na lewo:

      $$
      -10 = 2x
      $$

      Dzielimy obie strony przez $2$:

      $$
      x = -5
      $$

      Sprawdzenie: $L = 3 \cdot (-7) = -21$ oraz $P = 5 \cdot (-5) + 4 = -21$.
```

## Podsumowanie

- **Minus przed nawiasem** zmienia znak każdego wyrazu w środku; przy **mnożeniu dwumianów** zawsze powstają cztery iloczyny przed redukcją.
- **Wyłączanie przed nawias** można w sekundę sprawdzić w głowie przez ponowne wymnożenie.
- **Przekształcając wzory**, wykonuj działania odwrotne na obu stronach od zewnątrz do środka.
- W **równaniach z ułamkami** pomnóż każdy wyraz przez NWW mianowników i zachowaj nawiasy przy licznikach.
- Po rozwiązaniu **zadania tekstowego** zawsze wróć wzrokiem do pytania w treści i sprawdź wynik!
