---
title: "Alkohole mono- i polihydroksylowe: rzędowość, wiązania wodorowe, dehydratacja i próba z Cu(OH)₂"
requirements: ["XIV.1", "XIV.2", "XIV.3", "XIV.9"]
minutes: 50
status: recenzja
goals:
  - odróżnisz budowę alkoholi od fenoli oraz wyznaczysz rzędowość alkoholi pierwszo-, drugo- i trzeciorzędowych,
  - wyjaśnisz wpływ wiązań wodorowych oraz liczby grup hydroksylowych na temperaturę wrzenia, lepkość i rozpuszczalność w wodzie alkoholi mono- i polihydroksylowych,
  - zapiszesz równania reakcji alkoholi z metalami aktywnymi (wraz z hydrolizą alkoholanów), z halogenowodorami ($\text{HCl}, \text{HBr}$), kwasami tlenowymi i karboksylowymi oraz dehydratacji wewnątrzcząsteczkowej (z regułą Zajcewa) i międzycząsteczkowej,
  - zaprojektujesz i zinterpretujesz obowiązkowe doświadczenie odróżniające alkohole polihydroksylowe od monohydroksylowych ze świeżo strąconym $\text{Cu}(\text{OH})_2$.
keywords: [alkohole, rzędowość alkoholi, alkohole polihydroksylowe, glikol etylenowy, glikol propylenowy, glicerol, wiązania wodorowe, alkoholany, dehydratacja, reguła Zajcewa, wodorotlenek miedzi(II), triazotan(V) glicerolu]
---

## Jedna grupa –OH, a różnica ponad 150 °C!

Etan ($\text{C}_2\text{H}_6$, $M = 30\ \text{g/mol}$) i metanol ($\text{CH}_3\text{OH}$, $M = 32\ \text{g/mol}$) mają niemal identyczne masy molowe. Mimo to etan w temperaturze pokojowej jest niepolarnym gazem wrzącym w $-89\ ^\circ\text{C}$, podczas gdy metanol jest cieczą wrzącą dopiero w $+65\ ^\circ\text{C}$ i mieszającą się z wodą w każdym stosunku. A gdy do trójwęglowego łańcucha dołączymy trzy grupy hydroksylowe (glicerol), ciecz staje się gęsta jak syrop, słodka w smaku i wrze aż w $290\ ^\circ\text{C}$ – i w dodatku błyskawicznie roztwarza niebieski osad $\text{Cu(OH)}_2$ na szafirowy roztwór. Skąd bierze się ta potęga grupy $-\text{OH}$?

```recap
title: Zanim zaczniesz – odśwież wiązania wodorowe i podstawy alkoholi
prompt: Przed analizą mechanizmów reakcji alkoholi możesz przypomnieć sobie oddziaływania międzycząsteczkowe i budowę glicerolu.
tabs:
  - label: Wiązania wodorowe i Tw
    text: 'Silnie spolaryzowane wiązanie $\text{O}-\text{H}$ umożliwia tworzenie międzycząsteczkowych wiązań wodorowych, które radykalnie podnoszą temperaturę wrzenia.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/wiazania-wodorowe-i-wlasciwosci-fizyczne
    linkLabel: Wróć do lekcji o wiązaniach wodorowych
  - label: Fragment polarny i niepolarny
    text: 'Rozpuszczalność alkoholu w wodzie to kompromis między hydrofilową grupą $-\text{OH}$ a hydrofobowym łańcuchem węglowodorowym $-\text{R}$.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/fragmenty-polarne-i-niepolarne
    linkLabel: Przypomnij sobie fragmenty polarne i niepolarne
  - label: Alkohole w życiu i toksyczność
    text: 'Metanol, etanol, glikol etylenowy i glicerol różnią się drastycznie wpływem na organizm – decydują o tym m.in. produkty ich metabolizmu w wątrobie.'
    link: /lekcja/pp2026-lo-3-chemia-podstawowy/alkohole-w-zyciu-i-toksycznosc
    linkLabel: Odśwież właściwości i toksyczność alkoholi
  - label: Glicerol (podstawy)
    text: 'Glicerol (propano-1,2,3-triol) ma trzy grupy $-\text{OH}$ przy trzech kolejnych atomach węgla – jest higroskopijny i bardzo lepki.'
    link: /lekcja/pp2025-sp-8-chemia/glicerol
    linkLabel: Wróć do podstaw o glicerolu
```

## Budowa alkoholi, różnica względem fenoli oraz rzędowość

**Alkohole** to hydroksylowe pochodne węglowodorów, w których jedna lub więcej grup hydroksylowych ($-\text{OH}$) jest przyłączonych do **nasyconego atomu węgla o hybrydyzacji $sp^3$** (niebędącego atomem pierścienia aromatycznego!). Natomiast w **fenolach** grupa $-\text{OH}$ łączy się **bezpośrednio z atomem węgla pierścienia aromatycznego ($sp^2$)**.

```callout
kind: uwaga
title: 'Klasyczna pułapka maturalna: alkohol benzylowy NIE jest fenolem!'
text: 'Związek o wzorze $\text{C}_6\text{H}_5-\text{CH}_2-\text{OH}$ (fenylometanol, alkohol benzylowy) zawiera pierścień benzenowy, ale grupa $-\text{OH}$ jest związana z atomem węgla $-\text{CH}_2-$ (hybrydyzacja $sp^3$), a nie bezpośrednio z pierścieniem! Dlatego jest **alkoholem pierwszorzędowym**, a nie fenolem (nie reaguje z $\text{NaOH}$ i nie daje fioletowej barwy z $\text{FeCl}_3$).'
```

### Rzędowość alkoholi (klucz do całej reaktywności!)

Rzędowość alkoholu to po prostu **rzędowość atomu węgla (tzw. węgla karbinolowego), do którego bezpośrednio przyłączona jest grupa $-\text{OH}$**:

| Rzędowość alkoholu | Schemat otoczenia $\text{C}-\text{OH}$ | Liczba atomów H przy węglu karbinolowym | Przykład (wzór i nazwa IUPAC) |
|---|---|---|---|
| **I-rzędowy ($1^\circ$)** | $\text{R}-\text{CH}_2-\text{OH}$ | $2$ (w metanolu $\text{CH}_3\text{OH}$: $3$) | $\text{CH}_3-\text{CH}_2-\text{OH}$ (etanol), $\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{OH}$ (propan-1-ol) |
| **II-rzędowy ($2^\circ$)** | $\text{R}_1-\text{CH}(\text{OH})-\text{R}_2$ | $1$ | $\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3$ (propan-2-ol), cykloheksanol |
| **III-rzędowy ($3^\circ$)** | $\text{R}_1\text{R}_2\text{R}_3\text{C}-\text{OH}$ | **$0$** | $(\text{CH}_3)_3\text{C}-\text{OH}$ (2-metylopropan-2-ol) |

*(Uwaga na nazewnictwo IUPAC: atom węgla z grupą $-\text{OH}$ ma pierwszeństwo przed wiązaniami wielokrotnymi i podstawnikami alkilowymi/halogenowymi – dlatego numerację dobieramy tak, aby lokant końcówki `-ol` był najmniejszy, np. 3-metylobutan-2-ol, a przy kilku grupach $-\text{OH}$: `-diol`, `-triol`, np. etano-1,2-diol, propano-1,2,3-triol.)*

## Alkohole mono- i polihydroksylowe a wiązania wodorowe

Zarówno atom tlenu, jak i atom węgla grupy $\text{C}-\text{O}-\text{H}$ mają hybrydyzację $sp^3$ (cząsteczka jest kątowa przy atomie tlenu, jak woda). Ponieważ tlen jest znacznie bardziej elektroujemny od wodoru ($\Delta E \approx 1{,}24$), wiązanie $\text{O}^{\delta-}-\text{H}^{\delta+}$ jest silnie spolaryzowane, a wolne pary elektronowe tlenu mogą tworzyć **wiązania wodorowe** z sąsiednimi cząsteczkami alkoholu lub wody.

```scene
model: chemia/wiazania-wodorowe-i-wrzenie
title: Dlaczego etanol wrze w 78 °C, a glicerol dopiero w 290 °C
caption: 'Kilka cząsteczek w naczyniu (umownie: szara kulka to atom C razem z jego atomami H). Kropkowane linie to wiązania wodorowe. Suwak zmienia temperaturę; powyżej temperatury wrzenia cząsteczki rozlatują się, ale same pozostają całe.'
height: 470
params: { substancja: etanol, temperatura: 20 }
controls:
  - id: substancja
    label: Substancja
    type: choice
    options: [{ value: eter, label: eter dimetylowy }, { value: etanol, label: etanol }, { value: glicerol, label: glicerol }]
  - { id: temperatura, label: Temperatura, type: slider, min: -100, max: 300, step: 2, value: 20, unit: '°C' }
steps:
  - title: Etanol w 20 °C – łańcuchy wiązań wodorowych
    text: 'Atom $\text{H}^{\delta+}$ grupy $-\text{OH}$ jednej cząsteczki przyciąga wolną parę atomu $\text{O}^{\delta-}$ sąsiedniej (kropkowane linie). Dzięki temu etanol jest w temperaturze pokojowej cieczą.'
    state: { substancja: etanol, temperatura: 20, ladunki: true }
    focus: wiazanie-wodorowe
  - title: Eter dimetylowy – ten sam wzór, bez grupy –OH
    text: 'Izomer etanolu, $\text{CH}_3-\text{O}-\text{CH}_3$, nie ma atomu H przy tlenie i nie tworzy wiązań wodorowych między cząsteczkami. W $20\,^\circ\text{C}$ jest gazem – wrze w $-24\,^\circ\text{C}$.'
    state: { substancja: eter, temperatura: 20 }
  - title: Etanol w 90 °C – wrzenie
    text: 'Powyżej $78\,^\circ\text{C}$ ruch cieplny zrywa wiązania wodorowe między cząsteczkami etanolu. Wiązania kowalencyjne w cząsteczkach zostają nienaruszone.'
    state: { substancja: etanol, temperatura: 90 }
    focus: termometr
  - title: Glicerol – trzy grupy –OH
    text: 'Każda cząsteczka propano-1,2,3-triolu ma trzy grupy $-\text{OH}$ i łączy się z wieloma sąsiadkami naraz. Stąd duża lepkość, higroskopijność i wysoka temperatura wrzenia.'
    state: { substancja: glicerol, temperatura: 20 }
    focus: grupa-oh
  - title: Glicerol w 90 °C – wciąż ciecz
    text: 'W temperaturze, w której etanol jest już gazem, glicerol pozostaje cieczą – aż do ok. $290\,^\circ\text{C}$ (wrze z częściowym rozkładem).'
    state: { substancja: glicerol, temperatura: 90 }
    focus: termometr
  - title: Twoja kolej
    text: 'Zwiększaj temperaturę glicerolu aż do wrzenia. Gdzie na tej skali leży glikol etylenowy z dwiema grupami $-\text{OH}$ ($T_{\text{wrz}} = 197\,^\circ\text{C}$)?'
    state: { substancja: glicerol, temperatura: 150 }
parts:
  - id: czasteczka
    name: Cząsteczka alkoholu
    text: 'Łańcuch węglowodorowy (część hydrofobowa) i jedna lub więcej grup $-\text{OH}$ (część hydrofilowa).'
  - id: grupa-oh
    name: Grupa hydroksylowa –OH
    text: 'Donor ($\text{H}^{\delta+}$) i akceptor (wolne pary na $\text{O}^{\delta-}$) wiązania wodorowego.'
  - id: wiazanie-wodorowe
    name: Wiązanie wodorowe
    text: 'Oddziaływanie międzycząsteczkowe (ok. $15\text{–}25\ \text{kJ/mol}$), silniejsze od sił van der Waalsa, ale znacznie słabsze od wiązań kowalencyjnych.'
  - id: termometr
    name: Temperatura wrzenia
    text: 'Rośnie skokowo z liczbą grup $-\text{OH}$: etanol $78\,^\circ\text{C}$ < glikol etylenowy $197\,^\circ\text{C}$ < glicerol $290\,^\circ\text{C}$.'
  - id: odczyty
    name: Zestawienie parametrów
    text: 'Masa cząsteczkowa i liczba wiązań wodorowych na rysunku.'
```

### Cztery najważniejsze alkohole z podstawy programowej (XIV.3 i XIV.9)

| Nazwa zwyczajowa i systematyczna | Wzór półstrukturalny | $T_w\ [^\circ\text{C}]$ | Rozpuszczalność w wodzie i kluczowe właściwości | Zastosowania i bezpieczeństwo |
|---|---|---|---|---|
| **Alkohol etylowy** (etanol) | $\text{CH}_3-\text{CH}_2-\text{OH}$ | $78{,}4$ | miesza się bez ograniczeń; lotna, łatwopalna ciecz | rozpuszczalnik, środek dezynfekujący, biopaliwo (E10), synteza organiczna; substancja psychoaktywna i toksyczna |
| **Glikol etylenowy** (etano-1,2-diol) | $\text{HO}-\text{CH}_2-\text{CH}_2-\text{OH}$ | $197$ | miesza się bez ograniczeń; gęsta, słodka w smaku ciecz | płyn niezamarzający do chłodnic, produkcja poliestru PET; **silnie toksyczny** (w organizmie utlenia się do kwasu szczawiowego niszczącego nerki!) |
| **Glikol propylenowy** (propano-1,2-diol) | $\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_2-\text{OH}$ | $188$ | miesza się bez ograniczeń; higroskopijna, lepka ciecz | **nietoksyczny** zamiennik glikolu etylenowego: kosmetyki, farmacja, przemysł spożywczy, płyny do odladzania |
| **Glicerol** (propano-1,2,3-triol) | $\text{HO}-\text{CH}_2-\text{CH}(\text{OH})-\text{CH}_2-\text{OH}$ | $290$ | miesza się bez ograniczeń; bardzo lepka, higroskopijna, słodka ciecz | kremy nawilżające, farmacja, przemysł spożywczy, produkcja żywic oraz triazotanu(V) glicerolu |

*(Pamiętaj też o trendzie rozpuszczalności w szeregu alkoholi monohydroksylowych: metanol, etanol i propan-1-ol mieszają się z wodą bez ograniczeń, ale od butan-1-olu rozpuszczalność szybko spada, gdyż zaczyna dominować długi, niepolarny, **hydrofobowy** łańcuch alkilowy!)*

## Właściwości chemiczne i główne metody otrzymywania alkoholi

Najpierw ważne zastrzeżenie na maturę: **wodne roztwory alkoholi mają odczyn obojętny ($\text{pH} \approx 7$)** – alkohole nie barwią fenoloftaleiny ani oranżu metylowego i **NIE reagują z wodorotlenkami metali (np. $\text{NaOH}$)**! Są nawet nieco słabszymi kwasami niż woda ($K_a(\text{C}_2\text{H}_5\text{OH}) \approx 10^{-16}$ wobec $K_a(\text{H}_2\text{O}) \approx 10^{-14}$).

### 1. Reakcja z metalami aktywnymi (powstawanie alkoholanów) i ich hydroliza

Choć etanol nie reaguje z $\text{NaOH}$, reaguje z **metalicznym sodem lub potasem** (spokojniej niż woda!), wypierając wodór z grupy $-\text{OH}$ i tworząc jonową sól – **alkoholan** (np. etanolan sodu):

$$
2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{Na} \longrightarrow 2\,\text{C}_2\text{H}_5\text{ONa} + \text{H}_2\uparrow
$$

Reakcja ta jest dowodem na minimalną kwasowość wiązania $\text{O}-\text{H}$ (i pozwala rozróżnić alkohol od alkanu albo eteru). Jeśli jednak powstały **etanolan sodu rozpuścisz w wodzie**, ulega on **całkowitej hydrolizie** do etanolu i wodorotlenku sodu (roztwór ma odczyn **silnie zasadowy**, fenoloftaleina barwi się na malinowo!):

$$
\text{C}_2\text{H}_5\text{ONa} + \text{H}_2\text{O} \longrightarrow \text{C}_2\text{H}_5\text{OH} + \text{NaOH} \qquad (\text{jonowo: } \text{C}_2\text{H}_5\text{O}^- + \text{H}_2\text{O} \longrightarrow \text{C}_2\text{H}_5\text{OH} + \text{OH}^-)
$$

*(To jednocześnie najlepszy dowód, dlaczego etanol nie może reagować z $\text{NaOH}$ w wodzie – równowaga jest przesunięta całkowicie w lewo!)*

### 2. Reakcja z halogenowodorami (HCl, HBr) – substytucja nukleofilowa

Grupa $-\text{OH}$ może zostać podstawiona atomem chlorowca w reakcji z stężonym $\text{HBr}$ (lub $\text{HCl}$ wobec $\text{ZnCl}_2$, tzw. próba Lucasa):

$$
\text{CH}_3-\text{CH}_2-\text{OH} + \text{HBr} \xrightarrow{\text{H}_2\text{SO}_4,\ T} \text{CH}_3-\text{CH}_2-\text{Br} + \text{H}_2\text{O}
$$

Szybkość tej reakcji rośnie wraz z rzędowością alkoholu (**$3^\circ > 2^\circ > 1^\circ$**), ponieważ alkohole III-rzędowe łatwo tworzą trwały karbokation (reagują z $\text{HCl}$ nawet w temperaturze pokojowej).

### 3. Dehydratacja (odwodnienie) alkoholi: alken kontra eter i reguła Zajcewa!

Ogrzewanie alkoholu z czynnikiem odwadniającym (stężony $\text{H}_2\text{SO}_4$ albo stały katalizator $\text{Al}_2\text{O}_3$) prowadzi do dwóch różnych produktów w zależności od temperatury:

- **Dehydratacja wewnątrzcząsteczkowa (eliminacja wody $\to$ alken, wyższa $T \approx 170\text{–}180\ ^\circ\text{C}$ z $\text{H}_2\text{SO}_4$ lub ok. $350\ ^\circ\text{C}$ nad $\text{Al}_2\text{O}_3$):**

$$
\text{CH}_3-\text{CH}_2-\text{OH} \xrightarrow{\text{stęż. H}_2\text{SO}_4,\ 170\ ^\circ\text{C}\ \text{lub }\text{Al}_2\text{O}_3,\ T} \text{CH}_2=\text{CH}_2\uparrow + \text{H}_2\text{O}
$$

- **Dehydratacja międzycząsteczkowa (kondensacja $\to$ eter, niższa $T \approx 140\ ^\circ\text{C}$ z nadmiarem etanolu i stęż. $\text{H}_2\text{SO}_4$):**

$$
2\,\text{C}_2\text{H}_5\text{OH} \xrightarrow{\text{stęż. H}_2\text{SO}_4,\ 140\ ^\circ\text{C}} \text{C}_2\text{H}_5-\text{O}-\text{C}_2\text{H}_5 + \text{H}_2\text{O} \quad (\text{eter dietylowy})
$$

Gdy eliminacji wody ulega niesymetryczny alkohol II- lub III-rzędowy (np. butan-2-ol), o tym, z którego sąsiedniego węgla odszczepi się atom wodoru, decyduje **reguła Zajcewa**:

```callout
kind: definicja
title: Reguła Zajcewa (dla eliminacji H₂O z alkoholi i HX z halogenoalkanów)
text: 'Podczas reakcji eliminacji atom wodoru odszczepia się głównie od tego sąsiedniego atomu węgla, który jest związany z **mniejszą liczbą atomów wodoru** – dzięki czemu jako **produkt główny powstaje alken o większej liczbie podstawników przy wiązaniu podwójnym** (bardziej podstawiony alken jest termodynamicznie trwalszy!).'
```

Na przykład dla dehydratacji **butan-2-olu**:

$$
\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_2-\text{CH}_3 \xrightarrow{\text{Al}_2\text{O}_3,\ T} \underbrace{\text{CH}_3-\text{CH}=\text{CH}-\text{CH}_3}_{\text{but-2-en (produkt główny, } \text{cis+trans}\text{)}} + \text{H}_2\text{O}
$$

(Produkt uboczny: but-1-en, $\text{CH}_2=\text{CH}-\text{CH}_2-\text{CH}_3$, powstający przez oderwanie H od bogatszej w wodór grupy $-\text{CH}_3$.)

### 4. Reakcje z kwasami tlenowymi i karboksylowymi (estryfikacja) oraz spalanie

Alkohole tworzą **estry** zarówno z nieorganicznymi kwasami tlenowymi, jak i z kwasami karboksylowymi (wobec stężonego $\text{H}_2\text{SO}_4$):

- **Reakcja glicerolu ze stężonym $\text{HNO}_3$ (otrzymywanie triazotanu(V) glicerolu – „nitrogliceryny”):**

$$
\text{CH}_2(\text{OH})-\text{CH}(\text{OH})-\text{CH}_2(\text{OH}) + 3\,\text{HNO}_3 \xrightarrow{\text{stęż. H}_2\text{SO}_4} \text{CH}_2(\text{ONO}_2)-\text{CH}(\text{ONO}_2)-\text{CH}_2(\text{ONO}_2) + 3\,\text{H}_2\text{O}
$$

  *(Uwaga maturalna: mimo potocznej nazwy „nitrogliceryna”, związek ten jest **estrem kwasu azotowego(V)** z wiązaniami $\text{C}-\text{O}-\text{NO}_2$, a NIE związkiem nitrowym z wiązaniem $\text{C}-\text{NO}_2$! Stosuje się go zarówno w dynamitach, jak i w mikrodawkach jako lek rozszerzający naczynia wieńcowe.)*

- **Reakcja z kwasem karboksylowym (np. kwas octowy + etanol):**

$$
\text{CH}_3\text{COOH} + \text{C}_2\text{H}_5\text{OH} \overset{\text{stęż. H}_2\text{SO}_4}{\rightleftharpoons} \text{CH}_3\text{COOC}_2\text{H}_5 + \text{H}_2\text{O} \quad (\text{octan etylu})
$$

- **Spalanie całkowite** (dla nasyconego alkoholu monohydroksylowego $\text{C}_n\text{H}_{2n+1}\text{OH}$):

$$
\text{C}_n\text{H}_{2n+1}\text{OH} + \frac{3n}{2}\,\text{O}_2 \longrightarrow n\,\text{CO}_2 + (n + 1)\,\text{H}_2\text{O}
$$

### 5. Najważniejsze metody otrzymywania alkoholi (przemysł i laboratorium)

- **Uwodnienie alkenów** (wobec $\text{H}^+$): np. $\text{CH}_2=\text{CH}_2 + \text{H}_2\text{O} \xrightarrow{\text{H}_3\text{PO}_4,\ T,\ p} \text{C}_2\text{H}_5\text{OH}$.
- **Hydroliza zasadowa halogenoalkanów ($S_N$):** $\text{R}-\text{Br} + \text{NaOH} \xrightarrow{\text{H}_2\text{O},\ T} \text{R}-\text{OH} + \text{NaBr}$.
- **Fermentacja alkoholowa cukrów** (enzymy drożdży): $\text{C}_6\text{H}_{12}\text{O}_6 \xrightarrow{\text{drożdże}} 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2\uparrow$.
- **Przemysłowa synteza metanolu** z gazu syntezowego: $\text{CO} + 2\,\text{H}_2 \xrightarrow{T,\ p,\ \text{kat.}} \text{CH}_3\text{OH}$.

## Obowiązkowe doświadczenie: odróżnianie alkoholi polihydroksylowych od monohydroksylowych (Cu(OH)₂)

Jak w laboratorium rozróżnić dwie bezbarwne ciecze o podobnym wyglądzie: **etanol** (alkohol monohydroksylowy) oraz **glicerol** lub **glikol etylenowy** (alkohol polihydroksylowy)? Służy do tego obowiązkowe doświadczenie nr 27 ze **świeżo strąconym wodorotlenkiem miedzi(II), $\text{Cu(OH)}_2$**!

```scene
model: chemia/utlenianie-alkoholi-i-fenol
title: Świeżo strącony wodorotlenek miedzi(II) i trzy alkohole
caption: 'W każdej probówce niebieski galaretowaty osad Cu(OH)₂ (z CuSO₄ i NaOH). Kliknij przycisk w scenie, żeby dodać alkohol i wymieszać. Kliknij probówkę, żeby zobaczyć wyjaśnienie.'
height: 520
markers: false
params: { zestaw: wielohydroksylowe, odczynnik: cuoh2, dodano: false, probowka: 0 }
controls:
  - id: probowka
    label: Szczegóły
    type: choice
    value: 0
    options: [{ value: 1, label: etanol }, { value: 2, label: glikol etylenowy }, { value: 3, label: glicerol }]
steps:
  - title: Ten sam osad w trzech probówkach
    text: 'Do każdej probówki wlano roztwór $\text{CuSO}_4$ i dodano $\text{NaOH}$: wytrącił się niebieski osad $\text{Cu(OH)}_2$. Teraz dodajemy etanol, glikol etylenowy i glicerol.'
    state: { dodano: false, probowka: 0 }
    focus: probowki
  - title: Szafirowy roztwór
    text: 'Z glikolem i glicerolem osad się roztwarza i powstaje klarowny, szafirowy roztwór. Z etanolem osad zostaje bez zmian.'
    state: { dodano: true, probowka: 0 }
    focus: obserwacje
  - title: Dlaczego właśnie te dwa alkohole
    text: 'Dwie grupy $-\text{OH}$ przy sąsiednich atomach węgla obejmują jon $\text{Cu}^{2+}$ jak kleszcze i tworzą z nim rozpuszczalny związek kompleksowy. Etanol ma tylko jedną grupę $-\text{OH}$.'
    state: { dodano: true, probowka: 3 }
    focus: opis
  - title: Twoja kolej
    text: 'Kliknij przycisk w scenie i obejrzyj przebieg jeszcze raz. Jak tą samą próbą odróżnić propano-1,2-diol od propan-1-olu?'
    state: { dodano: false, probowka: 0 }
parts:
  - id: probowki
    name: Probówki
    text: 'Świeżo strącony $\text{Cu(OH)}_2$ i badany alkohol, bez ogrzewania.'
  - id: obserwacje
    name: Obserwacje
    text: 'Szafirowy roztwór – alkohol z sąsiednimi grupami $-\text{OH}$; osad bez zmian – alkohol monohydroksylowy.'
  - id: opis
    name: Wyjaśnienie
    text: 'Opis klikniętej probówki.'
```

```derivation
title: Przykład 1 – Projekt doświadczenia ze świeżo strąconym Cu(OH)₂ (etanol vs glicerol)
intro: 'Zaprojektuj doświadczenie odróżniające etanol od glicerolu (propano-1,2,3-triolu), podając odczynniki, procedurę przygotowania $\text{Cu(OH)}_2$, obserwacje w obu probówkach oraz wniosek chemiczny.'
steps:
  - label: Krok 1 – Świeże strącenie wodorotlenku miedzi(II) w dwóch probówkach
    text: 'Do dwóch probówek wlewamy po ok. $2\ \text{cm}^3$ roztworu $\text{CuSO}_4$ i dodajemy po kilka kropel roztworu $\text{NaOH}$ (w lekkim nadmiarze), aż wytrąci się **niebieski, galaretowaty osad** $\text{Cu(OH)}_2$.'
    eq: '\text{Cu}^{2+} + 2\,\text{OH}^- \longrightarrow \text{Cu(OH)}_2\downarrow \quad (\text{niebieski galaretowaty osad})'
    op: 'Do probówki 1 dodajemy badany etanol, do probówki 2 – glicerol (lub glikol etylenowy) i wstrząsamy w temperaturze pokojowej'
  - label: Krok 2 – Porównanie obserwacji w temperaturze pokojowej
    text: 'Obserwujemy zachowanie niebieskiego osadu w obu probówkach.'
    eq: '\text{Probówka 1 (etanol): brak zmian – niebieski osad pozostaje}'
    op: 'Sprawdzamy probówkę 2 z alkoholem polihydroksylowym'
    why: 'Co najmniej dwie grupy $-\text{OH}$ przy **sąsiednich** atomach węgla (układ wicynalny) działają jak ligand chelatujący, wiążąc jon $\text{Cu}^{2+}$ w rozpuszczalny kompleks.'
  - eq: '\text{Probówka 2 (glicerol): osad roztwarza się, powstaje klarowny, szafirowy (ciemnoniebieski) roztwór}'
final: '\text{Szafirowy roztwór z świeżo strąconym }\text{Cu(OH)}_2 \iff \text{alkohol polihydroksylowy (sąsiednie grupy } -\text{OH})'
result: 'Reakcja z $\text{Cu(OH)}_2$ na zimno jest charakterystyczną próbą wykrywającą alkohole polihydroksylowe z sąsiadującymi grupami $-\text{OH}$ (glikol etylenowy, propano-1,2-diol, glicerol, a później także glukozę i fruktozę!).'
```

```derivation
title: Przykład 2 – Obliczenie objętości wodoru z reakcji alkoholu z sodem (ustalenie liczby grup –OH)
intro: 'Próbkę pewnego nasyconego alkoholu o masie $3{,}10\ \text{g}$ i masie molowej $M = 62{,}0\ \text{g/mol}$ potraktowano nadmiarem metalicznego sodu. W wyniku reakcji wydzieliło się $1{,}12\ \text{dm}^3$ wodoru (w przeliczeniu na warunki normalne). Wyznacz liczbę grup hydroksylowych w cząsteczce tego alkoholu oraz jego wzór półstrukturalny i nazwę.'
task: 'm = 3{,}10\ \text{g},\ M = 62{,}0\ \text{g/mol},\ V(\text{H}_2) = 1{,}12\ \text{dm}^3 \implies \text{liczba grup } -\text{OH}'
idea: 'Porównaj liczbę moli alkoholu z liczbą moli wydzielonego $\text{H}_2$: każda $1$ grupa $-\text{OH}$ daje $\frac{1}{2}\ \text{mola}$ $\text{H}_2$ (czyli $k$ grup $-\text{OH}$ daje $\frac{k}{2}\ \text{moli}$ $\text{H}_2$ z $1\ \text{mola}$ alkoholu).'
steps:
  - eq: 'n(\text{alkoholu}) = \frac{3{,}10\ \text{g}}{62{,}0\ \text{g/mol}} = 0{,}050\ \text{mol}'
    op: 'Obliczamy liczbę moli wydzielonego wodoru w warunkach normalnych'
  - eq: 'n(\text{H}_2) = \frac{1{,}12\ \text{dm}^3}{22{,}4\ \text{dm}^3/\text{mol}} = 0{,}050\ \text{mol}'
    op: 'Obliczamy liczbę grup $-\text{OH}$ ($k$) ze stosunku molowego $\frac{n(\text{H}_2)}{n(\text{alkoholu})} = \frac{k}{2}$'
    why: 'Z równania $\text{R}(\text{OH})_k + k\,\text{Na} \to \text{R}(\text{ONa})_k + \frac{k}{2}\,\text{H}_2$ wynika, że $1\ \text{mol}$ alkoholu wydziela $\frac{k}{2}\ \text{moli}$ $\text{H}_2$.'
  - eq: '\frac{k}{2} = \frac{0{,}050\ \text{mol}}{0{,}050\ \text{mol}} = 1 \implies k = 2\ \text{grupy } -\text{OH}'
    op: 'Ustalamy wzór nasyconego diolu $\text{C}_n\text{H}_{2n}(\text{OH})_2$ z jego masy molowej $62{,}0\ \text{g/mol}$'
  - eq: '14n + 2 \cdot 17 = 62 \implies 14n = 28 \implies n = 2 \implies \text{HO}-\text{CH}_2-\text{CH}_2-\text{OH}'
final: '\text{Etano-1,2-diol (glikol etylenowy), } k = 2'
```

## Zadania maturalne i ćwiczenia utrwalające

```match
title: Połącz odczynnik i warunki z głównym produktem reakcji etanolu
pairs:
  - { left: '$\text{Na}$ (metaliczny)', right: 'etanolan sodu ($\text{C}_2\text{H}_5\text{ONa}$) + $\text{H}_2\uparrow$' }
  - { left: 'stęż. $\text{H}_2\text{SO}_4$, $T = 175\ ^\circ\text{C}$', right: 'eten ($\text{CH}_2=\text{CH}_2$) + $\text{H}_2\text{O}$' }
  - { left: 'stęż. $\text{H}_2\text{SO}_4$, $T = 140\ ^\circ\text{C}$ (nadmiar etanolu)', right: 'eter dietylowy ($\text{C}_2\text{H}_5\text{OC}_2\text{H}_5$) + $\text{H}_2\text{O}$' }
  - { left: '$\text{HBr}$ (stęż., $\text{H}_2\text{SO}_4$, $T$)', right: 'bromoetan ($\text{C}_2\text{H}_5\text{Br}$) + $\text{H}_2\text{O}$' }
  - { left: 'świeżo strącony $\text{Cu(OH)}_2$ ($20\ ^\circ\text{C}$)', right: 'brak reakcji – niebieski osad pozostaje bez zmian' }
```

```reveal
title: Ćwiczenie 1 – Reguła Zajcewa w dehydratacji 2-metylobutan-2-olu
prompt: 'Określ rzędowość **2-metylobutan-2-olu**, zapisz równanie jego dehydratacji wewnątrzcząsteczkowej wobec stężonego $\text{H}_2\text{SO}_4$ w podwyższonej temperaturze oraz podaj wzory półstrukturalne i nazwy systematyczne **produktu głównego** i **produktu ubocznego**.'
hint: 'W 2-metylobutan-2-olu węgiel karbinolowy C-2 sąsiaduje z dwiema równocennymi grupami $-\text{CH}_3$ (po 3 atomy H) oraz z jedną grupą $-\text{CH}_2-$ (2 atomy H). Który sąsiad ma mniej atomów H?'
steps:
  - eq: '(\text{CH}_3)_2\text{C}(\text{OH})-\text{CH}_2-\text{CH}_3 \quad (\text{alkohol III-rzędowy})'
    op: 'Zgodnie z regułą Zajcewa odrywamy atom H z uboższej w wodór grupy $-\text{CH}_2-$ (C-3)'
    why: 'W wyniku oderwania H z C-3 powstaje alken trójpodstawiony (2-metylobut-2-en), który jest znacznie trwalszy niż dwupodstawiony 2-metylobut-1-en.'
  - eq: '(\text{CH}_3)_2\text{C}(\text{OH})-\text{CH}_2-\text{CH}_3 \xrightarrow{\text{H}_2\text{SO}_4,\ T} (\text{CH}_3)_2\text{C}=\text{CH}-\text{CH}_3 + \text{H}_2\text{O}'
    op: 'Wskazujemy produkt uboczny (oderwanie H z grupy $-\text{CH}_3$)'
  - eq: '\text{Produkt uboczny: } \text{CH}_2=\text{C}(\text{CH}_3)-\text{CH}_2-\text{CH}_3\quad (\text{2-metylobut-1-en})'
final: '\text{Alkohol } 3^\circ\text{; główny: 2-metylobut-2-en; uboczny: 2-metylobut-1-en}'
```

```reveal
title: Ćwiczenie 2 – Odczyn roztworu po wrzuceniu sodu do etanolu, a potem dolaniu wody
prompt: 'Do bezwodnego etanolu wrzucono mały kawałek sodu. Po zakończeniu wydzielania gazu otrzymany stały produkt rozpuszczono w wodzie destylowanej i dodano kilka kropel fenoloftaleiny. Podaj barwę fenoloftaleiny, napisz równania obu zachodzących reakcji (drugie także w formie jonowej skróconej) i wyjaśnij wynik w kategoriach teorii Brønsteda-Lowry''ego.'
hint: 'Porównaj moc kwasową etanolu ($K_a \approx 10^{-16}$) i wody ($K_a \approx 10^{-14}$), a więc także moc zasadową sprzężonych zasad: $\text{C}_2\text{H}_5\text{O}^-$ i $\text{OH}^-$.'
steps:
  - eq: '2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{Na} \longrightarrow 2\,\text{C}_2\text{H}_5\text{ONa} + \text{H}_2\uparrow'
    op: 'Rozpuszczamy etanolan sodu w wodzie – zachodzi nieodwracalna hydroliza anionu etanolanowego'
    why: 'Ponieważ etanol jest słabszym kwasem niż woda, anion $\text{C}_2\text{H}_5\text{O}^-$ jest silniejszą zasadą niż $\text{OH}^-$ i natychmiast odbiera proton $\text{H}^+$ cząsteczce wody.'
  - eq: '\text{C}_2\text{H}_5\text{ONa} + \text{H}_2\text{O} \longrightarrow \text{C}_2\text{H}_5\text{OH} + \text{NaOH}'
    op: 'Zapisujemy równanie jonowe skrócone hydrolizy'
  - eq: '\text{C}_2\text{H}_5\text{O}^- + \text{H}_2\text{O} \longrightarrow \text{C}_2\text{H}_5\text{OH} + \text{OH}^-'
final: '\text{Fenoloftaleina barwi się na malinowo (odczyn silnie zasadowy od jonów }\text{OH}^-\text{)}'
```

```reveal
title: Ćwiczenie 3 – Wszystkie izomeryczne alkohole o wzorze C₄H₉OH
prompt: 'Narysuj wzory półstrukturalne, podaj nazwy systematyczne IUPAC oraz określ rzędowość wszystkich **czterech** izomerycznych alkoholi o wzorze sumarycznym $\text{C}_4\text{H}_{10}\text{O}$. Wskaż, który z nich jest chiralny (wykazuje izomerię optyczną).'
hint: 'Wyjdź od obu szkieletów czterowęglowych: butanu (2 różne pozycje grupy $-\text{OH}$) i 2-metylopropanu (2 różne pozycje grupy $-\text{OH}$).'
answer: |
  1. $\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{CH}_2-\text{OH}$ — **butan-1-ol** (alkohol **I-rzędowy**, achiralny).
  2. $\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_2-\text{CH}_3$ — **butan-2-ol** (alkohol **II-rzędowy**; **chiralny**! Atom węgla C-2 jest asymetryczny, bo łączy się z czterema różnymi podstawnikami: $-\text{H}$, $-\text{OH}$, $-\text{CH}_3$ i $-\text{C}_2\text{H}_5$).
  3. $(\text{CH}_3)_2\text{CH}-\text{CH}_2-\text{OH}$ — **2-metylopropan-1-ol** (alkohol **I-rzędowy**, achiralny).
  4. $(\text{CH}_3)_3\text{C}-\text{OH}$ — **2-metylopropan-2-ol** (alkohol **III-rzędowy**, achiralny).
```

## Sprawdź się

```quiz
title: Sprawdź się – alkohole mono- i polihydroksylowe
questions:
  - question: 'Który z poniższych związków jest **alkoholem drugorzędowym**?'
    options:
      - text: 'cykloheksanol ($\text{C}_6\text{H}_{11}\text{OH}$)'
        correct: true
      - text: '2-metylopropan-1-ol'
        feedback: 'Grupa $-\text{OH}$ jest przy węglu C-1 ($-\text{CH}_2-\text{OH}$), połączonym tylko z jednym atomem C – to alkohol I-rzędowy.'
      - text: '2-metylobutan-2-ol'
        feedback: 'Węgiel C-2 łączy się z trzema innymi atomami C – to alkohol III-rzędowy.'
      - text: 'fenol ($\text{C}_6\text{H}_5\text{OH}$)'
        feedback: 'W fenolu grupa $-\text{OH}$ jest przyłączona bezpośrednio do pierścienia aromatycznego – nie należy on do alkoholi.'
    explanation: 'W cykloheksanolu atom węgla związany z grupą $-\text{OH}$ łączy się z dwoma sąsiednimi atomami węgla pierścienia oraz jednym atomem H – jest więc II-rzędowy.'
  - question: 'Dlaczego temperatura wrzenia glikolu etylenowego ($197\ ^\circ\text{C}$) jest o niemal $120\ ^\circ\text{C}$ wyższa niż temperatura wrzenia etanolu ($78{,}4\ ^\circ\text{C}$)?'
    options:
      - text: 'Ponieważ cząsteczka glikolu etylenowego ma dwie grupy $-\text{OH}$ i tworzy znacznie gęstszą sieć międzycząsteczkowych wiązań wodorowych.'
        correct: true
      - text: 'Ponieważ w glikolu etylenowym występują wiązania jonowe między tlenem a węglem.'
        feedback: 'W obu alkoholach wiązania wewnątrzcząsteczkowe są kowalencyjne.'
      - text: 'Ponieważ etanol nie potrafi tworzyć wiązań wodorowych.'
        feedback: 'Etanol również tworzy wiązania wodorowe, ale tylko za pomocą jednej grupy $-\text{OH}$.'
      - text: 'Ponieważ glikol etylenowy ma potrójne wiązanie między atomami węgla.'
        feedback: 'Glikol etylenowy ($\text{HO}-\text{CH}_2-\text{CH}_2-\text{OH}$) ma wyłącznie wiązania pojedyncze.'
    explanation: 'Podwojenie liczby grup hydroksylowych w cząsteczce zwielokrotnia liczbę międzycząsteczkowych wiązań wodorowych, które trzeba rozerwać podczas parowania.'
  - question: 'Co zaobserwujesz po dodaniu świeżo strąconego niebieskiego osadu $\text{Cu(OH)}_2$ do probówki z **propano-1,2-diolem** w temperaturze pokojowej?'
    options:
      - text: 'Niebieski osad roztworzy się i powstanie klarowny, intensywnie szafirowy roztwór.'
        correct: true
      - text: 'Wytrąci się ceglastoczerwony osad tlenku miedzi(I).'
        feedback: 'Ceglastoczerwony osad $\text{Cu}_2\text{O}$ powstaje dopiero po ogrzaniu z aldehydem (próba Trommera), a nie na zimno z alkoholem polihydroksylowym.'
      - text: 'Nie zajdzie żadna widoczna zmiana.'
        feedback: 'Brak zmian obserwujemy dla alkoholi monohydroksylowych (np. etanolu), natomiast propano-1,2-diol ma dwie sąsiednie grupy $-\text{OH}$.'
      - text: 'Roztwór przyjmie intensywnie fioletowe zabarwienie.'
        feedback: 'Fioletowe zabarwienie dają fenole z roztworem $\text{FeCl}_3$.'
    explanation: 'Alkohole polihydroksylowe zawierające sąsiadujące grupy $-\text{OH}$ tworzą z $\text{Cu(OH)}_2$ rozpuszczalne, szafirowe kompleksy chelatowe miedzi(II).'
  - question: 'Który alken powstanie jako **produkt główny** w reakcji dehydratacji wewnątrzcząsteczkowej pentan-2-olu?'
    options:
      - text: 'pent-2-en'
        correct: true
      - text: 'pent-1-en'
        feedback: 'Zgodnie z regułą Zajcewa wodór odszczepia się głównie od węgla C-3 (grupa $-\text{CH}_2-$), a nie od bogatszego w wodór węgla C-1 ($-\text{CH}_3$).'
      - text: '2-metylobut-2-en'
        feedback: 'Zwykła dehydratacja pentan-2-olu przebiega w obrębie łańcucha pięciowęglowego do pent-2-enu.'
      - text: 'eter dipentylowy'
        feedback: 'Eter jest produktem dehydratacji międzycząsteczkowej, a pytanie dotyczy dehydratacji wewnątrzcząsteczkowej (do alkenu).'
    explanation: 'W pentan-2-olu grupa $-\text{OH}$ jest przy C-2; sąsiedni C-3 ma $2$ atomy H, a C-1 aż $3$ atomy H – zgodnie z regułą Zajcewa produktem głównym jest bardziej podstawiony pent-2-en.'
  - question: 'Które stwierdzenie dotyczące zachowania **etanolu** wobec $\text{Na}$ oraz wodnego roztworu $\text{NaOH}$ jest prawdziwe?'
    options:
      - text: 'Etanol reaguje z metalicznym sodem (wydziela się $\text{H}_2$), ale nie reaguje z wodnym roztworem $\text{NaOH}$.'
        correct: true
      - text: 'Etanol reaguje zarówno z sodem, jak i z wodnym roztworem $\text{NaOH}$, tworząc etanolan sodu.'
        feedback: 'Etanol jest słabszym kwasem niż woda ($K_a \approx 10^{-16}$), więc nie ulega zobojętnieniu przez $\text{NaOH}$ (w wodzie etanolan sodu wręcz hydrolizuje z powrotem do etanolu i $\text{NaOH}$!).'
      - text: 'Etanol nie reaguje ani z sodem, ani z $\text{NaOH}$.'
        feedback: 'Metaliczny sód wypiera wodór z grupy $-\text{OH}$ etanolu.'
      - text: 'Wodny roztwór etanolu barwi fenoloftaleinę na malinowo ze względu na obecność grupy $-\text{OH}$.'
        feedback: 'Grupa $-\text{OH}$ w alkoholach jest związana kowalencyjnie z węglem i NIE dysocjuje na jony $\text{OH}^-$ – roztwór etanolu jest obojętny!'
    explanation: 'Etanol reaguje z aktywnymi metalami ($\text{Na}, \text{K}$), ale ma odczyn obojętny i nie reaguje z zasadą sodową.'
```

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Alkohole** mają grupę $-\text{OH}$ związaną z węglem $sp^3$ (stąd alkohol benzylowy to alkohol, nie fenol); ich **rzędowość ($1^\circ, 2^\circ, 3^\circ$)** wyznacza rzędowość węgla karbinolowego.
  - **Wiązania wodorowe** odpowiadają za wysokie $T_w$ i mieszalność z wodą niższych alkoholi oraz gwałtowny wzrost $T_w$ i lepkości wraz z liczbą grup $-\text{OH}$ (etanol $78\ ^\circ\text{C}$ < glikol etylenowy $197\ ^\circ\text{C}$ < glicerol $290\ ^\circ\text{C}$).
  - Alkohole mają w wodzie **odczyn obojętny i nie reagują z $\text{NaOH}$**, ale reagują z metalicznym **$\text{Na}$** (powstałe **alkoholany** hydrolizują w wodzie na silnie zasadowo), z **$\text{HCl}/\text{HBr}$** oraz ulegają estryfikacji (m.in. glicerol + $3\,\text{HNO}_3 \to$ triazotan(V) glicerolu).
  - **Dehydratacja** z $\text{H}_2\text{SO}_4$ w $140\ ^\circ\text{C}$ daje **eter**, a w $170\text{–}180\ ^\circ\text{C}$ (lub nad $\text{Al}_2\text{O}_3$) – **alken** zgodnie z **regułą Zajcewa** (produkt główny: alken bardziej podstawiony).
  - **Próba ze świeżo strąconym $\text{Cu(OH)}_2$** na zimno odróżnia alkohole polihydroksylowe z sąsiednimi grupami $-\text{OH}$ (**szafirowy roztwór**) od alkoholi monohydroksylowych (brak zmian).
```
