---
title: 'Korozja elektrochemiczna metali, ochrona katodowa oraz ogniwa pierwotne, akumulatory i ogniwa paliwowe'
requirements: ["IX.5.a", "IX.5.b"]
minutes: 45
status: recenzja
goals:
  - wyjaśnisz mechanizm korozji elektrochemicznej stali i żeliwa (z depolaryzacją tlenową i wodorową) oraz rolę elektrolitu i porowatości rdzy,
  - porównasz działanie uszkodzonej powłoki anodowej (cynk na żelazie) i katodowej (cyna na żelazie) oraz wytłumaczysz zasadę ochrony protektorowej (katodowej) kadłubów statków,
  - opiszesz budowę, równania elektrodowe i zastosowania ogniwa Leclanchégo, akumulatora kwasowo-ołowiowego (rozładowanie i ładowanie), ogniw litowo-jonowych oraz wodorowych ogniw paliwowych,
  - wykonasz obliczenia stechiometryczne dla procesów korozyjnych oraz pracy akumulatora i ogniwa paliwowego.
keywords:
  - korozja elektrochemiczna
  - depolaryzacja tlenowa i wodorowa
  - powłoka anodowa i katodowa
  - ochrona protektorowa
  - ogniwo Leclanchégo
  - akumulator ołowiowy
  - ogniwo litowo-jonowe
  - ogniwo paliwowe
---

## Zarysowana puszka kontra zarysowana rynna: dlaczego cyna zdradza żelazo, a cynk oddaje za nie życie?

Zarysuj głęboko stalową rynnę pokrytą cynkiem (blachę ocynkowaną) i puszkę z blachy stalowej pokrytej cyną (blachę ocynowaną), a następnie zostaw obie na deszczu. Po kilku tygodniach w rysie na puszce pojawi się głęboki, rozległy wżer rdzy – rdzewieje ona **szybciej** niż goła stal! Tymczasem rysa na ocynkowanej rynnie długo pozostaje czysta i stal pod nią nie rdzewieje.

Ten pozornie zagadkowy kontrast, podobnie jak praca baterii w pilocie, akumulatora rozruchowego w samochodzie, ogniwa litowo-jonowego w smartfonie i ogniwa paliwowego w autobusie wodorowym, opiera się dokładnie na tym samym prawie elektrochemii: **tworzeniu ogniw galwanicznych i porównaniu potencjałów standardowych $E^\circ$**.

```recap
title: Zanim zaczniesz – odśwież warunki rdzewienia, ogniwa i wodór
prompt: Korozja to niepożądane ogniwo galwaniczne, a nowoczesne źródła prądu to ogniwa celowo zaprojektowane przez inżynierów.
tabs:
  - label: Warunki rdzewienia żelaza
    text: 'Aby żelazo rdzewiało, potrzebuje jednocześnie dostępu wody i tlenu; rozpuszczone sole (elektrolit) znacznie przyspieszają proces.'
    link: /lekcja/pp2025-sp-7-chemia/korozja-zelaza
    linkLabel: Wróć do korozji żelaza (klasa VII)
  - label: Ogniwa galwaniczne
    text: 'Metal o niższym potencjale $E^\circ$ staje się anodą $(-)$ i ulega utlenieniu, podczas gdy na metalu o wyższym $E^\circ$ (katodzie) zachodzi redukcja.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/laboratorium-ogniwo-volty
    linkLabel: Wróć do ogniwa Volty (klasa I)
  - label: Wodór jako nośnik energii
    text: 'Reakcja wodoru z tlenem daje czystą wodę i uwalnia dużą ilość energii, którą ogniwo paliwowe zamienia wprost na prąd elektryczny.'
    link: /lekcja/pp2025-sp-7-chemia/wodor-nosnik-energii-przyszlosci
    linkLabel: Wróć do wodoru jako nośnika energii (klasa VII)
```

## Mechanizm korozji elektrochemicznej stali i żeliwa

**Korozja** to stopniowe niszczenie materiałów (najczęściej metali) pod wpływem czynników środowiska. Wyróżniamy:
- **korozję chemiczną** – bezpośrednią reakcję metalu z suchymi gazami (np. $\text{O}_2$, $\text{Cl}_2$, $\text{SO}_2$) lub nieelektrolitami, zwykle w wysokiej temperaturze, bez udziału elektrolitu,
- **korozję elektrochemiczną** – najgroźniejszy i najpowszechniejszy typ korozji, zachodzący w **obecności elektrolitu** (wilgoć z rozpuszczonym $\text{CO}_2$, $\text{SO}_2$, solą drogową $\text{NaCl}$), w którym na powierzchni metalu powstają **mikroogniwa korozyjne**.

Stal i żeliwo nie są czystym żelazem – zawierają wtrącenia węgla (grafitu lub cementytu $\text{Fe}_3\text{C}$) albo domieszki mniej aktywnych metali o wyższym potencjale niż żelazo. W kontakcie z kroplą elektrolitu powstaje zwarte mikroogniwo:

1. **Proces anodowy (utlenianie żelaza – zawsze taki sam):**
   $$
   \text{Anoda } (-):\quad \text{Fe} \longrightarrow \text{Fe}^{2+} + 2e^- \qquad (E^\circ = -0{,}44\text{ V})
   $$
2. **Proces katodowy (na domieszkach lub lepiej natlenionych brzegach kropli – zależy od pH!):**
   - **Depolaryzacja tlenowa** (środowisko obojętne i zasadowe – dominuje w przyrodzie):
     $$
     \text{Katoda } (+):\quad \text{O}_2 + 2\text{H}_2\text{O} + 4e^- \longrightarrow 4\text{OH}^-
     $$
     *(W środowisku kwasowym z dostępem tlenu: $\text{O}_2 + 4\text{H}^+ + 4e^- \to 2\text{H}_2\text{O}$.)*
   - **Depolaryzacja wodorowa** (środowisko wyraźnie kwaśne, np. kwaśne deszcze lub kontakt z kwasem):
     $$
     \text{Katoda } (+):\quad 2\text{H}^+ + 2e^- \longrightarrow \text{H}_2\uparrow
     $$
3. **Procesy wtórne – powstawanie rdzy:**
   Jony $\text{Fe}^{2+}$ i $\text{OH}^-$ dyfundują ku sobie w kropli wody i tworzą nietrwały wodorotlenek żelaza(II), który tlen z powietrza utlenia do uwodnionego tlenku żelaza(III) – **rdzy**:
   $$
   \text{Fe}^{2+} + 2\text{OH}^- \longrightarrow \text{Fe}(\text{OH})_2
   $$
   $$
   4\text{Fe}(\text{OH})_2 + \text{O}_2 + 2\text{H}_2\text{O} \longrightarrow 4\text{Fe}(\text{OH})_3 \xrightarrow{-\text{H}_2\text{O}} \text{Fe}_2\text{O}_3 \cdot n\text{H}_2\text{O} \quad (\text{lub } \text{FeO(OH)})
   $$

> **Dlaczego rdza nie zatrzymuje korozji (w przeciwieństwie do tlenku na glinie)?** Warstewka $\text{Al}_2\text{O}_3$ na powierzchni glinu jest zwarta, przylegająca i nieprzepuszczalna (**pasywacja**), natomiast rdza jest **porowata, krucha i łatwo się łuszczy**, przepuszczając wodę i tlen do kolejnych warstw metalu aż do jego całkowitego zniszczenia.

```scene
model: chemia/rdzewienie-zelaza
title: 'Pięć probówek z gwoździami: rola wody, tlenu, soli i cynku'
caption: 'Przesuwaj suwak dni i porównuj probówki. Zwróć szczególną uwagę na probówkę 4 (elektrolit NaCl przyspiesza korozję elektrochemiczną) i probówkę 5 (ochrona cynkowa).'
height: 470
params: { widok: gwozdzie }
controls:
  - { id: dni, label: Dzień, type: slider, min: 0, max: 7, step: 1, value: 0 }
steps:
  - title: 'Stan początkowy (dzień 0)'
    text: 'Pięć czystych gwoździ stalowych w różnych środowiskach – punkt odniesienia dla badania czynników korozji elektrochemicznej.'
    state: { dni: 0 }
  - title: 'Sól zwiększa przewodnictwo elektrolitu (dzień 2)'
    text: 'W probówce 4 rozpuszczony $\text{NaCl}$ dostarcza mnóstwa ruchliwych jonów $\text{Na}^+$ i $\text{Cl}^-$, drastycznie obniżając opór mikroogniw korozyjnych – rdza pojawia się najszybciej.'
    state: { dni: 2 }
    focus: sol
  - title: 'Brak jednego czynnika zatrzymuje korozję (dzień 7)'
    text: 'W probówce 1 (brak wody – brak elektrolitu) i w probówce 2 (brak tlenu – brak depolaryzatora katodowego) gwoździe nie rdzewieją.'
    state: { dni: 7 }
  - title: 'Powłoka cynkowa (dzień 7)'
    text: 'Gwóźdź ocynkowany (probówka 5) nie rdzewieje nawet w obecności wody i tlenu: $E^\circ(\text{Zn}^{2+}/\text{Zn}) = -0{,}76\text{ V} < E^\circ(\text{Fe}^{2+}/\text{Fe}) = -0{,}44\text{ V}$, więc cynk chroni żelazo elektrochemicznie.'
    state: { dni: 7 }
    focus: ocynk
parts:
  - id: suche
    name: '1. Suche powietrze (CaCl₂)'
    text: 'Brak elektrolitu (wody) uniemożliwia działanie mikroogniw korozyjnych.'
  - id: bez-tlenu
    name: '2. Przegotowana woda pod warstwą oleju'
    text: 'Brak rozpuszczonego $\text{O}_2$ blokuje katodową depolaryzację tlenową.'
  - id: woda
    name: '3. Woda i powietrze (próba kontrolna)'
    text: 'Pełny dostęp wilgoci i tlenu – najbardziej intensywne rdzewienie na granicy faz woda–powietrze.'
  - id: sol
    name: '4. Roztwór NaCl i powietrze'
    text: 'Silny elektrolit przyspiesza transport jonów w mikroogniwach (dlatego samochody zimą szybciej korodują od soli drogowej).'
  - id: ocynk
    name: '5. Gwóźdź ocynkowany'
    text: 'Powłoka anodowa (cynk ma niższy potencjał niż żelazo) chroni stal nawet po miejscowym uszkodzeniu.'
  - id: rdza
    name: Rdza
    text: 'Porowaty uwodniony tlenek żelaza(III) $\text{Fe}_2\text{O}_3 \cdot n\text{H}_2\text{O}$ – nie tworzy szczelnej bariery ochronnej.'
```

## Ochrona przed korozją: powłoka anodowa vs powłoka katodowa i protektory

```scene
model: chemia/korozja-powloki
title: 'Rysa w powłoce: który metal oddaje elektrony?'
caption: 'Przekrój blachy z rysą, na której leży kropla wody z rozpuszczonym tlenem. Wybierz pod rysunkiem powłokę i środowisko, a potem kliknij „Uruchom”. Metal o niższym E° jest anodą i przechodzi do roztworu; elektrony płyną przez metal do katody. Powłoka, rysa i drobiny są mocno powiększone.'
height: 540
markers: false
params: { powloka: brak, srodowisko: obojetne, etap: 0 }
controls:
  - id: powloka
    label: Powłoka na stali
    type: choice
    options: [{ value: brak, label: 'brak (goła stal)' }, { value: zn, label: 'cynk (Zn)' }, { value: sn, label: 'cyna (Sn)' }]
  - id: srodowisko
    label: Kropla
    type: choice
    options: [{ value: obojetne, label: 'obojętna (O₂)' }, { value: kwasowe, label: 'kwaśna (H⁺)' }]
steps:
  - title: 'Goła stal pod kroplą'
    text: 'Pod kroplą powstaje mikroogniwo. W środku kropli, gdzie tlenu jest mniej, żelazo się utlenia (anoda); na brzegach tlen redukuje się do jonów $\text{OH}^-$ (katoda). Rdza osadza się tam, gdzie spotykają się jony $\text{Fe}^{2+}$ i $\text{OH}^-$.'
    state: { powloka: brak, srodowisko: obojetne, etap: 1 }
  - title: 'Blacha ocynkowana z rysą'
    text: 'Cynk ($-0{,}76\ \text{V}$) ma niższy potencjał niż żelazo ($-0{,}44\ \text{V}$), więc anodą jest cynk wokół rysy – przechodzi do kropli jako $\text{Zn}^{2+}$. Elektrony płyną przez metal do odsłoniętego żelaza, na którym redukuje się tlen. Stal w rysie nie rdzewieje, dopóki obok jest cynk.'
    state: { powloka: zn, srodowisko: obojetne, etap: 1 }
  - title: 'Blacha ocynowana z rysą'
    text: 'Cyna ($-0{,}14\ \text{V}$) ma wyższy potencjał niż żelazo, więc teraz anodą jest żelazo w rysie. Duża powierzchnia cyny pod kroplą działa jak katoda i przyjmuje elektrony z małego kawałka żelaza – wżer w rysie pogłębia się szybciej niż na gołej stali.'
    state: { powloka: sn, srodowisko: obojetne, etap: 1 }
  - title: 'Kwaśna kropla: depolaryzacja wodorowa'
    text: 'W kwaśnej kropli na katodzie zamiast tlenu redukują się jony $\text{H}^+$ i wydziela się wodór – jak w przykładzie 1. Anodą nadal jest metal o niższym potencjale.'
    state: { powloka: sn, srodowisko: kwasowe, etap: 1 }
  - title: 'Twoja kolej'
    text: 'Blacha ocynkowana w kwaśnej kropli: który metal przejdzie do roztworu i na którym wydzieli się wodór? Przewidź, a potem kliknij „Uruchom”.'
    state: { powloka: zn, srodowisko: kwasowe, etap: 0, zagadka: true }
parts:
  - id: potencjaly
    name: Potencjały standardowe
    text: 'Z dwóch metali w kontakcie anodą jest ten o niższym $E^\circ$: cynk wobec żelaza, żelazo wobec cyny.'
  - id: kropla
    name: Kropla elektrolitu
    text: 'Woda z rozpuszczonym tlenem (i solami) zamyka obwód mikroogniwa. Z anody przechodzą do niej kationy metalu, na katodzie powstają jony $\text{OH}^-$ albo wodór.'
  - id: blacha
    name: Blacha z powłoką
    text: 'Stal (szara) i powłoka; strzałki w metalu pokazują drogę elektronów od anody do katody. Brązowe skupiska to rdza.'
  - id: rownania
    name: Równania i wniosek
    text: 'Anoda: utlenianie metalu o niższym potencjale. Katoda: $\text{O}_2 + 2\text{H}_2\text{O} + 4e^- \to 4\text{OH}^-$ albo $2\text{H}^+ + 2e^- \to \text{H}_2$.'
```

Poza barierowymi powłokami niemetalicznymi (farby, lakiery, emalie, tworzywa) oraz stopami odpornymi na korozję (stal nierdzewna z chromem i niklem), kluczowe znaczenie maturalne mają **powłoki metaliczne** i **ochrona protektorowa (katodowa)**:

| Sposób ochrony | Przykład i potencjały $E^\circ$ | Co dzieje się **po zarysowaniu** powłoki w wilgoci? | Ocena ochrony |
|---|---|---|---|
| **Powłoka anodowa** (metal aktywniejszy od $\text{Fe}$) | **Cynk na żelazie** (blacha ocynkowana): $E^\circ(\text{Zn}^{2+}/\text{Zn}) = -0{,}76\text{ V} < E^\circ(\text{Fe}^{2+}/\text{Fe}) = -0{,}44\text{ V}$ | Tworzy się ogniwo $\text{Zn}/\text{Fe}$: **anodą staje się cynk** ($\text{Zn} \to \text{Zn}^{2+} + 2e^-$), a żelazo staje się **katodą** (redukuje się tam tlen: $\text{O}_2 + 2\text{H}_2\text{O} + 4e^- \to 4\text{OH}^-$). | **Chroni żelazo nawet po zarysowaniu**, dopóki w sąsiedztwie rysy znajduje się cynk! |
| **Powłoka katodowa** (metal mniej aktywny od $\text{Fe}$) | **Cyna na żelazie** (puszki konserwowe) lub nikiel/miedź: $E^\circ(\text{Sn}^{2+}/\text{Sn}) = -0{,}14\text{ V} > E^\circ(\text{Fe}^{2+}/\text{Fe}) = -0{,}44\text{ V}$ | Tworzy się ogniwo $\text{Fe}/\text{Sn}$: **anodą staje się żelazo** ($\text{Fe} \to \text{Fe}^{2+} + 2e^-$), a cyna służy jako duża **katoda**. | Chroni **tylko dopóki jest idealnie szczelna**; po zarysowaniu **gwałtownie przyspiesza korozję żelaza**! |
| **Ochrona protektorowa (katodowa)** | Bloki **magnezu** ($E^\circ = -2{,}37\text{ V}$) lub **cynku** przykręcane do stalowych kadłubów statków, rurociągów i zbiorników | Protektor ($\text{Mg}$ lub $\text{Zn}$) staje się anodą ofiarną i ulega stopniowemu roztworzeniu ($\text{Mg} \to \text{Mg}^{2+} + 2e^-$), a cały stalowy kadłub staje się chronioną katodą! | Niezwykle skuteczna w wodzie morskiej i gruncie; protektory wymienia się okresowo w doku. |

```callout
kind: wskazowka
title: 'Obowiązkowe doświadczenie maturalne (dośw. 17): wykrywanie korozji żelaza z K₃[Fe(CN)₆] i fenoloftaleiną'
text: |
  Dwa żelazne gwoździe owijamy osobno: pierwszy **drutem miedzianym** ($\text{Cu}$, $E^\circ = +0{,}34\text{ V}$), a drugi **drutem cynkowym** ($\text{Zn}$, $E^\circ = -0{,}76\text{ V}$), po czym umieszczamy je w żelu agarowym z roztworem $\text{NaCl}$ oraz dwoma wskaźnikami: **fenoloftaleiną** (wykrywa $\text{OH}^-$ – barwa malinowa na katodzie!) i **heksacyjanożelazianem(III) potasu $\text{K}_3[\text{Fe}(\text{CN})_6]$** (wykrywa jony $\text{Fe}^{2+}$ – granatowy błękit Turnbulla!).
  - **Gwóźdź $\text{Fe}$ z drutem $\text{Cu}$:** wokół żelaza pojawia się **intensywnie granatowe** zabarwienie (koroduje $\text{Fe} \to \text{Fe}^{2+} + 2e^-$!), a wokół miedzi **malinowe** (katoda: $\text{O}_2 + 2\text{H}_2\text{O} + 4e^- \to 4\text{OH}^-$).
  - **Gwóźdź $\text{Fe}$ z drutem $\text{Zn}$:** **brak granatowej barwy** wokół żelaza (żelazo jest chronione i nie przechodzi do roztworu jako $\text{Fe}^{2+}$!), natomiast wokół gwoździa $\text{Fe}$ pojawia się **malinowe** zabarwienie (bo żelazo jest teraz katodą!), a cynk powoli się utlenia ($\text{Zn} \to \text{Zn}^{2+} + 2e^-$).
```

## Współczesne źródła prądu stałego

Chemiczne źródła prądu dzielimy na trzy grupy: **ogniwa pierwotne** (jednorazowe), **ogniwa wtórne / akumulatory** (ładowalne) oraz **ogniwa paliwowe** (z ciągłym doprowadzeniem paliwa i utleniacza z zewnątrz).

### 1. Ogniwo pierwotne: ogniwo cynkowo-węglowe Leclanchégo (i alkaliczne)

- **Anoda $(-)$:** kubek cynkowy ($\text{Zn} \to \text{Zn}^{2+} + 2e^-$).
- **Katoda $(+)$:** pręt grafitowy otoczony mieszaniną depolaryzatora $\text{MnO}_2$ i sadzy ($2\text{MnO}_2 + 2\text{NH}_4^+ + 2e^- \to 2\text{MnO(OH)} + 2\text{NH}_3$; powstający amoniak wiąże się z $\text{Zn}^{2+}$ w kompleks).
- **Elektrolit:** zagęszczony roztwór $\text{NH}_4\text{Cl}$ i $\text{ZnCl}_2$ (w nowocześniejszym **ogniwie alkalicznym** zastąpiony stężonym roztworem $\text{KOH}$, co daje dłuższą żywotność i stabilniejsze napięcie).
- **Napięcie:** $\text{SEM} \approx 1{,}5\text{ V}$. Nie nadaje się do ponownego ładowania.

### 2. Akumulator kwasowo-ołowiowy (samochodowy)

Jedno z najważniejszych ogniw odwracalnych w przemyśle: **6 połączonych szeregowo cel** po ok. $2\text{ V}$ daje napięcie $12\text{ V}$.
- **Elektrody (w stanie naładowanym):** anoda $(-)$ z gąbczastego ołowiu **$\text{Pb}$**, katoda $(+)$ z tlenku ołowiu(IV) **$\text{PbO}_2$**.
- **Elektrolit:** ok. $35\text{–}38\%$ roztwór kwasu siarkowego(VI) **$\text{H}_2\text{SO}_4$**.

**Podczas rozładowania (praca jak ogniwo galwaniczne – dostarczanie prądu):**
$$
\text{Anoda } (-):\quad \text{Pb} + \text{SO}_4^{2-} \longrightarrow \text{PbSO}_4 + 2e^-
$$
$$
\text{Katoda } (+):\quad \text{PbO}_2 + 4\text{H}^+ + \text{SO}_4^{2-} + 2e^- \longrightarrow \text{PbSO}_4 + 2\text{H}_2\text{O}
$$
$$
\text{Sumarycznie (rozładowanie } \longrightarrow \text{ / ładowanie } \longleftarrow \text{):}\quad \text{Pb} + \text{PbO}_2 + 2\text{H}_2\text{SO}_4 \xrightleftharpoons[\text{ładowanie}]{\text{rozładowanie}} 2\text{PbSO}_4 + 2\text{H}_2\text{O}
$$

> **Ważna obserwacja praktyczna:** Podczas rozładowania zużywa się $\text{H}_2\text{SO}_4$, a powstaje $\text{H}_2\text{O}$, więc **gęstość elektrolitu maleje** (dlatego stan naładowania akumulatora można sprawdzić areometrem!). Podczas **ładowania** (prądem z alternatora lub prostownika) zachodzi proces odwrotny (elektroliza): na obu płytach odtwarzają się $\text{Pb}$ i $\text{PbO}_2$, a stężenie i gęstość $\text{H}_2\text{SO}_4$ rosną.

### 3. Ogniwa litowo-jonowe (Li-ion)

Podstawa współczesnej elektroniki mobilnej i samochodów elektrycznych:
- **Budowa:** elektroda ujemna (anoda podczas rozładowania) z warstwowego **grafitu** z wbudowanymi (interkalowanymi) atomami/jonami litu ($\text{Li}_x\text{C}_6$), elektroda dodatnia (katoda podczas rozładowania) z warstwowego tlenku metalu przejściowego (np. $\text{LiCoO}_2$ lub $\text{LiFePO}_4$).
- **Elektrolit:** **bezwodny** roztwór soli litu (np. $\text{LiPF}_6$) w rozpuszczalniku organicznym (woda jest wykluczona, bo lit gwałtownie reaguje z $\text{H}_2\text{O}$!).
- **Zasada działania:** podczas rozładowania jony $\text{Li}^+$ opuszczają strukturę grafitu i wędrują przez elektrolit do katody tlenkowej (elektrony płyną obwodem zewnętrznym); podczas ładowania kierunek jest dokładnie odwrotny („mechanizm fotela bujanego”).
- **Zalety:** wysokie napięcie pojedynczego ogniwa ($\approx 3{,}6\text{–}3{,}7\text{ V}$ dzięki bardzo niskiemu potencjałowi litu $E^\circ = -3{,}04\text{ V}$), ogromna gęstość energii, niewielka masa, brak efektu pamięci.

### 4. Wodorowe ogniwo paliwowe (np. PEMFC lub alkaliczne)

W przeciwieństwie do baterii i akumulatorów ogniwo paliwowe nie magazynuje reagentów w obudowie – **paliwo ($\text{H}_2$) i utleniacz ($\text{O}_2$ z powietrza) doprowadza się w sposób ciągły** na porowate elektrody z katalizatorem platynowym:

- **W ogniwie z membraną protonowymienną (środowisko kwasowe, PEMFC):**
  $$
  \text{Anoda } (-):\quad 2\text{H}_2 \longrightarrow 4\text{H}^+ + 4e^-
  $$
  $$
  \text{Katoda } (+):\quad \text{O}_2 + 4\text{H}^+ + 4e^- \longrightarrow 2\text{H}_2\text{O}
  $$
- **W ogniwie alkalicznym (elektrolit $\text{KOH}$):**
  $$
  \text{Anoda } (-):\quad 2\text{H}_2 + 4\text{OH}^- \longrightarrow 4\text{H}_2\text{O} + 4e^-
  $$
  $$
  \text{Katoda } (+):\quad \text{O}_2 + 2\text{H}_2\text{O} + 4e^- \longrightarrow 4\text{OH}^-
  $$
- **Reakcja sumaryczna (w obu typach identyczna):**
  $$
  2\text{H}_2 + \text{O}_2 \longrightarrow 2\text{H}_2\text{O} \qquad (\text{SEM}^\circ = 1{,}23\text{ V})
  $$
- **Zalety:** wysoka sprawność zamiany energii chemicznej na elektryczną (ok. $50\text{–}60\%$, wyższa niż w silnikach spalinowych), cicha praca oraz brak lokalnej emisji spalin (jedynym produktem pracy jest czysta woda).

## Przykłady rozwiązane krok po kroku

```derivation
title: 'Przykład 1 – Analiza mikroogniwa korozyjnego dla zarysowanej powłoki Zn i Sn na stali'
intro: 'Porównaj za pomocą potencjałów standardowych ($E^\circ(\text{Zn}^{2+}/\text{Zn}) = -0{,}76\text{ V}$, $E^\circ(\text{Fe}^{2+}/\text{Fe}) = -0{,}44\text{ V}$, $E^\circ(\text{Sn}^{2+}/\text{Sn}) = -0{,}14\text{ V}$) pracę dwóch ogniw korozyjnych w kwaśnym środowisku (depolaryzacja wodorowa, $E^\circ(2\text{H}^+/\text{H}_2) = 0{,}00\text{ V}$).'
parts:
  - label: 'a) Zarysowana blacha ocynkowana (Fe + Zn)'
    idea: 'Niższy potencjał ma cynk ($-0{,}76\text{ V} < -0{,}44\text{ V}$), więc cynk przejmuje rolę anody.'
    steps:
      - eq: '\text{Anoda } (-)\ [\text{Zn}]: \ \text{Zn} \longrightarrow \text{Zn}^{2+} + 2e^-'
        op: 'Roztwarza się powłoka cynkowa, nie żelazo'
      - eq: '\text{Katoda } (+)\ [\text{Fe}]: \ 2\text{H}^+ + 2e^- \longrightarrow \text{H}_2\uparrow'
        op: 'Na powierzchni żelaza wydziela się wodór – stal jest chroniona katodowo'
    final: '\text{Koroduje Zn (powłoka anodowa chroni Fe)}'
  - label: 'b) Zarysowana blacha cynowana (Fe + Sn)'
    idea: 'Tym razem niższy potencjał ma żelazo ($-0{,}44\text{ V} < -0{,}14\text{ V}$), więc żelazo staje się anodą!'
    steps:
      - eq: '\text{Anoda } (-)\ [\text{Fe}]: \ \text{Fe} \longrightarrow \text{Fe}^{2+} + 2e^-'
        op: 'Stal w rysie szybko koroduje'
      - eq: '\text{Katoda } (+)\ [\text{Sn}]: \ 2\text{H}^+ + 2e^- \longrightarrow \text{H}_2\uparrow'
        op: 'Duża powierzchnia cyny ułatwia redukcję $\text{H}^+$ (lub $\text{O}_2$), przyspieszając rdzewienie odsłoniętego żelaza'
    final: '\text{Koroduje Fe (zarysowana powłoka katodowa przyspiesza rdzewienie)}'
```

```derivation
title: 'Przykład 2 – Stechiometria pracy akumulatora kwasowo-ołowiowego'
task: 'n_{e^-} = 0{,}50\text{ mol}, \quad M_{\text{H}_2\text{SO}_4} = 98{,}1\ \frac{\text{g}}{\text{mol}}, \quad M_{\text{PbSO}_4} = 303{,}3\ \frac{\text{g}}{\text{mol}}'
idea: 'W równaniu rozładowania $\text{Pb} + \text{PbO}_2 + 2\text{H}_2\text{SO}_4 \to 2\text{PbSO}_4 + 2\text{H}_2\text{O}$ przepływają dokładnie $2\text{ mole}$ elektronów – czyli na każdy $1\text{ mol}$ elektronów zużywa się $1\text{ mol}\ \text{H}_2\text{SO}_4$ i powstaje $1\text{ mol}\ \text{PbSO}_4$ (łącznie na obu elektrodach).'
steps:
  - eq: '\text{Pb} + \text{PbO}_2 + 2\text{H}_2\text{SO}_4 \xrightarrow{2e^-} 2\text{PbSO}_4 + 2\text{H}_2\text{O}'
    op: 'Zapisujemy równanie sumaryczne z liczbą wymienianych elektronów'
    why: '$\text{Pb}^0 \to \text{Pb}^{+\text{II}}$ oddaje $2e^-$, a $\text{Pb}^{+\text{IV}} \to \text{Pb}^{+\text{II}}$ pobiera $2e^-$ – to klasyczne synproporcjonowanie ołowiu!'
  - eq: 'n_{\text{H}_2\text{SO}_4} = \frac{2}{2} \cdot n_{e^-} = 0{,}50\text{ mol}'
    op: 'Wyznaczamy liczbę moli zużytego kwasu siarkowego(VI)'
  - eq: 'm_{\text{H}_2\text{SO}_4} = 0{,}50\text{ mol} \cdot 98{,}1\ \frac{\text{g}}{\text{mol}} = 49{,}05\text{ g} \approx 49{,}1\text{ g}'
    op: 'Obliczamy masę zużytego kwasu'
  - eq: 'm_{\text{PbSO}_4} = 0{,}50\text{ mol} \cdot 303{,}3\ \frac{\text{g}}{\text{mol}} = 151{,}65\text{ g} \approx 151{,}7\text{ g}'
    op: 'Obliczamy łączną masę $\text{PbSO}_4$ odłożonego na obu elektrodach'
final: 'm_{\text{H}_2\text{SO}_4} \approx 49{,}1\text{ g}, \qquad m_{\text{PbSO}_4} \approx 151{,}7\text{ g}'
result: 'Rozładowanie akumulatora o $0{,}50\text{ mol}$ elektronów wiąże blisko $49\text{ g}$ kwasu siarkowego(VI) w nierozpuszczalny osad $\text{PbSO}_4$, co obniża gęstość elektrolitu.'
```

## Ćwiczenia samodzielne

```reveal
title: 'Ćwiczenie 1 – Ochrona protektorowa kadłuba statku: dlaczego magnez lub cynk, a nie miedź?'
prompt: 'Do stalowego kadłuba statku pływającego w słonej wodzie morskiej przykręcono sztabki magnezu. a) Wyjaśnij, korzystając z potencjałów ($E^\circ(\text{Mg}^{2+}/\text{Mg}) = -2{,}37\text{ V}$, $E^\circ(\text{Fe}^{2+}/\text{Fe}) = -0{,}44\text{ V}$), na czym polega ochrona kadłuba i zapisz równania zachodzące na protektorze oraz na kadłubie w obojętnej wodzie morskiej. b) Co by się stało, gdyby przez pomyłkę przykręcono sztabki miedzi ($E^\circ = +0{,}34\text{ V}$)?'
hint: 'W obojętnej natlenionej wodzie morskiej na katodzie zachodzi depolaryzacja tlenowa ($\text{O}_2 + 2\text{H}_2\text{O} + 4e^- \to 4\text{OH}^-$).'
answer: |
  - **a) Ochrona magnezowa:** Ponieważ $E^\circ(\text{Mg}^{2+}/\text{Mg}) < E^\circ(\text{Fe}^{2+}/\text{Fe})$, magnez pełni rolę **anody (protektora)** i utlenia się zamiast żelaza: $2\text{Mg} \longrightarrow 2\text{Mg}^{2+} + 4e^-$. Stalowy kadłub staje się **katodą**, na której zachodzi redukcja rozpuszczonego tlenu: $\text{O}_2 + 2\text{H}_2\text{O} + 4e^- \longrightarrow 4\text{OH}^-$, dzięki czemu żelazo nie ulega utlenieniu.
  - **b) Skutek użycia miedzi:** Ponieważ $E^\circ(\text{Cu}^{2+}/\text{Cu}) > E^\circ(\text{Fe}^{2+}/\text{Fe})$, anodą stałby się **stalowy kadłub**, a miedź katodą – korozja kadłuba wokół śrub i sztabek miedzianych uległaby gwałtownemu **przyspieszeniu**!
```

```reveal
title: 'Ćwiczenie 2 – Objętość wodoru i tlenu w ogniwie paliwowym'
prompt: 'Wodorowe ogniwo paliwowe wyprodukowało $180\text{ g}$ czystej wody ($M_{\text{H}_2\text{O}} = 18{,}0\ \text{g/mol}$). Oblicz objętość wodoru oraz tlenu (w warunkach normalnych, $V_m = 22{,}4\ \text{dm}^3/\text{mol}$), które zostały zużyte przez ogniwo, a także liczbę moli elektronów, które przepłynęły przez obwód zewnętrzny.'
hint: 'Z równania $2\text{H}_2 + \text{O}_2 \to 2\text{H}_2\text{O}$ na $2\text{ mole}$ wody przypadają $4\text{ mole}$ elektronów.'
idea: 'Najpierw wyznacz liczbę moli powstałej wody, a potem ze stechiometrii $2\text{H}_2 : 1\text{O}_2 : 2\text{H}_2\text{O} : 4e^-$ oblicz pozostałe wielkości.'
steps:
  - eq: 'n_{\text{H}_2\text{O}} = \frac{180\text{ g}}{18{,}0\ \text{g/mol}} = 10{,}0\text{ mol}'
    op: 'Obliczamy liczbę moli wytworzonej wody'
  - eq: 'n_{\text{H}_2} = 10{,}0\text{ mol}, \qquad n_{\text{O}_2} = 5{,}00\text{ mol}'
    op: 'Wyznaczamy liczbę moli zużytego wodoru i tlenu'
  - eq: 'V_{\text{H}_2} = 10{,}0 \cdot 22{,}4 = 224\text{ dm}^3, \qquad V_{\text{O}_2} = 5{,}00 \cdot 22{,}4 = 112\text{ dm}^3'
    op: 'Przeliczamy mole gazów na objętości w warunkach normalnych'
  - eq: 'n_{e^-} = 2 \cdot n_{\text{H}_2\text{O}} = 20{,}0\text{ mol}'
    op: 'Na każdy $1\text{ mol}\ \text{H}_2$ (i $1\text{ mol}\ \text{H}_2\text{O}$) przypadają $2\text{ mole}\ e^-$'
final: 'V_{\text{H}_2} = 224\text{ dm}^3, \quad V_{\text{O}_2} = 112\text{ dm}^3, \quad n_{e^-} = 20{,}0\text{ mol}'
```

```reveal
title: 'Ćwiczenie 3 – Równania ładowania akumulatora kwasowo-ołowiowego'
prompt: 'Zapisz równania reakcji zachodzących podczas **ładowania** akumulatora kwasowo-ołowiowego (z zaznaczeniem, co jest utlenianiem, a co redukcją) oraz wyjaśnij, jak zmienia się wtedy pH elektrolitu.'
hint: 'Ładowanie to dokładna odwrotność rozładowania – obie elektrody wychodzą od $\text{PbSO}_4$!'
answer: |
  Podczas ładowania zewnętrzne źródło prądu wymusza elektrolizę – $\text{PbSO}_4$ ulega dysproporcjonowaniu:
  - **Redukcja (odtwarzanie elektrody ołowianej):** $\text{PbSO}_4 + 2e^- \longrightarrow \text{Pb} + \text{SO}_4^{2-}$
  - **Utlenianie (odtwarzanie elektrody z $\text{PbO}_2$):** $\text{PbSO}_4 + 2\text{H}_2\text{O} \longrightarrow \text{PbO}_2 + 4\text{H}^+ + \text{SO}_4^{2-} + 2e^-$
  - **Sumarycznie:** $2\text{PbSO}_4 + 2\text{H}_2\text{O} \longrightarrow \text{Pb} + \text{PbO}_2 + 2\text{H}_2\text{SO}_4$
  - **Zmiana pH:** w reakcji przybywa jonów $\text{H}^+$ (rośnie stężenie $\text{H}_2\text{SO}_4$), więc **pH elektrolitu maleje** (a jego gęstość rośnie).
```

## Utrwalenie: dopasowania i fiszki źródeł prądu

```match
title: 'Dopasuj typ ogniwa lub metody ochrony do jego cechy charakterystycznej'
pairs:
  - left: 'ogniwo Leclanchégo'
    right: 'ogniwo pierwotne ($\approx 1{,}5\text{ V}$), anoda $\text{Zn}$, katoda grafitowa z $\text{MnO}_2$'
  - left: 'akumulator kwasowo-ołowiowy'
    right: 'elektrody $\text{Pb}$ i $\text{PbO}_2$ w $\text{H}_2\text{SO}_4$; podczas rozładowania na obu powstaje $\text{PbSO}_4$'
  - left: 'ogniwo litowo-jonowe'
    right: 'interkalacja $\text{Li}^+$ między grafitem a tlenkiem metalu w bezwodnym elektrolicie ($\approx 3{,}7\text{ V}$)'
  - left: 'wodorowe ogniwo paliwowe'
    right: 'ciągłe doprowadzanie $\text{H}_2$ i $\text{O}_2$, jedyny produkt to $\text{H}_2\text{O}$ ($\text{SEM}^\circ = 1{,}23\text{ V}$)'
  - left: 'powłoka cynkowa na stali'
    right: 'powłoka anodowa – chroni żelazo nawet po zarysowaniu'
  - left: 'powłoka cynowa na stali'
    right: 'powłoka katodowa – przyspiesza rdzewienie stali po zarysowaniu'
```

```flashcards
title: 'Fiszki – korozja i źródła prądu'
cards:
  - front: 'Równanie depolaryzacji tlenowej (środowisko obojętne)'
    back: '$\text{O}_2 + 2\text{H}_2\text{O} + 4e^- \longrightarrow 4\text{OH}^-$'
  - front: 'Równanie depolaryzacji wodorowej (środowisko kwaśne)'
    back: '$2\text{H}^+ + 2e^- \longrightarrow \text{H}_2\uparrow$'
  - front: 'Co wykrywa $\text{K}_3[\text{Fe}(\text{CN})_6]$ w doświadczeniu korozyjnym?'
    back: 'Obecność kationów $\text{Fe}^{2+}$ (granatowe zabarwienie – błękit Turnbulla), czyli miejsce korozji anody żelaznej.'
  - front: 'Dlaczego elektrolit w ogniwie Li-ion musi być bezwodny?'
    back: 'Ponieważ lit jest bardzo aktywnym metalem ($E^\circ = -3{,}04\text{ V}$) i gwałtownie reagowałby z wodą z wydzieleniem wodoru.'
  - front: 'Jak zmienia się gęstość elektrolitu podczas rozładowania akumulatora ołowiowego?'
    back: 'Maleje, ponieważ zużywa się $\text{H}_2\text{SO}_4$ i powstaje $\text{H}_2\text{O}$.'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – korozja elektrochemiczna i źródła prądu'
questions:
  - question: 'Dwie identyczne płytki stalowe pokryto: pierwszą cynkiem ($E^\circ = -0{,}76\text{ V}$), drugą cyną ($E^\circ = -0{,}14\text{ V}$). Obie płytki głęboko zarysowano aż do odsłonięcia żelaza ($E^\circ = -0{,}44\text{ V}$) i wystawiono na działanie wilgotnego powietrza. Która płytka zacznie szybciej rdzewieć w miejscu rysy?'
    options:
      - text: 'Płytka ocynkowana, bo cynk jest bardziej aktywny.'
        feedback: 'Większa aktywność cynku sprawia właśnie, że to cynk koroduje jako anoda, a żelazo jest chronione!'
      - text: 'Płytka cynowana, bo żelazo staje się w tym układzie anodą wobec cyny.'
        correct: true
      - text: 'Obie płytki będą rdzewieć dokładnie z taką samą szybkością.'
        feedback: 'Potencjały $\text{Zn}$ i $\text{Sn}$ leżą po przeciwnych stronach potencjału $\text{Fe}$, więc skutek zarysowania jest odwrotny.'
      - text: 'Żadna z płytek nie zardzewieje.'
        feedback: 'W zarysowanej płytce cynowanej żelazo koroduje szybciej niż goła stal!'
    explanation: 'Cyna ma wyższy potencjał niż żelazo (powłoka katodowa), dlatego po zarysowaniu żelazo działa jako anoda i szybko ulega utlenieniu do $\text{Fe}^{2+}$.'
  - question: 'W doświadczeniu z gwoździem żelaznym owiniętym drutem cynkowym, umieszczonym w żelu z $\text{NaCl}$, fenoloftaleiną i $\text{K}_3[\text{Fe}(\text{CN})_6]$, zaobserwujesz:'
    options:
      - text: 'Intensywnie granatowe zabarwienie przy żelazie i malinowe przy cynku.'
        feedback: 'To byłby wynik dla drutu miedzianego, nie cynkowego!'
      - text: 'Malinowe zabarwienie wzdłuż gwoździa żelaznego i brak granatowego zabarwienia.'
        correct: true
      - text: 'Brak jakichkolwiek zmian barwy, bo żelazo nie reaguje z $\text{NaCl}$.'
        feedback: 'W układzie działa ogniwo $\text{Zn}/\text{Fe}$, więc na katodzie ($\text{Fe}$) powstają jony $\text{OH}^-$ barwiące fenoloftaleinę.'
      - text: 'Żółty osad na całym gwoździu.'
        feedback: 'Fenoloftaleina w obecności $\text{OH}^-$ jest malinowa, a nie żółta.'
    explanation: 'Cynk chroni żelazo jako anoda (brak jonów $\text{Fe}^{2+}$, więc brak granatowego koloru), natomiast na gwoździu żelaznym (katodzie) zachodzi redukcja tlenu $\text{O}_2 + 2\text{H}_2\text{O} + 4e^- \to 4\text{OH}^-$, co wywołuje malinową barwę fenoloftaleiny.'
  - question: 'Które stwierdzenie poprawnie opisuje pracę akumulatora kwasowo-ołowiowego podczas **rozładowania**?'
    options:
      - text: 'Na anodzie powstaje $\text{Pb}$, a na katodzie $\text{PbO}_2$.'
        feedback: 'To opisuje proces **ładowania**, a nie rozładowania.'
      - text: 'Na obu elektrodach odkłada się trudno rozpuszczalny $\text{PbSO}_4$, a stężenie $\text{H}_2\text{SO}_4$ maleje.'
        correct: true
      - text: 'Stężenie i gęstość kwasu siarkowego(VI) rosną.'
        feedback: 'Kwas siarkowy(VI) jest substratem reakcji rozładowania, więc jego stężenie maleje.'
      - text: 'Na katodzie wydziela się gazowy tlen.'
        feedback: 'Podczas prawidłowego rozładowania nie wydziela się tlen.'
    explanation: 'Równanie rozładowania to $\text{Pb} + \text{PbO}_2 + 2\text{H}_2\text{SO}_4 \to 2\text{PbSO}_4 + 2\text{H}_2\text{O}$: obie elektrody pokrywają się siarczanem(VI) ołowiu(II), a elektrolit ulega rozcieńczeniu.'
  - question: 'Które z poniższych źródeł prądu działa w sposób ciągły tak długo, jak długo doprowadzane są z zewnątrz substraty gazowe, a jego jedynym produktem pracy jest woda?'
    options:
      - text: 'ogniwo Leclanchégo'
        feedback: 'Ogniwo Leclanchégo to zamknięta bateria jednorazowa z cynkiem i $\text{MnO}_2$.'
      - text: 'akumulator litowo-jonowy'
        feedback: 'Akumulator Li-ion jest układem zamkniętym, w którym krążą jony $\text{Li}^+$.'
      - text: 'wodorowe ogniwo paliwowe'
        correct: true
      - text: 'ogniwo Daniella'
        feedback: 'Ogniwo Daniella zużywa blaszkę cynkową i jony $\text{Cu}^{2+}$.'
    explanation: 'Wodorowe ogniwo paliwowe zasilane jest stale strumieniem $\text{H}_2$ (na anodę) i $\text{O}_2$ (na katodę), realizując sumaryczną reakcję $2\text{H}_2 + \text{O}_2 \to 2\text{H}_2\text{O}$.'
  - question: 'Który metal może służyć jako **protektor anodowy** chroniący stalowy rurociąg ($E^\circ(\text{Fe}^{2+}/\text{Fe}) = -0{,}44\text{ V}$) zakopany w wilgotnej glebie?'
    options:
      - text: 'miedź ($E^\circ = +0{,}34\text{ V}$)'
        feedback: 'Miedź ma wyższy potencjał niż żelazo – przyspieszyłaby korozję rurociągu!'
      - text: 'nikiel ($E^\circ = -0{,}25\text{ V}$)'
        feedback: 'Nikiel ma wyższy potencjał niż żelazo ($-0{,}25 > -0{,}44$), więc również działałby jako katoda.'
      - text: 'magnez ($E^\circ = -2{,}37\text{ V}$)'
        correct: true
      - text: 'cyna ($E^\circ = -0{,}14\text{ V}$)'
        feedback: 'Cyna ma wyższy potencjał niż żelazo i nie może pełnić roli protektora anodowego dla stali.'
    explanation: 'Protektor musi mieć niższy potencjał standardowy niż chroniony metal; dla stali stosuje się najczęściej magnez ($-2{,}37\text{ V}$) lub cynk ($-0{,}76\text{ V}$).'
```

## Podsumowanie

```callout
kind: podsumowanie
title: 'Korozja elektrochemiczna i źródła prądu – podsumowanie'
text: |
  - **Korozja elektrochemiczna żelaza** wymaga elektrolitu i mikroogniw: na anodzie zawsze zachodzi $\text{Fe} \to \text{Fe}^{2+} + 2e^-$, a na katodzie **depolaryzacja tlenowa** ($\text{O}_2 + 2\text{H}_2\text{O} + 4e^- \to 4\text{OH}^-$) lub w środowisku kwaśnym **wodorowa** ($2\text{H}^+ + 2e^- \to \text{H}_2\uparrow$). Porowata rdza ($\text{Fe}_2\text{O}_3 \cdot n\text{H}_2\text{O}$) nie chroni metalu przed dalszym niszczeniem.
  - **Powłoka anodowa** ($\text{Zn}$ na $\text{Fe}$, niższy $E^\circ$) i **protektory** ($\text{Mg}$, $\text{Zn}$) chronią stal elektrochemicznie nawet przy uszkodzeniu ciągłości; **powłoka katodowa** ($\text{Sn}$, $\text{Cu}$, $\text{Ni}$ na $\text{Fe}$, wyższy $E^\circ$) po zarysowaniu **przyspiesza** korozję żelaza.
  - **Ogniwo Leclanchégo** ($\approx 1{,}5\text{ V}$) to ogniwo pierwotne ($\text{Zn} / \text{MnO}_2$); **akumulator ołowiowy** ($\text{Pb} + \text{PbO}_2 + 2\text{H}_2\text{SO}_4 \rightleftharpoons 2\text{PbSO}_4 + 2\text{H}_2\text{O}$) oraz **ogniwa Li-ion** ($\approx 3{,}7\text{ V}$, bezwodny elektrolit, interkalacja $\text{Li}^+$) to ogniwa ładowalne (wtórne).
  - **Wodorowe ogniwo paliwowe** ($\text{SEM}^\circ = 1{,}23\text{ V}$) przekształca w sposób ciągły energię reakcji $2\text{H}_2 + \text{O}_2 \to 2\text{H}_2\text{O}$ na prąd elektryczny z wysoką sprawnością i zerową lokalną emisją spalin.
```
