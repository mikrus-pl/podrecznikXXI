---
title: "Projekt: gry strategiczne – jak odkryć strategię wygrywającą?"
requirements: ["kl7-8.p1.3", "kl7-8.5.3.c", "kl7-8.5.3.d"]
minutes: 45
status: szkic
goals:
  - 'odkryjesz w grupie strategię wygrywającą w grze w zabieranie kamyków metodą cofania się od końca i uogólnisz ją na N kamyków oraz ruch od 1 do k,'
  - 'obalisz fałszywe hipotezy dotyczące strategii gry za pomocą trafnego kontrprzykładu,'
  - 'porównasz w języku matematycznym różne decyzje w grze losowej z kostkami, obliczając dokładne prawdopodobieństwa wygranej.'
keywords: [projekt, gry strategiczne, strategia wygrywająca, pozycja wygrywająca, pozycja przegrywająca, kontrprzykład, uogólnienie, prawdopodobieństwo]
---

## Czy wynik gry można znać jeszcze przed pierwszym ruchem?

Połóżcie na środku stołu **15 kamyków** (mogą to być żetony, kredki albo zapałki). Zasady gry dla dwóch osób są banalnie proste:

- Gracze wykonują ruchy na zmianę.
- W swojej turze wolno zabrać **1, 2 albo 3 kamyki**.
- **Wygrywa osoba, która zabierze ostatni kamyk ze stołu.**

Zagrajcie w parze trzy szybkie partie! Na pierwszy rzut oka gra wygląda na emocjonujący pojedynek intuicji. A co, jeśli okaże się, że wynik tej gry jest matematycznie przesądzony jeszcze zanim ktokolwiek dotknie pierwszego kamyka – i jedna osoba może wygrywać **za każdym razem**, niezależnie od tego, jak sprytnie gra przeciwnik?

W tym projekcie zamienicie się w zespół badaczy gier! Najpierw rozpracujecie grę czysto logiczną (bez elementu losowego), a potem zmierzycie się z grą losową z kostkami, w której o zwycięstwie decyduje **wybór najlepszego ryzyka**.

```steps
title: Plan pracy zespołu badawczego (2–4 osoby)
steps:
  - icon: '🎲'
    title: 'Etap 1: Zagrajcie kilka partii próbnych'
    text: 'Rozegrajcie 4–5 partii gry w 15 kamyków, notując kolejne stany stosu po każdym ruchu. Zapiszcie pierwsze przeczucia: kto częściej wygrywa – pierwszy czy drugi gracz?'
  - icon: '⏪'
    title: 'Etap 2: Zbadajcie grę od końca'
    text: 'Zamiast zgadywać przy 15 kamykach, sprawdźcie najpierw 1, 2, 3, 4, 5 kamyków. Podzielcie wszystkie stany na pozycje wygrywające (W) i przegrywające (P).'
  - icon: '🔍'
    title: 'Etap 3: Sprawdźcie hipotezy i szukajcie kontrprzykładów'
    text: 'Przetestujcie odważne tezy (np. „zawsze wygrywa pierwszy gracz”). Jeśli teza jest fałszywa, wskażcie jeden konkretny kontrprzykład, który ją obala.'
  - icon: '🧩'
    title: 'Etap 4: Uogólnijcie regułę na N kamyków i ruch od 1 do k'
    text: 'Zmieńcie zasady (np. ruch 1–4 albo 20 kamyków) i sformułujcie ogólny przepis działający dla dowolnych liczb $N$ i $k$.'
  - icon: '📊'
    title: 'Etap 5: Porównajcie decyzje w grze z kostkami i przygotujcie prezentację'
    text: 'Obliczcie prawdopodobieństwa wygranej dla różnych akcji w Grze 2 i zaprezentujcie klasie plakat albo 3-minutowy poradnik mistrza gier!'
done: 'Zespół gotowy? Czas odkryć pierwszą strategię wygrywającą!'
```

## Gra 1: Wyścig po ostatni kamyk – metoda cofania się od końca

```scene
model: matematyka/gra-kamyki-strategia
title: Wyścig po ostatni kamyk
caption: 'Pod każdym kamykiem stoi liczba: tyle kamyków zostaje na stole, gdy ten jest ostatni. Ramka pokazuje, ile leży teraz. Weź kamyki przyciskiem – komputer odpowie sam i gra bezbłędnie. Przełącznik odsłania pozycje wygrywające (W) i przegrywające (P).'
height: 460
params: { n: 15, k: 3, zaczyna: ty, odslon: false, analiza: 0, odkryte: -1 }
controls:
  - id: n
    label: Kamyki na starcie
    type: choice
    options: [{ value: 12, label: '12' }, { value: 15, label: '15' }, { value: 20, label: '20' }, { value: 23, label: '23' }]
  - id: k
    label: Najwięcej w jednym ruchu
    type: choice
    options: [{ value: 3, label: '3' }, { value: 4, label: '4' }]
  - id: zaczyna
    label: Zaczyna
    type: choice
    options: [{ value: ty, label: Ty }, { value: komputer, label: komputer }]
  - { id: odslon, label: 'Odsłoń pozycje W i P', type: toggle, value: false }
steps:
  - title: Zagraj na 15 kamyków
    text: 'Zaczynasz Ty. Weź 1, 2 albo 3 kamyki – komputer odpowie. Kto zabierze ostatni kamyk, wygrywa. Spróbuj kilka razy.'
    state: { n: 15, k: 3, zaczyna: ty, odslon: false, analiza: 0, odkryte: -1, ruchy: '' }
  - title: 'Od końca: 1, 2 i 3 kamyki'
    text: 'Gdy na stole są 1, 2 albo 3 kamyki, zabierasz wszystkie i wygrywasz – to pozycje **W**. Przy 0 kamykach ruchu już nie ma: ostatni kamyk zabrał przeciwnik, więc 0 to **P**.'
    state: { n: 15, k: 3, odslon: false, analiza: 3, odkryte: 3 }
  - title: Stan 4
    text: 'Z 4 kamyków każdy ruch zostawia 3, 2 albo 1 – same pozycje W dla przeciwnika. Stan 4 to pozycja **przegrywająca (P)**.'
    state: { n: 15, k: 3, odslon: false, analiza: 4, odkryte: 4 }
  - title: Stany 5, 6 i 7
    text: 'Z 7 kamyków ruch „weź 3” spycha przeciwnika na 4 (P). Tak samo z 6 (weź 2) i z 5 (weź 1) – to pozycje W.'
    state: { n: 15, k: 3, odslon: false, analiza: 7, odkryte: 7 }
  - title: Wielokrotności 4
    text: 'Wzór się powtarza: pozycje P to 0, 4, 8, 12, … Z 15 weź 3 – przeciwnik dostanie 12. Zagraj z podpowiedzią.'
    state: { n: 15, k: 3, zaczyna: ty, odslon: true, analiza: 0, ruchy: '' }
  - title: Dopełniaj do 4
    text: 'Wzięto już 3, a komputer odpowiedział 1. Teraz dopełnij jego ruch do 4: weź 3 i zostaw 8. Po każdej parze ruchów ubywa dokładnie 4 kamyków.'
    state: { n: 15, k: 3, zaczyna: ty, odslon: true, analiza: 0, ruchy: '3,1' }
  - title: 'Hipoteza: zawsze bierz 3'
    text: 'Przy 10 kamykach ruch „weź 3” zostawia 7 – pozycję W dla przeciwnika. Jedyny dobry ruch to 2: zostaje 8 (P).'
    state: { n: 15, k: 3, odslon: false, analiza: 10, odkryte: 10 }
  - title: Ruch od 1 do 4
    text: 'Teraz wolno brać od 1 do 4 kamyków, a na stole jest 20. Pozycje P to wielokrotności 5. Zaczyna komputer – dopełniaj każdy jego ruch do 5, a wygrasz.'
    state: { n: 20, k: 4, zaczyna: komputer, odslon: true, analiza: 0, ruchy: '' }
parts:
  - id: stan
    name: Czyja kolej
    text: 'Kto ma teraz ruch i co się właśnie stało. W krokach „od końca” – czy stan jest W, czy P.'
  - id: kamyki
    name: Kamyki na taśmie
    text: 'Kamyki leżą na polach 1, 2, 3, … Ramka – ile kamyków jest na stole. Zabrane zostają jako obwódki: niebieskie wzięto Ty, fioletowe – komputer.'
  - id: pozycje
    name: Pozycje W i P
    text: 'P (przegrywająca) – kto ma ruch przy tylu kamykach, przegra przy dobrej grze przeciwnika. W (wygrywająca) – da się zostawić przeciwnikowi P. Kliknij, żeby je odsłonić.'
  - id: ruch
    name: Ruch
    text: 'Weź od 1 do 3 kamyków (albo do 4 – zależnie od zasad). „↺ nowa gra” zaczyna od początku.'
```

Gdy na stole leży 15 kamyków, możliwych przebiegów partii są tysiące. Dlatego matematycy stosują genialną sztuczkę: **cofają się od końca gry** (analizują najpierw bardzo małe stosy).

Nazwijmy każdy stan stosu jedną z dwóch liter:
- **W (pozycja wygrywająca)** – osoba, która **ma teraz wykonać ruch**, może zapewnić sobie zwycięstwo.
- **P (pozycja przegrywająca)** – **każdy** dozwolony ruch osoby, która ma teraz ruch, oddaje przeciwnikowi pozycję wygrywającą (przy bezbłędnej grze przeciwnika nie da się uratować!).

Prześledźmy stany od zera w górę:

1. **Stany $1$, $2$, $3$:** osoba przy ruchu zabiera wszystkie kamyki naraz i wygrywa! To **pozycje wygrywające (W)**.
2. **Stan $4$:** ilekolwiek kamyków weźmiesz ($1$, $2$ albo $3$), zostawisz przeciwnikowi odpowiednio $3$, $2$ albo $1$ kamyk – czyli podasz mu zwycięstwo na tacy! Stan **$4$** to **pozycja przegrywająca (P)**.
3. **Stany $5$, $6$, $7$:** z każdego z tych stanów możesz jednym ruchem (biorąc odpowiednio $1$, $2$ albo $3$ kamyki) zepchnąć przeciwnika dokładnie na **$4$** (stan P)! Zatem **$5$, $6$, $7$** to **pozycje wygrywające (W)**.
4. **Stan $8$:** każdy ruch zostawia $7$, $6$ albo $5$ – a to są same pozycje W dla przeciwnika! Więc **$8$** to znowu **P**.
5. Idąc dalej dokładnie tak samo, odkrywamy kolejne pozycje przegrywające: **$12$**, **$16$**, **$20$**... – czyli **wszystkie wielokrotności liczby $4$**!

| Liczba kamyków | 0 | 1 | 2 | 3 | **4** | 5 | 6 | 7 | **8** | 9 | 10 | 11 | **12** | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Typ pozycji** | **P** | W | W | W | **P** | W | W | W | **P** | W | W | W | **P** | W | W | W |
| **Wygrywający ruch** | brak | zabierz 1 | zabierz 2 | zabierz 3 | brak | zabierz 1 | zabierz 2 | zabierz 3 | brak | zabierz 1 | zabierz 2 | zabierz 3 | brak | zabierz 1 | zabierz 2 | zabierz 3 |

### Jak brzmi strategia wygrywająca dla 15 kamyków?

Ponieważ $15$ nie dzieli się przez $4$ ($15 = 3 \cdot 4 + 3$), pozycja startowa jest **wygrywająca (W)** dla gracza rozpoczynającego!

- **Krok 1:** Gracz rozpoczynający zabiera w pierwszym ruchu **3 kamyki** – na stole zostaje **$12$** (pozycja P dla przeciwnika!).
- **Krok 2 (dopełnianie do czterech):** Od tego momentu po każdym ruchu przeciwnika pierwszy gracz zabiera tyle kamyków, by **suma obu ruchów wynosiła $4$**:
  - przeciwnik bierze $1$ → my bierzemy $3$,
  - przeciwnik bierze $2$ → my bierzemy $2$,
  - przeciwnik bierze $3$ → my bierzemy $1$.

Liczba kamyków spada po każdej parze ruchów dokładnie o $4$: ze stanu $12$ trafiamy na $8$, potem na $4$, a w ostatniej rundzie na $0$! Pierwszy gracz **zawsze** zabiera ostatni kamyk!

```callout
kind: definicja
title: Strategia wygrywająca
text: 'Strategia wygrywająca to kompletny, jednoznaczny przepis na ruch w każdej możliwej sytuacji w grze, który **gwarantuje zwycięstwo** niezależnie od tego, jakie ruchy wykona przeciwnik.'
```

## Obalanie fałszywych hipotez kontrprzykładem i uogólnienie reguły

Podczas gry próbnej w klasie często pojawiają się głośne tezy. W matematyce, żeby obalić ogólne twierdzenie typu *„Zawsze zachodzi...”*, nie trzeba pisać długiego wypracowania – wystarczy wskazać **jeden konkretny kontrprzykład**!

- **Fałszywa hipoteza 1:** *„W grze w zabieranie 1, 2 lub 3 kamyków zawsze wygrywa osoba, która zaczyna.”*
  **Kontrprzykład:** Weźmy **$N = 12$ kamyków** (albo nawet $N = 4$). Pierwszy gracz musi zostawić $11$, $10$ lub $9$ kamyków, a wtedy drugi gracz dopełnia jego ruch do $4$ (zostawiając $8$, potem $4$, potem $0$) i **zawsze wygrywa drugi gracz**!

- **Fałszywa hipoteza 2:** *„Najlepiej w każdym ruchu zabierać maksymalną liczbę kamyków, czyli 3.”*
  **Kontrprzykład:** Gdy na stole leży **$10$ kamyków**, zabranie $3$ zostawia przeciwnikowi $7$. Przeciwnik zabiera wtedy $3$ i zostawia nam przegrywające $4$! Jedyny wygrywający ruch przy $10$ kamykach to wzięcie **2 kamyków** (żeby oddać przeciwnikowi wielokrotność czwórki, czyli $8$).

### Uogólnienie na N kamyków i ruch od 1 do k

A co się stanie, gdy zmienimy zasady i pozwolimy zabierać w jednej turze od **$1$ do $k$** kamyków (np. od $1$ do $4$ albo od $1$ do $5$)?

Zauważmy, jak działała para ruchów w grze z ruchem $1, 2, 3$: dla dowolnego ruchu przeciwnika $x \in \{1, 2, 3\}$ mogliśmy odpowiedzieć ruchem $4 - x$, bo $4 - x$ też należało do $\{1, 2, 3\}$.

W grze z ruchem od $1$ do $k$ potrafimy zawsze dopełnić ruch przeciwnika $x$ do liczby **$k + 1$** (odpowiadając ruchem $(k + 1) - x$). Dlatego:

```callout
kind: zapamietaj
title: 'Ogólna strategia dla N kamyków i ruchu od 1 do k'
text: 'Pozycjami przegrywającymi (P) są wszystkie **wielokrotności liczby $k + 1$** (czyli $0$, $k + 1$, $2(k + 1)$, ...). Jeśli $N$ **nie dzieli się** przez $k + 1$, wygrywa **pierwszy gracz** – w pierwszym ruchu zabiera **resztę z dzielenia $N$ przez $k + 1$**, a potem dopełnia każdy ruch przeciwnika do $k + 1$. Jeśli $N$ **dzieli się** przez $k + 1$, strategię wygrywającą ma **drugi gracz**!'
```

Sprawdźmy ten wzór na dwóch przykładach:
- **$N = 20$ kamyków, ruch od $1$ do $4$:** kluczowa liczba to $k + 1 = 5$. Ponieważ $20$ dzieli się przez $5$ bez reszty, strategię wygrywającą ma **drugi gracz** (dopełnia każdy ruch pierwszego do $5$).
- **$N = 23$ kamyki, ruch od $1$ do $4$:** $23 = 4 \cdot 5 + 3$ (reszta $3$). Strategię wygrywającą ma **pierwszy gracz** – najpierw zabiera **$3$ kamyki** (zostawiając $20$), a potem dopełnia każdy ruch przeciwnika do $5$!

## Gra 2: Ryzykowna runda z kostkami – matematyka lepszej decyzji

Nie w każdej grze da się wygrać w $100\%$ – w grach planszowych z kostkami pojawia się **losowość**. Ale matematyka nadal daje ogromną przewagę: pozwala policzyć, **która decyzja daje największą szansę wygranej**!

Wyobraź sobie finał gry przygodowej. Aby otworzyć skrzynię ze skarbem, musisz wybrać **dokładnie jedną** z trzech akcji:

- **Opcja A (jeden rzut kostką):** wygrywasz, jeśli wypadnie **$5$ lub $6$**.
- **Opcja B (dwa rzuty kostką – liczy się suma):** wygrywasz, jeśli suma oczek będzie równa **co najmniej $9$** (czyli $9$, $10$, $11$ lub $12$).
- **Opcja C (dwa rzuty kostką – polowanie na szóstkę):** wygrywasz, jeśli na **co najmniej jednej** kostce wypadnie **$6$**.

Zanim spojrzysz na obliczenia, zgadnij w zespole: **która opcja jest najlepsza?** Wiele osób stawia na Opcję C („przecież mam aż dwie szanse na szóstkę, to chyba tyle samo co $\frac{1}{6} + \frac{1}{6} = \frac{2}{6}$!”). Sprawdźmy to dokładnie na wspólnym mianowniku $36$!

```scene
model: matematyka/drzewko-i-tabelka-losowania
title: Która opcja otworzy skrzynię?
caption: 'Wybierz opcję: A – jedna kostka, B i C – dwie kostki (tabelka 6 × 6 sum oczek). Pola wygrywające są podświetlone. Serią rzutów sprawdzisz, jak często każda opcja wygrywa.'
height: 470
params: { widok: symulator, doswiadczenie: kostka, zdarzenie: 5-lub-6, dopelnienie: false, ukryj: false, proby: 0 }
controls:
  - id: zdarzenie
    label: Opcja
    type: choice
    options: [{ value: 5-lub-6, label: 'A: 5 lub 6' }, { value: suma-min-9, label: 'B: suma ≥ 9' }, { value: szostka-min-1, label: 'C: co najmniej jedna 6' }]
  - { id: dopelnienie, label: Pokaż dopełnienie, type: toggle, value: false }
steps:
  - title: Najpierw zgadnij
    text: 'Prawdopodobieństwa są zakryte. Wybieraj opcje i rób serie po 1000 rzutów. Która częstość wygranej wychodzi największa?'
    state: { zdarzenie: szostka-min-1, ukryj: true, dopelnienie: false, proby: 0 }
  - title: 'Opcja A: jedna kostka'
    text: 'Wygrywa 5 lub 6 – dwa wyniki z sześciu: $P = \frac{2}{6} = \frac{1}{3} = \frac{12}{36}$.'
    state: { zdarzenie: 5-lub-6, ukryj: false, dopelnienie: false, proby: 0 }
  - title: 'Opcja B: suma co najmniej 9'
    text: 'Prawy dolny róg tabelki: $4 + 3 + 2 + 1 = 10$ pól z 36, czyli $P = \frac{10}{36} = \frac{5}{18}$.'
    state: { zdarzenie: suma-min-9, ukryj: false, dopelnienie: false, proby: 0 }
  - title: 'Opcja C: co najmniej jedna szóstka'
    text: 'Ostatni wiersz i ostatnia kolumna. Pole (6, 6) należy do obu, więc liczymy je raz: $6 + 6 - 1 = 11$ pól.'
    state: { zdarzenie: szostka-min-1, ukryj: false, dopelnienie: false, proby: 0 }
  - title: Opcja C przez dopełnienie
    text: 'Fioletowe pola to brak szóstki: $5 \cdot 5 = 25$. Zatem $P = 1 - \frac{25}{36} = \frac{11}{36}$ – mniej niż $\frac{12}{36}$ w opcji A.'
    state: { zdarzenie: szostka-min-1, ukryj: false, dopelnienie: true, proby: 0 }
  - title: Sprawdź serią
    text: 'Po 1000 rzutach częstość opcji A jest blisko $0{,}33$. Przełącz na C i B, zrób serie i porównaj. Przy tak bliskich szansach ($\frac{12}{36}$ i $\frac{11}{36}$) potrzeba bardzo wielu rzutów, żeby różnica była pewna.'
    state: { zdarzenie: 5-lub-6, ukryj: false, dopelnienie: false, proby: 1000 }
parts:
  - id: zdarzenie
    name: Opcja
    text: 'Która akcja i ile jest wszystkich wyników: 6 przy jednej kostce, 36 par przy dwóch.'
  - id: wyniki
    name: Wyniki
    text: 'Ścianki kostki albo tabelka 6 × 6 sum oczek. Podświetlone – wyniki wygrywające.'
  - id: czestosc
    name: Częstość wygranej
    text: 'W ilu rzutach skrzynia by się otworzyła, przez liczbę rzutów.'
  - id: prawdopodobienstwo
    name: Prawdopodobieństwo wygranej
    text: 'Dokładny ułamek: wyniki wygrywające przez wszystkie wyniki.'
  - id: wykres
    name: Wykres częstości
    text: 'Częstość po kolejnych rzutach i przerywana linia $P(A)$.'
  - id: losowanie
    name: Rzuty
    text: 'Jeden rzut albo seria; „↺” – nowe losowanie.'
```

```derivation
title: 'Porównanie szans wygranej w opcjach A, B i C'
intro: 'Obliczamy dokładne prawdopodobieństwo każdej z trzech opcji i sprowadzamy wyniki do wspólnego mianownika $36$, aby wskazać najlepszą decyzję.'
idea: 'Gdy wszystkie wyniki są jednakowo możliwe, $P = \frac{\text{liczba wyników sprzyjających}}{\text{liczba wszystkich wyników}}$. Jedna kostka ma $6$ wyników, a dwa rzuty – $6 \cdot 6 = 36$ par (reguła mnożenia). Ułamki o wspólnym mianowniku $36$ porównujemy po licznikach.'
parts:
  - label: 'Opcja A: jeden rzut, wynik $5$ lub $6$'
    steps:
      - text: 'Wygrywają $2$ ścianki z $6$:'
        eq: 'P(A) = \frac{2}{6} = \frac{1}{3}'
        op: 'Rozszerzamy do mianownika $36$: licznik i mianownik razy $12$'
        why: 'Rozszerzanie nie zmienia wartości ułamka, a wspólny mianownik $36$ pozwala porównać Opcję A z opcjami na dwie kostki.'
    final: 'P(A) = \frac{12}{36} \approx 33{,}3\%'
  - label: 'Opcja B: dwa rzuty, suma co najmniej $9$'
    steps:
      - text: 'Sprzyjające pary: suma $9$ – $(3,6), (4,5), (5,4), (6,3)$; suma $10$ – $(4,6), (5,5), (6,4)$; suma $11$ – $(5,6), (6,5)$; suma $12$ – $(6,6)$. Pary $(4,5)$ i $(5,4)$ to różne wyniki (inna liczba na pierwszej kostce), więc liczymy obie. Razem $4 + 3 + 2 + 1 = 10$ par z $36$:'
        eq: 'P(B) = \frac{10}{36}'
        op: 'Skracamy przez $2$ i zamieniamy na procent'
        why: 'Skrócenie nie zmienia wartości ułamka. Procent to setne części: $\frac{5}{18} = 5 : 18 \approx 0{,}278$, czyli około $27{,}8\%$.'
    final: 'P(B) = \frac{5}{18} \approx 27{,}8\%'
  - label: 'Opcja C: co najmniej jedna szóstka'
    idea: 'Zdarzenie przeciwne: łatwiej policzyć pary bez żadnej szóstki i odjąć je od wszystkich – liczenie wprost groziłoby policzeniem pary $(6, 6)$ dwa razy.'
    steps:
      - text: 'Bez szóstki: na każdej kostce jedna z $5$ liczb $1$–$5$:'
        eq: '5 \cdot 5 = 25'
        op: 'Odejmujemy od wszystkich $36$ par'
        why: 'Każda para albo nie ma szóstki, albo ma co najmniej jedną – trzeciej możliwości nie ma. Reszta par to więc dokładnie pary z szóstką.'
      - eq: '36 - 25 = 11'
        op: 'Dzielimy przez liczbę wszystkich par'
    final: 'P(C) = \frac{11}{36} \approx 30{,}6\%'
result: 'Największą szansę daje **Opcja A** ($\frac{12}{36} \approx 33{,}3\%$), drugą **Opcja C** ($\frac{11}{36} \approx 30{,}6\%$), a najmniejszą **Opcja B** ($\frac{10}{36} \approx 27{,}8\%$).'
```

| Decyzja w grze | Dokładny ułamek | Wspólny mianownik 36 | Procent | Ranking |
|---|---|---|---|---|
| **Opcja A:** 1 kostka, wynik $5$ lub $6$ | $\frac{1}{3}$ | $\frac{12}{36}$ | ok. $33{,}3\%$ | **1. miejsce (najlepsza!)** |
| **Opcja C:** 2 kostki, co najmniej jedna $6$ | $\frac{11}{36}$ | $\frac{11}{36}$ | ok. $30{,}6\%$ | 2. miejsce |
| **Opcja B:** 2 kostki, suma $\ge 9$ | $\frac{5}{18}$ | $\frac{10}{36}$ | ok. $27{,}8\%$ | 3. miejsce |

```callout
kind: ciekawostka
title: Dlaczego dwa rzuty na szóstkę NIE dają szansy 2/6?
text: 'Jeśli dodamy $6$ par z szóstką na pierwszej kostce i $6$ par z szóstką na drugiej kostce, otrzymamy $12$ – ale para **$(6, 6)$ została wtedy policzona DWA razy**! Po odjęciu dubla zostaje dokładnie $11$ par, czyli $\frac{11}{36} < \frac{12}{36}$. Dlatego pojedynczy rzut z wygraną na $5$ lub $6$ bije dwa rzuty polujące na szóstkę!'
```

## Zadania badawcze dla zespołów

```reveal
title: Wyzwanie zespołowe 1 – odwrotna gra w kamyki (kto bierze ostatni, PRZEGRYWA!)
prompt: 'Zmieniamy jedną zasadę w Grze 1: na stole leży **15 kamyków**, wolno brać **1, 2 lub 3 kamyki**, ale tym razem osoba, która zabierze ostatni kamyk, **PRZEGRYWA**. Zbadajcie tę grę metodą cofania się od końca: jakie są pozycje przegrywające (P), kto wygrywa przy 15 kamykach i jaki musi wykonać pierwszy ruch?'
hint: 'Zacznijcie od 1 kamyka! Jeśli na stole został dokładnie 1 kamyk i jest Twoja kolej, musisz go wziąć i przegrywasz – więc stan 1 jest teraz pozycją P!'
answer: |
  Cofamy się od końca:
  - **Stan $1$:** musisz zabrać ostatni kamyk i przegrywasz → **P**.
  - **Stany $2, 3, 4$:** zabierasz odpowiednio $1, 2$ lub $3$ kamyki i zostawiasz przeciwnikowi dokładnie $1$ kamyk → **W**.
  - **Stan $5$:** każdy ruch ($1, 2$ lub $3$) oddaje przeciwnikowi stan $4, 3$ lub $2$ (same W) → **P**.
  - Kolejne pozycje przegrywające (P) pojawiają się co $4$: **$1, 5, 9, 13, 17, \dots$** (czyli liczby dające resztę $1$ przy dzieleniu przez $4$!).

  Dla **$15$ kamyków**: strategię wygrywającą ma **pierwszy gracz**! W pierwszym ruchu zabiera **2 kamyki** (zostawiając przeciwnikowi przegrywające **$13$**), a następnie dopełnia każdy ruch przeciwnika do $4$, prowadząc stos kolejno przez $13 \to 9 \to 5 \to 1$. Przeciwnik musi wziąć ostatni kamyk i przegrywa!
```

```reveal
title: Wyzwanie zespołowe 2 – pojedynek trzech decyzji losowych
prompt: 'W nowej grze planszowej możesz wybrać jedną z trzech akcji dających dodatkowe punkty: (X) w dwóch rzutach symetryczną monetą wypadną dwie takie same strony; (Y) w jednym rzucie kostką wypadnie liczba większa od $2$; (Z) w dwóch rzutach kostką suma oczek wyniesie $6$, $7$ albo $8$. Oblicz dokładne prawdopodobieństwo każdej akcji i ułóż je od najbardziej opłacalnej do najmniej opłacalnej.'
hint: 'Dla akcji (Z) odczytaj z tabelki $6 \times 6$, ile par daje sumę 6, ile 7, a ile 8.'
idea: 'Dla każdej akcji $P = \frac{\text{wyniki sprzyjające}}{\text{wszystkie wyniki}}$ – wszystkie wyniki są jednakowo możliwe. Dwa rzuty dają pary wyników; ich liczbę daje reguła mnożenia: moneta $2 \cdot 2 = 4$, kostka $6 \cdot 6 = 36$. Procenty ułatwią porównanie.'
parts:
  - label: '(X) dwa rzuty monetą, dwie takie same strony'
    steps:
      - text: 'Wszystkie wyniki: $(O, O)$, $(O, R)$, $(R, O)$, $(R, R)$. Dwie takie same strony to $(O, O)$ i $(R, R)$:'
        eq: 'P(X) = \frac{2}{4}'
        op: 'Skracamy przez $2$'
        why: '$(O, R)$ i $(R, O)$ to dwa różne wyniki – orzeł w pierwszym albo w drugim rzucie. Dlatego wszystkich wyników jest $4$, a nie $3$.'
    final: 'P(X) = \frac{1}{2} = 50\%'
  - label: '(Y) jeden rzut kostką, więcej niż $2$'
    steps:
      - text: 'Liczby większe od $2$ to $3$, $4$, $5$, $6$ – $4$ wyniki z $6$:'
        eq: 'P(Y) = \frac{4}{6}'
        op: 'Skracamy przez $2$ i zamieniamy na procent'
        why: 'Skrócenie nie zmienia wartości ułamka, a $\frac{2}{3} = 2 : 3 \approx 0{,}667$, czyli około $66{,}7\%$.'
    final: 'P(Y) = \frac{2}{3} \approx 66{,}7\%'
  - label: '(Z) dwa rzuty kostką, suma $6$, $7$ lub $8$'
    steps:
      - text: 'Suma $6$: $(1,5), (2,4), (3,3), (4,2), (5,1)$ – $5$ par; suma $7$: od $(1,6)$ do $(6,1)$ – $6$ par; suma $8$: od $(2,6)$ do $(6,2)$ – $5$ par. Łącznie $5 + 6 + 5 = 16$ par z $36$:'
        eq: 'P(Z) = \frac{16}{36}'
        op: 'Skracamy przez $4$ i zamieniamy na procent'
        why: '$16$ i $36$ dzielą się przez $4$, więc $\frac{16}{36} = \frac{4}{9}$, a $4 : 9 \approx 0{,}444$.'
    final: 'P(Z) = \frac{4}{9} \approx 44{,}4\%'
result: 'Kolejność od najbardziej do najmniej opłacalnej akcji: **Y** ($66{,}7\%$) > **X** ($50\%$) > **Z** ($44{,}4\%$).'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: strategie, uogólnienia i decyzje w grach'
questions:
  - question: 'W grze w zabieranie 1, 2 lub 3 kamyków (wygrywa ten, kto weźmie ostatni) na stole leży 18 kamyków. Kto ma strategię wygrywającą i jaki powinien być jego pierwszy ruch?'
    options:
      - text: 'Pierwszy gracz – powinien zabrać 2 kamyki (zostawiając 16).'
        correct: true
      - text: 'Pierwszy gracz – powinien zabrać 3 kamyki (zostawiając 15).'
        feedback: 'Jeśli zostawisz 15, przeciwnik zabierze 3 kamyki i zostawi Ci przegrywające 12!'
      - text: 'Drugi gracz – niezależnie od ruchu pierwszego.'
        feedback: 'Drugi gracz wygrywa tylko wtedy, gdy początkowa liczba kamyków jest wielokrotnością 4, a 18 nie dzieli się przez 4.'
      - text: 'Pierwszy gracz – powinien zabrać 1 kamyk (zostawiając 17).'
        feedback: '17 nie jest wielokrotnością 4 – przeciwnik weźmie 1 kamyk i zepchnie Cię na przegrywające 16.'
    explanation: 'Pozycje przegrywające to wielokrotności 4 ($4, 8, 12, 16, \dots$). Z $18$ kamyków pierwszy gracz zabiera resztę z dzielenia $18$ przez $4$, czyli $2$, zostawiając przeciwnikowi $16$.'
  - question: 'Zmieniamy zasady: w jednej turze wolno zabrać 1, 2, 3, 4 albo 5 kamyków (kto weźmie ostatni, wygrywa). Dla której z poniższych liczb kamyków strategię wygrywającą ma DRUGI gracz?'
    options:
      - text: '24 kamyki'
        correct: true
      - text: '20 kamyków'
        feedback: 'Przy ruchu od $1$ do $k = 5$ kluczową liczbą jest $k + 1 = 6$. Liczba 20 nie dzieli się przez 6.'
      - text: '25 kamyków'
        feedback: '25 daje resztę 1 z dzielenia przez 6, więc pierwszy gracz zabiera 1 kamyk i wygrywa!'
      - text: '15 kamyków'
        feedback: '15 nie jest wielokrotnością $k + 1 = 6$.'
    explanation: 'Gdy wolno zabierać od $1$ do $k = 5$ kamyków, pozycje przegrywające to wielokrotności $k + 1 = 6$. Spośród podanych liczb tylko $24$ dzieli się przez $6$.'
  - question: 'Który przykład jest poprawnym KONTRPRZYKŁADEM obalającym zdanie: „Jeśli na stole jest parzysta liczba kamyków i wolno brać 1, 2 lub 3 kamyki (kto weźmie ostatni, wygrywa), to zawsze wygrywa drugi gracz”?'
    options:
      - text: 'Gra z 6 kamykami – pierwszy gracz bierze 2 kamyki, zostawia 4 i wygrywa.'
        correct: true
      - text: 'Gra z 8 kamykami – wygrywa drugi gracz.'
        feedback: 'To przykład POTWIERDZAJĄCY zdanie, a nie kontrprzykład!'
      - text: 'Gra z 7 kamykami – pierwszy gracz bierze 3 kamyki i wygrywa.'
        feedback: 'Liczba 7 jest nieparzysta, więc nie spełnia warunku z twierdzenia („parzysta liczba kamyków”).'
      - text: 'Gra z 12 kamykami – wygrywa drugi gracz.'
        feedback: 'Dla 12 kamyków zdanie jest prawdziwe – kontrprzykład musi pokazać sytuację, w której zdanie jest FAŁSZYWE.'
    explanation: 'Kontrprzykład musi spełniać założenie (parzysta liczba kamyków), ale obalać wniosek (wygrywa pierwszy, nie drugi). Liczba $6$ jest parzysta, a mimo to pierwszy gracz wygrywa, biorąc $2$ kamyki.'
  - question: 'W grze losowej możesz wybrać: (I) rzut jedną kostką – wygrywasz, gdy wypadnie liczba podzielna przez 3; albo (II) dwa rzuty kostką – wygrywasz, gdy suma oczek wyniesie 6 lub 8. Która decyzja daje większe szanse wygranej?'
    options:
      - text: 'Decyzja (I) – daje szansę $\frac{12}{36}$, a decyzja (II) daje $\frac{10}{36}$.'
        correct: true
      - text: 'Decyzja (II) – daje szansę $\frac{14}{36}$, a decyzja (I) daje $\frac{12}{36}$.'
        feedback: 'Policz pary dla sumy 6 (5 par) i sumy 8 (5 par): razem $5 + 5 = 10$ par z 36, nie 14!'
      - text: 'Obie decyzje dają dokładnie taką samą szansę $\frac{1}{3}$.'
        feedback: 'Decyzja (I) ma szansę $\frac{2}{6} = \frac{12}{36}$, natomiast decyzja (II) ma szansę $\frac{5 + 5}{36} = \frac{10}{36}$.'
      - text: 'Decyzja (II) – bo dwa rzuty zawsze zwiększają szansę wygranej.'
        feedback: 'Liczba rzutów sama w sobie nie decyduje o przewadze – zawsze liczymy dokładny ułamek $\frac{m}{n}$!'
    explanation: |
      W decyzji (I) sprzyjają wyniki $\{3, 6\}$, więc po rozszerzeniu do mianownika $36$:

      $$
      P(\text{I}) = \frac{2}{6} = \frac{12}{36}
      $$

      W decyzji (II) suma $6$ ma $5$ par i suma $8$ ma $5$ par:

      $$
      P(\text{II}) = \frac{5 + 5}{36} = \frac{10}{36}
      $$

      Ponieważ $\frac{12}{36} > \frac{10}{36}$, bardziej opłaca się decyzja (I).
  - question: 'W grze z ruchem 1 lub 2 kamyki (kto weźmie ostatni, wygrywa) na stole leży 17 kamyków. Ile kamyków musi zabrać w pierwszym ruchu gracz rozpoczynający, aby zagwarantować sobie zwycięstwo?'
    options:
      - text: '2 kamyki'
        correct: true
      - text: '1 kamyk'
        feedback: 'Zostawisz wtedy 16 kamyków, a 16 nie dzieli się przez $k + 1 = 3$ – przeciwnik weźmie 1 kamyk i zepchnie Cię na 15!'
      - text: '3 kamyki'
        feedback: 'W tej grze wolno zabierać tylko 1 lub 2 kamyki – zabranie 3 jest ruchem niedozwolonym!'
      - text: 'Nie da się wygrać jako pierwszy gracz.'
        feedback: 'Przy ruchu 1–2 pozycje przegrywające to wielokrotności 3. Ponieważ 17 nie dzieli się przez 3, pierwszy gracz ma wygrywający ruch!'
    explanation: 'Dla $k = 2$ kluczowa liczba to $k + 1 = 3$. Dzielimy $17 = 5 \cdot 3 + 2$, więc pierwszy gracz zabiera $2$ kamyki (zostawiając $15$) i potem dopełnia każdy ruch przeciwnika do $3$.'
```

## Podsumowanie

- **Analiza od końca** pozwala rozpracować grę strategiczną krok po kroku – dzieląc stany na **pozycje wygrywające (W)** i **pozycje przegrywające (P)**.
- W grze z $N$ kamykami i ruchem od $1$ do $k$ (wygrywa biorący ostatni) pozycjami przegrywającymi są **wielokrotności $k + 1$** – to eleganckie **uogólnienie** z przypadków szczególnych.
- Fałszywą hipotezę strategiczną obalamy jednym konkretnym **kontrprzykładem**, który spełnia założenia, ale prowadzi do innego wniosku.
- W grach losowych (z kostkami czy monetami) intuicja potrafi zwieść (np. $\frac{11}{36} < \frac{12}{36}$!) – prawdziwą przewagę daje obliczenie i porównanie dokładnych prawdopodobieństw.
