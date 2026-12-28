---
title: 'Czworokąty wpisane w okrąg i opisane na okręgu: warunki kątowe i bokowe'
requirements: ["VIII.1"]
minutes: 45
status: szkic
goals:
  - zastosujesz warunek sumy przeciwległych kątów do rozpoznawania czworokątów wpisanych w okrąg oraz wyznaczania ich kątów i przekątnych,
  - zastosujesz warunek równości sum długości przeciwległych boków do czworokątów opisanych na okręgu, w tym trapezów,
  - obliczysz pole czworokąta opisanego na okręgu ze wzoru $P = p \cdot r$ i wyprowadzisz oba główne warunki z własności okręgu,
  - ocenisz, które klasyczne czworokąty (prostokąt, romb, trapez równoramienny, deltoid) można wpisać w okrąg lub opisać na okręgu.
keywords: [czworokąt wpisany w okrąg, czworokąt opisany na okręgu, kąty przeciwległe, odcinki stycznych, pole czworokąta opisanego, trapez opisany na okręgu, punkty współokręgowe]
---

## Dlaczego każdy trójkąt pasuje do obu okręgów, a czworokąt już nie?

W inżynierii, architekturze i projektowaniu CAD często trzeba dopasować element czworokątny do okrągłej oprawy albo umieścić okrągłą uszczelkę wewnątrz czworokątnej ramy. Na dowolnym trójkącie zawsze można opisać okrąg (przez trzy punkty nieleżące na jednej prostej przechodzi dokładnie jeden okrąg). W dowolny trójkąt zawsze da się też wpisać okrąg, ponieważ trzy proste dzielące jego kąty na pół (dwusieczne) spotykają się w jednym punkcie.

Gdy jednak dodamy **czwarty wierzchołek** lub **czwarty bok**, ta pełna swoboda znika. Zobacz to na dwóch prostych przykładach z codziennymi figurami:

- Weź **romb** o kątach $60^\circ,\, 120^\circ,\, 60^\circ,\, 120^\circ$. Okrąg przechodzący przez oba wierzchołki rozwarte ($120^\circ$) i jeden wierzchołek ostry ($60^\circ$) jest opisany na trójkącie równobocznym. Czwarty wierzchołek (drugi kąt ostry $60^\circ$) leży wtedy dokładnie dwa razy dalej od środka niż wynosi promień tego okręgu. Na niekwadratowym rombie **nie da się opisać okręgu**.
- Weź teraz **prostokąt** o bokach $4\text{ cm}$ i $10\text{ cm}$. Jeśli włożysz do środka koło dotykające górnego i dolnego boku, jego średnica musi wynosić dokładnie $4\text{ cm}$. Takie koło może dotknąć co najwyżej jednego z pionowych boków, a do drugiego zabraknie mu jeszcze $6\text{ cm}$. W niekwadratowy prostokąt **nie da się wpisać okręgu**.

Powstają więc dwa kluczowe pytania geometrii płaskiej (planimetrii). Po pierwsze: jaki warunek muszą spełniać kąty czworokąta, aby wszystkie cztery wierzchołki leżały na jednym okręgu? Po drugie: jaki warunek muszą spełniać długości boków czworokąta, aby wszystkie cztery boki dotykały jednego okręgu? Odpowiedzi na oba pytania otwierają drogę do szybkiego wyznaczania kątów, przekątnych, pól oraz do zwięzłych dowodów geometrycznych.

```recap
title: Zanim zaczniesz – przypomnij sobie kąty w okręgu i styczne
prompt: Wybierz kartę, aby odświeżyć własności okręgu z poziomu podstawowego, z których wynikają oba dzisiejsze twierdzenia.
tabs:
  - label: Kąty wpisane, środkowe i odcinki stycznych
    text: 'Kąt wpisany ma wierzchołek na okręgu, a kąt środkowy ma wierzchołek w środku okręgu; kąt wpisany jest równy połowie kąta środkowego opartego na tym samym łuku. Ponadto dwa odcinki stycznych poprowadzone z jednego punktu spoza okręgu są równe, a promień do punktu styczności jest prostopadły do stycznej.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-4
    linkLabel: Wróć do okręgu i stycznych
  - label: Trygonometria kątów dopełniających się do 180° (suplementarnych)
    text: 'Dwa kąty $\beta$ i $\delta$, których suma wynosi $180^\circ$ ($\delta = 180^\circ - \beta$), mają równe sinusy ($\sin\delta = \sin\beta$) oraz przeciwne cosinusy ($\cos\delta = -\cos\beta$).'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/trygonometria-kata-rozwartego
    linkLabel: Wróć do trygonometrii kąta rozwartego
  - label: Równoważność (wtedy i tylko wtedy)
    text: 'Zapis „$p$ wtedy i tylko wtedy, gdy $q$” ($p \iff q$) oznacza, że prawdziwe jest zarówno twierdzenie proste ($p \implies q$), jak i twierdzenie odwrotne ($q \implies p$). Możemy więc zarówno wyliczać własności ze znanego okręgu, jak i udowadniać istnienie okręgu z samych kątów lub boków.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/jak-pisac-uzasadnienia-i-dowody
    linkLabel: Wróć do uzasadnień i dowodów
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Zależność między kątem wpisanym i środkowym natychmiast wyjaśni warunek $\alpha + \gamma = 180^\circ$ dla czworokąta wpisanego. Z kolei równość odcinków stycznych poprowadzonych z wierzchołków da w trzech linijkach warunek $a + c = b + d$ dla czworokąta opisanego.'
```

## Czworokąt wpisany w okrąg: warunek sumy przeciwległych kątów

W całej lekcji zajmujemy się **czworokątami wypukłymi**, czyli takimi, które nie mają „wgniecenia” do środka (każdy ich kąt wewnętrzny jest mniejszy od $180^\circ$). Czworokąt wypukły nazywamy **wpisanym w okrąg**, jeśli wszystkie cztery jego wierzchołki $A, B, C, D$ leżą na jednym okręgu. Mówimy wtedy również, że okrąg jest **opisany na czworokącie**, a punkty $A, B, C, D$ są **współokręgowe** (leżą na wspólnym okręgu).

Nie myl tej sytuacji z czworokątem opisanym na okręgu: tutaj okrąg otacza czworokąt z zewnątrz i przechodzi przez jego wierzchołki, a nie leży w środku. Kluczową rolę odegrają **kąty przeciwległe**, czyli kąty przy wierzchołkach leżących naprzeciwko siebie ($A$ i $C$ oraz $B$ i $D$).

Zanim przejdziemy do dowodu, przypomnij sobie dwa pojęcia na okręgu. **Cięciwa** to odcinek łączący dwa punkty okręgu, który dzieli ten okrąg na dwa **łuki** (fragmenty brzegu okręgu). **Kąt wpisany** ma wierzchołek na okręgu, a **kąt środkowy** ma wierzchołek w środku okręgu; zobacz w poniższej scenie, co dzieje się z kątem wpisanym, gdy jego wierzchołek przechodzi na drugą stronę cięciwy.

```scene
model: matematyka/kat-wpisany
title: Dwa kąty wpisane po dwóch stronach tej samej cięciwy
caption: 'W scenie końce cięciwy nazywają się A i B, a wierzchołek kąta wpisanego – C. W czworokącie wpisanym w okrąg cięciwa AB to przekątna, a punkt C raz jest jednym, raz drugim z pozostałych wierzchołków.'
height: 460
params: { tryb: katy }
controls:
  - { id: srodkowy, label: Pokaż kąt środkowy, type: toggle, value: true }
steps:
  - title: Wierzchołek na górnym łuku
    text: 'Cięciwa $AB$ dzieli okrąg na dwa łuki. Gdy wierzchołek $C$ leży na górnym, kąt wpisany opiera się na dolnym łuku $AB$ o mierze $140^\circ$ i ma $70^\circ$.'
    state: { a: 200, b: 340, c: 90, srodkowy: false }
  - title: Kąt środkowy dwa razy większy
    text: 'Kąt środkowy oparty na tym samym łuku ma $140^\circ = 2 \cdot 70^\circ$.'
    focus: kat-srodkowy
    state: { a: 200, b: 340, c: 90, srodkowy: true }
  - title: Wierzchołek na dolnym łuku
    text: 'Przenosimy $C$ na drugą stronę cięciwy. Teraz kąt wpisany opiera się na **górnym** łuku, który ma $360^\circ - 140^\circ = 220^\circ$, więc kąt wpisany ma $110^\circ$.'
    state: { a: 200, b: 340, c: 270, srodkowy: true }
  - title: Razem 180°
    text: 'Oba łuki dają pełny okrąg, więc oba kąty środkowe razem mają $360^\circ$, a kąty wpisane – połowę tego: $70^\circ + 110^\circ = 180^\circ$. To są dwa przeciwległe kąty czworokąta wpisanego w okrąg.'
    state: { a: 200, b: 340, c: 270, srodkowy: true }
  - title: Sprawdź na innej cięciwie
    text: 'Przeciągnij $A$ albo $B$, a potem przenoś $C$ z jednego łuku na drugi. Dwa odczyty kąta wpisanego zawsze dopełniają się do $180^\circ$.'
    state: { a: 150, b: 20, c: 80, srodkowy: true }
  - title: Dwa kąty proste
    text: 'Gdy $AB$ jest średnicą, oba łuki są równe i po obu stronach kąt wpisany ma $90^\circ$ – jak w prostokącie wpisanym w okrąg.'
    state: { a: 180, b: 0, c: 60, srodkowy: true }
parts:
  - id: okrag
    name: Okrąg
    text: 'Na nim leżą wszystkie wierzchołki czworokąta wpisanego.'
  - id: luk
    name: Łuk AB
    text: 'Łuk, na którym **nie** leży wierzchołek $C$ – na nim opiera się kąt wpisany.'
  - id: kat-wpisany
    name: Kąt wpisany
    text: 'Połowa kąta środkowego opartego na tym samym łuku.'
  - id: kat-srodkowy
    name: Kąt środkowy
    text: 'Dwa kąty środkowe oparte na dopełniających się łukach dają razem $360^\circ$.'
  - id: punkty
    name: Punkty A, B, C
    text: 'Każdy można przeciągnąć po okręgu.'
```

Sprawdźmy najpierw konkretny obraz: narysuj okrąg o środku $O$ i zaznacz na nim kolejno punkty $A, B, C, D$. Przekątna $BD$ dzieli cały okrąg na dwa dopełniające się łuki: łuk $BCD$ oraz łuk $BAD$. Kąt wewnętrzny $\alpha = \angle DAB$ jest kątem wpisanym opartym na łuku $BCD$, natomiast przeciwległy kąt $\gamma = \angle BCD$ jest kątem wpisanym opartym na drugim łuku $BAD$. Oba łuki razem tworzą pełny okrąg o mierze $360^\circ$! Przełóżmy tę obserwację na ścisły dowód.

```derivation
title: 'Dowód: Suma przeciwległych kątów czworokąta wpisanego w okrąg'
intro: 'Założenie: czworokąt wypukły $ABCD$ jest wpisany w okrąg o środku $O$. Miary jego kątów wewnętrznych przy wierzchołkach $A, B, C, D$ oznaczamy odpowiednio przez $\alpha, \beta, \gamma, \delta$.'
task: '\alpha + \gamma = 180^\circ, \qquad \beta + \delta = 180^\circ'
idea: 'Kąt wpisany jest dwa razy mniejszy od kąta środkowego opartego na tym samym łuku. Przeciwległe kąty $\alpha$ i $\gamma$ opierają się na dwóch łukach, które razem dają cały okrąg – ich kąty środkowe wypełniają więc kąt pełny $360^\circ$, a same $\alpha$ i $\gamma$ dają połowę tego.'
steps:
  - eq: '\varphi_1 = 2\alpha'
    note: 'Kąt wpisany $\alpha = \angle DAB$ opiera się na łuku $BCD$ (niezawierającym punktu $A$), a $\varphi_1$ to kąt środkowy oparty na tym łuku. Jeśli łuk $BCD$ jest większy niż półokrąg, $\varphi_1$ jest kątem wklęsłym, większym od $180^\circ$.'
    op: 'Tak samo dla przeciwległego kąta $\gamma = \angle BCD$'
    why: 'Kąt $\gamma$ opiera się na drugim łuku $BAD$ – tym, którego łukowi $BCD$ brakuje do pełnego okręgu.'
  - eq: '\varphi_2 = 2\gamma'
    op: 'Dodajemy obie równości stronami'
    why: 'Łuki $BCD$ i $BAD$ razem tworzą cały okrąg, więc kąty środkowe $\varphi_1$ i $\varphi_2$ razem wypełniają kąt pełny wokół środka $O$.'
  - eq: '2\alpha + 2\gamma = \varphi_1 + \varphi_2 = 360^\circ'
    op: 'Dzielimy obie strony przez $2$'
  - eq: '\alpha + \gamma = 180^\circ'
    op: 'Drugą parę kątów wyznaczamy z sumy kątów czworokąta'
    why: 'Suma kątów wewnętrznych czworokąta wypukłego wynosi $360^\circ$ – przekątna dzieli go na dwa trójkąty po $180^\circ$.'
final: '\beta + \delta = 360^\circ - (\alpha + \gamma) = 360^\circ - 180^\circ = 180^\circ'
result: 'W każdym czworokącie wypukłym wpisanym w okrąg sumy miar przeciwległych kątów są równe i wynoszą po $180^\circ$. Stąd przydatna własność kąta zewnętrznego: kąt przyległy do kąta $\gamma$ ma miarę $180^\circ - \gamma$, czyli jest dokładnie równy kątowi wewnętrznemu $\alpha$ przy przeciwległym wierzchołku $A$.'
```

Co szczególnie cenne w dowodach geometrycznych, to twierdzenie działa **w obie strony** – jest **warunkiem koniecznym i dostatecznym**. Warunek konieczny oznacza, że w każdym czworokącie wpisanym w okrąg suma przeciwległych kątów musi wynosić $180^\circ$. Warunek dostateczny oznacza coś odwrotnego: jeśli w czworokącie wypukłym wykażesz równość $\alpha + \gamma = 180^\circ$, masz pełną gwarancję, że przez wszystkie cztery wierzchołki przechodzi jeden okrąg. (Druga para kątów daje wtedy automatycznie $360^\circ - 180^\circ = 180^\circ$.)

```callout
kind: definicja
title: Twierdzenie o czworokącie wpisanym w okrąg (warunek konieczny i dostateczny)
text: |
  Na czworokącie wypukłym $ABCD$ o kątach wewnętrznych $\alpha, \beta, \gamma, \delta$ można opisać okrąg **wtedy i tylko wtedy**, gdy sumy miar jego kątów przeciwległych wynoszą $180^\circ$:

  $$
  \alpha + \gamma = \beta + \delta = 180^\circ
  $$

  Ponadto w czworokącie wpisanym w okrąg kąty wpisane oparte na tym samym boku (np. $\angle ABD$ i $\angle ACD$, oparte na cięciwie $AD$) są równe.
```

Zobacz, jak warunek $\beta + \delta = 180^\circ$ współpracuje z **twierdzeniem cosinusów**, które w dowolnym trójkącie wiąże długości dwóch boków i kąt między nimi z długością trzeciego boku. Ponieważ $\delta = 180^\circ - \beta$, zachodzi $\cos\delta = -\cos\beta$. Poprowadzenie przekątnej $AC$ pozwala zapisać jej kwadrat na dwa sposoby – w trójkącie $\triangle ABC$ i w trójkącie $\triangle ADC$ – i wyznaczyć zarówno kąty czworokąta, jak i długość przekątnej.

```derivation
title: 'Przykład 1: Kąty i przekątna czworokąta wpisanego w okrąg'
intro: 'Czworokąt wypukły $ABCD$ o bokach $\lvert AB \rvert = 5$, $\lvert BC \rvert = 3$, $\lvert CD \rvert = 8$ oraz $\lvert DA \rvert = 5$ jest wpisany w okrąg. Wyznaczymy miary kątów $\beta = \angle ABC$ oraz $\delta = \angle ADC$, a także długość przekątnej $\lvert AC \rvert$.'
idea: 'Przekątna $AC$ jest wspólnym bokiem trójkątów $ABC$ i $ADC$, więc jej kwadrat zapisujemy dwa razy z twierdzenia cosinusów i przyrównujemy. W czworokącie wpisanym $\delta = 180^\circ - \beta$, a ze wzoru redukcyjnego $\cos(180^\circ - \beta) = -\cos\beta$ – zostaje jedna niewiadoma $\cos\beta$.'
parts:
  - label: 'Cosinus kąta $\beta$'
    task: '\cos\delta = \cos(180^\circ - \beta) = -\cos\beta'
    idea: 'Zaczynamy od twierdzenia cosinusów w trójkącie $ABC$: kąt $\beta$ leży między bokami $AB = 5$ i $BC = 3$.'
    steps:
      - eq: '\lvert AC \rvert^2 = 5^2 + 3^2 - 2 \cdot 5 \cdot 3 \cdot \cos\beta = 34 - 30\cos\beta'
        op: 'Twierdzenie cosinusów w trójkącie $ADC$, z $\cos\delta = -\cos\beta$'
        why: 'Kąt $\delta$ leży między bokami $CD = 8$ i $DA = 5$. Zastępujemy $\cos\delta$ przez $-\cos\beta$, żeby oba wzory zawierały tę samą niewiadomą.'
      - eq: '\lvert AC \rvert^2 = 8^2 + 5^2 - 2 \cdot 8 \cdot 5 \cdot (-\cos\beta) = 89 + 80\cos\beta'
        op: 'Przyrównujemy oba wyrażenia na $\lvert AC \rvert^2$'
        why: 'Oba wzory opisują kwadrat długości tej samej przekątnej $AC$.'
      - eq: '34 - 30\cos\beta = 89 + 80\cos\beta'
        op: 'Odejmujemy $89$ i dodajemy $30\cos\beta$ do obu stron'
        why: 'Wyrazy z niewiadomą $\cos\beta$ zbieramy po jednej stronie, liczby po drugiej: $34 - 89 = -55$ oraz $80\cos\beta + 30\cos\beta = 110\cos\beta$. Te same działania po obu stronach zachowują równość.'
      - eq: '-55 = 110\cos\beta'
        op: 'Dzielimy obie strony przez $110$'
    final: '\cos\beta = -\frac{55}{110} = -\frac{1}{2}'
  - label: 'a) kąty $\beta$ i $\delta$'
    task: '\beta = \angle ABC, \qquad \delta = \angle ADC'
    steps:
      - eq: '\cos\beta = -\frac{1}{2}, \qquad \beta \in (0^\circ;\, 180^\circ)'
        op: 'Odczytujemy $\beta$ i liczymy $\delta = 180^\circ - \beta$'
        why: 'Kąt czworokąta leży między $0^\circ$ a $180^\circ$, a tam każda wartość cosinusa odpowiada dokładnie jednemu kątowi. Ujemny cosinus oznacza kąt rozwarty: $\cos 60^\circ = \frac{1}{2}$, więc $\cos 120^\circ = -\frac{1}{2}$.'
    final: '\beta = 120^\circ, \qquad \delta = 180^\circ - 120^\circ = 60^\circ'
  - label: 'b) przekątna'
    task: '\lvert AC \rvert'
    steps:
      - eq: '\lvert AC \rvert^2 = 34 - 30 \cdot \left(-\frac{1}{2}\right) = 34 + 15 = 49'
        op: 'Bierzemy pierwiastek dodatni'
        why: 'Kwadrat równy $49$ mają liczby $7$ i $-7$, ale długość przekątnej jest dodatnia.'
    final: '\lvert AC \rvert = 7'
result: 'Sprawdzenie w drugim trójkącie $\triangle ADC$: po podstawieniu $\cos\beta = -\frac{1}{2}$ wyrażenie $89 + 80\cos\beta$ daje $89 - 40$, czyli $49$, skąd również $\lvert AC \rvert = 7$.'
```

## Czworokąt opisany na okręgu: warunek równości sum przeciwległych boków

Przejdźmy do drugiej sytuacji, w której okrąg znajduje się **wewnątrz** czworokąta. **Styczna do okręgu** to prosta mająca z okręgiem dokładnie jeden punkt wspólny, zwany punktem styczności. Czworokąt wypukły $ABCD$ nazywamy **opisanym na okręgu** (a okrąg **wpisanym w czworokąt**), jeśli wszystkie cztery boki czworokąta są styczne do tego samego okręgu.

Dla każdego punktu spoza okręgu możemy poprowadzić dwie styczne; fragmenty od tego punktu do punktów styczności nazywamy **odcinkami stycznych**. Zobacz w poniższej scenie, dlaczego dwa odcinki stycznych poprowadzone z jednego wierzchołka zawsze mają równe długości.

```scene
model: matematyka/kat-wpisany
title: Dwa odcinki stycznych z jednego punktu
caption: 'Punkt P to jeden wierzchołek czworokąta opisanego na okręgu o promieniu 5, a odcinki PA i PB to kawałki dwóch jego boków – od wierzchołka do punktów styczności.'
height: 440
params: { tryb: styczna, p: true }
controls:
  - { id: d, label: 'Odległość |OP|', type: slider, min: 6, max: 15, step: 0.5, value: 13 }
steps:
  - title: Wierzchołek i dwa boki
    text: 'Z punktu $P$ wychodzą dwie styczne do okręgu. W czworokącie opisanym na okręgu to dwa sąsiednie boki spotykające się w wierzchołku.'
    state: { p: true, d: 13 }
  - title: Dwa przystające trójkąty prostokątne
    text: 'Promienie poprowadzone do punktów styczności są prostopadłe do stycznych. Trójkąty $OAP$ i $OBP$ mają wspólną przeciwprostokątną $OP$ i równe przyprostokątne (promienie), więc $|PA| = |PB|$ – tutaj $\sqrt{13^2 - 5^2} = 12$.'
    focus: odcinki-stycznych
    state: { p: true, d: 13 }
  - title: Bliżej okręgu
    text: 'Dla $|OP| = 8$ odcinki są krótsze, ale nadal równe: $\sqrt{64 - 25} = \sqrt{39} \approx 6{,}24$. Przy każdym wierzchołku czworokąta powstaje taka para – w lekcji oznaczamy je $x$, $y$, $z$, $t$.'
    state: { p: true, d: 8 }
  - title: Każdy bok to suma dwóch odcinków
    text: 'Punkt styczności dzieli bok czworokąta na dwa odcinki należące do sąsiednich wierzchołków. Dlatego w obu sumach przeciwległych boków pojawia się każda z czterech długości dokładnie raz.'
    state: { p: true, d: 10 }
parts:
  - id: punkt-p
    name: Punkt P
    text: 'Wierzchołek czworokąta opisanego – punkt poza okręgiem.'
  - id: odcinki-stycznych
    name: Odcinki stycznych
    text: 'Od wierzchołka do punktów styczności; zawsze równe.'
  - id: promien
    name: Promień do punktu styczności
    text: 'Prostopadły do boku czworokąta – jest wysokością trójkąta o podstawie na tym boku i wierzchołku w środku okręgu.'
  - id: kat-prosty
    name: Kąt prosty
    text: 'Między promieniem a styczną.'
  - id: styczna
    name: Styczna
    text: 'Prosta zawierająca bok czworokąta opisanego na okręgu.'
```

Oznaczmy punkty styczności okręgu z bokami $AB$, $BC$, $CD$ i $DA$ odpowiednio literami $K, L, M, N$. Z poziomu podstawowego wiesz, że dwa odcinki stycznych poprowadzone z jednego wierzchołka do okręgu mają **równe długości**. Oznaczmy te cztery pary równych odcinków literami:
- przy wierzchołku $A$: $\lvert AK \rvert = \lvert AN \rvert = x$,
- przy wierzchołku $B$: $\lvert BK \rvert = \lvert BL \rvert = y$,
- przy wierzchołku $C$: $\lvert CL \rvert = \lvert CM \rvert = z$,
- przy wierzchołku $D$: $\lvert DM \rvert = \lvert DN \rvert = t$.

Sprawdź to na konkretnych liczbach: niech $x = 2$, $y = 5$, $z = 4$ oraz $t = 3$. Wówczas kolejne boki czworokąta mają długości:
- $\lvert AB \rvert = 2 + 5 = 7$,
- $\lvert BC \rvert = 5 + 4 = 9$,
- $\lvert CD \rvert = 4 + 3 = 7$,
- $\lvert DA \rvert = 3 + 2 = 5$.

Dodaj teraz długości par **przeciwległych** boków:
- pierwsza para: $\lvert AB \rvert + \lvert CD \rvert = 7 + 7 = 14$;
- druga para: $\lvert BC \rvert + \lvert DA \rvert = 9 + 5 = 14$.

Dlaczego obie sumy wyszły równe? Ponieważ każda z nich zbiera dokładnie po jednym odcinku z czterech par stycznych przy wierzchołkach: $x + y + z + t$! Zapiszmy ten dowód w ogólnej postaci i wyprowadźmy od razu niezwykle wygodny wzór na pole czworokąta opisanego na okręgu.

```derivation
title: 'Dowód: Warunek bokowy i wzór na pole czworokąta opisanego na okręgu'
intro: 'W czworokącie wypukłym $ABCD$ opisanym na okręgu o środku $O$ i promieniu $r$ oznaczamy długości kolejnych boków literami $a = \lvert AB \rvert$, $b = \lvert BC \rvert$, $c = \lvert CD \rvert$, $d = \lvert DA \rvert$, a długości par równych odcinków stycznych przy wierzchołkach $A, B, C, D$ odpowiednio przez $x, y, z, t$.'
idea: 'Kluczowy fakt: dwa odcinki styczne poprowadzone z jednego punktu do okręgu są równe. Dlatego każdy bok jest sumą dwóch takich odcinków, a każdy odcinek należy do dwóch sąsiednich boków. Pole liczymy, dzieląc czworokąt na cztery trójkąty o wspólnym wierzchołku $O$.'
parts:
  - label: 'a) warunek bokowy'
    task: 'a + c = b + d'
    steps:
      - eq: 'a = x + y, \qquad b = y + z, \qquad c = z + t, \qquad d = t + x'
        note: 'Punkt styczności dzieli każdy bok na dwa odcinki styczne – po jednym od każdego końca boku.'
        op: 'Dodajemy przeciwległe boki $a$ i $c$'
      - eq: 'a + c = (x + y) + (z + t) = x + y + z + t'
        op: 'Tak samo dodajemy przeciwległe boki $b$ i $d$'
        why: 'Boki $a$ i $c$ razem dotykają wszystkich czterech wierzchołków ($A, B$ oraz $C, D$), więc w ich sumie każdy z odcinków $x, y, z, t$ występuje dokładnie raz.'
      - eq: 'b + d = (y + z) + (t + x) = x + y + z + t'
        op: 'Porównujemy obie sumy'
        why: 'Kolejność dodawania nie ma znaczenia, więc obie sumy są równe tej samej liczbie $x + y + z + t$ – a dwie wielkości równe trzeciej są równe sobie.'
    final: 'a + c = b + d'
  - label: 'b) pole'
    task: 'P = p \cdot r'
    idea: 'Łączymy środek $O$ z wierzchołkami – czworokąt rozpada się na cztery trójkąty. Promień poprowadzony do punktu styczności jest prostopadły do boku, więc w każdym z tych trójkątów wysokością opuszczoną na bok czworokąta jest $r$.'
    steps:
      - eq: 'P = P_{\triangle OAB} + P_{\triangle OBC} + P_{\triangle OCD} + P_{\triangle ODA}'
        op: 'Pole każdego trójkąta zapisujemy jako $\frac{1}{2} \cdot \text{bok} \cdot r$'
      - eq: 'P = \frac{1}{2}ar + \frac{1}{2}br + \frac{1}{2}cr + \frac{1}{2}dr'
        op: 'Wyłączamy $\frac{1}{2}r$ przed nawias'
        why: 'Wszystkie cztery składniki mają wspólny czynnik $\frac{1}{2}r$ – to rozdzielność mnożenia czytana od drugiej strony.'
      - eq: 'P = \frac{a + b + c + d}{2} \cdot r'
        op: 'Oznaczamy połowę obwodu $p = \frac{a + b + c + d}{2}$ i korzystamy z a)'
        why: 'Ponieważ $a + c = b + d$, połowa obwodu $p = \frac{(a + c) + (b + d)}{2} = \frac{2(a + c)}{2}$ jest równa sumie jednej pary przeciwległych boków: $p = a + c = b + d$.'
    final: 'P = p \cdot r = (a + c) \cdot r'
result: 'W każdym czworokącie opisanym na okręgu zachodzi równość $a + c = b + d$, a jego pole wynosi $P = p \cdot r$, gdzie $p = \frac{a + b + c + d}{2} = a + c$. Pole można więc obliczyć, znając tylko promień $r$ oraz dwa przeciwległe boki $a$ i $c$.'
```

```callout
kind: definicja
title: Twierdzenie o czworokącie opisanym na okręgu (warunek konieczny i dostateczny)
text: |
  W czworokąt wypukły $ABCD$ o kolejnych bokach długości $a, b, c, d$ można wpisać okrąg **wtedy i tylko wtedy**, gdy sumy długości jego przeciwległych boków są równe:

  $$
  a + c = b + d
  $$

  Jeśli ponadto promień okręgu wpisanego wynosi $r$, a połowa obwodu $p = \frac{a + b + c + d}{2}$, to pole tego czworokąta wyraża się wzorem:

  $$
  P = p \cdot r
  $$
```

Podobnie jak w przypadku warunku kątowego, twierdzenie to działa **w obie strony**: jeśli w czworokącie wypukłym wykażesz równość $a + c = b + d$, masz gwarancję, że w ten czworokąt da się wpisać okrąg styczny do wszystkich czterech boków.

```recap
title: Przypomnij sobie pole trapezu i twierdzenie Pitagorasa przed kolejnym przykładem
prompt: Otwórz zakładkę, jeśli chcesz odświeżyć zależności używane w zadaniach z trapezami opisanymi na okręgu.
tabs:
  - label: Pole trapezu i twierdzenie Pitagorasa
    text: 'Pole trapezu o podstawach $a, c$ i wysokości $h$ wynosi $P = \frac{a + c}{2} \cdot h$, a w trójkącie prostokątnym suma kwadratów przyprostokątnych równa się kwadratowi przeciwprostokątnej (twierdzenie Pitagorasa). W trapezie opisanym na okręgu promienie do punktów styczności na obu podstawach leżą na jednej prostej, więc wysokość trapezu wynosi dokładnie tyle co średnica: $h = 2r$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/trygonometria-w-obliczeniach-geometrycznych
    linkLabel: Wróć do obliczeń geometrycznych
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'W trapezie opisanym na okręgu łączą się aż trzy zależności: warunek bokowy $a + c = b + d$, równość wysokości i średnicy $h = 2r$ oraz twierdzenie Pitagorasa dla trójkąta prostokątnego przy ramieniu trapezu.'
```

Zobacz w klasycznym przykładzie maturalnym, jak te trzy fakty błyskawicznie rozwiązują zadanie z trapezem równoramiennym opisanym na okręgu.

```derivation
title: 'Przykład 2: Trapez równoramienny opisany na okręgu'
intro: 'W trapez równoramienny $ABCD$ o podstawach $\lvert AB \rvert = 16\text{ cm}$ oraz $\lvert CD \rvert = 4\text{ cm}$ wpisano okrąg. Wyznaczymy długość ramienia, wysokość trapezu, promień $r$ okręgu wpisanego oraz pole tego trapezu.'
idea: 'W czworokąt da się wpisać okrąg, gdy sumy przeciwległych boków są równe – w trapezie: suma podstaw równa się sumie ramion. Wysokość dostaniemy z twierdzenia Pitagorasa, a promień z tego, że okrąg dotyka obu podstaw.'
parts:
  - label: 'a) ramię'
    task: 'a + c = b + b'
    idea: 'Podstawy to $a = 16\text{ cm}$ i $c = 4\text{ cm}$, a oba ramiona mają tę samą długość $b$.'
    steps:
      - eq: '16 + 4 = 2b'
        op: 'Dodajemy i dzielimy obie strony przez $2$'
    final: 'b = \frac{20}{2} = 10\text{ cm}'
  - label: 'b) wysokość'
    task: 'h'
    idea: 'Wysokości z wierzchołków $C$ i $D$ odcinają na dłuższej podstawie dwa równe odcinki (trapez jest równoramienny), razem $a - c$. Taki odcinek, wysokość i ramię tworzą trójkąt prostokątny.'
    steps:
      - eq: 'x = \frac{16 - 4}{2} = 6\text{ cm}'
        op: 'Twierdzenie Pitagorasa – ramię $b = 10\text{ cm}$ jest przeciwprostokątną'
      - eq: 'h^2 + 6^2 = 10^2'
        op: 'Odejmujemy $6^2 = 36$ od obu stron'
      - eq: 'h^2 = 100 - 36 = 64'
        op: 'Bierzemy pierwiastek dodatni'
        why: 'Wysokość to długość odcinka, więc z liczb $8$ i $-8$ bierzemy $8$.'
    final: 'h = 8\text{ cm}'
  - label: 'c) promień'
    task: 'h = 2r'
    idea: 'Okrąg wpisany jest styczny do obu równoległych podstaw. Promienie do obu punktów styczności są prostopadłe do podstaw i leżą na jednej prostej, więc odległość między podstawami – wysokość $h$ – to średnica $2r$.'
    final: 'r = \frac{8}{2} = 4\text{ cm}'
  - label: 'd) pole'
    task: 'P = \frac{a + c}{2} \cdot h'
    final: 'P = \frac{16 + 4}{2} \cdot 8 = 80\text{ cm}^2'
result: 'Kontrola wzorem $P = (a + c) \cdot r$: iloczyn $(16 + 4) \cdot 4$ daje $20 \cdot 4$, czyli $80\text{ cm}^2$. Zwróć też uwagę na piękną własność trapezu równoramiennego opisanego na okręgu: jego wysokość jest średnią geometryczną podstaw, czyli $h = \sqrt{a \cdot c}$, co tutaj daje $\sqrt{16 \cdot 4} = 8\text{ cm}$.'
```

## Które znane czworokąty da się wpisać w okrąg, a które opisać na okręgu?

Wiele zadań zamkniętych i dowodowych opiera się na błyskawicznym rozpoznaniu, czy dana figura spełnia warunek kątowy, czy warunek bokowy. Przeanalizuj dokładnie poniższe zestawienie – dla każdej figury sprawdź **powód**, a nie samo „tak” lub „nie”:

| rodzaj czworokąta | czy da się opisać okrąg (wpisany w okrąg)? | czy da się wpisać okrąg (opisany na okręgu)? |
|---|---|---|
| **kwadrat** | **ZAWSZE TAK** ($90^\circ + 90^\circ = 180^\circ$) | **ZAWSZE TAK** ($a + a = a + a$) |
| **prostokąt** ($a \neq b$) | **ZAWSZE TAK** ($90^\circ + 90^\circ = 180^\circ$) | **NIGDY** ($2a \neq 2b$) |
| **romb** ($\alpha \neq 90^\circ$) | **NIGDY** ($\alpha + \alpha \neq 180^\circ$) | **ZAWSZE TAK** ($a + a = a + a$) |
| **równoległobok** ($a \neq b$, $\alpha \neq 90^\circ$) | **NIGDY** (przeciwległe kąty są równe, a dla $\alpha \neq 90^\circ$ ich suma $2\alpha \neq 180^\circ$) | **NIGDY** ($2a \neq 2b$) |
| **trapez równoramienny** | **ZAWSZE TAK** (kąty przy jednym ramieniu dają $180^\circ$, a kąty przy podstawie są równe) | **tylko gdy** $a + c = 2b$ |
| **trapez nierównoramienny** | **NIGDY** (przeciwległe kąty nie sumują się do $180^\circ$) | **tylko gdy** $a + c = b + d$ |
| **deltoid wypukły** (dwie pary równych sąsiednich boków $a, a$ i $b, b$) | **tylko gdy** para równych przeciwległych kątów ma po $90^\circ$ | **ZAWSZE TAK** (obie sumy przeciwległych boków wynoszą $a + b$) |

```callout
kind: zapamietaj
title: Zaskakujący fakt o trapezie wpisanym w okrąg
text: |
  Jeśli w zadaniu pojawia się informacja „**trapez wpisany w okrąg**”, to bez żadnych dodatkowych danych masz gwarancję, że jest to **trapez równoramienny**! Dlaczego? W każdym trapezie dwa kąty przy tym samym ramieniu dają $180^\circ$ ($\alpha + \delta = 180^\circ$). Jeśli trapez jest wpisany w okrąg, to dodatkowo przeciwległe kąty dają $180^\circ$ ($\alpha + \gamma = 180^\circ$), skąd natychmiast $\gamma = \delta$ – kąty przy tej samej podstawie są równe, więc trapez jest równoramienny.
```

```match
title: Sklasyfikuj każdy czworokąt ze względu na okrąg opisany i wpisany
pairs:
  - left: 'Prostokąt o bokach $4\text{ cm}$ i $9\text{ cm}$'
    right: 'Tylko wpisany w okrąg (nie można w niego wpisać okręgu)'
  - left: 'Romb o boku $6\text{ cm}$ i kącie ostrym $60^\circ$'
    right: 'Tylko opisany na okręgu (nie można na nim opisać okręgu)'
  - left: 'Deltoid o bokach $3, 3, 7, 7$ i dwóch przeciwległych kątach prostych $90^\circ$'
    right: 'Zarówno wpisany w okrąg, jak i opisany na okręgu'
  - left: 'Równoległobok o bokach $5$ i $8$ oraz kącie ostrym $50^\circ$'
    right: 'Ani wpisany w okrąg, ani opisany na okręgu'
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Kąty czworokąta wpisanego w okrąg w zadanym stosunku'
prompt: 'Czworokąt wypukły $ABCD$ jest wpisany w okrąg. Miary trzech kolejnych kątów wewnętrznych tego czworokąta pozostają w stosunku $\angle A : \angle B : \angle C = 2 : 3 : 4$. Oblicz miary wszystkich czterech kątów tego czworokąta oraz wskaż, która z jego przekątnych jest średnicą opisanego okręgu.'
hint: 'Oznacz $\angle A = 2x$, $\angle B = 3x$ oraz $\angle C = 4x$. Ponieważ $A$ i $C$ są przeciwległymi wierzchołkami czworokąta wpisanego w okrąg, ich suma wynosi dokładnie $180^\circ$.'
idea: 'Stosunek $2 : 3 : 4$ znaczy, że kąty to $2$, $3$ i $4$ jednakowe „porcje” $x$: $\angle A = 2x$, $\angle B = 3x$, $\angle C = 4x$. W czworokącie wpisanym w okrąg przeciwległe kąty sumują się do $180^\circ$ – z pary $A$, $C$ wyznaczymy $x$, z pary $B$, $D$ kąt $D$.'
parts:
  - label: 'a) kąty'
    task: '\angle A + \angle C = 180^\circ'
    steps:
      - eq: '2x + 4x = 180^\circ'
        op: 'Dodajemy wyrazy podobne'
      - eq: '6x = 180^\circ'
        op: 'Dzielimy obie strony przez $6$'
      - eq: 'x = 30^\circ'
        op: 'Mnożymy $x$ przez liczby ze stosunku $2 : 3 : 4$'
      - eq: '\angle A = 60^\circ, \qquad \angle B = 90^\circ, \qquad \angle C = 120^\circ'
        op: 'Kąt $D$ wyznaczamy z warunku $\angle B + \angle D = 180^\circ$'
        why: 'Wierzchołki $B$ i $D$ to druga para przeciwległych wierzchołków czworokąta wpisanego w okrąg.'
      - eq: '\angle D = 180^\circ - 90^\circ = 90^\circ'
    final: '\angle A = 60^\circ, \quad \angle B = 90^\circ, \quad \angle C = 120^\circ, \quad \angle D = 90^\circ'
  - label: 'b) średnica'
    steps:
      - eq: '\angle ABC = 90^\circ'
        op: 'Kąt wpisany prosty opiera się na średnicy'
        why: 'Kąt wpisany to połowa kąta środkowego opartego na tym samym łuku. Kąt wpisany $90^\circ$ odpowiada kątowi środkowemu $180^\circ$, czyli półokręgowi – końce jego łuku, $A$ i $C$, są końcami średnicy. Tak samo $\angle ADC = 90^\circ$.'
    final: '\text{przekątna } AC \text{ jest średnicą okręgu}'
result: 'Sprawdzenie: $60^\circ + 90^\circ + 120^\circ + 90^\circ = 360^\circ$, a stosunek $60 : 90 : 120$ skraca się do $2 : 3 : 4$.'
```

```reveal
title: 'Zadanie 2: Trapez prostokątny opisany na okręgu'
prompt: 'W trapez prostokątny $ABCD$ (w którym $\angle DAB = \angle CDA = 90^\circ$) o podstawach $\lvert AB \rvert = 12\text{ cm}$ i $\lvert CD \rvert = 6\text{ cm}$ wpisano okrąg. Oblicz wysokość trapezu $\lvert AD \rvert$, promień $r$ okręgu wpisanego, długość pochyłego ramienia $\lvert BC \rvert$ oraz pole tego trapezu.'
hint: 'Oznacz wysokość trapezu (prostopadłe ramię) literą $h = \lvert AD \rvert$, a pochyłe ramię literą $b = \lvert BC \rvert$. Z warunku czworokąta opisanego wyraź $b$ przez $h$, a następnie ułóż twierdzenie Pitagorasa w trójkącie prostokątnym odciętym przez wysokość opuszczoną z wierzchołka $C$.'
idea: 'Warunek okręgu wpisanego (suma podstaw równa sumie ramion) wiąże pochyłe ramię $b$ z wysokością $h$. Drugie równanie daje twierdzenie Pitagorasa w trójkącie odciętym wysokością z wierzchołka $C$. Okrąg dotyka obu podstaw, więc wysokość jest jego średnicą: $h = 2r$.'
parts:
  - label: 'a) wysokość $h = \lvert AD \rvert$'
    task: '12 + 6 = h + b'
    steps:
      - eq: 'b = 18 - h'
        op: 'Twierdzenie Pitagorasa w trójkącie $EBC$'
        why: 'Wysokość $CE$ odcina prostokąt $AECD$, więc $\lvert AE \rvert = 6\text{ cm}$ i $\lvert EB \rvert = 12 - 6 = 6\text{ cm}$. W trójkącie prostokątnym $EBC$ przyprostokątne to $h$ i $6$, a przeciwprostokątna to ramię $b = 18 - h$.'
      - eq: 'h^2 + 6^2 = (18 - h)^2'
        op: 'Rozwijamy kwadrat różnicy'
        why: '$(18 - h)^2 = 18^2 - 2 \cdot 18 \cdot h + h^2 = 324 - 36h + h^2$.'
      - eq: 'h^2 + 36 = 324 - 36h + h^2'
        op: 'Odejmujemy $h^2$ od obu stron'
        why: 'Kwadraty $h^2$ stoją po obu stronach, więc się znoszą – zostaje równanie liniowe.'
      - eq: '36 = 324 - 36h'
        op: 'Przenosimy $-36h$ na lewą stronę, a $36$ na prawą'
        why: 'Przeniesienie wyrazu na drugą stronę ze zmianą znaku to skrót dodania (albo odjęcia) tej samej liczby po obu stronach.'
      - eq: '36h = 288'
        op: 'Dzielimy obie strony przez $36$'
    final: 'h = 8\text{ cm}'
  - label: 'b) promień i ramię'
    task: 'r = \frac{h}{2}, \qquad b = 18 - h'
    final: 'r = \frac{8}{2} = 4\text{ cm}, \qquad b = 18 - 8 = 10\text{ cm}'
  - label: 'c) pole'
    task: 'P = \frac{a + c}{2} \cdot h'
    final: 'P = \frac{12 + 6}{2} \cdot 8 = 72\text{ cm}^2'
result: 'Kontrola: warunek bokowy daje $12 + 6 = 8 + 10 = 18\text{ cm}$, więc połowa obwodu wynosi $p = 12 + 6 = 18\text{ cm}$, a wzór $P = p \cdot r$ daje $18 \cdot 4 = 72\text{ cm}^2$.'
```

```reveal
title: 'Zadanie 3 (dowód): Wysokości trójkąta i czworokąt wpisany w okrąg'
prompt: 'W trójkącie ostrokątnym $\triangle ABC$ poprowadzono dwie wysokości $AD$ i $BE$ (przy czym $D \in BC$ oraz $E \in AC$), które przecinają się w punkcie $H$. Udowodnij, że na czworokącie $CDHE$ można opisać okrąg, oraz wskaż średnicę tego okręgu.'
hint: 'Wyznacz miary kątów wewnętrznych czworokąta $CDHE$ przy wierzchołkach $D$ oraz $E$. Skorzystaj z warunku dostatecznego wpisywalności czworokąta w okrąg oraz z twierdzenia o kącie wpisanym prostym.'
idea: 'Warunek dostateczny: jeśli w czworokącie wypukłym jedna para przeciwległych kątów sumuje się do $180^\circ$, to można na nim opisać okrąg. Kąty przy $D$ i $E$ są proste z definicji wysokości. Kąt wpisany prosty opiera się na średnicy.'
parts:
  - label: 'a) okrąg opisany'
    steps:
      - eq: '\angle HDC = 90^\circ \qquad \text{oraz} \qquad \angle HEC = 90^\circ'
        note: 'Trójkąt jest ostrokątny, więc spodki $D$ i $E$ leżą wewnątrz boków, a $H$ wewnątrz trójkąta – czworokąt $CDHE$ jest wypukły. Z definicji wysokości $AD \perp BC$ oraz $BE \perp AC$.'
        op: 'Dodajemy kąty przy wierzchołkach $D$ i $E$'
        why: 'W czworokącie $CDHE$ (wierzchołki kolejno $C, D, H, E$) wierzchołki $D$ i $E$ leżą naprzeciw siebie.'
      - eq: '\angle HDC + \angle HEC = 90^\circ + 90^\circ = 180^\circ'
        op: 'Stosujemy warunek dostateczny wpisywalności czworokąta w okrąg'
        why: 'Czworokąt jest wypukły, a jedna para jego przeciwległych kątów sumuje się do $180^\circ$ – to wystarcza, by przez wszystkie cztery wierzchołki przechodził jeden okrąg.'
    final: '\text{na czworokącie } CDHE \text{ można opisać okrąg}'
  - label: 'b) średnica'
    steps:
      - eq: '\angle HDC = 90^\circ'
        op: 'Kąt wpisany prosty opiera się na średnicy'
        why: 'W okręgu opisanym na $CDHE$ kąt $\angle HDC$ jest kątem wpisanym opartym na cięciwie $CH$. Kąt wpisany to połowa kąta środkowego, więc kąt prosty odpowiada kątowi środkowemu $180^\circ$ – cięciwa $CH$ przechodzi przez środek okręgu.'
    final: '\text{odcinek } CH \text{ jest średnicą tego okręgu}'
result: 'Na mocy warunku sumy przeciwległych kątów na czworokącie $CDHE$ można opisać okrąg, a jego średnicą jest odcinek $CH$. Ta sama metoda pozwala od razu wykazać, że na czworokątach $AEHF$ i $BDHF$ (dla trzeciej wysokości $CF$) również można opisać okręgi.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Czworokąt wypukły $ABCD$ jest wpisany w okrąg. Wiadomo, że $\angle DAB = 74^\circ$ oraz $\angle ABC = 112^\circ$. Jakie miary mają pozostałe dwa kąty $\angle BCD$ oraz $\angle CDA$?'
    options:
      - text: '$\angle BCD = 74^\circ$ oraz $\angle CDA = 112^\circ$'
        feedback: 'Równe są przeciwległe kąty w równoległoboku, a nie w czworokącie wpisanym w okrąg! Tutaj przeciwległe kąty sumują się do $180^\circ$.'
      - text: '$\angle BCD = 68^\circ$ oraz $\angle CDA = 106^\circ$'
        feedback: 'Zamieniono pary przeciwległych wierzchołków! Naprzeciw kąta przy $A$ leży kąt przy $C$, a naprzeciw kąta przy $B$ leży kąt przy $D$.'
      - text: '$\angle BCD = 112^\circ$ oraz $\angle CDA = 74^\circ$'
        feedback: 'Sprawdź sumę $\angle DAB + \angle BCD$: $74^\circ + 112^\circ = 186^\circ \neq 180^\circ$.'
      - text: '$\angle BCD = 106^\circ$ oraz $\angle CDA = 68^\circ$'
        correct: true
    explanation: |
      W czworokącie wpisanym w okrąg sumy miar przeciwległych kątów wynoszą $180^\circ$. Naprzeciw wierzchołka $A$ leży $C$, a naprzeciw $B$ leży $D$:

      $$
      \angle BCD = 180^\circ - 74^\circ = 106^\circ
      $$

      $$
      \angle CDA = 180^\circ - 112^\circ = 68^\circ
      $$
  - question: 'Czworokąt wypukły $ABCD$ jest opisany na okręgu. Kolejne trzy boki mają długości $\lvert AB \rvert = 9\text{ cm}$, $\lvert BC \rvert = 13\text{ cm}$ oraz $\lvert CD \rvert = 11\text{ cm}$. Jaka jest długość czwartego boku $\lvert DA \rvert$?'
    options:
      - text: '$15\text{ cm}$'
        feedback: 'Dodano sąsiednie boki $13 + 11 - 9$ zamiast porównać sumy boków przeciwległych! Bok $AB$ leży naprzeciw boku $CD$.'
      - text: '$7\text{ cm}$'
        correct: true
      - text: '$11\text{ cm}$'
        feedback: 'Sprawdź sumy przeciwległych boków: $9 + 11 = 20\text{ cm}$, natomiast $13 + 11 = 24\text{ cm} \neq 20\text{ cm}$.'
      - text: '$9\text{ cm}$'
        feedback: 'Dla $\lvert DA \rvert = 9\text{ cm}$ otrzymujemy $13 + 9 = 22\text{ cm}$, podczas gdy $9 + 11 = 20\text{ cm}$.'
    explanation: |
      W czworokącie opisanym na okręgu sumy długości przeciwległych boków są równe:

      $$
      \lvert AB \rvert + \lvert CD \rvert = \lvert BC \rvert + \lvert DA \rvert
      $$

      $$
      9 + 11 = 13 + \lvert DA \rvert
      $$

      $$
      \lvert DA \rvert = 20 - 13 = 7\text{ cm}
      $$
  - question: 'W który z poniższych czworokątów ZAWSZE można wpisać okrąg (niezależnie od konkretnych długości boków i miar kątów)?'
    options:
      - text: 'W każdy prostokąt.'
        feedback: 'W prostokąt można wpisać okrąg tylko wtedy, gdy jest on kwadratem ($2a = 2b \iff a = b$).'
      - text: 'W każdy trapez równoramienny.'
        feedback: 'Na każdym trapezie równoramiennym można OPISAĆ okrąg, ale WPISAĆ okrąg można tylko wtedy, gdy suma podstaw równa się sumie ramion ($a + c = 2b$).'
      - text: 'W każdy deltoid wypukły.'
        correct: true
      - text: 'W każdy równoległobok.'
        feedback: 'W równoległoboku przeciwległe boki są równe ($a, b, a, b$), więc warunek $a + a = b + b$ wymaga $a = b$ (czyli równoległobok musi być rombem).'
    explanation: |
      Deltoid wypukły ma dwie pary równych sąsiednich boków: $a, a$ oraz $b, b$. Wobec tego obie pary przeciwległych boków składają się z jednego boku długości $a$ i jednego boku długości $b$:

      $$
      a + b = a + b
      $$

      Warunek wpisywalności okręgu jest więc spełniony dla każdego deltoidu wypukłego.
  - question: 'W czworokąt wypukły $ABCD$ wpisano okrąg o promieniu $r = 3\text{ cm}$. Dwa przeciwległe boki tego czworokąta mają długości $\lvert AB \rvert = 7\text{ cm}$ oraz $\lvert CD \rvert = 11\text{ cm}$. Jakie jest pole czworokąta $ABCD$?'
    options:
      - text: '$54\text{ cm}^2$'
        correct: true
      - text: '$27\text{ cm}^2$'
        feedback: 'Podzielono jeszcze raz przez $2$! Połowa obwodu $p$ wynosi dokładnie $\lvert AB \rvert + \lvert CD \rvert = 18\text{ cm}$, a nie $9\text{ cm}$, ponieważ obwód to $2 \cdot 18 = 36\text{ cm}$.'
      - text: '$108\text{ cm}^2$'
        feedback: 'Pomnożono cały obwód $36\text{ cm}$ przez promień $r = 3\text{ cm}$, zapominając o czynniku $\frac{1}{2}$ we wzorze $P = p \cdot r$.'
      - text: 'Nie można wyznaczyć pola bez znajomości długości boków $BC$ i $DA$.'
        feedback: 'Nie musimy znać boków $BC$ i $DA$ z osobna! Z warunku czworokąta opisanego wiemy, że ich suma $\lvert BC \rvert + \lvert DA \rvert$ jest dokładnie równa $\lvert AB \rvert + \lvert CD \rvert = 18\text{ cm}$.'
    explanation: |
      Ponieważ czworokąt $ABCD$ jest opisany na okręgu, sumy jego przeciwległych boków są równe: $\lvert BC \rvert + \lvert DA \rvert = 7 + 11 = 18\text{ cm}$. Cały obwód wynosi $36\text{ cm}$, więc połowa obwodu wynosi $p = 18\text{ cm}$. Ze wzoru $P = p \cdot r$:

      $$
      P = 18 \cdot 3 = 54\text{ cm}^2
      $$
```

## Podsumowanie

- Na czworokącie wypukłym można **opisać okrąg** wtedy i tylko wtedy, gdy sumy miar jego przeciwległych kątów wynoszą $180^\circ$ ($\alpha + \gamma = \beta + \delta = 180^\circ$).
- W czworokącie wpisanym w okrąg zachodzi $\cos\delta = -\cos\beta$. W połączeniu z twierdzeniem cosinusów pozwala to wyznaczać kąty i przekątne z samych długości boków.
- W czworokąt wypukły można **wpisać okrąg** wtedy i tylko wtedy, gdy sumy długości jego przeciwległych boków są równe ($a + c = b + d$). Wynika to z równości odcinków stycznych z każdego wierzchołka.
- Pole czworokąta opisanego na okręgu o promieniu $r$ wynosi $P = p \cdot r$, gdzie połowa obwodu $p$ równa się sumie jednej pary przeciwległych boków ($p = a + c$).
- **Zawsze wpisane** w okrąg są prostokąt i trapez równoramienny (każdy trapez wpisany w okrąg jest równoramienny). **Zawsze opisane** na okręgu są romb i deltoid wypukły, a kwadrat ma oba okręgi.
