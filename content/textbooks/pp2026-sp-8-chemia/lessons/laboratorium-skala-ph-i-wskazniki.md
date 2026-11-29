---
title: "Laboratorium: skala pH i wskaźniki w domowych produktach"
requirements: ["7.5"]
minutes: 45
status: szkic
goals:
  - 'zinterpretujesz wartość pH w skali od 0 do 14 i określisz na jej podstawie odczyn roztworu (kwasowy, obojętny, zasadowy),'
  - 'określisz barwę uniwersalnego papierka wskaźnikowego, fenoloftaleiny, oranżu metylowego i wywaru z czerwonej kapusty w różnych odczynach,'
  - 'zaplanujesz, przeprowadzisz i udokumentujesz doświadczenie badające pH codziennych produktów oraz sformułujesz na jego podstawie wnioski.'
keywords: [skala pH, odczyn roztworu, wskaźnik kwasowo-zasadowy, uniwersalny papierek wskaźnikowy, fenoloftaleina, oranż metylowy, czerwona kapusta, dziennik laboratoryjny]
---

## Zagadka trzech identycznych szklanek

Na laboratoryjnym stole stoją trzy przezroczyste zlewki. W każdej znajduje się idealnie bezbarwna ciecz – wyglądają jak czysta woda. Wiesz jednak, że w jednej jest woda destylowana, w drugiej roztwór kwasu, a w trzeciej roztwór zasady sodowej.

W pracowni chemicznej obowiązuje żelazna zasada: **żadnej substancji nie wolno próbować językiem ani dotykać gołą ręką**. Jak więc bezpiecznie rozpoznać, co kryje każda zlewka – i co więcej, ocenić, jak bardzo kwasowy lub zasadowy jest badany roztwór? Z pomocą przychodzą **wskaźniki kwasowo-zasadowe** oraz **skala pH**.

## Skala pH – chemiczny termometr odczynu

Wiemy już z poprzedniej lekcji, że o odczynie decyduje to, których jonów jest więcej: kationów wodoru $\text{H}^+$ czy anionów wodorotlenkowych $\text{OH}^-$. Żeby nie trzeba było zapisywać bardzo długich ułamków (np. $0{,}0000001$), chemicy wprowadzili wygodną skalę liczbową od **$0$ do $14$**, zwaną **skalą pH**:

Przesuń suwak i zobacz, jak liczba pH wiąże się z jonami w roztworze.

```scene
model: chemia/skala-ph-i-zobojetnianie
title: 'Skala pH: od soku żołądkowego do środka do rur'
caption: 'Wartości pH produktów są typowe, jak w tabeli wyników w tej lekcji. Liczby jonów w lupie są umowne: naprawdę każdy stopień pH to dziesięciokrotna zmiana liczby jonów $\text{H}^+$.'
height: 460
params: { widok: skala, wskaznik: papierek }
controls:
  - { id: ph, label: pH roztworu, type: slider, min: 0, max: 14, step: 0.5, value: 7 }
steps:
  - title: Środek skali
    text: 'Woda destylowana: $\text{pH} = 7$. W lupie tyle samo jonów $\text{H}^+$ co $\text{OH}^-$ – odczyn **obojętny**. Papierek uniwersalny jest żółtozielony.'
    state: { ph: 7 }
  - title: W lewo – kwasy
    text: 'Sok z cytryny ma pH ok. $2{,}5$. Wskazówka pojechała w lewo, a w lupie przybyło kationów $\text{H}^+$. Papierek zrobił się czerwony.'
    state: { ph: 2.5 }
    focus: jon-h
  - title: Im mniej, tym kwaśniej
    text: 'Sok żołądkowy: pH ok. $1{,}5$. Niższa liczba to **silniej** kwasowy roztwór. Pojawił się znak ostrzegawczy – tak kwaśne roztwory są żrące.'
    state: { ph: 1.5 }
  - title: W prawo – zasady
    text: 'Roztwór sody oczyszczonej: pH ok. $8{,}5$. Teraz przewagę mają aniony $\text{OH}^-$, a papierek jest zielononiebieski.'
    state: { ph: 8.5 }
    focus: jon-oh
  - title: Koniec skali
    text: 'Środek do udrażniania rur z $\text{NaOH}$: pH ok. $13{,}5$. Silna zasada jest równie niebezpieczna jak silny kwas.'
    state: { ph: 13.5 }
  - title: Twoja kolej
    text: 'Klikaj kropki na skali albo przesuwaj suwak. Znajdź kawę, colę i wodę z mydłem. Który z tych roztworów jest najbardziej kwasowy?'
    state: { ph: 5 }
parts:
  - id: skala
    name: Skala pH
    text: 'Liczby od 0 do 14. Limonkowa wskazówka pokazuje pH roztworu w zlewce. Pasek ma barwy, jakie wybrany wskaźnik przyjmuje przy kolejnych wartościach pH.'
  - id: produkty
    name: Produkty z lekcji
    text: 'Kropki na skali to typowe wartości pH: sok żołądkowy, sok z cytryny, ocet i cola, kawa, woda destylowana, woda z kranu, soda oczyszczona, woda z mydłem, środek do udrażniania rur. Kliknij kropkę, żeby zbadać produkt.'
  - id: wskaznik
    name: Wskaźnik
    text: 'Nazwa wskaźnika i jego barwa w badanym roztworze. Papierek uniwersalny pokazany jest obok zlewki – nanosi się na niego kroplę roztworu bagietką.'
  - id: zlewka
    name: Zlewka z roztworem
    text: 'Po dodaniu ciekłego wskaźnika roztwór przyjmuje jego barwę. Z papierkiem uniwersalnym roztwór w zlewce zostaje bezbarwny.'
  - id: lupa
    name: Lupa
    text: 'Pojedyncze drobiny w roztworze. Liczby jonów są umowne.'
  - id: jon-h
    name: Kation wodoru
    text: 'Im niższe pH, tym więcej jonów $\text{H}^+$. Naprawdę każdy stopień pH w dół to **10 razy** więcej tych jonów – tego w lupie nie da się narysować.'
  - id: jon-oh
    name: Anion wodorotlenkowy
    text: 'Im wyższe pH, tym większa przewaga jonów $\text{OH}^-$.'
  - id: piktogram
    name: Substancja żrąca
    text: 'Roztwory o bardzo niskim albo bardzo wysokim pH są żrące. Takich substancji nie bada się w domu.'
```

- **$\text{pH} < 7$** – **odczyn kwasowy** (przewaga kationów $\text{H}^+$). Im mniejsza liczba (bliżej $0$), tym silniej kwasowy jest roztwór!
- **$\text{pH} = 7$** – **odczyn obojętny** (tyle samo $\text{H}^+$ co $\text{OH}^-$, np. czysta woda destylowana).
- **$\text{pH} > 7$** – **odczyn zasadowy** (przewaga anionów $\text{OH}^-$). Im większa liczba (bliżej $14$), tym silniej zasadowy jest roztwór!

```text
  SILNY KWAS        SŁABY KWAS      OBOJĘTNY      SŁABA ZASADA      SILNA ZASADA
  |<------------ ODCZYN KWASOWY ------------>|<------------ ODCZYN ZASADOWY ------------>|
  0    1    2    3    4    5    6      7       8    9   10   11   12   13   14
  [czerw.] [pomar.] [żółty]  [żółto-ziel.]  [ziel.]  [nieb.]  [granat./fiolet.]
        ^     ^               ^        ^        ^    ^                    ^
    żołądek  cytryna        kawa     woda     soda mydło                środek
             ocet, cola            destyl.                             do rur
```

```callout
kind: ciekawostka
title: 'Dlaczego jeden stopień pH robi aż tak dużą różnicę?'
text: 'Skala pH nie rośnie jednostajnie jak linijka – każdy pojedynczy stopień oznacza **dziesięciokrotną** zmianę stężenia jonów $\text{H}^+$! Roztwór o $\text{pH} = 3$ ma **10 razy** więcej jonów $\text{H}^+$ niż roztwór o $\text{pH} = 4$, a aż **100 razy** więcej niż roztwór o $\text{pH} = 5$.'
```

## Chemiczne detektory koloru – jak działają wskaźniki?

**Wskaźniki kwasowo-zasadowe (indykatory)** to substancje barwne, których cząsteczki delikatnie zmieniają swoją budowę w obecności jonów $\text{H}^+$ lub $\text{OH}^-$ – a wraz ze zmianą budowy natychmiast **zmieniają kolor**!

Każdy wskaźnik maluje skalę pH po swojemu – porównaj je w scenie.

```scene
model: chemia/skala-ph-i-zobojetnianie
title: 'Cztery wskaźniki, jeden roztwór'
caption: 'Pasek skali pokazuje barwy wybranego wskaźnika przy kolejnych wartościach pH (odcienie przybliżone). Fenoloftaleina maliny nabiera dopiero od pH ok. 8,2; oranż metylowy zmienia barwę między pH ok. 3,1 a 4,4.'
height: 460
params: { widok: skala }
controls:
  - id: wskaznik
    label: Wskaźnik
    type: choice
    options: [{ value: papierek, label: papierek uniwersalny }, { value: fenoloftaleina, label: fenoloftaleina }, { value: oranz, label: oranż metylowy }, { value: kapusta, label: wywar z czerwonej kapusty }]
  - { id: ph, label: pH roztworu, type: slider, min: 0, max: 14, step: 0.5, value: 7 }
steps:
  - title: Fenoloftaleina w kwasie
    text: 'Sok z cytryny z kroplą fenoloftaleiny: roztwór zostaje **bezbarwny**.'
    state: { wskaznik: fenoloftaleina, ph: 2.5 }
  - title: Fenoloftaleina w wodzie
    text: 'Woda destylowana – też **bezbarwna**! Sama fenoloftaleina nie odróżni kwasu od wody. Popatrz na pasek skali: cała lewa strona jest bezbarwna.'
    state: { wskaznik: fenoloftaleina, ph: 7 }
    focus: skala
  - title: Fenoloftaleina w zasadzie
    text: 'Woda z mydłem: roztwór robi się **malinowy**. Fenoloftaleina wykrywa wyłącznie odczyn zasadowy.'
    state: { wskaznik: fenoloftaleina, ph: 9.5 }
  - title: Oranż metylowy w kwasie
    text: 'W soku z cytryny oranż metylowy jest **czerwony**.'
    state: { wskaznik: oranz, ph: 2.5 }
  - title: Oranż metylowy w wodzie i w zasadzie
    text: 'W wodzie destylowanej i w zasadach oranż metylowy jest **żółty** (w wodzie z lekko pomarańczowym odcieniem). Pasek skali pokazuje dlaczego: oranż zmienia barwę z czerwonej na żółtą już między pH $3{,}1$ a $4{,}4$. Wody od zasady więc nie odróżni.'
    state: { wskaznik: oranz, ph: 7 }
  - title: Wywar z czerwonej kapusty
    text: 'W wodzie jest **fioletowy**. To wskaźnik pełnozakresowy – jego pasek ma wiele barw, podobnie jak papierek uniwersalny.'
    state: { wskaznik: kapusta, ph: 7 }
  - title: Kapusta w kwasie i w zasadzie
    text: 'W wodzie z mydłem wywar jest **zielony**. Przesuń suwak w lewo: przy soku z cytryny zrobi się czerwonoróżowy.'
    state: { wskaznik: kapusta, ph: 9.5 }
  - title: Twoja kolej
    text: 'Wybierz papierek uniwersalny i zbadaj kolejno produkty z kropek na skali. Porównaj barwy z tabelą wyników poniżej.'
    state: { wskaznik: papierek, ph: 3 }
parts:
  - id: skala
    name: Skala pH
    text: 'Liczby od 0 do 14. Limonkowa wskazówka pokazuje pH roztworu w zlewce. Pasek ma barwy, jakie wybrany wskaźnik przyjmuje przy kolejnych wartościach pH.'
  - id: produkty
    name: Produkty z lekcji
    text: 'Kropki na skali to typowe wartości pH: sok żołądkowy, sok z cytryny, ocet i cola, kawa, woda destylowana, woda z kranu, soda oczyszczona, woda z mydłem, środek do udrażniania rur. Kliknij kropkę, żeby zbadać produkt.'
  - id: wskaznik
    name: Wskaźnik
    text: 'Nazwa wskaźnika i jego barwa w badanym roztworze. Papierek uniwersalny pokazany jest obok zlewki – nanosi się na niego kroplę roztworu bagietką.'
  - id: zlewka
    name: Zlewka z roztworem
    text: 'Po dodaniu ciekłego wskaźnika roztwór przyjmuje jego barwę. Z papierkiem uniwersalnym roztwór w zlewce zostaje bezbarwny.'
  - id: lupa
    name: Lupa
    text: 'Pojedyncze drobiny w roztworze. Liczby jonów są umowne.'
  - id: jon-h
    name: Kation wodoru
    text: 'Im niższe pH, tym więcej jonów $\text{H}^+$. Naprawdę każdy stopień pH w dół to **10 razy** więcej tych jonów – tego w lupie nie da się narysować.'
  - id: jon-oh
    name: Anion wodorotlenkowy
    text: 'Im wyższe pH, tym większa przewaga jonów $\text{OH}^-$.'
  - id: piktogram
    name: Substancja żrąca
    text: 'Roztwory o bardzo niskim albo bardzo wysokim pH są żrące. Takich substancji nie bada się w domu.'
```

W pracowni (i w domowej kuchni) najczęściej korzystamy z czterech wskaźników. Warto dobrze poznać ich kolory, bo każdy działa trochę inaczej:

| Wskaźnik | Barwa w odczynie kwasowym ($\text{pH} < 7$) | Barwa w odczynie obojętnym ($\text{pH} = 7$) | Barwa w odczynie zasadowym ($\text{pH} > 7$) | Co pozwala sprawdzić? |
|---|---|---|---|---|
| **uniwersalny papierek wskaźnikowy** | czerwona, pomarańczowa, żółta | żółto-zielona | zielona, niebieska, granatowa, fioletowa | przybliżoną wartość pH (po porównaniu ze skalą barwną) |
| **fenoloftaleina** | **bezbarwna** | **bezbarwna** | **malinowa** (różowofioletowa) | wykrywa **wyłącznie** odczyn zasadowy! |
| **oranż metylowy** | **czerwona** (przy pH poniżej ok. 3,1) | **żółta** | **żółta** | odróżnia roztwór wyraźnie kwasowy od pozostałych; obojętnego od zasadowego nie odróżni |
| **wywar z czerwonej kapusty** | **czerwona / różowa** | **fioletowa** | **niebieska, zielona, żółta** | naturalny, domowy wskaźnik pełnozakresowy |

W niektórych szkolnych tabelach barwę oranżu metylowego w roztworze obojętnym podaje się jako pomarańczową. To uproszczenie: pomarańczowy jest on tylko w wąskim przedziale pH ok. 3,1–4,4, a w wodzie destylowanej jest już żółty.

```callout
kind: uwaga
title: 'Pułapka z fenoloftaleiną – zapamiętaj na zawsze!'
text: 'Jeśli dodasz kroplę fenoloftaleiny do badanej cieczy i roztwór pozostanie **bezbarwny**, to wiesz jedno: roztwór **nie jest zasadowy**. Nadal jednak nie wiesz, czy jest kwasowy, czy obojętny! Aby rozróżnić kwas od czystej wody, musisz użyć dodatkowo np. **oranżu metylowego** albo **uniwersalnego papierka wskaźnikowego**.'
```

## Laboratorium: badamy pH codziennych produktów

Czas zamienić teorię w prawdziwe badanie! Poniższe doświadczenie można przeprowadzić w szkolnej pracowni (z kompletem wskaźników) albo w bezpiecznej wersji domowej – używając wywaru z czerwonej kapusty oraz pasków papierka uniwersalnego z apteki lub sklepu akwarystycznego.

### Elementy opisu do dziennika laboratoryjnego

- **Pytanie badawcze:** Jaki odczyn i przybliżoną wartość pH mają wybrane produkty codziennego użytku oraz jak zmieniają się w nich barwy wskaźników?
- **Hipoteza:** Produkty o kwaśnym smaku (sok z cytryny, ocet) mają odczyn kwasowy ($\text{pH} < 7$), czysta woda destylowana ma odczyn obojętny ($\text{pH} = 7$), natomiast środki myjące i roztwór sody oczyszczonej mają odczyn zasadowy ($\text{pH} > 7$).
- **Sprzęt i odczynniki:**
  - $7$ czystych, ponumerowanych probówek w statywie (lub przezroczystych kubeczków),
  - bagietki szklane lub pipety (osobna do każdego roztworu albo płukana wodą destylowaną!),
  - szkiełka zegarkowe / biała kartka jako tło do oceny kolorów,
  - uniwersalne papierki wskaźnikowe ze skalą barwną,
  - roztwory fenoloftaleiny i oranżu metylowego (w pracowni) oraz świeży wywar z liści czerwonej kapusty (posiekane liście zalane gorącą wodą i odcedzone po 10 minutach),
  - badane próbki: 1) sok z cytryny, 2) ocet spirytusowy 10%, 3) napój typu cola, 4) woda destylowana, 5) woda z kranu, 6) wodny roztwór sody oczyszczonej, 7) woda z mydłem.

```callout
kind: uwaga
title: Zasady bezpieczeństwa podczas laboratorium
text: 'W pracowni pracuj w **okularach ochronnych** (szczególnie przy pracy z fenoloftaleiną i oranżem metylowym, bo są to odczynniki laboratoryjne). Nie pij badanych próbek z naczyń laboratoryjnych. Po zakończonej pracy dokładnie umyj ręce i stanowisko.'
```

```steps
title: Instrukcja przeprowadzenia doświadczenia krok po kroku
steps:
  - icon: 1️⃣
    title: Przygotuj i podpisz 7 próbek
    text: 'Nalej po ok. $5\ \text{cm}^3$ każdej z siedmiu badanych cieczy do ponumerowanych probówek. Postaw probówki na białym tle, żeby kolory były doskonale widoczne.'
  - icon: 2️⃣
    title: Zbadaj pH papierkiem uniwersalnym (prawidłowa technika!)
    text: 'Połóż na suchym szkiełku zegarkowym pasek papierka uniwersalnego. **Nie wrzucaj papierka do butelki!** Zanurz czystą bagietkę w badanej próbce i nanieś jedną kroplę na papierek. Od razu porównaj kolor mokrej plamki ze skalą barwną na opakowaniu i zapisz wartość pH.'
  - icon: 3️⃣
    title: Wykonaj próby ze wskaźnikami ciekłymi
    text: 'Do osobnych porcji każdej cieczy dodaj po 2–3 krople fenoloftaleiny, oranżu metylowego (w pracowni) oraz po ok. $1\ \text{cm}^3$ fioletowego wywaru z czerwonej kapusty. Delikatnie wymieszaj.'
  - icon: 4️⃣
    title: Zapisz obserwacje w tabeli i wyciągnij wnioski
    text: 'Zanotuj dokładną barwę każdego wskaźnika i odczytane pH. Na podstawie wyników zaklasyfikuj każdy produkt do jednego z trzech odczynów i zweryfikuj swoją hipotezę.'
done: Zobaczmy wzorcową tabelę wyników!
```

## Analiza wyników – co pokazały wskaźniki?

Poniżej znajduje się wzorcowa tabela wyników, z którą możesz porównać swoje pomiary z laboratorium (drobne różnice o $\pm 0{,}5$ jednostki pH są naturalne, np. woda z kranu w różnych miastach ma nieco inny skład mineralny):

| Nr | Badany produkt | Barwa papierka uniwersalnego | Odczytane pH | Fenoloftaleina | Oranż metylowy | Wywar z czerwonej kapusty | Odczyn roztworu |
|---|---|---|---|---|---|---|---|
| 1 | sok z cytryny | czerwona | ok. 2–3 | bezbarwna | czerwony | różowoczerwony | kwasowy |
| 2 | ocet 10% | czerwona | ok. 2,5–3 | bezbarwna | czerwony | czerwony | kwasowy |
| 3 | napój typu cola | czerwono-pomarańczowa | ok. 2,5–3 | bezbarwna | czerwony | czerwono-różowy | kwasowy |
| 4 | woda destylowana | żółto-zielona | 7 | bezbarwna | żółty | fioletowy | obojętny |
| 5 | woda z kranu | żółto-zielona / jasnozielona | ok. 7–7,5 | bezbarwna | żółty | fioletowo-niebieskawy | obojętny lub lekko zasadowy |
| 6 | roztwór sody oczyszczonej | zielono-niebieska | ok. 8–9 | lekko malinowa | żółty | niebiesko-zielony | zasadowy |
| 7 | woda z mydłem | niebiesko-granatowa | ok. 9–10 | malinowa | żółty | zielony | zasadowy |

### Najciekawsze wnioski z naszego laboratorium

1. **Smak potrafi zwieść!** Napój typu cola smakuje słodko, a jednak ma pH niemal tak niskie jak ocet (2,5–3)! Zawiera bowiem kwasy (m.in. kwas fosforowy(V) i węglowy), których kwaśny smak jest po prostu zamaskowany bardzo dużą ilością cukru. Tak niskie pH szkodzi szkliwu zębów przy częstym piciu.
2. **Kranówka to nie woda destylowana.** Woda z kranu zawiera rozpuszczone sole mineralne (np. wapnia i magnezu), dlatego jej pH jest często minimalnie wyższe niż $7$ – inaczej niż w idealnie czystej wodzie destylowanej.
3. **Skóra lubi lekki kwas, a mydło to zasada.** Naturalna warstwa ochronna ludzkiej skóry ma lekko kwasowe pH (ok. 5,5), co utrudnia rozwój bakterii. Tradycyjne mydło tworzy roztwór zasadowy (pH ok. 9–10), dlatego świetnie rozpuszcza tłuszcz, ale przy bardzo częstym myciu potrafi wysuszać dłonie.
4. **Wybór wskaźnika ma znaczenie.** Najwięcej informacji naraz daje **uniwersalny papierek wskaźnikowy** (pozwala oszacować konkretną liczbę pH). W warunkach domowych zaskakująco dobrze zastępuje go fioletowy **wywar z czerwonej kapusty**!

```callout
kind: ciekawostka
title: 'Tajemnica czerwonej kapusty – antocyjany i hortensje'
text: 'Za zmianę barwy wywaru z czerwonej kapusty odpowiadają naturalne barwniki roślinne zwane **antocyjanami** (znajdziesz je też w borówkach, jeżynach i płatkach wielu kwiatów). Co ciekawe, na podobnej zasadzie działa barwa kwiatów ogrodowych hortensji: na kwaśnej glebie kwitną na niebiesko, a na glebie obojętnej lub zasadowej – na różowo!'
```

## Poćwicz interpretację skali pH i wskaźników

```order
title: Ułóż roztwory od najbardziej kwasowego do najbardziej zasadowego (rosnące pH)
task: 'Przesuń produkty tak, aby na samej górze znalazł się roztwór o najniższym pH, a na samym dole – o najwyższym.'
items:
  - 'Sok żołądkowy (pH ok. 1,5)'
  - 'Sok z cytryny (pH ok. 2,5)'
  - 'Kawa czarna (pH ok. 5)'
  - 'Woda destylowana (pH = 7)'
  - 'Roztwór sody oczyszczonej (pH ok. 8,5)'
  - 'Woda z mydłem (pH ok. 9,5)'
  - 'Silny środek do udrażniania rur z NaOH (pH ok. 13,5)'
```

```match
title: Połącz wskaźnik i odczyn z właściwą barwą
pairs:
  - { left: 'fenoloftaleina w odczynie zasadowym', right: 'malinowa' }
  - { left: 'fenoloftaleina w odczynie kwasowym', right: 'bezbarwna' }
  - { left: 'oranż metylowy w odczynie kwasowym', right: 'czerwona' }
  - { left: 'oranż metylowy w wodzie destylowanej i w zasadzie', right: 'żółta' }
  - { left: 'wywar z czerwonej kapusty w odczynie obojętnym', right: 'fioletowa' }
```

```reveal
title: 'Zadanie detektywistyczne: wróćmy do trzech niepodpisanych zlewek!'
prompt: 'Masz trzy niepodpisane zlewki A, B i C z bezbarwnymi roztworami: wodą destylowaną, kwasem solnym i zasadą sodową. Dysponujesz tylko dwoma wskaźnikami: **fenoloftaleiną** i **oranżem metylowym**. Do próbek ze wszystkich trzech zlewek dodano fenoloftaleinę – zabarwiła się na malinowo tylko próbka ze zlewki B. Następnie do nowych próbek ze zlewek A i C dodano oranż metylowy: w A przybrał barwę czerwoną, a w C żółtą. Określ zawartość zlewek A, B i C.'
hint: 'Przypomnij sobie, jaki jedyny odczyn wykrywa fenoloftaleina oraz jaką barwę przyjmuje oranż metylowy w kwasie i w wodzie destylowanej.'
answer: 'Zlewka **B** zawiera **zasadę sodową** $\text{NaOH(aq)}$ (bo tylko odczyn zasadowy barwi fenoloftaleinę na malinowo). Zlewka **A** zawiera **kwas solny** $\text{HCl(aq)}$ (oranż metylowy w odczynie kwasowym jest czerwony). Zlewka **C** zawiera **wodę destylowaną** (oranż metylowy jest w niej żółty, a zasadę wykluczyła już fenoloftaleina).'
```

## Sprawdź się

```quiz
title: Sprawdź swoją wiedzę o skali pH i wskaźnikach
questions:
  - question: 'Zbadano roztwór papierkiem uniwersalnym i odczytano $\text{pH} = 3$. Co to oznacza?'
    options:
      - text: 'Roztwór ma wyraźny odczyn kwasowy i przeważają w nim kationy wodoru $\text{H}^+$.'
        correct: true
      - text: 'Roztwór ma słaby odczyn zasadowy.'
        feedback: 'Odczyn zasadowy odpowiada wartościom pH powyżej 7 (od 7 do 14).'
      - text: 'Roztwór ma odczyn kwasowy i przeważają w nim aniony $\text{OH}^-$.'
        feedback: 'Za odczyn kwasowy zawsze odpowiada nadmiar kationów wodoru $\text{H}^+$, a nie anionów $\text{OH}^-$.'
  - question: 'Do nieznanego bezbarwnego roztworu dodano kroplę fenoloftaleiny, a roztwór pozostał bezbarwny. Który wniosek jest w 100% pewny?'
    options:
      - text: 'Roztwór ma odczyn kwasowy albo obojętny – na pewno nie jest zasadowy.'
        correct: true
      - text: 'Roztwór na pewno zawiera kwas.'
        feedback: 'W czystej wodzie (odczyn obojętny) fenoloftaleina również jest bezbarwna!'
      - text: 'Roztwór na pewno jest czystą wodą destylowaną.'
        feedback: 'Fenoloftaleina nie odróżnia odczynu obojętnego od kwasowego – w obu pozostaje bezbarwna.'
  - question: 'Jaką barwę przyjmie świeży wywar z czerwonej kapusty po dolaniu do niego soku z cytryny?'
    options:
      - text: 'czerwoną lub różową'
        correct: true
      - text: 'zieloną lub żółtą'
        feedback: 'Barwa zielona i żółta wywaru z czerwonej kapusty pojawia się w roztworach zasadowych (np. w wodzie z mydłem).'
      - text: 'pozostanie bezbarwny'
        feedback: 'Wywar z czerwonej kapusty nigdy nie jest bezbarwny – w odczynie kwasowym zmienia barwę z fioletowej na czerwoną lub różową.'
  - question: 'Dlaczego nie wolno wrzucać papierka wskaźnikowego bezpośrednio do butelki z badanym odczynnikiem?'
    options:
      - text: 'Ponieważ barwniki z papierka mogłyby zanieczyścić cały odczynnik w butelce; poprawnie nanosimy kroplę roztworu bagietką na mały skrawek papierka.'
        correct: true
      - text: 'Ponieważ papierek rozpuściłby szkło butelki.'
        feedback: 'Papierek nie rozpuszcza szkła, ale jego barwniki przenikają do roztworu i niszczą czystość odczynnika.'
      - text: 'Ponieważ papierek działa wyłącznie na powietrzu, bez kontaktu z cieczą.'
        feedback: 'Papierek musi zetknąć się z kroplą badanego roztworu – wystarczy jednak pojedyncza kropla naniesiona bagietką.'
  - question: 'Który z poniższych roztworów ma NAJSILNIEJSZY odczyn zasadowy?'
    options:
      - text: 'roztwór o $\text{pH} = 13$'
        correct: true
      - text: 'roztwór o $\text{pH} = 8$'
        feedback: 'To dopiero bardzo słaba zasada – im bliżej 14, tym silniejszy odczyn zasadowy.'
      - text: 'roztwór o $\text{pH} = 1$'
        feedback: 'Wartość $\text{pH} = 1$ oznacza bardzo silny kwas, a nie zasadę!'
```

## Podsumowanie

- **Skala pH** obejmuje najczęściej wartości od $0$ do $14$: $\text{pH} < 7$ oznacza **odczyn kwasowy** (nadmiar $\text{H}^+$), $\text{pH} = 7$ – **odczyn obojętny**, a $\text{pH} > 7$ – **odczyn zasadowy** (nadmiar $\text{OH}^-$).
- Im bliżej $0$, tym silniejszy kwas; im bliżej $14$, tym silniejsza zasada. Każdy pojedynczy stopień skali pH to aż 10-krotna zmiana stężenia jonów.
- **Uniwersalny papierek wskaźnikowy** zmienia barwę w całym zakresie pH i po porównaniu ze skalą barwną pozwala oszacować liczbową wartość pH.
- **Fenoloftaleina** jest malinowa wyłącznie w odczynie zasadowym (w kwasowym i obojętnym pozostaje bezbarwna). **Oranż metylowy** jest czerwony w roztworach wyraźnie kwasowych (pH poniżej ok. 3,1), a w obojętnych i zasadowych – żółty.
- Świetnym naturalnym wskaźnikiem jest **wywar z czerwonej kapusty** (czerwony w kwasie, fioletowy w wodzie, niebieski i zielony w zasadach).
- Podczas badań laboratoryjnych zawsze nanosimy kroplę badanej substancji bagietką lub pipetą na mały pasek papierka i dokumentujemy obserwacje oraz wnioski w tabeli.
