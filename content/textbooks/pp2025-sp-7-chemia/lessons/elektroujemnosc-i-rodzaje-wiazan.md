---
title: "Elektroujemność: wiązanie niespolaryzowane, spolaryzowane i jonowe"
requirements: ["II.8"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym jest elektroujemność, i odczytasz jej wartości z tabeli albo z układu okresowego,'
  - 'opiszesz, czym różni się wiązanie kowalencyjne niespolaryzowane od spolaryzowanego,'
  - 'opiszesz powstawanie wiązania jonowego jako przejście elektronów od metalu do niemetalu,'
  - 'ustalisz rodzaj wiązania w podanej substancji na podstawie różnicy elektroujemności.'
keywords: [elektroujemność, różnica elektroujemności, wiązanie kowalencyjne niespolaryzowane, wiązanie kowalencyjne spolaryzowane, wiązanie jonowe, kation, anion]
---

## Przeciąganie liny

W cząsteczce $\text{H}_2$ dwa jednakowe atomy mają wspólną parę elektronów. Oba ciągną ją z tą samą siłą – jak dwie równie silne drużyny przy przeciąganiu liny. Para zostaje dokładnie pośrodku.

A co, jeśli łączą się atomy dwóch różnych pierwiastków, na przykład wodoru i chloru? Wtedy jedna strona ciągnie mocniej. Para nadal jest wspólna, ale przebywa bliżej silniejszego atomu.

A jeśli różnica sił jest ogromna – jak między sodem a chlorem? Wtedy jedna drużyna wyrywa linę drugiej. Tak powstają jony. Na tej lekcji nauczysz się przewidywać, która z tych trzech sytuacji zachodzi.

## Elektroujemność – siła przyciągania elektronów

```callout
kind: definicja
title: Elektroujemność
text: '**Elektroujemność** to zdolność atomu do przyciągania elektronów wspólnej pary w wiązaniu chemicznym. Wyrażamy ją liczbą w skali Paulinga – od ok. $0{,}7$ dla najmniej elektroujemnych metali do $4{,}0$ dla fluoru.'
```

Elektroujemność zależy od tego, jak mocno jądro przyciąga elektrony walencyjne. Decydują o tym dwie rzeczy. Im większy ładunek jądra przy tej samej liczbie powłok, tym mocniej jądro przyciąga elektrony. Im więcej powłok, tym dalej od jądra są elektrony walencyjne i tym słabiej są przyciągane.

```scene
model: chemia/uklad-okresowy
title: Mapa elektroujemności
caption: 'Im jaśniejsza kratka, tym większa elektroujemność (skala Paulinga). Kliknij numer okresu albo grupy, a pod tablicą pojawią się słupki z wartościami. Gazy szlachetne nie mają wartości – prawie nie tworzą wiązań.'
height: 480
params: { tryb: elektroujemnosc }
controls:
  - { id: z, label: Liczba atomowa Z, type: slider, min: 0, max: 118, step: 1, value: 0 }
  - { id: strzalki, label: Kierunki zmian, type: toggle, value: false }
steps:
  - title: Jasny róg, ciemny róg
    text: 'Najjaśniejsze kratki są w prawym górnym rogu (niemetale), najciemniejsze – w lewym dolnym (metale grup 1 i 2).'
    state: { tryb: elektroujemnosc, z: 0, strzalki: false }
  - title: W okresie rośnie
    text: 'W okresie 2 elektroujemność rośnie od litu ($0{,}98$) do fluoru ($3{,}98$). Jądro ma coraz więcej protonów, a powłok jest tyle samo.'
    state: { tryb: elektroujemnosc, z: 0, okres: 2, strzalki: false }
  - title: W grupie maleje
    text: 'W grupie 17 elektroujemność maleje od fluoru w dół. Każdy kolejny atom ma o jedną powłokę więcej, więc jądro słabiej przyciąga elektrony wiązania.'
    state: { tryb: elektroujemnosc, z: 0, grupa: 17, strzalki: false }
  - title: Fluor – rekordzista
    text: 'Najbardziej elektroujemny jest fluor. Strzałki w legendzie pokazują, w którą stronę elektroujemność rośnie.'
    state: { tryb: elektroujemnosc, z: 9, strzalki: true }
parts:
  - id: kratka
    name: Karta pierwiastka
    text: 'Dane klikniętego pierwiastka, w tym jego elektroujemność.'
  - id: slupki
    name: Słupki
    text: 'Wartości elektroujemności dla podświetlonego okresu (od lewej do prawej) albo grupy (od góry do dołu).'
  - id: legenda
    name: Legenda
    text: 'Skala barw. Po włączeniu przełącznika – strzałki kierunków zmian.'
```

Do obliczeń wystarczą wartości zaokrąglone do jednego miejsca po przecinku:

| Pierwiastek | $\text{K}$ | $\text{Na}$ | $\text{Ca}$ | $\text{Mg}$ | $\text{H}$ | $\text{C}$ | $\text{S}$ | $\text{N}$ | $\text{Cl}$ | $\text{O}$ | $\text{F}$ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Elektroujemność | $0{,}8$ | $0{,}9$ | $1{,}0$ | $1{,}3$ | $2{,}2$ | $2{,}5$ | $2{,}6$ | $3{,}0$ | $3{,}2$ | $3{,}4$ | $4{,}0$ |

W niektórych tablicach znajdziesz dokładniejsze liczby, na przykład $2{,}55$ dla węgla. Wnioski o rodzaju wiązania będą takie same.

## Różnica elektroujemności decyduje

O rodzaju wiązania decyduje **różnica elektroujemności** obu atomów, $\Delta E$ (czytaj: „delta E”). Od większej wartości odejmujemy mniejszą. Zobacz, co dzieje się ze wspólną parą, gdy ta różnica rośnie.

```scene
model: chemia/wiazanie-kowalencyjne-i-dipol
title: Wspólna para i różnica elektroujemności
caption: 'Niebieska chmura to wspólna para elektronów. Rysunek jest umowny: pokazuje kierunek i wielkość przesunięcia, nie prawdziwe rozmiary atomów.'
height: 460
params: { tryb: polaryzacja }
controls:
  - id: para
    label: Wiązanie
    type: choice
    value: HH
    options: [{ value: HH, label: H–H }, { value: CH, label: C–H }, { value: HCl, label: H–Cl }, { value: OH, label: O–H }, { value: NaCl, label: Na i Cl }]
  - { id: de, label: ΔE, type: slider, min: 0, max: 3.3, step: 0.1, value: 0 }
steps:
  - title: Remis
    text: 'W $\text{H}_2$ oba atomy są takie same: $\Delta E = 2{,}2 - 2{,}2 = 0$. Para jest pośrodku. To wiązanie **kowalencyjne niespolaryzowane**.'
    state: { para: HH, de: 0 }
  - title: Prawie remis
    text: 'Węgiel i wodór: $\Delta E = 2{,}5 - 2{,}2 = 0{,}3$. Przesunięcie jest bardzo małe. Gdy $\Delta E$ jest mniejsza niż $0{,}4$, wiązanie też uznajemy za niespolaryzowane.'
    state: { para: CH, de: 0.3 }
  - title: Para bliżej chloru
    text: 'Wodór i chlor: $\Delta E = 3{,}2 - 2{,}2 = 1{,}0$. Wspólna para przebywa bliżej chloru. Przy chlorze powstaje niewielki ładunek ujemny ($\delta^-$), przy wodorze – dodatni ($\delta^+$). To wiązanie **kowalencyjne spolaryzowane**.'
    state: { para: HCl, de: 1.0 }
    focus: ladunki
  - title: Woda
    text: 'Tlen i wodór: $\Delta E = 3{,}4 - 2{,}2 = 1{,}2$. Para jest jeszcze mocniej przesunięta, ale nadal wspólna.'
    state: { para: OH, de: 1.2 }
  - title: Elektron przechodzi
    text: 'Sód i chlor: $\Delta E$ wynosi ponad $2$. Chlor zabiera elektron w całości. Zamiast $\delta^+$ i $\delta^-$ są pełne ładunki – powstają **jony**. To wiązanie **jonowe**.'
    state: { para: NaCl, de: 2.2 }
  - title: Twoja kolej
    text: 'Przesuwaj suwak powoli od zera. Przy jakiej wartości $\Delta E$ pojawiają się ładunki $\delta$? Przy jakiej para przechodzi do jednego atomu?'
    state: { para: HH, de: 0 }
parts:
  - id: chmura
    name: Wspólna para elektronów
    text: 'Im większa różnica elektroujemności, tym bardziej para przesuwa się ku atomowi, który ciągnie mocniej.'
  - id: atom-slabszy
    name: Atom mniej elektroujemny
    text: 'Słabiej przyciąga wspólną parę. Zyskuje niewielki ładunek dodatni $\delta^+$.'
  - id: atom-silniejszy
    name: Atom bardziej elektroujemny
    text: 'Mocniej przyciąga wspólną parę. Zyskuje niewielki ładunek ujemny $\delta^-$.'
  - id: ladunki
    name: Ładunki cząstkowe
    text: '$\delta^+$ i $\delta^-$ to tylko część ładunku elektronu – elektron nie został oddany. Pełne ładunki mają dopiero jony.'
  - id: skala
    name: Skala ΔE
    text: 'Do $0{,}4$ – niespolaryzowane, od $0{,}4$ do $1{,}7$ – spolaryzowane, od $1{,}7$ – jonowe. To wskazówka, a nie ostra granica.'
```

## Wiązanie jonowe: metal oddaje, niemetal przyjmuje

Atom sodu ma jeden elektron walencyjny. Łatwiej mu go oddać niż zdobyć siedem nowych. Atomowi chloru brakuje jednego elektronu do oktetu. Gdy się spotkają, elektron przechodzi od sodu do chloru.

```scene
model: chemia/wiazanie-kowalencyjne-i-dipol
title: Elektrony przechodzą od metalu do niemetalu
caption: 'Model powłokowy: kółko w środku to jądro z liczbą protonów, niebieskie kropki to elektrony na powłokach. Rozmiary są umowne.'
height: 470
params: { tryb: jony }
controls:
  - id: para
    label: Atomy
    type: choice
    value: NaCl
    options: [{ value: NaCl, label: Na i Cl }, { value: MgO, label: Mg i O }]
  - { id: przekaz, label: Przekaż elektrony, type: toggle, value: false }
steps:
  - title: Sód i chlor
    text: 'Sód ma na ostatniej powłoce **1 elektron**, chlor – **7**. Różnica elektroujemności jest duża: $3{,}2 - 0{,}9 = 2{,}3$.'
    state: { para: NaCl, przekaz: false }
    focus: elektron-walencyjny
  - title: Elektron zmienia właściciela
    text: 'Elektron walencyjny sodu przechodzi do chloru. Sód ma teraz $11$ protonów i $10$ elektronów – to kation $\text{Na}^+$. Chlor ma $17$ protonów i $18$ elektronów – to anion $\text{Cl}^-$.'
    state: { para: NaCl, przekaz: true }
  - title: Oba mają oktet
    text: 'Jony mają teraz na ostatniej powłoce po 8 elektronów – jak neon ($\text{Na}^+$) i argon ($\text{Cl}^-$). Jądra się nie zmieniły.'
    state: { para: NaCl, przekaz: true }
    focus: jadro
  - title: 'Magnez i tlen: dwa elektrony'
    text: 'Magnez (grupa 2) oddaje dwa elektrony, a tlen (grupa 16) dwa przyjmuje. Powstają jony $\text{Mg}^{2+}$ i $\text{O}^{2-}$.'
    state: { para: MgO, przekaz: true }
parts:
  - id: metal
    name: Atom metalu
    text: 'Ma mało elektronów walencyjnych (1 lub 2). Oddaje je i staje się dodatnim **kationem**.'
  - id: niemetal
    name: Atom niemetalu
    text: 'Ma 6 lub 7 elektronów walencyjnych. Przyjmuje brakujące i staje się ujemnym **anionem**.'
  - id: jadro
    name: Jądro atomowe
    text: 'Liczba w środku to liczba protonów. Przy powstawaniu jonów się nie zmienia.'
  - id: elektron-walencyjny
    name: Elektrony walencyjne metalu
    text: 'Elektrony z ostatniej powłoki metalu. To one przechodzą do niemetalu.'
  - id: powloka-walencyjna
    name: Ostatnia powłoka niemetalu
    text: 'Po przyjęciu elektronów ma 8 elektronów – oktet.'
```

```callout
kind: definicja
title: Wiązanie jonowe
text: '**Wiązanie jonowe** to przyciąganie się jonów o przeciwnych ładunkach: kationów i anionów. Powstaje, gdy atom metalu oddaje elektrony walencyjne atomowi niemetalu – zwykle wtedy, gdy różnica elektroujemności wynosi co najmniej $1{,}7$. Kryształ takich jonów poznasz na następnej lekcji na przykładzie soli kuchennej.'
```

## Jak ustalić rodzaj wiązania?

| $\Delta E$ | Rodzaj wiązania | Co dzieje się z elektronami | Przykłady |
|---|---|---|---|
| mniej niż $0{,}4$ | kowalencyjne niespolaryzowane | para dokładnie albo prawie pośrodku | $\text{H}_2$, $\text{Cl}_2$, $\text{O}_2$, $\text{N}_2$, $\text{CH}_4$ |
| od $0{,}4$ do mniej niż $1{,}7$ | kowalencyjne spolaryzowane | para przesunięta ku atomowi bardziej elektroujemnemu | $\text{HCl}$, $\text{H}_2\text{O}$, $\text{NH}_3$, $\text{CO}_2$ |
| $1{,}7$ i więcej | jonowe | elektrony przechodzą do niemetalu, powstają jony | $\text{NaCl}$, $\text{KCl}$, $\text{MgO}$, $\text{CaO}$ |

```derivation
title: Przykłady – trzy substancje, trzy rodzaje wiązań
idea: 'Odczytaj elektroujemności obu pierwiastków z tabeli, odejmij mniejszą od większej i porównaj wynik z progami $0{,}4$ i $1{,}7$.'
parts:
  - label: 'a) chlor $\text{Cl}_2$'
    task: '\Delta E = E_{\text{Cl}} - E_{\text{Cl}}'
    steps:
      - eq: '\Delta E = 3{,}2 - 3{,}2 = 0'
    final: '\Delta E = 0 \Rightarrow \text{kowalencyjne niespolaryzowane}'
  - label: 'b) amoniak $\text{NH}_3$'
    task: '\Delta E = E_{\text{N}} - E_{\text{H}}'
    steps:
      - eq: '\Delta E = 3{,}0 - 2{,}2 = 0{,}8'
        op: 'Porównujemy z progami'
        why: '$0{,}8$ jest większe od $0{,}4$, ale mniejsze od $1{,}7$.'
      - eq: '0{,}4 < 0{,}8 < 1{,}7'
    final: '\Delta E = 0{,}8 \Rightarrow \text{kowalencyjne spolaryzowane}'
  - label: 'c) tlenek wapnia $\text{CaO}$'
    task: '\Delta E = E_{\text{O}} - E_{\text{Ca}}'
    steps:
      - eq: '\Delta E = 3{,}4 - 1{,}0 = 2{,}4'
    final: '\Delta E = 2{,}4 \Rightarrow \text{jonowe}'
```

```callout
kind: wskazowka
title: Szybkie sprawdzenie
text: 'Dwa jednakowe atomy niemetalu – wiązanie niespolaryzowane. Dwa różne niemetale – zwykle spolaryzowane. Metal z grup 1–2 i niemetal (np. tlen, chlor) – jonowe. Obliczenie $\Delta E$ potwierdza tę regułę.'
```

## Ćwiczenia

```match
title: Dopasuj substancję do rodzaju wiązania
pairs:
  - { left: '$\text{N}_2$', right: 'kowalencyjne niespolaryzowane, $\Delta E = 0$' }
  - { left: '$\text{H}_2\text{O}$', right: 'kowalencyjne spolaryzowane, $\Delta E = 1{,}2$' }
  - { left: '$\text{KCl}$', right: 'jonowe, $\Delta E = 2{,}4$' }
  - { left: '$\text{CO}_2$', right: 'kowalencyjne spolaryzowane, $\Delta E = 0{,}9$' }
```

```reveal
title: Zadanie – chlorek magnezu
prompt: 'Chlorek magnezu ma wzór $\text{MgCl}_2$. a) Ustal rodzaj wiązania na podstawie różnicy elektroujemności. b) Opisz, co dzieje się z elektronami walencyjnymi atomu magnezu, i podaj ładunki powstałych jonów.'
hint: 'Magnez leży w grupie 2, chlor w grupie 17. Ile elektronów oddaje magnez, a ile przyjmuje jeden atom chloru?'
parts:
  - label: 'a) rodzaj wiązania'
    task: '\Delta E = E_{\text{Cl}} - E_{\text{Mg}}'
    steps:
      - eq: '\Delta E = 3{,}2 - 1{,}3 = 1{,}9'
        op: 'Porównujemy z progiem $1{,}7$'
      - eq: '1{,}9 \ge 1{,}7'
    final: '\Delta E = 1{,}9 \Rightarrow \text{wiązanie jonowe}'
result: 'b) Atom magnezu ma 2 elektrony walencyjne i oddaje oba – powstaje kation $\text{Mg}^{2+}$. Każdy z dwóch atomów chloru przyjmuje po jednym elektronie – powstają dwa aniony $\text{Cl}^-$. Dlatego we wzorze na jeden atom magnezu przypadają dwa atomy chloru.'
```

## Sprawdź się

```quiz
title: Elektroujemność i rodzaje wiązań
questions:
  - question: 'Czym jest elektroujemność?'
    options:
      - text: 'zdolnością atomu do przyciągania elektronów wspólnej pary w wiązaniu'
        correct: true
      - text: 'liczbą elektronów walencyjnych atomu'
        feedback: 'Liczba elektronów walencyjnych to inna wielkość. Elektroujemność mówi, jak mocno atom ciągnie wspólne elektrony.'
      - text: 'ładunkiem jonu, który tworzy atom'
        feedback: 'Ładunek jonu zależy od liczby oddanych albo przyjętych elektronów, a nie od elektroujemności.'
      - text: 'masą elektronów w atomie'
        feedback: 'Elektroujemność nie ma związku z masą.'
  - question: 'Który pierwiastek ma największą elektroujemność?'
    options:
      - text: 'fluor'
        correct: true
      - text: 'chlor'
        feedback: 'Chlor leży w tej samej grupie co fluor, ale niżej – ma więcej powłok i mniejszą elektroujemność.'
      - text: 'sód'
        feedback: 'Sód to metal z grupy 1 – ma jedną z najmniejszych elektroujemności.'
      - text: 'neon'
        feedback: 'Gazy szlachetne prawie nie tworzą wiązań, dlatego zwykle nie podaje się dla nich elektroujemności.'
  - question: 'Jakie wiązanie występuje w cząsteczce chlorowodoru $\text{HCl}$ ($E_{\text{H}} = 2{,}2$, $E_{\text{Cl}} = 3{,}2$)?'
    options:
      - text: 'kowalencyjne spolaryzowane'
        correct: true
      - text: 'kowalencyjne niespolaryzowane'
        feedback: '$\Delta E = 1{,}0$ – to więcej niż $0{,}4$, więc para jest wyraźnie przesunięta.'
      - text: 'jonowe'
        feedback: '$\Delta E = 1{,}0$ – to mniej niż $1{,}7$. Wodór i chlor dzielą się parą, nie tworzą jonów.'
    explanation: '$\Delta E = 3{,}2 - 2{,}2 = 1{,}0$, czyli między $0{,}4$ a $1{,}7$. Wspólna para jest bliżej chloru.'
  - question: 'W której substancji występuje wiązanie jonowe?'
    options:
      - text: '$\text{MgO}$'
        correct: true
      - text: '$\text{O}_2$'
        feedback: 'Dwa jednakowe atomy – $\Delta E = 0$, wiązanie kowalencyjne niespolaryzowane.'
      - text: '$\text{CH}_4$'
        feedback: '$\Delta E = 0{,}3$ – wiązanie kowalencyjne, praktycznie niespolaryzowane.'
      - text: '$\text{NH}_3$'
        feedback: '$\Delta E = 0{,}8$ – wiązanie kowalencyjne spolaryzowane.'
    explanation: 'Magnez to metal, tlen – niemetal: $\Delta E = 3{,}4 - 1{,}3 = 2{,}1$, więcej niż $1{,}7$.'
  - question: 'Co dzieje się z elektronem walencyjnym sodu, gdy sód łączy się z chlorem?'
    options:
      - text: 'przechodzi do atomu chloru – powstają jony $\text{Na}^+$ i $\text{Cl}^-$'
        correct: true
      - text: 'tworzy z elektronem chloru wspólną parę pośrodku'
        feedback: 'Tak byłoby przy małej różnicy elektroujemności. Między sodem a chlorem różnica przekracza $1{,}7$.'
      - text: 'przechodzi do jądra sodu'
        feedback: 'Elektrony nie wchodzą do jądra. W reakcji przechodzą między atomami.'
      - text: 'znika'
        feedback: 'Elektrony nie znikają – zmieniają tylko właściciela.'
```

## Podsumowanie

- **Elektroujemność** to zdolność atomu do przyciągania wspólnej pary elektronów. Rośnie w okresie od lewej do prawej, maleje w grupie z góry na dół. Największą ma fluor ($4{,}0$).
- O rodzaju wiązania decyduje **różnica elektroujemności** $\Delta E$ obu atomów.
- $\Delta E$ mniejsza niż $0{,}4$ – wiązanie **kowalencyjne niespolaryzowane** (np. $\text{H}_2$, $\text{Cl}_2$, $\text{N}_2$).
- $\Delta E$ od $0{,}4$ do mniej niż $1{,}7$ – wiązanie **kowalencyjne spolaryzowane**: para bliżej atomu bardziej elektroujemnego (np. $\text{HCl}$, $\text{H}_2\text{O}$).
- $\Delta E$ równa $1{,}7$ lub większa – wiązanie **jonowe**: metal oddaje elektrony niemetalowi, powstają kationy i aniony (np. $\text{NaCl}$, $\text{MgO}$).
