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

```steps
title: Sposób 1 – rozkład na setki, dziesiątki i jedności
steps:
  - icon: 🧩
    text: 'Rozkładamy obie liczby na rzędy: $148 = 100 + 40 + 8$ oraz $175 = 100 + 70 + 5$.'
  - icon: 🧱
    text: 'Dodajemy osobno setki, dziesiątki i jedności: $100 + 100 = 200$, $40 + 70 = 110$, $8 + 5 = 13$.'
  - icon: ➕
    text: 'Składamy wyniki pośrednie w jedną sumę: $200 + 110 + 13 = 310 + 13 = 323$.'
  - title: Zapis w jednej linii
    text: '$148 + 175 = (100 + 100) + (40 + 70) + (8 + 5) = 200 + 110 + 13 = 323$.'
done: Bardzo przejrzyste!
```

**Sposób 2 – dokładanie po kawałku (jak skoki na osi liczbowej).**
Zaczynamy od pierwszej liczby i po kolei dokładamy setki, dziesiątki i jedności z drugiej liczby:
- $148 + 100 = 248$
- $248 + 70 = 318$
- $318 + 5 = 323$

Można też zapisać to ciągiem równości, pilnując, żeby za każdym razem dodawać to, co jeszcze zostało:
$$
148 + 175 = 248 + 75 = 318 + 5 = 323
$$

**Sposób 3 – zaokrąglenie i poprawka (idealny przy liczbach blisko setki).**
Spójrz na odejmowanie $432 - 198$. Zamiast rozkładać 198 na trzy części, wystarczy zauważyć, że $198$ jest o 2 mniejsze niż 200:
$$
432 - 198 = 432 - 200 + 2 = 232 + 2 = 234
$$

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

Dlatego w odejmowaniu najbezpieczniej **rozkładać tylko odjemnik** (czyli drugą liczbę) i odejmować po kawałku:
- $524 - 100 = 424$
- $424 - 60 = 364$
- $364 - 8 = 356$

Albo użyć dopełniania w górę (metody kasjerki) z zapisem pośrednim:
- od 168 do 200 brakuje **32**,
- od 200 do 524 brakuje **324**,
- razem: $32 + 324 = 356$.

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
answer: |
  **Sposób (a) – odejmowanie po kawałku:**
  - $612 - 200 = 412$
  - $412 - 40 = 372$
  - $372 - 5 = 367$

  **Sposób (b) – dopełnianie w górę:**
  - od 245 do 300 brakuje **55**,
  - od 300 do 612 brakuje **312**,
  - razem: $55 + 312 = 367$.

  Oba sposoby dają ten sam wynik: **367**.
```

```reveal
title: Zadanie 2 – znajdź błąd w zeszycie
prompt: |
  Lena obliczała $275 + 148$ i napisała w zeszycie:
  $275 + 100 = 375 + 40 = 415 + 8 = 423$.
  Czy końcowy wynik jest poprawny? Co jest nie tak w samym zapisie i jak go poprawić?
hint: 'Sprawdź, czy lewa i prawa strona pierwszego znaku równości mają tę samą wartość.'
answer: |
  Końcowy wynik **423** jest poprawny, ale zapis jest **błędny**, ponieważ znak równości łączy nierówne wyrażenia (na przykład $275 + 100 = 375$, a nie $375 + 40 = 415$).

  **Poprawny zapis (w osobnych linijkach):**
  - $275 + 100 = 375$
  - $375 + 40 = 415$
  - $415 + 8 = 423$

  **Albo w jednym ciągu równości:**
  $275 + 148 = 375 + 48 = 415 + 8 = 423$.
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
    explanation: '398 to o 2 mniej niż 400, więc odejmujemy 400 i oddajemy 2: 323 + 2 = 325.'
  - question: 'Ile wynosi suma (400 + 300) + (60 + 80) + (7 + 9)?'
    options:
      - text: '856'
        correct: true
      - text: '756'
        feedback: '60 + 80 = 140, co daje dodatkową setkę do 700.'
      - text: '846'
        feedback: 'Sprawdź jedności: 7 + 9 = 16, czyli jeszcze jedna dziesiątka.'
      - text: '866'
    explanation: '700 + 140 + 16 = 840 + 16 = 856.'
  - question: 'Antek obliczał 510 − 175 przez dopełnianie w górę: od 175 do 200 jest 25, a od 200 do 510 jest 310. Jaki jest wynik?'
    options:
      - text: '335'
        correct: true
      - text: '285'
        feedback: 'Skoki dopełniania dodajemy do siebie: 25 + 310.'
      - text: '325'
        feedback: 'Policz uważnie 310 + 25.'
      - text: '345'
    explanation: 'Sumujemy oba skoki: 25 + 310 = 335. Sprawdzenie: 335 + 175 = 510.'
```

## Podsumowanie

- **Obliczenia pośrednie** pozwalają rozbić większe działanie na kilka prostych rachunków w pamięci i łatwo sprawdzić wynik.
- Dodawanie możesz rozpisywać przez **rozkład na rzędy**, **dokładanie po kawałku** albo **zaokrąglenie z poprawką**.
- W odejmowaniu bezpiecznie rozkładaj **tylko odjemnik** (drugą liczbę) i odejmuj po kawałku, albo stosuj dopełnianie w górę.
- Zawsze szanuj znak **=**: pisz osobne kroki w oddzielnych linijkach albo pilnuj, by każde wyrażenie w ciągu równości miało tę samą wartość.
