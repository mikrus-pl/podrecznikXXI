---
title: "Tkanka nerwowa – przewody sygnałów"
requirements: ["II.6.1"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego komórka nerwowa (neuron) ma tak niezwykły kształt z licznymi wypustkami,'
  - 'wskażesz i opiszesz zadania części neuronu: ciała komórki, dendrytów, aksonu, osłonki mielinowej i synapsy,'
  - 'prześledzisz jednokierunkową drogę impulsu nerwowego przez neuron i synapsę,'
  - 'wyjaśnisz, jaką rolę pełnią komórki glejowe wspierające neurony.'
keywords: [tkanka nerwowa, neuron, ciało komórki, dendryty, akson, neuryt, osłonka mielinowa, synapsa, impuls nerwowy, komórki glejowe]
---

## Szybciej niż myśl

Przypadkiem dotykasz palcem bardzo gorącego kubka z herbatą. Zanim w ogóle zdążysz uświadomić sobie, że kubek parzy, Twoja dłoń już cofnęła się o kilkanaście centymetrów! Informacja o wysokiej temperaturze pokonała drogę z opuszka palca do rdzenia kręgowego i z powrotem do mięśni ramienia w ułamku sekundy.

Jak organizm przesyła wiadomości na drugi koniec ciała w takim tempie? Krew potrzebowałaby na tę samą trasę kilku sekund – za długo, żeby uratować skórę przed oparzeniem. Do błyskawicznej komunikacji służy **tkanka nerwowa**, budująca mózg, rdzeń kręgowy i sieć nerwów oplatających całe ciało.

## Neuron – komórka stworzona do przesyłania sygnałów

Głównym budulcem tkanki nerwowej jest **komórka nerwowa**, czyli **neuron**. Na pierwszy rzut oka nie przypomina ani płaskiej komórki z policzka, ani okrągłej krwinki. Wygląda raczej jak drzewo z koroną gałęzi i niesamowicie długim pniem!

```scene
model: biologia/neuron-z-czastek
title: Neuron – drzewo z długim pniem
caption: 'Rysunek z cząstek światła – możesz go złapać i obrócić. Proporcje są umowne: prawdziwy akson bywa tysiące razy dłuższy od ciała komórki.'
height: 440
steps:
  - title: Jedna komórka
    text: 'To jeden **neuron**. Kulista część to **ciało komórki** z jądrem. Odchodzą od niego krótkie, rozgałęzione wypustki i jedna długa.'
    state: { ksztalt: neuron }
  - title: Dendryty odbierają
    text: 'Krótkie, rozgałęzione wypustki to **dendryty**. Odbierają sygnały i prowadzą je **do** ciała komórki – popatrz, w którą stronę biegną światełka.'
    state: { ksztalt: neuron-dendryty }
  - title: Akson przesyła dalej
    text: 'Długa wypustka to **akson**. Niesie sygnał **od** ciała komórki do następnej komórki. Zgrubienia to **osłonka mielinowa**, a rozgałęzienia na końcu to zakończenia aksonu.'
    state: { ksztalt: neuron-akson }
```

A tak prawdziwe neurony wyglądają pod mikroskopem:

```scene
model: biologia/mikroskop-tkanek
title: Neuron pod mikroskopem
caption: 'Rozmaz rdzenia kręgowego. Duże komórki to neurony, drobne ciemne kropki – jądra komórek glejowych. Wypustki neuronu biegną daleko poza pole widzenia.'
height: 470
params: { preparat: nerwowa, obiektyw: 10, barwnik: he }
controls:
  - id: obiektyw
    label: Obiektyw
    type: choice
    value: 10
    options: [{ value: 4, label: "4×" }, { value: 10, label: "10×" }, { value: 40, label: "40×" }]
  - id: barwnik
    label: Barwnik
    type: choice
    value: he
    options: [{ value: he, label: róż i fiolet }, { value: niebieski, label: błękit }]
  - { id: podpisy, label: Podpisy, type: toggle, value: true }
steps:
  - title: Gwiazdy wśród kropek
    text: 'Przy powiększeniu 100× widać kilka dużych, **gwiaździstych** komórek – to neurony. Wokół nich rozsiane są setki drobnych kropek.'
    state: { obiektyw: 10, barwnik: he }
  - title: Ciało komórki
    text: 'Przy 400×: środek neuronu to **ciało komórki**. Ciemne grudki w cytozolu to miejsca, w których powstają białka.'
    state: { obiektyw: 40 }
    focus: cialo-komorki
  - title: Jądro
    text: 'W ciele komórki leży duże, jasne **jądro** z ciemnym jąderkiem.'
    state: { obiektyw: 40 }
    focus: jadro-neuronu
  - title: Dendryty
    text: 'Od ciała odchodzi wiele krótkich, rozgałęzionych wypustek – **dendrytów**. Odbierają sygnały i prowadzą je do ciała komórki.'
    state: { obiektyw: 40 }
    focus: dendryty
  - title: Akson
    text: 'Jedna wypustka jest inna: cienka, równa i bardzo długa – to **akson**. Zaczyna się jaśniejszym stożkiem i biegnie daleko poza pole widzenia.'
    state: { obiektyw: 40 }
    focus: akson
  - title: Komórki glejowe
    text: 'Drobne ciemne kropki to jądra **komórek glejowych**. Kilka z nich przylega do samego neuronu.'
    state: { obiektyw: 40 }
    focus: glej
  - title: Czego tu nie widać?
    text: 'W tym preparacie nie widać osłonki mielinowej ani synaps – potrzebne są inne barwniki albo mikroskop elektronowy. Ich budowę opisują następne akapity.'
    state: { obiektyw: 10, barwnik: niebieski }
parts:
  - id: cialo-komorki
    name: Ciało komórki
    text: Środek neuronu z jądrem. Ciemne grudki w cytozolu to miejsca wytwarzania białek.
  - id: jadro-neuronu
    name: Jądro
    text: Duże, jasne jądro z wyraźnym, ciemnym jąderkiem.
  - id: dendryty
    name: Dendryt
    text: Krótka, rozgałęziona wypustka. Dendryty odbierają sygnały i prowadzą je do ciała komórki.
  - id: akson
    name: Akson
    text: Jedna długa, cienka i równa wypustka. Prowadzi impuls od ciała komórki – czasem na odległość ponad metra.
  - id: glej
    name: Komórki glejowe
    text: Drobne ciemne kropki to ich jądra. Komórki glejowe odżywiają, chronią i podpierają neurony.
```

Ten nietypowy kształt nie jest przypadkiem – został całkowicie podporządkowany przesyłaniu **impulsów nerwowych** (szybkich sygnałów elektrycznych) na duże odległości. Niektóre neurony w ciele człowieka mają długość ponad **1 metra** – ich początek leży w dolnej części kręgosłupa, a koniec dociera aż do palców stopy!

W każdym typowym neuronie wyróżniamy pięć kluczowych elementów:

- **Ciało komórki (perikarion)** – centralna część neuronu. Mieści się w niej **jądro komórkowe**, cytozol oraz większość organelli (w tym liczne mitochondria i rybosomy). To „centrum dowodzenia”, które zarządza komórką i produkuje białka potrzebne nawet na końcu metrowego przewodu.
- **Dendryty** – liczne, krótkie, drzewiasto rozgałęzione wypustki odchodzące od ciała komórki (ich nazwa pochodzi od greckiego słowa *dendron* – drzewo). Działają jak **anteny odbiorcze**: odbierają sygnały z innych neuronów lub narządów zmysłów i prowadzą je **w stronę ciała komórki**.
- **Akson (neuryt)** – zazwyczaj **jedna długa wypustka** (od ułamka milimetra aż po ponad metr!). Działa jak **kabel nadawczy**: prowadzi impuls nerwowy **od ciała komórki** ku kolejnemu neuronowi, mięśniowi albo gruczołowi.
- **Osłonka mielinowa** – tłuszczowo-białkowa osłona owinięta wokół wielu aksonów z regularnymi małymi przerwami (jak koraliki nanizane na nitkę). Działa dokładnie jak **izolacja na kablu elektrycznym**: chroni akson i sprawia, że impuls nerwowy „przeskakuje” od przerwy do przerwy, biegnąc wielokrotnie szybciej!
- **Zakończenia aksonu i synapsy** – na samym końcu akson rozgałęzia się i zbliża do następnej komórki (kolejnego neuronu, komórki mięśniowej lub gruczołu). Miejsce takiego połączenia to **synapsa**.

```callout
kind: definicja
title: Synapsa – przystanek z przeskokiem chemicznym
text: '**Synapsa** to miejsce połączenia zakończenia aksonu jednego neuronu z kolejną komórką (innym neuronem, komórką mięśniową lub gruczołem). Komórki nie stykają się tam bezpośrednio – dzieli je maleńka szczelina. Gdy impuls elektryczny dociera do końca aksonu, uwalniają się drobne cząsteczki chemiczne (neuroprzekaźniki), które przeskakują szczelinę i uruchamiają sygnał w następnej komórce.'
```

## Droga impulsu – zawsze w jednym kierunku

Dzięki budowie synapsy sygnał nerwowy nie cofa się jak echo w tunelu, lecz biegnie przez neuron jak po ulicy jednokierunkowej.

```steps
title: Jak biegnie jeden impuls nerwowy?
steps:
  - icon: 📡
    title: 1. Odbiór sygnału – dendryty
    text: 'Rozgałęzione **dendryty** odbierają bodziec (np. dotyk lub sygnał z sąsiedniego neuronu) i kierują go ku środkowi komórki.'
  - icon: 🧠
    title: 2. Decyzja w ciele komórki
    text: 'Sygnały zbiegają się w **ciele komórki** z jądrem. Jeśli pobudzenie jest wystarczająco silne, u nasady aksonu powstaje impuls nerwowy.'
  - icon: ⚡
    title: 3. Ekspresowy bieg – akson w osłonce mielinowej
    text: 'Impuls mknie wzdłuż **aksonu** od ciała komórki ku jego zakończeniom. **Osłonka mielinowa** izoluje akson i przyspiesza przesył.'
  - icon: 🌉
    title: 4. Przeskok przez synapsę
    text: 'Na końcu aksonu w **synapsie** sygnał elektryczny wywołuje uwolnienie związków chemicznych, które przechodzą przez szczelinę i pobudzają kolejną komórkę (np. komórkę mięśniową do skurczu!).'
done: Sygnał dotarł do celu!
```

```callout
kind: ciekawostka
title: Szybciej niż pociąg ekspresowy!
text: 'W aksonie bez osłonki mielinowej impuls biegnie dość wolno – około $1\text{–}2\ \text{m/s}$ (tempo spokojnego spaceru). Natomiast w grubym aksonie otoczonym **osłonką mielinową** impuls osiąga nawet **$100\text{–}120\ \text{m/s}$**, czyli ponad **$360\ \text{km/h}$** – szybciej niż pociąg dużych prędkości! U niemowląt osłonki mielinowe dopiero się tworzą, dlatego małe dzieci stopniowo uczą się płynnie chwytać zabawki i chodzić.'
```

## Komórki glejowe – niewidzialna ekipa wsparcia

Neurony są gwiazdami układu nerwowego, ale same nie przetrwałyby ani jednego dnia. Otacza je ogromna armia **komórek glejowych** (w mózgu jest ich co najmniej tyle samo co neuronów!).

Komórki glejowe **nie przewodzą impulsów nerwowych**, ale wykonują cztery kluczowe zadania:
1. **Odżywiają neurony** – pobierają glukozę i tlen z naczyń krwionośnych i przekazują je pracującym neuronom.
2. **Tworzą osłonkę mielinową** – owijają się ściśle wokół aksonów jak taśma izolacyjna wokół przewodu.
3. **Chronią i sprzątają** – niszczą drobnoustroje i usuwają resztki uszkodzonych komórek.
4. **Stanowią rusztowanie** – podpierają delikatną sieć wypustek nerwowych, utrzymując właściwy porządek w tkance.

```callout
kind: zapamietaj
title: Dwa składniki tkanki nerwowej
text: '**Tkanka nerwowa** składa się z **neuronów** (odbierają i przewodzą impulsy nerwowe) oraz **komórek glejowych** (odżywiają, chronią, podpierają neurony i wytwarzają osłonkę mielinową).'
```

## Elementy neuronu w jednym miejscu

| część neuronu | jak wygląda | główne zadanie | porównanie z życia |
|---|---|---|---|
| **ciało komórki** | centralna, rozszerzona część z jądrem | kieruje pracą komórki, wytwarza białka i odbiera sygnały z dendrytów | centrum dowodzenia |
| **dendryty** | liczne, krótkie, rozgałęzione wypustki | odbierają sygnały i prowadzą je **do** ciała komórki | anteny odbiorcze |
| **akson (neuryt)** | zazwyczaj jedna długa wypustka | przewodzi impuls nerwowy **od** ciała komórki | długi kabel sygnałowy |
| **osłonka mielinowa** | przerywana osłona tłuszczowo-białkowa na aksonie | izoluje akson i wielokrotnie przyspiesza impuls | izolacja na przewodzie |
| **synapsa** | miejsce styku (ze szczeliną) na zakończeniu aksonu | przekazuje sygnał chemicznie na kolejną komórkę w jednym kierunku | most / przekaźnik sygnału |

## Poćwicz drogę impulsu

```order
task: Ułóż elementy w kolejności, w jakiej przebiega przez nie impuls nerwowy.
items:
  - 'dendryty (odbiór sygnału)'
  - 'ciało komórki z jądrem'
  - 'akson otoczony osłonką mielinową'
  - 'zakończenia aksonu i szczelina synaptyczna'
  - 'kolejna komórka (np. inny neuron lub komórka mięśniowa)'
```

```match
title: Połącz element tkanki nerwowej z jego zadaniem
pairs:
  - { left: 'dendryty', right: 'odbierają sygnały i kierują je do ciała komórki' }
  - { left: 'akson (neuryt)', right: 'wyprowadza impuls od ciała komórki na duże odległości' }
  - { left: 'osłonka mielinowa', right: 'izoluje akson i przyspiesza przewodzenie impulsu' }
  - { left: 'synapsa', right: 'przekazuje informację między neuronem a kolejną komórką' }
  - { left: 'komórki glejowe', right: 'odżywiają, chronią i wspierają neurony' }
```

```reveal
title: Zagadka 1 – co się dzieje, gdy uszkodzona jest osłonka mielinowa?
prompt: 'W niektórych chorobach układu nerwowego (np. stwardnieniu rozsianym) uszkodzeniu ulega **osłonka mielinowa** otaczająca aksony. Jak wpływa to na szybkość przesyłania impulsów i precyzję ruchów?'
hint: 'Przypomnij sobie, co daje osłonka mielinowa aksonowi i jak szybko biegnie impuls bez niej.'
answer: 'Bez szczelnej osłonki mielinowej impuls nerwowy biegnie znacznie **wolniej** albo wręcz zanika po drodze. Sygnały z mózgu docierają do mięśni z opóźnieniem lub zakłóceniami, co powoduje osłabienie mięśni, drżenie, kłopoty z równowagą i koordynacją ruchów.'
```

```reveal
title: Zagadka 2 – dlaczego urazy rdzenia kręgowego są tak groźne?
prompt: 'Skaleczona skóra goi się w kilka dni, a złamana kość zrasta się w kilka tygodni. Dlaczego poważne uszkodzenie tkanki nerwowej (np. przerwanie rdzenia kręgowego przy skoku na główkę do płytkiej wody) często pozostawia trwałe skutki?'
hint: 'Porównaj zdolność do podziałów komórkowych nabłonka oraz dojrzałych neuronów.'
answer: 'Komórki nabłonka (np. naskórka) dzielą się niezwykle szybko i łatwo zastępują uszkodzone miejsca. Dojrzałe **neurony** są tak silnie wyspecjalizowane, że niemal **nie potrafią się dzielić**, a przerwane długie aksony w rdzeniu kręgowym bardzo trudno odbudować. Dlatego chronienie głowy (kask!) i kręgosłupa jest tak ważne.'
```

## Sprawdź się

```quiz
title: Pięć pytań o tkankę nerwową
questions:
  - question: '1. Które wypustki neuronu odbierają sygnały i prowadzą je DO ciała komórki?'
    options:
      - text: 'dendryty'
        correct: true
      - text: 'aksony (neuryty)'
        feedback: 'Akson prowadzi impuls w przeciwną stronę – OD ciała komórki.'
      - text: 'wstawki'
        feedback: 'Wstawki łączą komórki tkanki mięśniowej serca.'
  - question: '2. Jaką rolę pełni osłonka mielinowa na aksonie?'
    options:
      - text: 'Izoluje akson i znacznie przyspiesza przewodzenie impulsu nerwowego.'
        correct: true
      - text: 'Wytwarza czerwone krwinki i magazynuje tłuszcz zapasowy.'
        feedback: 'Krwinki powstają w szpiku kostnym, a zapas tłuszczu gromadzi tkanka tłuszczowa.'
      - text: 'Zatrzymuje impuls nerwowy, żeby nie dotarł do mięśnia.'
        feedback: 'Wręcz przeciwnie – dzięki mielinie impuls przeskakuje szybciej w stronę zakończeń aksonu!'
  - question: '3. Czym jest synapsa?'
    options:
      - text: 'Miejscem połączenia zakończenia aksonu z kolejną komórką, gdzie sygnał jest przekazywany za pomocą związków chemicznych.'
        correct: true
      - text: 'Jądrem komórkowym znajdującym się w ciele neuronu.'
        feedback: 'Jądro leży w ciele komórki (perikarionie), a synapsa znajduje się na styku dwóch komórek.'
      - text: 'Kanałem z naczyniami krwionośnymi w tkance kostnej.'
        feedback: 'Taki kanał leży w środku osteonu.'
  - question: '4. Która kolejność poprawnie pokazuje kierunek przepływu impulsu w neuronie?'
    options:
      - text: 'dendryty → ciało komórki → akson → synapsa'
        correct: true
      - text: 'akson → ciało komórki → dendryty → synapsa'
        feedback: 'Dendryty są częścią odbiorczą, a akson wyprowadza sygnał ku synapsie.'
      - text: 'synapsa → akson → ciało komórki → dendryty'
        feedback: 'Impuls w synapsie biegnie w jedną stronę – z zakończeń aksonu do kolejnej komórki.'
  - question: '5. Zaznacz wszystkie prawdziwe zdania o komórkach glejowych.'
    multiple: true
    options:
      - { text: 'Odżywiają i chronią neurony.', correct: true }
      - { text: 'Wytwarzają osłonki mielinowe wokół aksonów.', correct: true }
      - { text: 'Stanowią rusztowanie wspierające sieć neuronów.', correct: true }
      - { text: 'Przewodzą impulsy nerwowe szybciej niż aksony neuronów.', feedback: 'Komórki glejowe nie przewodzą impulsów nerwowych – to zadanie wyłącznie neuronów.' }
```

## Podsumowanie

- **Tkanka nerwowa** odbiera bodźce, przetwarza informacje i przewodzi **impulsy nerwowe**; tworzą ją **neurony** oraz **komórki glejowe**.
- **Neuron** składa się z **ciała komórki** (z jądrem), rozgałęzionych **dendrytów** (odbierają sygnały), długiego **aksonu (neurytu)** (wyprowadza impuls) i jego zakończeń tworzących **synapsy**.
- **Osłonka mielinowa** działa jak izolacja na przewodzie – chroni akson i wielokrotnie przyspiesza bieg impulsu nerwowego.
- **Synapsa** przekazuje sygnał (najczęściej chemicznie przez szczelinę) do kolejnego neuronu, mięśnia lub gruczołu zawsze w **jednym kierunku**: dendryty → ciało komórki → akson → synapsa.
- **Komórki glejowe** nie przewodzą impulsów, ale odżywiają, chronią i podpierają neurony oraz budują osłonki mielinowe.
