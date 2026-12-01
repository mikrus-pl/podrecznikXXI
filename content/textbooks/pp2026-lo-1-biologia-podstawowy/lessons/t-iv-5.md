---
title: "Transport gazów i substancji we krwi oraz limfie"
requirements: ["V.4.2", "V.4.3", "V.4.6", "V.4.8", "V.4.11"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego duży organizm wielokomórkowy potrzebuje aktywnego układu transportu i nie może polegać na samej dyfuzji,'
  - 'opiszesz mechanizm ruchów oddechowych (pracę przepony i mięśni międzyżebrowych) oraz wymianę gazową w pęcherzykach płucnych,'
  - 'przedstawisz rolę serca jako podwójnej pompy oraz funkcje tętnic, naczyń włosowatych i żył w obu obiegach krwi,'
  - 'wskażesz, w jaki sposób krew i limfa transportują gazy oddechowe, składniki odżywcze, hormony oraz zbędne produkty przemiany materii.'
keywords: [dyfuzja, ruchy oddechowe, przepona, pęcherzyki płucne, serce, obieg płucny, obieg ustrojowy, tętnice, żyły, naczynia włosowate, erytrocyty, hemoglobina, osocze, limfa, węzły chłonne]
---

## Dlaczego bakteria nie potrzebuje serca, a człowiek bez niego nie przeżyje?

Pojedyncza bakteria pływająca w kropli wody nie ma płuc, serca ani żadnych naczyń krwionośnych – a mimo to sprawnie pobiera tlen i cukry, a na zewnątrz usuwa dwutlenek węgla i zbędne metabolity. Wszystko załatwia **dyfuzja**, czyli samorzutne przenikanie cząsteczek z miejsca o wyższym stężeniu tam, gdzie jest ich mniej.

Dlaczego więc ciało człowieka – zbudowane z ponad 30 bilionów komórek – nie może działać w ten sam sposób? Bo dyfuzja jest błyskawiczna wyłącznie na mikroskopijnych dystansach! Przeniknięcie cząsteczki tlenu przez błonę komórkową o grubości ułamka mikrometra zajmuje milisekundy, ale pokonanie 10 centymetrów w głąb tkanek samą dyfuzją trwałoby wiele dni. Komórki mózgu i mięśni zginęłyby z braku tlenu, zanim tlen w ogóle do nich dotarł.

Rozwiązaniem ewolucji jest zintegrowana **sieć logistyczna**, w której współpracują cztery mechanizmy: **ruchy oddechowe**, **praca serca**, **przepływ krwi** oraz **przepływ limfy**. Ich zadaniem jest szybki transport masowy – dowiezienie potrzebnych cząsteczek na odległość ułamka milimetra od każdej komórki. Dopiero ten ostatni, mikroskopijny krok pokonuje dyfuzja.

## Ruchy oddechowe: klatka piersiowa jak biologiczny miech

Aby tlen mógł trafić do krwi, powietrze w płucach musi być nieustannie wymieniane (wentylowane). Często wydaje się, że to same płuca „wciągają” powietrze. Tymczasem **tkanka płucna nie ma żadnych mięśni**! Płuca zachowują się jak elastyczne gąbki, które podążają za ruchami klatki piersiowej.

Jak działa ten mechanizm fizyczny? Opiera się na prostej zasadzie: gdy rośnie objętość szczelnej komory, spada w niej ciśnienie, a powietrze zawsze płynie z miejsca o wyższym ciśnieniu do miejsca o niższym ciśnieniu.

- **Wdech (proces czynny):** kurczy się **przepona** (duży, kopulasty mięsień oddzielający klatkę piersiową od jamy brzusznej – podczas skurczu spłaszcza się i obniża) oraz **mięśnie międzyżebrowe zewnętrzne** (unoszą żebra ku górze i na boki). Objętość klatki piersiowej i płuc rośnie → ciśnienie w pęcherzykach płucnych spada poniżej ciśnienia atmosferycznego → świeże powietrze bogate w tlen ($\text{O}_2$) napływa przez drogi oddechowe do płuc.
- **Spokojny wydech (proces bierny):** przepona i mięśnie międzyżebrowe rozluźniają się, żebra opadają, a przepona uwypukla się z powrotem w górę. Objętość klatki piersiowej maleje → ciśnienie w płucach staje się wyższe niż na zewnątrz → powietrze bogatsze w dwutlenek węgla ($\text{CO}_2$) zostaje wypchnięte na zewnątrz.

Na końcach rozgałęzień oskrzelików znajdują się setki milionów cienkościennych **pęcherzyków płucnych**, których łączna powierzchnia wynosi ok. $70\text{–}100\ \text{m}^2$ (tyle co połowa boiska do siatkówki!). Każdy pęcherzyk jest opleciony gęstą siatką naczyń włosowatych. Ściana między powietrzem a krwią jest tak cienka, że w ułamku sekundy zachodzi tu **wymiana gazowa** na drodze dyfuzji: $\text{O}_2$ przechodzi z pęcherzyków do krwi, a $\text{CO}_2$ z krwi do pęcherzyków.

## Serce i dwa obiegi krwi: podwójna pompa bez mieszania strumieni

```scene
model: biologia/transport-we-krwi
title: Dwa obiegi i ich ładunki
caption: 'Schemat, nie mapa ciała. Serce widać od przodu, więc jego prawa połowa (PP – prawy przedsionek, PK – prawa komora) jest po lewej stronie rysunku; LP i LK to lewy przedsionek i lewa komora. Krew odtlenowaną rysujemy umownie na niebiesko. Uproszczenia: w ciele sieci naczyń mięśni i jelita leżą obok siebie, a krew z jelita płynie najpierw żyłą wrotną do wątroby (tu pominiętej).'
height: 480
start: steps
params: { wysilek: 0, ladunek: wszystko, odtwarzaj: false }
controls:
  - id: ladunek
    label: Ładunek
    type: choice
    value: wszystko
    options:
      - { value: wszystko, label: wszystkie }
      - { value: tlen, label: tlen }
      - { value: co2, label: CO₂ }
      - { value: glukoza, label: glukoza }
      - { value: limfa, label: limfa i tłuszcze }
  - { id: odtwarzaj, label: Odtwarzaj przepływ, type: toggle, value: false }
steps:
  - title: Dwie pompy w jednym sercu
    text: 'Prawa połowa serca (PP, PK) tłoczy krew **odtlenowaną** do płuc, lewa (LP, LK) – krew **utlenowaną** do całego ciała. Przegroda między nimi sprawia, że oba strumienie się nie mieszają.'
    state: { ladunek: wszystko, odtwarzaj: false }
  - title: Obieg płucny
    text: 'Prawa komora wypycha krew **tętnicą płucną** do płuc. W naczyniach włosowatych pęcherzyków krew oddaje CO₂ i zabiera O₂, a **żyłami płucnymi** wraca do lewego przedsionka.'
    focus: obieg-plucny
    state: { ladunek: tlen, odtwarzaj: false }
  - title: Obieg ustrojowy
    text: 'Lewa komora – ma najgrubszą ścianę – tłoczy krew do **aorty**. W naczyniach włosowatych mięśni i jelita zachodzi wymiana, a krew wraca **żyłami głównymi** do prawego przedsionka.'
    focus: obieg-ustrojowy
    state: { ladunek: tlen, odtwarzaj: false }
  - title: Tlen jedzie w erytrocytach
    text: 'Czerwone krążki to **erytrocyty**. W płucach hemoglobina wiąże tlen (jaskrawy kolor), w mięśniach go oddaje (kolor ciemnieje). Tak płynie ok. 98% tlenu.'
    state: { ladunek: tlen, odtwarzaj: false }
  - title: CO₂ wraca w osoczu
    text: 'Fioletowe kropki to jony **HCO₃⁻**. Powstają z CO₂ w tkankach i płyną w **osoczu** – tak wraca do płuc ok. 70% dwutlenku węgla. W płucach znów stają się CO₂ i wylatują z wydechem.'
    state: { ladunek: co2, odtwarzaj: false }
  - title: Glukoza też płynie w osoczu
    text: 'Żółte romby to **glukoza**. Wchłania się w jelicie cienkim prosto do krwi, płynie rozpuszczona w osoczu i trafia m.in. do pracujących mięśni.'
    state: { ladunek: glukoza, odtwarzaj: false }
parts:
  - id: prawa-polowa
    name: Prawa połowa serca
    text: 'Prawy przedsionek przyjmuje krew odtlenowaną z żył głównych, prawa komora tłoczy ją do płuc.'
  - id: lewa-polowa
    name: Lewa połowa serca
    text: 'Lewy przedsionek przyjmuje krew utlenowaną z płuc, lewa komora – o najgrubszej ścianie – tłoczy ją do całego ciała.'
  - id: obieg-plucny
    name: Obieg płucny (mały)
    text: 'Prawa komora → tętnica płucna → płuca → żyły płucne → lewy przedsionek. Tętnica płucna niesie krew odtlenowaną!'
  - id: obieg-ustrojowy
    name: Obieg ustrojowy (duży)
    text: 'Lewa komora → aorta → tętnice → naczynia włosowate narządów → żyły główne → prawy przedsionek.'
  - id: pluca
    name: Płuca – pęcherzyki płucne
    text: 'W naczyniach włosowatych oplatających pęcherzyki O₂ przechodzi do krwi, a CO₂ – do powietrza. Działa tu dyfuzja.'
  - id: miesnie
    name: Naczynia włosowate mięśni
    text: 'Erytrocyty oddają tlen, osocze dowozi glukozę, a krew zabiera CO₂ – jako jony HCO₃⁻.'
  - id: jelito
    name: Naczynia włosowate jelita
    text: 'Glukoza i aminokwasy wchłaniają się do krwi, a tłuszcze – do naczyń limfatycznych.'
```

Serce ssaka to mięśniowa **podwójna pompa** podzielona szczelną przegrodą na część prawą i lewą (dwa przedsionki i dwie komory), dzięki czemu krew bogata w tlen nie miesza się z krwią odtlenowaną. Jednokierunkowy przepływ zapewniają **zastawki** (przedsionkowo-komorowe i półksiężycowate), które otwierają się tylko w jedną stronę jak wahadłowe drzwi z blokadą.

1. **Obieg mały (płucny) – stacja wymiany gazów:** prawa komora tłoczy krew odtlenowaną przez **tętnicę płucną** do płuc. W naczyniach włosowatych pęcherzyków krew oddaje $\text{CO}_2$ i pobiera $\text{O}_2$, po czym **żyłami płucnymi** wraca do lewego przedsionka.
2. **Obieg duży (ustrojowy) – dostawa do całego ciała:** lewa komora (ma najgrubszą, najsilniejszą ścianę mięśniową, bo musi wypchnąć krew na cały organizm!) tłoczy krew utlenowaną do **aorty** i kolejnych tętnic. W sieci **naczyń włosowatych** mięśni, mózgu, jelit, wątroby i nerek zachodzi wymiana substancji, a odtlenowana krew zbiera się w **żyłach głównych** i wraca do prawego przedsionka.

```callout
kind: uwaga
title: 'Najczęstsza pułapka: czym różni się tętnica od żyły?'
text: 'Podział naczyń NIE zależy od tego, czy krew zawiera dużo tlenu! Zależy wyłącznie od **kierunku przepływu względem serca**. **Tętnice** zawsze wyprowadzają krew **z serca** (mają grube, sprężyste ściany z warstwą mięśni gładkich, by wytrzymać wysokie ciśnienie skurczowe). **Żyły** zawsze doprowadzają krew **do serca** (mają cieńsze ściany, niższe ciśnienie i **zastawki**, które zapobiegają cofaniu się krwi pod wpływem grawitacji). Dlatego w obiegu płucnym tętnica płucna niesie krew odtlenowaną, a żyły płucne – krew bogatą w tlen!'
```

Najważniejszym miejscem logistycznym układu krwionośnego są mikroskopijne **naczynia włosowate (kapilary)**. Ich ściana zbudowana jest z zaledwie jednej warstwy płaskich komórek (śródbłonka), a krew płynie przez nie bardzo powoli. Tylko w naczyniach włosowatych tlen, glukoza, aminokwasy czy hormony mogą przenikać do otaczającego komórki **płynu tkankowego**, a zbędne produkty metabolizmu wracać do krwi.

## Co dokładnie przewozi krew, a co układ limfatyczny?

Krew składa się z płynnego **osocza** (głównie woda, białka, sole mineralne i rozpuszczone związki) oraz elementów morfotycznych – przede wszystkim **erytrocytów** (krwinek czerwonych z **hemoglobiną**), **leukocytów** (krwinek białych) i **płytek krwi**. Każdy ładunek ma swój wyspecjalizowany środek transportu:

| grupa substancji | przykłady | główny sposób transportu | trasa (skąd → dokąd) |
|---|---|---|---|
| **tlen ($\text{O}_2$)** | gaz oddechowy niezbędny w mitochondriach do oddychania komórkowego | ok. 98% wiąże się z **hemoglobiną** w **erytrocytach** (tworząc nietrwałą oksyhemoglobinę) | z pęcherzyków płucnych → do wszystkich komórek ciała |
| **dwutlenek węgla ($\text{CO}_2$)** | gazowy produkt oddychania komórkowego | większość (ok. 70%) płynie w **osoczu** jako **jony wodorowęglanowe** ($\text{HCO}_3^-$); ok. 20–23% wiąże się z hemoglobiną; reszta rozpuszcza się w osoczu | z wszystkich komórek ciała → do pęcherzyków płucnych |
| **substancje odżywcze rozpuszczalne w wodzie** | glukoza, aminokwasy, sole mineralne, witaminy (np. C, z grupy B) | rozpuszczone w **osoczu** krwi | z kosmków jelita cienkiego → przez żyłę wrotną do wątroby → do wszystkich tkanek |
| **tłuszcze i witaminy A, D, E, K** | kwasy tłuszczowe, glicerol (pakowane w cząstki zwane chylomikronami) | najpierw trafiają do **limfy** w naczyniach chłonnych jelit, a z nią do krwiobiegu | z jelita cienkiego → układem limfatycznym do dużych żył przy sercu → do tkanek |
| **substancje regulacyjne** | hormony (np. insulina, tyroksyna, kortyzol, adrenalina) | rozpuszczone w **osoczu** lub związane z białkami osocza | z gruczołów dokrewnych → do konkretnych narządów i komórek docelowych |
| **zbędne produkty przemiany materii** | mocznik (powstający z rozkładu białek), kwas moczowy, kreatynina | rozpuszczone w **osoczu** krwi | z wątroby i mięśni → do **nerek**, które odfiltrowują je i wydalają z moczem |

### Układ limfatyczny – cichy partner krwiobiegu

```scene
model: biologia/transport-we-krwi
title: Limfa i wysiłek
caption: 'Schemat, nie mapa ciała. Serce widać od przodu, więc jego prawa połowa (PP – prawy przedsionek, PK – prawa komora) jest po lewej stronie rysunku; LP i LK to lewy przedsionek i lewa komora. Krew odtlenowaną rysujemy umownie na niebiesko. Uproszczenia: w ciele sieci naczyń mięśni i jelita leżą obok siebie, a krew z jelita płynie najpierw żyłą wrotną do wątroby (tu pominiętej). Tętno, oddechy i przepływ to typowe wartości dla młodej, zdrowej osoby.'
height: 480
start: steps
params: { wysilek: 0, ladunek: limfa, odtwarzaj: false }
controls:
  - { id: wysilek, label: Wysiłek fizyczny, type: slider, min: 0, max: 100, step: 5, value: 0, unit: '%' }
  - id: ladunek
    label: Ładunek
    type: choice
    value: wszystko
    options:
      - { value: wszystko, label: wszystkie }
      - { value: tlen, label: tlen }
      - { value: co2, label: CO₂ }
      - { value: glukoza, label: glukoza }
      - { value: limfa, label: limfa i tłuszcze }
  - { id: odtwarzaj, label: Odtwarzaj przepływ, type: toggle, value: false }
steps:
  - title: Osobna droga – limfa
    text: 'Zielona rurka to **naczynie limfatyczne**. Zaczyna się ślepo między komórkami mięśni i jelita, zbiera nadmiar płynu tkankowego i płynie tylko w jedną stronę – ku dużej żyle przy sercu.'
    focus: limfa
    state: { wysilek: 0, ladunek: limfa, odtwarzaj: true }
  - title: Tłuszcze jadą limfą
    text: 'Kremowe kropelki to **tłuszcze** wchłonięte w jelicie cienkim. Nie trafiają od razu do krwi – najpierw płyną z limfą i dopiero przy sercu wpadają do żyły.'
    state: { wysilek: 0, ladunek: limfa, odtwarzaj: true }
  - title: Węzeł chłonny – stacja kontroli
    text: 'Po drodze limfa przepływa przez **węzły chłonne**. Limfocyty i makrofagi wyłapują tu bakterie i wirusy.'
    focus: wezel
    state: { wysilek: 0, ladunek: limfa, odtwarzaj: false }
  - title: Spoczynek
    text: 'W spoczynku serce bije ok. 70 razy na minutę, oddychamy ok. 14 razy na minutę, a serce przepompowuje ok. 5 litrów krwi na minutę.'
    state: { wysilek: 0, ladunek: wszystko, odtwarzaj: true }
  - title: Bieg
    text: 'Przesuń suwak wysiłku. Przy dużym wysiłku tętno rośnie do ok. 180 /min, oddechy do ok. 45 /min, a przepływ krwi prawie czterokrotnie. Mięśnie zabierają więcej tlenu – krew wracająca z nich jest ciemniejsza.'
    state: { wysilek: 100, ladunek: tlen, odtwarzaj: true }
  - title: Pompa mięśniowa
    text: 'Pracujące mięśnie uciskają żyły i naczynia limfatyczne, a zastawki nie pozwalają płynom się cofać. Dlatego w czasie ruchu limfa płynie szybciej niż w spoczynku.'
    state: { wysilek: 100, ladunek: limfa, odtwarzaj: true }
parts:
  - id: limfa
    name: Naczynia limfatyczne
    text: 'Jednokierunkowa droga powrotu płynu tkankowego – dziennie ok. 2–4 litry. Zastawki nie pozwalają limfie się cofać; uchodzi do dużych żył przy sercu.'
  - id: wezel
    name: Węzeł chłonny
    text: 'Stacja kontroli z limfocytami i makrofagami. Podczas infekcji węzły powiększają się i bolą.'
  - id: jelito
    name: Jelito cienkie
    text: 'Glukoza wchłania się do krwi, tłuszcze (w chylomikronach) – do limfy.'
  - id: miesnie
    name: Mięśnie
    text: 'Przy wysiłku zużywają dużo więcej tlenu i glukozy i wytwarzają więcej CO₂.'
  - id: odczyty
    name: Tętno, oddechy, przepływ
    text: 'Odczyty dla wybranego wysiłku. Rosną razem: szybszy oddech dostarcza więcej O₂, szybsze serce szybciej go rozwozi.'
  - id: lewa-polowa
    name: Lewa komora
    text: 'Przy wysiłku kurczy się częściej i mocniej, więc na minutę wypycha do aorty kilka razy więcej krwi.'
```


Podczas przepływu krwi przez naczynia włosowate pod wpływem ciśnienia część osocza przesącza się przez ściany naczyń do przestrzeni między komórkami, tworząc **płyn tkankowy**. To z niego komórki bezpośrednio pobierają tlen i glukozę. Większość tego płynu wraca do naczyń włosowatych, ale każdego dnia ok. **2–4 litry** pozostają między tkankami. Gdyby nic go nie odprowadzało, tkanki błyskawicznie uległyby ciężkiemu obrzękowi, a objętość krwi by spadła.

Właśnie wtedy do akcji wkracza **układ limfatyczny (chłonny)** – otwarta sieć ślepo zakończonych naczyń zbierających nadmiar płynu tkankowego. Gdy ten płyn wpłynie do naczyń chłonnych, nazywamy go **limfą (chłonką)**. Układ limfatyczny nie ma własnego „serca” – limfa płynie powoli ku górze dzięki zastawkom w naczyniach, uciskowi pracujących mięśni szkieletowych oraz ruchom oddechowym klatki piersiowej, aż uchodzi z powrotem do dużych żył w pobliżu serca.

Układ limfatyczny spełnia trzy kluczowe zadania:
1. **Drenaż tkanek i utrzymanie objętości krwi** – zwraca nadmiar płynu tkankowego i białek z powrotem do krwiobiegu.
2. **Transport tłuszczów z przewodu pokarmowego** – przejmuje wchłonięte w jelicie cienkim tłuszcze i witaminy rozpuszczalne w tłuszczach.
3. **Nadzór odpornościowy** – po drodze limfa przepływa przez **węzły chłonne**, czyli biologiczne stacje kontroli wypełnione komórkami odpornościowymi (limfocytami i makrofagami). Wyłapują one bakterie, wirusy i uszkodzone komórki (dlatego podczas anginy albo przeziębienia węzły chłonne na szyi powiększają się i stają bolesne – trwa w nich intensywna mobilizacja obrony!).

```steps
title: 'Współpraca czterech elementów podczas biegu'
steps:
  - icon: 🫁
    title: '1. Szybsze i głębsze ruchy oddechowe'
    text: 'Przepona i mięśnie międzyżebrowe pracują intensywniej, żeby dostarczyć do pęcherzyków płucnych więcej O₂ i szybciej usunąć nadmiar CO₂.'
  - icon: 💓
    title: '2. Serce przyspiesza i tłoczy więcej krwi'
    text: 'Prawa komora wysyła krew po tlen do płuc, a lewa komora zwiększa ciśnienie i przepływ krwi bogatej w O₂ oraz glukozę w stronę pracujących mięśni nóg.'
  - icon: 🩸
    title: '3. Wymiana w naczyniach włosowatych mięśni'
    text: 'Erytrocyty uwalniają tlen, osocze dostarcza glukozę i hormony (np. adrenalinę), a jednocześnie krew odbiera powstający CO₂ i zbędne metabolity.'
  - icon: 🛡️
    title: '4. Skurcze mięśni pompują krew żylną i limfę'
    text: 'Pracujące mięśnie łydek i ud uciskają żyły oraz naczynia limfatyczne; dzięki zastawkom krew i nadmiar płynu tkankowego (limfa) sprawnie wracają w górę ku sercu.'
done: 'Cała sieć logistyczna działa jako jeden zgrany zespół!'
```

## Sprawdź swoją orientację w sieci transportowej

```order
title: 'Podróż erytrocytu przez oba obiegi'
task: 'Ułóż w prawidłowej kolejności etapy trasy krwinki czerwonej zaczynającej w prawej komorze serca.'
items:
  - 'Prawa komora serca wypompowuje odtlenowaną krew do tętnicy płucnej.'
  - 'W naczyniach włosowatych pęcherzyków płucnych hemoglobina wiąże tlen, a krew oddaje CO₂.'
  - 'Utlenowana krew wraca żyłami płucnymi do lewego przedsionka, a stamtąd do lewej komory.'
  - 'Lewa komora tłoczy krew do aorty i tętnic biegnących w stronę narządów ciała.'
  - 'W naczyniach włosowatych mięśni krew oddaje tlen i pobiera CO₂, po czym wraca żyłami do prawego przedsionka.'
```

```match
title: 'Dopasuj ładunek do głównego sposobu transportu'
pairs:
  - { left: 'tlen (O₂)', right: 'związany z hemoglobiną wewnątrz erytrocytów' }
  - { left: 'większość dwutlenku węgla (CO₂)', right: 'rozpuszczona w osoczu jako jony wodorowęglanowe (HCO₃⁻)' }
  - { left: 'glukoza, hormony i mocznik', right: 'transportowane w osoczu krwi' }
  - { left: 'tłuszcze wchłonięte w jelicie cienkim', right: 'transportowane najpierw przez limfę do krwiobiegu' }
```

```reveal
title: 'Zagadka z podróży: Dlaczego w długim locie samolotem puchną kostki?'
prompt: 'Podczas wielogodzinnego lotu samolotem lub długiej jazdy autokarem, gdy pasażerowie niemal nie poruszają nogami, stopy i kostki często wyraźnie puchną. Krótki spacer po korytarzu oraz napinanie mięśni łydek szybko przynoszą ulgę. Wyjaśnij ten mechanizm, odwołując się do roli zastawek, mięśni szkieletowych, płynu tkankowego oraz naczyń żylnych i limfatycznych.'
hint: 'Pamiętaj, że ani żyły, ani naczynia limfatyczne nie mają na dole nóg własnej pompy mięśniowej – co pomaga pchać krew i limfę w górę wbrew grawitacji?'
answer: 'Gdy długo siedzisz bez ruchu, grawitacja utrudnia powrót krwi żylnej i limfy z nóg w stronę serca, ponieważ nie działa tzw. **pompa mięśniowa** (skurcze mięśni łydek uciskające żyły i naczynia limfatyczne wyposażone w zastawki). Ciśnienie w naczyniach włosowatych stóp rośnie, więc więcej płynu przesącza się do przestrzeni międzykomórkowej, a naczynia limfatyczne wolniej odprowadzają nadmiar **płynu tkankowego** – powstaje obrzęk kostek. Spacer uruchamia skurcze mięśni, które przepychają krew żylną i limfę w górę przez jednokierunkowe zastawki.'
```

```flashcards
title: 'Kluczowe pojęcia lekcji'
cards:
  - { front: 'Co bezpośrednio wywołuje napływ powietrza do płuc podczas wdechu?', back: 'Skurcz przepony i mięśni międzyżebrowych zwiększa objętość klatki piersiowej, co obniża ciśnienie w płucach poniżej ciśnienia atmosferycznego – powietrze napływa z zewnątrz.' }
  - { front: 'W jakiej postaci krew przenosi większość dwutlenku węgla (CO₂)?', back: 'Około 70% dwutlenku węgla transportowane jest w osoczu w postaci rozpuszczonych jonów wodorowęglanowych (HCO₃⁻), a nie przez hemoglobinę.' }
  - { front: 'Dlaczego ściana lewej komory serca jest znacznie grubsza niż prawej?', back: 'Lewa komora tłoczy krew do całego obiegu ustrojowego (od głowy po stopy), co wymaga dużo wyższego ciśnienia niż przepompowanie krwi przez bliskie płuca w obiegu małym.' }
  - { front: 'Jakie trzy główne funkcje pełni układ limfatyczny?', back: 'Odprowadza nadmiar płynu tkankowego z powrotem do krwiobiegu, transportuje tłuszcze wchłonięte w jelicie oraz pełni funkcję odpornościową (filtracja w węzłach chłonnych).' }
```

## Sprawdź się

```quiz
title: 'Sprawdź się: transport gazów i substancji'
questions:
  - question: 'Które zdanie dokładnie wyjaśnia, dlaczego powietrze wpływa do płuc podczas wdechu?'
    options:
      - text: 'Skurcz przepony i mięśni międzyżebrowych powiększa objętość klatki piersiowej, przez co ciśnienie w płucach spada poniżej ciśnienia atmosferycznego.'
        correct: true
      - text: 'Mięśnie w ścianach pęcherzyków płucnych kurczą się i zasysają tlen jak pompa.'
        feedback: 'Płuca i pęcherzyki płucne nie mają własnych mięśni – pracują biernie dzięki zmianom objętości klatki piersiowej.'
      - text: 'Podczas wdechu przepona rozluźnia się i unosi ku górze, zmniejszając objętość klatki piersiowej.'
        feedback: 'To opis wydechu, a nie wdechu! Przy wdechu przepona kurczy się i obniża.'
  - question: 'Które naczynie wyprowadza z serca krew ODTLENOWANĄ i prowadzi ją do płuc?'
    options:
      - text: 'tętnica płucna'
        correct: true
      - text: 'żyła płucna'
        feedback: 'Żyły płucne wracają z płuc do lewego przedsionka i niosą krew już bogatą w tlen.'
      - text: 'aorta'
        feedback: 'Aorta wyprowadza z lewej komory krew utlenowaną do obiegu dużego (ustrojowego).'
  - question: 'W którym odcinku układu krwionośnego zachodzi właściwa wymiana tlenu, glukozy i produktów przemiany materii między krwią a komórkami narządów?'
    options:
      - text: 'W naczyniach włosowatych, których cienka jednowarstwowa ściana umożliwia sprawną dyfuzję przez płyn tkankowy.'
        correct: true
      - text: 'W aorcie i głównych tętnicach, ponieważ krew płynie tam najszybciej.'
        feedback: 'Ściany aorty i tętnic są zbyt grube i wielowarstwowe, by mogła przez nie zachodzić wymiana substancji z tkankami.'
      - text: 'W jamach serca w przerwach między skurczami.'
        feedback: 'Serce pełni rolę pompy; nawet mięsień sercowy zaopatrywany jest w tlen przez własną sieć naczyń wieńcowych i ich naczynia włosowate.'
  - question: 'Które zestawienie prawidłowo łączy substancję z jej głównym nośnikiem w organizmie człowieka?'
    options:
      - text: 'tlen – hemoglobina w erytrocytach; hormony i mocznik – osocze; wchłonięte tłuszcze – najpierw limfa'
        correct: true
      - text: 'tlen – osocze; glukoza – erytrocyty; mocznik – wyłącznie limfa'
        feedback: 'Tlen słabo rozpuszcza się w wodzie (dlatego niemal cały wiąże się z hemoglobiną), a glukoza i mocznik płyną rozpuszczone w osoczu.'
      - text: 'dwutlenek węgla – w 98% hemoglobina; hormony – wyłącznie erytrocyty'
        feedback: 'Większość CO₂ (ok. 70%) płynie w osoczu jako jony wodorowęglanowe, a hormony również transportuje osocze.'
  - question: 'Jakie byłoby bezpośrednie następstwo długotrwałego zablokowania naczyń limfatycznych w kończynie?'
    options:
      - text: 'Nagromadzenie nadmiaru płynu tkankowego w przestrzeniach między komórkami, prowadzące do wyraźnego obrzęku kończyny.'
        correct: true
      - text: 'Natychmiastowe zatrzymanie skurczów serca z powodu braku tlenu w tętnicach.'
        feedback: 'Tlen płynie w erytrocytach w układzie krwionośnym, a nie w limfie. Głównym lokalnym skutkiem zastoju limfy jest obrzęk (obrzęk limfatyczny).'
      - text: 'Zanik pęcherzyków płucnych w czasie kilku minut.'
        feedback: 'Zablokowanie naczyń chłonnych w kończynie nie niszczy pęcherzyków płucnych.'
```

## Podsumowanie

- W dużym organizmie wielokomórkowym sama **dyfuzja** jest zbyt wolna na długich dystansach – dlatego transport zapewniają wspólnie **ruchy oddechowe**, **praca serca**, **przepływ krwi** i **przepływ limfy**.
- **Ruchy oddechowe** (praca przepony i mięśni międzyżebrowych) zmieniają objętość i ciśnienie w klatce piersiowej, wymieniając powietrze w pęcherzykach płucnych, gdzie zachodzi wymiana gazowa.
- **Serce** działa jak podwójna pompa napędzająca **obieg płucny** (natlenowanie krwi) i **obieg ustrojowy** (dostawa do wszystkich narządów); właściwa wymiana substancji z tkankami odbywa się w cienkościennych **naczyniach włosowatych**.
- **Erytrocyty** z hemoglobiną transportują głównie tlen ($\text{O}_2$), podczas gdy **osocze** przenosi większość dwutlenku węgla (jako jony $\text{HCO}_3^-$), substancje odżywcze (glukozę, aminokwasy), hormony oraz zbędne metabolity (np. mocznik).
- **Układ limfatyczny** zbiera nadmiar płynu tkankowego i zwraca go do krwiobiegu, transportuje wchłonięte w jelitach tłuszcze oraz patroluje organizm w **węzłach chłonnych**.
