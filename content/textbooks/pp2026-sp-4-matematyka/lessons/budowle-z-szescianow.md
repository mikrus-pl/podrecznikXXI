---
title: "Budowle z sześcianów – ćwiczymy wyobraźnię"
requirements: ["kl4-6.4.18", "kl4-6.6.3.c"]
minutes: 45
status: szkic
goals:
  - policzysz wszystkie sześciany w budowli, uwzględniając kostki niewidoczne z przodu,
  - odczytasz i zapiszesz budowlę za pomocą planu z góry (wysokości kolumn),
  - obliczysz, ile sześcianów brakuje do uzupełnienia budowli do pełnego prostopadłościanu lub większego sześcianu,
  - rozważysz wszystkie możliwe przypadki ułożenia kilku sześcianów.
keywords: [budowle z sześcianów, ukryte kostki, plan z góry, warstwy, wyobraźnia przestrzenna, wszystkie przypadki]
---

## Zamek z klocków, który oszukuje oczy

Nina i Staś zbudowali na dywanie schodki z jednakowych drewnianych sześcianów. Nina zrobiła zdjęcie z przodu i pokazała je bratu. Staś policzył wszystkie kostki widoczne na zdjęciu i zawołał: „Jest ich 7!”.

Nina uśmiechnęła się i rozebrała budowlę po kolei. Okazało się, że kostek było **10**, a nie 7! Trzy kostki schowały się w tylnym rzędzie na dolnych piętrach, zasłonięte przez kostki stojące z przodu, z boku i nad nimi.

```scene
model: matematyka/budowla-z-szescianow
title: Schodki Niny
caption: Obracaj budowlę palcem albo myszą. Licznik pokazuje, ile kostek widać z miejsca, z którego akurat patrzysz.
height: 440
params: { plan: "321/211", kartka: false }
controls:
  - { id: rentgen, label: Rentgen, type: toggle, value: false }
  - { id: rozsun, label: Rozsuń piętra, type: toggle, value: false }
  - id: licznik
    label: Licznik
    type: choice
    value: brak
    options:
      - { value: brak, label: ukryty }
      - { value: widac, label: ile widać }
      - { value: razem, label: ile jest }
steps:
  - title: Zdjęcie Niny
    text: Tak wyglądają schodki z przodu, trochę z prawej strony. Policz kostki, które widzisz, i zapamiętaj wynik.
    state: { rentgen: false, rozsun: false, licznik: brak }
  - title: Ile widać?
    text: Scena policzyła to samo co Ty – każdą kostkę, której choć kawałek widać z tego miejsca.
    state: { rentgen: false, rozsun: false, licznik: widac }
  - title: Rentgen
    text: Prześwietlamy budowlę. Trzy zielone kostki są całkiem zasłonięte – stoją w tylnym rzędzie, a z przodu, z boku i z góry zakrywają je inne kostki.
    state: { rentgen: true, rozsun: false, licznik: widac }
  - title: Ile jest naprawdę?
    text: Wszystkich kostek jest 10. Kostka na 2. piętrze nie wisi w powietrzu – pod nią muszą stać dwie następne.
    state: { rentgen: true, rozsun: false, licznik: razem }
  - title: Obejdź budowlę
    text: Wyłącz rentgen, ustaw licznik na „ile widać” i obracaj model. Z niektórych stron widać więcej kostek, z innych mniej. Dlatego nie liczymy „na oko”.
    state: { rentgen: false, rozsun: false, licznik: widac }
parts:
  - id: budowla
    name: Budowla
    text: Dziesięć jednakowych sześcianów. Każdy stoi na stole albo na innym sześcianie.
  - id: ukryte
    name: Ukryte kostki
    text: Kostki, których z danego miejsca nie widać wcale. Rentgen pokazuje je na zielono.
```

Kiedy budujemy z sześcianów na podłodze, działa ważna zasada przyrody: **grawitacja**. Żaden klocek na wyższym piętrze nie potrafi wisieć w powietrzu!

```callout
kind: uwaga
title: Nie zapominaj o ukrytych kostkach!
text: 'Jeśli widzisz kostkę stojącą na **2. piętrze** (w trzeciej warstwie od dołu), to pod nią muszą znajdować się jeszcze **2 kostki** (na parterze i na 1. piętrze) – nawet jeśli z przodu w ogóle ich nie widać!'
```

## Dwa niezawodne sposoby liczenia kostek

Żeby nigdy nie przeoczyć ukrytych sześcianów, matematycy i architekci używają dwóch sprytnych metod: **liczenia warstwami** albo **planu z góry** (metody kolumn).

Zobaczmy obie metody na schodkach Niny. Wyobraź sobie podstawę podzieloną na 2 rzędy po 3 kwadratowe pola (tył i przód). W każdym polu stoi wieża z kilku kostek – wpiszmy jej wysokość w kratkę!

```scene
model: matematyka/budowla-z-szescianow
title: Plan z góry i dwa sposoby liczenia
caption: Kartka przed budowlą to plan z góry. Kliknij pole planu, żeby dołożyć kostkę – po czwartej pole wraca do zera.
height: 470
params: { plan: "321/211", licznik: brak }
controls:
  - id: licz
    label: Licz
    type: choice
    value: brak
    options:
      - { value: brak, label: bez liczenia }
      - { value: slupki, label: słupkami }
      - { value: warstwy, label: warstwami }
  - { id: rozsun, label: Rozsuń piętra, type: toggle, value: false }
  - { id: rentgen, label: Rentgen, type: toggle, value: false }
steps:
  - title: Plan z góry
    text: Przed budowlą leży kartka. Każde pole to miejsce jednego słupka, a liczba mówi, ile kostek stoi w nim jedna na drugiej.
    state: { licz: brak, rozsun: false, rentgen: false }
  - title: Liczymy słupkami
    text: Dodajemy liczby z planu. W tylnym rzędzie 3 + 2 + 1 = 6, w przednim 2 + 1 + 1 = 4. Razem 10.
    state: { licz: slupki, rozsun: false, rentgen: false }
  - title: Liczymy warstwami
    text: Rozsuwamy piętra, żeby zobaczyć każde osobno. Na parterze jest 6 kostek, na 1. piętrze 3, na 2. piętrze 1. Razem znów 10.
    state: { licz: warstwy, rozsun: true, rentgen: false }
  - title: Zmień budowlę
    text: Klikaj pola planu. Budowla rośnie, a rachunek zmienia się razem z nią. Ułóż budowlę „tył 3, 3, 0 · przód 2, 1, 0” i sprawdź, czy ma 9 kostek.
    state: { licz: slupki, rozsun: false, rentgen: false }
parts:
  - id: plan
    name: Plan z góry
    text: Tabelka wysokości słupków. Zero oznacza puste pole. Kliknięcie pola dokłada kostkę.
  - id: budowla
    name: Budowla
    text: Każdy słupek stoi dokładnie nad swoim polem planu.
  - id: ukryte
    name: Ukryte kostki
    text: Plan z góry „widzi” także kostki, których z przodu nie widać – liczba w polu liczy cały słupek.
```

| | Lewa kolumna | Środkowa kolumna | Prawa kolumna |
|---|:---:|:---:|:---:|
| **Rząd tylny** | 3 | 2 | 1 |
| **Rząd przedni** | 2 | 1 | 1 |

Taka tabelka z liczbami to **plan budowli z góry**. Liczba w kratce mówi, ile kostek stoi jedna na drugiej w tym miejscu (0 oznacza puste pole).

```steps
title: Jak policzyć kostki w budowli Niny?
steps:
  - icon: 🗺️
    title: 'Sposób 1: Metoda kolumn (plan z góry)'
    text: 'Dodajemy po prostu wysokości wszystkich wież z planu z góry! W tylnym rzędzie stoi $3 + 2 + 1 = 6$ kostek. W przednim rzędzie stoi $2 + 1 + 1 = 4$ kostki. Razem: $6 + 4 = 10$ kostek.'
  - icon: 🍰
    title: 'Sposób 2: Metoda warstw (pięter)'
    text: 'Kroimy budowlę w myślach jak tort na poziome piętra. **Parter** (warstwa 1): na wszystkich 6 polach stoi co najmniej 1 kostka, więc mamy **6 kostek**. **1. piętro** (warstwa 2): sięgają tam tylko trzy pola (o wysokościach 3, 2 i 2), więc mamy **3 kostki**. **2. piętro** (warstwa 3): sięga tam tylko jedno pole (o wysokości 3), więc mamy **1 kostkę**.'
  - icon: ✅
    title: Sprawdzenie
    text: 'Dodajemy warstwy: $6 + 3 + 1 = 10$ kostek. Oba sposoby dały dokładnie ten sam wynik! A trzy kostki, których Staś nie widział na zdjęciu, stoją w tylnym rzędzie: dwie pod czubkiem najwyższej wieży (3) i jedna na parterze środkowej wieży (2).'
done: Ten sposób jest niezawodny!
```

```callout
kind: wskazowka
title: Którą metodę wybrać?
text: '**Metoda kolumn** (plan z góry) jest błyskawiczna, gdy widzisz czubki wszystkich wież. **Metoda warstw** świetnie działa przy schodkach i piramidkach. Najlepiej policzyć jedną metodą, a drugą zrobić szybkie sprawdzenie!'
```

## Pełne sześciany i dopełnianie do pudełka

Czasem budujemy z małych kostek duży, pełny prostopadłościan albo duży sześcian – bez żadnych dziur w środku. Ile kostek wtedy potrzeba?

- **Sześcian $2 \times 2 \times 2$**: na parterze leżą $2 \cdot 2 = 4$ kostki. Kładziemy $2$ takie warstwy, więc razem mamy $4 \cdot 2 = 8$ kostek.
- **Sześcian $3 \times 3 \times 3$**: na parterze leży $3 \cdot 3 = 9$ kostek. Kładziemy $3$ takie warstwy, więc razem mamy $9 \cdot 3 = 27$ kostek!

A ile kostek musiałaby dołożyć Nina do swoich schodków ($10$ kostek), żeby uzupełnić je do pełnego prostopadłościanu $3 \times 2 \times 3$?

```derivation
title: 'Dopełnianie schodków Niny do pełnego pudełka $3 \times 2 \times 3$'
intro: 'Najpierw obliczamy, ile kostek mieści się w całym pudełku $3 \times 2 \times 3$, a potem odejmujemy kostki już ustawione przez Ninę.'
steps:
  - label: 'Krok 1 – Ile kostek leży na parterze?'
    eq: '3 \cdot 2 = 6'
    op: 'Mnożymy liczbę kostek na parterze przez $3$ warstwy'
    why: 'Pudełko ma wysokość $3$ pięter, a w każdej warstwie mieści się dokładnie tyle samo kostek co na parterze.'
  - label: 'Krok 2 – Ile kostek mieści pełny prostopadłościan?'
    eq: '6 \cdot 3 = 18'
    op: 'Odejmujemy $10$ kostek już ustawionych przez Ninę'
    why: 'Różnica między pełnym pudełkiem a gotową budowlą pokaże, ile kostek jeszcze brakuje.'
  - label: 'Krok 3 – Brakujące kostki'
    eq: '18 - 10 = 8'
result: 'Aby powstał pełny prostopadłościan $3 \times 2 \times 3$, Nina musiałaby dołożyć **$8$ kostek**.'
```

```scene
model: matematyka/budowla-z-szescianow
title: Ile brakuje do pełnego pudełka?
caption: Przełącznik „Dopełnij” dorysowuje na niebiesko kostki, których brakuje do pełnego prostopadłościanu.
height: 470
params: { licznik: razem }
controls:
  - id: plan
    label: Budowla
    type: choice
    value: "22/22"
    options:
      - { value: "22/22", label: sześcian 2×2×2 }
      - { value: "333/333/333", label: sześcian 3×3×3 }
      - { value: "321/211", label: schodki Niny }
      - { value: "321/210/100", label: piramidka }
      - { value: "222/211/110", label: budowla Stasia }
  - { id: dopelnij, label: Dopełnij do pudełka, type: toggle, value: false }
  - { id: rozsun, label: Rozsuń piętra, type: toggle, value: false }
steps:
  - title: Sześcian 2 × 2 × 2
    text: Na parterze leżą 2 · 2 = 4 kostki. Warstwy są dwie, więc razem 4 · 2 = 8 kostek.
    state: { plan: "22/22", dopelnij: false, rozsun: true, licz: warstwy }
  - title: Sześcian 3 × 3 × 3
    text: Na parterze leży 3 · 3 = 9 kostek, a warstwy są trzy. Razem 9 · 3 = 27 kostek.
    state: { plan: "333/333/333", dopelnij: false, rozsun: true, licz: warstwy }
  - title: Schodki w pudełku
    text: Schodki Niny mieszczą się w pudełku 3 × 2 × 3. Niebieskie kostki pokazują, czego brakuje – 18 − 10 = 8.
    state: { plan: "321/211", dopelnij: true, rozsun: false, licz: brak }
  - title: Piramidka w rogu
    text: To piramidka z zadania 1. Policz najpierw w zeszycie, ile kostek brakuje do sześcianu 3 × 3 × 3, a potem przełącz „Dopełnij”.
    state: { plan: "321/210/100", dopelnij: false, rozsun: false, licz: brak }
parts:
  - id: budowla
    name: Budowla
    text: Kostki, które już stoją.
  - id: dopelnienie
    name: Brakujące kostki
    text: Tyle trzeba dołożyć, żeby powstał pełny prostopadłościan – liczba kostek w pudełku minus liczba kostek w budowli.
  - id: plan
    name: Plan z góry
    text: W pełnym pudełku we wszystkich polach planu stoi ta sama liczba.
```

```callout
kind: ciekawostka
title: Tajemnica środka kostki Rubika
text: 'Klasyczna kostka Rubika ma kształt sześcianu $3 \times 3 \times 3$, więc tworzy ją $3 \cdot 3 \cdot 3 = 27$ małych sześcianów. Z zewnątrz widać jednak tylko **26** z nich – jeden mały sześcian jest schowany w samym sercu kostki i nigdy go nie widać (w prawdziwej zabawce w tym miejscu siedzi mechanizm obrotowy)!'
```

## Rozważamy wszystkie przypadki

Wyobraź sobie, że masz **3 jednakowe sześciany** i sklejasz je ze sobą całymi ścianami. Ile **różnych** budowli potrafisz z nich ułożyć? (Jeśli jedną budowlę da się obrócić tak, by wyglądała dokładnie jak druga, uznajemy je za tę samą budowlę.)

Żeby żadnego kształtu nie pominąć ani nie policzyć dwa razy, sprawdzajmy systematycznie – przypadek po przypadku!

```scene
model: matematyka/budowla-z-szescianow
title: Budowle z trzech sześcianów
caption: Kliknięcie pola planu stawia kostkę, a drugie kliknięcie ją zabiera. Obracaj budowle i porównuj kształty.
height: 440
params: { licznik: razem, maks: 1 }
controls:
  - id: plan
    label: Budowla
    type: choice
    value: "11"
    options:
      - { value: "11", label: 2 kostki }
      - { value: "111", label: słupek }
      - { value: "11/10", label: litera L }
      - { value: "3", label: wieża }
steps:
  - title: Dwie kostki
    text: Dwa sześciany sklejone całymi ścianami zawsze dają ten sam klocek.
    state: { plan: "11" }
  - title: Trzecia na końcu
    text: Doklejamy trzeci sześcian w tej samej linii. Powstaje słupek. To pierwszy przypadek.
    state: { plan: "111" }
  - title: Trzecia z boku
    text: Doklejamy trzeci sześcian z boku, pod kątem prostym. Powstaje litera L. To drugi przypadek.
    state: { plan: "11/10" }
  - title: A wieża?
    text: Trzy kostki jedna na drugiej wyglądają inaczej. Obróć jednak model w myślach – to ten sam słupek, tylko postawiony pionowo. Nie liczymy go drugi raz.
    state: { plan: "3" }
  - title: Cztery kostki na płasko
    text: Teraz zadanie 3. Klikaj pola planu, żeby przestawiać kostki. Pilnuj, żeby zawsze były 4. Znajdź wszystkie 5 kształtów.
    state: { plan: "1111/0000/0000" }
parts:
  - id: budowla
    name: Budowla
    text: Budowle, które różnią się tylko obrotem, to ta sama budowla.
  - id: plan
    name: Plan z góry
    text: Tu przestawiasz kostki. Jedno pole to jedna kostka na parterze.
```

```steps
title: Wszystkie budowle z 3 sześcianów
steps:
  - icon: 1️⃣
    text: 'Zacznij od **2 sześcianów**. Sklejone całymi ścianami zawsze tworzą ten sam klocek: prosty pasek $2 \times 1$.'
  - icon: 2️⃣
    text: 'Teraz doklej **3. sześcian** do jednego z końców paska, w tej samej linii. Powstaje **prosty słupek $3 \times 1$** (przypadek 1).'
  - icon: 3️⃣
    text: 'A jeśli dokleisz 3. sześcian z boku paska (pod kątem prostym)? Powstaje **narożnik w kształcie litery L** (przypadek 2).'
  - title: Czy istnieje trzeci kształt?
    text: 'Nie! Pasek $2 \times 1$ ma tylko ściany „na końcach” (dają słupek) i ściany „po bokach” (wszystkie dają taką samą literę L po obróceniu). Z 3 sześcianów powstają więc **dokładnie 2 różne budowle**.'
done: Rozważono wszystkie przypadki!
```

## Twoja kolej

```match
title: Połącz plan z góry (dwa rzędy liczb) z łączną liczbą kostek
pairs:
  - { left: 'tył: 2, 2 | przód: 2, 2', right: '8 kostek (sześcian 2×2×2)' }
  - { left: 'tył: 3, 2, 1 | przód: 2, 1, 1', right: '10 kostek' }
  - { left: 'tył: 3, 3 | przód: 2, 1', right: '9 kostek' }
  - { left: 'tył: 4, 2, 0 | przód: 3, 2, 1', right: '12 kostek' }
```

```order
task: Ułóż budowle od najmniejszej do największej liczby użytych sześcianów.
items:
  - 'pełny sześcian 2×2×2'
  - 'prostopadłościan 3×2×2'
  - 'prostopadłościan 4×2×2'
  - 'pełny sześcian 3×3×3'
```

```reveal
title: Zadanie 1 – narożna piramidka
prompt: 'Nina zbudowała piramidkę w rogu pokoju. Jej plan z góry (3 rzędy po 3 pola) wygląda tak: rząd tylny: 3, 2, 1; rząd środkowy: 2, 1, 0; rząd przedni: 1, 0, 0. Ile wszystkich sześcianów użyła Nina? Ile kostek musiałaby dołożyć, aby powstał pełny sześcian $3 \times 3 \times 3$?'
hint: 'Policz sumę liczb z planu z góry, a potem odejmij ją od liczby kostek w sześcianie $3 \times 3 \times 3$ (27).'
steps:
  - label: 'Krok 1 – Sumujemy kostki w każdym rzędzie planu'
    eq: '(3 + 2 + 1) + (2 + 1 + 0) + (1 + 0 + 0)'
    op: 'Obliczamy sumy w kolejnych rzędach'
    why: 'Dodajemy wysokości wież rząd po rzędzie: w tylnym stoi $6$ kostek, w środkowym $3$, a w przednim $1$.'
  - eq: '6 + 3 + 1 = 10'
    note: 'Sprawdzenie warstwami: parter $6$, $1.$ piętro $3$, $2.$ piętro $1$ – razem też $10$ kostek.'
    op: 'Obliczamy liczbę kostek w pełnym sześcianie $3 \times 3 \times 3$'
    why: 'Aby policzyć, ile kostek brakuje, najpierw sprawdzamy, ile kostek mieści cały sześcian.'
  - label: 'Krok 2 – Pełny sześcian $3 \times 3 \times 3$'
    eq: '3 \cdot 3 \cdot 3 = 27'
    op: 'Odejmujemy liczbę kostek w piramidce od pełnego sześcianu'
    why: 'Różnica pokaże, ile sześcianów trzeba jeszcze dołożyć, żeby wypełnić całą bryłę.'
  - label: 'Krok 3 – Brakujące kostki'
    eq: '27 - 10 = 17'
result: 'Nina użyła **$10$ sześcianów**, a do zbudowania pełnego sześcianu $3 \times 3 \times 3$ musiałaby dołożyć **$17$ kostek**.'
```

```reveal
title: Zadanie 2 – dopełniamy do prostopadłościanu
prompt: 'Staś ułożył budowlę, której plan z góry (3 na 3 pola) to: rząd tylny: 2, 2, 2; rząd środkowy: 2, 1, 1; rząd przedni: 1, 1, 0. Ile sześcianów ma budowla Stasia? Ile kostek brakuje, aby wypełnić cały prostopadłościan o wymiarach $3 \times 3 \times 2$?'
hint: 'W prostopadłościanie $3 \times 3 \times 2$ na każdym z 9 pól powinny stać dokładnie 2 kostki.'
steps:
  - label: 'Krok 1 – Liczymy kostki w budowli Stasia'
    eq: '(2 + 2 + 2) + (2 + 1 + 1) + (1 + 1 + 0)'
    op: 'Dodajemy kostki w poszczególnych rzędach'
    why: 'W tylnym rzędzie jest $6$ kostek, w środkowym $4$, a w przednim $2$.'
  - eq: '6 + 4 + 2 = 12'
    op: 'Obliczamy liczbę kostek w pełnym prostopadłościanie $3 \times 3 \times 2$'
    why: 'Na każdym z $9$ pól podstawy stoją po $2$ kostki, więc mnożymy wszystkie trzy wymiary.'
  - label: 'Krok 2 – Pełny prostopadłościan $3 \times 3 \times 2$'
    eq: '3 \cdot 3 \cdot 2 = 18'
    op: 'Odejmujemy kostki Stasia od pełnego prostopadłościanu'
    why: 'Dzięki temu znajdziemy liczbę brakujących sześcianów.'
  - label: 'Krok 3 – Brakujące kostki'
    eq: '18 - 12 = 6'
result: 'Budowla Stasia ma **$12$ sześcianów**, a do pełnego prostopadłościanu $3 \times 3 \times 2$ brakuje **$6$ kostek**.'
```

```reveal
title: Zadanie 3 – wszystkie jednowarstwowe budowle z 4 kostek
prompt: 'Masz 4 jednakowe sześciany i układasz je płasko na stole (wszystkie na parterze), sklejone całymi ścianami. Jeśli dwa kształty można obrócić albo odwrócić na drugą stronę tak, aby się pokryły, liczymy je jako jeden kształt. Ile różnych kształtów potrafisz ułożyć? Opisz każdy z nich!'
hint: 'Zacznij od dwóch możliwych budowli z 3 kostek (pasek 3×1 oraz litera L) i sprawdzaj po kolei wszystkie miejsca, gdzie da się dokleić 4. kostkę.'
answer: 'Powstaje dokładnie **5 różnych kształtów** (dobrze znanych z gry Tetris!): (1) **prosty pasek** $4 \times 1$, (2) **kwadrat** $2 \times 2$, (3) **litera T** (pasek 3 + kostka przy środkowej), (4) **litera L** (pasek 3 + kostka na końcu pod kątem prostym), (5) **zygzak / schodek** (dwie pary przesunięte o jedno pole). Wszystkie inne przyłożenia po obróceniu lub odwróceniu dają jeden z tych pięciu kształtów!'
```

## Sprawdź się

```quiz
title: Pięć pytań o budowle z sześcianów
questions:
  - question: Ile małych sześcianów potrzeba do zbudowania pełnego sześcianu o krawędzi złożonej z 3 kostek (3×3×3)?
    options:
      - text: '27'
        correct: true
      - text: '9'
        feedback: '9 kostek to tylko jedna warstwa (parter 3×3), a taki sześcian ma 3 warstwy!'
      - text: '18'
        feedback: '18 kostek dałoby tylko dwie warstwy, czyli prostopadłościan 3×3×2.'
      - text: '12'
        feedback: '12 to liczba krawędzi sześcianu, nie liczba kostek w środku.'
    explanation: |
      Każda warstwa ma kształt kwadratu $3 \times 3$:

      $$
      3 \cdot 3 = 9
      $$

      Takich warstw są $3$, więc razem potrzebujemy:

      $$
      3 \cdot 9 = 27
      $$

      Pełny sześcian $3 \times 3 \times 3$ składa się z $27$ kostek.
  - question: 'Plan z góry pewnej budowli ma dwa rzędy: rząd tylny to 3, 2, 2, a rząd przedni to 1, 1, 0. Ile sześcianów tworzy tę budowlę?'
    options:
      - text: '9'
        correct: true
      - text: '6'
        feedback: '6 to liczba wszystkich pól tabeli (w tym pustego), a nie suma wysokości wież.'
      - text: '5'
        feedback: '5 to tylko liczba kostek na samym parterze (tyle pól jest niepustych).'
      - text: '10'
        feedback: 'Policz jeszcze raz: $3 + 2 + 2 = 7$ w tylnym rzędzie oraz $1 + 1 + 0 = 2$ w przednim.'
    explanation: |
      Dodajemy liczby z obu rzędów planu z góry:

      $$
      (3 + 2 + 2) + (1 + 1 + 0) = 7 + 2
      $$

      $$
      7 + 2 = 9
      $$

      Budowla składa się z $9$ kostek.
  - question: 'Ile kostek stoi na 1. piętrze (w drugiej warstwie od dołu) w budowli z poprzedniego pytania (tył: 3, 2, 2; przód: 1, 1, 0)?'
    options:
      - text: '3'
        correct: true
      - text: '5'
        feedback: '5 kostek stoi na parterze (w pierwszej warstwie).'
      - text: '1'
        feedback: '1 kostka stoi na samym szczycie (na 2. piętrze, w trzeciej warstwie).'
      - text: '7'
        feedback: '7 to suma wszystkich kostek w tylnym rzędzie, we wszystkich trzech warstwach.'
    explanation: 'Do 1. piętra (wysokość co najmniej 2) sięgają tylko trzy pola z tylnego rzędu: 3, 2 i 2 – razem 3 kostki.'
  - question: Ile różnych budowli (nie licząc obrotów) da się ułożyć z 3 sześcianów sklejonych całymi ścianami?
    options:
      - text: '2'
        correct: true
      - text: '1'
        feedback: 'Poza prostym słupkiem 3×1 można jeszcze zgiąć trzeci klocek pod kątem prostym (litera L).'
      - text: '3'
        feedback: 'Jeśli dwie litery L różnią się tylko obróceniem w przestrzeni, to jest ta sama budowla.'
      - text: '6'
        feedback: 'Z trzech sześcianów powstają tylko słupek 3×1 oraz litera L.'
  - question: 'Zaznacz WSZYSTKIE budowle, które składają się dokładnie z 12 sześcianów.'
    multiple: true
    options:
      - text: 'pełny prostopadłościan 3×2×2'
        correct: true
      - text: 'pełny prostopadłościan 4×3×1'
        correct: true
      - text: 'pełny sześcian 2×2×2'
        feedback: 'Sześcian 2×2×2 ma $2 \cdot 2 \cdot 2 = 8$ kostek.'
      - text: 'budowla o planie z góry: tył 3, 3; przód 3, 3'
        correct: true
    explanation: |
      Sprawdzamy liczbę kostek w każdej z trzech poprawnych budowli:

      $$
      3 \cdot 2 \cdot 2 = 12
      $$

      $$
      4 \cdot 3 \cdot 1 = 12
      $$

      $$
      3 + 3 + 3 + 3 = 12
      $$

      Ostatnia budowla to pełny prostopadłościan $2 \times 2 \times 3$.
```

## Podsumowanie

- Licząc sześciany w budowli, pamiętaj o **ukrytych kostkach** pod wyższymi piętrami – klocki nie wiszą w powietrzu!
- Dwie niezawodne metody liczenia to **metoda kolumn (plan z góry)** oraz **metoda warstw (pięter)**.
- Pełny sześcian $2 \times 2 \times 2$ ma **8 kostek**, a pełny sześcian $3 \times 3 \times 3$ ma **27 kostek** (z czego 1 jest całkiem niewidoczna w środku).
- Szukając wszystkich możliwych budowli z kilku klocków, sprawdzaj **wszystkie przypadki** po kolei i pamiętaj, że obrócona budowla to wciąż ta sama figura.
