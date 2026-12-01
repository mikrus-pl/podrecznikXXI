---
title: "Reakcje strąceniowe i tabela rozpuszczalności"
requirements: ["VII.5"]
minutes: 45
status: szkic
goals:
  - 'przewidzisz na podstawie tabeli rozpuszczalności, czy po zmieszaniu dwóch roztworów wytrąci się osad,'
  - 'zaplanujesz doświadczenie, w którym otrzymasz trudno rozpuszczalną sól albo wodorotlenek,'
  - 'zapiszesz równanie reakcji strąceniowej w formie cząsteczkowej, jonowej i jonowej skróconej,'
  - 'wskażesz jony, które nie biorą udziału w reakcji.'
keywords: [reakcja strąceniowa, osad, tabela rozpuszczalności, równanie jonowe, równanie jonowe skrócone, jony widzowie, wodorotlenek, sól trudno rozpuszczalna]
---

## Dwa przezroczyste roztwory i biała chmura

W jednej probówce jest roztwór chlorku wapnia, w drugiej – roztwór węglanu sodu. Oba są klarowne i bezbarwne jak woda. Gdy zlejesz je razem, w probówce pojawia się biała chmura, a po chwili na dnie leży biały proszek.

Ten proszek to węglan wapnia – ten sam związek, z którego składają się kreda i kamień w czajniku. Powstał z dwóch roztworów, w których żadnej kredy nie było. Na tej lekcji dowiesz się, jak to możliwe i jak przewidzieć, kiedy coś takiego się stanie.

## Co dzieje się w probówce

Z poprzednich lekcji wiesz, że sól rozpuszczona w wodzie [dysocjuje na jony](/lekcja/pp2025-sp-8-chemia/dysocjacja-soli). W każdym roztworze są więc swobodne kationy i aniony. Zobacz, co się z nimi dzieje po zmieszaniu.

```scene
model: chemia/stracanie-osadow
title: Dwa klarowne roztwory w jednej probówce
caption: 'Z lewej probówka – to, co widać. Z prawej powiększenie: jony w wodzie. Kolory drobin są umowne (kolor pierwiastka), barwy roztworów i osadów – zbliżone do prawdziwych. Naciśnij „Zmieszaj”, żeby zobaczyć cały przebieg.'
height: 470
start: steps
params: { para: cacl2-na2co3, etap: 0, panel: obserwacje, bhp: false }
controls:
  - id: para
    label: Roztwory
    type: choice
    options: [{ value: cacl2-na2co3, label: 'CaCl₂ + Na₂CO₃' }, { value: cuso4-naoh, label: 'CuSO₄ + NaOH' }, { value: fecl3-naoh, label: 'FeCl₃ + NaOH' }, { value: agno3-nacl, label: 'AgNO₃ + NaCl' }, { value: bacl2-na2so4, label: 'BaCl₂ + Na₂SO₄' }, { value: nacl-kno3, label: 'NaCl + KNO₃' }]
  - id: panel
    label: Pod rysunkiem
    type: choice
    options: [{ value: obserwacje, label: obserwacje }, { value: tabela, label: tabela }, { value: rownania, label: równania }]
steps:
  - title: Dwa roztwory osobno
    text: 'W probówce A jest roztwór chlorku wapnia, w B – roztwór węglanu sodu. Oba są klarowne. W powiększeniu: w A są jony $\text{Ca}^{2+}$ i $\text{Cl}^-$, w B – jony $\text{Na}^+$ i $\text{CO}_3^{2-}$.'
    state: { para: cacl2-na2co3, etap: 0, panel: obserwacje }
  - title: Po zmieszaniu – biały osad
    text: 'Ciecz mętnieje, a na dno opada biały proszek. To jest **osad** – ciało stałe, które wydzieliło się z roztworu.'
    state: { para: cacl2-na2co3, etap: 2, panel: obserwacje }
    focus: osad
  - title: Cztery rodzaje jonów razem
    text: 'Po zmieszaniu w jednej probówce są cztery rodzaje jonów. Każdy kation może trafić na „nowy” anion: $\text{Ca}^{2+}$ na $\text{CO}_3^{2-}$, a $\text{Na}^+$ na $\text{Cl}^-$.'
    state: { para: cacl2-na2co3, etap: 1, panel: tabela }
  - title: Tabela rozstrzyga
    text: 'Szukamy nowych par w tabeli rozpuszczalności. $\text{NaCl}$ ma literę **R** – te jony zostaną w roztworze. $\text{CaCO}_3$ ma literę **N** – ta para jonów wypadnie z roztworu jako osad.'
    state: { para: cacl2-na2co3, etap: 1, panel: tabela }
    focus: tabela
  - title: Jony, które tylko patrzą
    text: 'Jony $\text{Na}^+$ i $\text{Cl}^-$ pozostają w roztworze tak jak przed zmieszaniem. Nie biorą udziału w reakcji – nazywamy je **jonami widzami**.'
    state: { para: cacl2-na2co3, etap: 2, panel: rownania }
    focus: jony-widzowie
  - title: Wodorotlenek też może być osadem
    text: 'Roztwór siarczanu(VI) miedzi(II) i zasada sodowa: jony $\text{Cu}^{2+}$ i $\text{OH}^-$ tworzą niebieski, galaretowaty osad $\text{Cu(OH)}_2$.'
    state: { para: cuso4-naoh, etap: 2, panel: rownania }
    focus: rownania
  - title: Gdy nic się nie dzieje
    text: 'Chlorek sodu i azotan(V) potasu. Nowe pary – $\text{NaNO}_3$ i $\text{KCl}$ – mają w tabeli literę **R**. Wszystkie jony zostają w roztworze, ciecz jest klarowna. Reakcja strąceniowa nie zachodzi.'
    state: { para: nacl-kno3, etap: 2, panel: tabela }
parts:
  - id: probowki
    name: Probówki A i B
    text: 'To, co widać gołym okiem: barwa roztworów, zmętnienie, osad na dnie.'
  - id: osad
    name: Jony tworzące osad
    text: 'Kation z jednego roztworu i anion z drugiego łączą się w związek praktycznie nierozpuszczalny. Ten związek wypada z roztworu i opada na dno.'
  - id: jony-widzowie
    name: Jony widzowie
    text: 'Jony, które po zmieszaniu dalej swobodnie poruszają się w roztworze. Ich nowe pary są rozpuszczalne (R).'
  - id: tabela
    name: Krzyżówka jonów
    text: 'Na przekątnej – sole, które rozpuściliśmy (R). W ramkach – dwie nowe pary jonów. Wystarczy jedna para z literą N (albo T), żeby powstał osad.'
  - id: rownania
    name: Równania reakcji
    text: 'Zapis cząsteczkowy i jonowy skrócony. Strzałka w dół przy wzorze oznacza osad.'
  - id: obserwacje
    name: Obserwacje i wniosek
    text: 'Najpierw to, co widać (obserwacja), potem to, co z tego wynika dla jonów (wniosek).'
```

```callout
kind: definicja
title: Reakcja strąceniowa
text: '**Reakcja strąceniowa** to reakcja, w której po zmieszaniu roztworów dwóch substancji powstaje związek praktycznie nierozpuszczalny w wodzie. Wydziela się on jako **osad**. We wzorze osadu dopisujemy strzałkę w dół: $\text{CaCO}_3\downarrow$.'
```

## Tabela rozpuszczalności

Skąd wiadomo, która para jonów utworzy osad? Chemicy zebrali wyniki tysięcy doświadczeń w jednej tabeli: **tabeli rozpuszczalności soli i wodorotlenków w wodzie**. Kolumny to kationy, wiersze – aniony. Na przecięciu jest litera:

- **R** – związek rozpuszczalny,
- **T** – związek trudno rozpuszczalny (rozpuszcza się w niewielkiej ilości; z bardziej stężonych roztworów też wypada osad),
- **N** – związek praktycznie nierozpuszczalny,
- **–** – związek nie istnieje w wodzie albo się w niej rozkłada.

Oto fragment tabeli dla jonów, które znasz z lekcji:

| anion \ kation | $\text{Na}^+$ | $\text{K}^+$ | $\text{Ca}^{2+}$ | $\text{Ba}^{2+}$ | $\text{Al}^{3+}$ | $\text{Fe}^{3+}$ | $\text{Cu}^{2+}$ | $\text{Ag}^+$ |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| $\text{OH}^-$ | R | R | T | R | N | N | N | – |
| $\text{Cl}^-$ | R | R | R | R | R | R | R | N |
| $\text{NO}_3^-$ | R | R | R | R | R | R | R | R |
| $\text{SO}_4^{2-}$ | R | R | T | N | R | R | R | T |
| $\text{CO}_3^{2-}$ | R | R | N | N | – | – | – | N |
| $\text{PO}_4^{3-}$ | R | R | N | N | N | N | N | N |

```callout
kind: zapamietaj
title: Trzy reguły na skróty
text: '1) Wszystkie sole sodu i potasu są rozpuszczalne. 2) Wszystkie azotany(V) są rozpuszczalne. 3) Wodorotlenki, węglany i fosforany(V) większości metali spoza 1. grupy są praktycznie nierozpuszczalne. Dlatego roztwór soli sodu albo potasu to dobry „dostawca” anionu do reakcji strąceniowej.'
```

## Jak przewidzieć, czy wypadnie osad

```steps
title: 'Przewidujemy wynik: roztwór $\text{AgNO}_3$ + roztwór $\text{NaCl}$'
steps:
  - title: Wypisz jony obu roztworów
    text: 'Azotan(V) srebra: $\text{Ag}^+$ i $\text{NO}_3^-$. Chlorek sodu: $\text{Na}^+$ i $\text{Cl}^-$.'
  - title: Ułóż nowe pary
    text: 'Kation z pierwszego roztworu łączymy z anionem z drugiego i odwrotnie: $\text{AgCl}$ oraz $\text{NaNO}_3$.'
  - title: Sprawdź nowe pary w tabeli
    text: '$\text{AgCl}$ – litera **N**. $\text{NaNO}_3$ – litera **R**.'
  - title: Wniosek
    text: 'Jest para z literą N, więc wypadnie osad: chlorek srebra $\text{AgCl}$ (biały, serowaty). Jony $\text{Na}^+$ i $\text{NO}_3^-$ zostaną w roztworze.'
  - title: A gdyby obie pary miały R?
    text: 'Wtedy osad nie powstaje – reakcja strąceniowa nie zachodzi. Po zmieszaniu w probówce jest po prostu roztwór czterech rodzajów jonów.'
done: Teraz zapiszmy to równaniem.
```

## Trzy zapisy jednej reakcji

Reakcję strąceniową zapisujemy na trzy sposoby. Każdy kolejny mówi więcej o tym, co naprawdę dzieje się z jonami.

```derivation
title: 'Chlorek wapnia i węglan sodu – od zapisu cząsteczkowego do jonowego skróconego'
task: '\text{CaCl}_2 + \text{Na}_2\text{CO}_3'
idea: 'Najpierw równanie cząsteczkowe. Potem każdą rozpuszczalną substancję zapisujemy jako jony, a osad zostawiamy w całości. Na końcu skreślamy jony, które są po obu stronach bez zmian.'
steps:
  - label: Zapis cząsteczkowy
    eq: '\text{CaCl}_2 + \text{Na}_2\text{CO}_3 \longrightarrow \text{CaCO}_3\downarrow + 2\,\text{NaCl}'
    op: 'Rozpuszczalne sole zapisujemy jako jony'
    why: 'W roztworze nie ma „cząsteczek” $\text{CaCl}_2$ ani $\text{NaCl}$ – są jony. Osad $\text{CaCO}_3$ zostawiamy w całości, bo nie jest rozpuszczony.'
  - label: Zapis jonowy
    eq: '\text{Ca}^{2+} + 2\,\text{Cl}^- + 2\,\text{Na}^+ + \text{CO}_3^{2-} \longrightarrow \text{CaCO}_3\downarrow + 2\,\text{Na}^+ + 2\,\text{Cl}^-'
    op: 'Skreślamy jony widzów: $2\,\text{Na}^+$ i $2\,\text{Cl}^-$'
  - label: Zapis jonowy skrócony
    eq: '\text{Ca}^{2+} + \text{CO}_3^{2-} \longrightarrow \text{CaCO}_3\downarrow'
result: 'Zapis jonowy skrócony pokazuje istotę reakcji: kationy wapnia i aniony węglanowe łączą się w nierozpuszczalny węglan wapnia. Każda rozpuszczalna sól wapnia z każdym rozpuszczalnym węglanem da ten sam osad.'
```

Tak samo zapisujemy strącanie wodorotlenku:

$$
\begin{gathered}
\text{CuSO}_4 + 2\,\text{NaOH} \longrightarrow \text{Cu(OH)}_2\downarrow + \text{Na}_2\text{SO}_4 \\
\text{Cu}^{2+} + \text{SO}_4^{2-} + 2\,\text{Na}^+ + 2\,\text{OH}^- \longrightarrow \text{Cu(OH)}_2\downarrow + 2\,\text{Na}^+ + \text{SO}_4^{2-} \\
\text{Cu}^{2+} + 2\,\text{OH}^- \longrightarrow \text{Cu(OH)}_2\downarrow
\end{gathered}
$$

## Doświadczenie: otrzymujemy substancje trudno rozpuszczalne

**Problem badawczy:** Jak otrzymać węglan wapnia i wodorotlenek miedzi(II), mając tylko roztwory soli rozpuszczalnych i zasadę sodową?

**Hipoteza:** Po zmieszaniu roztworów chlorku wapnia i węglanu sodu wypadnie biały osad $\text{CaCO}_3$. Po zmieszaniu roztworów siarczanu(VI) miedzi(II) i wodorotlenku sodu wypadnie niebieski osad $\text{Cu(OH)}_2$. Roztwory chlorku sodu i azotanu(V) potasu nie dadzą osadu.

**Odczynniki i sprzęt:** roztwory $\text{CaCl}_2$, $\text{Na}_2\text{CO}_3$, $\text{CuSO}_4$, $\text{NaOH}$, $\text{NaCl}$, $\text{KNO}_3$ (sporządzone w wodzie destylowanej), trzy probówki, statyw, pipety, okulary ochronne i rękawice.

```steps
title: Przebieg doświadczenia
steps:
  - icon: 🥽
    title: Bezpieczeństwo
    text: 'Załóż okulary ochronne i rękawice. Zasada sodowa jest żrąca. Gdy coś chlapnie na skórę, spłucz to dużą ilością wody i powiedz nauczycielowi.'
  - icon: 1️⃣
    title: Probówka 1
    text: 'Wlej ok. $2\ \text{cm}^3$ roztworu chlorku wapnia. Dodaj tyle samo roztworu węglanu sodu. Obserwuj.'
  - icon: 2️⃣
    title: Probówka 2
    text: 'Wlej ok. $2\ \text{cm}^3$ roztworu siarczanu(VI) miedzi(II). Dodawaj kroplami zasadę sodową. Obserwuj.'
  - icon: 3️⃣
    title: Probówka 3 – próba kontrolna
    text: 'Zmieszaj roztwory chlorku sodu i azotanu(V) potasu. Ta probówka pokazuje, jak wygląda „brak reakcji”.'
  - icon: 📝
    title: Zapisz obserwacje
    text: 'Dla każdej probówki zapisz barwę cieczy przed i po zmieszaniu, zmętnienie i wygląd osadu.'
done: Porównaj swoje obserwacje z wnioskami poniżej.
```

| Probówka | Obserwacje | Wniosek |
|---|---|---|
| 1. $\text{CaCl}_2$ + $\text{Na}_2\text{CO}_3$ | ciecz mętnieje, opada biały, drobnokrystaliczny osad | powstał $\text{CaCO}_3$ (w tabeli N) |
| 2. $\text{CuSO}_4$ + $\text{NaOH}$ | niebieski, galaretowaty osad, roztwór nad nim blednie | powstał $\text{Cu(OH)}_2$ (w tabeli N) |
| 3. $\text{NaCl}$ + $\text{KNO}_3$ | brak zmian, ciecz klarowna | nowe pary $\text{NaNO}_3$ i $\text{KCl}$ są rozpuszczalne (R) – reakcja nie zachodzi |

**Wniosek:** Substancje trudno rozpuszczalne otrzymuje się, mieszając roztwory dwóch substancji rozpuszczalnych. Jedna z nich dostarcza kationu, druga – anionu osadu. Hipoteza się potwierdziła.

```callout
kind: wskazowka
title: Gdy wynik wyjdzie inaczej
text: 'Probówka 3 zmętniała? Najpewniej zostały w niej resztki innych roztworów albo osadu – probówki trzeba dobrze opłukać wodą destylowaną. Roztwory też sporządza się w wodzie destylowanej, bo woda z kranu zawiera jony wapnia i magnezu, które z węglanem sodu i zasadą sodową dają osady. Osad w probówce 1 nie pojawił się? Roztwory mogły być bardzo rozcieńczone – powtórz z bardziej stężonymi. Zawsze najpierw szukaj przyczyny, a dopiero potem powtarzaj doświadczenie.'
```

## Poćwicz

```reveal
title: Zadanie 1 – przewidź i zapisz
prompt: 'Zmieszano roztwory chlorku baru $\text{BaCl}_2$ i siarczanu(VI) sodu $\text{Na}_2\text{SO}_4$. Czy wypadnie osad? Jeśli tak, zapisz równanie w formie cząsteczkowej i jonowej skróconej.'
idea: 'Nowe pary to $\text{BaSO}_4$ i $\text{NaCl}$. W tabeli: $\text{BaSO}_4$ – N, $\text{NaCl}$ – R. Wypadnie biały osad siarczanu(VI) baru.'
steps:
  - eq: '\text{BaCl}_2 + \text{Na}_2\text{SO}_4 \longrightarrow \text{BaSO}_4\downarrow + 2\,\text{NaCl}'
    op: 'Zapis jonowy: rozpuszczalne substancje jako jony'
  - eq: '\text{Ba}^{2+} + 2\,\text{Cl}^- + 2\,\text{Na}^+ + \text{SO}_4^{2-} \longrightarrow \text{BaSO}_4\downarrow + 2\,\text{Na}^+ + 2\,\text{Cl}^-'
    op: 'Skreślamy jony widzów $\text{Na}^+$ i $\text{Cl}^-$'
  - eq: '\text{Ba}^{2+} + \text{SO}_4^{2-} \longrightarrow \text{BaSO}_4\downarrow'
final: '\text{Ba}^{2+} + \text{SO}_4^{2-} \longrightarrow \text{BaSO}_4\downarrow'
```

```reveal
title: Zadanie 2 – fosforan(V) wapnia
prompt: 'Zmieszano roztwory fosforanu(V) sodu $\text{Na}_3\text{PO}_4$ i chlorku wapnia $\text{CaCl}_2$. Wypada biały osad fosforanu(V) wapnia $\text{Ca}_3(\text{PO}_4)_2$. Zapisz równanie cząsteczkowe i jonowe skrócone.'
idea: 'W osadzie na $3$ kationy $\text{Ca}^{2+}$ przypadają $2$ aniony $\text{PO}_4^{3-}$. Potrzeba więc $3\,\text{CaCl}_2$ i $2\,\text{Na}_3\text{PO}_4$.'
steps:
  - eq: '\text{Na}_3\text{PO}_4 + \text{CaCl}_2 \longrightarrow \text{Ca}_3(\text{PO}_4)_2\downarrow + \text{NaCl}'
    op: 'Uzgadniamy wapń i fosfor: $3\,\text{CaCl}_2$ i $2\,\text{Na}_3\text{PO}_4$'
  - eq: '2\,\text{Na}_3\text{PO}_4 + 3\,\text{CaCl}_2 \longrightarrow \text{Ca}_3(\text{PO}_4)_2\downarrow + \text{NaCl}'
    op: 'Uzgadniamy sód i chlor: po lewej $6$ Na i $6$ Cl'
  - eq: '2\,\text{Na}_3\text{PO}_4 + 3\,\text{CaCl}_2 \longrightarrow \text{Ca}_3(\text{PO}_4)_2\downarrow + 6\,\text{NaCl}'
    op: 'Zapis jonowy skrócony: zostają tylko jony tworzące osad'
    why: 'Jony $\text{Na}^+$ i $\text{Cl}^-$ są po obu stronach bez zmian – to jony widzowie.'
  - eq: '3\,\text{Ca}^{2+} + 2\,\text{PO}_4^{3-} \longrightarrow \text{Ca}_3(\text{PO}_4)_2\downarrow'
final: '3\,\text{Ca}^{2+} + 2\,\text{PO}_4^{3-} \longrightarrow \text{Ca}_3(\text{PO}_4)_2\downarrow'
```

```reveal
title: Zadanie 3 – dobierz odczynniki
prompt: 'Chcesz otrzymać osad wodorotlenku glinu $\text{Al(OH)}_3$. Na półce są roztwory: $\text{AlCl}_3$, $\text{NaCl}$, $\text{KOH}$, $\text{KNO}_3$. Które dwa zmieszasz? Zapisz równanie cząsteczkowe.'
hint: 'Jeden roztwór ma dostarczyć kationu $\text{Al}^{3+}$, drugi – anionu $\text{OH}^-$.'
answer: 'Zmieszam roztwory chlorku glinu i wodorotlenku potasu. Nowe pary: $\text{Al(OH)}_3$ – N (osad), $\text{KCl}$ – R. Równanie: $\text{AlCl}_3 + 3\,\text{KOH} \longrightarrow \text{Al(OH)}_3\downarrow + 3\,\text{KCl}$. Jonowo w skrócie: $\text{Al}^{3+} + 3\,\text{OH}^- \longrightarrow \text{Al(OH)}_3\downarrow$.'
```

## Sprawdź się

```quiz
title: Reakcje strąceniowe
questions:
  - question: 'Co powstaje w reakcji strąceniowej?'
    options:
      - text: 'związek praktycznie nierozpuszczalny w wodzie, który wydziela się jako osad'
        correct: true
        feedback: 'Tak. Osad to ciało stałe, które wypada z roztworu.'
      - text: 'gaz, który ulatnia się z roztworu'
        feedback: 'Wydzielanie gazu oznaczamy strzałką w górę. W reakcji strąceniowej powstaje osad – strzałka w dół.'
      - text: 'zawsze woda i sól'
        feedback: 'Wodę i sól daje reakcja zobojętniania. W reakcji strąceniowej woda nie musi powstawać.'
  - question: 'Zmieszano roztwory $\text{KCl}$ i $\text{NaNO}_3$. Co zobaczysz?'
    options:
      - text: 'brak zmian – osad nie powstanie'
        correct: true
        feedback: 'Nowe pary $\text{KNO}_3$ i $\text{NaCl}$ są rozpuszczalne (R). Wszystkie jony zostają w roztworze.'
      - text: 'biały osad chlorku sodu'
        feedback: 'Chlorek sodu jest rozpuszczalny – wszystkie sole sodu są rozpuszczalne.'
      - text: 'biały osad azotanu(V) potasu'
        feedback: 'Wszystkie azotany(V) są rozpuszczalne.'
  - question: 'Który zapis jest równaniem jonowym skróconym reakcji $\text{FeCl}_3 + 3\,\text{NaOH}$?'
    options:
      - text: '$\text{Fe}^{3+} + 3\,\text{OH}^- \longrightarrow \text{Fe(OH)}_3\downarrow$'
        correct: true
        feedback: 'Zostają tylko jony, które tworzą osad. $\text{Na}^+$ i $\text{Cl}^-$ to jony widzowie.'
      - text: '$\text{Na}^+ + \text{Cl}^- \longrightarrow \text{NaCl}\downarrow$'
        feedback: 'Chlorek sodu jest rozpuszczalny – nie wypada jako osad.'
      - text: '$\text{Fe}^{3+} + \text{OH}^- \longrightarrow \text{FeOH}\downarrow$'
        feedback: 'Żelazo(III) ma ładunek $3+$, więc wiąże trzy aniony $\text{OH}^-$: $\text{Fe(OH)}_3$.'
  - question: 'Którą parą roztworów otrzymasz osad węglanu wapnia?'
    options:
      - text: '$\text{Ca(NO}_3)_2$ i $\text{K}_2\text{CO}_3$'
        correct: true
        feedback: 'Azotan(V) wapnia dostarcza jonów $\text{Ca}^{2+}$, a węglan potasu – jonów $\text{CO}_3^{2-}$. Druga para, $\text{KNO}_3$, jest rozpuszczalna.'
      - text: '$\text{CaCO}_3$ i woda'
        feedback: 'Węglan wapnia nie rozpuszcza się w wodzie – nie powstaje z niego roztwór do mieszania.'
      - text: '$\text{CaCl}_2$ i $\text{KNO}_3$'
        feedback: 'W tych roztworach nie ma anionu węglanowego. Nowe pary – $\text{Ca(NO}_3)_2$ i $\text{KCl}$ – są rozpuszczalne.'
  - question: 'Po co w doświadczeniu probówka z roztworami $\text{NaCl}$ i $\text{KNO}_3$?'
    options:
      - text: 'To próba kontrolna – pokazuje, jak wygląda mieszanie roztworów bez reakcji.'
        correct: true
        feedback: 'Porównując z nią pozostałe probówki, łatwiej zauważyć zmętnienie i osad.'
      - text: 'Żeby otrzymać osad chlorku potasu.'
        feedback: 'Chlorek potasu jest rozpuszczalny – osad nie powstanie.'
      - text: 'Żeby zobojętnić zasadę z probówki 2.'
        feedback: 'Każda probówka to osobna próba. Probówka 3 nie ma nic wspólnego z zobojętnianiem.'
```

## Podsumowanie

- **Reakcja strąceniowa** zachodzi, gdy po zmieszaniu roztworów dwóch substancji kation z jednego roztworu i anion z drugiego tworzą związek praktycznie nierozpuszczalny. Wypada on jako **osad** ($\downarrow$).
- Wynik przewidujesz z **tabeli rozpuszczalności**: wypisz jony, ułóż nowe pary i sprawdź je w tabeli. Para z literą N (albo T) – osad; same R – brak reakcji.
- Reakcję zapisujesz w formie **cząsteczkowej**, **jonowej** (rozpuszczalne substancje jako jony, osad w całości) i **jonowej skróconej** (bez jonów widzów), np. $\text{Ca}^{2+} + \text{CO}_3^{2-} \longrightarrow \text{CaCO}_3\downarrow$.
- Tak otrzymuje się trudno rozpuszczalne **sole** (np. $\text{CaCO}_3$, $\text{BaSO}_4$, $\text{AgCl}$) i **wodorotlenki** (np. $\text{Cu(OH)}_2$, $\text{Fe(OH)}_3$).
- Roztwory do doświadczeń sporządza się w wodzie destylowanej, a wyniki porównuje z próbą kontrolną.
