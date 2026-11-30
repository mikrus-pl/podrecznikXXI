---
title: Mnożenie przez liczbę dwucyfrową
requirements: ["kl4-6.1.10"]
minutes: 90
status: szkic
goals:
  - rozłożysz iloczyn dwóch liczb dwucyfrowych na cztery części w modelu prostokąta,
  - wykonasz mnożenie pisemne przez liczbę dwucyfrową i wyjaśnisz przesunięcie drugiego wiersza,
  - pomnożysz pisemnie liczby z zerami na końcu i w środku oraz sprawdzisz wynik szacowaniem.
keywords: [mnożenie przez liczbę dwucyfrową, model prostokąta, iloczyn częściowy, przesunięcie, mnożenie pisemne, szacowanie]
---

## Widownia w hali sportowej

Wiktor i Jagoda rozstawiają krzesła na szkolny turniej siatkówki. W hali ma stanąć **23 rzędy**, a w każdym rzędzie po **14 krzeseł**. Ile krzeseł trzeba przynieść z magazynu?

Zanim poznamy słupek dla liczb dwucyfrowych, zobaczmy **dlaczego** mnożenie $23 \cdot 14$ działa tak, a nie inaczej.

## Rozgrzewka: mnożenie przez pełną dziesiątkę

Z pełną dziesiątką poradzisz sobie w sekundę, bo $20 = 2 \cdot 10$, a $30 = 3 \cdot 10$. Na przykład $23 \cdot 10 = 230$, a przy większych dziesiątkach mnożymy najpierw przez cyfrę dziesiątek, a potem przez $10$:

```derivation
title: 'Przykłady – Mnożenie przez pełną dziesiątkę (23 · 20 oraz 48 · 30)'
intro: 'Rozbijamy pełną dziesiątkę na iloczyn z liczbą $10$, żeby najpierw pomnożyć przez jednocyfrową liczbę.'
steps:
  - label: 'Przykład 1 – Obliczamy 23 · 20'
    eq: '23 \cdot 20 = (23 \cdot 2) \cdot 10'
    op: 'Wykonujemy mnożenie w nawiasie ($23 \cdot 2$)'
    why: 'Podwojenie liczby $23$ łatwo policzyć w pamięci: to $46$.'
  - eq: '23 \cdot 20 = 46 \cdot 10'
    op: 'Mnożymy przez $10$'
    why: 'Dopisujemy zero na końcu liczby $46$.'
  - eq: '23 \cdot 20 = 460'
    op: 'Tak samo policzmy $48 \cdot 30$'
    why: 'Zastępujemy $30$ iloczynem $3 \cdot 10$.'
  - label: 'Przykład 2 – Obliczamy 48 · 30'
    eq: '48 \cdot 30 = (48 \cdot 3) \cdot 10'
    op: 'Obliczamy $48 \cdot 3$'
    why: 'Liczymy w pamięci: $40 \cdot 3 = 120$ oraz $8 \cdot 3 = 24$, razem $144$.'
  - eq: '48 \cdot 30 = 144 \cdot 10'
    op: 'Mnożymy przez $10$'
    why: 'Dopisujemy jedno zero na końcu liczby $144$.'
  - eq: '48 \cdot 30 = 1440'
result: 'Otrzymujemy $23 \cdot 20 = \mathbf{460}$ oraz $48 \cdot 30 = \mathbf{1440}$.'
```

Ta umiejętność to klucz do mnożenia przez dowolną liczbę dwucyfrową!

## Prostokąt o czterech pokojach

Wróćmy do $23 \cdot 14$. Wyobraź sobie salę jako prostokąt o wymiarach $23 \times 14$. Rozbijmy **oba** boki na dziesiątki i jedności: $23 = 20 + 3$ oraz $14 = 10 + 4$. Prostokąt dzieli się na **cztery mniejsze pokoje**:

```scene
model: matematyka/prostokat-mnozenia
title: Cztery pokoje i słupek
caption: Każda kratka to jedno krzesło. Suwak „Etap” tnie salę na pokoje i dopisuje kolejne wiersze słupka – te same kolory to te same liczby.
height: 460
params: { tryb: pokoje, dzialanie: '23*14' }
controls:
  - { id: etap, label: Etap, type: slider, min: 0, max: 4, value: 0 }
  - { id: pulapka, label: Pokaż częsty błąd, type: toggle }
steps:
  - title: Cała sala
    text: '**14 rzędów po 23** krzesła – prostokąt z $23 \cdot 14$ kratek. Liczyć po jednej? Za długo!'
    state: { etap: 0, pulapka: false }
  - title: Cięcie krzyżowe
    text: 'Tniemy oba boki: $23 = 20 + 3$ oraz $14 = 10 + 4$. Powstają **cztery pokoje**.'
    state: { etap: 1, pulapka: false }
  - title: Dolny pasek – 4 rzędy
    text: '$4 \cdot 20 = 80$ i $4 \cdot 3 = 12$, razem $92$. To **pierwszy wiersz** słupka: $23 \cdot 4 = 92$.'
    state: { etap: 2, pulapka: false }
  - title: Górny pasek – 10 rzędów
    text: '$10 \cdot 20 = 200$ i $10 \cdot 3 = 30$, razem $230$. To **drugi wiersz**: $23 \cdot 10 = 230$.'
    state: { etap: 3, pulapka: false }
  - title: Cała sala
    text: 'Dodajemy oba paski: $92 + 230 = 322$, czyli $200 + 30 + 80 + 12 = 322$ krzesła.'
    state: { etap: 4, pulapka: false }
  - title: Gdzie zniknęły krzesła?
    text: 'Rachunek $20 \cdot 10 + 3 \cdot 4 = 212$ liczy tylko dwa pokoje. Pokoje $30$ i $80$ zostały pominięte!'
    state: { etap: 4, pulapka: true }
    focus: pokoj
parts:
  - id: pokoj
    name: Pokoje
    text: 'Każda część pierwszej liczby razy każda część drugiej. Przy dwóch liczbach dwucyfrowych są **cztery** pokoje.'
  - id: ciecie
    name: Linie cięcia
    text: 'Dzielą boki na dziesiątki i jedności: $23 = 20 + 3$, $14 = 10 + 4$.'
  - id: slupek
    name: Słupek
    text: 'Pierwszy wiersz to dolny pasek ($23 \cdot 4$), drugi – górny pasek ($23 \cdot 10$). Zero na końcu drugiego wiersza jest szare, bo można go nie pisać.'
  - id: iloczyn
    name: Rachunek
    text: 'Co liczymy w tym etapie.'
```

| | 20 krzeseł | 3 krzesła | Razem w pasku |
|---|:---:|:---:|:---:|
| **10 rzędów** | $10 \cdot 20 = 200$ | $10 \cdot 3 = 30$ | $10 \cdot 23 = 230$ |
| **4 rzędy** | $4 \cdot 20 = 80$ | $4 \cdot 3 = 12$ | $4 \cdot 23 = 92$ |

```steps
title: Liczymy krzesła w czterech pokojach
steps:
  - icon: 🏟️
    text: 'Podzieliliśmy liczbę $23$ na $20 + 3$, a liczbę $14$ na $10 + 4$. Powstały cztery łatwe prostokąty!'
  - text: 'Górny pasek (10 rzędów): $10 \cdot 20 = 200$ oraz $10 \cdot 3 = 30$. Razem **$230$** krzeseł.'
  - text: 'Dolny pasek (4 rzędy): $4 \cdot 20 = 80$ oraz $4 \cdot 3 = 12$. Razem **$92$** krzesła.'
  - title: Suma wszystkich czterech pokoi
    text: 'Dodajemy oba paski: $230 + 92 = \mathbf{322}$ krzesła (to suma wszystkich czterech pokoi: $200$, $30$, $80$ i $12$)!'
done: Widzę wszystkie cztery pokoje!
```

```callout
kind: uwaga
title: Najważniejsza przestroga!
text: 'Czasem ktoś liczy $23 \cdot 14$ jako $20 \cdot 10 + 3 \cdot 4$, otrzymując $200 + 12 = 212$. Spójrz na tabelę wyżej – w takim rachunku **zniknęły dwa pokoje** ($30$ i $80$)! Prostokąt wyraźnie pokazuje, że zawsze mnożymy każdą część pierwszej liczby przez każdą część drugiej.'
```

## Od prostokąta do mnożenia w słupku

Spójrz jeszcze raz na prawą kolumnę naszej tabeli:
- dolny pasek to $23 \cdot 4 = 92$,
- górny pasek to $23 \cdot 10 = 230$.

Dokładnie te dwa wyniki – nazywane **iloczynami częściowymi** – pojawiają się w mnożeniu pisemnym w słupku! Zobaczmy to na większym przykładzie: $146 \cdot 23$.

Najpierw **oszacujmy** wynik: $146 \approx 150$, a $23 \approx 20$, więc wynik powinien leżeć blisko $150 \cdot 20 = 3000$.

```scene
model: matematyka/prostokat-mnozenia
title: Dwa paski = dwa wiersze słupka
caption: 'Duże liczby rysujemy schematycznie (nie w skali). Dolny pasek to mnożenie przez jedności, górny – przez dziesiątki.'
height: 460
params: { tryb: pokoje }
controls:
  - id: dzialanie
    label: Działanie
    type: choice
    options: [{ value: '146*23', label: '146 · 23' }, { value: '205*34', label: '205 · 34' }, { value: '23*14', label: '23 · 14' }]
  - { id: etap, label: Etap, type: slider, min: 0, max: 4, value: 0 }
steps:
  - title: Rozkładamy oba czynniki
    text: '$146 = 100 + 40 + 6$ oraz $23 = 20 + 3$. Prostokąt dzieli się na dwa paski po trzy pokoje.'
    state: { dzialanie: '146*23', etap: 1 }
  - title: Pierwszy wiersz
    text: 'Dolny pasek to $3 \cdot 146$: dodajemy $300 + 120 + 18 = 438$. W słupku: $146 \cdot 3 = 438$.'
    state: { dzialanie: '146*23', etap: 2 }
  - title: Drugi wiersz – dziesiątki
    text: 'Górny pasek to $20 \cdot 146 = 2920$. W słupku liczymy $146 \cdot 2 = 292$, ale to **dziesiątki** – dlatego wiersz jest przesunięty w lewo.'
    state: { dzialanie: '146*23', etap: 3 }
  - title: Suma pasków
    text: '$438 + 2920 = 3358$. Szacowaliśmy około $3000$ – zgadza się.'
    state: { dzialanie: '146*23', etap: 4 }
  - title: Zero w środku
    text: 'W $205 \cdot 34$ pokoje dziesiątek mają $0$. Wiersze słupka: $205 \cdot 4 = 820$ i $205 \cdot 30 = 6150$, razem $6970$.'
    state: { dzialanie: '205*34', etap: 4 }
parts:
  - id: pokoj
    name: Pokoje
    text: 'Każda część pierwszego czynnika razy każda część drugiego. Rysunek nie zachowuje proporcji.'
  - id: slupek
    name: Słupek
    text: 'Pierwszy wiersz – mnożenie przez cyfrę jedności, drugi – przez cyfrę dziesiątek (czyli przez pełne dziesiątki).'
  - id: iloczyn
    name: Rachunek
    text: 'Jaki pasek liczymy w tym etapie i ile wynosi.'
```

```steps
title: Mnożenie pisemne 146 · 23 krok po kroku
steps:
  - icon: ✍️
    text: 'Zapisz $146$ na górze, a $23$ równo pod spodem (jedności pod jednościami, dziesiątki pod dziesiątkami).'
  - text: '**Pierwszy wiersz** – mnożymy $146$ przez cyfrę jedności (**3**): $146 \cdot 3 = \mathbf{438}$. Zapisujemy 438 od kolumny jedności.'
  - icon: ⬅️
    text: '**Drugi wiersz** – teraz mnożymy $146$ przez **2 dziesiątki**, czyli przez **20**! Liczymy $146 \cdot 2 = 292$, ale to są **dziesiątki**, czyli **$2920$**.'
  - text: 'Dlatego drugi wiersz **przesuwamy o jedno miejsce w lewo** (możesz wpisać pomocnicze $0$ w kolumnie jedności albo zostawić ją pustą).'
  - title: Dodajemy oba wiersze!
    text: 'Dodajemy pisemnie: $438 + 2920 = \mathbf{3358}$. Nasze szacowanie dawało około $3000$ – wynik ma pełny sens!'
done: Rozumiem przesunięcie!
```

Tak wygląda gotowy słupek w tabeli kolumn:

| | tysiące | setki | dziesiątki | jedności | skąd ten wiersz? |
|---|:---:|:---:|:---:|:---:|---|
| | | 1 | 4 | 6 | pierwszy czynnik |
| | | | $\cdot\; 2$ | 3 | drugi czynnik |
| wiersz 1 | | 4 | 3 | 8 | $146 \cdot 3$ |
| wiersz 2 | 2 | 9 | 2 | *(0)* | $146 \cdot 20$ (przesunięte w lewo!) |
| **wynik** | **3** | **3** | **5** | **8** | suma: **3358** |

```callout
kind: zapamietaj
title: Dlaczego przesuwamy drugi wiersz o jedno miejsce w lewo?
text: 'Bo druga cyfra od prawej w liczbie dwucyfrowej to **dziesiątki**, a nie jedności! W działaniu $146 \cdot 23$ nie mnożymy przez $2$, tylko przez $20$ – dlatego wynik $292$ oznacza $292$ dziesiątki, czyli $2920$.'
```

## Zera na końcu i zero w środku

W mnożeniu dużych liczb często pojawiają się zera. Zobacz, jak zrobić to czysto i bez pomyłek.

```derivation
title: 'Dwa ważne przypadki z zerami (340 · 250 oraz 205 · 34)'
intro: 'Zobacz krok po kroku, jak poradzić sobie z zerami na końcu i z zerem ukrytym w środku liczby.'
steps:
  - label: 'Przypadek 1 – Zera na końcu (340 · 250): pierwszy wiersz słupka'
    text: 'Odkładamy dwa końcowe zera na bok i mnożymy w słupku samo $34 \cdot 25$. Najpierw przez jedności ($5$):'
    eq: '34 \cdot 5 = 170'
    op: 'Obliczamy drugi wiersz słupka (mnożymy $34$ przez $20$)'
    why: 'Cyfra $2$ w liczbie $25$ oznacza dwie dziesiątki, więc drugi wiersz przesuwamy w lewo.'
  - eq: '34 \cdot 20 = 680'
    op: 'Dodajemy oba wiersze słupka'
    why: 'Otrzymujemy dokładny wynik mnożenia $34 \cdot 25$.'
  - eq: '170 + 680 = 850'
    op: 'Dopisujemy oba odłożone na początku zera'
    why: 'W czynnikach $340$ i $250$ były dwa końcowe zera – teraz wracają na koniec wyniku.'
  - eq: '340 \cdot 250 = 85\ 000'
    op: 'Przechodzimy do przypadku 2 – zero w środku czynnika ($205 \cdot 34$)'
    why: 'Zera ze środka liczby nie odkładamy na bok – mnożymy w słupku normalnie, pilnując rzędów.'
  - label: 'Przypadek 2 – Zero w środku (205 · 34): pierwszy wiersz słupka'
    eq: '205 \cdot 4 = 820'
    op: 'Obliczamy drugi wiersz słupka (mnożymy $205$ przez $30$)'
    why: 'Mnożymy przez $3$ dziesiątki, pamiętając o przesunięciu wyniku o jedno miejsce w lewo.'
  - eq: '205 \cdot 30 = 6150'
    op: 'Dodajemy oba wiersze'
    why: 'Suma obu iloczynów częściowych daje wynik całego działania.'
  - eq: '820 + 6150 = 6970'
    note: 'Szacowanie: $200 \cdot 34 = 6800$ – wynik $6970$ ma pełny sens!'
result: 'Otrzymujemy $340 \cdot 250 = \mathbf{85\ 000}$ oraz $205 \cdot 34 = \mathbf{6970}$.'
```

```callout
kind: wskazowka
title: Zamień kolejność czynników, gdy tak jest wygodniej!
text: 'Chcesz policzyć $24 \cdot 357$? Ponieważ mnożenie jest przemienne, zapisz w słupku $357 \cdot 24$ (liczbę o większej liczbie cyfr na górze) – wtedy w słupku będziesz dodawać tylko **dwa** wiersze zamiast trzech!'
```

## Twoja kolej

```match
title: Połącz iloczyn z jego rozkładem lub oszacowaniem
pairs:
  - { left: '$23 \cdot 14$', right: '$23 \cdot 10 + 23 \cdot 4$' }
  - { left: '$198 \cdot 31$', right: 'około 6000' }
  - { left: '$340 \cdot 20$', right: '6800' }
  - { left: '$205 \cdot 34$', right: '$205 \cdot 30 + 205 \cdot 4$' }
```

```reveal
title: Zadanie 1 – model prostokąta
prompt: 'Oblicz $32 \cdot 16$, rozpisując prostokąt na cztery pokoje ($30 + 2$ oraz $10 + 6$).'
hint: 'Policz cztery małe iloczyny: $30 \cdot 10$, $2 \cdot 10$, $30 \cdot 6$ i $2 \cdot 6$, a potem je dodaj.'
steps:
  - label: 'Krok 1 – Górny pasek (dwa pokoje razy 10)'
    eq: '30 \cdot 10 = 300 \qquad \text{oraz} \qquad 2 \cdot 10 = 20'
    op: 'Obliczamy dolny pasek (dwa pokoje razy $6$)'
    why: 'Każdą część liczby $32$ ($30$ i $2$) mnożymy także przez jedności drugiego czynnika, czyli przez $6$.'
  - label: 'Krok 2 – Dolny pasek (dwa pokoje razy 6)'
    eq: '30 \cdot 6 = 180 \qquad \text{oraz} \qquad 2 \cdot 6 = 12'
    op: 'Dodajemy pola wszystkich czterech pokoi'
    why: 'Suma czterech małych prostokątów daje całe pole prostokąta $32 \times 16$.'
  - label: 'Krok 3 – Suma wszystkich pokoi'
    eq: '300 + 20 + 180 + 12 = 512'
result: 'Iloczyn wynosi $32 \cdot 16 = \mathbf{512}$.'
```

```reveal
title: Zadanie 2 – mnożenie pisemne w słupku
prompt: 'Najpierw oszacuj, a potem policz pisemnie: $218 \cdot 34$.'
hint: 'Oszacuj $200 \cdot 35 = 7000$. W słupku policz $218 \cdot 4$ oraz $218 \cdot 30$ (pamiętaj o przesunięciu w lewo!).'
steps:
  - label: 'Krok 1 – Szybkie oszacowanie'
    text: 'Zaokrąglamy czynniki do wygodnych liczb: $218 \approx 200$ oraz $34 \approx 35$.'
    eq: '200 \cdot 35 = 7000'
    op: 'Obliczamy pierwszy wiersz słupka ($218 \cdot 4$)'
    why: 'Zaczynamy od mnożenia przez cyfrę jedności drugiego czynnika.'
  - label: 'Krok 2 – Pierwszy wiersz słupka'
    eq: '218 \cdot 4 = 872'
    op: 'Obliczamy drugi wiersz słupka ($218 \cdot 30$)'
    why: 'Mnożymy przez $3$ dziesiątki ($30$), więc drugi wiersz przesuwamy o jedno miejsce w lewo.'
  - label: 'Krok 3 – Drugi wiersz słupka'
    eq: '218 \cdot 30 = 6540'
    op: 'Dodajemy oba wiersze słupka'
    why: 'Suma dwóch iloczynów częściowych daje końcowy wynik.'
  - label: 'Krok 4 – Suma wierszy'
    eq: '872 + 6540 = 7412'
    note: 'Wynik $7412$ leży blisko oszacowania $7000$ – rachunek ma pełny sens!'
result: 'Dokładny wynik to $218 \cdot 34 = \mathbf{7412}$.'
```

```reveal
title: Zadanie 3 – detektyw błędów i zadanie z kina
prompt: 'a) Oskar policzył w słupku $52 \cdot 13$: zapisał $156$ i pod nim $52$ (bez przesunięcia), po czym dostał $208$. Wyjaśnij błąd i podaj poprawny wynik. b) W kinie jest 18 rzędów po 24 fotele, a każdy bilet kosztuje 25 zł. Ile złotych wpłynie do kasy przy pełnej sali?'
hint: 'W a) sprawdź szacowanie $50 \cdot 10 = 500$. W b) najpierw policz liczbę miejsc ($18 \cdot 24$), potem pomnóż przez 25.'
steps:
  - label: 'Podpunkt a) – Naprawa błędu Oskara (52 · 13)'
    text: 'Oskar nie przesunął drugiego wiersza w lewo – mnożył przez $10$, więc drugi wiersz to $520$, a nie $52$. Pierwszy i drugi wiersz wynoszą:'
    eq: '52 \cdot 3 = 156 \qquad \text{oraz} \qquad 52 \cdot 10 = 520'
    op: 'Dodajemy poprawnie oba wiersze'
    why: 'Z przesunięciem w lewo wynik będzie blisko oszacowania $50 \cdot 10 = 500$.'
  - eq: '156 + 520 = 676'
    op: 'Przechodzimy do podpunktu b) – liczymy liczbę foteli w kinie ($18 \cdot 24$)'
    why: 'Najpierw musimy wiedzieć, ile osób mieści się w całej sali.'
  - label: 'Podpunkt b) – Liczba foteli w kinie (18 · 24)'
    eq: '18 \cdot 4 = 72 \qquad \text{oraz} \qquad 18 \cdot 20 = 360'
    op: 'Dodajemy oba wiersze słupka'
    why: 'Otrzymamy łączną liczbę foteli we wszystkich $18$ rzędach.'
  - eq: '72 + 360 = 432'
    note: 'W sali kinowej są $432$ miejsca.'
    op: 'Mnożymy liczbę miejsc przez cenę biletu ($432 \cdot 25\text{ zł}$)'
    why: 'Każde z $432$ miejsc przynosi $25\text{ zł}$ wpływu do kasy.'
  - label: 'Podpunkt b) – Wpływ do kasy (432 · 25 zł)'
    eq: '432 \cdot 5 = 2160 \qquad \text{oraz} \qquad 432 \cdot 20 = 8640'
    op: 'Dodajemy oba wiersze'
    why: 'Suma daje pełny dochód ze sprzedaży wszystkich biletów.'
  - eq: '2160 + 8640 = 10\ 800'
result: 'a) Poprawny wynik to **$676$**. b) Przy pełnej sali do kasy wpłynie **$10\ 800\text{ zł}$**.'
```

## Sprawdź się

```quiz
title: Mnożenie przez liczbę dwucyfrową
questions:
  - question: 'Jaką liczbę trzeba dopisać w pustym pokoju modelu prostokąta dla $34 \cdot 25$: $30 \cdot 20 + 4 \cdot 20 + 30 \cdot 5 + \square$?'
    options:
      - text: '$4 \cdot 5 = 20$'
        correct: true
      - text: '$4 + 5 = 9$'
        feedback: 'Każdy pokój prostokąta to iloczyn (mnożenie), a nie dodawanie.'
      - text: '$30 \cdot 4 = 120$'
        feedback: 'Mnożymy część pierwszej liczby przez część drugiej liczby.'
      - text: '$20 \cdot 5 = 100$'
  - question: 'W mnożeniu pisemnym $134 \cdot 26$ drugi wiersz (pod $134 \cdot 6$) zapisujemy przesunięty o jedno miejsce w lewo. Dlaczego?'
    options:
      - text: 'Ponieważ mnożymy $134$ przez $20$ (dwie dziesiątki), a nie przez $2$.'
        correct: true
      - text: 'Bo tak ładniej wygląda słupek.'
        feedback: 'Przesunięcie wynika z wartości cyfry 2 w liczbie 26 – oznacza ona 20.'
      - text: 'Ponieważ liczba 134 ma trzy cyfry.'
        feedback: 'Przesuwamy drugi wiersz także dla liczb dwucyfrowych, np. $23 \cdot 14$.'
      - text: 'Bo wynik drugiego wiersza jest zawsze mniejszy od pierwszego.'
  - question: 'Ile wynosi $45 \cdot 12$?'
    options:
      - text: '540'
        correct: true
      - text: '135'
        feedback: 'Tu zabrakło przesunięcia drugiego wiersza: dodano $90 + 45$ zamiast $90 + 450$.'
      - text: '495'
        feedback: 'Sprawdź $45 \cdot 2 = 90$, a $450 + 90 = 540$.'
      - text: '520'
    explanation: |
      Mnożymy $45$ osobno przez jedności ($2$) i przez dziesiątki ($10$):

      $$
      45 \cdot 2 = 90
      $$

      $$
      45 \cdot 10 = 450
      $$

      Dodajemy oba wyniki:

      $$
      90 + 450 = 540
      $$
  - question: 'Ile wynosi $204 \cdot 15$?'
    options:
      - text: '3060'
        correct: true
      - text: '360'
        feedback: 'Oszacuj: $200 \cdot 15 = 3000$, wynik musi mieć cztery cyfry!'
      - text: '2240'
        feedback: 'Sprawdź pierwszy wiersz: $204 \cdot 5 = 1020$, a potem dodaj $2040$.'
      - text: '3040'
        feedback: '$4 \cdot 5 = 20$ i $4 \cdot 10 = 40$, razem w końcówce $60$.'
  - question: 'Ile wynosi $120 \cdot 40$?'
    options:
      - text: '4800'
        correct: true
      - text: '480'
        feedback: 'W czynnikach są dwa końcowe zera – oba dopisujemy do $12 \cdot 4 = 48$.'
      - text: '48 000'
        feedback: 'To o jedno zero za dużo.'
      - text: '1600'
  - question: 'Która liczba najlepiej szacuje iloczyn $296 \cdot 31$?'
    options:
      - text: '9000'
        correct: true
      - text: '6000'
        feedback: '296 leży bardzo blisko 300, a nie 200.'
      - text: '900'
        feedback: '$300 \cdot 30$ ma trzy zera, czyli $9000$.'
      - text: '12 000'
        feedback: '31 leży blisko 30, a nie 40.'
```

## Podsumowanie

- Model prostokąta pokazuje, że iloczyn dwóch liczb dwucyfrowych składa się z **czterech** części (np. w $23 \cdot 14$ dodajemy cztery pokoje: $200 + 30 + 80 + 12 = 322$).
- W mnożeniu pisemnym przez liczbę dwucyfrową najpierw mnożymy przez cyfrę jedności, a potem przez cyfrę dziesiątek – dlatego drugi wiersz **przesuwamy o jedno miejsce w lewo** (mnożymy przez dziesiątki!).
- Końcowe zera obu czynników odkładamy na bok i dopisujemy do wyniku na samym końcu.
- Przed dodaniem wierszy warto **oszacować** wynik – od razu wykryjesz brak przesunięcia albo zgubione zero.
