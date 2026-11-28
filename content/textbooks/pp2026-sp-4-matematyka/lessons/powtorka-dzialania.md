---
title: 'Powtórka: mnożenie i dzielenie'
requirements: []
minutes: 45
status: szkic
goals:
  - uporządkujesz wszystkie najważniejsze umiejętności z rozdziału „Mnożenie i dzielenie”,
  - poćwiczysz rachunki w pamięci, pisemne, reszty, potęgi i kolejność działań w zadaniach mieszanych,
  - sprawdzisz się w zadaniach z rozumowaniem i zakupami przed sprawdzianem.
keywords: [powtórka, mnożenie, dzielenie, reszta, potęga, kolejność działań, cena jednostkowa, proporcjonalność]
---

## Mapa rozdziału

Przed Tobą cały rozdział w pigułce. Przejrzyj siedem kroków i sprawdź, które tematy masz już w małym palcu, a którym warto jeszcze poświęcić chwilkę uwagi.

```steps
title: Co już umiesz z mnożenia i dzielenia?
steps:
  - icon: 🧱
    text: '**Sens mnożenia i dzielenia**: mnożenie to równe grupy lub prostokąt z płytek. Dzielenie ma dwa znaczenia – **podział** na równe części oraz **mieszczenie** (ile porcji zmieści się w całości). Nigdy nie dzielimy przez **0**!'
  - icon: ⚡
    text: '**Sprytne rachunki i 10, 100, 1000**: mnożąc przez 10, 100, 1000 dopisujemy zera; stosujemy **rozdzielność** ($7 \cdot 28 = 7 \cdot 20 + 7 \cdot 8$) oraz **podwajanie i połowienie** ($16 \cdot 25 = 4 \cdot 100$).'
  - icon: ✍️
    text: '**Mnożenie i dzielenie pisemne**: umiemy mnożyć przez liczby jedno- i dwucyfrowe oraz dzielić pisemnie przez liczby jednocyfrowe – a wynik dzielenia zawsze sprawdzamy mnożeniem.'
  - icon: 📅
    text: '**Reszty i kalendarz**: reszta jest zawsze mniejsza od dzielnika. Reszta z dzielenia przez **2** odróżnia liczby parzyste od nieparzystych, a reszta z dzielenia przez **7** wskazuje dzień tygodnia.'
  - icon: ⚖️
    text: '**Dwa sposoby porównywania**: pytanie „**o ile?**” to odejmowanie lub dodawanie (porównanie różnicowe), a pytanie „**ile razy?**” to dzielenie lub mnożenie (porównanie ilorazowe).'
  - icon: 🎲
    text: '**Potęgi: kwadraty i sześciany**: $a^2 = a \cdot a$ (płytki w kwadracie), $a^3 = a \cdot a \cdot a$ (kostki w sześcianie). Dwucyfrowe kwadraty to 16, 25, 36, 49, 64, 81, a sześciany to 27 i 64.'
  - icon: 🛒
    text: '**Kolejność działań i zakupy**: nawiasy → potęgi → mnożenie i dzielenie (od lewej) → dodawanie i odejmowanie (od lewej). Na paragonie: $\text{Wartość} = \text{Cena} \cdot \text{Ilość}$, a promocje porównujemy przez cenę 1 sztuki.'
done: Zaczynamy trening!
```

Mnożenie to prostokąt z kratek – a rozdzielność to po prostu jego rozcięcie. Zobacz to jeszcze raz na przykładzie z quizu.

```scene
model: matematyka/prostokat-mnozenia
title: 'Przypomnij sobie w obrazie: rozcinamy prostokąt 7 · 28'
caption: Przeciągnij przerywaną linię albo przesuń suwak. Gdziekolwiek przetniesz, obie części mają tyle samo rzędów co cały prostokąt.
height: 440
params: { tryb: ciecie }
controls:
  - { id: rzedy, label: Rzędy, type: slider, min: 1, max: 10, value: 7 }
  - { id: kolumny, label: Kratek w rzędzie, type: slider, min: 2, max: 30, value: 28 }
  - { id: ciecie, label: Linia cięcia, type: slider, min: 0, max: 29, value: 20 }
  - { id: blad, label: 'Błąd: mnożę tylko jedną część', type: toggle }
steps:
  - title: 7 rzędów po 28
    text: 'Iloczyn $7 \cdot 28$ to prostokąt: **7 rzędów**, w każdym **28 kratek**. Liczenie wszystkich kratek po kolei trwałoby długo.'
    state: { rzedy: 7, kolumny: 28, ciecie: 0, blad: false }
  - title: Tniemy 28 na 20 i 8
    text: 'Pionowa linia dzieli każdy rząd na **20** i **8** kratek. Lewa część: $7 \cdot 20 = 140$.'
    state: { rzedy: 7, kolumny: 28, ciecie: 20, blad: false }
    focus: lewa
  - title: Prawa część też ma 7 rzędów
    text: 'Prawa część: $7 \cdot 8 = 56$. Razem $140 + 56 = 196$, czyli $7 \cdot 28 = 196$.'
    state: { rzedy: 7, kolumny: 28, ciecie: 20, blad: false }
    focus: prawa
  - title: 'Pułapka: 7 · 20 + 8'
    text: 'Częsty błąd to $7 \cdot 20 + 8 = 148$. Na rysunku widać, co się wtedy dzieje: z prawej części zostaje **tylko jeden rząd**, a pozostałe 6 rzędów po 8 kratek znika.'
    state: { rzedy: 7, kolumny: 28, ciecie: 20, blad: true }
  - title: Twoja kolej
    text: 'Ustaw $6 \cdot 24$ i przetnij na $20 + 4$. Czy wychodzi $120 + 24 = 144$, jak na fiszce?'
    state: { rzedy: 6, kolumny: 24, ciecie: 20, blad: false }
parts:
  - id: kratka
    name: Kratka
    text: Jedna kratka to jedna sztuka. Iloczyn to liczba wszystkich kratek.
  - id: ciecie
    name: Linia cięcia
    text: 'Dzieli każdy rząd na dwie części. Przeciągnij ją albo przesuń suwak **Linia cięcia**.'
  - id: lewa
    name: Lewa część
    text: 'Tyle samo rzędów co cały prostokąt, tylko krótsze rzędy – tu pełne dziesiątki.'
  - id: prawa
    name: Prawa część
    text: 'Też ma **wszystkie** rzędy. Dlatego przez liczbę rzędów mnożymy obie części.'
  - id: iloczyn
    name: Rachunek
    text: 'Rozdzielność: $a \cdot (b + c) = a \cdot b + a \cdot c$.'
```

## Słowniczek

Odwracaj fiszki i sprawdzaj, czy potrafisz wytłumaczyć każde pojęcie własnymi słowami.

```flashcards
title: Pojęcia z rozdziału
cards:
  - front: 'czynniki i iloczyn'
    back: 'Liczby, które mnożymy, to czynniki, a wynik mnożenia to iloczyn. Przykład: w $6 \cdot 7 = 42$ czynniki to 6 i 7, a iloczyn to 42.'
  - front: 'dzielna, dzielnik, iloraz'
    back: 'W dzieleniu $56 : 8 = 7$ dzielną jest 56, dzielnikiem 8, a wynik 7 to iloraz. Dzielnik nigdy nie może być równy 0.'
  - front: 'dzielenie z resztą'
    back: 'Gdy liczba nie dzieli się równo, zostaje reszta mniejsza od dzielnika. Przykład: $37 : 5 = 7\text{ r. }2$, bo $7 \cdot 5 + 2 = 37$.'
  - front: 'rozdzielność mnożenia'
    back: 'Trudny czynnik rozbijamy na sumę lub różnicę, np. $6 \cdot 24 = 6 \cdot 20 + 6 \cdot 4 = 120 + 24 = 144$.'
  - front: 'porównanie różnicowe'
    back: 'Odpowiada na pytanie „o ile więcej?” lub „o ile mniej?”. Wiąże się z odejmowaniem i dodawaniem.'
  - front: 'porównanie ilorazowe'
    back: 'Odpowiada na pytanie „ile razy więcej?” lub „ile razy mniej?”. Wiąże się z dzieleniem i mnożeniem.'
  - front: 'kwadrat i sześcian liczby'
    back: 'Kwadrat to druga potęga ($a^2 = a \cdot a$), a sześcian to trzecia potęga ($a^3 = a \cdot a \cdot a$).'
  - front: 'kolejność działań'
    back: '1. Nawiasy, 2. Potęgowanie, 3. Mnożenie i dzielenie (od lewej do prawej), 4. Dodawanie i odejmowanie (od lewej do prawej).'
  - front: 'cena jednostkowa'
    back: 'Koszt 1 sztuki, 1 kg lub 1 litra towaru. Obliczamy ją jako Wartość : Ilość – pozwala uczciwie porównywać promocje.'
```

## Szybka rozgrzewka

```match
title: Połącz wyrażenie lub opis z wynikiem
pairs:
  - { left: '$45 \cdot 100$', right: '4500' }
  - { left: '$37 : 5$', right: '7 r. 2' }
  - { left: '$4^3$', right: '64' }
  - { left: '$30 - 12 : 3$', right: '26' }
  - { left: '$16 \cdot 25$', right: '400' }
  - { left: '6 zeszytów po 7 zł', right: '42 zł' }
```

## Zadania mieszane

```quiz
title: Powtórka – osiem pytań z całego rozdziału
questions:
  - question: 'Ile wynosi wynik działania $3400 : 100 \cdot 10$?'
    options:
      - text: '340'
        correct: true
      - text: '34'
        feedback: 'Po podzieleniu przez 100 dostajesz 34 – trzeba jeszcze pomnożyć przez 10!'
      - text: '3400'
      - text: '3'
        feedback: 'Dzielenie i mnożenie wykonujemy od lewej do prawej: $(3400 : 100) \cdot 10$.'
    explanation: 'Najpierw $3400 : 100 = 34$, a potem $34 \cdot 10 = 340$.'
  - question: 'Jak najwygodniej obliczyć $7 \cdot 28$ za pomocą rozdzielności mnożenia?'
    options:
      - text: '$7 \cdot 20 + 7 \cdot 8 = 140 + 56 = 196$'
        correct: true
      - text: '$7 \cdot 20 + 8 = 148$'
        feedback: 'Przez 7 trzeba pomnożyć oba składniki – zarówno 20, jak i 8!'
      - text: '$7 \cdot 2 + 7 \cdot 8 = 70$'
        feedback: 'Cyfra 2 stoi w rzędzie dziesiątek, więc oznacza 20, a nie 2.'
      - text: '$7 \cdot 30 - 2 = 208$'
        feedback: 'Jeśli używasz $30 - 2$, odejmujesz $7 \cdot 2 = 14$, czyli $210 - 14 = 196$.'
  - question: 'Ile wynosi iloczyn $34 \cdot 23$?'
    options:
      - text: '782'
        correct: true
      - text: '772'
        feedback: 'Sprawdź przeniesienie przy dodawaniu $680 + 102$.'
      - text: '682'
      - text: '170'
        feedback: 'Pamiętaj, że dwójka w 23 to 20, a nie 2.'
    explanation: '$34 \cdot 20 = 680$ oraz $34 \cdot 3 = 102$. Razem: $680 + 102 = 782$.'
  - question: 'Na wycieczkę jedzie 50 uczniów. Jeden bus zabiera maksymalnie 8 osób. Ile takich busów trzeba zamówić, aby pojechali wszyscy uczniowie?'
    options:
      - text: '7 busów'
        correct: true
      - text: '6 busów'
        feedback: '6 busów zabierze tylko $6 \cdot 8 = 48$ osób – dwoje uczniów musiałoby zostać!'
      - text: '8 busów'
      - text: '5 busów'
    explanation: '$50 : 8 = 6\text{ r. }2$. Dla pozostałych 2 osób potrzebny jest siódmy bus.'
  - question: 'Dziś jest sobota. Jaki dzień tygodnia będzie za 18 dni?'
    options:
      - text: 'środa'
        correct: true
      - text: 'wtorek'
        feedback: 'Sprawdź resztę z dzielenia $18 : 7$: to 4, nie 3.'
      - text: 'czwartek'
      - text: 'poniedziałek'
    explanation: '$18 : 7 = 2\text{ r. }4$. Od soboty 4 dni naprzód: niedziela (1), poniedziałek (2), wtorek (3), środa (4).'
  - question: 'Kasia ma 42 zł – to 6 razy więcej, niż ma Tomek. Ile pieniędzy ma Tomek?'
    options:
      - text: '7 zł'
        correct: true
      - text: '252 zł'
        feedback: 'Kasia ma więcej pieniędzy niż Tomek, więc Tomek musi mieć mniej niż 42 zł!'
      - text: '36 zł'
        feedback: 'W zadaniu jest „6 razy więcej”, a nie „o 6 zł więcej”.'
      - text: '8 zł'
    explanation: 'Tomek ma 6 razy mniej niż Kasia: $42 : 6 = 7\text{ zł}$.'
  - question: 'Ile wynosi wartość wyrażenia $40 - 2 \cdot 3^2 + 6$?'
    options:
      - text: '28'
        correct: true
      - text: '16'
        feedback: 'Po mnożeniu mamy $40 - 18 + 6$. Odejmowanie i dodawanie wykonujemy od lewej do prawej!'
      - text: '10'
        feedback: 'Najpierw potęgowanie $3^2 = 9$, a nie $(2 \cdot 3)^2 = 36$.'
      - text: '34'
        feedback: 'Pamiętaj, że $3^2 = 3 \cdot 3 = 9$, nie $3 \cdot 2 = 6$.'
    explanation: '$40 - 2 \cdot 9 + 6 = 40 - 18 + 6 = 22 + 6 = 28$.'
  - question: 'Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: 'Liczba 64 jest jednocześnie kwadratem i sześcianem liczby naturalnej.'
        correct: true
      - text: 'Nie można dzielić przez zero.'
        correct: true
      - text: 'Przy dzieleniu przez 6 reszta może wynosić 6.'
        feedback: 'Reszta jest zawsze mniejsza od dzielnika – przy dzieleniu przez 6 możliwe są tylko reszty 0, 1, 2, 3, 4, 5.'
      - text: 'W wyrażeniu $20 - 6 + 4$ najpierw obliczamy $20 - 6$.'
        correct: true
```

## Wyzwania z rozumowaniem

```reveal
title: Wyzwanie 1 – tajemnicza liczba z resztą
prompt: 'Szukamy liczby większej niż 30 i mniejszej niż 40. Przy dzieleniu przez 5 daje resztę 3, a przy dzieleniu przez 2 daje resztę 1. Jaka to liczba?'
hint: 'Wypisz najpierw liczby między 31 a 39, które dzielone przez 5 dają resztę 3, a potem wybierz tę nieparzystą.'
answer: 'Liczby podzielne przez 5 to 30 i 35. Po dodaniu reszty 3 dostajemy liczby **33** ($6 \cdot 5 + 3$) oraz **38** ($7 \cdot 5 + 3$). Drugi warunek mówi, że liczba daje resztę 1 przy dzieleniu przez 2, czyli jest **nieparzysta**. Spośród 33 i 38 nieparzysta jest tylko **33**.'
```

```reveal
title: Wyzwanie 2 – znajdź dwa błędy Igora
prompt: |
  Igor obliczył wyrażenie $36 : 4 \cdot 3 + 2^3$ w ten sposób:  
  $36 : 4 \cdot 3 + 2^3 = 36 : 12 + 6 = 3 + 6 = 9$.

  Znajdź **dwa błędy**, które popełnił Igor, i podaj poprawny wynik.
hint: 'Sprawdź kolejność dzielenia i mnożenia oraz wartość potęgi $2^3$.'
answer: |
  **Błąd 1**: Igor pomnożył $4 \cdot 3$ przed dzieleniem $36 : 4$, a dzielenie i mnożenie wykonuje się **od lewej do prawej**.

  **Błąd 2**: Igor policzył $2^3$ jako $2 \cdot 3 = 6$, a to $2 \cdot 2 \cdot 2 = 8$.

  **Poprawne rozwiązanie**: $36 : 4 \cdot 3 + 2^3 = 9 \cdot 3 + 8 = 27 + 8 = 35$.
```

```reveal
title: Wyzwanie 3 – dwa sklepy z sokami
prompt: 'Na klasową uroczystość potrzeba **12 soków**. W sklepie „Jabłuszko” 1 sok kosztuje 5 zł i trwa promocja „3+1 gratis”. W sklepie „Gruszka” 4-pak soków kosztuje 16 zł (bez innych promocji). Gdzie zakup 12 soków wyjdzie taniej i o ile złotych?'
hint: 'Policz najpierw koszt 4 soków w każdym sklepie, a potem pomnóż przez 3 (bo $3 \cdot 4 = 12$ soków).'
answer: |
  - **Sklep „Jabłuszko”**: w promocji „3+1 gratis” za 4 soki płacimy jak za 3, czyli $3 \cdot 5 = 15\text{ zł}$. Za 12 soków (3 zestawy po 4) zapłacimy $3 \cdot 15 = 45\text{ zł}$.
  - **Sklep „Gruszka”**: 12 soków to 3 czteropaki, czyli $3 \cdot 16 = 48\text{ zł}$.

  Zakup w sklepie **„Jabłuszko”** jest tańszy o **3 zł** ($48 - 45 = 3\text{ zł}$).
```

## Podsumowanie

- Znasz sens mnożenia i dzielenia (podział oraz mieszczenie), rozdzielność mnożenia, mnożenie przez 10, 100, 1000 oraz rachunki pisemne.
- Potrafisz wykorzystać reszty z dzielenia do sprawdzania parzystości i obliczeń w kalendarzu.
- Odróżniasz porównywanie różnicowe („o ile?”) od ilorazowego („ile razy?”) i sprawdzasz, która wielkość jest większa.
- Rozpoznajesz dwucyfrowe kwadraty i sześciany oraz pewnie stosujesz kolejność działań.
- Umiesz policzyć wartość zakupów, cenę jednostkową, porównać promocje i skorzystać z rozumowania proporcjonalnego.
