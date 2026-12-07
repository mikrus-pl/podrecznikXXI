---
title: "Fenole: budowa, kwasowość, reakcje z NaOH, Br₂ i FeCl₃ oraz ciągi przemian"
requirements: ["XIV.6", "XIV.7", "XIV.8", "XIV.9"]
minutes: 50
status: recenzja
goals:
  - wyjaśnisz, jak sprzężenie wolnej pary elektronowej tlenu z pierścieniem aromatycznym nadaje fenolowi słabe właściwości kwasowe i silnie aktywuje pierścień w pozycjach *orto* i *para*,
  - porównasz moc kwasową fenolu i kwasu węglowego oraz zapiszesz równania reakcji fenolu z $\text{Na}$, $\text{NaOH}$ oraz wypierania fenolu z fenolanu sodu przez $\text{CO}_2 + \text{H}_2\text{O}$,
  - zapiszesz równania bromowania fenolu wodą bromową (bez katalizatora, do 2,4,6-tribromofenolu) i nitrowania oraz zaprojektujesz odróżnienie etanolu, glicerolu i fenolu (z użyciem $\text{Cu(OH)}_2$, $\text{NaOH}$ i $\text{FeCl}_3$),
  - zaplanujesz wieloetapowe ciągi przemian prowadzące od węglowodorów (alkanów, alkenów, alkinów i benzenu) do alkoholi oraz fenolu.
keywords: [fenol, benzenol, hydroksybenzen, sprzężenie elektronowe, fenolan sodu, kwasowość fenolu, '2,4,6-tribromofenol', chlorek żelaza(III), odróżnianie alkoholi i fenoli, ciągi przemian, metoda kumenowa]
---

## Ta sama grupa –OH, ale zupełnie inna chemia!

Etanol ($\text{C}_2\text{H}_5\text{OH}$) i fenol ($\text{C}_6\text{H}_5\text{OH}$) zawierają tę samą grupę hydroksylową. A jednak etanol jest w wodzie obojętny, nie reaguje z $\text{NaOH}$ ani z wodą bromową, natomiast fenol – dawniej nazywany wręcz **kwasem karbolowym** – roztwarza się w roztworze $\text{NaOH}$, natychmiast odbarwia wodę bromową z wytrąceniem gęstego białego osadu (mimo że sam benzen nie reaguje z wodą bromową!), a z roztworem $\text{FeCl}_3$ przybiera głęboko fioletową barwę. Co takiego robi pierścień aromatyczny połączony bezpośrednio z atomem tlenu?

```recap
title: Zanim zaczniesz – odśwież grupy funkcyjne, zasady i skalę pH
prompt: Zrozumienie kwasowości fenolu i reakcji wypierania słabszego kwasu z soli opiera się na podstawach teorii kwasów i zasad oraz rozróżnianiu grup funkcyjnych.
tabs:
  - label: Grupy funkcyjne
    text: 'O właściwościach związku decyduje nie tylko sama grupa funkcyjna, lecz także otoczenie, z którym jest bezpośrednio połączona (węgiel $sp^3$ w alkoholach kontra pierścień aromatyczny w fenolach).'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/grupy-funkcyjne-i-klasy-zwiazkow
    linkLabel: Wróć do klasyfikacji grup funkcyjnych
  - label: Wodorotlenki i zasady
    text: 'Zasady (np. $\text{NaOH}$) reagują z kwasami (nawet bardzo słabymi, jak fenol), tworząc rozpuszczalne w wodzie sole.'
    link: /lekcja/pp2025-sp-8-chemia/wodorotlenki-i-zasady
    linkLabel: Odśwież właściwości zasad
  - label: Skala pH i wskaźniki
    text: 'Bardzo słabe kwasy (o $K_a \approx 10^{-10}$) dają odczyn tylko słabo kwasowy (np. roztwór fenolu o stężeniu $0{,}10\ \text{mol/dm}^3$ ma $\text{pH} \approx 5{,}5$) – nie zmieniają barwy oranżu metylowego, a papierek uniwersalny barwią najwyżej na pomarańczowo.'
    link: /lekcja/pp2025-sp-8-chemia/laboratorium-skala-ph-i-wskazniki
    linkLabel: Przypomnij sobie wskaźniki kwasowo-zasadowe
```

## Budowa fenolu i skutki sprzężenia elektronowego

**Fenole** to związki organiczne, w których jedna lub więcej grup hydroksylowych ($-\text{OH}$) jest przyłączonych **bezpośrednio do atomu węgla pierścienia aromatycznego** (o hybrydyzacji $sp^2$). Najprostszym przedstawicielem jest **fenol** (nazwy systematyczne: **benzenol**, **hydroksybenzen**, wzór $\text{C}_6\text{H}_5\text{OH}$). Do ważnych pochodnych należą m.in. **krezole** (metylofenole: 2-, 3- i 4-metylofenol) oraz fenole dwuhydroksylowe (pirokatechina, rezorcyna, hydrochinon).

Kluczem do wszystkich właściwości fenolu jest **sprzężenie wolnej pary elektronowej atomu tlenu ze zdelokalizowanym sekstetem elektronów $\pi$ pierścienia benzenowego** (efekt mezomeryczny $+M$ grupy $-\text{OH}$). Wywołuje ono dwa potężne, równoczesne skutki:

1. **Skutek w grupie $-\text{OH}$ (właściwości kwasowe):** przesunięcie gęstości elektronowej z atomu tlenu w stronę pierścienia zwiększa cząstkowy ładunek dodatni na tlenie, co silniej polaryzuje i **osłabia wiązanie $\text{O}-\text{H}$** (ułatwiając oderwanie protonu $\text{H}^+$). Ponadto powstały **anion fenolanowy ($\text{C}_6\text{H}_5\text{O}^-$)** jest silnie stabilizowany przez rozproszenie ładunku ujemnego na pierścień aromatyczny! Dlatego fenol jest około **milion razy mocniejszym kwasem niż etanol** ($K_a(\text{fenol}) \approx 1{,}0 \cdot 10^{-10}$ wobec $K_a(\text{etanol}) \approx 10^{-16}$).
2. **Skutek w pierścieniu (bardzo silna aktywacja *orto/para*):** napływ gęstości elektronowej z tlenu wzbogaca pierścień w elektrony – szczególnie w pozycjach **2, 4 i 6 (*orto* i *para*)**. Dzięki temu fenol ulega substytucji elektrofilowej ($S_E$) nieporównanie łatwiej niż benzen – nawet bez katalizatora!

### Właściwości fizyczne i zasady BHP

Czysty fenol jest w temperaturze pokojowej **bezbarwnym, krystalicznym ciałem stałym** o niskiej temperaturze topnienia ($T_t \approx 41\ ^\circ\text{C}$, $T_w \approx 182\ ^\circ\text{C}$) i charakterystycznym, ostrym, „szpitalnym” zapachu. Na powietrzu i świetle powoli utlenia się, przybierając **barwę różową** (aż do brunatnej). W zimnej wodzie rozpuszcza się słabo (tworzy mętną emulsję), ale powyżej $66\ ^\circ\text{C}$ miesza się z wodą w każdym stosunku.

```callout
kind: uwaga
title: 'BHP: fenol jest silnie toksyczny i parzący!'
text: 'Fenol łatwo wchłania się przez skórę, wywołuje ciężkie, bolesne oparzenia chemiczne (białe plamy zdenaturowanego białka) i działa silnie toksycznie na układ nerwowy oraz nerki. Wszystkie doświadczenia z fenolem prowadzi się w okularach ochronnych, rękawicach i pod wyciągiem!'
```

## Słaba kwasowość fenolu i porównanie z kwasem węglowym (XIV.7)

W wodzie fenol ulega bardzo słabej dysocjacji elektrolitycznej:

$$
\text{C}_6\text{H}_5\text{OH} + \text{H}_2\text{O} \rightleftharpoons \text{C}_6\text{H}_5\text{O}^- + \text{H}_3\text{O}^+ \qquad (K_a \approx 1{,}0 \cdot 10^{-10})
$$

Z powodu bardzo niskiej wartości $K_a$ (znacznie niższej niż dla kwasów karboksylowych czy kwasu węglowego) zachowanie kwasowo-zasadowe fenolu tworzy wyraźną hierarchię mocy kwasów:

$$
\underbrace{\text{HCl}, \ \text{H}_2\text{SO}_4}_{\text{mocne}} \ > \ \underbrace{\text{CH}_3\text{COOH}}_{K_a = 1{,}8 \cdot 10^{-5}} \ > \ \underbrace{\text{H}_2\text{CO}_3 \ (\text{CO}_2 + \text{H}_2\text{O})}_{K_{a1} = 4{,}5 \cdot 10^{-7}} \ > \ \underbrace{\text{C}_6\text{H}_5\text{OH}}_{K_a = 1{,}0 \cdot 10^{-10}} \ > \ \underbrace{\text{H}_2\text{O}}_{K_a \approx 10^{-14}} \ > \ \underbrace{\text{C}_2\text{H}_5\text{OH}}_{K_a \approx 10^{-16}}
$$

Z tego szeregu wynikają bezpośrednio **cztery obowiązkowe reakcje i obserwacje maturalne**:

1. **Reakcja z metalicznym sodem** (stopiony fenol lub jego roztwór):

$$
2\,\text{C}_6\text{H}_5\text{OH} + 2\,\text{Na} \longrightarrow 2\,\text{C}_6\text{H}_5\text{ONa} + \text{H}_2\uparrow
$$

2. **Reakcja z mocną zasadą ($\text{NaOH}$ / $\text{KOH}$) – odróżnienie od alkoholi!**
   Gdy do mętnej zawiesiny (emulsji) fenolu w zimnej wodzie dodamy roztwór $\text{NaOH}$, **zawiesina natychmiast się klaruje**, ponieważ powstaje dobrze rozpuszczalna w wodzie sól – **fenolan sodu** (etanol z $\text{NaOH}$ nie reaguje!):

$$
\text{C}_6\text{H}_5\text{OH} + \text{NaOH} \longrightarrow \text{C}_6\text{H}_5\text{ONa} + \text{H}_2\text{O} \qquad (\text{jonowo: } \text{C}_6\text{H}_5\text{OH} + \text{OH}^- \longrightarrow \text{C}_6\text{H}_5\text{O}^- + \text{H}_2\text{O})
$$

3. **Brak reakcji z $\text{NaHCO}_3$** (i brak wydzielania $\text{CO}_2$ z węglanów – odróżnienie od kwasów karboksylowych!):
   Ponieważ fenol jest słabszym kwasem niż kwas węglowy, **nie potrafi wyprzeć $\text{CO}_2$ z wodorowęglanu sodu ($\text{NaHCO}_3$)** (w przeciwieństwie np. do kwasu octowego czy benzoesowego!).

4. **Doświadczenie porównujące moc fenolu i kwasu węglowego – przepuszczanie $\text{CO}_2$ przez roztwór fenolanu sodu!**
   Mocniejszy kwas ($\text{CO}_2 + \text{H}_2\text{O}$) wypiera słabszy kwas (fenol) z jego soli! Gdy przez **klarowny** wodny roztwór fenolanu sodu przepuszczamy gazowy $\text{CO}_2$, roztwór **mętnieje** wskutek wytrącania się słabo rozpuszczalnego w zimnej wodzie fenolu:

$$
\text{C}_6\text{H}_5\text{ONa} + \text{CO}_2 + \text{H}_2\text{O} \longrightarrow \text{C}_6\text{H}_5\text{OH}\downarrow + \text{NaHCO}_3
$$

   W zapisie jonowym skróconym:

$$
\text{C}_6\text{H}_5\text{O}^- + \text{CO}_2 + \text{H}_2\text{O} \longrightarrow \text{C}_6\text{H}_5\text{OH}\downarrow + \text{HCO}_3^-
$$

*(Pamiętaj też, że wodny roztwór fenolanu sodu $\text{C}_6\text{H}_5\text{ONa}$ ma odczyn **zasadowy** wskutek hydrolizy anionu fenolanowego: $\text{C}_6\text{H}_5\text{O}^- + \text{H}_2\text{O} \rightleftharpoons \text{C}_6\text{H}_5\text{OH} + \text{OH}^-$.)*

## Silna aktywacja pierścienia i próba z FeCl₃

Grupa $-\text{OH}$ jest jednym z najsilniej aktywujących podstawników I rodzaju (kierujących w *orto* i *para*). Skutki tej aktywacji widać gołym okiem w probówce:

```scene
model: chemia/benzen-kierowanie-i-toluen
title: Gdzie grupa –OH wzbogaca pierścień
caption: 'Pierścień fenolu z grupą –OH przy C1. Niebieskie δ− – pozycje, w których przybywa gęstości elektronowej. Przełącznik pokazuje, dokąd trafia elektrofil E⁺ (np. brom). Kółka gęstości są jakościowe.'
height: 480
markers: false
params: { widok: kierowanie, podstawnik: OH, atak: false }
controls:
  - id: podstawnik
    label: Podstawnik przy C1
    type: choice
    options: [{ value: OH, label: '–OH (fenol)' }, { value: CH3, label: '–CH₃ (toluen)' }, { value: NO2, label: '–NO₂' }]
  - { id: atak, label: Pokaż atak E⁺, type: toggle, value: false }
steps:
  - title: Wolna para tlenu w pierścieniu
    text: 'Wolna para elektronowa atomu tlenu sprzęga się z sekstetem $\pi$ pierścienia. Najwięcej gęstości elektronowej przybywa w pozycjach 2, 4 i 6.'
    state: { podstawnik: OH, atak: false }
    focus: pozycje
  - title: Trzy pozycje naraz
    text: 'Elektrofil trafia w pozycje *orto* i *para*. Pierścień jest tak aktywny, że brom z wody bromowej podstawia wszystkie trzy pozycje bez katalizatora – powstaje 2,4,6-tribromofenol.'
    state: { podstawnik: OH, atak: true }
    focus: atak
  - title: Twoja kolej
    text: 'Porównaj fenol z toluenem i z nitrobenzenem. Który z nich reaguje z bromem wolniej niż benzen i dlaczego?'
    state: { podstawnik: CH3, atak: true }
parts:
  - id: podstawnik
    name: Grupa –OH
    text: 'Podstawnik I rodzaju: wolna para tlenu wchodzi do układu $\pi$ pierścienia (efekt $+M$).'
  - id: pozycje
    name: Pozycje 2, 4 i 6
    text: 'Najbogatsze w elektrony – tu wchodzą atomy bromu i grupy nitrowe.'
  - id: atak
    name: Atak elektrofila
    text: 'W fenolu nawet słaby elektrofil (brom z wody bromowej) reaguje bez katalizatora.'
```


### 1. Bromowanie wodą bromową – BEZ katalizatora!

W przeciwieństwie do benzenu (który wymaga ciekłego $\text{Br}_2$ i katalizatora $\text{FeBr}_3$), wodny roztwór fenolu reaguje **natychmiast w temperaturze pokojowej ze zwykłą wodą bromową**, przy czym podstawieniu ulegają od razu wszystkie trzy pozycje aktywowane (*2*, *4* i *6*). Brunatna woda bromowa **odbarwia się**, a z roztworu wytrąca się obfity, **biały osad 2,4,6-tribromofenolu**:

$$
\text{C}_6\text{H}_5\text{OH} + 3\,\text{Br}_2 \longrightarrow \text{C}_6\text{H}_2\text{Br}_3\text{OH}\downarrow + 3\,\text{HBr}
$$

```callout
kind: zapamietaj
title: 'Pułapka maturalna: odbarwienie wody bromowej przez fenol to SUBSTYTUCJA, nie addycja!'
text: 'Choć fenol odbarwia wodę bromową natychmiast w temperaturze pokojowej (jak alken), typ i mechanizm reakcji są zupełnie inne: w fenolu zachodzi **substytucja elektrofilowa ($S_E$)** z wydzieleniem $\text{HBr}$ (roztwór silnie się zakwasza!) i strąceniem **białego osadu 2,4,6-tribromofenolu**, natomiast pierścień aromatyczny zostaje zachowany.'
```

### 2. Nitrowanie fenolu

Fenol reaguje już z **rozcieńczonym $\text{HNO}_3$** w temperaturze pokojowej (bez udziału stężonego $\text{H}_2\text{SO}_4$!), dając mieszaninę **2-nitrofenolu** (*o*-nitrofenolu) i **4-nitrofenolu** (*p*-nitrofenolu):

$$
\text{C}_6\text{H}_5\text{OH} + \text{HNO}_3\ (\text{rozcieńcz.}) \longrightarrow o\text{- i } p\text{-O}_2\text{N}-\text{C}_6\text{H}_4-\text{OH} + \text{H}_2\text{O}
$$

*(Zastosowanie stężonego $\text{HNO}_3$ lub mieszaniny nitrującej prowadzi do podstawienia wszystkich trzech pozycji *o, o, p* i powstania żółtego, wybuchowego **2,4,6-trinitrofenolu**, czyli kwasu pikrynowego.)*

### 3. Reakcja barwna z roztworem FeCl₃ (obowiązkowe doświadczenie nr 28)

Dodanie kilku kropel żółtego wodnego roztworu **chlorku żelaza(III), $\text{FeCl}_3$**, do wodnego roztworu fenolu wywołuje natychmiastowe pojawienie się **intensywnie fioletowego zabarwienia** (tworzy się rozpuszczalny związek kompleksowy żelaza(III) z anionami fenolanowymi). Żaden alkohol (ani monohydroksylowy, ani polihydroksylowy) nie daje takiego zabarwienia!

## Jak w laboratorium odróżnić etanol, glicerol i fenol?

Rozróżnienie tych trzech hydroksypochodnych to klasyka zadań doświadczalnych na maturze rozszerzonej. Przejdź poniższy schemat krok po kroku!

```scene
model: chemia/utlenianie-alkoholi-i-fenol
title: Etanol, glicerol i fenol w pięciu próbach
caption: 'Wybierz odczynnik i kliknij przycisk w scenie. Do prób z NaOH fenol jest mętną emulsją w zimnej wodzie, do pozostałych – klarownym roztworem. Kliknij probówkę, żeby zobaczyć równanie albo wyjaśnienie.'
height: 520
markers: false
params: { zestaw: hydroksy, odczynnik: fecl3, dodano: false, probowka: 0 }
controls:
  - id: odczynnik
    label: Odczynnik
    type: choice
    options: [{ value: fecl3, label: 'FeCl₃' }, { value: cuoh2, label: 'Cu(OH)₂' }, { value: naoh, label: NaOH }, { value: bromowa, label: woda bromowa }, { value: nahco3, label: 'NaHCO₃' }]
  - id: probowka
    label: Szczegóły
    type: choice
    value: 0
    options: [{ value: 1, label: etanol }, { value: 2, label: glicerol }, { value: 3, label: fenol }]
steps:
  - title: Chlorek żelaza(III)
    text: 'Do trzech probówek dodajemy żółty roztwór $\text{FeCl}_3$. Tylko z fenolem pojawia się fioletowe zabarwienie – to próba na fenole.'
    state: { odczynnik: fecl3, dodano: true, probowka: 3 }
    focus: obserwacje
  - title: Świeży wodorotlenek miedzi(II)
    text: 'Z glicerolem niebieski osad roztwarza się w szafirowy roztwór (sąsiednie grupy $-\text{OH}$). Etanol i fenol nie zmieniają osadu.'
    state: { odczynnik: cuoh2, dodano: true, probowka: 2 }
    focus: obserwacje
  - title: Zasada sodowa
    text: 'Mętna emulsja fenolu klaruje się: fenol jako słaby kwas tworzy z $\text{NaOH}$ rozpuszczalny fenolan sodu. Alkohole z $\text{NaOH}$ nie reagują.'
    state: { odczynnik: naoh, dodano: true, probowka: 3 }
    focus: opis
  - title: Woda bromowa
    text: 'Fenol odbarwia wodę bromową i wytrąca biały osad 2,4,6-tribromofenolu – substytucja w aktywnym pierścieniu, bez katalizatora.'
    state: { odczynnik: bromowa, dodano: true, probowka: 3 }
    focus: opis
  - title: Wodorowęglan sodu
    text: 'Żadna probówka nie wydziela $\text{CO}_2$. Fenol jest słabszym kwasem niż kwas węglowy, więc nie wypiera go z $\text{NaHCO}_3$.'
    state: { odczynnik: nahco3, dodano: true, probowka: 3 }
  - title: Twoja kolej
    text: 'Masz tylko dwa odczynniki. Wybierz takie, które razem odróżnią wszystkie trzy substancje, i sprawdź je w scenie.'
    state: { odczynnik: fecl3, dodano: false, probowka: 0 }
parts:
  - id: probowki
    name: Probówki
    text: 'Etanol, glicerol i fenol – wodne roztwory (fenol do próby z NaOH jako emulsja).'
  - id: obserwacje
    name: Obserwacje
    text: 'Barwa, osad, klarowanie się albo brak zmian – po dodaniu odczynnika.'
  - id: opis
    name: Równanie i wyjaśnienie
    text: 'Dla klikniętej probówki: typ przemiany i równanie albo powód braku reakcji.'
```

```steps
title: 'Algorytm identyfikacji trzech probówek: etanol, glicerol i fenol'
steps:
  - icon: '1'
    title: 'Stan skupienia i rozpuszczalność w zimnej wodzie (wstępna wskazówka)'
    text: 'Czysty fenol jest krystalicznym ciałem stałym (w zimnej wodzie tworzy mętną emulsję), glicerol – gęstą, lepką cieczą, a etanol – lotną cieczą. Jeśli jednak w zadaniu otrzymasz gotowe **bezbarwne wodne roztwory** wszystkich trzech substancji, musisz użyć reakcji chemicznych!'
  - icon: '2'
    title: 'Próba 1: wodny roztwór FeCl₃ (wykrycie fenolu)'
    text: 'Do próbek ze wszystkich trzech probówek dodajemy po kilka kropel żółtego roztworu $\text{FeCl}_3$. W probówce z **fenolem** roztwór natychmiast przybiera **intensywnie fioletową barwę**. W probówkach z etanolem i glicerolem brak zmian (pozostaje żółty odcień odczynnika). *(Alternatywa dla wykrycia fenolu: dodanie wody bromowej daje biały osad 2,4,6-tribromofenolu, albo dodanie $\text{NaOH}$ klaruje mętną zawiesinę fenolu.)*'
  - icon: '3'
    title: 'Próba 2: świeżo strącony Cu(OH)₂ na zimno (odróżnienie glicerolu od etanolu)'
    text: 'Do dwóch pozostałych roztworów (etanol i glicerol) dodajemy świeżo strącony niebieski galaretowaty osad $\text{Cu(OH)}_2$ (otrzymany z $\text{CuSO}_4 + 2\,\text{NaOH}$) i wstrząsamy w temperaturze pokojowej.'
  - icon: '4'
    title: 'Odczyt wyniku i jednoznaczna identyfikacja'
    text: 'W probówce z **glicerolem** niebieski osad roztwarza się i powstaje klarowny, **szafirowy roztwór** kompleksu chelatowego. W probówce z **etanolem** niebieski osad pozostaje bez zmian. Wszystkie trzy substancje zostały jednoznacznie zidentyfikowane!'
done: Potrafię zaprojektować pełne odróżnienie etanolu, glicerolu i fenolu!
```

## Otrzymywanie fenolu i wieloetapowe ciągi przemian (XIV.8 i XIV.9)

W przemyśle większość światowej produkcji fenolu pochodzi ze smoły węglowej oraz z **metody kumenowej** (utlenianie izopropylobenzenu – kumenu – tlenem z powietrza i rozkład wodoronadtlenku kumenu wobec kwasu do **fenolu i propanonu/acetonu** jednocześnie!).

W szkolnych ciągach syntez (wymaganie **XIV.8**) fenol otrzymujemy z benzenu w **trzech etapach** przez chlorobenzen (hydroliza zasadowa w ostrych warunkach: wysoka temperatura ok. $300\text{–}350\ ^\circ\text{C}$ i wysokie ciśnienie, ponieważ wiązanie $\text{C}_{sp^2}-\text{Cl}$ w pierścieniu jest znacznie trudniejsze do rozerwania niż w chloroalkanach!):

1. $\text{C}_6\text{H}_6 + \text{Cl}_2 \xrightarrow{\text{FeCl}_3} \text{C}_6\text{H}_5\text{Cl} + \text{HCl}$
2. $\text{C}_6\text{H}_5\text{Cl} + 2\,\text{NaOH} \xrightarrow{T,\ p} \text{C}_6\text{H}_5\text{ONa} + \text{NaCl} + \text{H}_2\text{O}$ *(uwaga na współczynnik $2$ przed $\text{NaOH}$: fenol natychmiast zobojętnia się nadmiarem zasady do fenolanu sodu!)*
3. $\text{C}_6\text{H}_5\text{ONa} + \text{CO}_2 + \text{H}_2\text{O} \longrightarrow \text{C}_6\text{H}_5\text{OH}\downarrow + \text{NaHCO}_3$ *(lub zakwaszenie $\text{HCl}$: $\text{C}_6\text{H}_5\text{ONa} + \text{HCl} \to \text{C}_6\text{H}_5\text{OH} + \text{NaCl}$).*

Zastosowania fenolu: produkcja żywic fenolowo-formaldehydowych (bakelit, kleje, laminaty), tworzyw sztucznych (poliwęglany, żywice epoksydowe przez bisfenol A), leków (kwas acetylosalicylowy – aspiryna!), barwników i środków ochrony roślin.

```derivation
title: 'Przykład 1 – Wieloetapowy ciąg przemian: od karbidu aż po 2,4,6-tribromofenol'
intro: 'Zapisz równania kolejnych pięciu reakcji pozwalających otrzymać **2,4,6-tribromofenol** wychodząc z węgliku wapnia (karbidu, $\text{CaC}_2$) oraz dowolnych odczynników nieorganicznych.'
steps:
  - label: Etap 1 – Otrzymanie etynu z karbidu
    eq: '\text{CaC}_2 + 2\,\text{H}_2\text{O} \longrightarrow \text{HC}\equiv\text{CH}\uparrow + \text{Ca(OH)}_2'
    op: 'Przeprowadzamy trimeryzację etynu do benzenu'
  - label: Etap 2 – Trimeryzacja etynu
    eq: '3\,\text{HC}\equiv\text{CH} \xrightarrow{T,\ \text{kat. (węgiel aktywny)}} \text{C}_6\text{H}_6'
    op: 'Chlorujemy pierścień benzenowy (substytucja elektrofilowa SE)'
  - label: Etap 3 – Otrzymanie chlorobenzenu
    eq: '\text{C}_6\text{H}_6 + \text{Cl}_2 \xrightarrow{\text{FeCl}_3} \text{C}_6\text{H}_5\text{Cl} + \text{HCl}'
    op: 'Poddajemy chlorobenzen hydrolizie zasadowej w wysokiej temperaturze i pod wysokim ciśnieniem'
    why: 'W środowisku silnie zasadowym powstający fenol od razu tworzy sól – fenolan sodu – dlatego w bilansie występują $2\ \text{mole}\ \text{NaOH}$ na $1\ \text{mol}\ \text{C}_6\text{H}_5\text{Cl}$.'
  - label: Etap 4 – Hydroliza zasadowa i wydzielenie fenolu
    eq: '\text{C}_6\text{H}_5\text{Cl} + 2\,\text{NaOH} \xrightarrow{T,\ p} \text{C}_6\text{H}_5\text{ONa} + \text{NaCl} + \text{H}_2\text{O}, \qquad \text{C}_6\text{H}_5\text{ONa} + \text{HCl} \longrightarrow \text{C}_6\text{H}_5\text{OH} + \text{NaCl}'
    op: 'Działamy na wodny roztwór fenolu wodą bromową (bez katalizatora!)'
  - label: Etap 5 – Bromowanie fenolu do białego osadu
    eq: '\text{C}_6\text{H}_5\text{OH} + 3\,\text{Br}_2 \longrightarrow \text{C}_6\text{H}_2\text{Br}_3\text{OH}\downarrow + 3\,\text{HBr}'
final: '\text{CaC}_2 \to \text{C}_2\text{H}_2 \to \text{C}_6\text{H}_6 \to \text{C}_6\text{H}_5\text{Cl} \to \text{C}_6\text{H}_5\text{ONa} \to \text{C}_6\text{H}_5\text{OH} \to \text{2,4,6-tribromofenol}'
```

```derivation
title: Przykład 2 – pH wodnego roztworu fenolu i masa NaOH potrzebna do jego zobojętnienia
intro: 'a) Oblicz przybliżoną wartość $\text{pH}$ wodnego roztworu fenolu o stężeniu $c = 0{,}10\ \text{mol/dm}^3$ ($K_a = 1{,}0 \cdot 10^{-10}$ w $25\ ^\circ\text{C}$). b) Oblicz masę $\text{NaOH}$ ($M = 40{,}0\ \text{g/mol}$) potrzebną do całkowitego zobojętnienia $18{,}8\ \text{g}$ fenolu ($M = 94{,}0\ \text{g/mol}$).'
parts:
  - label: 'a) Obliczenie pH roztworu fenolu'
    task: 'c = 0{,}10\ \text{mol/dm}^3,\ K_a = 1{,}0 \cdot 10^{-10} \implies \text{pH}'
    idea: 'Ponieważ stosunek $\frac{c}{K_a} = 10^9 \gg 400$, zastosuj uproszczone prawo rozcieńczeń Ostwalda: $[\text{H}_3\text{O}^+] = \sqrt{K_a \cdot c}$.'
    steps:
      - eq: '\frac{c}{K_a} = \frac{0{,}10}{1{,}0 \cdot 10^{-10}} = 10^9 \gg 400'
        op: 'Obliczamy stężenie jonów oksoniowych $[\text{H}_3\text{O}^+]$'
      - eq: '[\text{H}_3\text{O}^+] = \sqrt{K_a \cdot c} = \sqrt{1{,}0 \cdot 10^{-10} \cdot 0{,}10} = \sqrt{10^{-11}} \approx 3{,}16 \cdot 10^{-6}\ \text{mol/dm}^3'
        op: 'Obliczamy wartość $\text{pH} = -\log[\text{H}_3\text{O}^+]$'
      - eq: '\text{pH} = -\log(10^{-5{,}5}) = 5{,}5'
    final: '\text{pH} = 5{,}5'
  - label: 'b) Stechiometria zobojętniania fenolu roztworem NaOH'
    task: 'm(\text{C}_6\text{H}_5\text{OH}) = 18{,}8\ \text{g} \implies m(\text{NaOH})'
    idea: 'Fenol jest kwasem jednoprotonowym, więc reaguje z $\text{NaOH}$ w stosunku molowym $1:1$.'
    steps:
      - eq: 'n(\text{C}_6\text{H}_5\text{OH}) = \frac{18{,}8\ \text{g}}{94{,}0\ \text{g/mol}} = 0{,}20\ \text{mol}'
        op: 'Z równania $\text{C}_6\text{H}_5\text{OH} + \text{NaOH} \to \text{C}_6\text{H}_5\text{ONa} + \text{H}_2\text{O}$ odczytujemy liczbę moli i masę $\text{NaOH}$'
      - eq: 'm(\text{NaOH}) = 0{,}20\ \text{mol} \cdot 40{,}0\ \text{g/mol} = 8{,}0\ \text{g}'
    final: 'm(\text{NaOH}) = 8{,}0\ \text{g}'
```

## Zadania maturalne i ćwiczenia utrwalające

```match
title: Połącz reakcję fenolu lub fenolanu sodu z właściwą obserwacją
pairs:
  - { left: 'Fenol (wodny) + $\text{FeCl}_3\ (\text{aq})$', right: 'Pojawia się intensywnie **fioletowe** zabarwienie roztworu' }
  - { left: 'Fenol (wodny) + woda bromowa ($\text{Br}_2\ \text{aq}$)', right: 'Odbarwienie wody bromowej i wytrącenie **białego osadu** 2,4,6-tribromofenolu' }
  - { left: 'Zawiesina fenolu w wodzie + $\text{NaOH}\ (\text{aq})$', right: '**Sklarowanie** roztworu (powstaje rozpuszczalny fenolan sodu)' }
  - { left: 'Klarowny roztwór $\text{C}_6\text{H}_5\text{ONa}$ + gazowy $\text{CO}_2$', right: '**Zmętnienie** roztworu (wytrącenie słabo rozpuszczalnego fenolu)' }
  - { left: 'Fenol + wodny roztwór $\text{NaHCO}_3$', right: '**Brak reakcji** (brak pęcherzyków $\text{CO}_2$ – fenol jest słabszy od kwasu węglowego)' }
```

```reveal
title: 'Ćwiczenie 1 – Izomery C₇H₈O: fenol (krezol) kontra alkohol benzylowy'
prompt: 'Związki o wzorze sumarycznym $\text{C}_7\text{H}_8\text{O}$ to m.in. **4-metylofenol** (*p*-krezol) oraz **fenylometanol** (alkohol benzylowy, $\text{C}_6\text{H}_5-\text{CH}_2-\text{OH}$). a) Wyjaśnij, dlaczego tylko jeden z nich reaguje z wodnym roztworem $\text{NaOH}$ i barwi roztwór $\text{FeCl}_3$ na fioletowo. b) Zapisz równanie reakcji bromowania 4-metylofenolu nadmiarem wody bromowej (uwaga na zajętą pozycję *para*!).'
hint: 'W 4-metylofenolu pozycja `4` (*para*) jest już zajęta przez grupę $-\text{CH}_3$, więc ile wolnych pozycji *orto/para* względem $-\text{OH}$ pozostało w pierścieniu?'
parts:
  - label: 'a) Porównanie budowy i reakcji z NaOH oraz FeCl₃'
    task: 'p\text{-CH}_3\text{C}_6\text{H}_4\text{OH}\ \text{vs}\ \text{C}_6\text{H}_5\text{CH}_2\text{OH}'
    idea: 'Tylko w 4-metylofenolu grupa $-\text{OH}$ łączy się bezpośrednio z pierścieniem aromatycznym (jest fenolem); w alkoholu benzylowym grupa $-\text{OH}$ siedzi przy węglu $sp^3$ ($-\text{CH}_2-$), więc jest on alkoholem I-rzędowym.'
    steps:
      - eq: 'p\text{-CH}_3-\text{C}_6\text{H}_4-\text{OH} + \text{NaOH} \longrightarrow p\text{-CH}_3-\text{C}_6\text{H}_4-\text{ONa} + \text{H}_2\text{O}'
        op: 'Alkohol benzylowy nie reaguje z $\text{NaOH}$ ani nie daje barwy z $\text{FeCl}_3$'
    final: '\text{Z NaOH i FeCl}_3\text{ reaguje wyłącznie 4-metylofenol}'
  - label: 'b) Bromowanie 4-metylofenolu wodą bromową'
    task: 'p\text{-CH}_3\text{C}_6\text{H}_4\text{OH} + \text{Br}_2 \longrightarrow \text{?}'
    idea: 'Ponieważ pozycja 4 (*para*) jest zablokowana przez grupę $-\text{CH}_3$, brom podstawia się wyłącznie w dwie wolne pozycje *orto* (2 i 6) względem silnie aktywującej grupy $-\text{OH}$!'
    steps:
      - eq: '\text{4-metylofenol} + 2\,\text{Br}_2 \longrightarrow \text{2,6-dibromo-4-metylofenol} + 2\,\text{HBr}'
    final: '\text{Produkt: 2,6-dibromo-4-metylofenol (stosunek molowy 1 : 2 z Br}_2\text{)}'
```

```reveal
title: Ćwiczenie 2 – Ciąg przemian od alkanu do alkoholu II-rzędowego (XIV.8)
prompt: 'Zaprojektuj czterostopniowy ciąg przemian (zapisując równania reakcji i warunki nad strzałkami), który pozwala przekształcić **butan** w **butan-2-ol**, a następnie w **but-2-en** jako produkt główny i na koniec w **2,3-dibromobutan**.'
hint: 'Etap 1: bromowanie butanu ($h\nu$) daje 2-bromobutan; Etap 2: wodny (nie alkoholowy!) roztwór $\text{NaOH}$ daje butan-2-ol; Etap 3: dehydratacja (reguła Zajcewa!) daje but-2-en; Etap 4: addycja $\text{Br}_2$.'
steps:
  - eq: '\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{CH}_3 + \text{Br}_2 \xrightarrow{h\nu} \text{CH}_3-\text{CHBr}-\text{CH}_2-\text{CH}_3 + \text{HBr}'
    op: 'Przeprowadzamy hydrolizę zasadową 2-bromobutanu wodnym roztworem NaOH (SN)'
    why: 'Wodny roztwór zasady ($\text{NaOH}/\text{H}_2\text{O}$) wymusza substytucję do alkoholu, podczas gdy alkoholowy roztwór $\text{KOH}$ prowadziłby od razu do eliminacji.'
  - eq: '\text{CH}_3-\text{CHBr}-\text{CH}_2-\text{CH}_3 + \text{NaOH} \xrightarrow{\text{H}_2\text{O},\ T} \text{CH}_3-\text{CH}(\text{OH})-\text{CH}_2-\text{CH}_3 + \text{NaBr}'
    op: 'Przeprowadzamy dehydratację butan-2-olu zgodnie z regułą Zajcewa'
  - eq: '\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_2-\text{CH}_3 \xrightarrow{\text{Al}_2\text{O}_3,\ T\ (\text{lub stęż. H}_2\text{SO}_4,\ T)} \text{CH}_3-\text{CH}=\text{CH}-\text{CH}_3 + \text{H}_2\text{O}'
    op: 'Przyłączamy brom (addycja elektrofilowa AE) do wiązania podwójnego but-2-enu'
  - eq: '\text{CH}_3-\text{CH}=\text{CH}-\text{CH}_3 + \text{Br}_2 \longrightarrow \text{CH}_3-\text{CHBr}-\text{CHBr}-\text{CH}_3'
final: '\text{Butan} \to \text{2-bromobutan} \to \text{butan-2-ol} \to \text{but-2-en} \to \text{2,3-dibromobutan}'
```

```reveal
title: Ćwiczenie 3 – Obliczenie masy białego osadu po bromowaniu próbki fenolu
prompt: 'Do wodnego roztworu zawierającego $4{,}70\ \text{g}$ fenolu ($M_{\text{C}_6\text{H}_5\text{OH}} = 94{,}0\ \text{g/mol}$) dodano nadmiar wody bromowej. Oblicz maksymalną masę wytrąconego białego osadu 2,4,6-tribromofenolu ($M_{\text{C}_6\text{H}_2\text{Br}_3\text{OH}} = 331\ \text{g/mol}$, przy $M_{\text{Br}} = 80{,}0\ \text{g/mol}$) oraz masę zużytego bromu ($\text{Br}_2$, $M = 160\ \text{g/mol}$).'
hint: 'Z równania $\text{C}_6\text{H}_5\text{OH} + 3\,\text{Br}_2 \to \text{C}_6\text{H}_2\text{Br}_3\text{OH}\downarrow + 3\,\text{HBr}$ stosunek molowy fenolu do osadu to $1:1$, a fenolu do $\text{Br}_2$ to $1:3$!'
steps:
  - eq: 'n(\text{C}_6\text{H}_5\text{OH}) = \frac{4{,}70\ \text{g}}{94{,}0\ \text{g/mol}} = 0{,}050\ \text{mol}'
    op: 'Obliczamy masę 2,4,6-tribromofenolu (stosunek molowy $1:1$)'
  - eq: 'm(\text{C}_6\text{H}_2\text{Br}_3\text{OH}) = 0{,}050\ \text{mol} \cdot 331\ \text{g/mol} = 16{,}55\ \text{g}'
    op: 'Obliczamy liczbę moli i masę zużytego $\text{Br}_2$ (stosunek $1:3$)'
  - eq: 'm(\text{Br}_2) = (3 \cdot 0{,}050\ \text{mol}) \cdot 160\ \text{g/mol} = 0{,}150\ \text{mol} \cdot 160\ \text{g/mol} = 24{,}0\ \text{g}'
final: 'm_{\text{osadu}} = 16{,}55\ \text{g}, \quad m(\text{Br}_2) = 24{,}0\ \text{g}'
```

## Sprawdź się

```quiz
title: Sprawdź się – fenole, kwasowość i ciągi przemian
questions:
  - question: 'Dlaczego fenol wykazuje znacznie silniejsze właściwości kwasowe niż etanol ($K_a \approx 10^{-10}$ wobec $10^{-16}$)?'
    options:
      - text: 'Ponieważ wolna para elektronowa tlenu sprzęga się z pierścieniem benzenowym, co polaryzuje wiązanie $\text{O}-\text{H}$ i stabilizuje rezonansowo anion fenolanowy $\text{C}_6\text{H}_5\text{O}^-$.'
        correct: true
      - text: 'Ponieważ pierścień benzenowy łatwo oddaje trzy kationy wodorowe z pozycji *orto* i *para*.'
        feedback: 'Proton dysocjujący z fenolu pochodzi wyłącznie z grupy $-\text{OH}$, a nie z pierścienia.'
      - text: 'Ponieważ fenol ma większą masę molową niż etanol.'
        feedback: 'Sama masa molowa nie decyduje o kwasowości – np. heksan-1-ol ma jeszcze większą masę, a pozostaje obojętny.'
      - text: 'Ponieważ atom tlenu w fenolu tworzy wiązanie jonowe z pierścieniem.'
        feedback: 'Wiązanie $\text{C}-\text{O}$ w fenolu jest wiązaniem kowalencyjnym (wręcz skróconym i częściowo podwójnym przez sprzężenie!).'
    explanation: 'Sprzężenie elektronowe z pierścieniem aromatycznym osłabia wiązanie $\text{O}-\text{H}$ i silnie stabilizuje ujemny ładunek anionu $\text{C}_6\text{H}_5\text{O}^-$.'
  - question: 'Co zaobserwujesz po przepuszczeniu strumienia gazowego $\text{CO}_2$ przez klarowny wodny roztwór **fenolanu sodu** ($\text{C}_6\text{H}_5\text{ONa}$)?'
    options:
      - text: 'Roztwór zmętnieje (wytrąci się słabo rozpuszczalny fenol), ponieważ kwas węglowy jest mocniejszy od fenolu.'
        correct: true
      - text: 'Nie zajdzie żadna zmiana, ponieważ fenol jest mocniejszym kwasem od kwasu węglowego.'
        feedback: 'Jest odwrotnie: $K_{a1}(\text{H}_2\text{CO}_3) \approx 4{,}5 \cdot 10^{-7}$ jest ponad $4000$ razy większe niż $K_a(\text{C}_6\text{H}_5\text{OH}) \approx 1{,}0 \cdot 10^{-10}$.'
      - text: 'Roztwór zabarwi się na intensywnie fioletowo.'
        feedback: 'Fioletowe zabarwienie powstaje w reakcji fenolu z roztworem $\text{FeCl}_3$, nie z $\text{CO}_2$.'
      - text: 'Wydzieli się gazowy wodór i wytrąci się metaliczny sód.'
        feedback: 'Reakcja $\text{C}_6\text{H}_5\text{ONa} + \text{CO}_2 + \text{H}_2\text{O} \to \text{C}_6\text{H}_5\text{OH}\downarrow + \text{NaHCO}_3$ jest reakcją kwas–zasada, nie redoks.'
    explanation: 'Mocniejszy kwas węglowy wypiera słabszy fenol z fenolanu sodu: $\text{C}_6\text{H}_5\text{O}^- + \text{CO}_2 + \text{H}_2\text{O} \to \text{C}_6\text{H}_5\text{OH}\downarrow + \text{HCO}_3^-$.'
  - question: 'Który produkt oraz jaka obserwacja towarzyszą reakcji wodnego roztworu **fenolu z wodą bromową** (w temperaturze pokojowej, bez katalizatora)?'
    options:
      - text: 'Odbarwienie wody bromowej i wytrącenie białego osadu 2,4,6-tribromofenolu.'
        correct: true
      - text: 'Brak reakcji – bez katalizatora $\text{FeBr}_3$ pierścień aromatyczny nie reaguje z bromem.'
        feedback: 'Katalizator $\text{FeBr}_3$ jest potrzebny dla benzenu, natomiast grupa $-\text{OH}$ tak silnie aktywuje pierścień fenolu, że bromowanie biegnie natychmiast z samą wodą bromową!'
      - text: 'Powstanie wyłącznie 3-bromofenolu bez wydzielania $\text{HBr}$.'
        feedback: 'Grupa $-\text{OH}$ kieruje w pozycje *orto/para* (2, 4, 6), a reakcja jest substytucją z wydzieleniem $3\,\text{HBr}$.'
      - text: 'Addycja bromu do pierścienia z utworzeniem heksabromocykloheksanolu.'
        feedback: 'Zachodzi substytucja elektrofilowa ($S_E$) z zachowaniem aromatyczności pierścienia.'
    explanation: 'Silna aktywacja pierścienia przez $-\text{OH}$ powoduje natychmiastowe trójpodstawienie w pozycjach 2, 4 i 6: $\text{C}_6\text{H}_5\text{OH} + 3\,\text{Br}_2 \to \text{C}_6\text{H}_2\text{Br}_3\text{OH}\downarrow + 3\,\text{HBr}$.'
  - question: 'Który pojedynczy odczynnik pozwala natychmiast odróżnić wodny roztwór **fenolu** od wodnego roztworu **etanolu** oraz **glicerolu**?'
    options:
      - text: 'wodny roztwór $\text{FeCl}_3$ (fioletowe zabarwienie tylko z fenolem)'
        correct: true
      - text: 'metaliczny sód (wydzielanie wodoru)'
        feedback: 'Wszystkie trzy związki (oraz sama woda!) reagują z metalicznym sodem z wydzieleniem wodoru.'
      - text: 'świeżo strącony $\text{Cu(OH)}_2$ (szafirowy roztwór)'
        feedback: '$\text{Cu(OH)}_2$ odróżnia glicerol od etanolu, a nie jest specyficzną próbą odróżniającą fenol od etanolu.'
      - text: 'wodny roztwór $\text{NaHCO}_3$ (wydzielanie $\text{CO}_2$)'
        feedback: 'Żaden z tych trzech związków nie reaguje z $\text{NaHCO}_3$!'
    explanation: 'Roztwór chlorku żelaza(III) daje charakterystyczną intensywnie fioletową barwę wyłącznie z fenolami.'
  - question: 'Jaką parę reakcji należy przeprowadzić na **chlorobenzenie**, aby otrzymać czysty **fenol**?'
    options:
      - text: '1. Ogrzewanie z nadmiarem $\text{NaOH}$ pod wysokim ciśnieniem ($\to \text{C}_6\text{H}_5\text{ONa}$); 2. Zakwaszenie ($\text{HCl}$ lub $\text{CO}_2 + \text{H}_2\text{O}$).'
        correct: true
      - text: '1. Ogrzewanie z alkoholowym roztworem $\text{KOH}$; 2. Addycja wody.'
        feedback: 'Chlorobenzen nie ulega zwykłej eliminacji do alkenu z alkoholowym $\text{KOH}$.'
      - text: '1. Wstrząsanie z zimną wodą destylowaną.'
        feedback: 'Wiązanie $\text{C}_{sp^2}-\text{Cl}$ w chlorobenzenie jest bardzo mocne i nie hydrolizuje w zimnej wodzie.'
      - text: '1. Utlenianie gorącym zakwaszonym $\text{KMnO}_4$.'
        feedback: 'Chlorobenzen nie utlenia się do fenolu – potrzebna jest nukleofilowa hydroliza zasadowa w ostrych warunkach.'
    explanation: 'Najpierw w ostrych warunkach ($T, p$) chlorobenzen przechodzi w fenolan sodu ($\text{C}_6\text{H}_5\text{Cl} + 2\,\text{NaOH} \to \text{C}_6\text{H}_5\text{ONa} + \text{NaCl} + \text{H}_2\text{O}$), a następnie kwas lub $\text{CO}_2+\text{H}_2\text{O}$ uwalnia wolny fenol.'
```

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - W **fenolu ($\text{C}_6\text{H}_5\text{OH}$)** grupa $-\text{OH}$ łączy się bezpośrednio z pierścieniem aromatycznym; sprzężenie wolnej pary tlenu z sekstetem $\pi$ nadaje mu **słabe właściwości kwasowe** ($K_a \approx 10^{-10}$) i **bardzo silnie aktywuje pierścień** w pozycjach *orto/para*.
  - **Kwasowość fenolu:** reaguje z $\text{Na}$ i z $\text{NaOH}$ (klarowanie zawiesiny do rozpuszczalnego **fenolanu sodu**), **NIE reaguje z $\text{NaHCO}_3$**, a mocniejszy kwas węglowy ($\text{CO}_2 + \text{H}_2\text{O}$) wypiera fenol z jego soli (zmętnienie roztworu).
  - **Reakcje pierścienia i identyfikacja:** fenol odbarwia wodę bromową **bez katalizatora**, strącając **biały osad 2,4,6-tribromofenolu** (substytucja $S_E$), nitruje się już rozcieńczonym $\text{HNO}_3$, a z roztworem **$\text{FeCl}_3$** daje **fioletowe zabarwienie**.
  - Trzy klasyczne hydroksypochodne rozróżnisz w dwóch krokach: **$\text{FeCl}_3$** wykrywa **fenol** (fiolet), a świeżo strącony **$\text{Cu(OH)}_2$** na zimno wykrywa **glicerol** (szafirowy roztwór) na tle **etanolu** (brak zmian).
  - W ciągach przemian fenol otrzymujemy z benzenu przez **chlorobenzen** $\xrightarrow{2\,\text{NaOH},\ T,\ p}$ **fenolan sodu** $\xrightarrow{\text{HCl}\ \text{lub}\ \text{CO}_2+\text{H}_2\text{O}}$ **fenol**.
```
