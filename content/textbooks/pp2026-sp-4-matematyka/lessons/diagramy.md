---
title: Diagramy słupkowe i piktogramy
requirements: ["kl4-6.5.1"]
minutes: 45
status: szkic
goals:
  - odczytasz i porównasz dane z diagramu słupkowego oraz piktogramu z legendą,
  - odczytasz informacje z prostego wykresu wykonanego za pomocą linii ciągłej,
  - zauważysz, kiedy skala na osi lub brak zera potrafi wprowadzić w błąd.
keywords: [diagram słupkowy, piktogram, wykres liniowy, legenda, oś, skala wykresu, porównywanie danych]
---

## Obrazek, który opowiada liczby

Tabela jest dokładna, ale kiedy danych jest dużo, trudno jednym rzutem oka dostrzec, kto wygrywa, a co spada. Wtedy z pomocą przychodzą **diagramy i wykresy** – matematyczne obrazki, które zamieniają liczby w słupki, ikony albo linię!

W codziennym życiu najczęściej spotkasz trzy ich rodzaje: **diagram słupkowy**, **piktogram** oraz **wykres z linią ciągłą**.

## Diagram słupkowy – wysokość mówi wszystko

Wiktor zapisywał przez pięć miesięcy swoje wydatki na drobne przyjemności (lody, komiksy, naklejki). Zamiast samej listy liczb narysował **diagram słupkowy**, na którym oś pionowa zaczyna się od `0 zł`, a jedna kratka oznacza `5 zł`:

| Miesiąc | Wykres (każdy klocek █ to 5 zł) | Wydatki (zł) |
|---|---|---:|
| Styczeń | ███████ | 35 zł |
| Luty | ████ | 20 zł |
| Marzec | █████████ | 45 zł |
| Kwiecień | ██████ | 30 zł |
| Maj | ██████████ | 50 zł |

```scene
model: matematyka/uczciwa-os
title: Uczciwa i ucięta oś
caption: Kliknij słupek, żeby odczytać wartość na osi. Suwak przesuwa początek osi – patrz, co dzieje się z wysokościami słupków.
height: 450
params: { dane: wydatki, start: 0, porownaj: '4,1' }
controls:
  - { id: start, label: Oś zaczyna się od, type: slider, min: 0, max: 30, step: 5, value: 0, unit: zł }
steps:
  - title: Odczyt z osi
    text: 'Najwyższy słupek to **maj**. Przenosimy wzrok z jego wierzchołka poziomo na oś: **50 zł**.'
    focus: odczyt
    state: { start: 0, wybor: '4', porownaj: '4,1' }
  - title: Najniższy słupek
    text: 'Najmniej Wiktor wydał w **lutym** – 20 zł. Jedna kratka na osi to 5 zł.'
    focus: odczyt
    state: { start: 0, wybor: '1', porownaj: '4,1' }
  - title: Oś od zera – uczciwie
    text: 'Maj : luty to $50 : 20 = 2{,}5$. Słupek maja jest też dokładnie **2,5 raza** wyższy. Oś od zera mówi prawdę.'
    focus: porownanie
    state: { start: 0, wybor: '', porownaj: '4,1' }
  - title: Ucinamy oś
    text: 'Teraz oś zaczyna się od 15 zł. Słupek maja ma wysokość $50 - 15 = 35$, a lutego tylko $20 - 15 = 5$ – wygląda na **7 razy** wyższy!'
    focus: porownanie
    state: { start: 15, wybor: '', porownaj: '4,1' }
  - title: Oś od 30
    text: 'Od 30 zł słupek stycznia (35 zł) ma wysokość 5, a maja (50 zł) – 20. Wygląda na **4 razy** krótszy, choć naprawdę różnica jest mała. Luty i kwiecień w ogóle zniknęły!'
    focus: os
    state: { start: 30, wybor: '', porownaj: '4,0' }
  - title: Zawsze sprawdź początek osi
    text: 'Wróćmy do zera. Zanim porównasz słupki, sprawdź, od jakiej liczby zaczyna się oś. Przesuń suwak i porównaj.'
    state: { start: 0, wybor: '', porownaj: '4,1' }
parts:
  - id: os
    name: Oś pionowa
    text: 'Podziałka co 5 zł. Uczciwy diagram słupkowy zaczyna się od **0**; ucięta oś ma zygzak i inny pierwszy numer.'
  - id: slupek
    name: Słupki
    text: 'Każdy miesiąc ma słupek tej samej szerokości. Wysokość słupka odpowiada kwocie. Kliknij słupek, żeby odczytać wartość.'
  - id: odczyt
    name: Odczyt wartości
    text: 'Od wierzchołka słupka idziemy poziomo do osi – tam czytamy liczbę.'
  - id: porownanie
    name: Porównanie
    text: 'Ile razy więcej naprawdę, a ile razy wyższy słupek na rysunku. Przy osi od zera te liczby są równe.'
```

Spójrz, jak łatwo odczytać wnioski:
- Najwięcej Wiktor wydał w **maju** (`50 zł`), a najmniej w **lutym** (`20 zł`).
- W maju wydał o $50 - 20 = \mathbf{30\text{ zł}}$ więcej niż w lutym (dwa i pół razy tyle!).
- W ciągu pięciu miesięcy wydał łącznie $35 + 20 + 45 + 30 + 50 = \mathbf{180\text{ zł}}$.

```callout
kind: definicja
title: Diagram słupkowy
text: 'Na **diagramie słupkowym** każda kategoria ma swój słupek o jednakowej szerokości. **Wysokość (lub długość) słupka** odpowiada wartości liczbowej odczytywanej na osi z podziałką.'
```

```callout
kind: uwaga
title: Pułapka „uciętej osi”!
text: 'Zawsze sprawdź, od jakiej liczby zaczyna się oś liczbowa na diagramie! Jeśli oś zaczyna się od 30 zamiast od 0, słupek o wartości 35 wygląda jak cztery razy krótszy od słupka o wartości 50, choć w rzeczywistości wcale tak nie jest. Uczciwy diagram słupkowy **zaczyna się od zera**!'
```

## Piktogram – uwaga na legendę!

W szkolnej bibliotece ogłoszono konkurs czytelniczy klas czwartych. Pani bibliotekarka wywiesiła na drzwiach **piktogram**, na którym liczbę wypożyczonych w maju książek pokazują obrazki książek.

**Legenda:** `📘` = **4 książki**, a połówka ikony `◧` = **2 książki**.

| Klasa | Wypożyczone książki (piktogram) | Obliczenie | Liczba książek |
|---|---|---|---:|
| IVa | 📘 📘 📘 📘 📘 | $5 \cdot 4$ | **20** |
| IVb | 📘 📘 📘 ◧ | $3 \cdot 4 + 2$ | **14** |
| IVc | 📘 📘 📘 📘 📘 📘 | $6 \cdot 4$ | **24** |
| IVd | 📘 📘 📘 📘 ◧ | $4 \cdot 4 + 2$ | **18** |

Gdyby ktoś nie przeczytał legendy i policzył same obrazki, pomyślałby, że klasa IVa wypożyczyła tylko 5 książek! Tymczasem jedna ikona to **4 książki**, więc wynik to aż **20 książek**.

```callout
kind: definicja
title: Piktogram
text: '**Piktogram** to diagram obrazkowy, na którym liczby przedstawiamy za pomocą powtarzających się symboli (ikon). Obowiązkową częścią piktogramu jest **legenda**, która wyjaśnia, ile sztuk oznacza jeden symbol.'
```

## Wykres z linią ciągłą – śledzimy zmiany w czasie

A co wtedy, gdy coś zmienia się płynnie godzina po godzinie – na przykład **temperatura powietrza** podczas sobotniej wycieczki w góry? Wtedy punkty pomiarów łączymy **linią ciągłą**, bo temperatura zmienia się także pomiędzy pełnymi godzinami!

Oto pomiary temperatury, na podstawie których powstał wykres liniowy (na osi poziomej są godziny od `08:00` do `20:00`, a na osi pionowej temperatura w stopniach Celsjusza `°C`):

| Godzina | 08:00 | 10:00 | 12:00 | 14:00 | 16:00 | 18:00 | 20:00 |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Temperatura (°C) | 9°C | 13°C | 18°C | 21°C | 21°C | 16°C | 12°C |

Na wykresie z linią ciągłą sam kształt linii opowiada historię pogody:
- **Linia biegnie w górę** (od `08:00` do `14:00`) – robi się coraz cieplej. Najbardziej stromo rośnie między `10:00` a `12:00` (wzrost aż o **5°C** w dwie godziny!).
- **Linia biegnie poziomo** (od `14:00` do `16:00`) – temperatura utrzymuje się na stałym poziomie **21°C**.
- **Linia biegnie w dół** (od `16:00` do `20:00`) – nadchodzi wieczór i robi się chłodniej.
- Ponieważ linia jest ciągła, możemy też oszacować temperaturę **pomiędzy** pomiarami: na przykład o `11:00` (w połowie odcinka między `13°C` a `18°C`) było w przybliżeniu **15,5°C**.

```steps
title: Cztery kroki czytania każdego diagramu i wykresu
steps:
  - icon: 🔎
    title: 'Krok 1: Przeczytaj tytuł'
    text: 'Dowiedz się, co właściwie pokazuje wykres – czy są to książki, wydatki w złotych, czy temperatura w stopniach Celsjusza.'
  - icon: 🗝️
    title: 'Krok 2: Sprawdź osie, podziałkę i legendę'
    text: 'Na diagramie słupkowym i liniowym sprawdź, ile wynosi jedna działka i czy oś zaczyna się od 0. Na piktogramie obowiązkowo przeczytaj legendę!'
  - icon: 📍
    title: 'Krok 3: Odczytaj konkretne wartości'
    text: 'Przenieś wzrok od wierzchołka słupka (lub punktu na linii) prosto do osi liczbowej. W piktogramie pomnóż liczbę ikon przez wartość z legendy.'
  - icon: 💡
    title: 'Krok 4: Porównuj i wyciągaj wnioski'
    text: 'Szukaj największej i najmniejszej wartości, obliczaj różnice „o ile więcej?” albo sumy wszystkich kategorii.'
done: Umiem czytać wszystkie trzy rodzaje!
```

## Twoja kolej

```match
title: Dobierz najlepszy sposób przedstawienia danych
pairs:
  - { left: 'zmiany temperatury powietrza co godzinę przez cały dzień', right: 'wykres z linią ciągłą' }
  - { left: 'liczba punktów zdobytych przez pięć drużyn szkolnych', right: 'diagram słupkowy' }
  - { left: 'plakat na korytarz o liczbie zebranych nakrętek (1 nakrętka = 50 szt.)', right: 'piktogram z legendą' }
  - { left: 'dokładny cennik 12 rodzajów biletów z godzinami otwarcia', right: 'tabela' }
```

```order
title: Jak czytać piktogram?
task: Ułóż kroki odczytywania piktogramu w najlepszej kolejności.
items:
  - Przeczytaj tytuł piktogramu.
  - Sprawdź w legendzie, ile sztuk oznacza jeden symbol.
  - Policz pełne i częściowe symbole w wybranym wierszu.
  - Pomnóż liczbę symboli przez wartość z legendy i dodaj ewentualną połówkę.
```

```reveal
title: Zadanie 1 – konkurs czytelniczy (piktogram)
prompt: 'Spójrz na piktogram z biblioteki (1 ikona = 4 książki, pół ikony = 2 książki). O ile więcej książek wypożyczyła klasa IVc niż klasa IVb? Ile książek wypożyczyły łącznie wszystkie cztery klasy?'
hint: Odczytaj wartości dla IVc i IVb, odejmij je od siebie, a potem dodaj wyniki wszystkich czterech klas.
steps:
  - label: 'Krok 1 – Odczytujemy liczby książek dla klas IVc i IVb'
    text: 'Klasa IVc ma $6$ ikon ($6 \cdot 4 = 24$ książki), a klasa IVb ma $3$ całe ikony i połówkę ($3 \cdot 4 + 2 = 14$ książek).'
    eq: '24 - 14 = 10'
    note: 'Klasa IVc wypożyczyła o $10$ książek więcej niż IVb.'
    op: 'Dodajemy liczby książek ze wszystkich czterech klas'
    why: 'Z piktogramu mamy już wszystkie cztery wyniki (IVa: $20$, IVb: $14$, IVc: $24$, IVd: $18$), więc ich suma da łączny wynik konkursu.'
  - label: 'Krok 2 – Łączna liczba wypożyczonych książek'
    eq: '20 + 14 + 24 + 18 = 76'
result: 'Klasa IVc wypożyczyła o **$10$ książek** więcej niż klasa IVb. Łącznie wszystkie cztery klasy wypożyczyły **$76$ książek**.'
```

```reveal
title: Zadanie 2 – kieszonkowe Wiktora (diagram słupkowy)
prompt: 'Wróć do diagramu wydatków Wiktora. Co miesiąc Wiktor dostaje 50 zł kieszonkowego, a niewydane pieniądze wrzuca do skarbonki. Ile złotych udało mu się zaoszczędzić przez te pięć miesięcy (od stycznia do maja)?'
hint: Policz, ile kieszonkowego dostał łącznie w 5 miesięcy, i odejmij łączne wydatki (albo policz oszczędność w każdym miesiącu osobno!).
steps:
  - label: 'Krok 1 – Łączne kieszonkowe za $5$ miesięcy'
    eq: '5 \cdot 50\text{ zł} = 250\text{ zł}'
    op: 'Dodajemy wydatki Wiktora ze wszystkich pięciu miesięcy'
    why: 'Odczytujemy wysokości wszystkich słupków z diagramu, aby policzyć łączne wydatki.'
  - label: 'Krok 2 – Łączne wydatki (styczeń–maj)'
    eq: '35\text{ zł} + 20\text{ zł} + 45\text{ zł} + 30\text{ zł} + 50\text{ zł} = 180\text{ zł}'
    op: 'Odejmujemy łączne wydatki od całego kieszonkowego'
    why: 'Niewydana część kieszonkowego to właśnie pieniądze wrzucone do skarbonki.'
  - label: 'Krok 3 – Oszczędności w skarbonce'
    eq: '250\text{ zł} - 180\text{ zł} = 70\text{ zł}'
    note: 'Sprawdzenie miesiąc po miesiącu: $15 + 30 + 5 + 20 + 0 = 70\text{ zł}$.'
result: 'Przez pięć miesięcy do skarbonki Wiktora trafiło dokładnie **$70\text{ zł}$**.'
```

```reveal
title: Zadanie 3 – pogoda na wycieczce (wykres liniowy)
prompt: 'Spójrz na dane wykresu liniowego temperatury w górach. O ile stopni wzrosła temperatura od godziny 08:00 do 14:00? W którym dwugodzinnym przedziale temperatura spadła najszybciej?'
hint: Porównaj temperaturę o 08:00 i 14:00, a następnie sprawdź spadki między kolejnymi godzinami po południu.
steps:
  - label: 'Krok 1 – Wzrost temperatury od `08:00` ($9^\circ\text{C}$) do `14:00` ($21^\circ\text{C}$)'
    eq: '21^\circ\text{C} - 9^\circ\text{C} = 12^\circ\text{C}'
    op: 'Sprawdzamy spadek temperatury między `16:00` a `18:00`'
    why: 'Po godzinie `16:00` wykres opada – sprawdzimy, o ile stopni zrobiło się chłodniej w pierwszych dwóch godzinach.'
  - label: 'Krok 2 – Spadek od `16:00` ($21^\circ\text{C}$) do `18:00` ($16^\circ\text{C}$)'
    eq: '21^\circ\text{C} - 16^\circ\text{C} = 5^\circ\text{C}'
    op: 'Porównujemy ze spadkiem między `18:00` a `20:00`'
    why: 'Musimy obliczyć też drugi spadek po południu, żeby wskazać największą zmianę.'
  - label: 'Krok 3 – Spadek od `18:00` ($16^\circ\text{C}$) do `20:00` ($12^\circ\text{C}$)'
    eq: '16^\circ\text{C} - 12^\circ\text{C} = 4^\circ\text{C}'
result: 'Od `08:00` do `14:00` temperatura wzrosła o **$12^\circ\text{C}$**. Najszybciej ochładzało się między **16:00 a 18:00** (spadek o $5^\circ\text{C}$).'
```

## Sprawdź się

```quiz
title: Diagramy, piktogramy i wykresy liniowe
questions:
  - question: Na piktogramie jeden symbol jabłka oznacza 6 kg jabłek. Ile kilogramów oznaczają 3 całe jabłka i pół jabłka?
    options:
      - text: '21 kg'
        correct: true
      - text: '18 kg'
        feedback: 18 kg to 3 całe jabłka – dolicz jeszcze połówkę jabłka (3 kg)!
      - text: '3,5 kg'
        feedback: 'Nie zapominaj o legendzie: jedno jabłko to aż 6 kg!'
      - text: '24 kg'
    explanation: |
      Najpierw mnożymy $3$ całe jabłka przez $6\text{ kg}$, a potem dodajemy połówkę ($3\text{ kg}$):

      $$
      3 \cdot 6\text{ kg} + 3\text{ kg} = 18\text{ kg} + 3\text{ kg}
      $$

      $$
      18\text{ kg} + 3\text{ kg} = 21\text{ kg}
      $$
  - question: Na diagramie słupkowym jedna działka na osi pionowej oznacza 10 zł. Słupek wydatków w marcu sięga połowy piątej działki (czyli 4,5 działki). Ile wynosi wydatek?
    options:
      - text: '45 zł'
        correct: true
      - text: '40 zł'
        feedback: 4 pełne działki to 40 zł, a słupek sięga jeszcze o pół działki wyżej (+5 zł).
      - text: '50 zł'
      - text: '4,50 zł'
  - question: Co oznacza poziomy (płaski) odcinek na wykresie liniowym temperatury w czasie?
    options:
      - text: Temperatura w tym czasie nie zmieniała się.
        correct: true
      - text: Temperatura wynosiła dokładnie 0°C.
        feedback: Poziomy odcinek oznacza stałą wartość, ale może leżeć na przykład na wysokości 21°C!
      - text: Temperatura szybko rosła.
      - text: Zepsuł się termometr.
  - question: Dlaczego na diagramie słupkowym oś pionowa powinna zaczynać się od zera?
    options:
      - text: Żeby wysokości słupków uczciwie pokazywały, ile razy jedna liczba jest większa od drugiej.
        correct: true
      - text: Bo na diagramie nie wolno zapisywać liczb większych od 10.
      - text: Żeby słupki były zawsze jednakowej wysokości.
      - text: To nie ma żadnego znaczenia.
  - question: Które z tych zdań o diagramach i wykresach są prawdziwe?
    multiple: true
    options:
      - text: W piktogramie zawsze trzeba sprawdzić legendę przed policzeniem wyniku.
        correct: true
      - text: Wykres z linią ciągłą świetnie nadaje się do pokazywania zmian temperatury w czasie.
        correct: true
      - text: Na diagramie słupkowym wszystkie słupki powinny mieć taką samą szerokość.
        correct: true
      - text: Pół ikony na piktogramie zawsze oznacza liczbę 5.
        feedback: Pół ikony oznacza połowę wartości podanej w legendzie (np. dla 1 ikony = 4 szt. połówka to 2).
```

## Podsumowanie

- **Diagram słupkowy** pokazuje wielkości za pomocą wysokości (lub długości) słupków o równej szerokości – zawsze sprawdzaj podziałkę i upewnij się, że oś zaczyna się od `0`.
- **Piktogram** przedstawia liczby za pomocą obrazków – kluczowa jest **legenda**, która mówi, ile sztuk oznacza jeden symbol (a ile jego połowa).
- **Wykres z linią ciągłą** pokazuje, jak dana wielkość zmienia się w czasie: linia w górę oznacza wzrost, linia pozioma – brak zmiany, a linia w dół – spadek.
- Diagramy pozwalają szybko porównywać ceny, wydatki i wyniki, ale zawsze wymagają uważnego odczytania tytułu, osi i jednostek.
