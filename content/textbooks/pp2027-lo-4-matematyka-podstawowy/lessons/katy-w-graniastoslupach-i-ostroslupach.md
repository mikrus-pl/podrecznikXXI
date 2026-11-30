---
title: "Kąty w przestrzeni 3D: kąt między odcinkami, odcinkiem i ścianą oraz ścianą boczną i podstawą"
requirements: ["IV.10"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, czym jest rzut prostokątny odcinka na płaszczyznę i dlaczego wyznacza kąt między odcinkiem a ścianą,
  - bezbłędnie wskażesz kąt nachylenia przekątnej graniastosłupa oraz krawędzi bocznej ostrosłupa do płaszczyzny podstawy,
  - odróżnisz kąt nachylenia krawędzi bocznej od kąta dwuściennego między ścianą boczną a podstawą w ostrosłupie prawidłowym,
  - „wyciągniesz” z bryły 3D właściwy płaski trójkąt prostokątny i obliczysz szukany kąt albo długość odcinka.
keywords: [stereometria, rzut prostokątny, kąt między odcinkiem a płaszczyzną, kąt dwuścienny, kąt nachylenia ściany bocznej, graniastosłup prosty, ostrosłup prawidłowy]
---

## Dlaczego oczy w stereometrii potrafią oszukać?

Wyobraź sobie, że patrzysz na zdjęcie namiotu w kształcie piramidy albo rysujesz w zeszycie zwykły sześcian. Na płaskiej kartce kąt prosty w podstawie sześcianu wygląda jak kąt $60^\circ$ albo $120^\circ$, a równe krawędzie wydają się mieć różne długości. Kartka ma tylko dwa wymiary, więc perspektywa nieustannie zniekształca kąty z przestrzeni 3D.

Właśnie przez to złudzenie większość osób na sprawdzianach wpada w jedną i tę samą pułapkę: kiedy w zadaniu pojawia się pytanie o **kąt nachylenia ściany bocznej ostrosłupa do podstawy**, ręka odruchowo zaznacza kąt przy **krawędzi bocznej** na brzegu rysunku. Wygląda tam bardzo ładnie i wyraźnie – ale to **zupełnie inny kąt**!

W tej lekcji poznasz jedną, niezawodną zasadę, która rozbraja każdą pułapkę widzenia przestrzennego: metodę **rzutu prostokątnego** i **„wyciągania” płaskiego trójkąta prostokątnego z bryły 3D**. Od tej chwili przestaniesz zgadywać z rysunku i zaczniesz widzieć kąty w przestrzeni tak wyraźnie jak na płaskiej kartce.

## Głębokie „dlaczego?”: Słońce w zenicie i złota zasada rzutu prostokątnego

Wyobraź sobie pochylony maszt albo drabinę opartą o ziemię. Jeśli zapytasz: *„pod jakim kątem maszt jest nachylony do ziemi?”*, to od razu poczujesz intuicyjnie, o który kąt chodzi. Ale spójrz na to precyzyjnie: przez punkt, w którym maszt dotyka ziemi, przechodzi nieskończenie wiele prostych leżących na płaszczyźnie ziemi! Z każdą z nich maszt tworzy inny kąt – od ostrego (w stronę, w którą się pochyla) aż po $90^\circ$ (z prostą poprzeczną) i rozwarty (z tyłu za masztem). Który z tych wszystkich kątów jest „tym właściwym”?

Zastosuj obraz **Słońca stojącego dokładnie w zenicie** (prosto nad głową, pod kątem $90^\circ$ do płaszczyzny ziemi). Z górnego końca masztu spuść w myślach pion z ciężarkiem – promień padający prostopadle do płaszczyzny. Miejsce, w którym ciężarek dotknie ziemi, to **rzut prostokątny** górnego punktu (spodek wysokości). Cień całego masztu na ziemi to **rzut prostokątny odcinka na płaszczyznę**.

```text
          B (górny koniec odcinka)
         /|
        / |
       /  |  <- pion (odcinek prostopadły do płaszczyzny!)
      /   |     promień Słońca w zenicie
     /    |
    / α   |90°
   A------+------
          B' (cień punktu B = spodek wysokości)

   Odcinek AB' to rzut prostokątny odcinka AB na płaszczyznę.
   Kąt α = <BAB' jest NAJMNIEJSZYM kątem między AB a jakąkolwiek
   prostą w tej płaszczyźnie!
```

Dlaczego definicja wybiera właśnie ten kąt między odcinkiem a jego cieniem? Bo z każdego kierunku patrzenia na pochyłą rampę jej prawdziwa stromość to właśnie **najmniejszy możliwy kąt** między nią a podłożem – a ten kąt zawsze leży w pionowej płaszczyźnie zawierającej odcinek i jego rzut prostokątny. Co najlepsze: odcinek, jego rzut prostokątny oraz pionowa wysokość **zawsze tworzą płaski trójkąt prostokątny**!

```callout
kind: definicja
title: Kąt między odcinkiem (prostą) a płaszczyzną
text: '**Kątem między odcinkiem (prostą) a płaszczyzną** nazywamy kąt ostry (lub prosty) zawarty między tym odcinkiem a jego **rzutem prostokątnym** na tę płaszczyznę. Aby go wskazać, z jednego końca odcinka opuszczasz odcinek prostopadły do płaszczyzny i łączysz otrzymany spodek z punktem przebicia płaszczyzny.'
```

## Kąt między dwoma odcinkami w przestrzeni – trik przesunięcia równoległego

Zanim przejdziemy do ścian i płaszczyzn, spójrz na najprostsze pytanie: jak wyznaczyć **kąt między dwoma odcinkami (lub prostymi)** w przestrzeni 3D?

- Jeśli oba odcinki **przecinają się** (np. wychodzą z tego samego wierzchołka sześcianu), sprawa jest prosta: leżą w jednej wspólnej płaszczyźnie i wystarczy połączyć ich drugie końce, tworząc płaski trójkąt (dla dwóch prostych podajemy kąt ostry lub prosty, czyli z przedziału $[0^\circ, 90^\circ]$).
- A co wtedy, gdy odcinki **ani się nie przecinają, ani nie są równoległe** (nazywamy je **prostymi skośnymi**, jak dwie bezkolizyjne estakady na różnych poziomach)?

Tu działa genialny **trik przesunięcia równoległego** (jak zjazd windą bez obracania): przesuwasz jeden z odcinków równolegle w przestrzeni tak długo, aż zaczepi się o drugi odcinek we wspólnym punkcie! Ponieważ kierunek odcinka nie zmienia się przy przesunięciu równoległym, kąt pozostaje dokładnie taki sam.

Spójrz na klasyk maturalny w sześcianie: jaki jest kąt między **przekątną przedniej ściany $AB_1$** a **skośną z nią przekątną prawej ściany $BC_1$**?

```text
      D1--------C1
     /|        /|       Odcinki AB1 i BC1 są skośne (leżą na różnych ścianach).
    A1--------B1|       Przesuń BC1 równolegle na lewą ścianę -> dostajesz AD1!
    | |       | |
    | D-------|-C       Teraz AB1 i AD1 spotykają się w punkcie A.
    |/        |/        Połącz B1 z D1: boki AB1, AD1 i B1D1 to trzy
    A---------B         przekątne kwadratów (każda ma długość a*sqrt(2))!
                        Trójkąt AB1D1 jest RÓWNOBOCZNY -> kąt wynosi 60°!
```

To samo działa w prostopadłościanie dla przekątnej ściany i krawędzi podstawy: przesuwasz krawędź równolegle do ściany albo na sąsiedni wierzchołek i od razu widzisz płaski trójkąt (najczęściej prostokątny lub równoramienny), z którego wyliczasz kąt z twierdzenia Pitagorasa, cosinusów albo trygonometrii!

## Kąt między odcinkiem a ścianą w graniastosłupie prostym

Zobacz, jak błyskawicznie działa zasada pionowego cienia w prostopadłościanie (i w szczególności w graniastosłupie prawidłowym czworokątnym, którego podstawą jest kwadrat o boku $a$, a wysokością jest krawędź boczna $H$).

Mamy tu dwa klasyczne, ale **różne** kąty dla tej samej przekątnej bryły $AC_1 = D$:

1. **Kąt $\alpha$ między przekątną graniastosłupa $AC_1$ a płaszczyzną podstawy $ABCD$:**
   - Punkt $A$ już leży w podstawie.
   - Z punktu $C_1$ opuszczamy pion prostopadły do podstawy – trafia on dokładnie w wierzchołek $C$ (bo krawędź boczna $CC_1$ w graniastosłupie prostym jest prostopadła do podstawy!).
   - Rzutem przekątnej $AC_1$ na podstawę jest więc **przekątna podstawy** $AC = d$.
   - Wyciągamy z bryły płaski trójkąt prostokątny $ACC_1$ z kątem prostym przy $C$: jego przyprostokątne to $d$ i $H$, a przeciwprostokątna to $D$.

2. **Kąt $\gamma$ między tą samą przekątną $AC_1$ a ścianą boczną $ABB_1A_1$:**
   - Punkt $A$ już leży w ścianie bocznej $ABB_1A_1$.
   - Teraz „ziemią” staje się pionowa ściana $ABB_1A_1$! Opuszczamy odcinek prostopadły z $C_1$ na tę ścianę – trafia on dokładnie w $B_1$ (bo krawędź $C_1B_1$ jest prostopadła zarówno do $A_1B_1$, jak i do $B_1B$).
   - Rzutem przekątnej $AC_1$ na ścianę boczną jest **przekątna ściany bocznej** $AB_1$.
   - Wyciągamy płaski trójkąt prostokątny $AB_1C_1$ z kątem prostym przy $B_1$: jego przyprostokątne to krawędź podstawy $B_1C_1 = b$ (w kwadracie $a$) i przekątna ściany $AB_1$, a przeciwprostokątna to wciąż $AC_1 = D$.

```text
  Graniastosłup 3D:                  Wyciągnięte trójkąty 2D:

      D1--------C1                   (1) Kąt z podstawą:      (2) Kąt ze ścianą boczną:
     /|        /|                           C1                      C1
    A1--------B1|                          /|                      /|
    | |       | |                         / |                     / | b (krawędź
    | D-------|-C                      D /  | H                D /  |   podstawy)
    |/        |/                        / α |90°                / γ |90°
    A---------B                        A----C                  A----B1
                                      d = AC                 AB1 (przekątna
                                  (przekątna podstawy)          ściany bocznej)
```

```callout
kind: uwaga
title: Najczęstszy błąd przy kącie ze ścianą boczną!
text: 'W trójkącie $AB_1C_1$ kąt prosty leży przy wierzchołku **$B_1$**, mimo że na rysunku 3D wcale nie wygląda na $90^\circ$! Zawsze sprawdzaj prostopadłość z geometrii bryły (krawędź $C_1B_1$ jest prostopadła do całej ściany $ABB_1A_1$), a nie „na oko” z rysunku perspektywicznego.'
```

## Pułapka nr 1 w stereometrii: krawędź boczna czy ściana boczna ostrosłupa?

Teraz przechodzimy do najważniejszego rozróżnienia w całym rozdziale. Rozważmy **ostrosłup prawidłowy** (jego podstawa jest wielokątem foremnym – np. kwadratem lub trójkątem równobocznym – a spodek wysokości $O$ leży dokładnie w środku podstawy).

### 1. Kąt nachylenia krawędzi bocznej do podstawy (α)

Krawędź boczna $SA$ to **odcinek**. Stosujemy więc wprost zasadę cienia:
- Punkt $A$ leży na podstawie.
- Pion z wierzchołka $S$ pada na środek podstawy $O$ ($SO = H$).
- Cieniem krawędzi bocznej $SA$ na podstawie jest odcinek $OA$ – czyli **promień okręgu opisanego na podstawie** $R$ (odległość od środka wielokąta do jego wierzchołka!).
- Wyciągnięty trójkąt prostokątny to $\triangle SOA$: przyprostokątne $H$ i $R$, przeciwprostokątna $b = SA$ (krawędź boczna).

### 2. Kąt dwuścienny między ścianą boczną a podstawą (β) – analogia otwartego laptopa!

A co wtedy, gdy pytamy o kąt między **dwiema płaszczyznami** (ścianą boczną a podstawą)?

Wyobraź sobie **otwartego laptopa** (albo książkę) leżącego na biurku. Zawias ekranu to krawędź wspólna obu płaszczyzn – w ostrosłupie jest nią **krawędź podstawy** $AB$. Jeśli chcesz zmierzyć kątomierzem, pod jakim kątem odchylony jest ekran od klawiatury, to jak przyłożysz kątomierz? **Dokładnie prostopadle do zawiasu!** Gdyby przyłożyć kątomierz ukośnie względem zawiasu, zmierzony kąt byłby za mały i nic nie mówiłby o prawdziwym nachyleniu ekranu.

Dokładnie tak samo definiuje się **kąt dwuścienny** w ostrosłupie:
- Wybierasz punkt na krawędzi podstawy $BC$ i prowadzisz z niego **dwie półproste prostopadłe do $BC$**: jedną po ścianie bocznej, drugą po podstawie.
- W ostrosłupie prawidłowym ściana boczna $\triangle BCS$ jest **trójkątem równoramiennym** ($SB = SC$), więc wysokość ściany bocznej $SM = h_b$ (prostopadła do $BC$) spada dokładnie na **środek $M$ krawędzi $BC$**!
- A odcinek poprowadzony w podstawie ze środka $O$ prostopadle do boku $BC$ również trafia w sam **środek $M$**! Jego długość to **promień okręgu wpisanego w podstawę** $r = OM$ (odległość od środka wielokąta do środka boku).
- Wyciągnięty trójkąt prostokątny to $\triangle SOM$: przyprostokątne $H$ i $r$, przeciwprostokątna $h_b = SM$ (wysokość ściany bocznej).

```text
  Ostrosłup prawidłowy czworokątny:    DWA RÓŻNE trójkąty prostokątne!

                 S                       (1) Kąt krawędzi bocznej (α):
               / | \   \                            S
             b/ /|H \    \                         /|
             / / |   \ hb \                    b  / | H
            / D--|----\----C                     /  |
           / /   O--r--\---M                    / α |90°
          / /  /R       \ /                    A----O
         / / /           /                       R = a*sqrt(2)/2
        A---------------B
         (M = środek krawędzi BC)        (2) Kąt ściany bocznej (β):
                                                    S
  Zobacz na rzut podstawy z góry:                  /|
     D-----------C                            hb  / | H
     |           |                               /  |
     |     O--r--M   (M = środek BC)            / β |90°
     |   /       |                             M----O
     | / R       |                               r = a/2
     A-----------B
```

```callout
kind: definicja
title: Kąt dwuścienny między ścianą boczną a podstawą
text: '**Kąt liniowy kąta dwuściennego** między dwiema przecinającymi się płaszczyznami tworzą dwie półproste leżące w tych płaszczyznach, wychodzące z tego samego punktu na ich wspólnej krawędzi i **obie prostopadłe do tej krawędzi**. W ostrosłupie prawidłowym tworzą go **wysokość ściany bocznej $h_b$** oraz **promień okręgu wpisanego w podstawę $r$**.'
```

```callout
kind: ciekawostka
title: Dlaczego ściana boczna jest ZAWSZE bardziej stroma niż krawędź boczna?
text: |
  Wyobraź sobie, że wspinasz się na piramidę Cheopsa na tę samą wysokość $H$. Masz dwie trasy: prosto w górę środkiem ściany (po odcinku $MS$) albo wzdłuż narożnej krawędzi (po odcinku $AS$). Ponieważ w podstawie droga do środka jest dłuższa z narożnika niż ze środka boku ($R > r$), to wspinając się po krawędzi pokonujesz tę samą wysokość $H$ na dłuższym dystansie poziomym – podejście jest więc **łagodniejsze**!

  Matematycznie, ponieważ $0 < r < R$ oraz $H > 0$, iloraz z mniejszym mianownikiem jest większy:

  $$
  \frac{H}{r} > \frac{H}{R}
  $$

  Oznacza to $\operatorname{tg}\beta > \operatorname{tg}\alpha$, a dla kątów ostrych zawsze **$\beta > \alpha$**.
```

## Niezbędnik na maturę: dwa ostrosłupy, cztery trójkąty

Zestawmy w jednej tabeli oba najważniejsze ostrosłupy prawidłowe. Zwróć uwagę, że w trójkącie równobocznym o boku $a$ jego wysokość wynosi $h_p = \frac{a\sqrt{3}}{2}$, a środek podstawy $O$ (środek ciężkości) dzieli tę wysokość w stosunku **$2 : 1$**, licząc od wierzchołka!

| Rodzaj ostrosłupa prawidłowego | Szukany kąt | Wyciągnięty trójkąt prostokątny | Przyprostokątna w podstawie | Przeciwprostokątna | Związek z wysokością $H$ |
|---|---|---|---|---|---|
| **Czworokątny** (podstawa: kwadrat o boku $a$) | Kąt krawędzi bocznej do podstawy ($\alpha$) | $\triangle SOA$ | $R = \frac{1}{2} d = \frac{a\sqrt{2}}{2}$ | krawędź boczna $b$ | $\operatorname{tg}\alpha = \frac{H}{R}$ |
| **Czworokątny** (podstawa: kwadrat o boku $a$) | Kąt ściany bocznej do podstawy ($\beta$) | $\triangle SOM$ | $r = \frac{a}{2}$ | wysokość ściany bocznej $h_b$ | $\operatorname{tg}\beta = \frac{H}{r}$ |
| **Trójkątny** (podstawa: trójkąt równoboczny o boku $a$) | Kąt krawędzi bocznej do podstawy ($\alpha$) | $\triangle SOA$ | $R = \frac{2}{3} h_p = \frac{a\sqrt{3}}{3}$ | krawędź boczna $b$ | $\operatorname{tg}\alpha = \frac{H}{R}$ |
| **Trójkątny** (podstawa: trójkąt równoboczny o boku $a$) | Kąt ściany bocznej do podstawy ($\beta$) | $\triangle SOM$ | $r = \frac{1}{3} h_p = \frac{a\sqrt{3}}{6}$ | wysokość ściany bocznej $h_b$ | $\operatorname{tg}\beta = \frac{H}{r}$ |

## Algorytm wyciągania płaskiego trójkąta z bryły 3D

```steps
title: Pięć kroków do bezbłędnego wskazania kąta w stereometrii
steps:
  - icon: 1️⃣
    title: Przeczytaj uważnie, CO tworzy kąt
    text: 'Zatrzymaj się na dwa słowa w treści zadania: czy chodzi o **odcinek i płaszczyznę** (np. przekątna bryły, krawędź boczna), czy o **dwie płaszczyzny** (np. ściana boczna i podstawa)? To od razu decyduje o wyborze trójkąta.'
  - icon: 2️⃣
    title: Znajdź rzut prostokątny (albo dwie prostopadłe do krawędzi)
    text: 'Dla odcinka i płaszczyzny spuść pion z górnego końca odcinka na docelową ścianę. Dla dwóch ścian wyjdź prostopadle do ich wspólnej krawędzi z tego samego punktu (w ostrosłupie prawidłowym – ze środka krawędzi podstawy).'
  - icon: 3️⃣
    title: Narysuj osobno płaski trójkąt prostokątny 2D!
    text: 'Obok szkicu 3D **zawsze** przerysuj znaleziony trójkąt na płasko, z wyraźnym symbolem kąta prostego. Dzięki temu perspektywa przestanie mylić oczy.'
  - icon: 4️⃣
    title: Opisz wszystkie trzy boki tego trójkąta
    text: 'Podpisz pionową przyprostokątną (często $H$), przyprostokątną leżącą w podstawie ($d$, $R$ albo $r$) oraz przeciwprostokątną ($D$, $b$ albo $h_b$).'
  - icon: 5️⃣
    title: Zastosuj trygonometrię albo twierdzenie Pitagorasa
    text: 'W płaskim trójkącie prostokątnym wszystko staje się zwykłą planimetrią: używasz $\sin$, $\cos$, $\operatorname{tg}$ oraz twierdzenia Pitagorasa i po problemie!'
done: Złota zasada opanowana – teraz przetestuj ją na konkretnych obliczeniach!
```

## Przykłady rozwiązane krok po kroku

### Przykład 1: Dwa różne kąty tej samej przekątnej w graniastosłupie

**Zadanie:** W graniastosłupie prawidłowym czworokątnym krawędź podstawy ma długość $a = 6$, a przekątna graniastosłupa $AC_1$ jest nachylona do płaszczyzny podstawy pod kątem $\alpha = 60^\circ$.
a) Oblicz wysokość $H$ i długość przekątnej $D = \lvert AC_1 \rvert$ tego graniastosłupa.
b) Oblicz sinus kąta $\gamma$ nachylenia tej przekątnej do płaszczyzny ściany bocznej $ABB_1A_1$.

```derivation
title: 'Przykład 1: Przekątna graniastosłupa – kąt z podstawą i ze ścianą boczną'
steps:
  - label: 'Część a) – Przekątna podstawy (rzut odcinka AC₁ na podstawę)'
    text: 'Podstawą jest kwadrat o boku $a = 6$, więc rzutem odcinka $AC_1$ na podstawę jest przekątna $d = \lvert AC \rvert$:'
    eq: 'd = a\sqrt{2} = 6\sqrt{2}'
    op: 'Wyciągamy trójkąt prostokątny $ACC_1$ i zapisujemy $\operatorname{tg} 60^\circ$'
    why: 'Kąt prosty leży przy $C$, a kąt $\alpha = 60^\circ$ przy $A$. Znamy przyprostokątną przyległą $d$ i szukamy przyprostokątnej naprzeciwko ($H$), więc używamy tangensa.'
  - label: 'Część a) – Obliczenie wysokości H'
    eq: '\operatorname{tg} 60^\circ = \frac{H}{d}'
    op: 'Podstawiamy $\operatorname{tg} 60^\circ = \sqrt{3}$ oraz $d = 6\sqrt{2}$'
    why: 'Wstawiamy dokładną wartość tangensa kąta $60^\circ$ i wyznaczoną przekątną podstawy.'
  - eq: '\sqrt{3} = \frac{H}{6\sqrt{2}}'
    op: 'Mnożymy obie strony przez $6\sqrt{2}$'
    why: 'Izolujemy $H$, korzystając z własności $\sqrt{3} \cdot \sqrt{2} = \sqrt{6}$.'
  - eq: 'H = 6\sqrt{6}'
    op: 'W tym samym trójkącie $ACC_1$ zapisujemy $\cos 60^\circ$, aby wyznaczyć $D$'
    why: 'Cosinus łączy znaną przyprostokątną przyległą $d$ z szukaną przeciwprostokątną $D = \lvert AC_1 \rvert$.'
  - label: 'Część a) – Obliczenie przekątnej bryły D'
    eq: '\cos 60^\circ = \frac{d}{D}'
    op: 'Podstawiamy $\cos 60^\circ = \frac{1}{2}$ oraz $d = 6\sqrt{2}$'
    why: 'Uzyskujemy równanie proporcjonalne na $D$.'
  - eq: '\frac{1}{2} = \frac{6\sqrt{2}}{D}'
    op: 'Mnożymy na krzyż'
    why: 'Skoro połowa przekątnej $D$ wynosi $6\sqrt{2}$, to cała przekątna jest dwa razy dłuższa.'
  - eq: 'D = 12\sqrt{2}'
    note: 'Kontrola z Pitagorasa: $d^2 + H^2 = 72 + 216 = 288$ oraz $D^2 = (12\sqrt{2})^2 = 288$ – zgadza się.'
    op: 'Przechodzimy do części b) – trójkąta prostokątnego $AB_1C_1$'
    why: 'Odcinek prostopadły z $C_1$ na ścianę $ABB_1A_1$ trafia dokładnie w $B_1$. W trójkącie $AB_1C_1$ (kąt prosty przy $B_1$) przeciwprostokątną jest $D = 12\sqrt{2}$, a bokiem naprzeciwko kąta $\gamma$ jest krawędź $\lvert B_1C_1 \rvert = a = 6$.'
  - label: 'Część b) – Sinus kąta ze ścianą boczną'
    eq: '\sin\gamma = \frac{\lvert B_1C_1 \rvert}{\lvert AC_1 \rvert}'
    op: 'Podstawiamy $\lvert B_1C_1 \rvert = 6$ oraz $\lvert AC_1 \rvert = 12\sqrt{2}$'
    why: 'Sinus to iloraz przyprostokątnej leżącej naprzeciwko kąta przez przeciwprostokątną – nie trzeba nawet obliczać przekątnej ściany $AB_1$!'
  - eq: '\sin\gamma = \frac{6}{12\sqrt{2}}'
    op: 'Skracamy ułamek przez $6$'
    why: 'Upraszczamy liczby przed usunięciem niewymierności z mianownika.'
  - eq: '\sin\gamma = \frac{1}{2\sqrt{2}}'
    op: 'Usuwamy niewymierność z mianownika (mnożymy przez $\frac{\sqrt{2}}{\sqrt{2}}$)'
    why: 'Ponieważ $\sqrt{2} \cdot \sqrt{2} = 2$, w mianowniku otrzymujemy $2 \cdot 2 = 4$.'
  - eq: '\sin\gamma = \frac{\sqrt{2}}{4}'
result: 'a) $H = 6\sqrt{6}$ oraz $D = 12\sqrt{2}$; b) $\sin\gamma = \frac{\sqrt{2}}{4}$.'
```

### Przykład 2: Kąt ściany bocznej kontra kąt krawędzi bocznej w tym samym ostrosłupie

**Zadanie:** W ostrosłupie prawidłowym czworokątnym krawędź podstawy ma długość $a = 8$, a wysokość ostrosłupa wynosi $H = 4\sqrt{3}$. Wyznacz miarę kąta $\beta$ nachylenia ściany bocznej do podstawy oraz tangens kąta $\alpha$ nachylenia krawędzi bocznej do podstawy.

```derivation
title: 'Przykład 2: Porównanie kąta ściany bocznej (β) i krawędzi bocznej (α)'
steps:
  - label: 'Krok 1 – Kąt nachylenia ściany bocznej do podstawy (β)'
    text: 'Wyciągamy trójkąt prostokątny $\triangle SOM$ o przyprostokątnych $H = 4\sqrt{3}$ oraz $r = \frac{a}{2} = 4$.'
    eq: '\operatorname{tg}\beta = \frac{H}{r}'
    op: 'Podstawiamy $H = 4\sqrt{3}$ oraz $r = 4$'
    why: 'Dla ściany bocznej przyprostokątną w podstawie jest promień okręgu wpisanego $r = \frac{a}{2}$. Obie przyprostokątne łączy tangens.'
  - eq: '\operatorname{tg}\beta = \frac{4\sqrt{3}}{4} = \sqrt{3}'
    op: 'Odczytujemy miarę kąta ostrego $\beta$'
    why: 'Wśród kątów ostrych tangens równy $\sqrt{3}$ ma wyłącznie kąt $60^\circ$.'
  - eq: '\beta = 60^\circ'
    op: 'Wyciągamy drugi trójkąt $\triangle SOA$ dla krawędzi bocznej'
    why: 'Dla krawędzi bocznej przyprostokątną w podstawie jest połowa przekątnej kwadratu: $R = \frac{a\sqrt{2}}{2} = 4\sqrt{2}$.'
  - label: 'Krok 2 – Tangens kąta nachylenia krawędzi bocznej (α)'
    eq: '\operatorname{tg}\alpha = \frac{H}{R}'
    op: 'Podstawiamy $H = 4\sqrt{3}$ oraz $R = 4\sqrt{2}$'
    why: 'Znamy obie przyprostokątne trójkąta $\triangle SOA$, więc znów korzystamy z tangensa.'
  - eq: '\operatorname{tg}\alpha = \frac{4\sqrt{3}}{4\sqrt{2}}'
    op: 'Skracamy czwórki w liczniku i mianowniku'
    why: 'Upraszczamy ułamek przed usunięciem niewymierności.'
  - eq: '\operatorname{tg}\alpha = \frac{\sqrt{3}}{\sqrt{2}}'
    op: 'Usuwamy niewymierność z mianownika (mnożymy przez $\frac{\sqrt{2}}{\sqrt{2}}$)'
    why: 'W liczniku mamy $\sqrt{3} \cdot \sqrt{2} = \sqrt{6}$, a w mianowniku $\sqrt{2} \cdot \sqrt{2} = 2$.'
  - eq: '\operatorname{tg}\alpha = \frac{\sqrt{6}}{2} \approx 1{,}225'
    note: 'Taki tangens odpowiada kątowi $\alpha \approx 51^\circ$.'
result: 'Kąt nachylenia ściany bocznej wynosi $\beta = 60^\circ$, a tangens kąta krawędzi bocznej $\operatorname{tg}\alpha = \frac{\sqrt{6}}{2}$ ($\alpha \approx 51^\circ$). Zgodnie z intuicją ściana boczna jest bardziej stroma niż krawędź boczna.'
```

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Ostrosłup prawidłowy trójkątny'
prompt: 'Krawędź podstawy ostrosłupa prawidłowego trójkątnego ma długość $a = 6\sqrt{3}$, a jego wysokość wynosi $H = 3$. Oblicz miarę kąta $\beta$ nachylenia ściany bocznej do podstawy oraz tangens kąta $\alpha$ nachylenia krawędzi bocznej do podstawy.'
hint: 'Oblicz najpierw wysokość trójkąta równobocznego w podstawie: $h_p = \frac{a\sqrt{3}}{2}$. Następnie podziel ją w stosunku $2 : 1$, aby dostać $R = \frac{2}{3} h_p$ (do krawędzi bocznej) oraz $r = \frac{1}{3} h_p$ (do ściany bocznej).'
steps:
  - label: 'Krok 1 – Wysokość podstawy'
    eq: 'h_p = \frac{a\sqrt{3}}{2}'
    op: 'Podstawiamy $a = 6\sqrt{3}$'
    why: 'Podstawą jest trójkąt równoboczny, a jego wysokość posłuży do wyznaczenia odcinków $r$ i $R$.'
  - eq: 'h_p = \frac{6\sqrt{3} \cdot \sqrt{3}}{2} = \frac{18}{2} = 9'
    op: 'Dzielimy wysokość $h_p$ w stosunku $2 : 1$'
    why: 'Spodek wysokości ostrosłupa prawidłowego trójkątnego leży w środku ciężkości podstawy, więc $r = \frac{1}{3} h_p$ (dla ściany bocznej) i $R = \frac{2}{3} h_p$ (dla krawędzi bocznej).'
  - label: 'Krok 2 – Promienie okręgu wpisanego i opisanego w podstawie'
    eq: 'r = \frac{1}{3} \cdot 9 = 3'
    op: 'Obliczamy promień okręgu opisanego $R$'
    why: 'Promień $R$ jest dwa razy dłuższy niż $r$.'
  - eq: 'R = \frac{2}{3} \cdot 9 = 6'
    op: 'Wyznaczamy $\operatorname{tg}\beta$ w trójkącie ściany bocznej $\triangle SOM$'
    why: 'Przyprostokątnymi są wysokość $H = 3$ oraz odcinek $r = 3$.'
  - label: 'Krok 3 – Kąt nachylenia ściany bocznej (β)'
    eq: '\operatorname{tg}\beta = \frac{H}{r} = \frac{3}{3} = 1'
    op: 'Odczytujemy miarę kąta ostrego $\beta$'
    why: 'Jedynym kątem ostrym o tangensie równym $1$ jest kąt $45^\circ$.'
  - eq: '\beta = 45^\circ'
    op: 'Wyznaczamy $\operatorname{tg}\alpha$ w trójkącie krawędzi bocznej $\triangle SOA$'
    why: 'Przyprostokątnymi są wysokość $H = 3$ oraz odcinek $R = 6$.'
  - label: 'Krok 4 – Tangens kąta krawędzi bocznej (α)'
    eq: '\operatorname{tg}\alpha = \frac{H}{R} = \frac{3}{6} = \frac{1}{2}'
result: 'Kąt nachylenia ściany bocznej wynosi $\beta = 45^\circ$, a tangens kąta nachylenia krawędzi bocznej $\operatorname{tg}\alpha = \frac{1}{2}$.'
```

```reveal
title: 'Zadanie 2: Słynna pułapka przekątnej sześcianu'
prompt: 'Jaki jest tangens kąta $\alpha$ nachylenia przekątnej sześcianu o krawędzi $a$ do płaszczyzny podstawy? Czy ten kąt wynosi $45^\circ$ i czy zależy od długości krawędzi $a$?'
hint: 'Rzutem przekątnej sześcianu na podstawę NIE jest krawędź podstawy $a$, lecz przekątna kwadratowej podstawy $d = a\sqrt{2}$!'
steps:
  - label: 'Krok 1 – Wyciągnięcie właściwego trójkąta prostokątnego'
    text: 'Rzutem przekątnej sześcianu na podstawę jest przekątna kwadratu $d$, a wysokością jest krawędź boczna $H = a$:'
    eq: 'd = a\sqrt{2}'
    op: 'Zapisujemy $\operatorname{tg}\alpha = \frac{H}{d}$'
    why: 'W trójkącie prostokątnym o przyprostokątnych $H = a$ i $d = a\sqrt{2}$ wysokość $H$ leży naprzeciwko szukanego kąta $\alpha$.'
  - label: 'Krok 2 – Obliczenie tangensa kąta α'
    eq: '\operatorname{tg}\alpha = \frac{a}{a\sqrt{2}}'
    op: 'Skracamy ułamek przez $a$ (bo $a > 0$)'
    why: 'Krawędź $a$ całkowicie znika z ułamka – oznacza to, że kąt nachylenia przekątnej nie zależy od wielkości sześcianu.'
  - eq: '\operatorname{tg}\alpha = \frac{1}{\sqrt{2}}'
    op: 'Usuwamy niewymierność z mianownika (mnożymy przez $\frac{\sqrt{2}}{\sqrt{2}}$)'
    why: 'Zapis z wymiernym mianownikiem łatwo porównać z wartością $\operatorname{tg} 45^\circ = 1$.'
  - eq: '\operatorname{tg}\alpha = \frac{\sqrt{2}}{2} \approx 0{,}707'
    note: 'Ponieważ $\frac{\sqrt{2}}{2} < 1 = \operatorname{tg} 45^\circ$, kąt $\alpha$ jest mniejszy od $45^\circ$ (wynosi ok. $35{,}3^\circ$).'
result: '$\operatorname{tg}\alpha = \frac{\sqrt{2}}{2}$. Kąt **nie wynosi $45^\circ$** (wynosi ok. $35{,}3^\circ$) i **nie zależy od długości krawędzi $a$** – jest identyczny w kostce do gry i w ogromnym kontenerze.'
```

## Ćwiczenie aktywne: Dopasuj właściwy odcinek w podstawie

```match
title: Jaka przyprostokątna leży w podstawie wyciągniętego trójkąta?
task: 'Połącz opis kąta w bryle z właściwym odcinkiem leżącym w podstawie (drugą przyprostokątną jest wysokość bryły $H$).'
pairs:
  - { left: 'Przekątna prostopadłościanu $a \times b \times H$ i podstawa', right: 'Przekątna podstawy $d = \sqrt{a^2 + b^2}$' }
  - { left: 'Krawędź boczna ostrosłupa prawidłowego czworokątnego i podstawa', right: 'Połowa przekątnej kwadratu $R = \frac{a\sqrt{2}}{2}$' }
  - { left: 'Ściana boczna ostrosłupa prawidłowego czworokątnego i podstawa', right: 'Połowa boku kwadratu $r = \frac{a}{2}$' }
  - { left: 'Krawędź boczna ostrosłupa prawidłowego trójkątnego i podstawa', right: 'Promień okręgu opisanego $R = \frac{2}{3} h_p = \frac{a\sqrt{3}}{3}$' }
  - { left: 'Ściana boczna ostrosłupa prawidłowego trójkątnego i podstawa', right: 'Promień okręgu wpisanego $r = \frac{1}{3} h_p = \frac{a\sqrt{3}}{6}$' }
```

## Sprawdź się

```quiz
title: Quiz – kąty w przestrzeni 3D
questions:
  - question: 'W ostrosłupie prawidłowym czworokątnym $\alpha$ to kąt nachylenia krawędzi bocznej do podstawy, a $\beta$ to kąt nachylenia ściany bocznej do podstawy. Która zależność jest zawsze prawdziwa?'
    options:
      - text: '$\beta > \alpha$'
        correct: true
      - text: '$\alpha > \beta$'
        feedback: 'Pomyśl o wspinaczce na tę samą wysokość $H$: z narożnika podstawy do środka masz dłuższą drogę ($R = \frac{a\sqrt{2}}{2}$) niż ze środka boku ($r = \frac{a}{2}$), więc podejście po krawędzi jest łagodniejsze ($\alpha < \beta$).'
      - text: '$\alpha = \beta$'
        feedback: 'Te kąty leżą w dwóch różnych trójkątach prostokątnych: jeden ma w podstawie $R = \frac{a\sqrt{2}}{2}$, a drugi $r = \frac{a}{2}$, więc nigdy nie są równe.'
    explanation: 'Ponieważ $\operatorname{tg}\beta = \frac{H}{r}$, $\operatorname{tg}\alpha = \frac{H}{R}$ oraz $r < R$, zawsze zachodzi $\operatorname{tg}\beta > \operatorname{tg}\alpha$, a dla kątów ostrych oznacza to $\beta > \alpha$.'
  - question: 'W ostrosłupie prawidłowym trójkątnym krawędź podstawy ma długość $a = 12$, a wysokość bryły wynosi $H = 2\sqrt{3}$. Ile wynosi kąt nachylenia ściany bocznej do podstawy?'
    options:
      - text: '$45^\circ$'
        correct: true
      - text: '$30^\circ$'
        feedback: 'Uważaj: tangens $\frac{\sqrt{3}}{3}$ powstaje przy pomyleniu podstawy trójkątnej z kwadratem i wstawieniu $\frac{a}{2} = 6$ zamiast $r = 2\sqrt{3}$.'
      - text: '$60^\circ$'
        feedback: 'Dla $a = 12$ mamy $h_p = 6\sqrt{3}$, więc $r = 2\sqrt{3}$. Iloraz $\frac{H}{r}$ wynosi wtedy $1$, a nie $\sqrt{3}$.'
    explanation: |
      Wysokość trójkąta równobocznego w podstawie wynosi:

      $$
      h_p = \frac{12\sqrt{3}}{2} = 6\sqrt{3}
      $$

      Promień okręgu wpisanego w podstawę stanowi jej jedną trzecią:

      $$
      r = \frac{1}{3} h_p = 2\sqrt{3}
      $$

      Dla $H = 2\sqrt{3}$ obliczamy tangens kąta nachylenia ściany bocznej:

      $$
      \operatorname{tg}\beta = \frac{H}{r} = \frac{2\sqrt{3}}{2\sqrt{3}} = 1
      $$

      Stąd $\beta = 45^\circ$.
  - question: 'Przekątna sześcianu o krawędzi $a$ tworzy z płaszczyzną ściany bocznej kąt $\gamma$. Ile wynosi $\sin\gamma$?'
    options:
      - text: '$\frac{\sqrt{3}}{3}$'
        correct: true
      - text: '$\frac{\sqrt{2}}{2}$'
        feedback: '$\frac{\sqrt{2}}{2}$ to sinus kąta $45^\circ$, jaki przekątna **ściany** tworzy z krawędzią, a nie przekątna całego sześcianu ze ścianą!'
      - text: '$\frac{1}{2}$'
        feedback: 'Przekątna sześcianu ma długość $D = a\sqrt{3}$, a odcinek prostopadły do ściany bocznej to krawędź $a$, więc $\sin\gamma = \frac{a}{a\sqrt{3}}$.'
    explanation: |
      Wyciągamy trójkąt prostokątny zbudowany z przekątnej sześcianu ($a\sqrt{3}$), przekątnej ściany bocznej ($a\sqrt{2}$) i krawędzi prostopadłej do tej ściany ($a$). Naprzeciwko kąta $\gamma$ leży krawędź $a$, więc:

      $$
      \sin\gamma = \frac{a}{a\sqrt{3}}
      $$

      Po skróceniu przez $a$ i usunięciu niewymierności z mianownika otrzymujemy:

      $$
      \sin\gamma = \frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}
      $$
  - question: 'Które dwa odcinki tworzą kąt dwuścienny między ścianą boczną a podstawą w ostrosłupie prawidłowym?'
    options:
      - text: 'Wysokość ściany bocznej $h_b$ oraz promień okręgu wpisanego w podstawę $r$'
        correct: true
      - text: 'Krawędź boczna $b$ oraz połowa przekątnej podstawy $R$'
        feedback: 'Te dwa odcinki tworzą kąt nachylenia **krawędzi bocznej** do podstawy, a nie ściany bocznej!'
      - text: 'Krawędź boczna $b$ oraz krawędź podstawy $a$'
        feedback: 'Ten kąt leży wyłącznie wewnątrz ściany bocznej i w ogóle nie mierzy jej nachylenia do płaszczyzny podstawy.'
    explanation: 'Oba ramiona kąta dwuściennego muszą wychodzić z tego samego punktu krawędzi podstawy i być do niej prostopadłe – w ostrosłupie prawidłowym są to dokładnie $h_b$ oraz $r$.'
```

## Podsumowanie

- **Przesunięcie równoległe (kąt między odcinkami):** jeśli dwa odcinki w przestrzeni są skośne (nie przecinają się i nie są równoległe), przesuń jeden z nich równolegle aż do wspólnego wierzchołka – wtedy od razu zobaczysz płaski trójkąt z szukanym kątem.
- **Zasada cienia (rzutu prostokątnego):** kąt między odcinkiem a płaszczyzną to kąt między tym odcinkiem a jego rzutem prostokątnym na płaszczyznę – zawsze daje to płaski trójkąt prostokątny.
- **Zasada otwartego laptopa (kąt dwuścienny):** kąt między dwiema płaszczyznami mierzymy wyłącznie za pomocą dwóch półprostych **prostopadłych do ich wspólnej krawędzi**.
- **W ostrosłupie prawidłowym istnieją dwa zupełnie różne trójkąty prostokątne:** trójkąt krawędzi bocznej $(H, R, b)$ daje kąt $\alpha$, a trójkąt ściany bocznej $(H, r, h_b)$ daje kąt $\beta$, przy czym zawsze $\beta > \alpha$.
- **W podstawie trójkątnej** pamiętaj o podziale wysokości $h_p = \frac{a\sqrt{3}}{2}$ w stosunku $2 : 1$: do krawędzi bocznej bierzesz $R = \frac{2}{3} h_p = \frac{a\sqrt{3}}{3}$, a do ściany bocznej $r = \frac{1}{3} h_p = \frac{a\sqrt{3}}{6}$.
- **Złoty nawyk:** obok rysunku 3D zawsze przerysuj wybrany trójkąt prostokątny na płasko – wtedy złudzenia perspektywy nie mają żadnych szans.
