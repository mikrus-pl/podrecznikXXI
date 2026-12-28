---
title: "Powtórka: związki jonowe, osady, stechiometria i wydajność"
requirements: ["I.2", "I.3", "I.5", "III.1", "III.5", "V.2", "V.3", "V.4", "V.5", "VI.1", "VI.5", "VII.3", "VII.7"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz całą wiedzę z rozdziału 3: od wiązania jonowego i modelu dysocjacji dipolowej po wydajność wieloetapowej syntezy,'
  - 'utrwalisz przewidywanie wytrącania osadów, rozpoznawanie barw jonów i osadów oraz zapisywanie równań jonowych skróconych,'
  - 'przećwiczysz bezbłędne obliczenia mas cząsteczkowych (także hydratów), proporcji masowych, stężenia procentowego i wydajności procesu,'
  - 'upewnisz się, jak dobierać metody rozdziału mieszanin poreakcyjnych i wyłapywać błędy laboratoryjne przed sprawdzianem.'
keywords: [powtórka, wiązanie jonowe, dysocjacja elektrolityczna, dipol wody, reakcja strąceniowa, zapis jonowy skrócony, masa cząsteczkowa, hydrat, stechiometria, stężenie procentowe, wydajność procesu]
---

## Cały rozdział w jednym ujęciu: trzy poziomy patrzenia na chemię

W całym rozdziale o związkach jonowych uczymy się łączyć trzy perspektywy. Kiedy wlewasz do zlewki bezbarwny roztwór wodorotlenku sodu do błękitnego roztworu soli miedzi(II), na **poziomie makroskopowym** widzisz niebieski galaretowaty osad. Na **poziomie submikroskopowym** wiesz, że uwodnione kationy $\text{Cu}^{2+}$ zderzają się z anionami $\text{OH}^-$ i tworzą nierozpuszczalną sieć. Na **poziomie symbolicznym** zapisujesz równanie $\text{Cu}^{2+} + 2\text{OH}^- \to \text{Cu(OH)}_2\downarrow$ i wyliczasz dokładną masę produktu z proporcji masowej.

Ta powtórka zbiera wszystkie kluczowe narzędzia rozdziału w jednej przejrzystej mapie. Pomaga połączyć budowę związków jonowych z obliczeniami laboratoryjnymi, wyeliminować najczęstsze pomyłki przed sprawdzianem oraz przygotować się do kolejnego rozdziału o metalach i ogniwach.

```recap
title: 'Szybki powrót do lekcji z tego rozdziału'
prompt: 'Jeśli któreś zagadnienie wymaga dokładniejszego przypomnienia, otwórz kartę z właściwą lekcją.'
tabs:
  - label: 'Wiązanie jonowe i dysocjacja'
    text: 'Sieć krystaliczna z kationów i anionów, rozrywanie sieci przez dipole wody, otoczki hydratacyjne oraz bilans ładunków w równaniach dysocjacji.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-jonowe-i-dysocjacja-dipolowa
    linkLabel: 'Wróć do lekcji o dysocjacji dipolowej'
  - label: 'Tabela rozpuszczalności i osady'
    text: 'Przewidywanie wytrącania osadów (N, T, R), charakterystyczne barwy jonów i osadów oraz zapis równań jonowych skróconych bez jonów widzów.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/tabela-rozpuszczalnosci-i-stracanie
    linkLabel: 'Wróć do lekcji o reakcjach strąceniowych'
  - label: 'Masy cząsteczkowe i stechiometria'
    text: 'Obliczanie mas cząsteczkowych (w tym soli z nawiasami i hydratów) oraz proporcje masowe odczytywane z uzgodnionych równań reakcji.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/masa-atomowa-czasteczkowa-i-stechiometria
    linkLabel: 'Wróć do lekcji o stechiometrii'
  - label: 'Stężenie procentowe i wydajność'
    text: 'Przeliczanie mas na roztwory o zadanym $c_p$, obliczanie wydajności $W$ oraz rozpoznawanie źródeł strat i błędów laboratoryjnych.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/stezenie-procentowe-i-wydajnosc
    linkLabel: 'Wróć do lekcji o stężeniu i wydajności'
```

## Sześć filarów rozdziału 3 – szybka ściągawka

### 1. Wiązanie jonowe i rola wody jako dipola w dysocjacji

- **Wiązanie jonowe** to silne **oddziaływanie elektrostatyczne** między przeciwnie naładowanymi jonami (kationami i anionami) ułożonymi naprzemiennie w uporządkowanej sieci krystalicznej. Stały kryształ jonowy nie przewodzi prądu, ponieważ jony są uwięzione na swoich miejscach – prąd płynie dopiero po stopieniu albo rozpuszczeniu związku w wodzie.
- **Dysocjacja elektrolityczna pod wpływem dipoli wody:** cząsteczka wody $\text{H}_2\text{O}$ jest **dipolem elektrycznym** (przy atomie tlenu skupia się cząstkowy ładunek ujemny $\delta^-$, a przy atomach wodoru cząstkowy ładunek dodatni $\delta^+$). Dipole wody otaczają jony na powierzchni kryształu: biegunem tlenowym ($\delta^-$) zwracają się ku **kationom**, a biegunem wodorowym ($\delta^+$) ku **anionom**, odrywają je od sieci i tworzą **jony uwodnione (hydratowane)**.
- **Zapis równania dysocjacji:** zawsze sprawdzaj bilans atomów i bilans ładunków! Przykład:

  $$
  \text{Al}_2(\text{SO}_4)_3 \xrightarrow{\text{H}_2\text{O}} 2\text{Al}^{3+} + 3\text{SO}_4^{2-}
  $$

  Bilans ładunków po prawej stronie daje $+6$ od dwóch kationów glinu oraz $-6$ od trzech anionów siarczanowych(VI), czyli łącznie zero:

  $$
  2 \cdot (+3) + 3 \cdot (-2) = 0
  $$

  Zgadza się!

### 2. Tabela rozpuszczalności, barwy i zapis jonowy skrócony

Aby przewidzieć, czy po zmieszaniu dwóch roztworów soli lub wodorotlenków wytrąci się osad, krzyżujesz jony w tabeli rozpuszczalności. Jeśli jeden z możliwych produktów jest **nierozpuszczalny (N)** lub **trudno rozpuszczalny (T)**, zachodzi **reakcja strąceniowa**. Jeśli oba potencjalne produkty są dobrze rozpuszczalne (R), reakcja strąceniowa **nie zachodzi** – w zlewce pływają same swobodne jony.

Przetestuj to rozumowanie na trzech parach roztworów w poniższym modelu:

```scene
model: chemia/stracanie-osadow
title: 'Przypomnij i sprawdź: osad czy brak osadu?'
caption: 'Najpierw odpowiedz w myślach na pytanie z kroku, dopiero potem przejdź dalej – następny krok pokazuje odpowiedź. Kolory drobin są umowne, barwy cieczy i osadów – prawdziwe.'
height: 470
start: steps
params: { para: cuso4-naoh, etap: 0, panel: tabela }
controls:
  - id: para
    label: Para roztworów
    type: choice
    options: [{ value: cuso4-naoh, label: 'CuSO₄ + NaOH' }, { value: agno3-nacl, label: 'AgNO₃ + NaCl' }, { value: nacl-kno3, label: 'NaCl + KNO₃' }]
  - id: panel
    label: Pod rysunkiem
    type: choice
    options: [{ value: tabela, label: tabela rozpuszczalności }, { value: rownania, label: równania }]
steps:
  - title: 'Przypomnij: nowe pary'
    text: 'Zmieszamy roztwory $\text{CuSO}_4$ i $\text{NaOH}$. Jakie dwie nowe pary jonów trzeba sprawdzić w tabeli rozpuszczalności i która z nich da osad?'
    state: { para: cuso4-naoh, etap: 0, panel: tabela }
  - title: 'Sprawdź'
    text: '$\text{Cu(OH)}_2$ – **N** (osad), $\text{Na}_2\text{SO}_4$ – **R**. Cztery rodzaje jonów spotykają się w jednej zlewce, ale razem zostaną tylko $\text{Cu}^{2+}$ i $\text{OH}^-$.'
    focus: tabela
    state: { para: cuso4-naoh, etap: 1, panel: tabela }
  - title: 'Przypomnij: co zobaczysz?'
    text: 'Jaką barwę i konsystencję będzie miał osad, jakiej barwy będzie ciecz nad nim i jak zapiszesz równanie jonowe skrócone?'
    state: { para: cuso4-naoh, etap: 1, panel: rownania }
  - title: 'Sprawdź'
    text: 'Niebieski, galaretowaty osad i bezbarwna ciecz nad nim. $\text{Cu}^{2+} + 2\ \text{OH}^- \to \text{Cu(OH)}_2\downarrow$, jony widzowie: $\text{Na}^+$ i $\text{SO}_4^{2-}$.'
    focus: osad
    state: { para: cuso4-naoh, etap: 2, panel: rownania }
  - title: 'Przypomnij: srebro i chlorki'
    text: 'Teraz $\text{AgNO}_3$ i $\text{NaCl}$ – dwa bezbarwne roztwory. Co się wytrąci i które jony będą widzami?'
    state: { para: agno3-nacl, etap: 0, panel: rownania }
  - title: 'Sprawdź'
    text: 'Biały, serowaty osad $\text{AgCl}$: $\text{Ag}^+ + \text{Cl}^- \to \text{AgCl}\downarrow$. Widzowie: $\text{Na}^+$ i $\text{NO}_3^-$ – to je wypłukuje się później z osadu na sączku.'
    focus: jony-widzowie
    state: { para: agno3-nacl, etap: 2, panel: rownania }
  - title: 'Przypomnij: próba kontrolna'
    text: 'A po zmieszaniu $\text{NaCl}$ i $\text{KNO}_3$? Sprawdź w myślach obie nowe pary.'
    state: { para: nacl-kno3, etap: 0, panel: tabela }
  - title: 'Sprawdź'
    text: '$\text{NaNO}_3$ i $\text{KCl}$ – obie **R**. Wszystkie jony zostają w roztworze, osad nie powstaje.'
    state: { para: nacl-kno3, etap: 2, panel: tabela }
parts:
  - id: probowki
    name: Probówki A i B
    text: 'Poziom makroskopowy: barwa roztworów, zmętnienie, barwa i wygląd osadu.'
  - id: jony-widzowie
    name: Jony widzowie
    text: 'Jony, które nie zmieniają się w reakcji – wykreślamy je w zapisie jonowym skróconym.'
  - id: osad
    name: Jony tworzące osad
    text: 'Para kation–anion z symbolem N w tabeli rozpuszczalności łączy się w ciało stałe.'
  - id: tabela
    name: Krzyżówka jonów
    text: 'Dwie nowe pary jonów w ramkach; wystarczy jedna para N (lub T), żeby powstał osad.'
```

| Substancja lub jon | Barwa i charakterystyczny wygląd | Przykładowe równanie jonowe skrócone |
| --- | --- | --- |
| Jon $\text{Cu}^{2+}$ w roztworze | Błękitny (jasnoniebieski) | – |
| Jon $\text{Fe}^{3+}$ w roztworze | Żółty do żółtobrązowego | – |
| Osad $\text{AgCl}$ | Biały, serowaty (ciemnieje na świetle) | $\text{Ag}^+ + \text{Cl}^- \to \text{AgCl}\downarrow$ |
| Osad $\text{PbI}_2$ | Intensywnie żółty („złoty deszcz”) | $\text{Pb}^{2+} + 2\text{I}^- \to \text{PbI}_2\downarrow$ |
| Osad $\text{BaSO}_4$ lub $\text{CaCO}_3$ | Biały, drobnokrystaliczny | $\text{Ba}^{2+} + \text{SO}_4^{2-} \to \text{BaSO}_4\downarrow$ |
| Osad $\text{Cu(OH)}_2$ | Niebieski, galaretowaty | $\text{Cu}^{2+} + 2\text{OH}^- \to \text{Cu(OH)}_2\downarrow$ |
| Osad $\text{Fe(OH)}_3$ | Czerwonobrunatny (rdzawy), galaretowaty | $\text{Fe}^{3+} + 3\text{OH}^- \to \text{Fe(OH)}_3\downarrow$ |
| Osad $\text{CuO}$ (po ogrzaniu $\text{Cu(OH)}_2$) | Czarny, drobnoziarnisty, ciężki | $\text{Cu(OH)}_2 \xrightarrow{T} \text{CuO}\downarrow + \text{H}_2\text{O}$ |

```callout
kind: wskazowka
title: 'Jak w 10 sekund przejść od równania cząsteczkowego do jonowego skróconego?'
text: 'Rozpisz na jony **wyłącznie substancje dobrze rozpuszczalne w wodzie (R)**. Osad (N/T) oraz wodę zostaw w zapisie cząsteczkowym. Następnie wykreśl po obu stronach strzałki **jony widzowie** – czyli te, które nie uległy żadnej zmianie (np. $\text{Na}^+$, $\text{K}^+$, $\text{NO}_3^-$). Zostaje sama istota reakcji: jony łączące się w osad!'
```

### 3. Masa atomowa, masa cząsteczkowa i pułapka hydratów

- **Masa cząsteczkowa $M$** (w unitach $\text{u}$) to suma mas atomowych wszystkich atomów we wzorze związku chemicznego.
- Pamiętaj o nawiasach: w $\text{Ca}_3(\text{PO}_4)_2$ indeks $2$ za nawiasem mnoży zarówno liczbę atomów fosforu ($2$), jak i tlenu ($8$).
- Pamiętaj o **hydratach** (solach uwodnionych): kropka we wzorze np. $\text{CuSO}_4 \cdot 5\text{H}_2\text{O}$ oznacza **dodanie** mas $5$ cząsteczek wody ($5 \cdot 18\ \text{u} = 90\ \text{u}$), a nie mnożenie! Dodając masę soli bezwodnej ($159{,}5\ \text{u}$) i wody krystalizacyjnej ($90\ \text{u}$), otrzymujemy:

  $$
  M(\text{CuSO}_4 \cdot 5\text{H}_2\text{O}) = 249{,}5\ \text{u}
  $$

### 4. Stechiometria na stosunkach masowych

Z uzgodnionego równania reakcji odczytujesz stały **stosunek masowy** reagentów (uwzględniając współczynniki stechiometryczne przed wzorami!), a potem układasz proporcję w gramach. Nigdy nie pomijaj współczynnika stojącego przed wzorem – w równaniu $\text{CuSO}_4 + 2\text{NaOH} \to \text{Cu(OH)}_2\downarrow + \text{Na}_2\text{SO}_4$ do proporcji wstawiasz $2 \cdot 40\ \text{u} = 80\ \text{u}$ dla $\text{NaOH}$, a nie $40\ \text{u}$!

### 5. Stężenie procentowe i przygotowanie roztworów

$$
c_p = \frac{m_s}{m_r} \cdot 100\%
$$

$$
m_r = m_s + m_{\text{rozp}}
$$

- $m_s$ – masa samej substancji rozpuszczonej,
- $m_r$ – masa **całego roztworu** (substancja + rozpuszczalnik!).

Z tego wzoru od razu wynikają dwa praktyczne przeliczniki do laboratorium:

$$
m_s = \frac{c_p \cdot m_r}{100\%}
$$

$$
m_r = \frac{m_s \cdot 100\%}{c_p}
$$

### 6. Dobór metody izolacji i wydajność syntezy W

- **Dekantacja**: szybkie zlewanie cieczy znad ciężkiego osadu (np. $\text{CuO}$), często jako etap wstępny przed sączeniem.
- **Sączenie (filtracja)**: oddzielenie osadu na **zważonym wcześniej sączku** oraz **przemywanie małymi porcjami wody destylowanej** (usunięcie jonów widzów). Na końcu stosujemy **suszenie do stałej masy** (aż dwa kolejne ważenia dadzą identyczny wynik, co potwierdza brak wody).
- **Odparowanie i krystalizacja**: wydzielenie produktu **dobrze rozpuszczalnego w wodzie** (np. cytrynianu sodu).
- **Wydajność procesu:**

  $$
  W = \frac{m_{\text{rzecz}}}{m_{\text{teor}}} \cdot 100\%
  $$

  Masę teoretyczną $m_{\text{teor}}$ liczymy zawsze z masy **substratu ograniczającego** – czyli reagenta, który kończy się w reakcji jako pierwszy i wyznacza maksymalną ilość produktu. Rzeczywista wydajność czystego, suchego produktu nie przekracza $100\%$.

```callout
kind: uwaga
title: 'Cztery najczęstsze pomyłki na sprawdzianie – omiń je z daleka!'
text: '1) Wstawienie masy wody zamiast **masy roztworu $m_r$** do mianownika wzoru na $c_p$. 2) Zapomnienie o współczynniku stechiometrycznym ($2\text{NaOH}$ to $80\ \text{u}$, nie $40\ \text{u}$). 3) Pominięcie wody krystalizacyjnej przy liczeniu masy hydratu. 4) Rozpisanie osadu na jony w równaniu jonowym skróconym – osad zawsze zapisujemy w formie cząsteczkowej ze strzałką $\downarrow$!'
```

## Trening pamięci: fiszki i dopasowanie

Przeklikaj wszystkie osiem fiszek, sprawdzając, czy potrafisz odpowiedzieć głośno przed odwróceniem karty.

```flashcards
title: 'Kluczowe pojęcia i fakty z rozdziału 3'
cards:
  - { front: 'Jak orientują się dipole wody wokół kationu Na⁺ i anionu Cl⁻ podczas dysocjacji?', back: 'Biegunem ujemnym (atomem tlenu, δ⁻) w stronę kationu Na⁺, a biegunem dodatnim (atomami wodoru, δ⁺) w stronę anionu Cl⁻.' }
  - { front: 'Co to są „jony widzowie” w reakcji strąceniowej?', back: 'Jony rozpuszczalne w wodzie, które występują w niezmienionej postaci przed i po reakcji (np. Na⁺ i NO₃⁻) – wykreśla się je przy zapisie jonowym skróconym i wypłukuje podczas przemywania osadu.' }
  - { front: 'Jaką barwę mają osady Cu(OH)₂, Fe(OH)₃ i PbI₂?', back: 'Cu(OH)₂ jest niebieski (galaretowaty), Fe(OH)₃ czerwonobrunatny/rdzawy (galaretowaty), a PbI₂ intensywnie żółty.' }
  - { front: 'Jak obliczyć masę cząsteczkową hydratu CuSO₄·5H₂O?', back: 'Sumuje się masę soli bezwodnej (159,5 u) i 5 cząsteczek wody (5 · 18 u = 90 u), otrzymując 249,5 u.' }
  - { front: 'Z czego składa się masa roztworu mᵣ we wzorze na stężenie procentowe cₚ?', back: 'Z sumy masy substancji rozpuszczonej (mₛ) i masy rozpuszczalnika (m_rozp): mᵣ = mₛ + m_rozp.' }
  - { front: 'Jak sprawdzić w pracowni, czy strącanie osadu dobiegło końca?', back: 'Do klarownej cieczy nad osadem wkroplić 1–2 krople odczynnika strącającego: brak nowego zmętnienia oznacza kompletność strącenia.' }
  - { front: 'Kiedy do izolacji produktu wybierasz odparowanie i krystalizację zamiast sączenia?', back: 'Gdy pożądany produkt jest dobrze rozpuszczalny w wodzie (np. cytrynian sodu po reakcji zobojętniania) i nie tworzy osadu.' }
  - { front: 'O czym świadczy wynik obliczenia wydajności W = 108%?', back: 'O błędzie wykonania lub pomiaru: produkt jest niedosuszony (zawiera wodę), niedokładnie przemyty (zawiera sole uboczne z roztworu macierzystego) albo nie odjęto masy pustego sączka.' }
```

```match
title: 'Połącz pojęcie lub substancję z właściwym opisem'
pairs:
  - { left: 'Wiązanie jonowe', right: 'Oddziaływanie elektrostatyczne między kationami i anionami w krysztale' }
  - { left: 'Osad AgCl', right: 'Biały, serowaty osad powstający z jonów Ag⁺ i Cl⁻' }
  - { left: 'Termiczny rozkład Cu(OH)₂', right: 'Przemiana niebieskiego osadu w czarny tlenek CuO i wodę po ogrzaniu' }
  - { left: 'Substrat ograniczający', right: 'Reagent wyczerpujący się pierwszy – z jego masy liczymy masę teoretyczną' }
  - { left: 'Przemywanie osadu na sączku', right: 'Wypłukiwanie jonów widzów małymi porcjami wody destylowanej' }
  - { left: 'Stężenie procentowe cₚ', right: 'Liczba gramów substancji rozpuszczonej w 100 g całego roztworu' }
  - { left: 'Wydajność procesu W', right: 'Stosunek masy otrzymanej (rzeczywistej) do masy teoretycznej razy 100%' }
```

## Rozgrzewka rachunkowa i zapis równań

Rozwiąż poniższe trzy zadania w zeszycie, a dopiero potem odsłoń rozwiązania i porównaj zapis krok po kroku. Masy atomowe: $\text{Ag} = 108\ \text{u}$, $\text{N} = 14\ \text{u}$, $\text{O} = 16\ \text{u}$, $\text{Cl} = 35{,}5\ \text{u}$, $\text{Ca} = 40\ \text{u}$, $\text{C} = 12\ \text{u}$.

```reveal
title: 'Zadanie 1 – dysocjacja, barwy i równanie jonowe skrócone'
prompt: 'Zmieszano wodny roztwór chlorku żelaza(III) $\text{FeCl}_3$ z wodnym roztworem wodorotlenku sodu $\text{NaOH}$. a) Podaj barwę roztworu $\text{FeCl}_3$ przed reakcją oraz barwę i wygląd powstającego osadu. b) Napisz równania dysocjacji obu substratów. c) Zapisz równanie reakcji strąceniowej w formie cząsteczkowej oraz jonowej skróconej i wskaż jony widzowie.'
hint: 'Sprawdź w tabeli rozpuszczalności, co powstaje z kationów $\text{Fe}^{3+}$ i anionów $\text{OH}^-$, i pamiętaj o współczynniku $3$ przy $\text{NaOH}$ oraz $\text{NaCl}$.'
idea: 'Obie sole są dobrze rozpuszczalne (R w tabeli rozpuszczalności), więc w wodzie istnieją jako swobodne jony. Reakcja zachodzi, gdy dwa z tych jonów mogą się połączyć w substancję trudno rozpuszczalną – ona wypada z roztworu jako osad.'
parts:
  - label: 'a) barwy przed reakcją i po niej'
    steps:
      - text: 'Roztwór $\text{FeCl}_3$ jest **żółty do żółtobrązowego** – barwę nadają mu kationy $\text{Fe}^{3+}$.'
        op: 'Dolewamy $\text{NaOH}$'
        why: 'Kationy $\text{Fe}^{3+}$ spotykają aniony $\text{OH}^-$ i łączą się w trudno rozpuszczalny wodorotlenek żelaza(III) – jony „wypadają” z roztworu jako osad.'
    final: '\text{Fe(OH)}_3\text{ – czerwonobrunatny (rdzawy), galaretowaty osad}'
  - label: 'b) dysocjacja chlorku żelaza(III)'
    task: '\text{FeCl}_3'
    steps:
      - eq: '\text{FeCl}_3 \xrightarrow{\text{H}_2\text{O}} \text{Fe}^{3+} + 3\ \text{Cl}^-'
        op: 'Sprawdzamy bilans ładunku'
        why: 'Indeks $3$ przy chlorze staje się współczynnikiem: na jeden kation $\text{Fe}^{3+}$ przypadają trzy aniony $\text{Cl}^-$. Sól była obojętna, więc ładunki jonów muszą się znosić.'
      - eq: '(+3) + 3 \cdot (-1) = 0'
    final: '\text{FeCl}_3 \xrightarrow{\text{H}_2\text{O}} \text{Fe}^{3+} + 3\ \text{Cl}^-'
  - label: 'b) dysocjacja wodorotlenku sodu'
    task: '\text{NaOH}'
    steps:
      - eq: '\text{NaOH} \xrightarrow{\text{H}_2\text{O}} \text{Na}^+ + \text{OH}^-'
        op: 'Sprawdzamy bilans ładunku'
        why: 'Grupa $\text{OH}$ nie rozpada się dalej – tlen i wodór łączy wiązanie kowalencyjne, więc do roztworu przechodzi cały anion $\text{OH}^-$. To on posłuży do strącenia osadu.'
      - eq: '(+1) + (-1) = 0'
    final: '\text{NaOH} \xrightarrow{\text{H}_2\text{O}} \text{Na}^+ + \text{OH}^-'
  - label: 'c) równanie cząsteczkowe i jonowe skrócone'
    steps:
      - text: 'Jeden kation $\text{Fe}^{3+}$ wiąże trzy aniony $\text{OH}^-$, więc przed $\text{NaOH}$ stoi $3$ – a przed $\text{NaCl}$ też $3$, żeby zgadzały się atomy sodu i chloru:'
        eq: '\text{FeCl}_3 + 3\ \text{NaOH} \to \text{Fe(OH)}_3\downarrow + 3\ \text{NaCl}'
        op: 'Rozpisujemy substancje rozpuszczalne na jony'
        why: '$\text{FeCl}_3$, $\text{NaOH}$ i $\text{NaCl}$ są w roztworze w postaci jonów, więc tak je zapisujemy. Osad $\text{Fe(OH)}_3$ nie rozpada się na jony – zostaje jednym wzorem.'
      - eq: '\text{Fe}^{3+} + 3\ \text{Cl}^- + 3\ \text{Na}^+ + 3\ \text{OH}^- \to \text{Fe(OH)}_3\downarrow + 3\ \text{Na}^+ + 3\ \text{Cl}^-'
        op: 'Skreślamy jony widzów: $3\ \text{Na}^+$ i $3\ \text{Cl}^-$'
        why: 'Jony $\text{Na}^+$ i $\text{Cl}^-$ są po obu stronach w tej samej postaci – przed reakcją i po niej pływają swobodnie w roztworze. Naprawdę zmieniają się tylko $\text{Fe}^{3+}$ i $\text{OH}^-$.'
    final: '\text{Fe}^{3+} + 3\ \text{OH}^- \to \text{Fe(OH)}_3\downarrow'
result: 'Jonami widzami są **$\text{Na}^+$ oraz $\text{Cl}^-$**. Zapis jonowy skrócony pokazuje tylko to, co naprawdę zachodzi: powstawanie rdzawego osadu $\text{Fe(OH)}_3$.'
```

```reveal
title: 'Zadanie 2 – stechiometria i stężenie procentowe (strącanie AgCl)'
prompt: |
  Oblicz, ile gramów $10\%$ roztworu azotanu(V) srebra(I) $\text{AgNO}_3$ potrzeba do strącenia dokładnie $2{,}87\ \text{g}$ białego osadu chlorku srebra(I) $\text{AgCl}$ w reakcji z nadmiarem roztworu $\text{NaCl}$:

  $$
  \text{AgNO}_3 + \text{NaCl} \to \text{AgCl}\downarrow + \text{NaNO}_3
  $$
hint: 'Najpierw policz $M(\text{AgNO}_3)$ i $M(\text{AgCl})$, z proporcji znajdź masę czystego $\text{AgNO}_3$ ($m_s$), a potem przelicz ją na masę $10\%$ roztworu ($m_r$).'
idea: 'Najpierw stechiometria: współczynniki są równe $1$, więc masy $\text{AgNO}_3$ i $\text{AgCl}$ w gramach są w takim stosunku jak masy wzorów. Potem stężenie procentowe: $10\%$ to $10\ \text{g}$ substancji w każdych $100\ \text{g}$ roztworu – roztworu trzeba więc $10$ razy więcej niż czystej soli.'
steps:
  - eq: 'M(\text{AgNO}_3) = 108\ \text{u} + 14\ \text{u} + 3 \cdot 16\ \text{u} = 170\ \text{u}'
    op: 'Liczymy masę wzoru osadu'
  - eq: 'M(\text{AgCl}) = 108\ \text{u} + 35{,}5\ \text{u} = 143{,}5\ \text{u}'
    op: 'Układamy proporcję dla czystego $\text{AgNO}_3$ ($m_s$)'
    why: 'Każdy jon $\text{Ag}^+$ z azotanu trafia do jednej jednostki $\text{AgCl}$: z $170\ \text{u}$ $\text{AgNO}_3$ powstaje $143{,}5\ \text{u}$ osadu. Ten sam stosunek mas obowiązuje w gramach.'
  - eq: '\frac{m_s}{2{,}87\ \text{g}} = \frac{170\ \text{g}}{143{,}5\ \text{g}}'
    op: 'Mnożymy obie strony przez $2{,}87\ \text{g}$, a $\frac{2{,}87}{143{,}5} = 0{,}0200$'
    why: '$2{,}87$ to dokładnie dwie setne z $143{,}5$, więc zamiast dzielić długie liczby mnożymy przez $0{,}0200$ – bez błędów zaokrągleń.'
  - eq: 'm_s = 170\ \text{g} \cdot 0{,}0200 = 3{,}40\ \text{g}'
    op: 'Przeliczamy czystą sól na roztwór – wzór na stężenie'
  - eq: 'c_p = \frac{m_s}{m_r} \cdot 100\%'
    op: 'Wyznaczamy $m_r$'
    why: 'Mnożymy obie strony przez $m_r$ i dzielimy przez $c_p$ – jak na wadze szalkowej: to samo działanie po obu stronach nie psuje równości.'
  - eq: 'm_r = \frac{m_s \cdot 100\%}{c_p}'
    op: 'Podstawiamy $m_s = 3{,}40\ \text{g}$ i $c_p = 10\%$'
    why: 'Procenty się skracają i zostają gramy: $\frac{100\%}{10\%} = 10$, czyli roztworu jest $10$ razy więcej niż rozpuszczonej w nim soli.'
  - eq: 'm_r = \frac{3{,}40\ \text{g} \cdot 100\%}{10\%}'
final: 'm_r = 34{,}0\ \text{g}'
```

```reveal
title: 'Zadanie 3 – wydajność syntezy węglanu wapnia'
prompt: |
  Roztwór zawierający $5{,}55\ \text{g}$ bezwodnego chlorku wapnia $\text{CaCl}_2$ ($M = 111\ \text{u}$) zmieszano z nadmiarem roztworu węglanu sodu $\text{Na}_2\text{CO}_3$:

  $$
  \text{CaCl}_2 + \text{Na}_2\text{CO}_3 \to \text{CaCO}_3\downarrow + 2\text{NaCl}
  $$

  Po odsączeniu, przemyciu i wysuszeniu do stałej masy otrzymano $4{,}30\ \text{g}$ białego $\text{CaCO}_3$ ($M = 100\ \text{u}$). Oblicz masę teoretyczną produktu oraz wydajność procesu $W$.
hint: 'Substratem ograniczającym jest $\text{CaCl}_2$ – z jego masy wyznacz $m_{\text{teor}}(\text{CaCO}_3)$, a następnie podziel $m_{\text{rzecz}}$ przez $m_{\text{teor}}$ i pomnóż przez $100\%$.'
idea: 'Masa teoretyczna to tyle produktu, ile powstałoby, gdyby cały $\text{CaCl}_2$ przereagował; współczynniki są równe $1$, więc $111\ \text{g}$ $\text{CaCl}_2$ daje $100\ \text{g}$ $\text{CaCO}_3$. Wydajność to część tej masy, którą naprawdę zebrano, wyrażona w procentach.'
steps:
  - eq: '\frac{m_{\text{teor}}}{5{,}55\ \text{g}} = \frac{100\ \text{g}}{111\ \text{g}}'
    op: 'Mnożymy obie strony przez $5{,}55\ \text{g}$, a $\frac{5{,}55}{111} = 0{,}0500$'
    why: 'Węglanu sodu jest nadmiar, więc $\text{CaCl}_2$ jest substratem ograniczającym: gdy skończą się jego jony $\text{Ca}^{2+}$, osad przestaje powstawać. $5{,}55$ to dokładnie pięć setnych z $111$.'
  - eq: 'm_{\text{teor}} = 100\ \text{g} \cdot 0{,}0500 = 5{,}00\ \text{g}'
    op: 'Wstawiamy do wzoru na wydajność'
    why: 'Wydajność porównuje masę suchego osadu, który naprawdę zebrano ($4{,}30\ \text{g}$), z masą możliwą według równania ($5{,}00\ \text{g}$). Część produktu zawsze się traci – zostaje na ściankach naczyń i na sączku.'
  - eq: 'W = \frac{m_{\text{rzecz}}}{m_{\text{teor}}} \cdot 100\%'
    op: 'Podstawiamy masy – gramy się skracają'
  - eq: 'W = \frac{4{,}30\ \text{g}}{5{,}00\ \text{g}} \cdot 100\% = 0{,}86 \cdot 100\%'
final: 'W = 86{,}0\%'
result: 'Masa teoretyczna wynosi **$5{,}00\ \text{g}$**, a wydajność **$W = 86{,}0\%$**: zebrano $86\%$ osadu, który mógł powstać.'
```

## Sprawdź się

```quiz
title: 'Mini-quiz powtórkowy przed sprawdzianem'
questions:
  - question: 'Które z poniższych równań dysocjacji elektrolitycznej jest zapisane całkowicie poprawnie?'
    options:
      - text: '$\text{Mg(NO}_3)_2 \xrightarrow{\text{H}_2\text{O}} \text{Mg}^{2+} + \text{NO}_3^{2-}$'
        feedback: 'Anion azotanowy(V) ma ładunek $1-$ ($\text{NO}_3^-$), a z jednej jednostki $\text{Mg(NO}_3)_2$ powstają dwa takie aniony.'
      - text: '$\text{Mg(NO}_3)_2 \xrightarrow{\text{H}_2\text{O}} \text{Mg}^{2+} + 2\text{NO}_3^-$'
        correct: true
      - text: '$\text{Mg(NO}_3)_2 \xrightarrow{\text{H}_2\text{O}} \text{Mg}^{+} + 2\text{NO}_3^-$'
        feedback: 'Magnez leży w 2. grupie układu okresowego i tworzy kation $\text{Mg}^{2+}$ – tu nie zgadza się bilans ładunków.'
      - text: '$\text{Mg(NO}_3)_2 \xrightarrow{\text{H}_2\text{O}} \text{Mg}^{2+} + 2\text{N}^{5+} + 6\text{O}^{2-}$'
        feedback: 'Reszta kwasowa $\text{NO}_3^-$ nie rozpada się na osobne jony azotu i tlenu podczas rozpuszczania soli w wodzie.'
    explanation: 'Kation $\text{Mg}^{2+}$ oraz dwa aniony $\text{NO}_3^-$ dają zgodny bilans atomów i ładunków ($+2 + 2 \cdot (-1) = 0$).'
  - question: 'Zmieszano dwa bezbarwne roztwory: $\text{Pb(NO}_3)_2$ oraz $\text{KI}$. Co zaobserwujesz w probówce?'
    options:
      - text: 'Brak widocznych zmian – roztwór pozostaje bezbarwny i klarowny.'
        feedback: 'Sprawdź rozpuszczalność jodku ołowiu(II) $\text{PbI}_2$ – jest on bardzo trudno rozpuszczalny w zimnej wodzie!'
      - text: 'Wytrącenie się intensywnie żółtego osadu $\text{PbI}_2$.'
        correct: true
      - text: 'Wytrącenie się czarnego osadu $\text{KNO}_3$.'
        feedback: 'Wszystkie sole potasu i wszystkie azotany(V) są dobrze rozpuszczalne w wodzie.'
      - text: 'Pojawienie się błękitnego zabarwienia roztworu bez osadu.'
        feedback: 'Błękitną barwę nadają roztworowi kationy $\text{Cu}^{2+}$, a nie jony ołowiu czy potasu.'
    explanation: 'Jony $\text{Pb}^{2+}$ i $\text{I}^-$ tworzą charakterystyczny, intensywnie żółty osad $\text{PbI}_2$ ($\text{Pb}^{2+} + 2\text{I}^- \to \text{PbI}_2\downarrow$).'
  - question: 'Rozpuszczono $15\ \text{g}$ soli w $135\ \text{g}$ wody destylowanej. Jakie jest stężenie procentowe $c_p$ otrzymanego roztworu?'
    options:
      - text: '11,1%'
        feedback: 'Ten wynik powstaje po błędzie podstawienia samej masy wody ($135\ \text{g}$) zamiast masy całego roztworu ($15 + 135 = 150\ \text{g}$).'
      - text: '10,0%'
        correct: true
      - text: '15,0%'
        feedback: '$15\%$ byłoby wtedy, gdyby masa całego roztworu wynosiła $100\ \text{g}$, a nie $150\ \text{g}$.'
      - text: '9,0%'
        feedback: 'Sprawdź obliczenie: $\frac{15}{150} \cdot 100\% = \frac{1}{10} \cdot 100\%$.'
    explanation: |
      Najpierw obliczamy masę całego roztworu (sól + woda):

      $$
      m_r = 15\ \text{g} + 135\ \text{g} = 150\ \text{g}
      $$

      Następnie podstawiamy do wzoru na stężenie procentowe:

      $$
      c_p = \frac{15\ \text{g}}{150\ \text{g}} \cdot 100\% = 10{,}0\%
      $$
  - question: 'Ile wynosi masa cząsteczkowa uwodnionego siarczanu(VI) wapnia $\text{CaSO}_4 \cdot 2\text{H}_2\text{O}$ (masy atomowe: $\text{Ca} = 40\ \text{u}$, $\text{S} = 32\ \text{u}$, $\text{O} = 16\ \text{u}$, $\text{H} = 1\ \text{u}$)?'
    options:
      - text: '136 u'
        feedback: '$136\ \text{u}$ to masa samego bezwodnego $\text{CaSO}_4$ – brakuje jeszcze $2$ cząsteczek wody krystalizacyjnej.'
      - text: '154 u'
        feedback: '$154\ \text{u}$ odpowiada dodaniu tylko jednej cząsteczki wody ($18\ \text{u}$), a we wzorze są dwie ($36\ \text{u}$).'
      - text: '172 u'
        correct: true
      - text: '4896 u'
        feedback: 'Kropka we wzorze hydratu nie oznacza mnożenia mas! Dodajemy $136\ \text{u} + 36\ \text{u}$.'
    explanation: |
      Sumujemy masę bezwodnego siarczanu(VI) wapnia oraz dwóch cząsteczek wody krystalizacyjnej:

      $$
      M(\text{CaSO}_4) = 40\ \text{u} + 32\ \text{u} + 4 \cdot 16\ \text{u} = 136\ \text{u}
      $$

      Dwie cząsteczki wody ważą $2 \cdot 18\ \text{u} = 36\ \text{u}$, więc masa całego hydratu wynosi:

      $$
      M(\text{CaSO}_4 \cdot 2\text{H}_2\text{O}) = 136\ \text{u} + 36\ \text{u} = 172\ \text{u}
      $$
  - question: 'Która para czynności laboratoryjnych najskuteczniej chroni przed uzyskaniem fałszywej wydajności powyżej $100\%$ w syntezie osadu?'
    options:
      - text: 'Przemywanie osadu małymi porcjami wody destylowanej oraz suszenie go do stałej masy.'
        correct: true
      - text: 'Użycie wody kranowej oraz skrócenie czasu suszenia do 2 minut.'
        feedback: 'Obie te czynności wprowadzają zanieczyszczenia i wilgoć, co właśnie zawyża masę próbki!'
      - text: 'Zwiększenie nadmiaru tańszego odczynnika z 15% do 80% i rezygnacja z przemywania.'
        feedback: 'Brak przemywania pozostawi cały ten nadmiar w osadzie po wysuszeniu.'
      - text: 'Pominięcie ważenia pustego sączka przed sączeniem.'
        feedback: 'Bez zważenia pustego sączka nie odejmiesz jego masy i otrzymasz drastycznie zawyżony wynik.'
    explanation: 'Dokładne przemycie usuwa rozpuszczalne sole z roztworu macierzystego, a suszenie do stałej masy usuwa całą wodę.'
```

## Podsumowanie – checklista gotowości przed sprawdzianem

- Potrafię wyjaśnić budowę sieci jonowej, opisać rolę **dipoli wody w dysocjacji** i napisać poprawne równanie dysocjacji z bilansem ładunków.
- Umiem przewidzieć **strącenie osadu** na podstawie tabeli rozpuszczalności, podać barwy kluczowych jonów i osadów oraz zapisać **równanie jonowe skrócone** bez jonów widzów.
- Bez błędu obliczam **masę cząsteczkową** (w tym soli z nawiasami i hydratów) oraz wyznaczam masy substratów i produktów ze **stosunków masowych**.
- Sprawnie operuję wzorem na **stężenie procentowe $c_p$** (pamiętając, że $m_r = m_s + m_{\text{rozp}}$) i potrafię obliczyć **wydajność procesu $W$**.
- Rozumiem sens wszystkich etapów wieloetapowej syntezy, dobieram metodę izolacji (**dekantacja**, **sączenie**, **odparowanie/krystalizacja**) i potrafię wyjaśnić źródła strat albo pozornie zawyżonej wydajności.
