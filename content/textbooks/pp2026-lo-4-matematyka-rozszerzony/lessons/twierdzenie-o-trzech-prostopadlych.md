---
title: Prosta prostopadła do płaszczyzny i twierdzenie o trzech prostopadłych
requirements: ["X.1"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, kiedy prosta jest prostopadła do płaszczyzny, i sprawdzisz to za pomocą dwóch prostych tej płaszczyzny,
  - sformułujesz i uzasadnisz twierdzenie o trzech prostopadłych oraz twierdzenie do niego odwrotne,
  - wskażesz w ostrosłupie prawidłowym kąt nachylenia ściany bocznej do podstawy i uzasadnisz ten wybór,
  - zastosujesz twierdzenie do obliczania odległości i kątów w bryłach.
keywords: [prosta prostopadła do płaszczyzny, rzut prostokątny, pochyła, twierdzenie o trzech prostopadłych, kąt dwuścienny, ostrosłup prawidłowy, sześcian]
---

## Maszt i krawężnik

Na płaskim placu stoi pionowy maszt, a obok biegnie prosty krawężnik. Najkrótsza droga od stopy masztu do krawężnika prowadzi wzdłuż odcinka prostopadłego do krawężnika, który kończy się w punkcie $A$. Gdy napniesz linę od szczytu masztu do punktu $A$, czy lina również będzie prostopadła do krawężnika, mimo że biegnie ukośnie w powietrzu?

To pytanie pojawia się w architekturze, budowie dachów i masztów, grafice 3D oraz w zadaniach maturalnych ze stereometrii. Na tej lekcji poznasz **twierdzenie o trzech prostopadłych**, które daje na nie pewną, dowodową odpowiedź. Dzięki niemu bez zgadywania z płaskiego rysunku wskażesz kąty nachylenia ścian bocznych w bryłach i obliczysz najkrótsze odległości w przestrzeni.

```recap
title: Zanim zaczniesz – odśwież kąty w bryłach i trygonometrię
prompt: Twierdzenie o trzech prostopadłych porządkuje uzasadnienia dotyczące kątów w ostrosłupach i graniastosłupach oraz prowadzi wprost do obliczeń w trójkątach prostokątnych. Rozwiń potrzebną kartę.
tabs:
  - label: Kąty w graniastosłupach i ostrosłupach
    text: 'Kąt między prostą ukośną a płaszczyzną to kąt ostry między tą prostą a jej rzutem prostokątnym na daną płaszczyznę (gdy prosta jest prostopadła do płaszczyzny, kąt wynosi $90^\circ$, a gdy jest do niej równoległa lub w niej leży – $0^\circ$). Kąt dwuścienny między ścianą boczną a podstawą mierzymy między dwiema półprostymi (jedną leżącą w ścianie bocznej, drugą w podstawie) wychodzącymi z jednego punktu krawędzi podstawy i prostopadłymi do tej krawędzi. Na tej lekcji udowodnisz, dlaczego w ostrosłupie prawidłowym te dwie półproste spotykają się w środku krawędzi podstawy.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/katy-w-graniastoslupach-i-ostroslupach
    linkLabel: Otwórz lekcję o kątach w graniastosłupach i ostrosłupach
  - label: Sinus, cosinus i tangens w trójkącie prostokątnym
    text: 'Dla kąta ostrego $\alpha$ w trójkącie prostokątnym o przyprostokątnej naprzeciwległej $a$, przyprostokątnej przyległej $b$ i przeciwprostokątnej $c$ zachodzą wzory: $\sin \alpha = \frac{a}{c}$, $\cos \alpha = \frac{b}{c}$ oraz $\operatorname{tg} \alpha = \frac{a}{b}$. W zadaniach ze stereometrii najpierw wskazujesz trójkąt prostokątny zawierający wysokość bryły, a dopiero potem zapisujesz odpowiedni stosunek długości boków.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Otwórz lekcję o trygonometrii kąta ostrego
  - label: Jak pisać dowody geometryczne
    text: 'Poprawny dowód geometryczny zaczyna się od wyraźnego wypisania założeń (na przykład prostopadłości prostej do płaszczyzny lub własności podstawy bryły) i w każdym kroku podaje twierdzenie, z którego wynika kolejny wniosek. Zamiast ogólnikowego stwierdzenia, że dwa odcinki wyglądają na prostopadłe, wskazujesz dwie przecinające się proste, do których dana prosta jest prostopadła.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/jak-pisac-uzasadnienia-i-dowody
    linkLabel: Otwórz lekcję o pisaniu uzasadnień i dowodów
```

## Prosta prostopadła do płaszczyzny

Maszt jest prostopadły do placu – tworzy kąt prosty z każdą prostą narysowaną na placu, nawet jeśli nie przechodzi ona przez jego stopę. Dwie proste w przestrzeni nazywamy **prostymi skośnymi**, gdy nie leżą w jednej płaszczyźnie (nie są ani równoległe, ani się nie przecinają). Kąt między prostymi skośnymi mierzymy, przesuwając jedną z nich równolegle tak, aby przecięła drugą.

```callout
kind: definicja
title: Prosta prostopadła do płaszczyzny
text: |
  Prosta $l$ jest **prostopadła do płaszczyzny** $\pi$ ($l \perp \pi$), gdy jest prostopadła do każdej prostej leżącej w tej płaszczyźnie.

  Punkt $P'$, w którym prosta prostopadła do $\pi$ przechodząca przez $P$ przecina płaszczyznę $\pi$, to **rzut prostokątny** punktu $P$ na $\pi$ (jak cień punktu $P$ rzucony pionowo w dół pod kątem prostym do placu). Dla $P \notin \pi$ długość $|PP'|$ jest odległością punktu $P$ od płaszczyzny $\pi$ (gdy $P \in \pi$, rzutem jest $P$, a odległość wynosi $0$).
```

Sprawdzanie „każdej prostej” byłoby niewykonalne. Na szczęście wystarczą dwie.

```callout
kind: zapamietaj
title: Kryterium prostopadłości prostej do płaszczyzny
text: 'Jeżeli prosta jest prostopadła do **dwóch przecinających się** prostych płaszczyzny, to jest prostopadła do tej płaszczyzny.'
```

Tak sprawdza się pion słupka na budowie: przykłada się ekierkę w dwóch różnych, nierównoległych kierunkach. Jedna ekierka nie wystarcza – słupek może być prostopadły do jednej prostej, a mimo to przechylony w bok.

## Rzut i pochyła

Zanim zapiszemy twierdzenie, nazwijmy precyzyjnie dwa odcinki ze wstępu. **Pochyłą** nazywamy odcinek (lub prostą) łączący punkt $P$ spoza płaszczyzny $\pi$ z punktem $X \in \pi$, który nie jest prostopadły do $\pi$ – jak skośna lina ze szczytu masztu do krawężnika. **Rzutem prostokątnym pochyłej** na płaszczyznę $\pi$ jest odcinek $P'X$ leżący w $\pi$, łączący rzut $P'$ punktu $P$ z końcem $X$ pochyłej.

Gdy przesuwasz punkt $X$ wzdłuż prostej $k$ (krawężnika), dzieje się coś niezwykłego: rzut $P'X$ i pochyła $PX$ stają się prostopadłe do prostej $k$ dokładnie w tym samym momencie. Sprawdź tę zależność w interaktywnej scenie 3D.

```scene
model: matematyka/trzy-prostopadle
title: Pochyła, jej rzut i prosta k w płaszczyźnie
caption: 'Przeciągnij tło w bok, aby obrócić rysunek. Punkt X przesuniesz po prostej k uchwytem albo suwakiem. Nad rysunkiem kąty liczone z kierunków odcinków.'
height: 470
params: { tryb: prosta, obrot: 25, t: 1.5, kat: 70, etap: 0, proste: false, sigma: false }
controls:
  - { id: t, label: 'Położenie X na prostej k', type: slider, min: -3, max: 3, step: 0.25, value: 1.5 }
  - { id: obrot, label: Obrót rysunku, type: slider, min: -180, max: 180, step: 5, value: 25, unit: '°' }
steps:
  - title: Płaszczyzna, punkt i prosta
    text: 'Płaszczyzna $\pi$ to plac. Punkt $P$ to szczyt masztu, a prosta $k$ leży w $\pi$ – to krawężnik.'
    focus: prosta-k
    state: { etap: 0, t: 1.5, proste: false, sigma: false, obrot: 25 }
  - title: Prostopadła do płaszczyzny
    text: 'Maszt $PP''$ jest prostopadły do $\pi$. Wystarczy, że jest prostopadły do dwóch przecinających się prostych $l_1$ i $l_2$ płaszczyzny – wtedy jest prostopadły do każdej, także do $k$.'
    focus: proste-l
    state: { etap: 1, t: 1.5, proste: true, sigma: false, obrot: 40 }
  - title: Rzut pochyłej
    text: 'Odcinek $PX$ to **pochyła**, a $P''X$ – jej **rzut** na płaszczyznę. Teraz rzut nie jest prostopadły do $k$.'
    focus: rzut
    state: { etap: 2, t: 1.5, proste: false, sigma: false, obrot: 25 }
  - title: Rzut prostopadły do k
    text: 'Przesuwamy $X$ do punktu $A$, w którym rzut jest prostopadły do $k$. To najkrótsza droga od stopy masztu do krawężnika.'
    focus: rzut
    state: { etap: 2, t: 0, proste: false, sigma: false, obrot: 25 }
  - title: Pochyła też jest prostopadła
    text: 'Pochyła $PA$ tworzy z prostą $k$ kąt prosty – lina jest prostopadła do krawężnika. Obróć rysunek i sprawdź z innej strony.'
    focus: pochyla
    state: { etap: 3, t: 0, proste: false, sigma: false, obrot: -20 }
  - title: Obie albo żadna
    text: 'Przesuń $X$ poza $A$. Kąty przestają być proste – oba naraz. Albo oba odcinki – rzut i pochyła – są prostopadłe do $k$, albo żaden.'
    focus: katy
    state: { etap: 3, t: 1.5, proste: false, sigma: false, obrot: 25 }
  - title: Płaszczyzna σ
    text: 'Pionowa płaszczyzna $\sigma$ zawiera maszt $PP''$, rzut $P''A$ i pochyłą $PA$. Dla $X = A$ prosta $k$ przebija płaszczyznę $\sigma$ pod kątem prostym – i ta prostopadłość jest kluczem do dowodu.'
    focus: sigma
    state: { etap: 3, t: 0, proste: false, sigma: true, obrot: 60 }
parts:
  - id: plaszczyzna
    name: Płaszczyzna π
    text: 'Plac, na którym stoi maszt.'
  - id: punkt-p
    name: Punkt P
    text: 'Punkt poza płaszczyzną – szczyt masztu.'
  - id: prostopadla
    name: Prostopadła PP′
    text: 'Odcinek prostopadły do płaszczyzny. $P''$ to rzut prostokątny punktu $P$.'
  - id: proste-l
    name: Proste l₁ i l₂
    text: 'Dwie przecinające się proste płaszczyzny – wystarczą, żeby sprawdzić prostopadłość $PP''$ do $\pi$.'
  - id: prosta-k
    name: Prosta k
    text: 'Prosta leżąca w płaszczyźnie $\pi$.'
  - id: rzut
    name: Rzut P′X
    text: 'Rzut prostokątny pochyłej na płaszczyznę.'
  - id: pochyla
    name: Pochyła PX
    text: 'Odcinek łączący $P$ z punktem płaszczyzny, nieprostopadły do niej.'
  - id: katy
    name: Kąty z prostą k
    text: 'Kąt rzutu z $k$ i kąt pochyłej z $k$. Są proste jednocześnie.'
  - id: sigma
    name: Płaszczyzna σ
    text: 'Płaszczyzna wyznaczona przez $P$, $P''$ i $X$.'
```

```callout
kind: definicja
title: Twierdzenie o trzech prostopadłych
text: |
  Niech punkt $P$ leży poza płaszczyzną $\pi$ ($P \notin \pi$), niech $PP' \perp \pi$, gdzie $P' \in \pi$, i niech prosta $k$ leży w płaszczyźnie $\pi$. Dla punktu $A \in k$, $A \neq P'$:

  $$
  P'A \perp k \iff PA \perp k
  $$

  Prosta leżąca w płaszczyźnie jest prostopadła do rzutu pochyłej wtedy i tylko wtedy, gdy jest prostopadła do samej pochyłej.
```

Nazwa pochodzi od trzech par prostopadłych: $PP' \perp \pi$, $P'A \perp k$ i $PA \perp k$. Implikacja „$\Leftarrow$” to **twierdzenie odwrotne** do twierdzenia o trzech prostopadłych.

```steps
title: Dowód
steps:
  - text: 'Załóż, że $P''A \perp k$. Ponieważ prosta $PP''$ jest prostopadła do płaszczyzny $\pi$, a prosta $k$ leży w $\pi$, z definicji prostopadłości prostej do płaszczyzny wynika, że $PP'' \perp k$.'
  - text: 'Proste $PP''$ i $P''A$ przecinają się w punkcie $P''$; ponieważ $P \notin \pi$ oraz $A \neq P''$, punkty $P$, $P''$ i $A$ nie leżą na jednej prostej i wyznaczają dokładnie jedną płaszczyznę $\sigma$.'
  - text: 'Prosta $k$ jest prostopadła do dwóch przecinających się prostych $PP''$ i $P''A$ płaszczyzny $\sigma$. Z kryterium prostopadłości prostej do płaszczyzny wynika, że $k \perp \sigma$.'
  - text: 'Pochyła $PA$ leży w płaszczyźnie $\sigma$, bo punkty $P$ i $A$ do niej należą. Z definicji prostopadłości prostej do płaszczyzny zachodzi $k \perp PA$, czyli $PA \perp k$.'
  - title: Twierdzenie odwrotne
    text: 'Gdy $PA \perp k$, prosta $k$ jest prostopadła do dwóch przecinających się w punkcie $P$ prostych $PP''$ oraz $PA$ płaszczyzny $\sigma$. Z kryterium wynika $k \perp \sigma$, a ponieważ rzut $P''A$ leży w $\sigma$, otrzymujemy $P''A \perp k$.'
done: Rozumiem
```

Wracamy do masztu. Jeśli maszt ma $12\ \text{m}$, a jego stopa stoi $5\ \text{m}$ od krawężnika, to lina napięta do punktu $A$ jest prostopadła do krawężnika. Ponieważ trójkąt $PP'A$ jest prostokątny przy $P'$ ($PP' \perp P'A$), długość liny wynosi $\sqrt{12^2 + 5^2} = 13\ \text{m}$. Ta liczba to **odległość szczytu masztu od krawężnika** – najkrótszy odcinek łączący punkt $P$ z prostą $k$ w przestrzeni.

## Zastosowanie: nachylenie ściany bocznej ostrosłupa

**Kąt dwuścienny** to kąt między dwiema półpłaszczyznami wychodzącymi ze wspólnej krawędzi – jak kąt rozwarcia otwartej książki. Kąt nachylenia ściany bocznej do podstawy mierzymy między dwiema półprostymi wychodzącymi z jednego punktu krawędzi podstawy i **prostopadłymi do tej krawędzi** (jedna leży w ścianie bocznej, druga w podstawie).

Sprawdźmy to w ostrosłupie prawidłowym czworokątnym. Wysokość $SO$ jest prostopadła do podstawy i spada na środek $O$ kwadratu $ABCD$, a punkt $M$ to środek krawędzi $BC$. Ponieważ trójkąt $OBC$ jest równoramienny ($|OB| = |OC|$), odcinek $OM$ jest prostopadły do $BC$. Z twierdzenia o trzech prostopadłych wynika wtedy $SM \perp BC$, więc kąt $SMO$ jest szukanym kątem nachylenia ściany bocznej do podstawy.

```scene
model: matematyka/trzy-prostopadle
title: Kąt nachylenia ściany bocznej
caption: 'Ostrosłup prawidłowy czworokątny o krawędzi podstawy 6 i wysokości 4. Punkt M przesuniesz po krawędzi BC. Przeciągnij tło w bok, aby obrócić bryłę.'
height: 470
params: { tryb: ostroslup, a: 6, h: 4, t: 0, obrot: 35 }
controls:
  - { id: t, label: 'Położenie M na krawędzi BC', type: slider, min: -2.5, max: 2.5, step: 0.25, value: 0 }
  - { id: obrot, label: Obrót bryły, type: slider, min: -180, max: 180, step: 5, value: 35, unit: '°' }
steps:
  - title: Rzut w podstawie
    text: '$M$ to środek krawędzi $BC$. Odcinek $OM$ leży w podstawie i jest prostopadły do $BC$.'
    focus: odcinek-om
    state: { t: 0, obrot: 35 }
  - title: Wysokość bryły
    text: 'Wysokość $SO$ jest prostopadła do podstawy. $SM$ to pochyła, a $OM$ – jej rzut na podstawę.'
    focus: wysokosc
    state: { t: 0, obrot: 10 }
  - title: Trzy prostopadłe
    text: 'Skoro rzut $OM \perp BC$, to pochyła $SM \perp BC$. $SM$ jest wysokością ściany bocznej, a kąt $SMO$ – kątem nachylenia ściany do podstawy: $\operatorname{tg} \sphericalangle SMO = \frac{4}{3}$, czyli ok. $53{,}1^\circ$.'
    focus: kat-sciany
    state: { t: 0, obrot: 55 }
  - title: Poza środkiem krawędzi
    text: 'Przesuń $M$ poza środek. Odcinek $OM$ przestaje być prostopadły do $BC$, a z twierdzenia odwrotnego do twierdzenia o trzech prostopadłych odcinek $SM$ również nie jest już prostopadły do $BC$. Kąt $SMO$ nie mierzy wtedy nachylenia ściany.'
    focus: katy
    state: { t: 1.5, obrot: 35 }
parts:
  - id: podstawa
    name: Podstawa ABCD
    text: 'Kwadrat – płaszczyzna, na którą rzutujemy.'
  - id: wysokosc
    name: Wysokość SO
    text: 'Prostopadła do podstawy; $O$ to środek kwadratu.'
  - id: krawedz
    name: Krawędź BC
    text: 'Prosta leżąca w płaszczyźnie podstawy – odpowiednik prostej $k$.'
  - id: odcinek-om
    name: Odcinek OM
    text: 'Rzut odcinka $SM$ na podstawę.'
  - id: wysokosc-sciany
    name: Odcinek SM
    text: 'Pochyła. Dla środka krawędzi to wysokość ściany bocznej.'
  - id: katy
    name: Kąty z krawędzią BC
    text: 'Kąty, jakie $OM$ i $SM$ tworzą z krawędzią $BC$ – proste jednocześnie.'
  - id: kat-sciany
    name: Kąt SMO
    text: 'Kąt nachylenia ściany bocznej do podstawy.'
```

```recap
title: 'Przypomnienie przed obliczeniami: kwadrat i trójkąt równoboczny w podstawie'
prompt: W zadaniach o ostrosłupach i sześcianach rzutem wysokości na podstawę jest środek figury podstawy, a długości odcinków w podstawie wyznaczasz ze znanych własności kwadratu i trójkąta równobocznego. Rozwiń potrzebną kartę.
tabs:
  - label: 'Kwadrat: przekątna i odległość środka od boku'
    text: 'W kwadracie o boku długości $a$ przekątne mają długość $d = a\sqrt{2}$, są do siebie prostopadłe i dzielą się na połowy w środku symetrii $O$. Odległość środka kwadratu $O$ od dowolnego boku (długość odcinka $OM$, gdzie $M$ jest środkiem boku) wynosi $\frac{a}{2}$, a odległość środka $O$ od wierzchołka wynosi $\frac{a\sqrt{2}}{2}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/katy-i-przekatne-czworokatow
    linkLabel: Otwórz lekcję o kątach i przekątnych czworokątów
  - label: Trójkąt równoboczny w podstawie bryły
    text: 'W trójkącie równobocznym o boku długości $a$ każda wysokość ma długość $h = \frac{a\sqrt{3}}{2}$ i pokrywa się ze środkową oraz symetralną boku. Środek $O$ podstawy (punkt przecięcia wysokości) dzieli każdą wysokość w stosunku $2 : 1$ licząc od wierzchołka – odległość środka $O$ od boku wynosi $\frac{1}{3}h = \frac{a\sqrt{3}}{6}$, a odległość środka $O$ od wierzchołka wynosi $\frac{2}{3}h = \frac{a\sqrt{3}}{3}$.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/katy-w-graniastoslupach-i-ostroslupach
    linkLabel: Otwórz lekcję o kątach w graniastosłupach i ostrosłupach
```

```derivation
title: Przykład 1 – ostrosłup prawidłowy czworokątny
intro: 'Krawędź podstawy ostrosłupa prawidłowego czworokątnego ma długość $10$, a wysokość ostrosłupa $12$. Oblicz wysokość ściany bocznej i tangens kąta nachylenia ściany bocznej do podstawy.'
task: 'a = 10, \quad |SO| = 12'
idea: '$M$ – środek krawędzi $BC$. Ponieważ $OM \perp BC$, z twierdzenia o trzech prostopadłych wynika $SM \perp BC$ ($SM$ jest wysokością ściany bocznej). Trójkąt $SOM$ jest prostokątny przy wierzchołku $O$.'
steps:
  - eq: '|OM| = \frac{a}{2} = \frac{10}{2} = 5'
    op: 'Stosujemy twierdzenie Pitagorasa w trójkącie $SOM$'
    why: 'Odległość środka kwadratu $O$ od boku $BC$ wynosi połowę długości boku kwadratu. Ponieważ $SO \perp (ABCD)$, mamy $SO \perp OM$.'
  - eq: '|SM|^2 = |SO|^2 + |OM|^2 = 12^2 + 5^2 = 144 + 25 = 169'
    op: 'Wyciągamy pierwiastek ($|SM| > 0$)'
  - eq: '|SM| = 13'
    op: 'Obliczamy tangens kąta nachylenia przy wierzchołku $M$'
  - eq: '\operatorname{tg} \sphericalangle SMO = \frac{|SO|}{|OM|} = \frac{12}{5}'
final: '|SM| = 13, \quad \operatorname{tg} \sphericalangle SMO = \frac{12}{5}'
result: 'Pole jednej ściany bocznej wynosi $\frac{1}{2} \cdot 10 \cdot 13 = 65$, więc obliczona wysokość $SM$ jest potrzebna także przy obliczaniu pola powierzchni bocznej ostrosłupa.'
```

```derivation
title: Przykład 2 – przekątne w sześcianie
intro: 'W sześcianie $ABCDA''B''C''D''$ (podstawa $ABCD$, krawędzie boczne $AA''$, $BB''$, $CC''$, $DD''$) wykaż, że przekątna sześcianu $BD''$ jest prostopadła do przekątnej podstawy $AC$.'
task: 'BD'' \perp AC'
idea: 'Krawędź $DD''$ jest prostopadła do płaszczyzny podstawy $ABCD$, więc rzutem prostokątnym punktu $D''$ jest $D$, a rzutem pochyłej $BD''$ jest przekątna podstawy $BD$.'
steps:
  - eq: 'DD'' \perp (ABCD), \quad \text{rzutem } BD'' \text{ na } (ABCD) \text{ jest } BD'
    op: 'Korzystamy z własności przekątnych kwadratu $ABCD$'
  - eq: 'BD \perp AC'
    op: 'Stosujemy twierdzenie o trzech prostopadłych dla prostej $AC \subset (ABCD)$'
    why: 'Prosta $AC$ leży w płaszczyźnie podstawy $ABCD$ i jest prostopadła do rzutu $BD$ pochyłej $BD''$ (przy czym $B \neq D$).'
  - eq: 'BD'' \perp AC'
final: 'BD'' \perp AC'
```

## Ćwiczenia

```recap
title: 'Przypomnienie przed ćwiczeniami: twierdzenie odwrotne i trójkąty prostokątne'
prompt: 'W zadaniach na dowodzenie i obliczenia w bryłach często przechodzisz od prostopadłości pochyłej do prostopadłości jej rzutu oraz korzystasz z twierdzenia Pitagorasa. Rozwiń kartę, jeśli chcesz to przypomnieć.'
tabs:
  - label: Kąty i rzuty w ostrosłupach i sześcianach
    text: 'W sześcianie każda krawędź boczna jest prostopadła do płaszczyzny podstawy, więc rzutem przekątnej bryły na podstawę jest przekątna kwadratu podstawy. W ostrosłupie prawidłowym czworokątnym ściana boczna jest trójkątem równoramiennym – jej wysokość $SM$ spada na środek $M$ krawędzi podstawy.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/katy-w-graniastoslupach-i-ostroslupach
    linkLabel: Otwórz lekcję o kątach w graniastosłupach i ostrosłupach
  - label: Twierdzenie odwrotne i cosinus kąta ostrego
    text: 'Jeśli w ostrosłupie prawidłowym znasz wysokość ściany bocznej $SM \perp BC$ oraz wysokość bryły $SO \perp (ABCD)$, to z twierdzenia odwrotnego do twierdzenia o trzech prostopadłych wynika $OM \perp BC$. Wtedy w trójkącie prostokątnym $SOM$ zachodzi $\cos \sphericalangle SMO = \frac{|OM|}{|SM|}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Otwórz lekcję o trygonometrii kąta ostrego
```

```reveal
title: Zadanie 1 – odległość punktu od prostej
prompt: 'Punkt $P$ leży w odległości $8$ od płaszczyzny $\pi$, a jego rzut prostokątny na $\pi$ to $P''$. Prosta $k$ leży w $\pi$, a odległość punktu $P''$ od prostej $k$ wynosi $6$. Oblicz odległość punktu $P$ od prostej $k$.'
hint: 'Niech $A$ będzie spodkiem prostopadłej z $P''$ na $k$ (czyli punktem przecięcia prostopadłej z prostą $k$). Co wiesz o odcinku $PA$?'
idea: 'Z twierdzenia o trzech prostopadłych $PA \perp k$, więc długość $|PA|$ jest odległością punktu $P$ od prostej $k$. Trójkąt $PP''A$ jest prostokątny z kątem prostym przy $P''$.'
steps:
  - eq: 'P''A \perp k \implies PA \perp k'
    op: 'Stosujemy twierdzenie Pitagorasa w trójkącie prostokątnym $PP''A$'
    why: 'Ponieważ $PP'' \perp \pi$, $k \subset \pi$ oraz $P''A \perp k$ (z $|P''A| = 6 > 0$, więc $A \neq P''$), z twierdzenia o trzech prostopadłych mamy $PA \perp k$. Ponadto $PP'' \perp P''A$, bo $P''A$ leży w $\pi$.'
  - eq: '|PA|^2 = |PP''|^2 + |P''A|^2 = 8^2 + 6^2 = 64 + 36 = 100'
    op: 'Wyciągamy pierwiastek ($|PA| > 0$)'
  - eq: '|PA| = 10'
final: 'd(P, k) = 10'
```

```reveal
title: Zadanie 2 – sześcian
prompt: 'W sześcianie $ABCDA''B''C''D''$ (podstawa $ABCD$, krawędzie boczne $AA''$, $BB''$, $CC''$, $DD''$) wykaż, że przekątna sześcianu $A''C$ jest prostopadła do przekątnej podstawy $BD$.'
hint: 'Znajdź rzut odcinka $A''C$ na płaszczyznę podstawy $ABCD$.'
idea: 'Krawędź $AA''$ jest prostopadła do podstawy $ABCD$, więc rzutem punktu $A''$ jest $A$, a rzutem pochyłej $A''C$ na podstawę jest przekątna $AC$.'
steps:
  - eq: 'AA'' \perp (ABCD), \quad \text{rzutem } A''C \text{ na } (ABCD) \text{ jest } AC'
    op: 'Przekątne kwadratu $ABCD$ są prostopadłe'
  - eq: 'AC \perp BD'
    op: 'Stosujemy twierdzenie o trzech prostopadłych dla prostej $BD \subset (ABCD)$'
    why: 'Prosta $BD$ leży w płaszczyźnie podstawy $ABCD$ i jest prostopadła do rzutu $AC$ pochyłej $A''C$ ($A \neq C$).'
  - eq: 'A''C \perp BD'
final: 'A''C \perp BD'
```

```reveal
title: Zadanie 3 – ostrosłup o danej wysokości ściany
prompt: 'W ostrosłupie prawidłowym czworokątnym krawędź podstawy ma długość $8$, a wysokość ściany bocznej $5$. Oblicz wysokość ostrosłupa i cosinus kąta nachylenia ściany bocznej do podstawy.'
hint: 'Spodek wysokości ściany bocznej to środek krawędzi podstawy. Dlaczego?'
idea: 'Ściana boczna $SBC$ jest trójkątem równoramiennym ($|SB| = |SC|$), więc jej wysokość $SM$ trafia w środek $M$ krawędzi $BC$. Z twierdzenia odwrotnego do twierdzenia o trzech prostopadłych mamy $OM \perp BC$.'
steps:
  - eq: 'SM \perp BC \implies OM \perp BC, \qquad |OM| = \frac{8}{2} = 4'
    op: 'Stosujemy twierdzenie Pitagorasa w trójkącie prostokątnym $SOM$'
    why: 'Wysokość $SO$ jest prostopadła do podstawy $ABCD$, a pochyła $SM$ jest prostopadła do $BC \subset (ABCD)$, więc z twierdzenia odwrotnego rzut $OM$ spełnia $OM \perp BC$. Odległość środka kwadratu $O$ od boku $BC$ to połowa boku.'
  - eq: '|SO|^2 = |SM|^2 - |OM|^2 = 5^2 - 4^2 = 25 - 16 = 9'
    op: 'Wyciągamy pierwiastek ($|SO| > 0$)'
  - eq: '|SO| = 3'
    op: 'Obliczamy cosinus kąta nachylenia $\sphericalangle SMO$ w trójkącie $SOM$'
  - eq: '\cos \sphericalangle SMO = \frac{|OM|}{|SM|} = \frac{4}{5}'
final: '|SO| = 3, \quad \cos \sphericalangle SMO = \frac{4}{5}'
```

## Sprawdź się

```quiz
title: Trzy prostopadłe
questions:
  - question: 'Kiedy prosta jest prostopadła do płaszczyzny?'
    options:
      - text: 'gdy jest prostopadła do jednej prostej tej płaszczyzny'
        feedback: 'Prostopadłość do jednej prostej nie wystarcza – słupek może być wtedy przechylony w bok.'
      - text: 'gdy jest prostopadła do dwóch równoległych prostych tej płaszczyzny'
        feedback: 'Dwie równoległe proste wyznaczają tylko jeden kierunek – to za mało, aby ustalić prostopadłość do całej płaszczyzny.'
      - text: 'gdy jest prostopadła do dwóch przecinających się prostych tej płaszczyzny'
        correct: true
        feedback: 'To kryterium prostopadłości prostej do płaszczyzny – wynika z niego prostopadłość do każdej prostej tej płaszczyzny.'
  - question: 'Punkt $P$ leży poza płaszczyzną $\pi$, $PP'' \perp \pi$ ($P'' \in \pi$), prosta $k$ leży w $\pi$, $A \in k$, $A \neq P''$ i $P''A \perp k$. Co z tego wynika?'
    options:
      - text: '$PA \perp \pi$'
        feedback: 'Do płaszczyzny $\pi$ jest prostopadły odcinek $PP''$, a nie pochyła $PA$.'
      - text: '$PA \perp k$'
        correct: true
        feedback: 'Tak – to wprost teza twierdzenia o trzech prostopadłych.'
      - text: '$PA \parallel k$'
        feedback: 'Pochyła $PA$ ma z prostą $k$ wspólny punkt $A$, więc nie może być do niej równoległa.'
  - question: 'Maszt ma $9\ \text{m}$, a jego stopa znajduje się $12\ \text{m}$ od prostego krawężnika. Jaka jest odległość szczytu masztu od krawężnika?'
    options:
      - text: '$21\ \text{m}$'
        feedback: 'Długości odcinków nie sumujemy – maszt, odległość jego stopy od krawężnika i odcinek do szczytu tworzą trójkąt prostokątny.'
      - text: '$15\ \text{m}$'
        correct: true
        feedback: 'Z twierdzenia o trzech prostopadłych i twierdzenia Pitagorasa: $\sqrt{9^2 + 12^2} = \sqrt{81 + 144} = \sqrt{225} = 15\ \text{m}$.'
      - text: '$12\ \text{m}$'
        feedback: '$12\ \text{m}$ to odległość stopy masztu od krawężnika, a nie jego szczytu (przeciwprostokątna jest dłuższa od przyprostokątnych).'
  - question: 'W ostrosłupie prawidłowym czworokątnym $SABCD$ punkt $O$ to środek podstawy, a $M$ – środek krawędzi $BC$. Kąt nachylenia ściany $SBC$ do podstawy to kąt:'
    options:
      - text: '$SBO$'
        feedback: 'Kąt $SBO$ jest kątem nachylenia krawędzi bocznej $SB$ do podstawy, a nie ściany bocznej.'
      - text: '$SMB$'
        feedback: 'Kąt $SMB$ jest kątem prostym leżącym w ścianie bocznej $SBC$, a nie między ścianą a podstawą.'
      - text: '$SMO$'
        correct: true
        feedback: 'Zarówno $OM \perp BC$ (w podstawie), jak i $SM \perp BC$ (w ścianie bocznej), więc $\sphericalangle SMO$ jest szukanym kątem dwuściennym.'
  - question: 'Punkt $P$ leży poza płaszczyzną $\pi$, jego rzut na $\pi$ to $P''$, a punkt $X \neq P''$ leży na prostej $k \subset \pi$. Pochyła $PX$ nie jest prostopadła do prostej $k$. Co wiesz o jej rzucie $P''X$?'
    options:
      - text: 'też nie jest prostopadły do $k$'
        correct: true
        feedback: 'Gdyby rzut $P''X$ był prostopadły do $k$, to z twierdzenia o trzech prostopadłych pochyła $PX$ również musiałaby być prostopadła do $k$.'
      - text: 'jest prostopadły do $k$'
        feedback: 'Wtedy z twierdzenia o trzech prostopadłych pochyła $PX$ byłaby prostopadła do prostej $k$ – wbrew założeniu.'
      - text: 'nie da się tego ustalić'
        feedback: 'Twierdzenie o trzech prostopadłych działa w obie strony: rzut i pochyła są prostopadłe do $k$ jednocześnie.'
```

## Podsumowanie

- Prosta jest prostopadła do płaszczyzny, gdy jest prostopadła do każdej prostej tej płaszczyzny. Aby to sprawdzić, wystarczy wykazać prostopadłość do dwóch przecinających się prostych tej płaszczyzny.
- Twierdzenie o trzech prostopadłych: dla punktu $P \notin \pi$ (o rzucie $P'$) i prostej $k \subset \pi$ ($A \in k$, $A \neq P'$) zachodzi równoważność $P'A \perp k \iff PA \perp k$.
- Dowód: prosta $k$ jest prostopadła do dwóch przecinających się prostych płaszczyzny $\sigma$ (prostej $PP'$ i rzutu $P'A$ albo prostej $PP'$ i pochyłej $PA$), więc z kryterium wynika $k \perp \sigma$.
- W ostrosłupie prawidłowym czworokątnym kąt nachylenia ściany bocznej $SBC$ do podstawy to kąt $SMO$, gdzie $O$ to środek podstawy, a $M$ to środek krawędzi $BC$.
- Odległość punktu $P \notin \pi$ od prostej $k \subset \pi$ liczymy z trójkąta prostokątnego $PP'A$ (gdzie $P'$ jest rzutem $P$ na $\pi$, a $P'A \perp k$): $|PA|^2 = |PP'|^2 + |P'A|^2$.
