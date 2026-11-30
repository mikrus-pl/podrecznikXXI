---
title: 'Dzielenie z resztą liczb całkowitych: jak reszty dają supermoc w dowodach podzielności?'
requirements: ["I.1", "VI.1"]
minutes: 45
status: szkic
goals:
  - zapiszesz dowolną liczbę całkowitą (dodatnią, zero oraz ujemną) w postaci iloczynu dzielnika z ilorazem całkowitym powiększonego o jednoznaczną resztę,
  - zastosujesz zasady dodawania, odejmowania, mnożenia i potęgowania reszt do wyznaczania reszt z dzielenia dużych wyrażeń liczbowych,
  - podzielisz zbiór liczb całkowitych na skończoną liczbę klas reszt, aby przeprowadzić kompletny dowód podzielności dla wszystkich liczb całkowitych,
  - uzasadnisz krok po kroku, dlaczego każdy etap dowodu podzielności jest poprawny i wyczerpuje wszystkie przypadki.
keywords: [dzielenie z resztą, iloraz całkowity, reszta z dzielenia, liczby całkowite ujemne, podzielność, klasy reszt, przystawanie modulo, dowód podzielności]
---

## Zegar, kalendarz i ukryty porządek nieskończonego zbioru liczb

Załóżmy, że dzisiaj jest środa. Jaki dzień tygodnia wypadnie dokładnie za $100$ dni? Nikt nie liczy stu kolejnych dni palcem na kalendarzu. Zamiast tego dzielimy liczbę $100$ przez liczbę dni w tygodniu, czyli przez $7$:

$$
100 = 14 \cdot 7 + 2
$$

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

Czternaście pełnych tygodni prowadzi dokładnie z powrotem do środy, więc o dniu tygodnia decyduje wyłącznie **reszta $2$**. Dwa dni po środzie wypada piątek.

W szkole podstawowej dzielenie z resztą kojarzyło się głównie z „niedokończonym dzieleniem” liczb dodatnich. W matematyce rozszerzonej to samo pojęcie rozwiązuje znacznie głębszy problem, przed którym zwykłe sprawdzanie przykładów jest bezradne. Jeśli masz udowodnić, że dla **każdej** liczby całkowitej $n$ wyrażenie $n(n^2 + 2)$ dzieli się przez $3$, nie możesz przetestować nieskończenie wielu liczb po kolei. Dzielenie z resztą przez $3$ porządkuje **nieskończony** zbiór liczb całkowitych $\mathbb{Z}$ w zaledwie **trzy** rozłączne klasy reszt ($0$, $1$ oraz $2$). Wystarczy zbadać trzy wzory ogólne, aby udowodnić twierdzenie dla wszystkich liczb całkowitych naraz.

```recap
title: Zanim zaczniesz – przypomnij sobie narzędzia z podstawy
prompt: Jeśli potrzebujesz odświeżyć przekształcenia algebraiczne lub strukturę dowodu matematycznego, otwórz odpowiednią kartę.
tabs:
  - label: Wyłączanie przed nawias
    text: 'Liczba całkowita $A$ jest podzielna przez dodatnią liczbę całkowitą $d$ dokładnie wtedy, gdy można zapisać liczbę $A$ w postaci $A = d \cdot m$ dla pewnej liczby całkowitej $m \in \mathbb{Z}$. Kluczową techniką w dowodach jest wyłączanie wspólnego czynnika $d$ przed nawias, na przykład $6k^2 + 12k = 6(k^2 + 2k)$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-1
    linkLabel: Wróć do wyrażeń algebraicznych (klasa I)
  - label: Wzory skróconego mnożenia
    text: 'Podczas badania potęg liczb zapisanych w postaci $dq + r$ korzystamy ze wzorów $(a + b)^2 = a^2 + 2ab + b^2$, $(a - b)^2 = a^2 - 2ab + b^2$ oraz $a^2 - b^2 = (a - b)(a + b)$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Wróć do wzorów skróconego mnożenia (klasa I)
  - label: Jak budować dowód?
    text: 'Nawet sto sprawdzonych przykładów liczbowych nie dowodzi twierdzenia dla wszystkich liczb całkowitych. Dowód wymaga zapisu ogólnego z literą oznaczającą dowolną liczbę całkowitą oraz wyraźnego wskazania, dlaczego otrzymany czynnik jest liczbą całkowitą.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/jak-pisac-uzasadnienia-i-dowody
    linkLabel: Wróć do lekcji o uzasadnieniach i dowodach
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Dzisiaj połączysz wszystkie trzy umiejętności: najpierw rozbijesz dowolną liczbę całkowitą $n$ na skończoną liczbę przypadków postaci $dq + r$, potem rozwiniesz wyrażenie wzorami skróconego mnożenia, a na końcu wyłączysz dzielnik $d$ przed nawias i zamkniesz dowód wnioskiem.'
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

Wyobraź sobie oś liczbową, na której wielokrotności piątki są przystankami: $\dots, -25, -20, -15, -10, \dots$. Aby wyznaczyć resztę z dzielenia dowolnej liczby całkowitej $a$ przez $5$, zawsze cofasz się w lewo do najbliższego przystanku **mniejszego lub równego** liczbie $a$, a potem robisz nieujemny krok w prawo (krótszy niż $5$). Dla liczby $-17$ przystanek $-15$ leży na prawo, więc szukamy dalej w lewo i trafiamy na $-20 = (-4) \cdot 5$. Stąd do $-17$ brakuje dokładnie $3$ jednostek w prawo:

$$
-17 = (-4) \cdot 5 + 3
$$

Iloraz całkowity wynosi więc $q = -4$, a reszta z dzielenia liczby $-17$ przez $5$ wynosi $r = 3$.

```callout
kind: definicja
title: Twierdzenie o dzieleniu z resztą w zbiorze liczb całkowitych
text: |
  Dla każdej liczby całkowitej $a \in \mathbb{Z}$ (zwanej **dzielną**) oraz każdej dodatniej liczby całkowitej $d \in \mathbb{Z}_+$ (zwanej **dzielnikiem**) istnieje **dokładnie jedna** para liczb całkowitych $q, r \in \mathbb{Z}$ taka, że:

  $$
  a = d \cdot q + r \qquad \text{oraz} \qquad 0 \le r < d
  $$

  Liczbę $q$ nazywamy **ilorazem całkowitym**, a liczbę $r$ – **resztą z dzielenia** liczby $a$ przez liczbę $d$. Liczba $a$ jest podzielna przez $d$ (zapisujemy $d \mid a$) wtedy i tylko wtedy, gdy reszta $r$ wynosi $0$.
```

Warunek $0 \le r < d$ jest niezbędny, aby para $(q, r)$ (zarówno iloraz całkowity $q$, jak i reszta $r$) była **jednoznaczna**. Bez niego liczbę $23$ można byłoby zapisać jako $4 \cdot 5 + 3$, jako $3 \cdot 5 + 8$ albo jako $5 \cdot 5 + (-2)$. Ograniczenie reszty do zbioru $\{0, 1, \dots, d - 1\}$ sprawia, że każda liczba całkowita dostaje dokładnie jedną resztę.

```callout
kind: uwaga
title: Matematyka a operator modulo w językach programowania
text: 'W językach C++, Java i JavaScript zapis `-17 % 5` zwraca wynik `-2`, ponieważ w tych językach operator `%` przyjmuje znak dzielnej. W Pythonie `-17 % 5` zwraca `3`, zgodnie z matematycznym twierdzeniem o dzieleniu z resztą. W matematyce reszta **zawsze** spełnia warunek $0 \le r < d$.'
```

Prześledź krok po kroku wyznaczanie ilorazu całkowitego i reszty dla ujemnej dzielnej $-53$ oraz dzielnika $7$.

```derivation
title: Dzielenie z resztą liczby ujemnej −53 przez 7
intro: 'Szukamy liczb całkowitych $q$ oraz $r$ takich, że $-53 = 7 \cdot q + r$ oraz $0 \le r < 7$.'
steps:
  - label: Krok 1 – Sąsiednie wielokrotności dzielnika 7
    text: 'Wskazujemy dwie kolejne wielokrotności liczby $7$ otaczające liczbę $-53$ na osi liczbowej:'
    eq: '-56 < -53 < -49'
    op: 'Wybieramy mniejszą z tych wielokrotności, czyli $-56$'
    why: 'Aby reszta była nieujemna, szukamy wielokrotności dzielnika $7$ leżącej na osi liczbowej na lewo od $-53$ (mniejszej lub równej $-53$). Wybór większej wielokrotności $-49$ dałby ujemną różnicę $-53 - (-49) = -4$.'
  - label: Krok 2 – Zapisanie wielokrotności −56 jako iloczynu z dzielnikiem 7
    eq: '-56 = 7 \cdot (-8)'
    op: 'Wyznaczamy iloraz całkowity $q = -8$ i obliczamy resztę ze wzoru $r = a - 7q$'
    why: 'Z równości $a = 7q + r$ po odjęciu $7q$ od obu stron otrzymujemy $r = a - 7q$. Podstawiamy $a = -53$ oraz $7q = -56$.'
  - label: Krok 3 – Podstawienie do wzoru na resztę
    eq: 'r = -53 - (-56)'
    op: 'Zamieniamy odejmowanie liczby ujemnej $-56$ na dodawanie liczby $56$'
    why: 'Odjęcie liczby ujemnej jest równoważne dodaniu liczby do niej przeciwnej.'
  - label: Krok 4 – Zamiana odejmowania na dodawanie
    eq: 'r = -53 + 56'
    op: 'Obliczamy sumę $-53 + 56$'
    why: 'Dodanie liczb o przeciwnych znakach daje bezpośrednio nieujemną odległość od przystanku $-56$ do liczby $-53$.'
  - label: Krok 5 – Obliczenie wartości reszty
    eq: 'r = 3'
    op: 'Zapisujemy pełne przedstawienie dzielnej $-53$ i sprawdzamy warunek na resztę'
    why: 'Weryfikujemy jednocześnie poprawność równości oraz nierówność $0 \le r < 7$.'
  - label: Krok 6 – Weryfikacja końcowa
    eq: '-53 = 7 \cdot (-8) + 3 \quad \text{oraz} \quad 0 \le 3 < 7'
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
title: Dowód zasad dodawania i mnożenia reszt przy dzieleniu przez d
intro: 'Niech $d \in \mathbb{Z}_+$ będzie ustalonym dzielnikiem, a $a, b \in \mathbb{Z}$ liczbami dającymi przy dzieleniu przez $d$ odpowiednio reszty $r_1$ oraz $r_2$.'
steps:
  - label: Krok 1 – Zapis liczb a i b z twierdzenia o dzieleniu z resztą
    text: 'Istnieją liczby całkowite $q_1, q_2 \in \mathbb{Z}$ takie, że $0 \le r_1 < d$, $0 \le r_2 < d$ oraz:'
    eq: 'a = d q_1 + r_1 \qquad \text{oraz} \qquad b = d q_2 + r_2'
    op: 'Dodajemy obie równości stronami, aby zbadać sumę $a + b$'
    why: 'Chcemy oddzielić składniki podzielne przez $d$ od składników zależnych wyłącznie od reszt $r_1$ i $r_2$.'
  - label: Krok 2 – Suma a + b i wyłączenie dzielnika d przed nawias
    eq: 'a + b = d(q_1 + q_2) + (r_1 + r_2)'
    note: 'Liczba $q_1 + q_2$ jest całkowita, więc składnik $d(q_1 + q_2)$ dzieli się przez $d$. Jeśli zapiszemy $r_1 + r_2 = d q_3 + r$ ($0 \le r < d$), to $a + b = d(q_1 + q_2 + q_3) + r$, więc z jednoznaczności dzielenia z resztą suma $a + b$ ma dokładnie tę samą resztę $r$ co suma $r_1 + r_2$.'
    op: 'Zakończyliśmy dowód dla sumy. Przechodzimy do iloczynu $a \cdot b$, podstawiając $a = d q_1 + r_1$ oraz $b = d q_2 + r_2$'
    why: 'Sprawdzamy, czy po wymnożeniu nawiasów wszystkie składniki zawierające $q_1$ lub $q_2$ również utworzą wielokrotność dzielnika $d$.'
  - label: Krok 3 – Iloczyn w postaci nawiasowej
    eq: 'a \cdot b = (d q_1 + r_1)(d q_2 + r_2)'
    op: 'Wymnażamy oba nawiasy każdy składnik przez każdy'
    why: 'Otrzymamy cztery składniki, z których trzy zawierają jawny czynnik $d$.'
  - label: Krok 4 – Rozwinięcie iloczynu na cztery składniki
    eq: 'a \cdot b = d^2 q_1 q_2 + d q_1 r_2 + d q_2 r_1 + r_1 r_2'
    op: 'Wyłączamy dzielnik $d$ przed nawias z pierwszych trzech składników'
    why: 'Wyrażenie w nawiasie jest sumą iloczynów liczb całkowitych, czyli liczbą całkowitą, więc pierwszy składnik nie wpływa na resztę z dzielenia przez $d$.'
  - label: Krok 5 – Postać końcowa iloczynu
    eq: 'a \cdot b = d(d q_1 q_2 + q_1 r_2 + q_2 r_1) + r_1 r_2'
    note: 'Wyrażenie $d q_1 q_2 + q_1 r_2 + q_2 r_1$ jest całkowite. Jeśli zapiszemy $r_1 r_2 = d q_3 + r$ ($0 \le r < d$), to $a \cdot b = d(d q_1 q_2 + q_1 r_2 + q_2 r_1 + q_3) + r$, więc iloczyn $a \cdot b$ ma tę samą resztę $r$ co iloczyn $r_1 r_2$.'
result: 'Przy dzieleniu przez $d$ suma $a + b$ ma taką samą resztę jak suma reszt $r_1 + r_2$, a iloczyn $a \cdot b$ ma taką samą resztę jak iloczyn reszt $r_1 \cdot r_2$. Analogicznie działa odejmowanie ($r_1 - r_2$) oraz wielokrotne mnożenie, czyli potęgowanie o wykładniku naturalnym dodatnim ($a^n$ dla $n \ge 1$ daje tę samą resztę co $r_1^n$).'
```

Na początku XIX wieku Carl Friedrich Gauss wprowadził zwięzły zapis zwany **przystawaniem modulo $d$** (lub **kongruencją**):

$$
a \equiv b \pmod{d}
$$

Czytamy to zdanie: „liczba $a$ przystaje do liczby $b$ modulo $d$”. Oznacza ono dwa równoważne fakty: liczby $a$ i $b$ dają **tę samą resztę** przy dzieleniu przez $d$, a ich różnica $a - b$ jest **podzielna przez $d$** (na przykład $17 \equiv 2 \pmod{5}$, ponieważ $17 - 2 = 15$ dzieli się przez $5$).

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
title: Wyznaczanie reszty z dzielenia liczby 3^100 przez 8
intro: 'Szukamy małej potęgi liczby $3$, która daje przy dzieleniu przez $8$ resztę równą $1$, ponieważ każda potęga jedynki jest równa $1$.'
steps:
  - label: Krok 1 – Zbadanie drugiej potęgi liczby 3
    text: 'Liczba $3^2$ wynosi $9$. Dzielimy $9$ z resztą przez $8$:'
    eq: '9 = 1 \cdot 8 + 1'
    note: 'Zatem $3^2 \equiv 1 \pmod{8}$.'
    op: 'Rozpisujemy wykładnik $100$ jako iloczyn $2 \cdot 50$ i stosujemy prawo potęgowania potęgi'
    why: 'Przedstawienie liczby $3^{100}$ jako potęgi liczby $3^2$ pozwoli natychmiast zastąpić podstawę $3^2 = 9$ jej resztą $1$.'
  - label: Krok 2 – Zapisanie 3^100 jako potęgi liczby 9
    eq: '3^{100} = (3^2)^{50}'
    op: 'Podstawiamy $3^2 = 9$ w nawiasie'
    why: 'Uwidaczniamy podstawę $9$, dla której znamy już przystawanie $9 \equiv 1 \pmod{8}$.'
  - label: Krok 3 – Podstawienie wartości 9
    eq: '(3^2)^{50} = 9^{50}'
    op: 'Zastępujemy podstawę $9$ jej resztą $1$ w rachunku modulo $8$'
    why: 'Z zasady potęgowania reszt liczba $9^{50}$ daje przy dzieleniu przez $8$ dokładnie taką samą resztę jak liczba $1^{50}$.'
  - label: Krok 4 – Zastosowanie zasady potęgowania reszt
    eq: '9^{50} \equiv 1^{50} \pmod{8}'
    op: 'Obliczamy $1^{50} = 1$'
    why: 'Liczba $1$ spełnia warunek $0 \le 1 < 8$, więc jest gotową resztą końcową.'
  - label: Krok 5 – Końcowe przystawanie
    eq: '3^{100} \equiv 1 \pmod{8}'
result: 'Reszta z dzielenia liczby $3^{100}$ przez $8$ wynosi dokładnie $1$.'
```

## Podział liczb całkowitych na klasy reszt – supermoc w dowodach podzielności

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
title: Dowód podzielności liczby n(n² + 2) przez 3 dla każdego n ∈ Z
intro: 'Wykazujemy, że dla dowolnej liczby całkowitej $n$ wyrażenie $n(n^2 + 2)$ daje się zapisać jako iloczyn liczby $3$ i pewnej liczby całkowitej.'
steps:
  - label: 'Przypadek 1 – Reszta 0: n = 3k (k ∈ Z)'
    text: 'Podstawiamy $n = 3k$ do wyrażenia $n(n^2 + 2)$:'
    eq: 'n(n^2 + 2) = 3k\bigl((3k)^2 + 2\bigr)'
    op: 'Obliczamy $(3k)^2 = 9k^2$ i zapisujemy iloczyn z liczbą $3$ na początku'
    why: 'Wystarczy wskazać, że drugi czynnik $k(9k^2 + 2)$ jest liczbą całkowitą – wtedy cały iloczyn dzieli się przez $3$.'
  - label: Przypadek 1 – Postać z czynnikiem 3
    eq: 'n(n^2 + 2) = 3 \cdot \bigl(k(9k^2 + 2)\bigr)'
    note: 'Ponieważ $k \in \mathbb{Z}$, liczba $k(9k^2 + 2)$ jest całkowita. Przypadek 1 jest udowodniony.'
    op: 'Przechodzimy do przypadku 2, czyli liczb o reszcie $1$: $n = 3k + 1$ ($k \in \mathbb{Z}$)'
    why: 'Pierwszy przypadek dotyczył wyłącznie wielokrotności trójki. Teraz badamy drugi czynnik $n^2 + 2$ dla liczb postaci $3k + 1$.'
  - label: 'Przypadek 2 – Podstawienie n = 3k + 1 do czynnika n² + 2'
    eq: 'n^2 + 2 = (3k + 1)^2 + 2'
    op: 'Rozwijamy kwadrat sumy $(3k + 1)^2 = 9k^2 + 6k + 1$ i dodajemy wyrazy wolne $1 + 2 = 3$'
    why: 'Rozwinięcie kwadratu ujawni sumę wyrazów wolnych $1 + 2$, która jest podzielna przez $3$.'
  - label: Przypadek 2 – Rozwinięcie kwadratu i redukcja wyrazów wolnych
    eq: 'n^2 + 2 = 9k^2 + 6k + 3'
    op: 'Wyłączamy wspólny czynnik $3$ przed nawias'
    why: 'Jeśli czynnik $n^2 + 2$ jest wielokrotnością trójki, to po pomnożeniu przez liczbę całkowitą $n$ cały iloczyn $n(n^2 + 2)$ również dzieli się przez $3$.'
  - label: Przypadek 2 – Wyłączenie liczby 3 przed nawias
    eq: 'n^2 + 2 = 3(3k^2 + 2k + 1)'
    note: 'Stąd $n(n^2 + 2) = 3 \cdot (3k + 1)(3k^2 + 2k + 1)$, gdzie czynnik $(3k + 1)(3k^2 + 2k + 1)$ jest całkowity, ponieważ $k \in \mathbb{Z}$. Przypadek 2 jest udowodniony.'
    op: 'Przechodzimy do ostatniego przypadku 3: $n = 3k + 2$ ($k \in \mathbb{Z}$)'
    why: 'Do wyczerpania całego zbioru $\mathbb{Z}$ pozostała już tylko klasa liczb dających resztę $2$ przy dzieleniu przez $3$.'
  - label: 'Przypadek 3 – Podstawienie n = 3k + 2 do czynnika n² + 2'
    eq: 'n^2 + 2 = (3k + 2)^2 + 2'
    op: 'Rozwijamy kwadrat sumy $(3k + 2)^2 = 9k^2 + 12k + 4$ i dodajemy wyrazy wolne $4 + 2 = 6$'
    why: 'Współczynniki $9$, $12$ oraz $6$ dzielą się przez $3$, co umożliwi wyłączenie trójki przed nawias.'
  - label: Przypadek 3 – Postać rozwinięta
    eq: 'n^2 + 2 = 9k^2 + 12k + 6'
    op: 'Wyłączamy czynnik $3$ przed nawias'
    why: 'Zamykamy ostatni przypadek jawnym przedstawieniem czynnika $n^2 + 2$ jako wielokrotności liczby $3$.'
  - label: Przypadek 3 – Wyłączenie liczby 3 przed nawias
    eq: 'n^2 + 2 = 3(3k^2 + 4k + 2)'
    note: 'Stąd $n(n^2 + 2) = 3 \cdot (3k + 2)(3k^2 + 4k + 2)$, a czynnik $(3k + 2)(3k^2 + 4k + 2)$ jest liczbą całkowitą, ponieważ $k \in \mathbb{Z}$.'
result: 'Wszystkie trzy rozłączne klasy reszt modulo $3$ wyczerpują zbiór $\mathbb{Z}$, a w każdej z nich liczba $n(n^2 + 2)$ jest całkowitą wielokrotnością liczby $3$. To kończy dowód.'
```

```callout
kind: wskazowka
title: Cztery kroki niezawodnego dowodu metodą klas reszt
text: |
  1. **Wybierz dzielnik podziału.** Najczęściej jest nim dzielnik z tezy (np. $3$ lub $4$). Jeśli teza dotyczy podzielności przez liczbę złożoną będącą iloczynem dwóch liczb względnie pierwszych (np. $6 = 2 \cdot 3$), możesz udowodnić osobno podzielność przez $2$ oraz przez $3$.
  2. **Wypisz wszystkie klasy reszt z założeniem $k \in \mathbb{Z}$.** Na przykład dla dzielnika $3$ są to $3k$, $3k + 1$ oraz $3k + 2$.
  3. **W każdym przypadku przekształć wyrażenie i wyłącz dzielnik przed nawias.** Zawsze zaznacz, dlaczego liczba stojąca w nawiasie jest całkowita.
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
steps:
  - label: Krok 1 – Zapis ogólny liczb a oraz b
    text: 'Z treści zadania istnieją liczby całkowite $k, m \in \mathbb{Z}$ takie, że:'
    eq: 'a = 5k + 3 \qquad \text{oraz} \qquad b = 5m + 4'
    op: 'Podstawiamy wyrażenia za $a$ i $b$ do badanego wyrażenia $a^2 + 3b$'
    why: 'Zastąpienie liter $a$ i $b$ ich postaciami z dzielenia przez $5$ pozwala jawnie oddzielić wielokrotności piątki od wyrazów wolnych.'
  - label: Krok 2 – Podstawienie do wyrażenia
    eq: 'a^2 + 3b = (5k + 3)^2 + 3(5m + 4)'
    op: 'Rozwijamy kwadrat sumy $(5k + 3)^2$ oraz wymnażamy nawias $3(5m + 4)$'
    why: 'Opuszczenie nawiasów pozwala zsumować wyrazy wolne i wyłączyć piątkę ze wszystkich pozostałych składników.'
  - label: Krok 3 – Opuszczenie nawiasów
    eq: 'a^2 + 3b = 25k^2 + 30k + 9 + 15m + 12'
    op: 'Dodajemy wyrazy wolne $9 + 12 = 21$ i rozbijamy $21$ na $20 + 1$'
    why: 'Liczba $21$ przekracza dzielnik $5$, więc należy wydzielić z niej największą wielokrotność piątki ($20$) oraz właściwą resztę ($1$).'
  - label: Krok 4 – Wyodrębnienie wielokrotności piątki w wyrazie wolnym
    eq: 'a^2 + 3b = 25k^2 + 30k + 15m + 20 + 1'
    op: 'Wyłączamy czynnik $5$ przed nawias z pięciu pierwszych składników'
    why: 'Otrzymujemy postać z twierdzenia o dzieleniu z resztą, w której reszta $1$ spełnia warunek $0 \le 1 < 5$.'
  - label: Krok 5 – Postać końcowa
    eq: 'a^2 + 3b = 5(5k^2 + 6k + 3m + 4) + 1'
    note: 'Wyrażenie $5k^2 + 6k + 3m + 4$ jest liczbą całkowitą, ponieważ $k, m \in \mathbb{Z}$.'
result: 'Liczba $a^2 + 3b$ przy dzieleniu przez $5$ zawsze daje resztę $1$.'
```

```reveal
title: Zadanie 2 – Jakie reszty daje kwadrat liczby całkowitej przy dzieleniu przez 4?
prompt: 'Udowodnij, że kwadrat żadnej liczby całkowitej $n \in \mathbb{Z}$ przy dzieleniu przez $4$ nie daje reszty $2$ ani reszty $3$. Następnie rozstrzygnij, czy liczba $2027$ może być kwadratem pewnej liczby całkowitej.'
hint: 'Podziel zbiór liczb całkowitych na dwie klasy: liczby parzyste ($n = 2k$) oraz nieparzyste ($n = 2k + 1$). Po podniesieniu do kwadratu czynnik $2$ zamieni się w czynnik $4$.'
steps:
  - label: 'Krok 1 – Przypadek 1: liczba parzysta n = 2k (k ∈ Z)'
    text: 'Podnosimy liczbę parzystą $n = 2k$ do kwadratu:'
    eq: 'n^2 = (2k)^2'
    op: 'Obliczamy kwadrat iloczynu $2k$'
    why: 'Podniesienie dwójki do kwadratu daje bezpośrednio czynnik $4$, ujawniając resztę równą $0$.'
  - label: Krok 2 – Wynik dla liczby parzystej
    eq: 'n^2 = 4k^2 + 0'
    note: 'Ponieważ $k^2 \in \mathbb{Z}$, kwadrat każdej liczby parzystej daje przy dzieleniu przez $4$ resztę $0$.'
    op: 'Przechodzimy do przypadku 2: liczba nieparzysta $n = 2k + 1$ ($k \in \mathbb{Z}$)'
    why: 'Liczby parzyste i nieparzyste wyczerpują cały zbiór $\mathbb{Z}$.'
  - label: 'Krok 3 – Przypadek 2: kwadrat liczby nieparzystej'
    eq: 'n^2 = (2k + 1)^2'
    op: 'Rozwijamy kwadrat sumy wzorem $(a + b)^2 = a^2 + 2ab + b^2$'
    why: 'Pierwsze dwa składniki rozwiną się do $4k^2 + 4k$, co pozwoli wyłączyć $4$ przed nawias.'
  - label: Krok 4 – Rozwinięcie kwadratu
    eq: 'n^2 = 4k^2 + 4k + 1'
    op: 'Wyłączamy czynnik $4$ przed nawias z dwóch pierwszych składników'
    why: 'Wyrażenie $k^2 + k$ jest całkowite, więc otrzymana postać jednoznacznie wskazuje resztę $1$.'
  - label: Krok 5 – Postać z dzieleniem przez 4 dla liczby nieparzystej
    eq: 'n^2 = 4(k^2 + k) + 1'
    op: 'Dzielimy liczbę $2027$ z resztą przez $4$, aby porównać jej resztę z dozwolonymi resztami $0$ i $1$'
    why: 'Jeśli reszta liczby $2027$ przy dzieleniu przez $4$ nie należy do zbioru $\{0, 1\}$, to $2027$ nie może być kwadratem żadnej liczby całkowitej.'
  - label: Krok 6 – Dzielenie liczby 2027 przez 4
    eq: '2027 = 4 \cdot 506 + 3'
result: 'Kwadrat każdej liczby całkowitej przy dzieleniu przez $4$ daje wyłącznie resztę $0$ albo $1$, nigdy $2$ ani $3$. Ponieważ $2027$ daje przy dzieleniu przez $4$ resztę $3$, liczba $2027$ nie jest kwadratem żadnej liczby całkowitej.'
```

```reveal
title: Zadanie 3 – Podzielność przez 8 dla liczb nieparzystych
prompt: 'Udowodnij, że dla każdej liczby całkowitej nieparzystej $n$ liczba $n^2 - 1$ jest podzielna przez $8$.'
hint: 'Zapisz $n = 2k + 1$ ($k \in \mathbb{Z}$), uprość $n^2 - 1$ do postaci $4k(k + 1)$, a następnie rozważ parzystość liczby $k$ (przypadki $k = 2m$ oraz $k = 2m + 1$ dla $m \in \mathbb{Z}$).'
steps:
  - label: Krok 1 – Zapis dowolnej liczby nieparzystej
    text: 'Niech $n = 2k + 1$ dla pewnej liczby całkowitej $k \in \mathbb{Z}$. Podstawiamy tę postać do $n^2 - 1$:'
    eq: 'n^2 - 1 = (2k + 1)^2 - 1'
    op: 'Rozwijamy kwadrat sumy $(2k + 1)^2$ i redukujemy wyrazy wolne $1 - 1$'
    why: 'Zredukowanie jedynek pozwoli wyłączyć czynnik $4k$ przed nawias.'
  - label: Krok 2 – Postać po redukcji wyrazów wolnych
    eq: 'n^2 - 1 = 4k^2 + 4k'
    op: 'Wyłączamy wspólny czynnik $4k$ przed nawias'
    why: 'Mamy już czynnik $4$. Do podzielności przez $8 = 4 \cdot 2$ wystarczy pokazać, że iloczyn dwóch kolejnych liczb całkowitych $k(k + 1)$ jest zawsze parzysty.'
  - label: Krok 3 – Postać iloczynowa
    eq: 'n^2 - 1 = 4k(k + 1)'
    op: 'Badamy przypadek A: przyjmujemy $k = 2m$ ($m \in \mathbb{Z}$) i podstawiamy do iloczynu $4k(k + 1)$, dostając $4 \cdot 2m(2m + 1)$'
    why: 'Rozbijamy dowolną liczbę całkowitą $k$ na dwie klasy reszt modulo $2$ – zaczynamy od liczb parzystych.'
  - label: 'Krok 4 – Przypadek A: podstawienie k = 2m'
    eq: '4k(k + 1) = 8m(2m + 1)'
    note: 'Liczba $m(2m + 1)$ jest całkowita, więc w przypadku A liczba $n^2 - 1$ dzieli się przez $8$.'
    op: 'Badamy przypadek B: liczba $k$ jest nieparzysta, czyli $k = 2m + 1$ ($m \in \mathbb{Z}$)'
    why: 'Sprawdzenie drugiego przypadku wyczerpuje wszystkie możliwe wartości całkowite liczby $k$.'
  - label: 'Krok 5 – Przypadek B: podstawienie k = 2m + 1'
    eq: '4k(k + 1) = 4(2m + 1)(2m + 2)'
    op: 'Wyłączamy czynnik $2$ z drugiego nawiasu $(2m + 2) = 2(m + 1)$ i mnożymy wyłączoną dwójkę przez $4$'
    why: 'Iloczyn $4 \cdot 2$ daje szukany dzielnik $8$ przed wyrażeniem całkowitym.'
  - label: 'Krok 6 – Postać końcowa w przypadku B'
    eq: '4k(k + 1) = 8(2m + 1)(m + 1)'
    note: 'Liczba $(2m + 1)(m + 1)$ jest całkowita, więc również w przypadku B liczba $n^2 - 1$ dzieli się przez $8$.'
result: 'W obu wyczerpujących przypadkach wykazaliśmy, że $n^2 - 1$ jest całkowitą wielokrotnością liczby $8$. Zatem dla każdej nieparzystej liczby całkowitej $n$ liczba $n^2 - 1$ jest podzielna przez $8$.'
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
