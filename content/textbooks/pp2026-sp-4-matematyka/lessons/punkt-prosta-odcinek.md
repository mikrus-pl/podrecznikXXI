---
title: "Punkt, prosta, półprosta, odcinek"
requirements: ["kl4-6.4.1"]
minutes: 45
status: szkic
goals:
  - odróżnisz punkt, prostą, półprostą i odcinek,
  - poprawnie nazwiesz i oznaczysz te figury literami,
  - wyjaśnisz, ile prostych można poprowadzić przez jeden i przez dwa punkty.
keywords: [punkt, prosta, półprosta, odcinek, końce odcinka, płaszczyzna]
---

## Mapa w parku – od kropki do nieskończonej linii

Maja i Kacper układają grę terenową w parku. Rozkładają mapę na gładkim stole, wbijają pinezki w miejsca ukrytych wskazówek i rozciągają między nimi kolorowy sznurek. Kiedy przychodzi zmrok, świecą wzdłuż ścieżki wąską smugą latarki.

W matematyce wszystko zaczyna się właśnie od takich prostych kształtów na **płaszczyźnie**. Wyobraź sobie gładką kartkę, która nie ma brzegów i ciągnie się w każdą stronę bez końca – to właśnie jest płaszczyzna. Na niej leżą cztery podstawowe figury geometryczne: punkt, odcinek, półprosta i prosta.

```scene
model: matematyka/punkty-i-odcinki
title: Pinezki, sznurek i latarka
caption: Wybierz figurę i przeciągaj punkty A i B. Patrz, ile końców ma każda figura.
height: 420
params: { tryb: figury }
controls:
  - id: figura
    label: Figura
    type: choice
    options: [{ value: punkt, label: punkty }, { value: odcinek, label: odcinek AB }, { value: polprosta-ab, label: półprosta AB }, { value: polprosta-ba, label: półprosta BA }, { value: prosta, label: prosta AB }]
steps:
  - title: Punkty
    text: 'Dwie pinezki na mapie to dwa **punkty**: $A$ i $B$. Punkt to samo położenie – nie ma długości ani grubości.'
    focus: punkt-a
    state: { figura: punkt }
  - title: Odcinek
    text: 'Napięty sznurek między pinezkami to **odcinek $AB$**. Ma **dwa końce** i można go zmierzyć.'
    focus: figura
    state: { figura: odcinek }
  - title: Półprosta AB
    text: 'Maja w punkcie $A$ świeci latarką w stronę $B$. Światło zaczyna się w $A$ i biegnie przez $B$ dalej bez końca – to **półprosta $AB$**.'
    state: { figura: polprosta-ab }
  - title: Półprosta BA
    text: 'Teraz świeci Kacper z punktu $B$ w stronę $A$. To **półprosta $BA$** – inna figura, bo ma inny początek.'
    state: { figura: polprosta-ba }
  - title: Prosta
    text: '**Prosta $AB$** biegnie w obie strony bez końca. Strzałki pokazują, że na rysunku widać tylko jej kawałek.'
    state: { figura: prosta }
parts:
  - id: punkt-a
    name: Punkt A
    text: 'Punkty oznaczamy wielkimi literami. Przeciągnij go – figura pójdzie za nim.'
  - id: punkt-b
    name: Punkt B
    text: 'Drugi punkt. Odcinek $AB$ i $BA$ to ta sama figura, ale półproste $AB$ i $BA$ – nie.'
  - id: figura
    name: Figura
    text: 'Odcinek – 2 końce, półprosta – 1 początek, prosta – brak końców.'
```

```steps
title: Cztery podstawowe figury na płaszczyźnie
steps:
  - icon: 📍
    text: '**Punkt** to samo położenie – jak ślad ostrza cyrkla albo kropka postawiona bardzo cienkim ołówkiem. W matematyce punkt nie ma żadnej grubości ani wielkości.'
  - icon: 🪢
    text: '**Odcinek** to kawałek prostej linii łączący dwa punkty – jak napięty sznurek między dwiema pinezkami. Ma **dwa końce** i można go zmierzyć.'
  - icon: 🔦
    text: '**Półprosta** ma **jeden początek** i ciągnie się w jedną stronę bez końca – jak promień latarki wychodzący z żarówki w ciemne niebo.'
  - icon: 🛤️
    text: '**Prosta** nie ma ani początku, ani końca – biegnie idealnie prosto w obie strony w nieskończoność. Na kartce rysujemy zawsze tylko jej mały fragment.'
  - title: Wniosek
    text: 'Różnica kryje się w liczbie końców: **odcinek** ma 2 końce, **półprosta** ma 1 początek, a **prosta** nie ma żadnego końca.'
done: Jasne!
```

```callout
kind: definicja
title: Płaszczyzna i cztery figury podstawowe
text: '**Punkt** wyznacza miejsce. **Prosta** jest nieskończona w obie strony. **Półprosta** zaczyna się w jednym punkcie i biegnie w jedną stronę bez końca. **Odcinek** jest częścią prostej zawartą między dwoma punktami (końcami odcinka).'
```

## Jak oznaczamy te figury literami?

Na rysunku w zeszycie łatwo pomylić kilka kropek albo linii. Dlatego matematycy nadają im imiona z liter alfabetu:

- **Punkty** oznaczamy **wielkimi** literami drukowanymi: $A$, $B$, $C$, $P$, $K$.
- **Prostą** oznaczamy jedną **małą** literą: $k$, $l$, $m$ albo dwiema wielkimi literami punktów, przez które przechodzi: prosta $AB$ (to ta sama prosta co $BA$).
- **Odcinek** oznaczamy literami jego dwóch końców: odcinek $AB$ (kolejność liter nie ma znaczenia – odcinek $AB$ i odcinek $BA$ to ten sam sznurek między $A$ i $B$).
- **Półprostą** oznaczamy dwiema wielkimi literami, ale **pierwsza litera zawsze oznacza początek**!

Wyobraź sobie Maję stojącą w punkcie $A$ i Kacpra stojącego w punkcie $B$. Gdy Maja świeci latarką w stronę Kacpra, światło zaczyna się w $A$ i biegnie przez $B$ dalej – to **półprosta $AB$**. Gdy Kacper świeci latarką w stronę Mai, światło zaczyna się w $B$ i biegnie przez $A$ dalej – to **półprosta $BA$**. To dwie zupełnie różne półproste!

```callout
kind: uwaga
title: Kolejność liter w półprostej ma znaczenie!
text: 'Odcinek $AB$ i odcinek $BA$ to ta sama figura. Prosta $AB$ i prosta $BA$ to także ta sama figura. Natomiast **półprosta $AB$** zaczyna się w punkcie $A$, a **półprosta $BA$** zaczyna się w punkcie $B$ – to dwa różne promienie!'
```

Porównaj wszystkie cztery figury w jednej tabeli:

| figura | ile ma końców? | czy można ją zmierzyć? | jak ją oznaczamy? | codzienny obraz |
|---|---|---|---|---|
| punkt | nie dotyczy | nie (nie ma rozmiaru) | $A$, $B$, $P$ | ślad szpilki na mapie |
| odcinek | 2 (oba końce) | tak | $AB$ lub $BA$ | napięty sznurek między dwoma drzewami |
| półprosta | 1 (tylko początek) | nie (nieskończona w jedną stronę) | $AB$ (początek w $A$) | smuga światła z latarki |
| prosta | 0 (brak końców) | nie (nieskończona w obie strony) | $k$, $l$ lub $AB$ | idealnie prosta linia bez końca |

## Ile prostych przechodzi przez punkty?

```scene
model: matematyka/punkty-i-odcinki
title: Ile prostych przez punkty?
caption: Suwak dokłada proste przez punkt P. Przełącznikami dodasz drugi i trzeci punkt – trzeci możesz przeciągać.
height: 420
params: { tryb: przez-punkt }
controls:
  - { id: ile, label: Liczba prostych, type: slider, min: 1, max: 12, step: 1, value: 1 }
  - { id: drugi, label: Drugi punkt, type: toggle, value: false }
  - { id: trzeci, label: Trzeci punkt, type: toggle, value: false }
steps:
  - title: Jedna prosta przez P
    text: 'Przykładamy linijkę do punktu $P$ i rysujemy prostą.'
    state: { ile: 1, drugi: false, trzeci: false }
  - title: Kręcimy linijką
    text: 'Obracamy linijkę wokół $P$ i rysujemy kolejne proste. Możemy tak bez końca: przez jeden punkt przechodzi **nieskończenie wiele** prostych.'
    focus: wachlarz
    state: { ile: 12, drugi: false, trzeci: false }
  - title: Dwa punkty
    text: 'Stawiamy drugi punkt. Linijka przyłożona do $A$ i do $B$ jest „zablokowana”: przez dwa punkty przechodzi **dokładnie jedna** prosta.'
    focus: jedyna-prosta
    state: { ile: 12, drugi: true, trzeci: false }
  - title: Trzy pachołki
    text: 'Trzeci punkt $C$ stoi obok prostej. Przeciągnij go na zieloną prostą – przyklei się, a trzy punkty będą leżeć w jednym rzędzie.'
    focus: punkt-c
    state: { ile: 1, drugi: true, trzeci: true }
parts:
  - id: wachlarz
    name: Proste przez jeden punkt
    text: 'Wyglądają jak szprychy koła. Można ich narysować nieskończenie wiele.'
  - id: jedyna-prosta
    name: Prosta przez A i B
    text: 'Przez dwa różne punkty przechodzi dokładnie jedna prosta.'
  - id: punkt-c
    name: Trzeci punkt
    text: 'Zielony – leży na prostej $AB$. Różowy – żadna prosta nie przejdzie przez wszystkie trzy punkty.'
```

Postaw w zeszycie jeden punkt $P$. Przyłóż linijkę do tego punktu i narysuj prostą. Teraz lekko przekręć linijkę wokół punktu $P$ i narysuj kolejną. Możesz tak kręcić linijką jak wskazówką zegara bez końca!

- Przez **jeden punkt** można poprowadzić **nieskończenie wiele** prostych (wyglądają jak promienie słońca albo szprychy koła).
- A jeśli postawisz **dwa różne punkty** $A$ i $B$? Gdy przyłożysz linijkę jednocześnie do $A$ i do $B$, nie możesz jej już przekręcić – linijka jest „zablokowana” w jednym położeniu!

```callout
kind: zapamietaj
title: Złota zasada prostej
text: 'Przez **jeden punkt** przechodzi nieskończenie wiele prostych. Przez **dwa różne punkty** przechodzi **dokładnie jedna** prosta.'
```

A co z **trzema punktami**? Nie zawsze da się je połączyć jedną prostą! Jeśli trzy pachołki na boisku stoją w jednym rzędzie, to leżą na jednej prostej. Wystarczy jednak przesunąć środkowy pachołek krok w bok i już żadna pojedyncza prosta nie przejdzie przez wszystkie trzy naraz.

## Kiedy punkt dzieli prostą?

Wyobraź sobie nieskończoną prostą $k$. Postaw na niej jeden punkt $O$. Ten punkt działa jak brama, która dzieli prostą dokładnie na **dwie półproste** o wspólnym początku $O$, biegnące w przeciwne strony.

A jeśli na prostej $k$ zaznaczysz dwa różne punkty $A$ i $B$, to między nimi powstaje **odcinek $AB$**, a z każdego punktu wychodzą po dwie półproste (jedna w stronę drugiego punktu, a druga w przeciwną stronę).

## Poćwicz rozpoznawanie

```match
title: Połącz figurę z jej opisem
pairs:
  - { left: 'punkt $P$', right: 'wyznacza samo położenie, nie ma długości ani grubości' }
  - { left: 'odcinek $AB$', right: 'część prostej ograniczona dwoma końcami, można go zmierzyć' }
  - { left: 'półprosta $AB$', right: 'zaczyna się w punkcie $A$ i biegnie przez $B$ bez końca' }
  - { left: 'prosta $k$', right: 'biegnie prosto w obie strony bez początku i bez końca' }
  - { left: 'płaszczyzna', right: 'idealnie płaska, nieograniczona powierzchnia' }
```

```reveal
title: Zadanie 1 – liczymy odcinki na prostej
prompt: 'Na prostej $k$ zaznaczono kolejno trzy punkty: $A$, $B$ i $C$. Ile różnych odcinków o końcach w tych punktach można odczytać na rysunku? Wypisz wszystkie.'
hint: 'Wybieraj wszystkie pary punktów. Pamiętaj, że odcinek $AB$ i odcinek $BA$ to ten sam odcinek!'
answer: 'Można odczytać dokładnie **3 odcinki**: $AB$, $BC$ oraz długi odcinek $AC$ (który zawiera punkt $B$ w środku). Kolejność liter nie zmienia odcinka, więc $BA$, $CB$ i $CA$ nie dają nowych odcinków.'
```

```reveal
title: Zadanie 2 – zagadki z półprostymi
prompt: 'Na prostej zaznaczono dwa punkty $K$ i $L$. Czy półprosta $KL$ i półprosta $LK$ to ta sama figura? Ile różnych półprostych o początkach w punktach $K$ lub $L$ leży na tej prostej?'
hint: 'Każdy punkt na prostej jest początkiem dwóch półprostych – jednej biegnącej w prawo, drugiej w lewo.'
answer: 'Półprosta $KL$ i półprosta $LK$ to **dwie różne półproste**, bo pierwsza zaczyna się w punkcie $K$, a druga w punkcie $L$. Na całej prostej leżą **4 różne półproste** o początkach w $K$ lub $L$: dwie zaczynają się w $K$ (jedna idzie przez $L$, druga w przeciwną stronę) i dwie zaczynają się w $L$ (jedna idzie przez $K$, druga w przeciwną stronę).'
```

## Sprawdź się

```quiz
title: Punkt, prosta, półprosta, odcinek
questions:
  - question: 'Która figura ma dokładnie jeden koniec (początek)?'
    options:
      - text: 'półprosta'
        correct: true
      - text: 'odcinek'
        feedback: 'Odcinek ma dwa końce.'
      - text: 'prosta'
        feedback: 'Prosta nie ma ani początku, ani końca.'
      - text: 'punkt'
        feedback: 'Punkt sam w sobie wyznacza położenie, nie jest linią.'
    explanation: 'Półprosta zaczyna się w jednym wybranym punkcie i ciągnie się bez końca w jedną stronę.'
  - question: 'Ile różnych prostych można poprowadzić przez dwa różne punkty $M$ i $N$?'
    options:
      - text: 'dokładnie jedną'
        correct: true
      - text: 'dwie'
        feedback: 'Przyłożenie linijki do dwóch punktów wyznacza tylko jedno położenie prostej.'
      - text: 'nieskończenie wiele'
        feedback: 'Nieskończenie wiele prostych przechodzi przez jeden punkt, ale dwa punkty wyznaczają już jedną prostą.'
      - text: 'ani jednej'
    explanation: 'Przez dwa różne punkty na płaszczyźnie przechodzi zawsze dokładnie jedna prosta.'
  - question: 'Którą z wymienionych figur można zmierzyć linijką?'
    options:
      - text: 'odcinek $CD$'
        correct: true
      - text: 'prostą $CD$'
        feedback: 'Prosta jest nieskończona w obie strony, więc nie ma skończonej długości.'
      - text: 'półprostą $CD$'
        feedback: 'Półprosta jest nieskończona w jedną stronę – nie można zmierzyć jej całej długości.'
      - text: 'płaszczyznę'
        feedback: 'Płaszczyzna ciągnie się bez końca w każdą stronę.'
  - question: 'Co oznacza zapis „półprosta $PR$”?'
    options:
      - text: 'Półprostą o początku w punkcie $P$, przechodzącą przez punkt $R$.'
        correct: true
      - text: 'Półprostą o początku w punkcie $R$, przechodzącą przez punkt $P$.'
        feedback: 'W nazwie półprostej pierwsza litera zawsze wskazuje jej początek.'
      - text: 'Odcinek łączący punkty $P$ i $R$.'
        feedback: 'Odcinek ma dwa końce, a półprosta ciągnie się za punkt $R$ bez końca.'
      - text: 'Prostą bez początku i końca.'
  - question: 'Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: 'Odcinek $AB$ i odcinek $BA$ to ten sam odcinek.'
        correct: true
      - text: 'Przez jeden punkt można poprowadzić nieskończenie wiele prostych.'
        correct: true
      - text: 'Każde trzy punkty leżą zawsze na jednej prostej.'
        feedback: 'Trzy punkty mogą tworzyć np. wierzchołki trójkąta – wtedy nie leżą na jednej prostej.'
      - text: 'Półprosta $AB$ ma dwa końce.'
        feedback: 'Półprosta ma tylko jeden początek (w punkcie $A$).'
```

## Podsumowanie

- **Punkt** oznacza położenie (zapisujemy go wielką literą: $A$, $B$), a **płaszczyzna** to nieskończenie gładka i płaska powierzchnia.
- **Odcinek** ma 2 końce i można go zmierzyć; **półprosta** ma 1 początek i jest nieskończona w jedną stronę; **prosta** nie ma końców i jest nieskończona w obie strony.
- W zapisie **półprostej** pierwsza litera zawsze oznacza jej początek ($AB$ i $BA$ to różne półproste!), natomiast odcinek $AB$ to to samo co odcinek $BA$.
- Przez jeden punkt przechodzi nieskończenie wiele prostych, a przez dwa różne punkty – **dokładnie jedna** prosta.
