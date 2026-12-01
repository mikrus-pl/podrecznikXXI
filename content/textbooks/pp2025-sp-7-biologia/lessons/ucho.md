---
title: "Jak słyszymy? Ucho"
requirements: ["III.9.3", "III.9.4", "III.9.6"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, jak fale dźwiękowe z powietrza zamieniają się w impulsy nerwowe i świadomy dźwięk,'
  - 'rozpoznasz trzy części ucha (zewnętrzne, środkowe i wewnętrzne) oraz podasz funkcje ich głównych elementów,'
  - 'wyjaśnisz rolę błędnika (kanałów półkolistych) w utrzymywaniu równowagi,'
  - 'uzasadnisz, dlaczego hałas i głośne słuchawki mogą trwale uszkodzić słuch, oraz wskażesz zasady ochrony uszu.'
keywords: [ucho, ucho zewnętrzne, małżowina uszna, przewód słuchowy, ucho środkowe, błona bębenkowa, kosteczki słuchowe, młoteczek, kowadełko, strzemiączko, trąbka słuchowa, ucho wewnętrzne, ślimak, komórki rzęsate, nerw słuchowy, błędnik, kanały półkoliste, hałas]
---

## Drgania powietrza zamienione w muzykę

Na lekcjach fizyki w klasie VIII pojawi się zaskakująca prawda o dźwięku: gdy gra gitara albo dzwoni szkolny dzwonek, w przestrzeni nie lata żadna „muzyka”. Rozchodzą się wyłącznie **fale dźwiękowe** – niewidzialne drgania cząsteczek powietrza, które na zmianę się zagęszczają i rozrzedzają (im większa częstotliwość drgań, tym wyższy dźwięk; im większa amplituda, tym głośniejszy).

To, że zwykłe drgania powietrza stają się w naszej głowie ulubioną melodią, szeptem albo ostrzegawczym klaksonem, jest zasługą **ucha** oraz **płata skroniowego** kory mózgowej. Co więcej, ucho skrywa w swoim wnętrzu **dwa zmysły naraz**: nie tylko **słuch**, ale także **zmysł równowagi**!

## Trzy części ucha krok po kroku

```scene
model: biologia/ucho-przekroj
title: Droga dźwięku przez ucho
caption: 'Schemat przekroju ucha – proporcje umowne. Zielone łuki to fala dźwiękowa. Drgania pokazano w ogromnym zwolnieniu i powiększeniu; scena nie wydaje dźwięku.'
height: 480
start: steps
params: { tryb: sluch, ton: 17, glosnosc: 60, gra: false }
controls:
  - { id: gra, label: Puść dźwięk, type: toggle, value: false }
  - { id: glosnosc, label: Głośność, type: slider, min: 30, max: 115, step: 1, value: 60, unit: dB }
steps:
  - title: Trzy części ucha
    text: 'Ucho ma trzy części. **Zewnętrzne** i **środkowe** wypełnia powietrze, a **wewnętrzne** – płyn. Najważniejsze elementy kryją się głęboko w kości czaszki.'
    state: { gra: false, glosnosc: 60 }
  - title: Małżowina i przewód słuchowy
    text: '**Małżowina** zbiera dźwięk jak lejek, a **przewód słuchowy** prowadzi go w głąb głowy. Zielone łuki to zagęszczenia powietrza – fala dźwiękowa biegnie do błony bębenkowej.'
    state: { gra: true }
  - title: Błona bębenkowa
    text: 'Na końcu przewodu fala trafia na **błonę bębenkową** i wprawia ją w drgania – tak samo szybkie jak drgania fali. Błona to granica ucha zewnętrznego i środkowego.'
    focus: blona-bebenkowa
    state: { gra: true }
  - title: Młoteczek → kowadełko → strzemiączko
    text: 'Do błony przylega **młoteczek**, dalej są **kowadełko** i **strzemiączko**. Kosteczki działają jak dźwignie: przenoszą drgania i wzmacniają ich siłę. Strzemiączko wychyla się trochę mniej niż błona, ale pcha mocniej.'
    state: { gra: true }
  - title: Trąbka słuchowa
    text: 'Z ucha środkowego do gardła prowadzi **trąbka słuchowa**. Wyrównuje ciśnienie powietrza po obu stronach błony bębenkowej – dlatego ziewanie w samolocie „odtyka” uszy.'
    focus: trabka-sluchowa
    state: { gra: false }
  - title: Ślimak i komórki rzęsate
    text: 'Strzemiączko wprawia w ruch **płyn w ślimaku**. Płyn ugina rzęski **komórek rzęsatych** (zielony odcinek), a one wytwarzają impulsy nerwowe.'
    focus: slimak
    state: { gra: true }
  - title: Nerw słuchowy
    text: 'Impulsy (bursztynowe kropki) biegną **nerwem słuchowym** do **płata skroniowego** mózgu. Dopiero tam słyszysz dźwięk.'
    focus: nerw-sluchowy
    state: { gra: true }
parts:
  - id: malzowina
    name: Małżowina uszna
    text: 'Sprężysta chrząstka pokryta skórą. Zbiera fale dźwiękowe i pomaga ustalić, skąd dobiega dźwięk.'
  - id: przewod-sluchowy
    name: Przewód słuchowy zewnętrzny
    text: 'Tunel długości ok. 2,5–3 cm. Prowadzi falę do błony bębenkowej. Woskowina chroni go przed kurzem i drobnoustrojami.'
  - id: fala
    name: Fala dźwiękowa
    text: 'Zagęszczenia i rozrzedzenia powietrza. Im większa częstotliwość, tym wyższy dźwięk; im większa amplituda, tym głośniejszy.'
  - id: blona-bebenkowa
    name: Błona bębenkowa
    text: 'Cienka, elastyczna błona. Drga pod wpływem fali dźwiękowej. Oddziela ucho zewnętrzne od środkowego.'
  - id: mloteczek
    name: Młoteczek
    text: 'Pierwsza kosteczka słuchowa – przylega do błony bębenkowej.'
  - id: kowadelko
    name: Kowadełko
    text: 'Druga kosteczka – przekazuje drgania z młoteczka na strzemiączko.'
  - id: strzemiaczko
    name: Strzemiączko
    text: 'Najmniejsza kość człowieka (ok. 3 mm). Przekazuje drgania do ucha wewnętrznego.'
  - id: jama-bebenkowa
    name: Ucho środkowe
    text: 'Mała jama wypełniona powietrzem. Mieści kosteczki słuchowe.'
  - id: trabka-sluchowa
    name: Trąbka słuchowa
    text: 'Łączy ucho środkowe z gardłem i wyrównuje ciśnienie powietrza po obu stronach błony bębenkowej.'
  - id: slimak
    name: Ślimak
    text: 'Spiralny kanał wypełniony płynem. Wzdłuż niego leżą komórki rzęsate – receptory słuchu.'
  - id: przedsionek
    name: Przedsionek
    text: 'Część błędnika w uchu wewnętrznym – razem z kanałami półkolistymi odbiera położenie i ruchy głowy.'
  - id: kanaly-polkoliste
    name: Kanały półkoliste
    text: 'Trzy kanały z płynem w trzech prostopadłych płaszczyznach – narząd równowagi.'
  - id: nerw-sluchowy
    name: Nerw słuchowy
    text: 'Nerw przedsionkowo-ślimakowy. Prowadzi impulsy ze ślimaka (i z błędnika) do mózgu.'
  - id: slimak-rozwiniety
    name: Ślimak „rozwinięty”
    text: 'Ślimak narysowany tak, jakby go rozwinąć. Zielone pole pokazuje, gdzie dźwięk najmocniej porusza płyn.'
  - id: komorki-rzesate
    name: Komórki rzęsate
    text: 'Receptory słuchu. Ugięcie ich rzęsek wywołuje impulsy nerwowe. U człowieka nie odrastają.'
```

To, co widać z boku głowy, to zaledwie mały przedsionek całego narządu. Najważniejsze i najbardziej skomplikowane mechanizmy ucha kryją się głęboko wewnątrz twardej kości czaszki. Dzielimy je na **ucho zewnętrzne**, **ucho środkowe** oraz **ucho wewnętrzne**.

| część ucha | główne elementy | czym jest wypełniona? | główne zadanie |
|---|---|---|---|
| **ucho zewnętrzne** | małżowina uszna, przewód słuchowy zewnętrzny | powietrze | zbieranie fal dźwiękowych i kierowanie ich do błony bębenkowej |
| **ucho środkowe** | błona bębenkowa, kosteczki słuchowe (młoteczek, kowadełko, strzemiączko), trąbka słuchowa | powietrze | zamiana fali na drgania mechaniczne, ich wzmocnienie oraz wyrównywanie ciśnienia |
| **ucho wewnętrzne** | ślimak (z komórkami rzęsatymi), błędnik (trzy kanały półkoliste i przedsionek) | płyn | zamiana drgań w impulsy nerwowe (słuch) oraz odbieranie położenia i ruchów głowy (równowaga) |

### 1. Ucho zewnętrzne – antena zbierająca dźwięk

- **Małżowina uszna** – zbudowana ze sprężystej chrząstki pokrytej skórą. Jej pofałdowany kształt działa jak lejek: wychwytuje fale dźwiękowe z otoczenia i pomaga mózgowi określić, z którego kierunku dobiega dźwięk (z przodu, z tyłu czy z boku).
- **Przewód słuchowy zewnętrzny** – tunel długości około 2,5–3 cm prowadzący falę w głąb głowy. Jego ściany wydzielają **woskowinę**, która zatrzymuje kurz, drobne owady i chroni skórę przewodu przed zakażeniami.

### 2. Ucho środkowe – wzmacniacz z trzech najmniejszych kości człowieka

Na końcu przewodu słuchowego rozpięta jest cienka, elastyczna **błona bębenkowa** – granica między uchem zewnętrznym a środkowym. Fala dźwiękowa wprawia ją w drgania, dokładnie tak jak uderzenie pałeczką wprawia w drgania membranę bębna.

Z drugiej strony do błony bębenkowej przylega łańcuch trzech najmniejszych kości całego ludzkiego szkieletu – **kosteczek słuchowych**:
1. **młoteczek**,
2. **kowadełko**,
3. **strzemiączko** (najmniejsza kość człowieka – ma zaledwie ok. 3 mm długości!).

Kosteczki działają jak precyzyjny system dźwigni: przenoszą drgania z błony bębenkowej na ucho wewnętrzne i **wzmacniają** ich siłę, aby potrafiły poruszyć gęstszy od powietrza płyn w uchu wewnętrznym.

W uchu środkowym uchodzi także wąski kanalik – **trąbka słuchowa (trąbka Eustachiusza)**, która łączy ucho środkowe z gardłem. Jej zadaniem jest **wyrównywanie ciśnienia powietrza** po obu stronach błony bębenkowej.

```callout
kind: ciekawostka
title: 'Dlaczego w samolocie albo w górach pomaga ziewanie?'
text: 'Gdy samolot wznosi się lub podchodzi do lądowania, ciśnienie powietrza w kabinie zmienia się szybciej niż powietrze uwięzione za błoną bębenkową w uchu środkowym. Różnica ciśnień wygina błonę i czujemy nieprzyjemne „zatkanie” uszu. Ziewanie, przełykanie śliny albo żucie gumy na chwilę otwiera **trąbkę słuchową** w gardle – ciśnienie natychmiast się wyrównuje i słuch wraca do normy!'
```

### 3. Ucho wewnętrzne – ślimak zamienia drgania w impulsy

```scene
model: biologia/ucho-przekroj
title: Wysokie tony przy podstawie, niskie przy szczycie
caption: 'Suwak zmienia wysokość dźwięku od 20 Hz do 20 000 Hz. Miejsce pobudzenia w ślimaku wyliczono ze wzoru opisującego ślimak człowieka. Drgania są zwolnione i powiększone; scena nie wydaje dźwięku.'
height: 480
start: steps
params: { tryb: sluch, ton: 17, glosnosc: 60, gra: true }
controls:
  - { id: ton, label: Wysokość dźwięku, type: slider, min: 0, max: 30, step: 1, value: 17 }
  - { id: gra, label: Puść dźwięk, type: toggle, value: true }
steps:
  - title: Ślimak rozwinięty
    text: 'Na dole ślimak jest „rozwinięty” – jakby ktoś rozprostował zwinięty wąż. Z lewej **podstawa** (przy strzemiączku), z prawej **szczyt**. Ton 1000 Hz pobudza odcinek trochę za połową drogi.'
    state: { ton: 17, gra: true }
  - title: Wysoki dźwięk – przy podstawie
    text: 'Wysoki ton (10 000 Hz, jak pisk) pobudza komórki rzęsate **blisko podstawy** ślimaka. Dalej fala nie dociera.'
    state: { ton: 27, gra: true }
    focus: slimak-rozwiniety
  - title: Niski dźwięk – przy szczycie
    text: 'Niski ton (100 Hz, jak bęben) biegnie daleko i pobudza odcinek **przy szczycie** ślimaka.'
    state: { ton: 7, gra: true }
    focus: slimak-rozwiniety
  - title: Komórki rzęsate
    text: 'W pobudzonym miejscu płyn ugina **rzęski** komórek rzęsatych. Komórki wysyłają wtedy impulsy (bursztynowe kropki) do nerwu słuchowego.'
    state: { ton: 17, gra: true }
    focus: komorki-rzesate
  - title: Mózg rozpoznaje wysokość
    text: 'Mózg wie, **które** komórki wysłały impulsy, i po tym rozpoznaje wysokość dźwięku. Ton 4000 Hz pobudza miejsce bliżej podstawy niż ton 1000 Hz.'
    state: { ton: 23, gra: true }
  - title: Twoja kolej
    text: 'Przesuwaj suwak od najniższego tonu (20 Hz) do najwyższego (20 000 Hz). Jak wędruje pobudzony odcinek? Gdzie będzie ton 250 Hz?'
    state: { ton: 17, gra: true }
parts:
  - id: slimak-rozwiniety
    name: Ślimak „rozwinięty”
    text: 'Błona w ślimaku od podstawy do szczytu. Przy podstawie jest wąska i sztywna – drga przy wysokich tonach; przy szczycie szeroka – drga przy niskich.'
  - id: komorki-rzesate
    name: Komórki rzęsate
    text: 'Receptory słuchu w pobudzonym miejscu. Ugięcie rzęsek wywołuje impulsy nerwowe.'
  - id: slimak
    name: Ślimak
    text: 'Spiralny kanał z płynem. Zielony odcinek to miejsce, które drga najmocniej.'
  - id: strzemiaczko
    name: Strzemiączko
    text: 'Pcha płyn w ślimaku przy jego podstawie – stąd fala biegnie w stronę szczytu.'
  - id: nerw-sluchowy
    name: Nerw słuchowy
    text: 'Zanosi impulsy do płata skroniowego mózgu.'
  - id: fala
    name: Fala dźwiękowa
    text: 'Im wyższy dźwięk, tym gęściej ułożone zagęszczenia powietrza.'
```

Strzemiączko przekazuje drgania do **ślimaka** – spiralnie zwiniętego kanału w kości czaszki, wypełnionego płynem. Wzdłuż całego ślimaka ułożone są tysiące niezwykle delikatnych receptorów słuchu – **komórek rzęsatych** (mających mikroskopijne włoski przypominające gęstą trawę pod wodą).

Gdy drgania strzemiączka wprawiają płyn w falowanie, poruszający się płyn ugina rzęski w odpowiednim miejscu ślimaka (dźwięki wysokie uginają rzęski bliżej wejścia ślimaka, a niskie – głębiej przy jego szczycie!). Ugięcie rzęsek natychmiast uruchamia **impulsy nerwowe**, które pędzą **nerwem słuchowym** (przedsionkowo-ślimakowym) do **płata skroniowego** kory mózgowej. Tam mózg rozpoznaje barwę, wysokość, głośność i znaczenie dźwięku.

```steps
title: Droga dźwięku – od głośnika do płata skroniowego
steps:
  - icon: 1️⃣
    title: 'Małżowina i przewód słuchowy'
    text: 'Małżowina zbiera falę dźwiękową z powietrza i kieruje ją przewodem słuchowym w głąb ucha.'
  - icon: 2️⃣
    title: 'Błona bębenkowa'
    text: 'Fala uderza w błonę bębenkową i wprawia ją w drgania o tej samej częstotliwości.'
  - icon: 3️⃣
    title: 'Młoteczek → kowadełko → strzemiączko'
    text: 'Trzy kosteczki słuchowe przenoszą i wzmacniają drgania.'
  - icon: 4️⃣
    title: 'Ślimak i komórki rzęsate'
    text: 'Drgania wprawiają w ruch płyn w ślimaku; płyn ugina delikatne **komórki rzęsate**, które wytwarzają impulsy nerwowe.'
  - icon: 5️⃣
    title: 'Nerw słuchowy i płat skroniowy'
    text: 'Impulsy biegną nerwem słuchowym do **płata skroniowego** mózgu, gdzie powstaje świadome wrażenie dźwięku.'
done: 'W ułamku sekundy drgania powietrza stają się słowem lub melodią!'
```

## Ukryty skarb ucha wewnętrznego: narząd równowagi

```scene
model: biologia/ucho-przekroj
title: Płyn w kanale półkolistym
caption: 'Na dole widzisz z góry głowę i jeden kanał półkolisty. Włącz „Kręć głową” albo przesuwaj suwak czasu. Czas jest skrócony, a model uproszczony.'
height: 480
start: steps
params: { tryb: rownowaga, czas: 0, kreci: false }
controls:
  - { id: kreci, label: Kręć głową, type: toggle, value: false }
  - { id: czas, label: Czas, type: slider, min: 0, max: 14, step: 0.1, value: 0, unit: s }
steps:
  - title: Trzy kanały półkoliste
    text: 'W uchu wewnętrznym, tuż nad ślimakiem, leżą **trzy kanały półkoliste** – w trzech prostopadłych płaszczyznach. Wypełnia je płyn.'
    state: { czas: 0 }
    focus: kanaly-polkoliste
  - title: Jeden kanał z góry
    text: 'Na dole widzisz z góry kanał, który czuje obrót głowy w prawo i w lewo. W jego zgrubieniu siedzą komórki z **rzęskami** (zielona kreska).'
    state: { czas: 0 }
    focus: kanal
  - title: Głowa rusza
    text: 'Kręcisz głową w prawo. Kanał obraca się razem z głową, ale **płyn** (jasne kropki) z bezwładności zostaje w tyle. Opływa rzęski i je wygina – mózg dostaje sygnał: obrót!'
    state: { czas: 2 }
  - title: Stały obrót
    text: 'Po chwili płyn kręci się tak samo szybko jak głowa – porównaj słupki. Rzęski się prostują, więc przy równym kręceniu obrót czuć coraz słabiej.'
    state: { czas: 7 }
  - title: Nagłe zatrzymanie
    text: 'Głowa staje, a płyn wciąż płynie z bezwładności i wygina rzęski w drugą stronę. Oczy mówią „stoisz”, a błędnik – „kręcisz się”. Tak powstają zawroty głowy po karuzeli.'
    state: { czas: 9 }
  - title: Spokój wraca
    text: 'Po kilku sekundach płyn też staje, rzęski się prostują i zawroty mijają. Impulsy z błędnika trafiają do **móżdżku**, który pilnuje równowagi.'
    state: { czas: 14 }
  - title: Twoja kolej
    text: 'Włącz „Kręć głową” i patrz na słupki. Kiedy płyn jest wolniejszy od głowy, a kiedy szybszy?'
    state: { czas: 0 }
parts:
  - id: kanaly-polkoliste
    name: Kanały półkoliste
    text: 'Trzy kanały z płynem w trzech prostopadłych płaszczyznach. Każdy czuje obrót w innym kierunku.'
  - id: przedsionek
    name: Przedsionek
    text: 'Część błędnika, z której wychodzą kanały półkoliste. Odbiera m.in. pochylenie głowy.'
  - id: kanal
    name: Kanał półkolisty (z góry)
    text: 'Obraca się razem z głową, bo jest w kości czaszki.'
  - id: plyn
    name: Płyn w kanale
    text: 'Z bezwładności nie nadąża za głową na starcie i płynie dalej po zatrzymaniu.'
  - id: rzeski
    name: Komórki z rzęskami
    text: 'Płyn wygina ich rzęski. Wtedy wysyłają impulsy – do móżdżku trafia informacja o obrocie.'
  - id: glowa
    name: Głowa z góry
    text: 'Nos pokazuje, w którą stronę patrzysz. Głowa obraca się w prawo.'
  - id: predkosc
    name: Prędkość obrotu
    text: 'Porównanie: jak szybko obraca się głowa, a jak szybko płyn w kanale.'
  - id: nerw-sluchowy
    name: Nerw przedsionkowo-ślimakowy
    text: 'Prowadzi impulsy z błędnika i ze ślimaka do mózgu.'
```

Tuż obok ślimaka w uchu wewnętrznym leży **błędnik** – a w nim **trzy kanały półkoliste** oraz przedsionek. To nasz wbudowany **narząd równowagi** (żyroskop i poziomica w jednym!).

Dlaczego kanały półkoliste są aż trzy? Ponieważ leżą w **trzech prostopadłych do siebie płaszczyznach** – zupełnie jak trzy krawędzie rogu pokoju (przód–tył, prawo–lewo, góra–dół). Kanały wypełnia płyn, a u ich podstawy siedzą wrażliwe komórki z rzęskami. Gdy obracasz głowę, pochylasz się, jedziesz windą albo hamujesz w autobusie, płyn wewnątrz kanałów z lekkim opóźnieniem przesuwa się i ugina rzęski. Impulsy pędzą do **móżdżku**, który natychmiast koryguje napięcie mięśni, żeby utrzymać równowagę!

```callout
kind: definicja
title: 'Dlaczego po karuzeli „kręci się w głowie”?'
text: 'Kiedy przez pół minuty wirujesz na karuzeli, płyn w kanałach półkolistych nabiera takiego samego ruchu obrotowego jak głowa. Gdy nagle zeskakujesz i stajesz nieruchomo, płyn w kanałach przez kilka kolejnych sekund **nadal krąży z bezwładności** i ugina komórki zmysłowe. Do mózgu trafia sprzeczna wiadomość: oczy mówią „stoisz w miejscu”, a błędnik krzyczy „wciąż się kręcisz!” – i właśnie wtedy czujesz zawrót głowy.'
```

## Hałas i słuchawki – jak chronić słuch na całe życie?

```scene
model: biologia/ucho-przekroj
title: Głośność a komórki rzęsate
caption: 'Suwak zmienia głośność tonu 1000 Hz. Rozmach drgań narysowano umownie; progi i przykłady dźwięków pochodzą z tej lekcji. Scena nie wydaje dźwięku.'
height: 480
start: steps
params: { tryb: sluch, ton: 17, glosnosc: 60, gra: true }
controls:
  - { id: glosnosc, label: Głośność, type: slider, min: 30, max: 115, step: 1, value: 60, unit: dB }
  - { id: gra, label: Puść dźwięk, type: toggle, value: true }
steps:
  - title: Szept – 30 dB
    text: 'Szept to ok. 30 dB. Błona bębenkowa ledwo drga, rzęski uginają się delikatnie, a do mózgu biegnie niewiele impulsów.'
    state: { glosnosc: 30, gra: true }
  - title: Rozmowa – 60 dB
    text: 'Spokojna rozmowa: ok. 55–60 dB. Drgania są wyraźniejsze, impulsów jest więcej – tak mózg rozpoznaje, że dźwięk jest głośniejszy.'
    state: { glosnosc: 60, gra: true }
  - title: Ruchliwa ulica – 85 dB
    text: 'Ruchliwa ulica albo głośna przerwa: ok. 80–85 dB. Przy takim hałasie warto robić przerwy w ciszy – jak w zasadzie 60/60.'
    state: { glosnosc: 85, gra: true }
  - title: Koncert, petarda – 110 dB
    text: 'Bardzo głośny dźwięk łamie rzęski komórek rzęsatych (różowe). U człowieka komórki rzęsate **nie odrastają** – taki ubytek słuchu jest trwały.'
    state: { glosnosc: 110, gra: true }
    focus: komorki-rzesate
  - title: Twoja kolej
    text: 'Przesuwaj suwak głośności. Od ilu decybeli scena radzi przerwy w ciszy, a od ilu ostrzega przed uszkodzeniem komórek rzęsatych?'
    state: { glosnosc: 60, gra: true }
parts:
  - id: komorki-rzesate
    name: Komórki rzęsate
    text: 'Receptory słuchu. Zbyt silne drgania łamią ich rzęski – takie komórki już nie odrastają.'
  - id: blona-bebenkowa
    name: Błona bębenkowa
    text: 'Im głośniejszy dźwięk, tym mocniej drga.'
  - id: fala
    name: Fala dźwiękowa
    text: 'Głośniejszy dźwięk to fala o większej amplitudzie – silniejsze zagęszczenia powietrza.'
  - id: slimak-rozwiniety
    name: Ślimak „rozwinięty”
    text: 'Przy głośniejszym dźwięku płyn w ślimaku faluje mocniej.'
  - id: nerw-sluchowy
    name: Nerw słuchowy
    text: 'Przy głośniejszym dźwięku biegnie nim więcej impulsów na sekundę.'
```

Głośność dźwięków mierzymy w **decybelach (dB)**. Warto znać orientacyjną skalę codziennych dźwięków:
- szept: ok. 30 dB,
- spokojna rozmowa: ok. 55–60 dB,
- ruchliwa ulica lub głośna przerwa na korytarzu: ok. 80–85 dB,
- bardzo głośne słuchawki douszne, koncert rockowy, petarda: **100–120 dB** (poziom groźny dla słuchu już po kilkunastu minutach lub nawet w ułamku sekundy!).

```callout
kind: uwaga
title: 'Komórki rzęsate u człowieka NIE odrastają!'
text: 'To najważniejszy fakt, o którym warto pamiętać, zakładając słuchawki: **komórki rzęsate w ślimaku człowieka nie potrafią się regenerować ani dzielić**. Jeśli zbyt głośny dźwięk połamie i zniszczy te mikroskopijne receptory, ubytek słuchu jest **trwały i nieodwracalny**. Dzwonienie lub piszczenie w uszach po głośnym koncercie albo po godzinie głośnej muzyki w słuchawkach to poważny sygnał ostrzegawczy, że komórki rzęsate zostały przeciążone!'
```

```callout
kind: wskazowka
title: 'Cztery proste zasady dbania o uszy'
text: |
  1. **Zasada 60/60 przy słuchawkach:** słuchaj muzyki maksymalnie na **60% skali głośności** i po **60 minutach** rób co najmniej kilkanaście minut przerwy w ciszy. Jeśli osoba obok wyraźnie słyszy muzykę z Twoich słuchawek – jest zdecydowanie za głośno!
  2. **Ochrona w hałasie:** na bardzo głośnym koncercie nie stój tuż przy głośnikach; w hałaśliwych miejscach używaj stoperów lub nauszników ochronnych.
  3. **Higiena bez patyczków w głąb ucha:** woskowina naturalnie przesuwa się na zewnątrz i chroni ucho. Wkładanie patyczka głęboko do przewodu słuchowego tylko ją ubija w korek i grozi przebiciem błony bębenkowej – myj jedynie samą małżowinę.
  4. **Lecz infekcje gardła i katar:** przez trąbkę słuchową drobnoustroje z gardła mogą łatwo przedostać się do ucha środkowego i wywołać bolesne zapalenie ucha.
```

## Poćwicz i sprawdź w praktyce

```order
task: Ułóż elementy ucha w kolejności, w jakiej przekazywany jest dźwięk od zewnątrz do mózgu.
items:
  - Małżowina uszna i przewód słuchowy zewnętrzny
  - Błona bębenkowa
  - Młoteczek
  - Kowadełko
  - Strzemiączko
  - Ślimak z płynem i komórkami rzęsatymi
  - Nerw słuchowy prowadzący do płata skroniowego
```

```match
title: Połącz element ucha z jego zadaniem
pairs:
  - { left: 'małżowina uszna', right: 'zbiera fale dźwiękowe i pomaga określić kierunek dźwięku' }
  - { left: 'młoteczek, kowadełko i strzemiączko', right: 'przenoszą i wzmacniają drgania z błony bębenkowej' }
  - { left: 'trąbka słuchowa', right: 'wyrównuje ciśnienie powietrza po obu stronach błony bębenkowej' }
  - { left: 'ślimak', right: 'zawiera płyn i komórki rzęsate zamieniające drgania w impulsy nerwowe' }
  - { left: 'kanały półkoliste', right: 'rejestrują obroty i ruchy głowy (zmysł równowagi)' }
  - { left: 'woskowina', right: 'wyłapuje kurz i chroni przewód słuchowy przed drobnoustrojami' }
```

```reveal
title: 'Zadanie 1 – dlaczego katar czasem „zatyka” uszy?'
prompt: 'Podczas silnego przeziębienia i obrzęku błony śluzowej gardła oraz nosa wiele osób ma wrażenie przytłumionego słuchu, jak pod wodą. Który element ucha środkowego odpowiada za ten objaw i w jaki sposób?'
hint: 'Przypomnij sobie połączenie między uchem środkowym a gardłem.'
answer: 'Odpowiada za to **trąbka słuchowa**, która łączy ucho środkowe z gardłem. Podczas przeziębienia obrzęk błony śluzowej może ją chwilowo zablokować. Wtedy ciśnienie powietrza w uchu środkowym nie wyrównuje się z ciśnieniem na zewnątrz, błona bębenkowa nie może swobodnie drgać i dźwięki wydają się przytłumione.'
```

```reveal
title: 'Zadanie 2 – dlaczego głośne słuchawki douszne są bardziej podstępne niż głośnik w pokoju?'
prompt: 'Tomek słucha codziennie muzyki w słuchawkach dousznych na maksymalnej głośności przez dwie godziny, żeby zagłuszyć hałas autobusu. Wyjaśnij biologicznie, dlaczego ten nawyk grozi trwałym pogorszeniem słuchu już w młodym wieku.'
hint: 'Pomyśl o natężeniu fali tuż przy błonie bębenkowej oraz o zdolności komórek rzęsatych do regeneracji.'
answer: 'Słuchawki douszne wysyłają bardzo silną falę dźwiękową bezpośrednio w głąb przewodu słuchowego – bez rozpraszania się po pokoju. Gwałtowne drgania płynu w ślimaku mechanicznie uszkadzają delikatne **komórki rzęsate**. Ponieważ komórki rzęsate u człowieka **nie odrastają**, każde takie przeciążenie trwale zmniejsza liczbę sprawnych receptorów słuchu.'
```

## Sprawdź się

```quiz
title: 'Ucho, słuch i równowaga – pięć pytań'
questions:
  - question: 'W jakiej kolejności kosteczki słuchowe przenoszą drgania od błony bębenkowej w stronę ślimaka?'
    options:
      - text: 'młoteczek → kowadełko → strzemiączko'
        correct: true
      - text: 'strzemiączko → młoteczek → kowadełko'
        feedback: 'Strzemiączko jest ostatnią kosteczką – przekazuje drgania bezpośrednio do ślimaka.'
      - text: 'kowadełko → młoteczek → strzemiączko'
        feedback: 'Do błony bębenkowej przylega młoteczek, który przekazuje drgania na kowadełko.'
    explanation: 'Prawidłowy ciąg kosteczek w uchu środkowym to: młoteczek → kowadełko → strzemiączko.'
  - question: 'W której części ucha drgania mechaniczne zamieniają się w impulsy nerwowe?'
    options:
      - text: 'w ślimaku ucha wewnętrznego (dzięki komórkom rzęsatym)'
        correct: true
      - text: 'na błonie bębenkowej w uchu środkowym'
        feedback: 'Błona bębenkowa jedynie drga mechanicznie – nie ma w niej receptorów zamieniających drgania na impulsy.'
      - text: 'w przewodzie słuchowym zewnętrznym'
        feedback: 'Przewód słuchowy tylko doprowadza falę powietrza do błony bębenkowej.'
      - text: 'w trąbce słuchowej'
        feedback: 'Trąbka słuchowa wyrównuje ciśnienie w uchu środkowym.'
    explanation: 'Właściwe receptory słuchu – komórki rzęsate – znajdują się w wypełnionym płynem ślimaku ucha wewnętrznego.'
  - question: 'Jaką funkcję pełnią kanały półkoliste w uchu wewnętrznym?'
    options:
      - text: 'Rejestrują ruchy i obroty głowy, uczestnicząc w utrzymywaniu równowagi.'
        correct: true
      - text: 'Wzmacniają bardzo ciche dźwięki.'
        feedback: 'Wzmacnianiem drgań zajmują się kosteczki słuchowe w uchu środkowym.'
      - text: 'Wyrównują ciśnienie powietrza przy lądowaniu samolotu.'
        feedback: 'Ciśnienie wyrównuje trąbka słuchowa.'
    explanation: 'Trzy prostopadłe kanały półkoliste w błędniku ucha wewnętrznego są częścią narządu równowagi.'
  - question: 'Który obszar mózgu odbiera i analizuje impulsy z nerwu słuchowego?'
    options:
      - text: 'płat skroniowy'
        correct: true
      - text: 'płat potyliczny'
        feedback: 'Płat potyliczny odpowiada za wzrok, a nie za słuch.'
      - text: 'rdzeń kręgowy'
        feedback: 'Nerw słuchowy to nerw czaszkowy prowadzący impulsy do mózgowia, a świadomy słuch powstaje w korze mózgowej.'
    explanation: 'Ośrodek słuchu znajduje się w płacie skroniowym kory mózgowej (po bokach głowy, nad uszami).'
  - question: 'Zaznacz WSZYSTKIE prawdziwe stwierdzenia o ochronie słuchu.'
    multiple: true
    options:
      - { text: 'Zniszczone przez hałas komórki rzęsate w ślimaku człowieka nie odrastają.', correct: true }
      - { text: 'Stosowanie zasady 60/60 (maks. 60% głośności, przerwa po 60 min) zmniejsza ryzyko uszkodzenia słuchu.', correct: true }
      - { text: 'Wkładanie patyczków higienicznych głęboko do przewodu słuchowego jest najlepszym sposobem mycia uszu.', feedback: 'Głębokie wkładanie patyczków ubija woskowinę i grozi uszkodzeniem błony bębenkowej.' }
      - { text: 'Piszczenie w uszach po głośnym koncercie jest sygnałem przeciążenia komórek słuchowych.', correct: true }
```

## Podsumowanie

- **Ucho zewnętrzne** (małżowina i przewód słuchowy) zbiera fale dźwiękowe i kieruje je do błony bębenkowej.
- **Ucho środkowe** zawiera **błonę bębenkową**, trzy wzmacniające drgania **kosteczki słuchowe (młoteczek, kowadełko, strzemiączko)** oraz **trąbkę słuchową**, która wyrównuje ciśnienie z gardłem.
- **Ucho wewnętrzne** mieści wypełniony płynem **ślimak** z **komórkami rzęsatymi**, które zamieniają drgania w impulsy nerwowe biegnące **nerwem słuchowym** do **płata skroniowego** mózgu.
- W uchu wewnętrznym leży też **błędnik (m.in. trzy kanały półkoliste)** – narząd **równowagi**, współpracujący z móżdżkiem.
- **Komórki rzęsate nie odrastają**, dlatego słuch należy chronić przed hałasem i zbyt głośnymi słuchawkami (zasada 60/60).
