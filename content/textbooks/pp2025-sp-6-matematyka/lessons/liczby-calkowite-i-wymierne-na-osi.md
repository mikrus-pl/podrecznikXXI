---
title: 'Liczby ujemne i wymierne: oś, znaki i odległość'
requirements: ["kl4-6.III.2", "kl4-6.III.3", "kl4-6.III.4", "kl4-6.IV.7", "kl4-6.V.7"]
minutes: 45
status: szkic
goals:
  - 'zaznaczysz i porównasz ułamki dodatnie oraz ujemne na osi liczbowej,'
  - 'wykonasz dodawanie i odejmowanie liczb wymiernych, korzystając z intuicji temperatury i salda konta,'
  - 'pomnożysz i podzielisz proste liczby wymierne ze znakami bez pomyłek,'
  - 'obliczysz odległość między dwiema liczbami na osi liczbowej (także po różnych stronach zera).'
keywords: [liczby wymierne, liczby ujemne, liczby przeciwne, oś liczbowa, porównywanie ułamków ujemnych, reguła znaków, odległość na osi]
---

## Zima w Tatrach i saldo w grze

Wyobraź sobie zimowy poranek w górach. W Zakopanem termometr pokazuje **$-6{,}5\ ^\circ\text{C}$**, a na Kasprowym Wierchu **$-11{,}5\ ^\circ\text{C}$**. W południe w Zakopanem ociepliło się o $8\ ^\circ\text{C}$. W tym samym czasie na Żuławach Wiślanych punkt terenowy leży na wysokości $-1{,}8\ \text{m n.p.m.}$ (poniżej poziomu morza).

Do opisu takich sytuacji nie wystarczą same liczby całkowite ani same ułamki dodatnie – potrzebujemy **liczb wymiernych** dodatnich, zera oraz ujemnych!

```callout
kind: definicja
title: Liczby wymierne i liczby przeciwne
text: |
  - **Liczba wymierna** to każda liczba, którą można zapisać w postaci ułamka (ilorazu liczby całkowitej i dodatniej liczby naturalnej). Należą tu wszystkie liczby całkowite (np. $-5 = -\frac{5}{1}$, $0$), ułamki zwykłe i dziesiętne skończone oraz okresowe – zarówno dodatnie, jak i ujemne.
  - **Liczby przeciwne** leżą na osi liczbowej po przeciwnych stronach zera, w **takiej samej odległości od zera** (np. $2{,}5$ i $-2{,}5$ albo $\frac{3}{4}$ i $-\frac{3}{4}$). Ich suma zawsze wynosi $0$.
```

## Oś liczbowa i pułapka ułamków ujemnych

Na osi liczbowej obowiązuje jedna, absolutnie niezawodna zasada: **większa liczba leży zawsze bardziej na prawo**!

Dlatego przy liczbach dodatnich większa jest ta, która leży dalej od zera (np. $\frac{3}{4} > \frac{1}{2}$). Ale po lewej stronie zera sytuacja **odwraca się jak w lustrze**!

Sprawdźmy słynne pytanie: **dlaczego $-\frac{1}{2} > -\frac{3}{4}$?**

```scene
model: matematyka/lupa-na-osi
title: Ćwiartki po lewej stronie zera
caption: 'Oś od −1 do 0 podzielona na ćwiartki. Przeciągnij zielony punkt – pod osią widać, która z dwóch liczb jest większa. Większa leży zawsze bardziej na prawo.'
height: 420
params: { od: -1, do: 0, podzial: 4, lupa: false, punkt: -0.5, drugi: -0.75, skoki: false, wskaz: "" }
steps:
  - title: Ćwiartki na minusie
    text: 'Odcinek od $-1$ do $0$ dzielimy na $4$ równe części. Jedna działka to $\frac{1}{4} = 0{,}25$.'
    focus: dzialka
    state: { od: -1, do: 0, podzial: 4, lupa: false, punkt: -0.25, drugi: -2, skoki: false, wskaz: dzialka }
  - title: Minus jedna druga
    text: 'Od zera w lewo **dwie** ćwiartki: punkt $-\frac{2}{4} = -\frac{1}{2} = -0{,}5$.'
    focus: punkt
    state: { od: -1, do: 0, podzial: 4, lupa: false, punkt: -0.5, drugi: -2, skoki: false, wskaz: "" }
  - title: Minus trzy czwarte
    text: 'Do $-\frac{3}{4} = -0{,}75$ trzeba zejść aż **trzy** ćwiartki w lewo – głębiej w stronę mrozu (biały punkt).'
    focus: drugi
    state: { od: -1, do: 0, podzial: 4, lupa: false, punkt: -0.5, drugi: -0.75, skoki: false, wskaz: "" }
  - title: Bliżej zera = większa
    text: '$-0{,}5$ leży bardziej na prawo, więc $-\frac{1}{2} > -\frac{3}{4}$. Przeciągnij zielony punkt i sprawdź inne ćwiartki.'
    state: { od: -1, do: 0, podzial: 4, lupa: false, punkt: -0.5, drugi: -0.75, skoki: false, wskaz: "" }
parts:
  - id: os
    name: Oś liczbowa
    text: 'Grube kreski to liczby całkowite $-1$ i $0$, cieńsze – kolejne ćwiartki.'
  - id: dzialka
    name: Działka
    text: 'Odstęp między sąsiednimi kreskami: $\frac{1}{4} = 0{,}25$.'
  - id: punkt
    name: Zielony punkt
    text: 'Przeciągnij go. W dymku widać, w jakim miejscu osi stoi.'
  - id: drugi
    name: Biały punkt
    text: 'Druga liczba do porównania: $-\frac{3}{4} = -0{,}75$.'
```
- Zamieńmy $-\frac{1}{2}$ na ćwiartki: $-\frac{1}{2} = -\frac{2}{4}$, co w zapisie dziesiętnym wynosi $-0{,}5$. Drugi ułamek to $-\frac{3}{4} = -0{,}75$.
- Od zera w lewo do $-\frac{1}{2}$ robimy tylko **dwa** kroki po ćwiartce, a do $-\frac{3}{4}$ musimy zejść aż **trzy** kroki w lewo – głębiej w stronę mrozu!
- Pomyśl o temperaturze: przy $-0{,}5\ ^\circ\text{C}$ jest cieplej niż przy $-0{,}75\ ^\circ\text{C}$. Pomyśl o pieniądzach: dług $50\ \text{gr}$ to lepsza sytuacja niż dług $75\ \text{gr}$.

Ponieważ $-\frac{1}{2}$ leży na osi **bliżej zera (bardziej na prawo)** niż $-\frac{3}{4}$, mamy:
$$
-\frac{1}{2} > -\frac{3}{4}
$$

```callout
kind: uwaga
title: Lustrzane odbicie po stronie minusów
text: |
  Wśród dwóch liczb ujemnych **większa jest ta, która leży bliżej zera**!
  - Ponieważ $1{,}2 > 1{,}05$, po dopisaniu minusów znak się odwraca: **$-1{,}2 < -1{,}05$**.
  - Ponieważ $\frac{3}{4} > \frac{1}{2}$, po dopisaniu minusów mamy: **$-\frac{3}{4} < -\frac{1}{2}$**.
```

## Dodawanie i odejmowanie: termometr i saldo konta

Dodawanie i odejmowanie liczb ze znakami staje się dziecinnie proste, gdy zamiast suchych regułek wyobrazisz sobie **temperaturę** (ocieplenie = w prawo, ochłodzenie = w lewo) albo **saldo konta** (plus = gotówka, minus = dług).

1. **Dodawanie liczb o tym samym znaku** (dwa ochłodzenia albo dwa długi sumują się):

   $$
   -2{,}4 + (-1{,}6) = -4
   $$

   $$
   -\frac{2}{5} + \left(-\frac{1}{5}\right) = -\frac{3}{5}
   $$

2. **Dodawanie liczb o różnych znakach** (wygrywa silniejsza strona, a wynik to różnica odległości od zera):
   - W Zakopanem było $-6{,}5\ ^\circ\text{C}$ i ociepliło się o $8\ ^\circ\text{C}$: najpierw $6{,}5$ stopnia zużywasz na dojście do zera, a zostaje $1{,}5$ stopnia na plusie!

     $$
     -6{,}5 + 8 = 1{,}5
     $$

   - Z ułamkami zwykłymi sprowadzamy najpierw ułamki do wspólnego mianownika (zobacz przykład 1 poniżej).
3. **Odejmowanie to dodanie liczby przeciwnej** – szczególnie ważne przy **dwóch minusach obok siebie**!
   Dlaczego $3 - (-5)$ daje tyle samo co $3 + 5$, czyli $8$?
   Wyobraź sobie, że masz na koncie w grze $3$ punkty, a w zapisie kary widnieje $-5$ punktów. Jeśli sędzia **odejmie (anuluje)** karę $-5$, Twój wynik **rośnie** o $5$ punktów!

```derivation
title: 'Przykład 1 – dodawanie ułamków o różnych znakach'
task: '\frac{1}{2} + \left(-\frac{3}{4}\right)'
idea: 'Ułamki dodajemy, gdy mają ten sam mianownik, więc najpierw zamieniamy $\frac{1}{2}$ na ćwiartki. Przy różnych znakach wygrywa liczba dalsza od zera, a wynik to różnica odległości od zera.'
steps:
  - eq: '\frac{1}{2} + \left(-\frac{3}{4}\right)'
    op: 'Rozszerzamy $\frac{1}{2}$ przez $2$'
    why: 'Mnożymy licznik i mianownik przez $2$ – to ta sama część całości, tylko pocięta na mniejsze kawałki: $\frac{1}{2} = \frac{2}{4}$.'
  - eq: '\frac{2}{4} + \left(-\frac{3}{4}\right)'
    op: 'Dodajemy liczniki: $2 + (-3)$'
    why: 'Wygrywa minus, bo $\frac{3}{4}$ leży dalej od zera niż $\frac{2}{4}$. Wynik to różnica odległości od zera: $3 - 2 = 1$ ćwiartka.'
  - eq: '-\frac{1}{4}'
final: '\frac{1}{2} + \left(-\frac{3}{4}\right) = -\frac{1}{4}'
```

```derivation
title: 'Przykład 2 – odejmowanie liczb ujemnych i ułamków'
intro: 'Zastosujmy zasadę zamiany odejmowania na dodawanie liczby przeciwnej w dwóch przykładach.'
idea: 'Odejmowanie to dodawanie liczby przeciwnej: zamiast odjąć liczbę, dodajemy ją z odwrotnym znakiem. Potem liczymy jak przy dodawaniu.'
parts:
  - label: 'a) Dwa minusy przy ułamkach dziesiętnych'
    task: '-1{,}2 - (-0{,}7)'
    steps:
      - eq: '-1{,}2 - (-0{,}7)'
        op: 'Zamieniamy odejmowanie liczby ujemnej na dodawanie'
        why: 'Odjąć dług $0{,}7$ to tak, jakby ktoś ten dług anulował – saldo rośnie o $0{,}7$, czyli dodajemy $0{,}7$.'
      - eq: '-1{,}2 + 0{,}7'
        op: 'Liczymy różnicę $1{,}2 - 0{,}7$ i ustalamy znak'
        why: 'Znaki są różne: wygrywa liczba dalsza od zera. $1{,}2 > 0{,}7$, więc wynik jest ujemny, a jego odległość od zera to różnica $0{,}5$.'
      - eq: '-0{,}5'
    final: '-1{,}2 - (-0{,}7) = -0{,}5'
  - label: 'b) Ułamki zwykłe po tej samej stronie zera'
    task: '-\frac{1}{3} - \frac{1}{6}'
    steps:
      - eq: '-\frac{1}{3} - \frac{1}{6}'
        op: 'Rozszerzamy $-\frac{1}{3}$ przez $2$'
        why: 'Ułamki dodajemy i odejmujemy przy tym samym mianowniku. $\frac{1}{3} = \frac{2}{6}$ – ta sama część całości, pocięta na mniejsze kawałki.'
      - eq: '-\frac{2}{6} - \frac{1}{6}'
        op: 'Odejmowanie zamieniamy na dodawanie liczby przeciwnej'
        why: 'Odjąć $\frac{1}{6}$ to dodać $-\frac{1}{6}$ – w obu przypadkach idziemy na osi o $\frac{1}{6}$ w lewo.'
      - eq: '-\frac{2}{6} + \left(-\frac{1}{6}\right)'
        op: 'Dodajemy liczniki: $-2 + (-1) = -3$'
        why: 'Obie liczby są ujemne – dwa kroki w lewo na osi się sumują, tak jak dwa długi.'
      - eq: '-\frac{3}{6}'
        op: 'Skracamy ułamek przez $3$'
        why: 'Dzielimy licznik i mianownik przez tę samą liczbę – ułamek oznacza wtedy tę samą część, tylko zapisaną prościej.'
      - eq: '-\frac{1}{2}'
    final: '-\frac{1}{3} - \frac{1}{6} = -\frac{1}{2}'
```

```callout
kind: zapamietaj
title: Szybkie uproszczenie podwójnych znaków
text: |
  - $a + (-b) = a - b$ (dodanie długu zmniejsza saldo),
  - $a - (-b) = a + b$ (anulowanie długu zwiększa saldo!).
```

## Mnożenie i dzielenie ze znakami – skąd bierze się reguła?

Łatwo zrozumieć, że $3 \cdot (-2)$ to suma $(-2) + (-2) + (-2)$, czyli $-6$ (trzy razy po dwa złote długu to sześć złotych długu). Ale dlaczego $(-1) \cdot (-2) = +2$?

Spójrz na piękną regularność w tej kolumnie – za każdym razem zmniejszamy pierwszy czynnik o $1$, a wynik **rośnie o $2$**:
- $3 \cdot (-2) = -6$
- $2 \cdot (-2) = -4$ (o $2$ więcej)
- $1 \cdot (-2) = -2$ (o $2$ więcej)
- $0 \cdot (-2) = 0$ (o $2$ więcej)
- $(-1) \cdot (-2) = +2$ (dalej o $2$ więcej!)
- $(-2) \cdot (-2) = +4$ (dalej o $2$ więcej!)

Ponieważ dzielenie jest działaniem odwrotnym do mnożenia, obowiązuje w nim **dokładnie ta sama reguła znaków**!

| Znak pierwszej liczby | Znak drugiej liczby | Znak iloczynu i ilorazu | Przykład |
| :---: | :---: | :---: | :--- |
| $+$ | $+$ | **$+$** (takie same) | $0{,}4 \cdot 5 = 2$ |
| $-$ | $-$ | **$+$** (takie same) | $\left(-\frac{2}{3}\right) \cdot \left(-\frac{3}{4}\right) = \frac{1}{2}$ |
| $+$ | $-$ | **$-$** (różne) | $6 : (-1{,}5) = -4$ |
| $-$ | $+$ | **$-$** (różne) | $(-4{,}5) : 0{,}5 = -9$ |

```callout
kind: wskazowka
title: Licz w dwóch spokojnych krokach
text: |
  Przy mnożeniu i dzieleniu liczb ze znakami zawsze rozdzielaj zadanie na dwa kroki:
  1. Najpierw ustal **znak wyniku** (takie same znaki → plus, różne znaki → minus).
  2. Potem pomnóż lub podziel **same liczby bez znaków**!

  Przykład: $(-6) : \left(-\frac{3}{2}\right)$ → dwa minusy dają plus → $6 \cdot \frac{2}{3} = 4$. Wynik to **$4$**!
```

## Odległość dwóch liczb na osi liczbowej

Wróćmy do zimowego poranka w Tatrach: w Zakopanem było $-6{,}5\ ^\circ\text{C}$, a na Kasprowym Wierchu $-11{,}5\ ^\circ\text{C}$. Jaka była różnica temperatur (czyli odległość między tymi punktami na osi liczbowej)?

Zacznijmy od liczb całkowitych – z ułamkami działa to dokładnie tak samo.

```scene
model: matematyka/termometr-i-os
title: Odległość przez zero
caption: 'Przeciągaj oba punkty albo przesuwaj suwaki – co pół kratki. Łuki to skoki co jedną kratkę, klamry pod osią – części odległości po obu stronach zera.'
height: 460
params: { min: -12, max: 4, krok: 0.5, tryb: odleglosc, poziomo: true }
controls:
  - { id: a, label: Pierwsza liczba, type: slider, min: -12, max: 4, step: 0.5, value: -5 }
  - { id: b, label: Druga liczba, type: slider, min: -12, max: 4, step: 0.5, value: 3 }
  - { id: poziomo, label: Połóż termometr, type: toggle, value: true }
steps:
  - title: Termometr i oś
    text: 'Na termometrze wyżej = cieplej. Po położeniu termometru „wyżej” zamienia się w „dalej w prawo”.'
    focus: zwrot
    state: { a: -5, b: 3, poziomo: false }
  - title: Od −5 do 3
    text: 'Policzmy skoki od $-5$ do $3$: najpierw $5$ kratek do zera, potem jeszcze $3$ – razem $8$.'
    focus: odleglosc
    state: { a: -5, b: 3, poziomo: true }
  - title: Większa minus mniejsza
    text: 'To samo daje odejmowanie: $3 - (-5) = 3 + 5 = 8$. Odejmowanie liczby ujemnej to dodanie liczby przeciwnej.'
    state: { a: -5, b: 3, poziomo: true }
  - title: Po jednej stronie zera
    text: 'Gdy obie liczby są ujemne, nie przechodzimy przez zero: od $-9$ do $-4$ jest $9 - 4 = 5$ kratek, tak jak $-4 - (-9) = 5$.'
    state: { a: -9, b: -4, poziomo: true }
  - title: Zakopane i Kasprowy Wierch
    text: 'Teraz z ułamkami: $-11{,}5\ ^\circ\text{C}$ i $-6{,}5\ ^\circ\text{C}$. Obie liczby są ujemne, więc nie przechodzimy przez zero: $11{,}5 - 6{,}5 = 5$, tak jak $-6{,}5 - (-11{,}5) = 5$. Różnica temperatur to $5\ ^\circ\text{C}$.'
    state: { a: -11.5, b: -6.5, poziomo: true }
  - title: W południe w Zakopanem
    text: 'Ociepliło się o $8\ ^\circ\text{C}$: od $-6{,}5$ do $1{,}5$. Najpierw $6{,}5$ kratki do zera, potem jeszcze $1{,}5$ – razem $8$, czyli $-6{,}5 + 8 = 1{,}5$.'
    state: { a: -6.5, b: 1.5, poziomo: true }
  - title: Twoja kolej
    text: 'Ustaw punkty $-7$ i $2$. Ile kratek je dzieli? Sprawdź odejmowaniem: większa minus mniejsza.'
    state: { a: -1, b: 1, poziomo: true }
parts:
  - id: zero
    name: Zero
    text: 'Granica między liczbami ujemnymi i dodatnimi.'
  - id: punkt
    name: Pierwsza liczba
    text: 'Przeciągnij ją po osi.'
  - id: drugi
    name: Druga liczba
    text: 'Też da się ją przeciągać.'
  - id: odleglosc
    name: Odległość
    text: 'Skoki co jedną kratkę i klamry. Gdy po drodze jest zero, odległość rozpada się na dwie części.'
  - id: zwrot
    name: Zwrot osi
    text: 'W tę stronę liczby rosną: na termometrze w górę, na osi w prawo.'
```

**Odległość** na osi to długość odcinka między dwoma punktami – dlatego jest **zawsze liczbą nieujemną** (większą od zera lub równą $0$, gdy oba punkty leżą w tym samym miejscu).

```steps
title: Jak obliczyć odległość dwóch liczb na osi?
steps:
  - icon: 🧭
    title: 'Krok 1: Wskaż większą i mniejszą liczbę'
    text: 'Większa liczba leży bardziej na prawo na osi. Przykład: między $-11{,}5$ a $-6{,}5$ większa jest $-6{,}5$.'
  - icon: 📏
    title: 'Krok 2: Od większej odejmij mniejszą'
    text: 'Obliczamy różnicę: $\text{większa} - \text{mniejsza}$. Tu od $-6{,}5$ odejmujemy $-11{,}5$, czyli liczymy $-6{,}5 + 11{,}5 = 5$.'
  - icon: 🔍
    title: 'Krok 3: Gdy liczby leżą po przeciwnych stronach zera'
    text: 'Możesz dodać ich odległości od zera! Między $-3{,}5$ a $2{,}5$ mamy $3{,}5$ kroku do zera i jeszcze $2{,}5$ kroku za zerem – zamiast $2{,}5 - (-3{,}5)$ liczymy po prostu $2{,}5 + 3{,}5 = 6$.'
done: Odległość na osi jest zawsze policzona bezbłędnie!
```

```derivation
title: 'Przykład – odległość między ułamkami na osi liczbowej'
intro: 'Obliczmy odległość między liczbami $-\frac{3}{4}$ oraz $\frac{1}{2}$. Większa liczba to $\frac{1}{2}$, więc odejmujemy od niej $-\frac{3}{4}$.'
task: '\frac{1}{2} - \left(-\frac{3}{4}\right)'
idea: 'Odległość na osi to większa liczba minus mniejsza. Odejmowanie liczby ujemnej zamieniamy na dodawanie, a ułamki dodajemy przy wspólnym mianowniku.'
steps:
  - eq: '\frac{1}{2} - \left(-\frac{3}{4}\right)'
    op: 'Zamieniamy odejmowanie liczby ujemnej na dodawanie'
    why: 'Na osi widać to od razu: od $-\frac{3}{4}$ do zera są $\frac{3}{4}$, a od zera do $\frac{1}{2}$ jeszcze $\frac{1}{2}$ – obie części trzeba dodać.'
  - eq: '\frac{1}{2} + \frac{3}{4}'
    op: 'Rozszerzamy $\frac{1}{2}$ przez $2$'
    why: 'Ćwiartki dodajemy do ćwiartek, więc zapisujemy $\frac{1}{2}$ jako $\frac{2}{4}$.'
  - eq: '\frac{2}{4} + \frac{3}{4}'
    op: 'Dodajemy liczniki'
  - eq: '\frac{5}{4}'
    op: 'Wyłączamy całości'
    why: 'Cztery ćwiartki to jedna całość, więc z $\frac{5}{4}$ jest $1$ całość i zostaje $\frac{1}{4}$.'
  - eq: '1\frac{1}{4}'
final: '\frac{1}{2} - \left(-\frac{3}{4}\right) = 1\frac{1}{4}'
result: 'Odległość między $-\frac{3}{4}$ a $\frac{1}{2}$ wynosi dokładnie **$1\frac{1}{4}$** jednostki!'
```

## Poćwicz w praktyce

```match
title: 'Połącz wyrażenie z jego poprawnym wynikiem'
pairs:
  - { left: '$-3{,}5 + 5$', right: '$1{,}5$' }
  - { left: '$-2{,}4 - (-1{,}4)$', right: '$-1$' }
  - { left: '$(-0{,}5) \cdot (-8)$', right: '$4$' }
  - { left: 'odległość między $-4$ i $2{,}5$', right: '$6{,}5$' }
  - { left: '$\left(-\frac{3}{4}\right) : \frac{1}{4}$', right: '$-3$' }
```

```reveal
title: 'Zadanie 1 – ustaw liczby od najmniejszej do największej'
prompt: 'Uporządkuj rosnąco liczby wymierne: $-\frac{3}{4}$, $-0{,}6$, $-\frac{1}{2}$, $-1{,}1$, $0{,}2$.'
hint: 'Zamień wszystkie ułamki zwykłe na dziesiętne i pamiętaj, że im głębiej na minus, tym liczba jest mniejsza.'
idea: 'Liczby łatwiej porównać w jednym zapisie, więc ułamki zwykłe zamieniamy na dziesiętne. Wśród liczb ujemnych mniejsza jest ta, która leży dalej od zera.'
steps:
  - eq: '-\frac{3}{4} = -0{,}75, \qquad -\frac{1}{2} = -0{,}5'
    op: 'Ustawiamy wszystkie liczby na osi od lewej do prawej'
    why: 'Im dalej w lewo od zera, tym liczba mniejsza: $-1{,}1$ leży najdalej, a jedyna dodatnia liczba, $0{,}2$, stoi na końcu.'
  - eq: '-1{,}1 < -0{,}75 < -0{,}6 < -0{,}5 < 0{,}2'
    op: 'Wracamy do zapisów z treści zadania'
final: '-1{,}1 < -\frac{3}{4} < -0{,}6 < -\frac{1}{2} < 0{,}2'
```

```reveal
title: 'Zadanie 2 – dodawanie i odejmowanie ze znakami'
prompt: 'Oblicz: (a) $-4{,}2 + 1{,}7$, (b) $-\frac{5}{6} - \left(-\frac{1}{3}\right)$.'
hint: 'W (b) zamień podwójny minus na plus i sprowadź ułamki do wspólnego mianownika $6$.'
parts:
  - label: 'a)'
    task: '-4{,}2 + 1{,}7'
    idea: 'Znaki są różne: wygrywa liczba dalsza od zera, a wynik to różnica odległości od zera. Jak na termometrze – z $-4{,}2^\circ$ ociepla się o $1{,}7^\circ$, ale do zera nie dochodzi.'
    steps:
      - eq: '-4{,}2 + 1{,}7'
        op: 'Liczymy $4{,}2 - 1{,}7$ i dajemy znak minus'
        why: 'Minus wygrywa, bo $4{,}2 > 1{,}7$ – liczba ujemna leży dalej od zera.'
      - eq: '-2{,}5'
    final: '-4{,}2 + 1{,}7 = -2{,}5'
  - label: 'b)'
    task: '-\frac{5}{6} - \left(-\frac{1}{3}\right)'
    idea: 'Odejmowanie liczby ujemnej to dodawanie liczby przeciwnej. Potem sprowadzamy ułamki do wspólnego mianownika $6$.'
    steps:
      - eq: '-\frac{5}{6} - \left(-\frac{1}{3}\right)'
        op: 'Zamieniamy dwa minusy obok siebie na plus'
        why: 'Odjąć liczbę ujemną to dodać liczbę przeciwną – jak anulowanie długu, po którym saldo rośnie.'
      - eq: '-\frac{5}{6} + \frac{1}{3}'
        op: 'Rozszerzamy $\frac{1}{3}$ do szóstych części'
        why: 'Ułamki dodajemy przy tym samym mianowniku: $\frac{1}{3} = \frac{2}{6}$.'
      - eq: '-\frac{5}{6} + \frac{2}{6}'
        op: 'Dodajemy liczniki: $-5 + 2 = -3$'
        why: 'Mianownik $6$ zostaje – mówi tylko, na ile części dzielimy całość. Minus wygrywa, bo $5 > 2$.'
      - eq: '-\frac{3}{6}'
        op: 'Skracamy ułamek przez $3$'
      - eq: '-\frac{1}{2}'
    final: '-\frac{5}{6} - \left(-\frac{1}{3}\right) = -\frac{1}{2}'
```

```reveal
title: 'Zadanie 3 – mnożenie i dzielenie liczb wymiernych'
prompt: 'Oblicz: (a) $(-1{,}5) \cdot (-4)$, (b) $3{,}6 : (-0{,}9)$, (c) $\left(-\frac{4}{5}\right) : \frac{2}{5}$.'
hint: 'Najpierw ustal znak wyniku, a dopiero potem policz wartość bez znaków.'
idea: 'Najpierw znak, potem wartość: takie same znaki dają wynik dodatni, różne – ujemny. Wartość liczymy tak, jakby znaków nie było.'
parts:
  - label: 'a)'
    task: '(-1{,}5) \cdot (-4)'
    idea: 'Dwa minusy – znaki takie same – więc wynik jest dodatni. Zostaje policzyć $1{,}5 \cdot 4$.'
    steps:
      - eq: '1{,}5 \cdot 4 = 6'
    final: '(-1{,}5) \cdot (-4) = 6'
  - label: 'b)'
    task: '3{,}6 : (-0{,}9)'
    idea: 'Znaki różne, więc wynik jest ujemny. Zostaje policzyć $3{,}6 : 0{,}9$.'
    steps:
      - eq: '3{,}6 : (-0{,}9) = -(3{,}6 : 0{,}9)'
        op: 'Mnożymy dzielną i dzielnik przez $10$'
        why: 'Iloraz się nie zmienia, gdy obie liczby pomnożymy przez to samo. Przecinek przesuwa się o jedno miejsce w prawo i dzielimy już liczby całkowite.'
      - eq: '-(36 : 9) = -4'
    final: '3{,}6 : (-0{,}9) = -4'
  - label: 'c)'
    task: '\left(-\frac{4}{5}\right) : \frac{2}{5}'
    idea: 'Znaki różne, więc wynik jest ujemny. Dzielenie przez ułamek zamieniamy na mnożenie przez jego odwrotność.'
    steps:
      - eq: '\left(-\frac{4}{5}\right) : \frac{2}{5} = -\left(\frac{4}{5} : \frac{2}{5}\right)'
        op: 'Mnożymy przez odwrotność $\frac{5}{2}$'
        why: 'Dzielenie przez ułamek to mnożenie przez ułamek odwrócony – licznik i mianownik zamieniają się miejscami.'
      - eq: '-\left(\frac{4}{5} \cdot \frac{5}{2}\right)'
        op: 'Skracamy $5$ z $5$ oraz $4$ z $2$'
        why: 'Skracanie przed mnożeniem od razu daje małe liczby: zostaje $\frac{2}{1} \cdot \frac{1}{1}$.'
      - eq: '-2'
    final: '\left(-\frac{4}{5}\right) : \frac{2}{5} = -2'
```

```reveal
title: 'Zadanie 4 – odległość i punkt w połowie drogi'
prompt: 'Na osi liczbowej zaznaczono punkty $A = -4{,}5$ oraz $B = 2{,}5$. Oblicz odległość między punktami $A$ i $B$, a następnie znajdź liczbę leżącą dokładnie w połowie między nimi.'
hint: 'Najpierw odejmij mniejszą liczbę od większej. Połowę tej odległości dodaj do punktu $A$ (albo odejmij od $B$).'
parts:
  - label: 'a) Odległość między $A$ i $B$'
    idea: 'Odległość na osi to większa liczba minus mniejsza.'
    steps:
      - eq: '2{,}5 - (-4{,}5)'
        op: 'Zamieniamy odejmowanie liczby ujemnej na dodawanie'
        why: 'Na osi: od $-4{,}5$ do zera jest $4{,}5$, a od zera do $2{,}5$ jeszcze $2{,}5$ – obie części się dodają.'
      - eq: '2{,}5 + 4{,}5 = 7'
    final: '2{,}5 - (-4{,}5) = 7'
  - label: 'b) Liczba w połowie drogi'
    idea: 'Środek odcinka $AB$ leży w połowie odległości od każdego końca. Od $A$ idziemy więc w prawo o połowę odległości.'
    steps:
      - eq: '7 : 2 = 3{,}5'
        op: 'Przesuwamy się od $A = -4{,}5$ o $3{,}5$ w prawo'
        why: 'Ruch w prawo na osi to dodawanie. Znaki są różne, a $4{,}5 > 3{,}5$, więc wynik wyjdzie ujemny.'
      - eq: '-4{,}5 + 3{,}5 = -1'
        note: 'Sprawdzenie z drugiej strony: $2{,}5 - 3{,}5 = -1$ – zgadza się!'
    final: '\text{w połowie drogi leży } -1'
```

## Sprawdź się

```quiz
title: 'Sprawdź liczby ujemne, znaki i odległość na osi'
questions:
  - question: 'Która nierówność jest prawdziwa?'
    options:
      - text: '$-\frac{1}{2} > -\frac{3}{4}$'
        correct: true
      - text: '$-\frac{1}{2} < -\frac{3}{4}$'
        feedback: 'Zamień na zapis dziesiętny: -0,5 leży bliżej zera (bardziej na prawo) niż -0,75.'
      - text: '$-2{,}4 > -2{,}1$'
        feedback: 'Temperatura -2,4 °C jest niższa niż -2,1 °C, więc -2,4 < -2,1.'
      - text: '$-0{,}3 < -0{,}8$'
        feedback: 'Po stronie minusów mniejsza jest liczba leżąca dalej od zera (-0,8).'
    explanation: 'Na osi liczbowej $-\frac{1}{2} = -0{,}5$ leży bardziej na prawo niż $-\frac{3}{4} = -0{,}75$, dlatego $-\frac{1}{2} > -\frac{3}{4}$.'
  - question: 'Rano temperatura wynosiła $-3{,}5\ ^\circ\text{C}$, a wieczorem spadła do $-8\ ^\circ\text{C}$. O ile stopni się ochłodziło?'
    options:
      - text: 'o $4{,}5\ ^\circ\text{C}$'
        correct: true
      - text: 'o $11{,}5\ ^\circ\text{C}$'
        feedback: 'Obie temperatury są poniżej zera – nie dodajemy $3{,}5 + 8$, tylko szukamy różnicy między nimi.'
      - text: 'o $5{,}5\ ^\circ\text{C}$'
        feedback: 'Sprawdź: $-3{,}5 - 5{,}5 = -9\ ^\circ\text{C}$, a nie $-8\ ^\circ\text{C}$.'
      - text: 'o $3{,}5\ ^\circ\text{C}$'
        feedback: 'Spadek o $3{,}5$ stopnia dałby $-7\ ^\circ\text{C}$.'
    explanation: |
      Liczymy odległość na osi (większa temperatura minus mniejsza):

      $$
      -3{,}5 - (-8)
      $$

      $$
      -3{,}5 + 8 = 4{,}5\ ^\circ\text{C}
      $$
  - question: 'Oblicz wartość wyrażenia $-2{,}5 - (-4{,}1)$.'
    options:
      - text: '$1{,}6$'
        correct: true
      - text: '$-6{,}6$'
        feedback: 'Dwa minusy obok siebie zamieniają się w plus: $-2{,}5 + 4{,}1$.'
      - text: '$-1{,}6$'
        feedback: 'Liczba dodatnia $4{,}1$ ma większą odległość od zera niż $2{,}5$, więc wynik musi być dodatni.'
      - text: '$6{,}6$'
        feedback: 'Pierwsza liczba ma znak minus ($-2{,}5$), więc odejmujemy $4{,}1 - 2{,}5 = 1{,}6$.'
    explanation: |
      Odejmowanie liczby ujemnej to dodanie liczby przeciwnej:

      $$
      -2{,}5 - (-4{,}1)
      $$

      $$
      -2{,}5 + 4{,}1 = 1{,}6
      $$
  - question: 'Oblicz iloczyn $\left(-\frac{3}{5}\right) \cdot \left(-\frac{5}{6}\right)$.'
    options:
      - text: '$\frac{1}{2}$'
        correct: true
      - text: '$-\frac{1}{2}$'
        feedback: 'Mnożysz dwie liczby ujemne – takie same znaki dają wynik dodatni!'
      - text: '$\frac{3}{5}$'
        feedback: 'Po skróceniu piątek zostaje $\frac{3}{6}$, co po skróceniu przez $3$ daje $\frac{1}{2}$.'
      - text: '$-\frac{15}{30}$'
        feedback: 'Wartość bezwzględna się zgadza ($\frac{1}{2}$), ale znak jest błędny: minus razy minus to plus.'
    explanation: |
      Dwa minusy dają wynik dodatni, więc mnożymy same wartości bez znaków i skracamy piątki:

      $$
      \frac{3}{5} \cdot \frac{5}{6} = \frac{3}{6}
      $$

      Po skróceniu przez $3$:

      $$
      \frac{3}{6} = \frac{1}{2}
      $$
  - question: 'Jaka jest odległość na osi liczbowej między liczbami $-5\frac{1}{4}$ oraz $1\frac{3}{4}$?'
    options:
      - text: '$7$'
        correct: true
      - text: '$3\frac{1}{2}$'
        feedback: 'Liczby leżą po przeciwnych stronach zera – musisz przejść od $-5\frac{1}{4}$ do $0$ i potem od $0$ do $1\frac{3}{4}$!'
      - text: '$6\frac{1}{2}$'
        feedback: 'Dodaj ćwiartki dokładnie: $\frac{1}{4} + \frac{3}{4} = 1$ cała, więc $5 + 1 + 1 = 7$.'
      - text: '$-7$'
        feedback: 'Odległość na osi nigdy nie jest ujemna!'
    explanation: |
      Od większej liczby odejmujemy mniejszą i zamieniamy podwójny minus na plus:

      $$
      1\frac{3}{4} - \left(-5\frac{1}{4}\right)
      $$

      $$
      1\frac{3}{4} + 5\frac{1}{4} = 6\frac{4}{4}
      $$

      $$
      6\frac{4}{4} = 7
      $$
```

## Podsumowanie

- **Liczby wymierne** obejmują liczby całkowite oraz ułamki (dodatnie, zero i ujemne); każda liczba ma swoją **liczbę przeciwną** po drugiej stronie zera.
- Na osi liczbowej **większa liczba leży zawsze bardziej na prawo**, dlatego wśród liczb ujemnych większa jest ta bliżej zera (np. $-\frac{1}{2} > -\frac{3}{4}$).
- **Odejmowanie to dodanie liczby przeciwnej** – dwa minusy obok siebie dają plus ($a - (-b) = a + b$).
- W **mnożeniu i dzieleniu** takie same znaki dają **plus**, a różne znaki dają **minus**.
- **Odległość dwóch liczb na osi** jest zawsze nieujemna i wynosi: **większa liczba minus mniejsza liczba**.
