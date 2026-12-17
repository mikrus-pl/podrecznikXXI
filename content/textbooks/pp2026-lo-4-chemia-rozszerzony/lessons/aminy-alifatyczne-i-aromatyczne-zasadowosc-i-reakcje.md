---
title: "Aminy alifatyczne i aromatyczne oraz amidy: rzędowość, zasadowość i reakcje"
requirements: ["XVIII.1", "XVIII.2", "XVIII.3", "XVIII.4", "XVIII.5"]
minutes: 50
status: recenzja
goals:
  - 'sklasyfikujesz aminy na pierwszo-, drugo- i trzeciorzędowe oraz alifatyczne i aromatyczne, a także zapiszesz ich wzory elektronowe i nazwy,'
  - 'wyjaśnisz różnice w mocy zasadowej amin alifatycznych, amoniaku i aniliny, powołując się na efekt indukcyjny i sprzężenie wolnej pary elektronowej z pierścieniem,'
  - 'zapiszesz równania reakcji amin z wodą, kwasami nieorganicznymi i karboksylowymi, wypierania aminy z jej soli zasadą oraz redukcji nitrobenzenu do aniliny,'
  - 'porównasz budowę i właściwości amin oraz amidów (acetamid, mocznik, biuret, poliamidy) i rozwiążesz maturalne zadania obliczeniowe.'
keywords: [aminy, rzędowość amin, metyloamina, dimetyloamina, anilina, zasadowość amin, sole amoniowe, amidy, mocznik, biuret, nylon]
---

## Cząsteczki z zapachem ryb, barwniki anilinowe i nylon – chemia organicznego azotu

Dlaczego stara ryba pachnie tak charakterystycznie, a sok z cytryny potrafi błyskawicznie ten zapach zneutralizować? Za woń odpowiadają lotne, zasadowe pochodne amoniaku – **aminy** (głównie trimetyloamina). Kwas cytrynowy przekształca je w nielotne, bezwonne sole amoniowe. Ta sama grupa funkcyjna decyduje o działaniu leków (np. adrenaliny i leków przeciwhistaminowych), produkcji barwników z aniliny oraz syntezie włókien poliamidowych (nylonu).

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Zrozumienie zasadowości amin opiera się na wolnej parze elektronowej atomu azotu oraz na teorii kwasów i zasad.'
tabs:
  - label: 'Wolna para elektronowa azotu'
    text: 'Atom azotu w cząsteczce $\text{NH}_3$ ma $5$ elektronów walencyjnych: trzy tworzą wiązania $\text{N}-\text{H}$, a dwa pozostają jako **wolna para elektronowa**, która może przyłączyć proton $\text{H}^+$ wiązaniem koordynacyjnym.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-kowalencyjne-i-wzory-elektronowe
    linkLabel: 'Wróć do wzorów elektronowych (klasa I)'
  - label: 'Rozpoznawanie grup funkcyjnych'
    text: 'Grupa aminowa $-\text{NH}_2$ nadaje związkowi charakter zasadowy, w przeciwieństwie do kwasowej grupy karboksylowej $-\text{COOH}$.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/grupy-funkcyjne-i-klasy-zwiazkow
    linkLabel: 'Wróć do grup funkcyjnych (klasa II)'
  - label: 'Kwasy karboksylowe'
    text: 'Kwasy karboksylowe reagują z zasadami i aminami, tworząc sole, a po ogrzaniu z aminami dają amidy.'
    link: /lekcja/pp2026-lo-3-chemia-podstawowy/kwasy-karboksylowe-i-tluszczowe
    linkLabel: 'Wróć do kwasów karboksylowych (klasa III)'
```

## Klasyfikacja, budowa i nazewnictwo amin

**Aminy** to organiczne pochodne amoniaku ($\text{NH}_3$), w których jeden, dwa lub wszystkie trzy atomy wodoru zostały zastąpione grupami węglowodorowymi (alkilowymi $\text{R}-$ albo arylowymi $\text{Ar}-$).

```scene
model: chemia/rzedowosc-amin
title: Ile atomów węgla łączy się bezpośrednio z azotem?
caption: Obróć model przeciągnięciem. Policz wiązania N–C, potem dotknij niebieskiego atomu N lub włącz podświetlenie.
height: 444
controls:
  - id: zwiazek
    label: Cząsteczka
    type: choice
    value: 1
    options:
      - { value: 0, label: NH₃ }
      - { value: 1, label: CH₃NH₂ }
      - { value: 2, label: (CH₃)₂NH }
      - { value: 3, label: (CH₃)₃N }
      - { value: 4, label: (CH₃)₃C–NH₂ }
  - { id: sasiedzi, label: Pokaż wiązania N–C, type: toggle, value: false }
steps:
  - title: Od amoniaku do aminy
    text: 'Porównaj **NH₃** z **CH₃NH₂**. W miejscu jednego atomu wodoru przy azocie pojawiła się grupa metylowa. Policz teraz atomy węgla bezpośrednio połączone z N.'
    state: { zwiazek: 1, sasiedzi: false }
  - title: Dwa wiązania N–C
    text: 'W dimetyloaminie dwie grupy metylowe łączą się z azotem. Na modelu znajdź jeszcze jeden atom wodoru połączony bezpośrednio z N.'
    state: { zwiazek: 2, sasiedzi: true }
  - title: Trzy grupy przy azocie
    text: 'W trimetyloaminie wszystkie trzy wiązania azotu prowadzą do atomów węgla. To amina **III-rzędowa**.'
    state: { zwiazek: 3, sasiedzi: true }
  - title: Cztery węgle, ale który rząd?
    text: 'W tert-butyloaminie są cztery atomy C. Ile z nich ma własne wiązanie z azotem? Sprawdź odpowiedź, podświetlając wiązania **N–C**.'
    state: { zwiazek: 4, sasiedzi: false }
```

```callout
kind: definicja
title: 'Rzędowość amin – nie myl jej z rzędowością alkoholi!'
text: |
  **Rzędowość aminy** określa liczba atomów węgla (grup węglowodorowych) związanych **bezpośrednio z atomem azotu**:
  - **amina pierwszorzędowa (I-rz.)**: $\text{R}-\text{NH}_2$ (1 grupa węglowodorowa przy $\text{N}$),
  - **amina drugorzędowa (II-rz.)**: $\text{R}_1-\text{NH}-\text{R}_2$ (2 grupy węglowodorowe przy $\text{N}$),
  - **amina trzeciorzędowa (III-rz.)**: $\text{R}_1\text{R}_2\text{R}_3\text{N}$ (3 grupy węglowodorowe przy $\text{N}$).

  *Pułapka maturalna:* w alkoholach o rzędowości decyduje rzędowość atomu węgla z grupą $-\text{OH}$. Dlatego *tert*-butanol $(\text{CH}_3)_3\text{C}-\text{OH}$ to alkohol **III-rzędowy**, ale *tert*-butyloamina $(\text{CH}_3)_3\text{C}-\text{NH}_2$ to amina **I-rzędowa** (do atomu azotu przyłączony jest tylko jeden atom węgla!).
```

Ze względu na rodzaj podstawnika przy atomie azotu rozróżniamy:
- **aminy alifatyczne** – przy atomie azotu występują wyłącznie łańcuchy alifatyczne (np. metyloamina $\text{CH}_3\text{NH}_2$, etyloamina $\text{C}_2\text{H}_5\text{NH}_2$, dimetyloamina $(\text{CH}_3)_2\text{NH}$, trimetyloamina $(\text{CH}_3)_3\text{N}$);
- **aminy aromatyczne** – atom azotu jest połączony **bezpośrednio z pierścieniem aromatycznym** (najważniejszy przedstawiciel: **fenyloamina**, czyli **anilina** $\text{C}_6\text{H}_5\text{NH}_2$).

| Wzór półstrukturalny | Nazwa zwyczajowa / półsystematyczna | Nazwa systematyczna (IUPAC) | Rzędowość i typ | Stan skupienia ($20\,^\circ\text{C}$) |
| :--- | :--- | :--- | :--- | :--- |
| $\text{CH}_3\text{NH}_2$ | metyloamina | metanoamina | I-rz., alifatyczna | gaz (zapach ryb/amoniaku) |
| $\text{CH}_3\text{CH}_2\text{NH}_2$ | etyloamina | etanoamina | I-rz., alifatyczna | gaz ($T_w \approx 17\,^\circ\text{C}$) |
| $(\text{CH}_3)_2\text{NH}$ | dimetyloamina | *N*-metylometanoamina | II-rz., alifatyczna | gaz ($T_w \approx 7\,^\circ\text{C}$) |
| $(\text{CH}_3)_3\text{N}$ | trimetyloamina | *N,N*-dimetylometanoamina | III-rz., alifatyczna | gaz ($T_w \approx 3\,^\circ\text{C}$) |
| $\text{C}_6\text{H}_5\text{NH}_2$ | anilina (fenyloamina) | benzenoamina | I-rz., aromatyczna | oleista, toksyczna ciecz ($T_w \approx 184\,^\circ\text{C}$) |

### Budowa elektronowa i właściwości fizyczne

W amoniaku ($\text{NH}_3$) i aminach alifatycznych atom azotu wykazuje hybrydyzację **$sp^3$**, a cząsteczka wokół azotu ma kształt **piramidy trygonalnej** (kąty wiązań ok. $107^\circ$). Wzór elektronowy kreskowy pokazuje trzy pojedyncze wiązania kowalencyjne ($\sigma$) oraz jedną **wolną parę elektronową** na atomie azotu:

$$
\text{H}-\overset{\text{..}}{\underset{\text{H}}{\text{N}}}-\text{H} \qquad\text{oraz}\qquad \text{CH}_3-\overset{\text{..}}{\underset{\text{H}}{\text{N}}}-\text{H}
$$

Ta wolna para elektronowa odpowiada za dwa kluczowe fakty:
1. **Wiązania wodorowe i rozpuszczalność:** aminy I- i II-rzędowe mają atomy wodoru związane z silnie elektroujemnym azotem ($\text{N}-\text{H}$), więc tworzą między sobą wiązania wodorowe. Dlatego metyloamina i etyloamina mają wyższe temperatury wrzenia niż izomeryczne aminy III-rzędowe (np. propanoamina $T_w = 48\,^\circ\text{C}$ vs izomeryczna trimetyloamina $T_w = 3\,^\circ\text{C}$, bo trimetyloamina nie ma wiązań $\text{N}-\text{H}$). Małe aminy alifatyczne dobrze rozpuszczają się w wodzie (tworzą wiązania wodorowe z $\text{H}_2\text{O}$).
2. **Słaba rozpuszczalność aniliny w wodzie:** duży, hydrofobowy pierścień benzenowy utrudnia mieszanie się z wodą ($S \approx 3{,}6\ \text{g}/100\ \text{g}\ \text{H}_2\text{O}$). Czysta anilina jest bezbarwną, oleistą cieczą o gęstości nieco większej od wody ($1{,}02\ \text{g/cm}^3$), lecz na powietrzu szybko utlenia się i ciemnieje (do brunatnej).

## Zasadowość amin – dlaczego dimetyloamina wygrywa, a anilina przegrywa?

Wszystkie aminy, podobnie jak amoniak, są **zasadami Brønsteda-Lowry'ego** – za pomocą wolnej pary elektronowej na atomie azotu przyłączają proton $\text{H}^+$. Im większa gęstość elektronowa skupiona na atomie azotu, tym łatwiej wiąże on proton i tym **mocniejszą zasadą** jest amina (tym większa stała dysocjacji zasadowej $K_b$).

```scene
model: chemia/zasadowosc-amin
title: Kiedy wolna para może związać proton?
caption: Wybierz zasadę i przyłącz proton. Każda kolejna kreska skali oznacza dziesięciokrotny wzrost stałej zasadowości.
height: 478
controls:
  - id: zasada
    label: Zasada
    type: choice
    value: 3
    options:
      - { value: 0, label: NH₃ }
      - { value: 1, label: CH₃NH₂ }
      - { value: 2, label: (CH₃)₂NH }
      - { value: 3, label: C₆H₅NH₂ }
  - { id: proton, label: Przyłącz proton H⁺, type: toggle, value: false }
steps:
  - title: Anilina i pierścień
    text: 'Dwie kropki oznaczają wolną parę azotu. W anilinie część gęstości elektronowej tej pary jest rozłożona także w pierścieniu. Zielona poświata ilustruje to sprzężenie umownie.'
    state: { zasada: 3, proton: false }
  - title: Co zmienia proton?
    text: 'Para utworzyła nowe wiązanie **N–H**. Po przyłączeniu protonu azot ma ładunek dodatni i traci możliwość sprzężenia wolnej pary z pierścieniem. To jedna z przyczyn słabszej zasadowości aniliny. Skala nadal opisuje wyjściową zasadę.'
    state: { zasada: 3, proton: true }
  - title: Zamiast pierścienia
    text: 'W metyloaminie grupa metylowa zwiększa gęstość elektronową przy azocie. Przełącz na amoniak, a potem wróć do metyloaminy. Jak daleko przesuwa się punkt na skali?'
    state: { zasada: 1, proton: false }
  - title: Porównaj wszystkie cztery
    text: 'Dimetyloamina ma największą stałą zasadowości w tym zestawie. Porównaj ją z metyloaminą i aniliną. W wodzie o sile zasady współdecyduje też oddziaływanie jonów z wodą.'
    state: { zasada: 2, proton: false }
```

```steps
title: 'Jak zmienia się zasadowość w szeregu: dimetyloamina > metyloamina > amoniak > anilina?'
done: 'Rozumiem wpływ efektu indukcyjnego i sprzężenia na moc zasadową amin!'
steps:
  - title: 'Punkt odniesienia: amoniak (NH₃)'
    text: 'W amoniaku atom azotu jest związany z trzema atomami wodoru. Jego stała dysocjacji zasadowej w $25\,^\circ\text{C}$ wynosi $K_b = 1{,}8 \cdot 10^{-5}$. To nasz punkt zerowy na skali zasadowości.'
  - title: 'Efekt indukcyjny (+I) w metyloaminie (CH₃NH₂)'
    text: 'Grupa metylowa $-\text{CH}_3$ „popycha” gęstość elektronową w stronę atomu azotu (**dodatni efekt indukcyjny $+I$**). Na azocie rośnie gęstość elektronowa, więc wolna para chętniej wiąże proton $\text{H}^+$. Stała zasadowości rośnie ok. $24$-krotnie: $K_b = 4{,}4 \cdot 10^{-4}$.'
  - title: 'Dwie grupy alkilowe: dimetyloamina ((CH₃)₂NH)'
    text: 'Dwie grupy metylowe dają jeszcze silniejszy efekt $+I$, a jednocześnie kation $(\text{CH}_3)_2\text{NH}_2^+$ ma dwa atomy $\text{H}$ przy azocie i dobrze stabilizuje się w wodzie przez wiązania wodorowe. Efekt: dimetyloamina jest jeszcze silniejszą zasadą ($K_b = 5{,}4 \cdot 10^{-4}$).'
  - title: 'Ciekawostka rozszerzona: dlaczego trimetyloamina w wodzie nieco słabnie?'
    text: 'W fazie gazowej zasadowość rośnie monotonicznie: $\text{NH}_3 < \text{CH}_3\text{NH}_2 < (\text{CH}_3)_2\text{NH} < (\text{CH}_3)_3\text{N}$. Jednak w roztworze wodnym kation $(\text{CH}_3)_3\text{NH}^+$ jest gorzej hydratowany (ma tylko jeden atom $\text{H}$ przy $\text{N}$ i duże grupy metylowe), dlatego w wodzie trimetyloamina ($K_b = 6{,}3 \cdot 10^{-5}$) jest słabszą zasadą od dimetyloaminy i metyloaminy – choć nadal mocniejszą od $\text{NH}_3$.'
  - title: 'Sprzężenie z pierścieniem w anilinie (C₆H₅NH₂)'
    text: 'W anilinie wolna para elektronowa atomu azotu **delokalizuje się (sprzęga)** ze zdelokalizowanym układem elektronów $\pi$ pierścienia benzenowego. Gęstość elektronowa ucieka z azotu w głąb pierścienia! Dostępność wolnej pary dla protonu drastycznie spada, więc anilina jest wyjątkowo słabą zasadą ($K_b = 4{,}3 \cdot 10^{-10}$, ok. $40\,000$ razy słabszą od amoniaku!).'
```

Zestawienie zapamiętaj w postaci klasycznego szeregu malejącej mocy zasadowej w wodzie:

$$
(\text{CH}_3)_2\text{NH} > \text{CH}_3\text{NH}_2 > \text{NH}_3 \gg \text{C}_6\text{H}_5\text{NH}_2
$$

```callout
kind: wskazowka
title: 'Obowiązkowe doświadczenie nr 36: badanie odczynu wodnych roztworów amin i acetamidu'
text: |
  Do trzech probówek wprowadzamy wodne roztwory: (1) metyloaminy (lub etyloaminy), (2) aniliny (roztwór nasycony) oraz (3) acetamidu $\text{CH}_3\text{CONH}_2$, a następnie dodajemy kilka kropli fenoloftaleiny (lub badamy uniwersalnym papierkiem wskaźnikowym).
  - **Probówka 1 (amina alifatyczna):** fenoloftaleina barwi się intensywnie na **malinowo** ($\text{pH} > 10$) – wyraźny odczyn zasadowy.
  - **Probówka 2 (anilina):** fenoloftaleina pozostaje **bezbarwna** albo różowieje ledwo widocznie – odczyn jest bardzo słabo zasadowy (nawet roztwór nasycony ma $\text{pH}$ najwyżej ok. $9$, a rozcieńczony – niższe), czyli na samej granicy zakresu zmiany barwy fenoloftaleiny ($8{,}2\text{–}10$). Uwaga: mimo to anilina **reaguje** z mocnymi kwasami!
  - **Probówka 3 (acetamid):** roztwór ma odczyn **obojętny** ($\text{pH} \approx 7$) – amidy w wodzie nie wykazują właściwości zasadowych!
```

## Reakcje amin i otrzymywanie aniliny

### 1. Reakcja z wodą (dysocjacja zasadowa)

$$
\text{CH}_3\text{NH}_2 + \text{H}_2\text{O} \rightleftharpoons \text{CH}_3\text{NH}_3^+ + \text{OH}^-
$$

$$
(\text{CH}_3)_2\text{NH} + \text{H}_2\text{O} \rightleftharpoons (\text{CH}_3)_2\text{NH}_2^+ + \text{OH}^-
$$

W równowadze tej amina pełni rolę zasady Brønsteda-Lowry'ego, a kation alkiloamoniowy ($\text{CH}_3\text{NH}_3^+$) jest sprzężonym z nią kwasem.

### 2. Reakcje z kwasami nieorganicznymi i wypieranie wolnej aminy przez NaOH

Zarówno aminy alifatyczne, jak i słabo zasadowa anilina reagują z mocnymi kwasami (np. $\text{HCl}$, $\text{H}_2\text{SO}_4$), tworząc krystaliczne, **dobrze rozpuszczalne w wodzie sole amoniowe**:

$$
\text{CH}_3\text{NH}_2 + \text{HCl} \rightarrow [\text{CH}_3\text{NH}_3]^+\text{Cl}^- \quad (\text{chlorek metyloamoniowy})
$$

$$
\text{C}_6\text{H}_5\text{NH}_2 + \text{HCl} \rightarrow [\text{C}_6\text{H}_5\text{NH}_3]^+\text{Cl}^- \quad (\text{chlorek fenyloamoniowy / aniliniowy})
$$

Jeśli do słabo rozpuszczalnej w wodzie aniliny dodasz kwas solny, krople aniliny znikają i powstaje klarowny roztwór jej soli! Proces ten jest całkowicie odwracalny: dodanie mocnej zasady ($\text{NaOH}$) **wypiera** słabszą zasadę (wolną aminę) z jej soli:

$$
[\text{C}_6\text{H}_5\text{NH}_3]^+\text{Cl}^- + \text{NaOH} \rightarrow \text{C}_6\text{H}_5\text{NH}_2 + \text{NaCl} + \text{H}_2\text{O}
$$

$$
\text{C}_6\text{H}_5\text{NH}_3^+ + \text{OH}^- \rightarrow \text{C}_6\text{H}_5\text{NH}_2 + \text{H}_2\text{O}
$$

W probówce ponownie pojawia się zmętnienie i oleiste krople aniliny! To podstawowy laboratoryjny sposób oddzielania aniliny od obojętnych węglowodorów (np. benzenu) albo kwasowego fenolu.

### 3. Reakcje z kwasami karboksylowymi – droga do amidów

W temperaturze pokojowej amina i kwas karboksylowy reagują jak zasada z kwasem, tworząc sól amoniową. Dopiero **ogrzewanie** tej soli powoduje oderwanie cząsteczki wody i powstanie **amidu**:

$$
\text{CH}_3\text{COOH} + \text{CH}_3\text{NH}_2 \rightarrow \text{CH}_3\text{COO}^-{}^+\text{H}_3\text{NCH}_3 \xrightarrow{T} \text{CH}_3\text{CONHCH}_3 + \text{H}_2\text{O}
$$

### 4. Otrzymywanie amin – alkilowanie amoniaku i redukcja nitrobenzenu

- **Aminy alifatyczne** otrzymuje się m.in. w reakcji halogenoalkanów z amoniakiem, a następnie działając zasadą na powstałą sól:

$$
\text{CH}_3\text{Cl} + \text{NH}_3 \rightarrow [\text{CH}_3\text{NH}_3]\text{Cl} \xrightarrow{+\,\text{NaOH}} \text{CH}_3\text{NH}_2\uparrow + \text{NaCl} + \text{H}_2\text{O}
$$

- **Anilinę** otrzymuje się klasycznie przez **redukcję nitrobenzenu** (np. opiłkami żelaza w obecności kwasu solnego – metoda Zininia/Béchampa):

$$
\text{C}_6\text{H}_5\text{NO}_2 + 6\,[\text{H}] \xrightarrow{\text{Fe}/\text{HCl}} \text{C}_6\text{H}_5\text{NH}_2 + 2\,\text{H}_2\text{O}
$$

W środowisku kwasu solnego produktem bezpośrednim jest rozpuszczalny chlorek aniliniowy, z którego wolną anilinę uwalnia się dodatkiem $\text{NaOH}$ (dokładny bilans redoks znajdziesz w Przykładzie 3).

### 5. Reakcja aniliny z wodą bromową

Ze względu na silnie aktywujący wpływ grupy $-\text{NH}_2$ (kierującej w położenia *orto* i *para*), anilina – podobnie jak fenol – reaguje natychmiast z wodą bromową **bez katalizatora**, dając biały osad **2,4,6-tribromoaniliny** i kwas bromowodorowy:

$$
\text{C}_6\text{H}_5\text{NH}_2 + 3\,\text{Br}_2 \rightarrow \text{C}_6\text{H}_2\text{Br}_3\text{NH}_2\downarrow + 3\,\text{HBr}
$$

## Amidy: acetamid, mocznik, biuret i poliamidy (nylon)

**Amidy** są pochodnymi kwasów karboksylowych, w których grupę $-\text{OH}$ zastąpiono grupą $-\text{NH}_2$ (lub $-\text{NHR}$, $-\text{NR}_2$). W przeciwieństwie do amin, **amidy mają w wodzie odczyn obojętny** – silnie elektroujemny atom tlenu grupy karbonylowej ($\text{C}=\text{O}$) przyciąga (sprzęga) wolną parę elektronową atomu azotu, przez co azot traci zdolność przyłączania protonów $\text{H}^+$.

Najważniejszym amidem w przyrodzie i przemyśle jest **mocznik** (karbamid, $\text{CO(NH}_2)_2$) – **diamid kwasu węglowego** ($\text{H}_2\text{CO}_3$). Był to pierwszy związek organiczny zsyntetyzowany z substratów nieorganicznych (Friedrich Wöhler, 1828). Jest produktem końcowym przemian białek u ssaków (wydalanym z moczem) oraz kluczowym nawozem azotowym (ok. $46{,}7\%$ masowego azotu!).

- **Synteza przemysłowa mocznika** (wysoka temperatura i ciśnienie):

$$
2\,\text{NH}_3 + \text{CO}_2 \xrightarrow{T,\ p} \text{CO(NH}_2)_2 + \text{H}_2\text{O}
$$

- **Hydroliza mocznika** (w glebie z udziałem enzymu ureazy lub przy ogrzewaniu w wodzie):

$$
\text{CO(NH}_2)_2 + \text{H}_2\text{O} \xrightarrow{T} \text{CO}_2\uparrow + 2\,\text{NH}_3\uparrow \qquad\text{(w roztworze powstaje }(\text{NH}_4)_2\text{CO}_3\text{)}
$$

- **Termiczna kondensacja mocznika do biuretu** (ogrzewanie stałego mocznika powyżej $150\,^\circ\text{C}$):

$$
2\,\text{H}_2\text{N}-\text{CO}-\text{NH}_2 \xrightarrow{T} \text{H}_2\text{N}-\text{CO}-\text{NH}-\text{CO}-\text{NH}_2 + \text{NH}_3\uparrow
$$

Powstały **biuret** zawiera dwa ugrupowania amidowe i z wodorotlenkiem miedzi(II) w środowisku zasadowym tworzy charakterystyczny fioletowy kompleks – stąd nazwa **reakcji biuretowej**, którą wykorzystasz do wykrywania wiązań peptydowych w białkach!

- **Poliamidy (np. nylon-6,6):** powstają w reakcji **polikondensacji** kwasów dikarboksylowych z diaminami (np. kwasu heksanodiowego / adypinowego z heksano-1,6-diaminą). Mer polimeru łączą trwałe wiązania amidowe $-\text{CO}-\text{NH}-$:

$$
n\,\text{HOOC}-(\text{CH}_2)_4-\text{COOH} + n\,\text{H}_2\text{N}-(\text{CH}_2)_6-\text{NH}_2 \rightarrow -[\text{OC}-(\text{CH}_2)_4-\text{CONH}-(\text{CH}_2)_6-\text{NH}]_n- + 2n\,\text{H}_2\text{O}
$$

## Przykłady obliczeniowe i problemowe krok po kroku

```derivation
title: 'Przykład 1 – Obliczanie pH wodnego roztworu metyloaminy'
intro: 'Oblicz $\text{pH}$ wodnego roztworu metyloaminy ($\text{CH}_3\text{NH}_2$) o stężeniu $c = 0{,}20\ \text{mol/dm}^3$ w temperaturze $25\,^\circ\text{C}$. Stała dysocjacji zasadowej metyloaminy wynosi $K_b = 4{,}4 \cdot 10^{-4}$.'
task: '\text{pH}\text{ roztworu }\text{CH}_3\text{NH}_2\ (c = 0{,}20\ \text{mol/dm}^3,\ K_b = 4{,}4 \cdot 10^{-4}) = ?'
idea: 'Zapisz równanie dysocjacji zasadowej, sprawdź warunek uproszczenia $\frac{c}{K_b} \ge 400$, oblicz $[\text{OH}^-]$, następnie $\text{pOH}$ i na końcu $\text{pH} = 14 - \text{pOH}$.'
steps:
  - eq: '\text{CH}_3\text{NH}_2 + \text{H}_2\text{O} \rightleftharpoons \text{CH}_3\text{NH}_3^+ + \text{OH}^-'
    op: 'Zapisujemy wyrażenie na stałą zasadowości $K_b$ i sprawdzamy możliwość uproszczenia'
  - eq: '\frac{c}{K_b} = \frac{0{,}20}{4{,}4 \cdot 10^{-4}} \approx 455 > 400'
    op: 'Warunek jest spełniony, więc stosujemy wzór uproszczony $[\text{OH}^-] = \sqrt{K_b \cdot c}$'
    why: 'Gdy $\frac{c}{K_b} \ge 400$, stopień dysocjacji $\alpha$ nie przekracza $5\%$, więc w mianowniku wyrażenia na $K_b$ można pominąć ubytek stężenia zasady: $c - [\text{OH}^-] \approx c$.'
  - eq: '[\text{OH}^-] = \sqrt{4{,}4 \cdot 10^{-4} \cdot 0{,}20}\ \frac{\text{mol}}{\text{dm}^3} = \sqrt{88 \cdot 10^{-6}}\ \frac{\text{mol}}{\text{dm}^3} \approx 9{,}38 \cdot 10^{-3}\ \frac{\text{mol}}{\text{dm}^3}'
    op: 'Obliczamy $\text{pOH} = -\log[\text{OH}^-]$'
  - eq: '\text{pOH} = -\log(9{,}38 \cdot 10^{-3}) = 3 - \log(9{,}38) \approx 3 - 0{,}97 = 2{,}03'
    op: 'Korzystamy z zależności $\text{pH} + \text{pOH} = 14{,}00$ w $25\,^\circ\text{C}$'
  - eq: '\text{pH} = 14{,}00 - 2{,}03 = 11{,}97'
final: '\text{pH} \approx 11{,}97'
result: 'Roztwór metyloaminy o stężeniu $0{,}20\ \text{mol/dm}^3$ ma wyraźny odczyn zasadowy ($\text{pH} \approx 12$), dlatego barwi fenoloftaleinę na malinowo.'
```

```derivation
title: 'Przykład 2 – Stechiometria otrzymywania aniliny z nitrobenzenu'
intro: 'Z $24{,}6\ \text{g}$ nitrobenzenu otrzymano anilinę w reakcji redukcji z wydajnością $W = 80\%$. Oblicz masę otrzymanej aniliny. ($M_{\text{C}} = 12\ \text{g/mol}$, $M_{\text{H}} = 1\ \text{g/mol}$, $M_{\text{N}} = 14\ \text{g/mol}$, $M_{\text{O}} = 16\ \text{g/mol}$).'
task: 'm(\text{C}_6\text{H}_5\text{NH}_2)\text{ z }24{,}6\ \text{g}\ \text{C}_6\text{H}_5\text{NO}_2\ (W = 80\%) = ?'
idea: 'Z $1\ \text{mol}$ nitrobenzenu teoretycznie powstaje $1\ \text{mol}$ aniliny; przelicz masę nitrobenzenu na mole, uwzględnij wydajność $80\%$ i pomnóż przez masę molową aniliny.'
steps:
  - eq: 'M(\text{C}_6\text{H}_5\text{NO}_2) = 6 \cdot 12 + 5 \cdot 1 + 14 + 2 \cdot 16 = 123\ \frac{\text{g}}{\text{mol}}'
    op: 'Obliczamy liczbę moli użytego nitrobenzenu'
  - eq: 'n(\text{C}_6\text{H}_5\text{NO}_2) = \frac{24{,}6\ \text{g}}{123\ \text{g/mol}} = 0{,}20\ \text{mol}'
    op: 'Wyznaczamy teoretyczną i rzeczywistą liczbę moli aniliny (stosunek molowy $1:1$)'
  - eq: 'n_{\text{rzecz}}(\text{C}_6\text{H}_5\text{NH}_2) = 0{,}20\ \text{mol} \cdot 0{,}80 = 0{,}16\ \text{mol}'
    op: 'Obliczamy masę molową aniliny i jej masę rzeczywistą'
  - eq: 'M(\text{C}_6\text{H}_5\text{NH}_2) = 6 \cdot 12 + 7 \cdot 1 + 14 = 93\ \frac{\text{g}}{\text{mol}}'
    op: 'Mnożymy liczbę moli przez masę molową'
  - eq: 'm(\text{C}_6\text{H}_5\text{NH}_2) = 0{,}16\ \text{mol} \cdot 93\ \frac{\text{g}}{\text{mol}} = 14{,}88\ \text{g}'
final: 'm(\text{C}_6\text{H}_5\text{NH}_2) = 14{,}88\ \text{g}'
```

```derivation
title: 'Przykład 3 – Bilans elektronowo-jonowy redukcji nitrobenzenu żelazem w kwasie solnym'
intro: 'Zbilansuj równanie reakcji redukcji nitrobenzenu żelazem w nadmiarze kwasu solnego do chlorku fenyloamoniowego i chlorku żelaza(II).'
task: '\text{C}_6\text{H}_5\text{NO}_2 + \text{Fe} + \text{HCl} \rightarrow [\text{C}_6\text{H}_5\text{NH}_3]\text{Cl} + \text{FeCl}_2 + \text{H}_2\text{O}'
idea: 'Ustal zmianę stopnia utlenienia atomu azotu ($+\text{III} \to -\text{III}$, przyjęcie $6\,\text{e}^-$) oraz żelaza ($0 \to +\text{II}$, oddanie $2\,\text{e}^-$), wyrównaj ładunek jonami $\text{H}^+$, a atomy tlenu cząsteczkami $\text{H}_2\text{O}$.'
steps:
  - eq: '\text{Redukcja: }\text{C}_6\text{H}_5\text{NO}_2 + 7\,\text{H}^+ + 6\,\text{e}^- \rightarrow \text{C}_6\text{H}_5\text{NH}_3^+ + 2\,\text{H}_2\text{O}'
    op: 'Zapisujemy proces utleniania żelaza i mnożymy go przez $3$, aby wyrównać liczbę elektronów'
    why: 'W grupie $-\text{NO}_2$ atom azotu ma stopień utlenienia $+\text{III}$ (bo dwa atomy tlenu odbierają $4$ elektrony, a wiązanie $\text{C}-\text{N}$ jest spolaryzowane na korzyść azotu: $+4 - 1 = +3$), zaś w grupie $-\text{NH}_3^+$ ma stopień utlenienia $-\text{III}$. Różnica wynosi dokładnie $6$ elektronów.'
  - eq: '\text{Utlenianie: }\text{Fe} \rightarrow \text{Fe}^{2+} + 2\,\text{e}^- \quad \big|\cdot 3'
    op: 'Sumujemy równania połówkowe i skracamy elektrony'
  - eq: '\text{C}_6\text{H}_5\text{NO}_2 + 3\,\text{Fe} + 7\,\text{H}^+ \rightarrow \text{C}_6\text{H}_5\text{NH}_3^+ + 3\,\text{Fe}^{2+} + 2\,\text{H}_2\text{O}'
    op: 'Dopasowujemy jony przeciwne ($7\,\text{Cl}^-$), otrzymując pełny zapis cząsteczkowy'
  - eq: '\text{C}_6\text{H}_5\text{NO}_2 + 3\,\text{Fe} + 7\,\text{HCl} \rightarrow [\text{C}_6\text{H}_5\text{NH}_3]\text{Cl} + 3\,\text{FeCl}_2 + 2\,\text{H}_2\text{O}'
final: '\text{C}_6\text{H}_5\text{NO}_2 + 3\,\text{Fe} + 7\,\text{HCl} \rightarrow [\text{C}_6\text{H}_5\text{NH}_3]\text{Cl} + 3\,\text{FeCl}_2 + 2\,\text{H}_2\text{O}'
result: 'Sprawdzenie bilansu: $6\,\text{C}$, $12\,\text{H}$, $1\,\text{N}$, $2\,\text{O}$, $3\,\text{Fe}$ i $7\,\text{Cl}$ po obu stronach równania.'
```

## Ćwiczenia samodzielne

```reveal
title: 'Ćwiczenie 1 – Rzędowość i nazwy amin'
prompt: 'Określ rzędowość i podaj nazwy systematyczne (IUPAC) dwóch izomerycznych amin o wzorze sumarycznym $\text{C}_3\text{H}_9\text{N}$: a) $\text{CH}_3-\text{CH}(\text{NH}_2)-\text{CH}_3$, b) $\text{CH}_3-\text{NH}-\text{CH}_2-\text{CH}_3$.'
hint: 'Policz, ile atomów węgla łączy się BEZPOŚREDNIO z atomem azotu – nie patrz na rozgałęzienie łańcucha węglowego!'
parts:
  - label: 'a) Izopropyloamina'
    task: '\text{CH}_3-\text{CH}(\text{NH}_2)-\text{CH}_3'
    idea: 'Z atomem azotu połączony jest tylko jeden atom węgla (C-2 w łańcuchu propanu), więc to amina pierwszorzędowa.'
    steps:
      - eq: '\text{liczba grup przy N} = 1 \implies \text{amina I-rzędowa}'
        op: 'Nadajemy nazwę IUPAC od najdłuższego łańcucha (propan) z lokantem grupy $-\text{NH}_2$'
    final: '\text{propano-2-amina (amina I-rzędowa)}'
  - label: 'b) Etylometyloamina'
    task: '\text{CH}_3-\text{NH}-\text{CH}_2-\text{CH}_3'
    idea: 'Do atomu azotu przyłączone są dwie grupy alkilowe (etylowa i metylowa), więc to amina drugorzędowa.'
    steps:
      - eq: '\text{liczba grup przy N} = 2 \implies \text{amina II-rzędowa}'
        op: 'Dłuższy łańcuch (etan) stanowi rdzeń nazwy, a podstawnik przy azocie oznaczamy przedrostkiem N-'
    final: '\text{N-metyloetanoamina (amina II-rzędowa)}'
```

```reveal
title: 'Ćwiczenie 2 – Rozdzielanie mieszaniny benzenu i aniliny'
prompt: 'Zaprojektuj dwuetapowy sposób chemicznego wydzielenia czystej aniliny z jej ciekłej mieszaniny z benzenem. Zapisz równania zachodzących reakcji w formie cząsteczkowej.'
hint: 'Wykorzystaj zasadowy charakter aniliny, rozpuszczalność jej soli w wodzie oraz brak reakcji benzenu z kwasem solnym.'
idea: 'Przeprowadź anilinę do fazy wodnej jako sól za pomocą $\text{HCl(aq)}$, oddziel górną warstwę benzenu w rozdzielaczu, a następnie wypieraj anilinę z fazy wodnej roztworem $\text{NaOH}$.'
steps:
  - eq: '\text{C}_6\text{H}_5\text{NH}_2 + \text{HCl} \rightarrow [\text{C}_6\text{H}_5\text{NH}_3]^+\text{Cl}^-'
    op: 'Oddzielamy warstwę organiczną (benzen) od wodnego roztworu soli aniliniowej i dodajemy $\text{NaOH(aq)}$'
    why: 'Benzen nie reaguje z $\text{HCl(aq)}$ i nie rozpuszcza się w wodzie, natomiast chlorek aniliniowy ma budowę jonową i przechodzi w całości do warstwy wodnej.'
  - eq: '[\text{C}_6\text{H}_5\text{NH}_3]^+\text{Cl}^- + \text{NaOH} \rightarrow \text{C}_6\text{H}_5\text{NH}_2 + \text{NaCl} + \text{H}_2\text{O}'
final: '\text{Etap 1: dodatek HCl(aq) i rozdział faz; Etap 2: dodatek NaOH(aq) do fazy wodnej}'
result: 'Po zalkalizowaniu fazy wodnej wolna anilina wydziela się jako oddzielna warstwa oleistej cieczy.'
```

```reveal
title: 'Ćwiczenie 3 – Rozkład termiczny mocznika do biuretu'
prompt: 'Ogrzewano $30{,}0\ \text{g}$ czystego mocznika aż do całkowitego przekształcenia w biuret. Oblicz masę otrzymanego biuretu oraz objętość wydzielonego amoniaku w warunkach normalnych ($V_m = 22{,}4\ \text{dm}^3/\text{mol}$).'
hint: 'Zapisz zbilansowane równanie reakcji: z $2\ \text{mol}$ mocznika powstaje $1\ \text{mol}$ biuretu i $1\ \text{mol}$ $\text{NH}_3$.'
idea: 'Przelicz $30{,}0\ \text{g}$ mocznika na mole, a następnie zastosuj stosunek molowy $2:1:1$ do obliczenia masy biuretu i objętości $\text{NH}_3$.'
steps:
  - eq: '2\,\text{CO(NH}_2)_2 \xrightarrow{T} \text{H}_2\text{N}-\text{CO}-\text{NH}-\text{CO}-\text{NH}_2 + \text{NH}_3\uparrow'
    op: 'Obliczamy liczbę moli mocznika ($M = 60\ \text{g/mol}$)'
  - eq: 'n(\text{CO(NH}_2)_2) = \frac{30{,}0\ \text{g}}{60\ \text{g/mol}} = 0{,}50\ \text{mol}'
    op: 'Ze stechiometrii $2:1$ wyznaczamy liczbę moli biuretu i amoniaku'
  - eq: 'n(\text{biuret}) = n(\text{NH}_3) = \frac{0{,}50\ \text{mol}}{2} = 0{,}25\ \text{mol}'
    op: 'Obliczamy masę biuretu ($M(\text{C}_2\text{H}_5\text{N}_3\text{O}_2) = 103\ \text{g/mol}$) i objętość $\text{NH}_3$'
  - eq: 'm(\text{biuret}) = 0{,}25\ \text{mol} \cdot 103\ \frac{\text{g}}{\text{mol}} = 25{,}75\ \text{g}'
    op: 'Obliczamy objętość wydzielonego amoniaku'
  - eq: 'V(\text{NH}_3) = 0{,}25\ \text{mol} \cdot 22{,}4\ \frac{\text{dm}^3}{\text{mol}} = 5{,}6\ \text{dm}^3'
final: 'm(\text{biuret}) = 25{,}75\ \text{g},\quad V(\text{NH}_3) = 5{,}6\ \text{dm}^3'
```

## Utrwalenie zależności

```order
title: 'Szereg mocy zasadowej w roztworze wodnym'
task: 'Ułóż podane zasady w kolejności ROSNĄCEJ mocy zasadowej w wodzie (od najsłabszej na górze do najmocniejszej na dole).'
items:
  - 'anilina ($\text{C}_6\text{H}_5\text{NH}_2$, delokalizacja wolnej pary w pierścieniu)'
  - 'amoniak ($\text{NH}_3$, brak podstawników alkilowych)'
  - 'metyloamina ($\text{CH}_3\text{NH}_2$, jedna grupa o efekcie $+I$)'
  - 'dimetyloamina ($(\text{CH}_3)_2\text{NH}$, dwie grupy o efekcie $+I$ i dobra hydratacja kationu)'
```

```match
title: 'Dopasuj związek azotowy do jego cechy charakterystycznej'
pairs:
  - left: 'Anilina ($\text{C}_6\text{H}_5\text{NH}_2$)'
    right: 'Amina aromatyczna; z wodą bromową daje biały osad 2,4,6-tribromoaniliny'
  - left: 'Acetamid ($\text{CH}_3\text{CONH}_2$)'
    right: 'Amid kwasu octowego; jego wodny roztwór ma odczyn obojętny'
  - left: 'Mocznik ($\text{CO(NH}_2)_2$)'
    right: 'Diamid kwasu węglowego; po ogrzaniu przechodzi w biuret z wydzieleniem $\text{NH}_3$'
  - left: 'Chlorek metyloamoniowy ($[\text{CH}_3\text{NH}_3]\text{Cl}$)'
    right: 'Sól jonowa dobrze rozpuszczalna w wodzie; z $\text{NaOH}$ uwalnia gazową metyloaminę'
  - left: 'Nylon-6,6'
    right: 'Poliamid otrzymywany w polikondensacji kwasu dikarboksylowego i diaminy'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – aminy i amidy'
questions:
  - question: 'Który z poniższych związków jest aminą **pierwszorzędową**?'
    options:
      - text: '$(\text{CH}_3)_3\text{C}-\text{NH}_2$'
        correct: true
      - text: '$\text{CH}_3-\text{NH}-\text{C}_2\text{H}_5$'
        feedback: 'Do atomu azotu przyłączone są dwie grupy alkilowe – to amina drugorzędowa.'
      - text: '$(\text{CH}_3)_3\text{N}$'
        feedback: 'Do atomu azotu przyłączone są trzy grupy metylowe – to amina trzeciorzędowa.'
      - text: '$\text{C}_6\text{H}_5-\text{NH}-\text{CH}_3$'
        feedback: 'Atom azotu łączy się jednocześnie z pierścieniem fenylowym i grupą metylową – to amina drugorzędowa.'
    explanation: 'O rzędowości aminy decyduje liczba grup węglowodorowych przyłączonych bezpośrednio do atomu azotu, a nie rzędowość atomu węgla. W $(\text{CH}_3)_3\text{C}-\text{NH}_2$ azot wiąże tylko jeden atom węgla.'
  - question: 'Dlaczego anilina ($\text{C}_6\text{H}_5\text{NH}_2$) jest znacznie słabszą zasadą niż amoniak i metyloamina?'
    options:
      - text: 'Wolna para elektronowa atomu azotu ulega delokalizacji (sprzężeniu) z układem elektronów $\pi$ pierścienia benzenowego, co zmniejsza gęstość elektronową na azocie.'
        correct: true
      - text: 'Atom azotu w anilinie nie posiada wolnej pary elektronowej, ponieważ zużywa ją na wiązanie z pierścieniem.'
        feedback: 'Atom azotu nadal tworzy trzy wiązania $\sigma$ (jedno $\text{C}-\text{N}$ i dwa $\text{N}-\text{H}$) i ma wolną parę elektronową – jest ona jednak zdelokalizowana w pierścieniu.'
      - text: 'Pierścień benzenowy wywiera silny dodatni efekt indukcyjny $+I$, który odpycha protony $\text{H}^+$.'
        feedback: 'Dodatni efekt indukcyjny $+I$ zwiększa gęstość elektronową na azocie i wzmacnia zasadowość (jak w metyloaminie), a nie ją osłabia.'
      - text: 'Anilina w wodzie dysocjuje wyłącznie jak mocny kwas, oddając protony z pierścienia.'
        feedback: 'Anilina nie jest mocnym kwasem – jest bardzo słabą zasadą, która bez trudu tworzy sole z mocnymi kwasami takimi jak $\text{HCl}$.'
    explanation: 'Sprzężenie wolnej pary elektronowej azotu z pierścieniem aromatycznym obniża jej dostępność do wiązania protonu $\text{H}^+$ (stąd bardzo małe $K_b \approx 4{,}3 \cdot 10^{-10}$).'
  - question: 'Do trzech nieoznakowanych probówek zawierających wodne roztwory metyloaminy, acetamidu i chlorku aniliniowego dodano po kilka kropel roztworu fenoloftaleiny. Malinowe zabarwienie pojawiło się wyłącznie w probówce z:'
    options:
      - text: 'metyloaminą.'
        correct: true
      - text: 'acetamidem.'
        feedback: 'Acetamid jest amidem i jego wodny roztwór ma odczyn obojętny ($\text{pH} \approx 7$) – fenoloftaleina pozostaje bezbarwna.'
      - text: 'chlorkiem aniliniowym.'
        feedback: 'Chlorek aniliniowy $[\text{C}_6\text{H}_5\text{NH}_3]\text{Cl}$ jest solą słabej zasady i mocnego kwasu, więc ulega hydrolizie kationowej i ma odczyn kwasowy!'
      - text: 'metyloaminą oraz acetamidem.'
        feedback: 'Acetamid nie barwi fenoloftaleiny, ponieważ grupa karbonylowa wygasza zasadowość atomu azotu.'
    explanation: 'Tylko metyloamina ($\text{CH}_3\text{NH}_2$) daje wyraźnie zasadowy odczyn roztworu wodnego ($\text{pH} > 10$), powodując malinowe zabarwienie fenoloftaleiny.'
  - question: 'Jakie produkty powstają w reakcji chlorku fenyloamoniowego ($[\text{C}_6\text{H}_5\text{NH}_3]\text{Cl}$) z wodnym roztworem wodorotlenku sodu ($\text{NaOH}$)?'
    options:
      - text: 'anilina ($\text{C}_6\text{H}_5\text{NH}_2$), chlorek sodu ($\text{NaCl}$) i woda ($\text{H}_2\text{O}$)'
        correct: true
      - text: 'fenol ($\text{C}_6\text{H}_5\text{OH}$), amoniak ($\text{NH}_3$) i chlorek sodu ($\text{NaCl}$)'
        feedback: 'Mocna zasada w temperaturze pokojowej odbiera jedynie proton od kationu aniliniowego; wiązanie $\text{C}-\text{N}$ w pierścieniu aromatycznym nie pęka.'
      - text: 'nitrobenzen ($\text{C}_6\text{H}_5\text{NO}_2$), chlorek sodu ($\text{NaCl}$) i wodór ($\text{H}_2$)'
        feedback: 'Wodorotlenek sodu nie utlenia aniliny do nitrobenzenu – jest to prosta reakcja kwas–zasada.'
      - text: 'reakcja nie zachodzi, ponieważ sole aniliny są całkowicie trwałe w środowisku zasadowym.'
        feedback: 'Anilina jest bardzo słabą zasadą, dlatego mocna zasada ($\text{OH}^-$) natychmiast wypiera ją z jej soli.'
    explanation: 'Zachodzi reakcja wypierania słabszej zasady przez mocniejszą: $\text{C}_6\text{H}_5\text{NH}_3^+ + \text{OH}^- \rightarrow \text{C}_6\text{H}_5\text{NH}_2 + \text{H}_2\text{O}$.'
  - question: 'Które z poniższych stwierdzeń dotyczących mocznika ($\text{CO(NH}_2)_2$) jest **FAŁSZYWE**?'
    options:
      - text: 'Wodny roztwór mocznika barwi fenoloftaleinę intensywnie na malinowo, ponieważ cząsteczka zawiera aż dwie zasadowe grupy aminowe.'
        correct: true
      - text: 'Mocznik jest diamidem kwasu węglowego i zawiera ponad $46\%$ masowego azotu.'
        feedback: 'To zdanie jest prawdziwe: $M = 60\ \text{g/mol}$, $2 \cdot 14 / 60 \approx 46{,}7\%$ mas. azotu.'
      - text: 'Podczas ogrzewania stałego mocznika powstaje biuret i wydziela się gazowy amoniak.'
        feedback: 'To zdanie jest prawdziwe: $2\,\text{CO(NH}_2)_2 \xrightarrow{T} \text{H}_2\text{N}-\text{CO}-\text{NH}-\text{CO}-\text{NH}_2 + \text{NH}_3\uparrow$.'
      - text: 'W obecności wody i enzymu ureazy mocznik ulega hydrolizie z uwolnieniem $\text{NH}_3$ i $\text{CO}_2$.'
        feedback: 'To zdanie jest prawdziwe – właśnie dlatego mocznik sprawdza się jako nawóz azotowy przyswajalny przez rośliny.'
    explanation: 'Mocznik jest amidem (diamidem), a nie aminą – grupy $-\text{NH}_2$ są sprzężone z grupą karbonylową $\text{C}=\text{O}$, więc jego wodny roztwór w temperaturze pokojowej ma odczyn obojętny i nie barwi fenoloftaleiny.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: 'Podsumowanie'
text: |
  - **Rzędowość aminy** zależy wyłącznie od liczby grup węglowodorowych związanych z atomem azotu (I-, II- i III-rzędowe), a nie od rzędowości atomu węgla.
  - **Moc zasadowa w roztworze wodnym** maleje w szeregu: $(\text{CH}_3)_2\text{NH} > \text{CH}_3\text{NH}_2 > \text{NH}_3 \gg \text{C}_6\text{H}_5\text{NH}_2$ – grupy alkilowe wzmacniają zasadowość efektem $+I$, a pierścień benzenowy w anilinie ją wygasza przez delokalizację wolnej pary azotu.
  - Wszystkie aminy tworzą z mocnymi kwasami rozpuszczalne w wodzie **sole amoniowe**, z których wolną aminę można ponownie wyprzeć mocną zasadą ($\text{NaOH}$). Anilinę otrzymuje się przez redukcję nitrobenzenu ($\text{Fe}/\text{HCl}$).
  - **Amidy** (acetamid, mocznik, poliamidy takie jak nylon-6,6) zawierają ugrupowanie $-\text{CO}-\text{NH}-$ i w wodzie mają odczyn obojętny; ogrzewanie mocznika daje **biuret** i $\text{NH}_3$.
```
