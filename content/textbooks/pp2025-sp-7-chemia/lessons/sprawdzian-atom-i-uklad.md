---
title: "Sprawdzian: budowa atomu i układ okresowy"
requirements: ["I.8", "II.1", "II.2", "II.3", "II.4", "II.5", "II.7", "II.10"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz swoją wiedzę i umiejętności z całego Rozdziału 2,'
  - 'rozwiążesz osiem zróżnicowanych zadań otwartych i obliczeniowych z budowy atomu, klasyfikacji drobin, jonów, izotopów, reakcji jądrowych oraz układu okresowego,'
  - 'zweryfikujesz swoje przygotowanie w przekrojowym teście wyboru i ocenisz, czy warto wrócić do wybranej lekcji.'
keywords: [sprawdzian, atom, proton, neutron, elektron, kation, anion, cząsteczka, izotopy, reakcja jądrowa, układ okresowy]
---

## Jak pracować ze sprawdzianem?

Przed Tobą pełny sprawdzian podsumowujący Rozdział 2: **Atom, jądro i układ okresowy**. Aby rzetelnie sprawdzić swoją wiedzę:

1. W części I rozwiąż rozgrzewkowe zadania dopasowania i porządkowania.
2. W części II rozwiąż **w zeszycie** wszystkie **osiem zadań otwartych** – z pełnym tokiem rozumowania i obliczeniami – a dopiero potem odsłoń wzorcowe odpowiedzi.
3. W części III wypełnij końcowy test wyboru i sprawdź podsumowanie.

```callout
kind: wskazowka
title: 'Korzystaj z układu okresowego jak na prawdziwym sprawdzianie!'
text: 'Na sprawdzianie z chemii układ okresowy jest Twoją legalną mapą – poniżej masz podręczny wycinek pierwszych 20 pierwiastków, wystarczający do rozwiązania wszystkich zadań. Pamiętaj tylko: **nie zgaduj** liczby protonów ani elektronów w jonach – zawsze sprawdzaj bilans ładunków!'
```

### Podręczny fragment układu okresowego (okresy 1–4, Z = 1–20)

| Okres \ Grupa | 1 | 2 | 13 | 14 | 15 | 16 | 17 | 18 |
|---|---|---|---|---|---|---|---|---|
| **1** | $1\ \text{H}$ (wodór) | – | – | – | – | – | – | $2\ \text{He}$ (hel) |
| **2** | $3\ \text{Li}$ (lit) | $4\ \text{Be}$ (beryl) | $5\ \text{B}$ (bor) | $6\ \text{C}$ (węgiel) | $7\ \text{N}$ (azot) | $8\ \text{O}$ (tlen) | $9\ \text{F}$ (fluor) | $10\ \text{Ne}$ (neon) |
| **3** | $11\ \text{Na}$ (sód) | $12\ \text{Mg}$ (magnez) | $13\ \text{Al}$ (glin) | $14\ \text{Si}$ (krzem) | $15\ \text{P}$ (fosfor) | $16\ \text{S}$ (siarka) | $17\ \text{Cl}$ (chlor) | $18\ \text{Ar}$ (argon) |
| **4** | $19\ \text{K}$ (potas) | $20\ \text{Ca}$ (wapń) | – | – | – | – | – | – |

## Część I – Dopasuj i uporządkuj

```match
title: Połącz pojęcie lub zapis z właściwym opisem
pairs:
  - { left: 'proton (p⁺)', right: 'ciężka cząstka w jądrze o ładunku +1; jej liczba określa pierwiastek' }
  - { left: 'neutron (n⁰)', right: 'ciężka cząstka w jądrze o ładunku 0; jej liczba różni izotopy' }
  - { left: 'elektron (e⁻)', right: 'bardzo lekka cząstka o ładunku −1 w chmurze elektronowej' }
  - { left: 'kation', right: 'jon o ładunku dodatnim powstały przez oddanie elektronów' }
  - { left: 'anion', right: 'jon o ładunku ujemnym powstały przez przyjęcie elektronów' }
  - { left: 'izotopy', right: 'atomy o takim samym Z i różnej liczbie neutronów N' }
  - { left: 'reakcja jądrowa', right: 'przemiana samego jądra z ogromnym wydzieleniem energii' }
```

```order
task: 'Ułóż drobiny w kolejności od NAJMNIEJSZEJ do NAJWIĘKSZEJ liczby elektronów (sprawdź Z w tabeli i uwzględnij ładunek!).'
items:
  - 'Obojętny atom helu He (Z = 2 → 2 e⁻)'
  - 'Obojętny atom boru B (Z = 5 → 5 e⁻)'
  - 'Obojętny atom azotu N (Z = 7 → 7 e⁻)'
  - 'Kation sodu Na⁺ (Z = 11, oddał 1 → 10 e⁻)'
  - 'Obojętny atom siarki S (Z = 16 → 16 e⁻)'
  - 'Anion chlorkowy Cl⁻ (Z = 17, przyjął 1 → 18 e⁻)'
```

## Część II – Osiem zadań sprawdzianowych

Rozwiąż każde z ośmiu zadań w zeszycie, a następnie porównaj swoją odpowiedź z wzorcowym rozwiązaniem.

```reveal
title: Zadanie 1 – Wnętrze atomu i jego ładunek
prompt: 'Pewien obojętny atom ma w jądrze $7$ protonów i $8$ neutronów. a) Jak nazywa się ten pierwiastek i jaki ma symbol? b) Ile elektronów znajduje się w jego chmurze elektronowej? c) Jaki jest ładunek samego jądra tego atomu, a jaki jest łączny ładunek całego atomu? d) W której części atomu (w jądrze czy w chmurze elektronowej) skupia się niemal cała jego masa, a która część decyduje o jego rozmiarze?'
hint: 'Skorzystaj z tabeli układu okresowego powyżej, aby odczytać pierwiastek o $Z = 7$.'
intro: 'Dane: $7$ protonów, $8$ neutronów, atom obojętny.'
idea: 'O pierwiastku decyduje liczba protonów $Z$ – to numer kratki w układzie okresowym. Ładunki liczymy jak zawsze: proton $+1$, neutron $0$, elektron $-1$; w obojętnym atomie plusów i minusów jest tyle samo.'
parts:
  - label: 'a) Nazwa i symbol'
    steps:
      - eq: 'Z = 7'
        op: 'Szukamy kratki nr $7$ w układzie okresowym'
        why: 'Liczba protonów to liczba atomowa, czyli numer kratki pierwiastka. Każdy atom z $7$ protonami w jądrze to azot.'
    final: '\text{azot (N)}'
  - label: 'b) Liczba elektronów'
    steps:
      - eq: 'e^- = p^+'
        op: 'Podstawiamy $p^+ = 7$'
        why: 'Atom jest obojętny: ujemne elektrony muszą zrównoważyć dodatnie protony, a do tego potrzeba ich dokładnie tyle samo.'
    final: 'e^- = 7'
  - label: 'c) Ładunek jądra i całego atomu'
    steps:
      - eq: '7 \cdot (+1) + 8 \cdot 0 = +7'
        op: 'Dodajemy ładunek $7$ elektronów'
        why: 'Neutrony mają ładunek $0$, więc ładunek jądra dają same protony. Ładunek całego atomu to ładunek jądra razem z ładunkiem chmury elektronowej.'
      - eq: '(+7) + (-7) = 0'
    final: '\text{ładunek jądra} = +7,\quad \text{ładunek atomu} = 0'
result: 'd) Niemal cała **masa** atomu skupia się w **jądrze atomowym** – protony i neutrony są prawie $1840$ razy cięższe od elektronów. O **rozmiarze** atomu decyduje **chmura elektronowa** – to ona zajmuje niemal całą jego objętość, a jądro jest w środku maleńkie.'
```

```reveal
title: Zadanie 2 – Klasyfikacja drobin
prompt: 'Podziel poniższe drobiny na cztery grupy (**atomy**, **cząsteczki**, **kationy**, **aniony**): $\text{He}$, $\text{H}_2\text{O}$, $\text{Mg}^{2+}$, $\text{F}^-$, $\text{N}_2$, $\text{Na}$, $\text{NH}_4^+$, $\text{SO}_4^{2-}$, $\text{CO}_2$, $\text{Al}$. Dla drobin $\text{O}_2$ i $\text{O}^{2-}$ napisz jednym zdaniem, czym różni się znaczenie dwójki na dole od dwójki na górze.'
answer: '**Atomy:** $\text{He}$, $\text{Na}$, $\text{Al}$. **Cząsteczki:** $\text{H}_2\text{O}$, $\text{N}_2$, $\text{CO}_2$. **Kationy:** $\text{Mg}^{2+}$, $\text{NH}_4^+$. **Aniony:** $\text{F}^-$, $\text{SO}_4^{2-}$. W zapisie $\text{O}_2$ dwójka na dole oznacza **liczbę połączonych atomów tlenu w obojętnej cząsteczce**, natomiast w zapisie $\text{O}^{2-}$ symbol $2-$ na górze oznacza **ładunek ujemny anionu** (atom tlenu przyjął $2$ elektrony).'
```

```reveal
title: Zadanie 3 – Powstawanie kationu i anionu
prompt: 'Z obojętnych atomów wapnia ($\text{Ca}$, $Z = 20$) i siarki ($\text{S}$, $Z = 16$) powstają jony $\text{Ca}^{2+}$ oraz $\text{S}^{2-}$. a) Opisz słowami, co stało się z elektronami w każdym z tych dwóch przypadków. b) Podaj liczbę protonów i liczbę elektronów w jonie $\text{Ca}^{2+}$ oraz w jonie $\text{S}^{2-}$. c) Wyjaśnij, dlaczego kation wapnia $\text{Ca}^{2+}$ nie powstaje przez przyjęcie dwóch protonów.'
idea: 'Jony powstają, gdy atom oddaje albo przyjmuje **elektrony** – jądro się przy tym nie zmienia. Kation (ładunek $+$) elektrony oddał, anion (ładunek $-$) je przyjął; liczba przy znaku mówi, ile.'
parts:
  - label: 'a) Co stało się z elektronami?'
    steps:
      - eq: '\text{Ca}^{2+},\quad \text{S}^{2-}'
        op: 'Czytamy znak ładunku'
        why: 'Elektron to minus. Gdy atom traci $2$ minusy, przeważają plusy i ładunek wynosi $2+$. Gdy zyskuje $2$ minusy, przeważają minusy – ładunek $2-$.'
    final: '\text{Ca oddał } 2\ \text{e}^-,\quad \text{S przyjął } 2\ \text{e}^-'
  - label: 'b) kation $\text{Ca}^{2+}$'
    steps:
      - eq: 'Z = 20'
        op: 'Protonów tyle co w atomie, elektronów o $2$ mniej'
        why: 'Jądro się nie zmieniło, więc protonów nadal jest $20$. Kation oddał $2$ elektrony.'
      - eq: |
          \begin{aligned}
          p^+ &: \; 20 \\
          e^- &: \; 20 - 2 = 18
          \end{aligned}
    final: '20\ \text{p}^+,\ 18\ \text{e}^-'
  - label: 'b) anion $\text{S}^{2-}$'
    steps:
      - eq: 'Z = 16'
        op: 'Protonów tyle co w atomie, elektronów o $2$ więcej'
        why: 'Anion przyjął $2$ elektrony, więc tym razem je dodajemy.'
      - eq: |
          \begin{aligned}
          p^+ &: \; 16 \\
          e^- &: \; 16 + 2 = 18
          \end{aligned}
    final: '16\ \text{p}^+,\ 18\ \text{e}^-'
  - label: 'c) Dlaczego nie przez przyjęcie protonów?'
    steps:
      - eq: 'Z = 20 + 2 = 22'
        op: 'Inna liczba protonów – inny pierwiastek'
        why: 'Liczba protonów jest „dowodem tożsamości” pierwiastka: każda jej zmiana daje inny pierwiastek, a $22$ protony ma tytan. Poza tym protony siedzą w jądrze i nie biorą udziału w reakcjach chemicznych – atom może zmieniać tylko liczbę elektronów.'
    final: '\text{z } 22 \text{ protonami powstałby tytan, a nie wapń}'
```

```reveal
title: Zadanie 4 – Liczymy protony, neutrony i elektrony z zapisu jądra
prompt: 'Wyznacz liczbę protonów ($p^+$), neutronów ($n^0$) oraz elektronów ($e^-$) w trzech drobinach: a) ${}^{24}_{12}\text{Mg}$, b) ${}^{27}_{13}\text{Al}^{3+}$, c) ${}^{19}_{9}\text{F}^-$.'
hint: 'Pamiętaj: $p^+ = Z$, $n^0 = A - Z$, a liczbę elektronów $e^-$ dopasowujesz do ładunku drobiny!'
idea: 'Jądro jonu jest takie samo jak jądro atomu: protony to $Z$, neutrony to $A - Z$. Zmienia się tylko liczba elektronów: bez znaku ładunku jest ich tyle co protonów, kation oddał tyle elektronów, ile pokazuje ładunek, a anion tyle przyjął.'
parts:
  - label: 'a) atom magnezu'
    steps:
      - eq: '{}^{24}_{12}\text{Mg}'
        op: 'Brak znaku ładunku – elektronów tyle co protonów'
      - eq: |
          \begin{aligned}
          p^+ &: \; 12 \\
          n^0 &: \; 24 - 12 = 12 \\
          e^- &: \; 12
          \end{aligned}
    final: '12\ \text{p}^+,\ 12\ \text{n}^0,\ 12\ \text{e}^-'
  - label: 'b) kation glinu'
    steps:
      - eq: '{}^{27}_{13}\text{Al}^{3+}'
        op: 'Ładunek $3+$: oddał $3$ elektrony'
        why: 'Po oddaniu trzech minusów trzy protony zostają bez pary – stąd ładunek $3+$. Elektronów jest o $3$ mniej niż protonów.'
      - eq: |
          \begin{aligned}
          p^+ &: \; 13 \\
          n^0 &: \; 27 - 13 = 14 \\
          e^- &: \; 13 - 3 = 10
          \end{aligned}
    final: '13\ \text{p}^+,\ 14\ \text{n}^0,\ 10\ \text{e}^-'
  - label: 'c) anion fluorkowy'
    steps:
      - eq: '{}^{19}_{9}\text{F}^-'
        op: 'Ładunek $1-$: przyjął $1$ elektron'
        why: 'Jeden minus więcej niż plusów daje ładunek $1-$, więc do liczby protonów dodajemy $1$.'
      - eq: |
          \begin{aligned}
          p^+ &: \; 9 \\
          n^0 &: \; 19 - 9 = 10 \\
          e^- &: \; 9 + 1 = 10
          \end{aligned}
    final: '9\ \text{p}^+,\ 10\ \text{n}^0,\ 10\ \text{e}^-'
```

```reveal
title: Zadanie 5 – Izotopy czy różne pierwiastki?
prompt: 'Dla każdej z czterech par jąder rozstrzygnij, czy są to **izotopy tego samego pierwiastka**, czy **jądra dwóch różnych pierwiastków chemicznych**, i krótko uzasadnij wybór: a) ${}^{12}_{6}\text{C}$ i ${}^{14}_{6}\text{C}$, b) ${}^{14}_{6}\text{C}$ i ${}^{14}_{7}\text{N}$, c) ${}^{35}_{17}\text{Cl}$ i ${}^{37}_{17}\text{Cl}$, d) ${}^{1}_{1}\text{H}$ i ${}^{3}_{1}\text{H}$. Podaj też zwyczajowe nazwy izotopów z podpunktu d).'
answer: 'a) **Izotopy tego samego pierwiastka** (węgla) – mają jednakową liczbę protonów ($Z = 6$) i różną liczbę neutronów ($6$ i $8$). b) **Dwa różne pierwiastki** (węgiel i azot) – mają różne liczby protonów ($6 \neq 7$), mimo takiej samej liczby masowej $A = 14$. c) **Izotopy tego samego pierwiastka** (chloru) – oba mają $Z = 17$ protonów, ale $18$ i $20$ neutronów. d) **Izotopy tego samego pierwiastka** (wodoru) – oba mają $Z = 1$ proton, a $0$ i $2$ neutrony; nazywają się odpowiednio **prot** (${}^{1}_{1}\text{H}$) i **tryt** (${}^{3}_{1}\text{H}$).'
```

```reveal
title: Zadanie 6 – Reakcja jądrowa kontra reakcja chemiczna
prompt: 'a) Wskaż **dwie** zasadnicze różnice między reakcją chemiczną a reakcją jądrową. b) Do każdego z czterech procesów dopisz, czy jest to reakcja chemiczna, czy jądrowa: (1) rdzewienie żelaza, (2) fuzja wodoru w hel we wnętrzu Słońca, (3) rozszczepienie uranu w elektrowni jądrowej, (4) spalanie metanu w kuchence gazowej. c) Wymień dwa pokojowe zastosowania reakcji jądrowych lub izotopów promieniotwórczych poza energetyką.'
answer: 'a) (1) W reakcji chemicznej jądra pozostają nietknięte i nie powstają nowe pierwiastki, natomiast w reakcji jądrowej zmienia się samo jądro i często powstają inne pierwiastki lub izotopy. (2) Reakcja jądrowa uwalnia miliony razy więcej energii z tej samej masy materii niż reakcja chemiczna. b) (1) reakcja chemiczna, (2) reakcja jądrowa, (3) reakcja jądrowa, (4) reakcja chemiczna. c) Przykładowe zastosowania: **medycyna nuklearna i radioterapia** (diagnostyka obrazowa, niszczenie komórek nowotworowych, sterylizacja sprzętu), **datowanie radiowęglowe ${}^{14}\text{C}$** w archeologii, a także **jonizacyjne czujniki dymu** lub kontrola przemysłowa.'
```

```reveal
title: Zadanie 7 – Odczyt z układu okresowego
prompt: 'Korzystając z podręcznego układu okresowego na początku sprawdzianu: a) Wyjaśnij, według jakiej wielkości fizycznej uporządkowane są pierwiastki w tabeli. b) Podaj symbol, nazwę i charakter (metal / niemetal / gaz szlachetny) pierwiastka leżącego w **okresie 3, grupie 2**. c) Który pierwiastek ma bardziej zbliżone właściwości chemiczne do **chloru** ($\text{Cl}$): **siarka** ($\text{S}$) czy **fluor** ($\text{F}$)? Uzasadnij, odwołując się do budowy układu okresowego.'
answer: 'a) Pierwiastki są uporządkowane ściśle według **wzrastającej liczby atomowej $Z$** (liczby protonów w jądrze). b) W okresie 3 i grupie 2 leży **magnez ($\text{Mg}$)** ($Z = 12$) – jest to **metal**. c) Bardziej zbliżone właściwości do chloru ma **fluor ($\text{F}$)**, ponieważ leży z nim w **tej samej pionowej grupie (grupie 17 – fluorowce)**, a pierwiastki z jednej grupy mają podobne właściwości chemiczne.'
```

```reveal
title: 'Zadanie 8 – Zadanie przekrojowe: rozszyfruj drobinę X!'
prompt: 'Pewna jednoatomowa drobina **X** ma w jądrze **$16$ neutronów**, a w chmurze elektronowej **$18$ elektronów**. Wiadomo też, że pierwiastek tworzący tę drobinę leży w **okresie 3** i w **grupie 16** układu okresowego. a) Odczytaj nazwę, symbol i liczbę atomową $Z$ tego pierwiastka. b) Oblicz liczbę masową $A$ tej drobiny. c) Określ, czy drobina X jest atomem, kationem czy anionem, oblicz jej ładunek i zapisz ją w pełnej postaci ${}^{A}_{Z}\text{E}$ ze znakiem ładunku.'
hint: 'Zacznij od adresu w układzie okresowym (okres 3, grupa 16), aby odczytać $Z$. Potem dodaj $N$ do $Z$ (dostaniesz $A$) i porównaj $Z$ z liczbą elektronów ($18$).'
intro: 'Dane: $N = 16$, $18$ elektronów, okres 3, grupa 16. Szukane: pierwiastek i $Z$, liczba masowa $A$, rodzaj drobiny, jej ładunek i pełny zapis.'
idea: 'Okres i grupa to „adres” jednej kratki układu okresowego, a numer kratki to liczba protonów $Z$. Dalej: $A = Z + N$, a ładunek to plusy protonów razem z minusami elektronów.'
parts:
  - label: 'a) Pierwiastek i liczba atomowa'
    steps:
      - eq: '\text{okres 3, grupa 16}'
        op: 'Odczytujemy kratkę z układu okresowego'
        why: 'Okres to wiersz tabeli, grupa – kolumna. Na ich skrzyżowaniu stoi siarka ($\text{S}$), pierwiastek nr $16$.'
    final: '\text{siarka (S)},\ Z = 16'
  - label: 'b) Liczba masowa'
    task: 'A = Z + N'
    steps:
      - eq: 'A = 16 + 16'
        op: 'Dodajemy'
        why: 'Liczba masowa liczy wszystkie cząstki jądra: $16$ protonów i $16$ neutronów.'
    final: 'A = 32'
  - label: 'c) Rodzaj drobiny, ładunek i pełny zapis'
    steps:
      - eq: '(+16) + (-18) = -2'
        op: 'Minusów więcej – to anion; składamy pełny zapis'
        why: 'Elektronów jest o $2$ więcej niż protonów: atom siarki przyjął $2$ elektrony, więc przeważają minusy i drobina jest **anionem**. W zapisie $A = 32$ stoi u góry po lewej, $Z = 16$ na dole po lewej, a ładunek $2-$ w prawym górnym rogu.'
    final: '\text{anion},\ {}^{32}_{16}\text{S}^{2-}'
```

## Część III – Test wyboru (Sprawdź się)

```quiz
title: 'Sprawdzian końcowy – Rozdział 2 (9 pytań)'
questions:
  - question: 'Dlaczego każdy atom (np. atom węgla) jest jako całość elektrycznie obojętny?'
    options:
      - text: 'ponieważ ma w jądrze dokładnie tyle samo dodatnich protonów, co ujemnych elektronów w chmurze elektronowej'
        correct: true
      - text: 'ponieważ protony i neutrony mają przeciwne ładunki, które się znoszą'
        feedback: 'Neutrony mają ładunek 0 – ładunek dodatni protonów równoważą wyłącznie ujemne elektrony!'
      - text: 'ponieważ żadna z cząstek budujących atom nie posiada ładunku elektrycznego'
        feedback: 'Protony mają ładunek +1, a elektrony −1; dopiero ich suma daje zero.'
      - text: 'ponieważ w każdym atomie jest tyle samo neutronów co protonów'
        feedback: 'Liczba neutronów nie wpływa na ładunek (często nie jest nawet równa liczbie protonów, np. w ²³₁₁Na).'
  - question: 'Które zdanie najtrafniej opisuje skalę i rozkład masy w atomie?'
    options:
      - text: 'jądro jest około 100 000 razy mniejsze od całego atomu, ale skupia prawie całą jego masę'
        correct: true
      - text: 'jądro zajmuje prawie całą objętość atomu, a chmura elektronowa jest cieniutką skorupką'
        feedback: 'Jest odwrotnie: to chmura elektronowa zajmuje niemal całą objętość atomu (jak stadion), a jądro jest jak ziarnko piasku na środku boiska!'
      - text: 'elektrony są cięższe od protonów i stanowią większość masy atomu'
        feedback: 'Elektron jest prawie 1840 razy LŻEJSZY od protonu i neutronu.'
      - text: 'protony i elektrony są rozłożone równomiernie jak rodzynki w cieście'
        feedback: 'Doświadczenie Rutherforda obaliło ten dawny model już w 1911 roku.'
  - question: 'Która z wymienionych drobin jest jednocześnie WIELOATOMOWA i ELEKTRYCZNIE OBOJĘTNA (czyli jest cząsteczką)?'
    options:
      - text: 'CO₂'
        correct: true
      - text: 'OH⁻'
        feedback: 'OH⁻ ma ładunek −1, więc nie jest obojętną cząsteczką, tylko wieloatomowym anionem.'
      - text: 'Ar'
        feedback: 'Ar to pojedynczy atom (tylko 1 atom, nie wieloatomowa cząsteczka).'
      - text: 'NH₄⁺'
        feedback: 'NH₄⁺ ma ładunek +1, więc jest wieloatomowym kationem.'
  - question: 'Atom magnezu (Z = 12) zamienia się w kation Mg²⁺. Ile protonów i ile elektronów ma ten kation?'
    options:
      - text: '12 protonów i 10 elektronów'
        correct: true
      - text: '14 protonów i 12 elektronów'
        feedback: 'Protony w jądrze się nie zmieniają! Przy 14 protonach powstałby krzem, a nie magnez.'
      - text: '12 protonów i 14 elektronów'
        feedback: '12 protonów i 14 elektronów dałoby ładunek −2 (anion), a Mg²⁺ to kation o ładunku +2!'
      - text: '10 protonów i 12 elektronów'
        feedback: 'Sprawdź bilans: (+10) + (−12) = −2, a w dodatku 10 protonów to neon, nie magnez.'
  - question: 'Ile protonów i neutronów znajduje się w jądrze potasu ⁴⁰₁₉K?'
    options:
      - text: '19 protonów i 21 neutronów'
        correct: true
      - text: '19 protonów i 40 neutronów'
        feedback: '40 to łączna liczba protonów i neutronów (A). Neutrony liczymy odejmowaniem: 40 − 19 = 21.'
      - text: '21 protonów i 19 neutronów'
        feedback: 'Liczba protonów Z stoi na dole (19), a nie wynosi 21.'
      - text: '40 protonów i 19 neutronów'
        feedback: 'Większa liczba u góry to liczba masowa A, a mniejsza na dole to liczba atomowa Z (protony).'
  - question: 'Porównaj pary jąder. Która para to DWA RÓŻNE PIERWIASTKI, a NIE izotopy?'
    options:
      - text: '¹⁴₆C i ¹⁴₇N'
        correct: true
      - text: '¹²₆C i ¹⁴₆C'
        feedback: 'Oba jądra mają Z = 6, więc to izotopy tego samego pierwiastka (węgla).'
      - text: '³⁵₁₇Cl i ³⁷₁₇Cl'
        feedback: 'Oba jądra mają Z = 17, więc to izotopy chloru.'
      - text: '¹₁H i ²₁H'
        feedback: 'Oba jądra mają Z = 1, więc to izotopy wodoru (prot i deuter).'
  - question: 'Które zdanie poprawnie charakteryzuje reakcję jądrową?'
    options:
      - text: 'zmienia skład jądra atomowego, może prowadzić do powstania innego pierwiastka i uwalnia ogromne porcje energii'
        correct: true
      - text: 'polega wyłącznie na przemieszczaniu się zewnętrznych elektronów między atomami'
        feedback: 'To opis reakcji CHEMICZNEJ, w której jądra pozostają nietknięte.'
      - text: 'nie występuje nigdzie w przyrodzie – zachodzi wyłącznie w elektrowniach jądrowych'
        feedback: 'Reakcje jądrowe naturalnie napędzają Słońce i gwiazdy oraz zachodzą w skorupie Ziemi!'
      - text: 'zachodzi zawsze przy zwykłym podgrzewaniu substancji na szkolnym palniku'
        feedback: 'Płomień palnika ma energię wystarczającą tylko do reakcji chemicznych, a nie jądrowych.'
  - question: 'W układzie okresowym sód (Na, Z = 11) i potas (K, Z = 19) leżą w tej samej grupie 1, natomiast sód (Na) i chlor (Cl, Z = 17) w tym samym okresie 3. Który wniosek jest poprawny?'
    options:
      - text: 'sód i potas mają zbliżone właściwości chemiczne (oba to aktywne metale), bo należą do tej samej grupy'
        correct: true
      - text: 'sód i chlor mają bardzo podobne właściwości chemiczne, bo leżą w tym samym okresie'
        feedback: 'Sód to miękki metal, a chlor to gazowy niemetal! Zbliżone właściwości wynikają z położenia w tej samej GRUPIE (kolumnie).'
      - text: 'potas ma mniej protonów niż sód, bo leży niżej w tabeli'
        feedback: 'Niżej w tabeli liczba atomowa Z jest WIĘKSZA (potas ma Z = 19, sód Z = 11).'
      - text: 'chlor jest metalem, bo leży po prawej stronie okresu 3'
        feedback: 'Po prawej stronie układu okresowego leżą niemetale (i gazy szlachetne), a metale po lewej i w środku.'
  - question: 'Zaznacz WSZYSTKIE poprawne stwierdzenia podsumowujące Rozdział 2.'
    multiple: true
    options:
      - text: 'Kation Na⁺ (Z = 11) i anion O²⁻ (Z = 8) mają po 10 elektronów.'
        correct: true
      - text: 'Współczesny układ okresowy porządkuje pierwiastki według wzrastającej liczby atomowej Z.'
        correct: true
      - text: 'Datowanie radiowęglowe ¹⁴C i radioterapia w medycynie wykorzystują zjawiska jądrowe.'
        correct: true
      - text: 'Każda drobina złożona z więcej niż jednego atomu jest elektrycznie obojętna.'
        feedback: 'Istnieją jony wieloatomowe (np. OH⁻, NH₄⁺, SO₄²⁻), które mają kilka atomów i niezerowy ładunek!'
```

## Podsumowanie i autoocena

Policz punkty z zadań otwartych (po $2\ \text{pkt}$ za każde z 8 zadań = $16\ \text{pkt}$) oraz z testu wyboru ($9\ \text{pkt}$), łącznie $25\ \text{pkt}$:

- **22–25 pkt** – znakomity wynik! Budowa atomu, drobiny, izotopy, reakcje jądrowe i układ okresowy są opanowane perfekcyjnie.
- **17–21 pkt** – bardzo dobra podstawa! Sprawdź tylko, przy którym zagadnieniu pojawiła się drobna pomyłka, i zajrzyj na 5 minut do odpowiedniej lekcji.
- **poniżej 17 pkt** – warto wrócić do lekcji **Powtórka: atom, jony i układ okresowy** oraz **Warsztat: szyfr układu okresowego i budowa drobin**, a następnie spróbować rozwiązać zadania 3, 4, 5 i 8 jeszcze raz.
