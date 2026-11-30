---
title: 'Jak myśli matematyk: przypadki, kontrprzykłady i proporcje'
requirements: ["kl4-6.1.8", "kl4-6.6.1", "kl4-6.6.2", "kl4-6.6.2.a", "kl4-6.6.2.b", "kl4-6.6.3", "kl4-6.6.3.a", "kl4-6.6.3.b", "kl4-6.6.3.c", "kl4-6.6.3.d"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz krok po kroku swój tok myślenia i podasz argumenty uzasadniające rozwiązanie,'
  - 'podasz przykłady obiektów spełniających warunek oraz kontrprzykłady obalające fałszywe zdania,'
  - 'rozwiążesz zadania metodą prób i poprawek oraz przez systematyczne rozważenie wszystkich przypadków,'
  - 'zliczysz liczby spełniające podane warunki i wykorzystasz rozumowanie proporcjonalne w rachunkach.'
keywords: [rozumowanie matematyczne, kontrprzykład, rozważanie przypadków, metoda prób i poprawek, zliczanie liczb, proporcjonalność, uzasadnianie]
---

## Jeden celny strzał zamiast tysiąca rachunków

Wyobraź sobie, że ktoś na przerwie mówi bardzo pewnym głosem: *„Każda liczba nieparzysta większa od $1$ jest liczbą pierwszą! Popatrz: $3$ jest pierwsza, $5$ jest pierwsza, $7$ też jest pierwsza!”*.

Czy musisz sprawdzić tysiąc kolejnych liczb, żeby ocenić, czy to zdanie jest prawdziwe? Skądże! Wystarczy jeden jedyny celny strzał: **liczba $9$**. Jest nieparzysta, jest większa od $1$, ale dzieli się przez $3$ ($9 = 3 \cdot 3$), więc **nie jest** liczbą pierwszą. Jedno zdanie właśnie rozłożyło całe twierdzenie na łopatki!

```scene
model: matematyka/sito-eratostenesa
title: Szukamy kontrprzykładów sitem
caption: 'Suwak prowadzi sito krok po kroku. Obwiedzione na różowo liczby to kontrprzykłady: nieparzyste, a jednak złożone.'
height: 480
params: { do: 50, etap: 0 }
controls:
  - { id: etap, label: Krok sita, type: slider, min: 0, max: 6, step: 1, value: 0 }
steps:
  - title: Najpierw przykłady
    text: 'Liczby $3$, $5$ i $7$ są nieparzyste i pierwsze. Czy tak jest z **każdą** liczbą nieparzystą większą od $1$? Sprawdźmy wszystkie do $50$.'
    focus: przebierancy
    state: { do: 50, etap: 0, zaznacz: [3, 5, 7] }
  - title: Odpadają parzyste
    text: 'Skoki co $2$ wykreślają liczby parzyste (oprócz samej $2$). W grze zostają liczby nieparzyste – czy wszystkie przetrwają?'
    focus: skoki
    state: { do: 50, etap: 2 }
  - title: Pierwszy kontrprzykład
    text: 'Skoki co $3$ wykreślają $9 = 3 \cdot 3$. Liczba $9$ jest nieparzysta, a nie jest pierwsza – **jeden** taki przykład obala całe zdanie.'
    focus: przebierancy
    state: { do: 50, etap: 3, zaznacz: [9] }
  - title: Wszystkie kontrprzykłady do 50
    text: 'Po przesianiu zostały tylko liczby pierwsze. Obwiedzionych liczb nieparzystych i złożonych jest aż $10$ – a wystarczyłaby jedna.'
    focus: przebierancy
    state: { do: 50, etap: 6, zaznacz: [9, 15, 21, 25, 27, 33, 35, 39, 45, 49] }
parts:
  - id: pierwsze
    name: Liczby pierwsze
    text: 'Zakreślone w kółko. Mają dokładnie dwa dzielniki.'
  - id: skreslone
    name: Liczby złożone
    text: 'Wykreślone, bo są wielokrotnością mniejszej liczby pierwszej.'
  - id: skoki
    name: Skoki
    text: 'Łuki pokazują, jak skaczemy co $p$ po tablicy i wykreślamy każde lądowanie.'
  - id: licznik
    name: Licznik
    text: 'Ile liczb pierwszych, ile skreślonych i ile jeszcze nie sprawdzono.'
```

Na tej lekcji poznasz pięć ulubionych strategii, którymi posługują się matematycy, gdy spotykają zupełnie nowe, nietypowe zadanie – bez gotowego szablonu z podręcznika.

## Strategia 1: Przykłady, kontrprzykłady i jasne uzasadnianie

Często w matematyce sprawdzasz, czy dane twierdzenie jest prawdziwe, albo szukasz obiektu o konkretnych cechach.

```callout
kind: definicja
title: Przykład a kontrprzykład
text: |-
  - **Przykład** pokazuje obiekt, który spełnia dany warunek (np. liczba $12$ jest przykładem liczby podzielnej jednocześnie przez $3$ i przez $4$).
  - **Kontrprzykład** to pojedynczy obiekt, który spełnia założenia zdania, ale **obala** jego wniosek – wystarczy **jeden** kontrprzykład, aby bezspornie udowodnić, że zdanie ze słowami *„każdy”*, *„zawsze”* lub *„nigdy”* jest fałszywe!
```

Sprawdźmy to na dwóch popularnych „pułapkach”:
- **Zdanie A:** *„Każdy czworokąt, który ma wszystkie boki równej długości, jest kwadratem.”*
  * **Ocena:** Fałsz! **Kontrprzykład:** romb o boku $5\ \text{cm}$ i kątach $60^\circ$ oraz $120^\circ$. Spełnia warunek (ma cztery równe boki), ale nie ma kątów prostych, więc nie jest kwadratem.
- **Zdanie B:** *„Jeśli pierwszy prostokąt ma większy obwód niż drugi, to ma też większe pole.”*
  * **Ocena:** Fałsz! **Kontrprzykład:** długi, wąski pasek $10\ \text{cm} \times 1\ \text{cm}$ ma obwód $22\ \text{cm}$ i pole $10\ \text{cm}^2$, a kwadrat $5\ \text{cm} \times 5\ \text{cm}$ ma mniejszy obwód ($20\ \text{cm}$), ale aż ponad dwa razy większe pole ($25\ \text{cm}^2$)!

Kiedy tłumaczysz swoje rozwiązanie drugiej osobie (albo piszesz odpowiedź w zeszycie), stosuj prosty trzyczęściowy szkielet argumentacji:
1. **Co wiemy z treści zadania** (założenia),
2. **Jaki krok robimy i dlaczego wolno go zrobić** (argument),
3. **Jaki stąd płynie wniosek** (odpowiedź + sprawdzenie sensowności!).

## Strategia 2: Systematyczne przypadki i zliczanie liczb z warunkami

Najgorszy sposób na zadania typu *„Ile istnieje takich liczb?”* albo *„Na ile sposobów można rozmienić pieniądze?”* to wypisywanie przykładów na chybił trafił. Bardzo łatwo wtedy coś pominąć albo policzyć dwa razy! Zamiast zgadywać, **dziel problem na rozłączne przypadki w jasnej kolejności**.

**Przykład 1 – zliczanie liczb spełniających warunki:**
*Ile jest liczb dwucyfrowych podzielnych przez $5$, których suma cyfr wynosi $7$?*

Rozbijamy problem według ostatniej cyfry (bo cecha podzielności przez $5$ zostawia tylko dwie możliwości: cyfra jedności to $0$ albo $5$!):
- **Przypadek 1 (cyfra jedności $= 0$):** aby suma cyfr wynosiła $7$, cyfra dziesiątek musi być równa $7 - 0 = 7$. Dostajemy liczbę **$70$**.
- **Przypadek 2 (cyfra jedności $= 5$):** aby suma cyfr wynosiła $7$, cyfra dziesiątek musi być równa $7 - 5 = 2$. Dostajemy liczbę **$25$**.

Czy istnieją jeszcze inne przypadki? Nie, bo żadna inna cyfra jedności nie daje podzielności przez $5$! Mamy więc pełną pewność: istnieją dokładnie **$2$ takie liczby** ($25$ oraz $70$).

**Przykład 2 – rozmienianie monety w uporządkowanej tabeli:**
*Na ile sposobów można rozmienić $10\ \text{zł}$ wyłącznie na monety $5$-złotowe i $2$-złotowe (można użyć jednego rodzaju monet)?*

Porządkujemy przypadki od największej możliwej liczby monet $5$-złotowych w dół:
- **$2$ monety po $5\ \text{zł}$:** zostaje $0\ \text{zł}$ $\longrightarrow$ $0$ monet po $2\ \text{zł}$ (**pasuje!**),
- **$1$ moneta $5\ \text{zł}$:** zostaje $5\ \text{zł}$, a $5$ nie dzieli się przez $2$ (**nie pasuje!**),
- **$0$ monet po $5\ \text{zł}$:** zostaje $10\ \text{zł}$ $\longrightarrow$ $5$ monet po $2\ \text{zł}$ (**pasuje!**).

Odpowiedź: dokładnie na **$2$ sposoby**.

## Strategia 3: Metoda prób i poprawek

Gdy nie od razu widzisz równanie, nie stój w miejscu! Zrób jedną rozsądną **próbę**, sprawdź, w którą stronę i o ile wynik „przestrzelił”, i wykonaj **świadomą poprawkę**.

```derivation
title: 'Przykład 3 – Zagadkowy parking (próby i poprawki)'
intro: 'Na placu stoi $10$ pojazdów – dwukołowe rowery i trójkołowe hulajnogi – które mają łącznie $24$ koła. Ile jest rowerów, a ile hulajnóg?'
idea: 'Strategia „próbuj i poprawiaj”: zgadujemy rozsądny podział, liczymy koła i sprawdzamy, o ile się mylimy. Potem tak poprawiamy podział, żeby błąd zniknął.'
parts:
  - label: 'Próba 1: $5$ rowerów i $5$ hulajnóg'
    idea: 'Zaczynamy od podziału po połowie. Rower ma $2$ koła, hulajnoga – $3$.'
    steps:
      - eq: '5 \cdot 2 + 5 \cdot 3 = 10 + 15 = 25'
        note: 'Wyszło o **$1$ koło za dużo** ($25$ zamiast $24$).'
    final: '25 \neq 24'
  - label: 'Próba 2: $6$ rowerów i $4$ hulajnogi'
    idea: 'Zamieniamy jedną hulajnogę na rower. Pojazdów nadal jest $10$, ale w miejsce $3$ kół są $2$ – liczba kół maleje dokładnie o $1$, czyli tyle, ile było za dużo.'
    steps:
      - eq: '6 \cdot 2 + 4 \cdot 3 = 12 + 12 = 24'
        note: 'Zgadza się z treścią zadania.'
    final: '6\ \text{rowerów i } 4\ \text{hulajnogi}'
result: 'Trafione za drugim razem: na placu stoi **$6$ rowerów** i **$4$ hulajnogi**.'
```

## Strategia 4: Rozumowanie proporcjonalne – skróty w rachunkach i zakupach

Rozumowanie proporcjonalne polega na dostrzeganiu równych krotności – oszczędza mnóstwo czasu zarówno w sklepie, jak i w rachunkach w pamięci!

Na scenie trik „jedną liczbę mnóż, drugą dziel przez tyle samo” na prostokącie z płytek.

```scene
model: matematyka/tabela-proporcji
title: Połowa rzędów, dwa razy dłuższe rzędy
caption: 'Prostokąt z płytek tnie się na pół, a druga połowa staje obok. Kształt się zmienia, liczba płytek – nie.'
height: 440
params: { tryb: mnozenie }
controls:
  - id: przyklad
    label: Przykład
    type: choice
    options: [{ value: 16x25, label: '16 · 25' }, { value: 12x25, label: '12 · 25' }, { value: 18x50, label: '18 · 50' }]
  - { id: etap, label: Ile razy przecięto, type: slider, min: 0, max: 2, step: 1, value: 0 }
steps:
  - title: 16 rzędów po 25
    text: '$16 \cdot 25$ to prostokąt z $16$ rzędów po $25$ płytek. Przerywana kreska tnie go na pół.'
    state: { przyklad: 16x25, etap: 0 }
  - title: Połowa staje obok
    text: 'Dolna połowa przesuwa się obok górnej: $8$ rzędów po $50$. Pierwszą liczbę podzieliliśmy przez $2$, drugą pomnożyliśmy przez $2$.'
    state: { przyklad: 16x25, etap: 1 }
  - title: Jeszcze raz
    text: '$16 \cdot 25 = 8 \cdot 50 = 4 \cdot 100 = 400$. Na końcu mnożymy przez $100$ – w pamięci, w sekundę.'
    focus: lancuch
    state: { przyklad: 16x25, etap: 2 }
  - title: Ta sama sztuczka
    text: '$12 \cdot 25 = 6 \cdot 50 = 3 \cdot 100 = 300$. Tak samo w lekcji: $35 \cdot 16 = 70 \cdot 8 = 560$.'
    focus: lancuch
    state: { przyklad: 12x25, etap: 2 }
parts:
  - id: prostokat
    name: Prostokąt z płytek
    text: 'Liczba płytek to wynik mnożenia: rzędy · płytki w rzędzie.'
  - id: polowa
    name: Cięcie na pół
    text: 'Rzędów robi się $2$ razy mniej, a płytek w rzędzie – $2$ razy więcej.'
  - id: wymiary
    name: Wymiary
    text: 'Liczby przy bokach to dwa czynniki. Pod spodem – ile płytek jest razem.'
  - id: lancuch
    name: Łańcuch równości
    text: 'Jedną liczbę dzielimy przez $2$, drugą mnożymy przez $2$ – wynik się nie zmienia.'
```

- **W zakupach i przepisach:** jeśli $3$ zeszyty kosztują $14\ \text{zł}$, ile kosztuje $12$ takich zeszytów? Nie musisz wyliczać ułamkowej ceny jednego zeszytu ($14 : 3 = 4{,}666\dots$)! Zauważ, że $12$ zeszytów to dokładnie **$4$ razy więcej** niż $3$ zeszyty, więc zapłacisz **$4 \cdot 14 = 56\ \text{zł}$**!

```derivation
title: 'Sprytne mnożenie (jedną liczbę mnóż, drugą dziel przez tyle samo)'
idea: 'Iloczyn się nie zmienia, gdy jeden czynnik pomnożymy, a drugi podzielimy przez tę samą liczbę. Liczbę kończącą się na $5$ mnożymy przez $2$ albo $4$ – dostajemy okrągłą dziesiątkę albo setkę.'
parts:
  - label: 'a)'
    task: '35 \cdot 16'
    steps:
      - eq: '35 \cdot 16'
        op: 'Pierwszą liczbę mnożymy przez $2$, drugą dzielimy przez $2$'
        why: '$35 \cdot 16$ to $35$ grup po $16$. Gdy grup będzie dwa razy więcej, a każda dwa razy mniejsza, razem wyjdzie tyle samo. Z $35$ powstaje okrągłe $70$, a $16$ dzieli się przez $2$ bez reszty.'
      - eq: '(35 \cdot 2) \cdot (16 : 2) = 70 \cdot 8'
        op: 'Mnożymy w pamięci'
        why: '$70$ to $7$ dziesiątek, a $7 \cdot 8 = 56$ – więc $56$ dziesiątek, czyli $560$.'
    final: '35 \cdot 16 = 560'
  - label: 'b)'
    task: '25 \cdot 24'
    steps:
      - eq: '25 \cdot 24'
        op: 'Pierwszą liczbę mnożymy przez $4$, drugą dzielimy przez $4$'
        why: '$25 \cdot 4$ daje okrągłe $100$, a $24$ dzieli się przez $4$ bez reszty.'
      - eq: '(25 \cdot 4) \cdot (24 : 4) = 100 \cdot 6'
        op: 'Mnożymy przez $100$ – dopisujemy dwa zera'
    final: '25 \cdot 24 = 600'
result: 'Trik działa dla każdego iloczynu – wystarczy, że jedną liczbę łatwo pomnożyć do okrągłej, a drugą podzielić bez reszty.'
```

```derivation
title: 'Sprytne dzielenie (obie liczby pomnóż lub podziel przez tę samą liczbę)'
idea: 'Iloraz się nie zmienia, gdy dzielną i dzielnik pomnożymy (albo podzielimy) przez tę samą niezerową liczbę – obie zmieniamy w **tę samą stronę**. Tak jak $6$ ciastek dla $2$ osób daje po tyle samo co $12$ ciastek dla $4$ osób.'
parts:
  - label: 'a)'
    task: '180 : 15'
    steps:
      - eq: '180 : 15'
        op: 'Obie liczby mnożymy przez $2$'
        why: 'Z dzielnika $15$ powstaje okrągłe $30$, przez które łatwiej dzielić.'
      - eq: '(180 \cdot 2) : (15 \cdot 2) = 360 : 30'
        op: 'Obie liczby dzielimy przez $10$ – skreślamy po jednym zerze'
        why: 'To ta sama zasada, tylko w drugą stronę: dzielenie obu liczb przez $10$ nie zmienia ilorazu.'
      - eq: '36 : 3 = 12'
    final: '180 : 15 = 12'
  - label: 'b)'
    task: '450 : 25'
    steps:
      - eq: '450 : 25'
        op: 'Obie liczby mnożymy przez $4$'
        why: 'Dzielnik $25$ zamienia się w wygodne $100$. Dzielna: $450 \cdot 4$ to dwa razy $900$, czyli $1800$.'
      - eq: '(450 \cdot 4) : (25 \cdot 4) = 1800 : 100'
        op: 'Dzielimy przez $100$ – skreślamy dwa zera'
      - eq: '1800 : 100 = 18'
    final: '450 : 25 = 18'
```

```steps
title: Zestaw narzędzi każdego matematyka – od czego zacząć trudne zadanie?
steps:
  - icon: '✏️'
    title: 'Narysuj schemat lub tabelę'
    text: 'Zapisz zależności skrótowo na rysunku – oko zauważy wzór szybciej niż ściana tekstu.'
  - icon: '🪜'
    title: 'Podziel problem na mniejsze etapy lub przypadki'
    text: 'Zamiast szukać odpowiedzi naraz, uporządkuj przypadki rosnąco albo podziel zadanie na dwa proste pytania.'
  - icon: '🎯'
    title: 'Zrób próbę i popraw – albo poszukaj kontrprzykładu'
    text: 'Przy zadaniu „czy zawsze?” najpierw spróbuj je obalić jednym prostym kontrprzykładem. Przy szukaniu liczb przetestuj pierwszą wartość i popraw ją.'
  - icon: '⚖️'
    title: 'Użyj proporcji i sprawdź sensowność wyniku'
    text: 'Szukaj prostych krotności, a na końcu zapytaj: czy mój wynik ma sens i czy spełnia WSZYSTKIE warunki zadania?'
done: Mam pełną skrzynkę narzędzi matematycznych!
```

## Poćwicz w praktyce

```match
title: Połącz zadanie z najbardziej pomocną strategią rozumowania
pairs:
  - { left: 'Sprawdź, czy każda liczba podzielna przez 3 jest nieparzysta', right: 'Poszukanie jednego kontrprzykładu (np. liczby 6)' }
  - { left: 'Ile jest liczb dwucyfrowych o sumie cyfr równej 5?', right: 'Systematyczne wypisanie wszystkich przypadków rosnąco' }
  - { left: '5 batoników kosztuje 13 zł – ile kosztuje 15 batoników?', right: 'Rozumowanie proporcjonalne (3 razy więcej = 39 zł)' }
  - { left: 'W klasie jest o 4 dziewczęta więcej niż chłopców, razem 26 osób', right: 'Metoda prób i poprawek albo proste równanie' }
```

```reveal
title: Zadanie 1 – zliczanie liczb z warunkami (wszystkie przypadki!)
prompt: 'Ile jest liczb trzycyfrowych mniejszych od $300$, które składają się wyłącznie z różnych cyfr wybranych ze zbioru $\{1, 2, 3, 4\}$?'
hint: 'Pierwsza cyfra (setek) może być równa tylko $1$ albo $2$. Wypisz uporządkowanie wszystkie możliwości dla setki równej $1$, a potem dla setki równej $2$.'
answer: |-
  Rozważamy dwa rozłączne przypadki dla cyfry setek (liczba musi być mniejsza od $300$, a cyfry nie mogą się powtarzać):
  - **Cyfra setek $= 1$:** pozostałe dwie cyfry wybieramy z $\{2, 3, 4\}$:
    $123,\ 124,\ 132,\ 134,\ 142,\ 143$ ($6$ liczb).
  - **Cyfra setek $= 2$:** pozostałe dwie cyfry wybieramy z $\{1, 3, 4\}$:
    $213,\ 214,\ 231,\ 234,\ 241,\ 243$ ($6$ liczb).

  Łącznie istnieje dokładnie **$12$ takich liczb**.
```

```reveal
title: Zadanie 2 – obalenie zdania jednym kontrprzykładem
prompt: 'Zuzia twierdzi: „Suma dwóch dowolnych liczb pierwszych jest zawsze liczbą parzystą”. Czy Zuzia ma rację? Uzasadnij odpowiedź i podaj przykład albo kontrprzykład.'
hint: 'Pamiętasz najmniejszą liczbę pierwszą? Dodaj ją do dowolnej innej liczby pierwszej!'
answer: |-
  Zuzia **nie ma racji**.

  **Kontrprzykład:** liczby $2$ i $3$ są liczbami pierwszymi, ale ich suma wynosi $2 + 3 = 5$, a $5$ jest liczbą **nieparzystą**!

  **Uzasadnienie:** liczba $2$ jest jedyną parzystą liczbą pierwszą. Kiedy dodamy $2$ do jakiejkolwiek innej liczby pierwszej (nieparzystej), wynik zawsze będzie nieparzysty!
```

```reveal
title: Zadanie 3 – rozumowanie proporcjonalne w pamięci
prompt: 'Oblicz w głowie (bez rachunku pisemnego), korzystając z proporcjonalności: a) $45 \cdot 18$, b) $350 : 25$, c) koszt $15$ bułek, jeśli $5$ bułek kosztuje $6{,}50\ \text{zł}$.'
hint: 'W (a) pomnóż $45$ przez $2$ i podziel $18$ przez $2$. W (b) pomnóż obie liczby przez $4$. W (c) porównaj $15$ bułek z $5$ bułkami!'
idea: 'Iloczyn się nie zmienia, gdy jeden czynnik pomnożymy, a drugi podzielimy przez tę samą liczbę. Iloraz się nie zmienia, gdy obie liczby pomnożymy przez tę samą liczbę. A gdy rzeczy jest kilka razy więcej, płacimy tyle samo razy więcej.'
parts:
  - label: '(a) Sprytne mnożenie'
    task: '45 \cdot 18'
    steps:
      - eq: '45 \cdot 18'
        op: 'Pierwszą liczbę mnożymy przez $2$, drugą dzielimy przez $2$'
        why: '$45 \cdot 2$ daje okrągłe $90$, a $18 : 2$ – prostą jednocyfrową $9$. Zamiast dwóch liczb dwucyfrowych mnożymy $90$ przez $9$.'
      - eq: '(45 \cdot 2) \cdot (18 : 2) = 90 \cdot 9'
        op: 'Mnożymy w pamięci'
        why: '$90$ to $9$ dziesiątek, a $9 \cdot 9 = 81$ – więc $81$ dziesiątek, czyli $810$.'
    final: '45 \cdot 18 = 810'
  - label: '(b) Sprytne dzielenie'
    task: '350 : 25'
    steps:
      - eq: '350 : 25'
        op: 'Obie liczby mnożymy przez $4$'
        why: 'Iloraz się nie zmienia, a z dzielnika $25$ powstaje $100$. Dzielna: dwa razy $350$ to $700$, cztery razy – $1400$.'
      - eq: '(350 \cdot 4) : (25 \cdot 4) = 1400 : 100'
        op: 'Dzielimy przez $100$ – skreślamy po dwa zera'
    final: '350 : 25 = 14'
  - label: '(c) Proporcja przy zakupach'
    idea: '$15$ bułek to $3$ razy więcej niż $5$ bułek ($15 : 5 = 3$), więc zapłacimy $3$ razy więcej.'
    steps:
      - eq: '3 \cdot 6{,}50\text{ zł}'
        op: 'Rozbijamy: $3 \cdot 6 + 3 \cdot 0{,}50$'
        why: 'Mnożymy osobno złote i grosze: $3 \cdot 6 = 18\text{ zł}$ oraz $3 \cdot 0{,}50 = 1{,}50\text{ zł}$.'
      - eq: '18\text{ zł} + 1{,}50\text{ zł} = 19{,}50\text{ zł}'
    final: '15\ \text{bułek} \to 19{,}50\text{ zł}'
```

## Sprawdź się

```quiz
title: Strategie matematycznego myślenia
questions:
  - question: 'Która liczba jest poprawnym kontrprzykładem obalającym zdanie: „Każda liczba podzielna przez $3$ jest nieparzysta”?'
    options:
      - text: '$6$'
        correct: true
      - text: '$9$'
        feedback: 'Liczba $9$ dzieli się przez $3$ i jest nieparzysta – potwierdza to zdanie, a nie obala!'
      - text: '$4$'
        feedback: 'Liczba $4$ jest parzysta, ale nie dzieli się przez $3$ – nie spełnia założenia zdania!'
      - text: '$15$'
    explanation: 'Liczba $6$ dzieli się przez $3$, a mimo to jest parzysta – tym samym obala zdanie jako kontrprzykład.'
  - question: 'Ile istnieje liczb dwucyfrowych większych od $20$ i mniejszych od $60$, których cyfra jedności jest równa $4$ lub $7$?'
    options:
      - text: '$8$'
        correct: true
      - text: '$6$'
        feedback: 'Sprawdź wszystkie możliwe cyfry dziesiątek: $2, 3, 4$ oraz $5$ – dla każdej z nich mamy po dwie liczby!'
      - text: '$10$'
        feedback: 'Liczby z cyfrą dziesiątek $6$ ($64, 67$) są już większe od $60$, więc odpadają.'
      - text: '$4$'
    explanation: 'Wypisujemy przypadki uporządkowanie: $24, 27, 34, 37, 44, 47, 54, 57$ – dokładnie $8$ liczb.'
  - question: 'Cztery jednakowe paczki kawy ważą razem $1{,}8\ \text{kg}$. Ile waży $12$ takich paczek?'
    options:
      - text: '$5{,}4\ \text{kg}$'
        correct: true
      - text: '$3{,}6\ \text{kg}$'
        feedback: '$3{,}6\ \text{kg}$ waży $8$ paczek ($2$ razy więcej). $12$ paczek to aż $3$ razy więcej niż $4$!'
      - text: '$7{,}2\ \text{kg}$'
      - text: '$4{,}5\ \text{kg}$'
    explanation: 'Skoro $12$ paczek to $3$ razy więcej niż $4$ paczki, ich masa wynosi $3 \cdot 1{,}8 = 5{,}4\ \text{kg}$.'
  - question: 'Które przekształcenie poprawnie ułatwia obliczenie ilorazu $275 : 25$ w pamięci?'
    options:
      - text: 'Pomnożenie obu liczb przez $4$, czyli $1100 : 100 = 11$'
        correct: true
      - text: 'Pomnożenie pierwszej liczby przez $4$ i podzielenie drugiej przez $4$'
        feedback: 'To zasada dla **mnożenia**, nie dla dzielenia! W dzieleniu obie liczby mnożymy (lub dzielimy) przez tę samą liczbę.'
      - text: 'Dodanie $75$ do obu liczb, czyli $350 : 100 = 3{,}5$'
        feedback: 'Dodanie tej samej liczby do dzielnej i dzielnika zmienia wynik dzielenia!'
      - text: 'Pomnożenie obu liczb przez $2$, czyli $550 : 25 = 22$'
        feedback: 'Jeśli mnożysz przez $2$, pomnóż **obie** liczby: $550 : 50 = 11$.'
    explanation: |
      Pomnożenie dzielnej i dzielnika przez $4$ nie zmienia ilorazu:

      $$
      275 : 25 = 1100 : 100
      $$

      Dzielimy przez $100$:

      $$
      1100 : 100 = 11
      $$
  - question: 'W kasetce było $8$ banknotów – wyłącznie $10$-złotowe i $20$-złotowe – o łącznej wartości $130\ \text{zł}$. Ile było banknotów $20$-złotowych?'
    options:
      - text: '$5$'
        correct: true
      - text: '$4$'
        feedback: 'Sprawdź próbę: $4$ dwudziestki to $80\ \text{zł}$, a $4$ dziesiątki to $40\ \text{zł}$ – razem $120\ \text{zł}$, o $10\ \text{zł}$ za mało! Zamień jedną dziesiątkę na dwudziestkę.'
      - text: '$6$'
        feedback: 'Sprawdź próbę: $6$ dwudziestek to $120\ \text{zł}$, a $2$ dziesiątki to $20\ \text{zł}$ – razem $140\ \text{zł}$, o $10\ \text{zł}$ za dużo!'
      - text: '$3$'
    explanation: |
      Sprawdzamy $5$ banknotów po $20\text{ zł}$ oraz $3$ banknoty po $10\text{ zł}$ (razem $8$ banknotów):

      $$
      5 \cdot 20\text{ zł} = 100\text{ zł}
      $$

      $$
      3 \cdot 10\text{ zł} = 30\text{ zł}
      $$

      Dodajemy obie kwoty:

      $$
      100\text{ zł} + 30\text{ zł} = 130\text{ zł}
      $$
```

## Podsumowanie

- Dobre rozwiązanie matematyczne to nie tylko wynik, ale też jasne **uzasadnienie** każdego kroku.
- Aby obalić ogólne twierdzenie, wystarczy **jeden trafny kontrprzykład**.
- Zliczając liczby lub sposoby ułożenia, zawsze **rozważaj przypadki w ustalonym porządku**, żeby niczego nie pominąć ani nie powtórzyć.
- **Metoda prób i poprawek** oraz **rozumowanie proporcjonalne** (krotności w mnożeniu, dzieleniu i zadaniach praktycznych) pozwalają szybko rozwiązywać nietypowe problemy bez zbędnych rachunków pisemnych.
