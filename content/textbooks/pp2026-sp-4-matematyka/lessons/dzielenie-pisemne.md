---
title: Dzielenie pisemne przez liczbę jednocyfrową
requirements: ["kl4-6.1.10"]
minutes: 90
status: szkic
goals:
  - wyjaśnisz za pomocą banknotów, dlaczego dzielenie pisemne zaczynamy od najwyższego rzędu,
  - wykonasz dzielenie pisemne przez liczbę jednocyfrową sposobem kreskowym,
  - poradzisz sobie z pierwszą cyfrą mniejszą od dzielnika oraz z zerem w ilorazie i sprawdzisz wynik mnożeniem.
keywords: [dzielenie pisemne, sposób kreskowy, rozmienianie, zero w ilorazie, sprawdzenie mnożeniem, szacowanie]
---

## Wygrana w konkursie programistycznym

Nadia, Leon i Blanka wygrali zespołowo **738 zł** w szkolnym konkursie programistycznym. Nagrodę odebrali w kopercie: **7 banknotów po 100 zł**, **3 banknoty po 10 zł** i **8 monet po 1 zł**. Jak podzielą pieniądze sprawiedliwie między 3 osoby?

Spróbuj rozdać te pieniądze w modelu. Po prawej ten sam podział zapisuje się w zeszycie.

```scene
model: matematyka/dzielenie-banknoty
title: 'Dzielimy 738 zł na 3 osoby'
caption: Kliknij kopertę albo przycisk pod spodem. Kolory jak w klockach – setki różowe, dziesiątki niebieskie, jedności żółte.
height: 480
controls:
  - id: zadanie
    label: Przykład
    type: choice
    value: "738:3"
    options:
      - { value: "738:3", label: "738 : 3" }
      - { value: "648:4", label: "648 : 4" }
      - { value: "917:7", label: "917 : 7" }
  - { id: krok, label: Wykonane kroki, type: slider, min: 0, max: 5, step: 1, value: 0 }
steps:
  - title: Koperta z nagrodą
    text: 'W kopercie jest **738 zł**: 7 banknotów po 100 zł, 3 banknoty po 10 zł i 8 monet po 1 zł. Trzy osoby czekają na równy podział.'
    state: { zadanie: "738:3", krok: 0 }
  - title: Najpierw setki
    text: 'Zaczynamy od największych banknotów. 7 setek dla 3 osób: każda dostaje po **2**, bo $2 \cdot 3 = 6$. Jedna setka zostaje w kopercie. W zeszycie nad setkami wpisujemy 2.'
    state: { zadanie: "738:3", krok: 1 }
  - title: Rozmieniamy setkę
    text: 'Banknotu nie da się przeciąć. **Rozmieniamy** go na 10 banknotów po 10 zł. Razem z trzema z koperty mamy **13 dziesiątek** – w zeszycie obok reszty 1 spisujemy 3.'
    state: { zadanie: "738:3", krok: 2 }
  - title: Teraz dziesiątki
    text: '13 dziesiątek dla 3 osób: po **4**, bo $4 \cdot 3 = 12$. Jedna dziesiątka zostaje.'
    state: { zadanie: "738:3", krok: 3 }
  - title: Rozmieniamy dziesiątkę
    text: 'Dziesiątkę zamieniamy na 10 monet po 1 zł. Razem z ośmioma z koperty mamy **18 jedności**.'
    state: { zadanie: "738:3", krok: 4 }
  - title: Na koniec jedności
    text: '18 monet dla 3 osób: po **6**, nic nie zostaje. Każda osoba ma **246 zł**. Sprawdzenie: $246 \cdot 3 = 738$.'
    state: { zadanie: "738:3", krok: 5 }
parts:
  - id: koperta
    name: Koperta
    text: Pieniądze, które jeszcze czekają na podział. Zawsze zaczynamy od największych banknotów.
  - id: osoby
    name: Kupki osób
    text: Każda osoba dostaje tyle samo. Pod kupką widać, ile złotych już na niej leży.
  - id: reszta
    name: Reszta do rozmienienia
    text: 'To, czego nie dało się rozdać po równo. Banknot 100 zł rozmieniamy na 10 banknotów po 10 zł, a banknot 10 zł – na 10 monet po 1 zł.'
  - id: zapis
    name: Zapis w zeszycie
    text: 'Ten sam podział sposobem kreskowym: pod dzielną odejmujemy to, co rozdane, i spisujemy następną cyfrę.'
  - id: iloraz
    name: Iloraz
    text: Cyfry nad kreską mówią, ile setek, dziesiątek i jedności dostała każda osoba.
```

Zauważ ważną rzecz! Dodawanie, odejmowanie i mnożenie pisemne zaczynaliśmy od prawej strony (od jedności). W dzieleniu jest **odwrotnie** – zaczynamy od **lewej strony**, czyli od największych banknotów! Dlaczego? Bo niepodzieloną setkę można rozmienić na dziesiątki, a potem niepodzieloną dziesiątkę na jedności!

```steps
title: Dzielimy 738 zł na 3 osoby banknot po banknocie
steps:
  - icon: 💵
    text: '**Setki**: mamy 7 banknotów po 100 zł dla 3 osób. Każda osoba dostaje po **2 setki** ($2 \cdot 3 = 6$ rozdanych). Zostaje **1 setka**.'
  - icon: 🔄
    text: 'Nie rozetniemy banknotu stuzłotowego nożyczkami! **Rozmieniamy** tę 1 setkę na 10 dziesiątek. Razem z 3 dziesiątkami z koperty mamy teraz **13 dziesiątek**.'
  - text: '**Dziesiątki**: 13 dziesiątek dzielimy między 3 osoby. Każda osoba dostaje po **4 dziesiątki** ($4 \cdot 3 = 12$ rozdanych). Zostaje **1 dziesiątka**.'
  - icon: 🪙
    text: '**Rozmieniamy** 1 dziesiątkę na 10 monet po 1 zł. Razem z 8 monetami z koperty mamy **18 jedności**. $18 : 3 = \mathbf{6}$ monet dla każdej osoby, nic nie zostaje!'
  - title: Wynik i sprawdzenie
    text: 'Każda osoba dostaje 2 setki, 4 dziesiątki i 6 jedności, czyli **246 zł**. Sprawdź mnożeniem: $246 \cdot 3 = 738$. Zgadza się!'
done: Genialne!
```

## Zapis kreskowy: cztery kroki w kółko

W zeszycie nie rysujemy banknotów – zapisujemy dokładnie ten sam podział w słupku (sposobem kreskowym). Nad dzielną rysujemy poziomą kreskę, a nad nią będziemy wpisywać cyfry wyniku (ilorazu), równo nad kolumnami setek, dziesiątek i jedności.

W każdej kolumnie powtarzasz cztery krótkie kroki: **Podziel → Pomnóż → Odejmij → Spisz kolejną cyfrę**.

Spójrz na nasz podział $738 : 3 = 246$ w tabeli kolumn:

| etap | setki | dziesiątki | jedności | co robimy? |
|---|:---:|:---:|:---:|---|
| **wynik (iloraz)** | **2** | **4** | **6** | wpisujemy nad kreską: **246** |
| dzielna ($: 3$) | 7 | 3 | 8 | zaczynamy od 7 setek |
| $- \; 2 \cdot 3$ | $-6$ | | | rozdaliśmy 6 setek |
| zostaje i spisujemy 3 | **1** | **3** | | 1 setka + 3 dziesiątki = 13 dziesiątek |
| $- \; 4 \cdot 3$ | $-1$ | $2$ | | rozdaliśmy 12 dziesiątek |
| zostaje i spisujemy 8 | | **1** | **8** | 1 dziesiątka + 8 jedności = 18 jedności |
| $- \; 6 \cdot 3$ | | $-1$ | $8$ | rozdaliśmy 18 jedności |
| reszta | | | **0** | koniec – wszystko podzielone! |

```callout
kind: zapamietaj
title: Cztery kroki dzielenia pisemnego
text: 'W każdej kolumnie od lewej do prawej: **1. Podziel** (ile razy mieści się dzielnik?). **2. Pomnóż** (cyfrę wyniku przez dzielnik). **3. Odejmij** (ile zostało do rozmienienia?). **4. Spisz** kolejną cyfrę dzielnej i powtórz!'
```

## Dwie wielkie pułapki w dzieleniu pisemnym

Gdy opanujesz cztery kroki, uważaj na dwie sytuacje, w których najczęściej zdarzają się pomyłki. Obie są bardzo proste, jeśli pamiętasz o banknotach!

```scene
model: matematyka/dzielenie-banknoty
title: 'Dwie pułapki na banknotach'
caption: Przejdź przewodnik, a potem wybierz przykład i rozdawaj po swojemu. Patrz, co pojawia się nad kreską.
height: 480
controls:
  - id: zadanie
    label: Przykład
    type: choice
    value: "256:4"
    options:
      - { value: "256:4", label: "256 : 4" }
      - { value: "832:4", label: "832 : 4" }
      - { value: "920:4", label: "920 : 4" }
  - { id: krok, label: Wykonane kroki, type: slider, min: 0, max: 5, step: 1, value: 0 }
steps:
  - title: 'Pułapka 1: za mało setek'
    text: '**256 zł** dla 4 osób. W kopercie są tylko 2 banknoty po 100 zł. Czy każda z 4 osób dostanie całą setkę?'
    state: { zadanie: "256:4", krok: 0 }
  - title: Nic nad setkami
    text: 'Nie wystarczy. Nikt nie dostaje setki, więc nad setkami **nic nie piszemy** – wynik będzie miał tylko dwie cyfry.'
    state: { zadanie: "256:4", krok: 1 }
  - title: Od razu rozmieniamy
    text: 'Obie setki rozmieniamy na 20 dziesiątek. Razem z pięcioma z koperty to **25 dziesiątek** – dlatego w zeszycie dzielimy od razu liczbę 25.'
    state: { zadanie: "256:4", krok: 2 }
  - title: Wynik dwucyfrowy
    text: '$25 : 4 = 6$ (zostaje 1 dziesiątka), potem $16 : 4 = 4$. Wynik: **64**. Sprawdzenie: $64 \cdot 4 = 256$.'
    state: { zadanie: "256:4", krok: 5 }
  - title: 'Pułapka 2: zero w środku'
    text: 'Teraz **832 zł** dla 4 osób. Setki dzielą się równo: po 2, nic nie zostaje.'
    state: { zadanie: "832:4", krok: 1 }
  - title: Trzy dziesiątki dla czterech osób
    text: 'Spisujemy 3 dziesiątki. Dla 4 osób to za mało – każda dostaje **0 dziesiątek**. To zero **trzeba zapisać** nad kreską. Bez niego wyszłoby 28 zamiast 208!'
    state: { zadanie: "832:4", krok: 3 }
  - title: Rozmieniamy trzy dziesiątki
    text: 'Trzy dziesiątki zamieniamy na 30 monet. Razem z dwiema z koperty mamy **32 jedności**.'
    state: { zadanie: "832:4", krok: 4 }
  - title: Wynik z zerem
    text: '$32 : 4 = 8$. Każda osoba ma **208 zł**: 2 setki, 0 dziesiątek i 8 jedności. Sprawdzenie: $208 \cdot 4 = 832$.'
    state: { zadanie: "832:4", krok: 5 }
parts:
  - id: koperta
    name: Koperta
    text: Pieniądze, które jeszcze czekają na podział.
  - id: osoby
    name: Kupki osób
    text: Jeśli w jakimś rzędzie nikt nic nie dostał, na kupkach nie przybywa ani jedna sztuka – a w wyniku stoi zero.
  - id: reszta
    name: Reszta do rozmienienia
    text: Gdy banknotów jest mniej niż osób, wszystkie zostają i idą do rozmienienia.
  - id: zapis
    name: Zapis w zeszycie
    text: 'Każda spisana cyfra daje jedną cyfrę nad kreską – choćby zero.'
  - id: iloraz
    name: Iloraz
    text: 'Na samym początku zera nie piszemy (64, a nie 064). W środku i na końcu wyniku zero musi stać (208, 230).'
```

```steps
title: 'Pułapka 1 – pierwsza cyfra jest mniejsza od dzielnika (256 : 4)'
steps:
  - icon: 💵
    text: 'Mamy **2 setki**, 5 dziesiątek i 6 jedności dla **4** osób. Czy 2 banknoty po 100 zł wystarczą, żeby każda z 4 osób dostała całą setkę? Nie!'
  - text: 'Od razu rozmieniamy 2 setki na 20 dziesiątek. Razem z 5 dziesiątkami mamy **25 dziesiątek**.'
  - text: 'Nad cyfrą setek nic nie piszemy! Zaczynamy pisać wynik nad **dziesiątkami**: $25 : 4 = \mathbf{6}$ ($6 \cdot 4 = 24$, zostaje $1$ dziesiątka).'
  - text: 'Spisujemy 6 jedności → mamy **16**. $16 : 4 = \mathbf{4}$ ($4 \cdot 4 = 16$, zostaje $0$).'
  - title: Wynik
    text: '$256 : 4 = \mathbf{64}$. Sprawdzenie: $64 \cdot 4 = 256$!'
done: Zobaczmy drugą pułapkę!
```

Teraz najważniejsza pułapka całego rozdziału – **zero w środku (lub na końcu) ilorazu**! Policzmy $832 : 4$. Najpierw oszacujmy: $800 : 4 = 200$, więc wynik musi być nieco większy niż $200$.

```steps
title: 'Pułapka 2 – zero w ilorazie (832 : 4)'
steps:
  - text: '**Setki**: $8 : 4 = \mathbf{2}$ ($2 \cdot 4 = 8$, zostaje $0$). Wpisujemy **2** nad setkami.'
  - icon: ⚠️
    text: 'Spisujemy kolejną cyfrę – **3** dziesiątki. Pytamy: ile czwórek mieści się w 3? **Zero!**'
  - text: 'Musisz wpisać **0** w wyniku nad kolumną dziesiątek! Gdyby tego zera zabrakło, wynik miałby tylko dwie cyfry (28 zamiast 208).'
  - text: 'Dopiero po wpisaniu zera spisujemy kolejną cyfrę – **2**. Teraz mamy **32** jedności. $32 : 4 = \mathbf{8}$ ($8 \cdot 4 = 32$, zostaje $0$).'
  - title: Wynik i kontrola
    text: '$832 : 4 = \mathbf{208}$. Sprawdź szacowaniem (około $200$) i mnożeniem: $208 \cdot 4 = 832$. Idealnie!'
done: Nie zgubię zera!
```

To samo dotyczy **zera na końcu dzielnej**, na przykład w dzieleniu $920 : 4$:
- $9 : 4 = \mathbf{2}$ (zostaje 1),
- spisujemy 2 → $12 : 4 = \mathbf{3}$ (zostaje 0),
- spisujemy 0 → $0 : 4 = \mathbf{0}$! Wpisujemy **0** na końcu wyniku.
Otrzymujemy **$920 : 4 = 230$** (a nie $23$!).

```callout
kind: uwaga
title: Każda spisana cyfra musi dać jedną cyfrę w wyniku!
text: 'Od momentu wpisania pierwszej cyfry wyniku obowiązuje prosta zasada: **spisujesz jedną cyfrę → wpisujesz jedną cyfrę nad kreską**. Jeśli dzielnik się nie mieści, tą cyfrą jest **0**. Na koniec zawsze oszacuj wynik i sprawdź go mnożeniem!'
```

## Twoja kolej

```order
title: Cztery powtarzane kroki
task: Ułóż w odpowiedniej kolejności cztery kroki, które powtarzamy w każdej kolumnie dzielenia pisemnego.
items:
  - 'Podziel (sprawdź, ile razy dzielnik mieści się w bieżącej liczbie).'
  - 'Pomnóż (zapisaną cyfrę wyniku pomnóż przez dzielnik).'
  - 'Odejmij (oblicz, ile zostało do rozmienienia).'
  - 'Spisz kolejną cyfrę dzielnej z góry.'
```

```match
title: Połącz dzielenie z jego szybkim oszacowaniem
pairs:
  - { left: '$832 : 4$', right: 'około 200' }
  - { left: '$1584 : 8$', right: 'około 200' }
  - { left: '$294 : 6$', right: 'około 50' }
  - { left: '$3618 : 9$', right: 'około 400' }
```

```reveal
title: Zadanie 1 – dzielenie pisemne krok po kroku
prompt: 'Najpierw oszacuj, a potem oblicz pisemnie i sprawdź mnożeniem: $648 : 4$.'
hint: 'Oszacuj: $600 : 4 = 150$. W słupku: najpierw $6 : 4$, potem spisujesz 4, a na końcu 8.'
answer: 'Setki: $6 : 4 = 1$ ($1 \cdot 4 = 4$, zostaje 2). Spisujemy 4 → $24 : 4 = 6$ ($6 \cdot 4 = 24$, zostaje 0). Spisujemy 8 → $8 : 4 = 2$ (zostaje 0). Wynik: **$162$**. Sprawdzenie: $162 \cdot 4 = 648$.'
```

```reveal
title: Zadanie 2 – uwaga na zero w środku!
prompt: 'Oblicz pisemnie: $618 : 3$. Sprawdź wynik mnożeniem.'
hint: 'Po podzieleniu $6 : 3 = 2$ spisujesz cyfrę $1$. Ile trójek mieści się w $1$? Pamiętaj o wpisaniu zera!'
answer: 'Setki: $6 : 3 = 2$ (zostaje 0). Spisujemy 1: $1 : 3 = \mathbf{0}$ (wpisujemy 0 nad dziesiątkami!). Spisujemy 8 → $18 : 3 = 6$ (zostaje 0). Wynik: **$206$**. Sprawdzenie: $206 \cdot 3 = 618$.'
```

```reveal
title: Zadanie 3 – detektyw błędów i większa liczba
prompt: 'a) Leon policzył $918 : 9$ i napisał wynik $12$. Wyjaśnij, skąd wziął się błąd, i podaj poprawny wynik. b) Oblicz pisemnie $1235 : 5$.'
hint: 'W a) oszacuj $900 : 9 = 100$ – dlaczego Leon zgubił jedną cyfrę? W b) pierwsza cyfra 1 jest mniejsza od 5, więc zacznij od 12 setek!'
answer: 'a) Leon po spisaniu cyfry 1 zapomniał wpisać **0** w rzędzie dziesiątek ilorazu. Poprawny wynik to **$102$** ($102 \cdot 9 = 918$). b) $12 : 5 = 2$ (zostaje 2); spisujemy 3 → $23 : 5 = 4$ (zostaje 3); spisujemy 5 → $35 : 5 = 7$ (zostaje 0). Wynik: **$247$** ($247 \cdot 5 = 1235$).'
```

## Sprawdź się

```quiz
title: Dzielenie pisemne
questions:
  - question: 'Ile wynosi $536 : 4$?'
    options:
      - text: '134'
        correct: true
      - text: '124'
        feedback: 'Sprawdź dziesiątki: po odjęciu $5 - 4 = 1$ i spisaniu 3 mamy $13 : 4 = 3$, a nie $2$.'
      - text: '139'
        feedback: 'Sprawdź mnożeniem: $139 \cdot 4 = 556$, za dużo!'
      - text: '14'
        feedback: 'Oszacuj: $500 : 4$ to ponad $100$.'
    explanation: '$5 : 4 = 1$ (r. 1), $13 : 4 = 3$ (r. 1), $16 : 4 = 4$. Sprawdzenie: $134 \cdot 4 = 536$.'
  - question: 'Ile wynosi $624 : 6$?'
    options:
      - text: '104'
        correct: true
      - text: '14'
        feedback: 'Zgubiono zero w dziesiątkach! Oszacuj: $600 : 6 = 100$.'
      - text: '140'
        feedback: 'Sprawdź mnożeniem: $140 \cdot 6 = 840$, to za dużo.'
      - text: '102'
        feedback: '$24 : 6 = 4$, nie $2$.'
  - question: 'Ile wynosi $378 : 7$?'
    options:
      - text: '54'
        correct: true
      - text: '53'
        feedback: 'Sprawdź mnożeniem: $53 \cdot 7 = 371$, brakuje jeszcze 7.'
      - text: '504'
        feedback: 'Pierwsza cyfra 3 jest mniejsza od 7, więc zaczynamy od 37 dziesiątek – wynik ma dwie cyfry.'
      - text: '44'
    explanation: '$37 : 7 = 5$ ($5 \cdot 7 = 35$, zostaje 2), spisujemy 8 → $28 : 7 = 4$. Wynik: $54$.'
  - question: 'Ile wynosi $840 : 4$?'
    options:
      - text: '210'
        correct: true
      - text: '21'
        feedback: 'Nie gub zera na końcu! Po spisaniu zera $0 : 4 = 0$. Sprawdź: $21 \cdot 4 = 84$, a nie $840$.'
      - text: '201'
        feedback: '$201 \cdot 4 = 804$, a dzielna to $840$.'
      - text: '240'
  - question: 'Dlaczego dzielenie pisemne zaczynamy od lewej strony (od najwyższego rzędu)?'
    options:
      - text: 'Bo niepodzielone większe jednostki (np. setki) możemy rozmienić na mniejsze (dziesiątki) i dołożyć do następnej kolumny.'
        correct: true
      - text: 'Bo wynik zawsze ma tyle samo cyfr co dzielna.'
        feedback: 'Nie zawsze – na przykład $256 : 4 = 64$ ma dwie cyfry, a dzielna ma trzy.'
      - text: 'Bo po prawej stronie zawsze stoi zero.'
      - text: 'Nie ma powodu – równie łatwo byłoby zaczynać od jedności.'
  - question: 'Ile cyfr ma wynik dzielenia $435 : 5$? Odpowiedz bez pełnego liczenia.'
    options:
      - text: '2 cyfry'
        correct: true
      - text: '3 cyfry'
        feedback: '4 setki nie wystarczą dla 5 osób po całej setce ($4 < 5$), więc wynik jest mniejszy niż 100.'
      - text: '1 cyfra'
        feedback: '10 · 5 = 50, a 435 jest dużo większe niż 50.'
      - text: '4 cyfry'
    explanation: 'Ponieważ $4 < 5$, zaczynamy od 43 dziesiątek – wynik ma cyfrę dziesiątek i jedności ($435 : 5 = 87$).'
```

## Podsumowanie

- Dzielenie pisemne zaczynamy **od lewej strony** (od największego rzędu), żeby to, co zostanie po podziale, rozmienić na mniejszy rząd.
- Powtarzamy cztery kroki: **Podziel → Pomnóż → Odejmij → Spisz kolejną cyfrę**.
- Jeśli pierwsza cyfra dzielnej jest mniejsza od dzielnika, bierzemy od razu dwie pierwsze cyfry.
- Gdy po spisaniu cyfry dzielnik nie mieści się ani razu, **zawsze wpisujemy 0** w wyniku!
- Wynik dzielenia sprawdzamy przez **szacowanie** i **mnożenie** (iloraz $\cdot$ dzielnik = dzielna).
