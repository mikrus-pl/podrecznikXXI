---
title: 'Rachunki z zapisem obliczeń pośrednich'
requirements: ["kl4-6.1.9", "kl4-6.6.2.a"]
minutes: 45
status: szkic
goals:
  - rozłożysz trudniejszy rachunek na proste kroki i zapiszesz wyniki pośrednie,
  - zapiszesz ciąg obliczeń poprawnie, bez błędnego używania znaku równości,
  - wybierzesz wygodny sposób obliczeń pośrednich dopasowany do liczb.
keywords: [obliczenia pośrednie, rozkład na rzędy, dokładanie po kawałku, znak równości, zapis rachunku]
---

## Gdy w głowie robi się tłoczno

Kacper pomaga w bibliotece policzyć książki po szkolnym kiermaszu. W poniedziałek wypożyczono **148** książek, a we wtorek **175**. Ile książek wypożyczono w oba dni?

Taki rachunek da się policzyć bez słupka, ale trzymanie wszystkich wyników naraz w pamięci jest męczące – łatwo zgubić dziesiątkę. Z pomocą przychodzą **obliczenia pośrednie**: krótkie notatki krok po kroku, które odciążają głowę i pozwalają od razu zauważyć ewentualny błąd.

## Trzy wygodne sposoby zapisu

To samo działanie $148 + 175$ można zapisać na trzy czytelne sposoby. Wypróbuj wszystkie i zobacz, który najlepiej pasuje do Twojego stylu myślenia.

```scene
model: matematyka/rozklad-na-rzedy
title: Liczby rozpadają się na rzędy
caption: Setki są różowe, dziesiątki niebieskie, jedności żółte. Klikaj „Dalej” – części tego samego rzędu dodajemy w jednej kolumnie, a w zeszycie przybywa linijek.
height: 460
params: { tryb: dodawanie, a: 148, b: 175, krok: 0 }
controls:
  - id: a
    label: Pierwsza liczba
    type: choice
    value: '148'
    options:
      - { value: '148', label: '148' }
      - { value: '367', label: '367' }
      - { value: '345', label: '345' }
  - id: b
    label: Druga liczba
    type: choice
    value: '175'
    options:
      - { value: '175', label: '175' }
      - { value: '285', label: '285' }
      - { value: '234', label: '234' }
  - { id: krok, label: Krok, type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: Dwie liczby
    text: 'Liczymy $148 + 175$. Kolor cyfry mówi, który to rząd: 1 to setka, 4 to dziesiątki, 8 to jedności.'
    focus: liczby
    state: { a: '148', b: '175', krok: 0 }
  - title: Rozkład na rzędy
    text: 'Każda liczba rozpada się na trzy części: $148 = 100 + 40 + 8$ oraz $175 = 100 + 70 + 5$. W zeszycie – dwie pierwsze linijki.'
    state: { a: '148', b: '175', krok: 1 }
  - title: Ten sam rząd – jedna kolumna
    text: 'Dodajemy osobno setki, dziesiątki i jedności: $100 + 100 = 200$, $40 + 70 = 110$, $8 + 5 = 13$.'
    state: { a: '148', b: '175', krok: 2 }
  - title: Składamy wynik
    text: 'Wyniki pośrednie składamy w jedną sumę: $200 + 110 + 13 = 323$. Każdy krok widać w zeszycie.'
    state: { a: '148', b: '175', krok: 3 }
  - title: Zeszyt
    text: 'Zapis w zeszycie to te same kroki co na żetonach – linijka po linijce. Łatwo w nim sprawdzić każdy rachunek.'
    focus: zeszyt
    state: { a: '148', b: '175', krok: 3 }
  - title: Twoja kolej
    text: 'Teraz $367 + 285$. Klikaj „Dalej” i przed każdym krokiem powiedz, co pojawi się w zeszycie.'
    state: { a: '367', b: '285', krok: 0 }
parts:
  - id: liczby
    name: Liczby
    text: 'Dwie liczby, które dodajemy. Cyfry mają kolory swoich rzędów.'
  - id: setki
    name: Setki
    text: 'Różowa kolumna: setki obu liczb i ich suma.'
  - id: dziesiatki
    name: Dziesiątki
    text: 'Niebieska kolumna: dziesiątki obu liczb. Ich suma może przekroczyć 100 – to nic złego.'
  - id: jednosci
    name: Jedności
    text: 'Żółta kolumna: jedności obu liczb i ich suma.'
  - id: wyniki
    name: Wyniki pośrednie
    text: 'Sumy w rzędach – wyniki pośrednie, które zapisujemy w zeszycie.'
  - id: wynik
    name: Wynik
    text: 'Suma wyników pośrednich to wynik całego działania.'
  - id: zeszyt
    name: Zeszyt
    text: 'Każdy krok w osobnej linijce – w każdej linijce znak = łączy równe liczby.'
  - id: przyciski
    name: Przyciski
    text: '„Dalej” pokazuje następny krok, „od początku” wraca do liczb.'
```

```derivation
title: 'Sposób 1 – rozkład na setki, dziesiątki i jedności (148 + 175)'
intro: 'Rozbijamy obie liczby na setki, dziesiątki i jedności, a potem dodajemy części tego samego rzędu.'
steps:
  - label: 'Krok 1 – Rozkład obu liczb na rzędy'
    eq: '148 = 100 + 40 + 8 \qquad \text{oraz} \qquad 175 = 100 + 70 + 5'
    op: 'Dodajemy osobno setki, dziesiątki i jedności'
    why: 'Części tego samego rzędu najłatwiej zsumować bez pomyłki w pamięci.'
  - label: 'Krok 2 – Sumy w poszczególnych rzędach'
    eq: '100 + 100 = 200, \qquad 40 + 70 = 110, \qquad 8 + 5 = 13'
    op: 'Składamy wyniki pośrednie w jedną sumę'
    why: 'Teraz dodajemy już tylko trzy proste, okrągłe liczby.'
  - label: 'Krok 3 – Dodanie setek i dziesiątek'
    eq: '200 + 110 = 310'
    op: 'Dokładamy ostatni wynik pośredni ($13$)'
    why: 'Do $310$ bardzo łatwo dodać $13$.'
  - label: 'Krok 4 – Końcowy wynik'
    eq: '310 + 13 = 323'
result: 'W oba dni wypożyczono razem **$323$ książki** ($148 + 175 = 323$).'
```

**Sposób 2 – dokładanie po kawałku (jak skoki na osi liczbowej).**
Zaczynamy od pierwszej liczby i po kolei dokładamy setki, dziesiątki i jedności z drugiej liczby:

```derivation
title: 'Sposób 2 – dokładanie po kawałku (148 + 175)'
intro: 'Zapisujemy każdy skok w osobnej linijce albo w poprawnym ciągu, przepisując to, co jeszcze zostało do dodania.'
steps:
  - label: 'Krok 1 – Dodajemy setki (+100)'
    eq: '148 + 175 = 248 + 75'
    note: 'W osobnej linijce: $148 + 100 = 248$.'
    op: 'Dokładamy dziesiątki ($+70$)'
    why: 'Z liczby $75$ dodajemy najpierw okrągłą dziesiątkę $70$, a na koniec zostawiamy $5$.'
  - label: 'Krok 2 – Dodajemy dziesiątki (+70)'
    eq: '148 + 175 = 318 + 5'
    note: 'W osobnej linijce: $248 + 70 = 318$.'
    op: 'Dokładamy pozostałe jedności ($+5$)'
    why: 'Zostało już tylko $5$ do dodania.'
  - label: 'Krok 3 – Dodajemy jedności (+5)'
    eq: '148 + 175 = 323'
    note: 'W osobnej linijce: $318 + 5 = 323$.'
result: 'Każda linijka daje tę samą wartość **$323$** – oba zapisy są w pełni poprawne!'
```

**Sposób 3 – zaokrąglenie i poprawka (idealny przy liczbach blisko setki).**
Spójrz na odejmowanie $432 - 198$. Zamiast rozkładać $198$ na trzy części, wystarczy zauważyć, że $198$ jest o $2$ mniejsze niż $200$:

```derivation
title: 'Sposób 3 – zaokrąglenie i poprawka (432 − 198)'
intro: 'Odejmujemy wygodną, okrągłą liczbę $200$, a potem oddajemy nadmiarowe $2$.'
steps:
  - label: 'Krok 1 – Zamiana 198 na okrągłe 200 z poprawką'
    eq: '432 - 198 = 432 - 200 + 2'
    op: 'Odejmujemy najpierw $200$ od $432$'
    why: 'Odjęcie pełnych setek zmienia tylko pierwszą cyfrę liczby.'
  - label: 'Krok 2 – Dodanie poprawki (+2)'
    eq: '432 - 198 = 232 + 2'
    op: 'Wykonujemy dodawanie $232 + 2$'
    why: 'Odjęliśmy o $2$ za dużo ($200$ zamiast $198$), więc teraz te $2$ oddajemy.'
  - label: 'Krok 3 – Wynik'
    eq: '432 - 198 = 234'
result: 'Otrzymujemy $432 - 198 = \mathbf{234}$.'
```

```callout
kind: wskazowka
title: Dopasuj metodę do liczb
text: 'Nie każda metoda jest tak samo wygodna dla każdego przykładu. Do $432 - 198$ świetna jest poprawka przez 200. Do $345 + 234$ szybciej rozłożyć na rzędy ($500 + 70 + 9 = 579$). Najpierw spójrz uważnie na liczby, dopiero potem licz!'
```

## Pułapka ze znakiem równości

To jeden z najważniejszych nawyków w matematyce. Spójrz, jak Kacper na początku zapisał dokładanie po kawałku dla $148 + 175$:

- **Źle**: $148 + 100 = 248 + 70 = 318 + 5 = 323$

```scene
model: matematyka/rozklad-na-rzedy
title: Znak równości to waga
caption: Kliknij dowolny znak = – jego lewa i prawa strona trafią na szalki. Równe wartości – waga stoi prosto. Różne – przechyla się.
height: 460
params: { tryb: waga, a: 148, b: 175, zapis: zly, znak: 0, dzialanie: '+' }
controls:
  - id: zapis
    label: Zapis
    type: choice
    value: zly
    options:
      - { value: zly, label: łańcuszek Kacpra }
      - { value: linijki, label: w osobnych linijkach }
      - { value: ciag, label: poprawny ciąg }
steps:
  - title: Pierwszy znak =
    text: 'Po lewej $148 + 100$, czyli 248. Po prawej $248 + 70$, czyli 318. Waga się przechyla – 248 to nie to samo co 318.'
    state: { a: 148, b: 175, dzialanie: '+', zapis: zly, znak: 0 }
  - title: Drugi znak =
    text: 'Tu też nierówno: $248 + 70$ to 318, a $318 + 5$ to 323.'
    state: { a: 148, b: 175, dzialanie: '+', zapis: zly, znak: 1 }
  - title: Ostatni znak =
    text: 'Dopiero ostatni znak mówi prawdę: $318 + 5 = 323$. Wynik jest dobry, ale zapis – błędny.'
    state: { a: 148, b: 175, dzialanie: '+', zapis: zly, znak: 2 }
  - title: Każdy krok w osobnej linijce
    text: 'Te same rachunki w trzech linijkach. Kliknij każdy znak = – waga zawsze stoi prosto.'
    state: { a: 148, b: 175, dzialanie: '+', zapis: linijki, znak: 0 }
  - title: Ciąg równości
    text: 'Można też pisać w jednym ciągu, ale za każdym razem przepisujemy to, co jeszcze zostało: $148 + 175 = 248 + 75$. Obie strony to 323.'
    state: { a: 148, b: 175, dzialanie: '+', zapis: ciag, znak: 0 }
  - title: Wszystkie równe
    text: 'W poprawnym ciągu każde wyrażenie jest warte **323**. Sprawdź kolejne znaki.'
    state: { a: 148, b: 175, dzialanie: '+', zapis: ciag, znak: 2 }
  - title: Tak samo przy odejmowaniu
    text: 'Przykład z tabeli: $625 - 248 = 425 - 48 = 385 - 8 = 377$. Każda strona to 377.'
    state: { a: 625, b: 248, dzialanie: '-', zapis: ciag, znak: 1 }
parts:
  - id: zapis
    name: Zapis
    text: 'Rachunek ze znakami =. Każdy znak można kliknąć i zważyć.'
  - id: lewa
    name: Lewa strona
    text: 'To, co stoi przed wybranym znakiem =, i ile to jest.'
  - id: prawa
    name: Prawa strona
    text: 'To, co stoi za wybranym znakiem =, i ile to jest.'
  - id: belka
    name: Belka wagi
    text: 'Stoi prosto tylko wtedy, gdy obie strony są równe.'
  - id: werdykt
    name: Werdykt
    text: 'Czy ten znak = mówi prawdę.'
```

Dlaczego ten zapis jest **błędny**? Ponieważ znak **=** oznacza, że po obu jego stronach stoi dokładnie ta sama wartość! Tymczasem:
- $148 + 100$ to **248**,
- a $248 + 70$ to **318**.
Przecież $248$ nie jest równe $318$!

```callout
kind: uwaga
title: Znak równości to waga
text: 'Pisz znak **=** tylko wtedy, gdy obie strony są naprawdę równe. Jeśli liczysz w kilku krokach, zapisuj **każdy krok w osobnej linijce** (albo za pomocą strzałek: $148 \xrightarrow{+100} 248 \xrightarrow{+70} 318 \xrightarrow{+5} 323$), albo w jednym ciągu równości przepisuj brakującą część działania.'
```

Zobacz porównanie poprawnego zapisu w linijkach i w jednym ciągu:

| Zapis w osobnych linijkach | Zapis w jednym ciągu równości |
|---|---|
| $625 - 200 = 425$ | $625 - 248 = 425 - 48$ |
| $425 - 40 = 385$ | $= 385 - 8$ |
| $385 - 8 = 377$ | $= 377$ |

W obu kolumnach każda równość jest w stu procentach prawdziwa!

## Jak odejmować z rozkładem bez wpadki?

Przy dodawaniu rozkład obu liczb zawsze działa gładko. Przy odejmowaniu trzeba uważać! Zobacz, co się dzieje przy $524 - 168$:
```scene
model: matematyka/rozklad-na-rzedy
title: Skąd się bierze wpadka
caption: 'Rozkład przy odejmowaniu: najpierw rozkładamy obie liczby (i patrzymy, gdzie robi się kłopot), potem tylko odjemnik. Klikaj „Dalej”.'
height: 460
params: { tryb: odejmowanie, a: 524, b: 168, sposob: oba, krok: 1 }
controls:
  - id: sposob
    label: Rozkładamy
    type: choice
    value: oba
    options:
      - { value: oba, label: obie liczby }
      - { value: odjemnik, label: tylko odjemnik }
  - { id: krok, label: Krok, type: slider, min: 0, max: 5, step: 1, value: 1 }
steps:
  - title: Rozkładamy obie liczby
    text: '$524 = 500 + 20 + 4$, a $168 = 100 + 60 + 8$. Spróbujmy odejmować w rzędach.'
    state: { sposob: oba, krok: 1 }
  - title: Setki – bez kłopotu
    text: '$500 - 100 = 400$.'
    state: { sposob: oba, krok: 2 }
  - title: Dziesiątki – kłopot
    text: 'Od 20 nie odejmiesz 60! Kusi, żeby odwrócić: $60 - 20 = 40$. Różowa przerywana ramka to sygnał ostrzegawczy.'
    state: { sposob: oba, krok: 3 }
  - title: Jedności – znowu
    text: 'Od 4 nie odejmiesz 8. Kusi $8 - 4 = 4$.'
    state: { sposob: oba, krok: 4 }
  - title: Wpadka
    text: 'Wychodzi $400 + 40 + 4 = 444$. Sprawdzenie dodawaniem: $444 + 168 = 612$, a nie 524. Wynik jest zły!'
    state: { sposob: oba, krok: 5 }
  - title: Złota zasada
    text: 'Rozkładamy **tylko odjemnik**: $168 = 100 + 60 + 8$. Liczba 524 zostaje w całości.'
    state: { sposob: odjemnik, krok: 1 }
  - title: Odejmujemy po kawałku
    text: '$524 - 100 = 424$, potem $424 - 60 = 364$. Każdy kawałek znika z odjemnika.'
    state: { sposob: odjemnik, krok: 3 }
  - title: Wynik
    text: '$364 - 8 = 356$. Sprawdzenie: $356 + 168 = 524$ – zgadza się.'
    state: { sposob: odjemnik, krok: 4 }
parts:
  - id: liczby
    name: Liczby
    text: 'Odjemna (524) i odjemnik (168). Kolory cyfr to rzędy.'
  - id: setki
    name: Setki
    text: 'Różowa kolumna: setki obu liczb.'
  - id: dziesiatki
    name: Dziesiątki
    text: 'Niebieska kolumna. Gdy na górze jest mniej niż na dole, w rzędzie odjąć się nie da.'
  - id: jednosci
    name: Jedności
    text: 'Żółta kolumna. Tu też 4 to mniej niż 8.'
  - id: wyniki
    name: Wyniki w rzędach
    text: 'Różnice w rzędach. Przerywana różowa ramka – tu ktoś odwrócił odejmowanie.'
  - id: wynik
    name: Wynik
    text: 'Suma różnic w rzędach. Przy wpadce wychodzi zła liczba.'
  - id: zeszyt
    name: Zeszyt
    text: 'Zapis obliczeń pośrednich – linijka po linijce.'
  - id: przyciski
    name: Przyciski
    text: '„Dalej” pokazuje następny krok, „od początku” wraca do liczb.'
```

- Od 500 łatwo odjąć 100.
- Ale od 20 nie odejmiesz 60, a od 4 nie odejmiesz 8!

Dlatego w odejmowaniu najbezpieczniej **rozkładać tylko odjemnik** (czyli drugą liczbę) i odejmować po kawałku – albo zastosować **dopełnianie w górę** (metodę kasjerki):

```derivation
title: 'Przykład – Bezpieczne odejmowanie pośrednie (524 − 168)'
intro: 'Porównaj dwa bezpieczne sposoby zapisu obliczeń pośrednich dla $524 - 168$.'
steps:
  - label: 'Sposób A – Odejmujemy po kawałku: najpierw setki (−100)'
    text: 'Rozkładamy tylko drugą liczbę ($168 = 100 + 60 + 8$), a $524$ zostawiamy w całości:'
    eq: '524 - 100 = 424'
    op: 'Odejmujemy dziesiątki ($-60$)'
    why: 'Z odjemnika zostało jeszcze $60$ i $8$ do odjęcia.'
  - eq: '424 - 60 = 364'
    op: 'Odejmujemy jedności ($-8$)'
    why: 'Ostatni kawałek odjemnika daje końcowy wynik.'
  - eq: '364 - 8 = 356'
    op: 'Możemy też policzyć to samo przez dopełnianie w górę'
    why: 'Zamiast odejmować, sprawdzamy, ile trzeba dołożyć od $168$, żeby dojść do $524$.'
  - label: 'Sposób B – Dopełnianie w górę (metoda kasjerki)'
    text: 'Skaczemy od $168$ do okrągłego $200$ (brakuje $32$), a potem od $200$ do $524$ (brakuje $324$):'
    eq: '32 + 324 = 356'
result: 'Oba bezpieczne sposoby dają ten sam wynik: $524 - 168 = \mathbf{356}$ (sprawdzenie: $356 + 168 = 524$).'
```

```callout
kind: zapamietaj
title: Złota zasada odejmowania pośredniego
text: 'Gdy zapisujesz obliczenia pośrednie dla odejmowania, rozkładaj **tylko drugą liczbę** (odjemnik) i odejmuj jej części po kolei – albo dopełniaj w górę do okrągłych setek.'
```

## Twoja kolej

```order
title: Krok po kroku dla 367 + 285
task: 'Ułóż kolejne etapy obliczenia 367 + 285 metodą dokładania po kawałku.'
items:
  - 'Zaczynamy od 367 i dodajemy setki: 367 + 200 = 567'
  - 'Do wyniku dokładamy dziesiątki: 567 + 80 = 647'
  - 'Na końcu dokładamy jedności: 647 + 5 = 652'
  - 'Zapisujemy końcowy wynik: 367 + 285 = 652'
```

```match
title: Połącz działanie z poprawnym zapisem obliczeń pośrednich
pairs:
  - { left: '256 + 139', right: '256 + 140 − 1 = 396 − 1 = 395' }
  - { left: '514 − 297', right: '514 − 300 + 3 = 214 + 3 = 217' }
  - { left: '430 − 155', right: '430 − 100 − 50 − 5 = 330 − 55 = 275' }
  - { left: '348 + 264', right: '(300 + 200) + (40 + 60) + (8 + 4) = 612' }
```

```reveal
title: Zadanie 1 – dwa sposoby
prompt: 'Oblicz $612 - 245$ na dwa różne sposoby, zapisując obliczenia pośrednie: (a) odejmując po kawałku, (b) dopełniając w górę do okrągłych setek.'
hint: 'W (a) rozłóż 245 na 200, 40 i 5. W (b) skocz od 245 do 300, a potem od 300 do 612.'
steps:
  - label: 'Sposób (a) – Odejmujemy setki (−200)'
    text: 'Rozkładamy tylko odjemnik ($245 = 200 + 40 + 5$):'
    eq: '612 - 200 = 412'
    op: 'Odejmujemy dziesiątki ($-40$)'
    why: 'Zostało do odjęcia jeszcze $40$ oraz $5$.'
  - eq: '412 - 40 = 372'
    op: 'Odejmujemy jedności ($-5$)'
    why: 'Odejmujemy ostatnią część odjemnika.'
  - eq: '372 - 5 = 367'
    op: 'Sprawdźmy wynik sposobem (b) – dopełnianiem w górę'
    why: 'Doskakujemy od $245$ najpierw do najbliższej pełnej setki ($300$), a potem do $612$.'
  - label: 'Sposób (b) – Dopełnianie w górę'
    text: 'Od $245$ do $300$ brakuje $55$, a od $300$ do $612$ brakuje $312$. Sumujemy oba skoki:'
    eq: '55 + 312 = 367'
result: 'Oba sposoby dają dokładnie ten sam wynik: **$367$**.'
```

```reveal
title: Zadanie 2 – znajdź błąd w zeszycie
prompt: |
  Lena obliczała $275 + 148$ i napisała w zeszycie:
  $275 + 100 = 375 + 40 = 415 + 8 = 423$.
  Czy końcowy wynik jest poprawny? Co jest nie tak w samym zapisie i jak go poprawić?
hint: 'Sprawdź, czy lewa i prawa strona pierwszego znaku równości mają tę samą wartość.'
steps:
  - label: 'Krok 1 – Wykrycie błędu w zapisie'
    text: 'Końcowy wynik **$423$** jest dobry, ale zapis jest **błędny**, ponieważ znak równości łączy różne wartości: $275 + 100$ daje $375$, podczas gdy $375 + 40$ to już $415$.'
    eq: '275 + 100 \neq 375 + 40'
    op: 'Zapisujemy każdy krok w osobnej linijce'
    why: 'W osobnych linijkach po obu stronach każdego znaku równości stoją dokładnie takie same wartości.'
  - label: 'Krok 2 – Poprawny zapis w osobnych linijkach (setki)'
    eq: '275 + 100 = 375'
    op: 'W następnej linijce dokładamy dziesiątki ($+40$)'
    why: 'Zaczynamy nową równość od wyniku poprzedniego kroku.'
  - eq: '375 + 40 = 415'
    op: 'W trzeciej linijce dokładamy jedności ($+8$)'
    why: 'Zamykamy obliczenie ostatnim krokiem.'
  - eq: '415 + 8 = 423'
    op: 'Alternatywa – zapis z zachowaniem pełnej sumy w każdym wierszu'
    why: 'Jeśli chcemy porównywać wszystko z $275 + 148$, musimy za każdym razem dopisać to, co jeszcze zostało.'
  - label: 'Krok 3 – Alternatywa: każda strona równa całej sumie'
    eq: '275 + 148 = 375 + 48'
    op: 'Dodajemy $40$ do $375$, zostawiając jeszcze $8$'
    why: 'Obie strony wciąż mają wartość $423$.'
  - eq: '275 + 148 = 415 + 8'
    op: 'Dodajemy ostatnią ósemkę'
    why: 'Otrzymujemy końcowy wynik.'
  - eq: '275 + 148 = 423'
result: 'Wynik **$423$** jest poprawny, ale rachunek trzeba zapisać w osobnych linijkach albo pilnować, by w każdym kroku obie strony znaku $=$ miały wartość $423$.'
```

## Sprawdź się

```quiz
title: Obliczenia pośrednie
questions:
  - question: 'Który zapis obliczeń dla 340 + 185 jest poprawny matematycznie?'
    options:
      - text: '340 + 185 = 440 + 85 = 520 + 5 = 525'
        correct: true
      - text: '340 + 100 = 440 + 80 = 520 + 5 = 525'
        feedback: 'Tu znak równości stoi między 440 a 520 – to fałszywa równość!'
      - text: '340 + 185 = 340 + 100 = 440 + 85 = 525'
        feedback: '340 + 185 nie jest równe 340 + 100.'
      - text: '340 + 185 = 440 + 80 = 525'
        feedback: 'Brakuje jeszcze piątki: 440 + 80 to 520, a nie 525.'
    explanation: 'W poprawnym ciągu każda część między znakami równości ma dokładnie taką samą wartość (525).'
  - question: 'Który rachunek pośredni prowadzi do poprawnego wyniku dla 723 − 398?'
    options:
      - text: '723 − 400 + 2 = 325'
        correct: true
      - text: '723 − 400 − 2 = 321'
        feedback: 'Odejmując 400 zamiast 398, odjęto o 2 za dużo, więc trzeba dodać 2.'
      - text: '723 − 300 + 98 = 521'
        feedback: '98 trzeba odjąć, a nie dodać.'
      - text: '700 − 300 + 98 − 23 = 475'
        feedback: 'Nie wolno odwracać kolejności w odejmowaniu jedności i dziesiątek.'
    explanation: |
      Liczba $398$ jest o $2$ mniejsza niż $400$, więc najpierw odejmujemy $400$, a potem oddajemy $2$:

      $$
      723 - 400 = 323
      $$

      $$
      323 + 2 = 325
      $$
  - question: 'Ile wynosi suma (400 + 300) + (60 + 80) + (7 + 9)?'
    options:
      - text: '856'
        correct: true
      - text: '756'
        feedback: '60 + 80 = 140, co daje dodatkową setkę do 700.'
      - text: '846'
        feedback: 'Sprawdź jedności: 7 + 9 = 16, czyli jeszcze jedna dziesiątka.'
      - text: '866'
    explanation: |
      Obliczamy sumy w kolejnych nawiasach ($700$, $140$ i $16$), a potem dodajemy je krok po kroku:

      $$
      700 + 140 = 840
      $$

      $$
      840 + 16 = 856
      $$
  - question: 'Antek obliczał 510 − 175 przez dopełnianie w górę: od 175 do 200 jest 25, a od 200 do 510 jest 310. Jaki jest wynik?'
    options:
      - text: '335'
        correct: true
      - text: '285'
        feedback: 'Skoki dopełniania dodajemy do siebie: 25 + 310.'
      - text: '325'
        feedback: 'Policz uważnie 310 + 25.'
      - text: '345'
    explanation: |
      Sumujemy oba skoki dopełniania:

      $$
      25 + 310 = 335
      $$

      Możemy od razu sprawdzić wynik dodawaniem:

      $$
      335 + 175 = 510
      $$
```

## Podsumowanie

- **Obliczenia pośrednie** pozwalają rozbić większe działanie na kilka prostych rachunków w pamięci i łatwo sprawdzić wynik.
- Dodawanie możesz rozpisywać przez **rozkład na rzędy**, **dokładanie po kawałku** albo **zaokrąglenie z poprawką**.
- W odejmowaniu bezpiecznie rozkładaj **tylko odjemnik** (drugą liczbę) i odejmuj po kawałku, albo stosuj dopełnianie w górę.
- Zawsze szanuj znak **=**: pisz osobne kroki w oddzielnych linijkach albo pilnuj, by każde wyrażenie w ciągu równości miało tę samą wartość.
