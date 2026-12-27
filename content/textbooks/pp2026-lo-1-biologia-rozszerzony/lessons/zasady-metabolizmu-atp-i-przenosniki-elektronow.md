---
title: "Szlaki metaboliczne, anabolizm, katabolizm, ATP i przenośniki elektronów"
requirements: ["III.1.1", "III.1.2", "III.2.1", "III.2.2"]
minutes: 45
status: recenzja
goals:
  - wyjaśnisz na konkretnych przykładach różnicę między szlakiem metabolicznym a cyklem metabolicznym,
  - porównasz procesy anaboliczne i kataboliczne oraz wykażesz ich wzajemne powiązanie energetyczne i materialne,
  - wykażesz związek między budową cząsteczki ATP a jej rolą uniwersalnego przenośnika energii w komórce,
  - przedstawisz rolę przenośników elektronów i protonów (NAD⁺, FAD, NADP⁺) w komórkowych reakcjach utleniania i redukcji.
keywords: [metabolizm, szlak metaboliczny, cykl metaboliczny, anabolizm, katabolizm, ATP, ADP, fosforylacja, hydroliza, NAD+, FAD, NADP+, reakcje redoks]
---

## Jak komórka zarządza budżetem energii i elektronów?

Każde uderzenie Twojego serca, odbudowa mięśni po treningu czy gojenie skaleczenia wymagają ciągłej zamiany energii z jedzenia w pracę komórek. W żywym liściu na słonecznym parapecie chloroplasty jednocześnie budują glukozę, a mitochondria rozkładają ją na bieżące potrzeby.

Dzięki tej lekcji zrozumiesz, dlaczego komórka nie magazynuje wielkich zapasów ATP oraz jak łączy budowanie nowych związków z rozkładem paliwa. Opanowanie zasad działania szlaków, cykli, ATP i przenośników elektronów stanowi bezpośrednią podstawę kolejnych tematów o enzymach, fotosyntezie i oddychaniu komórkowym.

```recap
title: 'Zanim zaczniesz – szybkie przypomnienie ATP, nukleotydów i organelli'
prompt: 'Ta lekcja porządkuje zasady gospodarki energetycznej przed szczegółową analizą enzymów, fotosyntezy i oddychania. Odśwież wybrane zagadnienie.'
tabs:
  - label: Nukleotydy, ryboza i adenina
    text: 'ATP oraz koenzymy NAD⁺, FAD i NADP⁺ należą do nukleotydów lub dinukleotydów zawierających pięciowęglową rybozę i zasady azotowe.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/weglowodany-lipidy-bialka-i-kwasy-nukleinowe
    linkLabel: Węglowodany, lipidy, białka i kwasy nukleinowe
  - label: Mitochondria i chloroplasty
    text: 'W chloroplastach zachodzi anaboliczna fotosynteza, a w mitochondriach kataboliczne oddychanie tlenowe dostarczające komórce ATP.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/organella-komorkowe-endosymbioza-i-porownanie-komorek
    linkLabel: Organella komórkowe i endosymbioza
  - label: Reakcje utleniania i redukcji (redoks)
    text: 'Utlenianie polega na oddawaniu elektronów, a redukcja na ich przyjmowaniu – obie reakcje zachodzą zawsze jednocześnie.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/bilans-elektronowy-redoks-sem-i-korozja
    linkLabel: Bilans elektronowy i reakcje redoks
  - label: ATP jako uniwersalny przenośnik energii
    text: 'ATP przenosi niewielkie, wygodne porcje energii między procesami uwalniającymi energię a procesami wykonującymi pracę komórkową.'
    link: /lekcja/pp2026-lo-2-biologia-podstawowy/atp-oddychanie-tlenowe-i-fermentacja
    linkLabel: ATP, oddychanie tlenowe i fermentacja
```

## Szlak metaboliczny a cykl metaboliczny

W języku potocznym słowo metabolizm bywa mylone z samym tempem trawienia albo chudnięcia. W biologii **metabolizm** oznacza całość wszystkich reakcji chemicznych oraz towarzyszących im przemian energii zachodzących w żywej komórce.

Komórka rzadko przekształca jeden związek w drugi w pojedynczym, gwałtownym skoku. Zamiast tego rozbija przemianę na ciąg łagodnych reakcji, z których każdą przyspiesza odrębny enzym. Takie układy dzielimy na dwa podstawowe schematy:

- **Szlak metaboliczny:** liniowy lub rozgałęziony ciąg reakcji o wyraźnym początku i odmiennym produkcie końcowym ($A \to B \to C \to D$), przypominający fabryczną linię montażową. Przykładem jest **glikoliza**, w której sześciowęglowa glukoza przechodzi przez dziesięć etapów do dwóch cząsteczek pirogronianu.
- **Cykl metaboliczny:** zamknięta pętla reakcji, w której związek wyjściowy zostaje na końcu obrotu odtworzony i wraca do kolejnej rundy. Proces nie kręci się bez celu – w każdym obrocie pobiera surowiec i oddaje gotowy produkt. Przykładem jest **cykl Krebsa** w mitochondrium (odtwarzanie szczawiooctanu) oraz **cykl Calvina** w chloroplaście (odtwarzanie pięciowęglowego akceptora $\text{CO}_2$ – RuBP).

## Anabolizm i katabolizm: dwa bieguny tego samego metabolizmu

Wszystkie przemiany metaboliczne dzielimy ze względu na kierunek zmian złożoności cząsteczek oraz bilans energetyczny na dwa uzupełniające się nurty. **Anabolizm** to budowanie złożonych związków z prostych substratów kosztem dopływu energii (reakcje **endoergiczne**, czyli wymagające dostarczenia energii, a nie rozkład). **Katabolizm** to rozkład złożonych związków na prostsze z uwalnianiem energii (reakcje **egzoergiczne**, czyli oddające energię swobodną, a nie synteza).

| Cecha porównawcza | Anabolizm (synteza) | Katabolizm (rozkład) |
|---|---|---|
| **Kierunek przemian materii** | budowa związków złożonych z prostszych substratów | rozkład związków złożonych na prostsze produkty |
| **Bilans energetyczny** | reakcje **endoergiczne** (wymagają dostarczenia energii) | reakcje **egzoergiczne** (uwalniają energię) |
| **Los energii** | zużycie energii z hydrolizy $\text{ATP}$ (powstaje $\text{ADP} + \text{P}_i$) | wiązanie części energii w $\text{ATP}$ (z $\text{ADP} + \text{P}_i$), reszta jako ciepło |
| **Dominujący kierunek redoks** | zwykle reakcje **redukcji** (zużywają $\text{NADPH}$) | zwykle reakcje **utleniania** (wytwarzają $\text{NADH}$, $\text{FADH}_2$) |
| **Przykłady biologiczne** | fotosynteza, biosynteza białek, replikacja DNA, glukoneogeneza | oddychanie tlenowe, fermentacje, trawienie, glikogenoliza |

Anabolizm i katabolizm są ze sobą **nierozerwalnie sprzężone** na dwa sposoby. Po pierwsze, **energetycznie**: energia uwolniona podczas katabolizmu (np. rozkładu glukozy) ładuje cząsteczki $\text{ATP}$, które natychmiast napędzają procesy anaboliczne (np. budowę białek). Po drugie, **materialnie**: związki pośrednie powstające w katabolizmie służą jako gotowe szkielety węglowe w szlakach anabolicznych, a produkty fotosyntezy (glukoza i tlen) są substratami oddychania tlenowego.

```scene
model: biologia/fotosynteza-i-oddychanie
title: Sprzężenie anabolizmu (fotosyntezy) i katabolizmu (oddychania) w komórce roślinnej
caption: 'Przełącz widok między komórką liścia a bilansem dnia i nocy. Zauważ, że oddychanie komórkowe (katabolizm) zachodzi bez przerwy – zarówno w dzień, jak i w nocy.'
height: 450
start: steps
params: { widok: komorka, swiatlo: 100, co2: 100, woda: 100, odtwarzaj: false }
controls:
  - id: widok
    label: Widok
    type: choice
    value: komorka
    options:
      - { value: komorka, label: komórka liścia }
      - { value: bilans, label: bilans dzień / noc }
  - { id: swiatlo, label: Natężenie światła, type: slider, min: 0, max: 100, step: 10, value: 100, unit: "%" }
steps:
  - title: Chloroplast i mitochondrium w jednej komórce
    text: 'W **chloroplastach** zachodzi anaboliczna fotosynteza, która magazynuje energię w glukozie. W **mitochondriach** tej samej komórki zachodzi kataboliczne oddychanie, które uwalnia energię do syntezy $\text{ATP}$.'
    focus: chloroplast
    state: { widok: komorka, swiatlo: 100 }
  - title: Mitochondria pracują całą dobę
    text: 'Komórka roślinna potrzebuje stałych dostaw $\text{ATP}$ do transportu aktywnego i syntezy białek. Dlatego **mitochondria** prowadzą oddychanie tlenowe nieustannie.'
    focus: mitochondrium
    state: { widok: komorka, swiatlo: 100 }
  - title: Dzień – przewaga anabolizmu nad katabolizmem
    text: 'W pełnym świetle fotosynteza produkuje znacznie więcej tlenu i cukrów, niż zużywa oddychanie. Liść oddaje wtedy nadwyżkę tlenu do atmosfery.'
    focus: fotosynteza
    state: { widok: bilans, swiatlo: 100 }
  - title: Noc – wyłączenie fotosyntezy, trwa katabolizm
    text: 'Gdy światło spada do $0\%$, fotosynteza zatrzymuje się. Kataboliczne oddychanie trwa nadal w tym samym tempie, pobierając tlen z powietrza i uwalniając $\text{CO}_2$.'
    focus: oddychanie
    state: { widok: bilans, swiatlo: 0 }
parts:
  - id: chloroplast
    name: Chloroplast
    text: 'Miejsce anabolicznej fotosyntezy – syntezy glukozy z CO₂ i H₂O przy udziale energii świetlnej.'
  - id: mitochondrium
    name: Mitochondrium
    text: 'Miejsce katabolicznego oddychania tlenowego – rozkładu związków organicznych i syntezy ATP.'
  - id: sciana
    name: Ściana komórkowa
    text: 'Celulozowa osłona komórki roślinnej.'
  - id: wakuola
    name: Wakuola
    text: 'Magazyn wody i substancji rozpuszczonych utrzymujący turgor.'
  - id: jadro
    name: Jądro komórkowe
    text: 'Kieruje syntezą enzymów anabolicznych i katabolicznych.'
  - id: fotosynteza
    name: Fotosynteza (anabolizm)
    text: 'Zależy od światła; wiąże dwutlenek węgla i uwalnia tlen.'
  - id: oddychanie
    name: Oddychanie tlenowe (katabolizm)
    text: 'Zachodzi w komórce roślinnej całą dobę – w dzień i w nocy.'
  - id: tempo
    name: Panel bilansu
    text: 'Porównuje tempo anabolicznej fotosyntezy z tempem katabolicznego oddychania.'
```

## Budowa ATP i jej związek z funkcją przenośnika energii

**ATP (adenozynotrifosforan)** należy do nukleotydów i składa się z trzech części:
1. zasady azotowej – **adeniny**,
2. pięciowęglowego cukru – **rybozy** (razem z adeniną tworzą **adenozynę**),
3. łańcucha **trzech reszt fosforanowych** połączonych ze sobą dwoma **wiązaniami bezwodnikowymi** (potocznie nazywanymi wysokoenergetycznymi).

W fizjologicznym pH komórki każda reszta fosforanowa niesie **ładunek ujemny**. Trzy ujemnie naładowane grupy ustawione obok siebie silnie się odpychają elektrostatycznie, tworząc układ napięty niczym ściśnięta sprężyna. Gdy enzym hydrolizuje skrajne wiązanie bezwodnikowe z udziałem wody, trzecia reszta fosforanowa ($\text{P}_i$) odłącza się, napięcie elektrostatyczne spada i uwalnia się użyteczna porcja energii (ok. $30{,}5\text{ kJ/mol}$).

Powstały **ADP (adenozynodifosforan)** nie jest odpadem – szybko wraca do szlaków katabolicznych lub do chloroplastów w świetle. Tam w reakcji **fosforylacji**, czyli enzymatycznego przyłączenia reszty fosforanowej do innej cząsteczki (a nie rozkładu fosforu), ADP ponownie staje się cząsteczką ATP. Ponieważ ATP jest bardzo reaktywne i nietrwałe, komórka nie gromadzi go na zapas; długoterminowym magazynem pozostają skrobia, glikogen oraz tłuszcze.

```derivation
title: 'Cykl przemian ATP ↔ ADP jako nośnik energii'
intro: 'Zapisz równania hydrolizy ATP (uwalnianie energii do pracy komórki) oraz fosforylacji ADP (wiązanie energii z katabolizmu lub światła).'
idea: 'Hydroliza rozcina skrajne wiązanie bezwodnikowe z udziałem wody i jest reakcją egzoergiczną. Fosforylacja odtwarza to wiązanie kosztem dopływu energii i jest reakcją endoergiczną.'
steps:
  - eq: '\text{ATP} + \text{H}_2\text{O} \longrightarrow \text{ADP} + \text{P}_i + \text{energia}\quad (\Delta G^\circ \approx -30{,}5\ \text{kJ/mol})'
    op: 'Hydroliza ATP (sprzężona z pracą komórki)'
    why: 'Znak minus przy $\Delta G^\circ$ oznacza, że energia swobodna układu maleje – reakcja uwalnia energię, którą enzymy przekazują m.in. pompom jonowym, białkom mięśniowym lub syntezie polimerów.'
  - eq: '\text{ADP} + \text{P}_i + \text{energia} \longrightarrow \text{ATP} + \text{H}_2\text{O}\quad (\Delta G^\circ \approx +30{,}5\ \text{kJ/mol})'
    op: 'Fosforylacja ADP (sprzężona z oddychaniem lub fotosyntezą)'
    why: 'Komórka wykorzystuje trzy główne sposoby fosforylacji ADP: substratową, oksydacyjną (w mitochondriach) oraz fotofosforylację (w chloroplastach).'
final: '\text{ATP} + \text{H}_2\text{O} \rightleftharpoons \text{ADP} + \text{P}_i'
result: 'Każda cząsteczka ATP krąży w tym cyklu setki razy w ciągu doby, łącząc reakcje kataboliczne z anabolicznymi.'
```

```scene
model: biologia/obrot-atp
title: Jak trzy cząsteczki ATP mogą wystarczyć na sześć cykli pracy?
experiment: Ustaw sześć cykli i porównaj oba warianty. Skąd za każdym razem pochodzi energia potrzebna do odtworzenia ATP?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: slider
    label: Planowane cykle
    min: 0
    max: 6
    step: 1
    value: 0
  - id: odnowa
    type: toggle
    value: false
    label: Odtwarzaj ATP
steps:
  - title: Mała pula
    text: Trzy wiersze odpowiadają trzem cząsteczkom ATP. Każda ma trzy reszty fosforanowe. Każde pole na dole to miejsce na jeden cykl pracy. Potrzeba na niego jednej cząsteczki ATP.
    state:
      wartosc: 0
  - title: Po trzech cyklach
    text: Bez odnowy każda z trzech cząsteczek ATP po reakcji z wodą daje ADP i oddzielny fosforan. Energia uwolniona w reakcji umożliwia pracę. Włącz odnowę i sprawdź, co stało się z fosforanami.
    state:
      wartosc: 3
  - title: Czy praca trwa dalej?
    text: Porównaj liczbę wykonanych cykli bez odnowy i z odnową. W drugim wariancie po każdym użyciu energia z oddychania pozwala ponownie połączyć ADP i fosforan w ATP. Przy tym powstaje woda.
    state:
      wartosc: 6
```

## Przenośniki elektronów i protonów: NAD⁺, FAD i NADP⁺

W metabolizmie energia nie przemieszcza się wyłącznie w postaci ATP. W komórkowych **reakcjach redoks** (utleniania i redukcji) jedne związki oddają elektrony (**utlenianie**), a inne je przyjmują (**redukcja** – wbrew nazwie utlenianie nie wymaga udziału gazowego tlenu). Podczas utleniania glukozy od substratu odrywane są **elektrony ($\text{e}^-$)** wraz z **protonami ($\text{H}^+$)**, czyli równoważniki atomów wodoru.

Gdyby te elektrony nie zostały bezpiecznie przechwycone, reakcje redoks szybko by się zatrzymały. Tę rolę pełnią wyspecjalizowane **koenzymy** – niebiałkowe związki organiczne współpracujące z enzymami (same nie są białkami enzymatycznymi), zbudowane na bazie witamin z grupy B. Działają jako odwracalne przenośniki: przyjmując elektrony, ulegają **redukcji**, a oddając je w innym miejscu komórki, ulegają **utlenieniu** i wracają do kolejnych reakcji.

```steps
title: 'Trzy najważniejsze przenośniki elektronów w komórce'
steps:
  - icon: 🔋
    title: 'NAD⁺ / NADH + H⁺ (głównie katabolizm)'
    text: 'Dinukleotyd nikotynoamidoadeninowy zbiera po $2$ elektrony i $1$ proton (drugi proton pozostaje w roztworze) podczas glikolizy, reakcji pomostowej i cyklu Krebsa. Zredukowany $\text{NADH}$ przekazuje elektrony na mitochondrialny łańcuch oddechowy, co napędza masową syntezę $\text{ATP}$.'
  - icon: ⚡
    title: 'FAD / FADH₂ (katabolizm w mitochondrium)'
    text: 'Dinukleotyd flawinoadeninowy przyjmuje $2$ elektrony i $2$ protony, przechodząc w $\text{FADH}_2$. Powstaje m.in. w cyklu Krebsa i podczas rozkładu kwasów tłuszczowych, a następnie oddaje elektrony do łańcucha oddechowego (nieco dalej niż $\text{NADH}$, więc daje mniej $\text{ATP}$).'
  - icon: 🌱
    title: 'NADP⁺ / NADPH + H⁺ (głównie anabolizm)'
    text: 'Fosforan dinukleotydu nikotynoamidoadeninowego ma dodatkową grupę fosforanową, dzięki której enzymy odróżniają go od $\text{NAD}^+$. W fazie jasnej fotosyntezy ulega redukcji do $\text{NADPH}$, a w fazie ciemnej (cyklu Calvina) dostarcza elektronów do redukcji $\text{CO}_2$ w glukozę.'
done: 'Dzięki podziałowi na NAD⁺/FAD i NADP⁺ komórka niezależnie steruje utlenianiem w katabolizmie i redukcją w anabolizmie!'
```

```derivation
title: 'Zapis reakcji redoks trzech przenośników elektronów'
intro: 'Porównaj formy utlenione (ubogie w elektrony) oraz formy zredukowane (bogate w wysokoenergetyczne elektrony) koenzymów $\text{NAD}^+$, $\text{FAD}$ i $\text{NADP}^+$.'
idea: 'Redukcja to zawsze przyłączenie elektronów ($+2\text{e}^-$), natomiast utlenianie to ich oddanie ($-2\text{e}^-$). W zapisie biologicznym elektronom towarzyszą protony $\text{H}^+$.'
steps:
  - eq: '\text{NAD}^+ + 2\text{H}^+ + 2\text{e}^- \rightleftharpoons \text{NADH} + \text{H}^+'
    op: 'Redukcja (w prawo) i utlenianie (w lewo) $\text{NAD}^+$'
    why: 'Cząsteczka $\text{NAD}^+$ wiąże kowalencyjnie jon wodorkowy ($\text{H}^-$, czyli $1$ proton i $2$ elektrony), dlatego drugi proton $\text{H}^+$ zapisuje się obok jako wolny jon w roztworze.'
  - eq: '\text{FAD} + 2\text{H}^+ + 2\text{e}^- \rightleftharpoons \text{FADH}_2'
    op: 'Redukcja (w prawo) i utlenianie (w lewo) $\text{FAD}$'
    why: 'Pierścień flawinowy w $\text{FAD}$ wiąże oba atomy wodoru ($2\text{H}^+ + 2\text{e}^-$), tworząc obojętną cząsteczkę $\text{FADH}_2$.'
  - eq: '\text{NADP}^+ + 2\text{H}^+ + 2\text{e}^- \rightleftharpoons \text{NADPH} + \text{H}^+'
    op: 'Redukcja (w prawo) i utlenianie (w lewo) $\text{NADP}^+$'
    why: 'Zredukowany $\text{NADPH}$ wraz z $\text{ATP}$ tworzy tzw. siłę asymilacyjną niezbędną w anabolicznych syntezach, zwłaszcza w cyklu Calvina.'
final: '\text{forma utleniona} + 2\text{H}^+ + 2\text{e}^- \rightleftharpoons \text{forma zredukowana}'
result: 'Wszystkie trzy przenośniki transportują po jednej parze elektronów ($2\text{e}^-$), lecz obsługują różne działy metabolizmu.'
```

```callout
kind: zapamietaj
title: Prosty sposób na rozróżnienie NAD⁺ i NADP⁺
text: 'Zapamiętaj literę **P** w skrócie **NADP⁺** jako podpowiedź: „**P** – **p**rodukcja (anabolizm, **p**hotosynthesis)”. **NADP⁺/NADPH** obsługuje głównie syntezy (redukcję $\text{CO}_2$ w fotosyntezie), natomiast **NAD⁺/NADH** oraz **FAD/FADH₂** działają w szlakach rozkładu paliwa (oddychaniu komórkowym).'
```

## Zadanie do samodzielnego sprawdzenia

```reveal
title: 'Zadanie: Co się stanie z cyklem Calvina, gdy zabraknie NADP⁺ lub ADP?'
prompt: 'W fazie jasnej fotosyntezy powstają $\text{ATP}$ oraz $\text{NADPH} + \text{H}^+$, które są zużywane w fazie ciemnej (cyklu Calvina). Wyjaśnij, dlaczego całkowite zatrzymanie cyklu Calvina po krótkim czasie zahamuje również reakcje fazy jasnej, mimo że na liść nadal pada intensywne światło.'
hint: 'Pomyśl, co jest niezbędnym substratem w fazie jasnej do wytworzenia kolejnych cząsteczek $\text{ATP}$ i $\text{NADPH}$.'
answer: |
  Pula nukleotydów w chloroplaście jest ograniczona. Aby faza jasna mogła nadal produkować $\text{ATP}$ i $\text{NADPH}$, musi nieustannie otrzymywać z powrotem ich „rozładowane” formy z cyklu Calvina: **$\text{ADP} + \text{P}_i$** oraz utleniony akceptor elektronów **$\text{NADP}^+$**. Gdy cykl Calvina ustaje, cały zapas $\text{ADP}$ i $\text{NADP}^+$ szybko zostaje zamieniony w $\text{ATP}$ i $\text{NADPH}$, przez co brakuje wolnych akceptorów do kontynuowania fazy jasnej.
```

## Sprawdź się

```quiz
title: Sprawdź się – zasady metabolizmu, ATP i przenośniki elektronów
questions:
  - question: 'Czym różni się cykl metaboliczny od liniowego szlaku metabolicznego?'
    options:
      - text: 'W cyklu metabolicznym związek wyjściowy przyłączający substrat zostaje na końcu pętli odtworzony, a w szlaku liniowym substrat przechodzi kolejno w odmienny produkt końcowy.'
        correct: true
      - text: 'Cykl metaboliczny nie wymaga udziału enzymów, a szlak liniowy wymaga enzymów.'
        feedback: 'Każdy etap zarówno szlaku liniowego, jak i cyklu metabolicznego jest katalizowany przez swoiste enzymy.'
      - text: 'Cykle metaboliczne są wyłącznie anaboliczne, a szlaki liniowe wyłącznie kataboliczne.'
        feedback: 'Cykl Krebsa jest kataboliczny, a cykl Calvina anaboliczny – oba typy występują w obu nurtach metabolizmu.'
    explanation: 'Istotą cyklu (np. cyklu Krebsa lub Calvina) jest regeneracja związku początkowego zamykającego pętlę przemian.'
  - question: 'Która cecha budowy cząsteczki ATP bezpośrednio odpowiada za uwalnianie dużej porcji energii podczas jej hydrolizy do ADP i Pi?'
    options:
      - text: 'Odpychanie elektrostatyczne trzech ujemnie naładowanych reszt fosforanowych połączonych wiązaniami bezwodnikowymi.'
        correct: true
      - text: 'Obecność wiązań peptydowych między adeniną a rybozą.'
        feedback: 'ATP nie jest białkiem i nie zawiera wiązań peptydowych – adeninę z rybozą łączy wiązanie N-glikozydowe.'
      - text: 'Całkowita nierozpuszczalność ATP w wodzie i tworzenie kryształów w cytozolu.'
        feedback: 'ATP jest silnie polarne i doskonale rozpuszcza się w wodnym środowisku cytozolu.'
    explanation: 'Trzy ujemne reszty fosforanowe odpychają się elektrostatycznie; odłączenie skrajnej grupy stabilizuje układ i uwalnia energię do pracy białek.'
  - question: 'Która para opisuje prawidłowe dopasowanie przenośnika elektronów do jego głównego obszaru działania?'
    options:
      - text: 'NAD⁺ i FAD – głównie szlaki kataboliczne (oddychanie komórkowe); NADP⁺ – głównie szlaki anaboliczne (fotosynteza).'
        correct: true
      - text: 'NADP⁺ – wyłącznie rozkład glukozy w mitochondriach; FAD – wyłącznie redukcja CO₂ w chloroplastach.'
        feedback: 'Jest odwrotnie: NADP⁺ działa przede wszystkim w fotosyntezie, a FAD w oddychaniu w mitochondriach.'
      - text: 'Wszystkie trzy koenzymy służą wyłącznie do transportu tlenu we krwi.'
        feedback: 'Tlen we krwi transportuje hemoglobina; NAD⁺, FAD i NADP⁺ przenoszą elektrony i protony wewnątrz komórek.'
    explanation: 'Rozdzielenie puli NAD⁺/FAD (katabolizm) i NADP⁺ (anabolizm) pozwala komórce prowadzić utlenianie i redukcję równolegle.'
  - question: 'Podczas pewnej reakcji biochemicznej cząsteczka NAD⁺ przyjmuje dwa elektrony i jeden proton, przechodząc w NADH. Jaką reakcję przeszedł przenośnik NAD⁺?'
    options:
      - text: 'Redukcję (został zredukowany do NADH).'
        correct: true
      - text: 'Utlenienie (został utleniony do NADH).'
        feedback: 'Utlenianie polega na oddawaniu elektronów, natomiast przyjmowanie elektronów to redukcja.'
      - text: 'Hydrolizę wiązania bezwodnikowego.'
        feedback: 'Przejście NAD⁺ w NADH to reakcja redoks (przeniesienie elektronów), a nie hydroliza.'
    explanation: 'Przyjęcie elektronów przez NAD⁺ oznacza jego redukcję; równocześnie substrat oddający te elektrony ulega utlenieniu.'
```

## Podsumowanie

- **Szlak metaboliczny** to liniowy lub rozgałęziony ciąg reakcji enzymatycznych (np. glikoliza), a **cykl metaboliczny** to zamknięta pętla odtwarzająca związek wyjściowy (np. cykl Krebsa, cykl Calvina).
- **Anabolizm** (synteza, reakcje endoergiczne) i **katabolizm** (rozkład, reakcje egzoergiczne) są ze sobą sprzężone przez wspólny obieg **ATP**, przenośników elektronów oraz związków pośrednich.
- **ATP** (adenina + ryboza + $3$ ujemne reszty fosforanowe) uwalnia energię w wyniku hydrolizy skrajnego wiązania bezwodnikowego ($\text{ATP} + \text{H}_2\text{O} \to \text{ADP} + \text{P}_i$) i jest stale odtwarzany w fosforylacji.
- **$\text{NAD}^+$** i **$\text{FAD}$** przenoszą elektrony i protony głównie w katabolizmie (oddychaniu), natomiast **$\text{NADP}^+$** dostarcza siły redukcyjnej ($\text{NADPH}$) w anabolizmie (m.in. w fotosyntezie).
