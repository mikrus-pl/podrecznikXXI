---
title: "Dane z innych źródeł: pogoda, klimat, sport"
requirements: ["1.3", "1.4", "1.7"]
minutes: 45
status: szkic
goals:
  - 'odczytasz i przeanalizujesz dane z gotowych tabel i wykresów dotyczących pogody, klimatu oraz sportu,'
  - 'wyciągniesz z cudzych danych wnioski poparte konkretnymi liczbami,'
  - 'sprawdzisz wiarygodność źródła danych,'
  - 'rozpoznasz manipulację wykresem, w tym sztucznie uciętą oś pionową.'
keywords: [dane z innych źródeł, pogoda, klimat, międzyczasy, wiarygodność, ucięta oś, wniosek]
---

## Nie wszystko zmierzysz w szkolnej ławce

Stygnięcie herbaty i ruch wahadła można zbadać na własnym biurku. Ale jak sprawdzić, czy średnia temperatura w Polsce wzrosła w ciągu ostatnich pięćdziesięciu lat? Albo na którym odcinku biegu na 100 metrów sprinter rozwija największą prędkość?

Takich pomiarów nie da się zrobić na jednej lekcji – trzeba skorzystać z **danych z innych źródeł**: ze stacji meteorologicznych, fotokomórek na stadionie czy raportów naukowych. Umiejętność czytania cudzych tabel i wykresów jest równie ważna jak zbieranie własnych wyników. Dzięki niej wyciągasz trafne wnioski – i nie dajesz się nabrać na podchwytliwe grafiki w internecie.

## 1. Pogoda – dobowy przebieg temperatury

Oto dane ze stacji meteorologicznej z pogodnego, słonecznego dnia w maju:

| godzina | 0:00 | 3:00 | 6:00 | 9:00 | 12:00 | 15:00 | 18:00 | 21:00 | 24:00 |
|---|---|---|---|---|---|---|---|---|---|
| temperatura $T$ [°C] | 11 | 9 | 8 | 14 | 20 | 23 | 21 | 16 | 12 |

Zatrzymaj się na chwilę przy tych liczbach – kryją dwa ciekawe zjawiska, o których rzadko myślimy:

- **Najzimniej nie było o północy**, tylko dopiero o **6:00** ($8\ \text{°C}$), bo przez całą noc ziemia oddawała ciepło i przestała stygnąć dopiero po wschodzie Słońca.
- **Najcieplej nie było w samo południe**, lecz około **15:00** ($23\ \text{°C}$), ponieważ wczesnym popołudniem Słońce wciąż dostarcza więcej ciepła, niż nagrzana ziemia oddaje w powietrze.

Możemy też policzyć konkretne liczby do wniosku:

- **Dobowa rozpiętość (amplituda) temperatury:** $\Delta T = 23\ \text{°C} - 8\ \text{°C} = 15\ \text{°C}$.
- **Tempo ocieplania między 6:00 a 12:00:**
  $$\frac{20\ \text{°C} - 8\ \text{°C}}{6\ \text{h}} = \frac{12\ \text{°C}}{6\ \text{h}} = 2\ \text{°C/h}$$

## 2. Klimat – jeden zimny dzień nie zmienia trendu

Gdy w maju spadnie grad, w komentarzach w internecie często pojawia się zdanie: „Jakie ocieplenie klimatu, skoro dziś jest zimno!”. To klasyczne pomylenie **pogody** z **klimatem**:

- **Pogoda** to stan powietrza w konkretnym miejscu dziś lub w tym tygodniu – potrafi zmienić się o 15 °C w pół dnia.
- **Klimat** to wieloletni obraz pogody uśredniony co najmniej z 30 lat.

Spójrz na przybliżone średnie roczne temperatury powietrza w Polsce w kolejnych dekadach (opracowane na podstawie wieloletnich pomiarów stacji meteorologicznych IMGW-PIB):

| dekada | 1961–1970 | 1971–1980 | 1981–1990 | 1991–2000 | 2001–2010 | 2011–2020 |
|---|---|---|---|---|---|---|
| średnia temperatura roczna [°C] | 7,5 | 7,7 | 8,0 | 8,3 | 8,6 | 9,4 |

Działa tu ta sama zasada co w serii pomiarów z rozdziału 1! Pojedynczy rok bywa raz chłodniejszy, raz cieplejszy, ale uśrednienie wyników po całych dekadach usuwa przypadkowy „szum” i odsłania wyraźny **trend wzrostowy**: w ciągu pół wieku średnia temperatura roczna wzrosła w Polsce prawie o **2 °C** (z 7,5 °C do 9,4 °C).

```callout
kind: ciekawostka
title: Skąd brać wiarygodne dane o pogodzie i klimacie?
text: 'Rzetelne pomiary prowadzą instytucje naukowe i służby meteorologiczne, np. w Polsce Instytut Meteorologii i Gospodarki Wodnej (IMGW-PIB), a w Europie program Copernicus. Zawsze sprawdzaj, czy obok wykresu podano źródło danych oraz lata pomiarów.'
```

## 3. Sport – międzyczasy w biegu na 100 m

Na wielkich zawodach lekkoatletycznych fotokomórki mierzą czas biegacza co 20 metrów. Zobacz przybliżone międzyczasy ze sprintu na 100 m na poziomie światowej czołówki:

| odcinek trasy | droga $s$ [m] | czas od startu $t$ [s] | czas odcinka $\Delta t$ [s] | średnia prędkość na odcinku [m/s] |
|---|---|---|---|---|
| start – 20 m | 20 | 2,9 | 2,9 | 6,9 |
| 20 m – 40 m | 40 | 4,7 | 1,8 | 11,1 |
| 40 m – 60 m | 60 | 6,3 | 1,6 | 12,5 |
| 60 m – 80 m | 80 | 7,9 | 1,6 | 12,5 |
| 80 m – 100 m | 100 | 9,6 | 1,7 | 11,8 |

Jakie wnioski poparte liczbami wynikają z tej tabeli?

1. **Pierwsze 20 metrów to rozpędzanie:** biegacz rusza z miejsca, więc średnia prędkość wynosi tylko $6{,}9\ \text{m/s}$ ($20\ \text{m} : 2{,}9\ \text{s}$).
2. **Szczyt prędkości przypada dopiero między 40. a 80. metrem:** oba dwudziestometrowe odcinki pokonane są w $1{,}6\ \text{s}$, co daje aż $12{,}5\ \text{m/s}$ (czyli $45\ \text{km/h}$!).
3. **Na ostatnich 20 metrach biegacz nie przyspiesza, lecz lekko zwalnia** ($11{,}8\ \text{m/s}$) z powodu zmęczenia mięśni. Wygrywa zwykle ta osoba, która zwalnia na finiszu najmniej!

```reveal
title: Zadanie 1 – przeanalizuj bieg Mai na 1000 m
prompt: |
  Maja pobiegła na szkolnym stadionie dystans 1000 m (4 okrążenia po 250 m). Koleżanka zapisała międzyczasy:

  | przebyta droga $s$ [m] | 0 | 250 | 500 | 750 | 1000 |
  |---|---|---|---|---|---|
  | czas od startu $t$ [s] | 0 | 50 | 105 | 165 | 215 |

  1. Ile trwał cały bieg w minutach i sekundach?
  2. Oblicz czas każdego z czterech okrążeń i wskaż, które okrążenie Maja pobiegła najwolniej, a które najszybciej.
  3. Oblicz jej prędkość na pierwszym okrążeniu w m/s.
hint: 'Czas kolejnego okrążenia to różnica sąsiednich międzyczasów, np. drugie okrążenie: $105\ \text{s} - 50\ \text{s}$. Prędkość to droga ($250\ \text{m}$) podzielona przez czas okrążenia.'
answer: |
  1. Cały bieg trwał $215\ \text{s} = 3\ \text{min}\ 35\ \text{s}$.
  2. Czasy kolejnych okrążeń po 250 m:
     - 1. okrążenie: $50\ \text{s} - 0\ \text{s} = 50\ \text{s}$,
     - 2. okrążenie: $105\ \text{s} - 50\ \text{s} = 55\ \text{s}$,
     - 3. okrążenie: $165\ \text{s} - 105\ \text{s} = 60\ \text{s}$ (**najwolniejsze**),
     - 4. okrążenie: $215\ \text{s} - 165\ \text{s} = 50\ \text{s}$ (mocny finisz – równie szybkie jak pierwsze!).
  3. Prędkość na pierwszym okrążeniu: $v = \dfrac{250\ \text{m}}{50\ \text{s}} = 5{,}0\ \text{m/s}$.
```

## Jak nie dać się nabrać na wykres? Pułapka uciętej osi

Wykres potrafi wyjaśniać prawdę, ale może też bardzo łatwo wprowadzić w błąd – nawet gdy wszystkie wpisane liczby są prawdziwe! Najpopularniejszą sztuczką reklam i mediów jest **ucięta oś pionowa**.

Wyobraź sobie reklamę dwóch baterii do latarki:

- zwykła bateria **A** działa przez **10,0 h**,
- reklamowana bateria **B** działa przez **10,4 h** (czyli tylko o 24 minuty dłużej – zaledwie o 4% więcej).

Jeśli autor wykresu słupkowego zacznie oś pionową od **9,8 h** zamiast od **0 h**, to słupek A wystaje ponad dół wykresu na $0{,}2\ \text{h}$, a słupek B na $0{,}6\ \text{h}$. Słupek baterii B będzie **trzy razy wyższy** od słupka A! Oko widzi „trzy razy lepsza!”, choć w rzeczywistości różnica jest minimalna.

```steps
title: Cztery pytania do każdego wykresu z internetu
steps:
  - icon: 🔍
    title: 1. Skąd pochodzą dane?
    text: 'Czy pod wykresem podano konkretne, wiarygodne źródło (instytucję, autora badania, rok)? Wykres bez źródła trudno zweryfikować.'
  - icon: ✂️
    title: 2. Od jakiej liczby zaczyna się oś pionowa?
    text: 'Na wykresach słupkowych oś pionowa powinna zaczynać się od **zera** – inaczej wysokość słupków kłamie. Na wykresach liniowych (np. średniej temperatury klimatu) ucięcie osi bywa przydatne, żeby zobaczyć małe zmiany, ale zawsze trzeba uważnie odczytać skalę!'
  - icon: 📏
    title: 3. Czy skala na osiach jest równa?
    text: 'Sprawdź odstępy między kolejnymi liczbami. Ściśnięcie lub rozciągnięcie fragmentu osi potrafi ukryć nagły skok albo wyolbrzymić drobną zmianę.'
  - icon: 📊
    title: 4. Czy wniosek naprawdę wynika z liczb?
    text: 'Porównaj nagłówek artykułu z samymi liczbami na wykresie. Dobry wniosek zawsze opiera się na danych, a nie na emocjach albo jednym wyjątkowym dniu.'
done: Potrafię krytycznie ocenić wykres
```

```reveal
title: Zadanie 2 – zdemaskuj reklamę smartfonów
prompt: 'Na plakacie reklamowym porównano czas pracy dwóch telefonów: model „Alfa” – 14,5 h, model „Beta” – 15,0 h. Słupek telefonu „Beta” jest jednak dwa razy wyższy od słupka „Alfa”. Od jakiej godziny zaczęto oś pionową na tym wykresie i dlaczego ten rysunek wprowadza w błąd?'
hint: 'Skoro słupek „Beta” (15,0 h) jest dwa razy wyższy niż słupek „Alfa” (14,5 h), to wysokość „Beta” ponad początkiem osi musi być dwa razy większa niż wysokość „Alfa” ponad tym początkiem.'
answer: 'Oś pionową ucięto przy wartości **14,0 h** (wtedy słupek „Alfa” ma wysokość $0{,}5\ \text{h}$, a słupek „Beta” – $1{,}0\ \text{h}$, czyli dwa razy więcej). Rysunek wprowadza w błąd, bo sugeruje dwukrotnie dłuższy czas pracy, podczas gdy w rzeczywistości różnica wynosi tylko pół godziny (ok. 3,4%).'
```

```callout
kind: wskazowka
title: Wniosek z liczbami ma moc!
text: 'Kiedy piszesz wniosek na podstawie danych, podaj konkretny dowód liczbowy. Zamiast ogólnikowego „w maju było ciepło”, napisz: „między 6:00 a 15:00 temperatura wzrosła o 15 °C – z 8 °C do 23 °C”.'
```

## Fiszki: język analizy danych

```flashcards
title: Powtórz najważniejsze pojęcia
cards:
  - { front: 'interpolacja', back: 'odczytanie z gładkiego wykresu przybliżonej wartości leżącej między zmierzonymi punktami' }
  - { front: 'zmiana wielkości (Δ)', back: 'różnica między wartością końcową a początkową, np. ΔT = T₂ − T₁' }
  - { front: 'tempo zmiany', back: 'zmiana wielkości podzielona przez czas jej trwania, np. w °C/min, cm/h lub m/s' }
  - { front: 'pogoda a klimat', back: 'pogoda to stan powietrza dziś; klimat to wieloletni obraz pogody z 30 lat i więcej' }
  - { front: 'ucięta oś pionowa', back: 'oś niezaczynająca się od zera – na wykresie słupkowym sztucznie wyolbrzymia małe różnice' }
  - { front: 'wiarygodne źródło danych', back: 'instytucja lub badanie o znanym pochodzeniu, metodzie pomiaru i dacie (np. IMGW-PIB)' }
```

## Sprawdź się

```quiz
title: Sprawdź się – dane z innych źródeł
questions:
  - question: 'Z tabeli pogody wynika, że o 6:00 było 8 °C, a o 12:00 było 20 °C. Jakie było średnie tempo ocieplania w tym czasie?'
    options:
      - text: '2 °C/h'
        correct: true
      - text: '12 °C/h'
        feedback: 12 °C to cała zmiana w ciągu 6 godzin – podziel ją jeszcze przez 6 h.
      - text: '0,5 °C/h'
        feedback: Podziel zmianę temperatury (12 °C) przez upływ czasu (6 h), nie odwrotnie.
    explanation: '$\dfrac{20\ \text{°C} - 8\ \text{°C}}{6\ \text{h}} = \dfrac{12\ \text{°C}}{6\ \text{h}} = 2\ \text{°C/h}$.'
  - question: Dlaczego pojedynczy chłodny tydzień w lipcu nie obala danych o wieloletnim ocieplaniu się klimatu?
    options:
      - text: 'bo tydzień to chwilowa pogoda, a klimat określa się ze średnich z wielu lat'
        correct: true
      - text: 'bo latem termometry zawsze zaniżają wyniki'
      - text: 'bo pogoda w ogóle nie zależy od temperatury'
  - question: 'Sprinter pokonał odcinek od 40 m do 60 m w czasie 1,6 s. Jaka była jego średnia prędkość na tym odcinku?'
    options:
      - text: '12,5 m/s'
        correct: true
      - text: '37,5 m/s'
        feedback: Na tym odcinku przebiegł 20 m (60 m − 40 m), a nie 60 m!
      - text: '32 m/s'
        feedback: Prędkość to droga podzielona przez czas, nie pomnożona.
    explanation: '$\Delta s = 60\ \text{m} - 40\ \text{m} = 20\ \text{m}$, więc $v = \dfrac{20\ \text{m}}{1{,}6\ \text{s}} = 12{,}5\ \text{m/s}$.'
  - question: Dlaczego ucięta oś pionowa na wykresie słupkowym bywa myląca?
    options:
      - text: 'bo sprawia, że niewielka różnica liczbowa wygląda na gigantyczną różnicę wysokości słupków'
        correct: true
      - text: 'bo zmienia same liczby zapisane nad słupkami'
        feedback: Liczby są prawdziwe – mylące jest wizualne wrażenie proporcji słupków.
      - text: 'bo uniemożliwia podpisanie osi poziomej'
  - question: Które z poniższych zdań jest najlepiej uzasadnionym wnioskiem naukowym?
    options:
      - text: 'Średnia roczna temperatura w Polsce wzrosła o 1,9 °C między dekadą 1961–1970 (7,5 °C) a dekadą 2011–2020 (9,4 °C).'
        correct: true
      - text: 'Kiedyś zimy na pewno były fajniejsze i chłodniejsze.'
        feedback: To wspomnienie i opinia – brakuje źródeł oraz konkretnych liczb.
      - text: 'W tabeli są liczby 7,5; 7,7; 8,0; 8,3; 8,6; 9,4.'
        feedback: Samo przepisanie danych z tabeli nie jest jeszcze wnioskiem.
```

## Podsumowanie

- Z gotowych tabel i wykresów z innych źródeł (pogoda, klimat, sport) odczytujemy wartości, liczymy **zmianę** ($\Delta$) i **tempo zmiany** (np. °C/h, m/s).
- **Pogoda** opisuje krótkie zmiany z dnia na dzień, a **klimat** – wieloletnie średnie i trendy.
- Rzetelny wniosek odpowiada na pytanie badawcze i jest zawsze **poparty konkretnymi liczbami**.
- Zanim uwierzysz wykresowi z sieci lub reklamy, sprawdź: **źródło danych**, **początek osi pionowej** (uwaga na uciętą oś!), **równość skali** i zgodność wniosku z liczbami.
