---
title: 'Moje kieszonkowe – budżet i oszczędzanie'
requirements: ["kl4-6.2.13"]
minutes: 45
status: szkic
goals:
  - zrozumiesz, czym jest budżet, przychód, wydatek i oszczędności,
  - ułożysz własny miesięczny plan kieszonkowego prowadzący do wybranego celu,
  - policzysz, ile tygodni lub miesięcy trwa uzbieranie na wymarzony zakup,
  - zauważysz, jak drobne codzienne wydatki składają się na duże sumy.
keywords: [projekt, budżet, kieszonkowe, oszczędzanie, przychód, wydatek, planowanie]
---

## Cel projektu: marzenie, które ma plan

Amelia marzy o planszowej grze strategicznej za **115 zł**, a Oskar chce uzbierać na kask rowerowy za **140 zł**. Oboje dostają co tydzień kieszonkowe, ale zauważyli coś dziwnego: kiedy nie zapisują wydatków, pieniądze jakoś same rozpływają się na drobiazgi i po miesiącu skarbonka nadal jest prawie pusta!

W tym projekcie zaplanujesz własne finanse krok po kroku. Poznasz **budżet**, przeanalizujesz prawdziwy 4-tygodniowy plan Amelii i stworzysz własny plan oszczędzania na dowolny cel!

## Z czego składa się budżet?

**Budżet** to po prostu spisany plan pieniędzy, które do Ciebie trafiają i które z portfela wychodzą. Ma trzy elementy:

- **Przychody** – pieniądze, które dostajesz (kieszonkowe, prezent od dziadków, nagroda, drobne za pomoc w domu).
- **Wydatki** – pieniądze, które wydajesz na bieżąco (przekąski, bilet do kina, prezent dla kolegi, zeszyt).
- **Oszczędności** – pieniądze, które odkładane do skarbonki czekają na większy cel.

```callout
kind: zapamietaj
title: Złota zasada każdego budżetu
text: '**Wydatki + Oszczędności = Przychody** (a dokładniej: nigdy nie możesz wydać i odłożyć więcej, niż masz!). Chcesz więcej zaoszczędzić? Masz dwie drogi: **zmniejszyć drobne wydatki** albo **zwiększyć przychody**.'
```

## Instrukcja projektu krok po kroku

Weź kartkę w kratkę albo zeszyt i przejdź przez pięć etapów własnego projektu budżetowego.

```steps
title: Jak stworzyć własny plan oszczędzania?
steps:
  - icon: 🎯
    text: '**Krok 1 – Wybierz cel i sprawdź cenę:** Zapisz jedną rzecz, na którą chcesz uzbierać (np. książkę, piłkę, grę, słuchawki) oraz jej dokładną cenę w złotych.'
  - icon: 📥
    text: '**Krok 2 – Policz przychody:** Wypisz, ile pieniędzy dostajesz co tydzień albo co miesiąc. Nie licz na niepewne prezenty – opieraj plan na tym, co pewne!'
  - icon: 🏺
    text: '**Krok 3 – Podziel kieszonkowe na trzy części:** Na przykład: większa część do **skarbonki na cel**, mniejsza część na **bieżące przyjemności** i mała rezerwa na **niespodzianki** (np. urodziny koleżanki).'
  - icon: 📅
    text: '**Krok 4 – Policz czas zbierania:** Podziel cenę celu przez kwotę, którą odkładasz tygodniowo. Jeśli wynik ma resztę, zaokrąglij liczbę tygodni **w górę**!'
  - icon: 📝
    text: '**Krok 5 – Prowadź tabelę przez 4 tygodnie:** Co tydzień zapisuj przychód, wydatki i stan skarbonki. Obserwuj, jak szybko zbliżasz się do celu!'
```

```callout
kind: wskazowka
title: Trik „najpierw odłóż, wydaj resztę”
text: 'Jeśli najpierw wydajesz, a do skarbonki wrzucasz to, co zostanie pod koniec tygodnia, często zostaje… zero. Zrób odwrotnie! Zaraz po otrzymaniu kieszonkowego **najpierw odłóż zaplanowaną kwotę do skarbonki**, a dopiero resztę schowaj do portfela na drobiazgi.'
```

## Przykładowy projekt: 4 tygodnie Amelii

Amelia dostaje **30,00 zł** kieszonkowego w każdy poniedziałek. Chce uzbierać **115,00 zł** na grę planszową. W trzecim tygodniu pomogła cioci poukładać książki w biblioteczce i dostała dodatkowe **20,00 zł**. Zobacz jej tabelę budżetową:

```scene
model: matematyka/budzet-slupki
title: Cztery tygodnie Amelii na słupkach
caption: Każdy słupek to przychód z jednego tygodnia. Kliknij numer tygodnia pod słupkiem albo przesuń suwak i patrz, jak rośnie skarbonka.
height: 460
params: { tryb: kieszonkowe, drobiazgi: nie }
controls:
  - { id: tydzien, label: Tydzień, type: slider, min: 1, max: 5, step: 1, value: 1 }
steps:
  - title: Tydzień 1
    text: 'Cały słupek to przychód: **30 zł**. Na górze wydatki – $8{,}50\text{ zł}$ (lody, naklejki). Na dole to, co zostało: $30 - 8{,}50 = \mathbf{21{,}50\text{ zł}}$ trafia do skarbonki.'
    state: { tydzien: 1 }
  - title: Tydzień 2
    text: 'Prezent urodzinowy kosztował $16\text{ zł}$, więc odłożone tylko $14\text{ zł}$. W skarbonce: $21{,}50 + 14 = \mathbf{35{,}50\text{ zł}}$.'
    state: { tydzien: 2 }
  - title: Tydzień 3 – pomoc u cioci
    text: 'Słupek jest wyższy: $30 + 20 = 50\text{ zł}$ przychodu. Wydatki $9{,}50\text{ zł}$, odłożone $40{,}50\text{ zł}$. Skarbonka: **76,00 zł**.'
    state: { tydzien: 3 }
  - title: Tydzień 4
    text: 'Odłożone $30 - 6 = 24\text{ zł}$. W skarbonce **100,00 zł** – do linii celu brakuje już tylko $115 - 100 = \mathbf{15\text{ zł}}$.'
    state: { tydzien: 4 }
  - title: Tydzień 5
    text: 'Jeśli piąty tydzień będzie taki jak czwarty (odłożone $24\text{ zł}$), skarbonka przekroczy linię celu: $100 + 24 = 124\text{ zł}$. Gra kupiona!'
    state: { tydzien: 5 }
  - title: Złota zasada
    text: 'W każdym słupku **wydatki + odłożone = przychód**. Kliknij po kolei tygodnie pod słupkami i sprawdź to w opisie pod rysunkiem.'
    state: { tydzien: 4 }
parts:
  - id: przychod
    name: Przychód
    text: Obrys słupka i liczba nad nim – ile pieniędzy Amelia dostała w danym tygodniu.
  - id: wydatki
    name: Wydatki
    text: Fioletowa część słupka – pieniądze wydane w tym tygodniu.
  - id: odlozone
    name: Odłożone
    text: Dolna, jasna część słupka – to, co Amelia od razu odkłada do skarbonki.
  - id: skarbonka
    name: Skarbonka
    text: Stos odłożonych kwot. Każdy tydzień dokłada na górę nowy kawałek.
  - id: cel
    name: Cel – 115 zł
    text: Przerywana linia. Gdy stos ją przekroczy, Amelia może kupić grę.
  - id: opis
    name: Opis tygodnia
    text: Rachunek wybranego tygodnia i stan skarbonki.
```

| Tydzień | Przychód | Wydatki | Odłożone w tygodniu | Stan skarbonki |
|---|---:|---|---:|---:|
| Tydzień 1 | 30,00 zł | 8,50 zł (lody, naklejki) | 21,50 zł | 21,50 zł |
| Tydzień 2 | 30,00 zł | 16,00 zł (prezent urodzinowy) | 14,00 zł | 35,50 zł |
| Tydzień 3 | 50,00 zł | 9,50 zł (bilet szkolny, bułka) | 40,50 zł | 76,00 zł |
| Tydzień 4 | 30,00 zł | 6,00 zł (drobne przekąski) | 24,00 zł | 100,00 zł |
| **RAZEM** | **140,00 zł** | **40,00 zł** | **100,00 zł** | **100,00 zł** |

Sprawdźmy poprawność tabeli Amelii:
- Suma przychodów: $30 + 30 + 50 + 30 = 140{,}00\text{ zł}$.
- Suma wydatków: $8{,}50 + 16{,}00 + 9{,}50 + 6{,}00 = 40{,}00\text{ zł}$.
- Suma oszczędności: $140{,}00 - 40{,}00 = \mathbf{100{,}00\text{ zł}}$.

Po czterech tygodniach Amelii brakuje już tylko $115 - 100 = \mathbf{15{,}00\text{ zł}}$! W piątym tygodniu bez trudu uzbiera resztę i kupi swoją grę.

## Efekt drobiazgów – gdzie uciekają pieniądze?

Często wydaje się nam, że „trzy złote pięćdziesiąt to prawie nic”. Policzmy jednak, co się dzieje w skali całego miesiąca (około **20 dni szkolnych**):

```scene
model: matematyka/budzet-slupki
title: Efekt drobiazgów w skarbonce Amelii
caption: Dołóż Amelii batonik za 3,50 zł – w piątki albo codziennie – i patrz, o ile niżej jest skarbonka i kiedy uda się dojść do celu.
height: 460
params: { tryb: kieszonkowe }
controls:
  - id: drobiazgi
    label: Batonik
    type: choice
    options: [{ value: nie, label: wcale }, { value: piatki, label: w piątki }, { value: codziennie, label: codziennie }]
  - { id: tydzien, label: Tydzień, type: slider, min: 1, max: 5, step: 1, value: 4 }
steps:
  - title: Plan bez drobiazgów
    text: 'Tak wygląda plan Amelii: po 4 tygodniach **100 zł** w skarbonce, a cel osiągnięty w 5. tygodniu.'
    state: { drobiazgi: nie, tydzien: 4 }
  - title: Batonik w piątki
    text: 'Jeden batonik w tygodniu to $3{,}50\text{ zł}$, w miesiącu $4 \cdot 3{,}50\text{ zł} = 14\text{ zł}$. Skarbonka: $100 - 14 = 86\text{ zł}$. Cel przesuwa się o tydzień.'
    state: { drobiazgi: piatki, tydzien: 4 }
  - title: Batonik codziennie
    text: '5 dni szkolnych w tygodniu: $5 \cdot 3{,}50\text{ zł} = 17{,}50\text{ zł}$. W miesiącu (20 dni) to aż $\mathbf{70\text{ zł}}$ – w skarbonce zostaje tylko $30\text{ zł}$!'
    state: { drobiazgi: codziennie, tydzien: 4 }
  - title: Tydzień, w którym zabrakło
    text: 'W 2. tygodniu prezent ($16\text{ zł}$) i batoniki ($17{,}50\text{ zł}$) kosztują razem $33{,}50\text{ zł}$ – więcej niż przychód $30\text{ zł}$. Brakujące $3{,}50\text{ zł}$ Amelia musi wyjąć ze skarbonki.'
    state: { drobiazgi: codziennie, tydzien: 2 }
  - title: O ile później?
    text: 'Gdy dalsze tygodnie są jak 4. tydzień, Amelia odkłada co tydzień tylko $24 - 17{,}50 = 6{,}50\text{ zł}$. Cel osiągnie dopiero w **18. tygodniu** zamiast w 5.'
    state: { drobiazgi: codziennie, tydzien: 4 }
  - title: Różnica w skarbonce
    text: 'Przełączaj „w piątki” i „codziennie”. W skarbonce jest $86\text{ zł}$ albo $30\text{ zł}$ – różnica $70 - 14 = \mathbf{56\text{ zł}}$ w jeden miesiąc.'
    state: { drobiazgi: piatki, tydzien: 4 }
parts:
  - id: drobiazgi
    name: Drobiazgi
    text: Różowy kawałek słupka – batoniki. Zabierają miejsce pieniądzom, które mogłyby trafić do skarbonki.
  - id: odlozone
    name: Odłożone
    text: Dolna, jasna część słupka – z batonikami jest jej mniej.
  - id: skarbonka
    name: Skarbonka
    text: Stos odłożonych kwot. Różowa przerywana linia pokazuje, ile byłoby bez drobiazgów.
  - id: cel
    name: Cel – 115 zł
    text: Linia celu. Im mniej odkładamy co tydzień, tym więcej tygodni trzeba, żeby do niej dojść.
  - id: opis
    name: Opis
    text: 'Rachunek tygodnia, stan skarbonki i tydzień, w którym cel zostanie osiągnięty (dalsze tygodnie liczymy jak 4. tydzień).'
```

```derivation
title: 'Przykład – Ile kosztuje codzienny batonik w skali miesiąca?'
intro: 'Porównajmy koszt batonika za $3{,}50\text{ zł}$ kupowanego codziennie w szkole ($20$ dni) z kupowaniem go tylko w piątki ($4$ razy w miesiącu).'
steps:
  - label: 'Krok 1 – Batonik każdego dnia szkolnego (20 dni)'
    eq: '20 \cdot 3{,}50\text{ zł}'
    op: 'Mnożymy $20 \cdot 3\text{ zł}$ i $20 \cdot 50\text{ gr}$'
    why: 'Rozbicie kwoty na złote ($60\text{ zł}$) i grosze ($10\text{ zł}$) pozwala łatwo policzyć rachunek w pamięci.'
  - eq: '70{,}00\text{ zł}'
    op: 'Sprawdzamy koszt batonika tylko w piątki ($4$ razy)'
    why: 'Chcemy zobaczyć, ile pieniędzy zostanie w skarbonce, gdy ograniczymy ten drobny wydatek.'
  - label: 'Krok 2 – Batonik tylko w piątki (4 dni)'
    eq: '4 \cdot 3{,}50\text{ zł}'
    op: 'Obliczamy iloczyn'
    why: 'Dwa batoniki kosztują $7\text{ zł}$, więc cztery batoniki kosztują $2 \cdot 7\text{ zł} = 14\text{ zł}$.'
  - eq: '14{,}00\text{ zł}'
    op: 'Odejmujemy mniejszy koszt od większego'
    why: 'Różnica pokaże, ile zaoszczędzimy w jeden miesiąc.'
  - label: 'Krok 3 – Miesięczna oszczędność'
    eq: '70{,}00\text{ zł} - 14{,}00\text{ zł}'
    op: 'Wykonujemy odejmowanie'
    why: 'Obliczamy kwotę, która zamiast na drobiazgi trafi prosto do skarbonki.'
  - eq: '56{,}00\text{ zł}'
result: 'Jedna mała zmiana nawyku daje aż **$56{,}00\text{ zł}$** oszczędności w jeden miesiąc!'
```

Małe kwoty powtarzane każdego dnia zamieniają się w bardzo duże sumy – zarówno wtedy, gdy je **wydajesz**, jak i wtedy, gdy je **odkładasz**!

## Przykładowe obliczenia do sprawdzenia

```order
title: Kolejność mądrego planowania zakupu
task: 'Ułóż etapy realizacji celu oszczędnościowego w logicznej kolejności.'
items:
  - 'Wybierz cel i sprawdź jego cenę w różnych sklepach.'
  - 'Policz swoje stałe tygodniowe przychody.'
  - 'Ustal, jaką część kieszonkowego odkładasz od razu do skarbonki.'
  - 'Zapisuj przychody i wydatki w tabeli przez kolejne tygodnie.'
  - 'Po uzbieraniu pełnej kwoty zrealizuj zakup i sprawdź paragon.'
```

```reveal
title: Zadanie 1 – kask rowerowy Oskara
prompt: 'Oskar chce uzbierać 140 zł na kask rowerowy. Dostaje 25 zł kieszonkowego co tydzień i postanawia każdego tygodnia odkładać 18 zł (a 7 zł zostawiać na drobiazgi). Po ilu pełnych tygodniach uzbiera na kask i ile pieniędzy zostanie mu po zakupie?'
hint: 'Sprawdź wielokrotności liczby 18: ile to jest $7 \cdot 18$, a ile $8 \cdot 18$?'
steps:
  - label: 'Krok 1 – Ile Oskar ma po 7 tygodniach?'
    eq: '7 \cdot 18\text{ zł} = 126\text{ zł}'
    note: 'To jeszcze za mało – do $140\text{ zł}$ brakuje $14\text{ zł}$.'
    op: 'Sprawdzamy stan skarbonki po $8$ tygodniach'
    why: 'Skoro po $7$ tygodniach brakuje pieniędzy, Oskar musi poczekać jeszcze jeden tydzień.'
  - label: 'Krok 2 – Ile Oskar ma po 8 tygodniach?'
    eq: '8 \cdot 18\text{ zł} = 144\text{ zł}'
    note: 'Ta kwota wystarcza na zakup kasku za $140\text{ zł}$.'
    op: 'Odejmujemy cenę kasku od uzbieranej kwoty'
    why: 'Sprawdzamy, ile pieniędzy zostanie w skarbonce po zakupie.'
  - label: 'Krok 3 – Ile zostanie po zakupie?'
    eq: '144\text{ zł} - 140\text{ zł}'
    op: 'Wykonujemy odejmowanie'
    why: 'Obliczamy resztę w skarbonce.'
  - eq: '4\text{ zł}'
result: 'Oskar uzbiera na kask po **8 pełnych tygodniach**, a po zakupie zostaną mu jeszcze **4 zł**.'
```

```reveal
title: Zadanie 2 – budżet Amelii bez pomocy cioci
prompt: 'Gdyby w 3. tygodniu Amelia nie dostała dodatkowych 20 zł od cioci (a wydatki pozostałyby bez zmian), ile miałaby w skarbonce po 4 tygodniach i ile brakowałoby jej do gry za 115 zł?'
hint: 'Odejmij 20 zł od jej oszczędności po 4 tygodniach.'
steps:
  - label: 'Krok 1 – Stan skarbonki bez dodatkowych 20 zł'
    eq: '100\text{ zł} - 20\text{ zł}'
    op: 'Odejmujemy kwotę od cioci od jej wcześniejszych oszczędności'
    why: 'Bez dodatkowego przychodu w skarbonce byłoby dokładnie o $20\text{ zł}$ mniej.'
  - eq: '80\text{ zł}'
    op: 'Odejmujemy tę kwotę od ceny gry ($115\text{ zł}$)'
    why: 'Sprawdzamy, ile jeszcze brakowałoby Amelii do wymarzonego zakupu.'
  - label: 'Krok 2 – Ile brakowałoby do gry?'
    eq: '115\text{ zł} - 80\text{ zł}'
    op: 'Wykonujemy odejmowanie'
    why: 'Obliczamy brakującą kwotę.'
  - eq: '35\text{ zł}'
result: 'Amelia miałaby w skarbonce **$80\text{ zł}$**, a do gry brakowałoby jej **$35\text{ zł}$** (czyli musiałaby oszczędzać jeszcze przez około dwa tygodnie).'
```

```reveal
title: Zadanie 3 – ile daje jedna mała zmiana?
prompt: 'Zamiast kupować w szkolnym automacie butelkę wody za 3,20 zł codziennie przez 20 dni w miesiącu, zabierasz wodę w bidonie z domu. Ile zaoszczędzisz w jeden miesiąc, a ile przez 5 miesięcy szkoły?'
hint: 'Oblicz $20 \cdot 3{,}20\text{ zł}$, a wynik pomnóż przez 5.'
steps:
  - label: 'Krok 1 – Oszczędność w jeden miesiąc (20 dni)'
    eq: '20 \cdot 3{,}20\text{ zł}'
    op: 'Rozbijamy $3{,}20\text{ zł}$ na $3\text{ zł}$ i $20\text{ gr}$'
    why: 'Łatwiej policzyć osobno całe złote i osobno grosze, a potem je dodać.'
  - eq: '20 \cdot 3\text{ zł} + 20 \cdot 20\text{ gr}'
    op: 'Obliczamy oba iloczyny'
    why: 'Mamy $20 \cdot 3\text{ zł} = 60\text{ zł}$ oraz $20 \cdot 20\text{ gr} = 400\text{ gr}$, czyli $4\text{ zł}$.'
  - eq: '60\text{ zł} + 4\text{ zł}'
    op: 'Dodajemy obie kwoty'
    why: 'Otrzymujemy miesięczną oszczędność.'
  - eq: '64\text{ zł}'
    op: 'Mnożymy miesięczną oszczędność przez $5$'
    why: 'Chcemy sprawdzić, ile uzbiera się przez $5$ miesięcy nauki.'
  - label: 'Krok 2 – Oszczędność przez 5 miesięcy'
    eq: '5 \cdot 64\text{ zł}'
    op: 'Obliczamy iloczyn'
    why: 'Liczymy $5 \cdot 60 = 300$ oraz $5 \cdot 4 = 20$, razem $320$.'
  - eq: '320\text{ zł}'
result: 'W jeden miesiąc zaoszczędzisz **$64\text{ zł}$**, a przez 5 miesięcy aż **$320\text{ zł}$**!'
```

## Sprawdź się

```quiz
title: Budżet i oszczędzanie
questions:
  - question: 'W tabeli budżetu Amelii ile łącznie wydała ona przez wszystkie cztery tygodnie?'
    options:
      - text: '40,00 zł'
        correct: true
      - text: '100,00 zł'
        feedback: '100,00 zł to suma oszczędności w skarbonce, a nie wydatków.'
      - text: '140,00 zł'
        feedback: '140,00 zł to łączne przychody.'
      - text: '35,50 zł'
    explanation: '$8{,}50 + 16{,}00 + 9{,}50 + 6{,}00 = 40{,}00\text{ zł}$.'
  - question: 'Odkładasz po 15 zł każdego tygodnia. Ile pełnych tygodni zajmie uzbieranie na grę za 100 zł?'
    options:
      - text: '7 tygodni'
        correct: true
      - text: '6 tygodni'
        feedback: 'Po 6 tygodniach masz $6 \cdot 15 = 90\text{ zł}$ – zabraknie jeszcze 10 zł!'
      - text: '5 tygodni'
      - text: '8 tygodni'
        feedback: 'Po 7 tygodniach masz już $7 \cdot 15 = 105\text{ zł}$, więc nie trzeba czekać ósmego tygodnia.'
    explanation: |
      Sprawdzamy stan skarbonki po kolejnych tygodniach:

      $$
      6 \cdot 15\text{ zł} = 90\text{ zł}
      $$

      Po $6$ tygodniach brakuje jeszcze $10\text{ zł}$, więc sprawdzamy $7$ tygodni:

      $$
      7 \cdot 15\text{ zł} = 105\text{ zł}
      $$

      Po $7$ tygodniach wystarczy na grę za $100\text{ zł}$ i zostanie jeszcze $5\text{ zł}$.
  - question: 'Codzienna bułka słodka za 4,50 zł przez 20 dni szkolnych kosztuje łącznie:'
    options:
      - text: '90,00 zł'
        correct: true
      - text: '45,00 zł'
        feedback: '45 zł to koszt tylko przez 10 dni.'
      - text: '80,50 zł'
        feedback: '$20 \cdot 4\text{ zł} = 80\text{ zł}$, a $20 \cdot 0{,}50\text{ zł} = 10\text{ zł}$ → razem 90 zł.'
      - text: '9,00 zł'
  - question: 'Która zasada najlepiej chroni przed tym, żeby kieszonkowe „zniknęło” przed końcem tygodnia?'
    options:
      - text: 'Odłóż zaplanowaną kwotę do skarbonki od razu po otrzymaniu kieszonkowego.'
        correct: true
      - text: 'Noś zawsze przy sobie wszystkie swoje oszczędności.'
        feedback: 'Gdy masz wszystkie pieniądze w kieszeni, znacznie łatwiej wydać je pod wpływem chwili.'
      - text: 'Nie zapisuj małych wydatków poniżej 5 zł.'
        feedback: 'Właśnie drobne wydatki potrafią zsumować się do kilkudziesięciu złotych w miesiącu!'
      - text: 'Licz na to, że pod koniec miesiąca dostaniesz dodatkowy prezent.'
```

## Podsumowanie

- **Budżet** pozwala panować nad pieniędzmi: zapisujemy w nim **przychody**, **wydatki** i **oszczędności**.
- Zawsze pamiętaj o zasadzie: **Wydatki + Oszczędności ≤ Przychody**.
- Najłatwiej oszczędzać metodą **„najpierw odłóż do skarbonki, dopiero potem wydawaj resztę”**.
- Małe, codzienne kwoty w skali miesiąca zamieniają się w duże sumy – warto sprawdzać, czy drobne zakupy nie opóźniają Twojego większego celu.
