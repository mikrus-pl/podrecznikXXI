---
title: "Powtórka: światło"
requirements: ["2.4", "2.5", "2.6", "2.7", "2.p1.4"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz wszystkie zasady optyki geometrycznej z rozdziału o świetle,'
  - 'porównasz odbicie zwierciadlane i rozproszone oraz obraz w lustrze z obrazem w camerze obscurze,'
  - 'przećwiczysz zadania z normalną, cieniem, lustrem i załamaniem światła przed sprawdzianem.'
keywords: [powtórka, światło, cień, półcień, prawo odbicia, normalna, lustro, camera obscura, załamanie światła]
---

## Cały rozdział w sześciu krokach

W siedmiu lekcjach przeszliśmy drogę od prostego pytania „dlaczego nic nie widać w ciemnym pokoju?” aż po zagadkę złamanej łyżeczki w szklance. Wszystkie te zjawiska łączą się w jedną, bardzo logiczną opowieść o tym, jak biegnie światło.

```steps
title: Sześć filarów rozdziału o świetle
steps:
  - icon: 👁️
    title: 1. Widzenie i bieg prostoliniowy
    text: Oko jest odbiornikiem – widzimy przedmiot dopiero wtedy, gdy światło dotrze od niego do oka (ze **źródła światła** albo odbite od **ciała oświetlonego**). W jednorodnym ośrodku światło biegnie po liniach prostych, co na schematach pokazujemy umowną strzałką – **promieniem świetlnym**.
  - icon: 🌗
    title: 2. Cień i półcień
    text: Nieprzezroczysta przeszkoda blokuje proste promienie. Punktowe źródło daje ostry **cień całkowity** (zero światła); źródło rozciągłe albo kilka lamp tworzy wokół niego **półcień** (światło tylko z części źródła). Tak samo powstają zaćmienia Słońca i Księżyca!
  - icon: 📐
    title: 3. Prawo odbicia i normalna
    text: Kąt padania $\alpha$ i kąt odbicia $\beta$ mierzymy **ZAWSZE od normalnej** (prostej prostopadłej do powierzchni), nigdy od samego lustra! Zawsze $\beta = \alpha$, a promień padający, normalna i odbity leżą w jednej płaszczyźnie.
  - icon: 📄
    title: 4. Gładkie kontra chropowate
    text: Na gładkim lustrze normalne są równoległe (**odbicie zwierciadlane** – powstaje wyraźny obraz). Na chropowatej kartce normalne mikrościanek patrzą we wszystkie strony (**odbicie rozproszone** – kartkę widać z każdego kąta). W obu przypadkach w każdym punkcie działa prawo odbicia!
  - icon: 🪞
    title: 5. Lustro kontra camera obscura
    text: Zwierciadło płaskie tworzy obraz **pozorny, prosty, tej samej wielkości** (z przedłużeń promieni za lustrem, w tej samej odległości $d$). Camera obscura tworzy na matówce obraz **rzeczywisty i odwrócony** (bo promienie naprawdę padają na ekran, krzyżując się w małym otworku).
  - icon: 🥄
    title: 6. Załamanie światła
    text: Na granicy dwóch ośrodków (np. powietrza i wody) światło zmienia prędkość, więc ukośny promień skręca! **Wolniej = ku normalnej** ($\beta < \alpha$), **szybciej = od normalnej** ($\beta > \alpha$), a przy padaniu prostopadłym ($\alpha = 0^\circ$) nie skręca.
done: Cały rozdział w głowie!
```

Przypomnij sobie w obrazie ostatni filar – załamanie światła i jego skutki.

```scene
model: fizyka/zalamanie-swiatla
title: Przypomnij sobie w obrazie – załamanie światła
caption: 'Przejdź kroki, a potem samodzielnie wybieraj ośrodki i kąt. Zanim spojrzysz na rysunek, przewidź: ku normalnej czy od normalnej?'
height: 460
params: { tryb: promien, katy: false }
controls:
  - id: tryb
    label: Widok
    type: choice
    options: [{ value: promien, label: promień na granicy }, { value: moneta, label: moneta w kubku }]
  - id: para
    label: Skąd dokąd biegnie światło?
    type: choice
    options: [{ value: powietrze-woda, label: powietrze → woda }, { value: woda-powietrze, label: woda → powietrze }, { value: powietrze-szklo, label: powietrze → szkło }]
  - { id: alfa, label: Kąt padania α, type: slider, min: 0, max: 80, step: 1, value: 50, unit: "°" }
  - { id: woda, label: Poziom wody w kubku, type: slider, min: 0, max: 100, step: 5, value: 100, unit: "%" }
steps:
  - title: Kąty od normalnej
    text: 'Jak przy odbiciu: kąt padania α i kąt załamania β mierzymy od **normalnej** (przerywana pionowa linia), nigdy od powierzchni.'
    state: { tryb: promien, para: powietrze-szklo, alfa: 50, prosto: false }
  - title: Wolniej – ku normalnej
    text: 'Z powietrza do szkła (albo wody) światło **zwalnia**. Promień skręca ku normalnej, β < α. Szara przerywana linia pokazuje, gdzie biegłby bez załamania.'
    state: { tryb: promien, para: powietrze-szklo, alfa: 50, prosto: true }
  - title: Szybciej – od normalnej
    text: 'Z wody do powietrza światło **przyspiesza**. Promień skręca od normalnej, β > α.'
    state: { tryb: promien, para: woda-powietrze, alfa: 30, prosto: true }
  - title: Prostopadle – bez skrętu
    text: 'Przy α = 0° światło zmienia prędkość, ale **nie zmienia kierunku**.'
    state: { tryb: promien, para: powietrze-woda, alfa: 0, prosto: true }
  - title: Moneta w kubku
    text: 'Sztuczka z lekcji o załamaniu: promień od monety wychodzi z wody, skręca od normalnej i omija krawędź kubka. Przerywane przedłużenie pokazuje, gdzie mózg „widzi” monetę – wyżej niż naprawdę.'
    state: { tryb: moneta, woda: 100, pozorny: true }
parts:
  - id: normalna
    name: Normalna
    text: Prosta prostopadła do granicy ośrodków w punkcie padania. Od niej mierzymy kąty.
  - id: padajacy
    name: Promień padający
    text: Promień, który dobiega do granicy ośrodków.
  - id: zalamany
    name: Promień załamany
    text: Promień w drugim ośrodku – biegnie prosto, ale w nowym kierunku.
  - id: kat-zalamania
    name: Kąt załamania β
    text: Mniejszy od α, gdy światło zwalnia; większy, gdy przyspiesza.
```

```callout
kind: wskazowka
title: A czym światło jest „w środku”?
text: 'Jeśli po tej powtórce zastanawiasz się, czym właściwie jest samo światło, które odbija się od lustra i zwalnia w wodzie – po sprawdzianie czeka na Ciebie dodatkowy rozdział 5 („Pole, fala, foton”). Poznasz tam głębszą naturę światła jako fali elektromagnetycznej i fotonów!'
```

## Szybkie porównanie: lustro płaskie kontra camera obscura

To zestawienie bardzo często ratuje punkty na sprawdzianie – zwróć uwagę na słowo **pozorny** i słowo **rzeczywisty**!

| Pytanie | Lustro płaskie | Camera obscura |
| --- | --- | --- |
| Jakie zjawisko wykorzystuje? | Odbicie światła | Prostoliniowe rozchodzenie się światła |
| Rzeczywisty czy pozorny? | **Pozorny** (przedłużenia promieni za lustrem) | **Rzeczywisty** (promienie naprawdę trafiają na matówkę) |
| Czy złapiesz obraz na ekranie? | Nie | Tak |
| Prosty czy odwrócony? | Prosty (symetryczny przód–tył) | Odwrócony (do góry nogami i lewo–prawo) |
| Wielkość obrazu | Zawsze równa wielkości przedmiotu | Zależy od odległości przedmiotu i długości pudełka |

## Dopasuj pojęcia i przećwicz fiszki

```match
title: Połącz zjawisko lub pojęcie z właściwym opisem
pairs:
  - { left: 'Księżyc na nocnym niebie', right: 'ciało oświetlone (odbija światło Słońca)' }
  - { left: 'półcień', right: 'obszar oświetlony tylko przez część dużego źródła lub jedną z dwóch lamp' }
  - { left: 'normalna', right: 'prosta prostopadła do powierzchni w punkcie padania promienia' }
  - { left: 'odbicie rozproszone', right: 'promienie odbijają się od nierówności we wszystkie strony, wciąż spełniając α = β' }
  - { left: 'obraz pozorny', right: 'powstaje na przecięciu przedłużeń promieni – nie da się go wyświetlić na ekranie' }
  - { left: 'obraz w camerze obscurze', right: 'rzeczywisty i odwrócony, im mniejszy otworek, tym ostrzejszy lecz ciemniejszy' }
  - { left: 'przejście światła z wody do powietrza', right: 'światło przyspiesza i skręca od normalnej (β > α)' }
```

```flashcards
title: Fiszki powtórkowe – optyka geometryczna
cards:
  - { front: 'Dlaczego widzimy książkę na biurku?', back: 'Ponieważ światło ze źródła odbija się od książki i dociera do naszego oka (oko jest odbiornikiem).' }
  - { front: 'Kiedy powstaje tylko ostry cień, a kiedy także półcień?', back: 'Ostry cień – źródło punktowe; cień z półcieniem – źródło rozciągłe albo kilka źródeł.' }
  - { front: 'Promień tworzy z lustrem kąt 25°. Jaki jest kąt padania α?', back: 'α = 90° − 25° = 65°, bo kąt padania mierzymy zawsze od normalnej!' }
  - { front: 'Dlaczego mokry asfalt oślepia nocą jak lustro?', back: 'Woda wypełnia mikroskopijne nierówności asfaltu i zamienia odbicie rozproszone w zwierciadlane.' }
  - { front: 'Jak wysokie lustro wystarczy do zobaczenia całej sylwetki?', back: 'Dokładnie połowa wzrostu osoby – niezależnie od odległości od lustra.' }
  - { front: 'Jak działa odblask rowerowy?', back: 'Prostopadłe lusterka odbijają promień dwa razy tak, że skręca o 180° i wraca równolegle do kierowcy.' }
  - { front: 'Dlaczego otworek w camerze obscurze nie może być bardzo duży?', back: 'Przez duży otwór obraz staje się jasny, ale kółka światła się nakładają i obraz jest rozmazany.' }
  - { front: 'Dlaczego dno basenu wydaje się płytsze niż jest naprawdę?', back: 'Promienie wychodzące z wody w powietrze skręcają od normalnej; mózg przedłuża je prosto i widzi dno wyżej.' }
```

## Cztery przekrojowe zadania przed sprawdzianem

Najpierw rozwiąż każde zadanie samodzielnie na kartce, a dopiero potem odsłoń odpowiedź!

```reveal
title: Zadanie 1 – pułapka z normalną i lustrem
prompt: 'Promień lasera pada na płaskie lusterko pod kątem $32^\circ$ do **powierzchni lustra**. a) Oblicz kąt padania $\alpha$ i kąt odbicia $\beta$. b) Oblicz kąt między promieniem padającym a promieniem odbitym. c) Co się stanie z kątem padania, jeśli ustawisz laser tak, aby świecił dokładnie prostopadle na lusterko?'
hint: Zawsze zaczynaj od narysowania normalnej pod kątem $90^\circ$ do lustra!
intro: 'Dane: promień lasera tworzy z powierzchnią lustra kąt $32^\circ$. Szukane: kąt padania $\alpha$, kąt odbicia $\beta$, kąt między promieniami oraz kąt padania przy świeceniu prostopadle na lusterko.'
idea: 'Kąty w prawie odbicia mierzymy zawsze od **normalnej** – linii prostopadłej do lustra – a nie od powierzchni lustra.'
parts:
  - label: 'a) Kąt padania i kąt odbicia'
    task: '\alpha = 90^\circ - \text{kąt do powierzchni lustra}'
    steps:
      - eq: '\alpha = 90^\circ - 32^\circ'
        op: 'Odejmujemy'
        why: 'Normalna tworzy z powierzchnią lustra kąt prosty. Promień dzieli ten kąt prosty na dwie części: $32^\circ$ do lustra i resztę do normalnej.'
      - eq: '\alpha = 58^\circ'
        op: 'Z prawa odbicia: $\beta = \alpha$'
        why: 'Kąt odbicia jest równy kątowi padania – promień odchodzi od normalnej pod takim samym kątem, pod jakim do niej przyszedł, tylko po drugiej stronie.'
    final: '\alpha = \beta = 58^\circ'
  - label: 'b) Kąt między promieniami'
    task: '\alpha + \beta'
    steps:
      - eq: '\alpha + \beta = 58^\circ + 58^\circ'
        op: 'Dodajemy'
        why: 'Promień padający i promień odbity leżą po przeciwnych stronach normalnej, więc kąt między nimi składa się z dwóch części: $\alpha$ i $\beta$.'
    final: '\alpha + \beta = 116^\circ'
  - label: 'c) Laser świeci prostopadle na lusterko'
    idea: 'Gdy laser świeci prostopadle na lusterko, promień biegnie dokładnie wzdłuż normalnej – nie ma między nimi żadnego kąta. Promień odbity też leży na normalnej, więc wraca dokładnie po własnym śladzie.'
    final: '\alpha = 0^\circ, \qquad \beta = 0^\circ'
result: '**(a)** Kąt padania wynosi $\alpha = 58^\circ$, a kąt odbicia $\beta = 58^\circ$. **(b)** Kąt między promieniami wynosi $116^\circ$. **(c)** Przy padaniu prostopadłym $\alpha = 0^\circ$ i $\beta = 0^\circ$ – promień wraca po własnym śladzie!'
```

```reveal
title: Zadanie 2 – detektyw cienia i półcienia
prompt: 'Na stole przed białą ścianą stoi nieprzezroczysta piłka. Oświetla ją duża, szeroka mleczna lampa. a) Co zobaczysz na ścianie za piłką – sam ostry cień czy cień otoczony półcieniem? b) Co się stanie z szerokością całego cienia, gdy przesuniesz piłkę bliżej ściany? c) Jeśli w słoneczne popołudnie widzisz na boisku bardzo długi cień słupka padający na wschód – po której stronie nieba i na jakiej wysokości znajduje się Słońce?'
hint: Duża lampa to źródło rozciągłe; a Słońce zawsze leży po przeciwnej stronie przeszkody niż jej cień!
answer: 'a) Ponieważ lampa jest rozciągła, za piłką powstanie ciemny **cień właściwy otoczony rozmytym półcieniem**. b) Gdy przesuwasz piłkę bliżej ściany (czyli dalej od lampy), cień **maleje** i jego brzeg staje się wyraźniejszy. c) Skoro cień pada na wschód, Słońce świeci z **zachodu**; a bardzo długi cień oznacza, że Słońce jest już **nisko** nad horyzontem (późne popołudnie).'
```

```reveal
title: Zadanie 3 – lustro, krok naprzód i wysokość sylwetki
prompt: 'Maja ma $156\ \text{cm}$ wzrostu i stoi w odległości $1{,}8\ \text{m}$ przed pionowym płaskim lustrem. a) W jakiej odległości od siebie Maja widzi swój obraz? b) Maja robi krok o $0{,}4\ \text{m}$ w stronę lustra. O ile zmniejszy się odległość między Mają a jej obrazem? c) Jaką minimalną wysokość musi mieć lustro, żeby Maja widziała w nim całą swoją sylwetkę?'
hint: Gdy Maja zbliża się do lustra, jej obraz także zbliża się do lustra z drugiej strony!
intro: 'Dane: wzrost Mai $156\ \text{cm}$, odległość od lustra $1{,}8\ \text{m}$, krok w stronę lustra $0{,}4\ \text{m}$. Szukane: odległość Mai od jej obrazu, o ile ta odległość zmaleje po kroku i minimalna wysokość lustra.'
parts:
  - label: 'a) Odległość Mai od obrazu'
    task: 'd_1 = \text{Maja–lustro} + \text{lustro–obraz}'
    idea: 'Obraz w płaskim lustrze powstaje **za** lustrem, w takiej samej odległości, w jakiej Maja stoi przed nim. Od Mai do obrazu jest więc droga do lustra i jeszcze raz tyle za lustrem.'
    steps:
      - eq: 'd_1 = 1{,}8\ \text{m} + 1{,}8\ \text{m}'
        op: 'Dodajemy'
    final: 'd_1 = 3{,}6\ \text{m}'
  - label: 'b) O ile zmniejszy się ta odległość?'
    task: 'd_1 - d_2'
    idea: 'Gdy Maja podchodzi do lustra, jej obraz też podchodzi do lustra – z drugiej strony i o tyle samo. Liczymy nową odległość od lustra, potem nową odległość od obrazu i porównujemy z poprzednią.'
    steps:
      - text: 'Odległość Mai od lustra po kroku:'
        eq: '1{,}8\ \text{m} - 0{,}4\ \text{m} = 1{,}4\ \text{m}'
        op: 'Obraz też leży teraz $1{,}4\ \text{m}$ za lustrem'
        why: 'Obraz zawsze leży tak daleko za lustrem, jak Maja stoi przed nim – gdy Maja się zbliża, obraz zbliża się razem z nią.'
      - eq: 'd_2 = 1{,}4\ \text{m} + 1{,}4\ \text{m} = 2{,}8\ \text{m}'
        op: 'Porównujemy z odległością początkową $d_1 = 3{,}6\ \text{m}$'
      - eq: 'd_1 - d_2 = 3{,}6\ \text{m} - 2{,}8\ \text{m}'
        op: 'Odejmujemy'
        why: 'Wyjdzie dwa razy więcej niż krok Mai ($2 \cdot 0{,}4\ \text{m}$), bo do siebie zbliżają się i Maja, i jej obraz.'
    final: 'd_1 - d_2 = 0{,}8\ \text{m}'
  - label: 'c) Minimalna wysokość lustra'
    task: 'h = \frac{\text{wzrost}}{2}'
    idea: 'Aby zobaczyć całą swoją sylwetkę, wystarczy płaskie lustro o wysokości równej połowie wzrostu – niezależnie od odległości od lustra.'
    steps:
      - eq: 'h = 156\ \text{cm} : 2'
        op: 'Dzielimy przez $2$'
        why: 'Z prawa odbicia promień z czubka głowy odbija się od lustra w połowie wysokości między głową a oczami, a promień ze stóp – w połowie wysokości między oczami a podłogą. Potrzebna jest połowa odcinka „głowa–oczy” i połowa odcinka „oczy–stopy”, czyli połowa wzrostu.'
    final: 'h = 78\ \text{cm}'
result: '**(a)** Maja widzi swój obraz w odległości $3{,}6\ \text{m}$ od siebie. **(b)** Odległość między Mają a jej obrazem zmniejszy się o $0{,}8\ \text{m}$. **(c)** Minimalna wysokość lustra wynosi $78\ \text{cm}$.'
```

```reveal
title: Zadanie 4 – moneta w kubku i otworek w camerze obscurze
prompt: 'Odpowiedz krótko na dwie zagadki: a) W kubku leży moneta zasłonięta przed wzrokiem przez krawędź kubka. Dlaczego po dolaniu wody moneta staje się widoczna? W którą stronę względem normalnej skręca promień na powierzchni wody? b) W camerze obscurze powiększono malutki otworek po szpilce do średnicy grubego ołówka. Jak zmienił się obraz na matówce?'
answer: 'a) Promień biegnący od monety wychodzi z wody do powietrza – przechodzi więc do ośrodka, w którym światło biegnie **szybciej**, dlatego skręca **od normalnej** ($\beta > \alpha$) i wpada do oka ponad krawędzią kubka. Mózg przedłuża promień prosto i widzi monetę wyżej niż naprawdę leży. b) Po powiększeniu otworka wpada więcej światła, więc obraz staje się **jaśniejszy**, ale kółka światła od sąsiednich punktów nakładają się na siebie i obraz staje się **rozmazany** (traci ostrość).'
```

## Sprawdź się

```quiz
title: Sprawdź się – powtórka ze światła
questions:
  - question: Które z poniższych ciał NIE jest źródłem światła?
    options:
      - text: Księżyc w pełni
        correct: true
      - text: płomień świeczki
        feedback: Płomień świeczki wytwarza własne światło – to sztuczne źródło światła.
      - text: świetlik
        feedback: Świetlik wytwarza własne światło dzięki reakcji chemicznej (bioluminescencji) – to naturalne źródło światła.
      - text: rozgrzany żarnik żarówki
        feedback: Żarnik żarówki świeci własnym światłem.
  - question: Promień świetlny tworzy z powierzchnią płaskiego lustra kąt 35°. Ile wynosi kąt między promieniem padającym a promieniem odbitym?
    options:
      - text: 110°
        correct: true
      - text: 70°
        feedback: 'Uważaj na pułapkę! $35^\circ$ to kąt do lustra – najpierw wyznacz kąt padania od normalnej ($\alpha = 55^\circ$), a potem dodaj $\alpha + \beta$.'
      - text: 55°
        feedback: 55° to sam kąt padania α (i sam kąt odbicia β), a pytanie dotyczy kąta między oboma promieniami!
    explanation: |
      Kąt padania mierzymy od normalnej, a nie od powierzchni lustra:

      $$
      \alpha = 90^\circ - 35^\circ = 55^\circ
      $$

      Z prawa odbicia $\beta = \alpha = 55^\circ$, więc kąt między promieniem padającym a odbitym wynosi:

      $$
      \alpha + \beta = 55^\circ + 55^\circ = 110^\circ
      $$
  - question: Które zdanie o odbiciu rozproszonym (np. od białej kartki papieru) jest PRAWDZIWE?
    options:
      - text: W każdym mikropunkcie powierzchni obowiązuje prawo odbicia (α = β), ale nierówności kierują promienie we wszystkie strony.
        correct: true
      - text: Na chropowatej powierzchni prawo odbicia przestaje obowiązywać.
        feedback: Prawo odbicia działa w każdym punkcie każdej powierzchni – także chropowatej!
      - text: Odbicie rozproszone pozwala zobaczyć wyraźne odbicie własnej twarzy.
        feedback: Wyraźny obraz daje tylko odbicie zwierciadlane na powierzchni gładkiej.
  - question: Porównujesz obraz świeczki widziany w płaskim lustrze z obrazem świeczki na matówce camery obscury. Które stwierdzenie jest prawdziwe?
    options:
      - text: W lustrze obraz jest pozorny i prosty, a w camerze obscurze – rzeczywisty i odwrócony.
        correct: true
      - text: W obu urządzeniach obraz jest pozorny i nie da się go wyświetlić na ekranie.
        feedback: W camerze obscurze obraz jest rzeczywisty – właśnie dlatego widzisz go wyświetlonego na matówce!
      - text: W lustrze obraz jest odwrócony do góry nogami, a w camerze obscurze – prosty.
        feedback: Dokładnie odwrotnie! W lustrze głowa pozostaje u góry, a w camerze obscurze wszystko stoi do góry nogami.
  - question: Podczas zaćmienia Słońca obserwator stojący w strefie półcienia rzucanego przez Księżyc na Ziemię zobaczy…
    options:
      - text: częściowe zaćmienie Słońca.
        correct: true
      - text: całkowite zaćmienie Słońca.
        feedback: Całkowite zaćmienie widać wyłącznie w wąskim pasie cienia całkowitego!
      - text: zaćmienie Księżyca.
        feedback: Gdy Księżyc rzuca cień na Ziemię, mamy do czynienia z zaćmieniem Słońca.
  - question: Promień światła przechodzi ukośnie z powietrza do przezroczystej płytki ze szkła pod kątem padania α = 50°. Kąt załamania β w szkle będzie…
    options:
      - text: mniejszy niż 50°, ponieważ w szkle światło biegnie wolniej niż w powietrzu.
        correct: true
      - text: większy niż 50°, ponieważ szkło przyspiesza promień.
        feedback: W szkle światło biegnie wolniej (ok. 200 000 km/s zamiast 300 000 km/s), więc skręca ku normalnej!
      - text: dokładnie równy 50°, bo światło w przezroczystych ośrodkach nigdy nie skręca.
        feedback: Na granicy dwóch różnych ośrodków ukośny promień zmienia prędkość i dlatego skręca.
```

## Podsumowanie

- **Zasada numer 1:** widzimy przedmioty, bo światło trafia od nich do oka; w jednorodnym ośrodku biegnie po liniach prostych.
- **Zasada numer 2:** kąt padania, kąt odbicia i kąt załamania mierzymy **zawsze od normalnej** (nigdy od powierzchni!).
- **Zasada numer 3:** na powierzchni gładkiej i na chropowatej w każdym punkcie działa **to samo prawo odbicia ($\alpha = \beta$)** – różni się tylko ustawienie normalnych.
- **Zasada numer 4:** lustro daje obraz **pozorny i prosty** (w odległości $d$ za lustrem), a camera obscura – **rzeczywisty i odwrócony** na ekranie.
- **Zasada numer 5:** przy przejściu do ośrodka wolniejszego światło skręca **ku normalnej** ($\beta < \alpha$), do szybszego – **od normalnej** ($\beta > \alpha$).
