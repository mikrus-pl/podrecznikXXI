---
title: "Oddychanie tlenowe: glikoliza, reakcja pomostowa, cykl Krebsa i łańcuch oddechowy"
requirements: ["III.5.1", "III.5.2", "III.5.3", "III.5.4"]
minutes: 55
status: recenzja
goals:
  - wykażesz związek budowy mitochondrium (grzebieni błony wewnętrznej, przestrzeni międzybłonowej i matriks) z etapami oddychania tlenowego,
  - przeanalizujesz przebieg, lokalizację, substraty i produkty glikolizy, reakcji pomostowej oraz cyklu Krebsa,
  - wyjaśnisz mechanizm fosforylacji substratowej i wskażesz etapy, w których ona zachodzi,
  - opiszesz funkcjonowanie łańcucha oddechowego, rolę tlenu oraz mechanizm powstawania ATP w chemiosmozie mitochondrialnej (fosforylacji oksydacyjnej).
keywords: [oddychanie tlenowe, mitochondrium, grzebienie mitochondrialne, matriks, glikoliza, reakcja pomostowa, cykl Krebsa, fosforylacja substratowa, łańcuch oddechowy, chemiosmoza, fosforylacja oksydacyjna]
---

## Dlaczego komórka rozkłada glukozę w czterech stopniowych etapach?

Gdy wbiegasz po schodach, Twój oddech przyspiesza, ciało utrzymuje stałe ciepło $36{,}6\,^\circ\text{C}$, a z każdym wydechem oddajesz dwutlenek węgla. Z kolei blokada pracy mitochondriów przez cyjanek lub tlenek węgla prowadzi w kilka minut do śmierci, ponieważ komórki tracą główne źródło energii.

W tej lekcji zrozumiesz, dlaczego tlen z płuc musi trafić aż do wnętrza mitochondriów oraz jak komórka uwalnia z jednej glukozy ok. $30\text{–}32$ cząsteczki ATP bez przegrzania białek. Ta wiedza pozwoli Ci w kolejnym temacie porównać oddychanie tlenowe z fermentacją mięśni i drożdży oraz zrozumieć gospodarkę glukozą podczas postu.

```recap
title: 'Zanim zaczniesz – odśwież mitochondrium, ATP i chemiosmozę'
prompt: 'Oddychanie tlenowe łączy budowę mitochondrium z obiegiem ATP, przenośnikami NAD⁺ i FAD oraz chemiosmozą poznaną już przy fotosyntezie.'
tabs:
  - label: ATP, NAD⁺ i FAD
    text: 'Podczas utleniania substratów organicznych koenzymy NAD⁺ i FAD przyjmują elektrony i protony, przechodząc w NADH i FADH₂.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/zasady-metabolizmu-atp-i-przenosniki-elektronow
    linkLabel: Szlaki metaboliczne, ATP i przenośniki elektronów
  - label: Budowa mitochondrium
    text: 'Mitochondrium otaczają dwie błony – gładka zewnętrzna oraz pofałdowana wewnętrzna (grzebienie), zamykająca płynną matriks.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/organella-komorkowe-endosymbioza-i-porownanie-komorek
    linkLabel: Organella komórkowe i endosymbioza
  - label: Chemiosmoza i syntaza ATP
    text: 'Przepływ protonów H⁺ przez kanał syntazy ATP zgodnie z gradientem stężeń napędza syntezę ATP – podobnie w chloroplaście i w mitochondrium.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/fotosynteza-chloroplast-faza-jasna-i-cykl-calvina
    linkLabel: Fotosynteza – faza jasna i cykl Calvina
  - label: Ogólny bilans oddychania tlenowego
    text: 'Oddychanie tlenowe rozkłada glukozę całkowicie do CO₂ i H₂O, uwalniając energię etapami.'
    link: /lekcja/pp2026-lo-2-biologia-podstawowy/atp-oddychanie-tlenowe-i-fermentacja
    linkLabel: ATP, oddychanie tlenowe i fermentacja
```

## Związek budowy mitochondrium z oddychaniem tlenowym

W biologii **oddychanie komórkowe** oznacza biochemiczny rozkład związków organicznych w komórce w celu uzyskania ATP – nie jest to wentylacja płuc, czyli mechaniczne nabieranie i wypuszczanie powietrza. Gdyby komórka spaliła glukozę w jednym gwałtownym skoku, energia uciekłaby jako ciepło i zdenaturowała białka, dlatego cały proces biegnie w czterech etapach.

Pierwszy etap oddychania (glikoliza) zachodzi jeszcze poza mitochondrium – w **cytozolu**. Dopiero kolejne trzy etapy odbywają się w **mitochondrium**, którego budowa jest precyzyjnie dopasowana do pozyskiwania energii:

- **Błona zewnętrzna:** gładka i przepuszczalna dla drobnych cząsteczek (m.in. pirogronianu, $\text{O}_2$, $\text{ADP}$ i $\text{ATP}$).
- **Błona wewnętrzna z grzebieniami mitochondrialnymi:** silnie pofałdowana, co wielokrotnie zwiększa powierzchnię, na której rozmieszczone są kompleksy białkowe **łańcucha oddechowego** oraz cząsteczki **syntazy ATP**. Błona ta jest **nieprzepuszczalna dla jonów $\text{H}^+$**, dzięki czemu utrzymuje gradient protonowy.
- **Przestrzeń międzybłonowa:** wąska szczelina między dwiema błonami; jej niewielka objętość sprawia, że pompowanie protonów szybko tworzy w niej wysokie stężenie $\text{H}^+$ (niskie pH).
- **Matriks (macierz mitochondrialna):** gęsty roztwór we wnętrzu mitochondrium zawierający enzymy **reakcji pomostowej** i **cyklu Krebsa** (oraz kolisty mtDNA i rybosomy 70S).

```scene
model: biologia/oddychanie-komorkowe
title: Przepływ substratów, produktów i energii w komórce mięśniowej
caption: 'Uruchom przycisk „Rozłóż glukozę” i obserwuj kolejne etapy dostawy tlenu i glukozy do mitochondrium. Porównaj tempo przemian w spoczynku i podczas biegu.'
height: 460
start: steps
params: { czas: 0, wysilek: spoczynek }
controls:
  - { id: czas, label: Chwila cyklu, type: slider, min: 0, max: 6, step: 0.1, value: 0, unit: s }
  - id: wysilek
    label: Wysiłek
    type: choice
    value: spoczynek
    options:
      - { value: spoczynek, label: spoczynek }
      - { value: bieg, label: bieg }
steps:
  - title: Dostawa substratów z krwi
    text: 'Krew w naczyniu włosowatym dostarcza **glukozę** (w osoczu) oraz **tlen** (związany z hemoglobiną w erytrocytach). Glukoza zaczyna swój rozkład w cytozolu (glikoliza), a jej produkt – pirogronian – wnika do mitochondrium.'
    focus: naczynie-wlosowate
    state: { czas: 0.8, wysilek: spoczynek }
  - title: Rozkład stopniowy w mitochondrium
    text: 'W **matriks** mitochondrium zachodzą reakcja pomostowa i cykl Krebsa (powstaje $\text{CO}_2$, $\text{NADH}$ i $\text{FADH}_2$). Na **grzebieniach** błony wewnętrznej działa łańcuch oddechowy zużywający tlen.'
    focus: mitochondrium
    state: { czas: 2.8, wysilek: spoczynek }
  - title: Stopniowe uwalnianie energii do ATP
    text: 'Zamiast jednego wybuchu energia uwalnia się małymi porcjami. Większość cząsteczek $\text{ATP}$ powstaje w fosforylacji oksydacyjnej i zasila m.in. skurcz włókienek mięśniowych, a część energii rozprasza się jako ciepło.'
    focus: energia
    state: { czas: 3.6, wysilek: spoczynek }
  - title: Pełny rozkład do CO₂ i H₂O
    text: 'Dwutlenek węgla wraca dyfuzyjnie do krwi i płuc, a woda metaboliczna pozostaje w komórce. Przełącz wysiłek na **bieg** – zapotrzebowanie na $\text{ATP}$ i tempo zużycia tlenu gwałtownie rosną.'
    focus: rownanie
    state: { czas: 5.2, wysilek: bieg }
parts:
  - id: naczynie-wlosowate
    name: Naczynie włosowate
    text: 'Dostarcza komórce glukozę i O₂ oraz odbiera CO₂.'
  - id: blona
    name: Błona komórkowa
    text: 'Przepuszcza gazy (dyfuzja prosta) oraz glukozę (dyfuzja wspomagana).'
  - id: mitochondrium
    name: Mitochondrium
    text: 'Główne miejsce oddychania tlenowego: reakcji pomostowej, cyklu Krebsa i fosforylacji oksydacyjnej.'
  - id: energia
    name: Porcje energii (ATP)
    text: 'Energia wiązana stopniowo w ATP zasila pracę mechaniczną, transport aktywny i syntezy.'
  - id: ruch
    name: Włókienka kurczliwe
    text: 'Wykorzystują hydrolizę ATP do skurczu mięśnia.'
  - id: cieplo
    name: Ciepło
    text: 'Część energii chemicznej rozpraszana podczas przemian metabolicznych.'
  - id: jadro
    name: Jądro komórkowe
    text: 'Zawiera geny kodujące większość enzymów oddychania komórkowego.'
  - id: rownanie
    name: Bilans ogólny
    text: 'Całkowite utlenienie glukozy: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energia.'
```

## Cztery etapy oddychania tlenowego krok po kroku

Prześledźmy los jednej cząsteczki glukozy ($\text{C}_6\text{H}_{12}\text{O}_6$) przez wszystkie cztery etapy:

```steps
title: 'Cztery etapy pełnego utleniania jednej cząsteczki glukozy'
steps:
  - icon: 1️⃣
    title: 'Etap 1: Glikoliza (cytozol, bez udziału tlenu)'
    text: 'Sześciowęglowa glukoza zostaje rozbita w $10$ reakcjach na **dwie trójwęglowe cząsteczki pirogronianu**. Na początku komórka inwestuje $2\,\text{ATP}$, lecz później wytwarza $4\,\text{ATP}$ w **fosforylacji substratowej**. Zysk netto glikolizy to: **$2$ pirogroniany**, **$2\,\text{ATP}$** oraz **$2\,\text{NADH} + 2\text{H}^+$**.'
  - icon: 2️⃣
    title: 'Etap 2: Reakcja pomostowa (matriks mitochondrium)'
    text: 'W obecności tlenu każda z dwóch cząsteczek pirogronianu przechodzi do matriks i ulega **dekarboksylacji oksydacyjnej** – czyli odłączeniu atomu węgla jako $\text{CO}_2$ połączonemu z utlenieniem (oddaniem elektronów na $\text{NAD}^+$) – oraz połączeniu z koenzymem A (CoA). Z $2$ pirogronianów powstają **$2$ acetylo-CoA**, **$2\,\text{CO}_2$** i **$2\,\text{NADH} + 2\text{H}^+$**. W tym etapie nie powstaje żadne $\text{ATP}$!'
  - icon: 3️⃣
    title: 'Etap 3: Cykl Krebsa (matriks mitochondrium)'
    text: 'Każda dwuwęglowa reszta acetylowa z acetylo-CoA łączy się z czterowęglowym **szczawiooctanem**, tworząc sześciowęglowy **cytrynian** (z uwolnieniem CoA). W serii reakcji z udziałem cząsteczek wody uwalniają się dwie cząsteczki $\text{CO}_2$, a szczawiooctan zostaje odtworzony. Dwa obroty cyklu (zużywające $6\,\text{H}_2\text{O}$ na $1$ glukozę) dają: **$4\,\text{CO}_2$**, **$2\,\text{ATP}$** (z fosforylacji substratowej), **$6\,\text{NADH} + 6\text{H}^+$** oraz **$2\,\text{FADH}_2$**.'
  - icon: 4️⃣
    title: 'Etap 4: Łańcuch oddechowy i fosforylacja oksydacyjna (grzebienie mitochondrium)'
    text: 'Wszystkie zebrane dotąd zredukowane przenośniki (**$10\,\text{NADH}$** i **$2\,\text{FADH}_2$**) oddają $24$ elektrony na białkowe kompleksy błony wewnętrznej. Powstaje gradient protonowy napędzający **syntazę ATP** (**chemiosmoza**), co daje ok. **$26\text{–}28\,\text{ATP}$**, a $6\,\text{O}_2$ wiąże elektrony i protony, tworząc **$12\,\text{H}_2\text{O}$** (po odjęciu $6\,\text{H}_2\text{O}$ zużytych w cyklu Krebsa bilans netto oddychania wynosi $6\,\text{H}_2\text{O}$).'
done: 'Wszystkie sześć atomów węgla glukozy opuściło komórkę jako 6 CO₂, a energia trafiła do ok. 30–32 ATP!'
```

```callout
kind: uwaga
title: Glikoliza zachodzi bez tlenu i poza mitochondrium!
text: 'Częstym błędem jest przypisywanie glikolizy do mitochondrium albo uzależnianie jej od tlenu. **Glikoliza zachodzi zawsze w cytozolu i w ogóle nie wymaga obecności $\text{O}_2$** – dlatego jest wspólnym etapem początkowym zarówno oddychania tlenowego, jak i fermentacji oraz występuje u wszystkich znanych organizmów (także u bakterii pozbawionych mitochondriów).'
```

## Fosforylacja substratowa kontra fosforylacja oksydacyjna (chemiosmoza)

Podczas oddychania tlenowego cząsteczki $\text{ATP}$ powstają w komórce za pomocą dwóch odmiennych mechanizmów:

1. **Fosforylacja substratowa:** enzym przenosi bezpośrednio grupę fosforanową z wysokoenergetycznego organicznego związku pośredniego (substratu) na cząsteczkę $\text{ADP}$, tworząc $\text{ATP}$. Ten mechanizm nie wymaga błon biologicznych, łańcucha oddechowego, gradientu protonów ani tlenu. Zachodzi w **glikolizie** ($2\,\text{ATP}$ netto) oraz w **cyklu Krebsa** ($2\,\text{ATP}$ na jedną glukozę; u zwierząt przez pośredni $\text{GTP}$).
2. **Fosforylacja oksydacyjna (chemiosmoza mitochondrialna):** zachodzi na **grzebieniach błony wewnętrznej mitochondrium** (nie zachodzi w cytozolu i wymaga błony oraz tlenu) i dostarcza niemal $90\%$ całego $\text{ATP}$. Jej przebieg składa się z dwóch sprzężonych części:
   - **Łańcuch oddechowy (transport elektronów):** zredukowane koenzymy $\text{NADH}$ i $\text{FADH}_2$ ulegają utlenieniu (odtwarzają się wolne $\text{NAD}^+$ i $\text{FAD}$, które wracają do wcześniejszych etapów). Elektrony wędrują przez kompleksy białkowe (m.in. cytochromy z żelazem), a uwalniana energia napędza aktywne **pompowanie protonów ($\text{H}^+$) z matriks do przestrzeni międzybłonowej**. Na końcu łańcucha elektrony i protony przejmuje **tlen ($\text{O}_2$)** – ostateczny akceptor elektronów – tworząc **wodę metaboliczną** (wodę powstającą chemicznie w komórce, a nie wypitą z zewnątrz).
   - **Chemiosmoza przez syntazę ATP:** wysokie stężenie jonów $\text{H}^+$ w przestrzeni międzybłonowej tworzy silny **gradient elektrochemiczny** po obu stronach błony wewnętrznej. **Chemiosmoza** polega na powrocie protonów zgodnie z tym gradientem przez kanał **syntazy ATP** (wbrew nazwie nie jest to osmoza wody!), co napędza syntezę $\text{ATP}$ z $\text{ADP}$ i $\text{P}_i$.

| Etap oddychania tlenowego | Lokalizacja | Substraty (na 1 glukozę) | Produkty netto (na 1 glukozę) | Typ fosforylacji |
|---|---|---|---|---|
| **Glikoliza** | cytozol | $1$ glukoza, $2\,\text{NAD}^+$, $2\,\text{ADP}+2\,\text{P}_i$ | $2$ pirogroniany, **$2\,\text{ATP}$**, $2\,\text{NADH}+2\text{H}^+$ | substratowa |
| **Reakcja pomostowa** | matriks mitochondrium | $2$ pirogroniany, $2\,\text{CoA}$, $2\,\text{NAD}^+$ | $2$ acetylo-CoA, **$2\,\text{CO}_2$**, $2\,\text{NADH}+2\text{H}^+$ | brak |
| **Cykl Krebsa (2 obroty)** | matriks mitochondrium | $2$ acetylo-CoA, $6\,\text{H}_2\text{O}$, $6\,\text{NAD}^+$, $2\,\text{FAD}$, $2\,\text{ADP}+2\,\text{P}_i$ | **$4\,\text{CO}_2$**, $2\,\text{CoA}$, **$2\,\text{ATP}$**, $6\,\text{NADH}+6\text{H}^+$, $2\,\text{FADH}_2$ | substratowa |
| **Łańcuch oddechowy i chemiosmoza** | błona wewnętrzna mitochondrium (grzebienie) | $10\,\text{NADH}+10\text{H}^+$, $2\,\text{FADH}_2$, $6\,\text{O}_2$, ok. $26\text{–}28\,\text{ADP}+\text{P}_i$ | $10\,\text{NAD}^+$, $2\,\text{FAD}$, **$12\,\text{H}_2\text{O}$** ($6\,\text{H}_2\text{O}$ netto w całym procesie), ok. **$26\text{–}28\,\text{ATP}$** | oksydacyjna (chemiosmoza) |

```scene
model: biologia/powrot-protonow
title: Co napędza syntazę ATP?
experiment: Wróć do kroku „Powrót” i zmieniaj drogę protonów. Czy sam zanik różnicy stężeń dowodzi, że powstał ATP?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: choice
    label: Stan
    value: 0
    options:
      - label: Gradient
        value: 0
      - label: Powrót
        value: 1
      - label: Równowaga
        value: 2
  - id: przeciek
    type: toggle
    value: false
    label: Pozwól ominąć syntazę
steps:
  - title: Rozdzielenie
    text: Żółte punkty to protony. Łańcuch oddechowy przeniósł je z macierzy na drugą stronę błony. Wyobraź sobie, że teraz pompowanie ustaje. Którędy protony wrócą?
    state:
      wartosc: 0
  - title: Przepływ
    text: Porównaj dwie skrajne sytuacje. Powrót przez syntazę napędza syntezę ATP z ADP i fosforanu. W wariancie z przeciekiem cały zaznaczony strumień omija syntazę. Liczba kropek jest umowna.
    state:
      wartosc: 1
  - title: Rozładowanie
    text: Gdy wyrównają się stężenia i zaniknie różnica napięcia, zanika napęd do syntezy ATP. W obu wariantach kończymy z tą samą liczbą protonów po obu stronach. Czy osiągnęliśmy ten sam efekt?
    state:
      wartosc: 2
```

## Bilans cząsteczek ATP z jednej glukozy krok po kroku

```derivation
title: 'Sumaryczny bilans ATP i równanie oddychania tlenowego'
intro: 'Zsumuj liczbę cząsteczek $\text{ATP}$ powstających w fosforylacji substratowej oraz w fosforylacji oksydacyjnej z jednej cząsteczki glukozy.'
idea: 'Utlenienie $1\,\text{NADH}$ w łańcuchu oddechowym daje ok. $2{,}5\,\text{ATP}$, a utlenienie $1\,\text{FADH}_2$ (wchodzącego o jeden kompleks później) daje ok. $1{,}5\,\text{ATP}$.'
steps:
  - eq: '\text{ATP}_{\text{substratowa}} = 2_{\text{ (glikoliza)}} + 2_{\text{ (cykl Krebsa)}} = 4\,\text{ATP}'
    op: 'Zliczamy ATP z fosforylacji substratowej'
  - eq: '\text{Przenośniki razem}:\quad (2 + 2 + 6)\,\text{NADH} = 10\,\text{NADH}\quad\text{oraz}\quad 2\,\text{FADH}_2'
    op: 'Sumujemy zredukowane przenośniki z glikolizy, reakcji pomostowej i cyklu Krebsa'
  - eq: '\text{ATP}_{\text{oksydacyjna}} \approx 10 \cdot 2{,}5 + 2 \cdot 1{,}5 = 25 + 3 = 28\,\text{ATP}\quad (\text{lub } 26\,\text{ATP})'
    op: 'Obliczamy zysk z fosforylacji oksydacyjnej na grzebieniach mitochondrium'
    why: 'W części komórek (np. mięśni szkieletowych) przeniesienie elektronów z $2$ cytozolowych cząsteczek $\text{NADH}$ do mitochondrium obniża ich wydajność z $2{,}5$ do $1{,}5\,\text{ATP}$ – stąd zakres $26\text{–}28\,\text{ATP}$ w łańcuchu oddechowym.'
  - eq: '\text{ATP}_{\text{razem}} = 4 + (26\text{–}28) = 30\text{–}32\,\text{ATP}'
    op: 'Dodajemy ATP z obu rodzajów fosforylacji'
final: '\text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2 \longrightarrow 6\text{CO}_2 + 6\text{H}_2\text{O} + \text{ok. } 30\text{–}32\,\text{ATP}'
result: 'Aż ok. **$87\%$ całkowitego zysku ATP** pochodzi z chemiosmozy mitochondrialnej napędzanej łańcuchem oddechowym.'
```

## Zadanie do samodzielnego sprawdzenia

```reveal
title: 'Zadanie: Dlaczego zatrucie cyjankiem zatrzymuje także cykl Krebsa?'
prompt: 'Cyjanek potasu ($\text{KCN}$) nieodwracalnie blokuje ostatni kompleks łańcucha oddechowego (oksydazę cytochromową), uniemożliwiając przekazywanie elektronów na tlen. Wyjaśnij, dlaczego w zatrutej komórce po bardzo krótkim czasie zatrzymuje się również **cykl Krebsa**, mimo że cyjanek nie łączy się bezpośrednio z żadnym enzymem cyklu Krebsa.'
hint: 'Zastanów się, jakich utlenionych koenzymów potrzebują enzymy cyklu Krebsa, aby mogły nadal zachodzić reakcje utleniania.'
answer: |
  Zablokowanie przekazywania elektronów na tlen natychmiast wstrzymuje cały łańcuch oddechowy. W rezultacie zredukowane przenośniki **$\text{NADH}$** i **$\text{FADH}_2$** nie mogą się utleniać i **nie odtwarzają się wolne cząsteczki $\text{NAD}^+$ oraz $\text{FAD}$**. Ponieważ $\text{NAD}^+$ i $\text{FAD}$ są niezbędnymi substratami (akceptorami elektronów) w reakcji pomostowej i cyklu Krebsa, wyczerpanie ich puli w matriks błyskawicznie zatrzymuje również cykl Krebsa.
```

## Sprawdź się

```quiz
title: Sprawdź się – oddychanie tlenowe
questions:
  - question: 'W których dwóch etapach oddychania tlenowego uwalniany jest dwutlenek węgla (CO₂)?'
    options:
      - text: 'W reakcji pomostowej (2 CO₂) oraz w cyklu Krebsa (4 CO₂) – łącznie 6 CO₂ na jedną cząsteczkę glukozy.'
        correct: true
      - text: 'W glikolizie oraz w łańcuchu oddechowym.'
        feedback: 'W glikolizie glukoza (C6) dzieli się na dwa pirogroniany (2 × C3) bez uwalniania CO₂, a w łańcuchu oddechowym powstaje woda, nie CO₂.'
      - text: 'Wyłącznie podczas chemiosmozy przez syntazę ATP.'
        feedback: 'Syntaza ATP katalizuje wyłącznie fosforylację ADP do ATP; nie wydziela dwutlenku węgla.'
    explanation: 'Cały szkielet sześciu atomów węgla glukozy ulega dekarboksylacji w matriks mitochondrium: 2 CO₂ w reakcji pomostowej i 4 CO₂ w cyklu Krebsa.'
  - question: 'Jaką bezpośrednią rolę pełni tlen (O₂) w oddychaniu tlenowym?'
    options:
      - text: 'Jest ostatecznym akceptorem elektronów i protonów na końcu łańcucha oddechowego, tworząc cząsteczki wody.'
        correct: true
      - text: 'Rozcina cząsteczkę glukozy na dwa pirogroniany podczas glikolizy w cytozolu.'
        feedback: 'Glikoliza jest procesem beztlenowym i nie wykorzystuje tlenu.'
      - text: 'Łączy się z węglem w cyklu Krebsa, bezpośrednio tworząc dwutlenek węgla.'
        feedback: 'CO₂ w cyklu Krebsa powstaje z grup karboksylowych związków organicznych i wody, natomiast tlen cząsteczkowy (O₂) wiąże się z protonami i elektronami w łańcuchu oddechowym, dając H₂O.'
    explanation: 'Tlen odbiera elektrony z ostatniego kompleksu łańcucha oddechowego, dzięki czemu cały łańcuch może płynnie przekazywać elektrony i pompować H⁺.'
  - question: 'Czym charakteryzuje się fosforylacja substratowa w odróżnieniu od fosforylacji oksydacyjnej?'
    options:
      - text: 'Polega na bezpośrednim przeniesieniu reszty fosforanowej z organicznego związku pośredniego na ADP bez udziału łańcucha oddechowego i gradientu H⁺.'
        correct: true
      - text: 'Zachodzi wyłącznie na grzebieniach błony wewnętrznej mitochondrium z udziałem syntazy ATP.'
        feedback: 'Taki mechanizm opisuje fosforylację oksydacyjną (chemiosmozę), a nie substratową.'
      - text: 'Dostarcza ok. 26–28 cząsteczek ATP z jednej glukozy.'
        feedback: 'Fosforylacja substratowa daje łącznie tylko 4 ATP z jednej glukozy (2 w glikolizie i 2 w cyklu Krebsa).'
    explanation: 'Fosforylacja substratowa nie wymaga błon ani tlenu; zachodzi w cytozolu (glikoliza) oraz w matriks (cykl Krebsa).'
  - question: 'W którym przedziale mitochondrium podczas działania łańcucha oddechowego panuje najwyższe stężenie jonów H⁺ (najniższe pH)?'
    options:
      - text: 'W przestrzeni międzybłonowej (między błoną zewnętrzną a wewnętrzną mitochondrium).'
        correct: true
      - text: 'W matriks mitochondrialnej.'
        feedback: 'Kompleksy łańcucha oddechowego wypompowują protony Z matriks DO przestrzeni międzybłonowej, więc w matriks stężenie H⁺ jest niższe (wyższe pH).'
      - text: 'Na zewnątrz błony komórkowej.'
        feedback: 'Gradient protonowy oddychania tlenowego budowany jest wewnątrz mitochondrium, w poprzek jego błony wewnętrznej.'
    explanation: 'Aktywne pompowanie H⁺ z matriks do wąskiej przestrzeni międzybłonowej tworzy gradient elektrochemiczny, który napędza powrót protonów przez syntazę ATP.'
```

## Podsumowanie

- **Budowa mitochondrium** ściśle wspiera oddychanie tlenowe: **matriks** mieści enzymy reakcji pomostowej i cyklu Krebsa, a pofałdowana **błona wewnętrzna (grzebienie)** i wąska **przestrzeń międzybłonowa** umożliwiają działanie łańcucha oddechowego i budowanie gradientu $\text{H}^+$.
- **Glikoliza** (w cytozolu, beztlenowa) przekształca glukozę w $2$ pirogroniany, $2\,\text{ATP}$ netto (fosforylacja substratowa) i $2\,\text{NADH}$; **reakcja pomostowa** daje $2$ acetylo-CoA, $2\,\text{CO}_2$ i $2\,\text{NADH}$; **cykl Krebsa** (2 obroty) daje $4\,\text{CO}_2$, $2\,\text{ATP}$ (fosforylacja substratowa), $6\,\text{NADH}$ i $2\,\text{FADH}_2$.
- **Fosforylacja substratowa** przenosi resztę fosforanową bezpośrednio z organicznego związku na $\text{ADP}$ (łącznie $4\,\text{ATP}$ na glukozę).
- W **fosforylacji oksydacyjnej (chemiosmozie)** łańcuch oddechowy utlenia $\text{NADH}$ i $\text{FADH}_2$, przekazuje elektrony na **tlen** (powstaje $\text{H}_2\text{O}$) i pompuje $\text{H}^+$ do przestrzeni międzybłonowej. Powrót protonów przez **syntazę ATP** wytwarza ok. **$26\text{–}28\,\text{ATP}$**, co daje łącznie ok. **$30\text{–}32\,\text{ATP}$** z $1$ glukozy.
