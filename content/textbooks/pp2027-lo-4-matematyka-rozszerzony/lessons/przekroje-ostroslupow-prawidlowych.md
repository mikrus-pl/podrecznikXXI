---
title: 'Przekroje ostrosłupów prawidłowych: przekroje osiowe, ukośne i trójkąty pomocnicze'
requirements: ["IV.9", "IV.5"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, jak powstaje przekrój płaski ostrosłupa prawidłowego i na czym polegają reguły łączenia punktów na ścianach oraz równoległości krawędzi przecięcia,
  - rozróżnisz dwa rodzaje przekrojów osiowych w ostrosłupie prawidłowym czworokątnym oraz przekrój osiowy w ostrosłupie prawidłowym trójkątnym,
  - wyznaczysz kształt i pole przekroju równoległego do podstawy oraz przekroju ukośnego przechodzącego przez krawędź podstawy z wykorzystaniem trójkątów pomocniczych,
  - zastosujesz funkcje trygonometryczne (w tym odczyt kątów z użyciem kalkulatora) i twierdzenie Pitagorasa do obliczania wymiarów oraz pól przekrojów ostrosłupów prawidłowych.
keywords: [przekrój ostrosłupa, ostrosłup prawidłowy, przekrój osiowy, przekrój ukośny, przekrój równoległy do podstawy, trójkąt pomocniczy, trapez równoramienny, trygonometria w stereometrii]
---

## Jak wygląda wnętrze piramidy po jednym cięciu laserem?

Wyobraź sobie pełny drewniany model ostrosłupa prawidłowego czworokątnego $ABCDS$ (jego podstawa $ABCD$ jest kwadratem, a spodek $O$ wysokości $SO$ leży dokładnie w punkcie przecięcia przekątnych tego kwadratu). Przetnijmy ten drewniany ostrosłup jednym, idealnie płaskim cięciem piły laserowej. Ślad, jaki płaszczyzna tnąca zostawia wewnątrz bryły, jest wielokątem płaskim – nazywamy go **przekrojem ostrosłupa**.

Zanim przejdziemy do jakichkolwiek wzorów, porównaj trzy konkretne cięcia tego samego ostrosłupa o krawędzi podstawy $a = 8\text{ cm}$ i wysokości $H = 6\text{ cm}$:

1. **Cięcie przez wierzchołek $S$ oraz przekątną podstawy $AC$:** płaszczyzna przecina podstawę wzdłuż przekątnej $AC$ i ściany boczne wzdłuż krawędzi bocznych $SA$ oraz $SC$. Otrzymujemy trójkąt równoramienny $\triangle ASC$ o podstawie długości $d = 8\sqrt{2}\text{ cm}$ i wysokości $H = 6\text{ cm}$.
2. **Cięcie przez wierzchołek $S$ oraz środki $M$ i $N$ przeciwległych krawędzi podstawy $AB$ i $CD$:** płaszczyzna przecina dwie naprzeciwległe ściany boczne wzdłuż ich wysokości $SM$ i $SN$. Otrzymujemy zupełnie inny trójkąt równoramienny $\triangle MSN$ o podstawie długości $a = 8\text{ cm}$ i tej samej wysokości $H = 6\text{ cm}$.
3. **Cięcie przechodzące przez krawędź podstawy $AB$, ale pochylone ukośnie tak, że przecina krawędzie boczne $SC$ i $SD$ w punktach $K$ i $L$:** płaszczyzna nie przechodzi już przez wierzchołek $S$, lecz odcina górną część ostrosłupa. Otrzymujemy czworokąt $ABKL$, który okazuje się **trapezem równoramiennym**!

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Trzy cięcia jednego ostrosłupa
caption: 'Ostrosłup prawidłowy czworokątny: $a = 8$ cm, $H = 6$ cm; $M$, $N$ – środki $AB$ i $CD$. Wybierz cięcie. Przeciągnij bryłę w bok, żeby ją obrócić.'
height: 460
markers: false
params: { widok: przekroj, bryla: ostroslup, n: 4, a: 8, H: 6, punkty: "M=AB, N=CD", nachylenie: 30, nazwy: "K=SC, L=SD", wyjmij: przekroj, licz: typ }
controls:
  - id: przekroj
    label: Cięcie przez
    type: choice
    value: "A,S,C"
    options:
      - { value: "A,S,C", label: S i przekątną AC }
      - { value: "M,S,N", label: "S, M i N" }
      - { value: "A,B", label: krawędź AB ukośnie }
  - { id: obrot, label: Obrót, type: slider, min: -180, max: 180, step: 5, value: 30 }
steps:
  - title: Przez przekątną podstawy
    text: 'Płaszczyzna zawiera wysokość $SO$ i przekątną $AC$. Ramiona przekroju to krawędzie boczne $SA$ i $SC$, podstawa – $8\sqrt{2}$, wysokość – $H = 6$.'
    state: { przekroj: "A,S,C", etap: 3, obrot: 30, odcinki: SO }
  - title: Przez środki przeciwległych boków
    text: 'Teraz płaszczyzna przechodzi przez $S$, $M$ i $N$. Ramiona to wysokości ścian $SM$ i $SN$, podstawa $MN = 8$, wysokość znowu $H$.'
    state: { przekroj: "M,S,N", etap: 3, obrot: 30, odcinki: SO }
  - title: Ukośnie przez krawędź AB
    text: 'Płaszczyzna zawiera $AB$, ale omija wierzchołek $S$. Na ścianie $SCD$ zostawia ślad $KL$ – przerywany, bo wynika z reguły krawędzi równoległych: $KL \parallel CD \parallel AB$.'
    state: { przekroj: "A,B", etap: 2, obrot: 30, odcinki: '' }
  - title: Trapez równoramienny
    text: '$KL$ jest krótszy od $AB$, a ramiona $AL$ i $BK$ są równe – przekrój $ABKL$ to trapez równoramienny.'
    state: { przekroj: "A,B", etap: 3, obrot: 30, odcinki: '' }
parts:
  - id: bryla
    name: Ostrosłup ABCDS
    text: 'Spodek $O$ wysokości $SO$ leży w środku kwadratu $ABCD$.'
  - id: przekroj
    name: Przekrój
    text: 'Część wspólna płaszczyzny i bryły.'
  - id: odcinki
    name: Wysokość SO
    text: 'Oś ostrosłupa – leży w każdym przekroju osiowym.'
  - id: wyjety
    name: Prawdziwy kształt
    text: 'Przekrój bez skrótów perspektywy, z wysokością opuszczoną na dolny bok.'
  - id: obliczenia
    name: Rodzaj figury
    text: 'Rozpoznany z długości boków i równoległości.'
```

Po co matematycy i inżynierowie w ogóle wprowadzają przekroje brył? Zwykły rzut bryły trójwymiarowej na płaską kartkę ukrywa długości odcinków leżących we wnętrzu ostrosłupa oraz kąty między płaszczyznami. Poprowadzenie dobrze dobranego przekroju zamienia trudny problem przestrzenny w **płaską figurę geometryczną** (trójkąt lub trapez), w której możemy bez błędu stosować twierdzenie Pitagorasa, podobieństwo trójkątów oraz funkcje trygonometryczne.

```recap
title: Zanim zaczniesz – przypomnij sobie trójkąty w ostrosłupach, trygonometrię i podobieństwo
prompt: Otwórz wybraną kartę, aby odświeżyć pojęcia z poziomu podstawowego, z których zbudujemy wszystkie dzisiejsze obliczenia przekrojów.
tabs:
  - label: Kąty i trójkąty pomocnicze w ostrosłupach
    text: 'W ostrosłupie prawidłowym kąt $\alpha$ nachylenia krawędzi bocznej do podstawy leży w trójkącie prostokątnym $\triangle SOA$ o przyprostokątnych $H$ oraz $R$ (promień okręgu opisanego na podstawie), natomiast kąt $\beta$ nachylenia ściany bocznej do podstawy leży w trójkącie prostokątnym $\triangle SOM$ o przyprostokątnych $H$ oraz $r$ (promień okręgu wpisanego w podstawę).'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/katy-w-graniastoslupach-i-ostroslupach
    linkLabel: Wróć do kątów w ostrosłupach
  - label: Pola figur z wykorzystaniem trygonometrii
    text: 'Pole dowolnego trójkąta o bokach długości $x$ i $y$ oraz kącie $\gamma$ zawartym między tymi bokami wyraża się wzorem $P = \frac{1}{2} x y \sin\gamma$. Dla kąta rozwartego pamiętaj o własności $\sin(180^\circ - \delta) = \sin\delta$.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/trygonometria-w-obliczeniach-geometrycznych
    linkLabel: Wróć do trygonometrii w polach
  - label: Trójkąty podobne i skala podobieństwa
    text: 'Jeżeli w trójkącie poprowadzimy odcinek równoległy do jednego z boków, to odcięty mniejszy trójkąt jest podobny do trójkąta wyjściowego. Gdy skala podobieństwa długości wynosi $k$, stosunek pól figur podobnych jest równy $k^2$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-iv-1
    linkLabel: Wróć do trójkątów podobnych
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Każdy przekrój osiowy składa się dokładnie z dwóch sklejonych trójkątów pomocniczych (np. $\triangle SOA$ lub $\triangle SOM$). Z kolei w przekrojach równoległych do podstawy i przekrojach ukośnych podobieństwo trójkątów pozwala błyskawicznie wyznaczyć długość górnej podstawy trapezu lub krawędzi przekroju.'
```

## Dwa przekroje osiowe w ostrosłupie czworokątnym i przekrój osiowy w ostrosłupie trójkątnym

**Przekrojem osiowym ostrosłupa prawidłowego** nazywamy każdy przekrój płaszczyzną zawierającą **wysokość ostrosłupa $SO$** (czyli oś symetrii obrotowej całej bryły). Ponieważ przez prostą $SO$ można poprowadzić nieskończenie wiele płaszczyzn, w zadaniach wyróżniamy te położenia płaszczyzny, które tworzą najprostsze i najważniejsze trójkąty.

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Przekroje osiowe i ich trójkąty pomocnicze
caption: 'Przykład 1: $a = 8$, kąt ściany bocznej z podstawą $60^\circ$, więc $H = 4\sqrt{3}$. Fioletowy trójkąt to trójkąt pomocniczy, obok – wyjęty na płasko. Przeciągnij bryłę w bok, żeby ją obrócić.'
height: 460
markers: false
params: { widok: przekroj, bryla: ostroslup, n: 4, a: 8, H: 6.928203230275509, punkty: "M=AB, N=CD", jedn: '' }
controls:
  - id: wyjmij
    label: Obok bryły
    type: choice
    value: trojkat
    options:
      - { value: trojkat, label: trójkąt pomocniczy }
      - { value: przekroj, label: przekrój }
      - { value: brak, label: nic }
  - { id: obrot, label: Obrót, type: slider, min: -180, max: 180, step: 5, value: 30 }
steps:
  - title: Przekrój przekątny ASC
    text: 'Trójkąt równoramienny o podstawie $8\sqrt{2}$ i wysokości $4\sqrt{3}$: pole $16\sqrt{6}$.'
    state: { bryla: ostroslup, n: 4, a: 8, H: 6.928203230275509, przekroj: "A,S,C", pomocniczy: '', odcinki: SO, wyjmij: przekroj, licz: 'typ,pole', obrot: 30 }
  - title: Kąt krawędzi bocznej
    text: 'Połowa przekroju to trójkąt $SOA$ z kątem prostym przy $O$. $\operatorname{tg}\alpha = \frac{4\sqrt{3}}{4\sqrt{2}}$, stąd $\alpha \approx 50{,}8^\circ$.'
    focus: trojkat
    state: { bryla: ostroslup, n: 4, a: 8, H: 6.928203230275509, przekroj: "A,S,C", pomocniczy: "S,O,A", kat: A, odcinki: '', wyjmij: trojkat, licz: '', obrot: 30 }
  - title: Przekrój MSN
    text: 'Podstawa $MN = 8$, ta sama wysokość $4\sqrt{3}$: pole $16\sqrt{3}$. Wszystkie kąty po $60^\circ$ – to trójkąt równoboczny.'
    state: { bryla: ostroslup, n: 4, a: 8, H: 6.928203230275509, przekroj: "M,S,N", pomocniczy: '', odcinki: SO, wyjmij: przekroj, licz: 'typ,pole', obrot: 30 }
  - title: Kąt ściany bocznej
    text: 'Połowa przekroju $MSN$ to trójkąt $SOM$: przyprostokątne $H$ i $r = 4$, kąt przy $M$ równy $60^\circ$.'
    focus: trojkat
    state: { bryla: ostroslup, n: 4, a: 8, H: 6.928203230275509, przekroj: "M,S,N", pomocniczy: "S,O,M", kat: M, odcinki: '', wyjmij: trojkat, licz: '', obrot: 30 }
  - title: Ostrosłup trójkątny
    text: 'W ostrosłupie trójkątnym ($a = 8$, $H = 6$) przekrój osiowy $ASD$ ($D$ – środek $BC$) nie jest równoramienny: jeden bok to krawędź $SA$, drugi – wysokość ściany $SD$. Spodek $O$ dzieli $AD$ w stosunku $2 : 1$.'
    state: { bryla: ostroslup, n: 3, a: 8, H: 6, punkty: "D=BC", przekroj: "A,S,D", pomocniczy: '', odcinki: SO, wyjmij: przekroj, licz: typ, obrot: 20 }
parts:
  - id: bryla
    name: Ostrosłup
    text: 'Spodek wysokości $O$ leży w środku podstawy.'
  - id: przekroj
    name: Przekrój osiowy
    text: 'Płaszczyzna zawiera wysokość $SO$.'
  - id: trojkat
    name: Trójkąt pomocniczy
    text: 'Połowa przekroju osiowego – trójkąt prostokątny z kątem prostym przy $O$.'
  - id: kat
    name: Kąt nachylenia
    text: 'Kąt krawędzi bocznej ($\alpha$) albo ściany bocznej ($\beta$) z podstawą.'
  - id: odcinki
    name: Wysokość SO
    text: 'Wspólna wysokość wszystkich przekrojów osiowych.'
  - id: wyjety
    name: Przekrój na płasko
    text: 'Przekrój w prawdziwym kształcie z wysokością opuszczoną na podstawę.'
  - id: obliczenia
    name: Rodzaj i pole
    text: 'Pole liczone z modelu i zapisane dokładnie.'
```

```text
  Ostrosłup prawidłowy czworokątny ABCDS:       Ostrosłup prawidłowy trójkątny ABCS:

  (1) Przekrój przekątny ASC:                   (3) Przekrój osiowy ASD (D = środek BC):
             S                                                  S
            /|\                                                /|\
        b  / | \  b                                       b   / | \  hb
          /  |H \                                            /  |H \
         / α |   \                                          / α | β \
        A----O----C                                        A------O---D
         \__ R __/                                          \_ R _/\_r_/
          d = a*sqrt(2)                                      hp = a*sqrt(3)/2

  (2) Przekrój przez środki boków MSN:
             S
            /|\
       hb  / | \  hb
          /  |H \
         / β |   \
        M----O----N
         \__ r __/
            a
```

Przyjrzyj się uważnie trzeciemu rysunkowi – przekrojowi osiowemu $\triangle ASD$ w ostrosłupie prawidłowym trójkątnym $ABCS$ (punkt $D$ jest środkiem krawędzi podstawy $BC$). W odróżnieniu od ostrosłupa czworokątnego trójkąt $\triangle ASD$ **nie jest równoramienny**: jego lewym bokiem jest krawędź boczna $SA = b$, a prawym bokiem jest wysokość ściany bocznej $SD = h_b$. Ponieważ punkt $O$ dzieli wysokość podstawy $AD = h_p$ w stosunku $AO : OD = 2 : 1$, w tym jednym przekroju osiowym siedzą obok siebie oba klasyczne trójkąty prostokątne: $\triangle SOA$ (z kątem krawędzi bocznej $\alpha$) oraz $\triangle SOD$ (z kątem ściany bocznej $\beta$).

| Ostrosłup prawidłowy | Przekrój osiowy | Podstawa przekroju | Boki boczne przekroju | Kąt przy podstawie przekroju | Wzór na pole przekroju |
|---|---|---|---|---|---|
| **Czworokątny** (bok podstawy $a$) | $\triangle ASC$ (przez przekątną podstawy) | $d = a\sqrt{2}$ | $b$ oraz $b$ (krawędzie boczne) | $\alpha$ (nachylenie krawędzi bocznej) | $P_{\triangle ASC} = \frac{1}{2} a\sqrt{2} \cdot H$ |
| **Czworokątny** (bok podstawy $a$) | $\triangle MSN$ (przez środki przeciwległych boków) | $a$ | $h_b$ oraz $h_b$ (wysokości ścian bocznych) | $\beta$ (nachylenie ściany bocznej) | $P_{\triangle MSN} = \frac{1}{2} a \cdot H$ |
| **Trójkątny** (bok podstawy $a$) | $\triangle ASD$ (przez krawędź $SA$ i środek $D$ boku $BC$) | $h_p = \frac{a\sqrt{3}}{2}$ | $b$ (krawędź boczna) oraz $h_b$ (wysokość ściany) | $\alpha$ przy wierzchołku $A$ oraz $\beta$ przy punkcie $D$ | $P_{\triangle ASD} = \frac{1}{2} \cdot \frac{a\sqrt{3}}{2} \cdot H = \frac{a\sqrt{3}}{4} \cdot H$ |

```callout
kind: definicja
title: Dwie żelazne reguły wyznaczania krawędzi przekroju ostrosłupa
text: |
  Aby bezbłędnie narysować kontur przekroju płaskiego w dowolnym ostrosłupie, korzystaj z dwóch zasad geometrii przestrzeni:
  1. **Reguła wspólnej ściany:** jeżeli dwa punkty należące do płaszczyzny tnącej leżą na tej samej ścianie ostrosłupa, to łączący te punkty odcinek jest krawędzią przekroju leżącą w całości na tej ścianie.
  2. **Reguła krawędzi równoległych:** w ostrosłupie o równoległych krawędziach podstawy (np. prawidłowym czworokątnym), jeżeli płaszczyzna tnąca zawiera krawędź podstawy $AB$ (albo prostą równoległą do $AB$) i przecina przeciwległą ścianę boczną $\triangle SCD$ (w której leży krawędź $CD \parallel AB$) wzdłuż odcinka $KL$, to odcinek przecięcia $KL$ na ścianie $\triangle SCD$ musi być **równoległy** do krawędzi $AB$ oraz $CD$.
```

Prześledźmy dokładnie na liczbach, jak w jednym ostrosłupie prawidłowym czworokątnym wyznaczyć pola obu przekrojów osiowych oraz kąty wewnątrz przekroju przekątnego z wykorzystaniem trygonometrii i kalkulatora.

```derivation
title: 'Przykład 1: Dwa przekroje osiowe ostrosłupa czworokątnego'
intro: 'W ostrosłupie prawidłowym czworokątnym $ABCDS$ krawędź podstawy ma długość $a = 8$, a kąt nachylenia ściany bocznej do płaszczyzny podstawy wynosi $\beta = 60^\circ$.'
idea: 'Każdy przekrój osiowy to trójkąt, którego wysokością jest wysokość ostrosłupa $H = \lvert SO \rvert$ – przekroje różnią się tylko podstawą: $MN = a$ albo przekątna $AC$. Wysokość $H$ wyciągamy z trójkąta prostokątnego $SOM$, w którym leży kąt nachylenia ściany bocznej.'
parts:
  - label: 'a) Przekrój przez środki przeciwległych krawędzi podstawy'
    task: 'P_{\triangle MSN}'
    steps:
      - text: 'Środek podstawy $O$ jest odległy od środka $M$ krawędzi $AB$ o połowę boku kwadratu:'
        eq: 'r = \frac{a}{2} = \frac{8}{2} = 4'
        op: 'Zapisujemy tangens kąta $\beta = 60^\circ$ w trójkącie $SOM$'
        why: 'Kąt nachylenia ściany bocznej mierzymy między $OM$ (w podstawie) a wysokością ściany $SM$ – obie są prostopadłe do krawędzi $AB$. Trójkąt $SOM$ ma kąt prosty przy $O$: naprzeciw kąta $\beta$ leży $H$, przy nim – $r$. Tangens łączy właśnie te dwie przyprostokątne.'
      - eq: '\operatorname{tg} 60^\circ = \frac{H}{r}'
        op: 'Podstawiamy $\operatorname{tg} 60^\circ = \sqrt{3}$ oraz $r = 4$'
      - eq: '\sqrt{3} = \frac{H}{4}'
        op: 'Mnożymy obie strony przez $4$'
        why: 'Mnożenie obu stron przez tę samą liczbę zachowuje równość, a po prawej zostaje samo $H$.'
      - eq: 'H = 4\sqrt{3}'
        op: 'Liczymy pole trójkąta $MSN$'
        why: 'Podstawą trójkąta $MSN$ jest odcinek $MN$ równy krawędzi podstawy $a = 8$, a jego wysokością jest wysokość ostrosłupa $SO$ – wierzchołek $S$ leży dokładnie nad środkiem $O$ odcinka $MN$.'
      - eq: 'P_{\triangle MSN} = \frac{1}{2} \cdot a \cdot H = \frac{1}{2} \cdot 8 \cdot 4\sqrt{3}'
        note: 'Weryfikacja geometryczna: skoro $\angle SMN = \angle SNM = 60^\circ$, to $\triangle MSN$ jest trójkątem równobocznym o boku $8$, którego pole istotnie wynosi $\frac{8^2\sqrt{3}}{4} = 16\sqrt{3}$.'
    final: 'P_{\triangle MSN} = 16\sqrt{3}'
  - label: 'b) Przekrój przez przekątną podstawy'
    task: 'P_{\triangle ASC}'
    idea: 'Ta sama wysokość $H = 4\sqrt{3}$ z a), ale podstawą jest przekątna kwadratu $d = a\sqrt{2}$ (z twierdzenia Pitagorasa: $d^2 = a^2 + a^2 = 2a^2$).'
    steps:
      - eq: 'd = a\sqrt{2} = 8\sqrt{2}'
        op: 'Liczymy pole trójkąta $ASC$'
        why: 'Liczby mnożymy osobno i pierwiastki osobno: $\frac{1}{2} \cdot 8 \cdot 4 = 16$ oraz $\sqrt{2} \cdot \sqrt{3} = \sqrt{6}$ – iloczyn pierwiastków to pierwiastek iloczynu.'
      - eq: 'P_{\triangle ASC} = \frac{1}{2} \cdot 8\sqrt{2} \cdot 4\sqrt{3}'
    final: 'P_{\triangle ASC} = 16\sqrt{6}'
  - label: 'c) Kąt przy wierzchołku przekroju przekątnego'
    task: '\lvert \angle ASC \rvert'
    idea: 'Trójkąt $ASC$ jest równoramienny ($SA = SC$), więc jego kąty przy podstawie są równe – oznaczmy je $\alpha$. Suma kątów trójkąta to $180^\circ$, więc $\lvert \angle ASC \rvert = 180^\circ - 2\alpha$. Kąt $\alpha$ wyciągamy z trójkąta prostokątnego $SOA$ o przyprostokątnych $H = 4\sqrt{3}$ i $R = \frac{d}{2} = 4\sqrt{2}$.'
    steps:
      - eq: '\operatorname{tg}\alpha = \frac{H}{R} = \frac{4\sqrt{3}}{4\sqrt{2}} = \frac{\sqrt{3}}{\sqrt{2}}'
        op: 'Mnożymy licznik i mianownik przez $\sqrt{2}$'
        why: 'Rozszerzenie ułamka nie zmienia jego wartości, a $\sqrt{2} \cdot \sqrt{2} = 2$ usuwa pierwiastek z mianownika.'
      - eq: '\operatorname{tg}\alpha = \frac{\sqrt{6}}{2} \approx 1{,}2247'
        op: 'Odczytujemy $\alpha$ na kalkulatorze ($\operatorname{arctg}$) z dokładnością do $0{,}01^\circ$'
        why: 'Zachowujemy dwie cyfry po przecinku: zaokrąglenie zrobione za wcześnie zostałoby w następnym kroku pomnożone przez $2$ i zniekształciło wynik.'
      - eq: '\alpha \approx 50{,}77^\circ'
        note: 'Zauważ, że kąt nachylenia krawędzi bocznej ($\alpha \approx 50{,}77^\circ$) jest mniejszy niż kąt nachylenia ściany bocznej ($\beta = 60^\circ$), co zgadza się z własnością ostrosłupów prawidłowych.'
        op: 'Odejmujemy oba kąty przy podstawie od $180^\circ$'
        why: '$\alpha + \alpha + \lvert \angle ASC \rvert = 180^\circ$ – suma kątów trójkąta, w którym kąty przy podstawie są równe.'
    final: '\lvert \angle ASC \rvert \approx 180^\circ - 2 \cdot 50{,}77^\circ = 78{,}46^\circ \approx 78{,}5^\circ'
result: 'Pola przekrojów osiowych wynoszą $P_{\triangle MSN} = 16\sqrt{3}$ oraz $P_{\triangle ASC} = 16\sqrt{6}$, a kąt przy wierzchołku przekroju przekątnego ma miarę około $78{,}5^\circ$.'
```

## Przekrój równoległy do podstawy i sekret przekrojów ukośnych

Zajmijmy się teraz przekrojami, które **nie przechodzą** przez wierzchołek ostrosłupa $S$. Najprostszy z nich powstaje wtedy, gdy płaszczyzna tnąca jest **równoległa do płaszczyzny podstawy**.

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Cięcie równoległe i cięcie ukośne
caption: 'Najpierw ostrosłup o polu podstawy $36$ i wysokości $10$, potem ostrosłup z Przykładu 2 ($a = 12$, ściany nachylone pod kątem $60^\circ$, więc $H = 6\sqrt{3}$). Przeciągnij bryłę w bok, żeby ją obrócić.'
height: 470
markers: false
params: { widok: przekroj, bryla: ostroslup, n: 4, jedn: '' }
controls:
  - { id: nachylenie, label: Nachylenie płaszczyzny przez AB, type: slider, min: 5, max: 55, step: 1, value: 30, unit: '°' }
  - id: wyjmij
    label: Obok bryły
    type: choice
    value: przekroj
    options:
      - { value: przekroj, label: przekrój }
      - { value: trojkat, label: trójkąt pomocniczy }
      - { value: brak, label: nic }
steps:
  - title: W połowie wysokości
    text: 'Płaszczyzna równoległa do podstawy w połowie wysokości tnie krawędzie boczne w ich środkach. Kwadrat przekroju ma bok $3$ zamiast $6$, a pole $9$ – cztery razy mniej niż $36$.'
    state: { a: 6, H: 10, przekroj: poziomo, wys: 5, punkty: '', nazwy: '', pomocniczy: '', odcinki: '', wyjmij: przekroj, licz: 'typ,pole', obrot: 30 }
  - title: Bliżej wierzchołka
    text: 'Na wysokości $7{,}5$ odległość od wierzchołka to $2{,}5$, czyli $k = \frac{1}{4}$. Bok $1{,}5$, pole $36 \cdot \frac{1}{16} = 2{,}25$.'
    state: { a: 6, H: 10, przekroj: poziomo, wys: 7.5, punkty: '', nazwy: '', pomocniczy: '', odcinki: '', wyjmij: przekroj, licz: 'typ,pole', obrot: 30 }
  - title: Ukośnie przez krawędź AB
    text: 'Płaszczyzna przez $AB$ pochylona pod kątem $30^\circ$. Ślad na ścianie $SCD$ musi być równoległy do $CD$ – tak powstaje $KL$.'
    state: { a: 12, H: 10.392304845413264, przekroj: "A,B", nachylenie: 30, nazwy: "K=SC, L=SD", punkty: '', etap: 2, pomocniczy: '', odcinki: '', wyjmij: brak, licz: '', obrot: 35 }
  - title: Widok z boku – trójkąt MSN
    text: 'Przekrój osiowy $MSN$ (niebieski) przecina przekrój ukośny wzdłuż $MP$ – to wysokość trapezu. Trójkąt $MNP$ ma kąt $30^\circ$ przy $M$ i $60^\circ$ przy $N$, więc kąt prosty przy $P$.'
    focus: trojkat
    state: { a: 12, H: 10.392304845413264, przekroj: "A,B", nachylenie: 30, nazwy: "K=SC, L=SD", punkty: "M=AB, N=CD, P=SN:przekroj", etap: 3, pomocniczy: "P,N,M", kat: M, odcinki: "SM, SN, MN", wyjmij: trojkat, licz: '', obrot: 35 }
  - title: Trapez ABKL
    text: '$|MP| = 12 \cos 30^\circ = 6\sqrt{3}$, a z podobieństwa $|KL| = 6$. Pole $\frac{12 + 6}{2} \cdot 6\sqrt{3} = 54\sqrt{3}$.'
    state: { a: 12, H: 10.392304845413264, przekroj: "A,B", nachylenie: 30, nazwy: "K=SC, L=SD", punkty: "M=AB, N=CD, P=SN:przekroj", etap: 3, pomocniczy: '', odcinki: '', wyjmij: przekroj, licz: 'typ,pole,kat', obrot: 35 }
  - title: Twoja kolej
    text: 'Zmieniaj nachylenie płaszczyzny. Co dzieje się z odcinkiem $KL$ i z polem? Do jakiego kąta zbliża się płaszczyzna, gdy przekrój zaczyna przypominać ścianę $SAB$?'
    state: { a: 12, H: 10.392304845413264, przekroj: "A,B", nachylenie: 30, nazwy: "K=SC, L=SD", punkty: "M=AB, N=CD, P=SN:przekroj", etap: 3, pomocniczy: "P,N,M", kat: M, odcinki: "SM, SN, MN", wyjmij: przekroj, licz: 'typ,pole,kat', obrot: 35 }
parts:
  - id: bryla
    name: Ostrosłup
    text: 'Ostrosłup prawidłowy czworokątny.'
  - id: przekroj
    name: Przekrój
    text: 'Kwadrat (cięcie równoległe) albo trapez $ABKL$ (cięcie ukośne).'
  - id: odcinki
    name: Przekrój osiowy MSN
    text: 'Trójkąt $MSN$ – w nim leży wysokość trapezu $MP$ i kąt nachylenia przekroju.'
  - id: trojkat
    name: Trójkąt MNP
    text: 'Kąt prosty przy $P$, przeciwprostokątna $MN = a$.'
  - id: kat
    name: Kąt nachylenia
    text: 'Kąt $NMP$ między przekrojem a podstawą.'
  - id: wyjety
    name: Przekrój na płasko
    text: 'Prawdziwy kształt przekroju z wysokością.'
  - id: obliczenia
    name: Rodzaj, pole i kąt
    text: 'Liczone z modelu bryły.'
```

Wyobraź sobie ostrosłup prawidłowy czworokątny o polu podstawy $P_p = 36\text{ cm}^2$ i wysokości $H = 10\text{ cm}$. Przetnij go płaszczyzną równoległą do podstawy dokładnie w połowie wysokości, czyli w odległości $h = 5\text{ cm}$ od wierzchołka $S$. Każda ściana boczna zostaje przecięta wzdłuż odcinka łączącego środki dwóch krawędzi bocznych – a więc każda krawędź przekroju jest dokładnie **dwa razy krótsza** od odpowiadającej krawędzi podstawy ($k = \frac{h}{H} = \frac{1}{2}$). Czy pole przekroju wynosi połowę pola podstawy ($18\text{ cm}^2$)? **Nie!** Ponieważ zarówno długość, jak i szerokość kwadratu zmniejszyły się dwukrotnie, jego pole zmniejszyło się aż **czterokrotnie**:

$$
P_{\text{przekr}} = k^2 \cdot P_p = \left(\frac{1}{2}\right)^2 \cdot 36\text{ cm}^2 = 9\text{ cm}^2
$$

```callout
kind: zapamietaj
title: Skala w przekroju równoległym do podstawy – uwaga na punkt odniesienia!
text: |
  Jeżeli płaszczyzna równoległa do podstawy przecina ostrosłup o wysokości $H$ w odległości **$h$ od wierzchołka $S$** ($0 < h < H$), to przekrój jest wielokątem podobnym do podstawy w skali:

  $$
  k = \frac{h}{H}
  $$

  a jego pole wynosi $P_{\text{przekr}} = k^2 \cdot P_p$.

  **Częsta pułapka:** w treści zadania często podana jest odległość płaszczyzny **od podstawy** (oznaczmy ją przez $d_p$), a nie od wierzchołka! Wtedy odległość od wierzchołka wynosi $h = H - d_p$, więc skala podobieństwa wynosi $k = \frac{H - d_p}{H}$.
```

A co się dzieje, gdy płaszczyzna tnąca jest **ukośna** – na przykład przechodzi przez jedną krawędź podstawy $AB$ ostrosłupa prawidłowego czworokątnego $ABCDS$ i przecina przeciwległe krawędzie boczne $SC$ oraz $SD$ w ich punktach wewnętrznych $K$ i $L$?

1. **Kształt przekroju:** krawędź $AB$ jest równoległa do krawędzi $CD$ leżącej w ścianie $\triangle SCD$. Na mocy reguły krawędzi równoległych odcinek przecięcia $KL$ musi być równoległy do $CD$, a zatem także do $AB$. Ponieważ punkty $A$ i $L$ leżą na ścianie $\triangle SAD$, a punkty $B$ i $K$ leżą na ścianie $\triangle SBC$, odcinki $AL$ i $BK$ są ramionami czworokąta $ABKL$. W ścianie $\triangle SCD$ z podobieństwa $\triangle SKL \sim \triangle SCD$ (ponieważ $KL \parallel CD$ oraz $\lvert SC \rvert = \lvert SD \rvert$) wynika równość $\lvert SK \rvert = \lvert SL \rvert$. W przystających ścianach bocznych $\triangle SBC$ i $\triangle SAD$ trójkąty $\triangle SBK$ i $\triangle SAL$ są więc przystające (cecha BKB: $\lvert SB \rvert = \lvert SA \rvert$, $\lvert SK \rvert = \lvert SL \rvert$, $\angle KSB = \angle LSA$), skąd $\lvert AL \rvert = \lvert BK \rvert$. Zatem przekrój $ABKL$ jest **trapezem równoramiennym**.
2. **Jak znaleźć wysokość trapezu $ABKL$ oraz długość jego górnej podstawy $KL$?** Tu działa najważniejsza strategia całej lekcji: **wstawiamy przekrój ukośny do wnętrza przekroju osiowego $\triangle MSN$**, gdzie punkt $M$ jest środkiem krawędzi $AB$, a punkt $N$ jest środkiem krawędzi $CD$!

```text
  Przekrój ukośny ABKL (trapez)        Widok z boku – trójkąt pomocniczy MSN!

          L-------K                                    S
         /|       |\                                  / \
        / | h_tr  | \                                /   \
       /  | (=MP) |  \                              /     * P (środek KL na boku SN!)
      A---+-------M---B                            /    / \
          (M = środek AB)                         /  h_tr  \
                                                 /  /       \
   W trójkącie ΔSCD odcinek KL || CD,           / / φ      β \
   więc z podobieństwa ΔSKL ~ ΔSCD:            M--------------N
      |KL| / |CD| = |SP| / |SN|                      a = |MN|
```

Spójrz, jak prosty staje się trójwymiarowy problem po narysowaniu płaskiego trójkąta $\triangle MSN$:
- Odcinek $MN$ jest prostopadły do krawędzi $AB$ (łączy środki przeciwległych boków kwadratu $ABCD$), a wysokość ostrosłupa $SO$ także jest prostopadła do $AB$. Zatem krawędź $AB$ jest prostopadła do całej płaszczyzny przekroju osiowego $\triangle MSN$. Ponieważ środek $P$ górnej podstawy $KL$ leży na wysokości $SN$ (jako środek odcinka równoległego do $CD$ w równoramiennym trójkącie $\triangle SCD$), odcinek $MP$ leży wewnątrz płaszczyzny $\triangle MSN$ – jest więc prostopadły do krawędzi $AB$, a tym samym do równoległej podstawy $KL$. Długość $\lvert MP \rvert$ jest zatem dokładną **wysokością trapezu $ABKL$**!
- Ponieważ oba odcinki $MN$ i $MP$ wychodzą z punktu $M$ i są prostopadłe do krawędzi $AB$, kąt $\varphi = \angle NMP$ jest dokładnym **kątem nachylenia płaszczyzny przekroju do płaszczyzny podstawy**!
- Z podobieństwa trójkątów $\triangle SKL \sim \triangle SCD$ (ponieważ $KL \parallel CD$) stosunek długości górnej podstawy $KL$ do krawędzi $CD$ jest równy stosunkowi odcinków na wysokości ściany bocznej $SN$: $\frac{\lvert KL \rvert}{\lvert CD \rvert} = \frac{\lvert SP \rvert}{\lvert SN \rvert}$.

```recap
title: Przypomnienie – twierdzenie sinusów i objętości ostrosłupów
prompt: Jeśli w trójkącie pomocniczym $\triangle MNP$ kąt przy punkcie $P$ nie jest prosty, sięgamy po twierdzenie sinusów z klasy trzeciej.
tabs:
  - label: Trygonometria kątów rozwartych
    text: 'Dla każdego kąta $\gamma \in (0^\circ, 180^\circ)$ zachodzi $\sin(180^\circ - \gamma) = \sin\gamma$. Dzięki temu twierdzenie sinusów $\frac{x}{\sin\alpha} = \frac{y}{\sin\beta}$ działa tak samo sprawnie w trójkątach ostrokątnych, prostokątnych i rozwartokątnych.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/trygonometria-kata-rozwartego
    linkLabel: Wróć do trygonometrii kąta rozwartego
  - label: Objętość i pole powierzchni ostrosłupa
    text: 'W ostrosłupie o polu podstawy $P_p$ i wysokości $H$ objętość wynosi $V = \frac{1}{3} P_p \cdot H$. Przekroje osiowe często służą jako pierwszy etap wyznaczania wysokości $H$ potrzebnej do obliczenia objętości.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/pola-i-objetosci-graniastoslupow-i-ostroslupow
    linkLabel: Wróć do pól i objętości ostrosłupów
  - label: Jak to się łączy z przekrojami ukośnymi?
    text: 'Gdy w trójkącie pomocniczym $\triangle MNP$ znamy bok $MN = a$ oraz dwa kąty ($\varphi$ przy $M$ i $\beta$ przy $N$), trzeci kąt wynosi $180^\circ - \varphi - \beta$. Jeśli wynosi $90^\circ$, wystarcza trygonometria trójkąta prostokątnego; jeśli jest inny, boki $MP$ oraz $PN$ wyznaczysz z twierdzenia sinusów.'
```

## Przekroje ukośne w praktyce: ostrosłup czworokątny i trójkątny

Przeanalizujmy krok po kroku dwa wzorcowe przekroje ukośne: najpierw trapez równoramienny w ostrosłupie prawidłowym czworokątnym, a potem trójkąt równoramienny w ostrosłupie prawidłowym trójkątnym.

```derivation
title: 'Przykład 2: Przekrój ukośny (trapez) pod zadanym kątem'
intro: 'W ostrosłupie prawidłowym czworokątnym $ABCDS$ krawędź podstawy ma długość $a = 12$, a każda ściana boczna jest nachylona do płaszczyzny podstawy pod kątem $\beta = 60^\circ$. Przez krawędź podstawy $AB$ poprowadzono płaszczyznę nachyloną do podstawy pod kątem $\varphi = 30^\circ$.'
task: 'P_{ABKL}'
idea: 'Płaszczyzna przechodzi przez $AB$ i przecina przeciwległą ścianę $SCD$ wzdłuż odcinka $KL \parallel CD$ – powstaje trapez. Wszystkie jego wymiary odczytamy z przekroju osiowego $MSN$ ($M$, $N$ – środki $AB$ i $CD$): wysokość trapezu to odcinek $MP$, gdzie $P$ – środek $KL$ – leży na wysokości ściany $SN$, a górną podstawę $KL$ da podobieństwo trójkątów $SKL$ i $SCD$.'
steps:
  - label: 'Przekrój osiowy $MSN$'
    text: 'W trójkącie równoramiennym $MSN$ mamy $\lvert MN \rvert = a = 12$, a kąty przy podstawie to kąty nachylenia ścian bocznych, $60^\circ$:'
    eq: '\lvert \angle MSN \rvert = 180^\circ - 60^\circ - 60^\circ = 60^\circ'
    op: 'Trójkąt $MSN$ jest równoboczny'
    why: 'Naprzeciw równych kątów leżą równe boki, więc trójkąt o trzech kątach $60^\circ$ ma wszystkie boki równe. Zatem wysokość ściany $SN$ jest równa odcinkowi $MN$.'
  - eq: '\lvert SN \rvert = \lvert MN \rvert = 12'
    op: 'Liczymy trzeci kąt w trójkącie $MNP$'
    why: 'Kąt $\angle NMP$ to kąt nachylenia przekroju do podstawy ($\varphi = 30^\circ$), a $\angle MNP$ – kąt nachylenia ściany $SCD$ ($\beta = 60^\circ$). Oba widać w przekroju osiowym, bo jest on prostopadły do $AB$ i $CD$.'
  - label: 'Wysokość trapezu'
    eq: '\lvert \angle MPN \rvert = 180^\circ - 30^\circ - 60^\circ = 90^\circ'
    op: 'Zapisujemy cosinus kąta $30^\circ$ w trójkącie $MNP$'
    why: 'Trójkąt $MNP$ jest prostokątny przy $P$: przeciwprostokątną jest $\lvert MN \rvert = 12$, a $MP$ leży przy kącie $30^\circ$. Odcinek $MP$ jest wysokością trapezu, bo $KL \parallel AB$, a $AB$ jest prostopadła do całej płaszczyzny $MSN$.'
  - eq: '\cos 30^\circ = \frac{\lvert MP \rvert}{\lvert MN \rvert}'
    op: 'Mnożymy obie strony przez $\lvert MN \rvert = 12$'
    why: 'Mnożenie obu stron przez tę samą liczbę zachowuje równość, a po lewej zostaje samo $\lvert MP \rvert$. Potem wstawiamy $\cos 30^\circ = \frac{\sqrt{3}}{2}$.'
  - eq: '\lvert MP \rvert = 12 \cos 30^\circ = 12 \cdot \frac{\sqrt{3}}{2} = 6\sqrt{3}'
    op: 'W tym samym trójkącie zapisujemy sinus kąta $30^\circ$'
    why: 'Sinus da odcinek $PN$, a z niego $SP = SN - PN$ – odległość odcinka $KL$ od wierzchołka $S$. Ta odległość wyznacza skalę, w jakiej $KL$ jest mniejsze od $CD$.'
  - eq: '\sin 30^\circ = \frac{\lvert PN \rvert}{\lvert MN \rvert}'
    op: 'Mnożymy obie strony przez $12$'
  - eq: '\lvert PN \rvert = 12 \sin 30^\circ = 12 \cdot \frac{1}{2} = 6'
    op: 'Odejmujemy $\lvert PN \rvert$ od całej wysokości ściany $\lvert SN \rvert$'
    why: 'Punkt $P$ leży na odcinku $SN$, więc $\lvert SP \rvert + \lvert PN \rvert = \lvert SN \rvert$.'
  - label: 'Górna podstawa $KL$'
    eq: '\lvert SP \rvert = 12 - 6 = 6'
    op: 'Korzystamy z podobieństwa trójkątów $SKL$ i $SCD$'
    why: '$KL \parallel CD$, więc trójkąt $SKL$ ma te same kąty co $SCD$ – jest jego pomniejszoną kopią. W trójkątach podobnych wszystkie odpowiadające odcinki, także podstawy i wysokości poprowadzone z $S$, zmieniają się w tej samej skali.'
  - eq: '\frac{\lvert KL \rvert}{\lvert CD \rvert} = \frac{\lvert SP \rvert}{\lvert SN \rvert}'
    op: 'Podstawiamy $\lvert CD \rvert = 12$, $\lvert SP \rvert = 6$ oraz $\lvert SN \rvert = 12$'
  - eq: '\frac{\lvert KL \rvert}{12} = \frac{6}{12}'
    op: 'Mnożymy obie strony przez $12$'
  - eq: '\lvert KL \rvert = 6'
    op: 'Podstawiamy do wzoru na pole trapezu'
    why: 'Pole trapezu to średnia długość podstaw razy wysokość: podstawy $\lvert AB \rvert = 12$ i $\lvert KL \rvert = 6$, wysokość $\lvert MP \rvert = 6\sqrt{3}$.'
  - label: 'Pole'
    eq: 'P_{ABKL} = \frac{12 + 6}{2} \cdot 6\sqrt{3} = 9 \cdot 6\sqrt{3}'
final: 'P_{ABKL} = 54\sqrt{3}'
result: 'Przekrój $ABKL$ jest trapezem równoramiennym o podstawach $12$ i $6$ oraz wysokości $6\sqrt{3}$, a jego pole wynosi $54\sqrt{3}$.'
```

Zobacz teraz, jak ta sama idea „wstawienia przekroju ukośnego w przekrój osiowy” działa sprawnie w **ostrosłupie prawidłowym trójkątnym**!

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Przekrój ABE w ostrosłupie trójkątnym
caption: 'Przykład 3: $a = 4\sqrt{3}$, $H = 8$; $M$ – środek $AB$, $E$ – środek $SC$, $F$ – środek $OC$. Przeciągnij bryłę w bok, żeby ją obrócić.'
height: 460
markers: false
params: { widok: przekroj, bryla: ostroslup, n: 3, a: 6.928203230275509, H: 8, punkty: "M=AB, E=SC, F=OC", przekroj: "A,B,E", jedn: '' }
controls:
  - id: wyjmij
    label: Obok bryły
    type: choice
    value: trojkat
    options:
      - { value: trojkat, label: trójkąt MFE }
      - { value: przekroj, label: przekrój }
      - { value: brak, label: nic }
  - { id: obrot, label: Obrót, type: slider, min: -180, max: 180, step: 5, value: 20 }
steps:
  - title: Trójkąt ABE
    text: 'Płaszczyzna przechodzi przez krawędź $AB$ i środek $E$ krawędzi $SC$. Przekrój to trójkąt równoramienny – $E$ jest jednakowo odległy od $A$ i $B$.'
    state: { pomocniczy: '', odcinki: '', wyjmij: przekroj, licz: typ, obrot: 20 }
  - title: Przekrój osiowy SMC
    text: '$AB$ jest prostopadła do $CM$ i do $SO$, więc do całej płaszczyzny $SMC$. Wysokość przekroju $ME$ leży właśnie w tej płaszczyźnie.'
    focus: odcinki
    state: { pomocniczy: '', odcinki: "SO, MC, SM, ME", wyjmij: brak, licz: typ, obrot: 20 }
  - title: Trójkąt MFE
    text: '$EF \parallel SO$ i $|EF| = 4$ (linia środkowa), $|MF| = 2 + 2 = 4$. Równe przyprostokątne – kąt nachylenia $45^\circ$, a $|ME| = 4\sqrt{2}$.'
    focus: trojkat
    state: { pomocniczy: "E,F,M", kat: M, odcinki: "SO, MC", wyjmij: trojkat, licz: '', obrot: 20 }
  - title: Pole przekroju
    text: '$\frac{1}{2} \cdot 4\sqrt{3} \cdot 4\sqrt{2} = 8\sqrt{6}$.'
    state: { pomocniczy: '', odcinki: '', wyjmij: przekroj, licz: 'typ,pole,kat', obrot: 20 }
parts:
  - id: bryla
    name: Ostrosłup ABCS
    text: 'Podstawa – trójkąt równoboczny; $O$ – środek podstawy.'
  - id: przekroj
    name: Przekrój ABE
    text: 'Trójkąt równoramienny o podstawie $AB$.'
  - id: odcinki
    name: Przekrój osiowy SMC
    text: 'Płaszczyzna prostopadła do $AB$ – zawiera wysokość przekroju $ME$.'
  - id: trojkat
    name: Trójkąt MFE
    text: 'Kąt prosty przy $F$; z niego wysokość przekroju i kąt nachylenia.'
  - id: kat
    name: Kąt nachylenia
    text: 'Kąt $EMF$ między przekrojem a podstawą.'
  - id: wyjety
    name: Przekrój na płasko
    text: 'Trójkąt $ABE$ z wysokością $ME$.'
  - id: obliczenia
    name: Rodzaj, pole i kąt
    text: 'Liczone z modelu.'
```

```derivation
title: 'Przykład 3: Przekrój ukośny ostrosłupa trójkątnego przez środek krawędzi bocznej'
intro: 'W ostrosłupie prawidłowym trójkątnym $ABCS$ krawędź podstawy ma długość $a = 4\sqrt{3}$, a wysokość ostrosłupa wynosi $H = 8$. Płaszczyzna przechodzi przez krawędź podstawy $AB$ oraz środek $E$ przeciwległej krawędzi bocznej $SC$.'
idea: 'Krawędź $AB$ jest prostopadła do całej płaszczyzny przekroju osiowego $SMC$ ($M$ – środek $AB$), bo $AB \perp CM$ oraz $AB \perp SO$. Wszystko, czego potrzebujemy, leży więc w tej płaszczyźnie: odcinek $ME$ jest wysokością przekroju $ABE$, a kąt $\angle EMC$ – kątem nachylenia przekroju do podstawy. Rzutujemy $E$ na podstawę (punkt $F$) i pracujemy w trójkącie prostokątnym $MFE$.'
parts:
  - label: 'a) Kąt nachylenia przekroju do podstawy'
    task: '\varphi = \angle EMF'
    steps:
      - text: 'Podstawa to trójkąt równoboczny o boku $a = 4\sqrt{3}$; jego wysokość $CM$ liczymy ze wzoru na wysokość trójkąta równobocznego:'
        eq: 'h_p = \frac{a\sqrt{3}}{2} = \frac{4\sqrt{3} \cdot \sqrt{3}}{2} = 6'
        op: 'Dzielimy wysokość $CM$ punktem $O$ w stosunku $CO : OM = 2 : 1$'
        why: 'Spodek wysokości ostrosłupa prawidłowego $O$ to środek trójkąta równobocznego – punkt przecięcia środkowych, który dzieli każdą środkową w stosunku $2 : 1$, licząc od wierzchołka. Stąd $\lvert OC \rvert = \frac{2}{3} h_p$ i $\lvert OM \rvert = \frac{1}{3} h_p$.'
      - eq: '\lvert OC \rvert = R = 4 \qquad \text{oraz} \qquad \lvert OM \rvert = r = 2'
        op: 'Opuszczamy z $E$ odcinek $EF \perp CM$'
        why: 'W płaszczyźnie $SMC$ zarówno $SO$, jak i $EF$ są prostopadłe do $CM$, więc $EF \parallel SO$. Skoro $E$ jest środkiem $SC$, odcinek $EF$ jest linią środkową trójkąta prostokątnego $SOC$: ma połowę długości $SO$, a $F$ jest środkiem $OC$.'
      - eq: '\lvert EF \rvert = \frac{1}{2}\lvert SO \rvert = \frac{8}{2} = 4'
        op: 'Liczymy poziomą przyprostokątną $MF$'
        why: '$F$ jest środkiem $OC$, więc $\lvert OF \rvert = \frac{1}{2}\lvert OC \rvert$. Punkt $O$ leży między $M$ i $F$, więc $\lvert MF \rvert = \lvert MO \rvert + \lvert OF \rvert$.'
      - eq: '\lvert OF \rvert = \frac{4}{2} = 2 \qquad \text{oraz} \qquad \lvert MF \rvert = \lvert MO \rvert + \lvert OF \rvert = 2 + 2 = 4'
        op: 'Zapisujemy tangens kąta $\varphi$ w trójkącie $MFE$'
        why: 'Trójkąt $MFE$ ma kąt prosty przy $F$, bo $EF$ jest prostopadły do podstawy. Naprzeciw kąta $\varphi$ leży $EF$, przy nim – $MF$.'
      - eq: '\operatorname{tg}\varphi = \frac{4}{4} = 1'
        op: 'Odczytujemy miarę kąta ostrego'
        why: 'Jedynym kątem ostrym o tangensie $1$ jest $45^\circ$: przyprostokątne są równe, więc trójkąt $MFE$ jest połówką kwadratu.'
    final: '\varphi = 45^\circ'
  - label: 'b) Pole przekroju'
    task: 'P_{\triangle ABE}'
    idea: '$ME \perp AB$, więc $ME$ jest wysokością trójkąta $ABE$ opuszczoną na bok $AB$. Długość $ME$ to przeciwprostokątna trójkąta $MFE$ z a), o przyprostokątnych $\lvert MF \rvert = \lvert EF \rvert = 4$.'
    steps:
      - eq: '\lvert ME \rvert = \sqrt{4^2 + 4^2} = \sqrt{32}'
        op: 'Wyłączamy czynnik przed pierwiastek'
        why: '$32 = 16 \cdot 2$, więc $\sqrt{32} = \sqrt{16} \cdot \sqrt{2} = 4\sqrt{2}$ – pierwiastek iloczynu to iloczyn pierwiastków.'
      - eq: '\lvert ME \rvert = 4\sqrt{2}'
        op: 'Pole trójkąta: połowa podstawy $\lvert AB \rvert = 4\sqrt{3}$ razy wysokość'
        why: 'Liczby mnożymy osobno i pierwiastki osobno: $\frac{1}{2} \cdot 4 \cdot 4 = 8$ oraz $\sqrt{3} \cdot \sqrt{2} = \sqrt{6}$.'
      - eq: 'P_{\triangle ABE} = \frac{1}{2} \cdot 4\sqrt{3} \cdot 4\sqrt{2}'
    final: 'P_{\triangle ABE} = 8\sqrt{6}'
result: 'Pole przekroju $\triangle ABE$ wynosi $8\sqrt{6}$, a płaszczyzna tego przekroju jest nachylona do podstawy pod kątem $45^\circ$.'
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Przekrój równoległy do podstawy – uwaga na odległość od podstawy'
prompt: 'Ostrosłup prawidłowy czworokątny ma wysokość $H = 12$ i krawędź podstawy $a = 9$. Ostrosłup ten przecięto płaszczyzną równoległą do podstawy w odległości $d_p = 4$ **od płaszczyzny podstawy**. Oblicz pole otrzymanego przekroju.'
hint: 'Skalę podobieństwa mniejszego ostrosłupa do całego ostrosłupa zawsze liczymy jako iloraz odległości płaszczyzny od **wierzchołka $S$** przez całą wysokość $H$. Najpierw wyznacz odległość płaszczyzny od wierzchołka $S$.'
idea: 'Płaszczyzna równoległa do podstawy odcina u góry mały ostrosłup **podobny** do całego. Skalę podobieństwa liczymy od wierzchołka: odległość płaszczyzny od $S$ przez całą wysokość. Pole zmienia się w skali $k^2$, bo długości kurczą się $k$ razy w obu kierunkach naraz.'
steps:
  - text: 'Płaszczyzna leży $d_p = 4$ nad podstawą, więc od wierzchołka $S$ dzieli ją:'
    eq: 'h = H - d_p = 12 - 4 = 8'
    op: 'Wyznaczamy skalę podobieństwa $k$'
    why: 'Mały ostrosłup ma wysokość $h$, a cały – $H$. W bryłach podobnych wszystkie odpowiadające odcinki zmieniają się w tej samej skali, więc skala to stosunek wysokości.'
  - eq: 'k = \frac{h}{H} = \frac{8}{12} = \frac{2}{3}'
    op: 'Liczymy pole podstawy całego ostrosłupa'
  - eq: 'P_p = a^2 = 9^2 = 81'
    op: 'Mnożymy przez kwadrat skali'
    why: 'Przekrój to podstawa małego ostrosłupa – kwadrat o boku $k$ razy krótszym od $a$. Pole to bok razy bok, więc skala działa dwa razy: $P_{\text{przekr}} = k \cdot k \cdot P_p = k^2 \cdot P_p$, a nie $k \cdot P_p$.'
  - eq: 'P_{\text{przekr}} = \left(\frac{2}{3}\right)^2 \cdot 81 = \frac{4}{9} \cdot 81'
final: 'P_{\text{przekr}} = 36'
result: 'Pole przekroju równoległego do podstawy wynosi $36$. Szybkie sprawdzenie długością boku: bok kwadratu przekroju wynosi $a'' = \frac{2}{3} \cdot 9 = 6$, a kwadrat o boku $6$ ma pole $6^2 = 36$.'
```

```reveal
title: 'Zadanie 2: Oba przekroje osiowe z danej krawędzi bocznej i kąta nachylenia'
prompt: 'W ostrosłupie prawidłowym czworokątnym krawędź boczna ma długość $b = 10$ i tworzy z płaszczyzną podstawy kąt $\alpha = 30^\circ$. Oblicz pole przekroju osiowego zawierającego przekątną podstawy ($\triangle ASC$) oraz pole przekroju osiowego przechodzącego przez środki przeciwległych krawędzi podstawy ($\triangle MSN$).'
hint: 'Wyciągnij trójkąt prostokątny krawędzi bocznej $\triangle SOA$ z przeciwprostokątną $b = 10$ i kątem $\alpha = 30^\circ$. Wyznacz z niego wysokość $H$ oraz połowę przekątnej $R$, a następnie z przekątnej $d = 2R$ wyznacz krawędź podstawy $a$.'
idea: 'Krawędź boczna, wysokość $H$ i połowa przekątnej podstawy $R$ tworzą trójkąt prostokątny $SOA$ (kąt prosty przy $O$) z przeciwprostokątną $b = 10$ i kątem $\alpha = 30^\circ$ przy $A$. Z niego bierzemy $H$ i $R$, a z $R$ – całą przekątną i krawędź podstawy. Oba przekroje osiowe mają tę samą wysokość $H$, różnią się tylko podstawą.'
parts:
  - label: 'a) Przekrój przez przekątną podstawy'
    task: 'P_{\triangle ASC}'
    steps:
      - text: 'Naprzeciw kąta $30^\circ$ leży $H$; sinus to przyprostokątna naprzeciw kąta przez przeciwprostokątną:'
        eq: '\sin 30^\circ = \frac{H}{10}'
        op: 'Mnożymy obie strony przez $10$'
        why: 'Mnożenie obu stron przez tę samą liczbę zachowuje równość, a po prawej zostaje samo $H$. Potem wstawiamy $\sin 30^\circ = \frac{1}{2}$.'
      - eq: 'H = 10 \sin 30^\circ = 10 \cdot \frac{1}{2} = 5'
        op: 'W tym samym trójkącie zapisujemy cosinus kąta $30^\circ$'
        why: 'Połowa przekątnej $R = \lvert OA \rvert$ leży przy kącie $30^\circ$, a cosinus to przyprostokątna przyległa przez przeciwprostokątną.'
      - eq: '\cos 30^\circ = \frac{R}{10}'
        op: 'Mnożymy obie strony przez $10$'
      - eq: 'R = 10 \cos 30^\circ = 10 \cdot \frac{\sqrt{3}}{2} = 5\sqrt{3}'
        op: 'Podwajamy, żeby dostać całą przekątną'
        why: '$O$ to środek kwadratu, a przekątne kwadratu dzielą się na połowy – więc $d = 2R$.'
      - eq: 'd = 2 \cdot 5\sqrt{3} = 10\sqrt{3}'
        op: 'Pole trójkąta $ASC$: podstawa $d$, wysokość $H = 5$'
      - eq: 'P_{\triangle ASC} = \frac{1}{2} \cdot 10\sqrt{3} \cdot 5'
        note: 'Niezależna kontrola wzorem z sinusem: kąt $\angle ASC$ wynosi $180^\circ - 60^\circ = 120^\circ$, więc iloczyn $\frac{1}{2} \cdot 10^2 \cdot \sin 120^\circ$ daje $50 \cdot \frac{\sqrt{3}}{2} = 25\sqrt{3}$.'
    final: 'P_{\triangle ASC} = 25\sqrt{3}'
  - label: 'b) Przekrój przez środki przeciwległych krawędzi podstawy'
    task: 'P_{\triangle MSN}'
    idea: 'Podstawą tego przekroju jest odcinek łączący środki przeciwległych boków kwadratu – ma długość krawędzi podstawy $a$. Krawędź wyznaczamy z przekątnej $d = 10\sqrt{3}$ z a): w kwadracie $d = a\sqrt{2}$.'
    steps:
      - eq: 'a\sqrt{2} = 10\sqrt{3}'
        op: 'Dzielimy obie strony przez $\sqrt{2}$'
      - eq: 'a = \frac{10\sqrt{3}}{\sqrt{2}}'
        op: 'Usuwamy niewymierność z mianownika, mnożąc licznik i mianownik przez $\sqrt{2}$'
        why: 'Rozszerzenie nie zmienia wartości ułamka, a $\sqrt{2} \cdot \sqrt{2} = 2$. W liczniku $\sqrt{3} \cdot \sqrt{2} = \sqrt{6}$, a dwójka z mianownika skraca się z dziesiątką.'
      - eq: 'a = \frac{10\sqrt{6}}{2} = 5\sqrt{6}'
        op: 'Pole trójkąta $MSN$: podstawa $a$, wysokość $H = 5$ z a)'
      - eq: 'P_{\triangle MSN} = \frac{1}{2} \cdot 5\sqrt{6} \cdot 5'
    final: 'P_{\triangle MSN} = \frac{25\sqrt{6}}{2}'
result: 'Pole przekroju przez przekątną podstawy wynosi $P_{\triangle ASC} = 25\sqrt{3}$, a pole przekroju przez środki przeciwległych krawędzi podstawy wynosi $P_{\triangle MSN} = \frac{25\sqrt{6}}{2}$.'
```

```reveal
title: 'Zadanie 3: Trapez w ostrosłupie prawidłowym czworokątnym o wszystkich krawędziach równych'
prompt: 'Wszystkie krawędzie ostrosłupa prawidłowego czworokątnego $ABCDS$ (zarówno podstawy, jak i boczne) mają długość $a = 8$. Płaszczyzna przechodzi przez krawędź podstawy $AB$ oraz przez środki $K$ i $L$ krawędzi bocznych $SC$ i $SD$. Uzasadnij kształt przekroju $ABKL$ i oblicz jego pole.'
hint: 'Odcinek $KL$ jest linią środkową ściany bocznej $\triangle SCD$, więc $KL \parallel CD$ oraz $\lvert KL \rvert = \frac{1}{2} a$. Aby znaleźć wysokość trapezu $ABKL$, możesz policzyć długość jego ramienia $BK$ (wysokości trójkąta równobocznego $\triangle SBC$) albo użyć przekroju osiowego $\triangle MSN$.'
parts:
  - label: 'a) Kształt przekroju'
    task: 'ABKL \text{ – trapez równoramienny}'
    idea: 'Trapez rozpoznajemy po parze boków równoległych, a równoramienność – po równych ramionach. Pomaga linia środkowa trójkąta: odcinek łączący środki dwóch boków jest równoległy do trzeciego boku i dwa razy od niego krótszy.'
    steps:
      - text: 'Punkty $K$ i $L$ to środki boków $SC$ i $SD$ ściany $SCD$, więc $KL$ jest linią środkową tej ściany:'
        eq: 'KL \parallel CD, \qquad \lvert KL \rvert = \frac{1}{2}\lvert CD \rvert = 4'
        op: 'Porównujemy z krawędzią $AB$'
        why: 'W kwadracie $AB \parallel CD$, a dwie proste równoległe do trzeciej są równoległe do siebie – więc $KL \parallel AB$ i czworokąt $ABKL$ jest trapezem.'
      - eq: 'KL \parallel AB, \qquad \lvert AB \rvert = 8, \qquad \lvert KL \rvert = 4'
        op: 'Porównujemy ramiona $AL$ i $BK$'
        why: 'Wszystkie krawędzie mają długość $8$, więc ściany $SAD$ i $SBC$ to przystające trójkąty równoboczne. $AL$ i $BK$ to w nich środkowe poprowadzone do środków boków, a w trójkącie równobocznym środkowa jest zarazem wysokością – w przystających trójkątach równej długości.'
    final: '\lvert AL \rvert = \lvert BK \rvert \implies ABKL \text{ – trapez równoramienny}'
  - label: 'b) Pole przekroju'
    task: 'P_{ABKL}'
    idea: 'Pole trapezu to średnia długość podstaw razy wysokość. Wysokość wyciągamy z trójkąta prostokątnego, który odcina wysokość trapezu opuszczona z $K$ na $AB$ – jego przeciwprostokątną jest ramię $BK$.'
    steps:
      - text: 'Ramię $BK$ to wysokość trójkąta równobocznego $SBC$ o boku $8$:'
        eq: '\lvert BK \rvert = \frac{8\sqrt{3}}{2} = 4\sqrt{3}'
        op: 'Wyznaczamy odcinek $x$ odcięty przez wysokość trapezu na dolnej podstawie'
        why: 'Wysokości opuszczone z $K$ i $L$ dzielą $AB$ na środkowy odcinek równy $\lvert KL \rvert = 4$ i dwa równe odcinki boczne (trapez jest równoramienny). Razem boczne mają $8 - 4$.'
      - eq: 'x = \frac{8 - 4}{2} = 2'
        op: 'Stosujemy twierdzenie Pitagorasa'
        why: 'Wysokość $h_{\text{tr}}$, odcinek $x$ i ramię $BK$ tworzą trójkąt prostokątny z ramieniem jako przeciwprostokątną, więc $h_{\text{tr}}^2 = \lvert BK \rvert^2 - x^2$. Przy tym $(4\sqrt{3})^2 = 16 \cdot 3 = 48$.'
      - eq: 'h_{\text{tr}}^2 = (4\sqrt{3})^2 - 2^2 = 48 - 4 = 44'
        op: 'Pierwiastkujemy'
        why: 'Wysokość jest dodatnia, więc bierzemy dodatni pierwiastek. $44 = 4 \cdot 11$, więc $\sqrt{44} = \sqrt{4} \cdot \sqrt{11} = 2\sqrt{11}$.'
      - eq: 'h_{\text{tr}} = \sqrt{44} = 2\sqrt{11}'
        note: 'Sprawdzenie w przekroju osiowym $\triangle MSN$: wysokość ostrosłupa wynosi $H = \sqrt{64 - 32} = 4\sqrt{2}$. Z linii środkowej w $\triangle SON$ dostajemy pionową przyprostokątną $2\sqrt{2}$ i poziomą $4 + 2 = 6$, więc kwadrat długości $\lvert MP \rvert$ wynosi $36 + 8 = 44$, skąd $\lvert MP \rvert = 2\sqrt{11}$ – wynik jest identyczny!'
        op: 'Podstawiamy do wzoru na pole trapezu'
      - eq: 'P_{ABKL} = \frac{8 + 4}{2} \cdot 2\sqrt{11} = 6 \cdot 2\sqrt{11}'
    final: 'P_{ABKL} = 12\sqrt{11}'
result: 'Przekrój $ABKL$ jest trapezem równoramiennym o polu równym $12\sqrt{11}$.'
```

## Sprawdź się

```quiz
title: Sprawdź, jak dobrze widzisz przekroje ostrosłupów
questions:
  - question: 'Ostrosłup prawidłowy o polu podstawy równym $90$ przecięto płaszczyzną równoległą do podstawy w odległości równej $\frac{1}{3}$ wysokości tego ostrosłupa, licząc **od wierzchołka**. Ile wynosi pole otrzymanego przekroju?'
    options:
      - text: '$30$'
        feedback: 'Liczba $30$ powstaje przez pomnożenie pola podstawy przez skalę $k = \frac{1}{3}$ zamiast przez kwadrat skali $k^2 = \frac{1}{9}$.'
      - text: '$10$'
        correct: true
      - text: '$40$'
        feedback: 'Wynik $40 = \left(\frac{2}{3}\right)^2 \cdot 90$ byłby poprawny, gdyby płaszczyzna znajdowała się w odległości $\frac{1}{3} H$ od **podstawy**, a nie od wierzchołka.'
      - text: '$60$'
        feedback: 'Skala podobieństwa długości wynosi $\frac{1}{3}$, więc pole przekroju musi być mniejsze aż dziewięciokrotnie, nie o jedną trzecią.'
    explanation: |
      Skala podobieństwa przekroju do podstawy wynosi $k = \frac{1}{3}$ (ponieważ odległość podano od wierzchołka). Stosunek pól figur podobnych jest równy $k^2$:

      $$
      P_{\text{przekr}} = \left(\frac{1}{3}\right)^2 \cdot 90 = \frac{1}{9} \cdot 90 = 10
      $$
  - question: 'W dowolnym ostrosłupie prawidłowym czworokątnym $P_1$ oznacza pole przekroju osiowego zawierającego przekątną podstawy, a $P_2$ oznacza pole przekroju osiowego przechodzącego przez środki przeciwległych krawędzi podstawy. Ile wynosi iloraz $\frac{P_1}{P_2}$?'
    options:
      - text: '$2$'
        feedback: 'Przekątna kwadratu nie jest dwa razy dłuższa od jego boku – jest dłuższa dokładnie $\sqrt{2}$ razy.'
      - text: '$\frac{\sqrt{2}}{2}$'
        feedback: 'To odwrotność szukanego stosunku ($\frac{P_2}{P_1}$). Przekrój przekątny ma dłuższą podstawę niż przekrój przez środki boków, więc $P_1 > P_2$.'
      - text: 'Zależy od wysokości $H$ ostrosłupa.'
        feedback: 'Oba przekroje osiowe mają dokładnie tę samą wysokość $H$, więc w ilorazie $\frac{P_1}{P_2}$ wysokość $H$ całkowicie się skraca.'
      - text: '$\sqrt{2}$'
        correct: true
    explanation: |
      Zapisujemy pola obu przekrojów osiowych dla krawędzi podstawy $a$ i wysokości $H$:

      $$
      P_1 = \frac{1}{2} \cdot a\sqrt{2} \cdot H
      $$

      $$
      P_2 = \frac{1}{2} \cdot a \cdot H
      $$

      Po podzieleniu pierwszego pola przez drugie czynniki $\frac{1}{2}$, $a$ oraz $H$ skracają się:

      $$
      \frac{P_1}{P_2} = \frac{a\sqrt{2}}{a} = \sqrt{2}
      $$
  - question: 'Ostrosłup prawidłowy trójkątny ma krawędź podstawy $a = 6$ oraz wysokość $H = 4$. Ile wynosi pole przekroju osiowego zawierającego jedną krawędź boczną i wysokość podstawy?'
    options:
      - text: '$6\sqrt{3}$'
        correct: true
      - text: '$12\sqrt{3}$'
        feedback: 'Pamiętaj o czynniku $\frac{1}{2}$ we wzorze na pole trójkąta: iloczyn podstawy $3\sqrt{3}$ i wysokości $4$ trzeba jeszcze podzielić przez $2$.'
      - text: '$12$'
        feedback: 'Podstawą przekroju osiowego w ostrosłupie prawidłowym trójkątnym nie jest krawędź podstawy $a = 6$, lecz wysokość trójkąta równobocznego $h_p = \frac{6\sqrt{3}}{2} = 3\sqrt{3}$.'
      - text: '$9\sqrt{3}$'
        feedback: 'Liczba $9\sqrt{3}$ to pole całej podstawy tego ostrosłupa ($\frac{6^2\sqrt{3}}{4}$), a nie pole jego przekroju osiowego.'
    explanation: |
      Podstawą przekroju osiowego ostrosłupa prawidłowego trójkątnego jest wysokość trójkąta równobocznego w podstawie:

      $$
      h_p = \frac{6\sqrt{3}}{2} = 3\sqrt{3}
      $$

      Wysokością tego przekroju jest wysokość ostrosłupa $H = 4$, zatem jego pole wynosi:

      $$
      P = \frac{1}{2} \cdot 3\sqrt{3} \cdot 4 = 6\sqrt{3}
      $$
  - question: 'W ostrosłupie prawidłowym czworokątnym $ABCDS$ płaszczyzna przechodzi przez krawędź podstawy $AB$ oraz punkty wewnętrzne $K \in SC$ i $L \in SD$. Jaki kształt ma przekrój $ABKL$ i w którym przekroju pomocniczym leży jego wysokość?'
    options:
      - text: 'Prostokąt $ABKL$, a jego wysokością jest krawędź boczna $SA$.'
        feedback: 'Krawędzie boczne $SC$ i $SD$ zbiegają się u góry w wierzchołku $S$, więc odcinek $KL$ jest krótszy niż $AB$ – przekrój nie może być prostokątem.'
      - text: 'Trapez równoramienny $ABKL$, a jego wysokość leży w przekroju przekątnym $\triangle ASC$.'
        feedback: 'Przekrój przekątny $\triangle ASC$ przecina podstawę wzdłuż przekątnej $AC$, która nie jest prostopadła do krawędzi podstawy $AB$.'
      - text: 'Trapez równoramienny $ABKL$, a jego wysokość leży w przekroju osiowym $\triangle MSN$ przechodzącym przez środki krawędzi $AB$ i $CD$.'
        correct: true
      - text: 'Równoległobok $ABKL$, a jego wysokość jest równa wysokości ściany bocznej $SM$.'
        feedback: 'Ponieważ $\lvert KL \rvert < \lvert AB \rvert$, czworokąt ma tylko jedną parę boków równoległych o różnych długościach – jest trapezem, nie równoległobokiem.'
    explanation: 'Krawędź przecięcia $KL$ na ścianie $\triangle SCD$ jest równoległa do $CD$ oraz $AB$ i krótsza od $AB$. Z podobieństwa $\triangle SKL \sim \triangle SCD$ mamy $\lvert SK \rvert = \lvert SL \rvert$, skąd z przystawania ścian bocznych wynika $\triangle SBK \equiv \triangle SAL$, czyli $\lvert AL \rvert = \lvert BK \rvert$ – przekrój jest więc trapezem równoramiennym. Krawędź $AB$ jest prostopadła do $MN$ i $SO$, więc jest prostopadła do płaszczyzny $\triangle MSN$, a leżący w niej odcinek $MP$ (łączący środki podstaw trapezu) jest prostopadły do $AB$ oraz $KL$.'
```

## Podsumowanie

- **Reguły wyznaczania przekroju:** punkty leżące na tej samej ścianie łączymy odcinkiem wewnątrz tej ściany, a w ostrosłupie o równoległych krawędziach podstawy płaszczyzna zawierająca krawędź podstawy $AB$ i przecinająca przeciwległą ścianę boczną wzdłuż odcinka przecina ją równolegle do $AB$.
- **Przekroje osiowe ostrosłupa prawidłowego czworokątnego:** rozróżniaj przekrój przekątny $\triangle ASC$ (podstawa $d = a\sqrt{2}$, boki $b$, kąt $\alpha$) oraz przekrój przez środki przeciwległych krawędzi $\triangle MSN$ (podstawa $a$, boki $h_b$, kąt $\beta$); oba mają tę samą wysokość $H$.
- **Przekrój osiowy ostrosłupa prawidłowego trójkątnego:** trójkąt $\triangle ASD$ ma podstawę równą wysokości podstawy $h_p = \frac{a\sqrt{3}}{2}$, a jego ramionami są krawędź boczna $b$ i wysokość ściany bocznej $h_b$; spodek $O$ dzieli podstawę $AD$ w stosunku $2 : 1$.
- **Przekrój równoległy do podstawy:** jest podobny do podstawy w skali $k = \frac{h}{H}$ (gdzie $h$ to odległość od **wierzchołka** $S$), a jego pole wynosi $k^2 \cdot P_p$.
- **Przekrój ukośny przez krawędź podstawy:** zawsze wstawiaj go do odpowiedniego **przekroju osiowego** ($\triangle MSN$ w ostrosłupie czworokątnym lub $\triangle SMC$ w trójkątnym) – płaski rysunek tego trójkąta pomocniczego natychmiast pokazuje wysokość przekroju, kąt jego nachylenia do podstawy oraz proporcję wyznaczającą górną podstawę trapezu.
