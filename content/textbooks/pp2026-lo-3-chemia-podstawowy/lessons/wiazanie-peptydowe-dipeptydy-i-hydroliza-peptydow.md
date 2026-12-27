---
title: "Wiązanie peptydowe, dipeptydy i hydroliza peptydów"
requirements: ["XVIII.9", "XVIII.10", "XVIII.11"]
minutes: 45
status: recenzja
goals:
  - 'zapiszesz równanie kondensacji dwóch cząsteczek aminokwasów i wskażesz w produkcie wiązanie peptydowe,'
  - 'utworzysz wzory różnych dipeptydów powstających z dwóch podanych aminokwasów,'
  - 'opiszesz przebieg hydrolizy peptydu i odtworzysz wzory półstrukturalne aminokwasów z danego wzoru peptydu.'
keywords: [kondensacja aminokwasów, wiązanie peptydowe, peptydy, dipeptydy, glicyna, alanina, hydroliza peptydów]
---

## Jak z dwudziestu cegiełek powstają tysiące białek i jak rozkłada je żołądek?

Białka w Twoich mięśniach, włosach, enzymach, hormonach i przeciwciałach powstają z zaledwie dwudziestu podstawowych $\alpha$-aminokwasów. Z kolei po każdym białkowym posiłku – na przykład po zjedzeniu jajecznicy lub fasoli – Twój żołądek i jelita rozcinają długie łańcuchy z powrotem na pojedyncze aminokwasy, które przenikają do krwi.

W tej lekcji zrozumiesz mechanizm chemiczny, który łączy aminokwasy w długie łańcuchy oraz pozwala je później rozłożyć. Opanowanie budowy **wiązania peptydowego** i reakcji **hydrolizy** przygotuje Cię do kolejnego tematu, w którym zbadasz kształt białek, przyczyny ich ścinania i metody wykrywania ich w żywności.

```recap
title: Przypomnij przed startem
tabs:
  - label: Czym jest grupa funkcyjna?
    text: |
      Grupa funkcyjna to stały, aktywny fragment kilku atomów przyłączony do szkieletu węglowego, **nie osobna cząsteczka**. To dzięki dwóm różnym grupom na końcach aminokwasy mogą łączyć się ze sobą w łańcuchy.
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/grupy-funkcyjne-i-klasy-zwiazkow
  - label: Budowa α-aminokwasów
    text: |
      Każdy $\alpha$-aminokwas ma dwie aktywne grupy funkcyjne przy atomie węgla $\text{C}_\alpha$: kwasową grupę karboksylową ($-\text{COOH}$) oraz zasadową grupę aminową ($-\text{NH}_2$).
    link: /lekcja/pp2026-lo-3-chemia-podstawowy/alfa-aminokwasy-i-jony-obojnacze
  - label: Czym jest reakcja kondensacji?
    text: |
      W reakcji kondensacji dwie cząsteczki łączą się w jedną większą z jednoczesnym odłączeniem małej cząsteczki – najczęściej cząsteczki wody ($\text{H}_2\text{O}$), podobnie jak w reakcji estryfikacji.
    link: /lekcja/pp2026-lo-3-chemia-podstawowy/estry-zapachy-natury-i-reakcja-estryfikacji
```

## Kondensacja dwóch aminokwasów i wiązanie peptydowe

Łączenie aminokwasów zachodzi w reakcji **kondensacji**. W chemii słowo to nie oznacza skraplania pary wodnej, lecz połączenie dwóch cząsteczek w jedną większą z jednoczesnym odłączeniem małej cząsteczki (najczęściej wody). Gdy spotykają się dwa aminokwasy, grupa karboksylowa ($-\text{COOH}$) pierwszego reaguje z grupą aminową ($-\text{NH}_2$) drugiego – pamiętaj, że obie grupy to aktywne fragmenty tych cząsteczek, a nie osobne związki.

Z grupy $-\text{COOH}$ odłącza się fragment $-\text{OH}$, a z grupy $-\text{NH}_2$ odłącza się atom wodoru $-\text{H}$. Te trzy atomy łączą się w cząsteczkę **wody ($\text{H}_2\text{O}$)**. Między atomem węgla grupy karbonylowej ($-\text{CO}-$) a atomem azotu ($-\text{NH}-$) powstaje trwałe wiązanie kowalencyjne.

Utworzone ugrupowanie atomów ($-\text{CO}-\text{NH}-$) nazywamy **wiązaniem peptydowym**. Produkt złożony z dwóch połączonych reszt aminokwasowych to **dipeptyd** (przedrostek *di-* oznacza „dwa” – jest to jedna nowa cząsteczka, a nie luźna para dwóch aminokwasów). Zobacz ten mechanizm na modelu kondensacji dwóch cząsteczek glicyny.

```scene
model: chemia/kondensacja-glicyny
title: 'Kondensacja dwóch cząsteczek glicyny w dipeptyd'
caption: 'Przejdź przez kolejne etapy, aby zobaczyć, które atomy tworzą wodę, gdzie pojawia się wiązanie peptydowe i jak powstaje długi łańcuch białka.'
height: 500
controls:
  - id: etap
    label: Etap
    type: choice
    value: 0
    options:
      - { value: 0, label: 'Dwie glicyny' }
      - { value: 1, label: 'Co odejdzie?' }
      - { value: 2, label: 'Dipeptyd + H₂O' }
      - { value: 3, label: 'Łańcuch białka' }
steps:
  - title: Dwie cząsteczki glicyny naprzeciw siebie
    text: 'Pierwsza cząsteczka ustawia swoją grupę karboksylową ($-\text{COOH}$) naprzeciw grupy aminowej ($-\text{NH}_2$) drugiej cząsteczki. Policz atomy w liczniku na dole.'
    state: { etap: 0 }
    focus: grupa-karboksylowa
  - title: Fragmenty, które utworzą wodę
    text: 'Z grupy $-\text{COOH}$ pierwszej glicyny odejdzie grupa $-\text{OH}$, a z grupy $-\text{NH}_2$ drugiej glicyny jeden atom wodoru $\text{H}$.'
    state: { etap: 1 }
    focus: oh
  - title: Wiązanie peptydowe i cząsteczka wody
    text: 'Powstał dipeptyd (glicyloglicyna) połączony wiązaniem peptydowym $-\text{CO}-\text{NH}-$ w zielonej ramce. Liczba wszystkich atomów po obu stronach równania jest identyczna!'
    state: { etap: 2 }
    focus: wiazanie-peptydowe
  - title: Od dipeptydu do długiego białka
    text: 'Dipeptyd ma nadal wolną grupę $-\text{NH}_2$ z lewej i wolną grupę $-\text{COOH}$ z prawej strony. Dzięki temu mogą dołączać kolejne aminokwasy, tworząc długi łańcuch białka.'
    state: { etap: 3 }
    focus: lancuch
parts:
  - id: grupa-aminowa
    name: Grupa aminowa –NH₂
    text: 'Wolna grupa aminowa na lewym końcu (N-końcu) cząsteczki.'
  - id: grupa-karboksylowa
    name: Grupa karboksylowa –COOH
    text: 'Wolna grupa karboksylowa na prawym końcu (C-końcu) cząsteczki.'
  - id: oh
    name: Odchodząca grupa –OH
    text: 'Fragment grupy karboksylowej pierwszego aminokwasu, który wejdzie w skład cząsteczki wody.'
  - id: h-aminowy
    name: Odchodzący atom H
    text: 'Atom wodoru z grupy aminowej drugiego aminokwasu, który razem z $-\text{OH}$ utworzy $\text{H}_2\text{O}$.'
  - id: wiazanie-peptydowe
    name: Wiązanie peptydowe –CO–NH–
    text: 'Charakterystyczne ugrupowanie łączące reszty aminokwasowe w peptydach i białkach.'
  - id: woda
    name: Cząsteczka wody H₂O
    text: 'Produkt uboczny kondensacji. Zawsze powstaje tyle cząsteczek wody, ile utworzono wiązań peptydowych.'
  - id: lancuch
    name: Łańcuch polipeptydowy
    text: 'Wielokrotna kondensacja setek aminokwasów tworzy długi łańcuch zwijający się w kształt białka.'
  - id: licznik
    name: Bilans atomów
    text: 'Liczba atomów $\text{C}$, $\text{H}$, $\text{N}$ i $\text{O}$ przed reakcją i po niej pozostaje bez zmian.'
```

```callout
kind: definicja
title: Wiązanie peptydowe i podział peptydów
text: |
  - **Wiązanie peptydowe** to ugrupowanie atomów $-\text{C}(=\text{O})-\text{NH}-$ (często zapisywane skrótowo jako $-\text{CO}-\text{NH}-$), łączące reszty aminokwasowe.
  - **Dipeptyd** powstaje z $2$ aminokwasów ($1$ wiązanie peptydowe), **tripeptyd** z $3$ aminokwasów ($2$ wiązania peptydowe), a długie łańcuchy nazywamy **polipeptydami** i **białkami**.
```

## Dlaczego z dwóch różnych aminokwasów powstają dwa różne dipeptydy?

Gdy łączysz ze sobą dwie identyczne cząsteczki glicyny, powstaje tylko jeden dipeptyd (**Gly–Gly**). Sytuacja zmienia się, gdy połączysz dwa **różne** aminokwasy, na przykład **glicynę (Gly)** i **alaninę (Ala)**.

Każdy aminokwas ma dwa różne „zaczepy”: grupę $-\text{NH}_2$ i grupę $-\text{COOH}$. Dlatego kolejność ich połączenia ma znaczenie:
1. Gdy grupa $-\text{COOH}$ **glicyny** reaguje z grupą $-\text{NH}_2$ **alaniny**, powstaje dipeptyd **Gly–Ala** (glicyloalanina).
2. Gdy grupa $-\text{COOH}$ **alaniny** reaguje z grupą $-\text{NH}_2$ **glicyny**, powstaje inny związek – dipeptyd **Ala–Gly** (alanyloglicyna).

Oba dipeptydy mają ten sam wzór sumaryczny, ale różnią się kolejnością połączenia atomów i właściwościami. Takie związki nazywamy **izomerami konstytucyjnymi** – składają się z identycznych cegiełek, lecz ułożonych w innym porządku. Zapiszmy oba równania krok po kroku.

```derivation
title: Tworzenie dipeptydów Gly–Ala oraz Ala–Gly
intro: 'Zawsze zapisuj pierwszy aminokwas tak, aby jego grupa $-\text{COOH}$ stała po prawej stronie, a drugi tak, aby jego grupa $-\text{NH}_2$ stała po lewej stronie.'
parts:
  - label: '1. Dipeptyd Gly–Ala (glicyna oddaje –OH, alanina oddaje H)'
    task: '\text{H}_2\text{N}-\text{CH}_2-\text{COOH} + \text{H}_2\text{N}-\text{CH(CH}_3\text{)}-\text{COOH} \longrightarrow \text{?}'
    idea: 'Z grupy $-\text{COOH}$ glicyny odłączamy $-\text{OH}$, a z grupy $-\text{NH}_2$ alaniny atom $\text{H}$, po czym łączymy atom $\text{C}$ z atomem $\text{N}$.'
    steps:
      - eq: '\text{H}_2\text{N}-\text{CH}_2-\text{CO}\color{#ef4444}{-\text{OH}} + \color{#ef4444}{\text{H}-}\text{NH}-\text{CH(CH}_3\text{)}-\text{COOH}'
        op: 'Wyróżnienie fragmentów tworzących wodę'
        why: 'Glicyna stoi po lewej (wolna grupa $-\text{NH}_2$), a alanina po prawej (wolna grupa $-\text{COOH}$).'
      - eq: '\text{H}_2\text{N}-\text{CH}_2-\mathbf{CO-NH}-\text{CH(CH}_3\text{)}-\text{COOH} + \text{H}_2\text{O}'
        op: 'Zapisanie dipeptydu Gly–Ala z wyróżnionym wiązaniem peptydowym i wodą'
        why: 'Zwróć uwagę na kolejność: przy wolnej grupie $-\text{NH}_2$ jest fragment glicyny ($-\text{CH}_2-$), a przy wolnej grupie $-\text{COOH}$ fragment alaniny ($-\text{CH(CH}_3\text{)}-$).'
    final: '\text{H}_2\text{N}-\text{CH}_2-\text{CO}-\text{NH}-\text{CH(CH}_3\text{)}-\text{COOH} + \text{H}_2\text{O}'
  - label: '2. Dipeptyd Ala–Gly (alanina oddaje –OH, glicyna oddaje H)'
    task: '\text{H}_2\text{N}-\text{CH(CH}_3\text{)}-\text{COOH} + \text{H}_2\text{N}-\text{CH}_2-\text{COOH} \longrightarrow \text{?}'
    idea: 'Zamieniamy kolejność substratów: tym razem alanina używa swojej grupy $-\text{COOH}$, a glicyna grupy $-\text{NH}_2$.'
    steps:
      - eq: '\text{H}_2\text{N}-\text{CH(CH}_3\text{)}-\text{CO}\color{#ef4444}{-\text{OH}} + \color{#ef4444}{\text{H}-}\text{NH}-\text{CH}_2-\text{COOH}'
        op: 'Wyróżnienie fragmentów tworzących wodę'
        why: 'Tym razem po lewej stoi alanina z podstawnikiem $-\text{CH}_3$, a po prawej glicyna.'
      - eq: '\text{H}_2\text{N}-\text{CH(CH}_3\text{)}-\mathbf{CO-NH}-\text{CH}_2-\text{COOH} + \text{H}_2\text{O}'
        op: 'Zapisanie dipeptydu Ala–Gly i wody'
        why: 'Związek Ala–Gly jest inny niż Gly–Ala: grupa metylowa $-\text{CH}_3$ znajduje się teraz bliżej wolnej grupy aminowej.'
    final: '\text{H}_2\text{N}-\text{CH(CH}_3\text{)}-\text{CO}-\text{NH}-\text{CH}_2-\text{COOH} + \text{H}_2\text{O}'
```

```scene
model: chemia/kolejnosc-peptydu
title: Czy zamiana kolejności zmienia dipeptyd?
experiment: Włącz hydrolizę i porównaj oba produkty. Potem wyłącz ją i znajdź różnicę w położeniu CH₃ względem końca N.
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    label: Kolejność
    type: choice
    value: 0
    options:
      - value: 0
        label: Osobno
      - value: 1
        label: Gly–Ala
      - value: 2
        label: Ala–Gly
  - id: rozetnij
    type: toggle
    label: Hydroliza dipeptydu
    value: false
steps:
  - state:
      wartosc: 0
    title: Odszukaj dwa końce
    text: Każdy z aminokwasów ma grupę aminową i karboksylową. W środku planszy spotykają się grupy tworzące wiązanie. Z COOH odlicz OH, a z NH₂ jeden H. Razem dają wodę.
  - state:
      wartosc: 1
    title: Koniec N należy do glicyny
    text: Czytamy od wolnej grupy aminowej po lewej. W Gly–Ala boczna grupa CH₃ jest przy drugiej reszcie. Włącz hydrolizę. Co wraca po obu stronach przerwanego wiązania?
  - state:
      wartosc: 2
    title: Koniec N należy do alaniny
    text: W Ala–Gly grupa CH₃ znajduje się teraz przy pierwszej reszcie. Oba dipeptydy po hydrolizie dają te same dwa aminokwasy. Co pozwalało je rozróżnić przed rozcięciem?
caption: Gly to glicyna, Ala to alanina. Połącz je w obu kolejnościach i sprawdź, do której reszty należy boczna grupa CH₃. Pokazujemy uproszczone wzory bez ładunków.
```

## Hydroliza peptydów – jak rozciąć łańcuch z powrotem na aminokwasy?

**Hydroliza peptydów** (z greckiego *hydor* – woda i *lysis* – rozkład) to reakcja dokładnie odwrotna do kondensacji. Nie polega ona na zwykłym rozpuszczeniu peptydu w wodzie, lecz na chemicznym rozcięciu wiązań peptydowych ($-\text{CO}-\text{NH}-$) przez cząsteczki wody, co odtwarza wolne aminokwasy.

W czystej wodzie peptydy są bardzo trwałe, dlatego hydroliza wymaga odpowiednich warunków. W laboratorium przeprowadza się ją przez ogrzewanie z kwasem lub zasadą. W organizmie człowieka ten sam proces zachodzi łagodnie w temperaturze $36{,}6^\circ\text{C}$ dzięki specjalnym białkowym katalizatorom – **enzymom trawiennym** (takim jak pepsyna w żołądku i trypsyna w jelicie cienkim).

Aby bezbłędnie ustalić, jakie aminokwasy powstaną podczas hydrolizy dowolnego peptydu, zastosuj prosty przepis w trzech krokach.

```steps
title: Jak odczytać produkty hydrolizy peptydu?
steps:
  - icon: 🔍
    title: 'Krok 1: Odszukaj wszystkie wiązania peptydowe –CO–NH–'
    text: 'Przesuwaj wzrok wzdłuż głównego łańcucha i zaznacz każde ugrupowanie $-\text{CO}-\text{NH}-$. Liczba tych wiązań jest zawsze o jeden mniejsza niż liczba aminokwasów w peptydzie.'
  - icon: ✂️
    title: 'Krok 2: Przetnij każde wiązanie między C a N'
    text: 'Rozdziel łańcuch dokładnie w miejscu kreski łączącej atom węgla grupy $-\text{CO}-$ z atomem azotu grupy $-\text{NH}-$. Każde cięcie zużywa jedną cząsteczkę wody $\text{H}_2\text{O}$.'
  - icon: 💧
    title: 'Krok 3: Dopisz fragmenty wody (–OH do –CO– oraz –H do –NH–)'
    text: 'Do każdego przeciętego końca $-\text{CO}-$ dopisz grupę $-\text{OH}$ (odtwarzasz $-\text{COOH}$). Do każdego przeciętego końca $-\text{NH}-$ dopisz atom $-\text{H}$ (odtwarzasz $-\text{NH}_2$).'
done: Masz gotowe wzory półstrukturalne wszystkich aminokwasów budujących dany peptyd!
```

Zastosuj ten schemat do pełnej hydrolizy tripeptydu zawierającego glicynę, alaninę i serynę (aminokwas z grupą boczną $-\text{CH}_2\text{OH}$).

```derivation
title: Hydroliza tripeptydu krok po kroku
intro: 'Rozłóżmy tripeptyd o wzorze $\text{H}_2\text{N}-\text{CH}_2-\text{CO}-\text{NH}-\text{CH(CH}_3\text{)}-\text{CO}-\text{NH}-\text{CH(CH}_2\text{OH)}-\text{COOH}$ na trzy aminokwasy.'
steps:
  - eq: '\text{H}_2\text{N}-\text{CH}_2-\text{CO}\color{#ef4444}{\,\vert\,}\text{NH}-\text{CH(CH}_3\text{)}-\text{CO}\color{#ef4444}{\,\vert\,}\text{NH}-\text{CH(CH}_2\text{OH)}-\text{COOH} + 2\,\text{H}_2\text{O}'
    op: 'Zaznaczenie dwóch wiązań peptydowych i dobranie dwóch cząsteczek wody'
    why: 'Tripeptyd ma dokładnie $2$ wiązania peptydowe, więc do ich rozerwania potrzebne są $2$ cząsteczki $\text{H}_2\text{O}$.'
  - eq: '\text{H}_2\text{N}-\text{CH}_2-\text{CO}\mathbf{OH} \;+\; \mathbf{H}\text{NH}-\text{CH(CH}_3\text{)}-\text{CO}\mathbf{OH} \;+\; \mathbf{H}\text{NH}-\text{CH(CH}_2\text{OH)}-\text{COOH}'
    op: 'Dopisanie grup –OH do fragmentów –CO– oraz atomów H do fragmentów –NH–'
    why: 'Zapis $\text{HNH}-$ oznacza odtworzoną grupę aminową $\text{H}_2\text{N}-$, w której wyróżniono atom wodoru przyłączony z cząsteczki wody.'
  - eq: '\text{H}_2\text{N}-\text{CH}_2-\text{COOH} \;+\; \text{H}_2\text{N}-\text{CH(CH}_3\text{)}-\text{COOH} \;+\; \text{H}_2\text{N}-\text{CH(CH}_2\text{OH)}-\text{COOH}'
    op: 'Zapis końcowy trzech aminokwasów: glicyny, alaniny i seryny'
    why: 'Sprawdź liczbę atomów: każda z trzech cząsteczek ma własną grupę $-\text{NH}_2$ i $-\text{COOH}$ przy atomie węgla $\text{C}_\alpha$.'
result: 'Produktami hydrolizy są trzy $\alpha$-aminokwasy: glicyna, alanina i seryna.'
```

## Przećwicz kondensację i hydrolizę

```reveal
title: 'Zadanie 1: Kondensacja dwóch cząsteczek alaniny'
prompt: 'Zapisz równanie reakcji kondensacji dwóch cząsteczek alaniny ($\text{H}_2\text{N}-\text{CH(CH}_3\text{)}-\text{COOH}$) prowadzącej do dipeptydu Ala–Ala. Zaznacz słownie wiązanie peptydowe w produkcie.'
hint: 'Połącz grupę $-\text{COOH}$ pierwszej alaniny z grupą $-\text{NH}_2$ drugiej alaniny i pamiętaj o produkcie ubocznym – wodzie.'
parts:
  - label: 'Równanie tworzenia Ala–Ala'
    task: '2\,\text{H}_2\text{N}-\text{CH(CH}_3\text{)}-\text{COOH} \longrightarrow \text{?}'
    steps:
      - eq: '\text{H}_2\text{N}-\text{CH(CH}_3\text{)}-\text{COOH} + \text{H}_2\text{N}-\text{CH(CH}_3\text{)}-\text{COOH} \longrightarrow \text{H}_2\text{N}-\text{CH(CH}_3\text{)}-\mathbf{CO-NH}-\text{CH(CH}_3\text{)}-\text{COOH} + \text{H}_2\text{O}'
        op: 'Powstaje dipeptyd Ala–Ala (alanyloalanina) oraz jedna cząsteczka wody'
        why: 'Wiązaniem peptydowym jest środkowy fragment $-\text{CO}-\text{NH}-$ łączący obie reszty alaninowe.'
    final: '\text{H}_2\text{N}-\text{CH(CH}_3\text{)}-\text{CO}-\text{NH}-\text{CH(CH}_3\text{)}-\text{COOH} + \text{H}_2\text{O}'
```

```reveal
title: 'Zadanie 2: Hydroliza dipeptydu o nieznanym składzie'
prompt: 'Zapisz wzory półstrukturalne aminokwasów powstających w wyniku hydrolizy peptydu o wzorze: $\text{H}_2\text{N}-\text{CH(CH}_2\text{C}_6\text{H}_5\text{)}-\text{CO}-\text{NH}-\text{CH}_2-\text{COOH}$. Ile cząsteczek wody bierze udział w hydrolizie jednej cząsteczki tego peptydu?'
hint: 'Znajdź fragment $-\text{CO}-\text{NH}-$, przetnij wiązanie $\text{C}-\text{N}$, do lewej części dopisz $-\text{OH}$, a do prawej atom $-\text{H}$.'
answer: |
  W cząsteczce znajduje się **jedno** wiązanie peptydowe ($-\text{CO}-\text{NH}-$), więc hydroliza wymaga **jednej cząsteczki wody ($\text{H}_2\text{O}$)**.

  Powstają dwa $\alpha$-aminokwasy:
  1. $\text{H}_2\text{N}-\text{CH(CH}_2\text{C}_6\text{H}_5\text{)}-\text{COOH}$ (fenyloalanina),
  2. $\text{H}_2\text{N}-\text{CH}_2-\text{COOH}$ (glicyna).
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Które ugrupowanie atomów tworzy wiązanie peptydowe w peptydach i białkach?'
    options:
      - text: '$-\text{CO}-\text{NH}-$'
        correct: true
      - text: '$-\text{COO}-$'
        feedback: 'Ugrupowanie $-\text{COO}-$ to wiązanie estrowe, występujące w estrach i tłuszczach.'
      - text: '$-\text{CH}_2-\text{CH}_2-$'
        feedback: 'To fragment łańcucha węglowodorowego, bez atomów tlenu i azotu.'
  - question: 'Ile różnych dipeptydów można teoretycznie otrzymać z mieszaniny glicyny (Gly) i alaniny (Ala), jeśli dopuścimy także łączenie jednakowych aminokwasów?'
    options:
      - text: 'cztery: Gly–Gly, Ala–Ala, Gly–Ala oraz Ala–Gly'
        correct: true
      - text: 'dwa: Gly–Gly oraz Ala–Ala'
        feedback: 'Glicyna może się również łączyć z alaniną na dwa różne sposoby.'
      - text: 'trzy: Gly–Gly, Ala–Ala oraz Gly–Ala'
        feedback: 'Dipeptydy Gly–Ala i Ala–Gly to dwa różne związki, ponieważ wiązanie peptydowe jest niesymetryczne (inne grupy zostają wolne na końcach).'
  - question: 'Ile cząsteczek wody powstaje podczas kondensacji czterech cząsteczek aminokwasów w jeden łańcuchowy tetrapeptyd?'
    options:
      - text: '$3$ cząsteczki $\text{H}_2\text{O}$'
        correct: true
      - text: '$4$ cząsteczki $\text{H}_2\text{O}$'
        feedback: 'Cztery cegiełki połączone w jeden szereg wymagają tylko trzech połączeń (wiązań peptydowych), więc powstają $3$ cząsteczki wody.'
      - text: '$2$ cząsteczki $\text{H}_2\text{O}$'
        feedback: 'Dwie cząsteczki wody powstają podczas tworzenia tripeptydu (z trzech aminokwasów).'
  - question: 'Wskaż wszystkie poprawne stwierdzenia dotyczące hydrolizy peptydów.'
    multiple: true
    options:
      - { text: 'Podczas hydrolizy peptydu cząsteczki wody rozrywają wiązania peptydowe –CO–NH–.', correct: true }
      - { text: 'W układzie pokarmowym człowieka hydrolizę peptydów przyspieszają enzymy trawienne.', correct: true }
      - { text: 'Po rozerwaniu wiązania peptydowego fragment –CO– zyskuje grupę –OH, a fragment –NH– zyskuje atom H.', correct: true }
      - { text: 'Hydroliza dipeptydu prowadzi do powstania gazowego amoniaku i kwasu karboksylowego.' }
    explanation: 'Podczas hydrolizy peptydu odtwarzają się wolne aminokwasy – azot pozostaje związany z atomem węgla $\text{C}_\alpha$ w grupie $-\text{NH}_2$.'
```

## Podsumowanie

- Dwie cząsteczki aminokwasów łączą się w reakcji **kondensacji**: grupa $-\text{COOH}$ pierwszego aminokwasu reaguje z grupą $-\text{NH}_2$ drugiego, dając **dipeptyd** oraz cząsteczkę wody ($\text{H}_2\text{O}$).
- Reszty aminokwasowe łączy **wiązanie peptydowe** ($-\text{CO}-\text{NH}-$). Ponieważ końce łańcucha są różne, z dwóch różnych aminokwasów (np. Gly i Ala) powstają dwa różne dipeptydy (Gly–Ala i Ala–Gly).
- **Hydroliza peptydu** to reakcja odwrotna do kondensacji: woda (przy udziale kwasu, zasady lub enzymów) rozrywa wiązania peptydowe i odtwarza wolne $\alpha$-aminokwasy.
- Aby odczytać produkty hydrolizy, należy przeciąć każde wiązanie między $\text{C}$ a $\text{N}$ w $-\text{CO}-\text{NH}-$, dopisać $-\text{OH}$ do $-\text{CO}-$ oraz $-\text{H}$ do $-\text{NH}-$.
