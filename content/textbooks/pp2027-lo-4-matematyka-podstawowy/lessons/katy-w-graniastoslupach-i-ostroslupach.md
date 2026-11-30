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

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Ta sama przekątna – dwa różne kąty
caption: 'Liczby z Przykładu 1: graniastosłup prawidłowy czworokątny o krawędzi podstawy $a = 6$, przekątna $AC_1$ nachylona do podstawy pod kątem $\alpha$. Wybierz trójkąt, obróć bryłę (przeciągnij ją albo użyj suwaka) i porównaj z trójkątem narysowanym obok „na płasko”.'
height: 480
params: { bryla: graniastoslup, n: 4, a: 6, dane: kat-przekatnej, wierzcholki: A1, jedn: '' }
controls:
  - id: trojkat
    label: Kąt przekątnej
    type: choice
    value: '2'
    options:
      - { value: '0', label: sama bryła }
      - { value: '2', label: 'z podstawą (ACC₁)' }
      - { value: '3', label: 'ze ścianą boczną (AB₁C₁)' }
  - { id: alfa, label: Kąt α z podstawą, type: slider, min: 30, max: 75, step: 15, value: 60, unit: '°' }
  - { id: obrot, label: Obrót bryły, type: slider, min: -180, max: 180, step: 5, value: 30, unit: '°' }
steps:
  - title: Bryła i jej przekątna
    text: 'Podstawa to kwadrat $ABCD$ o boku $6$, krawędzie boczne stoją pionowo. Przekątna bryły łączy $A$ z $C_1$.'
    state: { trojkat: '0', alfa: 60, obrot: 30, pochyl: 20 }
  - title: Cień na podłodze
    text: 'Pion z $C_1$ trafia w $C$, więc cieniem przekątnej na podstawie jest przekątna podstawy $AC = d_p = 6\sqrt{2}$. Trójkąt $ACC_1$ ma kąt prosty przy $C$.'
    state: { trojkat: '2', alfa: 60, obrot: 30, pochyl: 20 }
  - title: Liczymy z kąta 60°
    text: '$\operatorname{tg} 60^\circ = \frac{H}{6\sqrt{2}}$, więc $H = 6\sqrt{6}$, a przekątna $D = 12\sqrt{2}$. Rachunek obok sprawdza to twierdzeniem Pitagorasa.'
    state: { trojkat: '2', alfa: 60, obrot: 30, pochyl: 20 }
  - title: Teraz „ziemią” jest ściana boczna
    text: 'Pion z $C_1$ na ścianę $ABB_1A_1$ trafia w $B_1$, bo krawędź $B_1C_1$ jest prostopadła do całej tej ściany. Trójkąt $AB_1C_1$ ma kąt prosty przy $B_1$, choć na rysunku 3D tego nie widać.'
    state: { trojkat: '3', alfa: 60, obrot: 60, pochyl: 25 }
  - title: Kąt γ jest dużo mniejszy
    text: 'Naprzeciw kąta $\gamma$ leży krawędź $B_1C_1 = 6$, a przeciwprostokątną jest $D = 12\sqrt{2}$: $\sin\gamma = \frac{6}{12\sqrt{2}} = \frac{\sqrt{2}}{4}$, czyli $\gamma \approx 20{,}7^\circ$.'
    state: { trojkat: '3', alfa: 60, obrot: 60, pochyl: 25 }
  - title: Twoja kolej
    text: 'Zmieniaj kąt $\alpha$ i przełączaj trójkąty. Który z dwóch kątów rośnie szybciej, gdy graniastosłup robi się wyższy?'
    state: { trojkat: '2', alfa: 45, obrot: 30, pochyl: 20 }
parts:
  - id: trojkat
    name: Wyciągnięty trójkąt prostokątny
    text: 'Podświetlony w bryle i narysowany obok „na płasko” – z kątem prostym tam, gdzie wynika to z geometrii bryły, a nie z rysunku.'
  - id: przekatna-bryly
    name: Przekątna bryły D
    text: 'Odcinek $AC_1$ – przeciwprostokątna w obu trójkątach.'
  - id: przekatna-podstawy
    name: Przekątna podstawy
    text: 'Cień przekątnej bryły na podstawie: $d_p = a\sqrt{2}$.'
  - id: przekatna-sciany
    name: Przekątna ściany bocznej
    text: 'Cień przekątnej bryły na ścianie $ABB_1A_1$: $d_b = \sqrt{a^2 + H^2}$.'
  - id: krawedz-podstawy
    name: Krawędź B₁C₁
    text: 'Prostopadła do ściany $ABB_1A_1$ – to „pion” dla kąta ze ścianą boczną.'
  - id: wysokosc
    name: Wysokość H
    text: 'Krawędź boczna graniastosłupa prostego – prostopadła do podstawy.'
  - id: kat
    name: Szukany kąt
    text: 'Zawsze przy punkcie $A$, w którym przekątna przebija płaszczyznę.'
  - id: obliczenia
    name: Rachunek
    text: 'Długości zapisane dokładnie, z przybliżeniem, i miara kąta liczona z modelu.'
```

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

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Kąt krawędzi bocznej czy kąt ściany bocznej?
caption: 'Liczby z Przykładu 2: $a = 8$, $H = 4\sqrt{3}$. Różowy łuk to kąt nachylenia do podstawy: przy narożniku $A$ dla krawędzi bocznej, przy środku boku $M$ dla ściany bocznej.'
height: 480
params: { a: 8, H: 6.928203230275509, krawedz: b, jedn: '', kat: trojkat }
controls:
  - id: trojkat
    label: Trójkąt
    type: choice
    value: '2'
    options:
      - { value: '2', label: 'krawędzi bocznej (SOA)' }
      - { value: '1', label: 'ściany bocznej (SOM)' }
  - id: n
    label: Podstawa
    type: choice
    value: '4'
    options:
      - { value: '4', label: kwadrat }
      - { value: '3', label: trójkąt równoboczny }
  - { id: obrot, label: Obrót bryły, type: slider, min: -180, max: 180, step: 5, value: 30, unit: '°' }
steps:
  - title: Najpierw podłoga
    text: 'Z góry: od środka $O$ do narożnika $A$ jest $R = \frac{a\sqrt{2}}{2} = 4\sqrt{2}$, a do środka boku $M$ tylko $r = \frac{a}{2} = 4$.'
    state: { trojkat: '0', n: '4', obrot: 20, pochyl: 62, pokaz: 'r,R' }
  - title: Krawędź boczna – trójkąt SOA
    text: 'Cieniem krawędzi bocznej $SA$ jest $OA = R$. W trójkącie $SOA$: $\operatorname{tg}\alpha = \frac{4\sqrt{3}}{4\sqrt{2}} = \frac{\sqrt{6}}{2}$, czyli $\alpha \approx 50{,}8^\circ$.'
    state: { trojkat: '2', n: '4', obrot: -40, pochyl: 20, pokaz: 'H,hb,k' }
  - title: Ściana boczna – trójkąt SOM
    text: 'Kąt dwuścienny mierzymy prostopadle do krawędzi $BC$: wysokością ściany $SM$ i odcinkiem $OM = r$. $\operatorname{tg}\beta = \frac{4\sqrt{3}}{4} = \sqrt{3}$, więc $\beta = 60^\circ$.'
    state: { trojkat: '1', n: '4', obrot: 50, pochyl: 20, pokaz: 'H,hb,k' }
  - title: Ta sama wysokość, inna droga w poziomie
    text: 'Oba trójkąty mają pionową przyprostokątną $H$. Krótszy odcinek w podstawie ($r < R$) daje bardziej stromy kąt – dlatego zawsze $\beta > \alpha$.'
    state: { trojkat: '1', n: '4', obrot: 10, pochyl: 35, pokaz: 'H,hb,k,r,R' }
  - title: Podstawa trójkątna
    text: 'W trójkącie równobocznym środek dzieli wysokość $h_p$ w stosunku $2 : 1$: do ściany bocznej bierzesz $r = \frac{1}{3}h_p = \frac{a\sqrt{3}}{6}$, do krawędzi $R = \frac{2}{3}h_p = \frac{a\sqrt{3}}{3}$.'
    state: { trojkat: '1', n: '3', obrot: 30, pochyl: 20, pokaz: 'H,hb,k' }
  - title: Twoja kolej
    text: 'Przełączaj trójkąty i podstawy. Sprawdź, czy przy każdej podstawie kąt ściany jest większy od kąta krawędzi.'
    state: { trojkat: '2', n: '3', obrot: -40, pochyl: 20, pokaz: 'H,hb,k' }
parts:
  - id: trojkat
    name: Trójkąt prostokątny
    text: 'Podświetlony w bryle i narysowany obok „na płasko”.'
  - id: kat
    name: Kąt nachylenia do podstawy
    text: 'Kąt krawędzi bocznej leży przy narożniku $A$, kąt ściany bocznej – przy środku krawędzi podstawy $M$.'
  - id: wysokosc
    name: Wysokość H
    text: 'Odcinek $SO$ – pionowa przyprostokątna w obu trójkątach.'
  - id: wysokosc-sciany
    name: Wysokość ściany bocznej h_b
    text: 'Odcinek $SM$, prostopadły do krawędzi podstawy – ramię kąta dwuściennego.'
  - id: krawedz-boczna
    name: Krawędź boczna b
    text: 'Odcinek $SA$ – przeciwprostokątna trójkąta $SOA$.'
  - id: polowa-boku
    name: Odcinek OM = r
    text: 'Promień okręgu wpisanego w podstawę – leży w trójkącie ściany bocznej.'
  - id: polowa-przekatnej
    name: Odcinek OA = R
    text: 'Promień okręgu opisanego na podstawie – cień krawędzi bocznej.'
  - id: obliczenia
    name: Rachunek
    text: 'Miara kąta i twierdzenie Pitagorasa dla podświetlonego trójkąta.'
```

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
text: 'Wyobraź sobie, że wspinasz się na piramidę Cheopsa na tę samą wysokość $H$. Masz dwie trasy: prosto w górę środkiem ściany (po odcinku $MS$) albo wzdłuż narożnej krawędzi (po odcinku $AS$). Ponieważ w podstawie droga do środka jest dłuższa z narożnika niż ze środka boku ($R > r$), to wspinając się po krawędzi pokonujesz tę samą wysokość $H$ na dłuższym dystansie poziomym – podejście jest więc **łagodniejsze**! Matematycznie: $\operatorname{tg}\beta = \frac{H}{r} > \frac{H}{R} = \operatorname{tg}\alpha$, więc zawsze **$\beta > \alpha$**.'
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
a) Oblicz wysokość $H$ i długość przekątnej $D = AC_1$ tego graniastosłupa.
b) Oblicz sinus kąta $\gamma$ nachylenia tej przekątnej do płaszczyzny ściany bocznej $ABB_1A_1$.

**Rozwiązanie:**

**a) Kąt z podstawą ($\triangle ACC_1$):**
Podstawą jest kwadrat o boku $a = 6$, więc jej przekątna (rzut odcinka $AC_1$ na podstawę) wynosi:

$$
d = a\sqrt{2} = 6\sqrt{2}
$$

W płaskim trójkącie prostokątnym $ACC_1$ (kąt prosty przy $C$, kąt $\alpha = 60^\circ$ przy $A$) odczytujemy:

$$
\operatorname{tg} 60^\circ = \frac{H}{d} \implies \sqrt{3} = \frac{H}{6\sqrt{2}} \implies H = 6\sqrt{6}
$$

$$
\cos 60^\circ = \frac{d}{D} \implies \frac{1}{2} = \frac{6\sqrt{2}}{D} \implies D = 12\sqrt{2}
$$

Sprawdzenie z twierdzenia Pitagorasa: $(6\sqrt{2})^2 + (6\sqrt{6})^2 = 72 + 216 = 288 = (12\sqrt{2})^2$. Zgadza się!

**b) Kąt ze ścianą boczną $ABB_1A_1$ ($\triangle AB_1C_1$):**
Opuszczamy z punktu $C_1$ odcinek prostopadły do ściany $ABB_1A_1$ – trafia on w wierzchołek $B_1$. W wyciągniętym trójkącie prostokątnym $AB_1C_1$ (kąt prosty przy $B_1$) przeciwprostokątną jest przekątna $AC_1 = D = 12\sqrt{2}$, a przyprostokątną leżącą **naprzeciwko** kąta $\gamma$ jest krawędź $B_1C_1 = a = 6$:

$$
\sin\gamma = \frac{B_1C_1}{AC_1} = \frac{6}{12\sqrt{2}} = \frac{1}{2\sqrt{2}} = \frac{\sqrt{2}}{4}
$$

Zauważ, jak szybko udało się rozwiązać podpunkt (b), bez potrzeby liczenia przekątnej ściany $AB_1$!

### Przykład 2: Kąt ściany bocznej kontra kąt krawędzi bocznej w tym samym ostrosłupie

**Zadanie:** W ostrosłupie prawidłowym czworokątnym krawędź podstawy ma długość $a = 8$, a wysokość ostrosłupa wynosi $H = 4\sqrt{3}$. Wyznacz miarę kąta $\beta$ nachylenia ściany bocznej do podstawy oraz tangens kąta $\alpha$ nachylenia krawędzi bocznej do podstawy.

**Rozwiązanie:**

1. **Kąt nachylenia ściany bocznej do podstawy ($\beta$):**
   Wyciągamy trójkąt $\triangle SOM$ z przyprostokątnymi $H = 4\sqrt{3}$ oraz $r = \frac{a}{2} = 4$:

$$
\operatorname{tg}\beta = \frac{H}{r} = \frac{4\sqrt{3}}{4} = \sqrt{3} \implies \beta = 60^\circ
$$

2. **Kąt nachylenia krawędzi bocznej do podstawy ($\alpha$):**
   Wyciągamy drugi trójkąt – $\triangle SOA$ – z przyprostokątnymi $H = 4\sqrt{3}$ oraz $R = \frac{a\sqrt{2}}{2} = 4\sqrt{2}$:

$$
\operatorname{tg}\alpha = \frac{H}{R} = \frac{4\sqrt{3}}{4\sqrt{2}} = \frac{\sqrt{3}}{\sqrt{2}} = \frac{\sqrt{6}}{2} \approx 1{,}225
$$

Spójrz na oba wyniki razem: $\operatorname{tg}\alpha \approx 1{,}225$ (czyli $\alpha \approx 51^\circ$), natomiast $\beta = 60^\circ$. Dokładnie zgodnie z intuicją wspinaczki: ściana boczna jest wyraźnie bardziej stroma niż krawędź boczna!

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Ostrosłup prawidłowy trójkątny'
prompt: 'Krawędź podstawy ostrosłupa prawidłowego trójkątnego ma długość $a = 6\sqrt{3}$, a jego wysokość wynosi $H = 3$. Oblicz miarę kąta $\beta$ nachylenia ściany bocznej do podstawy oraz tangens kąta $\alpha$ nachylenia krawędzi bocznej do podstawy.'
hint: 'Oblicz najpierw wysokość trójkąta równobocznego w podstawie: $h_p = \frac{a\sqrt{3}}{2}$. Następnie podziel ją w stosunku $2 : 1$, aby dostać $R = \frac{2}{3} h_p$ (do krawędzi bocznej) oraz $r = \frac{1}{3} h_p$ (do ściany bocznej).'
answer: |
  Wysokość podstawy wynosi:
  $h_p = \frac{6\sqrt{3} \cdot \sqrt{3}}{2} = \frac{18}{2} = 9$.

  Środek podstawy dzieli tę wysokość na odcinki:
  - $r = \frac{1}{3} \cdot 9 = 3$ (dla ściany bocznej),
  - $R = \frac{2}{3} \cdot 9 = 6$ (dla krawędzi bocznej).

  Stąd:
  - $\operatorname{tg}\beta = \frac{H}{r} = \frac{3}{3} = 1 \implies \beta = 45^\circ$,
  - $\operatorname{tg}\alpha = \frac{H}{R} = \frac{3}{6} = \frac{1}{2}$.
```

```reveal
title: 'Zadanie 2: Słynna pułapka przekątnej sześcianu'
prompt: 'Jaki jest tangens kąta $\alpha$ nachylenia przekątnej sześcianu o krawędzi $a$ do płaszczyzny podstawy? Czy ten kąt wynosi $45^\circ$ i czy zależy od długości krawędzi $a$?'
hint: 'Rzutem przekątnej sześcianu na podstawę NIE jest krawędź podstawy $a$, lecz przekątna kwadratowej podstawy $d = a\sqrt{2}$!'
answer: |
  Wyciągamy trójkąt prostokątny o przyprostokątnych $H = a$ oraz $d = a\sqrt{2}$. Wtedy:
  $\operatorname{tg}\alpha = \frac{a}{a\sqrt{2}} = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2} \approx 0{,}707$.

  Ponieważ $\operatorname{tg} 45^\circ = 1$, a $\frac{\sqrt{2}}{2} < 1$, kąt ten jest **mniejszy niż $45^\circ$** (wynosi około $35{,}3^\circ$). Krawędź $a$ się skraca, więc kąt jest taki sam w każdym sześcianie – od kostki do gry po ogromny kontener.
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
        feedback: 'Uważaj: $\operatorname{tg} 30^\circ = \frac{\sqrt{3}}{3}$ wyszłoby przy pomyleniu podstawy trójkątnej z kwadratem i wstawieniu $\frac{a}{2} = 6$ zamiast $r = \frac{1}{3} h_p = 2\sqrt{3}$ (bo $\frac{2\sqrt{3}}{6} = \frac{\sqrt{3}}{3}$).'
      - text: '$60^\circ$'
        feedback: 'Policz uważnie $h_p = \frac{12\sqrt{3}}{2} = 6\sqrt{3}$, a potem $r = \frac{1}{3} h_p = 2\sqrt{3}$. Stąd $\operatorname{tg}\beta = \frac{2\sqrt{3}}{2\sqrt{3}} = 1$.'
    explanation: 'Wysokość podstawy to $h_p = 6\sqrt{3}$, więc $r = \frac{1}{3} h_p = 2\sqrt{3}$. Ponieważ $H = 2\sqrt{3}$, mamy $\operatorname{tg}\beta = \frac{H}{r} = 1$, czyli $\beta = 45^\circ$.'
  - question: 'Przekątna sześcianu o krawędzi $a$ tworzy z płaszczyzną ściany bocznej kąt $\gamma$. Ile wynosi $\sin\gamma$?'
    options:
      - text: '$\frac{\sqrt{3}}{3}$'
        correct: true
      - text: '$\frac{\sqrt{2}}{2}$'
        feedback: '$\frac{\sqrt{2}}{2}$ to sinus kąta $45^\circ$, jaki przekątna **ściany** tworzy z krawędzią, a nie przekątna całego sześcianu ze ścianą!'
      - text: '$\frac{1}{2}$'
        feedback: 'Przekątna sześcianu ma długość $D = a\sqrt{3}$, a odcinek prostopadły do ściany bocznej to krawędź $a$. Zatem $\sin\gamma = \frac{a}{a\sqrt{3}} = \frac{\sqrt{3}}{3}$.'
    explanation: 'W trójkącie prostokątnym zbudowanym z przekątnej sześcianu ($a\sqrt{3}$), przekątnej ściany bocznej ($a\sqrt{2}$) i krawędzi prostopadłej do tej ściany ($a$), naprzeciwko kąta $\gamma$ leży krawędź $a$, więc $\sin\gamma = \frac{a}{a\sqrt{3}} = \frac{\sqrt{3}}{3}$.'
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
