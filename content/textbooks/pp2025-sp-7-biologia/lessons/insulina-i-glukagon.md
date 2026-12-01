---
title: "Insulina i glukagon pilnują cukru we krwi"
requirements: ["III.10.2", "III.3.5"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego stężenie glukozy we krwi musi utrzymywać się w wąskim, bezpiecznym zakresie,'
  - 'opiszesz antagonistyczne działanie insuliny i glukagonu w regulacji poziomu glukozy oraz rolę wątroby i glikogenu,'
  - 'odróżnisz przyczyny cukrzycy typu 1 i typu 2 oraz wyjaśnisz, na czym polega insulinooporność,'
  - 'uzasadnisz, jak konkretne zmiany stylu życia mogą zapobiegać cukrzycy typu 2 lub spowolnić jej rozwój.'
keywords: [glukoza, insulina, glukagon, glikogen, trzustka, wątroba, działanie antagonistyczne, sprzężenie zwrotne ujemne, cukrzyca typu 2, insulinooporność]
---

## Owsianka rano, bieg na WF-ie i stałe paliwo we krwi

Rano zjadasz solidne śniadanie – kanapkę albo owsiankę z bananem. Po pół godzinie cukier z jedzenia wchłania się z jelita cienkiego prosto do krwi. Potem przez cztery godziny siedzisz na lekcjach, nic nie jesz i jeszcze biegasz na WF-ie. Można by pomyśleć, że po śniadaniu Twoja krew powinna być słodka jak syrop, a przed obiadem zupełnie pusta.

A jednak u zdrowej osoby stężenie **glukozy** we krwi utrzymuje się przez całą dobę w zdumiewająco wąskim przedziale! W całej krwi dorosłego człowieka (około pięciu litrów!) krąży w spoczynku równowartość zaledwie **jednej płaskiej łyżeczki cukru**. Skąd organizm wie, ile cukru zostawić we krwi, a ile schować na później?

## Dlaczego stężenie glukozy musi być „w sam raz”?

**Glukoza** to cukier prosty i najważniejsze paliwo komórkowe – w mitochondriach z jej udziałem podczas oddychania komórkowego uwalnia się energia. Prawidłowe stężenie glukozy we krwi na czczo mieści się w granicach **$70\text{–}99\ \text{mg/dl}$** (miligramów na decylitr).

- **Gdy glukozy jest za mało (niski poziom cukru):** najbardziej wybrednym odbiorcą paliwa jest **mózg**, który zużywa mnóstwo glukozy i praktycznie nie ma własnych zapasów. Gdy jej stężenie spada zbyt mocno, pojawiają się osłabienie, drżenie rąk, zimny pot, trudności ze skupieniem, zawroty głowy, a w skrajnym przypadku nawet utrata przytomności.
- **Gdy glukozy jest stale za dużo (wysoki poziom cukru):** nadmiar glukozy nie pomaga komórkom – przeciwnie, z czasem uszkadza ściany drobnych **naczyń krwionośnych** (zwłaszcza w oczach, nerkach i stopach) oraz włókna nerwowe, utrudnia gojenie ran i obciąża nerki.

```numberline
title: 'Bezpieczny zakres glukozy na czczo'
task: 'Na osi zaznaczono stężenie glukozy we krwi na czczo w mg/dl (od 40 do 140). Wskaż punkt leżący w bezpiecznej normie (70–99 mg/dl), najlepiej blisko jej środka.'
min: 40
max: 140
subdivisions: 5
target: 85
tolerance: 14
```

## Dwa hormony jak gaz i hamulec – działanie antagonistyczne

Zobacz najpierw, jak krew krąży między jelitem, wątrobą, mięśniami i trzustką – i co się dzieje z glukozą po posiłku i w czasie wysiłku.

```scene
model: biologia/insulina-glukagon
title: Pętla insulina–glukagon
caption: 'Schemat bez skali: krew krąży w pętli jelito → wątroba → mięśnie → trzustka. Żółte romby to glukoza, fioletowe kropki – insulina, różowe – glukagon. Krzywa na wykresie jest modelem; z lekcji pochodzi pasmo normy na czczo 70–99 mg/dl. Przyciski „Posiłek”, „Głód” i „Trening” pokazują 4 godziny w kilkanaście sekund – ten sam przycisk zatrzymuje przebieg.'
height: 480
params: { zdarzenie: posilek, od: 0, do: 240 }
controls:
  - id: tryb
    label: Organizm
    type: choice
    value: zdrowa
    options: [{ value: zdrowa, label: zdrowa osoba }, { value: insulinoopornosc, label: insulinooporność }]
steps:
  - title: Krew krąży przez cztery stacje
    text: 'Krew płynie w pętli: z **jelita** najpierw do **wątroby**, potem do **mięśni** i **trzustki**. Żółte romby to glukoza we krwi. Trzustka cały czas „mierzy”, ile jej jest.'
    state: { tryb: zdrowa, zdarzenie: posilek, od: 0, do: 0 }
  - title: 1. Posiłek – glukoza rośnie
    text: 'Glukoza z trawienia wchłania się z jelita cienkiego do krwi. Romby gęstnieją, a krzywa na wykresie idzie w górę – ponad pasmo normy.'
    state: { zdarzenie: posilek, od: 0, do: 28 }
  - title: 2. Trzustka wysyła insulinę
    text: 'Trzustka wykrywa nadmiar glukozy i wypuszcza do krwi **insulinę** (fioletowe kropki). Glukagonu wydziela wtedy mniej.'
    state: { zdarzenie: posilek, od: 28, do: 50 }
  - title: 3. Insulina otwiera drzwi i buduje zapas
    text: 'Insulina otwiera komórkom mięśni „drzwi” dla glukozy i każe wątrobie i mięśniom łączyć jej nadmiar w **glikogen** – sześciokąty się zapełniają. Glukoza wraca do normy, a insuliny znowu ubywa.'
    state: { zdarzenie: posilek, od: 50, do: 150 }
  - title: 4. Wysiłek – glukoza spada
    text: 'Teraz trening na WF-ie. Pracujące mięśnie zużywają dużo paliwa, więc glukozy we krwi ubywa.'
    state: { zdarzenie: trening, od: 0, do: 32 }
  - title: 5. Trzustka wysyła glukagon
    text: 'Trzustka wyczuwa spadek glukozy, hamuje wydzielanie insuliny i wypuszcza **glukagon** (różowe kropki).'
    state: { zdarzenie: trening, od: 32, do: 50 }
  - title: 6. Wątroba otwiera magazyn
    text: 'Glukagon każe wątrobie rozłożyć **glikogen** na glukozę – sześciokąty w wątrobie znikają, a glukoza wraca do krwi. Każda zmiana wywołuje odpowiedź, która ją cofa: to **sprzężenie zwrotne ujemne**.'
    state: { zdarzenie: trening, od: 50, do: 130 }
  - title: Twoja kolej
    text: 'Kliknij „Głód”: przez 4 godziny nic nie jesz. Sprawdź, który hormon przeważa i co dzieje się z glikogenem w wątrobie. Potem porównaj z „Posiłkiem”.'
    state: { zdarzenie: glod, od: 0, do: 0 }
parts:
  - id: jelito
    name: Jelito cienkie
    text: 'Po posiłku glukoza z trawienia wchłania się tu do krwi. Krew z jelita płynie najpierw do wątroby.'
  - id: watroba
    name: Wątroba
    text: 'Magazyn glukozy. Pod wpływem **insuliny** łączy nadmiar glukozy w **glikogen** (sześciokąty się zapełniają), a pod wpływem **glukagonu** rozkłada glikogen i oddaje glukozę do krwi.'
  - id: miesnie
    name: Mięśnie
    text: 'Insulina jak klucz otwiera komórkom mięśni „drzwi” dla glukozy (dwie kreski u góry się rozsuwają). Część glukozy mięśnie odkładają jako glikogen. Pracujące mięśnie biorą glukozę także przy małej ilości insuliny.'
  - id: trzustka
    name: Trzustka
    text: 'Czujnik i regulator. Jej wyspy wykrywają stężenie glukozy we krwi i wydzielają **insulinę** (fioletowe komórki) albo **glukagon** (różowe).'
  - id: krew
    name: Krew
    text: 'Rozwozi glukozę (żółte romby) i hormony (fioletowe i różowe kropki) po całym ciele. Im więcej znaczków, tym większe stężenie.'
  - id: hormony
    name: Insulina i glukagon we krwi
    text: 'Paski pokazują, ile jest każdego hormonu, a biała kreska – poziom spoczynkowy. Gdy glukozy przybywa, rośnie insulina; gdy ubywa – glukagon. Odpowiedź zawsze działa przeciw zmianie: to **sprzężenie zwrotne ujemne**.'
  - id: wykres
    name: Wykres glukozy
    text: 'Stężenie glukozy we krwi przez 4 godziny. Pasmo to norma na czczo: 70–99 mg/dl. Po posiłku glukoza na chwilę ją przekracza, a potem wraca.'
```

Strażnikiem poziomu glukozy jest **trzustka**, która produkuje dwa hormony o **antagonistycznym (przeciwstawnym) działaniu**: **insulinę** i **glukagon**. Jeden obniża stężenie glukozy, drugi je podwyższa – razem działają w pętli **sprzężenia zwrotnego ujemnego**, utrzymując cukier w bezpiecznych granicach przez całą dobę.

Zamiast uczyć się na pamięć, prześledź dokładnie, co dzieje się w ciele między śniadaniem a obiadem!

```steps
title: Całodobowa warta insuliny i glukagonu
steps:
  - icon: 🍽️
    title: '1. Posiłek – glukoza rośnie'
    text: 'Po zjedzeniu posiłku bogatego w węglowodany trawienie uwalnia glukozę, która wchłania się z jelita cienkiego do krwi. Jej stężenie we krwi zaczyna rosnąć.'
  - icon: 🔑
    title: '2. Trzustka wysyła insulinę'
    text: 'Komórki trzustki wykrywają nadmiar glukozy i wypuszczają do krwi **insulinę** (jednocześnie wstrzymując wydzielanie glukagonu).'
  - icon: 🏦
    title: '3. Insulina otwiera drzwi i buduje zapas'
    text: 'Insulina jak klucz łączy się z receptorami na komórkach (np. mięśniowych i tłuszczowych) i otwiera im „drzwi” na glukozę. Daje też sygnał **wątrobie i mięśniom**, żeby połączyły nadmiar glukozy w zapasowy wielocukier – **glikogen**. Poziom glukozy we krwi wraca do normy.'
  - icon: 🏃
    title: '4. Głód lub wysiłek – glukoza spada'
    text: 'Mijają godziny od posiłku albo biegniesz na boisku. Komórki ciągle spalają paliwo, więc stężenie glukozy we krwi zaczyna spadać.'
  - icon: 📣
    title: '5. Trzustka wysyła glukagon'
    text: 'Trzustka wyczuwa spadek glukozy, hamuje wydzielanie insuliny i wypuszcza do krwi **glukagon**.'
  - icon: 📦
    title: '6. Wątroba otwiera magazyn glikogenu'
    text: 'Glukagon dociera z krwią do **wątroby** i daje sygnał do rozłożenia zmagazynowanego **glikogenu** z powrotem na pojedyncze cząsteczki glukozy, które wracają do krwi. Stężenie glukozy wraca do bezpiecznego poziomu!'
done: Rozumiem pętlę insulina–glukagon!
```

| Cecha | Insulina | Glukagon |
|---|---|---|
| **gruczoł wydzielający** | trzustka | trzustka |
| **kiedy jest wydzielana / wydzielany?** | gdy stężenie glukozy we krwi **rośnie** (np. po posiłku) | gdy stężenie glukozy we krwi **spada** (np. w czasie głodu lub wysiłku) |
| **wpływ na komórki i wątrobę** | ułatwia wnikanie glukozy do komórek; pobudza magazynowanie glukozy w wątrobie i mięśniach w postaci **glikogenu** | pobudza wątrobę do rozkładu **glikogenu** na glukozę i uwalniania jej do krwi |
| **skutek dla stężenia glukozy we krwi** | **obniża** stężenie glukozy do normy | **podwyższa** stężenie glukozy do normy |

```callout
kind: zapamietaj
title: 'Szybki sposób, żeby nigdy ich nie pomylić'
text: '**Insulina** brzmi jak angielskie słowo **IN** – wpuszcza glukozę DO wnętrza komórek i magazynów, więc jej ilość we krwi spada. **Glukagon** wkracza, gdy glukozy brakuje – uwalnia ją z wątroby z powrotem do krwi!'
```

## Gdy regulacja zawodzi – cukrzyca typu 2 i siła stylu życia

Chorobę, w której stężenie glukozy we krwi utrzymuje się stale za wysoko, nazywamy **cukrzycą**. Warto znać różnicę między jej dwoma najczęstszymi rodzajami:

- **Cukrzyca typu 1** – choroba autoimmunologiczna, która często ujawnia się już u dzieci i młodzieży. Układ odpornościowy omyłkowo niszczy w trzustce komórki wytwarzające insulinę. Trzustka przestaje produkować ten hormon, więc osoba chora musi dostarczać insulinę z zewnątrz (za pomocą wstrzykiwacza lub pompy insulinowej). Ten typ cukrzycy **nie** jest skutkiem jedzenia słodyczy ani braku ruchu!
- **Cukrzyca typu 2** – stanowi około $90\%$ wszystkich przypadków cukrzycy. Kiedyś występowała głównie u starszych dorosłych, ale dziś diagnozuje się ją coraz częściej także u młodszych osób. Tutaj na początku trzustka **produkuje insulinę** (często nawet w ogromnych ilościach!), ale komórki mięśni, wątroby i tkanki tłuszczowej przestają dobrze słuchać jej sygnału.

Prześledź, co się zmienia, gdy komórki słabo reagują na insulinę.

```scene
model: biologia/insulina-glukagon
title: Insulinooporność – zardzewiały zamek
caption: 'Ten sam schemat w trybie „insulinooporność”. Rdzawe kółka przy wątrobie i mięśniach to „zardzewiałe zamki”, a przerywana linia na wykresie – zdrowa osoba po tym samym zdarzeniu. Krzywe są modelem, a nie wynikami badań.'
height: 480
params: { zdarzenie: posilek, od: 0, do: 240, tryb: insulinoopornosc }
controls:
  - id: tryb
    label: Organizm
    type: choice
    value: insulinoopornosc
    options: [{ value: zdrowa, label: zdrowa osoba }, { value: insulinoopornosc, label: insulinooporność }]
steps:
  - title: Klucz pasuje, zamek się zacina
    text: 'Trzustka wytwarza insulinę, ale komórki mięśni i wątroby słabo na nią reagują – jak zardzewiały zamek, do którego pasuje klucz. To **insulinooporność**.'
    state: { tryb: insulinoopornosc, zdarzenie: posilek, od: 0, do: 0 }
  - title: Glukoza rośnie wyżej
    text: 'Po posiłku glukoza z jelita trafia do krwi tak samo, ale „drzwi” w mięśniach uchylają się tylko trochę. Żółta krzywa idzie wyżej niż u zdrowej osoby (linia przerywana).'
    state: { tryb: insulinoopornosc, zdarzenie: posilek, od: 0, do: 45 }
  - title: Trzustka pracuje ponad siły
    text: 'Trzustka wykrywa nadmiar glukozy i wydziela coraz więcej insuliny – fioletowy pasek jest prawie pełny. Po latach takiej pracy trzustka może się wyczerpać.'
    state: { tryb: insulinoopornosc, zdarzenie: posilek, od: 45, do: 90 }
  - title: Długi powrót do normy
    text: 'Glukoza wraca do pasma normy dużo później niż u zdrowej osoby. Jeśli taki stan trwa latami, rozwija się **cukrzyca typu 2**.'
    state: { tryb: insulinoopornosc, zdarzenie: posilek, od: 90, do: 240 }
  - title: Pracujące mięśnie pomagają
    text: 'Teraz trening. Pracujące mięśnie biorą glukozę z krwi nawet przy małej ilości insuliny – krzywa spada prawie tak samo jak u zdrowej osoby.'
    state: { tryb: insulinoopornosc, zdarzenie: trening, od: 0, do: 130 }
parts:
  - id: jelito
    name: Jelito cienkie
    text: 'Po posiłku glukoza z trawienia wchłania się tu do krwi. Krew z jelita płynie najpierw do wątroby.'
  - id: watroba
    name: Wątroba
    text: 'Magazyn glukozy. Pod wpływem **insuliny** łączy nadmiar glukozy w **glikogen** (sześciokąty się zapełniają), a pod wpływem **glukagonu** rozkłada glikogen i oddaje glukozę do krwi.'
  - id: miesnie
    name: Mięśnie
    text: 'Insulina jak klucz otwiera komórkom mięśni „drzwi” dla glukozy (dwie kreski u góry się rozsuwają). Część glukozy mięśnie odkładają jako glikogen. Pracujące mięśnie biorą glukozę także przy małej ilości insuliny.'
  - id: trzustka
    name: Trzustka
    text: 'Czujnik i regulator. Jej wyspy wykrywają stężenie glukozy we krwi i wydzielają **insulinę** (fioletowe komórki) albo **glukagon** (różowe).'
  - id: krew
    name: Krew
    text: 'Rozwozi glukozę (żółte romby) i hormony (fioletowe i różowe kropki) po całym ciele. Im więcej znaczków, tym większe stężenie.'
  - id: hormony
    name: Insulina i glukagon we krwi
    text: 'Paski pokazują, ile jest każdego hormonu, a biała kreska – poziom spoczynkowy. Gdy glukozy przybywa, rośnie insulina; gdy ubywa – glukagon. Odpowiedź zawsze działa przeciw zmianie: to **sprzężenie zwrotne ujemne**.'
  - id: wykres
    name: Wykres glukozy
    text: 'Stężenie glukozy we krwi przez 4 godziny. Pasmo to norma na czczo: 70–99 mg/dl. Po posiłku glukoza na chwilę ją przekracza, a potem wraca.'
```

To zjawisko nazywamy **insulinoopornością**. Wyobraź sobie klucz (insulinę), który pasuje do zamka w drzwiach komórki, ale zamek zardzewiał i coraz trudniej go przekręcić! Glukoza zostaje uwięziona we krwi, a trzustka pracuje ponad siły, produkując coraz więcej insuliny, aż po latach po prostu się wyczerpuje.

Najważniejsza wiadomość jest jednak bardzo optymistyczna: **na rozwój cukrzycy typu 2 mamy ogromny wpływ**, a odpowiednio wczesne zmiany codziennych nawyków potrafią jej zapobiec albo mocno ją spowolnić! Dlaczego konkretne nawyki naprawdę działają?

1. **Regularny ruch i aktywność fizyczna:** pracujące mięśnie spalają dużo glukozy i potrafią pobierać ją z krwi sprawniej nawet przy mniejszej ilości insuliny. Ruch dosłownie „oliwi zardzewiałe zamki” – zwiększa wrażliwość komórek na insulinę na wiele godzin po treningu!
2. **Mniej cukrów prostych i słodzonych napojów, więcej błonnika i warzyw:** słodki napój gazowany albo batonik powodują gwałtowny skok glukozy we krwi i paniczny wyrzut insuliny. Produkty pełnoziarniste (chleb razowy, kasze, płatki owsiane), rośliny strączkowe i warzywa zawierają **błonnik**, który spowalnia wchłanianie cukru – glukoza napływa spokojnym strumieniem, a trzustka nie jest przeciążana.
3. **Prawidłowa masa ciała:** nadmiar tkanki tłuszczowej (szczególnie w okolicy brzucha) wydziela substancje chemiczne, które dodatkowo nasilają insulinooporność. Utrzymywanie zdrowej masy ciała odciąża trzustkę i przywraca komórkom wrażliwość na insulinę.
4. **Wystarczająca ilość snu i odpoczynek:** przewlekłe niedosypianie i ciągły stres podnoszą poziom hormonów stresu, które utrudniają działanie insuliny i podwyższają stężenie glukozy we krwi.

```callout
kind: uwaga
title: 'Dwie choroby, różne leczenie'
text: 'W **cukrzycy typu 1** konieczne jest podawanie insuliny pod opieką lekarza – sama dieta jej nie zastąpi. Natomiast w stanie przedcukrzycowym i wczesnej **cukrzycy typu 2** codzienna aktywność fizyczna, mądre jedzenie i dobry sen są podstawą leczenia i potrafią zatrzymać rozwój choroby.'
```

## Ćwiczenia praktyczne

```order
task: 'Ułóż w kolejności zdarzenia zachodzące w organizmie zdrowej osoby tuż po zjedzeniu obfitego obiadu.'
items:
  - 'strawienie węglowodanów i wchłonięcie glukozy z jelita cienkiego do krwi'
  - 'wzrost stężenia glukozy we krwi wykryty przez komórki trzustki'
  - 'wydzielenie insuliny przez trzustkę do krwiobiegu'
  - 'wnikanie glukozy do komórek i przekształcanie jej nadmiaru w glikogen w wątrobie oraz mięśniach'
  - 'powrót stężenia glukozy we krwi do bezpiecznej normy'
```

```match
title: Połącz pojęcie z właściwym wyjaśnieniem
pairs:
  - { left: 'glukoza', right: 'cukier prosty będący głównym paliwem komórek, zwłaszcza mózgu' }
  - { left: 'glikogen', right: 'zapasowy wielocukier odkładany w wątrobie i mięśniach' }
  - { left: 'insulina', right: 'hormon trzustki obniżający stężenie glukozy we krwi' }
  - { left: 'glukagon', right: 'hormon trzustki pobudzający wątrobę do uwalniania glukozy z glikogenu' }
  - { left: 'insulinooporność', right: 'osłabiona reakcja komórek na insulinę, prowadząca do cukrzycy typu 2' }
```

```reveal
title: 'Zadanie 1 – wielogodzinna wędrówka w górach'
prompt: 'Klasa wyrusza rano na długą wycieczkę górską. Minęły już cztery godziny od śniadania, wszyscy intensywnie maszerują pod górę, a zapas jedzenia jest dopiero w schronisku. Wyjaśnij, który hormon trzustki teraz przeważa we krwi, na który narząd działa i co dzieje się z zapasami glikogenu.'
hint: 'Zastanów się, czy w czasie wysiłku bez posiłku poziom glukozy rośnie, czy spada.'
answer: 'Podczas długiego marszu mięśnie zużywają dużo paliwa, więc stężenie glukozy we krwi spada. Trzustka ogranicza wydzielanie insuliny i uwalnia do krwi **glukagon**. Glukagon dociera do **wątroby** i daje sygnał do rozkładu zmagazynowanego **glikogenu** na glukozę, która trafia do krwi – dzięki temu mózg i mięśnie nadal dostają energię.'
```

```reveal
title: 'Zadanie 2 – dwa różne śniadania'
prompt: 'Porównaj dwa śniadania: (A) słodka drożdżówka i szklanka słodzonego napoju oraz (B) kanapka z pieczywa pełnoziarnistego z pastą z ciecierzycy, pomidorem i wodą. Wyjaśnij, jak każde z nich wpływa na stężenie glukozy we krwi i pracę trzustki w ciągu następnych dwóch godzin.'
hint: 'Pomyśl o tempie wchłaniania cukrów prostych w porównaniu z węglowodanami złożonymi i błonnikiem.'
answer: 'Śniadanie (A) zawiera dużo **cukrów prostych** i mało błonnika – glukoza błyskawicznie wchłania się do krwi, wywołując gwałtowny skok jej stężenia i duży wyrzut **insuliny** przez trzustkę (a niedługo potem szybki spadek i powrót głodu). Śniadanie (B) dostarcza **węglowodanów złożonych i błonnika**, więc glukoza wchłania się powoli i równomiernie – trzustka pracuje spokojnie, bez gwałtownych wyrzutów insuliny, a energia wystarcza na dłużej.'
```

## Sprawdź się

```quiz
title: 'Insulina i glukagon – pięć pytań'
questions:
  - question: 'Co oznacza określenie, że insulina i glukagon działają antagonistycznie?'
    options:
      - text: 'Wywołują przeciwne skutki: insulina obniża poziom glukozy we krwi, a glukagon go podwyższa.'
        correct: true
      - text: 'Oba hormony podwyższają stężenie glukozy we krwi, wzajemnie wzmacniając swój efekt.'
        feedback: 'Wzajemne wzmacnianie to działanie zgodne, a nie antagonistyczne (przeciwstawne).'
      - text: 'Każdy z nich powstaje w innym narządzie – jeden w nerce, a drugi w tarczycy.'
        feedback: 'Oba hormony wytwarzane są w tym samym gruczole – w trzustce.'
  - question: 'Co dzieje się w wątrobie pod wpływem insuliny po obfitym posiłku?'
    options:
      - text: 'Nadmiar glukozy jest zamieniany w zapasowy glikogen i magazynowany.'
        correct: true
      - text: 'Glikogen jest rozkładany na glukozę i wypuszczany do krwi.'
        feedback: 'Taki sygnał daje glukagon podczas głodu lub wysiłku, a nie insulina po posiłku.'
      - text: 'Glukoza zostaje wydalona bezpośrednio do moczu.'
        feedback: 'Zdrowy organizm nie marnuje glukozy w moczu – chowa ją na zapas w postaci glikogenu.'
  - question: 'Dlaczego zbyt niskie stężenie glukozy we krwi jest szczególnie groźne dla mózgu?'
    options:
      - text: 'Mózg zużywa dużo glukozy jako paliwa i prawie nie ma własnych zapasów energii.'
        correct: true
      - text: 'Mózg nie ma naczyń krwionośnych, więc nie może korzystać z krwi.'
        feedback: 'Mózg jest niezwykle bogato ukrwiony – właśnie krwią otrzymuje tlen i glukozę.'
      - text: 'Przy niskim poziomie glukozy mózg zaczyna produkować insulinę.'
        feedback: 'Insulinę produkuje trzustka, nie mózg.'
  - question: 'Na czym polega insulinooporność w rozwoju cukrzycy typu 2?'
    options:
      - text: 'Komórki organizmu przestają prawidłowo reagować na insulinę, więc glukoza gorzej wnika do komórek i pozostaje we krwi.'
        correct: true
      - text: 'Układ odpornościowy od wczesnego dzieciństwa całkowicie niszczy komórki trzustki.'
        feedback: 'To opis cukrzycy typu 1 (autoimmunologicznej), a nie insulinooporności w cukrzycy typu 2.'
      - text: 'Wątroba przestaje wydzielać żółć podczas trawienia tłuszczów.'
        feedback: 'Insulinooporność dotyczy osłabionej reakcji komórek na insulinę i regulacji glukozy.'
  - question: 'Zaznacz wszystkie nawyki stylu życia, które pomagają zapobiegać cukrzycy typu 2 lub spowolnić jej rozwój.'
    multiple: true
    options:
      - { text: 'regularna aktywność fizyczna (zwiększa wrażliwość mięśni na insulinę)', correct: true }
      - { text: 'ograniczenie słodzonych napojów i cukrów prostych na rzecz warzyw i produktów pełnoziarnistych', correct: true }
      - { text: 'dbanie o prawidłową masę ciała i wystarczającą długość snu', correct: true }
      - { text: 'pomijanie śniadań i zastępowanie wody napojami energetycznymi z cukrem', feedback: 'Słodkie napoje powodują gwałtowne skoki glukozy i sprzyjają rozwojowi cukrzycy typu 2.' }
```

## Podsumowanie

- Stężenie **glukozy** we krwi musi utrzymywać się w wąskim, bezpiecznym zakresie (ok. $70\text{–}99\ \text{mg/dl}$ na czczo): jej niedobór odcina paliwo mózgowi, a trwały nadmiar uszkadza naczynia krwionośne i nerwy.
- **Insulina** i **glukagon** (wydzielane przez **trzustkę**) działają **antagonistycznie**: insulina obniża poziom glukozy (wpuszcza ją do komórek i pobudza odkładanie **glikogenu** w wątrobie i mięśniach), a glukagon podwyższa poziom glukozy (pobudza rozkład glikogenu w wątrobie).
- W **cukrzycy typu 1** trzustka nie wytwarza insuliny z powodu reakcji autoimmunologicznej; w **cukrzycy typu 2** komórki tracą wrażliwość na insulinę (**insulinooporność**).
- **Zmiana stylu życia** – regularny ruch, ograniczenie cukrów prostych, więcej błonnika i warzyw, prawidłowa masa ciała i dobry sen – skutecznie zmniejsza ryzyko cukrzycy typu 2 i może spowolnić jej rozwój.
