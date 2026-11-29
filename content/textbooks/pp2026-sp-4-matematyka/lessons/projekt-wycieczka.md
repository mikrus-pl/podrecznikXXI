---
title: 'Projekt: planujemy wycieczkę klasową'
requirements: ["kl4-6.p1.2", "kl4-6.2.13", "kl4-6.1.35", "kl4-6.1.38"]
minutes: 90
status: szkic
goals:
  - przeanalizujesz prawdziwe oferty cenowe (transport, bilety, posiłek) i porównasz opłacalność pakietów,
  - ułożysz w grupie budżet wycieczki klasowej mieszczący się w wyznaczonym limicie,
  - mądrze wykorzystasz kalkulator do złożonych rachunków, sprawdzając wyniki przez szacowanie w pamięci.
keywords: [projekt, budżet, wycieczka klasowa, oferty cenowe, opłacalność, kalkulator, szacowanie, koszt na ucznia]
---

## Misja: jednodniowa wycieczka za najwyżej 95 zł!

Zbliża się koniec roku szkolnego i klasa IVc (**24 uczniów** oraz 2 opiekunów) marzy o jednodniowej wycieczce do Centrum Nauki i sąsiedniego Parku Przyrody. Rodzice na zebraniu ustalili jasną zasadę: **koszt na jednego ucznia nie może przekroczyć 95 zł** (czyli budżet całej klasy to maksymalnie $24 \cdot 95\text{ zł} = \mathbf{2280\text{ zł}}$).

Dobra wiadomość: we wszystkich ofertach szkolnych **2 opiekunów jedzie i wchodzi bezpłatnie**. Trudniejsza wiadomość: trzeba mądrze wybrać transport, bilety i obiad, bo najdroższy zestaw mocno przekracza budżet!

Waszym zadaniem w grupach jest ułożenie **najlepszego planu wycieczki**, sprawdzenie kilku wariantów i przekonujące uzasadnienie wyboru.

## Oferty cenowe – porównujemy wszystkie możliwości

Zespół klasowy zebrał prawdziwie wyglądające cenniki od przewoźników, z muzeum i z lokali gastronomicznych. Zwróć uwagę na bardzo ważną różnicę: niektóre ceny dotyczą **jednego ucznia**, a inne **całej grupy**!

### 1. Transport (tam i z powrotem)

| Opcja transportu | Sposób rozliczenia | Cena z oferty | Koszt na 1 ucznia (przy 24 osobach) | Uwagi |
|---|---|---:|---:|---|
| **Autokar szkolny** | za cały pojazd | 840,00 zł | $840 : 24 = \mathbf{35{,}00\text{ zł}}$ | Jedzie prosto pod drzwi muzeum. |
| **Pociąg regionalny (oferta grupowa)** | za każdego ucznia | 25,00 zł / os. | **25,00 zł** | Łącznie $600\text{ zł}$; ze stacji 15 min spaceru. |

### 2. Atrakcje

| Opcja biletów | Co zawiera? | Cena z oferty | Koszt dla 24 uczniów | Koszt na 1 ucznia |
|---|---|---|---:|---:|
| **Bilety osobne** | Centrum Nauki (`28 zł`) + warsztaty (`14 zł`) + kolejka parkowa (`10 zł`) | $52{,}00\text{ zł}$ / os. | 1248,00 zł | **52,00 zł** |
| **Pakiet „Odkrywca” + przewodnik** | Centrum Nauki + warsztaty w pakiecie (`34 zł` / os.) + przewodnik po parku (`120 zł` za całą grupę) | `34 zł` / os. + `120 zł` | $816 + 120 = \mathbf{936{,}00\text{ zł}}$ | $34 + 5 = \mathbf{39{,}00\text{ zł}}$ |

### 3. Posiłek i rezerwa

| Opcja | Cena na 1 ucznia | Koszt dla 24 uczniów |
|---|---:|---:|
| **Restauracja przy muzeum** (zestaw dwudaniowy) | 29,50 zł | $24 \cdot 29{,}50 = \mathbf{708{,}00\text{ zł}}$ |
| **Bar grupowy** (zupa + drugie danie + kompot) | 19,50 zł | $24 \cdot 19{,}50 = \mathbf{468{,}00\text{ zł}}$ |
| **Rezerwa na lody lub nieprzewidziane wydatki** (opcjonalnie) | 5,00 zł | $24 \cdot 5{,}00 = \mathbf{120{,}00\text{ zł}}$ |

## Porównujemy trzy gotowe warianty budżetu

```scene
model: matematyka/budzet-slupki
title: Koszt na jednego ucznia – trzy warianty
caption: Każdy słupek to koszt na jednego ucznia, złożony z części. Wybierz wariant i zmień liczbę uczniów – kreskowane części za całą grupę rosną, gdy jedzie mniej osób.
height: 470
params: { tryb: wycieczka }
controls:
  - id: wariant
    label: Wariant
    type: choice
    options: [{ value: '1', label: '1' }, { value: '2', label: '2' }, { value: '3', label: '3' }]
  - { id: uczniowie, label: Liczba uczniów, type: slider, min: 20, max: 24, step: 1, value: 24 }
steps:
  - title: Wariant 1 – wszystko naraz
    text: 'Autokar $840 : 24 = 35\text{ zł}$, bilety osobne $52\text{ zł}$, restauracja $29{,}50\text{ zł}$. Razem **116,50 zł** – słupek wystaje ponad linię limitu o $21{,}50\text{ zł}$.'
    state: { wariant: '1', uczniowie: 24 }
  - title: Wariant 2 – autokar w budżecie
    text: 'Ten sam autokar, ale pakiet „Odkrywca” ($34\text{ zł}$ + przewodnik $120 : 24 = 5\text{ zł}$) i bar ($19{,}50\text{ zł}$). Razem **93,50 zł** – zapas tylko $1{,}50\text{ zł}$.'
    state: { wariant: '2', uczniowie: 24 }
  - title: Wariant 3 – pociąg z rezerwą
    text: 'Pociąg $25\text{ zł}$, pakiet z przewodnikiem $39\text{ zł}$, bar $19{,}50\text{ zł}$ i rezerwa $5\text{ zł}$. Razem **88,50 zł** – zapas $6{,}50\text{ zł}$.'
    state: { wariant: '3', uczniowie: 24 }
  - title: Co oznaczają kreski?
    text: 'Kreskowane części płacimy **za całą grupę**: autokar $840\text{ zł}$ i przewodnik $120\text{ zł}$. Na jednego ucznia dzielimy je przez liczbę uczniów. Bilety i obiad płaci każdy osobno.'
    state: { wariant: '2', uczniowie: 24 }
  - title: Test choroby – wariant 2
    text: 'Jedzie tylko 20 uczniów. Autokar: $840 : 20 = 42\text{ zł}$, przewodnik $120 : 20 = 6\text{ zł}$. Razem $42 + 34 + 6 + 19{,}50 = \mathbf{101{,}50\text{ zł}}$ – ponad limit!'
    state: { wariant: '2', uczniowie: 20 }
  - title: Test choroby – wariant 3
    text: 'Pociąg kosztuje $25\text{ zł}$ od osoby, więc się nie zmienia. Rośnie tylko przewodnik: $25 + 34 + 6 + 19{,}50 + 5 = \mathbf{89{,}50\text{ zł}}$ – nadal w limicie.'
    state: { wariant: '3', uczniowie: 20 }
  - title: Twoja kolej
    text: 'Wybierz wariant 2 i przesuwaj suwak od 24 w dół. Przy ilu uczniach słupek po raz pierwszy przekroczy linię 95 zł?'
    state: { wariant: '2', uczniowie: 24 }
parts:
  - id: transport
    name: Transport
    text: 'Autokar $840\text{ zł}$ za cały pojazd (kreski – dzielimy przez liczbę uczniów) albo pociąg $25\text{ zł}$ od osoby.'
  - id: atrakcje
    name: Atrakcje
    text: 'Bilety osobne $52\text{ zł}$ albo pakiet „Odkrywca” $34\text{ zł}$ i przewodnik $120\text{ zł}$ za grupę (kreskowany kawałek).'
  - id: posilek
    name: Posiłek
    text: 'Restauracja $29{,}50\text{ zł}$ albo bar grupowy $19{,}50\text{ zł}$ – za każdego ucznia.'
  - id: rezerwa
    name: Rezerwa
    text: '$5\text{ zł}$ na lody albo nieprzewidziane wydatki – tylko w wariancie 3.'
  - id: limit
    name: Limit 95 zł
    text: Słupek nie może wystawać ponad tę linię – tyle najwyżej może zapłacić jeden uczeń.
  - id: rozliczenie
    name: Rozliczenie wariantu
    text: Wszystkie części wybranego wariantu, suma na ucznia, zapas albo przekroczenie i koszt całej klasy.
  - id: koszt-staly
    name: Koszt za całą grupę
    text: 'Kwotę za całą grupę dzielimy przez liczbę uczniów. Mniej uczniów – większa część na każdego.'
```

Zobacz, jak klasa IVc zestawiła trzy propozycje w jednej tabeli:

| Wariant wycieczki | Skład wariantu | Koszt całej klasy | Koszt na 1 ucznia | Czy mieści się w 95 zł? |
|---|---|---:|---:|---|
| **Wariant 1 („Wszystko naraz”)** | Autokar + Bilety osobne + Restauracja | 2796,00 zł | **116,50 zł** | Nie! Przekracza o **21,50 zł** na ucznia. |
| **Wariant 2 („Autokar w budżecie”)** | Autokar + Pakiet „Odkrywca” + Bar grupowy | 2244,00 zł | **93,50 zł** | Tak! Zostaje **1,50 zł** zapasu na ucznia (`36 zł` dla klasy). |
| **Wariant 3 („Pociąg z rezerwą”)** | Pociąg + Pakiet „Odkrywca” + Bar grupowy + rezerwa `5 zł` | 2124,00 zł | **88,50 zł** | Tak! Oszczędzamy **6,50 zł** na ucznia (`156 zł` dla klasy) i mamy zapas na lody! |

## Kalkulator to pomocnik, nie wyrocznia!

W prawdziwych projektach takich jak budżet wycieczki mamy wiele dużych liczb i cen z groszami (np. $24 \cdot 29{,}50\text{ zł}$ albo dzielenie $840 : 24$). W takich sytuacjach **warto użyć kalkulatora** – dzięki niemu skupiasz się na planowaniu i porównywaniu ofert, zamiast tracić pół godziny na żmudne słupki.

Jest jednak jedna złota zasada, której trzymają się nawet zawodowi księgowi i inżynierowie: **zanim wciśniesz klawisz `=`, oszacuj wynik w pamięci!**

```steps
title: Jak mądrze korzystać z kalkulatora przy budżecie?
steps:
  - icon: 🧠
    title: 'Krok 1: Oszacuj wynik w głowie'
    text: 'Masz policzyć $24 \cdot 29{,}50\text{ zł}$. Zaokrąglij w pamięci: $29{,}50\text{ zł} \approx 30\text{ zł}$. Dwadzieścia cztery razy $30\text{ zł}$ to $720\text{ zł}$. Prawdziwy wynik musi być **trochę mniejszy niż 720 zł**!'
  - icon: ⌨️
    title: 'Krok 2: Wpisz uważnie (uwaga na kropkę!)'
    text: 'Na większości kalkulatorów zamiast polskiego przecinka stoi **kropka** (`.`), więc wpisujesz `24 × 29.5`. Jeśli przypadkiem pominiesz kropkę i wstukasz `24 × 295`, dostaniesz `7080`!'
  - icon: 🚨
    title: 'Krok 3: Porównaj ekran z szacunkiem'
    text: 'Kalkulator pokazał `708` – blisko naszego szacunku `720 zł`! Gdyby pokazał `7080`, Twój wewnętrzny alarm od razu krzyknąłby: „Stop! To dziesięć razy za dużo – trzeba sprawdzić wpisywanie!”.'
  - icon: 🧾
    title: 'Krok 4: Zapisz wynik z polskim przecinkiem i jednostką'
    text: 'Do tabeli budżetu wpisujemy **708,00 zł** – zawsze z jednostką i z dwoma miejscami po przecinku dla groszy.'
done: Mój kalkulator już mnie nie oszuka!
```

```callout
kind: uwaga
title: Co się stanie, jeśli zachoruje 4 uczniów?
text: 'To najczęstsza pułapka prawdziwych wycieczek! Opłata za **autokar (840 zł)** i **przewodnika (120 zł)** jest stała za całą grupę. Gdy pojedzie tylko **20 uczniów** zamiast 24, te kwoty dzielą się na mniej osób: autokar drożeje z `35 zł` do `42 zł` na ucznia! Dlatego dobrze mieć w budżecie **rezerwę**.'
```

## Etapy Waszego projektu grupowego

```steps
title: Jak przeprowadzić projekt „Wycieczka klasowa” w grupach?
steps:
  - icon: 🗺️
    title: 'Etap 1: Wybierzcie cel i ustalcie limit'
    text: 'Skorzystajcie z ofert powyżej albo zbierzcie prawdziwe cenniki z internetu (np. najbliższe zoo, muzeum, kolej regionalna, autokar). Ustalcie liczbę uczniów i maksymalny koszt na osobę.'
  - icon: ⚖️
    title: 'Etap 2: Porównajcie co najmniej dwa warianty'
    text: 'Ułóżcie wariant oszczędny i wariant wygodniejszy. Sprawdźcie, gdzie działają **rabaty grupowe** albo **pakiety** tańsze niż bilety kupowane osobno.'
  - icon: 🧮
    title: 'Etap 3: Policzcie budżet i sprawdźcie odporność'
    text: 'Użyjcie kalkulatora (z szacowaniem przed każdym ważnym mnożeniem!). Policzcie koszt całkowity, koszt na ucznia i sprawdźcie, co się stanie, jeśli w dniu wyjazdu zabraknie 3–4 osób.'
  - icon: 🎤
    title: 'Etap 4: Przedstawcie propozycję klasie'
    text: 'Przygotujcie czytelną tabelę budżetu na plakacie lub slajdzie. Uzasadnijcie, który wariant polecacie – biorąc pod uwagę nie tylko cenę, ale też wygodę, czas dojazdu i bezpieczeństwo rezerwy!'
done: Możemy planować wycieczkę!
```

## Poćwicz obliczenia projektowe

```match
title: Jak policzyć koszt dla 24 uczniów?
pairs:
  - { left: 'Autokar – 840 zł za całą klasę', right: 'Na 1 ucznia dzielimy: 840 : 24 = 35 zł' }
  - { left: 'Pociąg – 25 zł za jednego ucznia', right: 'Dla klasy mnożymy: 24 · 25 = 600 zł' }
  - { left: 'Przewodnik – 120 zł za całą grupę', right: 'Na 1 ucznia dzielimy: 120 : 24 = 5 zł' }
  - { left: 'Bar grupowy – 19,50 zł za jednego ucznia', right: 'Dla klasy mnożymy: 24 · 19,50 = 468 zł' }
```

```reveal
title: Zadanie projektowe 1 – ile oszczędza pakiet „Odkrywca”?
prompt: 'W ofercie osobnych biletów Centrum Nauki kosztuje 28 zł, a warsztaty 14 zł. W pakiecie „Odkrywca” oba te wejścia kosztują razem 34 zł za ucznia. Ile złotych zaoszczędzi jeden uczeń, a ile cała 24-osobowa klasa, wybierając pakiet?'
hint: Najpierw dodaj ceny dwóch osobnych biletów i porównaj z ceną pakietu (34 zł), a potem pomnóż oszczędność przez 24.
answer: 'Osobno oba wejścia kosztują $28\text{ zł} + 14\text{ zł} = 42\text{ zł}$. W pakiecie kosztują $34\text{ zł}$, więc **jeden uczeń oszczędza $42 - 34 = 8\text{ zł}$**. Cała 24-osobowa klasa zaoszczędzi $24 \cdot 8\text{ zł} = \mathbf{192\text{ zł}}$!'
```

```reveal
title: Zadanie projektowe 2 – test choroby (20 zamiast 24 uczniów)
prompt: 'Sprawdź Wariant 2 (Autokar 840 zł + Pakiet 34 zł/os. + Przewodnik 120 zł + Bar 19,50 zł/os.) oraz Wariant 3 (Pociąg 25 zł/os. + Pakiet 34 zł/os. + Przewodnik 120 zł + Bar 19,50 zł/os. + rezerwa 5 zł/os.), gdy na wycieczkę pojedzie tylko 20 uczniów. Który z nich nadal zmieści się w limicie 95 zł na osobę?'
hint: Koszty za całą grupę (autokar 840 zł i przewodnik 120 zł) podziel przez 20 zamiast przez 24! Koszty za osobę pozostają bez zmian.
answer: |-
  Przy 20 osobach przewodnik kosztuje $120 : 20 = 6{,}00\text{ zł}$ na osobę, a autokar $840 : 20 = 42{,}00\text{ zł}$ na osobę.  
  - **Wariant 2:** $42{,}00 + 34{,}00 + 6{,}00 + 19{,}50 = \mathbf{101{,}50\text{ zł}}$ – przekracza limit o $6{,}50\text{ zł}$!  
  - **Wariant 3:** $25{,}00 + 34{,}00 + 6{,}00 + 19{,}50 + 5{,}00 = \mathbf{89{,}50\text{ zł}}$ – **nadal bezpiecznie mieści się w limicie 95 zł**!
```

```reveal
title: Zadanie projektowe 3 – złap błąd z kalkulatora!
prompt: 'Staś liczył na kalkulatorze koszt 24 zestawów obiadowych w barze po 19,50 zł. Na ekranie wyskoczyło mu `4680`. Zanim spojrzysz w kalkulator, oszacuj wynik w pamięci i wyjaśnij, jaką pomyłkę zrobił Staś podczas wpisywania.'
hint: Zaokrąglij 19,50 zł do 20 zł i pomnóż w głowie przez 24.
answer: 'Szacunek: $19{,}50\text{ zł} \approx 20\text{ zł}$, więc $24 \cdot 20\text{ zł} = \mathbf{480\text{ zł}}$. Wynik Stasia (`4680`) jest aż **10 razy za duży**! Staś najprawdopodobniej zapomniał o kropce dziesiętnej i wpisał `24 × 195` zamiast `24 × 19.5` (poprawny wynik to **468,00 zł**).'
```

## Sprawdź się przed podjęciem decyzji

```quiz
title: Budżet i mądre planowanie
questions:
  - question: Na wycieczkę jedzie 25 uczniów. Wynajęcie autokaru kosztuje 1000 zł za całą klasę. Ile złotych za autokar przypada na jednego ucznia?
    options:
      - text: '40 zł'
        correct: true
      - text: '25 zł'
      - text: '400 zł'
        feedback: Oszacuj! Gdyby każdy płacił 400 zł, to 25 osób zapłaciłoby aż 10 000 zł.
      - text: '50 zł'
    explanation: '$1000\text{ zł} : 25 = 40\text{ zł}$ na jednego ucznia.'
  - question: Bilet wstępu do zamku kosztuje 22 zł, a warsztaty rycerskie 15 zł. Pakiet łączony kosztuje 32 zł. Ile zaoszczędzi klasa licząca 20 uczniów, wybierając pakiet?
    options:
      - text: '100 zł'
        correct: true
      - text: '5 zł'
        feedback: 5 zł to oszczędność jednego ucznia – pomnóż jeszcze przez 20 osób!
      - text: '140 zł'
      - text: '640 zł'
        feedback: 640 zł to łączny koszt pakietu dla 20 osób, a pytanie brzmi, ile zaoszczędzą.
    explanation: 'Osobno: $22 + 15 = 37\text{ zł}$. Oszczędność na osobie: $37 - 32 = 5\text{ zł}$. Dla 20 uczniów: $20 \cdot 5 = 100\text{ zł}$.'
  - question: Jak najbezpieczniej oszacować wynik działania $24 \cdot 39{,}50\text{ zł}$ przed użyciem kalkulatora?
    options:
      - text: 'Zaokrąglić 39,50 do 40 i policzyć w pamięci: 24 · 40 = 960 zł.'
        correct: true
      - text: 'Zaokrąglić 39,50 do 10 i policzyć 24 · 10 = 240 zł.'
        feedback: 10 jest bardzo daleko od 39,50 – taki szacunek nie pomoże wykryć błędu.
      - text: 'Nie szacować wcale, bo kalkulator nigdy nie popełnia błędów.'
        feedback: Kalkulator dobrze liczy, ale człowiek często myli klawisze albo kropkę dziesiętną!
      - text: 'Dodać 24 + 40 = 64 zł.'
  - question: Dlaczego koszt przejazdu autokarem przypadający na jednego ucznia rośnie, gdy część klasy zachoruje?
    options:
      - text: Bo stałą cenę za wynajem całego autokaru trzeba podzielić na mniejszą liczbę osób.
        correct: true
      - text: Bo przewoźnik podnosi cenę za każdy kilometr.
      - text: Bo kierowca musi jechać dłuższą drogą.
      - text: Koszt na osobę nigdy nie rośnie.
  - question: Co powinien zawierać dobrze przygotowany budżet wycieczki klasowej? Zaznacz wszystkie poprawne odpowiedzi.
    multiple: true
    options:
      - text: Zestawienie wszystkich głównych wydatków (transport, atrakcje, posiłek).
        correct: true
      - text: Obliczony koszt całkowity dla klasy oraz koszt na jednego ucznia.
        correct: true
      - text: Porównanie opłacalności co najmniej dwóch wariantów oraz niewielką rezerwę.
        correct: true
      - text: Tylko koszt samego transportu, bez biletów i jedzenia.
        feedback: Pominięcie części wydatków sprawi, że na wycieczce zabraknie pieniędzy.
```

## Podsumowanie

- Planując budżet przedsięwzięcia, zbieramy oferty i porównujemy **różne warianty** – pakiety i rabaty grupowe potrafią obniżyć koszt nawet o kilkaset złotych.
- Odróżniamy **koszty stałe za całą grupę** (np. autokar, przewodnik – dzielimy przez liczbę uczestników) od **kosztów za jedną osobę** (np. obiad, bilet – mnożymy przez liczbę uczestników).
- Warto zostawić w budżecie **rezerwę**, bo nieobecność kilku osób podnosi koszty stałe przypadające na jednego ucznia.
- **Kalkulator** świetnie przyspiesza złożone obliczenia, ale zawsze poprzedzamy go **szacowaniem w pamięci**, żeby od razu wyłapać przypadkową literówkę!
