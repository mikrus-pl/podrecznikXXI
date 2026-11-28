---
title: "Tabela: porządek w wynikach"
requirements: ["1.3"]
minutes: 45
status: szkic
goals:
  - 'zbudujesz przejrzystą tabelę pomiarów z poprawnymi nagłówkami i jednostkami,'
  - 'uporządkujesz wyniki rosnąco według zmiennej niezależnej,'
  - 'zaplanujesz w tabeli kolumny na powtórzenia pomiarów oraz ich średnią,'
  - 'znajdziesz i poprawisz typowe błędy w tabelach pomiarowych.'
keywords: [tabela wyników, nagłówek, jednostka, zmienna niezależna, seria pomiarów, średnia]
---

## Kartka zapisana „w biegu”

Wyobraź sobie taką scenę: Kuba badał w kuchni stygnięcie herbaty w dwóch kubkach – otwartym i przykrytym spodkiem. Gorąca woda stygła, stoper tykał, a Kuba zapisywał wyniki na pierwszej wolnej kartce:

> „na początku oba 88 stopni, po ośmiu min otwarty 72, wcześniej po 4 min było 79, na końcu po 16 – 61 st., a po dwunastu chyba 66. Przykryty: 83 po czterech, potem 78, na końcu 70, a w 12. minucie 74.”

Następnego dnia na lekcji trzeba odpowiedzieć na proste pytanie: **w której chwili różnica temperatur między kubkami była największa i czy w otwartym kubku herbata stygnie coraz wolniej?** Nawet sam Kuba musi trzy razy przeczytać własny akapit, żeby dopasować, która liczba należy do której minuty.

Notatki „w biegu” mylą, bo mieszają ze sobą liczby, opisy i kolejność czasu. Dlatego w fizyce wyniki doświadczeń porządkujemy w **tabeli pomiarów**. Jedno spojrzenie na dobrą tabelę wystarcza, żeby zobaczyć wzór ukryty w liczbach.

## Te same dane – zupełnie inny obraz

Zobacz, jak te same pomiary Kuby wyglądają po ułożeniu w tabeli:

| czas $t$ [min] | temperatura w kubku otwartym $T_A$ [°C] | temperatura w kubku przykrytym $T_B$ [°C] |
|---|---|---|
| 0 | 88 | 88 |
| 4 | 79 | 83 |
| 8 | 72 | 78 |
| 12 | 66 | 74 |
| 16 | 61 | 70 |

Od razu widać wszystko, co było ukryte w chaosie!

- W **wierszach** (poziomych paskach) stoją wyniki zmierzone w tej samej chwili – łatwo porównać kubek otwarty i przykryty.
- W **kolumnach** (pionowych słupkach) widać, jak zmienia się jedna wielkość w miarę upływu czasu.
- Już bez długiego szukania widać, że w pierwszych 4 minutach otwarta herbata ostygła o 9 °C (z 88 °C do 79 °C), a między 12. a 16. minutą – tylko o 5 °C (z 66 °C do 61 °C). Różnica między kubkami rośnie w każdym kolejnym wierszu aż do 9 °C po 16 minutach.

```callout
kind: definicja
title: Co to jest tabela pomiarów?
text: 'Tabela pomiarów to uporządkowany zestaw wierszy i kolumn, w którym każda kolumna (lub wiersz) opisuje jedną wielkość fizyczną, a w kratkach wpisuje się same wartości liczbowe. Dzięki niej wyniki są czytelne dla każdej osoby i gotowe do narysowania wykresu.'
```

## Pięć zasad porządnej tabeli

Dobrą tabelę można zbudować raz-dwa, jeśli trzymasz się pięciu prostych reguł.

```steps
title: Jak zbudować dobrą tabelę pomiarów?
steps:
  - icon: 🏷️
    title: 1. Wielkość i jednostka trafiają do nagłówka
    text: 'W nagłówku kolumny (albo wiersza) wpisz **nazwę wielkości fizycznej**, jej symbol oraz **jednostkę** w nawiasie kwadratowym, np. `czas t [min]` lub `długość l [cm]`. Dzięki temu w kratkach stoją same liczby – bez powtarzania „min”, „cm” albo „°C” przy każdej liczbie.'
  - icon: 🎯
    title: 2. Najpierw zmienna niezależna
    text: 'W pierwszej kolumnie (albo w pierwszym wierszu tabeli poziomej) zawsze umieszczaj **zmienną niezależną** – czyli to, co celowo ustawiasz albo z góry wybierasz (np. czas kolejnych odczytów albo długość nici wahadła). Obok wpisuj **zmienną zależną**, czyli to, co mierzysz.'
  - icon: ⬆️
    title: 3. Kolejność rosnąca
    text: 'Wartości zmiennej niezależnej ustawiaj od najmniejszej do największej (np. 0, 4, 8, 12, 16 albo 25, 50, 75, 100). Nawet jeśli w trakcie doświadczenia robisz pomiary w innej kolejności, w czystopisowej tabeli warto je uporządkować rosnąco.'
  - icon: 🔁
    title: 4. Osobne kolumny na powtórzenia i średnią
    text: 'Gdy mierzysz tę samą wielkość kilka razy, nie wciskaj trzech wyników do jednej kratki! Zrób osobne kolumny na kolejne próby (`próba 1`, `próba 2`, `próba 3`), a tuż obok kolumnę na **średnią**.'
  - icon: 🎯
    title: 5. Jednakowa dokładność w całej kolumnie
    text: 'Jeśli stoper pokazuje dziesiąte części sekundy, zapisuj wszystkie wyniki w tej kolumnie z jedną cyfrą po przecinku – na przykład `10,0`, a nie samo `10`. To sygnał, że wynik zmierzono z dokładnością do 0,1 s.'
done: Znam pięć zasad
```

```callout
kind: wskazowka
title: Narysuj pustą tabelę przed pomiarem!
text: 'Nie czekaj z tabelą do końca doświadczenia. Gdy narysujesz pustą tabelę z nagłówkami **zanim** włączysz stoper lub nalejesz gorącą wodę, wpisujesz liczby od razu na właściwe miejsce. Nie zgubisz żadnego pomiaru i od razu zauważysz brakującą próbkę.'
```

## Tabela z serią pomiarów – powrót do wahadła

W poprzednim rozdziale klasa badała, jak okres wahadła $T$ zależy od długości nici $l$. Ponieważ każdy pomiar stoperem jest trochę niedokładny, dla każdej długości zespół mierzył czas **10 pełnych wahnięć** aż **trzy razy**, liczył średnią i dopiero ją dzielił przez 10.

Zobacz, jak czytelnie wygląda taka tabela z kolumnami na powtórzenia, średnią i wyliczony okres:

| długość $l$ [cm] | czas 10 wahnięć – próba 1 [s] | próba 2 [s] | próba 3 [s] | średni czas 10 wahnięć [s] | okres $T$ [s] |
|---|---|---|---|---|---|
| 25 | 10,1 | 9,9 | 10,0 | 10,0 | 1,00 |
| 50 | 14,3 | 14,1 | 14,2 | 14,2 | 1,42 |
| 75 | 17,5 | 17,3 | 17,4 | 17,4 | 1,74 |
| 100 | 20,2 | 20,0 | 20,1 | 20,1 | 2,01 |

Sprawdźmy jeden wiersz, na przykład dla długości 50 cm:

$$\text{średni czas 10 wahnięć} = \frac{14{,}3\ \text{s} + 14{,}1\ \text{s} + 14{,}2\ \text{s}}{3} = \frac{42{,}6\ \text{s}}{3} = 14{,}2\ \text{s}$$

$$T = \frac{14{,}2\ \text{s}}{10} = 1{,}42\ \text{s}$$

```callout
kind: uwaga
title: Jedna kolumna – jedna jednostka!
text: 'Nigdy nie mieszaj różnych jednostek w tej samej kolumnie. Jeśli w kolumnie długości wpiszesz najpierw `25 cm`, potem `50 cm`, a na końcu `1 m`, to w samych liczbach pojawi się `25, 50, 1` i łatwo o pomyłkę w obliczeniach albo na wykresie. Zawsze zamień wszystko na jedną jednostkę (np. `1 m = 100 cm`) i wpisz `[cm]` w nagłówku.'
```

## Najczęstsze błędy w tabelach

Sprawdź się w roli detektywa danych. Tymek badał, jak czas spadania papierowej foremki na babeczki zależy od wysokości puszczenia. Zrobił taką tabelę:

| próby | wysokość | czas |
|---|---|---|
| raz | 1,5 m | 1,2 s |
| dwa | 50 cm | 0,5 s |
| trzy | 100 cm | 0,85 s |

Na pierwszy rzut oka wygląda jak tabela, ale kryje w sobie kilka poważnych błędów. Spróbuj je wszystkie wyłapać, zanim otworzysz podpowiedź.

```reveal
title: Zadanie 1 – popraw tabelę Tymka
prompt: 'Znajdź wszystkie błędy w tabeli Tymka powyżej i zaproponuj jej poprawną wersję. Jakie kolumny warto jeszcze dodać, żeby pomiary były rzetelniejsze?'
hint: 'Sprawdź: (1) czy w nagłówkach są jednostki, (2) czy w kolumnie wysokości wszędzie jest ta sama jednostka, (3) czy wysokości rosną po kolei, (4) czy w komórkach powtarzają się jednostki oraz czy dokładność zapisu jest jednakowa.'
answer: |
  W tabeli Tymka jest **pięć błędów**:
  1. Brak jednostek w nagłówkach (`wysokość` i `czas`).
  2. Jednostki są powtarzane w każdej kratce (`m`, `cm`, `s`).
  3. Pomieszane jednostki w jednej kolumnie: `1,5 m` obok `50 cm` i `100 cm`.
  4. Brak kolejności rosnącej wysokości (najpierw 150 cm, potem 50 cm, potem 100 cm).
  5. Różna dokładność zapisu czasu (`0,5` obok `0,85`) i tylko jeden pomiar dla każdej wysokości.

  Poprawna tabela (z dodatkowymi kolumnami na 3 powtórzenia i średnią) powinna mieć nagłówki: `wysokość h [cm]` (z wierszami `50`, `100`, `150`), `czas t₁ [s]`, `czas t₂ [s]`, `czas t₃ [s]`, `średni czas t [s]`, a w komórkach same liczby z taką samą liczbą miejsc po przecinku.
```

```reveal
title: Zadanie 2 – zaprojektuj pustą tabelę
prompt: 'Zosia chce zbadać, jak daleko potoczy się szklana kulka po podłodze, gdy puści ją z pochylni o wysokości 5 cm, 10 cm, 15 cm i 20 cm. Dla każdej wysokości planuje wykonać 3 próby. Wypisz w odpowiedniej kolejności nagłówki kolumn jej tabeli wraz z jednostkami.'
hint: 'Zastanów się, co jest zmienną niezależną (idzie do pierwszej kolumny), co Zosia mierzy trzy razy, a co policzy na końcu.'
answer: 'Poprawne nagłówki kolumn (od lewej do prawej): `wysokość startu h [cm]` | `droga – próba 1 [cm]` | `droga – próba 2 [cm]` | `droga – próba 3 [cm]` | `średnia droga s [cm]`. W pierwszej kolumnie Zosia wpisuje rosnąco: `5`, `10`, `15`, `20`.'
```

```match
title: Połącz błąd w tabeli ze sposobem naprawy
pairs:
  - { left: 'w każdej kratce napisano „°C”', right: 'przenieś jednostkę [°C] raz do nagłówka' }
  - { left: 'pomieszane „1 m” i „40 cm” w kolumnie', right: 'zamień wszystkie wartości na centymetry i wpisz [cm] w nagłówku' }
  - { left: 'czasy zapisane w kolejności: 12, 4, 8, 0', right: 'uporządkuj wiersze rosnąco: 0, 4, 8, 12' }
  - { left: 'trzy wyniki powtórzeń wciśnięte w jedną kratkę', right: 'dodaj osobne kolumny na każdą próbę i kolumnę na średnią' }
  - { left: 'zmienna mierzona w pierwszej kolumnie zamiast ustawianej', right: 'przenieś zmienną niezależną na sam początek tabeli' }
```

## Ćwiczenie w domu: pięć minut z tabelą

Zmierz linijką lub miarką długość i szerokość 4 prostokątnych przedmiotów na biurku (np. zeszytu, książki, telefonu, gumki do mazania), a następnie uporządkuj je w tabeli **rosnąco według długości**. Pamiętaj o jednostce `[cm]` lub `[mm]` wyłącznie w nagłówkach oraz o jednakowej dokładności zapisu (np. z dokładnością do 0,1 cm).

## Sprawdź się

```quiz
title: Sprawdź się – tabela pomiarów
questions:
  - question: Który nagłówek kolumny z pomiarami temperatury jest zapisany poprawnie?
    options:
      - text: 'temperatura T [°C]'
        correct: true
      - text: 'temperatura'
        feedback: Brakuje jednostki – nie wiadomo, czy chodzi o stopnie Celsjusza, czy inną skalę.
      - text: '[°C]'
        feedback: Brakuje nazwy wielkości fizycznej.
      - text: 'temperatura 88 °C'
        feedback: W nagłówku wpisujemy tylko nazwę (symbol) i jednostkę, bez konkretnego wyniku.
  - question: Co zwykle trafia do pierwszej kolumny (lub pierwszego wiersza) tabeli pomiarowej?
    options:
      - text: 'zmienna niezależna, ułożona w kolejności rosnącej'
        correct: true
      - text: 'zmienna zależna, ułożona losowo'
        feedback: Pierwsze miejsce rezerwujemy na to, co celowo zmieniamy lub z góry ustalamy.
      - text: 'średnia ze wszystkich pomiarów'
        feedback: Średnią wpisujemy na końcu, obok kolumn z powtórzeniami.
  - question: Dlaczego nie wpisujemy jednostki w każdej pojedynczej kratce tabeli?
    options:
      - text: 'bo jednostka w nagłówku dotyczy całej kolumny, a same liczby w kratkach łatwiej porównywać'
        correct: true
      - text: 'bo jednostki w fizyce są niepotrzebne'
        feedback: Jednostki są obowiązkowe, ale wystarczy zapisać je raz – w nagłówku.
      - text: 'bo kratki w zeszycie są za wąskie na liczby'
  - question: 'Zespół mierzył czas staczania się kulki dla długości 40 cm trzy razy i uzyskał: 1,5 s; 1,7 s; 1,6 s. Jaka liczba trafi do kolumny „średni czas t [s]”?'
    options:
      - text: '1,6'
        correct: true
      - text: '1,6 s'
        feedback: Liczba jest dobra, ale jednostka [s] znajduje się już w nagłówku kolumny!
      - text: '4,8'
        feedback: To suma trzech pomiarów – trzeba ją jeszcze podzielić przez 3.
    explanation: '$(1{,}5 + 1{,}7 + 1{,}6) : 3 = 4{,}8 : 3 = 1{,}6$. Jednostkę [s] zapisujemy w nagłówku.'
  - question: Kiedy najlepiej narysować pustą tabelę z nagłówkami?
    options:
      - text: 'jeszcze przed rozpoczęciem pomiarów'
        correct: true
      - text: 'dopiero po napisaniu wniosku'
        feedback: Tabela jest potrzebna wcześniej – wniosek wyciągamy właśnie z uporządkowanych wyników.
      - text: 'tylko wtedy, gdy wyniki wyjdą równe'
```

## Podsumowanie

- **Tabela pomiarów** zamienia chaotyczne notatki w przejrzysty układ wierszy i kolumn, z którego łatwo odczytać reguły i narysować wykres.
- **Nazwę wielkości i jednostkę** wpisujemy raz – w nagłówku (np. `czas t [min]`). W kratkach zapisujemy same liczby.
- W pierwszej kolumnie (lub pierwszym wierszu) umieszczamy **zmienną niezależną** w kolejności **rosnącej**.
- W jednej kolumnie zawsze używamy **jednej jednostki** i takiej samej **dokładności zapisu**.
- Przy serii pomiarów dodajemy osobne kolumny na powtórzenia oraz kolumnę na **średnią**.
