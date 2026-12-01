---
title: "Powtórka przed egzaminem: algebra, wzory i równania"
requirements: ["kl7-8.IV.2", "kl7-8.IV.4", "kl7-8.VI.2", "kl7-8.VI.3", "kl7-8.VI.4", "kl7-8.VI.5"]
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
task: '\frac{2x - 1}{3} - \frac{x + 2}{2} = 1'
idea: 'Ułamki znikną, jeśli pomnożymy obie strony przez liczbę podzielną przez wszystkie mianowniki – najmniejsza taka to $\text{NWW}(3, 2) = 6$. Mnożenie obu stron przez tę samą liczbę (różną od zera) zachowuje równość, jak podwojenie odważników na obu szalkach wagi. Dalej rozwiązujemy zwykłe równanie liniowe.'
steps:
  - eq: '\frac{2x - 1}{3} - \frac{x + 2}{2} = 1'
    op: 'Mnożymy obie strony przez $6$ – każdy składnik, także $1$ po prawej'
    why: 'Mnożenie jest rozdzielne względem odejmowania, więc pomnożenie całej lewej strony to pomnożenie każdego ułamka. Prawą stronę też mnożymy przez $6$ – inaczej waga straciłaby równowagę.'
  - eq: '6 \cdot \frac{2x - 1}{3} - 6 \cdot \frac{x + 2}{2} = 6 \cdot 1'
    op: 'Skracamy: $6 : 3 = 2$, $6 : 2 = 3$ – liczniki zostają w nawiasach'
    why: 'Kreska ułamkowa działa jak nawias: dzieli cały licznik. Po skróceniu mnożymy więc cały licznik, a minus przed drugim ułamkiem odejmuje całe $3(x + 2)$, nie samo $3x$.'
  - eq: '2(2x - 1) - 3(x + 2) = 6'
    op: 'Opuszczamy nawiasy, uważając na minus przed trójką'
    why: '$-3$ mnoży każdy wyraz w nawiasie: $-3 \cdot x = -3x$ oraz $-3 \cdot 2 = -6$. Minus przed nawiasem zmienia znaki wszystkich wyrazów w środku.'
  - eq: '4x - 2 - 3x - 6 = 6'
    op: 'Redukujemy wyrazy podobne: $4x - 3x = x$, $-2 - 6 = -8$'
    why: 'Łączymy osobno wyrazy z $x$ i osobno same liczby – jak liczenie osobno jabłek i osobno gruszek.'
  - eq: 'x - 8 = 6'
    op: 'Dodajemy $8$ do obu stron'
    why: 'Dodanie $8$ znosi odejmowanie $8$ po lewej stronie, a robiąc to po obu stronach, zachowujemy równowagę.'
  - eq: 'x = 14'
  - label: 'Sprawdzenie'
    eq: 'L = \frac{2 \cdot 14 - 1}{3} - \frac{14 + 2}{2} = \frac{27}{3} - \frac{16}{2}'
    op: 'Dzielimy: $27 : 3 = 9$, $16 : 2 = 8$'
  - eq: 'L = 9 - 8 = 1 = P'
final: 'x = 14'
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
idea: 'Najpierw upraszczamy, potem podstawiamy liczbę – w krótkim wyrażeniu trudniej o pomyłkę w znakach.'
parts:
  - label: 'a) Najprostsza postać'
    task: '(2x - 3)(x + 4) - 2x(x - 1)'
    idea: 'Mnożenie jest rozdzielne względem dodawania, więc iloczyn dwóch nawiasów wymnażamy „każdy wyraz z każdym” (cztery iloczyny). Drugi iloczyn wymnażamy razem z minusem: $-2x$ mnoży oba wyrazy nawiasu. Na koniec redukujemy wyrazy podobne.'
    steps:
      - eq: '(2x - 3)(x + 4) - 2x(x - 1)'
        op: 'Wymnażamy pierwszy iloczyn – każdy wyraz z każdym'
        why: '$2x$ mnoży cały nawias $(x + 4)$, a potem $-3$ mnoży cały nawias. Stąd cztery iloczyny: $2x \cdot x = 2x^2$, $2x \cdot 4 = 8x$, $-3 \cdot x = -3x$, $-3 \cdot 4 = -12$.'
      - eq: '2x^2 + 8x - 3x - 12 - 2x(x - 1)'
        op: 'Redukujemy: $8x - 3x = 5x$'
      - eq: '2x^2 + 5x - 12 - 2x(x - 1)'
        op: 'Wymnażamy drugi iloczyn: $-2x$ razy każdy wyraz nawiasu'
        why: '$-2x \cdot x = -2x^2$ oraz $-2x \cdot (-1) = +2x$ – minus razy minus daje plus.'
      - eq: '2x^2 + 5x - 12 - 2x^2 + 2x'
        op: 'Redukujemy wyrazy podobne'
        why: '$2x^2$ i $-2x^2$ to wyrażenia przeciwne – razem dają $0$. Wyrazy z $x$: $5x + 2x = 7x$. Liczba $-12$ zostaje.'
      - eq: '7x - 12'
    final: '(2x - 3)(x + 4) - 2x(x - 1) = 7x - 12'
  - label: 'b) Wartość dla $x = -2$'
    task: '7x - 12 \text{ dla } x = -2'
    idea: 'Uproszczone wyrażenie jest równe początkowemu dla każdego $x$, więc podstawiamy do krótszego. Liczbę ujemną wstawiamy w nawiasie. Na koniec sprawdzamy w wyrażeniu początkowym.'
    steps:
      - eq: '7 \cdot (-2) - 12'
        op: 'Mnożymy: $7 \cdot (-2) = -14$'
        why: 'Iloczyn liczby dodatniej i ujemnej jest ujemny. Potem od $-14$ odejmujemy $12$ – na osi liczbowej idziemy jeszcze o $12$ w lewo.'
      - eq: '-14 - 12 = -26'
      - label: 'Sprawdzenie'
        eq: '(2 \cdot (-2) - 3)(-2 + 4) - 2 \cdot (-2) \cdot (-2 - 1)'
        op: 'Liczymy nawiasy: $2 \cdot (-2) - 3 = -7$, $-2 + 4 = 2$, $-2 - 1 = -3$'
      - eq: '(-7) \cdot 2 - (-4) \cdot (-3) = -14 - 12 = -26'
    final: '7 \cdot (-2) - 12 = -26'
result: 'Najprostsza postać wyrażenia to **$7x - 12$**, a jego wartość dla $x = -2$ wynosi **$-26$**.'
```

```reveal
title: Zadanie 2 (E8) – Równanie z ułamkami
prompt: 'Rozwiąż równanie: $\frac{x + 3}{4} - \frac{2x - 5}{6} = \frac{1}{2}$.'
hint: 'Pomnóż obie strony równania przez $\text{NWW}(4, 6, 2) = 12$ i nie zapomnij o nawiasach przy licznikach!'
idea: 'Jak we wzorcowym przykładzie: mnożymy obie strony przez $\text{NWW}(4, 6, 2) = 12$ – najmniejszą liczbę, przez którą dzielą się wszystkie mianowniki. Ułamki znikną, a liczniki zapisujemy w nawiasach.'
steps:
  - eq: '\frac{x + 3}{4} - \frac{2x - 5}{6} = \frac{1}{2}'
    op: 'Mnożymy obie strony – każdy składnik – przez $12$'
    why: 'Mnożenie obu stron przez tę samą liczbę zachowuje równość. $12$ dzieli się przez $4$, $6$ i $2$, więc każdy mianownik się skróci.'
  - eq: '12 \cdot \frac{x + 3}{4} - 12 \cdot \frac{2x - 5}{6} = 12 \cdot \frac{1}{2}'
    op: 'Skracamy: $12 : 4 = 3$, $12 : 6 = 2$, $12 : 2 = 6$'
    why: 'Kreska ułamkowa dzieli cały licznik, więc liczniki zostają w nawiasach. Bez nawiasu minus przed drugim ułamkiem odjąłby tylko $4x$, a $-5$ zostałoby z błędnym znakiem.'
  - eq: '3(x + 3) - 2(2x - 5) = 6'
    op: 'Opuszczamy nawiasy, uważając na minus przed dwójką'
    why: '$-2$ mnoży każdy wyraz nawiasu: $-2 \cdot 2x = -4x$ oraz $-2 \cdot (-5) = +10$ – minus razy minus daje plus.'
  - eq: '3x + 9 - 4x + 10 = 6'
    op: 'Redukujemy wyrazy podobne: $3x - 4x = -x$, $9 + 10 = 19$'
  - eq: '-x + 19 = 6'
    op: 'Odejmujemy $19$ od obu stron'
    why: 'Zdejmujemy po $19$ z obu stron, żeby po lewej został sam wyraz z niewiadomą. Po prawej $6 - 19 = -13$.'
  - eq: '-x = -13'
    op: 'Mnożymy obie strony przez $-1$'
    why: '$-x$ to liczba przeciwna do $x$. Mnożenie obu stron przez $-1$ zamienia obie strony na liczby przeciwne: skoro przeciwna do $x$ jest $-13$, to $x = 13$.'
  - eq: 'x = 13'
  - label: 'Sprawdzenie'
    eq: 'L = \frac{13 + 3}{4} - \frac{2 \cdot 13 - 5}{6} = \frac{16}{4} - \frac{21}{6}'
    op: 'Dzielimy: $16 : 4 = 4$, $21 : 6 = 3{,}5$'
  - eq: 'L = 4 - 3{,}5 = 0{,}5 = P'
final: 'x = 13'
result: 'Rozwiązaniem równania jest **$x = 13$**.'
```

```reveal
title: Zadanie 3 (E8) – Zadanie tekstowe z geometrią
prompt: 'Jeden bok prostokąta jest o $5\text{ cm}$ dłuższy od drugiego. Gdyby krótszy bok zwiększyć o $3\text{ cm}$, a dłuższy zmniejszyć o $2\text{ cm}$, to pole prostokąta zwiększyłoby się o $14\text{ cm}^2$. Oblicz długości boków pierwotnego prostokąta.'
hint: 'Oznacz krótszy bok przez $x$, wtedy dłuższy ma $x + 5$. Zapisz pole przed zmianą i po zmianie – kwadraty $x^2$ pięknie się zredukują!'
idea: 'Oznaczamy krótszy bok przez $x$ ($x > 0$) – wtedy dłuższy to $x + 5$. Pole prostokąta to iloczyn boków. Zdanie „pole zwiększyłoby się o $14\text{ cm}^2$” tłumaczymy na równanie: nowe pole $=$ stare pole $+ 14$.'
steps:
  - eq: '(x + 3)(x + 5 - 2) = x(x + 5) + 14'
    op: 'Upraszczamy drugi nawias: $x + 5 - 2 = x + 3$'
    why: 'Po lewej nowe pole: krótszy bok wydłużony o $3$ razy dłuższy skrócony o $2$. Po skróceniu dłuższy bok ma $x + 3$ – tyle samo co nowy krótszy, więc powstaje kwadrat.'
  - eq: '(x + 3)(x + 3) = x(x + 5) + 14'
    op: 'Wymnażamy nawiasy po obu stronach'
    why: 'Każdy wyraz z każdym: $(x + 3)(x + 3) = x^2 + 3x + 3x + 9 = x^2 + 6x + 9$ (nowe pole), a $x(x + 5) = x^2 + 5x$ (stare pole).'
  - eq: 'x^2 + 6x + 9 = x^2 + 5x + 14'
    op: 'Odejmujemy $x^2$ od obu stron'
    why: 'Po obu stronach jest tyle samo $x^2$ – zdejmujemy je z obu szalek i zostaje zwykłe równanie liniowe.'
  - eq: '6x + 9 = 5x + 14'
    op: 'Odejmujemy $5x$ od obu stron'
    why: 'Zbieramy niewiadome po jednej stronie: $6x - 5x = x$.'
  - eq: 'x + 9 = 14'
    op: 'Odejmujemy $9$ od obu stron'
  - eq: 'x = 5\ \text{cm}'
    op: 'Dłuższy bok to $x + 5$'
    why: 'Zadanie pyta o oba boki, a $x$ to tylko krótszy z nich.'
  - eq: 'x + 5 = 10\ \text{cm}'
    note: 'Sprawdzenie: $5 \cdot 10 = 50\ \text{cm}^2$, po zmianie $8 \cdot 8 = 64\ \text{cm}^2$, a $64 - 50 = 14\ \text{cm}^2$.'
final: 'x = 5\ \text{cm}, \quad x + 5 = 10\ \text{cm}'
result: 'Pierwotny prostokąt ma boki długości **$5\ \text{cm}$** oraz **$10\ \text{cm}$**.'
```

```reveal
title: Zadanie 4 (E8) – Bilety normalne i ulgowe
prompt: 'Na wycieczkę klasową kupiono łącznie $24$ bilety: normalne po $35\text{ zł}$ oraz ulgowe po $20\text{ zł}$. Za wszystkie bilety zapłacono $570\text{ zł}$. Ile kupiono biletów normalnych, a ile ulgowych?'
hint: 'Jeśli biletów normalnych jest $x$, to ulgowych musi być $24 - x$.'
idea: 'Oznaczamy liczbę biletów normalnych przez $x$; wszystkich jest $24$, więc ulgowych jest $24 - x$. Koszt to cena razy liczba biletów, a suma kosztów obu rodzajów to $570\text{ zł}$ – stąd równanie.'
steps:
  - eq: '35x + 20(24 - x) = 570'
    op: 'Wymnażamy nawias przez $20$'
    why: '$20$ mnoży każdy wyraz w nawiasie (rozdzielność mnożenia): $20 \cdot 24 = 480$ oraz $20 \cdot (-x) = -20x$.'
  - eq: '35x + 480 - 20x = 570'
    op: 'Redukujemy wyrazy z $x$: $35x - 20x = 15x$'
  - eq: '15x + 480 = 570'
    op: 'Odejmujemy $480$ od obu stron'
    why: 'Sens: $480\text{ zł}$ kosztowałyby same bilety ulgowe ($24 \cdot 20$), a każdy normalny jest o $15\text{ zł}$ droższy. Po odjęciu $480$ od obu stron zostaje sama dopłata za bilety normalne.'
  - eq: '15x = 90'
    op: 'Dzielimy obie strony przez $15$'
    why: 'Każdy bilet normalny dokłada $15\text{ zł}$, a razem dołożyły $90\text{ zł}$ – było ich więc $90 : 15$.'
  - eq: 'x = 6'
    op: 'Liczymy bilety ulgowe: $24 - x$'
    why: 'Zadanie pyta o oba rodzaje biletów, a $x$ to tylko bilety normalne.'
  - eq: '24 - 6 = 18'
    note: 'Sprawdzenie kosztu: $6 \cdot 35 + 18 \cdot 20 = 210 + 360 = 570\ \text{zł}$.'
final: 'x = 6, \quad 24 - x = 18'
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
