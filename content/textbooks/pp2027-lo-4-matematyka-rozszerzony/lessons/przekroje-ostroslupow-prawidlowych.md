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
title: 'Przykład 1: Dwa przekroje osiowe i kąty przekroju w ostrosłupie czworokątnym'
intro: 'W ostrosłupie prawidłowym czworokątnym $ABCDS$ krawędź podstawy ma długość $a = 8$, a kąt nachylenia ściany bocznej do płaszczyzny podstawy wynosi $\beta = 60^\circ$. Obliczymy pola obu przekrojów osiowych ($\triangle MSN$ oraz $\triangle ASC$), a następnie wyznaczymy przybliżoną miarę kąta $\angle ASC$ w przekroju przekątnym.'
steps:
  - label: Krok 1 – Wyznaczenie promienia okręgu wpisanego w podstawę
    text: 'Podstawą ostrosłupa $ABCDS$ jest kwadrat o boku $a = 8$. Odległość środka podstawy $O$ od środka krawędzi podstawy $M$ wynosi połowę długości boku kwadratu.'
    eq: 'r = \frac{a}{2} = \frac{8}{2} = 4'
    op: 'W trójkącie prostokątnym $\triangle SOM$ zapisujemy tangens kąta $\beta = 60^\circ$'
    why: 'Kąt nachylenia ściany bocznej $\beta$ leży w trójkącie pomocniczym $\triangle SOM$ o przyprostokątnych $r = 4$ oraz $H$. Tangens bezpośrednio łączy znaną przyprostokątną $r$ z szukaną wysokością ostrosłupa $H$.'
  - label: Krok 2 – Obliczenie wysokości ostrosłupa H
    eq: '\operatorname{tg} 60^\circ = \frac{H}{r}'
    op: 'Podstawiamy $\operatorname{tg} 60^\circ = \sqrt{3}$ oraz $r = 4$, a następnie mnożymy obie strony przez $4$'
    why: 'Izolujemy szukaną wysokość $H$ po jednej stronie równości.'
  - eq: 'H = 4\sqrt{3}'
    op: 'Obliczamy pole przekroju osiowego $\triangle MSN$ przechodzącego przez środki przeciwległych boków podstawy'
    why: 'Podstawą trójkąta $\triangle MSN$ jest odcinek $MN$ o długości równej krawędzi podstawy $a = 8$, a wysokością tego trójkąta jest wysokość ostrosłupa $SO = H = 4\sqrt{3}$.'
  - label: Krok 3 – Pole przekroju osiowego MSN
    eq: 'P_{\triangle MSN} = \frac{1}{2} \cdot a \cdot H = \frac{1}{2} \cdot 8 \cdot 4\sqrt{3} = 16\sqrt{3}'
    note: 'Weryfikacja geometryczna: skoro $\angle SMN = \angle SNM = 60^\circ$, to $\triangle MSN$ jest trójkątem równobocznym o boku $8$, którego pole istotnie wynosi $\frac{8^2\sqrt{3}}{4} = 16\sqrt{3}$.'
    op: 'Wyznaczamy długość przekątnej podstawy $d = \lvert AC \rvert$ i pole przekroju przekątnego $\triangle ASC$'
    why: 'Przekrój przekątny $\triangle ASC$ ma tę samą wysokość $H = 4\sqrt{3}$, ale jego podstawą jest przekątna kwadratu $d = a\sqrt{2}$.'
  - label: Krok 4 – Pole przekroju przekątnego ASC
    eq: 'd = a\sqrt{2} = 8\sqrt{2}'
    op: 'Podstawiamy $d = 8\sqrt{2}$ oraz $H = 4\sqrt{3}$ do wzoru na pole trójkąta $\triangle ASC$'
    why: 'Korzystamy z iloczynu pierwiastków $\sqrt{2} \cdot \sqrt{3} = \sqrt{6}$, aby zapisać wynik w najprostszej postaci dokładnej.'
  - eq: 'P_{\triangle ASC} = \frac{1}{2} \cdot 8\sqrt{2} \cdot 4\sqrt{3} = 16\sqrt{6}'
    op: 'Wyznaczamy tangens kąta $\alpha = \angle SAO$ w trójkącie prostokątnym $\triangle SOA$'
    why: 'Aby wyznaczyć kąt przy wierzchołku $\angle ASC$ w trójkącie równoramiennym $\triangle ASC$, najpierw obliczymy kąt przy podstawie $\alpha$, korzystając z przyprostokątnych $H = 4\sqrt{3}$ oraz $R = \frac{d}{2} = 4\sqrt{2}$.'
  - label: Krok 5 – Wyznaczenie miary kąta przy wierzchołku przekroju przekątnego
    eq: '\operatorname{tg}\alpha = \frac{H}{R} = \frac{4\sqrt{3}}{4\sqrt{2}} = \frac{\sqrt{6}}{2} \approx 1{,}2247'
    op: 'Odczytujemy kąt $\alpha$ za pomocą kalkulatora naukowego ($\operatorname{arctg}$) z dokładnością do $0{,}01^\circ$ i obliczamy $\angle ASC = 180^\circ - 2\alpha$'
    why: 'Trójkąt $\triangle ASC$ jest równoramienny ($SA = SC$), więc suma miar jego kątów wewnętrznych daje $2\alpha + \lvert \angle ASC \rvert = 180^\circ$. Zachowujemy dwie cyfry po przecinku dla $\alpha$, aby zbyt wczesne zaokrąglenie nie zniekształciło wyniku końcowego.'
  - eq: '\alpha \approx 50{,}77^\circ \qquad \text{oraz} \qquad \lvert \angle ASC \rvert \approx 180^\circ - 2 \cdot 50{,}77^\circ = 78{,}46^\circ \approx 78{,}5^\circ'
    note: 'Zauważ, że kąt nachylenia krawędzi bocznej ($\alpha \approx 50{,}77^\circ$) jest mniejszy niż kąt nachylenia ściany bocznej ($\beta = 60^\circ$), co zgadza się z własnością ostrosłupów prawidłowych.'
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
title: 'Przykład 2: Przekrój ukośny (trapez) pod zadanym kątem w ostrosłupie czworokątnym'
intro: 'W ostrosłupie prawidłowym czworokątnym $ABCDS$ krawędź podstawy ma długość $a = 12$, a każda ściana boczna jest nachylona do płaszczyzny podstawy pod kątem $\beta = 60^\circ$. Przez krawędź podstawy $AB$ poprowadzono płaszczyznę nachyloną do podstawy pod kątem $\varphi = 30^\circ$. Obliczymy pole otrzymanego przekroju $ABKL$.'
steps:
  - label: Krok 1 – Analiza pomocniczego przekroju osiowego MSN
    text: 'Wprowadzamy punkty $M$ (środek krawędzi $AB$), $N$ (środek krawędzi $CD$) oraz $P$ (środek górnej podstawy przekroju $KL$, leżący na wysokości ściany $SN$, ponieważ $SN$ jest środkową w $\triangle SCD$, a $KL \parallel CD$). W trójkącie równoramiennym $\triangle MSN$ mamy $\lvert MN \rvert = a = 12$ oraz $\lvert \angle SMN \rvert = \lvert \angle SNM \rvert = 60^\circ$.'
    eq: '\lvert \angle MSN \rvert = 180^\circ - 60^\circ - 60^\circ = 60^\circ'
    op: 'Wnioskujemy, że $\triangle MSN$ jest trójkątem równobocznym, i zapisujemy długość $SN$'
    why: 'Trójkąt, którego wszystkie trzy kąty wewnętrzne wynoszą $60^\circ$, ma wszystkie boki równe, więc wysokość ściany bocznej $SN$ ma długość równą odcinkowi $MN$ (czyli krawędzi podstawy $a = 12$).'
  - eq: '\lvert SN \rvert = \lvert MN \rvert = 12'
    op: 'Obliczamy trzeci kąt w trójkącie $\triangle MNP$, w którym leży wysokość przekroju $MP$'
    why: 'Z treści zadania kąt nachylenia płaszczyzny przekroju do podstawy wynosi $\lvert \angle NMP \rvert = \varphi = 30^\circ$, a kąt nachylenia ściany bocznej wynosi $\lvert \angle MNP \rvert = \beta = 60^\circ$.'
  - label: Krok 2 – Rozpoznanie trójkąta prostokątnego MNP i wyznaczenie jego boków
    eq: '\lvert \angle MPN \rvert = 180^\circ - 30^\circ - 60^\circ = 90^\circ'
    op: 'W trójkącie prostokątnym $\triangle MNP$ (kąt prosty przy $P$) obliczamy wysokość trapezu $h_{\text{tr}} = \lvert MP \rvert$ z cosinusa kąta $30^\circ$'
    why: 'Przeciwprostokątną trójkąta $\triangle MNP$ jest znany odcinek $\lvert MN \rvert = 12$, a szukany bok $MP$ leży przy kącie $30^\circ$.'
  - eq: '\cos 30^\circ = \frac{\lvert MP \rvert}{\lvert MN \rvert}'
    op: 'Mnożymy obie strony przez $\lvert MN \rvert = 12$ i podstawiamy $\cos 30^\circ = \frac{\sqrt{3}}{2}$'
    why: 'Wyznaczamy dokładną wysokość trapezu $h_{\text{tr}} = \lvert MP \rvert$.'
  - eq: '\lvert MP \rvert = 12 \cdot \frac{\sqrt{3}}{2} = 6\sqrt{3}'
    op: 'W tym samym trójkącie $\triangle MNP$ zapisujemy sinus kąta $30^\circ$, aby wyznaczyć długość odcinka $PN$'
    why: 'Długość odcinka $PN$ pozwoli nam natychmiast obliczyć odcinek $SP = SN - PN$, który decyduje o skali podobieństwa górnej podstawy $KL$.'
  - eq: '\sin 30^\circ = \frac{\lvert PN \rvert}{\lvert MN \rvert}'
    op: 'Mnożymy obie strony przez $\lvert MN \rvert = 12$ i podstawiamy $\sin 30^\circ = \frac{1}{2}$'
    why: 'Otrzymujemy długość dolnej części wysokości ściany bocznej $SN$.'
  - eq: '\lvert PN \rvert = 12 \cdot \frac{1}{2} = 6'
    op: 'Odejmujemy $\lvert PN \rvert$ od całej wysokości ściany bocznej $\lvert SN \rvert$'
    why: 'Punkt $P$ leży na odcinku $SN$, więc $\lvert SP \rvert + \lvert PN \rvert = \lvert SN \rvert$.'
  - label: Krok 3 – Wyznaczenie górnej podstawy trapezu KL z podobieństwa trójkątów
    eq: '\lvert SP \rvert = 12 - 6 = 6'
    op: 'Korzystamy z podobieństwa trójkątów $\triangle SKL \sim \triangle SCD$ (ponieważ $KL \parallel CD$)'
    why: 'Stosunek podstaw w trójkątach podobnych jest równy stosunkowi odpowiednich wysokości poprowadzonych z wierzchołka $S$.'
  - eq: '\frac{\lvert KL \rvert}{\lvert CD \rvert} = \frac{\lvert SP \rvert}{\lvert SN \rvert}'
    op: 'Podstawiamy $\lvert CD \rvert = 12$, $\lvert SP \rvert = 6$ oraz $\lvert SN \rvert = 12$'
    why: 'Uzyskujemy prostą proporcję, z której wyznaczymy $\lvert KL \rvert$.'
  - eq: '\frac{\lvert KL \rvert}{12} = \frac{6}{12}'
    op: 'Mnożymy obie strony równości przez $12$'
    why: 'Izolujemy dokładną długość górnej podstawy trapezu $ABKL$.'
  - eq: '\lvert KL \rvert = 6'
    op: 'Podstawiamy obie podstawy trapezu ($\lvert AB \rvert = 12$, $\lvert KL \rvert = 6$) oraz wysokość $\lvert MP \rvert = 6\sqrt{3}$ do wzoru na pole trapezu'
    why: 'Znamy już wszystkie wymiary trapezu równoramiennego $ABKL$, więc możemy obliczyć jego pole.'
  - label: Krok 4 – Obliczenie pola przekroju ABKL
    eq: 'P_{ABKL} = \frac{12 + 6}{2} \cdot 6\sqrt{3} = 54\sqrt{3}'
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
title: 'Przykład 3: Przekrój ukośny w ostrosłupie prawidłowym trójkątnym przez środek krawędzi bocznej'
intro: 'W ostrosłupie prawidłowym trójkątnym $ABCS$ krawędź podstawy ma długość $a = 4\sqrt{3}$, a wysokość ostrosłupa wynosi $H = 8$. Płaszczyzna przechodzi przez krawędź podstawy $AB$ oraz środek $E$ przeciwległej krawędzi bocznej $SC$. Obliczymy pole przekroju $\triangle ABE$ oraz miarę kąta nachylenia tego przekroju do płaszczyzny podstawy.'
steps:
  - label: Krok 1 – Wysokość podstawy i położenie spodka O
    text: 'Podstawą ostrosłupa $ABCS$ jest trójkąt równoboczny o boku $a = 4\sqrt{3}$. Niech $M$ oznacza środek krawędzi $AB$. Obliczamy wysokość podstawy $h_p = \lvert CM \rvert$.'
    eq: 'h_p = \frac{a\sqrt{3}}{2} = \frac{4\sqrt{3} \cdot \sqrt{3}}{2} = 6'
    op: 'Dzielimy wysokość $CM$ przez spodek wysokości ostrosłupa $O$ w stosunku $CO : OM = 2 : 1$'
    why: 'W trójkącie równobocznym spodek $O$ leży w środku ciężkości podstawy, więc odległość od wierzchołka $C$ wynosi $R = \frac{2}{3} h_p$, a odległość od środka boku $M$ wynosi $r = \frac{1}{3} h_p$.'
  - eq: '\lvert OC \rvert = R = 4 \qquad \text{oraz} \qquad \lvert OM \rvert = r = 2'
    op: 'Przechodzimy do przekroju osiowego $\triangle SMC$ i opuszczamy odcinek $EF$ prostopadły do $CM$'
    why: 'Krawędź podstawy $AB$ jest prostopadła zarówno do odcinka $CM$, jak i do wysokości $SO$ (ponieważ $SO \perp ABC$), więc jest prostopadła do całej płaszczyzny $\triangle SMC$. Zatem leżący w tej płaszczyźnie odcinek $ME$ jest prostopadły do $AB$ – czyli $ME$ jest wysokością przekroju $\triangle ABE$, a kąt ostry $\angle CME$ jest kątem nachylenia przekroju do podstawy!'
  - label: Krok 2 – Wyznaczenie odcinków EF i OF z twierdzenia o linii środkowej w trójkącie SOC
    text: 'W płaszczyźnie przekroju $\triangle SMC$ zarówno wysokość ostrosłupa $SO$, jak i opuszczony na bok $CM$ odcinek $EF$ są prostopadłe do tego samego boku $CM$, więc $EF \parallel SO$ (a tym samym $EF$ jest prostopadły do podstawy $ABC$). Skoro punkt $E$ jest środkiem krawędzi $SC$, to odcinek $EF$ jest linią środkową w trójkącie prostokątnym $\triangle SOC$, a punkt $F$ jest środkiem odcinka $OC$.'
    eq: '\lvert EF \rvert = \frac{1}{2}\lvert SO \rvert = \frac{8}{2} = 4'
    op: 'Obliczamy odcinek $\lvert OF \rvert = \frac{1}{2}\lvert OC \rvert$, a następnie całą przyprostokątną $\lvert MF \rvert$'
    why: 'Punkt $O$ leży na odcinku $CM$ między punktami $M$ i $F$, więc długość przyprostokątnej $\lvert MF \rvert$ jest sumą długości $\lvert MO \rvert$ oraz $\lvert OF \rvert$.'
  - eq: '\lvert OF \rvert = \frac{4}{2} = 2 \qquad \text{oraz} \qquad \lvert MF \rvert = \lvert MO \rvert + \lvert OF \rvert = 2 + 2 = 4'
    op: 'W trójkącie prostokątnym $\triangle MFE$ (kąt prosty przy $F$) stosujemy twierdzenie Pitagorasa, aby wyznaczyć wysokość przekroju $\lvert ME \rvert$'
    why: 'Znamy obie przyprostokątne trójkąta prostokątnego $\triangle MFE$: poziomą $\lvert MF \rvert = 4$ oraz pionową $\lvert EF \rvert = 4$.'
  - label: Krok 3 – Wysokość przekroju ME i kąt nachylenia płaszczyzny ABE do podstawy
    eq: '\lvert ME \rvert = \sqrt{4^2 + 4^2} = \sqrt{32}'
    op: 'Wyłączamy czynnik $4$ przed znak pierwiastka ($\sqrt{32} = \sqrt{16 \cdot 2}$)'
    why: 'Uproszczona postać wysokości $4\sqrt{2}$ ułatwi końcowe mnożenie w polu trójkąta $\triangle ABE$.'
  - eq: '\lvert ME \rvert = 4\sqrt{2}'
    op: 'Wyznaczamy tangens kąta nachylenia $\varphi = \angle EMF$ w tym samym trójkącie prostokątnym $\triangle MFE$'
    why: 'Skoro obie przyprostokątne trójkąta $\triangle MFE$ są równe $4$, tangens kąta $\varphi$ wynosi dokładnie $1$.'
  - eq: '\operatorname{tg}\varphi = \frac{4}{4} = 1'
    op: 'Odczytujemy miarę kąta ostrego $\varphi$'
    why: 'Jedynym kątem ostrym o tangensie równym $1$ jest kąt $45^\circ$.'
  - eq: '\varphi = 45^\circ'
    op: 'Obliczamy pole przekroju $\triangle ABE$ z podstawy $\lvert AB \rvert = 4\sqrt{3}$ i wysokości $\lvert ME \rvert = 4\sqrt{2}$'
    why: 'Wykorzystujemy fakt, że $ME \perp AB$, więc $P_{\triangle ABE} = \frac{1}{2} \lvert AB \rvert \cdot \lvert ME \rvert$.'
  - label: Krok 4 – Pole przekroju ABE
    eq: 'P_{\triangle ABE} = \frac{1}{2} \cdot 4\sqrt{3} \cdot 4\sqrt{2} = 8\sqrt{6}'
result: 'Pole przekroju $\triangle ABE$ wynosi $8\sqrt{6}$, a płaszczyzna tego przekroju jest nachylona do podstawy pod kątem $45^\circ$.'
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Przekrój równoległy do podstawy – uwaga na odległość od podstawy'
prompt: 'Ostrosłup prawidłowy czworokątny ma wysokość $H = 12$ i krawędź podstawy $a = 9$. Ostrosłup ten przecięto płaszczyzną równoległą do podstawy w odległości $d_p = 4$ **od płaszczyzny podstawy**. Oblicz pole otrzymanego przekroju.'
hint: 'Skalę podobieństwa mniejszego ostrosłupa do całego ostrosłupa zawsze liczymy jako iloraz odległości płaszczyzny od **wierzchołka $S$** przez całą wysokość $H$. Najpierw wyznacz odległość płaszczyzny od wierzchołka $S$.'
steps:
  - label: Krok 1 – Odległość płaszczyzny tnącej od wierzchołka ostrosłupa
    text: 'Płaszczyzna leży w odległości $d_p = 4$ nad podstawą, więc jej odległość $h$ od wierzchołka $S$ jest różnicą całej wysokości $H$ i liczby $d_p$.'
    eq: 'h = H - d_p = 12 - 4 = 8'
    op: 'Wyznaczamy skalę podobieństwa $k$ odciętego górnego ostrosłupa do całego ostrosłupa'
    why: 'Przekrój równoległy do podstawy odcina mniejszy ostrosłup podobny do wyjściowego w skali równej stosunkowi ich wysokości.'
  - label: Krok 2 – Skala podobieństwa długości
    eq: 'k = \frac{h}{H} = \frac{8}{12} = \frac{2}{3}'
    op: 'Obliczamy pole kwadratowej podstawy $P_p$ i mnożymy je przez kwadrat skali $k^2$'
    why: 'Stosunek pól figur podobnych jest równy kwadratowi skali podobieństwa ($k^2$), a nie samej skali $k$.'
  - label: Krok 3 – Obliczenie pola przekroju
    eq: 'P_p = a^2 = 9^2 = 81'
    op: 'Podstawiamy $k = \frac{2}{3}$ oraz $P_p = 81$ do wzoru $P_{\text{przekr}} = k^2 \cdot P_p$'
    why: 'Otrzymujemy dokładne pole kwadratu powstałego w przekroju.'
  - eq: 'P_{\text{przekr}} = \left(\frac{2}{3}\right)^2 \cdot 81 = 36'
    note: 'Szybkie sprawdzenie długością boku: bok kwadratu przekroju wynosi $a'' = \frac{2}{3} \cdot 9 = 6$, a kwadrat o boku $6$ ma pole $6^2 = 36$.'
result: 'Pole przekroju równoległego do podstawy wynosi $36$.'
```

```reveal
title: 'Zadanie 2: Oba przekroje osiowe z danej krawędzi bocznej i kąta nachylenia'
prompt: 'W ostrosłupie prawidłowym czworokątnym krawędź boczna ma długość $b = 10$ i tworzy z płaszczyzną podstawy kąt $\alpha = 30^\circ$. Oblicz pole przekroju osiowego zawierającego przekątną podstawy ($\triangle ASC$) oraz pole przekroju osiowego przechodzącego przez środki przeciwległych krawędzi podstawy ($\triangle MSN$).'
hint: 'Wyciągnij trójkąt prostokątny krawędzi bocznej $\triangle SOA$ z przeciwprostokątną $b = 10$ i kątem $\alpha = 30^\circ$. Wyznacz z niego wysokość $H$ oraz połowę przekątnej $R$, a następnie z przekątnej $d = 2R$ wyznacz krawędź podstawy $a$.'
steps:
  - label: Krok 1 – Wysokość ostrosłupa H z trójkąta SOA
    text: 'W trójkącie prostokątnym $\triangle SOA$ (kąt prosty przy spodku $O$) przeciwprostokątną jest krawędź boczna $b = 10$, a kąt $\alpha = 30^\circ$ leży naprzeciwko wysokości $H$.'
    eq: '\sin 30^\circ = \frac{H}{10}'
    op: 'Mnożymy obie strony przez $10$ i podstawiamy $\sin 30^\circ = \frac{1}{2}$'
    why: 'Izolujemy szukaną wysokość ostrosłupa $H$.'
  - eq: 'H = 10 \cdot \frac{1}{2} = 5'
    op: 'W tym samym trójkącie $\triangle SOA$ zapisujemy cosinus kąta $30^\circ$, aby wyznaczyć $R = \lvert OA \rvert$'
    why: 'Przyprostokątna $R$ leży przy kącie $\alpha = 30^\circ$, a jej podwojenie da całą przekątną podstawy $d$.'
  - label: Krok 2 – Przekątna podstawy i pole przekroju przekątnego ASC
    eq: '\cos 30^\circ = \frac{R}{10}'
    op: 'Mnożymy obie strony przez $10$ i podstawiamy $\cos 30^\circ = \frac{\sqrt{3}}{2}$'
    why: 'Otrzymujemy promień okręgu opisanego na kwadratowej podstawie.'
  - eq: 'R = 10 \cdot \frac{\sqrt{3}}{2} = 5\sqrt{3}'
    op: 'Obliczamy przekątną podstawy $d = 2R$, a następnie pole trójkąta $\triangle ASC$'
    why: 'Podstawą przekroju $\triangle ASC$ jest pełna przekątna kwadratu $d$, a wysokością jest $H = 5$.'
  - eq: 'd = 2 \cdot 5\sqrt{3} = 10\sqrt{3}'
    op: 'Podstawiamy $d = 10\sqrt{3}$ oraz $H = 5$ do wzoru na pole trójkąta $\triangle ASC$'
    why: 'Uzyskujemy dokładne pole przekroju przekątnego.'
  - eq: 'P_{\triangle ASC} = \frac{1}{2} \cdot 10\sqrt{3} \cdot 5 = 25\sqrt{3}'
    note: 'Niezależna kontrola wzorem z sinusem: kąt $\angle ASC$ wynosi $180^\circ - 60^\circ = 120^\circ$, więc iloczyn $\frac{1}{2} \cdot 10^2 \cdot \sin 120^\circ$ daje $50 \cdot \frac{\sqrt{3}}{2} = 25\sqrt{3}$.'
    op: 'Wyznaczamy krawędź podstawy $a$ z zależności $d = a\sqrt{2}$'
    why: 'Krawędź $a$ jest podstawą drugiego przekroju osiowego $\triangle MSN$.'
  - label: Krok 3 – Krawędź podstawy a i pole przekroju MSN
    eq: 'a = \frac{10\sqrt{3}}{\sqrt{2}}'
    op: 'Usuwamy niewymierność z mianownika, mnożąc licznik i mianownik przez $\sqrt{2}$'
    why: 'W mianowniku otrzymujemy $2$, co skraca się z liczbą $10$ w liczniku.'
  - eq: 'a = \frac{10\sqrt{6}}{2} = 5\sqrt{6}'
    op: 'Obliczamy pole przekroju $\triangle MSN$ ze wzoru $\frac{1}{2} \cdot a \cdot H$'
    why: 'Oba przekroje osiowe mają identyczną wysokość $H = 5$, różnią się wyłącznie długością podstawy.'
  - eq: 'P_{\triangle MSN} = \frac{1}{2} \cdot 5\sqrt{6} \cdot 5 = \frac{25\sqrt{6}}{2}'
result: 'Pole przekroju przez przekątną podstawy wynosi $P_{\triangle ASC} = 25\sqrt{3}$, a pole przekroju przez środki przeciwległych krawędzi podstawy wynosi $P_{\triangle MSN} = \frac{25\sqrt{6}}{2}$.'
```

```reveal
title: 'Zadanie 3: Trapez w ostrosłupie prawidłowym czworokątnym o wszystkich krawędziach równych'
prompt: 'Wszystkie krawędzie ostrosłupa prawidłowego czworokątnego $ABCDS$ (zarówno podstawy, jak i boczne) mają długość $a = 8$. Płaszczyzna przechodzi przez krawędź podstawy $AB$ oraz przez środki $K$ i $L$ krawędzi bocznych $SC$ i $SD$. Uzasadnij kształt przekroju $ABKL$ i oblicz jego pole.'
hint: 'Odcinek $KL$ jest linią środkową ściany bocznej $\triangle SCD$, więc $KL \parallel CD$ oraz $\lvert KL \rvert = \frac{1}{2} a$. Aby znaleźć wysokość trapezu $ABKL$, możesz policzyć długość jego ramienia $BK$ (wysokości trójkąta równobocznego $\triangle SBC$) albo użyć przekroju osiowego $\triangle MSN$.'
steps:
  - label: Krok 1 – Uzasadnienie kształtu przekroju i wyznaczenie podstaw trapezu
    text: 'Punkty $K$ i $L$ są środkami boków $SC$ i $SD$ ściany bocznej $\triangle SCD$, więc $KL$ jest linią środkową tej ściany: zachodzi $KL \parallel CD$ oraz $\lvert KL \rvert = \frac{1}{2}\lvert CD \rvert$. Ponieważ w kwadracie $AB \parallel CD$, mamy $KL \parallel AB$. Ściany $\triangle SAD$ i $\triangle SBC$ są przystającymi trójkątami równobocznymi, więc odcinki $AL$ i $BK$ są ich wysokościami o równej długości. Zatem $ABKL$ jest trapezem równoramiennym.'
    eq: '\lvert AB \rvert = 8 \qquad \text{oraz} \qquad \lvert KL \rvert = 4'
    op: 'Obliczamy długość ramienia trapezu $BK$ jako wysokości trójkąta równobocznego $\triangle SBC$ o boku $8$'
    why: 'Punkt $K$ jest środkiem boku $SC$ w trójkącie równobocznym $\triangle SBC$, więc środkowa $BK$ jest jednocześnie wysokością tej ściany bocznej.'
  - label: Krok 2 – Długość ramienia trapezu równoramiennego
    eq: '\lvert BK \rvert = \frac{8\sqrt{3}}{2} = 4\sqrt{3}'
    op: 'Opuszczamy wysokości trapezu równoramiennego $ABKL$ z wierzchołków $K$ i $L$ na dolną podstawę $AB$ i wyznaczamy długość odcinka bocznego $x$'
    why: 'W trapezie równoramiennym wysokości dzielą dłuższą podstawę na odcinek równy krótszej podstawie ($4$) oraz dwa równe odcinki boczne po $x = \frac{\lvert AB \rvert - \lvert KL \rvert}{2}$.'
  - label: Krok 3 – Wyznaczenie wysokości trapezu z twierdzenia Pitagorasa
    eq: 'x = \frac{8 - 4}{2} = 2'
    op: 'Stosujemy twierdzenie Pitagorasa w trójkącie prostokątnym o przeciwprostokątnej $\lvert BK \rvert = 4\sqrt{3}$ i przyprostokątnej $x = 2$'
    why: 'Drugą przyprostokątną tego trójkąta jest dokładnie szukana wysokość trapezu $h_{\text{tr}}$.'
  - eq: 'h_{\text{tr}}^2 = (4\sqrt{3})^2 - 2^2 = 48 - 4 = 44'
    op: 'Wyciągamy pierwiastek kwadratowy i wyłączamy czynnik $2$ przed znak pierwiastka ($\sqrt{44} = \sqrt{4 \cdot 11}$)'
    why: 'Długość wysokości trapezu jest dodatnia, więc wybieramy dodatni pierwiastek.'
  - eq: 'h_{\text{tr}} = \sqrt{44} = 2\sqrt{11}'
    note: 'Sprawdzenie w przekroju osiowym $\triangle MSN$: wysokość ostrosłupa wynosi $H = \sqrt{64 - 32} = 4\sqrt{2}$. Z linii środkowej w $\triangle SON$ dostajemy pionową przyprostokątną $2\sqrt{2}$ i poziomą $4 + 2 = 6$, więc kwadrat długości $\lvert MP \rvert$ wynosi $36 + 8 = 44$, skąd $\lvert MP \rvert = 2\sqrt{11}$ – wynik jest identyczny!'
    op: 'Obliczamy pole trapezu $ABKL$ z podstaw $8$ i $4$ oraz wysokości $2\sqrt{11}$'
    why: 'Znamy obie podstawy i wysokość, więc możemy bezpośrednio zastosować wzór na pole trapezu.'
  - label: Krok 4 – Pole przekroju ABKL
    eq: 'P_{ABKL} = \frac{8 + 4}{2} \cdot 2\sqrt{11} = 12\sqrt{11}'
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
