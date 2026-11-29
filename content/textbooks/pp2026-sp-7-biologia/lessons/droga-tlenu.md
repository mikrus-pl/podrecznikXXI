---
title: "Droga tlenu i energia z pokarmu"
requirements: ["3.2"]
minutes: 45
status: szkic
goals:
  - 'połączysz pracę układu pokarmowego, oddechowego i krwionośnego w jeden spójny łańcuch dostaw do komórek,'
  - 'zapiszesz słownie przebieg oddychania komórkowego i wskażesz mitochondrium jako miejsce uwalniania energii,'
  - 'wyjaśnisz różnicę między wymianą gazową w płucach a oddychaniem komórkowym,'
  - 'wymienisz główne sposoby wykorzystania energii w organizmie człowieka i prześledzisz powrotną drogę dwutlenku węgla.'
keywords: [oddychanie komórkowe, mitochondrium, glukoza, tlen, dwutlenek węgla, energia, temperatura ciała, współpraca układów, krwinki czerwone, osocze]
---

## Trzy układy, jedna zagadka

W trzech poprzednich lekcjach osobno oglądaliśmy, jak kanapka zamienia się w glukozę, jak płuca wciągają tlen i jak serce pompuje krew przez 100 tysięcy kilometrów naczyń. Czas złożyć te trzy elementy w jedną opowieść!

Wyobraź sobie, że biegniesz na lekcji WF-u albo wchodzisz szybko po schodach na czwarte piętro. Po chwili serce wali jak młot, oddech robi się szybki i głęboki, a czoło staje się gorące i wilgotne od potu. Ale przecież nie biegną same płuca ani nie kurczy się żołądek – ciężko pracują **mięśnie w Twoich nogach**! Dlaczego więc płuca i serce natychmiast przyspieszają? Bo każda pracująca komórka mięśniowa błyskawicznie woła o dwie dostawy naraz: **glukozę** i **tlen**.

```scene
model: biologia/transport-we-krwi
title: Sieć dostaw – płuca, jelito, serce i mięśnie
caption: 'Schemat, nie mapa ciała. Serce widać od przodu, więc jego prawa połowa (PP, PK) jest po lewej stronie rysunku. Krew ubogą w tlen rysujemy umownie na niebiesko. Czerwone krążki to krwinki z tlenem, żółte romby – glukoza w osoczu, fioletowe kropki – dwutlenek węgla (we krwi płynie głównie w osoczu, stąd zapis HCO₃⁻). Zielona droga to limfa. Tętno, oddechy i przepływ to typowe wartości dla młodej, zdrowej osoby.'
height: 480
start: steps
params: { wysilek: 0, ladunek: wszystko, odtwarzaj: false }
controls:
  - { id: wysilek, label: Wysiłek fizyczny, type: slider, min: 0, max: 100, step: 5, value: 0, unit: '%' }
  - id: ladunek
    label: Ładunek
    type: choice
    value: wszystko
    options:
      - { value: wszystko, label: wszystkie }
      - { value: tlen, label: tlen }
      - { value: glukoza, label: glukoza }
      - { value: co2, label: CO₂ }
  - { id: odtwarzaj, label: Odtwarzaj przepływ, type: toggle, value: false }
steps:
  - title: Trzy układy na jednym rysunku
    text: 'U góry **płuca** (układ oddechowy), na dole **jelito cienkie** (układ pokarmowy), a pośrodku **serce i naczynia** (układ krwionośny), które wszystko rozwożą. **Mięśnie** czekają na dostawy.'
    state: { wysilek: 0, ladunek: wszystko, odtwarzaj: true }
  - title: Tlen z płuc
    text: 'W płucach krwinki czerwone ładują **tlen** i jaśnieją. Lewa połowa serca wysyła je aortą do mięśni.'
    focus: pluca
    state: { wysilek: 0, ladunek: tlen, odtwarzaj: true }
  - title: Glukoza z jelita
    text: 'W jelicie cienkim do krwi wchłania się **glukoza** (żółte romby). Płynie rozpuszczona w osoczu.'
    focus: jelito
    state: { wysilek: 0, ladunek: glukoza, odtwarzaj: true }
  - title: Mięśnie odbierają obie dostawy
    text: 'W naczyniach włosowatych mięśni krwinki oddają tlen (ciemnieją), a z osocza do komórek przechodzi glukoza. Co komórki z nimi robią – zobaczysz w dalszej części lekcji.'
    focus: miesnie
    state: { wysilek: 0, ladunek: wszystko, odtwarzaj: true }
  - title: Odpad wraca do płuc
    text: 'Komórki oddają do krwi **dwutlenek węgla** (fioletowe kropki). Krew niesie go żyłami do prawej połowy serca, a stamtąd do płuc – i CO₂ opuszcza ciało z wydechem.'
    state: { wysilek: 0, ladunek: co2, odtwarzaj: true }
  - title: Bieg po schodach
    text: 'Suwak wysiłku stoi na 100% – jak przy szybkim biegu po schodach. Mięśnie potrzebują więcej tlenu i glukozy, więc **serce bije szybciej** (do ok. 180 razy na minutę), a **oddech przyspiesza** (do ok. 45 oddechów na minutę). Krew wracająca z mięśni jest dużo ciemniejsza. Przesuń suwak do 0 i porównaj.'
    state: { wysilek: 100, ladunek: tlen, odtwarzaj: true }
parts:
  - id: pluca
    name: Płuca
    text: 'Tu krew zabiera tlen i oddaje dwutlenek węgla – przez ściany pęcherzyków płucnych.'
  - id: jelito
    name: Jelito cienkie
    text: 'Tu glukoza z trawienia wchłania się do krwi (a tłuszcze – do limfy).'
  - id: miesnie
    name: Mięśnie
    text: 'Odbiorcy dostaw: biorą tlen i glukozę, oddają dwutlenek węgla. Przy wysiłku – dużo więcej.'
  - id: prawa-polowa
    name: Prawa połowa serca
    text: 'Pompuje krew ubogą w tlen z ciała do płuc.'
  - id: lewa-polowa
    name: Lewa połowa serca
    text: 'Pompuje krew bogatą w tlen z płuc do całego ciała.'
  - id: odczyty
    name: Tętno, oddechy, przepływ
    text: 'Rosną razem z wysiłkiem: szybszy oddech dostarcza więcej tlenu, szybsze serce szybciej go rozwozi.'
```

## Logistyka to nie wszystko – co robi każdy z trzech układów?

Możesz pomyśleć o swoim organizmie jak o wielkiej sieci dostaw zaopatrującej dziesiątki bilionów maleńkich elektrowni (komórek). Każdy z trzech poznanych układów ma tu inne, lecz niezbędne zadanie:

- **Układ pokarmowy** przygotowuje paliwo – trawi złożone węglowodany na **glukozę** i wchłania ją przez kosmki jelita cienkiego do krwi.
- **Układ oddechowy** pobiera z powietrza **tlen** ($\text{O}_2$) w pęcherzykach płucnych i usuwa na zewnątrz zbędny **dwutlenek węgla** ($\text{CO}_2$).
- **Układ krwionośny** pełni rolę firmy kurierskiej – **osocze krwi** przewozi rozpuszczoną glukozę, a **krwinki czerwone** (dzięki hemoglobinie) transportują tlen aż do naczyń włosowatych w każdej tkance ciała.

```callout
kind: uwaga
title: Płuca to dopiero „dostawa” – nie prawdziwe oddychanie!
text: 'Na co dzień mówimy „oddycham”, mając na myśli wdech i wydech. W biologii wdech, wydech i wymiana gazowa w płucach to dopiero **logistyka** – załadunek tlenu i wywóz dwutlenku węgla. Prawdziwe **oddychanie**, czyli uwalnianie **energii** z pokarmu, zachodzi dopiero w środku każdej żywej **komórki**!'
```

## Oddychanie komórkowe – co dzieje się w mitochondriach?

Kiedy glukoza i tlen opuszczą naczynia włosowate i przenikną przez **błonę komórkową** do wnętrza komórki, trafiają do specjalnych organelli znanych Ci już z pierwszego rozdziału – do **mitochondriów**.

```scene
model: biologia/oddychanie-komorkowe
title: Oddychanie komórkowe w mitochondrium
caption: 'Schemat komórki mięśniowej przy naczyniu włosowatym (bez zachowania skali). Śledzimy jedną cząsteczkę glukozy: żółty romb to glukoza, czerwone kropki – tlen, fioletowe – dwutlenek węgla, błękitne – woda, zielone błyskawice – porcje energii. Na jedną cząsteczkę glukozy przypada po 6 cząsteczek tlenu, dwutlenku węgla i wody; liczba porcji energii jest umowna.'
height: 470
start: steps
params: { czas: 0, wysilek: spoczynek }
controls:
  - { id: czas, label: Chwila, type: slider, min: 0, max: 6, step: 0.1, value: 0, unit: s }
  - id: wysilek
    label: Wysiłek
    type: choice
    value: spoczynek
    options:
      - { value: spoczynek, label: spoczynek }
      - { value: bieg, label: bieg }
steps:
  - title: Dostawa pod same drzwi
    text: 'Naczynie włosowate przywozi pod komórkę mięśniową dwie dostawy: **glukozę** rozpuszczoną w osoczu i **tlen** w krwinkach czerwonych.'
    focus: naczynie-wlosowate
    state: { czas: 0, wysilek: spoczynek }
  - title: Przez błonę do środka
    text: 'Glukoza i tlen przechodzą przez **błonę komórkową** i wędrują do **mitochondrium**. Krwinki, które oddały tlen, ciemnieją.'
    focus: blona
    state: { czas: 1.2, wysilek: spoczynek }
  - title: Rozkład krok po kroku
    text: 'W mitochondrium enzymy rozkładają glukozę **po kawałku**, z udziałem tlenu. Glukozy i tlenu ubywa, przybywa dwutlenku węgla i wody.'
    focus: mitochondrium
    state: { czas: 3, wysilek: spoczynek }
  - title: Energia małymi porcjami
    text: 'Przy każdym kroku uwalnia się mała porcja **energii** (zielona błyskawica). Część napędza skurcz włókienek – to **ruch**, część zamienia się w **ciepło**. W ognisku cała energia uwolniłaby się naraz, w płomieniu.'
    focus: energia
    state: { czas: 3.6, wysilek: spoczynek }
  - title: Co zostaje?
    text: '**Dwutlenek węgla** wraca przez błonę do krwi i popłynie do płuc. **Woda** zostaje w komórce. Pod komórką widać cały proces w jednym zdaniu.'
    focus: rownanie
    state: { czas: 5.2, wysilek: spoczynek }
  - title: Teraz bieg!
    text: 'Przełącz na **bieg** i naciśnij **▶ Rozłóż glukozę**. Rundy idą szybciej, krew oddaje więcej tlenu, włókienka kurczą się mocniej i powstaje więcej ciepła – dlatego podczas biegu robi się gorąco.'
    state: { czas: 0, wysilek: bieg }
parts:
  - id: naczynie-wlosowate
    name: Naczynie włosowate
    text: 'Krew płynie od lewej do prawej. Przywozi glukozę (w osoczu) i tlen (w krwinkach), odbiera dwutlenek węgla.'
  - id: blona
    name: Błona komórkowa
    text: 'Przez nią glukoza i tlen wchodzą do komórki, a dwutlenek węgla wychodzi do krwi.'
  - id: mitochondrium
    name: Mitochondrium
    text: 'Tu zachodzi oddychanie komórkowe. Wewnętrzna błona tworzy fałdy, na których pracują enzymy. Komórki mięśni mają bardzo dużo mitochondriów.'
  - id: energia
    name: Energia
    text: 'Główny cel oddychania komórkowego. Uwalnia się porcjami, które komórka od razu wykorzystuje.'
  - id: ruch
    name: Włókienka kurczliwe – ruch
    text: 'Dzięki energii kurczą się i komórka mięśniowa się skraca.'
  - id: cieplo
    name: Ciepło
    text: 'Część energii zamienia się w ciepło – dzięki temu ciało utrzymuje temperaturę ok. 36,6 °C.'
  - id: jadro
    name: Jądro komórkowe
    text: 'Steruje pracą komórki. Energii nie uwalnia – to zadanie mitochondriów.'
  - id: rownanie
    name: Zapis słowny
    text: 'glukoza + tlen → dwutlenek węgla + woda + energia. Świeci ta część zapisu, która właśnie się dzieje.'
```

To właśnie w **mitochondriach** zachodzi **oddychanie komórkowe**. Jego przebieg można zapisać prostym schematem:

$$
\text{glukoza} + \text{tlen} \longrightarrow \text{dwutlenek węgla} + \text{woda} + \text{energia}
$$

Przypomina to spalanie drewna w ognisku – w obu przypadkach związek bogaty w węgiel łączy się z tlenem, powstają dwutlenek węgla i woda oraz uwalnia się energia. Jest jednak jedna gigantyczna różnica! Ognisko uwalnia całą energię naraz w postaci płomienia i żaru – żywa komórka natychmiast by w takim ogniu zginęła. W mitochondriach dzięki dziesiątkom **enzymów** glukoza rozkładana jest powoli, w bezpiecznej temperaturze $36{,}6\ ^\circ\text{C}$, a **energia** uwalnia się małymi, poręcznymi porcjami, które komórka potrafi natychmiast wykorzystać.

```callout
kind: definicja
title: Oddychanie komórkowe
text: 'Proces biologicznego utleniania związków pokarmowych (przede wszystkim **glukozy**) przy udziale **tlenu**, zachodzący w **mitochondriach** wszystkich żywych komórek. Jego celem jest **uwolnienie energii** potrzebnej do życia; produktami ubocznymi są **dwutlenek węgla** i **woda**.'
```

Zobacz zestawienie wszystkiego, co wchodzi do komórki i co z niej wychodzi:

| Substancja lub wynik | Rola w procesie | Skąd pochodzi albo dokąd trafia? |
|---|---|---|
| **Glukoza** | substrat (paliwo) | powstaje z trawienia węglowodanów w układzie pokarmowym; dociera osoczem krwi |
| **Tlen** ($\text{O}_2$) | substrat (utleniacz) | wnika do krwi w pęcherzykach płucnych; dociera w krwinkach czerwonych |
| **Dwutlenek węgla** ($\text{CO}_2$) | zbędny produkt | wraca z komórek krwią do pęcherzyków płucnych i opuszcza ciało z wydechem |
| **Woda** ($\text{H}_2\text{O}$) | produkt | wykorzystywana przez komórki lub usuwana przez nerki, skórę i płuca |
| **Energia** | główny cel procesu | napędza wszystkie czynności życiowe komórki i utrzymuje ciepło ciała |

Nie wszystkie komórki mają tyle samo mitochondriów. Najwięcej – nawet po kilka tysięcy w jednej komórce! – zawierają komórki o największym zapotrzebowaniu na energię: **komórki mięśnia sercowego**, **mięśni szkieletowych**, **mózgu** oraz **wątroby**.

## Na co organizm zużywa uwolnioną energię?

Nawet gdy leżysz zupełnie nieruchomo w łóżku i śpisz, Twoje mitochondria pracują bez przerwy. Energia z oddychania komórkowego zasila w ciele człowieka pięć wielkich dziedzin życia:

```steps
title: Pięć sposobów wykorzystania energii w organizmie
steps:
  - icon: 🏃
    title: 1. Ruch i skurcze wszystkich mięśni
    text: 'Energia napędza nie tylko bieganie, pisanie czy mruganie powiekami, ale także nieustanną pracę mięśni działających bez Twojej woli: bicie **serca**, ruchy **przepony** oraz ruchy perystaltyczne żołądka i jelit.'
  - icon: 🌡️
    title: 2. Utrzymanie stałej temperatury ciała (ok. 36,6 °C)
    text: 'Człowiek jest organizmem stałocieplnym – enzymy w naszych komórkach działają sprawnie w wąskim zakresie temperatury. Część energii uwalnianej w oddychaniu komórkowym zamienia się w **ciepło**. Gdy zimą marzniesz, mięśnie zaczynają mimowolnie drżeć, żeby spalić więcej glukozy i wytworzyć dodatkową porcję ciepła!'
  - icon: 🧠
    title: 3. Praca mózgu i układu nerwowego
    text: 'Myślenie, rozwiązywanie zadań, zapamiętywanie, odbieranie obrazów i dźwięków oraz sterowanie wszystkimi narządami pochłania ogromne ilości energii. Mózg stanowi zaledwie około $2\%$ masy ciała, a w spoczynku zużywa aż około **$20\%$ całej energii** organizmu!'
  - icon: 🌱
    title: 4. Wzrost, budowa i naprawa tkanek
    text: 'Tworzenie nowych białek, podziały komórek, wzrost kości i mięśni w wieku szkolnym oraz gojenie się skaleczeń wymagają stałych dostaw energii – inaczej ciało nie potrafiłoby łączyć aminokwasów w nowe struktury.'
  - icon: 🔄
    title: 5. Transport i utrzymanie porządku w komórkach
    text: 'Komórki nieustannie pompują różne substancje przez błony komórkowe, produkują hormony, śluz i soki trawienne oraz utrzymują wewnętrzną równowagę organizmu (**homeostazę**).'
done: Wiem, na co idzie energia!
```

```callout
kind: ciekawostka
title: Dlaczego podczas szybkiego biegu robi się gorąco?
text: 'Kiedy mięśnie nóg pracują na pełnych obrotach, ich mitochondria rozkładają wielokrotnie więcej glukozy niż w spoczynku. Tylko część uwolnionej energii napędza sam skurcz mięśni – spora reszta zamienia się w **ciepło**. Żeby organizm się nie przegrzał, skóra rozszerza naczynia krwionośne (dlatego policzki robią się czerwone) i wydziela pot, który parując, odbiera nadmiar ciepła.'
```

```callout
kind: zapamietaj
title: Wymiana gazowa czy oddychanie komórkowe?
text: '**Wymiana gazowa** zachodzi w pęcherzykach płucnych (między powietrzem a krwią) oraz w tkankach (między krwią a komórkami) – to wyłącznie przekazywanie $\text{O}_2$ i $\text{CO}_2$. **Oddychanie komórkowe** zachodzi wewnątrz **mitochondriów** komórek i polega na chemicznym rozkładzie glukozy z udziałem tlenu, dzięki czemu uwalnia się **energia**.'
```

## Pełna pętla: od wdechu aż po powrót dwutlenku węgla

```flashcards
title: Cztery pytania-pułapki na utrwalenie
cards:
  - { front: 'Czy podczas snu organizm prowadzi oddychanie komórkowe?', back: 'Tak – bez przerwy! Nawet podczas snu mitochondria uwalniają energię potrzebną do bicia serca, pracy przepony, aktywności mózgu, regeneracji tkanek i utrzymania temperatury 36,6 °C.' }
  - { front: 'Co niesie glukozę, a co niesie tlen we krwi?', back: '**Glukoza** płynie rozpuszczona w płynnej części krwi – **osoczu**. **Tlen** jest przenoszony przede wszystkim przez białko hemoglobinę w **krwinkach czerwonych**.' }
  - { front: 'Dlaczego komórka mięśnia sercowego ma tysiące mitochondriów?', back: 'Serce kurczy się bez przerwy przez całe życie, więc potrzebuje ogromnych, nieustannych dostaw energii uwalnianej w mitochondriach.' }
  - { front: 'Co łączy dwutlenek węgla wydychany z płuc z obiadem?', back: 'Atomy węgla w wydychanym $\text{CO}_2$ pochodzą właśnie z rozkładu glukozy i innych składników pokarmowych dostarczonych w jedzeniu!' }
```

Prześledźmy całą zamkniętą pętlę transportu gazów i energii oraz sprawdźmy, jak dobrze łączysz ze sobą wszystkie trzy układy.

```order
task: 'Ułóż w poprawnej kolejności etapy drogi tlenu do komórki mięśniowej i powrotu dwutlenku węgla na zewnątrz.'
items:
  - 'Wdech: tlen z powietrza trafia do pęcherzyków płucnych i przenika do krwi.'
  - 'Krew bogata w tlen wraca do lewej połowy serca i aortą płynie do mięśni.'
  - 'W naczyniach włosowatych mięśni tlen i glukoza przenikają do wnętrza komórek.'
  - 'W mitochondriach zachodzi oddychanie komórkowe – uwalnia się energia, powstają woda i dwutlenek węgla.'
  - 'Dwutlenek węgla przechodzi z komórek do krwi i wraca żyłami do prawej połowy serca, a stamtąd do płuc.'
  - 'Wydech: dwutlenek węgla przenika z krwi do pęcherzyków płucnych i opuszcza organizm.'
```

```match
title: Który element odpowiada za ten etap w „łańcuchu energetycznym”?
pairs:
  - { left: 'jelito cienkie', right: 'wchłania glukozę z trawienia pokarmu do krwi' }
  - { left: 'pęcherzyki płucne', right: 'pobierają tlen do krwi i oddają dwutlenek węgla na zewnątrz' }
  - { left: 'krwinki czerwone', right: 'transportują tlen z płuc do komórek ciała' }
  - { left: 'osocze krwi', right: 'przewozi rozpuszczoną glukozę (i większość dwutlenku węgla)' }
  - { left: 'mitochondrium', right: 'miejsce oddychania komórkowego i uwalniania energii' }
  - { left: 'mięśnie szkieletowe', right: 'zużywają uwolnioną energię do ruchu i wytwarzania ciepła' }
```

```reveal
title: Wyjaśnij zjawisko – dlaczego podczas biegu przyspieszają jednocześnie oddech i tętno?
prompt: 'Podczas szybkiego biegu na 400 metrów rośnie zarówno liczba oddechów na minutę, jak i częstość bicia serca. Wyjaśnij tę reakcję w jednym spójnym ciągu przyczynowo-skutkowym, używając pojęć: mięśnie, mitochondria, oddychanie komórkowe, tlen, glukoza, dwutlenek węgla.'
hint: 'Zacznij od tego, czego nagle potrzebują pracujące mięśnie, a potem pokaż, jak reagują układ oddechowy i układ krwionośny.'
answer: 'Pracujące **mięśnie** zużywają ogromne ilości energii, dlatego w ich **mitochondriach** gwałtownie przyspiesza **oddychanie komórkowe**. Do tego procesu mięśnie potrzebują znacznie szybszych dostaw **tlenu** i **glukozy** oraz szybszego odbioru rosnącej ilości **dwutlenku węgla**. Dlatego **układ oddechowy** przyspiesza i pogłębia oddechy (żeby pobrać więcej tlenu i usunąć więcej $\text{CO}_2$), a **serce** bije szybciej, żeby krew mogła szybciej krążyć między płucami, jelitami a mięśniami.'
```

```reveal
title: Zagadka z mroźnego dnia – dlaczego głodna osoba szybciej marznie?
prompt: 'W chłodny jesienny dzień osoba, która wyszła z domu bez śniadania, znacznie szybciej zaczyna marznąć niż osoba po pożywnym posiłku. Wyjaśnij dlaczego, odwołując się do oddychania komórkowego.'
hint: 'Skąd organizm bierze ciepło potrzebne do utrzymania temperatury $36{,}6\ ^\circ\text{C}$?'
answer: 'Ciepło potrzebne do utrzymania stałej temperatury ciała ($36{,}6\ ^\circ\text{C}$) pochodzi z **oddychania komórkowego**, w którym paliwem są składniki odżywcze – przede wszystkim **glukoza** z jedzenia. Bez posiłku organizm ma mniej łatwo dostępnego paliwa, więc oszczędza energię i trudniej jest mu wytwarzać dodatkowe ciepło na mrozie.'
```

## Sprawdź się

```quiz
title: Pięć pytań o drogę tlenu i energię z pokarmu
questions:
  - question: 'W którym miejscu komórki człowieka uwalniana jest energia w procesie oddychania komórkowego?'
    options:
      - { text: 'w mitochondriach', correct: true }
      - { text: 'w płucach', feedback: 'Płuca to narząd wymiany gazowej, nie część komórki – energia uwalnia się dopiero w mitochondriach komórek.' }
      - { text: 'w jądrze komórkowym', feedback: 'Jądro zawiera DNA i steruje komórką, natomiast uwalnianiem energii zajmują się mitochondria.' }
  - question: 'Który zapis poprawnie przedstawia przebieg oddychania komórkowego?'
    options:
      - { text: 'glukoza + tlen → dwutlenek węgla + woda + energia', correct: true }
      - { text: 'dwutlenek węgla + woda → glukoza + tlen', feedback: 'To fotosynteza u roślin, a nie oddychanie komórkowe!' }
      - { text: 'glukoza + dwutlenek węgla → tlen + woda + energia', feedback: 'Komórka potrzebuje tlenu i wydziela dwutlenek węgla – nie odwrotnie.' }
  - question: 'Które trzy układy narządów muszą bezpośrednio współpracować, aby glukoza i tlen dotarły do komórek mięśniowych?'
    options:
      - { text: 'układ pokarmowy, układ oddechowy i układ krwionośny', correct: true }
      - { text: 'wyłącznie układ oddechowy i szkieletowy', feedback: 'Układ oddechowy dostarczy tlen, ale bez pokarmowego nie będzie glukozy, a bez krwionośnego nic nie dotrze do komórek.' }
      - { text: 'tylko układ pokarmowy i krwionośny', feedback: 'Bez układu oddechowego w krwi zabraknie tlenu potrzebnego mitochondriom.' }
  - question: 'Zaznacz wszystkie procesy, na które organizm człowieka zużywa energię uwolnioną w oddychaniu komórkowym.'
    multiple: true
    options:
      - { text: 'skurcze mięśni szkieletowych, serca i przepony', correct: true }
      - { text: 'utrzymanie stałej temperatury ciała ok. 36,6 °C', correct: true }
      - { text: 'praca mózgu, wzrost organizmu i regeneracja tkanek', correct: true }
      - { text: 'wytwarzanie światła widzialnego przez skórę', feedback: 'Człowiek nie wytwarza światła widzialnego – uwalnia natomiast ciepło.' }
  - question: 'Co dzieje się z dwutlenkiem węgla, który powstaje podczas oddychania komórkowego w mięśniach nóg?'
    options:
      - { text: 'Przenika z komórek mięśni do krwi, płynie żyłami przez prawą stronę serca do płuc i opuszcza ciało podczas wydechu.', correct: true }
      - { text: 'Jest całkowicie spalany w mitochondriach na kolejną porcję tlenu.', feedback: 'Dwutlenek węgla jest produktem końcowym oddychania komórkowego u człowieka – organizm musi go usunąć.' }
      - { text: 'Wraca naczyniami do jelita cienkiego i opuszcza organizm z kałem.', feedback: 'Dwutlenek węgla usuwa układ oddechowy przez pęcherzyki płucne.' }
```

## Podsumowanie

- **Układ pokarmowy** dostarcza **glukozę**, **układ oddechowy** pobiera **tlen** i usuwa **dwutlenek węgla**, a **układ krwionośny** transportuje te substancje między narządami i komórkami.
- Wymiana gazowa w płucach to dopiero transport gazów; właściwe uwalnianie energii zachodzi w **mitochondriach** wszystkich żywych komórek podczas **oddychania komórkowego**.
- Schemat oddychania komórkowego: **glukoza + tlen → dwutlenek węgla + woda + energia**.
- Uwolnioną energię organizm zużywa na **ruch i pracę narządów** (w tym serca i przepony), **utrzymanie stałej temperatury ciała ($36{,}6\ ^\circ\text{C}$)**, **pracę mózgu**, **wzrost i regenerację** oraz transport wewnątrz komórek.
- Powstały w komórkach **dwutlenek węgla** wraca krwią przez prawą połowę serca do płuc i zostaje usunięty z organizmu podczas wydechu.
