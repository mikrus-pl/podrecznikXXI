---
title: 'Układy narządów, homeostaza i zależność metabolizmu od wielkości ciała'
requirements: ["XI.1.3", "XI.1.4", "XI.1.5", "XI.1.6", "XI.1.7"]
minutes: 45
status: recenzja
goals:
  - wykażesz na konkretnych przykładach ścisły związek między budową narządów człowieka a pełnioną przez nie funkcją,
  - wyjaśnisz powiązania funkcjonalne między narządami w obrębie jednego układu oraz między różnymi układami narządów,
  - opiszesz mechanizmy ujemnego sprzężenia zwrotnego utrzymujące homeostazę (termoregulację, osmoregulację, stałość składu płynów i ciśnienie krwi),
  - obliczysz stosunek powierzchni do objętości ($S/V$) oraz wyjaśnisz wpływ masy ciała, aktywności i temperatury na tempo metabolizmu.
keywords:
  - narząd
  - układy narządów
  - homeostaza
  - ujemne sprzężenie zwrotne
  - osmoregulacja
  - termoregulacja
  - stosunek powierzchni do objętości
  - tempo metabolizmu
---

## Dlaczego ryjówka musi jeść co dwie godziny, a słoń może pościć przez dobę?

Zjawisko to zauważysz podczas każdego treningu, gorączki i spaceru zimą: tętno rośnie przy biegu, a pot chłodzi skórę w upale. Drobna sikorka przy karmniku i ważąca zaledwie 4 gramy ryjówka muszą jeść niemal bez przerwy, podczas gdy słoń znosi długie posty.

Wszystkie te zjawiska łączą współpracę narządów z czystą geometrią ciała i stałą kontrolą warunków wewnętrznych. Zrozumienie tej zależności wyjaśni Ci reakcje własnego ciała na wysiłek, odwodnienie i mróz, a w kolejnych lekcjach stanie się kluczem do fizjologii skóry, termoregulacji oraz układów narządów w klasie III.

```recap
title: 'Zanim zaczniesz – odśwież tkanki, kręgowce i osmozę'
prompt: 'Dzisiejsza lekcja łączy współpracę układów narządów z utrzymywaniem stałości środowiska wewnętrznego. Otwórz wybraną kartę, aby szybko odświeżyć wcześniejsze pojęcia.'
tabs:
  - label: 'Tkanki budujące narządy'
    text: 'Każdy narząd składa się z kilku współpracujących tkanek: nabłonkowej, łącznej, mięśniowej i nerwowej. Budowa mikroskopowa tkanek bezpośrednio warunkuje funkcję całego narządu.'
    link: /lekcja/pp2026-lo-2-biologia-rozszerzony/tkanki-zwierzece-i-polaczenia-miedzykomorkowe
    linkLabel: 'Wróć do lekcji o tkankach zwierzęcych'
  - label: 'Stałocieplność i zmiennocieplność'
    text: 'Ptaki i ssaki są stałocieplne (endotermiczne) i bronią stałej temperatury rdzenia kosztem pokarmu. Ryby, płazy i gady są zmiennocieplne (ektotermiczne), więc ich temperatura podąża za otoczeniem.'
    link: /lekcja/pp2026-lo-2-biologia-rozszerzony/przeglad-kregowcow-ryby-plazy-gady-ptaki-i-ssaki
    linkLabel: 'Wróć do lekcji o kręgowcach'
  - label: 'Osmoza i transport przez błony'
    text: 'Osmoza to przepływ wody przez błonę półprzepuszczalną do roztworu o wyższym stężeniu substancji rozpuszczonych. Stabilne stężenie płynów ustrojowych chroni komórki przed pękaniem i kurczeniem się.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/blona-komorkowa-transport-i-osmoza
    linkLabel: 'Wróć do lekcji o błonie i osmozie'
  - label: 'Mapa głównych narządów'
    text: 'W klatce piersiowej leżą serce i płuca, w jamie brzusznej między innymi wątroba, żołądek, trzustka i jelita, a z tyłu przy kręgosłupie nerki.'
    link: /lekcja/pp2025-sp-7-biologia/narzady-czlowieka
    linkLabel: 'Wróć do mapy narządów człowieka'
```

## Budowa narządu a jego funkcja

Każdy narząd zbudowany jest z co najmniej dwóch rodzajów tkanek, a jego kształt i struktura mikroskopowa są zoptymalizowane pod kątem konkretnej pracy fizjologicznej.

- **Jelito cienkie** ma pofałdowaną błonę śluzową, miliony **kosmków jelitowych** oraz rąbek z **mikrokosmków** na komórkach nabłonka. Taka architektura zwiększa powierzchnię wchłaniania pokarmu do kilkudziesięciu metrów kwadratowych.
- **Płuca ssaków** składają się z setek milionów cienkościennych **pęcherzyków płucnych** oplecionych gęstą siecią naczyń włosowatych. Ogromna powierzchnia i minimalna grubość ściany maksymalizują szybkość dyfuzji $\text{O}_2$ i $\text{CO}_2$.
- **Lewa komora serca** ma ścianę około trzykrotnie grubszą niż prawa komora. Prawa komora tłoczy krew jedynie do sąsiednich płuc, podczas gdy lewa musi wytworzyć wysokie ciśnienie, by wtłoczyć krew do całego organizmu.
- **Nerka** zawiera około miliona **nefronów**, w których kłębuszki naczyń włosowatych prowadzą filtrację osocza, a długie, kręte kanaliki odzyskują potrzebną wodę, glukozę i sole mineralne.

## Współpraca narządów wewnątrz układu i między układami

Żaden narząd nie działa w próżni. W obrębie jednego układu narządy przekazują sobie efekty pracy jak kolejne stanowiska na linii produkcyjnej. W układzie pokarmowym żołądek wstępnie trawi białka, trzustka i wątroba dostarczają do dwunastnicy enzymy oraz żółć, a jelito cienkie kończy trawienie i wchłania produkty do krwi.

Jeszcze wyraźniej widać jedność organizmu we **współpracy między różnymi układami narządów**. Wyobraź sobie szybki bieg na 400 metrów. Mięśnie szkieletowe (układ ruchu) gwałtownie zwiększają zapotrzebowanie na tlen i glukozę oraz produkują dużo $\text{CO}_2$ i ciepła.

Prześledź tę koordynację wielu układów w poniższej symulacji wysiłku fizycznego.

```scene
model: biologia/mapa-narzadow
title: 'Współpraca układów narządów podczas wysiłku fizycznego'
caption: 'Przesuwaj suwak intensywności wysiłku i obserwuj, jak jednocześnie reagują mózg, nadnercza, serce, płuca, mięśnie oraz skóra.'
height: 500
start: steps
params: { tryb: wysilek, wysilek: 0, odtwarzaj: true }
controls:
  - { id: wysilek, label: Intensywność wysiłku, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
  - { id: odtwarzaj, label: Animacja rytmu, type: toggle, value: true }
steps:
  - title: 'Spoczynek: spokojny rytm bazowy'
    text: 'W spoczynku tętno i częstość oddechów są niskie. Mięśnie zużywają niewiele tlenu, a przepływ krwi kieruje się w dużej mierze do narządów jamy brzusznej.'
    focus: odczyty
    state: { tryb: wysilek, wysilek: 0, odtwarzaj: true }
  - title: 'Sygnał sterujący: mózg i nadnercza'
    text: 'Gdy zaczynasz biec, **ośrodkowy układ nerwowy** pobudza **nadnercza** (układ hormonalny) do wyrzutu adrenaliny. Jednocześnie wzrasta napęd do mięśni oddechowych i serca.'
    focus: nadnercza
    state: { tryb: wysilek, wysilek: 45, odtwarzaj: true }
  - title: 'Układ oddechowy i krwionośny przyspieszają'
    text: '**Płuca** wentylują więcej powietrza, a **serce** bije szybciej i mocniej. Dzięki temu krew dostarcza pracującym **mięśniom** wielokrotnie więcej tlenu i odbiera dwutlenek węgla.'
    focus: serce
    state: { tryb: wysilek, wysilek: 85, odtwarzaj: true }
  - title: 'Układ powłokowy odprowadza nadmiar ciepła'
    text: 'Pracujące mięśnie wytwarzają ogromne ilości ciepła. Naczynia krwionośne w **skórze** rozszerzają się, a gruczoły potowe wydzielają pot, aby nie dopuścić do przegrzania.'
    focus: skora
    state: { tryb: wysilek, wysilek: 100, odtwarzaj: true }
parts:
  - id: mozg
    name: Mózg (układ nerwowy)
    text: 'Koordynuje ruch mięśni, przyspiesza pracę serca i oddechu oraz steruje termoregulacją.'
  - id: nadnercza
    name: Nadnercza (układ hormonalny)
    text: 'Wydzielają adrenalinę, która podnosi ciśnienie krwi, przyspiesza tętno i uwalnia glukozę do krwi.'
  - id: serce
    name: Serce (układ krwionośny)
    text: 'Zwiększa częstość i siłę skurczów, przyspieszając transport tlenu, glukozy, hormonów i ciepła.'
  - id: pluca
    name: Płuca (układ oddechowy)
    text: 'Zwiększają głębokość i częstość oddechów, dostarczając tlen do krwi i usuwając nadmiar dwutlenku węgla.'
  - id: miesnie
    name: Mięśnie szkieletowe (układ ruchu)
    text: 'Wykonują pracę mechaniczną kosztem ATP z oddychania komórkowego i wydzielają ciepło jako produkt uboczny.'
  - id: skora
    name: Skóra (układ powłokowy)
    text: 'Rozszerza naczynia krwionośne i wydziela pot, oddając nadmiar ciepła do otoczenia.'
  - id: odczyty
    name: Parametry fizjologiczne
    text: 'Pokazują jednoczesny wzrost tętna i częstości oddechów wraz ze wzrostem obciążenia organizmu.'
```

## Homeostaza i ujemne sprzężenie zwrotne

Wszystkie opisane układy działają na rzecz jednego nadrzędnego celu: utrzymania **homeostazy**. Homeostaza to aktywne utrzymywanie dynamicznej równowagi parametrów środowiska wewnętrznego w wąskich granicach mimo zmian w otoczeniu. Nie oznacza ona sztywnego bezruchu ani braku zmian – parametry stale lekko wahają się wokół normy, a organizm nieustannie je koryguje.

Podstawowym mechanizmem tej regulacji jest **ujemne sprzężenie zwrotne**. Działa ono jak termostat: gdy parametr wzrośnie ponad normę, uruchamia się reakcja obniżająca go z powrotem, a po spadku – reakcja podnosząca. Przymiotnik „ujemne” nie oznacza więc działania szkodliwego dla zdrowia, lecz kierunek przeciwny do zakłócenia, który stabilizuje organizm.

```callout
kind: definicja
title: 'Cztery filary homeostazy człowieka'
text: 'Organizm nieustannie pilnuje: **termoregulacji** (stała temperatura rdzenia ok. $36{,}6\text{–}37{,}2^\circ\text{C}$), **osmoregulacji** (stałe ciśnienie osmotyczne płynów i bilans wody), **stałości składu płynów ustrojowych** (stężenie glukozy, jonów i pH krwi w wąskim zakresie $7{,}35\text{–}7{,}45$) oraz **ciśnienia tętniczego krwi**.'
```

Zobacz, jak te cztery mechanizmy współpracują na co dzień:

```steps
title: 'Cztery główne pętle homeostazy w organizmie człowieka'
steps:
  - icon: '🌡️'
    title: '1. Termoregulacja'
    text: 'Termoreceptory skóry i podwzgórza wykrywają odchylenia temperatury. W upale podwzgórze rozszerza naczynia skóry i pobudza gruczoły potowe, a w chłodzie zwęża naczynia i wywołuje drżenie mięśni.'
  - icon: '💧'
    title: '2. Osmoregulacja (gospodarka wodno-mineralna)'
    text: 'Gdy organizm traci wodę, rośnie ciśnienie osmotyczne osocza krwi. Osmoreceptory w podwzgórzu pobudzają uczucie pragnienia oraz wydzielanie **wazopresyny (ADH)** przez przysadkę, dzięki czemu nerki wchłaniają więcej wody i zagęszczają mocz.'
  - icon: '🧪'
    title: '3. Stałość składu płynów ustrojowych (glikemia i pH)'
    text: 'Po posiłku rośnie stężenie glukozy we krwi, więc trzustka wydziela **insulinę** obniżającą jej poziom; między posiłkami **glukagon** uwalnia glukozę z wątroby. Stałe pH krwi ($7{,}35\text{–}7{,}45$) chronią układy buforowe krwi, płuca (usuwanie $\text{CO}_2$) oraz nerki.'
  - icon: '❤️'
    title: '4. Regulacja ciśnienia krwi'
    text: 'Baroreceptory w ścianach tętnic (m.in. aorty i tętnic szyjnych) monitorują ciśnienie krwi. Zbyt wysokie ciśnienie powoduje zwolnienie akcji serca i rozszerzenie tętniczek, a nagły spadek – przyspieszenie tętna i zwężenie naczyń.'
done: 'Każda z czterech pętli działa przez ujemne sprzężenie zwrotne, przywracając parametr do bezpiecznej normy!'
```

## Stosunek powierzchni do objętości ($S/V$) a tempo metabolizmu

Wróćmy teraz do zagadki ryjówki i słonia. Zwierzę stałocieplne wytwarza ciepło w całej swojej **objętości ($V$)**, czyli w miliardach oddychających komórek. Natomiast ciepło ucieka do chłodniejszego otoczenia wyłącznie przez **powierzchnię ciała ($S$)**, czyli przez skórę.

Kluczem do zrozumienia kosztów energetycznych życia jest **stosunek powierzchni ciała do jego objętości ($S/V$)**. Jest to iloraz pola powierzchni oddającej ciepło ($S$) i objętości tkanek wytwarzających ciepło ($V$). Nie wolno go mylić z samą powierzchnią skóry – słoń ma gigantyczną powierzchnię $S$, ale wielokrotnie mniejszy ułamek $S/V$ niż maleńka mysz.

Przeliczmy ten stosunek krok po kroku na prostym modelu geometrycznym dwóch zwierząt o kształcie sześcianu: małego (bok $a_1 = 2\ \text{cm}$, rozmiar ryjówki) i dziesięć razy większego liniowo (bok $a_2 = 20\ \text{cm}$, rozmiar średniego ssaka).

```derivation
title: 'Dlaczego małe zwierzęta stałocieplne tracą ciepło wielokrotnie szybciej?'
intro: 'Porównaj stosunek powierzchni ciała do jego objętości ($S/V$) dla małego modelu zwierzęcia (sześcian o boku $a_1 = 2\ \text{cm}$) oraz dużego modelu (sześcian o boku $a_2 = 20\ \text{cm}$).'
idea: 'Dla sześcianu pole powierzchni wynosi $S = 6a^2$, a objętość $V = a^3$. Gdy rośnie wymiar liniowy $a$, objętość rośnie jak sześcian ($a^3$), a powierzchnia tylko jak kwadrat ($a^2$).'
parts:
  - label: 'a) Ogólny wzór na stosunek $S/V$ sześcianu'
    task: '\frac{S}{V} = \frac{6}{a}'
    steps:
      - text: 'Zapisujemy pole powierzchni całkowitej $S$ oraz objętość $V$ sześcianu o krawędzi $a$:'
        eq: 'S = 6a^2, \qquad V = a^3'
        op: 'Dzielimy pole powierzchni $S$ przez objętość $V$'
        why: 'Szukamy względnej powierzchni przypadającej na jednostkę objętości (i proporcjonalnie na jednostkę masy ciała).'
      - eq: '\frac{S}{V} = \frac{6a^2}{a^3}'
        op: 'Skracamy $a^2$ w liczniku i mianowniku (dla $a > 0$)'
        why: 'Otrzymujemy prostą zależność odwrotnie proporcjonalną do rozmiaru liniowego $a$.'
      - eq: '\frac{S}{V} = \frac{6}{a}'
        op: 'Interpretujemy wynik geometryczny'
        why: 'Im mniejszy wymiar ciała $a$, tym większy ułamek $\frac{6}{a}$, czyli tym więcej powierzchni chłodzącej przypada na każdy centymetr sześcienny tkanek.'
    final: '\frac{S}{V} = \frac{6}{a}'
  - label: 'b) Porównanie małego modelu ($a_1 = 2\ \text{cm}$) i dużego modelu ($a_2 = 20\ \text{cm}$)'
    task: '\frac{(S/V)_1}{(S/V)_2} = \,?'
    steps:
      - text: 'Podstawiamy $a_1 = 2\ \text{cm}$ (model małego ssaka) do wzoru $\frac{S}{V} = \frac{6}{a}$:'
        eq: '\left(\frac{S}{V}\right)_1 = \frac{6}{2\ \text{cm}} = 3{,}0\ \text{cm}^{-1}'
        op: 'Obliczamy ten sam stosunek dla większego zwierzęcia ($a_2 = 20\ \text{cm}$)'
        why: 'Dla każdego $1\ \text{cm}^3$ tkanki małe zwierzę ma aż $3{,}0\ \text{cm}^2$ powierzchni oddającej ciepło.'
      - eq: '\left(\frac{S}{V}\right)_2 = \frac{6}{20\ \text{cm}} = 0{,}30\ \text{cm}^{-1}'
        op: 'Dzielimy oba wyniki przez siebie, aby wyznaczyć krotność różnicy'
        why: 'Zwróć uwagę, że objętość dużego modelu wzrosła aż $10^3 = 1\,000$ razy, lecz powierzchnia tylko $10^2 = 100$ razy.'
      - eq: '\frac{(S/V)_1}{(S/V)_2} = \frac{3{,}0\ \text{cm}^{-1}}{0{,}30\ \text{cm}^{-1}} = 10'
        op: 'Formułujemy wniosek fizjologiczny'
        why: 'Małe zwierzę ma dziesięciokrotnie większą powierzchnię w przeliczeniu na gram masy ciała, więc musi utleniać pokarm wielokrotnie szybciej na gram masy, aby utrzymać stałą temperaturę ciała.'
    final: '\left(\frac{S}{V}\right)_1 = 3{,}0\ \text{cm}^{-1}, \quad \left(\frac{S}{V}\right)_2 = 0{,}30\ \text{cm}^{-1}, \quad \text{stosunek} = 10'
result: 'Dziesięciokrotnie mniejsze liniowo zwierzę ma dziesięciokrotnie większy stosunek powierzchni do objętości ($S/V$). Dlatego drobne ssaki i ptaki tracą ciepło w zawrotnym tempie i mają bardzo wysokie tempo metabolizmu na jednostkę masy ciała.'
```

Na zapotrzebowanie energetyczne zwierzęcia wpływają jednak aż trzy główne czynniki działające łącznie:

1. **Wielkość ciała ($S/V$).** Całkowite zużycie energii jest oczywiście wyższe u słonia niż u myszy, ale **tempo metabolizmu w przeliczeniu na 1 gram masy ciała** rośnie gwałtownie wraz ze spadkiem rozmiarów zwierzęcia.
2. **Temperatura ciała i sposób termoregulacji.** Zwierzę stałocieplne (endotermiczne) utrzymuje wysoką temperaturę nawet na mrozie, płacąc za to ogromnym zużyciem pokarmu. Zwierzę zmiennocieplne (ektotermiczne) o tej samej masie zużywa wielokrotnie mniej energii, szczególnie w chłodzie.
3. **Aktywność życiowa.** Aktywny lot, szybki bieg, polowanie i karmienie młodych zwiększają zapotrzebowanie na $\text{ATP}$ nawet kilkunastokrotnie w porównaniu ze stanem spoczynku.

Porównaj w poniższym modelu, jak zmienia się temperatura ciała i dobowe zużycie energii u dwóch zwierząt o niemal identycznej masie (ok. $15\text{–}20\ \text{g}$): zmiennocieplnej jaszczurki zwinki oraz stałocieplnej sikorki bogatki.

```scene
model: biologia/zmienno-stalocieplne
title: 'Rachunek za ogrzewanie: jaszczurka i sikorka o tej samej masie'
caption: 'Oba zwierzęta ważą ok. 15–20 g. Zmieniaj temperaturę otoczenia i przełączaj wykres między temperaturą ciała a zużyciem energii, aby zobaczyć koszt stałocieplności.'
height: 500
start: steps
params: { otoczenie: 25, slonce: false, wykres: energia }
controls:
  - { id: otoczenie, label: Temperatura otoczenia, type: slider, min: -10, max: 35, step: 1, value: 25, unit: "°C" }
  - { id: slonce, label: Słońce (wygrzewanie), type: toggle, value: false }
  - id: wykres
    label: Wykres u dołu
    type: choice
    value: energia
    options:
      - { value: temperatura, label: temperatura ciała }
      - { value: energia, label: zużycie energii }
steps:
  - title: 'Ciepły dzień (25 °C): stałocieplność już kosztuje'
    text: 'Nawet w cieple **sikorka** utrzymuje ok. $41^\circ\text{C}$ i zużywa kilkakrotnie więcej energii niż **jaszczurka** o tej samej masie ciała.'
    focus: wykres
    state: { otoczenie: 25, slonce: false, wykres: energia }
  - title: 'Chłodny poranek (4 °C): dwa przeciwne kierunki'
    text: 'Gdy temperatura spada do $4^\circ\text{C}$, metabolizm jaszczurki zwalnia i zużycie energii maleje. U sikorki dzieje się **odwrotnie** – ptak musi spalać znacznie więcej pokarmu, żeby nie wychłodzić ciała.'
    focus: sikorka
    state: { otoczenie: 4, slonce: false, wykres: energia }
  - title: 'Mróz (−8 °C): strategia przetrwania zimy'
    text: 'Na mrozie jaszczurka zimuje w kryjówce z minimalnym zużyciem energii. Sikorka pozostaje aktywna, ale przy bardzo dużym stosunku $S/V$ musi intensywnie żerować przez cały krótki zimowy dzień.'
    focus: jaszczurka
    state: { otoczenie: -8, slonce: false, wykres: temperatura }
parts:
  - id: jaszczurka
    name: Jaszczurka zwinka (zmiennocieplna)
    text: 'Jej temperatura ciała i tempo metabolizmu spadają wraz z ochłodzeniem otoczenia.'
  - id: sikorka
    name: Sikorka bogatka (stałocieplna)
    text: 'Utrzymuje stałe ok. 41 °C dzięki intensywnemu oddychaniu komórkowemu; w chłodzie jej zapotrzebowanie na energię gwałtownie rośnie.'
  - id: slonce
    name: Promieniowanie słoneczne
    text: 'Pozwala zwierzęciu zmiennocieplnemu podnieść temperaturę ciała bez spalania własnych zapasów pokarmu.'
  - id: wykres
    name: Wykres zależności od temperatury
    text: 'Zestawia przebieg temperatury ciała oraz zużycia energii obu gatunków w zakresie od −10 do 35 °C.'
```

```scene
model: biologia/powierzchnia-bryly
title: Dlaczego małe ciało szybciej traci ciepło w przeliczeniu na objętość?
experiment: Podwój długość boku. Ile razy rośnie powierzchnia, a ile razy objętość?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: slider
    label: Krawędź
    min: 1
    max: 6
    step: 1
    unit: cm
    value: 1
steps:
  - title: Kostka
    text: Każda z sześciu ścian kostki ma pole 1 cm². Cała powierzchnia przypada na jeden centymetr sześcienny wnętrza.
    state:
      wartosc: 1
  - title: Dwa razy dłuższy bok
    text: Na ścianie mieszczą się cztery kwadraty, a w środku osiem kostek. Powierzchnia na jednostkę objętości maleje.
    state:
      wartosc: 2
  - title: Porównanie
    text: Duża bryła ma więcej powierzchni ogółem, lecz mniej w przeliczeniu na 1 cm³. Przy podobnym kształcie i izolacji to utrudnia oddawanie ciepła.
    state:
      wartosc: 6
```

## Zadanie problemowe krok po kroku

```reveal
title: 'Zadanie: Dlaczego w Arktyce lisy mają małe uszy, a na pustyni wielkie?'
prompt: 'Lis polarny żyjący w Arktyce ma krępą sylwetkę i małe, zaokrąglone uszy, natomiast fenek żyjący na gorącej Saharze jest drobniejszy i ma ogromne, silnie ukrwione małżowiny uszne. Wyjaśnij oba przystosowania, odwołując się do stosunku powierzchni do objętości ($S/V$) oraz bilansu cieplnego.'
hint: 'Pomyśl, czy w mroźnym klimacie organizm dąży do minimalizacji, czy do maksymalizacji względnej powierzchni oddawania ciepła.'
idea: 'Kształt ciała i rozmiar wystających części modyfikują stosunek $S/V$, ułatwiając zatrzymywanie albo oddawanie ciepła.'
steps:
  - text: 'Analizujemy lis polarny w środowisku mroźnym (Arktyka):'
    op: 'Wiążemy krępą sylwetkę i małe uszy z wartością $S/V$'
    why: 'Małe, zaokrąglone uszy i krępe ciało **zmniejszają stosunek $S/V$**. Dzięki temu lis polarny oddaje mniej ciepła do mroźnego otoczenia i oszczędza energię potrzebną do utrzymania stałej temperatury ciała.'
  - text: 'Analizujemy fenka w środowisku gorącym (Sahara):'
    op: 'Wiążemy ogromne, dobrze ukrwione uszy z chłodzeniem ciała'
    why: 'Wielkie uszy **zwiększają stosunek $S/V$** i działają jak chłodnice. Ciepła krew przepływająca blisko powierzchni cienkiej skóry uszu oddaje nadmiar ciepła do powietrza bez konieczności utraty cennej wody przez pocenie.'
result: 'Małe uszy i krępa budowa lisa polarnego zmniejszają stosunek $S/V$, ograniczając straty ciepła na mrozie. Ogromne, silnie ukrwione uszy fenka zwiększają stosunek $S/V$, umożliwiając sprawne oddawanie nadmiaru ciepła w gorącym klimacie pustynnym.'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: homeostaza i tempo metabolizmu'
questions:
  - question: 'Dlaczego ściana lewej komory serca ssaków jest znacznie grubsza niż ściana prawej komory?'
    options:
      - text: 'Ponieważ lewa komora tłoczy krew do rozległego obiegu ustrojowego o dużym oporze, co wymaga wytworzenia znacznie wyższego ciśnienia.'
        correct: true
      - text: 'Ponieważ lewa komora pompuje w każdym skurczu trzy razy większą objętość krwi niż prawa komora.'
        feedback: 'Obie komory tłoczą w jednym skurczu tę samą objętość krwi; różnią się ciśnieniem, jakie muszą wytworzyć.'
      - text: 'Ponieważ w lewej komorze płynie krew odtlenowana, która jest znacznie bardziej lepka.'
        feedback: 'W lewej komorze płynie krew utlenowana powracająca z płuc.'
    explanation: 'Budowa narządu odzwierciedla obciążenie mechaniczne: obieg ustrojowy stawia wielokrotnie większy opór naczyniowy niż krótki obieg płucny, dlatego mięśniówka lewej komory jest grubsza.'
  - question: 'Jaką reakcję uruchamia ujemne sprzężenie zwrotne w osmoregulacji, gdy podczas upału organizm straci dużo wody i wzrośnie ciśnienie osmotyczne krwi?'
    options:
      - text: 'Podwzgórze wywołuje uczucie pragnienia, a przysadka wydziela więcej wazopresyny (ADH), dzięki czemu nerki odzyskują więcej wody i tworzą zagęszczony mocz.'
        correct: true
      - text: 'Nerki całkowicie przestają wchłaniać wodę, aby jak najszybciej obniżyć objętość krwi.'
        feedback: 'Utrata jeszcze większej ilości wody pogłębiłaby odwodnienie (byłoby to sprzężenie dodatnie, groźne dla życia).'
      - text: 'Trzustka uwalnia insulinę, aby zamienić nadmiar wody w glikogen w wątrobie.'
        feedback: 'Insulina reguluje stężenie glukozy we krwi, a nie gospodarkę wodną w nefronach.'
    explanation: 'Osmoreceptory w podwzgórzu reagują na zagęszczenie osocza, uruchamiając mechanizmy oszczędzania wody (ADH) oraz jej uzupełniania (pragnienie).'
  - question: 'Dlaczego tempo metabolizmu przeliczone na 1 gram masy ciała jest u myszy wielokrotnie wyższe niż u słonia?'
    options:
      - text: 'Ponieważ mysz ma znacznie większy stosunek powierzchni ciała do objętości ($S/V$), więc szybciej traci ciepło i musi spalać więcej pokarmu na gram masy.'
        correct: true
      - text: 'Ponieważ mysz jest zwierzęciem zmiennocieplnym i nie potrafi zatrzymywać ciepła.'
        feedback: 'Zarówno mysz, jak i słoń to ssaki stałocieplne.'
      - text: 'Ponieważ całkowite dobowe zapotrzebowanie energetyczne jednej myszy jest wyższe niż jednego słonia.'
        feedback: 'Całkowite zużycie energii jest oczywiście wyższe u słonia; wyższe u myszy jest zużycie **w przeliczeniu na jednostkę masy ciała**.'
    explanation: 'Wraz ze spadkiem rozmiarów ciała rośnie stosunek $S/V$, co przyspiesza ucieczkę ciepła przez skórę i wymusza wysokie tempo oddychania komórkowego na gram tkanki.'
  - question: 'Jak zmienia się zapotrzebowanie na tlen i energię u drobnego ptaka (np. sikorki) oraz u jaszczurki o tej samej masie, gdy temperatura otoczenia spada z 25 °C do 5 °C?'
    options:
      - text: 'U stałocieplnej sikorki zużycie energii rośnie, a u zmiennocieplnej jaszczurki spada.'
        correct: true
      - text: 'U obu zwierząt zużycie energii rośnie w takim samym stopniu, aby ogrzać organizm.'
        feedback: 'Zmiennocieplna jaszczurka nie zwiększa produkcji ciepła na mrozie – wraz ze spadkiem temperatury jej ciała zwalniają reakcje enzymatyczne.'
      - text: 'U obu zwierząt zużycie energii spada, ponieważ chłód zawsze hamuje metabolizm.'
        feedback: 'U zwierząt stałocieplnych spadek temperatury otoczenia zwiększa straty ciepła, więc organizm przyspiesza spalanie substratów, aby utrzymać stałą temperaturę rdzenia.'
    explanation: 'Endotermy bronią stałej temperatury rdzenia kosztem rosnącego zużycia energii w chłodzie, natomiast u ektotermów spadek temperatury otoczenia obniża temperaturę ciała i zwalnia tempo metabolizmu.'
```

## Podsumowanie

- Budowa każdego narządu (np. kosmków jelita, pęcherzyków płucnych, lewej komory serca) ściśle odpowiada jego funkcji fizjologicznej.
- Narządy współpracują w obrębie jednego układu oraz między układami (np. podczas wysiłku układ nerwowy, hormonalny, krwionośny, oddechowy, ruchu i powłokowy działają synchronicznie).
- **Homeostazę** (termoregulację, osmoregulację, stałość składu płynów i ciśnienie krwi) podtrzymują pętle **ujemnego sprzężenia zwrotnego**.
- Mniejsze zwierzęta mają większy stosunek powierzchni do objętości ($S/V$), dlatego małe zwierzęta stałocieplne tracą ciepło szybciej i wymagają znacznie wyższego tempa metabolizmu w przeliczeniu na gram masy ciała.
