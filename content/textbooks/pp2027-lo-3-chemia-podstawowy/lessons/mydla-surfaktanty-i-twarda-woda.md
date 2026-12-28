---
title: "Laboratorium i projekt mydlarski: jak mydło rozpuszcza tłuszcz w wodzie i dlaczego przegrywa z twardą wodą?"
requirements: ["V.1", "V.9", "S1.G1.4"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz budowę amfifilową mydła jako substancji powierzchniowo czynnej (surfaktantu) oraz rolę hydrofobowego ogona i hydrofilowej główki,'
  - 'opiszesz krok po kroku mechanizm obniżania napięcia powierzchniowego wody, tworzenia miceli i zmywania tłustych zabrudzeń,'
  - 'zapiszesz równania reakcji anionów mydła z jonami wapnia i magnezu oraz wyjaśnisz, dlaczego w twardej wodzie mydło słabo się pieni i zostawia osad,'
  - 'zaplanujesz i bezpiecznie przeprowadzisz projekt otrzymywania mydła oraz samodzielnie zbadasz jego działanie w wodzie miękkiej i twardej, wpływ na napięcie powierzchniowe oraz odczyn pH.'
keywords: [mydło, surfaktant, substancja powierzchniowo czynna, budowa amfifilowa, micela, napięcie powierzchniowe, twarda woda, zmydlanie tłuszczów]
---

## Dlaczego sama woda spływa po tłustych rękach?

Spróbuj umyć dłonie pobrudzone oliwą albo masłem wyłącznie pod strumieniem zimnej wody. Woda zbija się w kropelki i spływa po skórze, a tłusta warstwa prawie nie drgnie.

Przyczyna tkwi w budowie cząsteczek. **Woda jest silnie polarna** (jej cząsteczki przyciągają się mocnymi wiązaniami wodorowymi), natomiast **tłuszcz jest niepolarny** (złożony z długich łańcuchów węglowodorowych). Cząsteczki wody przyciągają się nawzajem tak mocno, że wypychają tłuszcz na zewnątrz.

Wystarczy jednak potrzeć dłonie mydłem, by tłuszcz oderwał się od skóry i spłynął w odpływie. Jeśli jednak pojedziesz w region, gdzie z kranu płynie **twarda woda** (woda zawierająca dużo rozpuszczonych jonów wapnia $\text{Ca}^{2+}$ i magnezu $\text{Mg}^{2+}$), ta sama kostka mydła pieni się słabo i zostawia na umywalce szarobiały osad.

Aby zrozumieć, jak mydło łączy tłuszcz z wodą i dlaczego przegrywa z twardą wodą, poznaj jego budowę.

## Cząsteczka o dwóch obliczach: mydło jako surfaktant

```recap
title: Przypomnienie – polarność, kwasy tłuszczowe i twardość wody
tabs:
  - label: Fragmenty polarne i niepolarne
    text: |
      Polarne grupy funkcyjne przyciągają wodę (są hydrofilowe), a długie łańcuchy węglowodorowe odpychają wodę (są hydrofobowe) i dobrze mieszają się z tłuszczami.
    link: /lekcja/pp2027-lo-2-chemia-podstawowy/fragmenty-polarne-i-niepolarne
  - label: Kwasy tłuszczowe
    text: |
      Wyższe kwasy tłuszczowe (np. palmitynowy, stearynowy, oleinowy) mają długi, niepolarny łańcuch węglowodorowy zakończony grupą karboksylową $-\text{COOH}$.
    link: /lekcja/pp2027-lo-3-chemia-podstawowy/kwasy-karboksylowe-i-tluszczowe
  - label: Twardość wody
    text: |
      Twarda woda zawiera podwyższone stężenie rozpuszczonych kationów $\text{Ca}^{2+}$ i $\text{Mg}^{2+}$ wypłukanych ze skał wapiennych i dolomitowych.
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/krzemionka-szklo-wapien-gips-i-twardosc-wody
```

Pod względem chemicznym tradycyjne **mydła** to **sole metali** (najczęściej sodu $\text{Na}^+$ – mydła twarde w kostce, albo potasu $\text{K}^+$ – mydła miękkie, maziste) oraz **wyższych kwasów tłuszczowych**: palmitynowego, stearynowego i oleinowego.

Klasycznym przykładem mydła twardego jest **stearynian sodu** ($\text{C}_{17}\text{H}_{35}\text{COONa}$). W wodzie rozpuszcza się i dysocjuje (rozpada) na jony:

$$
\text{C}_{17}\text{H}_{35}\text{COONa} \xrightarrow{\text{H}_2\text{O}} \text{C}_{17}\text{H}_{35}\text{COO}^- + \text{Na}^+
$$

Całą pracę myjącą wykonuje anion stearynianowy $\text{C}_{17}\text{H}_{35}\text{COO}^-$. Ma on **budowę amfifilową** (z gr. *amphi* – podwójny, *philos* – lubiący), czyli łączy w jednej drobinie dwa chemiczne przeciwieństwa:

1. **Długi, niepolarny, hydrofobowy „ogon” ($\text{C}_{17}\text{H}_{35}-$):** woda go wypycha, ale za to chętnie łączy się z niepolarnymi tłuszczami (jest *lipofilowy*) za pomocą słabych **oddziaływań van der Waalsa** (przyciągań między stykającymi się niepolarnymi powierzchniami).
2. **Mała, jonowa, hydrofilowa „główka” ($-\text{COO}^-$):** ma pełny ładunek ujemny, więc bardzo silnie przyciąga dodatnie bieguny ($\delta^+$) polarnych cząsteczek wody.

```callout
kind: definicja
title: Mydło i substancja powierzchniowo czynna (surfaktant)
text: '**Mydła** to sole metali (najczęściej sodu lub potasu) i wyższych kwasów tłuszczowych, np. stearynian sodu ($\text{C}_{17}\text{H}_{35}\text{COONa}$). **Substancja powierzchniowo czynna (surfaktant)** to związek o budowie **amfifilowej** (złożony z części hydrofobowej i hydrofilowej), który gromadzi się na granicy faz (np. woda–powietrze lub woda–tłuszcz), obniża napięcie powierzchniowe wody i ułatwia emulgowanie zabrudzeń.'
```

## Jak mydło usuwa brud? Dwa mechanizmy w akcji

Kiedy wrzucasz mydło do wody, miliardy amfifilowych anionów w ułamku sekundy robią dwie rzeczy naraz.

### 1. Rozbijają „błonkę” na powierzchni wody (obniżanie napięcia powierzchniowego)

Na powierzchni czystej wody cząsteczki $\text{H}_2\text{O}$ są ciągnięte przez sąsiadki w dół i na boki, bo nad nimi jest już tylko powietrze. Tworzą napiętą, sprężystą „błonkę” – to **napięcie powierzchniowe**. Dzięki niemu na wodzie unoszą się drobinki pieprzu czy lekkie owady, ale jednocześnie utrudnia ono wodzie wnikanie w drobne włókna ubrań i szczeliny skóry.

Aniony mydła natychmiast uciekają swoimi hydrofobowymi ogonami ku granicy z powietrzem: **główki $-\text{COO}^-$ zostają zanurzone w wodzie, a ogony sterczą w powietrze**. Rozsuwają cząsteczki wody na powierzchni i przerywają sieć wiązań wodorowych – **napięcie powierzchniowe gwałtownie spada**. Woda łatwiej zwilża brudną tkaninę i dociera pod warstwę tłuszczu, a jednocześnie potrafi rozciągnąć się w cienkie, elastyczne błonki wokół pęcherzyków powietrza – właśnie tak powstaje obfita piana!

To właśnie zobaczysz w klasycznym **doświadczeniu z pieprzem na wodzie**: gdy posypiesz powierzchnię wody pieprzem i dotkniesz środka patyczkiem z kroplą mydła, w miejscu dotknięcia napięcie powierzchniowe natychmiast maleje. Silniejsze napięcie czystej wody przy krawędziach naczynia gwałtownie „ściąga” powierzchnię cieczy razem z pieprzem ku brzegom miski!

### 2. Zamykają tłuszcz w mikroskopijnych kulkach – powstawanie miceli

Gdy woda z mydłem dociera do tłustej plamy, hydrofobowe ogony anionów wbijają się w tłuszcz, a ujemne, hydrofilowe główki $-\text{COO}^-$ pozostają od strony wody. Podczas pocierania tłuszcz rozpada się na drobne kropelki szczelnie otoczone anionami mydła – takie kuliste struktury nazywamy **micelami**.

Ponieważ wszystkie micele mają ujemnie naładowaną powierzchnię, odpychają się od siebie i nie zlewają z powrotem w jedną plamę. Tworzą mleczną **emulsję** (trwałą mieszaninę drobnych kropelek jednej cieczy zawieszonych w drugiej), którą strumień wody łatwo spłukuje. Obejrzyj ten mechanizm na modelu.

```scene
model: chemia/cis-tluszcze-i-micele-mydla
title: 'Jak aniony mydła otaczają kropelkę tłuszczu'
caption: 'Model umowny: 14 anionów zamiast miliardów, proporcje nie w skali, cząsteczek wody nie narysowano.'
height: 520
markers: false
params: { widok: micela, ca: 0 }
controls:
  - id: etap
    label: Etap
    type: choice
    value: 0
    options: [{ value: 0, label: mydło w wodzie }, { value: 1, label: micela }, { value: 2, label: dwie micele }]
steps:
  - title: Mydło rozpuszczone w wodzie
    text: 'Stearynian sodu rozpadł się na jony. Fioletowe kółka z plusem to kationy $\text{Na}^+$. Każdy anion ma niebieską **głowę** $-\text{COO}^-$ i długi **ogon** węglowodorowy. W środku pływa kropelka tłuszczu.'
    state: { etap: 0, ca: 0 }
  - title: Głowa lubi wodę
    text: 'Głowa ma pełny ładunek ujemny, więc silnie przyciąga dodatnie bieguny cząsteczek wody. Jest **hydrofilowa**.'
    state: { etap: 0, ca: 0 }
    focus: glowa
  - title: Ogon wody unika
    text: 'Ogon $\text{C}_{17}\text{H}_{35}-$ jest niepolarny, tak jak tłuszcz. Woda go wypycha, a tłuszcz „przyjmuje”. Jest **hydrofobowy**.'
    state: { etap: 0, ca: 0 }
    focus: ogon
  - title: Ogony wbijają się w tłuszcz
    text: 'Aniony ustawiają się wokół kropelki: ogony do środka, głowy na zewnątrz, ku wodzie. Tak powstaje **micela**.'
    state: { etap: 1, ca: 0 }
  - title: Ujemny płaszcz
    text: 'Cała powierzchnia miceli jest pokryta głowami $-\text{COO}^-$ – ma ładunek ujemny i styka się z wodą jak coś rozpuszczalnego.'
    state: { etap: 1, ca: 0 }
    focus: glowa
  - title: Dlaczego kropelki się nie zlewają
    text: 'Druga micela ma taki sam ujemny płaszcz. Ładunki jednoimienne **odpychają się**, więc kropelki tłuszczu pozostają osobno – jako emulsja, którą woda spłukuje.'
    state: { etap: 2, ca: 0 }
parts:
  - id: glowa
    name: Głowa hydrofilowa
    text: 'Grupa $-\text{COO}^-$ z ładunkiem ujemnym. Zostaje po stronie wody.'
  - id: ogon
    name: Ogon hydrofobowy
    text: 'Łańcuch $\text{C}_{17}\text{H}_{35}-$. Łączy się z tłuszczem oddziaływaniami van der Waalsa.'
  - id: tluszcz
    name: Kropelka tłuszczu
    text: 'Niepolarna, nie miesza się z wodą. W miceli jest zamknięta w środku.'
  - id: jon-sodu
    name: Kationy sodu
    text: 'Pozostają w roztworze – nie biorą udziału w tworzeniu miceli.'
  - id: bilans
    name: Bilans anionów
    text: 'Ile anionów mydła jest wolnych, ile w miceli, a ile w osadzie.'
```

Gdy woda z mydłem dociera do tłustej plamy, zaczyna się akcja ratunkowa na skalę nanometrów:

```text
  1. Anion mydla (surfaktant)          2. Na powierzchni wody (nizsze napiecie)

       ogon hydrofobowy     glowka        /  /  /  /  /  /  /  /    powietrze
       (lubi tluszcz)    hydrofilowa     ~~~~~~~~~~~~~~~~~~~~~~~~~~ granica faz
                                         (-) (-) (-) (-) (-) (-)    woda
  /\/\/\/\/\/\/\/\/\/\---( COO- )

  3. Micela z kropla tluszczu w srodku (w wodzie)

                      (-)
                   \   |   /
               (-)  \  |  /  (-)          <-- ujemne glowki (-COO-)
                  \  \ | /  /                 zwracaja sie do wody i
             (-)---[ TLUSZCZ ]---(-)          ODPYCHAJA inne micele!
                  /  / | \  \
               (-)  /  |  \  (-)          <-- ogony wbite w niepolarny
                   /   |   \                  tluszcz trzymaja go w srodku
                      (-)
```

- Hydrofobowe ogony wbijają się w warstwę niepolarnego tłuszczu, a hydrofilowe główki $-\text{COO}^-$ wystają na zewnątrz, otaczając się dipolami wody.
- Pod wpływem pocierania dłoni lub ruchu pralki warstwa tłuszczu odrywa się i rozpada na mikroskopijne kropelki, z których każda jest szczelnie opancerzona płaszczem anionów mydła – powstają **micele**.
- Dlaczego kropelki tłuszczu nie zlewają się z powrotem w jedną tłustą plamę? Spójrz na powierzchnię miceli: cała jest pokryta **ujemnie naładowanymi główkami $-\text{COO}^-$**! Jednoimienne ładunki **odpychają się elektrostatycznie**, więc micele swobodnie pływają osobno w wodzie jako mleczna **emulsja**, którą strumień z kranu bez trudu spłukuje!

```callout
kind: ciekawostka
title: 'Jak mydło niszczy wirusy w 20 sekund?'
text: 'Wiele groźnych wirusów (np. wirus grypy czy koronawirusy) ma zewnętrzną otoczkę zbudowaną z dwuwarstwy lipidowej – chemicznego kuzyna tłuszczu. Podczas dokładnego mycia rąk przez $20\text{–}30\text{ s}$ hydrofobowe ogony mydła wbijają się w tę lipidową osłonę jak kliny, rozrywają ją na kawałki i zamykają fragmenty wirusa w micelach, które spływają z wodą. Zwykłe mydło nie tylko „zmywa” drobnoustroje ze skóry, lecz także fizycznie je rozbraja!'
```

```order
title: 'Jak mydło usuwa tłustą plamę? Ułóż etapy w prawidłowej kolejności'
task: 'Przesuń strzałkami poniższe opisy od pierwszego zetknięcia mydła z wodą aż po spłukanie czystej tkaniny.'
items:
  - 'Mydło rozpuszcza się w wodzie i dysocjuje na kationy $\text{Na}^+$ oraz amfifilowe aniony (np. $\text{C}_{17}\text{H}_{35}\text{COO}^-$).'
  - 'Aniony mydła obniżają napięcie powierzchniowe wody, dzięki czemu woda łatwiej zwilża tkaninę i dociera do tłustej plamy.'
  - 'Niepolarne, hydrofobowe ogony mydła wbijają się w tłuszcz, podczas gdy polarne główki $-\text{COO}^-$ pozostają po stronie wody.'
  - 'Pod wpływem pocierania tłuszcz rozpada się na drobne kropelki otoczone anionami mydła – powstają ujemnie naładowane micele.'
  - 'Micele odpychają się elektrostatycznie (tworzą trwałą emulsję w wodzie) i zostają spłukane wraz ze strumieniem wody.'
```

## Dlaczego mydło przegrywa z twardą wodą?

**Twarda woda** zawiera podwyższone stężenie rozpuszczonych dwudodatnich kationów metali – przede wszystkim **jonów wapnia ($\text{Ca}^{2+}$)** i **jonów magnezu ($\text{Mg}^{2+}$)** ze skał wapiennych i dolomitowych.

Mydła sodowe i potasowe dobrze rozpuszczają się w wodzie, ale **sole wapniowe i magnezowe wyższych kwasów tłuszczowych są praktycznie nierozpuszczalne**. Gdy mydło trafia do twardej wody, każdy jon $\text{Ca}^{2+}$ lub $\text{Mg}^{2+}$ wiąże dwa ujemne aniony mydła i strąca je z roztworu jako szarobiały osad.

Sprawdź teraz na modelu, jak jony wapnia zabierają aniony z miceli.

```scene
model: chemia/cis-tluszcze-i-micele-mydla
title: 'Twarda woda zabiera mydło'
caption: 'Dodawaj jony wapnia suwakiem. Model umowny: 14 anionów mydła, proporcje nie w skali. Jony magnezu działają tak samo.'
height: 520
markers: false
params: { widok: micela, etap: 1 }
controls:
  - { id: ca, label: 'Jony Ca²⁺ w wodzie', type: slider, min: 0, max: 7, step: 1, value: 0 }
steps:
  - title: Woda miękka
    text: 'Bez jonów wapnia wszystkie 14 anionów mydła otacza kropelkę tłuszczu. Płaszcz jest szczelny.'
    state: { etap: 1, ca: 0 }
  - title: Jeden jon wapnia
    text: 'Kation $\text{Ca}^{2+}$ ma ładunek $2+$, więc przyciąga **dwa** aniony mydła naraz. Powstaje obojętna, nierozpuszczalna drobina – opada na dno.'
    state: { etap: 1, ca: 1 }
    focus: jon-wapnia
  - title: Ile mydła zabiorą trzy jony?
    text: 'Zanim przejdziesz dalej, policz: ile anionów zwiążą trzy jony $\text{Ca}^{2+}$ i ile zostanie w miceli?'
    state: { etap: 1, ca: 1 }
  - title: Sprawdź
    text: 'Trzy jony wiążą $3 \cdot 2 = 6$ anionów, w miceli zostaje 8. W płaszczu kropelki pojawiają się luki.'
    state: { etap: 1, ca: 3 }
    focus: bilans
  - title: Osad zamiast piany
    text: 'Szarobiały nalot na wannie to właśnie te drobiny: sól wapniowa kwasu tłuszczowego. Mydło, które trafiło do osadu, już nie myje.'
    state: { etap: 1, ca: 5 }
    focus: osad
  - title: Bardzo twarda woda
    text: 'Siedem jonów wapnia wiąże wszystkie 14 anionów. Kropelka tłuszczu zostaje bez osłony. Dopiero nadmiar mydła – ponad to, co zabrał wapń – zacznie myć.'
    state: { etap: 1, ca: 7 }
parts:
  - id: jon-wapnia
    name: Jon wapnia
    text: 'Kation $\text{Ca}^{2+}$ z twardej wody. Jeden wiąże dwa aniony mydła.'
  - id: osad
    name: Osad
    text: 'Stearynian wapnia $(\text{C}_{17}\text{H}_{35}\text{COO})_2\text{Ca}$ – nierozpuszczalny w wodzie.'
  - id: glowa
    name: Głowy anionów
    text: 'Ujemne grupy $-\text{COO}^-$: w miceli zwrócone ku wodzie, w osadzie – ku jonowi wapnia.'
  - id: tluszcz
    name: Kropelka tłuszczu
    text: 'Im mniej anionów zostaje, tym większe luki w jej osłonie.'
  - id: bilans
    name: Bilans anionów i równanie
    text: 'Suma zawsze wynosi 14: część w miceli, część w osadzie.'
```

W wodzie twardej aniony mydła szybko znikają z roztworu, tworząc nierozpuszczalny osad według równań jonowych skróconych:

$$
2\text{C}_{17}\text{H}_{35}\text{COO}^- + \text{Ca}^{2+} \to (\text{C}_{17}\text{H}_{35}\text{COO})_2\text{Ca}\downarrow
$$

$$
2\text{C}_{17}\text{H}_{35}\text{COO}^- + \text{Mg}^{2+} \to (\text{C}_{17}\text{H}_{35}\text{COO})_2\text{Mg}\downarrow
$$

W laboratorium twardą wodę łatwo zamodelować roztworem chlorku wapnia ($\text{CaCl}_2$). W zapisie cząsteczkowym reakcja strącania mydła wapniowego wygląda wówczas tak:

$$
2\text{C}_{17}\text{H}_{35}\text{COONa} + \text{CaCl}_2 \to (\text{C}_{17}\text{H}_{35}\text{COO})_2\text{Ca}\downarrow + 2\text{NaCl}
$$

Jakie są tego skutki w życiu codziennym?
- **Strata mydła i brak piany:** dopóki w wodzie pływają wolne jony $\text{Ca}^{2+}$ i $\text{Mg}^{2+}$, mydło marnuje się na ich strącanie, zamiast tworzyć pianę i micele.
- **Osad na wannie i tkaninach:** wytrącone mydło wapniowe/magnezowe jest lepkie i nierozpuszczalne – osiada jako matowy, szary nalot na armaturze oraz wnika między włókna pranych ubrań, przez co stają się sztywne i szare.
- **Dlaczego żele pod prysznic i proszki do prania działają nawet w twardej wodzie?** Ponieważ zamiast tradycyjnego mydła zawierają **syntetyczne detergenty** (np. alkilosiarczany, takie jak laurylosiarczan sodu – *Sodium Lauryl Sulfate*, alkiloeterosiarczany, jak *Sodium Laureth Sulfate*, czy alkilobenzenosulfoniany). Ich sole wapniowe i magnezowe są **dobrze rozpuszczalne w wodzie**, więc nie strącają osadu!

## Projekt badawczy i laboratorium mydlarskie

Czas zamienić teorię w prawdziwy eksperyment! W zespole $2\text{–}3$-osobowym przygotujesz własną próbkę mydła (według jednego z dwóch wariantów wybranych z nauczycielem), a następnie **samodzielnie zbadasz jej właściwości fizyczne i chemiczne** oraz opracujesz krótki raport lub plakat prezentujący wyniki.

```callout
kind: uwaga
title: 'Obowiązkowe zasady BHP w laboratorium mydlarskim'
text: 'Podczas całej pracy noś **okulary ochronne**, fartuch oraz **rękawiczki nitrylowe**. Jeśli zespół realizuje **Wariant A (zmydlanie z $\text{NaOH}$)**, pamiętaj, że wodorotlenek sodu ($\text{NaOH}$) jest **silnie żrący** – może trwale uszkodzić wzrok i poparzyć skórę; pracuj wyłącznie pod bezpośrednim nadzorem nauczyciela, gorącą zlewkę przenoś wyłącznie przez szczypce lub rękawicę termiczną i **nie używaj świeżo otrzymanego mydła laboratoryjnego do mycia rąk** (może zawierać nieprzereagowany $\text{NaOH}$!). W **Wariancie B (baza mydlana)** uważaj na gorącą parę i stopioną masę ($60\text{–}70^\circ\text{C}$).'
```

### Etap I: Otrzymywanie mydła (dwa warianty do wyboru z nauczycielem)

- **Wariant A – klasyczna reakcja zmydlania tłuszczu (hydroliza zasadowa):**
  Tłuszcz właściwy (np. $10\text{ g}$ oleju roślinnego lub kokosowego) ogrzewa się w zlewce w łaźni wodnej z roztworem $\text{NaOH}$ ($15\text{ cm}^3$ ok. $20\%$ roztworu z niewielkim dodatkiem etanolu ułatwiającego mieszanie) przez ok. $20\text{–}25\text{ min}$. Zachodzi **reakcja zmydlania** (rozkład wiązań estrowych tłuszczu przez mocną zasadę), w której powstają mydło sodowe i glicerol:

$$
\text{C}_3\text{H}_5(\text{OOCC}_{17}\text{H}_{35})_3 + 3\text{NaOH} \xrightarrow{T} 3\text{C}_{17}\text{H}_{35}\text{COONa} + \text{C}_3\text{H}_5(\text{OH})_3
$$

  Następnie mieszaninę wlewa się do nasyconego roztworu chlorku sodu ($\text{NaCl}$). Zachodzi **wysalanie** – silne stężenie soli obniża rozpuszczalność mydła, więc wytrąca się ono na powierzchni jako biały skrzep, a glicerol i nadmiar $\text{NaOH}$ zostają w roztworze. Produkt odsącza się na lejku i przemywa zimną wodą.

- **Wariant B – bezpieczny projekt z bazy mydlanej (glicerynowej) i analiza składu INCI:**
  Zespół analizuje etykietę kosmetycznej bazy mydlanej w systemie **INCI** (międzynarodowy system nazewnictwa składników kosmetyków, np. *Sodium Stearate* = stearynian sodu, *Sodium Palmitate* = palmitynian sodu, *Glycerin* = glicerol). Odważa ok. $30\text{ g}$ bazy, topi ją łagodnie w kąpieli wodnej ($60\text{–}70^\circ\text{C}$), dobiera bezpieczne dodatki (np. $2\text{–}3$ krople olejku zapachowego lub płatki owsiane), wlewa do foremki i studzi.

### Etap II: Samodzielne badanie właściwości otrzymanego mydła

Z kawałka otrzymanego mydła (ok. $0{,}5\text{ g}$) przygotuj w zlewce roztwór roboczy, rozpuszczając je w ok. $30\text{ cm}^3$ ciepłej wody destylowanej (ostudź do temperatury pokojowej). Zanim zaczniesz pomiary, **sformułuj hipotezy badawcze** dla każdego z trzech testów!

```steps
title: 'Instrukcja 3 obowiązkowych testów badawczych'
steps:
  - icon: '🌶️'
    title: 'Test 1: Wpływ mydła na napięcie powierzchniowe (próba z pieprzem)'
    text: 'Nalej czystej wody destylowanej do płytkiej szalki Petriego lub miseczki i posyp jej powierzchnię równomiernie szczyptą zmielonego pieprzu. Najpierw dotknij środka czystym, suchym patyczkiem (próba kontrolna), a potem drugim patyczkiem zanurzonym w roztworze Twojego mydła. Zapisz dokładne obserwacje.'
  - icon: '🫧'
    title: 'Test 2: Pienienie i strącanie osadu w wodzie miękkiej i twardej'
    text: 'Przygotuj $3$ opisane probówki z korkami. Wlej po $5\text{ cm}^3$: do probówki nr 1 – wody destylowanej (woda miękka), do nr 2 – wody kranowej, a do nr 3 – ok. $2\%$ roztworu $\text{CaCl}_2$ (model bardzo twardej wody). Do każdej dodaj dokładnie po $2\text{ cm}^3$ roztworu badanego mydła. Zatkaj korkami i energicznie wstrząsaj wszystkie trzy probówki przez dokładnie **$15\text{ s}$** (kontrola zmiennych!). Natychmiast zmierz linijką **wysokość warstwy piany (w mm)** i oceń mętność cieczy.'
  - icon: '🧪'
    title: 'Test 3: Pomiar odczynu (pH) roztworu mydła'
    text: 'Zmierz odczyn pH czystej wody destylowanej (próba kontrolna) oraz roztworu Twojego mydła za pomocą papierka uniwersalnego lub pH-metru. *(Dla porównania możesz zmierzyć też pH kropli zwykłego żelu pod prysznic rozcieńczonego wodą!)*'
  - icon: '🛢️'
    title: 'Test 4 (dodatkowy): Zdolność emulgowania oleju'
    text: 'Do dwóch probówek wlej po $5\text{ cm}^3$ wody destylowanej i $1\text{ cm}^3$ oleju roślinnego. Do drugiej dodaj $2\text{ cm}^3$ roztworu mydła. Wstrząsaj obie przez $15\text{ s}$, odstaw do statywu i porównaj wygląd warstw po $1$ oraz $5$ minutach.'
done: 'Zbierz wszystkie liczby i obserwacje w tabeli, a następnie przejdź do wnioskowania!'
```

### Karta obserwacji i plan prezentacji wyników zespołu

Poniżej znajdziesz wzorcową tabelę do uzupełnienia w trakcie eksperymentu (wartości wpiszesz z własnych pomiarów):

| Badana próba | Obserwacje makroskopowe (barwa, klarowność, osad) | Wynik pomiaru (wysokość piany w mm / pH) | Wniosek chemiczny |
| :--- | :--- | :---: | :--- |
| **Test 1:** pieprz + woda + mydło | Drobinki pieprzu po dotknięciu mydłem natychmiast uciekają ku krawędziom naczynia | brak pomiaru liczbowego | Mydło jako surfaktant obniża napięcie powierzchniowe wody. |
| **Test 2, probówka 1:** woda destylowana + mydło | Roztwór prawie klarowny, obfita, gęsta piana | np. $35\text{–}50\text{ mm}$ | Brak jonów $\text{Ca}^{2+}/\text{Mg}^{2+}$ – wolne aniony mydła tworzą pianę. |
| **Test 2, probówka 2:** woda kranowa + mydło | Lekkie zmętnienie, wyraźnie niższa warstwa piany | wynik zespołu (mm) | Część mydła wiąże jony $\text{Ca}^{2+}$ i $\text{Mg}^{2+}$ obecne w wodzie z kranu. |
| **Test 2, probówka 3:** roztwór $\text{CaCl}_2$ + mydło | Silne zmętnienie, białe kłaczki osadu, piana śladowa lub brak | np. $0\text{–}5\text{ mm}$ | Strącił się nierozpuszczalny osad mydła wapniowego $(\text{C}_{17}\text{H}_{35}\text{COO})_2\text{Ca}\downarrow$. |
| **Test 3:** odczyn pH roztworu mydła | Papierek barwi się na niebieskozielono / niebiesko | typowo $\text{pH} \approx 9\text{–}10$ | Odczyn zasadowy wskutek hydrolizy anionów słabego kwasu tłuszczowego. |

*(Dlaczego roztwór klasycznego mydła ma odczyn zasadowy, $\text{pH} \approx 9\text{–}10$? Ponieważ aniony słabego kwasu tłuszczowego reagują częściowo z wodą, uwalniając jony wodorotlenkowe: $\text{C}_{17}\text{H}_{35}\text{COO}^- + \text{H}_2\text{O} \rightleftharpoons \text{C}_{17}\text{H}_{35}\text{COOH} + \text{OH}^-$. Jeśli w Wariancie A zmierzysz $\text{pH} > 11$, oznacza to, że w próbce pozostał nieprzereagowany, drażniący $\text{NaOH}$ – dlatego pomiar pH jest obowiązkowym testem jakości każdego mydła!)*

**Co zawrzeć w prezentacji / raporcie zespołu?**
1. Tytuł projektu, skład zespołu, wybrane surowce (lub przeanalizowany skład INCI) oraz sformułowane hipotezy.
2. Krótki opis (lub fotorelację) etapów otrzymywania mydła z uwzględnieniem zasad BHP.
3. Tabelę zebranych pomiarów liczbowych (wysokość piany w 3 rodzajach wody w mm, wykres słupkowy, odczytane wartości pH) wraz z zapisanymi równaniami reakcji.
4. Wnioski: weryfikację hipotez oraz praktyczną rekomendację – kiedy tradycyjne mydło sprawdza się najlepiej, a kiedy przewagę mają syntetyczne detergenty o pH zbliżonym do skóry ($\approx 5{,}5$).

## Sprawdź swoje umiejętności analityczne

```reveal
title: 'Zadanie 1: Zinterpretuj wyniki z tabeli badawczej zespołu'
prompt: 'Zespół uczniowski zbadał otrzymane mydło sodowe w trzech probówkach (identyczna objętość roztworu mydła i czas wstrząsania $15\text{ s}$) i otrzymał następujące wysokości piany: Probówka A – $44\text{ mm}$ (ciecz klarowna), Probówka B – $21\text{ mm}$ (ciecz lekko mętna), Probówka C – $2\text{ mm}$ (obfite, białe kłaczki osadu). (a) Dopasuj probówki A, B i C do: wody destylowanej, wody z kranu oraz roztworu $\text{MgSO}_4$ (modelu bardzo twardej wody). (b) Zapisz jonowe równanie skrócone reakcji zachodzącej w probówce C, przyjmując, że głównym składnikiem mydła jest stearynian sodu.'
hint: 'Im wyższe stężenie jonów $\text{Ca}^{2+}$ lub $\text{Mg}^{2+}$, tym więcej mydła ulega strąceniu w postaci osadu i tym niższy jest słup piany. Pamiętaj o współczynniku $2$ przed anionem mydła w reakcji z dwudodatnim jonem $\text{Mg}^{2+}$!'
answer: '(a) **Probówka A** ($44\text{ mm}$, klarowna) to **woda destylowana** (brak jonów twardości); **Probówka B** ($21\text{ mm}$, lekkie zmętnienie) to **woda kranowa** (umiarkowana zawartość $\text{Ca}^{2+}$ i $\text{Mg}^{2+}$); **Probówka C** ($2\text{ mm}$, biały osad) to **roztwór $\text{MgSO}_4$** (bardzo duże stężenie jonów $\text{Mg}^{2+}$). (b) Równanie jonowe skrócone w probówce C: $2\text{C}_{17}\text{H}_{35}\text{COO}^- + \text{Mg}^{2+} \to (\text{C}_{17}\text{H}_{35}\text{COO})_2\text{Mg}\downarrow$.'
```

```reveal
title: 'Zadanie 2: Przeczytaj etykietę INCI z łazienki'
prompt: 'Na opakowaniu kostki mydła widnieje początek składu: *Sodium Palmitate, Sodium Stearate, Aqua, Glycerin*. (a) Podaj polskie nazwy chemiczne dwóch głównych składników myjących i wskaż, czy jest to mydło twarde, czy miękkie. (b) Wyjaśnij, skąd w kostce mydła naturalnie bierze się *Glycerin* (glicerol) podczas klasycznej produkcji ze zwierzęcego lub roślinnego tłuszczu.'
hint: 'Angielskie *Sodium* oznacza sód, *Palmitate* to sól kwasu palmitynowego, a *Stearate* – sól kwasu stearynowego. Przypomnij sobie równanie reakcji zmydlania tłuszczu.'
answer: '(a) *Sodium Palmitate* to **palmitynian sodu** ($\text{C}_{15}\text{H}_{31}\text{COONa}$), a *Sodium Stearate* to **stearynian sodu** ($\text{C}_{17}\text{H}_{35}\text{COONa}$). Ponieważ są to sole **sodowe**, jest to mydło **twarde** (kostkowe). (b) *Glycerin* (glicerol, $\text{C}_3\text{H}_5(\text{OH})_3$) jest naturalnym drugim produktem reakcji **zmydlania** tłuszczu właściwego za pomocą $\text{NaOH}$ (nawilża skórę, dlatego często pozostawia się go w mydle lub dodatkowo domieszkowuje).'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Jak ustawiają się aniony mydła ($\text{C}_{17}\text{H}_{35}\text{COO}^-$) wokół mikroskopijnej kropelki tłuszczu tworzącej micelę w wodzie?'
    options:
      - text: 'Niepolarne, hydrofobowe ogony ($\text{C}_{17}\text{H}_{35}-$) wbijają się do wnętrza kropelki tłuszczu, a ujemnie naładowane, hydrofilowe główki ($-\text{COO}^-$) wystają na zewnątrz ku wodzie.'
        correct: true
      - text: 'Ujemne główki $-\text{COO}^-$ wnikają w głąb tłuszczu, a długie ogony węglowodorowe przyciągają dipole wody.'
        feedback: 'Jest dokładnie odwrotnie: niepolarny ogon lubi niepolarny tłuszcz, a jonowa główka $-\text{COO}^-$ silnie przyciąga polarne cząsteczki wody.'
      - text: 'Całe aniony mydła rozpuszczają się wewnątrz tłuszczu, a na powierzchni miceli siedzą wyłącznie kationy $\text{Na}^+$.'
        feedback: 'Jonowa główka $-\text{COO}^-$ jest hydrofilowa i nie wnika w niepolarny tłuszcz – pozostaje na zewnątrz miceli, odpychając inne micele.'
      - text: 'Aniony mydła tworzą wiązania kowalencyjne z cząsteczkami tłuszczu, zamieniając go w gaz.'
        feedback: 'Tworzenie miceli to zjawisko fizyczne oparte na oddziaływaniach międzycząsteczkowych (van der Waalsa i jon–dipol), a nie reakcja rozkładu tłuszczu na gaz.'
  - question: 'Dlaczego w doświadczeniu z pieprzem pływającym na wodzie dotknięcie środka powierzchni patyczkiem z kroplą mydła powoduje gwałtowne „uciekanie” pieprzu ku krawędziom naczynia?'
    options:
      - text: 'Surfaktant natychmiast obniża napięcie powierzchniowe wody w środku naczynia, więc silniejsze napięcie czystej wody przy brzegach ściąga powierzchnię wraz z pieprzem ku krawędziom.'
        correct: true
      - text: 'Mydło reaguje chemicznie z pieprzem, wydzielając gazowy dwutlenek węgla, który odpycha drobinki.'
        feedback: 'Z pieprzem nie zachodzi żadna reakcja chemiczna – pieprz służy wyłącznie jako widoczny znacznik ruchu powierzchni wody!'
      - text: 'Mydło zwiększa napięcie powierzchniowe w środku miski i wypycha wodę na zewnątrz.'
        feedback: 'Substancje powierzchniowo czynne zawsze **obniżają** (nie zwiększają) napięcie powierzchniowe wody, rozrywając powierzchniową sieć wiązań wodorowych.'
      - text: 'Kationy sodu odpychają elektrostatycznie obojętne ziarenka pieprzu.'
        feedback: 'Ziarenka pieprzu są elektrycznie obojętne; za gwałtowny ruch odpowiada różnica napięcia powierzchniowego między środkiem a brzegiem naczynia.'
  - question: 'Które równanie jonowe skrócone poprawnie wyjaśnia powstawanie szarego osadu i słabe pienienie się stearynianu sodu w twardej wodzie zawierającej jony wapnia?'
    options:
      - text: '$2\text{C}_{17}\text{H}_{35}\text{COO}^- + \text{Ca}^{2+} \to (\text{C}_{17}\text{H}_{35}\text{COO})_2\text{Ca}\downarrow$'
        correct: true
      - text: '$\text{C}_{17}\text{H}_{35}\text{COO}^- + \text{Ca}^{2+} \to \text{C}_{17}\text{H}_{35}\text{COOCa}\downarrow$'
        feedback: 'Sprawdź bilans ładunku! Jon $\text{Ca}^{2+}$ ma ładunek $+2$, a anion stearynianowy $-1$, więc do utworzenia obojętnej soli potrzebne są **dwa** aniony stearynianowe.'
      - text: '$2\text{Na}^+ + \text{Ca}^{2+} \to \text{Na}_2\text{Ca}\downarrow$'
        feedback: 'Dwa kationy (ładunki dodatnie) odpychają się i nigdy nie tworzą osadu. Z kationem $\text{Ca}^{2+}$ reagują ujemne aniony kwasu tłuszczowego.'
      - text: '$\text{C}_{17}\text{H}_{35}\text{COO}^- + \text{H}_2\text{O} \to \text{C}_{17}\text{H}_{35}\text{COONa} + \text{Ca}^{2+}$'
        feedback: 'To równanie nie jest zbilansowane ani nie przedstawia strącania mydła wapniowego.'
  - question: 'Podczas testowania własnoręcznie otrzymanego mydła w pracowni zmierzono jego odczyn: $\text{pH} = 9{,}5$. Jak prawidłowo zinterpretować ten wynik?'
    options:
      - text: 'To typowy, lekko zasadowy odczyn roztworu tradycyjnego mydła (powstały w wyniku hydrolizy anionów kwasu tłuszczowego w wodzie).'
        correct: true
      - text: 'Mydło ma odczyn silnie kwasowy i nie może usuwać tłuszczu.'
        feedback: 'Skala pH powyżej $7$ oznacza odczyn **zasadowy**, nie kwasowy.'
      - text: 'Wynik dowodzi, że do próbki przypadkowo dolano stężonego kwasu solnego.'
        feedback: 'Dodatek kwasu obniżyłby pH wyraźnie poniżej $7$ (odczyn kwasowy), a przy okazji wytrącił nierozpuszczalny kwas tłuszczowy.'
      - text: 'Każde czyste mydło ma dokładnie $\text{pH} = 7{,}0$, więc próbka musi być całkowicie zepsuta.'
        feedback: 'Roztwór soli słabego kwasu tłuszczowego i mocnej zasady ($\text{NaOH}$) ma z natury odczyn lekko zasadowy ($\text{pH} \approx 9\text{–}10$). Alarmujące dla skóry byłoby dopiero bardzo wysokie pH (np. powyżej $11$), wskazujące na nadmiar wolnego $\text{NaOH}$.'
```

## Podsumowanie

- **Mydła** to sole metali (głównie $\text{Na}^+$ – mydła twarde, lub $\text{K}^+$ – mydła miękkie) i wyższych kwasów tłuszczowych (np. stearynian sodu $\text{C}_{17}\text{H}_{35}\text{COONa}$), otrzymywane m.in. w reakcji **zmydlania** tłuszczów wodorotlenkiem sodu (produktem ubocznym jest glicerol).
- Anion mydła jest **surfaktantem (substancją powierzchniowo czynną)** o budowie **amfifilowej**: ma niepolarny, **hydrofobowy ogon** (łączy się z tłuszczem) oraz jonową, **hydrofilową główkę** ($-\text{COO}^-$, łączy się z wodą).
- Mydło usuwa tłusty brud na dwa sposoby: **obniża napięcie powierzchniowe wody** (ułatwiając zwilżanie, jak w próbie z pieprzem) oraz zamyka drobinki tłuszczu w ujemnie naładowanych **micelach**, które odpychają się nawzajem i tworzą zmywalną **emulsję**.
- W **twardej wodzie** jony $\text{Ca}^{2+}$ i $\text{Mg}^{2+}$ strącają aniony mydła w postaci nierozpuszczalnego, szarobiałego osadu (np. $2\text{C}_{17}\text{H}_{35}\text{COO}^- + \text{Ca}^{2+} \to (\text{C}_{17}\text{H}_{35}\text{COO})_2\text{Ca}\downarrow$), przez co mydło słabo się pieni i zostawia nalot.
- Kontrola jakości otrzymanego mydła obejmuje badania w kontrolowanych warunkach: próbę napięcia powierzchniowego, porównanie wysokości piany i osadu w wodzie miękkiej i twardej oraz pomiar odczynu **pH** (typowo lekko zasadowego, ok. $9\text{–}10$).
