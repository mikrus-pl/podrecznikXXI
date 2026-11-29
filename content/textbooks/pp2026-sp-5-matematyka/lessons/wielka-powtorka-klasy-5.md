---
title: "Wielka powtórka i sprawdzian roczny klasy V"
kind: powtorka
requirements: ["kl4-6.1.6", "kl4-6.1.27", "kl4-6.1.28.a", "kl4-6.4.14", "kl4-6.4.22", "kl4-6.5.3"]
minutes: 45
status: szkic
goals:
  - przypomnisz sobie najważniejsze umiejętności ze wszystkich ośmiu rozdziałów klasy V,
  - sprawdzisz swoją wiedzę w przekrojowym sprawdzianie rocznym (zadania zamknięte i otwarte),
  - dowiesz się, które działy masz już opanowane na medal, a co warto jeszcze szybko powtórzyć przed klasą VI.
keywords: [powtórka roczna, sprawdzian roczny, klasa 5, NWD, NWW, ułamki, pola wielokątów, liczby całkowite, procenty, objętość, średnia arytmetyczna]
---

## Mapa całej klasy V

Za Tobą cały rok matematycznych odkryć! Spójrz, jak ogromną drogę udało się przejść w ośmiu rozdziałach klasy V.

```steps
title: Osiem rozdziałów klasy V w pigułce
steps:
  - icon: 🔢
    title: 'Rozdział 1: Podzielność i liczby pierwsze'
    text: 'Znasz cechy podzielności przez $2, 3, 4, 5, 9$ i $10$, odróżniasz liczby pierwsze od złożonych, rozkładasz liczby na czynniki pierwsze i wyznaczasz **NWD** oraz **NWW**.'
  - icon: 🍕
    title: 'Rozdział 2: Ułamki zwykłe – wszystkie działania'
    text: 'Skracasz i rozszerzasz ułamki, sprowadzasz do wspólnego mianownika, dodajesz, odejmujesz, mnożysz oraz dzielisz ułamki (przez mnożenie przez odwrotność) i obliczasz ułamek danej liczby.'
  - icon: 🛒
    title: 'Rozdział 3: Ułamki dziesiętne i zakupy'
    text: 'Wykonujesz wszystkie cztery działania na ułamkach dziesiętnych, przesuwasz przecinek przy $10, 100, 1000$, zamieniasz ułamki zwykłe na dziesiętne, zaokrąglasz i porównujesz ceny w sklepie.'
  - icon: 📐
    title: 'Rozdział 4: Kąty, trójkąty i czworokąty'
    text: 'Mierzysz kąty kątomierzem, rozpoznajesz kąty przyległe i wierzchołkowe, znasz sumę kątów w trójkącie ($180^\circ$) i czworokącie ($360^\circ$), rodzaje czworokątów oraz osie symetrii.'
  - icon: 📏
    title: 'Rozdział 5: Pola wielokątów i jednostki pola'
    text: 'Obliczasz pola równoległoboku ($a \cdot h$), rombu ($\frac{e \cdot f}{2}$), trójkąta ($\frac{a \cdot h}{2}$) i trapezu ($\frac{(a + b) \cdot h}{2}$), dzielisz figury złożone oraz przeliczasz ary i hektary.'
  - icon: 🌡️
    title: 'Rozdział 6: Liczby całkowite i układ współrzędnych'
    text: 'Porównujesz i dodajesz liczby ujemne (temperatury, wysokości, saldo), odczytujesz i zaznaczasz punkty $(x, y)$ w układzie współrzędnych oraz liczysz odległości na kracie.'
  - icon: 💯
    title: 'Rozdział 7: Procenty, pierwsze równania i prędkość'
    text: 'Zamieniasz proste procenty na ułamki ($50\% = \frac{1}{2}$, $25\% = \frac{1}{4}$, $10\% = \frac{1}{10}$), obliczasz rabaty, rozwiązujesz proste równania z $x$ i łączysz drogę, prędkość oraz czas.'
  - icon: 📦
    title: 'Rozdział 8: Bryły, objętość i średnia arytmetyczna'
    text: 'Rozpoznajesz graniastosłupy, ostrosłupy i bryły obrotowe, obliczasz pole powierzchni i objętość prostopadłościanu, przeliczasz litry ($1\text{ dm}^3 = 1\text{ l}$) i wyznaczasz średnią arytmetyczną.'
done: Możemy rozgrzać się przed sprawdzianem!
```

Na rozgrzewkę dwa obrazy ze sprawdzianu rocznego: autobusy z zadania 1 (NWW) i trójkąt z zadania otwartego 2 (odległości w układzie współrzędnych).

```scene
model: matematyka/nwd-nww
title: 'Przypomnij sobie w obrazie: kiedy autobusy znów odjadą razem?'
caption: Przejdź przewodnik, a potem przesuwaj suwak czasu albo kliknij „jedź do wspólnego”. Podświetlone pasy to wspólne odjazdy.
height: 440
params: { tryb: nww, a: 15, b: 20, t: 0, godzina: 8 }
controls:
  - { id: t, label: Minuty po 8:00, type: slider, min: 0, max: 120, step: 1, value: 0 }
  - { id: a, label: Linia A (nr 12) co, type: slider, min: 2, max: 30, step: 1, value: 15, unit: ' min' }
  - { id: b, label: Linia B (nr 18) co, type: slider, min: 2, max: 30, step: 1, value: 20, unit: ' min' }
steps:
  - title: Razem o 8:00
    text: 'Linia nr 12 (A) odjeżdża co $15$ minut, linia nr 18 (B) co $20$ minut. O $8{:}00$ ruszają razem.'
    state: { a: 15, b: 20, t: 0 }
  - title: 'Pułapka: 15 + 20'
    text: 'Dodanie czasów daje $8{:}35$ – ale wtedy nie odjeżdża żaden autobus. $35$ nie jest wielokrotnością ani $15$, ani $20$.'
    state: { a: 15, b: 20, t: 35 }
  - title: Prawie razem
    text: 'O $8{:}40$ linia B odjeżdża drugi raz, ale $40$ nie dzieli się przez $15$ – linia A była tu o $8{:}30$ i będzie o $8{:}45$.'
    state: { a: 15, b: 20, t: 40 }
  - title: Pierwsze spotkanie
    text: 'Po $60$ minutach odjeżdżają razem: $\text{NWW}(15, 20) = 60$, czyli o $9{:}00$.'
    state: { a: 15, b: 20, t: 60 }
parts:
  - id: linia-a
    name: Linia A (nr 12)
    text: Odjazdy co $15$ minut – kolejne wielokrotności $15$.
  - id: linia-b
    name: Linia B (nr 18)
    text: Odjazdy co $20$ minut – kolejne wielokrotności $20$.
  - id: wspolny
    name: Wspólny odjazd
    text: Minuty, które są wielokrotnością obu liczb. Pierwszy taki pas po starcie to NWW.
  - id: zegar
    name: Teraz
    text: Biała kreska to bieżąca chwila. Przesuwa ją suwak czasu.
  - id: przycisk
    name: Jedź do wspólnego
    text: Przesuwa czas do najbliższego wspólnego odjazdu.
```

```scene
model: matematyka/uklad-wspolrzednych
title: 'Przypomnij sobie w obrazie: podstawa i wysokość na kracie'
caption: 'Przejdź przewodnik, a potem przeciągaj końce odcinka. Trójkąt z zadania: A = (−2, 1), B = (6, 1), C = (2, 7), a H = (2, 1) to spodek wysokości.'
height: 460
params: { tryb: odleglosc, xmin: -4, xmax: 8, ymin: -2, ymax: 8 }
controls:
  - id: kierunek
    label: Odcinek
    type: choice
    value: poziomo
    options: [{ value: poziomo, label: poziomy }, { value: pionowo, label: pionowy }]
steps:
  - title: Podstawa AB
    text: '$A = (-2, 1)$ i $B = (6, 1)$ mają to samo $y$, więc $AB$ leży poziomo. Przez oś Y: $2 + 6 = 8$.'
    focus: odcinek
    state: { kierunek: poziomo, ax: -2, ay: 1, bx: 6, nazwy: AB }
  - title: Wysokość HC
    text: 'Z $C = (2, 7)$ schodzimy pionowo na prostą $y = 1$ do punktu $H = (2, 1)$: $h = 7 - 1 = 6$. Pole: $8 \cdot 6 : 2 = 24$.'
    focus: odcinek
    state: { kierunek: pionowo, ax: 2, ay: 1, by: 7, nazwy: HC }
  - title: Od A do H
    text: 'Od $A = (-2, 1)$ do $H = (2, 1)$ są $4$ kratki: $2 + 2 = 4$.'
    state: { kierunek: poziomo, ax: -2, ay: 1, bx: 2, nazwy: AH }
  - title: Od H do B
    text: 'Od $H$ do $B = (6, 1)$ też $4$ kratki. Wysokość trafia w środek podstawy, więc trójkąt $ABC$ jest równoramienny.'
    state: { kierunek: poziomo, ax: 2, ay: 1, bx: 6, nazwy: HB }
parts:
  - id: os-x
    name: Oś X
    text: 'Oś pozioma – pierwsza współrzędna mówi, ile kratek w prawo albo w lewo.'
  - id: os-y
    name: Oś Y
    text: 'Oś pionowa – druga współrzędna mówi, ile kratek w górę albo w dół.'
  - id: odcinek
    name: Odcinek
    text: 'Poziomy, gdy końce mają to samo $y$; pionowy, gdy mają to samo $x$. Długość to odległość między różnymi współrzędnymi.'
  - id: poczatek
    name: Początek układu
    text: 'Punkt $(0, 0)$ – tu przecinają się osie.'
```

## Fiszki mocy – najważniejsze zasady roku

```flashcards
title: Osiem złotych fiszek klasy V
cards:
  - { front: 'NWD i NWW – kiedy które?', back: 'NWD pomaga podzielić bez reszty na największe równe części; NWW wskazuje moment, kiedy dwa powtarzające się zdarzenia znów zgrają się razem.' }
  - { front: 'Dzielenie ułamków zwykłych', back: 'Podzielić przez ułamek to pomnożyć przez jego odwrotność: dzielnik odwracamy do góry nogami, a przed mnożeniem skracamy na krzyż!' }
  - { front: 'Suma kątów w trójkącie i czworokącie', back: 'W każdym trójkącie suma kątów wynosi 180°, a w każdym czworokącie 360° (bo czworokąt dzieli się przekątną na dwa trójkąty).' }
  - { front: 'Wzory na pola wielokątów', back: 'Równoległobok: a · h; trójkąt: (a · h) : 2; trapez: ((a + b) · h) : 2; romb: a · h lub (e · f) : 2.' }
  - { front: 'Adres punktu (x, y) w układzie współrzędnych', back: 'Najpierw pierwsza współrzędna x (w prawo lub w lewo od zera), a potem druga współrzędna y (w górę lub w dół).' }
  - { front: 'Szybkie procenty w pamięci', back: '50% to połowa (: 2), 25% to ćwierć (: 4), 10% to jedna dziesiąta (: 10), a 1% to jedna setna (: 100).' }
  - { front: 'Objętość prostopadłościanu i litry', back: 'V = a · b · c (w jednakowych jednostkach). Zapamiętaj: 1 dm³ = 1000 cm³ = 1 litr, a 1 m³ = 1000 litrów.' }
  - { front: 'Średnia arytmetyczna', back: 'Suma wszystkich danych podzielona przez ich liczbę – poziom wyrównanych słupków i punkt równowagi na osi.' }
```

## Szybka rozgrzewka

```match
title: Połącz wzór lub pojęcie z jego znaczeniem
pairs:
  - { left: '1 ar (1 a)', right: '100 m² (kwadrat 10 m × 10 m)' }
  - { left: '1 hektar (1 ha)', right: '10 000 m² (100 arów)' }
  - { left: '1 dm³', right: '1 litr (1000 cm³)' }
  - { left: '25% liczby', right: 'jedna czwarta tej liczby' }
  - { left: 'pole powierzchni sześcianu', right: '6 · a²' }
  - { left: 'objętość sześcianu', right: 'a³' }
```

## Sprawdzian roczny – jak korzystać?

Przygotuj kartkę w kratkę, długopis i pracuj spokojnie bez pośpiechu. Najpierw rozwiąż **Część 1** (osiem pytań zamkniętych – po jednym z każdego rozdziału!), a potem **Część 2** (trzy zadania otwarte z pełnymi rozwiązaniami do samodzielnego sprawdzenia). Na końcu zobaczysz tabelę wskazującą, co masz już opanowane na medal, a do czego warto jeszcze zajrzeć. Powodzenia!

## Część 1: Zadania zamknięte

```quiz
title: Sprawdzian roczny klasy V – osiem zadań (po 1 pkt)
questions:
  - question: 'Zadanie 1. Autobus linii 12 odjeżdża z pętli co $15$ minut, a autobus linii 18 co $20$ minut. Oba odjechały razem o $8{:}00$. O której godzinie znów odjadą razem?'
    options:
      - text: '$9{:}00$'
        correct: true
      - text: '$8{:}35$'
        feedback: 'Nie dodajemy czasów! Szukamy najmniejszej wspólnej wielokrotności $\text{NWW}(15, 20)$.'
      - text: '$8{:}40$'
        feedback: 'Po $40$ minutach odjedzie linia 18, ale $40$ nie dzieli się przez $15$.'
      - text: '$10{:}00$'
        feedback: 'Po $120$ minutach znów odjadą razem, ale wcześniej spotkają się już po $60$ minutach!'
    explanation: 'Wielokrotności $15$: $15, 30, 45, \mathbf{60}$. Wielokrotności $20$: $20, 40, \mathbf{60}$. Zatem $\text{NWW}(15, 20) = 60\text{ min} = 1\text{ h}$, czyli spotkają się o $9{:}00$.'
  - question: 'Zadanie 2. Ile wynosi wynik dzielenia $\frac{3}{4} : \frac{9}{8}$?'
    options:
      - text: '$\frac{2}{3}$'
        correct: true
      - text: '$\frac{27}{32}$'
        feedback: 'To wynik mnożenia $\frac{3}{4} \cdot \frac{9}{8}$. Przy dzieleniu trzeba odwrócić drugi ułamek!'
      - text: '$\frac{3}{2}$'
        feedback: 'Odwracamy drugi ułamek (dzielnik), a nie pierwszy: $\frac{3}{4} \cdot \frac{8}{9}$.'
      - text: '$\frac{1}{3}$'
        feedback: 'Skróć uważnie: $8 : 4 = 2$ w liczniku, $9 : 3 = 3$ w mianowniku – wychodzi $\frac{2}{3}$!'
    explanation: '$\frac{3}{4} : \frac{9}{8} = \frac{3}{4} \cdot \frac{8}{9} = \frac{1}{1} \cdot \frac{2}{3} = \frac{2}{3}$.'
  - question: 'Zadanie 3. Oblicz wartość wyrażenia $2{,}4 \cdot 0{,}5 + 1{,}8$.'
    options:
      - text: '$3$'
        correct: true
      - text: '$13{,}8$'
        feedback: 'W iloczynie $2{,}4 \cdot 0{,}5$ są łącznie dwa miejsca po przecinku: $24 \cdot 5 = 120$, więc $2{,}4 \cdot 0{,}5 = 1{,}20 = 1{,}2$!'
      - text: '$2{,}1$'
        feedback: 'Najpierw wykonaj mnożenie ($2{,}4 \cdot 0{,}5 = 1{,}2$), a dopiero potem dodaj $1{,}8$!'
      - text: '$4{,}2$'
        feedback: 'Pomnożyć przez $0{,}5$ to wziąć połowę: połowa z $2{,}4$ to $1{,}2$, a $1{,}2 + 1{,}8 = 3$.'
    explanation: 'Najpierw mnożenie: $2{,}4 \cdot 0{,}5 = 1{,}2$. Następnie dodawanie: $1{,}2 + 1{,}8 = 3$.'
  - question: 'Zadanie 4. W trójkącie równoramiennym kąt przy podstawie ma miarę $65^\circ$. Jaką miarę ma kąt między ramionami tego trójkąta?'
    options:
      - text: '$50^\circ$'
        correct: true
      - text: '$65^\circ$'
        feedback: '$65^\circ$ ma drugi kąt przy podstawie. Kąt między ramionami policz ze wzoru $180^\circ - 2 \cdot 65^\circ$.'
      - text: '$115^\circ$'
        feedback: 'Od $180^\circ$ trzeba odjąć OBA kąty przy podstawie ($65^\circ + 65^\circ = 130^\circ$), nie tylko jeden!'
      - text: '$40^\circ$'
        feedback: 'Sprawdź odejmowanie: $180^\circ - 130^\circ = 50^\circ$.'
    explanation: 'W trójkącie równoramiennym oba kąty przy podstawie są równe ($65^\circ$ i $65^\circ$). Trzeci kąt wynosi $180^\circ - 130^\circ = 50^\circ$.'
  - question: 'Zadanie 5. Trapez ma podstawy długości $10\text{ cm}$ i $6\text{ cm}$ oraz wysokość $5\text{ cm}$. Ile wynosi jego pole?'
    options:
      - text: '$40\text{ cm}^2$'
        correct: true
      - text: '$80\text{ cm}^2$'
        feedback: 'Pamiętaj o dzieleniu przez $2$ we wzorze na pole trapezu: $\frac{(a + b) \cdot h}{2}$!'
      - text: '$30\text{ cm}^2$'
        feedback: 'Najpierw dodajemy obie podstawy ($10 + 6 = 16$), potem mnożymy przez $5$ i dzielimy przez $2$.'
      - text: '$21\text{ cm}^2$'
        feedback: 'To suma podanych trzech liczb – pole obliczamy ze wzoru $\frac{(10 + 6) \cdot 5}{2}$.'
    explanation: '$P = \frac{(10 + 6) \cdot 5}{2} = \frac{16 \cdot 5}{2} = 8 \cdot 5 = 40\text{ cm}^2$.'
  - question: 'Zadanie 6. Rano termometr wskazywał $-6^\circ\text{C}$, a po południu $+5^\circ\text{C}$. O ile stopni wzrosła temperatura?'
    options:
      - text: 'o $11^\circ\text{C}$'
        correct: true
      - text: 'o $1^\circ\text{C}$'
        feedback: 'Od $-6$ do zera trzeba przejść $6$ stopni w górę, a od zera do $+5$ jeszcze $5$ stopni!'
      - text: 'o $10^\circ\text{C}$'
        feedback: 'Policz uważnie: $6 + 5 = 11$.'
      - text: 'o $-1^\circ\text{C}$'
        feedback: 'Temperatura wzrosła, więc zmiana jest dodatnia i wynosi $11^\circ\text{C}$.'
    explanation: 'Od $-6^\circ\text{C}$ do $0^\circ\text{C}$ jest $6^\circ\text{C}$, a od $0^\circ\text{C}$ do $+5^\circ\text{C}$ jest $5^\circ\text{C}$. Razem temperatura wzrosła o $6 + 5 = 11^\circ\text{C}$.'
  - question: 'Zadanie 7. Plecak kosztował $160\text{ zł}$, a jego cenę obniżono o $25\%$. Ile kosztuje plecak po obniżce?'
    options:
      - text: '$120\text{ zł}$'
        correct: true
      - text: '$40\text{ zł}$'
        feedback: '$40\text{ zł}$ to wysokość samego rabatu – odejmij go od starej ceny $160\text{ zł}$!'
      - text: '$135\text{ zł}$'
        feedback: '$25\%$ to jedna czwarta z $160\text{ zł}$ (czyli $40\text{ zł}$), a nie $25\text{ zł}$!'
      - text: '$140\text{ zł}$'
        feedback: 'Policz jedną czwartą ze $160$: $160 : 4 = 40$, a $160 - 40 = 120\text{ zł}$.'
    explanation: '$25\% = \frac{1}{4}$. Rabat wynosi $160 : 4 = 40\text{ zł}$, więc nowa cena to $160 - 40 = 120\text{ zł}$.'
  - question: 'Zadanie 8. Pełne akwarium w kształcie prostopadłościanu ma wymiary $5\text{ dm} \times 3\text{ dm} \times 4\text{ dm}$. Ile litrów wody się w nim mieści?'
    options:
      - text: '$60$ litrów'
        correct: true
      - text: '$94$ litry'
        feedback: '$94\text{ dm}^2$ to pole powierzchni całkowitej, a ilość wody to objętość ($a \cdot b \cdot c$)!'
      - text: '$48$ litrów'
        feedback: '$4 \cdot (5 + 3 + 4) = 48\text{ dm}$ to suma długości krawędzi, nie objętość.'
      - text: '$600$ litrów'
        feedback: 'Wymiary są już w decymetrach, a $1\text{ dm}^3 = 1\text{ litr}$, więc $5 \cdot 3 \cdot 4 = 60\text{ l}$!'
    explanation: '$V = 5\text{ dm} \cdot 3\text{ dm} \cdot 4\text{ dm} = 60\text{ dm}^3 = 60\text{ litrów}$.'
```

## Część 2: Zadania otwarte

Rozwiąż każde zadanie dokładnie na kartce, a dopiero potem odsłoń wzorcowe rozwiązanie i porównaj swój sposób myślenia.

```reveal
title: Zadanie otwarte 1 – oszczędności Mai (ułamki i procenty, 3 pkt)
prompt: |
  Maja zaoszczędziła w skarbonce $180\text{ zł}$. Za $\frac{1}{3}$ tej kwoty kupiła wymarzoną książkę przygodową, a za $20\%$ kwoty, która jej **została**, kupiła zestaw kolorowych pisaków.  
  a) Ile kosztowała książka?  
  b) Ile kosztowały pisaki?  
  c) Ile złotych zostało Mai w skarbonce?
hint: 'Uważaj na słowo „została” w podpunkcie (b)! Najpierw odejmij cenę książki od $180\text{ zł}$, a dopiero z reszty policz $20\%$ (najprościej: policz $10\%$ i pomnóż przez $2$).'
answer: |
  **a) Cena książki:** $\frac{1}{3} \cdot 180\text{ zł} = 180 : 3 = \mathbf{60\text{ zł}}$.  
  Po zakupie książki Mai zostało: $180 - 60 = 120\text{ zł}$.  
  **b) Cena pisaków ($20\%$ ze $120\text{ zł}$):** $10\%$ ze $120\text{ zł}$ to $12\text{ zł}$, więc $20\%$ to $2 \cdot 12 = \mathbf{24\text{ zł}}$.  
  **c) Reszta w skarbonce:** $120 - 24 = \mathbf{96\text{ zł}}$.  
  *Samosprawdzenie:* $60 + 24 + 96 = 180\text{ zł}$ – wszystko się zgadza!
```

```reveal
title: Zadanie otwarte 2 – trójkąt w układzie współrzędnych (4 pkt)
prompt: |
  W układzie współrzędnych (przyjmij, że $1$ jednostka $= 1\text{ cm}$) zaznaczono trzy punkty: $A = (-2, 1)$, $B = (6, 1)$ oraz $C = (2, 7)$.  
  a) Oblicz długość podstawy $AB$ oraz długość wysokości opuszczonej z wierzchołka $C$ na bok $AB$.  
  b) Oblicz pole trójkąta $ABC$.  
  c) Sprawdź, czy trójkąt $ABC$ jest równoramienny, i krótko uzasadnij odpowiedź.
hint: 'Punkty $A$ i $B$ mają tę samą drugą współrzędną ($y = 1$), więc odcinek $AB$ leży poziomo. Jego długość to odległość na osi $x$ od $-2$ do $6$, a wysokość to odległość w pionie od $y = 1$ do $y = 7$.'
answer: |
  **a) Podstawa i wysokość:**  
  Długość podstawy $AB$: od $x = -2$ do $x = 0$ są $2$ jednostki, a od $0$ do $6$ jest $6$ jednostek, więc $\lvert AB \rvert = 2 + 6 = \mathbf{8\text{ cm}}$.  
  Wysokość z punktu $C = (2, 7)$ prostopadła do prostej $y = 1$: $h = 7 - 1 = \mathbf{6\text{ cm}}$.  
  **b) Pole trójkąta $ABC$:** $P = \frac{a \cdot h}{2} = \frac{8 \cdot 6}{2} = \frac{48}{2} = \mathbf{24\text{ cm}^2}$.  
  **c) Rodzaj trójkąta:** Środek odcinka $AB$ ma współrzędną $x = 2$ (od $-2$ do $2$ są $4$ jednostki i od $2$ do $6$ również $4$ jednostki). Ponieważ wierzchołek $C = (2, 7)$ leży dokładnie pionowo nad środkiem podstawy $AB$, ramiona $AC$ i $BC$ są symetryczne i jednakowej długości – trójkąt $ABC$ **jest równoramienny**!
```

```reveal
title: Zadanie otwarte 3 – skrzynka na ziarno i zimowy karmnik (4 pkt)
prompt: |
  Filip zbudował z drewna otwartą skrzynkę (bez wieczka) na ziarno dla ptaków o wymiarach $4\text{ dm} \times 2{,}5\text{ dm} \times 3\text{ dm}$ (podstawa $4\text{ dm} \times 2{,}5\text{ dm}$, wysokość $3\text{ dm}$).  
  a) Ile litrów ziarna zmieści się w pełnej skrzynce?  
  b) Jakie jest pole zewnętrznej powierzchni tej otwartej skrzynki (do pomalowania lakierem)?  
  c) Przez $5$ zimowych dni ptaki zjadały ze szkolnego karmnika kolejno: $1{,}2\text{ l}$, $1{,}5\text{ l}$, $1{,}8\text{ l}$, $1{,}4\text{ l}$ oraz $1{,}6\text{ l}$ ziarna. Oblicz średnie dzienne zużycie ziarna i sprawdź, na ile dni wystarczy pełna skrzynka Filipa.
hint: '(a) Pomnóż wymiary w decymetrach ($1\text{ dm}^3 = 1\text{ l}$). (b) Policz $5$ ścian – bez górnego wieczka! (c) Pogrupuj ułamki w pełne całości: $1{,}2 + 1{,}8$ i $1{,}4 + 1{,}6$.'
answer: |
  **a) Pojemność skrzynki:** $V = 4 \cdot 2{,}5 \cdot 3 = 10 \cdot 3 = \mathbf{30\text{ dm}^3 = 30\text{ litrów}}$.  
  **b) Pole powierzchni (5 ścian bez wieczka):**  
  – dno: $4 \cdot 2{,}5 = 10\text{ dm}^2$,  
  – przód i tył: $2 \cdot (4 \cdot 3) = 24\text{ dm}^2$,  
  – lewy i prawy bok: $2 \cdot (2{,}5 \cdot 3) = 15\text{ dm}^2$.  
  Razem: $10 + 24 + 15 = \mathbf{49\text{ dm}^2}$.  
  **c) Średnia i liczba dni:**  
  Suma z pięciu dni: $(1{,}2 + 1{,}8) + (1{,}4 + 1{,}6) + 1{,}5 = 3{,}0 + 3{,}0 + 1{,}5 = 7{,}5\text{ l}$.  
  Średnie dzienne zużycie: $7{,}5 : 5 = \mathbf{1{,}5\text{ litra}}$.  
  Pełna skrzynka ($30\text{ l}$) wystarczy na: $30 : 1{,}5 = 300 : 15 = \mathbf{20\text{ dni}}$! *(Sprawdzenie: $20 \cdot 1{,}5 = 30\text{ l}$.)*
```

## Co warto powtórzyć przed klasą VI?

Sprawdź swoje wyniki z obu części – jeśli któreś zadanie wymagało chwili zawahania, w tabeli od razu znajdziesz właściwy rozdział do szybkiej powtórki:

| Numer zadania | Czego dotyczyło? | Gdzie szukać powtórki? |
|---|---|---|
| Zad. 1 | NWD i NWW | Rozdział 1 – *Podzielność i liczby pierwsze* |
| Zad. 2 i Otw. 1 | ułamki zwykłe, dzielenie, ułamek liczby | Rozdział 2 – *Ułamki zwykłe – wszystkie działania* |
| Zad. 3 i Otw. 3c | działania na ułamkach dziesiętnych | Rozdział 3 – *Ułamki dziesiętne – mnożenie, dzielenie i zakupy* |
| Zad. 4 i Otw. 2c | kąty w trójkącie, trójkąt równoramienny | Rozdział 4 – *Kąty, trójkąty i czworokąty* |
| Zad. 5 i Otw. 2b | pole trapezu i pole trójkąta | Rozdział 5 – *Pola wielokątów i jednostki pola* |
| Zad. 6 i Otw. 2a | liczby ujemne i układ współrzędnych | Rozdział 6 – *Liczby całkowite i układ współrzędnych* |
| Zad. 7 i Otw. 1b | obliczanie procentu i obniżki ceny | Rozdział 7 – *Procenty, pierwsze równania i prędkość* |
| Zad. 8 i Otw. 3 | objętość, pole powierzchni, litry i średnia | Rozdział 8 – *Bryły, objętość i średnia arytmetyczna* |

## Podsumowanie

- W klasie V udało się połączyć **arytmetykę** (podzielność, ułamki zwykłe i dziesiętne, liczby całkowite, procenty) z **geometrią** (kąty, wielokąty, pola, układ współrzędnych, bryły i objętość) oraz **pracą z danymi** (średnia arytmetyczna i budżet).
- Najlepsza strategia w zadaniach złożonych to dzielenie problemu na krótkie kroki, dbanie o **jednakowe jednostki** i szybkie **sprawdzanie sensu wyniku**.
- Gratulacje za cały rok pracy – z takim fundamentem wejdziesz do klasy VI z prawdziwą pewnością siebie!
