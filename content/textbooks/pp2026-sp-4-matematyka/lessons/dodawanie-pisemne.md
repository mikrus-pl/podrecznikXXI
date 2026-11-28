---
title: 'Dodawanie pisemne – słupki i wymiana'
requirements: ["kl4-6.1.9"]
minutes: 45
status: szkic
goals:
  - zrozumiesz, dlaczego w dodawaniu pisemnym podpisujemy cyfry rzędami i zaczynamy od prawej,
  - poprawnie dodasz pisemnie liczby wielocyfrowe, także z przeniesieniem (wymianą),
  - dodasz pisemnie liczby o różnej liczbie cyfr oraz trzy liczby naraz.
keywords: [dodawanie pisemne, słupek, przeniesienie, wymiana, rząd, jedności, dziesiątki, setki]
---

## Szkolna zbiórka nakrętek

W szkole trwa zbiórka plastikowych nakrętek na cel charytatywny. Klasy młodsze zebrały **3687** nakrętek, a klasy starsze **2548**. Ile nakrętek zebrała cała szkoła?

Przy liczbach czterocyfrowych (a tym bardziej milionowych!) liczenie w pamięci staje się trudne. Dlatego matematycy wymyślili **dodawanie pisemne w słupku**. To wcale nie jest tajemniczy przepis do wykucia – to po prostu porządek w pudełkach z klockami dziesiątkowymi!

## Dlaczego rząd pod rzędem?

Przypomnij sobie klocki dziesiątkowe: małe kostki (jedności), słupki (dziesiątki), płytki (setki) i sześciany (tysiące). Możesz razem zsypywać tylko klocki tego samego rodzaju – kostki z kostkami, słupki ze słupkami, płytki z płytkami.

Dlatego w słupku **zawsze wyrównujemy liczby do prawej strony**: jedności pod jednościami, dziesiątki pod dziesiątkami, setki pod setkami, tysiące pod tysiącami.

## Skąd się bierze „mała jedynka” nad kolumną?

Kiedy w kolumnie jedności zsumujesz kostki i dostaniesz 10 albo więcej, w rzędzie jedności nie zmieści się dwucyfrowa liczba! Robimy więc dokładnie tę samą **wymianę 10 za 1**, którą znasz z systemu dziesiątkowego: 10 kostek skleja się w 1 słupek-dziesiątkę i przechodzi do kolumny po lewej.

Najpierw zobacz tę wymianę na klockach. Słupek pod matą zapisuje dokładnie to samo, co dzieje się z klockami.

```scene
model: matematyka/slupek-z-klockami
title: 'Klocki i słupek: 3687 + 2548'
caption: Kliknij podświetloną kolumnę albo przycisk pod słupkiem. Każdy ruch klocków od razu zapisuje się w słupku.
height: 480
controls:
  - id: zadanie
    label: Przykład
    type: choice
    value: "3687+2548"
    options:
      - { value: "3687+2548", label: "3687 + 2548" }
      - { value: "2846+1579", label: "2846 + 1579" }
      - { value: "4678+2545", label: "4678 + 2545" }
  - { id: krok, label: Policzone kolumny, type: slider, min: 0, max: 4, step: 1, value: 0 }
steps:
  - title: Dwie liczby, cztery kolumny
    text: 'Górny rząd klocków to **3687**, dolny to **2548**. Kostki leżą pod kostkami, słupki pod słupkami, płytki pod płytkami – tak samo jak cyfry w słupku pod spodem.'
    state: { zadanie: "3687+2548", krok: 0 }
  - title: Jedności
    text: 'Zsypujemy kostki: $7 + 8 = 15$. Dziesięć kostek łączy się w jeden **słupek** i leci do kolumny dziesiątek – to jest „mała jedynka”. W kolumnie jedności zostaje **5**.'
    state: { zadanie: "3687+2548", krok: 1 }
  - title: Dziesiątki
    text: 'Słupków jest teraz $8 + 4 + 1 = 13$. Dziesięć słupków łączy się w **płytkę** i leci do setek. Zostają **3**.'
    state: { zadanie: "3687+2548", krok: 2 }
  - title: Setki
    text: 'Płytek jest $6 + 5 + 1 = 12$. Dziesięć płytek to jeden **sześcian** – leci do tysięcy. Zostają **2**.'
    state: { zadanie: "3687+2548", krok: 3 }
  - title: Tysiące
    text: 'Sześcianów jest $3 + 2 + 1 = 6$. Mniej niż dziesięć, więc nic nie wymieniamy. Wynik: **6235**.'
    state: { zadanie: "3687+2548", krok: 4 }
  - title: Twoja kolej
    text: 'Wybierz pod modelem inny przykład i policz go kolumna po kolumnie. Zanim klikniesz, powiedz na głos, czy w tej kolumnie będzie wymiana.'
    state: { zadanie: "2846+1579", krok: 0 }
parts:
  - id: klocki
    name: Mata z klockami
    text: 'Dwa górne rzędy to dodawane liczby, dolny rząd to suma. Kostka to 1, słupek to 10, płytka to 100, sześcian to 1000.'
  - id: slupek
    name: Słupek pisemny
    text: Cyfry stoją dokładnie pod kolumnami klocków. Cyfra mówi, ile klocków danego rodzaju leży w kolumnie.
  - id: kolumna
    name: Bieżąca kolumna
    text: Liczymy kolumnami od prawej. Kliknij podświetloną kolumnę, żeby ją policzyć.
  - id: wymiana
    name: Mała cyferka
    text: 'Gdy w kolumnie zbierze się 10 klocków, łączą się w jeden większy i przechodzą do kolumny po lewej. W słupku zapisujemy to małą jedynką nad tą kolumną.'
  - id: wynik
    name: Suma
    text: Pod kreską zostaje to, co leży w dolnym rzędzie maty – w każdej kolumnie mniej niż 10 klocków.
```

Zobacz krok po kroku, jak dodajemy $3687 + 2548$:

| | Tysiące | Setki | Dziesiątki | Jedności |
|---|:---:|:---:|:---:|:---:|
| *wymiana (przeniesienie)* | **¹** | **¹** | **¹** | |
| pierwszy składnik | 3 | 6 | 8 | 7 |
| + drugi składnik | 2 | 5 | 4 | 8 |
| **suma** | **6** | **2** | **3** | **5** |

```steps
title: Jak działa wymiana w 3687 + 2548?
steps:
  - icon: 1️⃣
    text: '**Jedności (od prawej)**: $7 + 8 = 15$ kostek. Wymieniamy 10 kostek na **1 słupek-dziesiątkę** (zapisujemy małą jedynkę nad dziesiątkami), a **5** kostek wpisujemy pod kreską.'
  - icon: 2️⃣
    text: '**Dziesiątki**: $8 + 4 + 1$ (z wymiany) $= 13$ słupków. 10 słupków zamieniamy na **1 płytkę-setkę** (mała jedynka nad setkami), a **3** wpisujemy pod kreską.'
  - icon: 3️⃣
    text: '**Setki**: $6 + 5 + 1$ (z wymiany) $= 12$ płytek. 10 płytek to **1 sześcian-tysiąc** (mała jedynka nad tysiącami), a **2** wpisujemy pod kreską.'
  - icon: 4️⃣
    text: '**Tysiące**: $3 + 2 + 1$ (z wymiany) $= 6$ sześcianów. Wpisujemy **6**.'
  - title: Wynik
    text: 'Szkoła zebrała razem **6235** nakrętek! Zauważ, dlaczego zaczynamy od prawej: wymiana zawsze wędruje w lewo, do większego rzędu.'
done: Wszystko jasne!
```

```callout
kind: zapamietaj
title: Trzy zasady dodawania pisemnego
text: |
  1. Podpisuj **rząd pod rzędem** (wyrównuj do prawej!).
  2. Zawsze dodawaj **od prawej strony** – od jedności.
  3. Gdy suma w kolumnie wynosi 10 lub więcej, wpisz pod kreską cyfrę jedności tej sumy, a dziesiątki **przenieś** nad sąsiednią kolumnę po lewej.
```

## Różna liczba cyfr i trzy składniki

Najczęstsza pułapka w dodawaniu pisemnym pojawia się wtedy, gdy jedna liczba ma cztery cyfry, a druga tylko trzy – na przykład $4785 + 639$.

```scene
model: matematyka/slupek-z-klockami
title: 'Do lewej czy do prawej? 4785 + 639'
caption: Przełącz wyrównanie i popatrz, w których kolumnach lądują klocki drugiej liczby.
height: 480
params: { zadanie: "4785+639" }
controls:
  - id: wyrownanie
    label: Wyrównanie
    type: choice
    value: lewo
    options:
      - { value: lewo, label: do lewej }
      - { value: prawo, label: do prawej }
  - { id: krok, label: Policzone kolumny, type: slider, min: 0, max: 4, step: 1, value: 0 }
steps:
  - title: Podpisane od lewej
    text: 'Ktoś podpisał 639 pod 4785, zaczynając od lewej strony. Spójrz na klocki: różowe **płytki-setki** leżą w kolumnie tysięcy, a żółte **kostki** w kolumnie dziesiątek. Takich klocków nie wolno zsypywać razem!'
    state: { wyrownanie: lewo, krok: 0 }
  - title: Wyrównujemy do prawej
    text: 'Przesuwamy 639 w prawo. Teraz każda cyfra stoi w swoim rzędzie, a w kolumnie tysięcy druga liczba ma **puste miejsce**.'
    state: { wyrownanie: prawo, krok: 0 }
  - title: Jedności
    text: '$5 + 9 = 14$. Dziesięć kostek wymieniamy na słupek, zostają **4**.'
    state: { wyrownanie: prawo, krok: 1 }
  - title: Dziesiątki i setki
    text: 'Dziesiątki: $8 + 3 + 1 = 12$, zostają **2**. Setki: $7 + 6 + 1 = 14$, zostają **4**. W obu kolumnach była wymiana.'
    state: { wyrownanie: prawo, krok: 3 }
  - title: Tysiące
    text: 'W tysiącach jest tylko $4 + 1 = 5$ – druga liczba nie ma tu żadnego klocka. Wynik: **5424**.'
    state: { wyrownanie: prawo, krok: 4 }
parts:
  - id: klocki
    name: Mata z klockami
    text: Kolor klocka mówi, jaki to rząd. Klocek w kolumnie o innym kolorze nagłówka to znak, że liczba jest źle podpisana.
  - id: slupek
    name: Słupek pisemny
    text: Liczby wyrównujemy do prawej – jedności pod jednościami.
  - id: kolumna
    name: Bieżąca kolumna
    text: Kliknij podświetloną kolumnę, żeby ją policzyć.
  - id: wymiana
    name: Mała cyferka
    text: Dziesięć klocków wymienionych na jeden większy – zapisane nad kolumną po lewej.
  - id: wynik
    name: Suma
    text: Wynik pod kreską.
```

```callout
kind: uwaga
title: Nie wyrównuj do lewej!
text: 'W działaniu $4785 + 639$ cyfra 6 to **setki**, a nie tysiące! Musisz ją podpisać pod siódemką (w kolumnie setek), a nie pod czwórką. W kolumnie tysięcy druga liczba ma puste miejsce.'
```

Zobacz poprawny słupek dla $4785 + 639$:

| | T | S | D | J |
|---|:---:|:---:|:---:|:---:|
| *wymiana* | **¹** | **¹** | **¹** | |
| | 4 | 7 | 8 | 5 |
| + | | 6 | 3 | 9 |
| **wynik** | **5** | **4** | **2** | **4** |

A co, jeśli dodajemy **trzy liczby naraz**, na przykład $245 + 1380 + 79$? Można je wszystkie ustawić w jednym słupku! Wtedy suma w kolumnie może wynieść nawet 20 lub więcej – wówczas nad kolejną kolumnę przenosimy **małą dwójkę** (bo wymieniamy 20 mniejszych klocków na 2 większe).

Sprawdźmy kolumnę dziesiątek w $245 + 1380 + 79$:
- **Jedności**: $5 + 0 + 9 = 14$ → wpisujemy **4**, przenosimy **1** do dziesiątek.
- **Dziesiątki**: $4 + 8 + 7 + 1 = 20$ → wpisujemy **0**, przenosimy **2** do setek!
- **Setki**: $2 + 3 + 2$ (z wymiany) $= 7$ → wpisujemy **7**.
- **Tysiące**: przepisujemy **1**.
Wynik: **1704**.

```callout
kind: wskazowka
title: Pomoc w kratkach zeszytu
text: 'Pisz dokładnie **jedną cyfrę w jednej kratce** zeszytu. Jeśli liczby mają różną długość, najwygodniej wpisać najdłuższą liczbę na samej górze – wtedy od razu widać kolumny i trudniej o przesunięcie.'
```

## Twoja kolej

```order
title: Kolejność kroków w dodawaniu pisemnym
task: 'Ułóż etapy dodawania pisemnego od pierwszego do ostatniego.'
items:
  - 'Podpisz liczby rząd pod rzędem, wyrównując do prawej strony.'
  - 'Dodaj cyfry w kolumnie jedności i ewentualnie przenieś dziesiątkę nad następną kolumnę.'
  - 'Dodawaj kolejne kolumny w lewo (dziesiątki, setki, tysiące), pamiętając o przeniesieniach.'
  - 'Odczytaj wynik pod kreską i sprawdź, czy ma sens.'
```

```reveal
title: Zadanie 1 – policz w słupku
prompt: 'Oblicz pisemnie na kartce: (a) $2846 + 1579$, (b) $5904 + 867$.'
hint: 'W podpunkcie (b) wyrównaj liczby do prawej: 7 pod 4, 6 pod 0, 8 pod 9.'
answer: |
  **(a) 2846 + 1579:**
  - Jedności: $6 + 9 = 15$ (5, przenieś 1)
  - Dziesiątki: $4 + 7 + 1 = 12$ (2, przenieś 1)
  - Setki: $8 + 5 + 1 = 14$ (4, przenieś 1)
  - Tysiące: $2 + 1 + 1 = 4$
  - Wynik: **4425**.

  **(b) 5904 + 867:**
  - Jedności: $4 + 7 = 11$ (1, przenieś 1)
  - Dziesiątki: $0 + 6 + 1 = 7$
  - Setki: $9 + 8 = 17$ (7, przenieś 1)
  - Tysiące: $5 + 1 = 6$
  - Wynik: **6771**.
```

```reveal
title: Zadanie 2 – znajdź błąd w słupku
prompt: 'Staś dodawał $3420 + 56$ i dostał wynik **9020**. Jak to możliwe, że wynik wyszedł aż tak wielki? Wyjaśnij, jaki błąd popełnił Staś, i podaj poprawny wynik.'
hint: 'Zobacz, pod którymi cyframi liczby 3420 Staś musiał podpisać cyfry 5 i 6.'
answer: |
  Staś wyrównał liczby **do lewej zamiast do prawej** – podpisał 5 pod 3 (tysiącami) i 6 pod 4 (setkami), czyli w praktyce dodał **5600** zamiast 56! ($3420 + 5600 = 9020$).

  Poprawny wynik po wyrównaniu do prawej: $3420 + 56 = 3476$.
```

```reveal
title: Zadanie 3 – trzy składniki naraz
prompt: 'Na koncert charytatywny w piątek przyszło 1485 osób, w sobotę 2796 osób, a w niedzielę 954 osoby. Ile osób odwiedziło koncert przez trzy dni?'
hint: 'Ustaw wszystkie trzy liczby w jednym słupku, wyrównując do prawej. Uważaj – w kolumnie dziesiątek i setek przeniesienie może być równe 2!'
answer: |
  Liczymy kolumnami w słupku ($1485 + 2796 + 954$):
  - Jedności: $5 + 6 + 4 = 15$ (wpisz **5**, przenieś 1)
  - Dziesiątki: $8 + 9 + 5 + 1 = 23$ (wpisz **3**, przenieś 2)
  - Setki: $4 + 7 + 9 + 2 = 22$ (wpisz **2**, przenieś 2)
  - Tysiące: $1 + 2 + 2 = 5$ (wpisz **5**)
  - Wynik: koncert odwiedziło razem **5235 osób**.
```

## Sprawdź się

```quiz
title: Dodawanie pisemne
questions:
  - question: 'Dlaczego dodawanie pisemne zaczynamy od prawej strony (od jedności)?'
    options:
      - text: 'Ponieważ nadmiar (wymiana 10 za 1) przechodzi do sąsiedniej kolumny po lewej.'
        correct: true
      - text: 'Ponieważ po prawej zawsze stoją najmniejsze cyfry.'
        feedback: 'W liczbie 109 największa cyfra (9) stoi właśnie po prawej!'
      - text: 'Bo tak jest łatwiej pisać długopisem.'
      - text: 'Nie ma znaczenia, od której strony zaczynamy.'
        feedback: 'Gdy zaczniesz od lewej, wymiana z kolejnych kolumn zmusi Cię do poprawiania już wpisanych cyfr.'
    explanation: 'Każde 10 jednostek danego rzędu zamienia się w 1 jednostkę rzędu po lewej, dlatego liczymy od najmniejszych rzędów.'
  - question: 'Ile wynosi suma 4678 + 2545?'
    options:
      - text: '7223'
        correct: true
      - text: '6223'
        feedback: 'Pamiętaj o jedynce przeniesionej z setek do tysięcy!'
      - text: '7123'
        feedback: 'Sprawdź kolumnę setek: 6 + 5 + 1 = 12.'
      - text: '7213'
        feedback: 'Sprawdź kolumnę dziesiątek: 7 + 4 + 1 = 12.'
    explanation: 'Jedności: 13 (3, +1), dziesiątki: 12 (2, +1), setki: 12 (2, +1), tysiące: 7. Razem 7223.'
  - question: 'Jaką cyfrę trzeba wpisać w miejsce okienka, aby dodawanie 2☐7 + 158 = 445 było poprawne?'
    options:
      - text: '8'
        correct: true
      - text: '9'
        feedback: 'Pamiętaj o przeniesieniu 1 z kolumny jedności (7 + 8 = 15)!'
      - text: '7'
        feedback: 'Dla 7 wyszłoby 277 + 158 = 435.'
      - text: '6'
    explanation: 'W jednościach 7 + 8 = 15, więc przenosimy 1 do dziesiątek. Potrzebujemy ☐ + 5 + 1 = 14, zatem ☐ = 8.'
  - question: 'W kolumnie dziesiątek dodajemy trzy liczby: 9, 8 i 6, a z kolumny jedności przyszło przeniesienie 1. Jaką cyfrę wpiszemy pod kreską i ile przeniesiemy do setek?'
    options:
      - text: 'Wpiszemy 4, przeniesiemy 2.'
        correct: true
      - text: 'Wpiszemy 2, przeniesiemy 4.'
        feedback: 'Suma to 24: cyfra jedności (4) zostaje w kolumnie, a 2 dziesiątki przechodzą w lewo.'
      - text: 'Wpiszemy 3, przeniesiemy 2.'
        feedback: 'Nie zapomnij o jedynce z przeniesienia: 9 + 8 + 6 + 1 = 24.'
      - text: 'Wpiszemy 4, przeniesiemy 1.'
        feedback: 'Suma to 24, czyli aż dwie dziesiątki (dwie setki po wymianie).'
    explanation: '9 + 8 + 6 + 1 = 24. Wpisujemy 4 i przenosimy 2 do kolumny setek.'
  - question: 'Ile to jest 12 409 + 785?'
    options:
      - text: '13 194'
        correct: true
      - text: '20 259'
        feedback: 'Uwaga na wyrównanie! 785 ma trzy cyfry, więc 7 stoi pod 4 (w setkach).'
      - text: '13 184'
        feedback: '9 + 5 = 14, przenieś 1 do dziesiątek: 0 + 8 + 1 = 9.'
      - text: '12 194'
        feedback: '4 + 7 = 11 setek, więc przenosimy 1 do tysięcy: 2 + 1 = 3.'
    explanation: 'Wyrównujemy do prawej: 9 + 5 = 14 (4, +1), 0 + 8 + 1 = 9, 4 + 7 = 11 (1, +1), 2 + 1 = 3, 1. Wynik: 13 194.'
```

## Podsumowanie

- W dodawaniu pisemnym zawsze podpisujemy **rząd pod rzędem**, wyrównując liczby **do prawej strony**.
- Dodajemy **od prawej** (od jedności), bo wymiana 10 mniejszych klocków na 1 większy zawsze przesuwa się w lewo.
- „Mała jedynka” (albo dwójka przy wielu składnikach) nad kolumną oznacza po prostu wymienione dziesiątki, setki lub tysiące.
- Pisząc jedną cyfrę w jednej kratce, łatwo uniknąć przesunięcia kolumn.
