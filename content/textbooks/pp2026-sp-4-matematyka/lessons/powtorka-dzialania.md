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
    back: 'Trudny czynnik rozbijamy na sumę lub różnicę, np. $6 \cdot 24 = 6 \cdot 20 + 6 \cdot 4$, czyli $120 + 24 = 144$.'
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
    explanation: |
      Dzielenie i mnożenie wykonujemy od lewej do prawej. Najpierw dzielimy przez $100$:

      $$
      3400 : 100 = 34
      $$

      Następnie mnożymy wynik przez $10$:

      $$
      34 \cdot 10 = 340
      $$
  - question: 'Jak najwygodniej obliczyć $7 \cdot 28$ za pomocą rozdzielności mnożenia?'
    options:
      - text: '$7 \cdot 20 + 7 \cdot 8$, czyli $140 + 56 = 196$'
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
    explanation: |
      Rozbijamy $23$ na $20 + 3$ i mnożymy osobno:

      $$
      34 \cdot 20 = 680
      $$

      $$
      34 \cdot 3 = 102
      $$

      Dodajemy oba wyniki:

      $$
      680 + 102 = 782
      $$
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
        feedback: 'Pamiętaj, że $3^2$ to $3 \cdot 3 = 9$, a nie $3 \cdot 2 = 6$.'
    explanation: |
      Stosujemy kolejność działań. Najpierw obliczamy potęgę ($3^2 = 9$):

      $$
      40 - 2 \cdot 9 + 6
      $$

      Następnie wykonujemy mnożenie ($2 \cdot 9 = 18$):

      $$
      40 - 18 + 6
      $$

      Odejmowanie i dodawanie wykonujemy od lewej do prawej ($40 - 18 = 22$):

      $$
      22 + 6 = 28
      $$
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
steps:
  - label: 'Krok 1 – Liczby między $30$ a $40$ z resztą $3$ z dzielenia przez $5$'
    text: 'Do wielokrotności piątki ($30$ oraz $35$) dodajemy resztę $3$:'
    eq: '\begin{aligned} 6 \cdot 5 + 3 &= 33 \\ 7 \cdot 5 + 3 &= 38 \end{aligned}'
    op: 'Sprawdzamy drugi warunek – reszta $1$ przy dzieleniu przez $2$'
    why: 'Liczba dająca resztę $1$ przy dzieleniu przez $2$ musi być nieparzysta.'
  - label: 'Krok 2 – Wybór liczby nieparzystej'
    text: 'Liczba $38$ jest parzysta ($38 : 2 = 19$ bez reszty), natomiast $33$ jest nieparzysta:'
    eq: '33 : 2 = 16\text{ r. }1'
result: 'Tajemnicza liczba to **$33$**.'
```

```reveal
title: Wyzwanie 2 – znajdź dwa błędy Igora
prompt: |
  Igor obliczył wyrażenie $36 : 4 \cdot 3 + 2^3$ w trzech krokach:
  - najpierw policzył $4 \cdot 3 = 12$ oraz $2^3 = 6$,
  - potem zapisał $36 : 12 + 6$,
  - na końcu otrzymał $3 + 6 = 9$.

  Znajdź **dwa błędy**, które popełnił Igor, i podaj poprawny wynik.
hint: 'Sprawdź kolejność dzielenia i mnożenia oraz wartość potęgi $2^3$.'
intro: |
  **Błąd 1:** Igor pomnożył $4 \cdot 3$ przed dzieleniem $36 : 4$, a dzielenie i mnożenie wykonuje się **od lewej do prawej**.

  **Błąd 2:** Igor policzył $2^3$ jako $2 \cdot 3 = 6$, a trzecia potęga to $2 \cdot 2 \cdot 2 = 8$.

  Sprawdźmy poprawne obliczenie krok po kroku:
steps:
  - label: 'Krok 1 – Wyrażenie wyjściowe'
    eq: '36 : 4 \cdot 3 + 2^3'
    op: 'Obliczamy potęgę $2^3 = 8$'
    why: 'Potęga $2^3$ to $2 \cdot 2 \cdot 2 = 8$, a w kolejności działań potęgowanie wykonujemy przed mnożeniem, dzieleniem i dodawaniem.'
  - label: 'Krok 2 – Po potęgowaniu'
    eq: '36 : 4 \cdot 3 + 8'
    op: 'Wykonujemy dzielenie $36 : 4 = 9$'
    why: 'Dzielenie i mnożenie są równorzędne, więc liczymy je od lewej do prawej.'
  - label: 'Krok 3 – Po dzieleniu'
    eq: '9 \cdot 3 + 8'
    op: 'Wykonujemy mnożenie $9 \cdot 3 = 27$'
    why: 'Mnożenie zawsze wykonujemy przed dodawaniem.'
  - label: 'Krok 4 – Dodawanie na koniec'
    eq: '27 + 8 = 35'
result: 'Poprawna wartość wyrażenia wynosi **$35$**.'
```

```reveal
title: Wyzwanie 3 – dwa sklepy z sokami
prompt: 'Na klasową uroczystość potrzeba **12 soków**. W sklepie „Jabłuszko” 1 sok kosztuje 5 zł i trwa promocja „3+1 gratis”. W sklepie „Gruszka” 4-pak soków kosztuje 16 zł (bez innych promocji). Gdzie zakup 12 soków wyjdzie taniej i o ile złotych?'
hint: 'Policz najpierw koszt 4 soków w każdym sklepie, a potem pomnóż przez 3 (bo $3 \cdot 4 = 12$ soków).'
steps:
  - label: 'Krok 1 – Koszt 4 soków w sklepie „Jabłuszko”'
    text: 'W promocji „3+1 gratis” za $4$ soki płacimy jak za $3$.'
    eq: '3 \cdot 5\text{ zł} = 15\text{ zł}'
    op: 'Mnożymy przez $3$, aby kupić $12$ soków'
    why: 'Dwanaście soków to dokładnie $3$ zestawy po $4$ soki ($3 \cdot 4 = 12$).'
  - label: 'Krok 2 – Koszt 12 soków w sklepie „Jabłuszko”'
    eq: '3 \cdot 15\text{ zł} = 45\text{ zł}'
    op: 'Obliczamy koszt $12$ soków w sklepie „Gruszka”'
    why: 'Porównujemy łączny koszt tej samej liczby soków w obu sklepach.'
  - label: 'Krok 3 – Koszt 12 soków w sklepie „Gruszka”'
    text: 'Dwanaście soków to $3$ czteropaki po $16\text{ zł}$.'
    eq: '3 \cdot 16\text{ zł} = 48\text{ zł}'
    op: 'Odejmujemy mniejszą kwotę od większej'
    why: 'Różnica pokaże, o ile złotych tańsze są zakupy w tańszym sklepie.'
  - label: 'Krok 4 – Porównanie obu cen'
    eq: '48\text{ zł} - 45\text{ zł} = 3\text{ zł}'
result: 'Zakup w sklepie **„Jabłuszko”** jest tańszy o **$3\text{ zł}$** ($45\text{ zł}$ zamiast $48\text{ zł}$).'
```

## Podsumowanie

- Znasz sens mnożenia i dzielenia (podział oraz mieszczenie), rozdzielność mnożenia, mnożenie przez 10, 100, 1000 oraz rachunki pisemne.
- Potrafisz wykorzystać reszty z dzielenia do sprawdzania parzystości i obliczeń w kalendarzu.
- Odróżniasz porównywanie różnicowe („o ile?”) od ilorazowego („ile razy?”) i sprawdzasz, która wielkość jest większa.
- Rozpoznajesz dwucyfrowe kwadraty i sześciany oraz pewnie stosujesz kolejność działań.
- Umiesz policzyć wartość zakupów, cenę jednostkową, porównać promocje i skorzystać z rozumowania proporcjonalnego.
