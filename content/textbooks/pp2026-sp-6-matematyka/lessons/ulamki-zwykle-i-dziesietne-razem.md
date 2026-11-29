---
title: 'Ułamki zwykłe i dziesiętne w jednym rachunku'
requirements: ["kl4-6.1.22", "kl4-6.1.23", "kl4-6.1.24", "kl4-6.1.25", "kl4-6.1.26", "kl4-6.1.27", "kl4-6.1.28", "kl4-6.1.28.a", "kl4-6.1.28.b"]
minutes: 45
status: szkic
goals:
  - 'zamienisz ułamki zwykłe na dziesiętne (skończone i nieskończone okresowe) oraz ułamki dziesiętne na zwykłe,'
  - 'świadomie wybierzesz wygodniejszą postać ułamka, gdy oba zapisy występują w jednym rachunku,'
  - 'zaokrąglisz ułamek dziesiętny do wskazanego rzędu i porównasz ułamki zwykłe z dziesiętnymi,'
  - 'podzielisz ułamki dziesiętne przez przesuwanie przecinka i wyjaśnisz, dlaczego ta metoda nie zmienia wyniku.'
keywords: [ułamek zwykły, ułamek dziesiętny, rozwinięcie dziesiętne skończone, rozwinięcie okresowe, okres, zaokrąglanie, dzielenie ułamków dziesiętnych]
---

## Dwa języki zapisu tej samej liczby

W przepisie na szarlotkę od babci widnieje $\frac{3}{4}\ \text{kg}$ jabłek i $\frac{1}{3}$ szklanki cukru. Tymczasem elektroniczna waga w kuchni nie wyświetla ułamków zwykłych – pokazuje $0{,}25\ \text{kg}$ masła i $0{,}6\ \text{kg}$ mąki. Ile razem ważą jabłka i masło, a jak dokładnie policzyć $0{,}75 \cdot \frac{1}{3}$?

Ułamek zwykły i ułamek dziesiętny to nie są dwa różne rodzaje liczb, tylko **dwa różne sposoby zapisu tej samej liczby**. Umiejętność sprawnego przeskakiwania z jednego zapisu na drugi sprawia, że wiele trudnych rachunków zamienia się w dwie linijki prostego liczenia!

## Kiedy ułamek dziesiętny się kończy, a kiedy trwa w nieskończoność?

Każdy ułamek zwykły możesz potraktować jako dzielenie licznika przez mianownik ($\frac{a}{b} = a : b$). Spójrz, co się dzieje w dwóch przypadkach:

```scene
model: matematyka/petla-reszt
title: Pętla reszt
caption: 'Klikaj „dalej” albo przesuwaj suwak kroków. Na kole są wszystkie możliwe reszty z dzielenia przez mianownik – strzałka prowadzi od starej reszty do nowej. Reszta 0 kończy dzielenie, powtórzona reszta zamyka pętlę.'
height: 480
params: { l: 3, m: 4, krok: 0 }
controls:
  - { id: l, label: Licznik, type: slider, min: 1, max: 12, step: 1, value: 3 }
  - { id: m, label: Mianownik, type: slider, min: 2, max: 12, step: 1, value: 4 }
  - { id: krok, label: Cyfry po przecinku, type: slider, min: 0, max: 12, step: 1, value: 0 }
steps:
  - title: 3 przez 4
    text: 'Dzielimy przez $4$, więc reszta może być tylko $0$, $1$, $2$ albo $3$. Na start: $3 : 4 = 0$, reszta $3$.'
    focus: kolo
    state: { l: 3, m: 4, krok: 0 }
  - title: Reszta 0 – koniec
    text: '$30 : 4 = 7$ reszty $2$, potem $20 : 4 = 5$ reszty $0$. Strzałka wpada do środka: $\frac{3}{4} = 0{,}75$ – rozwinięcie skończone.'
    focus: reszta-zero
    state: { l: 3, m: 4, krok: 2 }
  - title: 1 przez 3 – ta sama reszta
    text: '$10 : 3 = 3$ reszty $1$ – znowu $1$! Strzałka wraca, więc trójki ciągną się bez końca: $\frac{1}{3} = 0{,}(3)$.'
    focus: petla
    state: { l: 1, m: 3, krok: 1 }
  - title: 1 przez 6 – pętla po jedynce
    text: 'Pierwsza cyfra $1$ (reszta $4$), potem $40 : 6 = 6$ reszty $4$ – reszta $4$ powtarza się już zawsze: $\frac{1}{6} = 0{,}1(6)$.'
    state: { l: 1, m: 6, krok: 2 }
  - title: 4 przez 11 – dwie reszty na zmianę
    text: 'Reszty $7$ i $4$ wracają naprzemiennie, więc powtarza się para cyfr $36$: $\frac{4}{11} = 0{,}(36)$.'
    focus: wynik
    state: { l: 4, m: 11, krok: 2 }
  - title: Twoja kolej
    text: 'Ustaw $\frac{5}{8}$ i klikaj „dalej”. Ile kroków minie do reszty $0$? Porównaj z $0{,}625$ z tekstu poniżej.'
    state: { l: 5, m: 8, krok: 0 }
parts:
  - id: kolo
    name: Koło reszt
    text: 'Wszystkie reszty, jakie mogą wyjść z dzielenia przez mianownik $m$: od $1$ do $m - 1$ na obwodzie i $0$ w środku.'
  - id: reszta-zero
    name: Reszta 0
    text: 'Gdy wyjdzie reszta $0$, dzielenie się kończy – rozwinięcie jest **skończone**.'
  - id: petla
    name: Pętla
    text: 'Gdy reszta się powtórzy, kolejne kroki będą identyczne jak poprzednio. Cyfry w pętli to **okres**.'
  - id: dzielenie
    name: Dzielenie krok po kroku
    text: 'Każdy krok: reszta razy $10$ (dopisujemy zero), dzielimy przez mianownik – dostajemy cyfrę i nową resztę.'
  - id: wynik
    name: Wynik
    text: 'Rozwinięcie dziesiętne. Okres zapisujemy w nawiasie.'
```

- **Rozwinięcie dziesiętne skończone**:
  $$\frac{3}{4} = \frac{75}{100} = 0{,}75, \qquad \frac{5}{8} = \frac{625}{1000} = 0{,}625, \qquad \frac{7}{20} = \frac{35}{100} = 0{,}35$$
  Dlaczego te ułamki tak ładnie się kończą? Bo liczby $10 = 2 \cdot 5$, $100 = 2^2 \cdot 5^2$, $1000 = 2^3 \cdot 5^3$ składają się w rozkładzie na czynniki pierwsze **wyłącznie z dwójek i piątek**. Jeśli w mianowniku skróconego ułamka są tylko dwójki lub piątki (np. $2, 4, 5, 8, 10, 20, 25, 40, 50$), zawsze da się go rozszerzyć do $10, 100, 1000\ldots$!

- **Rozwinięcie dziesiętne nieskończone okresowe**:
  Co się stanie, gdy podzielisz $1$ przez $3$ albo $1$ przez $6$?
  - $1 : 3 = 0{,}3333\ldots$ – przy każdym kolejnym kroku dzielenia zostaje ta sama reszta $1$, więc trójki ciągną się bez końca!
  - $1 : 6 = 0{,}1666\ldots$ – po pierwszej jedynce zostaje reszta $4$ ($40 : 6 = 6$ reszty $4$), która powtarza się już na zawsze!
  - $4 : 11 = 0{,}363636\ldots$ – naprzemiennie wracają dwie reszty ($7$ i $4$), więc powtarza się para cyfr $36$!

```callout
kind: definicja
title: Okres rozwinięcia dziesiętnego
text: |
  Powtarzającą się bez końca cyfrę (lub grupę cyfr) w rozwinięciu dziesiętnym nazywamy **okresem** i zamykamy ją w nawiasie:
  - $\frac{1}{3} = 0{,}333\ldots = 0{,}(3)$ (czytamy: *zero przecinek trzy w okresie*),
  - $\frac{1}{6} = 0{,}1666\ldots = 0{,}1(6)$ (czytamy: *zero przecinek jeden i sześć w okresie*),
  - $\frac{4}{11} = 0{,}3636\ldots = 0{,}(36)$ (czytamy: *zero przecinek trzydzieści sześć w okresie*).
```

```callout
kind: uwaga
title: Najpierw skróć ułamek, potem oceniaj mianownik!
text: |
  Patrzysz na ułamek $\frac{6}{15}$ i widzisz $15 = 3 \cdot 5$ – czy to oznacza okres? **Nie!** Najpierw skróć ułamek przez $3$:
  $$\frac{6}{15} = \frac{2}{5} = 0{,}4$$
  Po skróceniu w mianowniku została sama piątka, więc rozwinięcie jest skończone.
```

Oto podręczna tabela najczęstszych zamian – im szybciej je rozpoznajesz, tym łatwiej liczy się w klasie VI:

| Ułamek zwykły | Postać dziesiętna | Typ rozwinięcia |
| :---: | :---: | :--- |
| $\frac{1}{2}$ | $0{,}5$ | skończone |
| $\frac{1}{4}$ oraz $\frac{3}{4}$ | $0{,}25$ oraz $0{,}75$ | skończone |
| $\frac{1}{5}, \frac{2}{5}, \frac{3}{5}, \frac{4}{5}$ | $0{,}2;\ 0{,}4;\ 0{,}6;\ 0{,}8$ | skończone |
| $\frac{1}{8}, \frac{3}{8}, \frac{5}{8}, \frac{7}{8}$ | $0{,}125;\ 0{,}375;\ 0{,}625;\ 0{,}875$ | skończone |
| $\frac{1}{3}$ oraz $\frac{2}{3}$ | $0{,}(3)$ oraz $0{,}(6)$ | nieskończone okresowe |
| $\frac{1}{6}$ oraz $\frac{5}{6}$ | $0{,}1(6)$ oraz $0{,}8(3)$ | nieskończone okresowe |
| $\frac{1}{9}, \frac{2}{9}, \frac{5}{9}$ | $0{,}(1);\ 0{,}(2);\ 0{,}(5)$ | nieskończone okresowe |

## Kiedy zamienić na dziesiętny, a kiedy na zwykły?

Gdy w jednym działaniu spotykają się ułamek zwykły i dziesiętny, masz wybór! Dobry wybór oszczędza mnóstwo czasu i chroni przed błędami.

```steps
title: Złota strategia wyboru postaci ułamka
steps:
  - icon: 🔎
    title: 'Krok 1: Spójrz na mianownik ułamka zwykłego'
    text: 'Jeśli po skróceniu ułamek zwykły daje **krótki ułamek dziesiętny** (mianownik $2, 4, 5, 8, 10, 20, 25$), przy dodawaniu i odejmowaniu zwykle najszybciej jest przejść na **ułamki dziesiętne**.'
  - icon: ⛔
    title: 'Krok 2: Widzisz mianownik 3, 6, 7 lub 9? Wybierz ułamki zwykłe!'
    text: 'Gdy ułamek zwykły ma rozwinięcie **okresowe** (np. $\frac{1}{3}$ czy $\frac{1}{6}$), NIE wolno go w środku rachunku zaokrąglać do $0{,}33$ – wtedy wynik straci dokładność! Zamień ułamek dziesiętny na **ułamek zwykły**.'
  - icon: ⚡
    title: 'Krok 3: Przy mnożeniu i dzieleniu ułamki zwykłe często się skracają'
    text: 'Nawet jeśli rozwinięcie jest skończone, zamiana na ułamki zwykłe przy mnożeniu potrafi dać wynik w pamięci, np. $0{,}75 \cdot \frac{4}{9} = \frac{3}{4} \cdot \frac{4}{9} = \frac{1}{3}$!'
done: Zawsze wybierasz najwygodniejszą i w 100% dokładną drogę!
```

Zobacz dwa przykłady obok siebie:
1. **Wygodniej w dziesiętnych**:
   $$\frac{3}{4} + 1{,}6 = 0{,}75 + 1{,}6 = 2{,}35$$
   $$2\frac{1}{8} - 0{,}5 = 2{,}125 - 0{,}5 = 1{,}625$$
2. **Koniecznie w zwykłych** (bo pojawia się $\frac{1}{3}$ lub świetne skracanie):
   $$0{,}75 \cdot \frac{1}{3} = \frac{3}{4} \cdot \frac{1}{3} = \frac{1}{4} = 0{,}25$$
   (Sprawdź: gdyby wstawić przybliżenie $0{,}33$, wyszłoby niedokładne $0{,}75 \cdot 0{,}33 = 0{,}2475$!)
   $$1{,}2 + \frac{1}{3} = 1\frac{2}{10} + \frac{1}{3} = 1\frac{1}{5} + \frac{1}{3} = 1\frac{3}{15} + \frac{5}{15} = 1\frac{8}{15}$$
   $$0{,}6 : \frac{2}{3} = \frac{3}{5} : \frac{2}{3} = \frac{3}{5} \cdot \frac{3}{2} = \frac{9}{10} = 0{,}9$$

## Porównywanie i zaokrąglanie ułamków dziesiętnych

Jak porównać $\frac{2}{3}$ oraz $0{,}66$? Wypisz kilka cyfr rozwinięcia i porównuj je miejsce po miejscu od lewej:
$$
\frac{2}{3} = 0{,}66\mathbf{6}6\ldots \qquad \text{i} \qquad 0{,}66 = 0{,}66\mathbf{0}0\ldots
$$
Części dziesiąte i setne są takie same, ale w częściach tysięcznych $6 > 0$, więc $\frac{2}{3} > 0{,}66$!

A jak zaokrąglić ułamek dziesiętny do wybranego rzędu (całości, części dziesiątych, setnych, tysięcznych)? Zasada jest identyczna jak przy liczbach naturalnych – **patrzysz tylko na pierwszą odrzucaną cyfrę po prawej**:
- jeśli to **$0, 1, 2, 3$ lub $4$** – cyfra w zaokrąglanym rzędzie zostaje bez zmian (zaokrąglenie w dół),
- jeśli to **$5, 6, 7, 8$ lub $9$** – cyfrę w zaokrąglanym rzędzie zwiększasz o $1$ (zaokrąglenie w górę).

Zobacz zaokrąglenia liczby $\frac{1}{6} = 0{,}16666\ldots$:
- do części dziesiątych: patrzymy na setne ($6 \ge 5$) → $0{,}1666\ldots \approx \mathbf{0{,}2}$,
- do części setnych: patrzymy na tysięczne ($6 \ge 5$) → $0{,}1666\ldots \approx \mathbf{0{,}17}$,
- do części tysięcznych: patrzymy na dziesięciotysięczne ($6 \ge 5$) → $0{,}1666\ldots \approx \mathbf{0{,}167}$.

## Dzielenie ułamków dziesiętnych – dlaczego przesuwamy przecinek?

Dzielenie przez liczbę z przecinkiem, np. $3{,}6 : 0{,}15$, wygląda groźnie tylko przez sekundę. Zapisz je jako kreskę ułamkową i przypomnij sobie **rozszerzanie ułamków**!

$$
3{,}6 : 0{,}15 = \frac{3{,}6}{0{,}15} = \frac{3{,}6 \cdot 100}{0{,}15 \cdot 100} = \frac{360}{15} = 360 : 15 = 24
$$

Pomnożenie obu liczb przez $100$ po prostu **przesuwa przecinek o 2 miejsca w prawo** w dzielniku (żeby stał się liczbą naturalną $15$) i dokładnie o tyle samo miejsc w dzielnej (brakujące miejsce uzupełniamy zerem: $3{,}6 \to 360$). Wartość ilorazu w ogóle się nie zmienia!

Sprawdźmy mnożeniem: $24 \cdot 0{,}15 = 24 \cdot 0{,}1 + 24 \cdot 0{,}05 = 2{,}4 + 1{,}2 = 3{,}6$. Zgadza się!

Inne szybkie przykłady:
- $1{,}44 : 0{,}12 = 144 : 12 = 12$ (przesunięcie o 2 miejsca w obu liczbach),
- $6 : 0{,}25 = 600 : 25 = 24$ (dopisujemy dwa zera w dzielnej),
- $0{,}84 : 0{,}7 = 8{,}4 : 7 = 1{,}2$ (wystarczy przesunąć o 1 miejsce, żeby dzielnik był liczbą naturalną!).

```callout
kind: wskazowka
title: Przesuwaj przecinek tak, żeby naprawić DZIELNIK
text: |
  Nie musisz pozbywać się przecinka w pierwszej liczbie (dzielnej)! Celem jest to, żeby **druga liczba (dzielnik)** była liczbą naturalną. W $0{,}84 : 0{,}7$ przesuwamy o jedno miejsce do $8{,}4 : 7 = 1{,}2$ – i gotowe!
```

## Poćwicz w praktyce

```match
title: 'Dopasuj ułamek zwykły do jego rozwinięcia dziesiętnego'
pairs:
  - { left: '$\frac{3}{8}$', right: '$0{,}375$' }
  - { left: '$\frac{1}{6}$', right: '$0{,}1(6)$' }
  - { left: '$\frac{2}{3}$', right: '$0{,}(6)$' }
  - { left: '$\frac{9}{25}$', right: '$0{,}36$' }
  - { left: '$\frac{5}{9}$', right: '$0{,}(5)$' }
```

```reveal
title: 'Zadanie 1 – wybierz mądrą postać i oblicz'
prompt: 'Oblicz dokładnie oba wyrażenia, wybierając wygodniejszą postać ułamka: (a) $2{,}5 - \frac{3}{4}$, (b) $1{,}5 \cdot \frac{2}{3} + 0{,}2$.'
hint: 'W (a) łatwo zamienić $\frac{3}{4}$ na ułamek dziesiętny. W (b) zamień $1{,}5$ na ułamek niewłaściwy i zobacz, co się skróci!'
answer: |
  - **(a)** $\frac{3}{4} = 0{,}75$, więc:
    $$2{,}5 - 0{,}75 = 1{,}75 \quad \left(\text{czyli } 1\frac{3}{4}\right)$$
  - **(b)** Zamieniamy $1{,}5 = \frac{3}{2}$, bo obok stoi ułamek $\frac{2}{3}$ (rozwinięcie okresowe!):
    $$\frac{3}{2} \cdot \frac{2}{3} + 0{,}2 = 1 + 0{,}2 = 1{,}2$$

  **Odpowiedź:** (a) **$1{,}75$**, (b) **$1{,}2$**.
```

```reveal
title: 'Zadanie 2 – rozlewanie soku na przyjęciu'
prompt: 'W dzbanku jest **$1{,}8\ \text{l}$** soku jabłkowego. Ile pełnych szklanek o pojemności **$0{,}15\ \text{l}$** można napełnić tym sokiem?'
hint: 'Podziel $1{,}8$ przez $0{,}15$, przesuwając przecinek o 2 miejsca w prawo w obu liczbach.'
answer: |
  Obliczamy iloraz $1{,}8 : 0{,}15$. Ponieważ dzielnik $0{,}15$ ma dwie cyfry po przecinku, przesuwamy przecinek o 2 miejsca w prawo w obu liczbach:
  $$1{,}8 : 0{,}15 = 180 : 15 = 12$$

  Sprawdzenie: $12 \cdot 0{,}15 = 12 \cdot 0{,}1 + 12 \cdot 0{,}05 = 1{,}2 + 0{,}6 = 1{,}8\ \text{l}$.

  **Odpowiedź:** Można napełnić dokładnie **$12$** pełnych szklanek.
```

```reveal
title: 'Zadanie 3 – okres i zaokrąglanie'
prompt: 'Zapisz ułamek $\frac{5}{6}$ w postaci rozwinięcia dziesiętnego okresowego, a następnie zaokrąglij tę liczbę do części dziesiątych i do części setnych.'
hint: 'Podziel pisemnie $5 : 6$ i sprawdź, od którego miejsca powtarza się ta sama reszta.'
answer: |
  Dzielimy $5 : 6$:
  - $5 : 6 = 0$, dopisujemy zero: $50 : 6 = 8$ reszty $2$,
  - dopisujemy zero: $20 : 6 = 3$ reszty $2$,
  - znów $20 : 6 = 3$ reszty $2$ – trójka powtarza się już bez końca!

  Zatem: $\frac{5}{6} = 0{,}8333\ldots = \mathbf{0{,}8(3)}$.

  Zaokrąglenia:
  - do części dziesiątych: cyfra setnych to $3 < 5$, więc $\approx \mathbf{0{,}8}$,
  - do części setnych: cyfra tysięcznych to $3 < 5$, więc $\approx \mathbf{0{,}83}$.
```

## Sprawdź się

```quiz
title: 'Sprawdź działania na ułamkach zwykłych i dziesiętnych'
questions:
  - question: 'Który z poniższych ułamków zwykłych ma rozwinięcie dziesiętne NIESKOŃCZONE okresowe?'
    options:
      - text: '$\frac{5}{6}$'
        correct: true
      - text: '$\frac{3}{8}$'
        feedback: 'Mianownik 8 = 2 · 2 · 2 składa się z samych dwójek: 3/8 = 0,375 (skończone).'
      - text: '$\frac{9}{15}$'
        feedback: 'Po skróceniu przez 3 dostajemy 3/5 = 0,6 – to rozwinięcie skończone!'
      - text: '$\frac{7}{25}$'
        feedback: 'Rozszerzając przez 4 dostajemy 28/100 = 0,28 (skończone).'
    explanation: 'Ułamek 5/6 jest nieskracalny, a w jego mianowniku występuje czynnik 3 (6 = 2 · 3), więc daje rozwinięcie okresowe 0,8(3).'
  - question: 'Ile wynosi dokładny wynik dodawania $0{,}4 + \frac{1}{3}$?'
    options:
      - text: '$\frac{11}{15}$'
        correct: true
      - text: '$0{,}73$'
        feedback: 'To tylko przybliżenie! Ułamek 1/3 nie jest równy 0,33, tylko 0,3333...'
      - text: '$\frac{5}{13}$'
        feedback: 'Nie dodajemy osobno liczników i mianowników – trzeba sprowadzić ułamki do wspólnego mianownika.'
      - text: '$\frac{7}{15}$'
        feedback: '0,4 to 2/5 = 6/15, a 1/3 = 5/15. Dodaj liczniki 6 + 5.'
    explanation: 'Zamieniamy 0,4 na ułamek zwykły: 0,4 = 4/10 = 2/5. Następnie 2/5 + 1/3 = 6/15 + 5/15 = 11/15.'
  - question: 'Które porównanie ułamków jest prawdziwe?'
    options:
      - text: '$\frac{1}{3} > 0{,}33$'
        correct: true
      - text: '$\frac{1}{3} = 0{,}33$'
        feedback: '1/3 = 0,3333..., a 0,33 = 0,3300... – różnią się od trzeciego miejsca po przecinku.'
      - text: '$\frac{5}{8} < 0{,}6$'
        feedback: '5/8 = 0,625, a 0,625 jest większe od 0,600.'
      - text: '$0{,}1(6) > 0{,}2$'
        feedback: 'Porównaj cyfry na miejscu części dziesiątych: 1 < 2, więc 0,1666... < 0,2.'
    explanation: 'Ponieważ 1/3 = 0,3333..., a 0,33 = 0,3300, na miejscu części tysięcznych mamy 3 > 0, czyli 1/3 > 0,33.'
  - question: 'Oblicz iloraz $4{,}5 : 0{,}15$.'
    options:
      - text: '$30$'
        correct: true
      - text: '$3$'
        feedback: 'Przesuń przecinek o dwa miejsca w obu liczbach: 4,5 zamienia się w 450, a nie 45.'
      - text: '$0{,}3$'
        feedback: 'Dzielisz przez liczbę dużo mniejszą od 1, więc wynik musi być większy od 4,5!'
      - text: '$300$'
        feedback: 'Sprawdź mnożeniem: 300 · 0,15 = 45, a nie 4,5.'
    explanation: 'Przesuwamy przecinek o 2 miejsca w prawo w obu liczbach: 4,5 : 0,15 = 450 : 15 = 30.'
  - question: 'Liczbę $2{,}4(7)$ zaokrąglono do części setnych. Jaki wynik otrzymano?'
    options:
      - text: '$2{,}48$'
        correct: true
      - text: '$2{,}47$'
        feedback: 'Wypisz kilka cyfr: 2,4(7) = 2,4777... Pierwsza odrzucana cyfra (tysięczne) to 7, więc zaokrąglamy w górę!'
      - text: '$2{,}5$'
        feedback: 'To zaokrąglenie do części dziesiątych, a nie do setnych.'
      - text: '$2{,}478$'
        feedback: 'To zaokrąglenie do części tysięcznych.'
    explanation: '2,4(7) = 2,4777... Na miejscu części setnych stoi 7, a kolejna cyfra to również 7 (≥ 5), więc zaokrąglamy w górę do 2,48.'
```

## Podsumowanie

- Ułamek nieskracalny ma **rozwinięcie dziesiętne skończone**, gdy w rozkładzie jego mianownika na czynniki pierwsze są wyłącznie liczby $2$ i $5$. W przeciwnym razie daje **rozwinięcie nieskończone okresowe** (np. $\frac{1}{3} = 0{,}(3)$, $\frac{1}{6} = 0{,}1(6)$).
- Gdy w jednym działaniu występują ułamek zwykły i dziesiętny, wybieraj wygodniejszą postać; przy ułamkach okresowych **zawsze przechodź na ułamki zwykłe**, żeby zachować dokładny wynik.
- Aby **zaokrąglić ułamek dziesiętny**, patrz na pierwszą odrzucaną cyfrę po prawej: $0$–$4$ w dół, $5$–$9$ w górę.
- Przy **dzieleniu ułamków dziesiętnych** przesuwaj przecinek w prawo o tyle samo miejsc w obu liczbach, aż dzielnik stanie się liczbą naturalną.
