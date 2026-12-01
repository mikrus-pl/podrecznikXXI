---
title: "Układ nerwowy – sieć sterowania"
requirements: ["III.8.1"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym są bodziec, receptor, neuron i impuls nerwowy,'
  - 'odróżnisz ośrodkowy układ nerwowy (OUN) od obwodowego układu nerwowego i wskażesz ich elementy,'
  - 'porównasz działanie nerwów czuciowych i ruchowych,'
  - 'rozróżnisz pracę układu nerwowego zależną od woli (układ somatyczny) od pracy niezależnej od woli (układ autonomiczny).'
keywords: [układ nerwowy, bodziec, receptor, neuron, impuls nerwowy, synapsa, neuroprzekaźnik, ośrodkowy układ nerwowy, obwodowy układ nerwowy, nerwy czaszkowe, nerwy rdzeniowe, układ somatyczny, układ autonomiczny]
---

## Ułamek sekundy, który decyduje o wszystkim

Wyobraź sobie taką scenę: telefon wyślizguje się z ręki i zaczyna spadać ze stołu. Zanim zdążysz wypowiedzieć choć jedno słowo, oczy dostrzegają ruch, dłoń błyskawicznie się wyciąga i łapie aparat w powietrzu. W tej samej sekundzie serce przyspiesza na chwilę bicie, a mięśnie brzucha lekko się napinają.

Kto wydał mięśniom dłoni rozkaz „łap!” i skąd serce wiedziało, że wydarzyło się coś nagłego? Za całą tę błyskawiczną koordynację odpowiada **układ nerwowy** – najdoskonalsza sieć sterowania w ludzkim organizmie. Bez niej mięśnie nie wiedziałyby, kiedy się skurczyć, płuca – jak szybko oddychać, a zmysły nie potrafiłyby przekazać żadnej wiadomości o świecie.

## Od bodźca do reakcji – podstawowe pojęcia

Zanim poznamy budowę całego układu nerwowego, rozłóżmy na proste kroki cztery słowa, bez których nie da się zrozumieć jego pracy.

- **Bodziec** – każda zmiana w otoczeniu lub wewnątrz ciała, na którą organizm potrafi zareagować. Bodźcem jest błysk światła, dźwięk dzwonka, dotyk zimnej klamki, zapach świeżego chleba, a także spadek poziomu cukru we krwi.
- **Receptor** – wyspecjalizowana komórka lub narząd zmysłu działający jak „czujnik”. Każdy rodzaj receptorów jest wrażliwy na inny typ bodźca: w oku są receptory światła, w skórze – dotyku, ciepła, zimna i bólu, a w uchu – drgań powietrza.
- **Neuron (komórka nerwowa)** – podstawowa cegiełka tkanki nerwowej. Ma **ciało komórki** z jądrem, krótkie, rozgałęzione **dendryty** (odbierają sygnały) oraz jedną długą wypustkę – **akson** (wysyła sygnał dalej, czasem nawet na odległość metra, np. od pleców aż do stopy!).
- **Impuls nerwowy** – bardzo szybki sygnał elektryczny, który biegnie wzdłuż neuronu. W grubych włóknach nerwowych potrafi pędzić z prędkością nawet **120 m/s** – szybciej niż samochód wyścigowy na torze!

```callout
kind: definicja
title: 'Synapsa i neuroprzekaźnik – jak rozmawiają neurony?'
text: 'Neurony nie stykają się ze sobą bezpośrednio jak zespawane druty. Między zakończeniem aksonu jednego neuronu a kolejną komórką jest mikroskopijna szczelina zwana **synapsą**. Gdy impuls nerwowy dociera do końca aksonu, uwalniane są maleńkie porcje substancji chemicznej – **neuroprzekaźnika**. Cząsteczki neuroprzekaźnika przeskakują przez szczelinę synaptyczną i uruchamiają nowy impuls w następnej komórce.'
```

```scene
model: biologia/mozgowie
title: Spadający kubek – droga wiadomości
caption: 'Naciskaj „Dalej” w scenie albo idź krokami przewodnika. Bursztynowa kropka to impuls nerwowy, niebieski nerw jest czuciowy, fioletowy – ruchowy. Głowę powiększono, a ruch bardzo spowolniono – naprawdę całość trwa ułamek sekundy.'
height: 460
start: steps
params: { widok: cialo, pokaz: droga, etap: 0 }
controls:
  - { id: etap, label: Etap, type: slider, min: 0, max: 5, step: 1, value: 0 }
steps:
  - title: Bodziec i receptor
    text: 'Kubek spada. Odbite od niego światło (żółta przerywana linia) wpada do oka. **Receptory** w oku zamieniają ten bodziec w **impuls nerwowy**.'
    focus: oko
    state: { etap: 1 }
  - title: Nerw czuciowy
    text: 'Impuls biegnie **nerwem czuciowym** (niebieskim) z oka do mózgowia – do centrum.'
    focus: nerw-czuciowy
    state: { etap: 2 }
  - title: Analiza i decyzja
    text: 'W **ośrodkowym układzie nerwowym** sygnał zostaje rozpoznany („kubek spada!”) i powstaje plan ruchu.'
    focus: mozgowie
    state: { etap: 3 }
  - title: Rozkaz do mięśni
    text: 'Nowy impuls biegnie w dół **rdzeniem kręgowym**, a potem **nerwem ruchowym** (fioletowym) do mięśni ręki.'
    state: { etap: 4 }
  - title: Reakcja
    text: 'Mięśnie ręki kurczą się i dłoń chwyta kubek. Kliknij **„Od nowa”** w scenie i obejrzyj całą drogę jeszcze raz.'
    focus: miesnie-reki
    state: { etap: 5 }
parts:
  - id: oko
    name: Oko – receptory światła
    text: 'Receptory w oku odbierają światło (bodziec) i zamieniają je w impuls nerwowy.'
  - id: nerw-czuciowy
    name: Nerw czuciowy
    text: 'Przewodzi impulsy od receptorów **do** ośrodkowego układu nerwowego.'
  - id: mozgowie
    name: Mózgowie
    text: 'Część OUN w czaszce. Tu sygnał zostaje rozpoznany i powstaje decyzja oraz plan ruchu.'
  - id: rdzen-kregowy
    name: Rdzeń kręgowy
    text: 'Część OUN w kręgosłupie. Prowadzi rozkaz z mózgowia w dół, do nerwów ruchowych.'
  - id: nerw-ruchowy
    name: Nerw ruchowy
    text: 'Przewodzi polecenia **od** ośrodkowego układu nerwowego do mięśni i gruczołów.'
  - id: miesnie-reki
    name: Mięśnie ręki
    text: 'Wykonują polecenie: kurczą się we właściwej kolejności, a dłoń chwyta kubek.'
```

```steps
title: Jak płynie wiadomość przez układ nerwowy
steps:
  - icon: 1️⃣
    title: Bodziec i receptor
    text: 'Spadający kubek odbija światło, które dociera do receptorów w oku. Receptory zamieniają bodziec w **impuls nerwowy**.'
  - icon: 2️⃣
    title: Droga do centrum
    text: 'Impuls biegnie **nerwem czuciowym** z oka prosto do centrum dowodzenia – mózgowia.'
  - icon: 3️⃣
    title: Analiza i decyzja
    text: 'W **ośrodkowym układzie nerwowym** sygnał jest błyskawicznie rozpoznawany („kubek spada!”) i powstaje plan ruchu.'
  - icon: 4️⃣
    title: Rozkaz do mięśni
    text: 'Nowe impulsy mkną **nerwami ruchowymi** w dół przez rdzeń kręgowy do mięśni ręki i dłoni.'
  - icon: 5️⃣
    title: Reakcja
    text: 'Mięśnie kurczą się we właściwej kolejności i dłoń chwyta kubek. Całość trwa ułamek sekundy.'
done: Sieć sterowania działa bez przerwy – w dzień i w nocy!
```

## Budowa układu nerwowego: centrum i sieć kabli

Ze względu na budowę (podział anatomiczny) dzielimy układ nerwowy na dwie ściśle współpracujące części: **ośrodkowy układ nerwowy (OUN)** oraz **obwodowy układ nerwowy**.

```scene
model: biologia/mozgowie
title: Centrum dowodzenia i sieć kabli
caption: 'Schemat całego ciała od przodu. Kremowe – ośrodkowy układ nerwowy, szare linie – nerwy obwodowe. Głowę powiększono i narysowano tylko niektóre nerwy.'
height: 460
start: steps
params: { widok: cialo, pokaz: budowa }
controls:
  - id: pokaz
    label: Pokaż
    type: choice
    options: [{ value: budowa, label: budowa }, { value: kierunki, label: kierunek impulsów }]
steps:
  - title: Sieć w całym ciele
    text: 'Układ nerwowy sięga od czubka głowy po palce stóp. Ma **centrum** (kremowe) i **sieć kabli** (szare linie), które je łączą z całym ciałem.'
    state: { pokaz: budowa }
  - title: Mózgowie
    text: 'W czaszce leży **mózgowie** – pierwsza część ośrodkowego układu nerwowego.'
    focus: mozgowie
    state: { pokaz: budowa }
  - title: Rdzeń kręgowy
    text: 'Z mózgowia w dół, w kanale kręgosłupa, biegnie **rdzeń kręgowy**. Mózgowie i rdzeń to razem **OUN**.'
    focus: rdzen-kregowy
  - title: Nerwy czaszkowe
    text: '**12 par** nerwów odchodzi wprost od mózgowia – do oczu, uszu, języka i mięśni twarzy. Jeden z nich, **nerw błędny**, sięga aż do serca, płuc i brzucha.'
    focus: nerwy-czaszkowe
  - title: Nerwy rdzeniowe
    text: '**31 par** nerwów wychodzi po obu stronach rdzenia kręgowego – do skóry, mięśni i narządów tułowia, rąk i nóg. Nerwy czaszkowe i rdzeniowe to **obwodowy** układ nerwowy.'
    focus: nerwy-rdzeniowe
  - title: Do centrum – nerw czuciowy
    text: 'Włókna **czuciowe** (niebieskie) niosą meldunki od receptorów – z oka, ze skóry dłoni i stopy – **do OUN**. Patrz na groty strzałek.'
    focus: nerw-czuciowy
    state: { pokaz: kierunki }
  - title: Od centrum – nerw ruchowy
    text: 'Włókna **ruchowe** (fioletowe) niosą polecenia **od OUN** do mięśni ręki i nogi.'
    focus: nerw-ruchowy
    state: { pokaz: kierunki }
  - title: Nerw mieszany
    text: 'W ręce i w nodze oba rodzaje włókien biegną obok siebie, we wspólnej osłonce. Taki nerw – z ruchem w dwie strony – to **nerw mieszany**.'
    state: { pokaz: kierunki }
parts:
  - id: mozgowie
    name: Mózgowie
    text: 'Część ośrodkowego układu nerwowego chroniona przez czaszkę: mózg, móżdżek i pień mózgu.'
  - id: rdzen-kregowy
    name: Rdzeń kręgowy
    text: 'Część ośrodkowego układu nerwowego biegnąca w kanale kręgowym kręgosłupa.'
  - id: nerwy-czaszkowe
    name: Nerwy czaszkowe (12 par)
    text: 'Odchodzą od mózgowia i obsługują głównie narządy głowy. Nerw błędny sięga do serca, płuc i narządów brzucha.'
  - id: nerwy-rdzeniowe
    name: Nerwy rdzeniowe (31 par)
    text: 'Wychodzą po obu stronach rdzenia kręgowego i docierają do skóry, mięśni i narządów tułowia, rąk i nóg.'
  - id: nerw-czuciowy
    name: Włókna czuciowe
    text: 'Przewodzą impulsy z receptorów **do** OUN.'
  - id: nerw-ruchowy
    name: Włókna ruchowe
    text: 'Przewodzą polecenia **od** OUN do mięśni i gruczołów.'
```

1. **Ośrodkowy układ nerwowy (OUN)** to „centrum dowodzenia” całego ciała. Tworzą go dwa wielkie narządy:
   - **mózgowie** – mieści się bezpiecznie wewnątrz twardej **czaszki** (składa się z mózgu, móżdżku i pnia mózgu – poznamy je dokładnie w następnej lekcji),
   - **rdzeń kręgowy** – biegnie wzdłuż pleców w kanale kostnym **kręgosłupa**.

   To właśnie w OUN zbiegają się wszystkie meldunki z ciała, powstają myśli, emocje, wspomnienia i decyzje oraz startują rozkazy dla mięśni i narządów.

2. **Obwodowy układ nerwowy** to „sieć kabli”, która łączy OUN z każdym zakątkiem ciała – od czubka głowy po palce u stóp. Tworzą go **nerwy**, czyli pęczki setek lub tysięcy długich wypustek neuronów (aksonów) otoczonych wspólną osłonką, przypominające gruby przewód telefoniczny złożony z wielu cienkich żył. Wyróżniamy:
   - **nerwy czaszkowe (12 par)** – odchodzą bezpośrednio od mózgowia i obsługują głównie narządy głowy (oczy, uszy, język, mięśnie twarzy), a jeden z nich – nerw błędny – sięga aż do serca, płuc i narządów brzucha,
   - **nerwy rdzeniowe (31 par)** – wychodzą symetrycznie po obu stronach z rdzenia kręgowego i docierają do skóry, mięśni oraz narządów tułowia, rąk i nóg.

```callout
kind: zapamietaj
title: 'Ruch dwukierunkowy: nerwy czuciowe i ruchowe'
text: 'Informacja w nerwach płynie w dwie strony, ale różnymi „pasami ruchu”. **Nerwy (włókna) czuciowe** przesyłają meldunki z receptorów (np. skóry, oka, ucha) **DO ośrodkowego układu nerwowego**. **Nerwy (włókna) ruchowe** przewodzą polecenia **OD ośrodkowego układu nerwowego** do mięśni i gruczołów. Większość dużych nerwów rdzeniowych to nerwy mieszane – w jednej osłonce biegną razem włókna czuciowe i ruchowe.'
```

| część układu nerwowego | co ją buduje? | gdzie leży i co ją chroni? | główne zadanie |
|---|---|---|---|
| **ośrodkowy układ nerwowy (OUN)** | mózgowie i rdzeń kręgowy | w czaszce i kanale kręgowym kręgosłupa | odbieranie i analiza informacji, podejmowanie decyzji, wydawanie poleceń |
| **obwodowy układ nerwowy** | 12 par nerwów czaszkowych i 31 par nerwów rdzeniowych | rozgałęzia się w całym ciele poza czaszką i kręgosłupem | dwukierunkowe przesyłanie impulsów między receptorami, OUN a mięśniami i gruczołami |

## Dwa tryby pracy: na żądanie i na autopilocie

Gdy sięgasz po kubek z herbatą, decydujesz o tym świadomie – możesz wyciągnąć rękę, zatrzymać ją w połowie drogi albo odłożyć kubek. Spróbuj jednak siłą woli nakazać żołądkowi, żeby na pięć minut przestał trawić obiad, albo rozkazać sercu, żeby biło dokładnie 40 razy na minutę. To się nie uda!

Dlatego ze względu na **sposób działania** (podział czynnościowy) wyróżniamy w układzie nerwowym dwa działy:

- **Układ somatyczny** – kieruje czynnościami **zależnymi od naszej woli**. Steruje pracą mięśni szkieletowych (tych przyczepionych do kości) i odbiera świadome wrażenia zmysłowe. To dzięki niemu chodzisz, piszesz w zeszycie, mówisz, uśmiechasz się czy kopiesz piłkę.
- **Układ autonomiczny** – kieruje czynnościami **niezależnymi od naszej woli**. Pracuje cicho na autopilocie 24 godziny na dobę, nawet podczas głębokiego snu. Reguluje tempo bicia serca, szerokość naczyń krwionośnych, trawienie, wydzielanie potu czy wielkość źrenicy.

```scene
model: biologia/mozgowie
title: Autopilot – gaz i hamulec
caption: 'Narządy wewnętrzne i nerwy autonomiczne (różowe), schematycznie. Przełącz tryb i porównaj, co się zmienia. Tych zmian nie da się wywołać ani zatrzymać siłą woli.'
height: 460
start: steps
params: { widok: cialo, pokaz: autonomiczny, tryb: gaz }
controls:
  - id: tryb
    label: Tryb
    type: choice
    options: [{ value: gaz, label: gaz – mobilizacja }, { value: hamulec, label: hamulec – odpoczynek }]
steps:
  - title: Narządy na autopilocie
    text: 'Serce, płuca, żołądek i jelita mają własne nerwy (różowe). To **układ autonomiczny** – pracuje bez udziału woli, także we śnie.'
    focus: nerwy-autonomiczne
    state: { tryb: gaz }
  - title: Gaz – mobilizacja
    text: 'Zza rogu wyskakuje szczekający pies. **Serce bije szybciej**, oddech się pogłębia, **źrenice się rozszerzają**, a trawienie chwilowo zwalnia.'
    state: { tryb: gaz }
  - title: Hamulec – odpoczynek
    text: 'Zagrożenie minęło, odpoczywasz po obiedzie. **Serce zwalnia**, oddech się uspokaja, a układ pokarmowy pracuje pełną parą.'
    state: { tryb: hamulec }
  - title: Dwa różne nerwy
    text: 'Zauważ: „gaz” wychodzi z **rdzenia kręgowego**, a „hamulec” biegnie głównie **nerwem błędnym** z pnia mózgu. Przełączaj tryby i patrz na różowe linie.'
    focus: nerwy-autonomiczne
    state: { tryb: hamulec }
parts:
  - id: nerwy-autonomiczne
    name: Nerwy autonomiczne
    text: 'Prowadzą polecenia do narządów wewnętrznych. Działają niezależnie od naszej woli.'
  - id: serce
    name: Serce
    text: 'W trybie „gaz” bije szybciej, w trybie „hamulec” zwalnia.'
  - id: pluca
    name: Płuca
    text: 'Przy mobilizacji oddech się pogłębia, przy odpoczynku – uspokaja.'
  - id: narzady-trawienne
    name: Żołądek i jelita
    text: 'Przy mobilizacji trawienie chwilowo zwalnia, przy odpoczynku pracuje pełną parą.'
  - id: oko
    name: Źrenice
    text: 'Przy mobilizacji się rozszerzają – do oka wpada więcej światła.'
```

```callout
kind: ciekawostka
title: 'Gaz i hamulec w układzie autonomicznym'
text: 'Układ autonomiczny ma dwa uzupełniające się tryby działania. Gdy nagle wyskoczy zza rogu szczekający pies albo startujesz w biegu na 100 metrów, włącza się tryb **mobilizacji** („gaz”): serce bije szybciej, oddech się pogłębia, źrenice się rozszerzają, a trawienie chwilowo zwalnia. Gdy zagrożenie mija i odpoczywasz po obiedzie, stery przejmuje tryb **odpoczynku i regeneracji** („hamulec”): serce zwalnia, oddech się uspokaja, a układ pokarmowy pracuje pełną parą.'
```

| cecha | układ somatyczny | układ autonomiczny |
|---|---|---|
| **zależność od woli** | działa zależnie od naszej woli | działa niezależnie od naszej woli |
| **czym steruje?** | głównie mięśniami szkieletowymi | narządami wewnętrznymi (sercem, żołądkiem, jelitami, gruczołami, naczyniami krwionośnymi) |
| **przykłady działania** | sięganie po kubek, wiązanie butów, jazda na rowerze, mówienie | bicie serca, trawienie posiłku, pocenie się w upał, zwężanie źrenicy |

```callout
kind: uwaga
title: 'Dlaczego nie musimy pamiętać o biciu serca?'
text: 'Wyobraź sobie, że musisz świadomie wydawać rozkaz „skurcz!” sercu 70 razy w każdej minucie – nawet podczas lekcji matematyki i w środku nocy. Jedna chwila nieuwagi skończyłaby się katastrofą. Podział na układ somatyczny i autonomiczny to genialna oszczędność: świadomość zajmuje się nauką, ruchem i decyzjami, a autonomiczny autopilot niezawodnie pilnuje podstawowych funkcji życiowych.'
```

## Poćwicz i sprawdź w praktyce

```match
title: Połącz pojęcie z jego rolą w układzie nerwowym
pairs:
  - { left: 'receptor', right: 'odbiera bodziec i zamienia go w impuls nerwowy' }
  - { left: 'nerw czuciowy', right: 'przenosi sygnał z narządu zmysłu do OUN' }
  - { left: 'nerw ruchowy', right: 'przenosi polecenie z OUN do mięśnia lub gruczołu' }
  - { left: 'synapsa', right: 'miejsce przekazywania sygnału między neuronami za pomocą neuroprzekaźnika' }
  - { left: 'układ somatyczny', right: 'steruje świadomym ruchem, np. sięganiem po długopis' }
  - { left: 'układ autonomiczny', right: 'reguluje pracę narządów wewnętrznych niezależnie od woli' }
```

```reveal
title: 'Domowy minieksperyment – zmierz swój czas reakcji!'
prompt: 'Poproś drugą osobę, żeby trzymała pionowo linijkę (30 cm) za jej górny koniec. Ustaw kciuk i palec wskazujący dokładnie na wysokości zera na dole linijki, ale jej nie dotykaj. Gdy druga osoba bez ostrzeżenia puści linijkę, złap ją jak najszybciej i odczytaj centymetr, na którym zatrzymały się palce. Powtórz próbę 5 razy. Dlaczego linijka zawsze zdąży spaść przynajmniej o kilka centymetrów?'
hint: 'Pomyśl, jaką drogę musi pokonać impuls nerwowy od oka aż do mięśni palców i ile synaps mija po drodze.'
answer: 'Linijka zawsze spada o kilkanaście centymetrów (zwykle ok. 12–22 cm, co odpowiada czasowi reakcji ok. 0,16–0,21 s), ponieważ sygnał potrzebuje czasu na całą trasę: **oko (receptor) → nerw czuciowy → mózgowie (rozpoznanie ruchu i podjęcie decyzji) → rdzeń kręgowy → nerw ruchowy → mięśnie palców**. Samo przewodzenie impulsu i przełączenie go na synapsach trwa ułamek sekundy – to jednak wystarcza, by grawitacja zdążyła przesunąć linijkę.'
```

```reveal
title: 'Zadanie – rozpoznaj tryb pracy układu nerwowego'
prompt: 'Podczas przerwy dzwoni dzwonek na lekcję. Ola zamyka kanapkę w pudełku, szybkim krokiem idzie do klasy, jej serce bije trochę szybciej na schodach, a żołądek wciąż trawi zjedzony przed chwilą posiłek. Przyporządkuj każdą z czterech wymienionych czynności do układu somatycznego albo autonomicznego.'
hint: 'Zadaj sobie przy każdej czynności jedno pytanie: czy Ola może ją zatrzymać lub uruchomić swoją wolą?'
answer: '**Układ somatyczny (zależny od woli):** zamykanie pudełka z kanapką oraz chodzenie po schodach – pracują tu mięśnie szkieletowe sterowane świadomie. **Układ autonomiczny (niezależny od woli):** przyspieszenie bicia serca na schodach oraz trawienie kanapki w żołądku – narządy wewnętrzne same dostosowują tempo pracy.'
```

## Sprawdź się

```quiz
title: 'Układ nerwowy – pięć pytań'
questions:
  - question: 'Które narządy tworzą ośrodkowy układ nerwowy (OUN)?'
    options:
      - text: 'mózgowie i rdzeń kręgowy'
        correct: true
      - text: 'mózgowie i nerwy czaszkowe'
        feedback: 'Nerwy czaszkowe należą już do obwodowego układu nerwowego.'
      - text: 'rdzeń kręgowy i nerwy rdzeniowe'
        feedback: 'Nerwy rdzeniowe to część obwodowego układu nerwowego, a w OUN brakuje tu mózgowia.'
      - text: 'tylko mózg'
        feedback: 'OUN obejmuje całe mózgowie (mózg, móżdżek, pień mózgu) oraz rdzeń kręgowy.'
    explanation: 'Ośrodkowy układ nerwowy składa się z mózgowia (w czaszce) i rdzenia kręgowego (w kręgosłupie).'
  - question: 'Jaka jest różnica między nerwem czuciowym a nerwem ruchowym?'
    options:
      - text: 'Nerw czuciowy przewodzi impulsy od receptorów do OUN, a ruchowy – od OUN do mięśni lub gruczołów.'
        correct: true
      - text: 'Nerw czuciowy działa tylko podczas snu, a ruchowy tylko w dzień.'
        feedback: 'Oba rodzaje nerwów pracują bez przerwy – różnią się kierunkiem przesyłania informacji.'
      - text: 'Nerw czuciowy jest częścią OUN, a nerw ruchowy – częścią układu obwodowego.'
        feedback: 'Wszystkie nerwy (zarówno czuciowe, jak i ruchowe) należą do obwodowego układu nerwowego.'
    explanation: 'Nerwy czuciowe zbierają informacje ze świata i z wnętrza ciała do centrum (OUN), a nerwy ruchowe rozsyłają gotowe polecenia.'
  - question: 'W jaki sposób sygnał przechodzi z jednego neuronu na drugi w obrębie synapsy?'
    options:
      - text: 'Za pomocą substancji chemicznej – neuroprzekaźnika – uwalnianej do szczeliny synaptycznej.'
        correct: true
      - text: 'Przez bezpośrednie zrośnięcie się jąder obu neuronów.'
        feedback: 'Neurony nie zrastają się jądrami – oddziela je maleńka szczelina synaptyczna.'
      - text: 'Przez przepływ krwi między komórkami nerwowymi.'
        feedback: 'Krew dostarcza neuronom tlen i glukozę, ale nie przekazuje impulsów w synapsie.'
    explanation: 'Na końcu aksonu sygnał elektryczny uwalnia neuroprzekaźnik, który pokonuje szczelinę synaptyczną i pobudza kolejną komórkę.'
  - question: 'Która z wymienionych czynności jest sterowana przez układ autonomiczny?'
    options:
      - text: 'Przesuwanie pokarmu przez skurcze mięśni jelit.'
        correct: true
      - text: 'Pisanie odpowiedzi na kartkówce.'
        feedback: 'Pisanie to ruch mięśni szkieletowych zależny od woli – steruje nim układ somatyczny.'
      - text: 'Podniesienie ręki na lekcji.'
        feedback: 'Ruch ręki wykonujemy świadomie za pomocą układu somatycznego.'
      - text: 'Przewracanie kartki w książce.'
        feedback: 'To precyzyjny, świadomy ruch pod kontrolą układu somatycznego.'
    explanation: 'Układ autonomiczny kieruje pracą narządów wewnętrznych (np. jelit, serca, gruczołów) niezależnie od naszej woli.'
  - question: 'Zaznacz WSZYSTKIE zdania prawdziwe na temat obwodowego układu nerwowego.'
    multiple: true
    options:
      - { text: 'Tworzą go nerwy czaszkowe i nerwy rdzeniowe.', correct: true }
      - { text: 'Łączy ośrodkowy układ nerwowy ze wszystkimi narządami i mięśniami ciała.', correct: true }
      - { text: 'Przesyła sygnały wyłącznie w jedną stronę – z mózgu do mięśni.', feedback: 'Nerwy obwodowe działają w dwie strony: włókna czuciowe biegną do OUN, a ruchowe – od OUN.' }
      - { text: 'Jego nerwy zbudowane są z pęczków długich wypustek neuronów.', correct: true }
```

## Podsumowanie

- **Układ nerwowy** odbiera bodźce, analizuje informacje i błyskawicznie steruje pracą całego organizmu za pomocą **impulsów nerwowych**.
- Informacja między neuronami przekazywana jest w **synapsach** za pośrednictwem substancji chemicznych – **neuroprzekaźników**.
- Anatomicznie wyróżniamy **ośrodkowy układ nerwowy (OUN)** (mózgowie i rdzeń kręgowy) oraz **obwodowy układ nerwowy** (12 par nerwów czaszkowych i 31 par nerwów rdzeniowych).
- **Nerwy czuciowe** przewodzą impulsy z receptorów **do OUN**, a **nerwy ruchowe** – **od OUN** do mięśni i gruczołów.
- Czynnościowo wyróżniamy **układ somatyczny** (świadome ruchy mięśni szkieletowych, zależne od woli) oraz **układ autonomiczny** (praca narządów wewnętrznych, niezależna od woli).
