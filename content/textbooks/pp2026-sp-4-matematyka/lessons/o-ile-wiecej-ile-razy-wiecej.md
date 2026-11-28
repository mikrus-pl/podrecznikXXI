---
title: 'O ile? Ile razy? Dwa sposoby porównywania'
requirements: ["kl4-6.1.14"]
minutes: 45
status: szkic
goals:
  - porównasz dwie liczby różnicowo (pytając „o ile więcej?” lub „o ile mniej?”),
  - porównasz dwie liczby ilorazowo (pytając „ile razy więcej?” lub „ile razy mniej?”),
  - dopasujesz właściwe działanie (dodawanie, odejmowanie, mnożenie albo dzielenie) do treści zadania,
  - unikniesz pułapek językowych przy odwracaniu porównań.
keywords: [porównywanie różnicowe, porównywanie ilorazowe, o ile więcej, ile razy więcej, różnica, iloraz]
---

## Dwie wieże z klocków – dwa pytania

Bartek zbudował wieżę z **6 klocków**, a Nina zbudowała wieżę z **18 klocków**. Oboje patrzą na swoje budowle i próbują opisać, jak bardzo się różnią.

Bartek mówi: „Twoja wieża jest o **12 klocków** wyższa od mojej”.
Nina odpowiada: „Tak, a do tego jest **3 razy** wyższa od Twojej!”.

Kto ma rację? Oboje! Po prostu użyli **dwóch różnych sposobów porównywania**.

```scene
model: matematyka/paski-porownania
title: Dwie wieże – dwa pytania
caption: Wybierz pytanie. Potem dołóż obojgu po tyle samo klocków i sprawdź, co się zmienia, a co zostaje.
height: 440
params: { tryb: porownaj, uklad: wieze, kto1: Bartek, kto2: Nina, a: 6, b: 18, max: 24, min: 1 }
controls:
  - id: pytanie
    label: Pytanie
    type: choice
    value: oile
    options:
      - { value: oile, label: o ile? }
      - { value: ilerazy, label: ile razy? }
  - { id: dodaj, label: Dołóż obojgu po, type: slider, min: 0, max: 6, step: 1, value: 0 }
  - id: uklad
    label: Układ
    type: choice
    value: wieze
    options:
      - { value: wieze, label: wieże }
      - { value: paski, label: paski }
steps:
  - title: Dwie wieże
    text: 'Wieża Bartka ma $6$ klocków, wieża Niny – $18$. Stoją na tej samej podłodze, więc widać, która jest wyższa.'
    state: { a: 6, b: 18, dodaj: 0, uklad: wieze, pytanie: "" }
  - title: O ile wyższa?
    text: 'Ponad wieżę Bartka wystaje $12$ klocków: $18 - 6 = 12$. To porównanie **różnicowe**.'
    state: { a: 6, b: 18, dodaj: 0, uklad: wieze, pytanie: oile }
  - title: Ile razy wyższa?
    text: 'Wieża Bartka służy za miarkę. W wieży Niny mieści się $3$ razy: $18 : 6 = 3$. To porównanie **ilorazowe**.'
    state: { a: 6, b: 18, dodaj: 0, uklad: wieze, pytanie: ilerazy }
  - title: Dokładamy po 6 – różnica
    text: 'Oboje dokładają po $6$ klocków (jaśniejszy dół wież). Teraz jest $12$ i $24$, a wystający kawałek ten sam: $24 - 12 = 12$.'
    state: { a: 6, b: 18, dodaj: 6, uklad: wieze, pytanie: oile }
  - title: Dokładamy po 6 – iloraz
    text: 'Miarka urosła do $12$ klocków i mieści się już tylko $2$ razy: $24 : 12 = 2$. Różnica została, iloraz się zmienił.'
    state: { a: 6, b: 18, dodaj: 6, uklad: wieze, pytanie: ilerazy }
  - title: Wieże kładą się na bok
    text: 'Położone wieże to **rysunek paskowy** – taki sam, jaki szkicujemy do zadań. Przeciągnij końce pasków i sprawdź inne liczby, na przykład $7$ i $19$.'
    state: { a: 6, b: 18, dodaj: 0, uklad: paski, pytanie: ilerazy }
parts:
  - id: pasek1
    name: Wieża Bartka
    text: 'Niższa wieża. Przy pytaniu „ile razy?” to ona jest miarką.'
  - id: pasek2
    name: Wieża Niny
    text: 'Wyższa wieża. Szczyt każdej wieży można przeciągać.'
  - id: roznica
    name: Różnica
    text: 'Klocki wystające ponad niższą wieżę. Ich liczbę daje odejmowanie.'
  - id: miarka
    name: Miarka
    text: 'Kopie niższej wieży odkładane w wyższej. Ich liczbę daje dzielenie; gdy miarka nie mieści się równo, zostaje reszta.'
  - id: dzialanie
    name: Działanie
    text: '„O ile?” – odejmujemy. „Ile razy?” – dzielimy.'
```

```steps
title: Różnica czy iloraz?
steps:
  - icon: 🧱
    text: 'Bartek ma wieżę z **6 klocków**, a Nina z **18 klocków**.'
  - text: '**Sposób 1 (o ile?)**: sprawdzamy, ile klocków wystaje ponad niższą wieżę. Odejmujemy: $18 - 6 = 12$. Wieża Niny jest o **12 klocków** wyższa.'
  - text: '**Sposób 2 (ile razy?)**: sprawdzamy, ile razy niższa wieża zmieści się w wyższej. Dzielimy: $18 : 6 = 3$. Wieża Niny jest **3 razy** wyższa.'
  - title: Wniosek
    text: 'Gdy pytamy **„o ile?”**, używamy odejmowania (albo dodawania). Gdy pytamy **„ile razy?”**, używamy dzielenia (albo mnożenia).'
done: Jasne jak słońce!
```

```callout
kind: definicja
title: Porównywanie różnicowe i ilorazowe
text: |
  **Porównywanie różnicowe** odpowiada na pytania *o ile więcej?* lub *o ile mniej?*. Wynik znajdujemy przez **odejmowanie** (różnicę).

  **Porównywanie ilorazowe** odpowiada na pytania *ile razy więcej?* lub *ile razy mniej?*. Wynik znajdujemy przez **dzielenie** (iloraz).
```

## Dlaczego potrzebujemy obu sposobów?

Wyobraź sobie dwie sytuacje w sklepie:
- Batonik kosztuje **2 zł**, a czekolada kosztuje **12 zł**. Różnica to **10 zł**.
- Plecak A kosztuje **100 zł**, a plecak B kosztuje **110 zł**. Różnica to również **10 zł**.

W obu przypadkach różnica wynosi dokładnie 10 zł! Ale czujesz od razu, że te sytuacje są zupełnie inne. Czekolada jest aż **6 razy droższa** od batonika ($12 : 2 = 6$), natomiast plecak B jest tylko nieznacznie droższy od plecaka A.

Zauważ jeszcze jedną ciekawą rzecz. Co się stanie, jeśli Bartek i Nina dołożą po **6 klocków** do swoich wież?
- Bartek będzie mieć $6 + 6 = 12$ klocków.
- Nina będzie mieć $18 + 6 = 24$ klocki.

Różnica pozostała taka sama ($24 - 12 = 12$ klocków), ale iloraz się zmienił! Teraz wieża Niny jest już tylko **2 razy** wyższa ($24 : 12 = 2$), a nie 3 razy. Porównanie różnicowe i ilorazowe mówią nam o różnych właściwościach liczb.

## Cztery sformułowania i cztery działania

W zadaniach tekstowych czasem znamy dwie liczby i szukamy porównania, a czasem znamy jedną liczbę oraz porównanie i szukamy drugiej liczby. Pomaga prosta tabela:

| zdanie w zadaniu | jak znaleźć nieznaną liczbę? | przykład |
|---|---|---|
| liczba o $5$ **większa** od $12$ | dodajemy: $12 + 5$ | $17$ |
| liczba o $5$ **mniejsza** od $12$ | odejmujemy: $12 - 5$ | $7$ |
| liczba $3$ **razy większa** od $12$ | mnożymy: $12 \cdot 3$ | $36$ |
| liczba $3$ **razy mniejsza** od $12$ | dzielimy: $12 : 3$ | $4$ |

Zobacz te cztery zdania na paskach:

```scene
model: matematyka/paski-porownania
title: Cztery zdania – cztery paski
caption: Znamy liczbę 12. Wybierz zdanie i zobacz, jak z pierwszego paska powstaje drugi.
height: 440
params: { tryb: zbuduj, kto1: znana, kto2: szukana, a: 12, o: 5, razy: 3, relacja: o-wiecej, szyk: prosty }
controls:
  - id: relacja
    label: Szukana liczba jest
    type: choice
    value: o-wiecej
    options:
      - { value: o-wiecej, label: o 5 większa }
      - { value: o-mniej, label: o 5 mniejsza }
      - { value: razy-wiecej, label: 3 razy większa }
      - { value: razy-mniej, label: 3 razy mniejsza }
steps:
  - title: O 5 większa
    text: 'Drugi pasek to cały pasek $12$ i jeszcze kawałek $5$. Dodajemy: $12 + 5 = 17$.'
    state: { relacja: o-wiecej, pokaz: 3 }
  - title: O 5 mniejsza
    text: 'Drugi pasek jest krótszy o kawałek $5$. Odejmujemy: $12 - 5 = 7$.'
    state: { relacja: o-mniej, pokaz: 3 }
  - title: 3 razy większa
    text: 'Pasek $12$ odkładamy $3$ razy, jeden za drugim. Mnożymy: $12 \cdot 3 = 36$.'
    state: { relacja: razy-wiecej, pokaz: 3 }
  - title: 3 razy mniejsza
    text: 'Pasek $12$ dzielimy na $3$ równe części i bierzemy jedną. Dzielimy: $12 : 3 = 4$.'
    state: { relacja: razy-mniej, pokaz: 3 }
parts:
  - id: pasek1
    name: Znana liczba
    text: 'Pasek o długości $12$ – od niego zaczynamy.'
  - id: pasek2
    name: Szukana liczba
    text: 'Pasek zbudowany według zdania: dłuższy albo krótszy od znanego.'
  - id: roznica
    name: Kawałek „o 5”
    text: 'Przy porównaniu „o ile” paski różnią się jednym kawałkiem.'
  - id: miarka
    name: Równe części
    text: 'Przy porównaniu „ile razy” jeden pasek składa się z kilku kopii drugiego.'
  - id: dzialanie
    name: Działanie
    text: 'Cztery zdania – cztery działania: dodawanie, odejmowanie, mnożenie, dzielenie.'
```

## Uwaga na odwrócone zdania!

To najczęstsza pułapka w zadaniach! Przeczytaj bardzo uważnie poniższą zagadkę:

> Hania zebrała **32 kasztany**. To **4 razy więcej**, niż zebrał Filip. Ile kasztanów zebrał Filip?

```scene
model: matematyka/paski-porownania
title: Kasztany Hani i Filipa – czyj pasek jest dłuższy?
caption: Przejdź kroki, a potem przełącz sposób czytania zdania i porównaj oba rysunki.
height: 440
params: { tryb: zbuduj, kto1: Hania, kto2: Filip, a: 32, razy: 4, relacja: razy-wiecej, szyk: odwrocony, pulapka: prosty, klocki: false }
controls:
  - id: szyk
    label: Kto ma 4 razy więcej?
    type: choice
    value: odwrocony
    options:
      - { value: odwrocony, label: Hania (tak mówi zdanie) }
      - { value: prosty, label: Filip (pułapka) }
steps:
  - title: Przeczytaj zdanie
    text: '„Hania zebrała $32$ kasztany. To $4$ razy więcej, niż zebrał Filip”. Słowo „więcej” kusi, żeby mnożyć. Najpierw rysunek!'
    focus: zdanie
    state: { szyk: odwrocony, pokaz: 0 }
  - title: Kto ma więcej?
    text: 'Więcej ma **Hania**. Jej pasek to $4$ równe części, a pasek Filipa to jedna taka część – Filip ma $4$ razy **mniej**.'
    state: { szyk: odwrocony, pokaz: 1 }
  - title: Działanie
    text: 'Szukamy jednej z czterech równych części, więc dzielimy: $32 : 4 = 8$ kasztanów.'
    state: { szyk: odwrocony, pokaz: 2 }
  - title: Sprawdzenie
    text: 'Czy $32$ to $4$ razy więcej niż $8$? $8 \cdot 4 = 32$ – zgadza się.'
    state: { szyk: odwrocony, pokaz: 3 }
  - title: A gdyby pomnożyć?
    text: 'Kto odruchowo liczy $32 \cdot 4 = 128$, rysuje dłuższy pasek Filipowi. A zdanie mówi wyraźnie, że więcej kasztanów ma Hania – rysunek zdradza pomyłkę.'
    state: { szyk: prosty, pokaz: 2 }
parts:
  - id: zdanie
    name: Zdanie z zadania
    text: 'Różowe słowo „więcej” stoi przy Hani – to ona ma więcej, a szukamy liczby Filipa.'
  - id: pasek1
    name: Pasek Hani
    text: 'Znana liczba: $32$ kasztany.'
  - id: pasek2
    name: Pasek Filipa
    text: 'Szukana liczba. Z rysunku widać, czy ma wyjść większa, czy mniejsza od $32$.'
  - id: miarka
    name: Równe części
    text: 'Porównanie „ile razy” dzieli dłuższy pasek na równe części wielkości krótszego.'
  - id: dzialanie
    name: Działanie i sprawdzenie
    text: 'Krótszy pasek przy porównaniu „ile razy” – dzielimy. Sprawdzamy mnożeniem.'
```

W zdaniu pada słowo **„więcej”**, więc łatwo odruchowo pomnożyć $32 \cdot 4 = 128$. Stop! Sprawdź, kto ma więcej kasztanów:
- Hania ma 32 kasztany i to **ona** ma 4 razy więcej.
- Skoro Hania ma więcej, to **Filip musi mieć mniej** – dokładnie **4 razy mniej**!
- Zatem dzielimy: $32 : 4 = 8$ kasztanów.
- Szybkie sprawdzenie: czy 32 to rzeczywiście 4 razy więcej niż 8? $8 \cdot 4 = 32$. Zgadza się!

```callout
kind: uwaga
title: Najpierw sprawdź, kto ma więcej!
text: 'Nie szukaj w zadaniu pojedynczego słowa „więcej” albo „mniej”. Zawsze zadaj sobie jedno pytanie: **czy szukana liczba ma być większa, czy mniejsza od podanej?** Dopiero wtedy wybierz działanie.'
```

```callout
kind: wskazowka
title: Rysunek paskowy zawsze ratuje
text: 'Jeśli zadanie wydaje się zawiłe, narysuj dwa paski. Przy porównaniu „o ile” dorysuj kawałek wystający poza krótszy pasek. Przy porównaniu „ile razy” podziel dłuższy pasek na równe części wielkości krótszego paska.'
```

## Poćwicz w praktyce

```match
title: Połącz opis z odpowiednim działaniem
pairs:
  - { left: 'o 6 więcej niż 24', right: '$24 + 6 = 30$' }
  - { left: 'o 6 mniej niż 24', right: '$24 - 6 = 18$' }
  - { left: '6 razy więcej niż 24', right: '$24 \cdot 6 = 144$' }
  - { left: '6 razy mniej niż 24', right: '$24 : 6 = 4$' }
  - { left: 'ile razy 24 jest większe od 8?', right: '$24 : 8 = 3$' }
  - { left: 'o ile 24 jest większe od 8?', right: '$24 - 8 = 16$' }
```

```reveal
title: Zadanie 1 – czytanie książki
prompt: 'Pola przeczytała 48 stron książki. To 3 razy więcej, niż przeczytał Staś. Ile stron przeczytał Staś? O ile stron więcej przeczytała Pola?'
hint: 'Pola przeczytała więcej niż Staś, więc wynik dla Stasia musi być mniejszy od 48.'
answer: |
  Staś przeczytał 3 razy mniej stron niż Pola: $48 : 3 = 16$ stron.

  Pola przeczytała o $48 - 16 = 32$ strony więcej niż Staś.

  Sprawdzenie: $16 \cdot 3 = 48$.
```

```reveal
title: Zadanie 2 – półka z książkami
prompt: 'Na półce stoi 12 książek przyrodniczych, a komiksów jest o 24 więcej. Ile razy więcej jest komiksów niż książek przyrodniczych?'
hint: 'To zadanie dwuetapowe: najpierw policz liczbę komiksów (porównanie różnicowe), a potem porównaj liczby ilorazowo.'
answer: |
  1. Liczba komiksów: $12 + 24 = 36$.
  2. Porównanie ilorazowe: $36 : 12 = 3$.

  Komiksów jest **3 razy więcej** niż książek przyrodniczych.
```

```reveal
title: Zadanie 3 – zbiórka makulatury
prompt: 'Klasa IV a zebrała 15 kg makulatury, a klasa IV b zebrała 4 razy więcej. Ile kilogramów makulatury zebrały obie klasy razem?'
hint: 'Najpierw oblicz wynik klasy IV b, a na końcu dodaj zbiory obu klas.'
answer: |
  Klasa IV b zebrała $15 \cdot 4 = 60\text{ kg}$.

  Obie klasy razem zebrały $15 + 60 = 75\text{ kg}$ makulatury.

  (Sprytnie: 1 część + 4 takie same części to razem 5 części, czyli $5 \cdot 15 = 75\text{ kg}$!)
```

## Sprawdź się

```quiz
title: O ile? Ile razy?
questions:
  - question: 'Lena ma 45 zł, a Igor ma 9 zł. Ile razy więcej pieniędzy ma Lena niż Igor?'
    options:
      - text: '5 razy'
        correct: true
      - text: '36 razy'
        feedback: '$45 - 9 = 36$ to odpowiedź na pytanie „o ile zł więcej?”, a my pytamy „ile razy?”.'
      - text: '4 razy'
        feedback: 'Sprawdź dzielenie $45 : 9$.'
      - text: '54 razy'
    explanation: 'Pytamy „ile razy więcej?”, więc dzielimy: $45 : 9 = 5$.'
  - question: 'W dużym pudełku jest 36 kredek – to 3 razy więcej niż w małym pudełku. Ile kredek jest w małym pudełku?'
    options:
      - text: '12'
        correct: true
      - text: '108'
        feedback: 'Małe pudełko nie może mieć więcej kredek niż duże! Dzielimy $36 : 3$.'
      - text: '33'
        feedback: 'W zadaniu mowa o „3 razy więcej”, nie „o 3 więcej”.'
      - text: '9'
    explanation: 'W małym pudełku jest 3 razy mniej kredek niż w dużym: $36 : 3 = 12$.'
  - question: 'Bilet normalny do muzeum kosztuje 28 zł, a bilet ulgowy jest o 14 zł tańszy. Ile razy tańszy jest bilet ulgowy od normalnego?'
    options:
      - text: '2 razy'
        correct: true
      - text: '14 razy'
        feedback: '14 zł to cena biletu ulgowego (i jednocześnie różnica cen), nie iloraz.'
      - text: '4 razy'
      - text: '3 razy'
    explanation: 'Bilet ulgowy kosztuje $28 - 14 = 14\text{ zł}$. Porównujemy ilorazowo: $28 : 14 = 2$ razy.'
  - question: 'Rower kosztuje 800 zł, a hulajnoga 200 zł. O ile złotych rower jest droższy od hulajnogi?'
    options:
      - text: 'o 600 zł'
        correct: true
      - text: 'o 4 zł'
        feedback: '4 to odpowiedź na pytanie „ile razy droższy?”, a nie „o ile złotych?”.'
      - text: 'o 1000 zł'
      - text: 'o 400 zł'
  - question: 'Tomek ma 20 kart kolekcjonerskich, a Maja ma 5 kart. Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: 'Tomek ma o 15 kart więcej niż Maja.'
        correct: true
      - text: 'Tomek ma 4 razy więcej kart niż Maja.'
        correct: true
      - text: 'Maja ma 4 razy mniej kart niż Tomek.'
        correct: true
      - text: 'Maja ma o 4 karty mniej niż Tomek.'
        feedback: 'Maja ma o 15 kart mniej ($20 - 5 = 15$), a 4 razy mniej ($20 : 5 = 4$).'
```

## Podsumowanie

- **Porównywanie różnicowe** („o ile więcej?”, „o ile mniej?”) wiąże się z **odejmowaniem i dodawaniem**.
- **Porównywanie ilorazowe** („ile razy więcej?”, „ile razy mniej?”) wiąże się z **dzieleniem i mnożeniem**.
- Zawsze najpierw ustal, **która wielkość jest większa, a która mniejsza** – nie sugeruj się samym słowem „więcej” w treści zdania.
- Po obliczeniu wyniku warto wykonać szybkie sprawdzenie w drugą stronę, czytając treść zadania z uzyskaną liczbą.
