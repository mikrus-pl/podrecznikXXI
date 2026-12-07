---
title: "Peptydy: wiązanie peptydowe, kolejność reszt (N- i C-koniec), hydroliza i próba biuretowa"
requirements: ["XVIII.8", "XVIII.9", "XVIII.10", "XVIII.11"]
minutes: 50
status: recenzja
goals:
  - 'zapiszesz równania reakcji kondensacji aminokwasów oraz wskażesz i wyjaśnisz płaską budowę wiązania peptydowego,'
  - 'rozróżnisz izomery kolejności (np. Gly-Ala i Ala-Gly), stosując konwencję N-końca po lewej i C-końca po prawej, oraz policzysz liczbę możliwych di- i tripeptydów,'
  - 'zapiszesz równania pełnej hydrolizy peptydów w środowisku obojętnym, kwasowym (kationy) i zasadowym (aniony),'
  - 'zaprojektujesz i zinterpretujesz obowiązkową reakcję biuretową wykrywającą obecność co najmniej dwóch wiązań peptydowych.'
keywords: [peptydy, wiązanie peptydowe, kondensacja, N-koniec, C-koniec, izomery sekwencji, dipeptyd, tripeptyd, hydroliza kwasowa, hydroliza zasadowa, reakcja biuretowa]
---

## Z tych samych cegiełek, ale w innej kolejności – język peptydów

Czy słowo „KOT” znaczy to samo co „TOK”? Złożone są z identycznych trzech liter, ale ich kolejność zmienia całe znaczenie. Dokładnie tak samo działa chemia białek i peptydów! Zaledwie $20$ rodzajów aminokwasów połączonych w różnych kolejnościach wystarcza, aby w komórkach powstały miliony odmiennych peptydów i białek – od hormonu oksytocyny i insuliny aż po enzymy trawienne. Kluczem do tego alfabetu jest kierunkowe **wiązanie peptydowe**.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Łączenie aminokwasów to reakcja kondensacji (odszczepienia wody), a ich wykrywanie wymaga świeżo strąconego wodorotlenku miedzi(II).'
tabs:
  - label: 'Kondensacja aminokwasów'
    text: 'Dwie cząsteczki aminokwasów łączą się przez grupę $-\text{COOH}$ pierwszej i grupę $-\text{NH}_2$ drugiej, z odszczepieniem cząsteczki $\text{H}_2\text{O}$.'
    link: /lekcja/pp2025-sp-8-chemia/aminokwasy-i-bialka
    linkLabel: 'Wróć do aminokwasów (klasa VIII)'
  - label: 'Izomeria konstytucyjna'
    text: 'Związki o takim samym wzorze sumarycznym, lecz innej kolejności połączeń atomów to izomery konstytucyjne – mają różne właściwości.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/izomeria-konstytucyjna
    linkLabel: 'Wróć do izomerii (klasa II)'
  - label: 'Strącanie wodorotlenku miedzi(II)'
    text: 'Świeżo strącony niebieski osad $\text{Cu(OH)}_2$ otrzymujemy w reakcji roztworu soli miedzi(II) (np. $\text{CuSO}_4$) z roztworem mocnej zasady ($\text{NaOH}$).'
    link: /lekcja/pp2025-sp-8-chemia/reakcje-straceniowe
    linkLabel: 'Wróć do reakcji strąceniowych (klasa VIII)'
```

## Powstawanie i płaska budowa wiązania peptydowego

Gdy grupa karboksylowa ($-\text{COOH}$) jednego aminokwasu reaguje z grupą aminową ($-\text{NH}_2$) drugiego aminokwasu, odszczepia się cząsteczka wody ($\text{H}_2\text{O}$), a reszty aminokwasowe łączą się **wiązaniem peptydowym** (które chemicznie jest wiązaniem amidowym $-\text{CO}-\text{NH}-$). Zobacz to na modelu kondensacji dwóch cząsteczek glicyny:

```scene
model: chemia/kondensacja-glicyny
title: 'Kondensacja aminokwasów: powstawanie wiązania peptydowego'
caption: 'Wzór z kulek, płasko jak wzór strukturalny: węgiel ciemny, wodór jasny, azot niebieski, tlen czerwony. Przesuwaj suwak etapów i obserwuj, skąd biorą się atomy cząsteczki wody oraz które końce pozostają wolne.'
height: 500
markers: false
params: { etap: 0 }
controls:
  - { id: etap, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: Dwie cząsteczki glicyny
    text: 'Każda cząsteczka glicyny ma z lewej grupę aminową $-\text{NH}_2$ (N-koniec), a z prawej grupę karboksylową $-\text{COOH}$ (C-koniec). Grupa karboksylowa pierwszej cząsteczki stoi naprzeciw grupy aminowej drugiej.'
    state: { etap: 0 }
  - title: Co odejdzie jako woda?
    text: 'Obwiedzione atomy się odłączą: grupa $-\text{OH}$ z grupy karboksylowej pierwszej cząsteczki i jeden atom $\text{H}$ z grupy aminowej drugiej. Razem tworzą cząsteczkę $\text{H}_2\text{O}$.'
    state: { etap: 1 }
  - title: Powstaje wiązanie peptydowe
    text: 'Woda odchodzi, a atom węgla grupy $-\text{CO}-$ łączy się bezpośrednio z atomem azotu grupy $-\text{NH}-$. Fragment $-\text{CO}-\text{NH}-$ w ramce to **wiązanie peptydowe**. Powstał dipeptyd Gly-Gly.'
    state: { etap: 2 }
    focus: wiazanie-peptydowe
  - title: Bilans atomów
    text: 'Przed reakcją są $4$ atomy C, $10$ H, $2$ N i $4$ O. Po reakcji dipeptyd ($\text{C}_4\text{H}_8\text{N}_2\text{O}_3$) i woda ($\text{H}_2\text{O}$) mają dokładnie tyle samo atomów. Na każde wiązanie peptydowe odchodzi $1$ cząsteczka $\text{H}_2\text{O}$.'
    state: { etap: 2 }
    focus: licznik
  - title: Dwa wolne końce – kierunkowość łańcucha
    text: 'Dipeptyd ma z lewej wolną grupę $-\text{NH}_2$ (**N-koniec**), a z prawej wolną grupę $-\text{COOH}$ (**C-koniec**). Kolejne aminokwasy mogą przyłączać się do tych końców.'
    state: { etap: 2 }
  - title: Od dipeptydu do polipeptydu
    text: 'Wielokrotna kondensacja prowadzi do długiego łańcucha: $k$ reszt aminokwasowych połączonych jest dokładnie $k - 1$ wiązaniami peptydowymi.'
    state: { etap: 3 }
    focus: lancuch
  - title: Twoja kolej
    text: 'Przesuń suwak od etapu $0$ do $2$ i wskaż atomy tworzące wodę. Ile cząsteczek wody wydzieli się podczas syntezy dekapeptydu z dziesięciu cząsteczek aminokwasów?'
    state: { etap: 0 }
parts:
  - id: grupa-aminowa
    name: Grupa aminowa
    text: '$-\text{NH}_2$ – zasadowy N-koniec aminokwasu i peptydu.'
  - id: grupa-karboksylowa
    name: Grupa karboksylowa
    text: '$-\text{COOH}$ – kwasowy C-koniec aminokwasu i peptydu.'
  - id: oh
    name: Grupa –OH z grupy karboksylowej
    text: 'Odłącza się od pierwszej cząsteczki aminokwasu i wchodzi w skład wydzielonej cząsteczki $\text{H}_2\text{O}$.'
  - id: h-aminowy
    name: Atom H z grupy aminowej
    text: 'Jeden z atomów wodoru grupy $-\text{NH}_2$ drugiego aminokwasu; razem z $-\text{OH}$ tworzy wodę.'
  - id: woda
    name: Cząsteczka wody
    text: 'Produkt uboczny kondensacji: $1\ \text{mol}\ \text{H}_2\text{O}$ na każdy $1\ \text{mol}$ utworzonych wiązań peptydowych.'
  - id: wiazanie-peptydowe
    name: Wiązanie peptydowe
    text: 'Ugrupowanie $-\text{CO}-\text{NH}-$ o budowie płaskiej i usztywnionej przez delokalizację elektronów.'
  - id: lancuch
    name: Łańcuch polipeptydowy
    text: 'Szkielet białka złożony z dziesiątek lub setek reszt aminokwasowych połączonych wiązaniami peptydowymi.'
  - id: licznik
    name: Licznik atomów
    text: 'Potwierdzenie bilansu masy: masa molowa peptydu jest mniejsza od sumy mas aminokwasów o $(k-1) \cdot 18\ \text{g/mol}$.'
```

### Dlaczego ugrupowanie peptydowe jest płaskie i sztywne?

To jedno z najważniejszych zagadnień strukturalnych na poziomie rozszerzonym! W ugrupowaniu peptydowym $-\text{C}(=\text{O})-\text{NH}-$ **wolna para elektronowa atomu azotu ulega delokalizacji** w stronę silnie elektroujemnego atomu tlenu grupy karbonylowej:

$$
-\text{C}(=\text{O})-\overset{\text{..}}{\text{N}}\text{H}- \quad\longleftrightarrow\quad -\text{C}(-\text{O}^-)=\text{N}^+\text{H}-
$$

Konsekwencje tej delokalizacji (sprzężenia):
1. Wiązanie $\text{C}-\text{N}$ jest krótsze niż zwykłe wiązanie pojedyncze i ma **częściowy charakter wiązania podwójnego** (ok. $40\%$).
2. Wokół wiązania $\text{C}-\text{N}$ **nie ma swobodnego obrotu** – ugrupowanie peptydowe jest sztywne i **płaskie** (wszystkie sześć atomów $\text{C}_\alpha-\text{CO}-\text{NH}-\text{C}_\alpha$ leży w jednej płaszczyźnie, a grupy $\text{C}=\text{O}$ i $\text{N}-\text{H}$ są ułożone zazwyczaj w konfiguracji ***trans***).
3. Sztywność wiązań peptydowych narzuca ściśle określone możliwości fałdowania białka (np. tworzenie $\alpha$-helis i $\beta$-harmonijek).

## Zapisywanie peptydów (N-koniec i C-koniec) oraz izomery sekwencji

```callout
kind: zapamietaj
title: 'Konwencja zapisu każdego peptydu'
text: |
  Wzory oraz nazwy skrótowe peptydów zapisujemy **ZAWSZE od N-końca do C-końca**:
  - po **lewej stronie** stoi reszta aminokwasowa z wolną grupą aminową ($-\text{NH}_2$, **N-koniec**),
  - po **prawej stronie** stoi reszta aminokwasowa z wolną grupą karboksylową ($-\text{COOH}$, **C-koniec**).
```

Z tego powodu **Gly-Ala** (glicyloalanina) oraz **Ala-Gly** (alanyloglicyna) to **dwa różne związki chemiczne** (izomery konstytucyjne kolejności / sekwencji), mimo że oba mają ten sam wzór sumaryczny $\text{C}_5\text{H}_{10}\text{N}_2\text{O}_3$:

- **Gly-Ala** (N-końcowa glicyna, C-końcowa alanina):

$$
\text{H}_2\text{N}-\text{CH}_2-\text{CO}-\text{NH}-\text{CH}(\text{CH}_3)-\text{COOH}
$$

- **Ala-Gly** (N-końcowa alanina, C-końcowa glicyna):

$$
\text{H}_2\text{N}-\text{CH}(\text{CH}_3)-\text{CO}-\text{NH}-\text{CH}_2-\text{COOH}
$$

### Ile izomerycznych di- i tripeptydów można utworzyć?

Na maturze bardzo często pojawiają się pytania kombinatoryczne o liczbę różnych peptydów z podanego zestawu aminokwasów. Zwróć uwagę na kluczowe słowo w treści zadania: czy reszty mogą się powtarzać, czy każdy aminokwas ma wystąpić dokładnie raz!

| Zadanie | Wzór kombinatoryczny | Przykład (dla zestawu Gly, Ala lub Gly, Ala, Ser) | Liczba peptydów |
| :--- | :--- | :--- | :--- |
| Dipeptydy z $2$ różnych aminokwasów (każdy użyty raz) | $2! = 2$ | Gly-Ala, Ala-Gly | **$2$** |
| Wszystkie dipeptydy z $2$ aminokwasów (z powtórzeniami) | $2^2 = 4$ | Gly-Ala, Ala-Gly, Gly-Gly, Ala-Ala | **$4$** |
| Tripeptydy z $3$ różnych aminokwasów (każdy użyty raz) | $3! = 6$ | Gly-Ala-Ser, Gly-Ser-Ala, Ala-Gly-Ser, Ala-Ser-Gly, Ser-Gly-Ala, Ser-Ala-Gly | **$6$** |
| Wszystkie tripeptydy z $3$ aminokwasów (z powtórzeniami) | $3^3 = 27$ | np. Gly-Gly-Gly, Gly-Ala-Gly, Ala-Ser-Ser, ... | **$27$** |

**Jak rozpoznać reszty aminokwasowe w gotowym wzorze peptydu?** Odszukaj każde wiązanie $\text{C}-\text{N}$ wewnątrz ugrupowania $-\text{CO}-\text{NH}-$ i „przetnij” je w myślach: do każdego $-\text{CO}-$ dopisz grupę $-\text{OH}$ (odtwarzasz $-\text{COOH}$), a do każdego $-\text{NH}-$ dopisz atom $-\text{H}$ (odtwarzasz $-\text{NH}_2$).

## Hydroliza peptydów w trzech środowiskach

**Hydroliza** to reakcja odwrotna do kondensacji: pękają wiązania peptydowe pod wpływem wody (w organizmie z udziałem enzymów – peptydaz, a w laboratorium przez długotrwałe ogrzewanie z mocnym kwasem albo mocną zasadą). Na rozerwanie $k - 1$ wiązań peptydowych w $k$-peptydzie potrzeba $k - 1$ cząsteczek wody.

```callout
kind: uwaga
title: 'Pułapka maturalna: produkty hydrolizy zależą od środowiska!'
text: |
  W środowisku **kwasowym** i **zasadowym** wolne aminokwasy natychmiast reagują z nadmiarem kwasu lub zasady, dlatego **nigdy nie pisz obojętnych aminokwasów jako produktów hydrolizy kwasowej lub zasadowej!**
  - **Hydroliza enzymatyczna / obojętna ($\text{H}_2\text{O}$):** powstają obojętne aminokwasy (w roztworze jako jony obojnacze).
  - **Hydroliza kwasowa ($\text{H}_2\text{O} + \text{nadmiar HCl}$):** powstają **kationy aminokwasów** (chlorowodorki aminokwasów).
  - **Hydroliza zasadowa ($\text{nadmiar NaOH}$):** powstają **aniony aminokwasów** (sole sodowe) oraz **$1\ \text{mol}\ \text{H}_2\text{O}$ po prawej stronie**!
```

Zobacz porównanie wszystkich trzech zapisów na przykładzie dipeptydu **Gly-Gly**:

1. **Hydroliza obojętna (enzymatyczna):**

$$
\text{H}_2\text{N}-\text{CH}_2-\text{CONH}-\text{CH}_2-\text{COOH} + \text{H}_2\text{O} \xrightarrow{\text{enzymy}} 2\,\text{H}_2\text{N}-\text{CH}_2-\text{COOH}
$$

2. **Hydroliza kwasowa (gotowanie w nadmiarze $\text{HCl}$):**

$$
\text{H}_2\text{N}-\text{CH}_2-\text{CONH}-\text{CH}_2-\text{COOH} + \text{H}_2\text{O} + 2\,\text{HCl} \xrightarrow{T} 2\,[{}^+\text{H}_3\text{N}-\text{CH}_2-\text{COOH}]\text{Cl}^-
$$

3. **Hydroliza zasadowa (gotowanie w nadmiarze $\text{NaOH}$):**

$$
\text{H}_2\text{N}-\text{CH}_2-\text{CONH}-\text{CH}_2-\text{COOH} + 2\,\text{NaOH} \xrightarrow{T} 2\,\text{H}_2\text{N}-\text{CH}_2-\text{COONa} + \text{H}_2\text{O}
$$

Skąd się bierze $\text{H}_2\text{O}$ po **prawej** stronie w hydrolizie zasadowej? Rozbicie $1$ wiązania peptydowego zużywa $1\,\text{H}_2\text{O}$, ale jednoczesne zobojętnienie $2$ grup $-\text{COOH}$ przez $2\,\text{NaOH}$ wytwarza $2\,\text{H}_2\text{O}$. W bilansie sumarycznym $2\,\text{H}_2\text{O} - 1\,\text{H}_2\text{O} = +1\,\text{H}_2\text{O}$ po stronie produktów! (Dla tripeptydu z obojętnych aminokwasów: $2$ wiązania biorą $2\,\text{H}_2\text{O}$, a $3$ grupy $-\text{COOH}$ z $3\,\text{NaOH}$ dają $3\,\text{H}_2\text{O}$ – więc po prawej nadal zostaje dokładnie $+1\,\text{H}_2\text{O}$!).

## Obowiązkowe doświadczenie nr 37: reakcja biuretowa

**Reakcja biuretowa** to podstawowa próba analityczna pozwalająca wykryć obecność **wiązań peptydowych** (w tripeptydach, polipeptydach, białkach oraz w biurecie).

```callout
kind: wskazowka
title: 'Przebieg i interpretacja reakcji biuretowej'
text: |
  - **Odczynniki:** świeżo strącony wodorotlenek miedzi(II) $\text{Cu(OH)}_2$ w **środowisku silnie zasadowym** – w praktyce do badanej próbki dodajemy najpierw nadmiar roztworu $\text{NaOH}$ (lub $\text{KOH}$), a potem kilka kropli rozcieńczonego roztworu $\text{CuSO}_4$ (albo dodajemy próbkę do świeżo strąconego $\text{Cu(OH)}_2$ w nadmiarze zasady).
  - **Obserwacja (wynik dodatni):** niebieski osad roztwarza się, a roztwór przyjmuje intensywną **barwę fioletową** (amarantowo-fioletową).
  - **Wyjaśnienie:** jony $\text{Cu}^{2+}$ tworzą w środowisku zasadowym związek kompleksowy z atomami azotu co najmniej **dwóch** ugrupowań peptydowych ($-\text{CO}-\text{NH}-$).
  - **Kluczowy warunek maturalny:** wynik dodatni dają **tripeptydy** ($2$ wiązania peptydowe), dłuższe **polipeptydy i białka** oraz **biuret**. Wolne aminokwasy oraz **dipeptydy** (tylko $1$ wiązanie peptydowe!) dają wynik **ujemny** (nie pojawia się charakterystyczna fioletowa barwa biuretowa).
```

## Przykłady obliczeniowe i problemowe krok po kroku

```derivation
title: 'Przykład 1 – Obliczanie masy molowej tripeptydu'
intro: 'Oblicz masę molową tripeptydu **Gly-Ala-Ser**, korzystając z mas molowych aminokwasów: $M(\text{Gly}) = 75\ \text{g/mol}$, $M(\text{Ala}) = 89\ \text{g/mol}$, $M(\text{Ser}) = 105\ \text{g/mol}$.'
task: 'M(\text{Gly-Ala-Ser}) = ?'
idea: 'Tripeptyd powstaje z trzech aminokwasów z utworzeniem dwóch wiązań peptydowych, więc od sumy mas molowych trzech aminokwasów odejmij masę dwóch moli wody ($2 \cdot 18\ \text{g/mol}$).'
steps:
  - eq: '\text{Gly} + \text{Ala} + \text{Ser} \rightarrow \text{Gly-Ala-Ser} + 2\,\text{H}_2\text{O}'
    op: 'Sumujemy masy molowe trzech aminokwasów'
  - eq: '\sum M_{\text{AA}} = 75\ \frac{\text{g}}{\text{mol}} + 89\ \frac{\text{g}}{\text{mol}} + 105\ \frac{\text{g}}{\text{mol}} = 269\ \frac{\text{g}}{\text{mol}}'
    op: 'Odejmujemy masę $2\ \text{mol}$ wody ($2 \cdot 18\ \text{g/mol} = 36\ \text{g/mol}$)'
    why: 'W tripeptydzie są $3 - 1 = 2$ wiązania peptydowe; utworzenie każdego z nich wiąże się z odszczepieniem $1$ cząsteczki $\text{H}_2\text{O}$.'
  - eq: 'M(\text{Gly-Ala-Ser}) = 269\ \frac{\text{g}}{\text{mol}} - 36\ \frac{\text{g}}{\text{mol}} = 233\ \frac{\text{g}}{\text{mol}}'
final: 'M(\text{Gly-Ala-Ser}) = 233\ \frac{\text{g}}{\text{mol}}'
result: 'Wszystkie $6$ izomerycznych tripeptydów zbudowanych z Gly, Ala i Ser (np. Ser-Ala-Gly, Ala-Gly-Ser) ma tę samą masę molową $233\ \text{g/mol}$.'
```

```derivation
title: 'Przykład 2 – Bilans pełnej hydrolizy kwasowej i zasadowej dipeptydu Ala-Gly'
intro: 'Zapisz równania pełnej hydrolizy dipeptydu **Ala-Gly** ($\text{H}_2\text{N}-\text{CH}(\text{CH}_3)-\text{CONH}-\text{CH}_2-\text{COOH}$) w nadmiarze gorącego kwasu solnego oraz w nadmiarze gorącego roztworu $\text{NaOH}$, a następnie zweryfikuj bilans atomów.'
parts:
  - label: 'a) Hydroliza kwasowa (nadmiar HCl)'
    task: '\text{Ala-Gly} + \text{H}_2\text{O} + 2\,\text{HCl} \xrightarrow{T} ?'
    idea: 'Rozrywamy wiązanie peptydowe $1$ cząsteczką wody, a każda z dwóch wolnych grup $-\text{NH}_2$ przyłącza $\text{HCl}$, tworząc chlorowodorek.'
    steps:
      - eq: '\text{H}_2\text{N}-\text{CH}(\text{CH}_3)-\text{CONH}-\text{CH}_2-\text{COOH} + \text{H}_2\text{O} + 2\,\text{HCl} \xrightarrow{T} [{}^+\text{H}_3\text{N}-\text{CH}(\text{CH}_3)-\text{COOH}]\text{Cl}^- + [{}^+\text{H}_3\text{N}-\text{CH}_2-\text{COOH}]\text{Cl}^-'
        op: 'Sprawdzamy bilans atomów: $5\,\text{C}$, $14\,\text{H}$, $2\,\text{N}$, $4\,\text{O}$, $2\,\text{Cl}$ po obu stronach'
    final: '\text{Ala-Gly} + \text{H}_2\text{O} + 2\,\text{HCl} \xrightarrow{T} [\text{AlaH}]\text{Cl} + [\text{GlyH}]\text{Cl}'
  - label: 'b) Hydroliza zasadowa (nadmiar NaOH)'
    task: '\text{Ala-Gly} + 2\,\text{NaOH} \xrightarrow{T} ?'
    idea: 'Obie uwolnione grupy karboksylowe przechodzą w sole sodowe ($-\text{COONa}$), a bilans wody daje $+1\,\text{H}_2\text{O}$ po stronie produktów.'
    steps:
      - eq: '\text{H}_2\text{N}-\text{CH}(\text{CH}_3)-\text{CONH}-\text{CH}_2-\text{COOH} + 2\,\text{NaOH} \xrightarrow{T} \text{H}_2\text{N}-\text{CH}(\text{CH}_3)-\text{COONa} + \text{H}_2\text{N}-\text{CH}_2-\text{COONa} + \text{H}_2\text{O}'
        op: 'Sprawdzamy bilans atomów: $5\,\text{C}$, $12\,\text{H}$, $2\,\text{N}$, $5\,\text{O}$, $2\,\text{Na}$ po obu stronach'
        why: 'W zapisie jonowym skróconym otrzymujemy: $\text{Ala-Gly} + 2\,\text{OH}^- \rightarrow \text{Ala}^- + \text{Gly}^- + \text{H}_2\text{O}$ – zgadza się zarówno bilans masy, jak i bilans ładunku ($-2 = -2$).'
    final: '\text{Ala-Gly} + 2\,\text{NaOH} \xrightarrow{T} \text{H}_2\text{N}-\text{CH}(\text{CH}_3)-\text{COONa} + \text{H}_2\text{N}-\text{CH}_2-\text{COONa} + \text{H}_2\text{O}'
```

```derivation
title: 'Przykład 3 – Identyfikacja nieznanego aminokwasu X z hydrolizy dipeptydu'
intro: 'Całkowitej hydrolizie enzymatycznej poddano $24{,}3\ \text{g}$ dipeptydu **Gly-X**, otrzymując $11{,}25\ \text{g}$ glicyny ($M = 75\ \text{g/mol}$) oraz nieznany białkowy aminokwas **X**. Zidentyfikuj aminokwas X.'
task: 'M(\text{X}) = ?\quad \text{oraz nazwa aminokwasu X}'
idea: 'Z masy glicyny oblicz liczbę moli dipeptydu (stosunek $1:1$), wyznacz masę molową całego dipeptydu, a potem dodaj $18\ \text{g/mol}$ i odejmij masę molową glicyny.'
steps:
  - eq: 'n(\text{Gly}) = \frac{11{,}25\ \text{g}}{75\ \text{g/mol}} = 0{,}15\ \text{mol}'
    op: 'Z $1\ \text{mol}$ dipeptydu Gly-X powstaje $1\ \text{mol}$ glicyny, więc $n(\text{Gly-X}) = 0{,}15\ \text{mol}$'
  - eq: 'M(\text{Gly-X}) = \frac{24{,}3\ \text{g}}{0{,}15\ \text{mol}} = 162\ \frac{\text{g}}{\text{mol}}'
    op: 'Korzystamy z zależności $M(\text{Gly-X}) = M(\text{Gly}) + M(\text{X}) - M(\text{H}_2\text{O})$'
  - eq: 'M(\text{X}) = M(\text{Gly-X}) + M(\text{H}_2\text{O}) - M(\text{Gly}) = 162 + 18 - 75 = 105\ \frac{\text{g}}{\text{mol}}'
    op: 'Porównujemy z tabelą mas molowych białkowych $\alpha$-aminokwasów'
  - eq: 'M(\text{seryny, }\text{HOCH}_2\text{CH(NH}_2\text{)COOH}) = 105\ \frac{\text{g}}{\text{mol}}'
final: 'M(\text{X}) = 105\ \frac{\text{g}}{\text{mol}} \implies \text{X to seryna (Ser)}'
result: 'Sprawdzenie z prawa zachowania masy: do $24{,}3\ \text{g}$ dipeptydu przyłączyło się $0{,}15 \cdot 18 = 2{,}7\ \text{g}$ wody, dając $27{,}0\ \text{g}$ produktów ($11{,}25\ \text{g}$ Gly $+ 15{,}75\ \text{g}$ Ser).'
```

## Ćwiczenia samodzielne

```reveal
title: 'Ćwiczenie 1 – Rozpoznawanie reszt aminokwasowych i ocena próby biuretowej'
prompt: 'Dany jest peptyd o wzorze: $\text{H}_2\text{N}-\text{CH}(\text{CH}_2\text{SH})-\text{CO}-\text{NH}-\text{CH}_2-\text{CO}-\text{NH}-\text{CH}(\text{CH}_3)-\text{COOH}$. a) Zapisz jego skrótową nazwę (od N-końca do C-końca). b) Oceń, czy da dodatni wynik próby biuretowej.'
hint: 'Odszukaj grupy $-\text{CO}-\text{NH}-$ i podziel wzór na trzy fragmenty od lewej (N-koniec) do prawej (C-koniec).'
parts:
  - label: 'a) Sekwencja aminokwasów'
    task: '\text{N-koniec} \rightarrow \text{środek} \rightarrow \text{C-koniec}'
    idea: 'Odczytaj łańcuchy boczne przy kolejnych atomach węgla $\alpha$: $-\text{CH}_2\text{SH}$ (Cys), $-\text{H}$ (Gly), $-\text{CH}_3$ (Ala).'
    steps:
      - eq: '\text{Reszta 1 (N-koniec): }-\text{CH}_2\text{SH} \implies \text{cysteina (Cys)}'
        op: 'Odczytujemy drugą i trzecią resztę'
      - eq: '\text{Reszta 2: }-\text{H} \implies \text{glicyna (Gly)};\quad \text{Reszta 3 (C-koniec): }-\text{CH}_3 \implies \text{alanina (Ala)}'
    final: '\text{Cys-Gly-Ala}'
  - label: 'b) Wynik próby biuretowej'
    task: '\text{Liczba wiązań peptydowych w Cys-Gly-Ala}'
    idea: 'Próba biuretowa daje fioletowe zabarwienie przy co najmniej $2$ wiązaniach peptydowych.'
    steps:
      - eq: 'k = 3 \implies k - 1 = 2\ \text{wiązania peptydowe} \ge 2'
    final: '\text{Wynik dodatni (powstaje fioletowy roztwór)}'
```

```reveal
title: 'Ćwiczenie 2 – Hydroliza zasadowa tripeptydu z resztą kwasową'
prompt: 'Ile moli $\text{NaOH}$ potrzeba do całkowitej hydrolizy zasadowej $0{,}20\ \text{mol}$ tripeptydu **Gly-Asp-Ala**? Pamiętaj o dodatkowej grupie karboksylowej w łańcuchu bocznym kwasu asparaginowego (Asp)!'
hint: 'Policz łączną liczbę grup $-\text{COOH}$, które powstaną po rozerwaniu wszystkich wiązań peptydowych w $1\ \text{mol}$ tego tripeptydu.'
idea: 'Każda z trzech reszt daje jedną główną grupę $-\text{COOH}$, a kwas asparaginowy ma jeszcze jedną grupę $-\text{COOH}$ w łańcuchu bocznym – razem $4$ grupy kwasowe na $1\ \text{mol}$ tripeptydu!'
steps:
  - eq: '\text{Liczba grup }-\text{COOH po hydrolizie }1\ \text{mol Gly-Asp-Ala} = 1\text{ (Gly)} + 2\text{ (Asp)} + 1\text{ (Ala)} = 4\ \text{mol}'
    op: 'Mnożymy stosunek molowy $1:4$ przez liczbę moli tripeptydu ($0{,}20\ \text{mol}$)'
    why: 'W środowisku silnie zasadowym zobojętnieniu ulega każda grupa karboksylowa – zarówno C-końcowa i uwolnione z wiązań peptydowych, jak i grupa $-\text{COOH}$ z łańcucha bocznego Asp.'
  - eq: 'n(\text{NaOH}) = 4 \cdot 0{,}20\ \text{mol} = 0{,}80\ \text{mol}'
final: 'n(\text{NaOH}) = 0{,}80\ \text{mol}'
```

```reveal
title: 'Ćwiczenie 3 – Liczba izomerycznych dipeptydów'
prompt: 'W kolbie zmieszano w warunkach kondensacji glicynę (Gly) i serynę (Ser). Wypisz nazwy skrótowe wszystkich dipeptydów, które mogą powstać w tej mieszaninie reakcyjnej, i wskaż, które pary są względem siebie izomerami konstytucyjnymi.'
hint: 'Dwie cząsteczki tego samego aminokwasu również mogą ze sobą reagować!'
idea: 'Z $2$ aminokwasów z powtórzeniami powstają $2^2 = 4$ dipeptydy, z których tylko para mieszana ma ten sam wzór sumaryczny.'
steps:
  - eq: '\text{Wszystkie dipeptydy: Gly-Gly,\quad Ser-Ser,\quad Gly-Ser,\quad Ser-Gly}'
    op: 'Sprawdzamy wzory sumaryczne: Gly-Gly i Ser-Ser mają różne wzory, natomiast Gly-Ser i Ser-Gly mają identyczny skład'
  - eq: '\text{Para izomerów konstytucyjnych: Gly-Ser i Ser-Gly (oba }\text{C}_5\text{H}_{10}\text{N}_2\text{O}_4\text{)}'
final: '4\ \text{dipeptydy (izomery to Gly-Ser i Ser-Gly)}'
```

## Utrwalenie pojęć i procedury

```order
title: 'Procedura wykonania próby biuretowej w laboratorium'
task: 'Ułóż etapy wykonania próby biuretowej dla roztworu badanego peptydu w poprawnej kolejności (od góry do dołu).'
items:
  - 'Wprowadzenie do probówki wodnego roztworu badanego peptydu lub białka.'
  - 'Dodanie nadmiaru wodnego roztworu mocnej zasady ($\text{NaOH}$ lub $\text{KOH}$) dla zapewnienia środowiska zasadowego.'
  - 'Wkroplenie kilku kropli rozcieńczonego roztworu siarczanu(VI) miedzi(II) ($\text{CuSO}_4$) i wymieszanie zawartości.'
  - 'Obserwacja zmiany barwy roztworu na fioletową (potwierdzenie co najmniej dwóch wiązań peptydowych).'
```

```match
title: 'Dopasuj termin lub układ do poprawnego opisu'
pairs:
  - left: 'N-koniec peptydu'
    right: 'Reszta aminokwasowa z wolną grupą $-\text{NH}_2$, zapisywana zawsze po lewej stronie'
  - left: 'Płaskość wiązania peptydowego'
    right: 'Skutek delokalizacji wolnej pary azotu i częściowo podwójnego charakteru wiązania $\text{C}-\text{N}$'
  - left: 'Hydroliza kwasowa dipeptydu'
    right: 'Powstają dwa chlorowodorki (kationy aminokwasów)'
  - left: 'Hydroliza zasadowa dipeptydu'
    right: 'Powstają sole sodowe (aniony aminokwasów) i $1\ \text{mol}\ \text{H}_2\text{O}$'
  - left: 'Próba biuretowa dla Ala-Gly'
    right: 'Wynik ujemny – cząsteczka ma tylko jedno wiązanie peptydowe'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – peptydy, hydroliza i próba biuretowa'
questions:
  - question: 'Ile różnych tripeptydów można utworzyć z trzech różnych aminokwasów (glicyny, alaniny i cysteiny), jeśli **każdy z nich** ma wystąpić w cząsteczce tripeptydu dokładnie raz?'
    options:
      - text: '$6$'
        correct: true
      - text: '$3$'
        feedback: 'Pamiętaj, że kolejność od N-końca do C-końca ma znaczenie – permutacji trzech różnych elementów jest $3!$, nie $3$.'
      - text: '$9$'
        feedback: 'Liczba $9$ nie odpowiada ani permutacjom ($3! = 6$), ani wariacjom z powtórzeniami ($3^3 = 27$).'
      - text: '$27$'
        feedback: '$3^3 = 27$ to liczba wszystkich tripeptydów przy dopuszczeniu powtórzeń (np. Gly-Gly-Gly), a w pytaniu każdy aminokwas ma wystąpić dokładnie raz.'
    explanation: 'Każda kolejność daje inny izomer konstytucyjny, więc liczba tripeptydów bez powtórzeń wynosi $3! = 3 \cdot 2 \cdot 1 = 6$.'
  - question: 'Który z poniższych związków da **dodatni** wynik (fioletowe zabarwienie) w próbie biuretowej?'
    options:
      - text: 'tripeptyd Gly-Ala-Gly'
        correct: true
      - text: 'dipeptyd Ala-Gly'
        feedback: 'Dipeptyd zawiera tylko jedno wiązanie peptydowe, co nie wystarcza do utworzenia fioletowego kompleksu biuretowego.'
      - text: 'wolna lizyna ($\text{H}_2\text{N}-(\text{CH}_2)_4-\text{CH}(\text{NH}_2)-\text{COOH}$)'
        feedback: 'Lizyna ma dwie grupy aminowe, ale nie posiada żadnych wiązań peptydowych ($-\text{CO}-\text{NH}-$).'
      - text: 'mocznik ($\text{CO(NH}_2)_2$)'
        feedback: 'Sam mocznik nie daje fioletowej próby biuretowej – daje ją dopiero produkt jego termicznej kondensacji, czyli biuret.'
    explanation: 'Warunkiem dodatniej próby biuretowej jest obecność co najmniej dwóch wiązań peptydowych w cząsteczce, co spełnia tripeptyd Gly-Ala-Gly.'
  - question: 'Co jest główną przyczyną płaskiej budowy i braku swobodnego obrotu wokół wiązania $\text{C}-\text{N}$ w ugrupowaniu peptydowym $-\text{CO}-\text{NH}-$?'
    options:
      - text: 'Delokalizacja wolnej pary elektronowej atomu azotu w stronę grupy karbonylowej, nadająca wiązaniu $\text{C}-\text{N}$ częściowy charakter wiązania podwójnego.'
        correct: true
      - text: 'Występowanie wiązania jonowego między atomem węgla a atomem azotu.'
        feedback: 'Wiązanie $\text{C}-\text{N}$ jest wiązaniem kowalencyjnym spolaryzowanym, nie jonowym.'
      - text: 'Tworzenie kowalencyjnych mostków disiarczkowych w każdym wiązaniu peptydowym.'
        feedback: 'Mostki disiarczkowe łączą wyłącznie reszty cysteiny i nie wchodzą w skład szkieletu wiązania peptydowego.'
      - text: 'Obecność wiązania potrójnego między węglem a tlenem.'
        feedback: 'W grupie karbonylowej między węglem a tlenem występuje wiązanie podwójne (w formie granicznej nawet pojedyncze), nigdy potrójne.'
    explanation: 'Sprzężenie elektronowe w układzie $-\text{C}(=\text{O})-\text{NH}-$ skraca i usztywnia wiązanie $\text{C}-\text{N}$, wymuszając płaską geometrię ugrupowania.'
  - question: 'Podczas całkowitej hydrolizy dipeptydu **Gly-Ala** w gorącym, stężonym roztworze **$\text{NaOH}$** powstają:'
    options:
      - text: 'glicynian sodu, alaninian sodu i woda.'
        correct: true
      - text: 'obojętna glicyna i obojętna alanina.'
        feedback: 'W środowisku silnie zasadowym grupy $-\text{COOH}$ natychmiast reagują z $\text{NaOH}$, tworząc sole sodowe (aniony).'
      - text: 'chlorek glicyniowy i chlorek alaniniowy.'
        feedback: 'Kationy (chlorowodorki) powstają podczas hydrolizy kwasowej w $\text{HCl}$, a nie w $\text{NaOH}$.'
      - text: 'glicynian sodu, alaninian sodu i gazowy amoniak.'
        feedback: 'Grupy $-\text{NH}_2$ aminokwasów nie odszczepiają się jako amoniak podczas standardowej hydrolizy wiązań peptydowych.'
    explanation: 'Równanie reakcji: $\text{Gly-Ala} + 2\,\text{NaOH} \xrightarrow{T} \text{H}_2\text{NCH}_2\text{COONa} + \text{H}_2\text{NCH}(\text{CH}_3)\text{COONa} + \text{H}_2\text{O}$.'
  - question: 'Peptyd zbudowany jest z $5$ reszt glicyny ($M = 75\ \text{g/mol}$). Jaka jest jego masa molowa?'
    options:
      - text: '$303\ \text{g/mol}$'
        correct: true
      - text: '$375\ \text{g/mol}$'
        feedback: 'Zapomniano odjąć masę cząsteczek wody wydzielonych podczas kondensacji ($4 \cdot 18\ \text{g/mol}$).'
      - text: '$285\ \text{g/mol}$'
        feedback: 'Odjęto $5$ moli wody zamiast $4$ – w pentapeptydzie występują dokładnie $5 - 1 = 4$ wiązania peptydowe!'
      - text: '$357\ \text{g/mol}$'
        feedback: 'Odjęto tylko $1$ mol wody zamiast $4$ moli.'
    explanation: 'Pentapeptyd zawiera $5 - 1 = 4$ wiązania peptydowe, więc $M = 5 \cdot 75 - 4 \cdot 18 = 375 - 72 = 303\ \text{g/mol}$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: 'Podsumowanie'
text: |
  - **Wiązanie peptydowe** ($-\text{CO}-\text{NH}-$) powstaje w reakcji kondensacji aminokwasów (z odszczepieniem $\text{H}_2\text{O}$). Delokalizacja elektronów nadaje wiązaniu $\text{C}-\text{N}$ częściowo podwójny charakter i **płaską, sztywną budowę**.
  - Peptydy zapisujemy od **N-końca** (wolna grupa $-\text{NH}_2$ po lewej) do **C-końca** (wolna grupa $-\text{COOH}$ po prawej), dlatego **Gly-Ala** i **Ala-Gly** są różnymi związkami (izomerami sekwencji).
  - W **hydrolizie kwasowej** peptydów powstają **kationy** aminokwasów (chlorowodorki), a w **hydrolizie zasadowej** – **aniony** (sole metali) oraz $1\ \text{mol}\ \text{H}_2\text{O}$ na mol peptydu (dla reszt obojętnych).
  - **Reakcja biuretowa** ($\text{Cu(OH)}_2$ w nadmiarze $\text{NaOH}$ $\rightarrow$ fioletowe zabarwienie) potwierdza obecność co najmniej **dwóch wiązań peptydowych** (dodatnia od tripeptydów wzwyż; ujemna dla dipeptydów i wolnych aminokwasów).
```
