---
title: 'Jak mierzymy czas: kalendarz i zegar'
requirements: ["kl4-6.2.8", "kl4-6.2.9"]
minutes: 45
status: szkic
goals:
  - poznasz jednostki kalendarzowe i zapamiętasz liczbę dni w każdym miesiącu,
  - zrozumiesz, skąd bierze się rok przestępny i jak go rozpoznać,
  - odczytasz godziny w zapisie 12-godzinnym i 24-godzinnym,
  - przeliczysz godziny, minuty i sekundy oraz wyjaśnisz, dlaczego dzielimy godzinę na 60 części.
keywords: [czas, kalendarz, miesiące, rok przestępny, kwartał, zegar, doba, godzina, minuta, sekunda, kwadrans]
---

## Dwa sposoby mierzenia czasu

Maja w poniedziałek rano spogląda w klasie najpierw na kalendarz na ścianie, a potem na zegar nad tablicą. Z kalendarza dowiaduje się, że do szkolnej wycieczki zostały jeszcze dwa tygodnie. Z zegara odczytuje, że do przerwy brakuje tylko siedmiu minut.

Do długich odcinków czasu używamy **kalendarza** (dni, tygodnie, miesiące, lata), a do krótkich – **zegara** (godziny, minuty, sekundy). Granicą między nimi jest **doba**, czyli czas jednego pełnego obrotu Ziemi wokół własnej osi.

## Kalendarz i sztuczka z kostkami dłoni

Jeden rok ma **12 miesięcy**. Prawie wszystkie mają po **30** albo **31 dni**, a tylko luty jest krótszy – ma **28 dni** (a raz na cztery lata **29 dni**). Łatwo to zapamiętać bez żadnej ściągawki, bo najlepszą ściągawkę nosisz zawsze przy sobie – na własnych dłoniach!

```scene
model: matematyka/kalendarz-piesci
title: Miesiące na kostkach
caption: Suwak przesuwa licznik po kostkach i dołkach. Możesz też kliknąć miesiąc na pasku roku.
height: 440
params: { tryb: piesci, miesiac: 12 }
controls:
  - { id: miesiac, label: Liczymy do miesiąca, type: slider, min: 1, max: 12, step: 1, value: 12 }
  - { id: przestepny, label: Rok przestępny, type: toggle }
steps:
  - title: Pierwsza kostka – styczeń
    text: 'Zaczynamy od skrajnej kostki po lewej. To **styczeń** – leży na kostce, więc ma **31 dni**.'
    focus: kostka
    state: { miesiac: 1, przestepny: false }
  - title: Pierwszy dołek – luty
    text: 'Następny jest dołek: **luty**. To wyjątek – ma tylko 28 dni (w roku przestępnym 29).'
    focus: luty
    state: { miesiac: 2, przestepny: false }
  - title: Kostka – dołek – kostka…
    text: 'Marzec na kostce (31), kwiecień w dołku (30), maj na kostce (31), czerwiec w dołku (30).'
    focus: dolek
    state: { miesiac: 6 }
  - title: Lipiec i sierpień
    text: 'Lipiec to ostatnia kostka lewej dłoni. Przeskakujemy na pierwszą kostkę prawej – **sierpień**. Dwie kostki z rzędu: lipiec i sierpień mają po 31 dni!'
    focus: lipiec-sierpien
    state: { miesiac: 8 }
  - title: Cały rok
    text: 'Wrzesień w dołku, październik na kostce, listopad w dołku, grudzień na kostce. Na pasku roku widać: 7 miesięcy po 31 dni, 4 po 30 i luty.'
    focus: pasek-roku
    state: { miesiac: 12, przestepny: false }
  - title: Rok przestępny
    text: 'W roku przestępnym luty ma 29 dni, a cały rok – **366 dni**.'
    focus: pasek-roku
    state: { miesiac: 12, przestepny: true }
parts:
  - id: kostka
    name: Kostka – 31 dni
    text: 'Każdy miesiąc, który wypada na wystającej kostce, ma 31 dni.'
  - id: dolek
    name: Dołek – 30 dni
    text: 'Miesiąc w dołku między kostkami ma 30 dni (kwiecień, czerwiec, wrzesień, listopad).'
  - id: luty
    name: Luty – wyjątek
    text: 'Luty też leży w dołku, ale ma tylko 28 dni, a w roku przestępnym 29.'
  - id: lipiec-sierpien
    name: Lipiec i sierpień
    text: 'Ostatnia kostka lewej dłoni i pierwsza kostka prawej – dlatego dwa miesiące z rzędu mają po 31 dni.'
  - id: pasek-roku
    name: Pasek roku
    text: 'Długość odcinka to liczba dni miesiąca. Razem 365 dni (w roku przestępnym 366).'
```

```steps
title: Sztuczka z kostkami dłoni
steps:
  - icon: ✊
    text: 'Zaciśnij obie dłonie w pięści i przyłóż je do siebie kciukami do środka. Zobaczysz na górze **wystające kostki** i **dołki** między nimi.'
  - icon: 👉
    text: 'Zacznij liczyć miesiące od skrajnej kostki po lewej stronie: kostka – dołek – kostka – dołek…'
  - title: Wystająca kostka = 31 dni
    text: 'Każdy miesiąc, który wypadnie na **kostce**, ma **31 dni**: styczeń, marzec, maj, lipiec, a na drugiej dłoni sierpień, październik i grudzień.'
  - title: Dołek = 30 dni (albo luty!)
    text: 'Każdy miesiąc w **dołku** ma **30 dni** – z jednym wyjątkiem: **luty** ma 28 lub 29 dni.'
  - title: Uwaga na lipiec i sierpień
    text: 'Po kostce lipca od razu przechodzisz na pierwszą kostkę drugiej dłoni – dlatego **lipiec i sierpień** mają po 31 dni z rzędu!'
```

Sprawdź wszystkie dwanaście miesięcy w tabeli. Zwróć uwagę, że miesiące bardzo często zapisujemy również cyframi rzymskimi od **I** do **XII**.

| Nr | Zapis rzymski | Miesiąc | Liczba dni | Kwartał |
|:---:|:---:|---|:---:|:---:|
| 1 | I | styczeń | 31 | I kwartał |
| 2 | II | luty | 28 lub 29 | I kwartał |
| 3 | III | marzec | 31 | I kwartał |
| 4 | IV | kwiecień | 30 | II kwartał |
| 5 | V | maj | 31 | II kwartał |
| 6 | VI | czerwiec | 30 | II kwartał |
| 7 | VII | lipiec | 31 | III kwartał |
| 8 | VIII | sierpień | 31 | III kwartał |
| 9 | IX | wrzesień | 30 | III kwartał |
| 10 | X | październik | 31 | IV kwartał |
| 11 | XI | listopad | 30 | IV kwartał |
| 12 | XII | grudzień | 31 | IV kwartał |

Rok dzielimy na cztery **kwartały** po **3 miesiące** każdy. Słowo „kwartał” pochodzi od łacińskiego słowa oznaczającego ćwiartkę – jeden kwartał to dokładnie jedna czwarta roku ($12 : 4 = 3$ miesiące).

## Skąd się bierze rok przestępny?

Zwykły rok ma **365 dni**, a rok **przestępny** ma **366 dni**, bo luty zyskuje dodatkowy dzień – **29 lutego**. Dlaczego kalendarz potrzebuje takiego dodatku?

```callout
kind: ciekawostka
title: Ćwiartka doby, której nie widać w zwykłym roku
text: 'Ziemia okrąża Słońce w czasie około **365 dni i 6 godzin**, czyli $365$ i ćwierć doby. Gdybyśmy zawsze liczyli równo 365 dni, co roku „gubilibyśmy” 6 godzin. Po czterech latach nazbierałaby się cała doba ($4 \cdot 6 = 24$ godziny), a po kilkuset latach lato wypadłoby w grudniu! Dlatego co cztery lata dopisujemy **29 lutego**.'
```

Jak szybko sprawdzić, czy dany rok jest przestępny?

- Najważniejsza zasada: **rok przestępny dzieli się bez reszty przez 4**. Na przykład lata **2024**, **2028** i **2032** są przestępne, a **2025**, **2026** i **2027** są zwykłe.
- Drobny wyjątek dla pełnych stuleci (lat kończących się na `00`): pełne stulecie jest przestępne tylko wtedy, gdy dzieli się przez 400. Dlatego rok **2000** był przestępny, ale rok **1900** – nie.

```callout
kind: zapamietaj
title: Najważniejsze jednostki kalendarzowe
text: '1 tydzień = **7 dni** · 1 kwartał = **3 miesiące** · 1 rok = **12 miesięcy** = **4 kwartały** = **365 dni** (przestępny: **366 dni**) · 1 wiek (stulecie) = **100 lat**.'
```

## Zegar tarczowy i zegar cyfrowy

Doba trwa **24 godziny**, ale na tarczy tradycyjnego zegara widzisz tylko liczby od **1 do 12**. To oznacza, że krótka wskazówka godzinowa w ciągu jednej doby robi **dwa pełne okrążenia**:

- pierwsze okrążenie – od północy (**0:00**) do południa (**12:00**),
- drugie okrążenie – od południa (**12:00**) do kolejnej północy (**24:00**, czyli znów **0:00**).

Gdy Kacper mówi: „Spotkamy się o trzeciej”, to w rozmowie zwykle wiadomo, czy chodzi o trzecią po południu, czy w nocy. Ale na bilecie kolejowym albo w rozkładzie jazdy nie może być żadnej wątpliwości – tam używamy **zapisu 24-godzinnego**.

```scene
model: matematyka/zegar-skoki
title: Zegar 12- i 24-godzinny
caption: Przeciągnij wskazówki. Gdy minutowa przejdzie przez 12, godzina zmieni się sama. Wewnętrzny pierścień pokazuje godziny po południu.
height: 440
params: { tryb: zegar, czas: '8:00', doba24: true }
controls:
  - { id: doba24, label: Godziny 13–24 na tarczy, type: toggle, value: true }
steps:
  - title: Przed południem
    text: 'Ósma rano: krótka wskazówka na 8, długa na 12. Przed południem zapis się nie zmienia – **8:00**.'
    focus: wskazowka-godzinowa
    state: { czas: '8:00', doba24: true }
  - title: Po południu dodajemy 12
    text: 'Ta sama tarcza, ale po południu: 3:20 po południu to $3 + 12 = 15$, czyli **15:20**. Wewnętrzny pierścień podpowiada: obok 3 stoi 15.'
    focus: doba
    state: { czas: '15:20', doba24: true }
  - title: Odwrotnie
    text: 'Na zegarze cyfrowym **19:45**. Odejmujemy 12: $19 - 12 = 7$. To 7:45 wieczorem – za kwadrans ósma.'
    focus: wynik
    state: { czas: '19:45', doba24: true }
  - title: Kwadrans po północy
    text: 'Północ to **0:00** (albo 24:00). Kwadrans po północy – **0:15**. Przeciągnij długą wskazówkę i sprawdź inne godziny!'
    focus: wskazowka-minutowa
    state: { czas: '0:15', doba24: true }
parts:
  - id: wskazowka-godzinowa
    name: Krótka wskazówka – godziny
    text: 'W ciągu doby robi **dwa** pełne okrążenia: od północy do południa i od południa do północy.'
  - id: wskazowka-minutowa
    name: Długa wskazówka – minuty
    text: 'Jedno okrążenie to 60 minut. Kreska co 5 minut, więc „na 4” to 20 minut.'
  - id: doba
    name: Godziny po południu
    text: 'Po południu do liczby z tarczy dodajemy 12: 1 → 13, 2 → 14, …, 11 → 23.'
  - id: wynik
    name: Dwa zapisy
    text: 'Zapis 24-godzinny (rozkłady jazdy, bilety) i 12-godzinny z porą dnia (rozmowa).'
```

```steps
title: Jak zamieniać zapis 12-godzinny na 24-godzinny?
steps:
  - icon: ☀️
    text: '**Przed południem** (od północy do 12:00) godzina pozostaje taka sama. Ósma rano to **8:00** (albo **08:00**).'
  - icon: 🌆
    text: '**Po południu i wieczorem** (od 13:00 do 23:59) do godziny ze wskazówki dodajemy **12**. Na przykład 3:20 po południu to $3 + 12 = 15$, czyli **15:20**.'
  - icon: 🌙
    text: '**Odwrotnie**: widząc na zegarze cyfrowym **19:45**, odejmujesz 12 ($19 - 12 = 7$). To **7:45 wieczorem**, czyli za kwadrans ósma!'
  - title: Uwaga na północ
    text: 'Północ zapisujemy jako **0:00** (początek nowej doby) lub **24:00** (koniec mijającej doby). Kwadrans po północy to **0:15**.'
```

W codziennej mowie używamy też wygodnych skrótów na części godziny:

- **kwadrans** = **15 minut** (jedna czwarta godziny),
- **pół godziny** = **30 minut**,
- **trzy kwadranse** = **45 minut**.

Dlatego „kwadrans po czwartej po południu” to **16:15**, „wpół do piątej po południu” (czyli pół godziny do piątej) to **16:30**, a „za kwadrans piąta po południu” to **16:45**.

## Dlaczego godzina ma 60 minut, a nie 100?

W systemie dziesiętnym wszystko mnożymy przez 10 albo 100. Dlaczego więc **1 godzina = 60 minut**, a **1 minuta = 60 sekund**?

Sprawdź, na ile równych części można podzielić liczbę **60**:
- na połówki: $60 : 2 = 30$,
- na trzecie części: $60 : 3 = 20$,
- na ćwiartki (kwadranse): $60 : 4 = 15$,
- na piąte części: $60 : 5 = 12$,
- na szóste części: $60 : 6 = 10$,
- na dziesiąte części: $60 : 10 = 6$.

Liczba 100 nie dzieli się bez reszty ani przez 3, ani przez 6, ani przez 12! Dawni astronomowie z Babilonu wybrali liczbę **60**, bo wspaniale dzieli się na równe kawałki – i ten pomysł służy nam do dziś.

```callout
kind: zapamietaj
title: Jednostki zegarowe
text: '1 doba = **24 godziny** · 1 godzina (1 h) = **60 minut** · 1 minuta (1 min) = **60 sekund** · 1 godzina = $60 \cdot 60$ = **3600 sekund**.'
```

## Twoja kolej

```match
title: Połącz określenie z liczbą
pairs:
  - { left: '1 kwartał', right: '3 miesiące' }
  - { left: '1 kwadrans', right: '15 minut' }
  - { left: 'rok przestępny', right: '366 dni' }
  - { left: '1 godzina w sekundach', right: '3600 sekund' }
  - { left: 'za kwadrans szósta po południu', right: '17:45' }
  - { left: '1 doba', right: '24 godziny' }
```

```reveal
title: Zadanie 1 – policz na kostkach
prompt: 'Wypisz wszystkie miesiące, które mają dokładnie 30 dni. Ile ich jest?'
hint: 'Zaciśnij pięści i poszukaj dołków, pamiętając o wyjątku lutego.'
answer: 'Dokładnie 30 dni mają **cztery miesiące**: **kwiecień (IV), czerwiec (VI), wrzesień (IX) i listopad (XI)**. Pozostałe siedem ma po 31 dni, a luty ma 28 lub 29 dni.'
```

```reveal
title: Zadanie 2 – z tarczy na zegar cyfrowy
prompt: 'Kacper kończy lekcje „za dziesięć druga po południu”, a trening zaczyna „wpół do piątej po południu”. Zapisz obie godziny w systemie 24-godzinnym.'
hint: '„Za dziesięć druga” oznacza 10 minut przed drugą, czyli 1:50 po południu. Po południu dodajemy 12 godzin.'
steps:
  - label: 'Koniec lekcji – „za dziesięć druga po południu”'
    text: 'Dziesięć minut przed drugą po południu to godzina **1:50 po południu**.'
    eq: '1 + 12'
    op: 'Dodajemy $12$ do liczby godzin'
    why: 'Po południu wskazówka godzinowa robi drugie okrążenie, więc w zapisie 24-godzinnym dodajemy $12$ godzin (minuty zostają bez zmian).'
  - eq: '13'
    note: 'Z dopisanymi minutami otrzymujemy godzinę **13:50**.'
  - label: 'Początek treningu – „wpół do piątej po południu”'
    text: 'Pół godziny do piątej po południu to godzina **4:30 po południu**.'
    eq: '4 + 12'
    op: 'Dodajemy $12$ do liczby godzin'
    why: 'Tak samo przeliczamy godzinę popołudniową na zapis 24-godzinny.'
  - eq: '16'
    note: 'Z dopisanymi minutami otrzymujemy godzinę **16:30**.'
result: 'Kacper kończy lekcje o **13:50**, a trening zaczyna o **16:30**.'
```

```reveal
title: Zadanie 3 – ile sekund trwa lekcja?
prompt: 'Jedna lekcja w szkole trwa 45 minut. Ile to sekund?'
hint: 'Każda minuta ma 60 sekund. Oblicz iloczyn $45 \cdot 60$.'
steps:
  - label: 'Krok 1 – Zapisanie mnożenia'
    text: 'Każda z $45$ minut ma po $60$ sekund.'
    eq: '45 \cdot 60'
    op: 'Rozbijamy liczbę $60$ na iloczyn $6 \cdot 10$'
    why: 'Mnożenie najpierw przez $6$, a potem przez $10$ jest dużo prostsze do policzenia w pamięci.'
  - eq: '45 \cdot 6 \cdot 10'
    op: 'Obliczamy $45 \cdot 6$'
    why: 'Liczymy w myślach: $40 \cdot 6 = 240$ oraz $5 \cdot 6 = 30$, co daje razem $270$.'
  - eq: '270 \cdot 10'
    op: 'Mnożymy wynik przez $10$'
    why: 'Przy mnożeniu liczby naturalnej przez $10$ dopisujemy jedno zero na końcu.'
  - eq: '2700'
result: 'Jedna lekcja szkolna trwa **$2700$ sekund**.'
```

## Sprawdź się

```quiz
title: Kalendarz i zegar
questions:
  - question: 'Która para kolejnych miesięcy ma po 31 dni?'
    options:
      - text: 'lipiec i sierpień'
        correct: true
      - text: 'maj i czerwiec'
        feedback: 'Czerwiec leży w dołku między kostkami i ma 30 dni.'
      - text: 'sierpień i wrzesień'
        feedback: 'Wrzesień ma 30 dni.'
      - text: 'październik i listopad'
        feedback: 'Listopad ma 30 dni.'
    explanation: 'Lipiec (ostatnia kostka lewej dłoni) i sierpień (pierwsza kostka prawej dłoni) mają po 31 dni. Podobnie grudzień i styczeń na przełomie roku.'
  - question: 'Który z podanych lat jest rokiem przestępnym?'
    options:
      - text: '2028'
        correct: true
      - text: '2026'
        feedback: '2026 nie dzieli się przez 4 bez reszty ($2026 = 4 \cdot 506 + 2$).'
      - text: '2030'
        feedback: '30 nie dzieli się przez 4 bez reszty.'
      - text: '2027'
    explanation: 'Rok 2028 dzieli się bez reszty przez 4 ($2028 : 4 = 507$), więc luty ma wtedy 29 dni.'
  - question: 'Zegar cyfrowy pokazuje godzinę 20:15. Jak powiesz tę godzinę w mowie potocznej?'
    options:
      - text: 'kwadrans po ósmej wieczorem'
        correct: true
      - text: 'za kwadrans ósma wieczorem'
        feedback: 'Za kwadrans ósma to 19:45.'
      - text: 'kwadrans po dziesiątej wieczorem'
        feedback: 'Odejmujemy 12, a nie 10: $20 - 12 = 8$.'
      - text: 'wpół do dziewiątej wieczorem'
        feedback: 'Wpół do dziewiątej to 20:30.'
  - question: 'Ile dni ma III kwartał roku (lipiec, sierpień, wrzesień)?'
    options:
      - text: '92 dni'
        correct: true
      - text: '90 dni'
        feedback: 'Sprawdź na kostkach: lipiec i sierpień mają po 31 dni!'
      - text: '91 dni'
      - text: '93 dni'
    explanation: |
      Dodajemy dni z lipca ($31$), sierpnia ($31$) i września ($30$):

      $$
      31 + 31 = 62
      $$

      $$
      62 + 30 = 92
      $$

      Trzeci kwartał roku ma więc $92$ dni.
  - question: 'Ile minut ma jedna doba?'
    options:
      - text: '1440 minut'
        correct: true
      - text: '240 minut'
        feedback: '$24 \cdot 10 = 240$, ale jedna godzina ma $60$ minut, nie $10$!'
      - text: '3600 minut'
        feedback: '3600 sekund ma jedna godzina, a tu pytamy o minuty w dobie.'
      - text: '720 minut'
        feedback: '720 minut to pół doby (12 godzin).'
    explanation: |
      Doba ma $24$ godziny, a każda godzina to $60$ minut. Mnożymy $24 \cdot 60$, rozbijając $60$ na $6 \cdot 10$:

      $$
      24 \cdot 6 = 144
      $$

      $$
      144 \cdot 10 = 1440
      $$

      Jedna doba ma dokładnie $1440$ minut.
```

## Podsumowanie

- Długość miesięcy łatwo sprawdzić na **kostkach zaciśniętych pięści**: kostki to 31 dni, dołki to 30 dni (z wyjątkiem lutego: 28 lub 29 dni).
- **Rok przestępny** ma 366 dni (z 29 lutego) i wypada co 4 lata – w latach podzielnych przez 4 (z wyjątkiem pełnych stuleci niepodzielnych przez 400).
- W zapisie **24-godzinnym** do godzin po południu dodajemy 12 (np. 4:30 po południu to 16:30).
- **1 doba = 24 h**, **1 h = 60 min**, **1 min = 60 s**, **1 h = 3600 s**, a **kwadrans = 15 min**.
