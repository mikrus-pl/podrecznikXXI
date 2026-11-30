---
title: 'Podzielność, rozkład na czynniki, NWD i NWW w zadaniach'
requirements: ["kl4-6.1.3", "kl4-6.1.4", "kl4-6.1.5", "kl4-6.1.6", "kl4-6.1.7", "kl4-6.1.13"]
minutes: 45
status: szkic
goals:
  - 'rozpoznasz liczby podzielne przez 2, 3, 4, 5, 9 i 10 oraz wyjaśnisz, dlaczego te cechy działają,'
  - 'odróżnisz liczby pierwsze od złożonych i rozłożysz liczby dwucyfrowe na czynniki pierwsze,'
  - 'wykorzystasz dzielenie z resztą i własności reszt w zagadkach o kalendarzu i powtarzających się cyklach,'
  - 'bezbłędnie rozpoznasz w zadaniu tekstowym, czy potrzebny jest NWD, czy NWW, i obliczysz wynik.'
keywords: [podzielność, cechy podzielności, liczba pierwsza, liczba złożona, rozkład na czynniki pierwsze, dzielenie z resztą, NWD, NWW]
---

## Zagadka na dobry początek: co będzie za 100 dni?

Wyobraź sobie taką sytuację: dziś jest **środa**, a dokładnie za **100 dni** rusza wielki szkolny turniej gier planszowych. Czy trzeba przewracać kartki w kalendarzu i odliczać dzień po dniu, żeby sprawdzić, czy turniej wypadnie w weekend? Wcale nie!

```scene
model: matematyka/kolo-tygodnia
title: Sto dni od środy
caption: 'Kropka skacze po tarczy dni tygodnia. Pełne okrążenia (tygodnie) wracają do środy, o wyniku decyduje reszta z dzielenia przez 7. Suwakiem zmienisz liczbę dni, kliknięciem w tarczę – dzień startu.'
height: 440
params: { cykl: tydzien, start: 2, dni: 100, etap: 0 }
controls:
  - { id: dni, label: Liczba dni, type: slider, min: 0, max: 100, step: 1, value: 100 }
steps:
  - title: Dziś środa
    text: 'Start w **środę**. Turniej będzie za **100 dni**.'
    focus: start
    state: { start: 2, dni: 100, etap: 0 }
  - title: Czternaście okrążeń
    text: '$100 = 14 \cdot 7 + 2$. Kropka robi 14 pełnych okrążeń, czyli $98$ dni, i wraca na środę.'
    focus: tygodnie
    state: { start: 2, dni: 100, etap: 1 }
  - title: Liczy się reszta
    text: 'Zostają **2 dni**: czwartek i **piątek**. Za 100 dni będzie piątek.'
    focus: reszta
    state: { start: 2, dni: 100, etap: 2 }
  - title: 98 dni – znów środa
    text: '$98 = 14 \cdot 7 + 0$. Reszta $0$ – ten sam dzień tygodnia co dziś.'
    state: { start: 2, dni: 98, etap: 2 }
  - title: 99. dzień
    text: '$99 = 14 \cdot 7 + 1$ – jeden dzień dalej, czyli czwartek.'
    focus: wynik
    state: { start: 2, dni: 99, etap: 2 }
parts:
  - id: tarcza
    name: Tarcza tygodnia
    text: 'Siedem dni w kole. Po niedzieli znów jest poniedziałek – cykl ma długość 7.'
  - id: start
    name: Dzień startu
    text: 'Od tego dnia liczymy. Kliknij inny dzień na tarczy, żeby go zmienić.'
  - id: tygodnie
    name: Pełne okrążenia
    text: 'Każde okrążenie to 7 dni. Po nim jesteśmy znów w dniu startu, więc pełne tygodnie można pominąć.'
  - id: reszta
    name: Reszta
    text: 'Reszta z dzielenia przez 7 mówi, o ile dni trzeba się jeszcze przesunąć.'
  - id: wynik
    name: Zapis z resztą
    text: 'Liczba dni = pełne tygodnie · 7 + reszta.'
```

Wystarczy zauważyć, że co **7 dni** wraca ten sam dzień tygodnia. Po 7, 14, 21 czy 98 dniach nadal jest środa. Policzmy, ile pełnych tygodni mieści się w 100 dniach i ile dni zostanie na końcu:

$$
100 : 7 = 14\text{ reszty }2
$$

Sprawdzenie mnożeniem: $14 \cdot 7 = 98$, a po dodaniu reszty $98 + 2 = 100$.

Po 14 pełnych tygodniach (czyli po 98 dniach) znowu mamy środę. Zostają **2 dni** reszty: 99. dzień to czwartek, a 100. dzień to **piątek**!

Właśnie na tym polega siła podzielności liczb naturalnych – pozwala rozwiązywać zagadki o kalendarzu, równym dzieleniu paczek i spotkaniach autobusów w kilka sekund, bez żmudnego liczenia na piechotę.

## Cechy podzielności – nie tylko regułki, ale i „dlaczego”

Pewnie pamiętasz z klasy piątej cechy podzielności przez $2$, $3$, $4$, $5$, $9$ i $10$. Zamiast wkuwać je na pamięć, spójrz, **dlaczego** każda z nich działa – wtedy już nigdy się nie pomylą!

| Dzielnik | Kiedy liczba się dzieli? | Dlaczego to działa? | Przykład |
| :---: | :--- | :--- | :--- |
| **$2$** | Ostatnia cyfra to $0, 2, 4, 6$ lub $8$ | Każda dziesiątka dzieli się przez $2$ ($10 = 2 \cdot 5$), więc decydują tylko jedności. | $438$ (ostatnia cyfra $8$) |
| **$5$** | Ostatnia cyfra to $0$ lub $5$ | Każda dziesiątka dzieli się przez $5$ ($10 = 5 \cdot 2$), więc decydują tylko jedności. | $715$ (ostatnia cyfra $5$) |
| **$10$** | Ostatnia cyfra to $0$ | Liczba jest pełną liczbą dziesiątek, bez reszty w jednościach. | $1240$ (ostatnia cyfra $0$) |
| **$4$** | Liczba z **dwóch ostatnich cyfr** dzieli się przez $4$ | Każda setka dzieli się przez $4$ ($100 = 4 \cdot 25$), więc setki i tysiące nie dają reszty! | $7316$, bo $16 : 4 = 4$ |
| **$3$** | **Suma cyfr** dzieli się przez $3$ | $10 = 9 + 1$, $100 = 99 + 1$ itd. Części z dziewiątkami dzielą się przez $3$, zostaje suma cyfr. | $471$, bo $4+7+1=12$ |
| **$9$** | **Suma cyfr** dzieli się przez $9$ | Ten sam powód: $9, 99, 999\ldots$ dzielą się przez $9$, więc o reszcie decyduje suma cyfr. | $243$, bo $2+4+3=9$ |

```derivation
title: 'Dlaczego suma cyfr decyduje o podzielności przez 9 (przykład 243)'
intro: 'Rozpiszmy liczbę $243$ na setki, dziesiątki i jedności, aby zobaczyć, skąd bierze się cecha podzielności przez $3$ i $9$.'
steps:
  - label: 'Krok 1 – Zapis dziesiętny liczby 243'
    eq: '243 = 2 \cdot 100 + 4 \cdot 10 + 3'
    op: 'Zapisujemy $100$ jako $99 + 1$ oraz $10$ jako $9 + 1$'
    why: 'Chcemy oddzielić liczby podzielne przez $9$ (czyli $99$ i $9$) od pojedynczych jedynek, które tworzą cyfry liczby.'
  - label: 'Krok 2 – Wydzielenie dziewiątek'
    eq: '243 = 2 \cdot (99 + 1) + 4 \cdot (9 + 1) + 3'
    op: 'Grupujemy składniki z dziewiątkami w pierwszym nawiasie, a same cyfry w drugim'
    why: 'Pierwszy nawias zawsze dzieli się przez $9$ (i przez $3$), bez względu na to, jakie są cyfry liczby.'
  - label: 'Krok 3 – Podział na część podzielną przez 9 i sumę cyfr'
    eq: '243 = (2 \cdot 99 + 4 \cdot 9) + (2 + 4 + 3)'
result: 'Pierwszy nawias zawsze dzieli się przez $9$ i przez $3$. Dlatego całą resztę z dzielenia przez $9$ przechowuje sama **suma cyfr**: $2 + 4 + 3 = 9$!'
```

```callout
kind: wskazowka
title: Jak łączyć cechy podzielności?
text: |
  Dzięki znanym cechom bez trudu sprawdzisz też podzielność przez inne liczby:
  - przez **$6$** – gdy liczba dzieli się jednocześnie przez $2$ i przez $3$ (np. $138$: parzysta i suma cyfr $1 + 3 + 8 = 12$),
  - przez **$15$** – gdy dzieli się jednocześnie przez $3$ i przez $5$ (np. $435$: kończy się na $5$ i suma cyfr $4 + 3 + 5 = 12$).
```

## Liczby pierwsze, złożone i rozkład na czynniki

Każdą liczbę naturalną większą od $1$ można porównać do budowli z klocków LEGO. Niektóre liczby da się rozłożyć na mniejsze klocki połączone mnożeniem (np. $12 = 2 \cdot 2 \cdot 3$), a innych nie da się już bardziej rozbić (np. $7$ albo $13$).

```callout
kind: definicja
title: Liczba pierwsza i liczba złożona
text: |
  - **Liczba pierwsza** to liczba naturalna większa od $1$, która ma **dokładnie dwa dzielniki naturalne**: $1$ i samą siebie (np. $2, 3, 5, 7, 11, 13, 17, 19, 23, 29$).
  - **Liczba złożona** to liczba naturalna większa od $1$, która ma **więcej niż dwa dzielniki** (np. $4, 6, 8, 9, 10, 12, 15$).
```

```callout
kind: uwaga
title: Dwie wyjątkowe liczby i trzy częste pułapki
text: |
  1. Liczby **$0$** i **$1$** nie są **ani pierwsze, ani złożone**! Jedynka ma tylko jeden dzielnik ($1$), a zero ma ich nieskończenie wiele.
  2. **$2$** to jedyna parzysta liczba pierwsza – każda większa liczba parzysta dzieli się przez $2$, więc jest złożona.
  3. Nie daj się nabrać na liczby, które „wyglądają” na pierwsze:
     - $51 = 3 \cdot 17$ (suma cyfr $5 + 1 = 6$, dzieli się przez $3$!),
     - $57 = 3 \cdot 19$ (suma cyfr $5 + 7 = 12$, dzieli się przez $3$!),
     - $91 = 7 \cdot 13$ (warto zapamiętać tego sprytnego „udawacza”!).
```

### Rozkład na czynniki pierwsze

Rozłożenie liczby na **czynniki pierwsze** to zapisanie jej jako iloczynu wyłącznie liczb pierwszych. Możesz to robić „z kreseczką” (dzieląc po kolei przez najmniejsze pasujące liczby pierwsze: $2, 3, 5, 7\ldots$) albo rozbijając liczbę jak gałązki drzewa.

```scene
model: matematyka/drzewko-czynnikow
title: Kreska i drzewko dla 72 i 84
caption: 'Kliknij słupek przy kresce, żeby wykonać następne dzielenie, albo liczbę w przerywanym kółku, żeby ją rozłożyć. Po lewej stronie kreski ilorazy, po prawej same liczby pierwsze.'
height: 460
params: { liczba: 72, widok: kreska, krok: 0, rozwin: 0, pierwszy: 0 }
controls:
  - id: liczba
    label: Liczba
    type: choice
    options: [{ value: 72, label: '72' }, { value: 84, label: '84' }]
  - id: widok
    label: Widok
    type: choice
    options: [{ value: kreska, label: kreska }, { value: drzewko, label: drzewko }, { value: oba, label: kreska i drzewko }]
  - { id: krok, label: Wykonane dzielenia, type: slider, min: 0, max: 5, step: 1, value: 0 }
steps:
  - title: 72 – dzielimy przez 2
    text: '$72$ jest parzysta: $72 : 2 = 36$, potem $36 : 2 = 18$.'
    focus: kreska
    state: { liczba: 72, widok: kreska, krok: 2 }
  - title: Jeszcze dwójka, potem trójki
    text: '$18 : 2 = 9$. Dziewiątka nie dzieli się przez $2$, ale przez $3$: $9 : 3 = 3$, $3 : 3 = 1$.'
    state: { liczba: 72, widok: kreska, krok: 5 }
  - title: Ten sam rozkład w drzewku
    text: 'Drzewko, w którym odcinamy najmniejszą liczbę pierwszą, ma te same liście: $72 = 2 \cdot 2 \cdot 2 \cdot 3 \cdot 3 = 2^3 \cdot 3^2$.'
    focus: iloczyn
    state: { liczba: 72, widok: oba, krok: 5, rozwin: 99, pierwszy: 0 }
  - title: 84 = 4 · 21
    text: 'Dla $84$ zaczynamy od pary $4 \cdot 21$. Obie gałęzie są jeszcze złożone.'
    focus: zlozona
    state: { liczba: 84, widok: drzewko, rozwin: 1, pierwszy: 4 }
  - title: Liście 84
    text: '$4 = 2 \cdot 2$, $21 = 3 \cdot 7$. Zatem $84 = 2 \cdot 2 \cdot 3 \cdot 7 = 2^2 \cdot 3 \cdot 7$.'
    focus: lisc
    state: { liczba: 84, widok: drzewko, rozwin: 99, pierwszy: 4 }
  - title: Inna droga, te same klocki
    text: 'Zacznij od $84 = 2 \cdot 42$ – drzewko wygląda inaczej, ale liście są te same: $2, 2, 3, 7$.'
    state: { liczba: 84, widok: drzewko, rozwin: 99, pierwszy: 2 }
parts:
  - id: kreska
    name: Pionowa kreska
    text: 'Lewa strona: liczba i kolejne ilorazy. Prawa strona: wyłącznie liczby pierwsze, przez które dzielimy.'
  - id: korzen
    name: Liczba na górze drzewka
    text: 'Liczba, którą rozkładamy.'
  - id: lisc
    name: Liść
    text: 'Liczba pierwsza – nie rozgałęzia się już dalej.'
  - id: iloczyn
    name: Zapis rozkładu
    text: 'Iloczyn wszystkich liści, na końcu krótko – z potęgami.'
```

```derivation
title: 'Przykład – Rozkład liczb 72 i 84 na czynniki pierwsze'
intro: 'Rozłóżmy $72$ metodą kolejnych dzieleń („z kreseczką”), a $84$ metodą drzewka.'
steps:
  - label: 'Krok 1 – Liczba 72: dzielenie przez 2'
    eq: '72 : 2 = 36, \qquad 36 : 2 = 18, \qquad 18 : 2 = 9'
    op: 'Liczba $9$ nie dzieli się przez $2$, więc przechodzimy do kolejnej liczby pierwszej – $3$'
    why: 'Dzielimy przez najmniejszą pasującą liczbę pierwszą aż do otrzymania $1$.'
  - label: 'Krok 2 – Dokończenie rozkładu liczby 72'
    eq: '9 : 3 = 3, \qquad 3 : 3 = 1'
    op: 'Zapisujemy iloczyn wszystkich dzielników pierwszych (trzy dwójki i dwie trójki)'
    why: 'Powtarzające się czynniki możemy zapisać krócej za pomocą potęg.'
  - label: 'Krok 3 – Wynik rozkładu dla 72'
    eq: '72 = 2 \cdot 2 \cdot 2 \cdot 3 \cdot 3 = 2^3 \cdot 3^2'
    op: 'Rozkładamy liczbę $84$ metodą drzewka od pary $4 \cdot 21$'
    why: 'Można zacząć od dowolnego rozbicia liczby złożonej na mniejsze czynniki.'
  - label: 'Krok 4 – Liczba 84: pierwsze rozbicie'
    eq: '84 = 4 \cdot 21'
    op: 'Rozkładamy obie gałęzie na liczby pierwsze ($4 = 2 \cdot 2$, $21 = 3 \cdot 7$)'
    why: 'Zatrzymujemy się dopiero wtedy, gdy wszystkie czynniki są liczbami pierwszymi.'
  - label: 'Krok 5 – Wynik rozkładu dla 84'
    eq: '84 = 2 \cdot 2 \cdot 3 \cdot 7 = 2^2 \cdot 3 \cdot 7'
result: 'Mamy **$72 = 2^3 \cdot 3^2$** oraz **$84 = 2^2 \cdot 3 \cdot 7$**. Niezależnie od kolejności dzielenia zawsze dostaniesz ten sam zestaw klocków pierwszych!'
```

## Dzielenie z resztą i własności reszt

Gdy dzielimy liczbę naturalną $a$ przez dodatnią liczbę $b$, otrzymujemy iloraz $q$ i resztę $r$:
$$
a = q \cdot b + r, \quad \text{gdzie } 0 \le r < b
$$

Reszta jest **zawsze mniejsza od dzielnika** – gdyby była równa dzielnikowi lub większa, dałoby się jeszcze raz „zmieścić” dzielnik!

Spójrz na inne zadanie z powtarzającym się cyklem: na szkolnym korytarzu wisi girlanda z kolorowych lampek w stałej kolejności: **1. czerwona, 2. żółta, 3. zielona, 4. niebieska**, i tak w kółko. Jaki kolor ma **63. lampka**, a jaki **64. lampka**?

Cykl ma długość **$4$**, więc dzielimy numer lampki przez $4$:
- $63 : 4 = 15\text{ reszty }3$ (bo $15 \cdot 4 + 3 = 63$). Reszta $3$ oznacza **trzeci kolor w cyklu**, czyli lampkę **zieloną**.
- $64 : 4 = 16\text{ reszty }0$. Reszta $0$ oznacza, że lampka dokładnie **zamyka pełny cykl** – ma więc **czwarty kolor**, czyli **niebieski**!

## NWD i NWW w konkretnych zadaniach – jak je bezbłędnie odróżnić?

Najczęstsze pytanie w szóstej klasie brzmi nie „jak policzyć NWD i NWW?”, tylko **„skąd wiedzieć, którego z nich użyć w zadaniu tekstowym?”**. Zapamiętaj prosty podział na dwie zupełnie różne sytuacje!

```steps
title: Jak rozpoznać NWD, a jak NWW w zadaniu?
steps:
  - icon: ✂️
    title: 'NWD – gdy DZIELISZ, TNIESZ lub PAKUJESZ równo'
    text: 'Szukasz **największego wspólnego dzielnika** ($\text{NWD}$), gdy dzielisz dwie rzeczy na jednakowe, jak największe kawałki albo tworzysz jak najwięcej identycznych paczek bez reszty. Wynik nigdy nie jest większy od mniejszej z liczb!'
  - icon: 🚌
    title: 'NWW – gdy dwa cykle SPOTYKAJĄ SIĘ ponownie'
    text: 'Szukasz **najmniejszej wspólnej wielokrotności** ($\text{NWW}$), gdy powtarzają się jakieś odstępy (autobusy, dzwonki, dyżury, zęby kół zębatych) i pytasz, kiedy znów się zgrają. Wynik nigdy nie jest mniejszy od większej z liczb!'
  - icon: 🧱
    title: 'Liczenie z rozkładu na czynniki pierwsze'
    text: 'Rozłóż obie liczby na czynniki pierwsze. Do **NWD** wybierz tylko **wspólne** czynniki (pary występujące w obu rozkładach). Do **NWW** weź cały rozkład pierwszej liczby i dopisz tylko te czynniki z drugiej, których jeszcze brakuje.'
done: Rozróżniasz NWD i NWW w ułamku sekundy!
```

```scene
model: matematyka/nwd-nww
title: Klocki pierwsze w kolumnach
caption: 'Te same czynniki pierwsze stoją jeden nad drugim. Przesuń suwak „Etap” albo zmień liczby. Wspólne kolumny dają NWD, wszystkie kolumny – NWW.'
height: 440
params: { tryb: czynniki, a: 48, b: 36, etap: 0 }
controls:
  - { id: etap, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 0 }
  - { id: a, label: Pierwsza liczba, type: slider, min: 2, max: 60, step: 1, value: 48 }
  - { id: b, label: Druga liczba, type: slider, min: 2, max: 60, step: 1, value: 36 }
steps:
  - title: Dwa rozkłady
    text: '$48 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 3$ i $36 = 2 \cdot 2 \cdot 3 \cdot 3$. Te same klocki stoją w jednej kolumnie.'
    state: { tryb: czynniki, a: 48, b: 36, etap: 0 }
  - title: Wspólne kolumny
    text: 'W obu rozkładach są dwie dwójki i jedna trójka – to wspólne czynniki.'
    focus: pary
    state: { tryb: czynniki, a: 48, b: 36, etap: 1 }
  - title: NWD – 12 paczek
    text: '$\text{NWD}(48, 36) = 2 \cdot 2 \cdot 3 = 12$. W każdej z $12$ paczek: $48 : 12 = 4$ czekoladki i $36 : 12 = 3$ mandarynki.'
    focus: nwd
    state: { tryb: czynniki, a: 48, b: 36, etap: 2 }
  - title: NWW dla autobusów
    text: '$12 = 2 \cdot 2 \cdot 3$ i $18 = 2 \cdot 3 \cdot 3$. Bierzemy całą dwunastkę i dokładamy brakującą trójkę: $\text{NWW}(12, 18) = 36$.'
    focus: nww
    state: { tryb: czynniki, a: 12, b: 18, etap: 3 }
  - title: Autobusy na osi czasu
    text: 'Linia 14 co $12$ minut, linia 25 co $18$ minut. Pierwszy wspólny odjazd po $36$ minutach – o $8{:}36$.'
    focus: wspolny
    state: { tryb: nww, a: 12, b: 18, t: 36, godzina: 8 }
parts:
  - id: rozklad-a
    name: Rozkład pierwszej liczby
    text: 'Klocki pierwsze, z których zbudowana jest pierwsza liczba.'
  - id: rozklad-b
    name: Rozkład drugiej liczby
    text: 'Klocki drugiej liczby – te same czynniki stoją pod spodem.'
  - id: pary
    name: Wspólne kolumny
    text: 'Czynnik, który występuje w obu rozkładach.'
  - id: nwd
    name: NWD
    text: 'Iloczyn tylko wspólnych klocków.'
  - id: nww
    name: NWW
    text: 'Iloczyn wszystkich kolumn – najmniejszy zestaw, który mieści oba rozkłady.'
```

### Przykład 1 – pakowanie paczek (NWD)

Na klasowe mikołajki przygotowano **48 czekoladek** i **36 mandarynek**. Chcemy spakować wszystko bez reszty w jak największą liczbę jednakowych paczek. Ile paczek powstanie i co znajdzie się w każdej z nich?

```derivation
title: 'Obliczanie NWD(48, 36) i zawartości paczek'
steps:
  - label: 'Krok 1 – Rozkład obu liczb na czynniki pierwsze'
    text: 'Pogrubiamy wspólne czynniki występujące w obu rozkładach:'
    eq: '\begin{aligned} 48 &= \mathbf{2} \cdot \mathbf{2} \cdot 2 \cdot 2 \cdot \mathbf{3} \\ 36 &= \mathbf{2} \cdot \mathbf{2} \cdot \mathbf{3} \cdot 3 \end{aligned}'
    op: 'Mnożymy tylko wspólne czynniki (dwie dwójki i jedną trójkę)'
    why: 'Iloczyn wspólnych czynników daje największą liczbę identycznych paczek bez reszty.'
  - label: 'Krok 2 – Największy wspólny dzielnik'
    eq: '\text{NWD}(48, 36) = 2 \cdot 2 \cdot 3 = 12'
    op: 'Dzielimy liczbę czekoladek i mandarynek przez $12$ paczek'
    why: 'Sprawdzamy, po ile sztuk każdego przysmaku trafi do jednej paczki.'
  - label: 'Krok 3 – Zawartość jednej paczki'
    eq: '48 : 12 = 4, \qquad 36 : 12 = 3'
result: 'Powstanie maksymalnie **$12$ jednakowych paczek**, a w każdej znajdą się **$4$ czekoladki** oraz **$3$ mandarynki**.'
```

### Przykład 2 – spotkanie autobusów (NWW)

Z pętli o godzinie **8:00** jednocześnie odjechały autobusy linii 14 i linii 25. Autobus linii 14 rusza co **12 minut**, a autobus linii 25 co **18 minut**. O której godzinie znów wyruszą razem?

```derivation
title: 'Obliczanie NWW(12, 18) i godziny ponownego spotkania'
steps:
  - label: 'Krok 1 – Rozkład obu czasów na czynniki pierwsze'
    eq: '\begin{aligned} 12 &= 2 \cdot 2 \cdot 3 \\ 18 &= 2 \cdot 3 \cdot 3 \end{aligned}'
    op: 'Bierzemy cały rozkład liczby $12$ i dopisujemy brakującą drugą trójkę z $18$'
    why: 'W $12 = 2 \cdot 2 \cdot 3$ mamy już jedną dwójkę i jedną trójkę, więc do zbudowania też liczby $18$ brakuje tylko jeszcze jednej trójki.'
  - label: 'Krok 2 – Najmniejsza wspólna wielokrotność'
    eq: '\text{NWW}(12, 18) = 2 \cdot 2 \cdot 3 \cdot 3 = 36'
    note: 'Sprawdzenie wielokrotnościami: linia 14 jedzie po $12, 24, \mathbf{36}$ minutach, a linia 25 po $18, \mathbf{36}$ minutach.'
result: 'Oba autobusy spotkają się znowu po **$36$ minutach**, czyli o godzinie **8:36**.'
```

```callout
kind: zapamietaj
title: Błyskawiczny test sensu
text: |
  Zawsze sprawdź na koniec, czy wynik pasuje do treści zadania:
  - Jeśli dzielisz 48 czekoladek i 36 mandarynek na paczki, wynik **nie może być większy od 36** → potrzebujesz **NWD**.
  - Jeśli autobusy jadą co 12 min i co 18 min, wynik **nie może być mniejszy od 18** → potrzebujesz **NWW**.
```

## Poćwicz w praktyce

```match
title: 'NWD czy NWW? Dopasuj sytuację do właściwego narzędzia'
pairs:
  - { left: 'Pocięcie dwóch sznurków 60 cm i 45 cm na jednakowe, najdłuższe kawałki', right: 'NWD(60, 45) = 15' }
  - { left: 'Podlewanie kaktusa co 6 dni i paprotki co 8 dni – kiedy znów razem?', right: 'NWW(6, 8) = 24' }
  - { left: 'Podział 42 róż i 28 tulipanów na największą liczbę równych bukietów', right: 'NWD(42, 28) = 14' }
  - { left: 'Dwa dzwony bijące co 15 minut i co 20 minut – kiedy zabiją jednocześnie?', right: 'NWW(15, 20) = 60' }
```

Spróbuj rozwiązać poniższe zadania samodzielnie na kartce, a potem odkryj odpowiedź. Pamiętaj – jeśli pojawi się błąd, to świetna wskazówka, na co zwrócić uwagę!

```reveal
title: 'Zadanie 1 – ukryta cyfra i podzielność przez 9'
prompt: 'Jaką cyfrę można wpisać w miejsce gwiazdki w liczbie czterocyfrowej $4\star 32$, aby otrzymana liczba była podzielna przez $9$? Znajdź **wszystkie** możliwe rozwiązania.'
hint: 'Dodaj trzy znane cyfry i zastanów się, ile brakuje do wielokrotności liczby 9 (czyli 9 albo 18).'
steps:
  - label: 'Krok 1 – Suma znanych cyfr'
    eq: '4 + 3 + 2 = 9'
    op: 'Szukamy cyfry od $0$ do $9$, która po dodaniu do $9$ da wielokrotność liczby $9$'
    why: 'Liczba dzieli się przez $9$ wtedy i tylko wtedy, gdy suma wszystkich jej cyfr dzieli się przez $9$ (możliwe sumy to $9$ lub $18$).'
  - label: 'Krok 2 – Pierwsze rozwiązanie (suma cyfr równa 9)'
    eq: '9 + 0 = 9'
    note: 'Wpisujemy **$0$** i otrzymujemy liczbę **$4032$** ($4032 : 9 = 448$).'
    op: 'Sprawdzamy kolejną wielokrotność dziewiątki – sumę równą $18$'
    why: 'Największa możliwa cyfra to $9$, więc dodajemy ją do $9$.'
  - label: 'Krok 3 – Drugie rozwiązanie (suma cyfr równa 18)'
    eq: '9 + 9 = 18'
    note: 'Wpisujemy **$9$** i otrzymujemy liczbę **$4932$** ($4932 : 9 = 548$).'
result: 'W miejsce gwiazdki można wpisać cyfrę **$0$** albo **$9$**.'
```

```reveal
title: 'Zadanie 2 – dzień tygodnia za 50 dni'
prompt: 'Dziś jest **sobota**. Jaki dzień tygodnia będzie dokładnie za **50 dni**?'
hint: 'Podziel 50 przez 7 z resztą. Ile pełnych tygodni minie i ile dni zostanie?'
steps:
  - label: 'Krok 1 – Dzielenie 50 przez 7 z resztą'
    eq: '50 : 7 = 7\text{ reszty }1'
    op: 'Sprawdzamy dzielenie mnożeniem i dodaniem reszty'
    why: 'Siedem pełnych tygodni to $7 \cdot 7 = 49$ dni, po których wracamy dokładnie do soboty.'
  - label: 'Krok 2 – Sprawdzenie'
    eq: '7 \cdot 7 + 1 = 50'
    op: 'Przesuwamy się o resztę ($1$ dzień) od soboty'
    why: 'Pełne tygodnie niczego nie zmieniają – o dniu tygodnia decyduje wyłącznie reszta $1$.'
  - label: 'Krok 3 – Wyznaczenie dnia tygodnia'
    text: 'Sobota plus $1$ dzień daje **niedzielę**.'
result: 'Za $50$ dni będzie dokładnie **niedziela**.'
```

```reveal
title: 'Zadanie 3 – warsztat stolarski (NWD w akcji)'
prompt: 'Stolarz ma dwie drewniane listwy o długościach **$60\ \text{cm}$** i **$45\ \text{cm}$**. Chce je pociąć na jednakowe, możliwie najdłuższe odcinki, tak aby nic nie zostało. Jaką długość będzie miał jeden odcinek i ile łącznie odcinków otrzyma?'
hint: 'Skoro tniemy listwy na równe kawałki bez odpadu, szukamy największego wspólnego dzielnika liczb 60 i 45.'
steps:
  - label: 'Krok 1 – Rozkład obu długości na czynniki pierwsze'
    eq: '\begin{aligned} 60 &= 2 \cdot 2 \cdot \mathbf{3} \cdot \mathbf{5} \\ 45 &= 3 \cdot \mathbf{3} \cdot \mathbf{5} \end{aligned}'
    op: 'Mnożymy wspólne czynniki pierwsze ($3$ i $5$)'
    why: 'Ponieważ tniemy listwy na równe, najdłuższe możliwe kawałki bez odpadu, potrzebujemy $\text{NWD}(60, 45)$.'
  - label: 'Krok 2 – Długość jednego odcinka'
    eq: '\text{NWD}(60, 45) = 3 \cdot 5 = 15'
    note: 'Każdy odcinek ma długość **$15\ \text{cm}$**.'
    op: 'Obliczamy, ile odcinków powstanie z każdej listwy'
    why: 'Dzielimy długość każdej listwy przez długość jednego kawałka ($15\ \text{cm}$).'
  - label: 'Krok 3 – Liczba odcinków z obu listew'
    eq: '60 : 15 = 4, \qquad 45 : 15 = 3'
    op: 'Dodajemy liczbę odcinków z pierwszej i drugiej listwy'
    why: 'Pytanie dotyczy łącznej liczby wszystkich kawałków.'
  - label: 'Krok 4 – Łączna liczba odcinków'
    eq: '4 + 3 = 7'
result: 'Odcinki będą miały po **$15\ \text{cm}$** i powstanie ich razem **$7$**.'
```

## Sprawdź się

```quiz
title: 'Sprawdź podzielność, reszty, NWD i NWW'
questions:
  - question: 'Która z podanych liczb dzieli się jednocześnie przez 4 i przez 9?'
    options:
      - text: '3528'
        correct: true
      - text: '2718'
        feedback: 'Suma cyfr to 18 (dzieli się przez 9), ale dwie ostatnie cyfry tworzą 18, które nie dzieli się przez 4.'
      - text: '6212'
        feedback: 'Dwie ostatnie cyfry (12) dzielą się przez 4, ale suma cyfr to 11 – nie dzieli się przez 9.'
      - text: '4126'
        feedback: 'Ani końcówka 26 nie dzieli się przez 4, ani suma cyfr (13) nie dzieli się przez 9.'
    explanation: |
      Sprawdzamy obie cechy podzielności dla liczby $3528$. Końcówka $28$ dzieli się przez $4$:

      $$
      28 : 4 = 7
      $$

      Suma cyfr dzieli się przez $9$:

      $$
      3 + 5 + 2 + 8 = 18
      $$
  - question: 'Która z poniższych liczb jest liczbą pierwszą?'
    options:
      - text: '53'
        correct: true
      - text: '51'
        feedback: 'Suma cyfr 5 + 1 = 6 dzieli się przez 3, więc 51 = 3 · 17 jest liczbą złożoną.'
      - text: '57'
        feedback: 'Suma cyfr 5 + 7 = 12 dzieli się przez 3, więc 57 = 3 · 19 jest liczbą złożoną.'
      - text: '1'
        feedback: 'Liczba 1 ma tylko jeden dzielnik (samą siebie), więc nie jest ani pierwsza, ani złożona.'
    explanation: 'Liczba 53 ma dokładnie dwa dzielniki: 1 i 53. Pozostałe to liczby złożone (51, 57) albo wyjątek (1).'
  - question: 'Dziś jest wtorek. Jaki dzień tygodnia będzie dokładnie za 30 dni?'
    options:
      - text: 'czwartek'
        correct: true
      - text: 'środa'
        feedback: 'Sprawdź resztę z dzielenia 30 przez 7: 4 · 7 = 28, więc reszta wynosi 2, a nie 1.'
      - text: 'piątek'
        feedback: 'To byłoby przy reszcie 3 (np. za 31 dni).'
      - text: 'poniedziałek'
        feedback: 'Cofanie o jeden dzień odpowiada reszcie 6 (np. za 27 lub 34 dni).'
    explanation: |
      Dzielimy $30$ przez $7$ z resztą:

      $$
      30 : 7 = 4\text{ reszty }2
      $$

      Po $4$ pełnych tygodniach ($28$ dniach) nadal jest wtorek, a dwa dni później wypada czwartek.
  - question: 'Dwie latarnie ogrodowe błyskają w stałych odstępach: pierwsza co 15 sekund, a druga co 20 sekund. Właśnie błysnęły razem. Po ilu sekundach znów błysną jednocześnie?'
    options:
      - text: 'po 60 sekundach'
        correct: true
      - text: 'po 5 sekundach'
        feedback: '5 to NWD(15, 20), a czas do kolejnego spotkania nie może być krótszy niż 20 sekund!'
      - text: 'po 35 sekundach'
        feedback: 'Dodanie czasów (15 + 20) nie sprawia, że oba cykle skończą się jednocześnie.'
      - text: 'po 300 sekundach'
        feedback: '300 jest wspólną wielokrotnością, ale nie najmniejszą – spotkają się dużo wcześniej.'
    explanation: |
      Szukamy $\text{NWW}(15, 20)$. Rozkładamy obie liczby na czynniki pierwsze:

      $$
      15 = 3 \cdot 5, \qquad 20 = 2 \cdot 2 \cdot 5
      $$

      $$
      \text{NWW}(15, 20) = 2 \cdot 2 \cdot 3 \cdot 5 = 60
      $$

      Latarnie błysną ponownie razem po $60$ sekundach.
  - question: 'Kwiaciarnia ma 42 róże i 28 tulipanów. Chce ułożyć jak najwięcej identycznych bukietów, wykorzystując wszystkie kwiaty. Ile bukietów powstanie?'
    options:
      - text: '14 bukietów'
        correct: true
      - text: '7 bukietów'
        feedback: '7 jest wspólnym dzielnikiem, ale nie największym – z tych kwiatów da się zrobić więcej jednakowych bukietów.'
      - text: '84 bukiety'
        feedback: '84 to NWW(42, 28) – nie można zrobić 84 bukietów, mając tylko 28 tulipanów!'
      - text: '28 bukietów'
        feedback: 'Liczba 42 nie dzieli się bez reszty przez 28.'
    explanation: |
      Dzielimy kwiaty równo bez reszty, więc obliczamy $\text{NWD}(42, 28)$. Rozkłady na czynniki pierwsze:

      $$
      42 = 2 \cdot 3 \cdot 7, \qquad 28 = 2 \cdot 2 \cdot 7
      $$

      $$
      \text{NWD}(42, 28) = 2 \cdot 7 = 14
      $$

      Powstanie $14$ jednakowych bukietów (po $3$ róże i $2$ tulipany).
```

## Podsumowanie

- **Cechy podzielności** wynikają z budowy systemu dziesiętnego: o podzielności przez $2, 5, 10$ decyduje ostatnia cyfra, przez $4$ – dwie ostatnie cyfry, a przez $3$ i $9$ – suma wszystkich cyfr.
- **Liczba pierwsza** ma dokładnie dwa dzielniki ($1$ i samą siebie); liczby $0$ i $1$ nie są ani pierwsze, ani złożone.
- Każdą liczbę złożoną można jednoznacznie **rozłożyć na czynniki pierwsze** (jej „klocki budowlane”).
- **Dzielenie z resztą** ($a = q \cdot b + r$, gdzie $0 \le r < b$) błyskawicznie rozwiązuje zadania o kalendarzu i powtarzających się cyklach.
- **NWD** stosujesz, gdy dzielisz lub pakujesz równo bez reszty; **NWW** stosujesz, gdy dwa powtarzające się zdarzenia mają się znów spotkać jednocześnie.
