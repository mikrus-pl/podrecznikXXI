---
title: 'Dzielenie z resztą liczb całkowitych: jak reszty dają supermoc w dowodach podzielności?'
requirements: ["I.2", "I.2.b"]
minutes: 45
status: szkic
goals:
  - zapiszesz dowolną liczbę całkowitą (dodatnią, zero oraz ujemną) w postaci iloczynu dzielnika z ilorazem całkowitym powiększonego o jednoznaczną resztę,
  - zastosujesz zasady dodawania, odejmowania, mnożenia i potęgowania reszt do wyznaczania reszt z dzielenia dużych wyrażeń liczbowych,
  - podzielisz zbiór liczb całkowitych na skończoną liczbę klas reszt, aby przeprowadzić kompletny dowód podzielności dla wszystkich liczb całkowitych,
  - uzasadnisz krok po kroku, dlaczego każdy etap dowodu podzielności jest poprawny i wyczerpuje wszystkie przypadki.
keywords: [dzielenie z resztą, iloraz całkowity, reszta z dzielenia, liczby całkowite ujemne, podzielność, klasy reszt, przystawanie modulo, dowód podzielności]
---

## Zegar, kalendarz i ukryty porządek w liczbach całkowitych

Załóżmy, że dzisiaj jest środa. Jaki dzień tygodnia wypadnie dokładnie za $100$ dni? Nikt nie odlicza stu kolejnych dni palcem na kalendarzu. Zamiast tego dzielimy liczbę $100$ przez liczbę dni w tygodniu, czyli przez $7$:

$$
100 = 14 \cdot 7 + 2
$$

Taka sama zasada działa na tarczy zegara, przy sprawdzaniu **cyfr kontrolnych** (dodatkowej cyfry w numerze PESEL lub numerze konta bankowego, obliczanej z reszty z dzielenia w celu wykrywania pomyłek przy wpisywaniu) oraz w szyfrowaniu danych. W każdej z tych sytuacji pełne cykle wracają na początek, a o wyniku decyduje wyłącznie reszta.

```scene
model: matematyka/kolo-tygodnia
title: Sto dni na kole tygodnia
caption: 'Kropka okrąża tarczę dni tygodnia: każde pełne okrążenie (7 dni) wraca na środę. Suwakiem zmienisz liczbę dni, kliknięciem w tarczę – dzień startu.'
height: 420
params: { cykl: tydzien, start: 2, dni: 100, etap: 2 }
controls:
  - { id: dni, label: Liczba dni, type: slider, min: 0, max: 100, step: 1, value: 100 }
steps:
  - title: Dziś środa
    text: 'Start na **środzie**. Pytamy o dzień tygodnia za $100$ dni.'
    focus: start
    state: { start: 2, dni: 100, etap: 0 }
  - title: Czternaście okrążeń
    text: '$14$ pełnych tygodni to $14 \cdot 7 = 98$ dni. Każde okrążenie kończy się znowu na środzie – pełne tygodnie niczego nie zmieniają.'
    focus: tygodnie
    state: { start: 2, dni: 100, etap: 1 }
  - title: Decyduje reszta
    text: 'Zostają $2$ dni: czwartek, **piątek**. Zapis $100 = 14 \cdot 7 + 2$ mówi wszystko: iloraz $14$ to okrążenia, reszta $2$ to dni ponad nie.'
    focus: reszta
    state: { start: 2, dni: 100, etap: 2 }
  - title: Twoja kolej
    text: 'Przesuń suwak. Za $98$ dni wypada środa (reszta $0$), za $99$ – czwartek (reszta $1$). Reszta z dzielenia przez $7$ zawsze należy do zbioru $\{0, 1, \dots, 6\}$.'
    state: { start: 2, dni: 98, etap: 2 }
parts:
  - id: tarcza
    name: Koło tygodnia
    text: 'Siedem dni ułożonych w koło – po niedzieli znowu jest poniedziałek.'
  - id: start
    name: Dzień startu
    text: 'Środa – od niej liczymy.'
  - id: tygodnie
    name: Pełne tygodnie
    text: 'Każde pełne okrążenie to $7$ dni i powrót na ten sam dzień. Ich liczba to iloraz.'
  - id: reszta
    name: Reszta
    text: 'Dni ponad pełne tygodnie – o wyniku decyduje tylko ona.'
  - id: wynik
    name: Wynik
    text: 'Dzień, na którym kończy się droga.'
```

Czternaście pełnych tygodni prowadzi z powrotem do środy, więc o dniu tygodnia decyduje wyłącznie **reszta $2$**. Dwa dni po środzie wypada piątek.

W szkole podstawowej dzielenie z resztą służyło głównie do zapisu dzielenia liczb dodatnich. W liceum to samo narzędzie rozwiązuje trudniejszy problem: pozwala dowodzić twierdzenia dla **wszystkich** liczb całkowitych naraz.

Jeśli masz udowodnić, że dla każdej liczby całkowitej $n$ wyrażenie $n(n^2 + 2)$ dzieli się przez $3$, sprawdzanie kolejnych przykładów nigdy się nie skończy. Dzielenie z resztą przez $3$ porządkuje cały nieskończony zbiór liczb całkowitych $\mathbb{Z}$ w zaledwie **trzy** grupy (według reszty $0$, $1$ lub $2$). Wystarczy zbadać trzy wzory ogólne, aby dowód objął wszystkie liczby całkowite bez wyjątku.

```recap
title: Zanim zaczniesz – przypomnij sobie narzędzia z podstawy
prompt: Dzisiaj rozbijesz dowolną liczbę całkowitą na skończoną liczbę przypadków, rozwiniesz wyrażenia wzorami skróconego mnożenia i wyłączysz dzielnik przed nawias. Jeśli potrzebujesz odświeżyć te umiejętności, otwórz wybraną zakładkę.
tabs:
  - label: Wyłączanie przed nawias
    text: 'Liczba całkowita $A$ jest podzielna przez dodatnią liczbę całkowitą $d$ dokładnie wtedy, gdy można zapisać $A = d \cdot m$ dla pewnej liczby całkowitej $m \in \mathbb{Z}$. Kluczową techniką w dowodach jest wyłączanie wspólnego czynnika $d$ przed nawias, np. $6k^2 + 12k = 6(k^2 + 2k)$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-1
    linkLabel: Wróć do wyrażeń algebraicznych (klasa I)
  - label: Wzory skróconego mnożenia
    text: 'Podczas badania potęg liczb zapisanych w postaci $dq + r$ korzystamy ze wzorów $(a + b)^2 = a^2 + 2ab + b^2$, $(a - b)^2 = a^2 - 2ab + b^2$ oraz $a^2 - b^2 = (a - b)(a + b)$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Wróć do wzorów skróconego mnożenia (klasa I)
  - label: Jak budować dowód?
    text: 'Nawet sto przykładów liczbowych nie dowodzi twierdzenia dla wszystkich liczb całkowitych. Dowód wymaga zapisu ogólnego z literą oznaczającą dowolną liczbę całkowitą oraz wskazania, dlaczego otrzymany czynnik jest liczbą całkowitą.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/jak-pisac-uzasadnienia-i-dowody
    linkLabel: Wróć do lekcji o uzasadnieniach i dowodach
```

## Twierdzenie o dzieleniu z resztą i pułapka liczb ujemnych

Sprawdźmy najpierw trzy konkretne przykłady dzielenia przez liczbę $5$:

- Dla liczby dodatniej $23$ największą wielokrotnością piątki nieprzekraczającą $23$ jest $20$, czyli $4 \cdot 5$. Zostaje reszta $3$, więc $23 = 4 \cdot 5 + 3$.
- Dla liczby $0$ wielokrotnością nieprzekraczającą zera jest samo $0$, czyli $0 \cdot 5$. Zostaje reszta $0$, więc $0 = 0 \cdot 5 + 0$.
- A jaka jest reszta z dzielenia liczby **ujemnej** $-17$ przez $5$?

Zanim przeczytasz odpowiedź, zobacz wszystkie trzy przykłady na zegarze reszt.

```scene
model: matematyka/reszty-zegar-modularny
title: Zegar reszt – dzielenie z resztą liczb całkowitych
caption: 'Oś liczbowa jest nawinięta na zegar o $d$ godzinach: jeden obrót to $d$ jednostek. Pełne obroty to iloraz $q$, godzina, na której staje wskazówka, to reszta $r$. Liczbę $a$ zmieniasz suwakiem albo przyciskami $-1$ i $+1$ przy osi.'
height: 460
params: { tryb: dzielenie, d: 5, a: 23, pulapka: false }
controls:
  - { id: a, label: 'Liczba a', type: slider, min: -60, max: 60, step: 1, value: 23 }
  - id: d
    label: 'Dzielnik d'
    type: choice
    value: 5
    options: [{ value: 3, label: '3' }, { value: 4, label: '4' }, { value: 5, label: '5' }, { value: 7, label: '7' }, { value: 8, label: '8' }]
  - { id: pulapka, label: 'Pokaż pułapkę (ujemną „resztę”)', type: toggle, value: false }
steps:
  - title: Zegar o pięciu godzinach
    text: 'Liczba $23$ to $4$ pełne obroty ($20$) i jeszcze $3$ kroki. Wskazówka staje na godzinie $3$: $23 = 5 \cdot 4 + 3$.'
    state: { d: 5, a: 23, pulapka: false }
  - title: Zero
    text: 'Dla $a = 0$ wskazówka się nie rusza: $0 = 5 \cdot 0 + 0$. Reszta $0$ oznacza, że liczba dzieli się przez $5$.'
    state: { d: 5, a: 0, pulapka: false }
  - title: Liczba ujemna – pułapka
    text: 'Przystanek $-15$ leży na **prawo** od $-17$. Krok z $-15$ do $-17$ wynosi $-2$: równość $-17 = 5 \cdot (-3) + (-2)$ jest prawdziwa, ale zegar nie ma godziny $-2$.'
    focus: pulapka
    state: { d: 5, a: -17, pulapka: true }
  - title: Przystanek na lewo
    text: 'Cofamy się do przystanku $-20 = 5 \cdot (-4)$, mniejszego od $-17$, i robimy krok $3$ w prawo. Wskazówka obróciła się $4$ razy wstecz i stanęła na godzinie $3$: $q = -4$, $r = 3$.'
    state: { d: 5, a: -17, pulapka: false }
  - title: Dzielnik 7
    text: 'Dla $-53$ i $d = 7$ przystanki obok to $-56$ i $-49$. Bierzemy mniejszy: $-53 = 7 \cdot (-8) + 3$.'
    state: { d: 7, a: -53, pulapka: false }
  - title: Twoja kolej
    text: 'Zmieniaj $a$ i $d$. Wskazówka zawsze staje na jednej z godzin $0, 1, \dots, d - 1$ – dlatego reszta spełnia $0 \le r < d$, także dla ujemnego $a$.'
    state: { d: 5, a: -8, pulapka: false }
parts:
  - id: zegar
    name: Zegar reszt
    text: 'Godziny $0, 1, \dots, d - 1$ – wszystkie możliwe reszty z dzielenia przez $d$. Łuk w akcencie to krok $r$ od godziny $0$.'
  - id: wskazowka
    name: Wskazówka
    text: 'Obraca się razem z liczbą $a$ na osi: $d$ jednostek na osi to jeden pełny obrót.'
  - id: os
    name: Oś z przystankami
    text: 'Duże kreski to wielokrotności $d$ – przystanki.'
  - id: przystanek
    name: Przystanek d · q
    text: 'Największa wielokrotność $d$, która nie przekracza $a$.'
  - id: reszta
    name: Reszta r
    text: 'Krok w prawo od przystanku do $a$ – zawsze od $0$ do $d - 1$.'
  - id: pulapka
    name: Pułapka
    text: 'Przystanek na prawo od $a$ daje ujemny krok – to nie jest reszta.'
  - id: wzor
    name: Zapis a = d · q + r
    text: 'Dzielenie z resztą jedną równością i warunek $0 \le r < d$.'
  - id: przyciski
    name: Przyciski −1 i +1
    text: 'Przesuwają liczbę $a$ o jeden – obserwuj, jak wskazówka przeskakuje o godzinę.'
```

Tu kryje się najczęstsza pułapka. Intuicja podpowiada równość $-17 = (-3) \cdot 5 + (-2)$. Równość ta jest arytmetycznie prawdziwa, ale **nie jest** dzieleniem z resztą, ponieważ liczba $-2$ jest ujemna.

Wyobraź sobie oś liczbową, na której wielokrotności piątki wyznaczają równe odstępy: $\dots, -25, -20, -15, -10, \dots$. Aby wyznaczyć resztę z dzielenia dowolnej liczby całkowitej $a$ przez $5$, zawsze cofasz się w lewo do najbliższej wielokrotności **mniejszej lub równej** $a$.

Następnie sprawdzasz, ile jednostek w prawo brakuje do liczby $a$ (ten krok jest zawsze nieujemny i mniejszy niż $5$). Dla liczby $-17$ wielokrotność $-15$ leży na prawo, więc szukamy w lewo i trafiamy na $-20 = (-4) \cdot 5$. Stąd do $-17$ brakuje dokładnie $3$ jednostek w prawo:

$$
-17 = (-4) \cdot 5 + 3
$$

**Iloraz całkowity** (liczba pełnych piątek) wynosi więc $q = -4$, a **reszta z dzielenia** liczby $-17$ przez $5$ wynosi $r = 3$.

```callout
kind: definicja
title: Twierdzenie o dzieleniu z resztą w zbiorze liczb całkowitych
text: |
  Dla każdej liczby całkowitej $a \in \mathbb{Z}$ (zwanej **dzielną** – liczbą, którą dzielimy) oraz każdej dodatniej liczby całkowitej $d \in \mathbb{Z}_+$ (zwanej **dzielnikiem** – liczbą, przez którą dzielimy) istnieje **dokładnie jedna** para liczb całkowitych $q, r \in \mathbb{Z}$ taka, że:

  $$
  a = d \cdot q + r \qquad \text{oraz} \qquad 0 \le r < d
  $$

  Liczbę $q$ nazywamy **ilorazem całkowitym**, a liczbę $r$ – **resztą z dzielenia** liczby $a$ przez liczbę $d$. Mówimy, że liczba $a$ jest **podzielna** przez $d$ (zapisujemy $d \mid a$) wtedy i tylko wtedy, gdy reszta $r$ wynosi $0$.
```

Warunek $0 \le r < d$ jest niezbędny, aby para $(q, r)$ była **jednoznaczna**. Bez niego liczbę $23$ można byłoby zapisać jako $4 \cdot 5 + 3$, jako $3 \cdot 5 + 8$ albo jako $5 \cdot 5 + (-2)$. Ograniczenie reszty do zbioru $\{0, 1, \dots, d - 1\}$ sprawia, że każda liczba całkowita dostaje dokładnie jedną resztę.

```callout
kind: uwaga
title: Matematyka a operator modulo w językach programowania
text: '**Operator modulo** (zapisywany zwykle jako `%`) to symbol używany w językach programowania do obliczania reszty z dzielenia. W C++, Javie i JavaScripcie zapis `-17 % 5` zwraca `-2`, ponieważ przyjmuje znak dzielnej. W Pythonie `-17 % 5` zwraca `3`, zgodnie z matematyczną definicją, w której reszta zawsze spełnia $0 \le r < d$.'
```

Prześledź krok po kroku wyznaczanie ilorazu całkowitego i reszty dla ujemnej dzielnej $-53$ oraz dzielnika $7$.

```derivation
title: Dzielenie z resztą liczby ujemnej
task: '-53 = 7 \cdot q + r, \quad 0 \le r < 7'
idea: 'Wielokrotności siódemki to przystanki na osi liczbowej. Od $-53$ cofamy się w lewo do najbliższego przystanku mniejszego lub równego $-53$ – to $7q$. Reszta to nieujemny krok w prawo od tego przystanku, krótszy niż $7$.'
steps:
  - text: 'Dwie kolejne wielokrotności liczby $7$ otaczające $-53$:'
    eq: '-56 < -53 < -49'
    op: 'Bierzemy przystanek z lewej, czyli $-56$'
    why: 'Reszta ma być nieujemna, więc przystanek musi leżeć na lewo od $-53$. Prawy przystanek $-49$ dałby różnicę $-53 - (-49) = -4$ – ujemną, a więc niebędącą resztą.'
  - eq: '-56 = 7 \cdot (-8)'
    op: 'Stąd $q = -8$; resztę liczymy ze wzoru $r = -53 - 7q$'
    why: 'Od obu stron równości $-53 = 7q + r$ odejmujemy $7q$ i zostaje $r = -53 - 7q$ – odległość od przystanku do liczby $-53$.'
  - eq: 'r = -53 - (-56)'
    op: 'Odjęcie liczby ujemnej zamieniamy na dodanie liczby przeciwnej'
    why: 'Odjąć $-56$ to tyle, co dodać $56$ – minus razy minus daje plus.'
  - eq: 'r = -53 + 56 = 3'
    op: 'Zapisujemy dzielenie z resztą i sprawdzamy warunek $0 \le r < 7$'
final: '-53 = 7 \cdot (-8) + 3 \quad \text{oraz} \quad 0 \le 3 < 7'
result: 'Iloraz całkowity z dzielenia liczby $-53$ przez $7$ wynosi $q = -8$, a reszta wynosi $r = 3$.'
```

## Arytmetyka reszt: dlaczego wystarczy liczyć na samych resztach?

```scene
model: matematyka/reszty-zegar-modularny
title: Liczenie na zegarze reszt
caption: 'Dwie liczby i ich godziny na zegarze modulo $d$. Dodawanie to kroki naprzód, mnożenie – skoki po kilka godzin od zera. Wynik na samych resztach trafia w tę samą godzinę co wynik na liczbach.'
height: 460
params: { tryb: dzialania, d: 5, a: 17, b: 24, dzialanie: '+', etap: 2 }
controls:
  - { id: a, label: 'Liczba a', type: slider, min: 0, max: 60, step: 1, value: 17 }
  - { id: b, label: 'Liczba b', type: slider, min: 0, max: 60, step: 1, value: 24 }
  - id: dzialanie
    label: Działanie
    type: choice
    value: '+'
    options: [{ value: '+', label: 'a + b' }, { value: '−', label: 'a − b' }, { value: '·', label: 'a · b' }, { value: '≡', label: 'a ≡ b?' }]
  - id: d
    label: 'Dzielnik d'
    type: choice
    value: 5
    options: [{ value: 3, label: '3' }, { value: 4, label: '4' }, { value: 5, label: '5' }, { value: 7, label: '7' }, { value: 8, label: '8' }]
steps:
  - title: Godzina liczby 17
    text: '$17 = 5 \cdot 3 + 2$: trzy pełne obroty i wskazówka na godzinie $2$.'
    focus: liczba-a
    state: { d: 5, a: 17, b: 24, dzialanie: '+', etap: 0 }
  - title: Godzina liczby 24
    text: '$24 = 5 \cdot 4 + 4$: godzina $4$.'
    focus: liczba-b
    state: { d: 5, a: 17, b: 24, dzialanie: '+', etap: 1 }
  - title: Suma – kroki naprzód
    text: 'Od godziny $2$ robimy $4$ kroki naprzód i lądujemy na godzinie $1$. Tyle samo daje suma liczb: $41 = 5 \cdot 8 + 1$. Pełne obroty z $17$ i $24$ niczego nie zmieniają.'
    state: { d: 5, a: 17, b: 24, dzialanie: '+', etap: 2 }
  - title: Iloczyn – skoki po 2
    text: '$2 \cdot 4$ to cztery skoki po $2$ godziny od zera: $2, 4, 1, 3$. Iloczyn liczb $408 = 5 \cdot 81 + 3$ też ląduje na godzinie $3$.'
    state: { d: 5, a: 17, b: 24, dzialanie: '·', etap: 2 }
  - title: Ta sama godzina
    text: '$17$ i $2$ stoją na tej samej godzinie, bo ich różnica $15$ to trzy pełne obroty. Zapisujemy $17 \equiv 2 \pmod{5}$.'
    state: { d: 5, a: 17, b: 2, dzialanie: '≡', etap: 2 }
  - title: Twoja kolej
    text: 'Wybierz liczby i działanie. Zanim spojrzysz na wynik, policz go na samych resztach w pamięci.'
    state: { d: 5, a: 23, b: 14, dzialanie: '−', etap: 2 }
parts:
  - id: zegar
    name: Zegar modulo d
    text: 'Godziny to możliwe reszty z dzielenia przez $d$.'
  - id: liczba-a
    name: Liczba a
    text: 'Wskazówka liczby $a$ stoi na godzinie równej jej reszcie.'
  - id: liczba-b
    name: Liczba b
    text: 'Druga liczba i jej godzina.'
  - id: wynik
    name: Wynik na resztach
    text: 'Kroki albo skoki po tarczy – działanie wykonane na samych resztach.'
  - id: wzor
    name: Rachunek
    text: 'Ten sam wynik policzony na liczbach i na resztach.'
```

Sprawdźmy dwie konkretne liczby przy dzieleniu przez $5$: liczbę $a = 17$ (daje resztę $2$, bo $17 = 3 \cdot 5 + 2$) oraz liczbę $b = 24$ (daje resztę $4$, bo $24 = 4 \cdot 5 + 4$).

Policzmy bezpośrednio sumę i iloczyn liczb $17$ i $24$:

- Suma wynosi $17 + 24 = 41$. Ponieważ $41 = 8 \cdot 5 + 1$, suma daje resztę **$1$**.
- Iloczyn wynosi $17 \cdot 24 = 408$. Ponieważ $408 = 81 \cdot 5 + 3$, iloczyn daje resztę **$3$**.

Teraz wykonajmy te same działania na samych resztach $2$ i $4$:

- Suma reszt wynosi $2 + 4 = 6$, a liczba $6$ przy dzieleniu przez $5$ daje resztę **$1$** – dokładnie jak $41$.
- Iloczyn reszt wynosi $2 \cdot 4 = 8$, a liczba $8$ przy dzieleniu przez $5$ daje resztę **$3$** – dokładnie jak $408$.

Udowodnijmy tę własność w pełnej ogólności dla dowolnego dodatniego dzielnika $d$.

```derivation
title: Dowód zasad dodawania i mnożenia reszt
intro: 'Niech $d \in \mathbb{Z}_+$ będzie ustalonym dzielnikiem, a $a, b \in \mathbb{Z}$ liczbami dającymi przy dzieleniu przez $d$ odpowiednio reszty $r_1$ oraz $r_2$. Istnieją więc liczby całkowite $q_1, q_2$, dla których $a = d q_1 + r_1$ i $b = d q_2 + r_2$, gdzie $0 \le r_1 < d$ i $0 \le r_2 < d$.'
idea: 'Każdą liczbę rozbijamy na pełne wielokrotności $d$ i resztę. Wielokrotności $d$ nie zmieniają reszty z dzielenia przez $d$. Pokażemy, że po dodaniu i pomnożeniu wszystko, co zawiera $q_1$ lub $q_2$, jest podzielne przez $d$ – o reszcie decydują same $r_1$ i $r_2$.'
parts:
  - label: 'Suma'
    task: 'a + b = (d q_1 + r_1) + (d q_2 + r_2)'
    steps:
      - eq: 'a + b = (d q_1 + r_1) + (d q_2 + r_2)'
        op: 'Zbieramy razem wyrazy z $d$ i wyłączamy $d$ przed nawias'
        why: 'Składniki sumy wolno przestawiać, więc łączymy $dq_1$ z $dq_2$, a $r_1$ z $r_2$. Z rozdzielności mnożenia $dq_1 + dq_2 = d(q_1 + q_2)$.'
      - eq: 'a + b = d(q_1 + q_2) + (r_1 + r_2)'
        op: 'Dzielimy $r_1 + r_2$ z resztą przez $d$: $r_1 + r_2 = d q_3 + r$, gdzie $0 \le r < d$'
        why: 'Suma reszt może przekroczyć $d$ (np. $2 + 4 = 6$ przy $d = 5$), więc i z niej wydzielamy pełne wielokrotności $d$.'
      - eq: 'a + b = d(q_1 + q_2) + d q_3 + r'
        op: 'Wyłączamy $d$ przed nawias'
        why: 'Liczba $q_1 + q_2 + q_3$ jest całkowita, a $0 \le r < d$ – to postać z twierdzenia o dzieleniu z resztą. Ponieważ reszta jest jednoznaczna, reszta z $a + b$ jest równa reszcie $r$ z $r_1 + r_2$.'
    final: 'a + b = d(q_1 + q_2 + q_3) + r'
  - label: 'Iloczyn'
    task: 'a \cdot b = (d q_1 + r_1)(d q_2 + r_2)'
    steps:
      - eq: 'a \cdot b = (d q_1 + r_1)(d q_2 + r_2)'
        op: 'Mnożymy każdy wyraz przez każdy'
        why: 'Rozdzielność mnożenia: $(x + y)(z + t) = xz + xt + yz + yt$. Powstają cztery składniki, z których trzy zawierają czynnik $d$.'
      - eq: 'a \cdot b = d^2 q_1 q_2 + d q_1 r_2 + d q_2 r_1 + r_1 r_2'
        op: 'Z trzech pierwszych składników wyłączamy $d$ przed nawias'
        why: 'W nawiasie zostaje liczba całkowita. Te trzy składniki są podzielne przez $d$, więc nie wpływają na resztę.'
      - eq: 'a \cdot b = d(d q_1 q_2 + q_1 r_2 + q_2 r_1) + r_1 r_2'
        op: 'Dzielimy $r_1 r_2$ z resztą przez $d$: $r_1 r_2 = d q_3 + r$, gdzie $0 \le r < d$'
        why: 'Iloczyn reszt może przekroczyć $d$ (np. $2 \cdot 4 = 8$ przy $d = 5$). Po wydzieleniu wielokrotności $d$ i wyłączeniu $d$ przed nawias resztą z $a \cdot b$ okazuje się reszta $r$ z iloczynu $r_1 r_2$.'
    final: 'a \cdot b = d(d q_1 q_2 + q_1 r_2 + q_2 r_1 + q_3) + r'
result: 'Przy dzieleniu przez $d$ suma $a + b$ ma taką samą resztę jak suma reszt $r_1 + r_2$, a iloczyn $a \cdot b$ ma taką samą resztę jak iloczyn reszt $r_1 \cdot r_2$. Analogicznie działa odejmowanie ($r_1 - r_2$) oraz wielokrotne mnożenie, czyli potęgowanie o wykładniku naturalnym dodatnim ($a^n$ dla $n \ge 1$ daje tę samą resztę co $r_1^n$).'
```

Taki sposób liczenia na samych resztach (jak na tarczy zegara o $d$ godzinach) nazywamy **arytmetyką modularną** lub **arytmetyką zegarową**. Na początku XIX wieku matematyk Carl Friedrich Gauss wprowadził dla niej zwięzły zapis zwany **przystawaniem modulo $d$** lub **kongruencją**:

$$
a \equiv b \pmod{d}
$$

Czytamy to zdanie: „liczba $a$ przystaje do liczby $b$ modulo $d$”. Kongruencja **nie oznacza**, że liczby $a$ i $b$ są sobie równe – oznacza wyłącznie, że dają **tę samą resztę** przy dzieleniu przez $d$. Równoważnie: ich różnica $a - b$ jest **podzielna przez $d$** (na przykład $17 \equiv 2 \pmod{5}$, ponieważ $17 - 2 = 15$ dzieli się przez $5$).

```callout
kind: zapamietaj
title: Działania na resztach w skrócie
text: |
  Jeśli $a \equiv r_1 \pmod{d}$ oraz $b \equiv r_2 \pmod{d}$, to:
  - $a + b \equiv r_1 + r_2 \pmod{d}$,
  - $a - b \equiv r_1 - r_2 \pmod{d}$ (ewentualny ujemny wynik sprowadź do właściwej reszty ze zbioru $\{0, 1, \dots, d - 1\}$),
  - $a \cdot b \equiv r_1 \cdot r_2 \pmod{d}$,
  - $a^n \equiv r_1^n \pmod{d}$ dla każdej liczby naturalnej dodatniej $n$.

  **Uwaga:** zasada ta **nie działa automatycznie przy dzieleniu**! Na przykład $12 \equiv 6 \pmod{6}$, ale po podzieleniu obu stron przez $2$ liczby $6$ i $3$ dają już różne reszty z dzielenia przez $6$ (odpowiednio $0$ oraz $3$).
```

```scene
model: matematyka/reszty-zegar-modularny
title: Potęgi trójki na zegarze modulo 8
caption: 'Każdy skok to mnożenie przez $3$. Reszty potęg $3^1, 3^2, 3^3, \dots$ krążą w kółko – wystarczy znaleźć, co ile wracają. Wykładnik zmieniasz suwakiem.'
height: 460
params: { tryb: potegi, g: 3, d: 8, n: 1 }
controls:
  - { id: n, label: 'Wykładnik n', type: slider, min: 1, max: 100, step: 1, value: 1 }
steps:
  - title: Pierwsza potęga
    text: '$3^1 = 3$ – godzina $3$ na zegarze o $8$ godzinach.'
    focus: zegar
    state: { n: 1 }
  - title: Kwadrat daje jedynkę
    text: '$3^2 = 9 = 8 \cdot 1 + 1$. Po jednym skoku „razy $3$” wskazówka trafia na godzinę $1$.'
    focus: cykl
    state: { n: 2 }
  - title: I od nowa
    text: 'Z godziny $1$ mnożenie przez $3$ prowadzi z powrotem na $3$, potem znowu na $1$. Reszty powtarzają się co dwa kroki: $3, 1, 3, 1, \dots$'
    state: { n: 4 }
  - title: Sto skoków
    text: 'Wykładnik $100$ jest parzysty, więc $3^{100} = (3^2)^{50}$ kończy na godzinie $1$ – bez liczenia liczby o $48$ cyfrach.'
    focus: wzor
    state: { n: 100 }
parts:
  - id: zegar
    name: Zegar modulo 8
    text: 'Godziny $0, 1, \dots, 7$ – reszty z dzielenia przez $8$.'
  - id: cykl
    name: Cykl reszt
    text: 'Strzałki „razy $3$” między resztami kolejnych potęg.'
  - id: wzor
    name: Rachunek
    text: 'Każda kolejna reszta to poprzednia reszta razy $3$, sprowadzona na tarczę.'
```

Zobacz, jak arytmetyka reszt pozwala bez kalkulatora wyznaczyć resztę z dzielenia potęgi $3^{100}$ przez $8$. Zamiast wyliczać liczbę mającą $48$ cyfr, szukamy małej potęgi trójki dającej resztę $1$.

```derivation
title: Reszta z dzielenia potęgi przez 8
task: '3^{100} \pmod{8}'
idea: 'Szukamy małej potęgi trójki, która daje resztę $1$ – bo każda potęga jedynki to znowu $1$. Taka jest $3^2 = 9$. Potem zapisujemy $3^{100}$ jako potęgę dziewiątki i zastępujemy $9$ jej resztą: wolno, bo potęgowanie to wielokrotne mnożenie, a mnożyć można same reszty.'
steps:
  - text: 'Liczba $3^2$ wynosi $9$. Dzielimy $9$ z resztą przez $8$:'
    eq: '9 = 1 \cdot 8 + 1'
    note: 'Zatem $3^2 \equiv 1 \pmod{8}$.'
    op: 'Rozpisujemy wykładnik: $100 = 2 \cdot 50$'
    why: 'Potęga potęgi: $(a^m)^n = a^{m \cdot n}$, bo $n$ razy mnożymy po $m$ czynników. Dlatego $3^{100} = (3^2)^{50}$ – pięćdziesiąt dziewiątek pomnożonych przez siebie.'
  - eq: '3^{100} = (3^2)^{50} = 9^{50}'
    op: 'Zastępujemy każdą dziewiątkę jej resztą $1$'
    why: 'Iloczyn daje taką resztę jak iloczyn reszt. Każda z pięćdziesięciu dziewiątek daje resztę $1$, więc cały iloczyn daje taką resztę jak $1^{50}$.'
  - eq: '9^{50} \equiv 1^{50} \pmod{8}'
    op: '$1^{50} = 1$, a $0 \le 1 < 8$ – to gotowa reszta'
final: '3^{100} \equiv 1 \pmod{8}'
result: 'Reszta z dzielenia liczby $3^{100}$ przez $8$ wynosi $1$ – bez liczenia liczby mającej $48$ cyfr.'
```

## Podział liczb całkowitych na klasy reszt – narzędzie do dowodów podzielności

Wszystkie liczby całkowite, które przy dzieleniu przez ustalony dzielnik $d$ dają tę samą resztę $r$, tworzą jedną **klasę reszt** modulo $d$. Dzięki temu nieskończony zbiór liczb całkowitych rozpada się na dokładnie $d$ rozłącznych grup.

Rozważmy twierdzenie: *„Dla każdej liczby całkowitej $n$ liczba $n(n^2 + 2)$ jest podzielna przez $3$”*. Sprawdźmy najpierw kilka konkretnych wartości w tabeli, aby dostrzec mechanizm stojący za tym faktem:

| Liczba $n$ | Reszta z dzielenia $n$ przez $3$ | Wartość $n(n^2 + 2)$ | Rozkład z czynnikiem $3$ |
| :---: | :---: | :---: | :---: |
| $-1$ | $2$ | $(-1)(1 + 2) = -3$ | $3 \cdot (-1)$ |
| $0$ | $0$ | $0 \cdot 2 = 0$ | $3 \cdot 0$ |
| $1$ | $1$ | $1 \cdot 3 = 3$ | $3 \cdot 1$ |
| $2$ | $2$ | $2 \cdot 6 = 12$ | $3 \cdot 4$ |
| $3$ | $0$ | $3 \cdot 11 = 33$ | $3 \cdot 11$ |
| $4$ | $1$ | $4 \cdot 18 = 72$ | $3 \cdot 24$ |

Tabela zdradza piękny podział ról: gdy $n$ dzieli się przez $3$, czynnik $3$ siedzi w pierwszym czynniku $n$. Gdy $n$ daje resztę $1$ lub $2$, czynnik $3$ pojawia się w drugim nawiasie $n^2 + 2$ ($3$, $6$, $18$).

```scene
model: matematyka/reszty-zegar-modularny
title: Trzy godziny – trzy klasy reszt
caption: 'Każda godzina zegara zbiera nieskończenie wiele liczb całkowitych – całą klasę. Kliknij godzinę albo wiersz, żeby wyróżnić jej klasę na osi.'
height: 460
params: { tryb: klasy, d: 3, obraz: false, klasa: -1 }
controls:
  - id: d
    label: 'Dzielnik d'
    type: choice
    value: 3
    options: [{ value: 2, label: '2' }, { value: 3, label: '3' }, { value: 4, label: '4' }, { value: 5, label: '5' }]
  - { id: obraz, label: 'Pokaż resztę z n(n² + 2)', type: toggle, value: false }
steps:
  - title: Godzina 0
    text: 'Na godzinie $0$ stoją $\dots, -3, 0, 3, 6, \dots$ – liczby postaci $3k$.'
    state: { d: 3, obraz: false, klasa: 0 }
  - title: Godzina 1
    text: 'Na godzinie $1$: $\dots, -2, 1, 4, 7, \dots$ – liczby postaci $3k + 1$.'
    state: { d: 3, obraz: false, klasa: 1 }
  - title: Godzina 2
    text: 'Na godzinie $2$: $\dots, -1, 2, 5, 8, \dots$ – liczby postaci $3k + 2$. Każda liczba całkowita stoi na dokładnie jednej godzinie.'
    state: { d: 3, obraz: false, klasa: 2 }
  - title: Trzy przypadki zamiast nieskończenie wielu
    text: 'Reszta z $n(n^2 + 2)$ zależy tylko od godziny liczby $n$. Z godziny $1$: $1 \cdot 3 = 3$, z godziny $2$: $2 \cdot 6 = 12$ – obie strzałki trafiają w $0$, a godzina $0$ zostaje na $0$.'
    focus: obraz
    state: { d: 3, obraz: true, klasa: -1 }
  - title: Wszystkie w zerze
    text: 'Wszystkie trzy godziny prowadzą do reszty $0$ – zatem $n(n^2 + 2)$ dzieli się przez $3$ dla każdej liczby całkowitej $n$. Dowód poniżej robi to samo na wzorach $3k$, $3k + 1$ i $3k + 2$.'
    state: { d: 3, obraz: true, klasa: -1 }
parts:
  - id: zegar
    name: Zegar modulo 3
    text: 'Trzy godziny – trzy klasy reszt.'
  - id: klasy
    name: Klasy reszt
    text: 'Każdy wiersz to jedna klasa: wszystkie liczby postaci $dk + r$ dla $k \in \mathbb{Z}$.'
  - id: obraz
    name: Reszta z n(n² + 2)
    text: 'Strzałka z godziny $r$ prowadzi do reszty liczby $r(r^2 + 2)$.'
```

Z twierdzenia o dzieleniu z resztą każda liczba całkowita $n \in \mathbb{Z}$ należy do dokładnie jednej z trzech klas reszt modulo $3$: $n = 3k$, $n = 3k + 1$ albo $n = 3k + 2$ (gdzie $k \in \mathbb{Z}$). Udowodnijmy tezę, sprawdzając wszystkie trzy klasy krok po kroku.

```derivation
title: Dowód podzielności n(n² + 2) przez 3
intro: 'Wykazujemy, że dla dowolnej liczby całkowitej $n$ wyrażenie $n(n^2 + 2)$ daje się zapisać jako iloczyn liczby $3$ i pewnej liczby całkowitej.'
idea: 'Każda liczba całkowita daje przy dzieleniu przez $3$ resztę $0$, $1$ albo $2$, czyli ma postać $3k$, $3k + 1$ albo $3k + 2$ ($k \in \mathbb{Z}$). W każdej postaci wskazujemy czynnik $3$ – w $n$ albo w nawiasie $n^2 + 2$ – pomnożony przez liczbę całkowitą. Trzy przypadki obejmują wszystkie liczby całkowite, więc to wystarczy.'
parts:
  - label: 'Reszta $0$'
    task: 'n = 3k'
    steps:
      - eq: 'n(n^2 + 2) = 3k\bigl((3k)^2 + 2\bigr)'
        op: 'Liczymy $(3k)^2 = 9k^2$'
        why: 'Kwadrat iloczynu to iloczyn kwadratów: $(3k)^2 = 3^2 \cdot k^2$.'
      - eq: 'n(n^2 + 2) = 3k(9k^2 + 2)'
        op: 'Trójkę zapisujemy na początku iloczynu'
        why: 'Czynniki iloczynu wolno grupować. Obok trójki zostaje $k(9k^2 + 2)$ – liczba całkowita, bo powstaje z liczb całkowitych przez mnożenie i dodawanie.'
    final: 'n(n^2 + 2) = 3 \cdot \bigl(k(9k^2 + 2)\bigr)'
  - label: 'Reszta $1$'
    task: 'n = 3k + 1'
    idea: 'Tym razem $n$ nie dzieli się przez $3$, więc trójki szukamy w drugim czynniku, $n^2 + 2$.'
    steps:
      - eq: 'n^2 + 2 = (3k + 1)^2 + 2'
        op: 'Rozwijamy kwadrat sumy'
        why: '$(a + b)^2 = a^2 + 2ab + b^2$, więc $(3k + 1)^2 = 9k^2 + 6k + 1$.'
      - eq: 'n^2 + 2 = 9k^2 + 6k + 1 + 2'
        op: 'Dodajemy wyrazy wolne: $1 + 2 = 3$'
      - eq: 'n^2 + 2 = 9k^2 + 6k + 3'
        op: 'Wyłączamy $3$ przed nawias'
        why: 'Wszystkie trzy współczynniki, $9$, $6$ i $3$, dzielą się przez $3$.'
      - eq: 'n^2 + 2 = 3(3k^2 + 2k + 1)'
        op: 'Mnożymy przez $n = 3k + 1$'
        why: 'Skoro czynnik $n^2 + 2$ jest wielokrotnością trójki, to po pomnożeniu przez liczbę całkowitą $n$ cały iloczyn też nią jest.'
    final: 'n(n^2 + 2) = 3 \cdot (3k + 1)(3k^2 + 2k + 1)'
  - label: 'Reszta $2$'
    task: 'n = 3k + 2'
    idea: 'Znów trójki szukamy w czynniku $n^2 + 2$.'
    steps:
      - eq: 'n^2 + 2 = (3k + 2)^2 + 2'
        op: 'Rozwijamy kwadrat sumy: $(3k + 2)^2 = 9k^2 + 12k + 4$'
      - eq: 'n^2 + 2 = 9k^2 + 12k + 4 + 2'
        op: 'Dodajemy wyrazy wolne: $4 + 2 = 6$'
      - eq: 'n^2 + 2 = 9k^2 + 12k + 6'
        op: 'Wyłączamy $3$ przed nawias'
        why: 'Współczynniki $9$, $12$ i $6$ dzielą się przez $3$.'
      - eq: 'n^2 + 2 = 3(3k^2 + 4k + 2)'
        op: 'Mnożymy przez $n = 3k + 2$'
    final: 'n(n^2 + 2) = 3 \cdot (3k + 2)(3k^2 + 4k + 2)'
result: 'Wszystkie trzy rozłączne klasy reszt modulo $3$ wyczerpują zbiór $\mathbb{Z}$, a w każdej z nich liczba $n(n^2 + 2)$ jest całkowitą wielokrotnością liczby $3$. To kończy dowód.'
```

```callout
kind: wskazowka
title: Cztery kroki niezawodnego dowodu metodą klas reszt
text: |
  1. **Wybierz dzielnik podziału.** Najczęściej jest nim dzielnik z tezy (np. $3$ lub $4$). Jeśli teza dotyczy liczby będącej iloczynem dwóch **liczb względnie pierwszych** (czyli takich, których jedynym wspólnym dodatnim dzielnikiem jest $1$, np. $6 = 2 \cdot 3$), możesz osobno udowodnić podzielność przez $2$ oraz przez $3$.
  2. **Wypisz wszystkie klasy reszt z założeniem $k \in \mathbb{Z}$.** Na przykład dla dzielnika $3$ są to $3k$, $3k + 1$ oraz $3k + 2$.
  3. **W każdym przypadku przekształć wyrażenie i wyłącz dzielnik przed nawias.** Zawsze uzasadnij, dlaczego liczba stojąca w nawiasie jest całkowita.
  4. **Zamknij dowód wnioskiem o wyczerpaniu wszystkich przypadków.**
```

Połącz słowny opis zbioru liczb całkowitych z odpowiadającym mu zapisem ogólnym dla parametru $k \in \mathbb{Z}$.

```match
title: Połącz słowny opis klasy liczb z jej wzorem ogólnym (k ∈ Z)
pairs:
  - { left: 'Liczby dające resztę $1$ z dzielenia przez $4$', right: '$n = 4k + 1$' }
  - { left: 'Liczby parzyste', right: '$n = 2k$' }
  - { left: 'Liczby dające resztę $2$ z dzielenia przez $3$', right: '$n = 3k + 2$' }
  - { left: 'Liczby nieparzyste', right: '$n = 2k + 1$' }
```

## Zadania do samodzielnego rozwiązania

Rozwiąż poniższe zadania samodzielnie na kartce, a potem odsłoń rozwiązanie krok po kroku i sprawdź logikę każdego przejścia.

```reveal
title: Zadanie 1 – Reszta z dzielenia wyrażenia algebraicznego
prompt: 'Liczba całkowita $a$ przy dzieleniu przez $5$ daje resztę $3$, a liczba całkowita $b$ przy dzieleniu przez $5$ daje resztę $4$. Wyznacz resztę z dzielenia liczby $a^2 + 3b$ przez $5$, uzasadniając wynik algebraicznie.'
hint: 'Zapisz $a = 5k + 3$ oraz $b = 5m + 4$ dla pewnych liczb całkowitych $k, m \in \mathbb{Z}$. Użyj dwóch różnych liter $k$ i $m$, ponieważ ilorazy całkowite liczb $a$ i $b$ nie muszą być równe.'
idea: 'Zapisujemy $a$ i $b$ jako wielokrotność piątki plus reszta – dwiema różnymi literami, bo ilorazy $a$ i $b$ nie muszą być równe. Po podstawieniu wszystkie wyrazy z $k$ lub $m$ są podzielne przez $5$, a resztę wyznaczają same wyrazy wolne.'
steps:
  - text: 'Z treści zadania istnieją liczby całkowite $k, m \in \mathbb{Z}$ takie, że:'
    eq: 'a = 5k + 3 \qquad \text{oraz} \qquad b = 5m + 4'
    op: 'Podstawiamy do wyrażenia $a^2 + 3b$'
  - eq: 'a^2 + 3b = (5k + 3)^2 + 3(5m + 4)'
    op: 'Rozwijamy kwadrat sumy i wymnażamy nawias'
    why: '$(5k + 3)^2 = 25k^2 + 30k + 9$ ze wzoru $(x + y)^2 = x^2 + 2xy + y^2$, a $3(5m + 4) = 15m + 12$ z rozdzielności mnożenia.'
  - eq: 'a^2 + 3b = 25k^2 + 30k + 9 + 15m + 12'
    op: 'Dodajemy wyrazy wolne: $9 + 12 = 21$'
  - eq: 'a^2 + 3b = 25k^2 + 30k + 15m + 21'
    op: 'Rozbijamy $21 = 20 + 1$'
    why: 'Reszta musi być mniejsza od $5$, a $21$ jest większe. Wydzielamy z niego największą wielokrotność piątki, $20$ – zostaje $1$.'
  - eq: 'a^2 + 3b = 25k^2 + 30k + 15m + 20 + 1'
    op: 'Z czterech pierwszych składników wyłączamy $5$ przed nawias'
    why: '$25$, $30$, $15$ i $20$ dzielą się przez $5$, a w nawiasie zostaje liczba całkowita, bo $k, m \in \mathbb{Z}$.'
final: 'a^2 + 3b = 5(5k^2 + 6k + 3m + 4) + 1'
result: 'Ponieważ $0 \le 1 < 5$, jest to dzielenie z resztą: liczba $a^2 + 3b$ przy dzieleniu przez $5$ zawsze daje resztę $1$.'
```

```reveal
title: Zadanie 2 – Jakie reszty daje kwadrat liczby całkowitej przy dzieleniu przez 4?
prompt: 'Udowodnij, że kwadrat żadnej liczby całkowitej $n \in \mathbb{Z}$ przy dzieleniu przez $4$ nie daje reszty $2$ ani reszty $3$. Następnie rozstrzygnij, czy liczba $2027$ może być kwadratem pewnej liczby całkowitej.'
hint: 'Podziel zbiór liczb całkowitych na dwie klasy: liczby parzyste ($n = 2k$) oraz nieparzyste ($n = 2k + 1$). Po podniesieniu do kwadratu czynnik $2$ zamieni się w czynnik $4$.'
idea: 'Każda liczba całkowita jest parzysta ($n = 2k$) albo nieparzysta ($n = 2k + 1$), $k \in \mathbb{Z}$. Po podniesieniu do kwadratu dwójka daje czynnik $4$, więc w obu przypadkach wyłączamy $4$ przed nawias i odczytujemy resztę. Liczba, która daje inną resztę, nie może być kwadratem.'
parts:
  - label: 'Liczba parzysta'
    task: 'n = 2k'
    steps:
      - eq: 'n^2 = (2k)^2'
        op: 'Podnosimy do kwadratu oba czynniki: $2^2 = 4$'
        why: 'Kwadrat iloczynu to iloczyn kwadratów. Czynnik $4$ pojawia się od razu, a $k^2$ jest liczbą całkowitą – reszta wynosi $0$.'
    final: 'n^2 = 4k^2 + 0'
  - label: 'Liczba nieparzysta'
    task: 'n = 2k + 1'
    steps:
      - eq: 'n^2 = (2k + 1)^2'
        op: 'Rozwijamy kwadrat sumy'
        why: '$(a + b)^2 = a^2 + 2ab + b^2$: $(2k)^2 = 4k^2$, $2 \cdot 2k \cdot 1 = 4k$ oraz $1^2 = 1$.'
      - eq: 'n^2 = 4k^2 + 4k + 1'
        op: 'Z dwóch pierwszych składników wyłączamy $4$ przed nawias'
        why: 'W nawiasie zostaje liczba całkowita $k^2 + k$, a $0 \le 1 < 4$ – to dzielenie z resztą, reszta wynosi $1$.'
    final: 'n^2 = 4(k^2 + k) + 1'
  - label: 'Czy $2027$ jest kwadratem?'
    task: '2027 : 4'
    idea: 'Kwadrat liczby całkowitej daje przy dzieleniu przez $4$ tylko resztę $0$ albo $1$. Jeśli $2027$ daje inną resztę, nie jest kwadratem.'
    steps:
      - eq: '4 \cdot 506 = 2024'
        op: 'Do $2027$ brakuje $3$'
    final: '2027 = 4 \cdot 506 + 3'
result: 'Kwadrat każdej liczby całkowitej przy dzieleniu przez $4$ daje wyłącznie resztę $0$ albo $1$, nigdy $2$ ani $3$. Ponieważ $2027$ daje przy dzieleniu przez $4$ resztę $3$, liczba $2027$ nie jest kwadratem żadnej liczby całkowitej.'
```

```reveal
title: Zadanie 3 – Podzielność przez 8 dla liczb nieparzystych
prompt: 'Udowodnij, że dla każdej liczby całkowitej nieparzystej $n$ liczba $n^2 - 1$ jest podzielna przez $8$.'
hint: 'Zapisz $n = 2k + 1$ ($k \in \mathbb{Z}$), uprość $n^2 - 1$ do postaci $4k(k + 1)$, a następnie rozważ parzystość liczby $k$ (przypadki $k = 2m$ oraz $k = 2m + 1$ dla $m \in \mathbb{Z}$).'
idea: 'Liczba nieparzysta to $n = 2k + 1$. Po uproszczeniu $n^2 - 1 = 4k(k + 1)$ – czwórkę już mamy, a do ósemki ($8 = 4 \cdot 2$) brakuje dwójki. Daje ją iloczyn dwóch kolejnych liczb $k(k + 1)$, bo jedna z nich jest zawsze parzysta. Pokazujemy to, rozważając osobno $k$ parzyste i nieparzyste ($m \in \mathbb{Z}$).'
parts:
  - label: 'Uproszczenie'
    task: 'n = 2k + 1'
    steps:
      - eq: 'n^2 - 1 = (2k + 1)^2 - 1'
        op: 'Rozwijamy kwadrat sumy'
        why: '$(2k + 1)^2 = 4k^2 + 4k + 1$ – ze wzoru $(a + b)^2 = a^2 + 2ab + b^2$.'
      - eq: 'n^2 - 1 = 4k^2 + 4k + 1 - 1'
        op: 'Jedynki się znoszą'
      - eq: 'n^2 - 1 = 4k^2 + 4k'
        op: 'Wyłączamy $4k$ przed nawias'
    final: 'n^2 - 1 = 4k(k + 1)'
  - label: 'A: $k$ parzyste'
    task: 'k = 2m'
    idea: 'Dwójkę daje sam czynnik $k = 2m$.'
    steps:
      - eq: '4k(k + 1) = 4 \cdot 2m(2m + 1)'
        op: 'Mnożymy $4 \cdot 2 = 8$'
    final: '4k(k + 1) = 8m(2m + 1)'
  - label: 'B: $k$ nieparzyste'
    task: 'k = 2m + 1'
    idea: 'Teraz parzysty jest drugi czynnik: $k + 1 = 2m + 2$.'
    steps:
      - eq: '4k(k + 1) = 4(2m + 1)(2m + 2)'
        op: 'Z nawiasu $(2m + 2)$ wyłączamy $2$'
        why: 'Z rozdzielności mnożenia $2m + 2 = 2(m + 1)$.'
      - eq: '4k(k + 1) = 4(2m + 1) \cdot 2(m + 1)'
        op: 'Mnożymy $4 \cdot 2 = 8$'
    final: '4k(k + 1) = 8(2m + 1)(m + 1)'
result: 'Liczby $m(2m + 1)$ oraz $(2m + 1)(m + 1)$ są całkowite, bo $m \in \mathbb{Z}$. W obu przypadkach, które razem obejmują wszystkie liczby całkowite $k$, liczba $n^2 - 1$ jest wielokrotnością $8$. Zatem dla każdej nieparzystej liczby całkowitej $n$ liczba $n^2 - 1$ jest podzielna przez $8$.'
```

## Sprawdź się

```quiz
title: Sprawdź, jak panujesz nad dzieleniem z resztą
questions:
  - question: 'Ile wynosi reszta z dzielenia liczby ujemnej $-29$ przez $6$?'
    options:
      - text: '$-5$'
        feedback: 'Reszta z dzielenia nigdy nie może być ujemna – musi spełniać warunek $0 \le r < 6$.'
      - text: '$1$'
        correct: true
      - text: '$5$'
        feedback: 'Sprawdź równość: $6 \cdot (-5) + 5 = -25 \neq -29$, a $6 \cdot (-6) + 5 = -31 \neq -29$.'
      - text: '$-1$'
        feedback: 'Reszta w dzieleniu z resztą liczb całkowitych jest zawsze nieujemna.'
    explanation: |
      Szukamy największej wielokrotności liczby $6$, która nie przekracza liczby $-29$. Jest nią $-30$, czyli $6 \cdot (-5)$:

      $$
      -29 = 6 \cdot (-5) + 1
      $$

      Ponieważ $0 \le 1 < 6$, iloraz całkowity wynosi $-5$, a reszta jest równa $1$.
  - question: 'Liczba całkowita $a$ przy dzieleniu przez $7$ daje resztę $4$, a liczba całkowita $b$ przy dzieleniu przez $7$ daje resztę $6$. Jaką resztę przy dzieleniu przez $7$ daje liczba $a \cdot b + 3$?'
    options:
      - text: '$2$'
        feedback: 'Policz najpierw $4 \cdot 6 + 3 = 27$, a następnie wyznacz resztę z dzielenia liczby $27$ przez $7$.'
      - text: '$3$'
        feedback: 'Liczba $27$ nie daje reszty $3$ z dzielenia przez $7$, ponieważ różnica $27 - 3 = 24$ nie dzieli się przez $7$.'
      - text: '$5$'
        feedback: 'Sprawdź wielokrotności siódemki: $3 \cdot 7 = 21$, więc od $21$ do $27$ brakuje $6$, a nie $5$.'
      - text: '$6$'
        correct: true
    explanation: |
      Korzystamy z zasad działań na resztach modulo $7$. Zastępujemy $a$ resztą $4$, a $b$ resztą $6$:

      $$
      a \cdot b + 3 \equiv 4 \cdot 6 + 3 \pmod{7}
      $$

      Obliczamy wartość po prawej stronie:

      $$
      4 \cdot 6 + 3 = 27
      $$

      Dzielimy liczbę $27$ z resztą przez $7$:

      $$
      27 = 3 \cdot 7 + 6
      $$

      Zatem szukana reszta wynosi $6$.
  - question: 'Jaką resztę daje liczba $2^{40}$ przy dzieleniu przez $7$?'
    options:
      - text: '$2$'
        correct: true
      - text: '$1$'
        feedback: 'Resztę $1$ dają potęgi o wykładniku podzielnym przez $3$, ponieważ $2^3 = 8$ daje resztę $1$ przy dzieleniu przez $7$. Wykładnik $40$ nie dzieli się przez $3$.'
      - text: '$4$'
        feedback: 'Resztę $4$ daje potęga $2^2$, czyli wykładniki o reszcie $2$ przy dzieleniu przez $3$. Natomiast $40 = 3 \cdot 13 + 1$.'
      - text: '$6$'
        feedback: 'Potęgi dwójki przy dzieleniu przez $7$ powtarzają cyklicznie wyłącznie reszty $2$, $4$ oraz $1$.'
    explanation: |
      Zauważmy, że $2^3 = 8$, a liczba $8$ przy dzieleniu przez $7$ daje resztę $1$:

      $$
      8 = 1 \cdot 7 + 1
      $$

      Rozpisujemy wykładnik $40$ za pomocą dzielenia z resztą przez $3$:

      $$
      40 = 3 \cdot 13 + 1
      $$

      Zapisujemy potęgę $2^{40}$ jako iloczyn z czynnikiem $2^3 = 8$:

      $$
      2^{40} = (2^3)^{13} \cdot 2
      $$

      $$
      2^{40} = 8^{13} \cdot 2
      $$

      Zastępujemy $8$ resztą $1$ w rachunku modulo $7$:

      $$
      8^{13} \cdot 2 \equiv 1^{13} \cdot 2 \pmod{7}
      $$

      Ponieważ $1^{13} \cdot 2 = 2$ oraz $0 \le 2 < 7$, reszta z dzielenia liczby $2^{40}$ przez $7$ wynosi $2$.
  - question: 'Które zdanie jest prawdziwe dla kwadratu każdej liczby całkowitej $n \in \mathbb{Z}$ przy dzieleniu przez $3$?'
    options:
      - text: 'Liczba $n^2$ może dawać przy dzieleniu przez $3$ każdą z reszt: $0$, $1$ lub $2$.'
        feedback: 'Sprawdź wszystkie trzy klasy: $(3k)^2$, $(3k + 1)^2$ oraz $(3k + 2)^2$. Żadna z nich nie daje reszty $2$.'
      - text: 'Liczba $n^2$ zawsze daje przy dzieleniu przez $3$ resztę $1$.'
        feedback: 'Dla $n = 3$ mamy $n^2 = 9$, co daje resztę $0$, a nie $1$.'
      - text: 'Liczba $n^2$ daje przy dzieleniu przez $3$ wyłącznie resztę $0$ albo $1$ – nigdy nie daje reszty $2$.'
        correct: true
      - text: 'Liczba $n^2$ daje przy dzieleniu przez $3$ wyłącznie resztę $0$ albo $2$ – nigdy nie daje reszty $1$.'
        feedback: 'Dla $n = 1$ mamy $1^2 = 1$, co daje resztę $1$.'
    explanation: |
      Sprawdzamy wszystkie trzy możliwe klasy reszt liczby $n$ przy dzieleniu przez $3$:

      $$
      (3k)^2 = 3(3k^2) + 0
      $$

      $$
      (3k + 1)^2 = 3(3k^2 + 2k) + 1
      $$

      $$
      (3k + 2)^2 = 3(3k^2 + 4k + 1) + 1
      $$

      W każdym przypadku reszta z dzielenia kwadratu $n^2$ przez $3$ wynosi $0$ albo $1$, więc nigdy nie wynosi $2$.
```

## Podsumowanie

- **Jednoznaczność dzielenia z resztą:** dla każdej liczby całkowitej $a \in \mathbb{Z}$ i każdego dodatniego dzielnika $d \in \mathbb{Z}_+$ istnieje dokładnie jedna para liczb całkowitych $(q, r)$ spełniająca $a = d \cdot q + r$ oraz $0 \le r < d$.
- **Liczby ujemne bez pomyłek:** przy ujemnej dzielnej $a$ szukasz największej wielokrotności dzielnika $d$ mniejszej lub równej $a$, dzięki czemu reszta $r$ jest zawsze nieujemna (na przykład $-17 = (-4) \cdot 5 + 3$).
- **Arytmetyka reszt:** przy dodawaniu, odejmowaniu, mnożeniu oraz potęgowaniu o wykładniku naturalnym możesz zastępować liczby ich resztami z dzielenia przez $d$, co pozwala błyskawicznie wyznaczać reszty dużych wyrażeń i potęg.
- **Podział na klasy reszt:** rozbicie zbioru $\mathbb{Z}$ na $d$ rozłącznych klas postaci $dk, dk + 1, \dots, dk + (d - 1)$ zamienia sprawdzenie nieskończenie wielu liczb w skończony, ścisły dowód podzielności.
- **Precyzja w dowodzie:** w każdym przypadku wyraźnie zapisuj założenie $k \in \mathbb{Z}$, wyłączaj dzielnik przed nawias i uzasadniaj, dlaczego drugi czynnik również jest liczbą całkowitą.
