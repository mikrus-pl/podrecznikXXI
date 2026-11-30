---
title: 'Projekt: własne badanie statystyczne danych społecznych lub klimatycznych'
requirements: ["kl4-6.5.2", "kl4-6.p1.1", "kl4-6.p1.4"]
minutes: 45
status: szkic
goals:
  - 'samodzielnie lub w zespole zaplanujesz proste badanie statystyczne na lokalny temat środowiskowy lub społeczny,'
  - 'zbierzesz rzeczywiste dane, zweryfikujesz ich poprawność i uporządkujesz je w przejrzystej tabeli,'
  - 'obliczysz sumy, procenty i średnie arytmetyczne oraz zobrazujesz wyniki na czytelnym wykresie,'
  - 'sformułujesz i zaprezentujesz klasie konkretne, policzalne wnioski wynikające z danych.'
keywords: [projekt badawczy, badanie statystyczne, dane środowiskowe, emisja CO₂, oszczędzanie wody, średnia arytmetyczna, prezentacja wniosków]
---

## Zamiast danych z książki – prawdziwe liczby z Twojego świata

Codziennie słyszymy hasła: *„Oszczędzaj wodę!”*, *„Wybieraj rower zamiast samochodu!”*, *„Ogranicz jednorazowy plastik!”*. Brzmią słusznie, ale dopóki nie przeliczysz ich na konkretne liczby ze swojej szkoły albo domu, pozostają tylko ogólnymi sloganami.

W tym projekcie wcielisz się (samodzielnie albo w 2–4-osobowym zespole) w rolę badaczki lub badacza. Wybierzesz aktualny temat z otoczenia, zbierzesz **prawdziwe dane**, policzysz **średnie arytmetyczne** i przedstawisz klasie twarde wnioski oparte na matematyce!

## Wybierz temat projektu (albo wymyśl własny!)

Możesz skorzystać z jednej z trzech gotowych propozycji albo wspólnie z nauczycielem zdefiniować własny lokalny problem:

| Propozycja tematu | Jakie dane zbierasz? | Co policzysz matematycznie? |
|---|---|---|
| **1. Dojazd klasy do szkoły a emisja CO₂** | Ankieta w klasie: środek transportu (pieszo, rower, autobus, auto) oraz długość trasy w obie strony (w km) | Udział procentowy środków transportu, łączna i **średnia dzienna emisja CO₂** na ucznia oraz w całym roku szkolnym ($180$ dni) |
| **2. Tydzień z wodomierzem lub kranem** | Odczyty domowego wodomierza przez $7$ dni albo pomiar czasu i zużycia wody podczas mycia zębów / rąk | **Średnie dzienne zużycie wody** na jedną osobę (w litrach i $\text{m}^3$) oraz roczna oszczędność po zmianie nawyku |
| **3. Drugie śniadanie bez plastiku i segregacja** | $5$-dniowa obserwacja w klasie: ile jednorazowych opakowań / butelek trafia do kosza vs ile osób ma bidon i pudełko wielorazowe | **Średnia dzienna liczba odpadów** na ucznia, projekcja na miesiąc i rok szkolny, skala oszczędności |

Tak może wyglądać Temat 2 po zebraniu danych: tydzień zużycia wody pewnej rodziny (jeden klocek to $10$ litrów).

```scene
model: matematyka/wyrownywanie-wiez
title: Tydzień z wodomierzem
caption: 'Wybierz tydzień i przesuń suwak – dni wyrównują się do średniej, a suma tygodnia się nie zmienia.'
height: 460
params: { zestaw: woda1 }
controls:
  - id: zestaw
    label: Tydzień
    type: choice
    value: woda1
    options: [{ value: woda1, label: 1 – zwykły }, { value: woda2, label: 2 – po zmianie nawyków }]
  - { id: postep, label: Wyrównywanie, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
steps:
  - title: Siedem dni, siedem wież
    text: 'Każdy dzień to wieża z klocków po $10\ \text{l}$. Najwyższa jest sobota – $620\ \text{l}$.'
    focus: wieze
    state: { zestaw: woda1, postep: 0 }
  - title: Średnie dzienne zużycie
    text: 'Po wyrównaniu każdy dzień ma $510\ \text{l}$: suma tygodnia $3570\ \text{l}$ podzielona przez $7$ dni.'
    focus: poziom
    state: { zestaw: woda1, postep: 100 }
  - title: Tydzień po zmianie nawyków
    text: 'W drugim tygodniu suma to $2940\ \text{l}$, a średnia $2940 : 7 = 420\ \text{l}$ – o $90\ \text{l}$ mniej każdego dnia.'
    focus: poziom
    state: { zestaw: woda2, postep: 100 }
  - title: Policzalny wniosek
    text: 'Dla rodziny to $90\ \text{l}$ dziennie, czyli w roku $365 \cdot 90 = 32\,850\ \text{l}$ – prawie $33\ \text{m}^3$ wody. Taki wniosek z liczbą kończy dobry projekt.'
    focus: suma
    state: { zestaw: woda2, postep: 100 }
parts:
  - id: wieze
    name: Wieże
    text: 'Każda wieża to jedna liczba z zestawu – tyle klocków, ile wynosi ta liczba.'
  - id: klocek
    name: Przenoszony klocek
    text: 'Klocki wędrują z wyższych wież na niższe. Żadnego nie dokładamy i żadnego nie wyrzucamy.'
  - id: poziom
    name: Poziom średniej
    text: 'Wysokość, na której wszystkie wieże się zrównały: suma podzielona przez liczbę wież – **średnia arytmetyczna**.'
  - id: suma
    name: Suma
    text: 'Łączna liczba klocków. Przenoszenie jej nie zmienia.'
```

## Wzorcowa mini-analiza – zobacz, jak to wygląda na liczbach!

Spójrz na przykładowe opracowanie **Tematu 1** dla $20$-osobowej klasy VI. Zespół przeprowadził krótką ankietę i użył uśrednionych wskaźników emisji (pieszo i rower: $0\ \text{g}\ \text{CO}_2/\text{km}$, autobus miejski: ok. $70\ \text{g}\ \text{CO}_2$ na pasażera na $\text{km}$, samochód osobowy z jednym uczniem: ok. $160\ \text{g}\ \text{CO}_2/\text{km}$):

| Sposób dojazdu | Liczba osób | Udział w klasie | Średnia trasa dziennie (w obie strony) | Dzienna emisja CO₂ całej grupy |
|---|---:|---:|---:|---:|
| Pieszo | $6$ | $30\%$ | $1{,}5\ \text{km}$ | $0\ \text{kg}$ |
| Rower / hulajnoga | $4$ | $20\%$ | $3\ \text{km}$ | $0\ \text{kg}$ |
| Autobus miejski | $5$ | $25\%$ | $4\ \text{km}$ | $5 \cdot 4 \cdot 70\ \text{g} = 1400\ \text{g}$ ($1{,}4\ \text{kg}$) |
| Samochód osobowy | $5$ | $25\%$ | $6\ \text{km}$ | $5 \cdot 6 \cdot 160\ \text{g} = 4800\ \text{g}$ ($4{,}8\ \text{kg}$) |
| **Razem cała klasa** | **$20$** | **$100\%$** | – | **$6{,}2\ \text{kg}\ \text{CO}_2$ dziennie** |

Zobacz, jak z jednej tabeli zespół wyliczył konkretne wnioski i policzalną zmianę:

```derivation
title: 'Przykład – Wnioski z tabeli dojazdów klasy VI'
intro: 'Dane z tabeli: klasa ($20$ osób) wytwarza dziennie $6{,}2\ \text{kg}\ \text{CO}_2$. Samochód z jednym uczniem daje $160\ \text{g}$ na każdy kilometr, a trasa samochodem to $6\ \text{km}$ dziennie. Rok szkolny to $180$ dni nauki.'
idea: 'Z jednej liczby – dziennej emisji klasy – wyciągamy trzy wnioski: średnią na osobę, emisję w całym roku i to, ile da przesiadka z samochodu na rower.'
parts:
  - label: 'Średnia dzienna emisja na jednego ucznia'
    task: '6{,}2\ \text{kg} : 20'
    idea: 'Średnia to suma podzielona przez liczbę osób – jakby całą emisję klasy rozdzielić po równo na $20$ uczniów. Dzielenie przez $20$ to dzielenie przez $2$ i przez $10$: $6{,}2 : 2 = 3{,}1$, a $3{,}1 : 10 = 0{,}31$.'
    steps:
      - eq: '6{,}2\ \text{kg} : 20 = 0{,}31\ \text{kg}'
        op: 'Zamieniamy na gramy'
        why: '$1\ \text{kg} = 1000\ \text{g}$, więc kilogramy mnożymy przez $1000$ – przecinek przesuwa się o $3$ miejsca w prawo.'
    final: '0{,}31\ \text{kg} = 310\ \text{g}\ \text{CO}_2 \text{ dziennie na osobę}'
  - label: 'Emisja całej klasy w roku szkolnym'
    task: '6{,}2\ \text{kg} \cdot 180'
    idea: 'Każdego z $180$ dni nauki klasa wytwarza tyle samo, więc dzienną emisję mnożymy przez liczbę dni.'
    steps:
      - eq: '6{,}2 \cdot 180 = 6 \cdot 180 + 0{,}2 \cdot 180'
        op: 'Mnożymy każdą część osobno'
        why: 'Rozbijamy $6{,}2$ na $6$ i $0{,}2$: $6 \cdot 180 = 1080$, a $0{,}2 \cdot 180$ to dwie dziesiąte ze $180$, czyli $36$.'
      - eq: '1080 + 36 = 1116'
        note: 'To ponad **$1{,}1$ tony $\text{CO}_2$** ($1\ \text{t} = 1000\ \text{kg}$), z czego ponad trzy czwarte pochodzi z zaledwie pięciu samochodów.'
    final: '6{,}2\ \text{kg} \cdot 180 = 1116\ \text{kg}'
  - label: 'Oszczędność po przesiadce $3$ osób na rower'
    idea: 'Uczeń dowożony samochodem wytwarza dziennie $6$ razy po $160\ \text{g}$ (bo jedzie $6\ \text{km}$). Rowerem – zero, więc tyle właśnie oszczędza każda przesiadka. Potem mnożymy przez $3$ osoby i $80$ ciepłych dni szkolnych.'
    steps:
      - eq: '6 \cdot 160\ \text{g} = 960\ \text{g}'
        op: 'Zamieniamy na kilogramy'
        why: '$1\ \text{kg} = 1000\ \text{g}$, więc gramy dzielimy przez $1000$.'
      - eq: '960\ \text{g} = 0{,}96\ \text{kg}'
        op: 'Mnożymy przez $3$ osoby i $80$ dni'
        why: 'Każda z $3$ osób oszczędza dziennie $0{,}96\ \text{kg}$, i tak przez $80$ dni – mnożymy przez obie liczby.'
      - eq: '3 \cdot 0{,}96\ \text{kg} \cdot 80 = 2{,}88\ \text{kg} \cdot 80 = 230{,}4\ \text{kg}'
    final: '\text{oszczędność: } 230{,}4\ \text{kg}\ \text{CO}_2'
result: 'Połowa klasy ($50\%$) dociera do szkoły zeroemisyjnie, średnia wynosi **$310\ \text{g}\ \text{CO}_2$** na osobę, a przesiadka choćby $3$ osób z samochodu na rower w $80$ ciepłych dni zmniejsza emisję aż o **$230{,}4\ \text{kg}\ \text{CO}_2$**!'
```

## Przewodnik wykonania projektu – sześć kroków do sukcesu

Zanim zbierzesz własne dane, zobacz na przykładzie klasy IVa i ankiety o dojazdach do szkoły, jak surowe odpowiedzi zamieniają się w tabelę i diagram.

```scene
model: matematyka/plotki-i-diagram
title: Od ankiety do diagramu
caption: 'Kliknij „następna odpowiedź” – karteczka trafia do tabeli jako kreska, a słupek rośnie. Kliknięcie wiersza dokłada głos bez karteczki: patrz, co pokaże kontrola sumy.'
height: 460
params: { n: 0, plotki: true }
controls:
  - { id: n, label: Przeczytane karteczki, type: slider, min: 0, max: 25, step: 1, value: 0 }
  - { id: plotki, label: Zliczaj płotkami po 5, type: toggle, value: true }
steps:
  - title: Surowe dane
    text: 'Każda karteczka to odpowiedź jednej osoby: P – pieszo, R – rower lub hulajnoga, A – autobus lub tramwaj, S – samochód. Z takiej kupki nic jeszcze nie widać.'
    focus: karteczki
    state: { n: 0, plotki: true, wskaz: '' }
  - title: Porządkujemy w tabeli
    text: 'Czytamy karteczki po kolei: każda to jedna kreska przy swojej kategorii. Co piąta kreska zamyka płotek po $5$.'
    focus: tabela
    state: { n: 10, plotki: true, wskaz: plotek }
  - title: Kontrola danych
    text: 'Suma z tabeli musi się równać liczbie karteczek: $11 + 5 + 5 + 4 = 25$. Tak sprawdzamy, czy nikt nie zniknął i nikt nie jest policzony dwa razy.'
    focus: suma
    state: { n: 25, plotki: true, wskaz: '' }
  - title: Wykres
    text: 'Diagram słupkowy pokazuje to samo co tabela – od razu widać, czego jest najwięcej. Oś zaczyna się od zera i ma równą podziałkę.'
    focus: diagram
    state: { n: 25, plotki: true, wskaz: '' }
  - title: Twoja kolej – pomyłka w danych
    text: 'Kliknij dwa razy dowolny wiersz tabeli, jakby ktoś wpisał odpowiedź podwójnie. Kontrola sumy od razu wykryje błąd.'
    state: { n: 25, plotki: true, wskaz: '' }
parts:
  - id: karteczki
    name: Surowe odpowiedzi
    text: '25 karteczek z ankiety. Przeczytane są przekreślone.'
  - id: tabela
    name: Tabela liczebności
    text: 'Każda karteczka to jedna kreska przy swojej kategorii. Kliknij wiersz, żeby dołożyć głos.'
  - id: suma
    name: Kontrola sumy
    text: 'Suma głosów z tabeli ma się równać liczbie karteczek. Jeśli nie – w danych jest błąd.'
  - id: diagram
    name: Diagram słupkowy
    text: 'Wysokość słupka = liczba osób. Oś zaczyna się od zera, podziałka jest równa.'
  - id: przyciski
    name: Następna odpowiedź
    text: 'Czyta jedną karteczkę. „Od nowa” wraca do surowych danych.'
```

```steps
title: Plan pracy nad własnym badaniem statystycznym
steps:
  - icon: '🎯'
    title: 'Krok 1: Postaw konkretne pytanie badawcze i podziel role'
    text: 'Zapisz jednym zdaniem, czego chcesz się dowiedzieć (np. „Ile jednorazowych butelek plastikowych kupuje nasza klasa średnio w ciągu tygodnia?”). W grupie ustalcie, kto zbiera dane, kto sprawdza rachunki, kto rysuje wykres, a kto prezentuje wnioski.'
  - icon: '📋'
    title: 'Krok 2: Zaprojektuj prostą ankietę lub kartę pomiarową'
    text: 'Pytania muszą być krótkie, jednoznaczne i mieć podaną jednostkę (np. kilometry, litry, minuty, sztuki). Przetestuj ankietę najpierw na jednej osobie, żeby wyłapać niejasności.'
  - icon: '🔍'
    title: 'Krok 3: Zbierz dane i sprawdź ich wiarygodność'
    text: 'Zapisuj każdy wynik od razu. Zanim zaczniesz liczyć, przejrzyj całą tabelę krytycznym okiem: czy nie ma jawnie niemożliwych wpisów (np. ktoś wpisał $500\ \text{km}$ drogi do szkoły zamiast $500\ \text{m}$)?'
  - icon: '🧮'
    title: 'Krok 4: Uporządkuj tabelę i policz średnie oraz procenty'
    text: 'Zsumuj wyniki w kategoriach, oblicz **średnią arytmetyczną** i sprawdź, co stanie się w skali miesiąca lub roku. Skomplikowane rachunki na prawdziwych danych śmiało wspieraj kalkulatorem lub arkuszem kalkulacyjnym!'
  - icon: '📊'
    title: 'Krok 5: Zamień tabelę w przejrzysty wykres'
    text: 'Wybierz właściwy typ wykresu (słupkowy dla kategorii, liniowy dla zmian z dnia na dzień). Dodaj tytuł, podpisz obie osie wraz z jednostkami i zacznij oś pionową od zera.'
  - icon: '🎤'
    title: 'Krok 6: Zaprezentuj wyniki i jedną policzalną zmianę'
    text: 'Przygotuj plakat, slajdy albo krótkie wystąpienie (3–5 minut): pokaż pytanie badawcze, tabelę lub wykres, kluczową średnią oraz jedną realną propozycję poprawy popartą liczbami!'
done: Mój projekt badawczy jest gotowy do prezentacji!
```

```callout
kind: uwaga
title: Krytyczne oko badacza – jak rozpoznawać błędne dane?
text: |-
  W prawdziwych badaniach pomyłki w pomiarach i ankietach zdarzają się bardzo często: ktoś zapomni przecinka, pomyli metry z kilometrami albo wpisze żartobliwą liczbę. **Nigdy nie wrzucaj danych bezmyślnie do kalkulatora!**

  Zawsze sprawdź najpierw: czy najmniejsza i największa wartość są w ogóle realne? Jeśli wynik końcowy wydaje się podejrzanie wielki lub absurdalny, cofnij się do surowych danych i znajdź przyczynę.
```

```callout
kind: wskazowka
title: Checklista przed oddaniem projektu lub prezentacją w klasie
text: |-
  Zanim pokażesz wyniki klasie, odhacz pięć punktów jakości:
  - **1. Jasny tytuł i pytanie badawcze:** każdy od razu wie, co dokładnie było badane oraz ile osób lub dni objęło badanie.
  - **2. Pełne jednostki:** w tabeli i na wykresie wszystkie liczby mają jednostki ($\text{l}$, $\text{kg}$, $\text{km}$, $\text{szt.}$, $\%$).
  - **3. Podwójne sprawdzenie średniej:** średnia arytmetyczna mieści się między najmniejszym a największym wynikiem i jest policzona bez pomyłek.
  - **4. Uczciwy wykres:** oś pionowa zaczyna się od $0$ i ma równe odstępy.
  - **5. Wniosek z konkretnej liczby:** prezentacja kończy się co najmniej jedną policzalną propozycją zmiany (np. *„oszczędzamy $8\ \text{m}^3$ wody rocznie”*).
```

## Poćwicz warsztat badacza przed startem

```order
task: 'Ułóż etapy rzetelnego projektu statystycznego we właściwej kolejności.'
items: ['Sformułowanie pytania badawczego i narzędzia pomiaru', 'Zebranie rzeczywistych danych z otoczenia', 'Krytyczna weryfikacja danych i wyłapanie błędów', 'Uporządkowanie tabeli, obliczenie średnich i procentów', 'Narysowanie podpisanego wykresu i prezentacja wniosków']
```

```reveal
title: Ćwiczenie 1 – symulacja oszczędzania wody przy myciu zębów
prompt: 'Odkręcony kran wypuszcza około $6$ litrów wody na minutę. Jeśli podczas mycia zębów ($2$ minuty rano i $2$ minuty wieczorem) woda leci bez przerwy, zużywasz $24$ litry dziennie. Zakręcając kran na czas szczotkowania, zużywasz tylko około $2$ litrów dziennie. Ile litrów i ile metrów sześciennych wody zaoszczędzi w ciągu roku ($365$ dni): a) jedna osoba, b) czteroosobowa rodzina?'
hint: 'Najpierw oblicz dzienną oszczędność na jedną osobę ($24 - 2$), potem pomnóż przez $365$ dni, a na końcu zamień litry na $\text{m}^3$ (dzieląc przez $1000$).'
idea: 'Oszczędność to różnica zużycia. Litry zamieniamy na metry sześcienne: $1\ \text{m}^3 = 1000\ \text{l}$ (sześcian o boku $1\ \text{m}$ mieści $1000$ litrowych kostek), więc litry dzielimy przez $1000$.'
parts:
  - label: 'a) Jedna osoba'
    idea: 'Dzienną oszczędność mnożymy przez $365$ dni, a potem zamieniamy litry na $\text{m}^3$.'
    steps:
      - eq: '24\ \text{l} - 2\ \text{l} = 22\ \text{l}'
        op: 'Mnożymy przez $365$ dni'
        why: 'Każdego dnia oszczędność jest taka sama, więc w roku to $365$ razy po $22\ \text{l}$.'
      - eq: '22 \cdot 365 = 20 \cdot 365 + 2 \cdot 365'
        op: 'Mnożymy każdą część osobno i dodajemy'
        why: 'Rozbijamy $22$ na $20 + 2$ – przez $20$ i przez $2$ łatwo pomnożyć w pamięci.'
      - eq: '20 \cdot 365 + 2 \cdot 365 = 7300 + 730 = 8030\ \text{l}'
        op: 'Zamieniamy na $\text{m}^3$ – dzielimy przez $1000$'
        why: 'Dzielenie przez $1000$ przesuwa przecinek o $3$ miejsca w lewo.'
    final: '8030\ \text{l} = 8{,}03\ \text{m}^3'
  - label: 'b) Czteroosobowa rodzina'
    idea: 'Każda z czterech osób oszczędza tyle samo, więc wynik jednej osoby mnożymy przez $4$.'
    steps:
      - eq: '4 \cdot 8030\ \text{l} = 32\,120\ \text{l}'
        op: 'Zamieniamy na $\text{m}^3$ – dzielimy przez $1000$'
        why: 'Rachunki za wodę podaje się właśnie w metrach sześciennych.'
    final: '32\,120\ \text{l} = 32{,}12\ \text{m}^3'
result: 'Czteroosobowa rodzina oszczędza w roku ponad $32$ tony czystej wody – dzięki jednemu prostemu nawykowi!'
```

```reveal
title: Ćwiczenie 2 – wyłap błąd w ankiecie szkolnej!
prompt: 'Zespół badał, ile minut dziennie uczniowie czytają dla przyjemności. Pierwsze pięć ankiet dało wyniki: $20\ \text{min}$, $30\ \text{min}$, $15\ \text{min}$, $25\ \text{min}$ oraz $3000\ \text{min}$. Dlaczego ostatni wynik jest jawnie błędny i jak zmienia średnią arytmetyczną tej piątki?'
hint: 'Policz najpierw, ile minut ma cała doba ($24$ godziny po $60$ minut)!'
idea: 'Średnia arytmetyczna to suma wszystkich wyników podzielona przez ich liczbę – jakby wszystkie minuty zebrać razem i rozdzielić po równo na $5$ osób. Jeden ogromny wpis podnosi więc średnią dla wszystkich.'
parts:
  - label: 'Dlaczego $3000\ \text{min}$ to błąd?'
    idea: 'Porównujemy wpis z długością całej doby: $24$ godziny po $60$ minut.'
    steps:
      - eq: '24 \cdot 60 = 1440\ \text{min}'
        note: 'Nikt nie może czytać $3000$ minut w ciągu jednego dnia – najpewniej ktoś dopisał dwa zbędne zera (zamiast $30\ \text{min}$) albo wpisał czas w sekundach ($3000\ \text{s} = 50\ \text{min}$).'
    final: '3000\ \text{min} > 1440\ \text{min}'
  - label: 'Średnia z błędnym wpisem'
    steps:
      - eq: '20 + 30 + 15 + 25 + 3000 = 3090\ \text{min}'
        op: 'Dzielimy sumę przez $5$ ankiet'
      - eq: '3090 : 5 = 618\ \text{min}'
        note: 'To ponad $10$ godzin czytania dziennie – absurd!'
    final: '\text{średnia} = 618\ \text{min}'
  - label: 'Średnia po poprawieniu wpisu na $30\ \text{min}$'
    steps:
      - eq: '20 + 30 + 15 + 25 + 30 = 120\ \text{min}'
        op: 'Dzielimy sumę przez $5$ ankiet'
      - eq: '120 : 5 = 24\ \text{min}'
    final: '\text{średnia} = 24\ \text{min}'
result: 'Wpis $3000\ \text{min}$ przekracza długość całej doby ($1440\ \text{min}$). Zamiast rozsądnej średniej **$24\ \text{min}$** daje absurdalny wynik **$618\ \text{min}$**!'
```

## Sprawdź się

```quiz
title: Warsztat projektu statystycznego
questions:
  - question: 'W ankiecie wzięło udział $25$ uczniów, z czego $10$ przychodzi do szkoły pieszo. Jaki procent badanych stanowi ta grupa?'
    options:
      - text: '$40\%$'
        correct: true
      - text: '$10\%$'
        feedback: '$10$ to liczba osób, a cała grupa ma $25$ osób (nie $100$!). Rozszerz ułamek $\frac{10}{25}$ do mianownika $100$.'
      - text: '$25\%$'
      - text: '$50\%$'
    explanation: |
      Zapisujemy udział jako ułamek i rozszerzamy go przez $4$, aby dostać mianownik $100$:

      $$
      \frac{10}{25} = \frac{10 \cdot 4}{25 \cdot 4} = \frac{40}{100}
      $$

      Czterdzieści setnych to dokładnie:

      $$
      \frac{40}{100} = 40\%
      $$
  - question: 'W tabeli dziennego zużycia prądu w pięciu kolejnych dniach zapisano: $8\ \text{kWh}$, $10\ \text{kWh}$, $9\ \text{kWh}$, $11\ \text{kWh}$ i $7\ \text{kWh}$. Jakie było średnie dzienne zużycie energii?'
    options:
      - text: '$9\ \text{kWh}$'
        correct: true
      - text: '$10\ \text{kWh}$'
        feedback: 'Dodaj dokładnie: $8 + 10 + 9 + 11 + 7 = 45\ \text{kWh}$, a potem podziel przez $5$ dni!'
      - text: '$45\ \text{kWh}$'
        feedback: '$45\ \text{kWh}$ to łączne zużycie z pięciu dni, a pytanie dotyczy średniej dziennej.'
      - text: '$8{,}5\ \text{kWh}$'
    explanation: |
      Najpierw obliczamy łączne zużycie z pięciu dni:

      $$
      8 + 10 + 9 + 11 + 7 = 45\ \text{kWh}
      $$

      Następnie dzielimy sumę przez liczbę dni ($5$):

      $$
      45 : 5 = 9\ \text{kWh}
      $$
  - question: 'W zebranych danych o temperaturze powietrza w maju w Twoim mieście pojawił się wpis „$95\ ^\circ\text{C}$”. Jak należy postąpić przed obliczeniem średniej?'
    options:
      - text: 'Zweryfikować źródło i poprawić lub wykluczyć jawnie błędny pomiar (prawdopodobnie brak przecinka przy $9{,}5\ ^\circ\text{C}$)'
        correct: true
      - text: 'Zostawić wpis bez zmian, bo w badaniach nigdy nie wolno sprawdzać danych'
        feedback: 'Wręcz przeciwnie! Krytyczna kontrola wiarygodności danych to obowiązek każdego badacza – temperatura powietrza nie osiąga $95\ ^\circ\text{C}$!'
      - text: 'Zamienić wpis na $0\ ^\circ\text{C}$, żeby wyrównać średnią'
        feedback: 'Nie wymyślamy zmyślonych liczb – sprawdzamy źródło pomiaru!'
      - text: 'Przerwać cały projekt i zrezygnować z obliczeń'
    explanation: 'Rzetelna analiza wymaga wykrywania oczywistych błędów zapisu, zanim zniekształcą średnią i wnioski.'
  - question: 'Który sposób prezentacji najlepiej i najuczciwiej pokaże miesięczne zużycie wody w domu od stycznia do grudnia?'
    options:
      - text: 'Wykres liniowy z tytułem, podpisanymi osiami, jednostkami ($\text{m}^3$) i osią pionową zaczynającą się od $0$'
        correct: true
      - text: 'Wykres z osią pionową bez podpisanych jednostek i bez zera'
        feedback: 'Brak jednostek i ucięta oś łatwo wprowadzają odbiorców w błąd!'
      - text: 'Nieuporządkowana lista dwunastu liczb zapisana w jednym długim zdaniu'
        feedback: 'Z nieuporządkowanego tekstu bardzo trudno dostrzec sezonowe zmiany zużycia wody.'
      - text: 'Podanie wyłącznie jednej najwyższej wartości z całego roku'
    explanation: 'Czytelny wykres z pełnym opisem osi, jednostkami i uczciwą skalą od zera najlepiej oddaje zmienność danych w czasie.'
```

## Podsumowanie

- Dobre badanie statystyczne przechodzi przez pięć etapów: **pytanie badawcze $\to$ zbieranie danych $\to$ kontrola poprawności $\to$ obliczenia (tabela, procenty, średnie) $\to$ wykres i prezentacja wniosków**.
- Zawsze weryfikuj realność zebranych liczb, zanim włączysz je do obliczeń średniej arytmetycznej.
- Nawet niewielkie codzienne oszczędności (wody, prądu, plastiku, emisji $\text{CO}_2$) przemnożone przez całą klasę i $180$ lub $365$ dni dają imponującą, mierzalną różnicę.
- Dobry projekt kończy się nie tylko tabelą, ale też **konkretną propozycją działania** popartą rzetelnym rachunkiem.
