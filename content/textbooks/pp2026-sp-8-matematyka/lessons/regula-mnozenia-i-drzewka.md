---
title: "Reguła mnożenia: jak zliczać pary bez wypisywania wszystkiego"
requirements: ["kl7-8.1.11"]
minutes: 45
status: szkic
goals:
  - 'zrozumiesz, kiedy wybory mnożymy, a kiedy dodajemy, i zobaczysz to na drzewku możliwości oraz w tabelce par,'
  - 'zastosujesz regułę mnożenia do zliczania zestawów, tras, kodów PIN oraz liczb dwucyfrowych,'
  - 'opanujesz zliczanie liczb z powtarzaniem cyfr i bez powtarzania oraz unikniesz pułapki z zerem na pierwszym miejscu.'
keywords: [reguła mnożenia, drzewko możliwości, zliczanie par, kombinatoryka, liczby dwucyfrowe, kody PIN]
---

## Zupa i drugie danie: dodać czy pomnożyć?

Wyobraź sobie szkolną stołówkę w piątek. Na tablicy wisi menu: do wyboru są **3 zupy** (pomidorowa, rosół, żurek) oraz **4 drugie dania** (pierogi, kotlet, makaron, ryba). Każdy uczeń zamawia **jedną zupę i jedno drugie danie**.

Ile różnych dwudaniowych zestawów można w ten sposób skomponować?

Pierwszy odruch podpowiada czasem: „$3 + 4 = 7$”. Chwileczkę – siedem zestawów to stanowczo za mało! Spójrz, dlaczego:

- Do samej **pomidorowej** można dobrać dowolne z 4 drugich dań – to już **4 zestawy**.
- Do **rosołu** znowu pasuje każde z 4 drugich dań – kolejne **4 zestawy**.
- Do **żurku** tak samo – jeszcze **4 zestawy**.

Łącznie mamy więc $4 + 4 + 4$, czyli $3 \cdot 4 = 12$ różnych obiadów! Kiedy dokonujemy **dwóch kolejnych wyborów** (najpierw pierwszy element pary, a *potem* drugi), liczby możliwości **mnożymy**, a nie dodajemy.

## Od drzewka możliwości i tabelki do reguły mnożenia

Zanim użyjemy szybkiego wzoru, warto **zobaczyć** wszystkie pary. Są na to dwa świetne sposoby: **drzewko możliwości** oraz **tabelka par**.

```scene
model: matematyka/drzewko-i-tabelka-losowania
title: Drzewko możliwości – zupa i drugie danie
caption: 'Drzewko rośnie etapami: najpierw gałęzie zup, potem z końca każdej z nich gałęzie drugich dań. Kliknij końcówkę albo pole tabelki – zobaczysz, który to zestaw. Suwakami zmienisz menu.'
height: 470
params: { widok: drzewko, temat: obiad, m: 3, n: 4, etap: 3 }
controls:
  - { id: m, label: Zupy, type: slider, min: 1, max: 4, step: 1, value: 3 }
  - { id: n, label: Drugie dania, type: slider, min: 1, max: 5, step: 1, value: 4 }
  - id: widok
    label: Rysunek
    type: choice
    options: [{ value: drzewko, label: drzewko }, { value: tabelka, label: tabelka par }]
steps:
  - title: Punkt startowy
    text: 'Zaczynamy od jednej kropki – jeszcze nic nie wybraliśmy. Pierwszy wybór to **zupa**.'
    state: { widok: drzewko, m: 3, n: 4, etap: 0 }
  - title: Trzy gałęzie zup
    text: 'Z punktu startowego wychodzą **3 gałęzie**: pomidorowa, rosół i żurek. Na razie są tylko 3 możliwości.'
    state: { widok: drzewko, m: 3, n: 4, etap: 1 }
  - title: Z każdej gałęzi – cztery dania
    text: 'Od końca **każdej** zupy odchodzą 4 gałęzie drugich dań. Gałęzie się mnożą: 3 grupy po 4 końcówki.'
    state: { widok: drzewko, m: 3, n: 4, etap: 2 }
  - title: Policz końcówki
    text: 'Każda końcówka to jeden obiad, a numery po prawej je liczą: $3 \cdot 4 = 12$. Zestaw nr 7 to rosół i makaron – kliknij inne końcówki.'
    state: { widok: drzewko, m: 3, n: 4, etap: 2, zaznacz: 7 }
  - title: Ten sam obraz w tabelce
    text: 'Wiersze to zupy, kolumny to drugie dania. Pól jest $3 \cdot 4 = 12$ – tyle samo co końcówek drzewka, z tymi samymi numerami.'
    state: { widok: tabelka, m: 3, n: 4, etap: 2, zaznacz: 7 }
  - title: Twoja kolej
    text: 'Zmień suwakami liczbę zup i drugich dań. Końcówek drzewka (i pól tabelki) jest zawsze tyle, ile wynosi **iloczyn** obu liczb.'
    state: { widok: drzewko, m: 2, n: 5, etap: 2 }
parts:
  - id: wzor
    name: Reguła mnożenia
    text: 'Liczba zup (niebieska) razy liczba drugich dań (fioletowa) daje liczbę zestawów (zielona).'
  - id: korzen
    name: Punkt startowy
    text: 'Stąd zaczynamy wybierać. Każda droga od tej kropki do końcówki to jeden obiad.'
  - id: etap1
    name: Pierwszy wybór – zupa
    text: 'Tyle gałęzi, ile zup. Kliknij końcówkę drzewka – podświetli się cała jej droga.'
  - id: etap2
    name: Drugi wybór – drugie danie
    text: 'Z końca **każdej** gałęzi zupy wychodzi tyle samo gałęzi drugich dań – dlatego mnożymy.'
  - id: licznik
    name: Numery zestawów
    text: 'Końcówki ponumerowane po kolei. Ostatni numer to liczba wszystkich zestawów.'
```

Na drzewku możliwości zaczynamy od punktu startowego i rysujemy tyle gałęzi, ile jest wyborów w pierwszym kroku (3 zupy). Od końca *każdej* z tych gałęzi odchodzą gałęzie drugiego kroku (po 4 drugie dania). Liczba końcówek drzewka to dokładnie liczba wszystkich zestawów: $3 \cdot 4 = 12$.

Ten sam obraz daje prostokątna **tabelka par**, w której wiersze to zupy, a kolumny to drugie dania:

| Zupa \ Drugie danie | Pierogi | Kotlet | Makaron | Ryba |
|---|---|---|---|---|
| **Pomidorowa** | (pomidorowa, pierogi) | (pomidorowa, kotlet) | (pomidorowa, makaron) | (pomidorowa, ryba) |
| **Rosół** | (rosół, pierogi) | (rosół, kotlet) | (rosół, makaron) | (rosół, ryba) |
| **Żurek** | (żurek, pierogi) | (żurek, kotlet) | (żurek, makaron) | (żurek, ryba) |

Tabelka ma $3$ wiersze i $4$ kolumny, więc zawiera dokładnie $3 \cdot 4 = 12$ pól. A co, jeśli w dużej restauracji jest 15 zup i 24 drugie dania? Rysowanie 360 pól zajęłoby pół godziny, ale przecież od razu wiemy, ile ich będzie: $15 \cdot 24 = 360$.

```callout
kind: definicja
title: Reguła mnożenia
text: 'Jeżeli pierwszy element pary można wybrać na $m$ sposobów, a po każdym takim wyborze drugi element można wybrać na $n$ sposobów, to całą uporządkowaną parę można utworzyć na dokładnie $m \cdot n$ sposobów.'
```

```callout
kind: uwaga
title: Kiedy mnożyć, a kiedy dodawać?
text: 'Słowo **„i”** (wybieram pierwszy element, **a potem** drugi) prowadzi do **mnożenia**. Słowo **„albo”** (wybieram jedną z wykluczających się opcji, np. zupę **albo** samo drugie danie) prowadzi do **dodawania**: gdyby w stołówce wolno było wziąć tylko jedną potrawę, mielibyśmy $3 + 4 = 7$ możliwości.'
```

## Trasy A → B → C, kody i PIN-y

Reguła mnożenia pojawia się wszędzie tam, gdzie budujemy wynik etap po etapie. Zobacz trzy klasyczne przykłady.

### Przykład 1: Trasy rowerowe z A do C przez B

```scene
model: matematyka/drzewko-i-tabelka-losowania
title: Trasy z A do C
caption: 'Drzewko tras: najpierw ścieżka z A do B, potem droga z B do C. Przerywane gałęzie to obwodnice – prosto z A do C, bez B. Kliknij końcówkę, żeby zobaczyć całą trasę.'
height: 470
params: { widok: drzewko, temat: trasy, m: 3, n: 5, obwodnice: 2, etap: 3 }
controls:
  - { id: m, label: 'Ścieżki A → B', type: slider, min: 1, max: 4, step: 1, value: 3 }
  - { id: n, label: 'Drogi B → C', type: slider, min: 1, max: 5, step: 1, value: 5 }
  - { id: obwodnice, label: 'Obwodnice A → C', type: slider, min: 0, max: 2, step: 1, value: 2 }
steps:
  - title: 'Pierwszy etap: A → B'
    text: 'Z A do B prowadzą **3 ścieżki** – to 3 gałęzie drzewka.'
    state: { m: 3, n: 5, obwodnice: 2, etap: 1 }
  - title: 'Drugi etap: B → C'
    text: 'Po **każdej** ścieżce stoimy w B i wybieramy jedną z **5 dróg**. Trasa przez B to para (ścieżka, droga): $3 \cdot 5 = 15$.'
    state: { m: 3, n: 5, obwodnice: 2, etap: 2 }
  - title: Albo prosto do C
    text: 'Dwie obwodnice omijają B – to osobne, przerywane gałęzie. Jedziemy przez B **albo** obwodnicą, więc dodajemy: $15 + 2 = 17$.'
    state: { m: 3, n: 5, obwodnice: 2, etap: 3 }
  - title: Jedna trasa
    text: 'Trasa nr 8 to ścieżka 2, a potem droga 3. Kliknij końcówkę nr 16 – obwodnica nie ma drugiego wyboru.'
    state: { m: 3, n: 5, obwodnice: 2, etap: 3, zaznacz: 8 }
  - title: Twoja kolej
    text: 'Zmień liczbę ścieżek, dróg i obwodnic. Etapy jednej trasy („i potem”) mnożymy, a rozłączne warianty („albo”) dodajemy.'
    state: { m: 2, n: 4, obwodnice: 1, etap: 3 }
parts:
  - id: wzor
    name: Liczba tras
    text: 'Ścieżki razy drogi – to trasy przez B. Obwodnice dodajemy, bo to inny wariant podróży.'
  - id: korzen
    name: Start w A
    text: 'Każda droga od A do końcówki drzewka to jedna trasa do C.'
  - id: etap1
    name: 'Ścieżki A → B'
    text: 'Pierwszy etap podróży. Po każdej ścieżce jesteśmy w B.'
  - id: etap2
    name: 'Drogi B → C'
    text: 'Drugi etap. Z B zawsze jest tyle samo dróg, niezależnie od tego, którą ścieżką przyjechaliśmy.'
  - id: obwodnice
    name: Obwodnice
    text: 'Prosto z A do C, bez przejazdu przez B – jeden etap zamiast dwóch.'
  - id: licznik
    name: Numery tras
    text: 'Ostatni numer to liczba wszystkich tras.'
```
Z miasteczka $A$ do $B$ prowadzą **3 ścieżki rowerowe**, a z $B$ do $C$ – **5 dróg**. Ile różnych tras prowadzi z $A$ do $C$ przez $B$? A ile będzie wszystkich tras, jeśli między $A$ i $C$ zbudowano dodatkowo **2 bezpośrednie obwodnice** omijające $B$?

```derivation
title: 'Przykład 1 – trasy rowerowe z A do C'
intro: 'Najpierw zliczamy trasy dwuetapowe prowadzące przez miasteczko $B$, a potem dokładamy bezpośrednie obwodnice.'
idea: 'Reguła mnożenia: gdy wybieramy w dwóch etapach i każdą drogę pierwszego etapu można połączyć z każdą drogą drugiego, liczby możliwości mnożymy. Gdy zaś jedziemy jedną trasą **albo** drugą, liczby tras dodajemy.'
parts:
  - label: 'a) trasy przez $B$'
    idea: 'Każdą z $3$ ścieżek z $A$ do $B$ możemy połączyć z każdą z $5$ dróg z $B$ do $C$ – to $3$ grupy po $5$ tras.'
    final: '3 \cdot 5 = 15'
  - label: 'b) wszystkie trasy z $A$ do $C$'
    steps:
      - text: 'Tras przez $B$ jest $15$, a obwodnic – $2$.'
        op: 'Dodajemy obie grupy'
        why: 'Do $C$ jedziemy przez $B$ **albo** obwodnicą – żadna trasa nie jest naraz jedną i drugą. Takie wykluczające się grupy po prostu dodajemy.'
    final: '15 + 2 = 17'
result: 'Przez miasteczko $B$ prowadzi **$15$ tras**, a razem z dwiema obwodnicami z $A$ do $C$ można dotrzeć na **$17$ sposobów**.'
```

### Przykład 2: Kod do szafki i PIN w telefonie
Szkolna szafka ma zamek na **jedną literę** ze zbioru $\{A, B, C, D\}$ i **jedną cyfrę** ze zbioru $\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\}$. A ile istnieje **dwucyfrowych kodów PIN** (od $00$ do $99$) – z powtarzaniem cyfr i bez powtarzania? W kodzie PIN zero na pierwszym miejscu jest jak najbardziej legalne – kod `07` działa tak samo dobrze jak `70`!

```derivation
title: 'Przykład 2 – kody do szafki i dwucyfrowe kody PIN'
idea: 'Reguła mnożenia: jeśli pierwszy wybór można zrobić na $m$ sposobów, a przy każdym z nich drugi – na $n$ sposobów, to obu wyborów razem jest $m \cdot n$ (jak $m$ rzędów po $n$ krzeseł). Cyfr jest $10$ – od $0$ do $9$.'
parts:
  - label: 'a) kod do szafki: litera i cyfra'
    idea: 'Wybieramy jedną z $4$ liter, a przy każdej literze – jedną z $10$ cyfr (pamiętaj o zerze).'
    final: '4 \cdot 10 = 40'
  - label: 'b) PIN – cyfry mogą się powtarzać'
    idea: 'Pierwszą cyfrę wybieramy na $10$ sposobów i drugą też na $10$. Cyfrę wolno powtórzyć, a zero na początku kodu jest dozwolone – to kod, nie liczba.'
    final: '10 \cdot 10 = 100'
  - label: 'c) PIN – cyfry nie mogą się powtarzać'
    idea: 'Na pierwsze miejsce mamy $10$ cyfr. Na drugie zostaje o jedną mniej – $9$ – bo cyfry z pierwszego miejsca nie wolno użyć ponownie.'
    final: '10 \cdot 9 = 90'
result: 'Na szafce ustawimy **$40$ kodów**, a dwucyfrowych kodów PIN istnieje **$100$** z powtarzaniem lub **$90$** o różnych cyfrach.'
```

```callout
kind: ciekawostka
title: Dlaczego 4-cyfrowy PIN w telefonie jest tak trudny do zgadnięcia?
text: 'Regułę mnożenia można stosować również do trzech, czterech i więcej etapów! W 4-cyfrowym PIN-ie każdą z czterech pozycji wybieramy na $10$ sposobów, co daje aż $10 \cdot 10 \cdot 10 \cdot 10 = 10\,000$ kombinacji. Jeśli wydłużysz PIN do 6 cyfr, liczba możliwości rośnie stokrotnie – do okrągłego miliona ($1\,000\,000$)!'
```

## Liczby dwucyfrowe: uwaga na zero i powtórzenia!

Tu kryje się najsłynniejsza pułapka całej kombinatoryki szkolnej. **Liczba dwucyfrowa to NIE to samo co dwucyfrowy PIN!**

Dlaczego? Zapis `07` jako PIN jest poprawny, ale jako liczba oznacza po prostu $7$ – czyli liczbę **jednocyfrową**. W każdej liczbie dwucyfrowej **cyfra dziesiątek nie może być zerem**!

```scene
model: matematyka/drzewko-i-tabelka-losowania
title: Tabelka par cyfr – PIN czy liczba?
caption: 'Wiersz to pierwsza cyfra (dziesiątki), kolumna – druga (jedności). Przekreślone pola odpadają. Kliknij pole, żeby sprawdzić, czy pasuje i dlaczego.'
height: 470
params: { widok: tabelka, temat: cyfry, warunek: pin }
controls:
  - id: warunek
    label: Co liczymy?
    type: choice
    options: [{ value: pin, label: kody PIN }, { value: liczba, label: liczby dwucyfrowe }, { value: liczba-rozne, label: 'o różnych cyfrach' }, { value: nieparzyste-rozne, label: 'nieparzyste o różnych cyfrach' }]
steps:
  - title: Sto kodów PIN
    text: 'W kodzie PIN każda z 10 cyfr może stać na każdym miejscu – także zero na początku. Tabelka ma $10 \cdot 10 = 100$ pól: od 00 do 99.'
    state: { warunek: pin }
  - title: Zero na początku odpada
    text: 'Jako liczba „07” to po prostu 7 – liczba jednocyfrowa. Cały wiersz zera odpada i zostaje $9 \cdot 10 = 90$ liczb dwucyfrowych.'
    state: { warunek: liczba }
  - title: Bez powtórzeń
    text: 'Gdy cyfry mają być różne, odpada jeszcze przekątna 11, 22, …, 99. W każdym wierszu zostaje 9 pól: $9 \cdot 9 = 81$. Zero wraca do gry na miejscu jedności!'
    state: { warunek: liczba-rozne }
  - title: Najpierw najostrzejszy warunek
    text: 'Liczby nieparzyste o różnych cyfrach: zostają tylko kolumny 1, 3, 5, 7, 9 (5 możliwości), a w każdej z nich – 8 pól (bez zera i bez tej samej cyfry). Razem $5 \cdot 8 = 40$.'
    state: { warunek: nieparzyste-rozne }
  - title: Twoja kolej
    text: 'Przełączaj warunki i klikaj pola, np. 70, 07 i 77. Sprawdź, dlaczego każde z nich pasuje albo odpada.'
    state: { warunek: liczba-rozne }
parts:
  - id: wzor
    name: Reguła mnożenia
    text: 'Liczba możliwości dla pierwszej pozycji razy liczba możliwości dla drugiej. Pod spodem – skąd się biorą.'
  - id: cyfry-pierwsze
    name: Pierwsza cyfra (dziesiątki)
    text: 'Numer wiersza. W liczbie dwucyfrowej nie może tu stać zero.'
  - id: cyfry-drugie
    name: Druga cyfra (jedności)
    text: 'Numer kolumny. Tu zero jest zawsze dozwolone.'
  - id: pola
    name: Pary cyfr
    text: 'Każde pole to jedna para, np. wiersz 4 i kolumna 7 to 47. Przekreślone pola nie spełniają warunku – kliknij, żeby zobaczyć dlaczego.'
```

Policzmy, ile jest liczb dwucyfrowych budowanych ze wszystkich dziesięciu cyfr $\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\}$:

1. **Cyfry mogą się powtarzać:**
   - cyfra dziesiątek: $\{1, 2, 3, 4, 5, 6, 7, 8, 9\}$ → **$9$ możliwości** (zero odpada!),
   - cyfra jedności: $\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\}$ → **$10$ możliwości**,
   - razem: $9 \cdot 10 = 90$ liczb.
   *(Szybka kontrola: liczby dwucyfrowe to $10, 11, \dots, 99$. Od $1$ do $99$ jest $99$ liczb, odejmujemy dziewięć jednocyfrowych od $1$ do $9$ i zostaje dokładnie $90$!)*

2. **Cyfry nie mogą się powtarzać (liczby o różnych cyfrach):**
   - cyfra dziesiątek: $\{1, 2, \dots, 9\}$ → **$9$ możliwości**,
   - cyfra jedności: spośród wszystkich $10$ cyfr odpada tylko ta jedna, którą już wpisano na miejscu dziesiątek (ale **zero wraca do gry**!) → **$9$ możliwości**,
   - razem: $9 \cdot 9 = 81$ liczb.
   *(Szybka kontrola: spośród $90$ liczb dwucyfrowych dokładnie $9$ ma jednakowe cyfry – są to $11, 22, 33, 44, 55, 66, 77, 88, 99$. Zatem $90 - 9 = 81$!)*

Porównaj te trzy sytuacje w jednej tabeli:

| Co zliczamy? | Wybór 1. cyfry | Wybór 2. cyfry | Wynik |
|---|---|---|---|
| Dwucyfrowy PIN (z powtarzaniem) | $10$ (może być $0$) | $10$ | $10 \cdot 10 = 100$ |
| Liczba dwucyfrowa (z powtarzaniem) | $9$ (bez $0$) | $10$ (może być $0$) | $9 \cdot 10 = 90$ |
| Liczba dwucyfrowa o różnych cyfrach | $9$ (bez $0$) | $9$ (bez 1. cyfry, ale z $0$) | $9 \cdot 9 = 81$ |

### Jak zliczać liczby z dodatkowym warunkiem?

A ile jest **dwucyfrowych liczb nieparzystych o różnych cyfrach**?

```callout
kind: wskazowka
title: Złota zasada kolejności wyboru
text: 'Jeśli jedna z pozycji ma mocniejszy warunek (np. liczba musi być nieparzysta albo podzielna przez $5$), zacznij zliczanie właśnie od **tej pozycji**!'
```

```derivation
title: 'Przykład 3 – dwucyfrowe liczby nieparzyste o różnych cyfrach'
intro: 'Zastosujmy złotą zasadę kolejności wyboru i zacznijmy od pozycji z najostrzejszym ograniczeniem.'
idea: 'Najpierw obsadzamy pozycję z najostrzejszym warunkiem – cyfrę jedności, bo liczba ma być nieparzysta. Potem liczymy, ile cyfr zostaje na miejsce dziesiątek, i mnożymy (reguła mnożenia).'
steps:
  - text: 'Cyfra jedności ma być nieparzysta: $1$, $3$, $5$, $7$ albo $9$ – **$5$ możliwości**.'
    op: 'Liczymy cyfry na miejsce dziesiątek'
    why: 'Na miejscu dziesiątek nie wolno wpisać zera (liczba nie zaczyna się od $0$) ani cyfry użytej już na końcu. Użyta cyfra jest nieparzysta, a zero parzyste – to na pewno dwie różne cyfry, więc odpadają dokładnie dwie.'
  - eq: '10 - 2 = 8'
    op: 'Mnożymy możliwości dla obu pozycji'
    why: 'Przy każdej z $5$ cyfr jedności pasuje $8$ cyfr dziesiątek – to $5$ grup po $8$ liczb.'
  - eq: '5 \cdot 8 = 40'
  - label: 'Sprawdzenie'
    text: 'Wszystkich dwucyfrowych liczb nieparzystych jest $9 \cdot 5 = 45$ (dziesiątki od $1$ do $9$, jedności – $5$ nieparzystych), a $5$ z nich ma jednakowe cyfry: $11, 33, 55, 77, 99$.'
    eq: '45 - 5 = 40'
final: '5 \cdot 8 = 40'
result: 'Istnieje dokładnie **$40$** dwucyfrowych liczb nieparzystych o różnych cyfrach – obie metody dają ten sam wynik!'
```

```steps
title: Cztery kroki do bezbłędnego użycia reguły mnożenia
steps:
  - icon: '1️⃣'
    title: 'Rozbij wybór na etapy'
    text: 'Narysuj w zeszycie dwie kreski: `_  _`. Podpisz, co wybierasz na pierwszym miejscu, a co na drugim (np. cyfra dziesiątek i cyfra jedności).'
  - icon: '2️⃣'
    title: 'Sprawdź zakazy i ograniczenia'
    text: 'Zapytaj o dwie rzeczy: czy na pierwszym miejscu może stać zero? Oraz czy elementy mogą się powtarzać?'
  - icon: '3️⃣'
    title: 'Zacznij od pozycji z najostrzejszym warunkiem'
    text: 'Wpisz liczbę możliwości nad każdą kreską. Jeśli warunek dotyczy końca liczby (np. nieparzystość), zacznij od prawej kreski.'
  - icon: '4️⃣'
    title: 'Pomnóż i zrób test zdrowego rozsądku'
    text: 'Pomnóż liczby możliwości. Dla małego zbioru wypisz kilka przykładów albo sprawdź wynik metodą odejmowania przypadków zabronionych.'
done: 'Masz gotowy schemat na każde zadanie z regułą mnożenia!'
```

## Poćwicz w praktyce

```match
title: Dopasuj sytuację do poprawnego działania
pairs:
  - { left: '6 smaków lodów i 3 rodzaje posypek (po jednym z każdego)', right: '$6 \cdot 3 = 18$' }
  - { left: 'Wybór kapitana i zastępcy (dwóch różnych osób) spośród 8 graczy', right: '$8 \cdot 7 = 56$' }
  - { left: 'Liczby dwucyfrowe z cyfr {0, 2, 5, 7} z powtarzaniem cyfr', right: '$3 \cdot 4 = 12$' }
  - { left: 'Liczby dwucyfrowe o różnych cyfrach z zestawu {0, 2, 5, 7}', right: '$3 \cdot 3 = 9$' }
  - { left: 'Wybór jednego napoju: 4 soki albo 5 herbat', right: '$4 + 5 = 9$' }
```

```reveal
title: Zadanie 1 – liczby z zestawu bez zera i z zerem
prompt: 'Ile liczb dwucyfrowych o **różnych cyfrach** można utworzyć: (a) z cyfr $\{1, 3, 4, 8, 9\}$, (b) z cyfr $\{0, 1, 4, 6, 9\}$?'
hint: 'W obu zestawach jest po 5 cyfr, ale w podpunkcie (b) wśród nich znajduje się zero, które nie może stać na początku liczby.'
idea: 'Reguła mnożenia: liczbę możliwości na miejsce dziesiątek mnożymy przez liczbę możliwości na miejsce jedności. Cyfry mają być różne, więc cyfra z pierwszego miejsca odpada na drugim. Zero nie może stać na początku liczby.'
parts:
  - label: '(a) zestaw $\{1, 3, 4, 8, 9\}$ – bez zera'
    idea: 'Na pierwszym miejscu może stać dowolna z $5$ cyfr, a na drugim – dowolna z $4$ pozostałych.'
    final: '5 \cdot 4 = 20'
  - label: '(b) zestaw $\{0, 1, 4, 6, 9\}$ – uwaga na zero'
    steps:
      - text: 'Na pierwszym miejscu nie może stać zero – zostają $4$ cyfry: $1$, $4$, $6$, $9$.'
        op: 'Liczymy możliwości na drugim miejscu'
        why: 'Na drugim miejscu odpada tylko cyfra już użyta. Zostają $3$ pozostałe cyfry niezerowe **i zero** – zero na końcu liczby jest dozwolone. Znowu $4$ możliwości.'
    final: '4 \cdot 4 = 16'
result: 'W podpunkcie (a) można utworzyć **$20$ liczb**, a w podpunkcie (b) – **$16$ liczb**.'
```

```reveal
title: Zadanie 2 – pułapka na parzyste liczby bez powtórzeń (poziom z gwiazdką)
prompt: 'Ile **parzystych** liczb dwucyfrowych o **różnych cyfrach** można utworzyć z zestawu cyfr $\{0, 2, 5, 7\}$?'
hint: 'Rozbij zadanie na dwa osobne przypadki: liczby kończące się na $0$ oraz liczby kończące się na $2$. Dlaczego nie da się tego zrobić jednym mnożeniem? Bo zero i dwójka inaczej wpływają na wybór pierwszej cyfry!'
idea: 'Liczba jest parzysta, gdy kończy się cyfrą parzystą – tu $0$ albo $2$. Te dwa przypadki liczymy osobno, bo inaczej ograniczają pierwszą cyfrę: zero nie może stać na początku, więc gdy jest już na końcu, z początku nic dodatkowo nie odpada.'
parts:
  - label: 'Przypadek 1: cyfra jedności $0$'
    idea: 'Zero jest zużyte na końcu, więc na początek nadaje się każda z pozostałych trzech cyfr: $2$, $5$, $7$ (liczby $20$, $50$, $70$).'
    final: '3 \cdot 1 = 3'
  - label: 'Przypadek 2: cyfra jedności $2$'
    idea: 'Na początku nie może stać ani $2$ (już użyta), ani $0$ (liczba nie zaczyna się od zera) – zostają $5$ i $7$ (liczby $52$, $72$).'
    final: '2 \cdot 1 = 2'
result: 'Liczba kończy się na $0$ **albo** na $2$ – żadna nie należy do obu przypadków, więc wyniki dodajemy: $3 + 2 = 5$. Można utworzyć dokładnie **$5$ parzystych liczb** dwucyfrowych o różnych cyfrach ($20, 50, 70, 52, 72$).'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: reguła mnożenia'
questions:
  - question: 'Z miasta X do miasta Y prowadzą 4 drogi, a z Y do Z – 6 dróg. Na ile sposobów można przejechać z X do Z przez Y?'
    options:
      - text: '24'
        correct: true
      - text: '10'
        feedback: 'Tu odbywają się dwa kolejne etapy podróży (z X do Y, a potem z Y do Z), więc liczby sposobów mnożymy, a nie dodajemy.'
      - text: '12'
        feedback: 'Sprawdź iloczyn $4 \cdot 6$.'
      - text: '20'
        feedback: 'Pomnóż liczbę dróg na pierwszym odcinku przez liczbę dróg na drugim: $4 \cdot 6$.'
    explanation: 'Każdą z 4 dróg na odcinku $X \to Y$ można połączyć z każdą z 6 dróg na odcinku $Y \to Z$, co daje $4 \cdot 6 = 24$ trasy.'
  - question: 'Ile istnieje wszystkich liczb dwucyfrowych podzielnych przez 5 (utworzonych ze wszystkich cyfr od 0 do 9)?'
    options:
      - text: '18'
        correct: true
      - text: '20'
        feedback: 'Pamiętaj, że zero nie może stać na miejscu dziesiątek – liczby 00 i 05 nie są dwucyfrowe!'
      - text: '15'
        feedback: 'Cyfrę dziesiątek wybieramy na 9 sposobów, a cyfrę jedności (0 lub 5) na 2 sposoby.'
      - text: '9'
        feedback: 'To tylko liczby kończące się na 5 (albo tylko na 0). Liczba podzielna przez 5 może kończyć się na 0 lub na 5.'
    explanation: 'Cyfra dziesiątek może być jedną z 9 cyfr (od $1$ do $9$), a cyfra jedności może być równa $0$ albo $5$ ($2$ możliwości). Razem: $9 \cdot 2 = 18$ liczb.'
  - question: 'W turnieju szachowym bierze udział 6 zawodników. Na ile sposobów można przyznać 1. miejsce (złoty medal) i 2. miejsce (srebrny medal)?'
    options:
      - text: '30'
        correct: true
      - text: '36'
        feedback: 'Ta sama osoba nie może jednocześnie zająć 1. i 2. miejsca!'
      - text: '15'
        feedback: 'Kolejność medali ma znaczenie: para (Ala – złoto, Jan – srebro) różni się od pary (Jan – złoto, Ala – srebro).'
      - text: '11'
        feedback: 'Zastosuj regułę mnożenia, a nie dodawania: $6 \cdot 5$.'
    explanation: 'Złoty medal może zdobyć dowolny z 6 zawodników, a srebrny – dowolny z 5 pozostałych. Z reguły mnożenia: $6 \cdot 5 = 30$ sposobów.'
  - question: 'Ile dwucyfrowych kodów PIN o różnych cyfrach można ustawić na kłódce (z cyfr od 0 do 9)?'
    options:
      - text: '90'
        correct: true
      - text: '81'
        feedback: '81 to liczba dwucyfrowych liczb naturalnych o różnych cyfrach. W kodzie PIN zero na pierwszym miejscu jest dozwolone!'
      - text: '100'
        feedback: 'Tyle jest wszystkich dwucyfrowych PIN-ów, łącznie z tymi o jednakowych cyfrach (00, 11, ..., 99).'
      - text: '19'
        feedback: 'Liczby możliwości w kolejnych etapach mnożymy.'
    explanation: 'W kodzie PIN pierwszą cyfrę wybieramy na 10 sposobów (włącznie z 0), a drugą – różną od pierwszej – na 9 sposobów. Razem: $10 \cdot 9 = 90$.'
  - question: 'Z cyfr {0, 3, 5, 8} budujemy liczby dwucyfrowe, przy czym cyfry mogą się powtarzać. Ile takich liczb można utworzyć?'
    options:
      - text: '12'
        correct: true
      - text: '16'
        feedback: 'Zero nie może stać na początku liczby dwucyfrowej, więc na miejscu dziesiątek mamy tylko 3 cyfry do wyboru.'
      - text: '9'
        feedback: 'Tyle byłoby liczb bez powtarzania cyfr. W treści zadania cyfry mogą się powtarzać, więc na miejscu jedności są 4 możliwości.'
      - text: '7'
        feedback: 'Pomnóż liczbę możliwości wyboru cyfry dziesiątek przez liczbę możliwości wyboru cyfry jedności.'
    explanation: 'Cyfrę dziesiątek wybieramy spośród $\{3, 5, 8\}$ (3 sposoby), a cyfrę jedności spośród $\{0, 3, 5, 8\}$ (4 sposoby). Razem: $3 \cdot 4 = 12$.'
```

## Podsumowanie

- **Reguła mnożenia** pozwala policzyć wszystkie uporządkowane pary bez wypisywania ich po kolei: $m$ sposobów w pierwszym wyborze i $n$ sposobów w drugim daje $m \cdot n$ par.
- **Drzewko możliwości** i **tabelka par** pokazują naocznie, skąd bierze się mnożenie – to po prostu zliczanie gałęzi albo pól prostokąta.
- **Mnożymy**, gdy łączymy kolejne etapy („najpierw jedno, **i** potem drugie”), a **dodajemy**, gdy łączymy wykluczające się warianty („jeden przypadek **albo** drugi”).
- W **kodach PIN** zero może stać na początku ($10 \cdot 10 = 100$), ale w **liczbach dwucyfrowych** pierwsza cyfra nigdy nie jest zerem ($9 \cdot 10 = 90$ z powtarzaniem, $9 \cdot 9 = 81$ bez powtarzania).
- Gdy zadanie nakłada dodatkowy warunek (np. nieparzystość), najbezpieczniej zacząć zliczanie od miejsca z najsilniejszym ograniczeniem.
