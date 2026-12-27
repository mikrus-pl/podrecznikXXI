---
title: "Alkiny: reakcje addycji, uwodnienie etynu i odróżnianie węglowodorów"
requirements: ["XIII.3"]
minutes: 45
status: recenzja
goals:
  - 'wyjaśnisz, dlaczego etyn spala się kopcącym płomieniem na powietrzu, a w czystym tlenie daje płomień używany do spawania metali,'
  - 'zapiszesz równania spalania oraz jedno- i dwustopniowej addycji wodoru, bromu, chloru i chlorowodoru do etynu i innych prostych alkinów,'
  - 'wyjaśnisz, dlaczego uwodnienie etynu prowadzi do etanalu (aldehydu), a nie do alkoholu z wiązaniem podwójnym,'
  - 'zaprojektujesz próbę z wodą bromową pozwalającą odróżnić węglowodory nasycone od nienasyconych oraz porównasz zużycie bromu przez alken i alkin.'
keywords: [alkiny, etyn, acetylen, wiązanie potrójne, addycja dwustopniowa, woda bromowa, uwodnienie etynu, etanal, spalanie etynu]
---

## Płomień spawalniczy, kłęby sadzy i zaskakujące przemiany

Kiedy spawacz przecina grubą stalową płytę jasnym płomieniem przekraczającym trzy tysiące stopni Celsjusza, wykorzystuje energię spalania acetylenu – najprostszego przedstawiciela **alkinów**. Ten sam gaz zapalony na zwykłym powietrzu zamiast czystego płomienia daje gęste kłęby czarnej sadzy, a w probówce pochłania dwa razy więcej bromu niż poznany wcześniej eten. Zrozumienie budowy alkinów wyjaśnia jednocześnie, skąd bierze się tak gorący płomień i dlaczego te cząsteczki są tak reaktywne.

Ta lekcja domyka obraz głównych rodzin węglowodorów i pokazuje, jak w praktyce laboratoryjnej odróżnić związki nasycone od nienasyconych. Zobaczysz tu także pierwsze zaskakujące przejście między klasami związków organicznych: reakcję, w której prosty gaz węglowodorowy zamienia się w aldehyd – substancję, którą dokładnie poznasz już za kilka lekcji.

```recap
title: Zanim zaczniesz – przypomnij sobie reakcje alkenów i alkanów
prompt: Jeśli potrzebujesz szybkiego przypomnienia addycji do wiązania podwójnego lub budowy benzenu, otwórz odpowiednią kartę.
tabs:
  - label: Addycja do alkenów
    text: 'Alkeny zawierają jedno wiązanie $\pi$ i przyłączają po jednej cząsteczce $\text{H}_2$, $\text{Br}_2$, $\text{HCl}$ albo $\text{H}_2\text{O}$ na każde wiązanie podwójne.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/alkeny-addycja-i-polimeryzacja
    linkLabel: Wróć do lekcji o alkenach
  - label: Substytucja i spalanie alkanów
    text: 'Alkany mają wyłącznie wiązania pojedyncze – w temperaturze pokojowej nie odbarwiają wody bromowej, a z chlorem reagują dopiero na świetle.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/typy-reakcji-organicznych-i-substytucja-alkanow
    linkLabel: Wróć do lekcji o alkanach
  - label: Pierścień benzenowy
    text: 'Benzen ($\text{C}_6\text{H}_6$) ma zdelokalizowaną chmurę sześciu elektronów, dlatego mimo niskiej zawartości wodoru nie odbarwia wody bromowej jak alkeny i alkiny.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/grupy-funkcyjne-i-klasy-zwiazkow
    linkLabel: Przypomnij sobie budowę benzenu
```

## Wiązanie potrójne: jedno wiązanie $\sigma$ i dwa wiązania $\pi$

W cząsteczce **etynu** ($\text{H}-\text{C}\equiv\text{C}-\text{H}$), nazywanego zwyczajowo **acetylenem**, między atomami węgla występuje **wiązanie potrójne**. Nie składa się ono z trzech jednakowych połączeń, lecz z jednego mocnego **wiązania $\sigma$** (utrzymującego oś cząsteczki) oraz aż **dwóch** słabszych **wiązań $\pi$** (wystających wokół osi i łatwych do rozerwania).

Ta prosta cecha tłumaczy wszystkie najważniejsze właściwości alkinów. Ponieważ na jeden atom węgla przypada w etynie tylko jeden atom wodoru, udział masowy węgla przekracza w nim **$92\%$**. Jednocześnie obecność dwóch wiązań $\pi$ oznacza, że **addycja** – czyli przyłączanie nowych atomów bez powstawania produktu ubocznego – nie musi kończyć się po jednym kroku, lecz może przebiegać w **dwóch etapach**:

- po rozerwaniu pierwszego wiązania $\pi$ alkin przechodzi w alken (lub pochodną alkenu),
- po rozerwaniu drugiego wiązania $\pi$ powstaje związek nasycony (alkan lub jego pochodna).

## Spalanie etynu – dlaczego tak łatwo kopci?

Tak wysoka zawartość procentowa węgla sprawia, że do całkowitego spalenia etynu potrzeba stosunkowo dużo tlenu. Na zwykłym powietrzu (które zawiera około $21\%$ tlenu) tlenu jest za mało, więc część węgla wydziela się w postaci gorących drobinek **sadzy**. To właśnie rozżarzone cząsteczki sadzy świecą jaskrawym żółtym światłem i tworzą czarny dym.

W palniku spawalniczym do etynu doprowadza się czysty tlen z osobnej butli. Zachodzi wtedy spalanie całkowite, podczas którego wydziela się ogromna ilość energii.

```derivation
title: 'Trzy rodzaje spalania etynu (C₂H₂)'
intro: 'Zapisujemy osobno równania spalania całkowitego, półspalania i spalania niecałkowitego etynu.'
idea: 'Bilansujemy atomy węgla, potem atomy wodoru, a na końcu tlenu. Gdy przy $\text{O}_2$ pojawia się współczynnik połówkowy, mnożymy całe równanie przez $2$.'
parts:
  - label: '1. Spalanie całkowite (w czystym tlenie, płomień spawalniczy)'
    steps:
      - eq: '2\,\text{C}_2\text{H}_2 + 5\,\text{O}_2 \rightarrow 4\,\text{CO}_2 + 2\,\text{H}_2\text{O}'
        op: 'Mnożymy przez 2, aby usunąć ułamek 2,5 przy tlenie'
        why: 'Dla jednej cząsteczki $\text{C}_2\text{H}_2$ powstają $2\,\text{CO}_2$ i $1\,\text{H}_2\text{O}$, czyli $5$ atomów tlenu ($2{,}5\,\text{O}_2$). Pomnożenie równania przez $2$ daje najmniejsze liczby całkowite.'
    final: '2\,\text{C}_2\text{H}_2 + 5\,\text{O}_2 \rightarrow 4\,\text{CO}_2 + 2\,\text{H}_2\text{O}'
  - label: '2. Półspalanie (ograniczony dostęp tlenu, powstaje toksyczny CO)'
    steps:
      - eq: '2\,\text{C}_2\text{H}_2 + 3\,\text{O}_2 \rightarrow 4\,\text{CO} + 2\,\text{H}_2\text{O}'
        op: 'Bilansujemy atomy O w CO i H₂O'
        why: 'Dla $1\,\text{C}_2\text{H}_2$ potrzeba $2$ atomów tlenu na $2\,\text{CO}$ i $1$ atomu tlenu na $\text{H}_2\text{O}$, czyli $1{,}5\,\text{O}_2$. Po pomnożeniu przez $2$ otrzymujemy $3\,\text{O}_2$.'
    final: '2\,\text{C}_2\text{H}_2 + 3\,\text{O}_2 \rightarrow 4\,\text{CO} + 2\,\text{H}_2\text{O}'
  - label: '3. Spalanie niecałkowite (na powietrzu, obfita sadza)'
    steps:
      - eq: '2\,\text{C}_2\text{H}_2 + \text{O}_2 \rightarrow 4\,\text{C} + 2\,\text{H}_2\text{O}'
        op: 'Tlen wiąże wyłącznie wodór z etynu'
        why: 'Jedna cząsteczka $\text{C}_2\text{H}_2$ potrzebuje tylko jednego atomu tlenu do utworzenia $\text{H}_2\text{O}$, więc na $2\,\text{C}_2\text{H}_2$ przypada dokładnie jedna cząsteczka $\text{O}_2$.'
    final: '2\,\text{C}_2\text{H}_2 + \text{O}_2 \rightarrow 4\,\text{C} + 2\,\text{H}_2\text{O}'
result: 'Etyn zawiera ponad $92\%$ węgla masowo, dlatego przy dostępie zwykłego powietrza łatwo ulega spalaniu niecałkowitemu z wydzieleniem sadzy.'
```

## Odróżnianie węglowodorów: doświadczenie z wodą bromową

W laboratorium podstawową **reakcją charakterystyczną** – czyli prostym testem dającym jednoznaczną, widoczną zmianę pozwalającą rozpoznać grupę związków – jest próba z **wodą bromową**. Woda bromowa to rozcieńczony, pomarańczowobrunatny wodny roztwór bromu ($\text{Br}_2$), a nie czysty, ciemnobrunatny i silnie parujący brom. Odróżnia ona węglowodory nasycone (alkany) od nienasyconych (alkenów i alkinów).

Przepuść w symulacji trzy różne gazy przez wodę bromową i zajrzyj przez lupę na poziom pojedynczej cząsteczki. Zwróć uwagę na różnicę między etenem a etynem: w etynie do jednej cząsteczki przyłączają się aż dwie cząsteczki bromu!

```scene
model: chemia/woda-bromowa
title: 'Woda bromowa wobec metanu, etenu i etynu'
caption: 'Wybierz gaz i naciśnij „Przepuść gaz”. W lupie po prawej widać, ile cząsteczek bromu przyłącza pojedyncza cząsteczka gazu.'
height: 490
params: { gaz: etyn, etap: 0, wniosek: true }
controls:
  - id: gaz
    label: Badany gaz
    type: choice
    value: etyn
    options:
      - { value: metan, label: 'metan (alkan)' }
      - { value: eten, label: 'eten (alken)' }
      - { value: etyn, label: 'etyn (alkin)' }
steps:
  - title: Metan – brak odbarwienia
    text: 'Metan ma wyłącznie wiązania pojedyncze. Cząsteczki $\text{Br}_2$ odbijają się od niego i barwa wody bromowej nie ulega zmianie.'
    state: { gaz: metan, etap: 1, wniosek: true }
    focus: probowka
  - title: Eten – jedna cząsteczka bromu
    text: 'W etenie pęka jedno wiązanie $\pi$ w $\text{C}=\text{C}$. Do każdej cząsteczki etenu przyłącza się jedna cząsteczka $\text{Br}_2$, tworząc bezbarwny 1,2-dibromoetan.'
    state: { gaz: eten, etap: 1, wniosek: true }
    focus: wiazanie-wielokrotne
  - title: Etyn – aż dwie cząsteczki bromu
    text: 'W etynie pękają kolejno oba wiązania $\pi$ w $\text{C}\equiv\text{C}$. Jedna cząsteczka etynu wiąże dwie cząsteczki $\text{Br}_2$, dając 1,1,2,2-tetrabromoetan.'
    state: { gaz: etyn, etap: 1, wniosek: true }
    focus: rownanie
  - title: Porównaj samodzielnie
    text: 'Przełączaj gazy i uruchamiaj doświadczenie od nowa. Zwróć uwagę na stosunek molowy węglowodoru do bromu w równaniu na dole.'
    state: { gaz: etyn, etap: 0, wniosek: true }
    focus: obserwacje
parts:
  - id: probowka
    name: Probówka z wodą bromową
    text: 'Pomarańczowobrunatny wodny roztwór bromu ($\text{Br}_2$). Jego odbarwienie świadczy o reakcji addycji.'
  - id: gaz
    name: Rurka doprowadzająca gaz
    text: 'Wprowadza badany węglowodór bezpośrednio do roztworu.'
  - id: czasteczka
    name: Cząsteczka węglowodoru w lupie
    text: 'Powiększenie pokazuje, czy przy atomach węgla są wiązania wielokrotne mogące przyjąć nowe atomy.'
  - id: wiazanie-wielokrotne
    name: Wiązanie wielokrotne
    text: 'W etenie jedna dodatkowa kreska wiąże $1\,\text{Br}_2$; w etynie dwie dodatkowe kreski wiążą $2\,\text{Br}_2$.'
  - id: brom
    name: Cząsteczki bromu
    text: 'Czysty brom to ciemnobrunatna ciecz; w wodzie tworzy barwny roztwór, który znika po utworzeniu bezbarwnej bromopochodnej.'
  - id: rownanie
    name: Równanie i nazwa produktu
    text: 'Pełny zapis reakcji wraz z proporcją molową węglowodoru i bromu.'
  - id: obserwacje
    name: Obserwacja i wniosek
    text: 'Zestawienie tego, co widać w probówce, z budową badanej cząsteczki.'
```

```callout
kind: wskazowka
title: Czy woda bromowa odróżni alken od alkinu?
text: 'Zarówno alken (eten), jak i alkin (etyn) odbarwiają wodę bromową – sama zmiana barwy potwierdza jedynie obecność wiązania wielokrotnego. Jeśli jednak zmierzymy **ilość** odbarwionego bromu, zobaczymy kluczową różnicę: $1\text{ mol}$ etenu wiąże maksymalnie $1\text{ mol}$ $\text{Br}_2$, a $1\text{ mol}$ etynu aż $2\text{ mole}$ $\text{Br}_2$. Pamiętaj też, że aromatyczny **benzen** nie odbarwia wody bromowej ze względu na trwałość zdelokalizowanego pierścienia.'
```

## Reakcje addycji do etynu krok po kroku

Rozpatrzmy wszystkie cztery główne reakcje addycji do etynu ($\text{CH}\equiv\text{CH}$): z wodorem, bromem (lub chlorem), chlorowodorem oraz wodą.

```derivation
title: 'Dwustopniowa addycja H₂, Br₂ i HCl do etynu'
intro: 'Przy niedomiarze reagenta (stosunek molowy $1:1$) reakcja może zatrzymać się na pochodnej etenu. W nadmiarze reagenta (stosunek $1:2$) oba wiązania $\pi$ pękają całkowicie.'
idea: 'Każde z dwóch wiązań $\pi$ w wiązaniu potrójnym $\text{C}\equiv\text{C}$ przyłącza jedną cząsteczkę odczynnika.'
parts:
  - label: '1. Uwodornienie etynu (etap I → eten, etap II → etan)'
    steps:
      - eq: |
          \begin{aligned}
          \text{CH}\equiv\text{CH} + \text{H}_2 &\xrightarrow{\text{kat.}} \text{CH}_2=\text{CH}_2 \\
          \text{CH}\equiv\text{CH} + 2\,\text{H}_2 &\xrightarrow{\text{Ni}} \text{CH}_3-\text{CH}_3
          \end{aligned}
        op: 'Przyłączamy 1 lub 2 cząsteczki wodoru'
        why: 'W nadmiarze wodoru na katalizatorze niklowym powstaje nasycony etan. Aby zatrzymać reakcję na etenie, stosuje się specjalny, osłabiony katalizator.'
    final: '\text{eten } (1:1) \text{ lub etan } (1:2)'
  - label: '2. Bromowanie etynu (analogicznie przebiega chlorowanie z Cl₂)'
    steps:
      - eq: |
          \begin{aligned}
          \text{CH}\equiv\text{CH} + \text{Br}_2 &\rightarrow \text{CHBr}=\text{CHBr} \\
          \text{CH}\equiv\text{CH} + 2\,\text{Br}_2 &\rightarrow \text{CHBr}_2-\text{CHBr}_2
          \end{aligned}
        op: 'Tworzymy 1,2-dibromoeten lub 1,1,2,2-tetrabromoetan'
        why: 'Najpierw po jednym atomie bromu trafia do każdego z węgli, a potem druga cząsteczka $\text{Br}_2$ wysyca pozostałe wiązanie podwójne. Z chlorem powstają odpowiednio 1,2-dichloroeten i 1,1,2,2-tetrachloroetan.'
    final: '\text{1,2-dibromoeten } (1:1) \text{ lub 1,1,2,2-tetrabromoetan } (1:2)'
  - label: '3. Addycja chlorowodoru (HCl) – dwa kolejne etapy'
    steps:
      - eq: '\text{CH}\equiv\text{CH} + \text{HCl} \rightarrow \text{CH}_2=\text{CHCl}'
        op: 'Etap I: powstaje chloroeten (chlorek winylu), a w etapie II działa reguła Markownikowa'
        why: 'W pierwszym etapie powstaje chloroeten (chlorek winylu – monomer poli(chlorku winylu), czyli PVC). Cząsteczka ta jest już niesymetryczna, więc w drugim etapie wodór z $\text{HCl}$ dołącza do grupy $\text{CH}_2=$, a drugi atom chloru do węgla z już obecnym chlorem.'
      - eq: '\text{CH}_2=\text{CHCl} + \text{HCl} \rightarrow \text{CH}_3-\text{CHCl}_2'
        op: 'Odczytujemy sumaryczny produkt dla stosunku 1:2'
    final: '\text{CH}\equiv\text{CH} + 2\,\text{HCl} \rightarrow \text{CH}_3-\text{CHCl}_2 \;\text{(1,1-dichloroetan)}'
```

```scene
model: chemia/etyn-krokami
title: Ile razy można dołączyć wodór do etynu?
experiment: Sprawdź po każdym kroku, czy przy każdym węglu nadal zbiegają się cztery kreski.
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: choice
    label: Dodano
    value: 0
    options:
      - label: 0 H₂
        value: 0
      - label: 1 H₂
        value: 1
      - label: 2 H₂
        value: 2
steps:
  - title: Trzy kreski
    text: W etynie dwa atomy węgla łączą trzy wiązania. Przy każdym węglu jest jeden wodór.
    state:
      wartosc: 0
  - title: Pierwsza para
    text: Do każdego węgla dołącza po jednym wodorze. Między węglami zostają dwie kreski. Tak wygląda bilans częściowego uwodornienia.
    state:
      wartosc: 1
  - title: Druga para
    text: Po pełnym uwodornieniu węgiel z węglem łączy już tylko jedno wiązanie. Dwie cząsteczki H₂ dały cztery nowe atomy H.
    state:
      wartosc: 2
```

## Zaskakujący wyjątek: uwodnienie etynu prowadzi do aldehydu!

Skoro uwodnienie etenu daje etanol, mogłoby się wydawać, że uwodnienie etynu da po prostu alkohol z wiązaniem podwójnym ($\text{CH}_2=\text{CH}-\text{OH}$, czyli etenol). W laboratorium obserwujemy jednak coś innego!

Gdy przepuszczamy etyn przez zakwaszony wodny roztwór zawierający jony rtęci(II) ($\text{Hg}^{2+}/\text{H}^+$), zamiast alkoholu z wiązaniem podwójnym otrzymujemy **etanal** ($\text{CH}_3-\text{CHO}$) – aldehyd o charakterystycznym zapachu zielonych jabłek.

Dlaczego tak się dzieje? W pierwszej chwili rzeczywiście powstaje **etenol** (alkohol winylowy, $\text{CH}_2=\text{CH}-\text{OH}$), w którym grupa hydroksylowa ($-\text{OH}$) jest połączona bezpośrednio z atomem węgla wiązania podwójnego $\text{C}=\text{C}$. Taki układ atomów jest jednak **skrajnie nietrwały**.

Cząsteczka ulega więc natychmiastowemu **przegrupowaniu**, nazywanemu w chemii **tautomerią**. Przegrupowanie (tautomeria) polega na samorzutnym przeskoku atomu wodoru z grupy $-\text{OH}$ do sąsiedniego węgla $\text{CH}_2$ oraz jednoczesnym przesunięciu wiązania podwójnego między węgiel i tlen ($\text{C}=\text{O}$). Nie jest to reakcja z nowym reagentem ani rozpad cząsteczki na kawałki – te same atomy po prostu ustawiają się w znacznie trwalszy izomer, czyli **etanal** ($\text{CH}_3-\text{CHO}$).

```derivation
title: 'Uwodnienie etynu – powstanie etanalu'
intro: 'Zapisujemy addycję wody do etynu w obecności katalizatora ($\text{Hg}^{2+}/\text{H}^+$) z zaznaczeniem nietrwałego produktu pośredniego.'
idea: 'Cząsteczkę wody dzielimy na $\text{H}$ i $-\text{OH}$, przyłączamy do wiązania potrójnego, a następnie przegrupowujemy nietrwały etenol w trwały etanal.'
steps:
  - text: 'Etap 1 – addycja wody daje nietrwały alkohol winylowy (etenol):'
    eq: '\text{CH}\equiv\text{CH} + \text{H}_2\text{O} \xrightarrow{\text{Hg}^{2+},\,\text{H}^+} \left[\text{CH}_2=\text{CH}-\text{OH}\right]'
    op: 'Zaznaczamy w nawiasie nietrwały związek pośredni'
    why: 'Grupa $-\text{OH}$ bezpośrednio przy węglu wiązania podwójnego $\text{C}=\text{C}$ nie utrzymuje się w stanie wolnym.'
  - text: 'Etap 2 – natychmiastowe przegrupowanie do aldehydu (etanalu):'
    eq: '\left[\text{CH}_2=\text{CH}-\text{OH}\right] \rightarrow \text{CH}_3-\text{CHO}'
    op: 'Wodór z grupy –OH przechodzi na CH₂, a wiązanie podwójne na C=O'
    why: 'Wiązanie podwójne $\text{C}=\text{O}$ jest silniejsze i korzystniejsze energetycznie niż układ $\text{C}=\text{C}-\text{OH}$. Liczba wszystkich atomów ($\text{C}_2\text{H}_4\text{O}$) pozostaje dokładnie taka sama.'
final: '\text{CH}\equiv\text{CH} + \text{H}_2\text{O} \xrightarrow{\text{Hg}^{2+},\,\text{H}^+} \text{CH}_3-\text{CHO}'
```

```callout
kind: uwaga
title: Nie wpisuj alkoholu jako produktu uwodnienia etynu!
text: 'Zapamiętaj tę ważną różnicę między alkenami a alkinami: uwodnienie **etenu** daje alkohol (**etanol**), natomiast uwodnienie **etynu** daje aldehyd (**etanal**, $\text{CH}_3-\text{CHO}$). W równaniu sumarycznym możesz zapisać od razu przejście do $\text{CH}_3-\text{CHO}$, a nawias z $[\text{CH}_2=\text{CH}-\text{OH}]$ pomaga zrozumieć, skąd bierze się ten produkt.'
```

```steps
title: Jak bezbłędnie zapisywać reakcje addycji do alkinów?
steps:
  - icon: 1️⃣
    title: Sprawdź, czy zadanie mówi o stosunku molowym 1:1 czy o nadmiarze (1:2)
    text: 'Przy stosunku $1:1$ wiązanie potrójne przechodzi w podwójne. Przy nadmiarze reagenta ($1:2$) oba wiązania $\pi$ pękają i powstaje związek nasycony.'
  - icon: 2️⃣
    title: Przy HCl zastosuj regułę Markownikowa w drugim etapie
    text: 'Jeśli przyłączasz dwie cząsteczki $\text{HCl}$ do etynu, oba atomy chloru trafiają do tego samego atomu węgla ($\text{CH}_3-\text{CHCl}_2$).'
  - icon: 3️⃣
    title: Przy wodzie pamiętaj o przegrupowaniu do związku karbonylowego
    text: 'W reakcji etynu z $\text{H}_2\text{O}$ zawsze zapisuj jako końcowy produkt **etanal** ($\text{CH}_3-\text{CHO}$), nigdy nietrwały etenol.'
done: Znasz wszystkie kluczowe przemiany alkinów i unikniesz najczęstszej pułapki z uwodnieniem etynu!
```

## Poćwicz równania i obliczenia dla alkinów

```reveal
title: 'Zadanie 1: Addycja chloru i chlorowodoru do propynu'
prompt: |
  Napisz za pomocą wzorów półstrukturalnych równania reakcji propynu ($\text{CH}\equiv\text{C}-\text{CH}_3$) z nadmiarem (stosunek molowy $1:2$):
  1. chloru ($\text{Cl}_2$),
  2. chlorowodoru ($\text{HCl}$) – wskaż produkt główny.
hint: 'W drugim przykładzie sprawdź, który z dwóch atomów węgla przy wiązaniu potrójnym ma atom wodoru, a który nie ma go wcale.'
idea: 'Nadmiar reagenta oznacza rozerwanie obu wiązań $\pi$. W reakcji z $\text{HCl}$ reguła Markownikowa działa dwukrotnie na korzyść tego samego kierunku.'
parts:
  - label: '1. propyn + nadmiar Cl₂'
    steps:
      - eq: '\text{CH}\equiv\text{C}-\text{CH}_3 + 2\,\text{Cl}_2 \rightarrow \text{CHCl}_2-\text{CCl}_2-\text{CH}_3'
        op: 'Dopisujemy po 2 atomy chloru do obu węgli wiązania potrójnego'
        why: 'Pękają oba wiązania $\pi$, więc węgiel $\text{C}1$ i węgiel $\text{C}2$ przyłączają łącznie cztery atomy chloru. Powstaje 1,1,2,2-tetrachloropropan.'
    final: '\text{1,1,2,2-tetrachloropropan}'
  - label: '2. propyn + nadmiar HCl'
    steps:
      - eq: '\text{CH}\equiv\text{C}-\text{CH}_3 + 2\,\text{HCl} \rightarrow \text{CH}_3-\text{CCl}_2-\text{CH}_3'
        op: 'Kierujemy oba atomy H do węgla C1'
        why: 'Węgiel $\text{C}1$ ma $1$ atom wodoru, a węgiel $\text{C}2$ ma $0$ atomów wodoru. Zgodnie z regułą Markownikowa oba atomy $\text{H}$ dołączają do $\text{C}1$, a oba atomy $\text{Cl}$ do $\text{C}2$.'
    final: '\text{2,2-dichloropropan}'
```

```reveal
title: 'Zadanie 2: Ile moli bromu odbarwi mieszanina?'
prompt: |
  Przez nadmiar wody bromowej przepuszczono gazową mieszaninę złożoną z $1\text{ mola}$ metanu, $1\text{ mola}$ etenu oraz $1\text{ mola}$ etynu. Oblicz, ile moli bromu ($\text{Br}_2$) przereagowało łącznie w tym doświadczeniu.
hint: 'Sprawdź osobno, ile moli $\text{Br}_2$ wiąże $1\text{ mol}$ każdego z trzech gazów w temperaturze pokojowej.'
idea: 'Metan nie reaguje z wodą bromową ($0\text{ moli}$ $\text{Br}_2$), eten ma jedno wiązanie $\pi$ ($1\text{ mol}$ $\text{Br}_2$), a etyn ma dwa wiązania $\pi$ ($2\text{ mole}$ $\text{Br}_2$).'
steps:
  - text: 'Sumujemy liczbę moli bromu zużytych przez poszczególne składniki:'
    eq: 'n(\text{Br}_2) = 0\text{ mol} + 1\text{ mol} + 2\text{ mol} = 3\text{ mole}'
    op: 'Dodajemy zużycie bromu dla metanu, etenu i etynu'
    why: 'W warunkach doświadczenia metan jest bierny, $1\text{ mol}$ etenu wiąże $1\text{ mol}$ $\text{Br}_2$, a $1\text{ mol}$ etynu wiąże $2\text{ mole}$ $\text{Br}_2$.'
final: '3\text{ mole }\text{Br}_2'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego etyn spalany na zwykłym powietrzu wytwarza wyraźny, kopcący płomień pełen sadzy?'
    options:
      - text: 'Ma bardzo wysoką zawartość procentową węgla (ponad $92\%$), więc przy ograniczonym dopływie tlenu z powietrza łatwo zachodzi spalanie niecałkowite.'
        correct: true
      - text: 'Zawiera domieszki siarki, które w płomieniu zamieniają się w czarny proszek.'
        feedback: 'Czysty etyn ($\text{C}_2\text{H}_2$) składa się wyłącznie z węgla i wodoru – czarny nalot to czysty węgiel (sadza).'
      - text: 'Etyn nie reaguje z tlenem i rozkłada się wyłącznie na wodór i popiół.'
        feedback: 'Etyn reaguje z tlenem bardzo energicznie – w czystym tlenie spala się całkowicie do $\text{CO}_2$ i $\text{H}_2\text{O}$ w temperaturze powyżej $3000^\circ\text{C}$.'
    explanation: 'Wysoki stosunek liczby atomów węgla do wodoru sprawia, że w powietrzu brakuje tlenu do całkowitego utlenienia całego węgla i powstaje sadza.'
  - question: 'Który produkt powstaje w reakcji uwodnienia etynu ($\text{CH}\equiv\text{CH} + \text{H}_2\text{O}$) w obecności jonów $\text{Hg}^{2+}$ i kwasu?'
    options:
      - text: 'etanal ($\text{CH}_3-\text{CHO}$).'
        correct: true
      - text: 'etanol ($\text{CH}_3-\text{CH}_2-\text{OH}$).'
        feedback: 'Etanol powstaje podczas uwodnienia etenu ($\text{C}_2\text{H}_4$), a nie etynu ($\text{C}_2\text{H}_2$).'
      - text: 'trwały alkohol winylowy ($\text{CH}_2=\text{CH}-\text{OH}$).'
        feedback: 'Etenol jest skrajnie nietrwałym produktem pośrednim i natychmiast przegrupowuje się do etanalu.'
    explanation: 'Grupa $-\text{OH}$ przy węglu wiązania podwójnego jest nietrwała, dlatego etenol samorzutnie przechodzi w izomeryczny aldehyd – etanal.'
  - question: 'Jakie jest prawidłowe równanie reakcji całkowitego bromowania etynu w nadmiarze wody bromowej?'
    options:
      - text: '$\text{CH}\equiv\text{CH} + 2\,\text{Br}_2 \rightarrow \text{CHBr}_2-\text{CHBr}_2$'
        correct: true
      - text: '$\text{CH}\equiv\text{CH} + \text{Br}_2 \rightarrow \text{CH}_2\text{Br}-\text{CH}_2\text{Br}$'
        feedback: 'Sprawdź liczbę atomów wodoru! Po lewej są tylko $2$ atomy $\text{H}$, a po prawej aż $4$. Ponadto do wysycenia wiązania potrójnego potrzeba $2\,\text{Br}_2$.'
      - text: '$\text{CH}\equiv\text{CH} + 2\,\text{Br}_2 \rightarrow \text{CBr}\equiv\text{CBr} + 2\,\text{HBr}$'
        feedback: 'Alkiny reagują z wodą bromową przez addycję do wiązania potrójnego, a nie przez substytucję wodoru.'
    explanation: 'W nadmiarze bromu pękają oba wiązania $\pi$, więc każda cząsteczka etynu przyłącza dwie cząsteczki $\text{Br}_2$, tworząc 1,1,2,2-tetrabromoetan.'
  - question: 'W trzech nieopisanych butlach znajdują się osobno: metan, eten i etyn. Która metoda pozwoli je rozróżnić?'
    options:
      - text: 'Przepuszczenie jednakowych ilości (np. po $1\text{ molu}$) gazów przez wodę bromową i porównanie ilości odbarwionego bromu: metan $0$, eten $1\text{ mol}$, etyn $2\text{ mole}$.'
        correct: true
      - text: 'Wyłącznie test zmiany barwy wody bromowej bez pomiaru ilościowego – każdy z trzech gazów da inny kolor roztworu.'
        feedback: 'Zarówno eten, jak i etyn po prostu odbarwiają wodę bromową do bezbarwnej cieczy; nie powstają różne barwy.'
      - text: 'Zmieszanie gazów z czystą wodą – tylko etyn rozpuści się całkowicie z wydzieleniem gazu.'
        feedback: 'Wszystkie trzy węglowodory są niepolarne i bardzo słabo rozpuszczają się w wodzie.'
    explanation: 'Metan w ogóle nie odbarwia wody bromowej, a etyn wiąże dokładnie dwa razy więcej moli bromu niż taka sama liczba moli etenu.'
```

## Podsumowanie

- **Wiązanie potrójne $\text{C}\equiv\text{C}$** w alkinach składa się z jednego wiązania $\sigma$ i dwóch słabszych wiązań $\pi$, co umożliwia **dwustopniową addycję**.
- Ze względu na bardzo wysoką zawartość węgla (ponad $92\%$) **etyn** spala się na powietrzu mocno kopcącym płomieniem z sadzą, natomiast w czystym tlenie daje bardzo gorący płomień spawalniczy.
- Etyn przyłącza kolejno jedną lub dwie cząsteczki $\text{H}_2$, $\text{Br}_2$, $\text{Cl}_2$ oraz $\text{HCl}$ (w drugim etapie z $\text{HCl}$ zgodnie z regułą Markownikowa powstaje 1,1-dichloroetan).
- **Uwodnienie etynu** ($\text{H}_2\text{O}$ wobec $\text{Hg}^{2+}/\text{H}^+$) biegnie przez nietrwały etenol i prowadzi do **etanalu** ($\text{CH}_3-\text{CHO}$).
- Próba z **wodą bromową** odróżnia węglowodory nasycone (brak zmian) od nienasyconych (odbarwienie), a ilość zużytego bromu pozwala odróżnić alken ($1\text{ mol}$ $\text{Br}_2$) od alkinu ($2\text{ mole}$ $\text{Br}_2$).
