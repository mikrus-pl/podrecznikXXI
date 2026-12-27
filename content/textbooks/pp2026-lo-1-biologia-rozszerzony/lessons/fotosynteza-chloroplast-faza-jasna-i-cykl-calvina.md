---
title: "Fotosynteza: chloroplast, fotosystemy, chemiosmoza i cykl Calvina"
requirements: ["III.4.1", "III.4.2", "III.4.3", "III.4.4", "III.4.5"]
minutes: 55
status: recenzja
goals:
  - wykażesz związek budowy chloroplastu (tylakoidów, gran i stromy) z lokalizacją obu faz fotosyntezy,
  - przedstawisz rolę barwników fotosyntetycznych oraz fotosystemów PS II i PS I w pochłanianiu energii świetlnej,
  - opiszesz przebieg fotofosforylacji niecyklicznej oraz mechanizm powstawania ATP w procesie chemiosmozy w chloroplaście,
  - przeanalizujesz substraty, produkty i trzy etapy cyklu Calvina oraz wykażesz rolę siły asymilacyjnej (ATP i NADPH).
keywords: [fotosynteza, chloroplast, tylakoidy, stroma, chlorofil, fotosystem, fotoliza wody, fotofosforylacja niecykliczna, chemiosmoza, siła asymilacyjna, cykl Calvina, RuBisCO]
---

## Jak światło słoneczne zamienia się w energię wiązań chemicznych?

Każdy bochenek chleba, dojrzały owoc, pień potężnego dębu oraz tlen w Twoim oddechu powstały z gazu z powietrza ($\text{CO}_2$), wody z gleby i światła słonecznego. Tę przemianę prowadzą rośliny, glony oraz sinice w procesie **fotosyntezy**, a doświetlanie szklarni i nawożenie $\text{CO}_2$ bezpośrednio wykorzystują jej zasady w nowoczesnym rolnictwie.

Zrozumiesz tu, dlaczego tlen uwalniany przez rośliny pochodzi z wody, a nie z dwutlenku węgla, oraz jak chloroplasty zamieniają fotony w wiązania cukru. Poznasz także mechanizm **chemiosmozy** i pracy **syntazy ATP**, który w niemal identycznej formie napędza Twoje własne mitochondria w następnej lekcji.

```recap
title: 'Zanim zaczniesz – odśwież ATP, chloroplast i enzymy'
prompt: 'Fotosynteza wykorzystuje przenośnik NADP⁺, budowę chloroplastu oraz wyspecjalizowane enzymy. Przypomnij sobie podstawy przed analizą obu faz fotosyntezy.'
tabs:
  - label: ATP i przenośnik NADP⁺
    text: 'ATP przenosi energię, a NADP⁺ ulega redukcji do NADPH + H⁺, dostarczając elektronów i protonów do anabolicznych syntez.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/zasady-metabolizmu-atp-i-przenosniki-elektronow
    linkLabel: Szlaki metaboliczne, ATP i przenośniki elektronów
  - label: Budowa chloroplastu
    text: 'Chloroplast to dwubłonowe organellum półautonomiczne zawierające tylakoidy ułożone w grana oraz płynną stromę.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/organella-komorkowe-endosymbioza-i-porownanie-komorek
    linkLabel: Organella komórkowe i endosymbioza
  - label: Enzymy i czynniki ich pracy
    text: 'Każdy krok cyklu Calvina prowadzi swoisty enzym (m.in. RuBisCO), wrażliwy na temperaturę i dostępność substratów.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/enzymy-kataliza-inhibicja-i-czynniki-fizykochemiczne
    linkLabel: Enzymy – kataliza, inhibicja i czynniki
  - label: Plastydy i wpływ światła
    text: 'Chloroplasty rozwijają się w świetle z proplastydów i zawierają zielony barwnik chlorofil.'
    link: /lekcja/pp2026-lo-2-biologia-podstawowy/plastydy-i-wplyw-swiatla
    linkLabel: Plastydy i wpływ światła
```

## Związek budowy chloroplastu z przebiegiem fotosyntezy

**Chloroplast** jest organellum otoczonym dwiema błonami, którego wnętrze zostało ściśle przystosowane do rozdzielenia dwóch faz fotosyntezy:

- **Błony tylakoidów (gran i stromy):** tworzą gęsty, rozbudowany system spłaszczonych woreczków. Ogromna powierzchnia tych błon mieści liczne cząsteczki barwników, **fotosystemy**, łańcuchy przenośników elektronów oraz kompleksy **syntazy ATP**. W błonach tylakoidów zachodzi **faza zależna od światła (faza jasna)**.
- **Wnętrze (światło) tylakoidu:** zamknięta, wąska przestrzeń odizolowana błoną nieprzepuszczalną dla jonów $\text{H}^+$. Dzięki niewielkiej objętości komórka szybko gromadzi tu wysokie stężenie protonów, tworząc gradient potrzebny do syntezy ATP.
- **Stroma (macierz chloroplastu):** płynna substancja otaczająca tylakoidy. Zawiera bogaty zestaw enzymów (z kluczowym enzymem **RuBisCO**), które przeprowadzają **fazę niezależną od światła (cykl Calvina)**, a także własny DNA, rybosomy 70S i ziarna skrobi asymilacyjnej.

```scene
model: biologia/fotosynteza-i-oddychanie
title: Od liścia do chloroplastu – substraty, produkty i czynnik ograniczający
caption: 'Przełącz widok na chloroplast lub przekrój liścia i przetestuj suwaki światła, CO₂ oraz wody. Zauważ, jak niedobór jednego czynnika ogranicza całe tempo fotosyntezy.'
height: 450
start: steps
params: { widok: chloroplast, swiatlo: 100, co2: 100, woda: 100, odtwarzaj: true }
controls:
  - id: widok
    label: Widok
    type: choice
    value: chloroplast
    options:
      - { value: lisc, label: przekrój liścia }
      - { value: chloroplast, label: chloroplast }
  - { id: swiatlo, label: Światło, type: slider, min: 0, max: 100, step: 10, value: 100, unit: "%" }
  - { id: co2, label: CO₂, type: slider, min: 0, max: 100, step: 10, value: 100, unit: "%" }
  - { id: woda, label: Woda, type: slider, min: 0, max: 100, step: 10, value: 100, unit: "%" }
  - { id: odtwarzaj, label: Ruch cząstek, type: toggle, value: true }
steps:
  - title: Chloroplast – dwie fazy w jednym organellum
    text: 'W błonach tylakoidów (tworzących m.in. stosy zwane **granami**) zachodzi faza jasna z udziałem światła i wody – tam uwalnia się tlen. W otaczającej je **stromie** zachodzi cykl Calvina wiążący $\text{CO}_2$ w związki organiczne.'
    focus: chloroplast
    state: { widok: chloroplast, swiatlo: 100, co2: 100, woda: 100 }
  - title: Dwa substraty docierające do różnych faz
    text: 'Woda zasila fazę zależną od światła (dostarcza elektronów i protonów w fotolizie). Dwutlenek węgla wchodzi dopiero do fazy niezależnej od światła (cyklu Calvina w stromie).'
    focus: substraty
    state: { widok: chloroplast, swiatlo: 100, co2: 100, woda: 100 }
  - title: Produkty fotosyntezy
    text: 'Tlen powstaje w fazie jasnej i opuszcza liść przez aparaty szparkowe. Glukoza powstaje dopiero z trioz wytworzonych w cyklu Calvina.'
    focus: produkty
    state: { widok: chloroplast, swiatlo: 100, co2: 100, woda: 100 }
  - title: Jak substraty trafiają do chloroplastu w liściu?
    text: 'Woda płynie wiązkami przewodzącymi z korzeni, a $\text{CO}_2$ wnika przez **aparaty szparkowe** do komórek miękiszu palisadowego i gąbczastego. Zmniejsz dowolny suwak i sprawdź wpływ czynnika ograniczającego.'
    focus: szparka
    state: { widok: lisc, swiatlo: 100, co2: 40, woda: 100 }
parts:
  - id: chloroplast
    name: Chloroplast
    text: 'Zawiera błony tylakoidów z chlorofilem (faza jasna) oraz stromę z enzymami cyklu Calvina (faza ciemna).'
  - id: substraty
    name: Substraty (CO₂ i H₂O)
    text: 'Woda ulega fotolizie w fazie jasnej, a dwutlenek węgla ulega karboksylacji i redukcji w fazie ciemnej.'
  - id: produkty
    name: Produkty (glukoza i O₂)
    text: 'Tlen pochodzi z rozkładu wody w fazie jasnej, a szkielet węglowy cukrów z CO₂ wiązanego w cyklu Calvina.'
  - id: swiatlo
    name: Energia świetlna
    text: 'Wzbudza elektrony w barwnikach fotosystemów PS II i PS I.'
  - id: skorka
    name: Skórka liścia
    text: 'Przezroczysta warstwa przepuszczająca światło do miękiszu.'
  - id: miekisz
    name: Miękisz asymilacyjny
    text: 'Komórki bogate w chloroplasty, główne miejsce fotosyntezy w liściu.'
  - id: szparka
    name: Aparat szparkowy
    text: 'Umożliwia wymianę gazową: wnikanie CO₂ i uwalnianie tlenu.'
  - id: wiazka
    name: Wiązka przewodząca
    text: 'Dostarcza wodę z korzeni i odprowadza asymilaty z liścia.'
  - id: tempo
    name: Tempo fotosyntezy
    text: 'Wyznacza je czynnik znajdujący się w największym niedoborze (czynnik ograniczający).'
```

## Barwniki fotosyntetyczne i fotosystemy (PS II i PS I)

Aby wykorzystać światło, błony tylakoidów zawierają dwa główne typy barwników:
- **Chlorofil *a*:** podstawowy barwnik zielony, bezpośrednio przekształcający energię światła w energię wzbudzonych elektronów w centrum reakcji.
- **Barwniki pomocnicze (antenowe):** **chlorofil *b*** oraz żółtopomarańczowe **karotenoidy**. Rozszerzają one widmo pochłanianego światła (absorbują fale, których nie wychwytuje chlorofil *a*) oraz chronią chlorofil przed uszkodzeniem przy nadmiarze promieniowania.

Chlorofile pochłaniają najsilniej światło **niebiesko-fioletowe** i **czerwone**, a odbijają i przepuszczają światło **zielone** – stąd zielona barwa roślin.

W błonie tylakoidu barwniki i białka tworzą zorganizowane zespoły zwane **fotosystemami** – nie są to pojedyncze cząsteczki chlorofilu, lecz całe zestawy setek barwników działające jak antena zbierająca światło. Każdy fotosystem ma **kompleks antenowy** (przekazujący pochłoniętą energię do środka) oraz **centrum reakcji** z parą cząsteczek chlorofilu *a*. W błonach tylakoidów współpracują **fotosystem II (PS II, centrum P680)** oraz **fotosystem I (PS I, centrum P700)** – liczby $680$ i $700$ oznaczają długość fali światła (w nanometrach) pochłanianego najsilniej przez dane centrum.

## Faza zależna od światła: fotofosforylacja niecykliczna i chemiosmoza

Przez lata sądzono, że tlen z fotosyntezy pochodzi z rozbicia $\text{CO}_2$. Badania z izotopem $^{18}\text{O}$ dowiodły jednak, że **cały tlen pochodzi z fotolizy wody** – chemicznego rozszczepienia cząsteczek wody przy użyciu światła, a nie z jej parowania.

Zadaniem fazy jasnej jest wytworzenie **siły asymilacyjnej** – zestawu nośników **$\text{ATP}$** oraz **$\text{NADPH} + \text{H}^+$** potrzebnych do wbudowania (zasymilowania) węgla z $\text{CO}_2$ w cukry (nie jest to fizyczna siła mechaniczna). Głównym szlakiem jest **fotofosforylacja niecykliczna** – wytwarzanie ATP napędzane energią światła, w którym elektrony płyną w jednym kierunku: od wody, przez oba fotosystemy, aż do $\text{NADP}^+$.

```steps
title: 'Fotofosforylacja niecykliczna i chemiosmoza w błonie tylakoidu'
steps:
  - icon: ☀️
    title: '1. Wzbudzenie PS II i fotoliza wody'
    text: 'Fotony padające na **PS II (P680)** wybijają wysokoenergetyczne elektrony, które trafiają na łańcuch przenośników. Brakujące elektrony w PS II natychmiast uzupełnia **fotoliza wody** po wewnętrznej stronie błony tylakoidu: $2\text{H}_2\text{O} \to 4\text{H}^+ + 4\text{e}^- + \text{O}_2\uparrow$. Tlen dyfunduje jako produkt uboczny, a protony $\text{H}^+$ zakwaszają wnętrze tylakoidu.'
  - icon: ⛓️
    title: '2. Transport elektronów i budowanie gradientu protonowego'
    text: 'Elektrony z PS II wędrują w dół poziomu energetycznego przez łańcuch przenośników (m.in. plastochinon, kompleks cytochromów $b_6f$ i plastocyjaninę) do PS I. Energia tego przepływu napędza aktywne **pompowanie dodatkowych jonów $\text{H}^+$ ze stromy do wnętrza tylakoidu**.'
  - icon: ⚡
    title: '3. Ponowne wzbudzenie w PS I i redukcja NADP⁺'
    text: 'Elektrony docierające do **PS I (P700)** zostają ponownie wzbudzone kolejnym fotonem. Następnie przez ferredoksynę i enzym reduktazę trafiają na akceptor w stromie, redukując $\text{NADP}^+$ z udziałem protonów ze stromy do **$\text{NADPH} + \text{H}^+$** (co dodatkowo obniża stężenie wolnych jonów $\text{H}^+$ w stromie).'
  - icon: 🔄
    title: '4. Chemiosmoza i synteza ATP przez syntazę ATP'
    text: 'We wnętrzu tylakoidu zgromadziło się wysokie stężenie protonów $\text{H}^+$ (niskie pH), a w stromie niskie. **Chemiosmoza** to synteza ATP napędzana przepływem protonów przez błonę zgodnie z gradientem (wbrew nazwie nie jest to osmoza wody!). Jony $\text{H}^+$ wracają do stromy wyłącznie przez kanał **syntazy ATP**, wprawiając ją w ruch i napędzając fosforylację: $\text{ADP} + \text{P}_i \to \text{ATP}$.'
done: 'Siła asymilacyjna (ATP i NADPH) trafia prosto do stromy, gotowa napędzić cykl Calvina!'
```

```callout
kind: ciekawostka
title: Fotofosforylacja cykliczna – uzupełnianie samego ATP
text: 'Cykl Calvina zużywa więcej cząsteczek $\text{ATP}$ niż $\text{NADPH}$ (w stosunku $3:2$). Aby wyrównać ten niedobór, chloroplast może okresowo uruchamiać **fotofosforylację cykliczną** z udziałem samego **PS I**. Wzbudzone elektrony wracają wtedy przez kompleks cytochromów do PS I, pompując protony i wytwarzając wyłącznie $\text{ATP}$ – bez fotolizy wody, bez tlenu i bez $\text{NADPH}$.'
```

## Faza niezależna od światła (cykl Calvina) w stromie

Tradycyjna nazwa „faza ciemna” bywa myląca – **cykl Calvina** nie wymaga ciemności ani nie zachodzi wyłącznie w nocy. Nie zużywa bezpośrednio fotonów, lecz zależy od stałych dostaw **siły asymilacyjnej ($\text{ATP}$ i $\text{NADPH}$)** z fazy jasnej, więc po zgaszeniu światła szybko ustaje. Przebiega w **stromie chloroplastu** w trzech etapach:

1. **Karboksylacja (enzymatyczne przyłączenie $\text{CO}_2$ do związku organicznego):** enzym **RuBisCO** łączy cząsteczkę $\text{CO}_2$ z pięciowęglowym cukrem **RuBP** (rybulozo-1,5-bisfosforanem). Powstaje nietrwały związek sześciowęglowy, który natychmiast rozpada się na dwie trójwęglowe cząsteczki **kwasu 3-fosfoglicerynowego (PGA)**.
2. **Redukcja:** każda cząsteczka PGA zostaje ufosforylowana kosztem **$\text{ATP}$**, a następnie zredukowana przez **$\text{NADPH} + \text{H}^+$** do trójwęglowego cukru – **aldehydu 3-fosfoglicerynowego (PGAL)**. To w tym etapie energia z fazy jasnej zostaje utrwalona w wiązaniach związku organicznego.
3. **Regeneracja akceptora:** aby cykl nie ustał, większość powstałych cząsteczek PGAL ($5$ z każdych $6$, czyli łącznie $15$ atomów węgla) ulega przekształceniu z udziałem dodatkowej porcji **$\text{ATP}$** z powrotem w $3$ pięciowęglowe cząsteczki **RuBP**. Tylko $1$ z $6$ cząsteczek PGAL opuszcza cykl jako zysk netto (z $2$ takich cząsteczek PGAL komórka buduje $1$ cząsteczkę glukozy).

| Cecha | Faza zależna od światła (faza jasna) | Faza niezależna od światła (cykl Calvina) |
|---|---|---|
| **Miejsce w chloroplaście** | błony tylakoidów (grana i tylakoidy stromy) | stroma chloroplastu |
| **Główne substraty** | światło, $\text{H}_2\text{O}$, $\text{ADP} + \text{P}_i$, $\text{NADP}^+$ | $\text{CO}_2$, $\text{ATP}$, $\text{NADPH} + \text{H}^+$ |
| **Główne produkty** | $\text{O}_2$ (z fotolizy wody), **$\text{ATP}$**, **$\text{NADPH} + \text{H}^+$** | **PGAL** (triozy → glukoza), $\text{ADP} + \text{P}_i$, $\text{NADP}^+$ |
| **Kluczowa rola** | zamiana energii świetlnej na energię siły asymilacyjnej | wiązanie i redukcja $\text{CO}_2$ do związków organicznych |

```scene
model: biologia/rachunek-calvina
title: Ile G3P może opuścić cykl Calvina?
experiment: Znajdź największą liczbę cząsteczek G3P, które można zabrać, zachowując węgiel na odtworzenie trzech RuBP.
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: slider
    label: G3P na zewnątrz
    min: 0
    max: 6
    step: 1
    value: 0
steps:
  - title: Skąd 18 atomów?
    text: Trzy cząsteczki RuBP wnoszą po pięć atomów węgla. Trzy CO₂ dodają kolejne trzy. Po redukcji mamy sześć G3P po trzy atomy. Na dole każde miejsce odpowiada jednemu atomowi potrzebnemu do regeneracji RuBP.
    state:
      wartosc: 0
  - title: Zabierz dwie trójki
    text: Dwa złote G3P zabierają razem sześć atomów węgla. Z pozostałych dwunastu nie da się odbudować trzech pięciowęglowych RuBP. Ile miejsc jest pustych?
    state:
      wartosc: 2
  - title: Bilans się zamyka
    text: Pięć trójek to piętnaście atomów węgla, dokładnie tyle co trzy piątki. Zysk netto wynosi jedno G3P. Oba rzędy pokazują ten sam węgiel, policzony na dwa sposoby.
    state:
      wartosc: 1
```

## Bilans stechiometryczny fotosyntezy krok po kroku

```derivation
title: 'Od fotolizy wody i cyklu Calvina do sumarycznego równania fotosyntezy'
intro: 'Zestaw równania fazy jasnej i cyklu Calvina prowadzące do powstania jednej cząsteczki glukozy ($\text{C}_6\text{H}_{12}\text{O}_6$).'
idea: 'Związanie $1$ cząsteczki $\text{CO}_2$ wymaga $3\,\text{ATP}$ i $2\,\text{NADPH}$. Aby powstała sześciowęglowa glukoza, cykl Calvina musi związać $6$ cząsteczek $\text{CO}_2$.'
steps:
  - eq: '12\text{H}_2\text{O} + 12\text{NADP}^+ + 18\text{ADP} + 18\text{P}_i \xrightarrow{\text{światło}} 6\text{O}_2\uparrow + 12\text{NADPH} + 12\text{H}^+ + 18\text{ATP}'
    op: 'Bilans fazy zależnej od światła na $6$ cząsteczek tlenu'
    why: 'Rozkład $12$ cząsteczek wody dostarcza $24$ elektronów i $24$ protonów (wystarczających do redukcji $12\,\text{NADP}^+$) oraz uwalnia $6$ cząsteczek $\text{O}_2$.'
  - eq: '6\text{CO}_2 + 12\text{NADPH} + 12\text{H}^+ + 18\text{ATP} \longrightarrow \text{C}_6\text{H}_{12}\text{O}_6 + 6\text{H}_2\text{O} + 12\text{NADP}^+ + 18\text{ADP} + 18\text{P}_i'
    op: 'Bilans fazy niezależnej od światła (cyklu Calvina)'
    why: 'W etapie redukcji zużywane jest $12\,\text{ATP}$ i $12\,\text{NADPH}$, a w etapie regeneracji RuBP dodatkowe $6\,\text{ATP}$ – razem $18\,\text{ATP}$ i $12\,\text{NADPH}$.'
  - eq: '6\text{CO}_2 + 12\text{H}_2\text{O} \xrightarrow{\text{światło, chlorofil}} \text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2\uparrow + 6\text{H}_2\text{O}'
    op: 'Sumujemy obie fazy (siła asymilacyjna skraca się po obu stronach)'
  - eq: '6\text{CO}_2 + 6\text{H}_2\text{O} \xrightarrow{\text{światło, chlorofil}} \text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2\uparrow'
    op: 'Skracamy $6\text{H}_2\text{O}$ i otrzymujemy zapis skrócony fotosyntezy'
    why: 'Zapis z $12\text{H}_2\text{O}$ po lewej stronie lepiej pokazuje prawdę chemiczną: wszystkie $12$ atomów tlenu w produkcie $6\text{O}_2$ pochodzi z cząsteczek wody.'
final: '6\text{CO}_2 + 6\text{H}_2\text{O} \xrightarrow{\text{światło, chlorofil}} \text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2\uparrow'
result: 'Faza jasna i cykl Calvina tworzą zamknięty obieg $\text{ATP}/\text{ADP}$ oraz $\text{NADPH}/\text{NADP}^+$ wewnątrz chloroplastu.'
```

## Zadanie do samodzielnego sprawdzenia

```reveal
title: 'Zadanie: Co stanie się z syntezą ATP, gdy błona tylakoidu stanie się dziurawa dla protonów?'
prompt: 'Pewien herbicyd (związek rozprzęgający) tworzy w błonie tylakoidów drobne kanały przepuszczające jony $\text{H}^+$ bezpośrednio ze światła tylakoidu do stromy, z pominięciem syntazy ATP. Wyjaśnij, jak wpłynie to na powstawanie $\text{ATP}$ w fazie jasnej oraz na przebieg cyklu Calvina.'
hint: 'Przypomnij sobie, co bezpośrednio napędza pracę syntazy ATP podczas chemiosmozy.'
answer: |
  1. Przeciekanie protonów $\text{H}^+$ przez uszkodzoną błonę tylakoidu natychmiast **zniszczy gradient protonowy** (różnicę stężeń $\text{H}^+$ między wnętrzem tylakoidu a stromą).
  2. Bez gradientu protonowego **syntaza ATP przestanie produkować ATP** (chemiosmoza ustanie), mimo że fotony nadal padają na chlorofil.
  3. Brak $\text{ATP}$ (składnika siły asymilacyjnej) zablokuje etapy redukcji i regeneracji RuBP, więc **zatrzyma się również cykl Calvina** i roślina przestanie wytwarzać związki organiczne.
```

## Sprawdź się

```quiz
title: Sprawdź się – fotosynteza
questions:
  - question: 'Skąd pochodzi tlen cząsteczkowy (O₂) uwalniany do atmosfery podczas fotosyntezy u roślin?'
    options:
      - text: 'Wyłącznie z rozkładu cząsteczek wody (fotolizy wody) zachodzącego przy fotosystemie II w fazie jasnej.'
        correct: true
      - text: 'Z rozbicia cząsteczek dwutlenku węgla podczas karboksylacji w cyklu Calvina.'
        feedback: 'To częsty mit – atomy tlenu z CO₂ trafiają do cząsteczek powstającego cukru i wody, a nie do uwalnianego O₂.'
      - text: 'Z rozkładu cząsteczek glukozy w stromie chloroplastu.'
        feedback: 'Glukoza jest produktem, a nie źródłem tlenu w fotosyntezie.'
    explanation: 'W fotolizie wody ($2\text{H}_2\text{O} \to 4\text{H}^+ + 4\text{e}^- + \text{O}_2$) powstają elektrony dla PS II, protony budujące gradient oraz tlen.'
  - question: 'W którym kierunku przemieszczają się protony (H⁺) podczas chemiosmozy w chloroplaście przez kanał syntazy ATP?'
    options:
      - text: 'Ze światła (wnętrza) tylakoidu (wyższe stężenie H⁺) do stromy (niższe stężenie H⁺), zgodnie z gradientem stężeń.'
        correct: true
      - text: 'Ze stromy do wnętrza tylakoidu, wbrew gradientowi stężeń.'
        feedback: 'Pompowanie H⁺ ze stromy do tylakoidu wykonują przenośniki elektronów; syntaza ATP działa w odwrotną stronę, wykorzystując bierny powrót protonów.'
      - text: 'Z cytozolu do wakuoli przez tonoplast.'
        feedback: 'Chemiosmoza fotosyntetyczna zachodzi w poprzek błony tylakoidu wewnątrz chloroplastu.'
    explanation: 'Przepływ protonów ze światła tylakoidu do stromy przez syntazę ATP napędza fosforylację ADP do ATP po stronie stromy.'
  - question: 'Które związki stanowią siłę asymilacyjną powstającą w fazie zależnej od światła i wykorzystywaną w cyklu Calvina?'
    options:
      - text: 'ATP oraz NADPH + H⁺.'
        correct: true
      - text: 'CO₂ oraz H₂O.'
        feedback: 'Dwutlenek węgla i woda to nieorganiczne substraty fotosyntezy, a nie siła asymilacyjna.'
      - text: 'NADH oraz FADH₂.'
        feedback: 'NADH i FADH₂ są przenośnikami elektronów w oddychaniu komórkowym; w fotosyntezie działa ufosforylowany koenzym NADPH.'
    explanation: 'ATP dostarcza energii do fosforylacji i regeneracji RuBP, a NADPH dostarcza elektronów i protonów do redukcji PGA w PGAL.'
  - question: 'Jaką funkcję pełni enzym RuBisCO w pierwszym etapie cyklu Calvina?'
    options:
      - text: 'Przyłącza cząsteczkę CO₂ do pięciowęglowego akceptora RuBP (karboksylacja) w stromie chloroplastu.'
        correct: true
      - text: 'Rozkłada cząsteczkę wody na tlen, protony i elektrony w błonie tylakoidu.'
        feedback: 'Fotoliza wody zachodzi w kompleksie związanym z PS II w błonie tylakoidu, a nie z udziałem RuBisCO.'
      - text: 'Syntetyzuje ATP z ADP i Pi pod wpływem gradientu protonowego.'
        feedback: 'Syntezę ATP prowadzi błonowa syntaza ATP, nie enzym RuBisCO.'
    explanation: 'RuBisCO to enzym stromy katalizujący etap karboksylacji – wiązanie nieorganicznego CO₂ w związek organiczny.'
```

## Podsumowanie

- **Chloroplast** rozdziela obie fazy fotosyntezy: w **błonach tylakoidów** zachodzi faza zależna od światła, a w **stromie** faza niezależna od światła (cykl Calvina).
- **Chlorofil *a*** w centrach reakcji **fotosystemów PS II i PS I** oraz barwniki antenowe (chlorofil *b*, karotenoidy) pochłaniają energię fotonów (głównie światło niebiesko-fioletowe i czerwone).
- W **fotofosforylacji niecyklicznej** elektrony z **fotolizy wody** (źródła $\text{O}_2$) płyną przez PS II, łańcuch przenośników i PS I aż do $\text{NADP}^+$, tworząc **$\text{NADPH} + \text{H}^+$**.
- Nagromadzenie protonów $\text{H}^+$ w świetle tylakoidu tworzy gradient elektrochemiczny; ich powrót do stromy przez **syntazę ATP** napędza wytwarzanie **$\text{ATP}$** (**chemiosmoza**).
- **Cykl Calvina** obejmuje **karboksylację** (RuBisCO wiąże $\text{CO}_2$ z RuBP), **redukcję** (zużycie **ATP** i **NADPH** do powstania PGAL) oraz **regenerację** RuBP (zużycie **ATP**).
