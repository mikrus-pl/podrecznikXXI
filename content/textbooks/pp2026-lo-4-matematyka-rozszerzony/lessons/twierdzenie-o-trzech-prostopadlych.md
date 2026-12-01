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

Na płaskim placu stoi pionowy maszt. Przez plac biegnie prosty krawężnik. Najkrótsza droga od stopy masztu do krawężnika biegnie wzdłuż odcinka prostopadłego do krawężnika. Ten odcinek kończy się w punkcie $A$.

Teraz napnij linę od szczytu masztu do punktu $A$. Czy lina też jest prostopadła do krawężnika? Wygląda na to, że tak – ale lina nie leży na placu, tylko biegnie ukośnie w powietrzu. Na tej lekcji udowodnisz, że odpowiedź brzmi „tak”, i zobaczysz, do czego to się przydaje w bryłach.

```callout
kind: wskazowka
title: Na czym się opieramy
text: 'Kąt nachylenia odcinka i ściany do podstawy znasz z lekcji [Kąty w graniastosłupach i ostrosłupach](/lekcja/pp2026-lo-4-matematyka-podstawowy/katy-w-graniastoslupach-i-ostroslupach). Tam przyjmowaliśmy kilka faktów bez dowodu – teraz je uzasadnimy.'
```

## Prosta prostopadła do płaszczyzny

Maszt jest prostopadły do placu. Co to właściwie znaczy? Maszt tworzy kąt prosty z każdą prostą narysowaną na placu – zarówno z tą, która przechodzi przez jego stopę, jak i z każdą inną (wtedy mierzymy kąt między kierunkami prostych).

```callout
kind: definicja
title: Prosta prostopadła do płaszczyzny
text: |
  Prosta $l$ jest **prostopadła do płaszczyzny** $\pi$ ($l \perp \pi$), gdy jest prostopadła do każdej prostej leżącej w tej płaszczyźnie.

  Punkt $P'$, w którym prosta prostopadła do $\pi$ przechodząca przez $P$ przebija płaszczyznę, to **rzut prostokątny** punktu $P$ na $\pi$. Długość $|PP'|$ to odległość punktu $P$ od płaszczyzny.
```

Sprawdzanie „każdej prostej” byłoby niewykonalne. Na szczęście wystarczą dwie.

```callout
kind: zapamietaj
title: Kryterium prostopadłości prostej do płaszczyzny
text: 'Jeżeli prosta jest prostopadła do **dwóch przecinających się** prostych płaszczyzny, to jest prostopadła do tej płaszczyzny.'
```

Tak sprawdza się pion słupka na budowie: przykłada się ekierkę z dwóch różnych stron. Jedna ekierka nie wystarcza – słupek może być prostopadły do jednej prostej, a mimo to przechylony w drugą stronę.

## Rzut i pochyła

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
    text: 'Pionowa płaszczyzna $\sigma$ zawiera maszt $PP''$, rzut $P''A$ i pochyłą $PA$. Dla $X = A$ prosta $k$ przebija ją pod kątem prostym – to klucz do dowodu.'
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
  Niech $PP' \perp \pi$, gdzie $P' \in \pi$, i niech prosta $k$ leży w płaszczyźnie $\pi$. Dla punktu $A \in k$, $A \neq P'$:

  $$
  P'A \perp k \iff PA \perp k
  $$

  Prosta leżąca w płaszczyźnie jest prostopadła do rzutu pochyłej wtedy i tylko wtedy, gdy jest prostopadła do samej pochyłej.
```

Nazwa pochodzi od trzech par prostopadłych: $PP' \perp \pi$, $P'A \perp k$ i $PA \perp k$. Implikacja „$\Leftarrow$” to **twierdzenie odwrotne** do twierdzenia o trzech prostopadłych.

```steps
title: Dowód
steps:
  - text: 'Załóż, że $P''A \perp k$. Prosta $PP''$ jest prostopadła do płaszczyzny $\pi$, a $k$ leży w $\pi$ – więc także $PP'' \perp k$.'
  - text: 'Proste $PP''$ i $P''A$ przecinają się w punkcie $P''$ i wyznaczają płaszczyznę $\sigma$.'
  - text: 'Prosta $k$ jest prostopadła do dwóch przecinających się prostych płaszczyzny $\sigma$. Z kryterium: $k \perp \sigma$.'
  - text: 'Pochyła $PA$ leży w płaszczyźnie $\sigma$, bo $P$ i $A$ do niej należą. Prosta prostopadła do płaszczyzny jest prostopadła do każdej prostej tej płaszczyzny: $k \perp PA$.'
  - title: Twierdzenie odwrotne
    text: 'Gdy $PA \perp k$, rozumujemy tak samo: $k$ jest prostopadła do $PP''$ i do $PA$, więc do płaszczyzny $\sigma$, a stąd do leżącego w niej rzutu $P''A$.'
done: Rozumiem
```

Wracamy do masztu. Jeśli maszt ma $12\ \text{m}$, a jego stopa jest $5\ \text{m}$ od krawężnika, to lina do punktu $A$ jest prostopadła do krawężnika i ma długość $\sqrt{12^2 + 5^2} = 13\ \text{m}$ – trójkąt $PP'A$ jest prostokątny, bo $PP' \perp P'A$. To jest **odległość szczytu masztu od krawężnika**: najkrótszy odcinek od punktu do prostej w przestrzeni.

## Zastosowanie: nachylenie ściany bocznej ostrosłupa

Kąt nachylenia ściany bocznej do podstawy to kąt między dwiema półprostymi, które wychodzą z jednego punktu krawędzi podstawy i są **prostopadłe do tej krawędzi** – jedna leży w ścianie, druga w podstawie. W ostrosłupie prawidłowym czworokątnym bierzemy środek $M$ krawędzi $BC$. Odcinek $OM$ łączy środek podstawy ze środkiem boku kwadratu, więc $OM \perp BC$. Wysokość $SO$ jest prostopadła do podstawy. Z twierdzenia o trzech prostopadłych $SM \perp BC$ – a więc kąt $SMO$ jest szukanym kątem.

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
    text: 'Przesuń $M$ poza środek. Odcinek $OM$ przestaje być prostopadły do $BC$ – i $SM$ też. Kąt $SMO$ nie mierzy wtedy nachylenia ściany.'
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

```derivation
title: Przykład 1 – ostrosłup prawidłowy czworokątny
intro: 'Krawędź podstawy ostrosłupa prawidłowego czworokątnego ma długość $10$, a wysokość ostrosłupa $12$. Oblicz wysokość ściany bocznej i tangens kąta nachylenia ściany bocznej do podstawy.'
task: '|OM| = 5, \quad |SO| = 12'
idea: '$M$ – środek krawędzi $BC$. $OM \perp BC$, więc z twierdzenia o trzech prostopadłych $SM \perp BC$. Trójkąt $SOM$ jest prostokątny (kąt prosty przy $O$).'
steps:
  - eq: '|SM|^2 = |SO|^2 + |OM|^2 = 144 + 25 = 169'
    op: 'Wyciągamy pierwiastek'
  - eq: '|SM| = 13'
    op: 'Tangens kąta przy $M$ w trójkącie $SOM$'
  - eq: '\operatorname{tg} \sphericalangle SMO = \frac{|SO|}{|OM|} = \frac{12}{5}'
final: '|SM| = 13, \quad \operatorname{tg} \sphericalangle SMO = \frac{12}{5}'
result: 'Pole ściany bocznej to $\frac{1}{2} \cdot 10 \cdot 13 = 65$ – wysokość ściany jest potrzebna i tutaj.'
```

```derivation
title: Przykład 2 – przekątne w sześcianie
intro: 'W sześcianie $ABCDA''B''C''D''$ (podstawa $ABCD$, krawędzie boczne $AA''$, $BB''$, $CC''$, $DD''$) wykaż, że przekątna sześcianu $BD''$ jest prostopadła do przekątnej podstawy $AC$.'
task: 'BD'' \perp AC'
idea: 'Rzutem punktu $D''$ na płaszczyznę podstawy jest $D$, bo $DD'' \perp ABCD$. Rzutem pochyłej $BD''$ jest więc przekątna $BD$.'
steps:
  - eq: 'BD \perp AC'
    op: 'Przekątne kwadratu są prostopadłe; stosujemy twierdzenie o trzech prostopadłych'
    why: 'Prosta $AC$ leży w płaszczyźnie podstawy i jest prostopadła do rzutu $BD$ pochyłej $BD''$.'
  - eq: 'BD'' \perp AC'
final: 'BD'' \perp AC'
```

## Ćwiczenia

```reveal
title: Zadanie 1 – odległość punktu od prostej
prompt: 'Punkt $P$ leży w odległości $8$ od płaszczyzny $\pi$, a jego rzut prostokątny na $\pi$ to $P''$. Prosta $k$ leży w $\pi$, a odległość punktu $P''$ od prostej $k$ wynosi $6$. Oblicz odległość punktu $P$ od prostej $k$.'
hint: 'Niech $A$ będzie spodkiem prostopadłej z $P''$ na $k$. Co wiesz o odcinku $PA$?'
idea: 'Z twierdzenia o trzech prostopadłych $PA \perp k$, więc $|PA|$ jest odległością $P$ od $k$. Trójkąt $PP''A$ jest prostokątny z kątem prostym przy $P''$.'
steps:
  - eq: '|PA|^2 = 8^2 + 6^2 = 100'
    op: 'Wyciągamy pierwiastek'
  - eq: '|PA| = 10'
final: 'd(P, k) = 10'
```

```reveal
title: Zadanie 2 – sześcian
prompt: 'W sześcianie $ABCDA''B''C''D''$ wykaż, że przekątna sześcianu $A''C$ jest prostopadła do przekątnej podstawy $BD$.'
hint: 'Znajdź rzut odcinka $A''C$ na płaszczyznę podstawy $ABCD$.'
idea: 'Krawędź $AA''$ jest prostopadła do podstawy, więc rzutem $A''$ jest $A$, a rzutem pochyłej $A''C$ – przekątna $AC$.'
steps:
  - eq: 'AC \perp BD'
    op: 'Twierdzenie o trzech prostopadłych dla prostej $BD$ leżącej w podstawie'
  - eq: 'A''C \perp BD'
final: 'A''C \perp BD'
```

```reveal
title: Zadanie 3 – ostrosłup o danej wysokości ściany
prompt: 'W ostrosłupie prawidłowym czworokątnym krawędź podstawy ma długość $8$, a wysokość ściany bocznej $5$. Oblicz wysokość ostrosłupa i cosinus kąta nachylenia ściany bocznej do podstawy.'
hint: 'Spodek wysokości ściany bocznej to środek krawędzi podstawy. Dlaczego?'
idea: 'Ściana boczna jest trójkątem równoramiennym, więc jej wysokość $SM$ trafia w środek $M$ krawędzi. Z twierdzenia odwrotnego do twierdzenia o trzech prostopadłych $OM \perp BC$, a $|OM| = 4$. Trójkąt $SOM$ jest prostokątny.'
steps:
  - eq: '|SO|^2 = |SM|^2 - |OM|^2 = 25 - 16 = 9'
    op: 'Wyciągamy pierwiastek; cosinus kąta przy $M$'
  - eq: '|SO| = 3, \quad \cos \sphericalangle SMO = \frac{|OM|}{|SM|} = \frac{4}{5}'
final: '|SO| = 3, \quad \cos \sphericalangle SMO = \frac{4}{5}'
```

## Sprawdź się

```quiz
title: Trzy prostopadłe
questions:
  - question: 'Kiedy prosta jest prostopadła do płaszczyzny?'
    options:
      - text: 'gdy jest prostopadła do dwóch przecinających się prostych tej płaszczyzny'
        correct: true
        feedback: 'To kryterium – wynika z niego prostopadłość do każdej prostej płaszczyzny.'
      - text: 'gdy jest prostopadła do jednej prostej tej płaszczyzny'
        feedback: 'Słupek może być prostopadły do jednej prostej, a przechylony w drugą stronę.'
      - text: 'gdy jest prostopadła do dwóch równoległych prostych tej płaszczyzny'
        feedback: 'Dwie równoległe proste wyznaczają tylko jeden kierunek – to tak, jakby była jedna.'
  - question: '$PP'' \perp \pi$, prosta $k$ leży w $\pi$, $A \in k$ i $P''A \perp k$. Co z tego wynika?'
    options:
      - text: '$PA \perp k$'
        correct: true
        feedback: 'To twierdzenie o trzech prostopadłych.'
      - text: '$PA \perp \pi$'
        feedback: 'Do płaszczyzny jest prostopadła $PP''$, a nie pochyła $PA$.'
      - text: '$PA \parallel k$'
        feedback: 'Pochyła $PA$ przecina prostą $k$ w punkcie $A$.'
  - question: 'Maszt ma $9\ \text{m}$, a jego stopa jest $12\ \text{m}$ od prostego krawężnika. Jaka jest odległość szczytu masztu od krawężnika?'
    options:
      - text: '$15\ \text{m}$'
        correct: true
        feedback: '$\sqrt{9^2 + 12^2} = \sqrt{225} = 15$.'
      - text: '$21\ \text{m}$'
        feedback: 'Długości się nie dodaje – to boki trójkąta prostokątnego.'
      - text: '$12\ \text{m}$'
        feedback: 'To odległość stopy masztu, a nie szczytu.'
  - question: 'W ostrosłupie prawidłowym czworokątnym $SABCD$ punkt $O$ to środek podstawy, a $M$ – środek krawędzi $BC$. Kąt nachylenia ściany $SBC$ do podstawy to kąt:'
    options:
      - text: '$SMO$'
        correct: true
        feedback: '$OM \perp BC$ i $SM \perp BC$ – oba ramiona są prostopadłe do krawędzi.'
      - text: '$SBO$'
        feedback: 'To kąt nachylenia krawędzi bocznej $SB$ do podstawy.'
      - text: '$SMB$'
        feedback: 'Ten kąt jest prosty – leży w ścianie bocznej, a nie między ścianą a podstawą.'
  - question: 'Pochyła $PX$ nie jest prostopadła do prostej $k$ leżącej w płaszczyźnie $\pi$. Co wiesz o jej rzucie $P''X$?'
    options:
      - text: 'też nie jest prostopadły do $k$'
        correct: true
        feedback: 'Z twierdzenia odwrotnego: gdyby rzut był prostopadły, pochyła też by była.'
      - text: 'jest prostopadły do $k$'
        feedback: 'Wtedy z twierdzenia o trzech prostopadłych pochyła byłaby prostopadła do $k$.'
      - text: 'nie da się tego ustalić'
        feedback: 'Twierdzenie działa w obie strony – rzut i pochyła są prostopadłe do $k$ jednocześnie.'
```

## Podsumowanie

- Prosta jest prostopadła do płaszczyzny, gdy jest prostopadła do każdej prostej tej płaszczyzny. Wystarczy sprawdzić dwie przecinające się proste.
- Twierdzenie o trzech prostopadłych: prosta $k$ leżąca w płaszczyźnie jest prostopadła do rzutu pochyłej wtedy i tylko wtedy, gdy jest prostopadła do samej pochyłej.
- Dowód: $k$ jest prostopadła do dwóch przecinających się prostych płaszczyzny $\sigma$ (prostopadłej i rzutu albo prostopadłej i pochyłej), więc do całej $\sigma$.
- W ostrosłupie prawidłowym czworokątnym kąt nachylenia ściany bocznej do podstawy to kąt $SMO$, gdzie $M$ jest środkiem krawędzi podstawy.
- Odległość punktu $P$ od prostej $k$ w przestrzeni liczymy z trójkąta prostokątnego $PP'A$: $|PA|^2 = |PP'|^2 + |P'A|^2$.
