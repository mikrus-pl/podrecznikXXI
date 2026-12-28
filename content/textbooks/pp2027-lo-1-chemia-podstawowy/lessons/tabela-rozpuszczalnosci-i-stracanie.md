---
title: "Reakcje strąceniowe: tabela rozpuszczalności i barwy osadów"
requirements: ["II.2", "II.3"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz na poziomie jonów, dlaczego zmieszanie dwóch klarownych roztworów czasem prowadzi do wytrącenia osadu, a czasem nie daje żadnej widocznej zmiany,'
  - 'odczytasz z tabeli rozpuszczalności soli i wodorotlenków, czy dany związek jonowy jest rozpuszczalny, trudno rozpuszczalny czy praktycznie nierozpuszczalny,'
  - 'rozpoznasz charakterystyczne barwy wybranych jonów w roztworach wodnych oraz barwy i wygląd typowych osadów,'
  - 'zapiszesz równania reakcji strąceniowych w postaci cząsteczkowej, jonowej pełnej i jonowej skróconej.'
keywords: [reakcja strąceniowa, osad, tabela rozpuszczalności, barwy jonów, barwy osadów, równanie jonowe pełne, równanie jonowe skrócone, jony widzowie]
---

## Złoty deszcz z dwóch bezbarwnych cieczy

Wyobraź sobie dwie kolby stojące obok siebie na stole laboratoryjnym. Obie zawierają idealnie klarowną, bezbarwną ciecz, nie do odróżnienia od czystej wody. W pierwszej znajduje się wodny roztwór azotanu(V) ołowiu(II) ($\text{Pb(NO}_3)_2$), a w drugiej roztwór jodku potasu ($\text{KI}$).

Wystarczy przelać zawartość jednej kolby do drugiej, by w ułamku sekundy roztwór zamienił się w gęstą, intensywnie żółtą zawiesinę! Jeśli całość ostrożnie ogrzejemy, a potem powoli ostudzimy, w kolbie zacznie opadać zjawiskowy **„złoty deszcz”** – tysiące migoczących, złocistych płatków krystalicznego jodku ołowiu(II) ($\text{PbI}_2$).

Tymczasem, gdy tak samo zmieszamy bezbarwne roztwory chlorku sodu ($\text{NaCl}$) i azotanu(V) potasu ($\text{KNO}_3$), ciecz pozostaje idealnie przezroczysta. Umiejętność przewidywania, kiedy pojawi się osad, służy na co dzień w laboratoriach analizy wody, oczyszczalniach ścieków oraz w syntezie czystych związków chemicznych. Otwiera ona też drogę do kolejnych lekcji o doświadczeniach strąceniowych i obliczeniach stechiometrycznych.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Reakcje strąceniowe zachodzą między swobodnymi jonami w roztworach wodnych. Otwórz kartę, jeśli chcesz odświeżyć wcześniejsze pojęcia.'
tabs:
  - label: 'Dysocjacja soli i wodorotlenków'
    text: 'Rozpuszczalne związki jonowe rozpadają się pod wpływem dipoli wody na swobodne kationy oraz aniony, przy zachowaniu bilansu atomów i ładunku.'
    link: /lekcja/pp2027-lo-1-chemia-podstawowy/wiazanie-jonowe-i-dysocjacja-dipolowa
    linkLabel: 'Wróć do lekcji o dysocjacji dipolowej'
  - label: 'Wzory i nazwy soli'
    text: 'Wzór soli składa się z symbolu kationu metalu (lub $\text{NH}_4^+$) oraz anionu reszty kwasowej, dobranych tak, aby suma ładunków wynosiła zero.'
    link: /lekcja/pp2026-sp-8-chemia/sole-budowa-wzory-nazwy
    linkLabel: 'Wróć do lekcji o budowie soli'
```

## Co się dzieje w zlewce po zmieszaniu dwóch elektrolitów?

W wodnych roztworach rozpuszczalnych soli nie ma całych kryształów – pływają w nich swobodne, uwodnione kationy i aniony. Gdy wlewasz jeden roztwór do drugiego, w jednym naczyniu spotykają się **cztery rodzaje jonów**, które zderzają się ze sobą ze wszystkich stron.

O losie każdej nowej pary (kation z pierwszego roztworu + anion z drugiego) rozstrzyga równowaga dwóch sił:

- **Wygrywają dipole wody:** jeśli przyciąganie między nową parą jonów jest zbyt słabe, by pokonać otoczki hydratacyjne, jony natychmiast się rozbiegają. Jeśli dotyczy to obu nowych par, w zlewce pozostaje klarowna mieszanina swobodnych jonów – **reakcja strąceniowa nie zachodzi**.
- **Wygrywa sieć krystaliczna:** jeśli kation i anion przyciągają się tak mocno, że wypychają wodę spomiędzy siebie, natychmiast tworzą mikrokryształy trudno rozpuszczalnego ciała stałego. Takie wytrącone ciało stałe nazywamy **osadem** i oznaczamy w równaniach strzałką skierowaną w dół ($\downarrow$).

Jony, które po zmieszaniu pozostają w wodzie w niezmienionej postaci i nie wchodzą w skład osadu, nazywamy **jonami widzami**. Z kolei to, która para jonów utworzy osad, pozwala szybko sprawdzić **tabela rozpuszczalności** – zestawienie wyników doświadczeń dla par kationów i anionów.

```callout
kind: definicja
title: Reakcja strąceniowa
text: '**Reakcja strąceniowa** to reakcja zachodząca w roztworze między jonami dwóch rozpuszczalnych elektrolitów, w wyniku której powstaje przynajmniej jeden produkt praktycznie nierozpuszczalny (lub trudno rozpuszczalny) w wodzie, wydzielający się w postaci osadu ($\downarrow$).'
```

Zobacz ten mechanizm na poziomie makroskopowym i jonowym w poniższym modelu:

```scene
model: chemia/stracanie-osadow
title: Dwa klarowne roztwory w jednej zlewce
caption: 'Z lewej probówki – to, co widać. Z prawej powiększenie: jony w wodzie. Kolory drobin są umowne (kolor pierwiastka), barwy cieczy i osadu – prawdziwe. Kliknij „Zmieszaj”, żeby zobaczyć cały przebieg.'
height: 470
start: steps
params: { para: pbno32-ki, etap: 0, panel: tabela }
controls:
  - id: para
    label: Para roztworów
    type: choice
    options: [{ value: pbno32-ki, label: 'Pb(NO₃)₂ + KI' }, { value: cuso4-naoh, label: 'CuSO₄ + NaOH' }, { value: nacl-kno3, label: 'NaCl + KNO₃' }]
steps:
  - title: Dwa roztwory osobno
    text: 'W probówce A jest roztwór azotanu(V) ołowiu(II), w B – jodku potasu. Oba są klarowne i bezbarwne. W powiększeniu widać, że w każdym pływają osobne jony: w A $\text{Pb}^{2+}$ i $\text{NO}_3^-$, w B $\text{K}^+$ i $\text{I}^-$.'
    state: { para: pbno32-ki, etap: 0, panel: tabela }
  - title: Cztery rodzaje jonów razem
    text: 'Po zmieszaniu w jednej zlewce spotykają się cztery rodzaje jonów. Każdy kation może teraz trafić na „nowy” anion: $\text{Pb}^{2+}$ na $\text{I}^-$, a $\text{K}^+$ na $\text{NO}_3^-$.'
    state: { para: pbno32-ki, etap: 1, panel: tabela }
  - title: Tabela rozstrzyga
    text: 'Szukamy w tabeli rozpuszczalności obu nowych par (w ramkach). $\text{KNO}_3$ ma symbol **R** – te jony zostaną w roztworze. $\text{PbI}_2$ ma symbol **N** – ta para wypadnie z cieczy.'
    focus: tabela
    state: { para: pbno32-ki, etap: 1, panel: tabela }
  - title: Żółty osad
    text: 'Każdy kation $\text{Pb}^{2+}$ łączy się z dwoma anionami $\text{I}^-$ w obojętny, nierozpuszczalny $\text{PbI}_2$, który opada na dno. W probówce: gęsta, intensywnie żółta zawiesina, potem żółty osad.'
    focus: osad
    state: { para: pbno32-ki, etap: 2, panel: tabela }
  - title: Jony widzowie
    text: 'Jony $\text{K}^+$ i $\text{NO}_3^-$ pływają dalej tak samo jak przed zmieszaniem – nie wzięły udziału w reakcji. To **jony widzowie**.'
    focus: jony-widzowie
    state: { para: pbno32-ki, etap: 2, panel: tabela }
  - title: A gdy żadna para nie jest N?
    text: 'Zmieszajmy $\text{NaCl}$ i $\text{KNO}_3$. Nowe pary $\text{NaNO}_3$ i $\text{KCl}$ mają w tabeli **R** – wszystkie cztery jony zostają w roztworze, ciecz jest klarowna. Reakcja strąceniowa nie zachodzi.'
    state: { para: nacl-kno3, etap: 2, panel: tabela }
parts:
  - id: probowki
    name: Probówki A i B
    text: 'Poziom makro – to, co widać gołym okiem: barwa roztworów, zmętnienie, osad na dnie.'
  - id: jony-widzowie
    name: Jony widzowie
    text: 'Jony, które po zmieszaniu dalej swobodnie pływają w roztworze, bo ich nowe pary są rozpuszczalne (R).'
  - id: osad
    name: Jony tworzące osad
    text: 'Kation z jednego roztworu i anion z drugiego tworzą związek praktycznie nierozpuszczalny (N) – mikrokryształy wypadają z cieczy i opadają na dno.'
  - id: tabela
    name: Krzyżówka jonów
    text: 'Na przekątnej – sole, które rozpuściliśmy (R). W ramkach – dwie nowe pary jonów; wystarczy jedna para N (lub T), żeby powstał osad.'
```

## Jak czytać tabelę rozpuszczalności soli i wodorotlenków?

Nie musisz zgadywać, która para jonów utworzy osad. Chemicy zebrali wyniki tysięcy doświadczeń w jednym niezwykle praktycznym narzędziu: **tabeli rozpuszczalności soli i wodorotlenków w wodzie** (w temperaturze pokojowej).

Wiersze odpowiadają anionom, a kolumny kationom (lub odwrotnie). Na przecięciu wybranego kationu i anionu znajdziesz jeden z czterech symboli:

- **R** – substancja **rozpuszczalna** w wodzie (dysocjuje na swobodne jony, nie tworzy osadu przy typowych stężeniach laboratoryjnych),
- **T** – substancja **trudno rozpuszczalna** (w stężonych roztworach wytrąca osad, np. $\text{CaSO}_4$, $\text{Ca(OH)}_2$, $\text{PbCl}_2$),
- **N** – substancja **praktycznie nierozpuszczalna** (natychmiast wytrąca osad, np. $\text{AgCl}$, $\text{BaSO}_4$, $\text{Cu(OH)}_2$, $\text{Fe(OH)}_3$, $\text{CaCO}_3$, $\text{PbI}_2$),
- **–** – związek nie istnieje w roztworze wodnym lub ulega w nim rozkładowi (np. zamiast $\text{AgOH}$ wytrąca się brunatny tlenek srebra $\text{Ag}_2\text{O}$).

Oto podręczny fragment tabeli dla najważniejszych jonów z pierwszej klasy liceum:

| Anion \ Kation | $\text{Na}^+$ | $\text{K}^+$ | $\text{NH}_4^+$ | $\text{Ca}^{2+}$ | $\text{Ba}^{2+}$ | $\text{Cu}^{2+}$ | $\text{Fe}^{3+}$ | $\text{Ag}^+$ | $\text{Pb}^{2+}$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $\text{OH}^-$ | R | R | R | T | R | N | N | – | N |
| $\text{NO}_3^-$ | R | R | R | R | R | R | R | R | R |
| $\text{Cl}^-$ | R | R | R | R | R | R | R | N | T |
| $\text{I}^-$ | R | R | R | R | R | – | – | N | N |
| $\text{SO}_4^{2-}$ | R | R | R | T | N | R | R | T | N |
| $\text{CO}_3^{2-}$ | R | R | R | N | N | – | – | N | N |

```callout
kind: zapamietaj
title: 'Cztery złote reguły, które oszczędzą Ci szukania w tabeli'
text: 'Na lekcji i na sprawdzianie masz dostęp do tablic chemicznych, ale cztery proste zasady pozwalają przewidywać wyniki w głowie w sekundę: (1) **wszystkie sole $\text{Na}^+$, $\text{K}^+$ i $\text{NH}_4^+$** są rozpuszczalne (R); (2) **wszystkie azotany(V) ($\text{NO}_3^-$)** są rozpuszczalne (R); (3) większość chlorków ($\text{Cl}^-$) i siarczanów(VI) ($\text{SO}_4^{2-}$) jest rozpuszczalna – główne nierozpuszczalne wyjątki to $\text{AgCl}$, $\text{BaSO}_4$ i $\text{PbSO}_4$; (4) większość wodorotlenków ($\text{OH}^-$) i węglanów ($\text{CO}_3^{2-}$) jest nierozpuszczalna (N), poza związkami metali 1. grupy oraz $\text{Ba(OH)}_2$.'
```

## Barwy jonów w roztworze i barwy charakterystycznych osadów

Zanim przelejesz roztwory, spójrz na ich kolor! Większość jonów metali z grup 1. i 2. ($\text{Na}^+$, $\text{K}^+$, $\text{Ca}^{2+}$, $\text{Ba}^{2+}$) oraz prostych anionów ($\text{Cl}^-$, $\text{NO}_3^-$, $\text{SO}_4^{2-}$, $\text{CO}_3^{2-}$, $\text{OH}^-$) jest w wodzie **bezbarwna**. Zupełnie inaczej zachowują się jony wielu **metali przejściowych** (pierwiastków środkowej części układu okresowego, np. miedzi, żelaza, chromu czy manganu), które nadają roztworom intensywne, charakterystyczne barwy.

### Charakterystyczne barwy jonów w roztworze wodnym

| Jon | Barwa roztworu wodnego | Przykładowa sól |
| :--- | :--- | :--- |
| $\text{Cu}^{2+}$ | niebieska (błękitna) | $\text{CuSO}_4$, $\text{CuCl}_2$, $\text{Cu(NO}_3)_2$ |
| $\text{Fe}^{3+}$ | żółtobrązowa (rdzawożółta) | $\text{FeCl}_3$, $\text{Fe}_2(\text{SO}_4)_3$ |
| $\text{Fe}^{2+}$ | bladozielona | $\text{FeSO}_4$, $\text{FeCl}_2$ |
| $\text{CrO}_4^{2-}$ | intensywnie żółta | $\text{K}_2\text{CrO}_4$, $\text{Na}_2\text{CrO}_4$ |
| $\text{MnO}_4^-$ | intensywnie fioletowa | $\text{KMnO}_4$ |

### Charakterystyczne barwy i wygląd osadów

Gdy jony tworzą nową sieć krystaliczną, osad zyskuje nie tylko określoną **barwę**, lecz także charakterystyczną **konsystencję** (wygląd). W pracowni obie te cechy pomagają błyskawicznie zidentyfikować produkt:

| Wzór i nazwa osadu | Barwa | Wygląd (konsystencja) i uwagi |
| :--- | :--- | :--- |
| $\text{Cu(OH)}_2$ – wodorotlenek miedzi(II) | niebieski | galaretowaty, objętościowy |
| $\text{Fe(OH)}_3$ – wodorotlenek żelaza(III) | czerwonobrunatny (rdzawy) | galaretowaty, objętościowy |
| $\text{AgCl}$ – chlorek srebra(I) | biały | serowaty (kłaczkowaty); pod wpływem światła ciemnieje |
| $\text{BaSO}_4$ – siarczan(VI) baru | biały | drobnokrystaliczny, ciężki (szybko opada na dno) |
| $\text{CaCO}_3$ – węglan wapnia | biały | drobnokrystaliczny (proszkowy, główny składnik kredy) |
| $\text{PbI}_2$ – jodek ołowiu(II) | intensywnie żółty | krystaliczny (po krystalizacji efekt „złotego deszczu”) |

```callout
kind: ciekawostka
title: 'Barwa roztworu a barwa osadu'
text: 'Dwa bezbarwne roztwory mogą dać barwny osad – dokładnie tak dzieje się przy strącaniu intensywnie żółtego $\text{PbI}_2$ z bezbarwnych $\text{Pb(NO}_3)_2$ i $\text{KI}$! Z kolei gdy do niebieskiego roztworu $\text{CuSO}_4$ dodamy nadmiar bezbarwnego $\text{NaOH}$, wytrąci się niebieski osad $\text{Cu(OH)}_2$, a ciecz ponad osadem stanie się bezbarwna, bo jony $\text{Cu}^{2+}$ zostały usunięte z roztworu.'
```

## Trzy poziomy zapisu równania reakcji strąceniowej

Chemik opisuje reakcję strąceniową na trzech stopniach szczegółowości:
- **Równanie cząsteczkowe** pokazuje całe wzory związków przed i po reakcji (z oznaczeniem osadu strzałką $\downarrow$).
- **Równanie jonowe pełne** rozpisuje na osobne jony wyłącznie substancje rozpuszczalne (R), zostawiając osad (N) w zapisie nierozpisanym.
- **Równanie jonowe skrócone** powstaje po wykreśleniu jonów widzów z obu stron i pokazuje wyłącznie te jony, które faktycznie tworzą osad.

Zobacz te trzy zapisy razem na przykładzie niebieskiego roztworu $\text{CuSO}_4$ i bezbarwnego roztworu $\text{NaOH}$:

```scene
model: chemia/stracanie-osadow
title: 'CuSO₄ + NaOH – od zlewki do równania'
caption: 'Niebieski roztwór siarczanu(VI) miedzi(II) i bezbarwny roztwór wodorotlenku sodu. Równania pod rysunkiem uzupełniają się po strąceniu osadu.'
height: 470
start: steps
params: { para: cuso4-naoh, etap: 0, panel: rownania }
controls:
  - id: para
    label: Para roztworów
    type: choice
    options: [{ value: cuso4-naoh, label: 'CuSO₄ + NaOH' }, { value: nacl-kno3, label: 'NaCl + KNO₃' }]
  - id: panel
    label: Pod rysunkiem
    type: choice
    options: [{ value: rownania, label: równania }, { value: tabela, label: tabela rozpuszczalności }]
steps:
  - title: Przed zmieszaniem
    text: 'Roztwór A jest niebieski od jonów $\text{Cu}^{2+}$, roztwór B – bezbarwny. W A pływają $\text{Cu}^{2+}$ i $\text{SO}_4^{2-}$, w B $\text{Na}^+$ i $\text{OH}^-$ – tych jest dwa razy więcej, bo na jeden $\text{Cu}^{2+}$ przypadają dwa $\text{OH}^-$.'
    state: { para: cuso4-naoh, etap: 0, panel: rownania }
  - title: Sprawdzenie w tabeli
    text: 'Nowe pary jonów: $\text{Cu(OH)}_2$ – **N**, $\text{Na}_2\text{SO}_4$ – **R**. Osad da tylko pierwsza para.'
    focus: tabela
    state: { para: cuso4-naoh, etap: 1, panel: tabela }
  - title: Niebieski, galaretowaty osad
    text: 'Każdy kation $\text{Cu}^{2+}$ łączy się z dwoma anionami $\text{OH}^-$. Osad $\text{Cu(OH)}_2$ jest niebieski, a ciecz nad nim staje się bezbarwna – barwnych jonów $\text{Cu}^{2+}$ już w niej nie ma.'
    focus: osad
    state: { para: cuso4-naoh, etap: 2, panel: rownania }
  - title: Równanie cząsteczkowe
    text: 'Zapis całych związków: $\text{CuSO}_4 + 2\ \text{NaOH} \to \text{Cu(OH)}_2\downarrow + \text{Na}_2\text{SO}_4$. Współczynnik $2$ odpowiada temu, co widać w powiększeniu: dwa $\text{OH}^-$ na jeden $\text{Cu}^{2+}$.'
    focus: rownania
    state: { para: cuso4-naoh, etap: 2, panel: rownania }
  - title: Widzowie i równanie skrócone
    text: 'Jony $\text{Na}^+$ i $\text{SO}_4^{2-}$ pływają dalej – to jony widzowie. Po ich wykreśleniu zostaje istota przemiany: $\text{Cu}^{2+} + 2\ \text{OH}^- \to \text{Cu(OH)}_2\downarrow$.'
    focus: jony-widzowie
    state: { para: cuso4-naoh, etap: 2, panel: rownania }
parts:
  - id: probowki
    name: Probówki A i B
    text: 'Poziom makro: niebieski roztwór, bezbarwny roztwór, a po zmieszaniu niebieski galaretowaty osad i bezbarwna ciecz nad nim.'
  - id: jony-widzowie
    name: Jony widzowie
    text: 'Jony obecne w tej samej postaci przed reakcją i po niej – w równaniu jonowym wykreślamy je po obu stronach strzałki.'
  - id: osad
    name: Jony tworzące osad
    text: 'Kationy i aniony, które łączą się w ciało stałe. Tylko one zostają w równaniu jonowym skróconym.'
  - id: rownania
    name: Równania
    text: 'Równanie cząsteczkowe (całe związki) i jonowe skrócone (tylko jony tworzące osad). Osadu nie rozpisujemy na jony.'
```

```steps
title: 'Jak zapisać reakcję strąceniową w 4 krokach?'
steps:
  - icon: '1️⃣'
    title: 'Równanie cząsteczkowe i sprawdzenie tabeli'
    text: 'Wymieniamy miejscami partnerów (kation z pierwszego związku łączymy z anionem z drugiego) i sprawdzamy w tabeli rozpuszczalności oba produkty: $\text{Cu(OH)}_2$ ma symbol **N** (osad $\downarrow$), a $\text{Na}_2\text{SO}_4$ ma symbol **R** (rozpuszczalny). Bilansujemy równanie: $\text{CuSO}_4 + 2\ \text{NaOH} \to \text{Cu(OH)}_2\downarrow + \text{Na}_2\text{SO}_4$.'
  - icon: '2️⃣'
    title: 'Równanie jonowe pełne'
    text: 'Rozpisujemy na jony **wyłącznie substancje rozpuszczalne (R)**, pamiętając o współczynnikach z bilansu. Osadu (N) **nigdy nie rozpisujemy na jony**, bo tworzy ciało stałe! Otrzymujemy: $\text{Cu}^{2+} + \text{SO}_4^{2-} + 2\ \text{Na}^+ + 2\ \text{OH}^- \to \text{Cu(OH)}_2\downarrow + 2\ \text{Na}^+ + \text{SO}_4^{2-}$.'
  - icon: '3️⃣'
    title: 'Wykreślenie jonów widzów'
    text: 'Szukamy jonów, które stoją w identycznej postaci po obu stronach strzałki – one tylko „przyglądały się” reakcji i nie wzięły w niej udziału. Tutaj **jonami widzami** są $2\ \text{Na}^+$ oraz $\text{SO}_4^{2-}$. Wykreślamy je z obu stron.'
  - icon: '4️⃣'
    title: 'Równanie jonowe skrócone'
    text: 'Przepisujemy to, co zostało, i sprawdzamy bilans atomów oraz ładunku: $\text{Cu}^{2+} + 2\ \text{OH}^- \to \text{Cu(OH)}_2\downarrow$. Po lewej ładunek wynosi $(+2) + 2 \cdot (-1) = 0$, a po prawej mamy obojętny osad ($0$). Wszystko się zgadza!'
done: 'Równanie jonowe skrócone pokazuje sedno przemiany: jakie konkretnie jony połączyły się w osad.'
```

Sprawdźmy ten sam schemat na dwóch kolejnych sytuacjach ze wstępu lekcji:

1. **Strącanie „złotego deszczu” ($\text{Pb(NO}_3)_2$ i $\text{KI}$):**
   - Równanie cząsteczkowe: $\text{Pb(NO}_3)_2 + 2\ \text{KI} \to \text{PbI}_2\downarrow + 2\ \text{KNO}_3$
   - Równanie jonowe pełne: $\text{Pb}^{2+} + 2\ \text{NO}_3^- + 2\ \text{K}^+ + 2\ \text{I}^- \to \text{PbI}_2\downarrow + 2\ \text{K}^+ + 2\ \text{NO}_3^-$
   - Jony widzowie: $2\ \text{K}^+$ i $2\ \text{NO}_3^-$
   - **Równanie jonowe skrócone:** $\text{Pb}^{2+} + 2\ \text{I}^- \to \text{PbI}_2\downarrow$

2. **Zmieszanie roztworów $\text{NaCl}$ i $\text{KNO}_3$ (brak osadu):**
   - Potencjalne nowe pary to $\text{NaNO}_3$ (**R**) oraz $\text{KCl}$ (**R**).
   - Wszystkie jony ($\text{Na}^+$, $\text{Cl}^-$, $\text{K}^+$, $\text{NO}_3^-$) pozostają rozpuszczone po obu stronach – wszystkie są jonami widzami!
   - Wniosek: **reakcja strąceniowa nie zachodzi**.

```callout
kind: wskazowka
title: 'Dlaczego chemicy tak cenią równanie jonowe skrócone?'
text: 'Równanie $\text{Cu}^{2+} + 2\ \text{OH}^- \to \text{Cu(OH)}_2\downarrow$ mówi od razu, że niebieski galaretowaty osad otrzymasz nie tylko z $\text{CuSO}_4$ i $\text{NaOH}$, lecz także z $\text{CuCl}_2 + \text{KOH}$ albo $\text{Cu(NO}_3)_2 + \text{Ba(OH)}_2$. Liczą się wyłącznie jony tworzące osad!'
```

## Poćwicz w praktyce

```flashcards
title: 'Fiszki: barwy jonów w roztworze i barwy osadów'
cards:
  - { front: 'Barwa jonów $\text{Cu}^{2+}$ w roztworze wodnym', back: 'niebieska (błękitna)' }
  - { front: 'Barwa jonów $\text{Fe}^{3+}$ w roztworze wodnym', back: 'żółtobrązowa (rdzawożółta)' }
  - { front: 'Barwa jonów $\text{MnO}_4^-$ i $\text{CrO}_4^{2-}$ w wodzie', back: '$\text{MnO}_4^-$: intensywnie fioletowa; $\text{CrO}_4^{2-}$: intensywnie żółta' }
  - { front: 'Wygląd i barwa osadu $\text{Fe(OH)}_3$', back: 'czerwonobrunatny (rdzawy), galaretowaty' }
  - { front: 'Wygląd i barwa osadu $\text{AgCl}$', back: 'biały, serowaty (ciemnieje na świetle)' }
  - { front: 'Wygląd i barwa osadu $\text{PbI}_2$', back: 'intensywnie żółty, krystaliczny („złoty deszcz”)' }
```

```match
title: 'Przewidź efekt zmieszania podanych par roztworów wodnych (skorzystaj z tabeli rozpuszczalności)'
pairs:
  - { left: '$\text{BaCl}_2 + \text{Na}_2\text{SO}_4$', right: 'biały drobnokrystaliczny osad $\text{BaSO}_4\downarrow$' }
  - { left: '$\text{AgNO}_3 + \text{KCl}$', right: 'biały serowaty osad $\text{AgCl}\downarrow$' }
  - { left: '$\text{FeCl}_3 + \text{NaOH}$', right: 'czerwonobrunatny galaretowaty osad $\text{Fe(OH)}_3\downarrow$' }
  - { left: '$\text{CaCl}_2 + \text{Na}_2\text{CO}_3$', right: 'biały drobnokrystaliczny osad $\text{CaCO}_3\downarrow$' }
  - { left: '$\text{NaCl} + \text{KNO}_3$', right: 'brak osadu – reakcja strąceniowa nie zachodzi' }
```

```reveal
title: 'Zadanie 1: Zapisz wszystkie trzy równania dla strącania siarczanu(VI) baru'
prompt: 'Zmieszano roztwory chlorku baru ($\text{BaCl}_2$) i siarczanu(VI) sodu ($\text{Na}_2\text{SO}_4$). Zapisz równanie cząsteczkowe, jonowe pełne oraz jonowe skrócone. Wskaż jony widzowie oraz opisz wygląd osadu.'
hint: 'Sprawdź w tabeli rozpuszczalności pary $\text{BaSO}_4$ i $\text{NaCl}$. Nie rozpisuj osadu na jony!'
answer: 'Cząsteczkowe: $\text{BaCl}_2 + \text{Na}_2\text{SO}_4 \to \text{BaSO}_4\downarrow + 2\ \text{NaCl}$. Jonowe pełne: $\text{Ba}^{2+} + 2\ \text{Cl}^- + 2\ \text{Na}^+ + \text{SO}_4^{2-} \to \text{BaSO}_4\downarrow + 2\ \text{Na}^+ + 2\ \text{Cl}^-$. Jony widzowie: $2\ \text{Na}^+$ i $2\ \text{Cl}^-$. Jonowe skrócone: $\text{Ba}^{2+} + \text{SO}_4^{2-} \to \text{BaSO}_4\downarrow$. Powstaje biały, drobnokrystaliczny, ciężki osad.'
```

```reveal
title: 'Zadanie 2: Zapisz wszystkie trzy równania dla strącania wodorotlenku żelaza(III)'
prompt: 'Do żółtobrązowego roztworu chlorku żelaza(III) ($\text{FeCl}_3$) dodano bezbarwny roztwór wodorotlenku potasu ($\text{KOH}$). Zapisz równanie cząsteczkowe, jonowe pełne i jonowe skrócone.'
hint: 'Kation $\text{Fe}^{3+}$ potrzebuje trzech anionów $\text{OH}^-$, aby powstał obojętny osad $\text{Fe(OH)}_3$.'
answer: 'Cząsteczkowe: $\text{FeCl}_3 + 3\ \text{KOH} \to \text{Fe(OH)}_3\downarrow + 3\ \text{KCl}$. Jonowe pełne: $\text{Fe}^{3+} + 3\ \text{Cl}^- + 3\ \text{K}^+ + 3\ \text{OH}^- \to \text{Fe(OH)}_3\downarrow + 3\ \text{K}^+ + 3\ \text{Cl}^-$. Jonowe skrócone: $\text{Fe}^{3+} + 3\ \text{OH}^- \to \text{Fe(OH)}_3\downarrow$. Wytrąca się czerwonobrunatny, galaretowaty osad.'
```

## Sprawdź się

```quiz
title: 'Reakcje strąceniowe i tabela rozpuszczalności'
questions:
  - question: 'Która para roztworów wodnych NIE spowoduje wytrącenia żadnego osadu po zmieszaniu?'
    options:
      - text: '$\text{AgNO}_3$ i $\text{NaCl}$'
        feedback: 'Jony $\text{Ag}^+$ i $\text{Cl}^-$ tworzą nierozpuszczalny, biały serowaty osad $\text{AgCl}$.'
      - text: '$\text{Cu(NO}_3)_2$ i $\text{NaOH}$'
        feedback: 'Jony $\text{Cu}^{2+}$ i $\text{OH}^-$ tworzą nierozpuszczalny niebieski osad $\text{Cu(OH)}_2$.'
      - text: '$\text{Na}_2\text{SO}_4$ i $\text{KNO}_3$'
        correct: true
      - text: '$\text{Ba(NO}_3)_2$ i $\text{K}_2\text{SO}_4$'
        feedback: 'Jony $\text{Ba}^{2+}$ i $\text{SO}_4^{2-}$ tworzą nierozpuszczalny biały osad $\text{BaSO}_4$.'
    explanation: 'Zarówno wszystkie sole sodu i potasu, jak i wszystkie azotany(V) są rozpuszczalne (R), więc po zmieszaniu $\text{Na}_2\text{SO}_4$ z $\text{KNO}_3$ nie powstaje żaden osad.'

  - question: 'Jaką barwę ma wodny roztwór zawierający jony $\text{Fe}^{2+}$ oraz jaką barwę ma roztwór zawierający jony $\text{Cu}^{2+}$?'
    options:
      - text: '$\text{Fe}^{2+}$: żółtobrązowy, $\text{Cu}^{2+}$: niebieski'
        feedback: 'Żółtobrązową barwę mają jony żelaza(III) ($\text{Fe}^{3+}$), a nie żelaza(II).'
      - text: '$\text{Fe}^{2+}$: bladozielony, $\text{Cu}^{2+}$: niebieski'
        correct: true
      - text: '$\text{Fe}^{2+}$: fioletowy, $\text{Cu}^{2+}$: żółty'
        feedback: 'Fioletowy jest roztwór jonów $\text{MnO}_4^-$, a żółty jonów $\text{CrO}_4^{2-}$.'
      - text: 'Oba roztwory są bezbarwne.'
        feedback: 'Jony miedzi(II) i żelaza(II) należą do barwnych jonów metali przejściowych.'
    explanation: 'W roztworze wodnym jony $\text{Fe}^{2+}$ nadają barwę bladozieloną, $\text{Fe}^{3+}$ żółtobrązową, a $\text{Cu}^{2+}$ niebieską.'

  - question: 'W reakcji $\text{CaCl}_2 + \text{Na}_2\text{CO}_3 \to \text{CaCO}_3\downarrow + 2\ \text{NaCl}$ które jony pełnią rolę jonów widzów?'
    options:
      - text: '$\text{Ca}^{2+}$ oraz $\text{CO}_3^{2-}$'
        feedback: 'Te jony bezpośrednio łączą się w osad $\text{CaCO}_3\downarrow$, więc są głównymi uczestnikami reakcji.'
      - text: '$\text{Na}^+$ oraz $\text{Cl}^-$'
        correct: true
      - text: '$\text{Ca}^{2+}$ oraz $\text{Cl}^-$'
        feedback: 'Kation $\text{Ca}^{2+}$ znika z roztworu, tworząc osad $\text{CaCO}_3$.'
      - text: 'Żadne jony nie są jonami widzami.'
        feedback: 'Jony sodu i chlorkowe nie zmieniają swojego stanu – pozostają w roztworze po obu stronach równania.'
    explanation: 'Po wykreśleniu jonów widzów ($2\ \text{Na}^+$ i $2\ \text{Cl}^-$) zostaje równanie jonowe skrócone: $\text{Ca}^{2+} + \text{CO}_3^{2-} \to \text{CaCO}_3\downarrow$.'

  - question: 'Który odczynnik pozwoli najprościej wykryć obecność anionów siarczanowych(VI) ($\text{SO}_4^{2-}$) w próbce bezbarwnego roztworu?'
    options:
      - text: 'Roztwór $\text{NaCl}$'
        feedback: 'Siarczan(VI) sodu ($\text{Na}_2\text{SO}_4$) jest dobrze rozpuszczalny – nie powstanie osad.'
      - text: 'Roztwór $\text{KNO}_3$'
        feedback: 'Siarczan(VI) potasu ($\text{K}_2\text{SO}_4$) jest rozpuszczalny – brak widocznego efektu.'
      - text: 'Roztwór $\text{BaCl}_2$'
        correct: true
      - text: 'Roztwór $\text{NaOH}$'
        feedback: 'Wodorotlenek sodu dostarcza jonów $\text{Na}^+$ i $\text{OH}^-$, które nie strącają osadu z $\text{SO}_4^{2-}$.'
    explanation: 'Kationy $\text{Ba}^{2+}$ tworzą z anionami $\text{SO}_4^{2-}$ praktycznie nierozpuszczalny, biały drobnokrystaliczny osad $\text{BaSO}_4\downarrow$.'

  - question: 'Które równanie jonowe skrócone poprawnie opisuje reakcję roztworu azotanu(V) ołowiu(II) z roztworem jodku potasu?'
    options:
      - text: '$\text{Pb}^{2+} + \text{I}_2^- \to \text{PbI}_2\downarrow$'
        feedback: 'Jodek potasu dysocjuje na pojedyncze jony $\text{I}^-$, dlatego piszemy $2\ \text{I}^-$, a nie $\text{I}_2^-$.'
      - text: '$\text{K}^+ + \text{NO}_3^- \to \text{KNO}_3$'
        feedback: '$\text{KNO}_3$ jest solą rozpuszczalną – to jony widzowie, a nie produkt strącania.'
      - text: '$\text{Pb}^{2+} + 2\ \text{I}^- \to \text{PbI}_2\downarrow$'
        correct: true
      - text: '$\text{Pb(NO}_3)_2 + 2\ \text{I}^- \to \text{PbI}_2\downarrow + 2\ \text{NO}_3^-$'
        feedback: '$\text{Pb(NO}_3)_2$ jest solą rozpuszczalną (R), więc w równaniu jonowym trzeba ją rozpisać na jony i skrócić $2\ \text{NO}_3^-$.'
    explanation: 'Istotą powstawania intensywnie żółtego osadu jodku ołowiu(II) jest połączenie jednego kationu $\text{Pb}^{2+}$ z dwoma anionami $\text{I}^-$.'
```

## Podsumowanie

- **Reakcja strąceniowa** zachodzi wtedy, gdy wśród jonów obecnych po zmieszaniu dwóch roztworów znajdzie się para tworząca związek praktycznie nierozpuszczalny (**N**) lub trudno rozpuszczalny (**T**), który wypada jako **osad** ($\downarrow$).
- Warto pamiętać proste reguły rozpuszczalności: **wszystkie sole $\text{Na}^+$, $\text{K}^+$, $\text{NH}_4^+$** oraz **wszystkie azotany(V) ($\text{NO}_3^-$)** są rozpuszczalne w wodzie.
- Wiele jonów metali przejściowych nadaje roztworom charakterystyczne barwy (m.in. $\text{Cu}^{2+}$ niebieską, $\text{Fe}^{3+}$ żółtobrązową, $\text{Fe}^{2+}$ bladozieloną, $\text{CrO}_4^{2-}$ żółtą, $\text{MnO}_4^-$ fioletową), a osady odróżniamy zarówno po **barwie**, jak i po **konsystencji** (galaretowaty, serowaty, drobnokrystaliczny).
- W **równaniu jonowym pełnym** na jony rozpisujemy wyłącznie związki rozpuszczalne (**R**), a osad zostawiamy w formie nierozpisanej.
- Po wykreśleniu **jonów widzów** otrzymujemy **równanie jonowe skrócone**, które pokazuje istotę przemiany zachodzącej między jonami.
