---
title: "Okrąg: kąty wpisane, styczne, łuki i wycinki koła"
requirements: ["IV.4", "IV.5", "IV.6"]
minutes: 50
status: szkic
goals:
  - 'zastosujesz twierdzenie o kącie środkowym i wpisanym opartych na tym samym łuku oraz własność kąta wpisanego opartego na średnicy (90°),'
  - 'wykorzystasz prostopadłość stycznej do promienia i równość odcinków stycznych poprowadzonych z jednego punktu,'
  - 'wyznaczysz promienie okręgów wpisanych i opisanych na trójkątach, kwadracie i sześciokącie foremnym,'
  - 'obliczysz długość łuku okręgu i pole wycinka koła oraz określisz wzajemne położenie prostej i okręgu oraz dwóch okręgów.'
keywords: [okrąg, kąt wpisany, kąt środkowy, styczna do okręgu, długość łuku, wycinek koła, okrąg wpisany, okrąg opisany, wzajemne położenie okręgów]
---

## Koło rowerowe, kawałek pizzy i tajemnica stolarza

Spójrz na dwa codzienne obrazy. Pierwszy: kroisz okrągłą pizzę na równe kawałki od samego środka. Każdy kawałek to **wycinek koła**, a jego chrupiący brzeg z ciasta to **łuk okręgu**. Jeśli wytniesz kawałek o kącie $60^\circ$ (czyli $\frac{1}{6}$ pełnego kąta $360^\circ$), dostaniesz dokładnie $\frac{1}{6}$ pola całej pizzy i $\frac{1}{6}$ długości całego brzegu!

Drugi obraz: dawni stolarze i kamieniarze mieli genialny sposób na sprawdzenie, czy narożnik deski ma dokładnie $90^\circ$, mając pod ręką jedynie okrągłą tarczę z zaznaczoną średnicą. Wystarczyło położyć wierzchołek kąta gdziekolwiek na krawędzi okręgu tak, aby ramiona przechodziły przez końce średnicy – **zawsze powstawał idealny kąt prosty!**

W tej lekcji poznasz komplet najważniejszych własności okręgu i koła: od kątów i stycznych, przez okręgi wpisane i opisane na wielokątach, aż po łuki, wycinki i wzajemne położenie okręgów.

```callout
kind: wskazowka
title: Chcesz odświeżyć pierwiastki, symbol prostopadłości albo wartość bezwzględną?
text: 'W zadaniach o okręgach będziemy korzystać z liczby $\pi$, pierwiastków $\sqrt{2}$ i $\sqrt{3}$ oraz z odległości między promieniami zapisywanej jako $|r_1 - r_2|$. W razie potrzeby zajrzyj na minutę do lekcji [Potęgi, pierwiastki i łączenie wszystkiego w jednym wzorze](/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki) lub [Dziwne znaki i litery we wzorach: słownik języka matematyki](/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory).'
```

## Kąt środkowy i kąt wpisany oparte na tym samym łuku

Na okręgu o środku $O$ zaznacz dwa punkty $A$ i $B$ – wyznaczają one łuk $AB$. Teraz zbuduj na tym samym łuku dwa różne kąty:
- **Kąt środkowy** ($\angle AOB$): jego wierzchołek leży dokładnie w **środku okręgu $O$**, a ramiona to dwa promienie $OA$ i $OB$.
- **Kąt wpisany** ($\angle ACB$): jego wierzchołek $C$ leży **na samym okręgu**, a ramiona to dwie cięciwy $CA$ i $CB$.

```callout
kind: definicja
title: Twierdzenie o kącie środkowym i kącie wpisanym
text: 'Miara **kąta środkowego** jest **dwa razy większa** od miary **kąta wpisanego** opartego na tym samym łuku: $\alpha_{\text{śr}} = 2 \cdot \alpha_{\text{wp}}$ Wynikają stąd dwa natychmiastowe wnioski: **1)** wszystkie kąty wpisane oparte na tym samym łuku są sobie **równe**; **2)** **kąt wpisany oparty na średnicy (półokręgu) ma zawsze miarę $90^\circ$**, ponieważ kąt środkowy to kąt półpełny $180^\circ$, a jego połowa wynosi dokładnie $90^\circ$!'
```

Oto tajemnica stolarza ze wstępu! Gdy w zadaniu widzisz trójkąt wpisany w okrąg, którego jeden bok jest **średnicą**, od razu zaznaczaj przy trzecim wierzchołku kąt prosty $90^\circ$ – w jednej sekundzie otwiera to drogę do twierdzenia Pitagorasa i trygonometrii.

## Styczna do okręgu – koło dotykające asfaltu

Wyobraź sobie koło samochodu jadącego po płaskiej drodze. Okrąg koła dotyka linii asfaltu dokładnie w **jednym punkcie** – ta prosta to **styczna do okręgu**. Z tą figurą wiążą się dwie żelazne własności:

1. **Prostopadłość do promienia:** styczna jest zawsze **prostopadła do promienia** poprowadzonego do punktu styczności ($OA \perp k$, czyli $\angle OAP = 90^\circ$). Dzięki temu między środkiem okręgu $O$, punktem styczności $A$ i dowolnym punktem $P$ na stycznej zawsze tworzy się **trójkąt prostokątny**!
2. **Twierdzenie o równych odcinkach stycznych:** jeśli z punktu $P$ leżącego na zewnątrz okręgu poprowadzisz dwie styczne dotykające okręgu w punktach $A$ i $B$, to odcinki tych stycznych są równej długości:
   $$
   |PA| = |PB|
   $$
   Co więcej, półprosta $PO$ dzieli kąt $\angle APB$ na dwie równe połowy (jest jego dwusieczną), ponieważ trójkąty prostokątne $\triangle OAP$ i $\triangle OBP$ są przystające (mają wspólną przeciwprostokątną $OP$ i równe przyprostokątne będące promieniami $r$).

## Okręgi wpisane i opisane na wielokątach

Przypomnijmy najpierw dwie ważne nazwy:
- **Okrąg opisany** na wielokącie przechodzi przez wszystkie jego **wierzchołki** (jego promień oznaczamy dużą literą **$R$**).
- **Okrąg wpisany** w wielokąt leży w środku i jest **styczny do wszystkich jego boków** (jego promień oznaczamy małą literą **$r$**).

W **dowolnym trójkącie** zawsze istnieje dokładnie jeden okrąg opisany i dokładnie jeden wpisany:
- środek okręgu **opisanego** to punkt przecięcia **symetralnych boków** (każdy punkt na symetralnej jest równo oddalony od końców boku, więc ich punkt wspólny jest równo oddalony od wszystkich trzech wierzchołków!),
- środek okręgu **wpisanego** to punkt przecięcia **dwusiecznych kątów** (każdy punkt na dwusiecznej jest równo oddalony od ramion kąta, więc ich punkt wspólny jest równo oddalony od wszystkich trzech boków!).

Dla czterech najważniejszych figur geometrycznych promienie $r$ i $R$ wynikają bezpośrednio z prostych rysunków:

| figura (bok $a$) | promień okręgu wpisanego $r$ | promień okręgu opisanego $R$ | jak to zapamiętać bez wkuwania? |
|---|---|---|---|
| **trójkąt prostokątny** (boki $a, b, c$) | $r = \frac{a + b - c}{2}$ | $R = \frac{c}{2}$ | przeciwprostokątna $c$ jest średnicą okręgu opisanego! |
| **trójkąt równoboczny** ($h = \frac{a\sqrt{3}}{2}$) | $r = \frac{1}{3}h = \frac{a\sqrt{3}}{6}$ | $R = \frac{2}{3}h = \frac{a\sqrt{3}}{3}$ | środek dzieli wysokość w stosunku $2 : 1$ od wierzchołka |
| **kwadrat** | $r = \frac{a}{2}$ | $R = \frac{a\sqrt{2}}{2}$ | $r$ to połowa boku, $R$ to połowa przekątnej $a\sqrt{2}$ |
| **sześciokąt foremny** | $r = \frac{a\sqrt{3}}{2}$ | $R = a$ | dzieli się na $6$ trójkątów równobocznych o boku $a$ ($r$ to wysokość takiego trójkąta!) |

## Długość łuku okręgu i pole wycinka koła

Cały okrąg o promieniu $r$ ma długość $L = 2\pi r$, a całe koło ma pole $P = \pi r^2$. Cały pełny obrót wokół środka to $360^\circ$. Jeśli więc wycinamy z koła kawałek (wycinek) o kącie środkowym $\alpha$, to stanowi on dokładnie część $\frac{\alpha}{360^\circ}$ całego koła!

```callout
kind: definicja
title: Długość łuku i pole wycinka koła
text: 'Dla kąta środkowego o mierze $\alpha$ (w stopniach) w kole o promieniu $r$: **długość łuku okręgu** wynosi $l = \frac{\alpha}{360^\circ} \cdot 2\pi r$, a **pole wycinka koła** wynosi $P_w = \frac{\alpha}{360^\circ} \cdot \pi r^2$.'
```

Zobacz, jak błyskawicznie działa ten wzór: dla kąta $\alpha = 60^\circ$ mamy ułamek $\frac{60^\circ}{360^\circ} = \frac{1}{6}$, więc w kole o promieniu $r = 6\ \text{cm}$:
- długość łuku to $\frac{1}{6} \cdot 2\pi \cdot 6 = 2\pi\ \text{cm} \approx 6{,}28\ \text{cm}$,
- pole wycinka to $\frac{1}{6} \cdot \pi \cdot 6^2 = 6\pi\ \text{cm}^2 \approx 18{,}85\ \text{cm}^2$.

## Wzajemne położenie prostej i okręgu oraz dwóch okręgów

Wyobraź sobie prostą, która powoli zbliża się do okręgu o promieniu $r$. Oznaczmy przez $d$ odległość środka okręgu $O$ od tej prostej:
- gdy $d > r$: prosta i okrąg są **rozłączne** ($0$ punktów wspólnych),
- gdy $d = r$: prosta jest **styczna** do okręgu ($1$ punkt wspólny),
- gdy $d < r$: prosta jest **sieczną** okręgu ($2$ punkty wspólne).

A co z **dwoma okręgami** o promieniach $r_1$ i $r_2$, których środki są oddalone od siebie o $d$? Wystarczy porównać odległość środków $d$ z dwiema liczbami granicznymi: **sumą promieni** ($r_1 + r_2$) oraz **dodatnią różnicą promieni** ($\lvert r_1 - r_2 \rvert$)!

| wzajemne położenie dwóch okręgów | warunek na odległość środków $d$ | liczba punktów wspólnych |
|---|---|---|
| rozłączne zewnętrznie | $d > r_1 + r_2$ | $0$ |
| styczne zewnętrznie | $d = r_1 + r_2$ | $1$ |
| przecinające się | $\lvert r_1 - r_2 \rvert < d < r_1 + r_2$ | $2$ |
| styczne wewnętrznie | $d = \lvert r_1 - r_2 \rvert$ oraz $d > 0$ | $1$ |
| rozłączne wewnętrznie | $0 \le d < \lvert r_1 - r_2 \rvert$ | $0$ (dla $d = 0$ są współśrodkowe) |

```callout
kind: zapamietaj
title: Prosta oś dla dwóch okręgów
text: 'Jeśli masz dwa okręgi o promieniach $r_1 = 7$ i $r_2 = 3$, oblicz w głowie dwie liczby graniczne: różnicę $|7 - 3| = \mathbf{4}$ i sumę $7 + 3 = \mathbf{10}$. Gdy odległość środków $d$ wynosi dokładnie $4$ lub $10$, okręgi są styczne (wewnętrznie lub zewnętrznie). Między $4$ a $10$ – przecinają się. Poniżej $4$ – jeden siedzi w drugim. Powyżej $10$ – leżą zupełnie osobno!'
```

## Ćwiczenia praktyczne

```match
title: Dopasuj pojęcie lub własność do właściwego wzoru
pairs:
  - { left: 'Kąt środkowy wobec kąta wpisanego na tym samym łuku', right: 'Jest 2 razy większy' }
  - { left: 'Promień okręgu opisanego na trójkącie prostokątnym', right: 'R = c / 2 (połowa przeciwprostokątnej)' }
  - { left: 'Promień okręgu opisanego na sześciokącie foremnym o boku a', right: 'R = a' }
  - { left: 'Dwa okręgi o promieniach 5 i 2 w odległości środków d = 7', right: 'Styczne zewnętrznie (1 punkt wspólny)' }
  - { left: 'Dwa okręgi o promieniach 5 i 2 w odległości środków d = 4', right: 'Przecinają się (2 punkty wspólne)' }
```

```reveal
title: 'Zadanie 1: Kąt wpisany, średnica i styczna'
prompt: 'Punkty $A, B, C$ leżą na okręgu o środku $O$, przy czym odcinek $AB$ jest średnicą tego okręgu. Kąt $\angle BAC$ ma miarę $34^\circ$. Oblicz miary kątów $\angle ACB$, $\angle ABC$ oraz kąta środkowego $\angle BOC$.'
hint: 'Kąt $\angle ACB$ jest oparty na średnicy $AB$, więc ma $90^\circ$! Z sumy kątów w trójkącie policzysz $\angle ABC$, a kąt środkowy $\angle BOC$ jest oparty na tym samym łuku $BC$ co kąt wpisany $\angle BAC$.'
answer: '1. Kąt $\angle ACB$ jest wpisany i oparty na średnicy $AB$, więc **$\angle ACB = 90^\circ$**. 2. W trójkącie prostokątnym $ABC$ mamy $\angle ABC = 180^\circ - 90^\circ - 34^\circ = \mathbf{56^\circ}$. 3. Kąt środkowy $\angle BOC$ i kąt wpisany $\angle BAC$ są oparte na tym samym łuku $BC$, więc **$\angle BOC = 2 \cdot 34^\circ = 68^\circ$**.'
```

```reveal
title: 'Zadanie 2: Odcinek stycznej i twierdzenie Pitagorasa'
prompt: 'Punkt $P$ leży w odległości $13\ \text{cm}$ od środka okręgu o promieniu $r = 5\ \text{cm}$. Z punktu $P$ poprowadzono dwie styczne do okręgu w punktach $A$ i $B$. Oblicz długość odcinków stycznych $|PA|$ i $|PB|$.'
hint: 'Promień $OA$ jest prostopadły do stycznej $PA$, więc trójkąt $OAP$ jest prostokątny z przeciwprostokątną $OP = 13\ \text{cm}$.'
answer: 'W trójkącie prostokątnym $OAP$ przeciwprostokątna ma długość $|OP| = 13\ \text{cm}$, a przyprostokątna $|OA| = 5\ \text{cm}$. Z twierdzenia Pitagorasa: $|PA|^2 + 5^2 = 13^2 \implies |PA|^2 = 169 - 25 = 144 \implies |PA| = 12\ \text{cm}$ Z twierdzenia o równych odcinkach stycznych mamy również **$|PB| = 12\ \text{cm}$**.'
```

```reveal
title: 'Zadanie 3: Wycinamy kawałek pizzy – łuk i pole wycinka'
prompt: 'Pizza ma średnicę $36\ \text{cm}$ i została pokrojona na $8$ równych kawałków. Oblicz kąt środkowy jednego kawałka, długość jego brzegu (łuku) oraz jego pole powierzchni (wynik zostaw z liczbą $\pi$).'
hint: 'Uwaga na pułapkę: średnica to $36\ \text{cm}$, więc promień wynosi połowę tej liczby, czyli $r = 18\ \text{cm}$!'
answer: 'Promień pizzy to $r = \frac{36}{2} = 18\ \text{cm}$. Jeden kawałek to $\frac{1}{8}$ całego koła, więc jego kąt środkowy to $\alpha = \frac{360^\circ}{8} = \mathbf{45^\circ}$. Długość łuku: $l = \frac{1}{8} \cdot 2\pi \cdot 18 = \frac{36\pi}{8} = \mathbf{4{,}5\pi\ \text{cm}}$ Pole wycinka: $P_w = \frac{1}{8} \cdot \pi \cdot 18^2 = \frac{324\pi}{8} = \mathbf{40{,}5\pi\ \text{cm}^2}$'
```

```flashcards
title: Fiszki z własności okręgu i koła
cards:
  - { front: 'Gdzie leży środek okręgu opisanego, a gdzie wpisanego w trójkąt?', back: 'Opisanego – na przecięciu **symetralnych boków**. Wpisanego – na przecięciu **dwusiecznych kątów**.' }
  - { front: 'Jaki kąt tworzy styczna z promieniem poprowadzonym do punktu styczności?', back: 'Zawsze kąt prosty **$90^\circ$**.' }
  - { front: 'Ile wynoszą promienie $r$ i $R$ w kwadracie o boku $a$?', back: 'Wpisany $r = \frac{a}{2}$, opisany $R = \frac{a\sqrt{2}}{2}$.' }
  - { front: 'Kiedy dwa okręgi o promieniach $r_1, r_2$ i odległości środków $d$ przecinają się w dwóch punktach?', back: 'Gdy zachodzi warunek $|r_1 - r_2| < d < r_1 + r_2$.' }
```

## Sprawdź się

```quiz
title: Sprawdź się – okrąg, kąty, styczne, łuki i położenie
questions:
  - question: 'Kąt środkowy i kąt wpisany są oparte na tym samym łuku, a ich suma wynosi $126^\circ$. Jaką miarę ma kąt wpisany?'
    options:
      - text: '$42^\circ$'
        correct: true
      - text: '$63^\circ$'
        feedback: 'Jeśli kąt wpisany to $\alpha$, to kąt środkowy wynosi $2\alpha$. Razem $\alpha + 2\alpha = 3\alpha = 126^\circ$, więc $\alpha = 42^\circ$!'
      - text: '$84^\circ$'
        feedback: '$84^\circ$ to miara kąta *środkowego*, a pytanie dotyczy kąta wpisanego.'
  - question: 'Dwa okręgi mają promienie $r_1 = 8\ \text{cm}$ i $r_2 = 3\ \text{cm}$, a odległość między ich środkami wynosi $d = 5\ \text{cm}$. Jakie jest ich wzajemne położenie?'
    options:
      - text: 'Są styczne wewnętrznie.'
        correct: true
      - text: 'Są styczne zewnętrznie.'
        feedback: 'Styczność zewnętrzna wymagałaby $d = r_1 + r_2 = 11\ \text{cm}$. Tutaj $d = 5 = |8 - 3|$, czyli styczność wewnętrzna.'
      - text: 'Przecinają się w dwóch punktach.'
        feedback: 'Do przecinania potrzeba $5 < d < 11$. Gdy $d$ jest dokładnie równe $5$, okręgi dotykają się w jednym punkcie (od wewnątrz).'
      - text: 'Są rozłączne wewnętrznie.'
        feedback: 'Rozłączne wewnętrznie byłyby dla $d < 5\ \text{cm}$.'
  - question: 'Jaką długość ma łuk okręgu o promieniu $r = 12\ \text{cm}$ odpowiadający kątowi środkowemu $120^\circ$?'
    options:
      - text: '$8\pi\ \text{cm}$'
        correct: true
      - text: '$48\pi\ \text{cm}$'
        feedback: '$48\pi\ \text{cm}^2$ to *pole wycinka* koła ($\frac{1}{3} \cdot \pi \cdot 12^2$). Długość łuku liczymy z obwodu: $\frac{120^\circ}{360^\circ} \cdot 2\pi \cdot 12 = \frac{1}{3} \cdot 24\pi = 8\pi\ \text{cm}$.'
      - text: '$4\pi\ \text{cm}$'
        feedback: 'Pamiętaj o dwójce we wzorze na obwód okręgu: $2\pi r = 24\pi$, a $\frac{1}{3} \cdot 24\pi = 8\pi$.'
  - question: 'Trójkąt prostokątny ma przyprostokątne długości $6\ \text{cm}$ i $8\ \text{cm}$. Ile wynosi promień okręgu opisanego na tym trójkącie?'
    options:
      - text: '$5\ \text{cm}$'
        correct: true
      - text: '$10\ \text{cm}$'
        feedback: 'Przeciwprostokątna $c = \sqrt{6^2 + 8^2} = 10\ \text{cm}$ jest **średnicą** okręgu opisanego. Promień to jej połowa: $R = 5\ \text{cm}$!'
      - text: '$2\ \text{cm}$'
        feedback: '$r = \frac{6 + 8 - 10}{2} = 2\ \text{cm}$ to promień okręgu *wpisanego*, a pytanie dotyczy okręgu opisanego.'
  - question: 'Ile wynosi promień okręgu wpisanego w sześciokąt foremny o boku $a = 6\ \text{cm}$?'
    options:
      - text: '$3\sqrt{3}\ \text{cm}$'
        correct: true
      - text: '$6\ \text{cm}$'
        feedback: '$R = a = 6\ \text{cm}$ to promień okręgu *opisanego*. Promień wpisany to wysokość jednego z sześciu trójkątów równobocznych: $r = \frac{a\sqrt{3}}{2} = 3\sqrt{3}\ \text{cm}$.'
      - text: '$3\ \text{cm}$'
        feedback: '$r = \frac{a}{2}$ działa dla kwadratu, natomiast w sześciokącie foremnym promień wpisany wynosi $r = \frac{a\sqrt{3}}{2} = 3\sqrt{3}\ \text{cm}$.'
```

## Podsumowanie

- **Kąt środkowy** jest dwa razy większy od **kąta wpisanego** opartego na tym samym łuku ($\alpha_{\text{śr}} = 2\alpha_{\text{wp}}$), a kąt wpisany oparty na **średnicy** ma zawsze **$90^\circ$**.
- **Styczna do okręgu** jest zawsze prostopadła do promienia w punkcie styczności, a odcinki dwóch stycznych poprowadzonych z jednego punktu poza okręgiem są równej długości ($|PA| = |PB|$).
- Środek okręgu **opisanego** na trójkącie to przecięcie **symetralnych boków**, a **wpisanego** – przecięcie **dwusiecznych kątów**. W trójkącie prostokątnym $R = \frac{c}{2}$, w kwadracie $r = \frac{a}{2}, R = \frac{a\sqrt{2}}{2}$, a w sześciokącie foremnym $R = a, r = \frac{a\sqrt{3}}{2}$.
- **Długość łuku** ($l = \frac{\alpha}{360^\circ} \cdot 2\pi r$) i **pole wycinka koła** ($P_w = \frac{\alpha}{360^\circ} \cdot \pi r^2$) to po prostu ułamek pełnego obwodu i pola koła.
- Wzajemne położenie prostej i okręgu zależy od porównania $d$ z $r$, a dwóch okręgów – od porównania odległości środków $d$ z liczbami granicznymi $|r_1 - r_2|$ oraz $r_1 + r_2$.
