---
title: "Reakcje strącania osadów, zapis jonowy skrócony i iloczyn rozpuszczalności Ks"
requirements: ["VI.3", "VI.4", "VI.9"]
minutes: 45
status: recenzja
goals:
  - zaprojektujesz doświadczenia strącania osadów i zapiszesz ich równania w formie cząsteczkowej, jonowej pełnej oraz jonowej skróconej,
  - zapiszesz wyrażenie na iloczyn rozpuszczalności Ks dla soli trudno rozpuszczalnych typu AB, AB₂ i A₂B oraz przeliczysz Ks na rozpuszczalność molową S i odwrotnie,
  - przewidzisz, czy po zmieszaniu dwóch roztworów wytrąci się osad, porównując iloczyn jonowy Qs z iloczynem rozpuszczalności Ks,
  - wyjaśnisz i obliczysz wpływ efektu wspólnego jonu na rozpuszczalność osadu.
keywords: [reakcje strąceniowe, zapis jonowy skrócony, iloczyn rozpuszczalności Ks, rozpuszczalność molowa, warunek wytrącenia osadu, efekt wspólnego jonu]
---

## Jak wypić trujący bar i wyjść ze szpitala bez szwanku?

Jony baru $\text{Ba}^{2+}$ są silnie toksyczne – zaledwie ułamek grama rozpuszczalnego chlorku baru $\text{BaCl}_2$ stanowi dawkę śmiertelną. Mimo to przed badaniem rentgenowskim żołądka i jelit pacjenci od dziesięcioleci piją gęstą białą zawiesinę **siarczanu(VI) baru $\text{BaSO}_4$**, który świetnie pochłania promieniowanie X.

Dlaczego $\text{BaSO}_4$ jest bezpieczny? Bo jego rozpuszczalność w wodzie jest skrajnie mała: iloczyn rozpuszczalności $K_s(\text{BaSO}_4) = 1{,}1 \cdot 10^{-10}$, co oznacza, że w $1\ \text{dm}^3$ roztworu nasyconego znajduje się zaledwie ok. $10^{-5}\ \text{mola}$ jonów $\text{Ba}^{2+}$ – tysiące razy poniżej progu toksyczności.

```recap
title: Zanim zaczniesz – przypomnij sobie podstawy
prompt: Jeśli potrzebujesz przypomnienia tabeli rozpuszczalności i barw osadów, otwórz odpowiednią kartę.
tabs:
  - label: Tabela rozpuszczalności i barwy osadów
    text: 'Litera **R** w tabeli rozpuszczalności oznacza substancję dobrze rozpuszczalną, a **T** lub **N** – trudno bądź praktycznie nierozpuszczalną, która wypada jako osad ($\downarrow$).'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/tabela-rozpuszczalnosci-i-stracanie
    linkLabel: Wróć do tabeli rozpuszczalności
  - label: Laboratorium reakcji strąceniowych
    text: 'Do wytrącenia wybranego osadu dobieramy dwa rozpuszczalne elektrolity – jeden dostarczający kationu, drugi anionu osadu.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/laboratorium-stracanie-osadow
    linkLabel: Przypomnij sobie laboratorium strącania
  - label: Jony widzowie i zapis skrócony
    text: 'W równaniu jonowym skróconym pozostają wyłącznie jony tworzące osad oraz wzór osadu ze strzałką $\downarrow$.'
    link: /lekcja/pp2025-sp-8-chemia/reakcje-straceniowe
    linkLabel: Wróć do podstaw zapisu jonowego
```

## Reakcje strącania osadów – projektowanie i trzy formy zapisu

W chemii analitycznej i nieorganicznej reakcje strąceniowe służą zarówno do wykrywania konkretnych jonów, jak i do otrzymywania trudno rozpuszczalnych soli oraz wodorotlenków. Obejrzyj w poniższej scenie, co dzieje się na poziomie jonów podczas mieszania dwóch klarownych roztworów.

```scene
model: chemia/stracanie-osadow
title: Dwa klarowne roztwory w jednej probówce – mechanizm strącania
caption: 'Z lewej probówki (obserwacje makroskopowe), z prawej powiększenie jonowe. Naciśnij „Zmieszaj” i przełączaj pary roztworów oraz panel pod rysunkiem.'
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
  - title: Dwa roztwory elektrolitów
    text: 'Roztwory $\text{CaCl}_2$ i $\text{Na}_2\text{CO}_3$ są klarowne, ponieważ obie sole mają w tabeli rozpuszczalności literę **R** i występują w postaci swobodnych jonów.'
    state: { para: cacl2-na2co3, etap: 0, panel: obserwacje }
  - title: Wytrącenie białego osadu CaCO₃
    text: 'Po zmieszaniu roztwór mętnieje – na dno opada biały osad trudno rozpuszczalnego $\text{CaCO}_3$.'
    state: { para: cacl2-na2co3, etap: 2, panel: obserwacje }
    focus: osad
  - title: Nowe kombinacje jonów
    text: 'W jednej probówce spotykają się cztery rodzaje jonów. Sprawdzamy w tabeli rozpuszczalności obie „nowe” pary: $\text{CaCO}_3$ i $\text{NaCl}$.'
    state: { para: cacl2-na2co3, etap: 1, panel: tabela }
  - title: Tabela rozpuszczalności rozstrzyga
    text: '$\text{NaCl}$ jest dobrze rozpuszczalny (**R**), natomiast $\text{CaCO}_3$ jest praktycznie nierozpuszczalny (**N**) – dlatego wypada z roztworu.'
    state: { para: cacl2-na2co3, etap: 1, panel: tabela }
    focus: tabela
  - title: Jony widzowie i zapis jonowy skrócony
    text: 'Jony $\text{Na}^+$ i $\text{Cl}^-$ nie zmieniają swojego stanu – skreślamy je z obu stron równania jonowego pełnego, otrzymując zapis skrócony $\text{Ca}^{2+} + \text{CO}_3^{2-} \rightarrow \text{CaCO}_3\downarrow$.'
    state: { para: cacl2-na2co3, etap: 2, panel: rownania }
    focus: jony-widzowie
  - title: Strącanie wodorotlenku miedzi(II)
    text: 'Analogicznie działają reakcje strącania trudno rozpuszczalnych wodorotlenków: $\text{Cu}^{2+} + 2\text{OH}^- \rightarrow \text{Cu(OH)}_2\downarrow$ (niebieski, galaretowaty osad).'
    state: { para: cuso4-naoh, etap: 2, panel: rownania }
    focus: rownania
  - title: Brak reakcji strąceniowej
    text: 'Po zmieszaniu $\text{NaCl}$ i $\text{KNO}_3$ wszystkie pary jonów są dobrze rozpuszczalne (**R**) – osad nie powstaje.'
    state: { para: nacl-kno3, etap: 2, panel: tabela }
parts:
  - id: probowki
    name: Probówki A i B
    text: 'Obserwacje makroskopowe: zmętnienie, barwa roztworów i barwa wytrąconego osadu.'
  - id: osad
    name: Osad (faza stała)
    text: 'Związek praktycznie nierozpuszczalny, wypadający z roztworu – w równaniach jonowych NIGDY nie rozpisujemy go na jony.'
  - id: jony-widzowie
    name: Jony widzowie
    text: 'Jony obecne po obu stronach równania jonowego pełnego, które nie uczestniczą w tworzeniu osadu.'
  - id: tabela
    name: Krzyżówka jonów
    text: 'Pozwala szybko sprawdzić rozpuszczalność nowych par kation–anion.'
  - id: rownania
    name: Zapis cząsteczkowy i jonowy
    text: 'Trzy sposoby zapisu tej samej reakcji z zachowaniem bilansu atomów i ładunku.'
  - id: obserwacje
    name: Obserwacje i wniosek
    text: 'Podstawa opisu doświadczeń strąceniowych na maturze.'
```

### Najważniejsze barwy osadów maturalnych

| Osad | Barwa i charakter | Zapis jonowy skrócony |
| --- | --- | --- |
| $\text{AgCl}$, $\text{BaSO}_4$, $\text{CaCO}_3$, $\text{Al(OH)}_3$, $\text{Zn(OH)}_2$ | **biały** ($\text{AgCl}$ serowaty; wodorotlenki galaretowate) | np. $\text{Ag}^+ + \text{Cl}^- \rightarrow \text{AgCl}\downarrow$ |
| $\text{AgBr}$ | **jasnożółty (kremowy)** | $\text{Ag}^+ + \text{Br}^- \rightarrow \text{AgBr}\downarrow$ |
| $\text{AgI}$, $\text{PbI}_2$ | **żółty** ($\text{PbI}_2$ złocistożółty) | $\text{Pb}^{2+} + 2\text{I}^- \rightarrow \text{PbI}_2\downarrow$ |
| $\text{Ag}_2\text{CrO}_4$ | **ceglastoczerwony** | $2\text{Ag}^+ + \text{CrO}_4^{2-} \rightarrow \text{Ag}_2\text{CrO}_4\downarrow$ |
| $\text{Cu(OH)}_2$ | **niebieski**, galaretowaty | $\text{Cu}^{2+} + 2\text{OH}^- \rightarrow \text{Cu(OH)}_2\downarrow$ |
| $\text{Fe(OH)}_3$ | **czerwonobrunatny (rdzawy)**, galaretowaty | $\text{Fe}^{3+} + 3\text{OH}^- \rightarrow \text{Fe(OH)}_3\downarrow$ |
| $\text{Fe(OH)}_2$ | **szarozielony** (szybko brunatnieje na powietrzu!) | $\text{Fe}^{2+} + 2\text{OH}^- \rightarrow \text{Fe(OH)}_2\downarrow$ |
| $\text{CuS}$, $\text{PbS}$, $\text{Ag}_2\text{S}$, $\text{FeS}$ | **czarny** | np. $\text{Cu}^{2+} + \text{S}^{2-} \rightarrow \text{CuS}\downarrow$ |

Projektując doświadczenie strącania (np. aby otrzymać $\text{BaSO}_4$), wybieraj najprostsze dobrze rozpuszczalne sole: wszystkie sole $\text{Na}^+$, $\text{K}^+$, $\text{NH}_4^+$ oraz wszystkie azotany(V) $\text{NO}_3^-$ są dobrze rozpuszczalne (**R**)!

## Iloczyn rozpuszczalności Kₛ i rozpuszczalność molowa S

Żadna substancja określana w tabeli literą **N** nie jest absolutnie nierozpuszczalna – w minimalnym stopniu zawsze przechodzi do roztworu. W roztworze **nasyconym** znajdującym się w kontakcie z osadem ustala się **równowaga heterogeniczna** między fazą stałą a jonami w roztworze:

$$
\text{A}_m\text{B}_n\text{(s)} \rightleftharpoons m\,\text{A}^{n+}\text{(aq)} + n\,\text{B}^{m-}\text{(aq)}
$$

Ponieważ czyste ciało stałe $\text{A}_m\text{B}_n\text{(s)}$ pomijamy w wyrażeniu na stałą równowagi, otrzymujemy **iloczyn rozpuszczalności $K_s$**:

```callout
kind: definicja
title: Iloczyn rozpuszczalności (Ks)
text: |
  **Iloczyn rozpuszczalności $K_s$** to iloczyn stężeń molowych jonów elektrolitu trudno rozpuszczalnego w jego **roztworze nasyconym**, podniesionych do potęg równych współczynnikom stechiometrycznym w równaniu dysocjacji:

  $$
  K_s = [\text{A}^{n+}]^m \cdot [\text{B}^{m-}]^n
  $$

  Wartość $K_s$ zależy wyłącznie od **rodzaju substancji, rozpuszczalnika i temperatury** (nie zależy od ilości osadu na dnie ani od dodatku innych soli!).
```

### Zależność między Kₛ a rozpuszczalnością molową S

**Rozpuszczalność molowa $S$** (wyrażana w $\text{mol/dm}^3$) to liczba moli substancji trudno rozpuszczalnej, jaka rozpuszcza się w $1\ \text{dm}^3$ roztworu nasyconego w czystej wodzie. Znając typ stechiometryczny soli, łatwo powiążemy $K_s$ i $S$:

| Typ soli | Przykłady | Równanie równowagi | Stężenia jonów w czystej wodzie | Związek $K_s(S)$ i wzór na $S$ |
| --- | --- | --- | --- | --- |
| **$AB$** | $\text{AgCl}$, $\text{BaSO}_4$, $\text{CaCO}_3$ | $\text{AB(s)} \rightleftharpoons \text{A}^+ + \text{B}^-$ | $[\text{A}^+] = S$, $[\text{B}^-] = S$ | $K_s = S^2 \implies S = \sqrt{K_s}$ |
| **$AB_2$** | $\text{PbCl}_2$, $\text{PbI}_2$, $\text{CaF}_2$, $\text{Mg(OH)}_2$ | $\text{AB}_2\text{(s)} \rightleftharpoons \text{A}^{2+} + 2\text{B}^-$ | $[\text{A}^{2+}] = S$, $[\text{B}^-] = 2S$ | $K_s = S \cdot (2S)^2 = 4S^3 \implies S = \sqrt[3]{\frac{K_s}{4}}$ |
| **$A_2B$** | $\text{Ag}_2\text{CrO}_4$, $\text{Ag}_2\text{S}$, $\text{Ag}_2\text{CO}_3$ | $\text{A}_2\text{B(s)} \rightleftharpoons 2\text{A}^+ + \text{B}^{2-}$ | $[\text{A}^+] = 2S$, $[\text{B}^{2-}] = S$ | $K_s = (2S)^2 \cdot S = 4S^3 \implies S = \sqrt[3]{\frac{K_s}{4}}$ |
| **$AB_3$** | $\text{Al(OH)}_3$, $\text{Fe(OH)}_3$ | $\text{AB}_3\text{(s)} \rightleftharpoons \text{A}^{3+} + 3\text{B}^-$ | $[\text{A}^{3+}] = S$, $[\text{B}^-] = 3S$ | $K_s = S \cdot (3S)^3 = 27S^4 \implies S = \sqrt[4]{\frac{K_s}{27}}$ |

```callout
kind: uwaga
title: Pułapka maturalna – porównywanie rozpuszczalności na podstawie Ks!
text: |
  Bezpośrednio porównywać wartości $K_s$ (większe $K_s \implies$ większa rozpuszczalność) wolno **WYŁĄCZNIE dla substancji o tym samym typie stechiometrycznym** (np. $\text{AgCl}$, $\text{AgBr}$ i $\text{AgI}$ – wszystkie typu $AB$). Dla soli o różnych typach (np. $\text{AgCl}$ typu $AB$ i $\text{Ag}_2\text{CrO}_4$ typu $A_2B$) **musisz najpierw obliczyć rozpuszczalność molową $S$** – jak zaraz zobaczysz w Przykładzie 1, sól o ponad $160$-krotnie mniejszym $K_s$ może być prawie $5$ razy lepiej rozpuszczalna!
```

## Warunek wytrącenia osadu (Qₛ > Kₛ) i efekt wspólnego jonu

Każdy roztwór soli trudno rozpuszczalnej to jeden punkt: stężenie kationu i stężenie anionu. Zobacz, gdzie leżą roztwory nasycone, a gdzie przesycone.

```scene
model: chemia/iloczyn-rozpuszczalnosci-ks
title: Iloczyn jonowy a iloczyn rozpuszczalności – kiedy wytrąca się osad
caption: 'Obie osie w skali logarytmicznej (każda kratka – $10$ razy więcej). Linia to roztwory nasycone ($Q_s = K_s$). Liczby z Przykładów 2 i 3, $25\ ^\circ\text{C}$; przy strącaniu z roztworu ubywa tyle samo moli kationu i anionu.'
height: 500
controls:
  - id: przyklad
    label: Roztwór
    type: choice
    value: baso4
    options: [{ value: baso4, label: 'BaCl₂ + Na₂SO₄ (Przykład 2)' }, { value: baso4-rozc, label: 'te same, rozcieńczone 100 razy' }, { value: agcl-nacl, label: 'nasycony AgCl + NaCl' }]
  - { id: rownowaga, label: Strącanie do równowagi, type: toggle, value: false }
steps:
  - title: Linia roztworów nasyconych
    text: 'Oś pionowa – stężenie $\text{Ba}^{2+}$, pozioma – $\text{SO}_4^{2-}$. Na linii leżą wszystkie roztwory nasycone: $[\text{Ba}^{2+}][\text{SO}_4^{2-}] = K_s = 1{,}1 \cdot 10^{-10}$. Pod linią – roztwory nienasycone, nad nią – przesycone.'
    state: { przyklad: baso4, rownowaga: false }
    focus: linia
  - title: Roztwór z Przykładu 2 – nad linią
    text: 'Tuż po zmieszaniu $[\text{Ba}^{2+}] = 1{,}0 \cdot 10^{-4}$ i $[\text{SO}_4^{2-}] = 2{,}0 \cdot 10^{-5}\ \text{mol/dm}^3$, więc $Q_s = 2{,}0 \cdot 10^{-9}$. Punkt leży nad linią: roztwór jest przesycony.'
    state: { przyklad: baso4, rownowaga: false }
  - title: Osad wypada, aż Qₛ = Kₛ
    text: 'Włącz **Strącanie do równowagi**. Wytrąca się $\text{BaSO}_4$: ubywa tyle samo moli $\text{Ba}^{2+}$ co $\text{SO}_4^{2-}$, więc punkt jedzie w dół i w lewo, aż trafi na linię. Siarczanów było mniej – ich stężenie spada ok. $15$ razy, a $[\text{Ba}^{2+}]$ tylko o ok. $20\%$.'
    state: { przyklad: baso4, rownowaga: true }
  - title: Pod linią – brak osadu
    text: 'Te same roztwory rozcieńczone $100$ razy: $Q_s = 2{,}0 \cdot 10^{-13} < K_s$. Punkt leży pod linią, roztwór jest nienasycony – nic się nie wytrąca, nawet po włączeniu strącania.'
    state: { przyklad: baso4-rozc, rownowaga: false }
  - title: Wspólny jon
    text: 'Kółko na linii to nasycony roztwór $\text{AgCl}$ w czystej wodzie: $[\text{Ag}^+] = [\text{Cl}^-] = 1{,}34 \cdot 10^{-5}\ \text{mol/dm}^3$. Dodatek $\text{NaCl}$ do $0{,}10\ \text{mol/dm}^3$ przesuwa punkt w prawo, daleko nad linię.'
    state: { przyklad: agcl-nacl, rownowaga: false }
  - title: Rozpuszczalność spada tysiące razy
    text: 'Wytrąca się dodatkowy $\text{AgCl}$, aż $[\text{Ag}^+]$ spadnie do $1{,}8 \cdot 10^{-9}\ \text{mol/dm}^3$ – ponad $7000$ razy mniej niż w czystej wodzie (Przykład 3). $K_s$ pozostaje takie samo.'
    state: { przyklad: agcl-nacl, rownowaga: true }
  - title: Twoja kolej
    text: 'Przełączaj roztwory i przed włączeniem strącania przewiduj: czy punkt się przesunie, a jeśli tak – stężenie którego jonu spadnie bardziej?'
    state: { przyklad: baso4, rownowaga: false }
parts:
  - id: linia
    name: Roztwory nasycone
    text: 'Wszystkie punkty, w których iloczyn stężeń jonów równa się $K_s$.'
  - id: nienasycony
    name: Roztwory nienasycone
    text: '$Q_s < K_s$ – osad się nie wytrąca (a jeśli był, może się rozpuszczać).'
  - id: przesycony
    name: Roztwory przesycone
    text: '$Q_s > K_s$ – wytrąca się osad, aż iloczyn stężeń spadnie do $K_s$.'
  - id: punkt
    name: Roztwór
    text: 'Stężenia kationu i anionu w roztworze; linia kropkowana – droga podczas strącania.'
  - id: odczyt
    name: Odczyt
    text: 'Stężenia jonów, iloczyn jonowy $Q_s$ i porównanie z $K_s$.'
```

### Kiedy po zmieszaniu dwóch roztworów wypadnie osad?

Po zmieszaniu dwóch roztworów obliczamy najpierw **początkowe stężenia jonów w całkowitej objętości $V_{\text{całk}} = V_1 + V_2$**, a następnie **iloczyn jonowy $Q_s = [\text{A}^{n+}]_0^m \cdot [\text{B}^{m-}]_0^n$**:
- **$Q_s < K_s$:** roztwór jest nienasycony $\implies$ **osad NIE wytrąci się**;
- **$Q_s = K_s$:** roztwór jest dokładnie nasycony (granica wytrącania);
- **$Q_s > K_s$:** roztwór jest przesycony $\implies$ **wytrąci się osad** (proces trwa, aż iloczyn stężeń jonów w roztworze spadnie do $K_s$).

### Efekt wspólnego jonu

Co się stanie, jeśli do nasyconego roztworu $\text{AgCl}$ nad osadem ($\text{AgCl(s)} \rightleftharpoons \text{Ag}^+ + \text{Cl}^-$) dodamy dobrze rozpuszczalnej soli o wspólnym jonie, np. $\text{NaCl}$?
1. Stężenie jonów $\text{Cl}^-$ gwałtownie wzrasta, więc chwilowo $Q_s > K_s$.
2. Zgodnie z regułą przekory równowaga przesuwa się **w lewo** – wytrąca się dodatkowa porcja osadu $\text{AgCl}$, a stężenie $[\text{Ag}^+]$ spada tak, by iloczyn $[\text{Ag}^+][\text{Cl}^-]$ znów wynosił dokładnie $K_s$.
3. **Wniosek:** obecność wspólnego jonu **silnie zmniejsza rozpuszczalność** trudno rozpuszczalnej soli (przy niezmienionej wartości $K_s$!). Dlatego w analizie chemicznej osady przemywa się czasem rozcieńczonym roztworem elektrolitu ze wspólnym jonem zamiast czystą wodą, aby ograniczyć straty osadu na rozpuszczanie.

## Przykłady obliczeniowe krok po kroku

```derivation
title: 'Przykład 1 – porównanie rozpuszczalności molowej AgCl (AB) i Ag₂CrO₄ (A₂B)'
intro: 'W temperaturze $25\ ^\circ\text{C}$ iloczyny rozpuszczalności wynoszą: $K_s(\text{AgCl}) = 1{,}8 \cdot 10^{-10}$ oraz $K_s(\text{Ag}_2\text{CrO}_4) = 1{,}1 \cdot 10^{-12}$. Oblicz rozpuszczalności molowe obu soli w czystej wodzie i rozstrzygnij, która sól jest lepiej rozpuszczalna molowo. Dla $\text{Ag}_2\text{CrO}_4$ podaj też rozpuszczalność w $\text{g/dm}^3$ ($M_{\text{Ag}_2\text{CrO}_4} = 332\ \text{g/mol}$).'
parts:
  - label: 'a) Rozpuszczalność molowa AgCl (typ AB)'
    task: '\text{AgCl(s)} \rightleftharpoons \text{Ag}^+ + \text{Cl}^-'
    steps:
      - eq: 'K_s(\text{AgCl}) = S_1 \cdot S_1 = S_1^2 = 1{,}8 \cdot 10^{-10}'
        op: 'Wyciągamy pierwiastek kwadratowy'
      - eq: 'S_1 = \sqrt{1{,}8 \cdot 10^{-10}} \approx 1{,}34 \cdot 10^{-5}\ \frac{\text{mol}}{\text{dm}^3}'
    final: 'S(\text{AgCl}) \approx 1{,}34 \cdot 10^{-5}\ \frac{\text{mol}}{\text{dm}^3}'
  - label: 'b) Rozpuszczalność molowa i masowa Ag₂CrO₄ (typ A₂B)'
    task: '\text{Ag}_2\text{CrO}_4\text{(s)} \rightleftharpoons 2\text{Ag}^+ + \text{CrO}_4^{2-}'
    idea: 'Z $1\ \text{mola}$ soli powstają $2\ \text{mole}$ $\text{Ag}^+$ i $1\ \text{mol}$ $\text{CrO}_4^{2-}$, więc $K_s = (2S_2)^2 \cdot S_2 = 4S_2^3$.'
    steps:
      - eq: 'K_s(\text{Ag}_2\text{CrO}_4) = (2S_2)^2 \cdot S_2 = 4S_2^3 = 1{,}1 \cdot 10^{-12}'
        op: 'Dzielimy przez $4$ i dopasowujemy wykładnik podzielny przez $3$'
      - eq: 'S_2^3 = \frac{1{,}1 \cdot 10^{-12}}{4} = 2{,}75 \cdot 10^{-13} = 275 \cdot 10^{-15}'
        op: 'Wyciągamy pierwiastek sześcienny ($6{,}5^3 \approx 274{,}6$)'
      - eq: 'S_2 = \sqrt[3]{275 \cdot 10^{-15}} \approx 6{,}50 \cdot 10^{-5}\ \frac{\text{mol}}{\text{dm}^3}'
        op: 'Przeliczamy na $\text{g/dm}^3$, mnożąc przez masę molową $332\ \text{g/mol}$'
      - eq: 'S_{\text{mas}} = 6{,}50 \cdot 10^{-5}\ \frac{\text{mol}}{\text{dm}^3} \cdot 332\ \frac{\text{g}}{\text{mol}} \approx 0{,}0216\ \frac{\text{g}}{\text{dm}^3}'
    final: 'S(\text{Ag}_2\text{CrO}_4) \approx 6{,}50 \cdot 10^{-5}\ \frac{\text{mol}}{\text{dm}^3} \approx 2{,}16 \cdot 10^{-2}\ \frac{\text{g}}{\text{dm}^3}'
result: 'Mimo że $K_s(\text{Ag}_2\text{CrO}_4)$ jest ponad $160$ razy mniejsze od $K_s(\text{AgCl})$, rozpuszczalność molowa $\text{Ag}_2\text{CrO}_4$ jest niemal **$5$ razy większa** niż $\text{AgCl}$!'
```

```derivation
title: 'Przykład 2 – sprawdzanie warunku wytrącenia osadu BaSO₄'
intro: 'Zmieszano $100\ \text{cm}^3$ roztworu $\text{BaCl}_2$ o stężeniu $2{,}0 \cdot 10^{-4}\ \text{mol/dm}^3$ ze $100\ \text{cm}^3$ roztworu $\text{Na}_2\text{SO}_4$ o stężeniu $4{,}0 \cdot 10^{-5}\ \text{mol/dm}^3$ w temperaturze $25\ ^\circ\text{C}$. Czy wytrąci się osad $\text{BaSO}_4$ ($K_s = 1{,}1 \cdot 10^{-10}$)?'
steps:
  - label: 'Krok 1 – Stężenia jonów po zmieszaniu (przed reakcją)'
    eq: 'V_{\text{całk}} = 100\ \text{cm}^3 + 100\ \text{cm}^3 = 200\ \text{cm}^3 = 2 \cdot V_1'
    op: 'Objętość wzrosła $2$-krotnie, więc stężenie każdej soli zmalało $2$-krotnie'
    why: 'Zawsze uwzględniaj rozcieńczenie obu roztworów w objętości sumarycznej przed policzeniem $Q_s$!'
  - eq: '[\text{Ba}^{2+}]_0 = \frac{2{,}0 \cdot 10^{-4}}{2} = 1{,}0 \cdot 10^{-4}\ \frac{\text{mol}}{\text{dm}^3}, \qquad [\text{SO}_4^{2-}]_0 = \frac{4{,}0 \cdot 10^{-5}}{2} = 2{,}0 \cdot 10^{-5}\ \frac{\text{mol}}{\text{dm}^3}'
    op: 'Obliczamy iloczyn jonowy $Q_s$ i porównujemy go z $K_s$'
  - label: 'Krok 2 – Iloczyn jonowy Qs i warunek strącania'
    eq: 'Q_s = [\text{Ba}^{2+}]_0 \cdot [\text{SO}_4^{2-}]_0 = (1{,}0 \cdot 10^{-4}) \cdot (2{,}0 \cdot 10^{-5}) = 2{,}0 \cdot 10^{-9}'
    op: 'Porównujemy $Q_s$ z $K_s = 1{,}1 \cdot 10^{-10}$'
  - eq: 'Q_s = 2{,}0 \cdot 10^{-9} > K_s = 1{,}1 \cdot 10^{-10}'
final: 'Q_s > K_s \implies \text{wytrąci się biały osad } \text{BaSO}_4'
```

```derivation
title: 'Przykład 3 – efekt wspólnego jonu: rozpuszczalność AgCl w 0,10 mol/dm³ NaCl'
intro: 'Oblicz rozpuszczalność molową $S^{\prime}$ chlorku srebra $\text{AgCl}$ ($K_s = 1{,}8 \cdot 10^{-10}$) w $0{,}10\ \text{mol/dm}^3$ wodnym roztworze $\text{NaCl}$ i porównaj ją z rozpuszczalnością w czystej wodzie ($S = 1{,}34 \cdot 10^{-5}\ \text{mol/dm}^3$).'
steps:
  - label: 'Krok 1 – Bilans stężeń jonów w roztworze NaCl'
    eq: '[\text{Ag}^+] = S^{\prime}, \qquad [\text{Cl}^-] = 0{,}10 + S^{\prime} \approx 0{,}10\ \frac{\text{mol}}{\text{dm}^3}'
    op: 'Podstawiamy do wyrażenia na $K_s$ (ponieważ $S^{\prime} \ll 0{,}10$, możemy pominąć $S^{\prime}$ w sumie)'
    why: '$\text{NaCl}$ jako mocny elektrolit dostarcza aż $0{,}10\ \text{mol/dm}^3$ jonów $\text{Cl}^-$, wobec których ilość $\text{Cl}^-$ pochodząca z osadu $\text{AgCl}$ jest zupełnie pomijalna.'
  - label: 'Krok 2 – Wyznaczenie rozpuszczalności S′'
    eq: 'K_s = [\text{Ag}^+] \cdot [\text{Cl}^-] = S^{\prime} \cdot 0{,}10 = 1{,}8 \cdot 10^{-10}'
    op: 'Dzielimy przez $0{,}10$'
  - eq: 'S^{\prime} = \frac{1{,}8 \cdot 10^{-10}}{0{,}10} = 1{,}8 \cdot 10^{-9}\ \frac{\text{mol}}{\text{dm}^3}'
    op: 'Obliczamy krotność spadku rozpuszczalności'
  - label: 'Krok 3 – Porównanie z czystą wodą'
    eq: '\frac{S}{S^{\prime}} = \frac{1{,}34 \cdot 10^{-5}}{1{,}8 \cdot 10^{-9}} \approx 7444'
final: 'S^{\prime} = 1{,}8 \cdot 10^{-9}\ \frac{\text{mol}}{\text{dm}^3}'
result: 'Obecność $0{,}10\ \text{mol/dm}^3$ wspólnego jonu $\text{Cl}^-$ zmniejszyła rozpuszczalność $\text{AgCl}$ ponad **$7400$ razy**!'
```

## Ćwiczenia samodzielne

```reveal
title: 'Zadanie 1 – trzy formy zapisu równań reakcji strąceniowych'
prompt: 'Zapisz równania w formie cząsteczkowej, jonowej pełnej i jonowej skróconej oraz podaj barwę osadu dla reakcji po zmieszaniu roztworów: a) $\text{FeCl}_3 + \text{KOH}$, b) $\text{Pb(NO}_3)_2 + \text{KI}$.'
hint: 'Zadbaj o pełne zbilansowanie atomów i ładunków oraz nie rozpisuj osadu na jony!'
answer: |
  **a) $\text{FeCl}_3 + \text{KOH}$ (czerwonobrunatny, galaretowaty osad $\text{Fe(OH)}_3$):**
  - Cząsteczkowo: $\text{FeCl}_3 + 3\text{KOH} \rightarrow \text{Fe(OH)}_3\downarrow + 3\text{KCl}$
  - Jonowo pełne: $\text{Fe}^{3+} + 3\text{Cl}^- + 3\text{K}^+ + 3\text{OH}^- \rightarrow \text{Fe(OH)}_3\downarrow + 3\text{K}^+ + 3\text{Cl}^-$
  - Jonowo skrócone: $\text{Fe}^{3+} + 3\text{OH}^- \rightarrow \text{Fe(OH)}_3\downarrow$

  **b) $\text{Pb(NO}_3)_2 + \text{KI}$ (złocistożółty osad $\text{PbI}_2$):**
  - Cząsteczkowo: $\text{Pb(NO}_3)_2 + 2\text{KI} \rightarrow \text{PbI}_2\downarrow + 2\text{KNO}_3$
  - Jonowo pełne: $\text{Pb}^{2+} + 2\text{NO}_3^- + 2\text{K}^+ + 2\text{I}^- \rightarrow \text{PbI}_2\downarrow + 2\text{K}^+ + 2\text{NO}_3^-$
  - Jonowo skrócone: $\text{Pb}^{2+} + 2\text{I}^- \rightarrow \text{PbI}_2\downarrow$
```

```reveal
title: 'Zadanie 2 – obliczanie Ks i masy osadu z rozpuszczalności molowej'
prompt: 'Rozpuszczalność molowa węglanu wapnia $\text{CaCO}_3$ w czystej wodzie w $25\ ^\circ\text{C}$ wynosi $S = 6{,}9 \cdot 10^{-5}\ \text{mol/dm}^3$. Oblicz iloczyn rozpuszczalności $K_s(\text{CaCO}_3)$ oraz masę $\text{CaCO}_3$ (w mg) rozpuszczoną w $500\ \text{cm}^3$ nasyconego roztworu ($M_{\text{CaCO}_3} = 100\ \text{g/mol}$).'
hint: '$\text{CaCO}_3$ jest solą typu $AB$, więc $K_s = S^2$.'
parts:
  - label: 'a) Iloczyn rozpuszczalności Ks'
    task: 'K_s = [\text{Ca}^{2+}][\text{CO}_3^{2-}] = S^2'
    steps:
      - eq: 'K_s = (6{,}9 \cdot 10^{-5})^2 = 47{,}61 \cdot 10^{-10} \approx 4{,}8 \cdot 10^{-9}'
    final: 'K_s(\text{CaCO}_3) \approx 4{,}8 \cdot 10^{-9}'
  - label: 'b) Masa CaCO₃ w 500 cm³ roztworu nasyconego'
    task: 'm = S \cdot V \cdot M'
    steps:
      - eq: 'n = 6{,}9 \cdot 10^{-5}\ \frac{\text{mol}}{\text{dm}^3} \cdot 0{,}50\ \text{dm}^3 = 3{,}45 \cdot 10^{-5}\ \text{mol}'
        op: 'Mnożymy przez masę molową $100\ \text{g/mol}$ i zamieniamy na miligramy'
      - eq: 'm = 3{,}45 \cdot 10^{-5}\ \text{mol} \cdot 100\ \frac{\text{g}}{\text{mol}} = 3{,}45 \cdot 10^{-3}\ \text{g} = 3{,}45\ \text{mg}'
    final: 'm = 3{,}45\ \text{mg}'
```

```reveal
title: 'Zadanie 3 – uwaga na rozcieńczenie przy mieszaniu!'
prompt: 'Zmieszano $200\ \text{cm}^3$ roztworu $\text{AgNO}_3$ o stężeniu $2{,}0 \cdot 10^{-5}\ \text{mol/dm}^3$ z $200\ \text{cm}^3$ roztworu $\text{KCl}$ o stężeniu $2{,}0 \cdot 10^{-5}\ \text{mol/dm}^3$ w $25\ ^\circ\text{C}$. Czy wytrąci się osad $\text{AgCl}$ ($K_s = 1{,}8 \cdot 10^{-10}$)?'
hint: 'Nie podstawiaj od razu $2{,}0 \cdot 10^{-5}$ – po zmieszaniu równych objętości stężenie obu soli spada dwukrotnie!'
idea: 'Oblicz stężenia po dwukrotnym rozcieńczeniu, wyznacz $Q_s$ i porównaj z $K_s$.'
steps:
  - eq: '[\text{Ag}^+]_0 = \frac{2{,}0 \cdot 10^{-5}}{2} = 1{,}0 \cdot 10^{-5}\ \frac{\text{mol}}{\text{dm}^3}, \qquad [\text{Cl}^-]_0 = 1{,}0 \cdot 10^{-5}\ \frac{\text{mol}}{\text{dm}^3}'
    op: 'Obliczamy iloczyn jonowy $Q_s$'
  - eq: 'Q_s = (1{,}0 \cdot 10^{-5}) \cdot (1{,}0 \cdot 10^{-5}) = 1{,}0 \cdot 10^{-10}'
    op: 'Porównujemy z wartością tablicową $K_s = 1{,}8 \cdot 10^{-10}$'
  - eq: 'Q_s = 1{,}0 \cdot 10^{-10} < K_s = 1{,}8 \cdot 10^{-10}'
final: 'Q_s < K_s \implies \text{osad AgCl NIE wytrąci się}'
result: 'Pominięcie rozcieńczenia w objętości sumarycznej dałoby błędny wynik $Q_s = 4{,}0 \cdot 10^{-10} > K_s$!'
```

```match
title: Połącz substancję trudno rozpuszczalną z wyrażeniem na Ks i barwą osadu
task: Dopasuj wzór osadu z lewej kolumny do właściwego opisu po prawej.
pairs:
  - left: '$\text{BaSO}_4$'
    right: '$K_s = S^2$, osad biały'
  - left: '$\text{PbI}_2$'
    right: '$K_s = 4S^3$, osad złocistożółty'
  - left: '$\text{Ag}_2\text{CrO}_4$'
    right: '$K_s = 4S^3$, osad ceglastoczerwony'
  - left: '$\text{Fe(OH)}_3$'
    right: '$K_s = 27S^4$, osad czerwonobrunatny'
  - left: '$\text{Cu(OH)}_2$'
    right: '$K_s = 4S^3$, osad niebieski'
```

## Sprawdź się

```quiz
title: Sprawdź się – strącanie osadów i iloczyn rozpuszczalności Ks
questions:
  - question: 'Jak brzmi poprawne wyrażenie na iloczyn rozpuszczalności $K_s$ dla fluorku wapnia $\text{CaF}_2$ wyrażone przez jego rozpuszczalność molową $S$ w czystej wodzie?'
    options:
      - text: '$K_s = [\text{Ca}^{2+}][\text{F}^-]^2 = 4S^3$'
        correct: true
      - text: '$K_s = [\text{Ca}^{2+}][\text{F}^-]^2 = 2S^3$'
        feedback: 'Pamiętaj, że stężenie jonów fluorkowych $[\text{F}^-] = 2S$ podnosimy w całości do kwadratu: $(2S)^2 = 4S^2$, a następnie mnożymy przez $S$.'
      - text: '$K_s = [\text{Ca}^{2+}][\text{F}^-] = S^2$'
        feedback: 'W dysocjacji $\text{CaF}_2 \rightleftharpoons \text{Ca}^{2+} + 2\text{F}^-$ współczynnik $2$ przy $\text{F}^-$ wchodzi jako wykładnik potęgi.'
      - text: '$K_s = \frac{[\text{Ca}^{2+}][\text{F}^-]^2}{[\text{CaF}_2]}$'
        feedback: 'Czystego ciała stałego $\text{CaF}_2\text{(s)}$ nie umieszczamy w mianowniku wyrażenia na $K_s$.'
    explanation: 'Z dysocjacji $\text{CaF}_2\text{(s)} \rightleftharpoons \text{Ca}^{2+} + 2\text{F}^-$ mamy $[\text{Ca}^{2+}] = S$ oraz $[\text{F}^-] = 2S$, więc $K_s = S \cdot (2S)^2 = 4S^3$.'

  - question: 'Do nasyconego roztworu siarczanu(VI) baru $\text{BaSO}_4$ w równowadze z osadem na dnie dodano w stałej temperaturze kilka kryształków dobrze rozpuszczalnego $\text{Na}_2\text{SO}_4$. Jak zmieniły się: wartość $K_s(\text{BaSO}_4)$ oraz stężenie jonów $[\text{Ba}^{2+}]$ w roztworze?'
    options:
      - text: '$K_s$ pozostało bez zmian, a $[\text{Ba}^{2+}]$ zmalało'
        correct: true
      - text: 'Zarówno $K_s$, jak i $[\text{Ba}^{2+}]$ zmalały'
        feedback: 'Wartość $K_s$ zależy wyłącznie od temperatury i rodzaju soli – dodatek wspólnego jonu jej nie zmienia.'
      - text: '$K_s$ wzrosło, a $[\text{Ba}^{2+}]$ pozostało bez zmian'
        feedback: 'W stałej temperaturze $K_s$ jest stałe, więc wzrost $[\text{SO}_4^{2-}]$ wymusza spadek $[\text{Ba}^{2+}]$.'
      - text: 'Ani $K_s$, ani $[\text{Ba}^{2+}]$ nie uległy zmianie'
        feedback: 'Zgodnie z efektem wspólnego jonu dodatek $\text{SO}_4^{2-}$ przesuwa równowagę $\text{BaSO}_4\text{(s)} \rightleftharpoons \text{Ba}^{2+} + \text{SO}_4^{2-}$ w lewo.'
    explanation: 'Efekt wspólnego jonu: wzrost $[\text{SO}_4^{2-}]$ powoduje wytrącenie dodatkowej porcji $\text{BaSO}_4$ i spadek $[\text{Ba}^{2+}]$, tak aby iloczyn $[\text{Ba}^{2+}][\text{SO}_4^{2-}] = K_s$ pozostał stały.'

  - question: 'Która para wodnych roztworów **nie spowoduje** wytrącenia osadu po zmieszaniu?'
    options:
      - text: '$\text{KCl}$ i $\text{NaNO}_3$'
        correct: true
      - text: '$\text{AgNO}_3$ i $\text{NaBr}$'
        feedback: 'Powstaje jasnożółty osad $\text{AgBr}\downarrow$.'
      - text: '$\text{Ba(NO}_3)_2$ i $\text{K}_2\text{SO}_4$'
        feedback: 'Powstaje biały osad $\text{BaSO}_4\downarrow$.'
      - text: '$\text{CuCl}_2$ i $\text{Na}_2\text{S}$'
        feedback: 'Powstaje czarny osad $\text{CuS}\downarrow$.'
    explanation: 'Zarówno $\text{KNO}_3$, jak i $\text{NaCl}$ są dobrze rozpuszczalne w wodzie (wszystkie sole $\text{Na}^+$, $\text{K}^+$ i $\text{NO}_3^-$ mają literę R w tabeli rozpuszczalności).'

  - question: 'W temperaturze $25\ ^\circ\text{C}$ mamy trzy sole typu $AB$: $\text{AgCl}$ ($K_s = 1{,}8 \cdot 10^{-10}$), $\text{AgBr}$ ($K_s = 5{,}4 \cdot 10^{-13}$) i $\text{AgI}$ ($K_s = 8{,}5 \cdot 10^{-17}$). W jakiej kolejności będą się wytrącać osady, gdy do roztworu zawierającego jednakowe stężenia jonów $\text{Cl}^-$, $\text{Br}^-$ i $\text{I}^-$ będziemy bardzo powoli wkraplać roztwór $\text{AgNO}_3$?'
    options:
      - text: 'Najpierw $\text{AgI}$, potem $\text{AgBr}$, na końcu $\text{AgCl}$'
        correct: true
      - text: 'Najpierw $\text{AgCl}$, potem $\text{AgBr}$, na końcu $\text{AgI}$'
        feedback: 'Im mniejsza wartość $K_s$ (dla tego samego typu $AB$), tym mniejsze stężenie $\text{Ag}^+$ wystarcza do przekroczenia $K_s$ i rozpoczęcia strącania.'
      - text: 'Wszystkie trzy osady wytrącą się jednocześnie'
        feedback: 'Iloczyny rozpuszczalności różnią się o kilka rzędów wielkości, co pozwala na strącanie frakcjonowane.'
      - text: 'Wytrąci się wyłącznie $\text{AgCl}$, ponieważ ma największe $K_s$'
        feedback: 'Największe $K_s$ oznacza właśnie największą rozpuszczalność – $\text{AgCl}$ wymaga najwyższego stężenia $\text{Ag}^+$.'
    explanation: 'Wszystkie trzy sole są typu $AB$, więc najmniejsze $K_s$ ($\text{AgI}$) oznacza najniższy próg stężenia $[\text{Ag}^+] = K_s / [\text{X}^-]$ potrzebny do wytrącenia osadu.'

  - question: 'Iloczyn rozpuszczalności wodorotlenku magnezu $\text{Mg(OH)}_2$ wynosi w pewnej temperaturze $K_s = 4{,}0 \cdot 10^{-12}$. Ile wynosi rozpuszczalność molowa $S$ tego związku w czystej wodzie?'
    options:
      - text: '$1{,}0 \cdot 10^{-4}\ \text{mol/dm}^3$'
        correct: true
      - text: '$2{,}0 \cdot 10^{-6}\ \text{mol/dm}^3$'
        feedback: 'To wynik błędnego zastosowania wzoru $S = \sqrt{K_s}$ dla soli typu $AB$ zamiast $K_s = 4S^3$ dla typu $AB_2$.'
      - text: '$4{,}0 \cdot 10^{-4}\ \text{mol/dm}^3$'
        feedback: 'Przed wyciągnięciem pierwiastka sześciennego musisz podzielić $K_s$ przez $4$: $S^3 = 1{,}0 \cdot 10^{-12}$.'
      - text: '$1{,}0 \cdot 10^{-12}\ \text{mol/dm}^3$'
        feedback: 'To wartość $S^3$, a nie $S$ – zapomniano wyciągnąć pierwiastek sześcienny!'
    explanation: '$\text{Mg(OH)}_2$ to elektrolit typu $AB_2$: $K_s = 4S^3 = 4{,}0 \cdot 10^{-12} \implies S^3 = 1{,}0 \cdot 10^{-12} \implies S = 1{,}0 \cdot 10^{-4}\ \text{mol/dm}^3$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie
text: |
  - W równaniach reakcji strącania zapisujemy trzy formy (**cząsteczkową, jonową pełną i jonową skróconą**), nigdy nie rozpisując na jony osadów ($\downarrow$), gazów ani słabych elektrolitów.
  - **Iloczyn rozpuszczalności $K_s = [\text{A}^{n+}]^m[\text{B}^{m-}]^n$** charakteryzuje nasycony roztwór elektrolitu trudno rozpuszczalnego w stałej temperaturze i wiąże się z rozpuszczalnością molową $S$ wzorami: **$K_s = S^2$** (typ $AB$), **$K_s = 4S^3$** (typy $AB_2$ i $A_2B$), **$K_s = 27S^4$** (typ $AB_3$).
  - Porównywanie rozpuszczalności wprost po wartościach $K_s$ jest poprawne **tylko dla soli tego samego typu stechiometrycznego**; dla różnych typów zawsze przeliczamy $S$.
  - Osad wytrąca się po zmieszaniu roztworów wtedy, gdy **$Q_s > K_s$** (stężenia obliczamy w objętości sumarycznej $V_1 + V_2$!), a obecność **wspólnego jonu** silnie obniża rozpuszczalność osadu bez zmiany wartości $K_s$.
```
