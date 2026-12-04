---
title: "Mięczaki: ślimaki, małże i głowonogi"
requirements: ["II.6.6.a", "II.6.6.c"]
minutes: 45
status: szkic
goals:
  - 'opiszesz wspólny plan budowy mięczaków i wyjaśnisz rolę płaszcza oraz muszli,'
  - 'porównasz środowiska życia, budowę ciała i tryb życia ślimaków, małży oraz głowonogów,'
  - 'wyjaśnisz związek między trybem życia a przystosowaniami (np. brak głowy u małży, napęd odrzutowy i gruczoł czernidłowy u głowonogów),'
  - 'przedstawisz znaczenie mięczaków w przyrodzie i dla człowieka (w tym oczyszczanie wody oraz powstawanie pereł).'
keywords: [mięczaki, ślimaki, małże, głowonogi, worek trzewiowy, noga, płaszcz, muszla, tarka, radula, syfony, filtracja, ramiona, lejek, napęd odrzutowy, gruczoł czernidłowy, perła]
---

## Co łączy winniczka, małża z dna jeziora i sprytną ośmiornicę?

Spójrz na trójkę zwierząt, które na pierwszy rzut oka wydają się pochodzić z zupełnie innych światów:
- powolny **ślimak winniczek**, który sunie po mokrym liściu kapusty,
- zakopana w piasku na dnie rzeki **szczeżuja wielka**, zamknięta w dwóch twardych skorupkach,
- błyskotliwa **ośmiornica**, która w ułamku sekundy zmienia kolor skóry, umie odkręcić zakręcony słoik z przysmakiem i ucieka przed rekinem jak podwodna rakieta.

Choć trudno w to uwierzyć, wszystkie trzy należą do tego samego typu zwierząt – **mięczaków**! Po stawonogach to druga najliczniejsza grupa zwierząt na Ziemi (ponad 85 tysięcy opisanych gatunków). Jak przypomina lekcja [Bezkręgowce wokół nas](/lekcja/pp2025-sp-6-biologia/bezkregowce-rozpoznawanie), żaden mięczak nie ma kręgosłupa ani stawowych nóg, a jego ciało nie jest podzielone na pierścienie.

## Wspólny plan budowy mięczaków – miękkie ciało i wapienna osłona

```scene
model: biologia/mieczaki-trzy-gromady
title: 'Jeden plan budowy w trzech kształtach'
caption: 'Ślimak winniczek, szczeżuja wielka i ośmiornica „jak na prześwietleniu”. Ta sama część ciała ma u wszystkich trzech ten sam kolor. Rysunki schematyczne, nie w skali; narządy wewnętrzne uproszczone.'
height: 500
markers: false
start: steps
controls:
  - id: zwierze
    label: Zwierzę
    type: choice
    value: slimak
    options:
      - { value: slimak, label: ślimak }
      - { value: malz, label: małż }
      - { value: glowonog, label: głowonóg }
steps:
  - title: 'Ślimak winniczek od środka'
    text: 'Tak wygląda **ślimak winniczek** z boku, jak na prześwietleniu. Każda część wspólnego planu budowy ma swój kolor – ten sam u ślimaka, małża i głowonoga. Kolory objaśnia legenda pod rysunkiem.'
    state: { zwierze: slimak }
  - title: 'Głowa'
    text: 'Fioletowa **głowa** ma dwie pary czułków. Na końcach dłuższych są oczy, krótsze służą do dotyku i węchu. Na spodzie głowy leży otwór gębowy z tarką.'
    state: { zwierze: slimak }
    focus: glowa
  - title: 'Noga'
    text: 'Pomarańczowa **noga** to szeroka, płaska podeszwa. Przesuwają się po niej fale drobnych skurczów, a gruczoły w nodze wydzielają śluz.'
    state: { zwierze: slimak }
    focus: noga
  - title: 'Worek trzewiowy'
    text: 'Różowy **worek trzewiowy** mieści serce, jelito, nerki i narządy rozrodcze. U ślimaka jest skręcony razem z muszlą.'
    state: { zwierze: slimak }
    focus: worek-trzewiowy
  - title: 'Płaszcz i muszla'
    text: 'Zielony **płaszcz** okrywa worek trzewiowy i wydziela **muszlę**. W ostatnim skręcie muszli gęsto ukrwiona ściana jamy płaszczowej działa jak **płuco** – powietrze dostaje się do niej przez otwór oddechowy.'
    state: { zwierze: slimak }
    focus: plaszcz
  - title: 'Ten sam plan u małża'
    text: 'Jedna połówka muszli **szczeżui** jest zdjęta. Są noga w kształcie klina, worek trzewiowy i płaszcz wyścielający muszlę od środka. **Głowy nie ma** – został tylko otwór gębowy.'
    state: { zwierze: malz }
  - title: 'Ten sam plan u ośmiornicy'
    text: 'U **ośmiornicy** pomarańczowa noga zmieniła się w **8 ramion z przyssawkami** i **lejek**. Płaszcz jest grubym, umięśnionym workiem, a muszli nie ma wcale.'
    state: { zwierze: glowonog }
  - title: 'Twoja kolej'
    text: 'Przełączaj zwierzęta w menu **Zwierzę** i za każdym razem znajdź zielony płaszcz. U którego z trzech zwierząt płaszcz nie wytwarza muszli?'
    state: { zwierze: slimak }
parts:
  - id: glowa
    name: Głowa
    text: 'Mieści otwór gębowy i narządy zmysłów. Ślimak ma głowę z dwiema parami czułków, ośmiornica – dużą głowę z wielkimi oczami. Małż głowy nie ma.'
  - id: noga
    name: Noga
    text: 'Umięśniony narząd ruchu. U ślimaka to szeroka podeszwa, u małża – klin do zakopywania się, u ośmiornicy – ramiona z przyssawkami i lejek.'
  - id: worek-trzewiowy
    name: Worek trzewiowy
    text: 'Miękka część ciała z najważniejszymi narządami wewnętrznymi: sercem, jelitem, nerkami i narządami rozrodczymi.'
  - id: plaszcz
    name: Płaszcz
    text: 'Fałd skórny okrywający worek trzewiowy. Między nim a resztą ciała leży jama płaszczowa ze skrzelami albo płucem. Komórki płaszcza wydzielają muszlę.'
  - id: muszla
    name: Muszla
    text: 'Wapienna osłona wytworzona przez płaszcz. Ślimak ma jedną, spiralnie skręconą muszlę, małż – dwie połówki, ośmiornica nie ma muszli.'
  - id: skrzela
    name: Skrzela
    text: 'Narząd oddechowy małży i głowonogów, ukryty w jamie płaszczowej. Wybierz małża albo ośmiornicę, żeby je zobaczyć.'
  - id: syfony
    name: Syfony
    text: 'Dwa otwory utworzone z tyłu ciała małża przez brzegi płaszcza: dolnym (wpustowym) woda wpływa, górnym (wypustowym) wypływa.'
```

Mimo ogromnych różnic w wyglądzie ciało mięczaków opiera się na jednym wspólnym projekcie. Jest **miękkie, nieczłonowane i pokryte wilgotnym śluzem**, a w typowym planie wyróżnia się w nim cztery części:

- **Głowa** – mieści otwór gębowy oraz narządy zmysłów (oczy i czułki). Jest świetnie rozwinięta u ślimaków i głowonogów, natomiast **u małży uległa całkowitemu zanikowi**!
- **Worek trzewiowy** – miękka część ciała mieszcząca najważniejsze narządy wewnętrzne: serce, jelito, nerki i narządy rozrodcze.
- **Umięśniona noga** – narząd ruchu, który u każdej gromady mięczaków przybrał zupełnie inny kształt: od szerokiej „podeszwy” do pełzania, przez kopiący klin, aż po wieniec ramion z przyssawkami i odrzutowy lejek!
- **Płaszcz** – specjalny fałd skórny otaczający worek trzewiowy jak peleryna. Między płaszczem a resztą ciała tworzy się **jama płaszczowa**, w której ukryte są narządy oddechowe (skrzela lub płuco). To właśnie komórki płaszcza wydzielają węglan wapnia, budując twardą, ochronną **muszlę**.

```callout
kind: definicja
title: 'Płaszcz i muszla – duet ochronny'
text: '**Płaszcz** to fałd skórny okrywający worek trzewiowy mięczaka. U większości ślimaków i u wszystkich małży wytwarza wapienną **muszlę**, która chroni delikatne, miękkie ciało przed zębami drapieżników, urazami mechanicznymi, a u gatunków lądowych także przed utratą wody.'
```

## Trzy gromady – trzy zupełnie różne pomysły na życie

W obrębie mięczaków poznasz dziś trzy wielkie gromady: **ślimaki**, **małże** i **głowonogi**. Zobacz, jak każda z nich przekształciła wspólny plan budowy pod kątem swojego środowiska.

### 1. Ślimaki – zdobywcy lądów, rzek i mórz

Ślimaki to jedyne mięczaki, którym udało się wyjść z wody i podbić ląd! Żyją na łąkach, w lasach i ogrodach (**ślimak winniczek**, kolorowy **wstężyk gajowy**, bezmuszlowy **pomrowik** i **ślinik**), w wodach słodkich (np. **błotniarka stawowa**) oraz w morzach i oceanach.

- **Muszla:** zazwyczaj **jednoczęściowa, spiralnie skręcona** (w razie ataku ptaka lub suszy ślimak wciąga miękkie ciało do środka). U **ślimaków nagich** (np. pomrowika) muszla zanikła – dzięki temu łatwiej wciskają się w szczeliny pod korą i grudkami gleby, ale ponieważ nie mają skorupki chroniącej przed wysychaniem, muszą trzymać się wilgotnych miejsc.
- **Głowa i zmysły:** wyraźnie wyodrębniona; ślimaki lądowe mają dwie pary wysuwanych czułków – krótsze służą do dotyku i węchu, a na końcach dłuższych siedzą oczy.
- **Poruszanie się:** szeroka, płaska, silnie umięśniona **noga** przesuwa zwierzę falami drobnych skurczów. Gruczoły umieszczone w nodze wydzielają obfity **śluz**, który tworzy śliski dywanik – zmniejsza tarcie i chroni delikatną skórę przed ostrymi ziarenkami piasku czy krawędzią liścia.
- **Odżywianie:** w jamie gębowej ślimak ma **tarkę (radulę)** – twardą wstęgę poruszaną przez mięśnie i usianą setkami maleńkich, chitynowych ząbków. Działa jak miniaturowa tarka kuchenna: ślimak wysuwa ją i zeskrobuje kawałki liści, grzybów albo glony porastające kamienie.
- **Oddychanie:** ślimaki morskie oddychają **skrzelami**, natomiast lądowe oraz część słodkowodnych (np. błotniarka stawowa, która regularnie podpływa pod taflę wody po haust powietrza!) oddychają **płucem**, czyli gęsto ukrwioną ścianą jamy płaszczowej.

### 2. Małże – bezgłowe filtry wodnego dna

```scene
model: biologia/mieczaki-trzy-gromady
title: 'Jak małż filtruje wodę?'
caption: 'Szczeżuja z boku, lewa połówka muszli zdjęta. Niebieskie kropki to woda, żółte – drobiny pokarmu. Tempo przepływu i liczba drobin są umowne.'
height: 500
markers: false
start: steps
params: { zwierze: malz }
controls:
  - { id: podpisy, label: Podpisy, type: toggle, value: true }
steps:
  - title: 'Dwa syfony'
    text: 'Z tyłu ciała (po prawej) brzegi płaszcza tworzą dwa **syfony**: dolny – **wpustowy**, górny – **wypustowy**.'
    focus: syfony
  - title: 'Skrzela'
    text: 'W jamie płaszczowej wiszą duże **skrzela**. Pokrywają je miliony rzęsek, które poruszają się bez przerwy i napędzają przepływ wody.'
    focus: skrzela
  - title: 'Woda wpływa'
    text: 'Naciśnij **Filtruj**. Woda z drobinami pokarmu wpływa syfonem wpustowym, płynie pod skrzelami i przeciska się przez nie. Przy tym oddaje tlen do krwi.'
    state: { koniec: false }
  - title: 'Pokarm zostaje na skrzelach'
    text: 'Śledź żółte drobiny (gdy ruch stoi, naciśnij **Filtruj**). Lepki śluz na skrzelach je zatrzymuje, a rzęski przesuwają wzdłuż dolnego brzegu skrzeli aż do **otworu gębowego**.'
    state: { koniec: false }
  - title: 'Woda wypływa bez pokarmu'
    text: 'Woda, z której skrzela odcedziły pokarm, wypływa syfonem wypustowym. Licznik pod rysunkiem pokazuje, ile drobin dotarło do otworu gębowego.'
    state: { koniec: true }
  - title: 'Dlaczego małż nie ma głowy?'
    text: 'Pokarm sam przypływa z wodą, więc małż nie musi go wypatrywać ani gonić. Oczy, czułki i tarka nie byłyby mu potrzebne – ma tylko otwór gębowy.'
    state: { koniec: true }
    focus: glowa
  - title: 'Twoja kolej'
    text: 'Naciśnij **Filtruj** jeszcze raz i śledź jedną żółtą drobinę. Wymień po kolei, przez co przechodzi – od wejścia do małża aż do otworu gębowego.'
    state: { koniec: false }
parts:
  - id: syfony
    name: Syfony
    text: 'Dwa otwory utworzone przez brzegi płaszcza. Syfonem wpustowym (dolnym) woda wpływa, syfonem wypustowym (górnym) wypływa.'
  - id: skrzela
    name: Skrzela
    text: 'Duże, pokryte rzęskami i śluzem płaty w jamie płaszczowej. Pobierają tlen z wody i zatrzymują drobiny pokarmu.'
  - id: glowa
    name: Otwór gębowy (głowy brak)
    text: 'Małż nie ma głowy. Drobiny pokarmu zatrzymane na skrzelach trafiają prosto do otworu gębowego.'
  - id: noga
    name: Noga
    text: 'Klin, który małż wysuwa przez szczelinę między połówkami muszli, wbija w dno i wciąga za nim resztę ciała.'
  - id: plaszcz
    name: Płaszcz
    text: 'Wyściela obie połówki muszli od środka i wydziela muszlę. Z tyłu jego brzegi tworzą syfony.'
  - id: muszla
    name: Muszla
    text: 'Dwie połówki połączone na grzbiecie więzadłem. Zamykają je dwa mięśnie zwieracze (brązowe owale).'
  - id: worek-trzewiowy
    name: Worek trzewiowy
    text: 'Mieści serce, jelito, nerki i narządy rozrodcze.'
```

Małże są **wyłącznie wodne** – nigdy nie wyszły na ląd. W polskich rzekach i jeziorach żyją **szczeżuja wielka** oraz **skójka**, w Bałtyku i innych morzach **omułki**, a w bardziej słonych wodach morskich również **ostrygi**.

- **Muszla:** składa się z **dwóch połówek (klap)** połączonych na grzbiecie elastycznym więzadłem i zamykanych za pomocą bardzo mocnych **mięśni zwieraczy**. Gdy drapieżnik próbuje rozchylić skorupki, mięśnie zwieracze zaciskają muszlę jak imadło, a gdy się rozluźniają – elastyczne więzadło samo lekko uchyla klapy, żeby małż mógł pobierać wodę.
- **Brak głowy – dlaczego?** Małże prowadzą osiadły lub bardzo mało ruchliwy tryb życia: leżą zagrzebane w mule albo przytwierdzone do skał. Nie gonią ofiar i nie szukają aktywnie liści, więc oczy na głowie, czułki czy tarka byłyby dla nich zbędnym wydatkiem energii! Zamiast głowy postawiły na pancerną muszlę i potężny system filtrujący.
- **Noga:** ma kształt wąskiego **klina (toporka)**. Małż wysuwa ją przez szczelinę między klapami, wbija w piasek lub muł i powoli wciąga za nią resztę ciała, zakopując się w bezpiecznym dnie.
- **Oddychanie i odżywianie filtracyjne:** płaszcz małża tworzy z tyłu dwa rurkowate otworki zwane **syfonami**. Ruch milionów drobnych rzęsek na wielkich **skrzelach** wciąga wodę przez **syfon wpustowy**. Woda opływa skrzela, oddając tlen do krwi, a lepki śluz na skrzelach wyłapuje z niej mikroskopijne glony, bakterie i drobinki szczątków, przesuwając je prosto do otworu gębowego. Oczyszczona woda wypływa na zewnątrz przez **syfon wypustowy**. Jeden duży małż potrafi przefiltrować w ten sposób **kilkadziesiąt litrów wody dziennie**!

### 3. Głowonogi – drapieżni geniusze oceanów

Głowonogi (**ośmiornica**, **kałamarnica**, **mątwa**, **łodzik**) to **wyłącznie morskie**, zwinne i niezwykle sprawne drapieżniki. Pod względem inteligencji i szybkości nie mają sobie równych wśród bezkręgowców.

- **Muszla:** u większości dzisiejszych głowonogów **brak muszli zewnętrznej** – jedynym wyjątkiem jest egzotyczny **łodzik**, żyjący w pięknej, spiralnej muszli z komorami pełnymi gazu. U kałamarnicy i mątwy pod skórą grzbietu pozostała jedynie lekka, wewnętrzna płytka usztywniająca, a ośmiornica nie ma jej wcale! Brak ciężkiej skorupy pozwala im rozwijać wielkie prędkości, a ośmiornica potrafi przecisnąć całe ciało przez otwór szerokości swojego małego dzioba.
- **Noga przekształcona w dwa narzędzia:**
  1. Wieniec silnych **ramion (macek) z przyssawkami** wokół głowy (8 ramion u ośmiornicy, a 8 ramion i 2 dłuższe macki – razem 10 – u kałamarnicy i mątwy) – służą do chwytania krabów, ryb i krewetek oraz wkładania ich do otworu gębowego uzbrojonego w twardy, **rogowy dziób** przypominający dziób papugi!
  2. Mięśniowy **lejek** pod głową – służy do błyskawicznego **napędu odrzutowego**.
- **Zmysły, kamuflaż i zasłona dymna:** głowonogi oddychają **skrzelami** i mają znakomicie rozwinięty **układ nerwowy** (mózg stopniem złożoności dorównuje układowi nerwowemu części kręgowców!) oraz wielkie **oczy**, które budową i ostrością widzenia zadziwiająco przypominają oczy kręgowców. Ich skóra kryje tysiące komórek barwnikowych sterowanych przez układ nerwowy – dzięki temu ośmiornica i mątwa w ułamku sekundy zlewają się z kolorem i fakturą rafy czy piasku! A gdy kamuflaż zawiedzie, do akcji wkracza **gruczoł czernidłowy**.

```scene
model: biologia/mieczaki-trzy-gromady
title: 'Napęd odrzutowy ośmiornicy'
caption: 'Ośmiornica z boku, jak na prześwietleniu. Przycisk „Odrzut” pokazuje drogę wody: do jamy płaszczowej i na zewnątrz przez lejek. Ruch i tempo są umowne.'
height: 500
markers: false
start: steps
params: { zwierze: glowonog }
controls:
  - { id: czernidlo, label: Gruczoł czernidłowy, type: toggle, value: false }
steps:
  - title: 'Ośmiornica z boku'
    text: 'Za głową leży **płaszcz** – gruby, umięśniony worek. W środku są worek trzewiowy i **jama płaszczowa** ze **skrzelami**. Pod głową wystaje **lejek**.'
    state: { czernidlo: false, koniec: false }
  - title: 'Ramiona i lejek z nogi'
    text: 'Pomarańczowe są **ramiona** i **lejek** – obie te części powstały z nogi. Ośmiornica ma 8 ramion z przyssawkami.'
    state: { czernidlo: false, koniec: false }
    focus: noga
  - title: 'Nabranie wody'
    text: 'Naciśnij **Odrzut**. Najpierw mięśnie płaszcza się rozluźniają: płaszcz się rozszerza, a woda wpływa szczeliną przy głowie do jamy płaszczowej i opływa skrzela.'
    state: { czernidlo: false, koniec: false }
  - title: 'Strzał przez lejek'
    text: 'Potem mięśnie płaszcza gwałtownie się kurczą. Szczelina przy głowie się zamyka, więc woda ma tylko jedno wyjście – wąski lejek. Strumień leci w prawo, a ośmiornica rusza w przeciwną stronę.'
    state: { czernidlo: false, koniec: true }
  - title: 'Chmura z gruczołu czernidłowego'
    text: 'Razem z wodą ośmiornica może wyrzucić przez lejek ciemną ciecz z **gruczołu czernidłowego**. Chmura zostaje w miejscu i zasłania odpływające zwierzę.'
    state: { czernidlo: true, koniec: true }
  - title: 'Twoja kolej'
    text: 'Naciśnij **Odrzut** z wyłączonym, a potem z włączonym **gruczołem czernidłowym**. W którą stronę płynie woda, a w którą zwierzę? Co widzi drapieżnik, który płynie od prawej?'
    state: { czernidlo: false, koniec: false }
parts:
  - id: plaszcz
    name: Płaszcz
    text: 'Gruby, umięśniony worek. Gdy mięśnie się rozluźniają, jama płaszczowa nabiera wody; gdy się kurczą, wyrzucają ją przez lejek.'
  - id: noga
    name: Ramiona i lejek
    text: 'Przekształcona noga: 8 ramion z przyssawkami do chwytania zdobyczy i lejek do napędu odrzutowego.'
  - id: glowa
    name: Głowa
    text: 'Duża głowa z wielkimi oczami. Mieści otwór gębowy z rogowym dziobem i bardzo rozwinięty układ nerwowy.'
  - id: skrzela
    name: Skrzela
    text: 'Leżą w jamie płaszczowej. Woda, która do niej wpływa, opływa skrzela i oddaje im tlen.'
  - id: worek-trzewiowy
    name: Worek trzewiowy
    text: 'Mieści narządy wewnętrzne, a w nim gruczoł czernidłowy z przewodem prowadzącym do lejka.'
  - id: muszla
    name: Muszla
    text: 'Ośmiornica nie ma muszli – ani zewnętrznej, ani wewnętrznej płytki.'
```

```steps
title: 'Jak ucieka ośmiornica? Napęd odrzutowy i zasłona dymna krok po kroku'
steps:
  - icon: 💧
    title: '1. Nabranie wody do jamy płaszczowej'
    text: 'Mięśnie grubego, elastycznego płaszcza rozluźniają się, a jama płaszczowa napełnia się chłodną wodą morską (przy okazji woda opływa skrzela i dostarcza tlenu).'
  - icon: 💨
    title: '2. Gwałtowny skurcz i strzał przez lejek'
    text: 'Gdy zbliża się rekin lub murena, mięśnie płaszcza kurczą się błyskawicznie. Woda zostaje wyrzucona pod dużym ciśnieniem przez wąski, ruchomy **lejek** – dokładnie tak, jak powietrze uciekające z nadmuchanego, puszczonego balonika!'
  - icon: 🚀
    title: '3. Odrzut w przeciwną stronę'
    text: 'Strumień wody wypchnięty przez lejek nadaje głowonogowi potężny pęd w przeciwnym kierunku. Kałamarnice potrafią w ten sposób wyskoczyć wręcz nad powierzchnię oceanu.'
  - icon: 🖤
    title: '4. Chmura z gruczołu czernidłowego'
    text: 'Równocześnie głowonóg uwalnia do lejka ciemną ciecz z **gruczołu czernidłowego**. W wodzie tworzy się gęsta, ciemna „zasłona dymna” (czasem przypominająca kształtem samą ośmiornicę!), która dezorientuje drapieżnika i blokuje jego węch, dając mięczakowi cenne sekundy na ucieczkę.'
done: 'Mechanizm odrzutowy opanowany!'
```

## Trzy gromady mięczaków – porównanie

| cecha | ślimaki | małże | głowonogi |
|---|---|---|---|
| **środowisko życia** | lądy, wody słodkie i morza | wyłącznie wody (słodkie i słone) | wyłącznie morza i oceany |
| **głowa i zmysły** | wyraźna głowa z czułkami i oczami | **brak głowy** i brak czułków | duża głowa, świetne oczy, bardzo rozwinięty układ nerwowy |
| **muszla** | zwykle jednoczęściowa, spiralna (u nagich brak) | **dwuklapowa**, spięta mięśniami zwieraczami | brak zewnętrznej (wyjątek: łodzik); u kałamarnicy/mątwy szczątkowa płytka w środku |
| **noga i ruch** | szeroka noga pełzająca po warstwie śluzu | noga jak klin do zagrzebywania się w dnie | przekształcona w **ramiona z przyssawkami** oraz **lejek** (napęd odrzutowy) |
| **oddychanie** | płuco (lądowe i część słodkowodnych) lub skrzela (morskie) | skrzela | skrzela |
| **odżywianie i tryb życia** | roślinożerne, wszystkożerne lub drapieżne; zeskrobują pokarm **tarką (radulą)** | **filtratory** (wciągają wodę przez syfony i odcedzają mikroskopijny pokarm na skrzelach) | aktywne, szybkie **drapieżniki** (ramiona z przyssawkami + rogowy dziób) |
| **przykłady** | winniczek, wstężyk, błotniarka stawowa, pomrowik | szczeżuja wielka, skójka, omułek, ostryga | ośmiornica, kałamarnica, mątwa, łodzik |

## Znaczenie mięczaków w przyrodzie i dla człowieka

Choć mięczaki często kryją się pod kamieniami, na dnie rzek albo w głębinach oceanu, wykonują dla przyrody i ludzi niezwykle ważną pracę:

- **Naturalne oczyszczalnie wody.** Małże filtrują każdego dnia miliardy litrów wody w rzekach, jeziorach i morzach, usuwając z niej zawiesinę i nadmiar glonów. Co więcej, ponieważ są niezwykle wrażliwe na zanieczyszczenia i przy pogorszeniu jakości wody natychmiast zamykają muszle, w wielu polskich miastach (np. w stacjach uzdatniania wody pitnej) **małże słodkowodne – takie jak skójki – pracują jako żywy system biomonitoringu!** Czujniki przyczepione do ich skorupek sprawdzają stopień otwarcia muszli: jeśli kilka małży naraz zamknie skorupki, komputer natychmiast ostrzega pracowników wodociągów!
- **Ogniwo łańcuchów pokarmowych i sprzątanie resztek.** Ślimaki zjadają opadłe liście, glony i gnijące szczątki roślin, a same stanowią ważny pokarm dla ptaków (np. drozdów rozbijających muszle o kamienie), jeży, ropuch i ryb. W oceanach kałamarnice i ośmiornice są ważnym pożywieniem delfinów i fok, a dla wielkich waleni – zwłaszcza **kaszalotów** – stanowią główny pokarm.
- **Szkodniki upraw i ogrodów.** Niektóre ślimaki roślinożerne – zwłaszcza ślimaki nagie, takie jak szybko rozprzestrzeniający się w Polsce **ślinik luzytański** czy **pomrowik** – potrafią w jedną wilgotną noc zniszczyć młode grządki sałaty, truskawek i kwiatów.
- **Źródło żywności (owoce morza).** Dla ludzi na całym świecie ostrygi, omułki, kalmary (kałamarnice) i ośmiornice – a w części krajów europejskich także ślimaki winniczki – są cenionym pożywieniem bogatym w białko i mikroelementy.
- **Perły i masa perłowa.** Wewnętrzna, lśniąca warstwa muszli niektórych małży (np. morskich perłopławów) to **masa perłowa**, używana do wyrobu biżuterii i przedmiotów ozdobnych. Te same małże wytwarzają cenne **perły**.

```callout
kind: ciekawostka
title: 'Jak naprawdę powstaje perła?'
text: 'Perła nie jest „klejnotem dla ozdoby”, lecz sposobem obrony małża przed podrażnieniem! Gdy między twardą muszlę a miękki, delikatny płaszcz dostanie się drobne ciało obce (np. mikroskopijny pasożyt albo ziarenko piasku), małż nie potrafi go wypłukać. Komórki płaszcza otaczają więc intruza kolejnymi, cieniutkimi i idealnie gładkimi warstwami lśniącej **masy perłowej**, aby nie kaleczył tkanek. Po kilku latach z takiego „opatrunku” powstaje piękna, gładka perła.'
```

## Poćwicz rozpoznawanie i przystosowania mięczaków

```match
title: 'Połącz cechę lub narząd z odpowiednią grupą mięczaków i funkcją'
pairs:
  - { left: 'tarka (radula)', right: 'ślimaki – pokryta ząbkami wstęga do zeskrobywania roślin i glonów' }
  - { left: 'syfony i skrzela filtrujące', right: 'małże – wciąganie wody i odcedzanie z niej mikroskopijnego pokarmu' }
  - { left: 'dwuklapowa muszla z mięśniami zwieraczami', right: 'małże – twarda osłona zamykana jak imadło w razie zagrożenia' }
  - { left: 'ramiona z przyssawkami i rogowy dziób', right: 'głowonogi – chwytanie i rozdrabnianie zdobyczy w oceanie' }
  - { left: 'lejek i gruczoł czernidłowy', right: 'głowonogi – ucieczka napędem odrzutowym za zasłoną dymną' }
  - { left: 'szeroka noga z gruczołami śluzowymi', right: 'ślimaki – pełzanie po gładkim dywaniku śluzu na lądzie i w wodzie' }
```

```reveal
title: 'Zagadka biologiczna 1 – dlaczego małż obywa się bez głowy, a ośmiornica ma świetne oczy?'
prompt: 'Szczeżuja wielka i ośmiornica należą do tego samego typu mięczaków, a jednak szczeżuja w ogóle nie ma głowy, natomiast ośmiornica ma dużą głowę, znakomite oczy i bardzo rozwinięty mózg. Wyjaśnij ten kontrast, odwołując się do **trybu życia** obu zwierząt.'
hint: 'Porównaj, w jaki sposób oba mięczaki zdobywają pokarm i jak często zmieniają miejsce pobytu.'
answer: '**Szczeżuja (małż)** prowadzi osiadły, mało ruchliwy tryb życia na dnie zbiornika i odżywia się przez **filtrację** – wciąga wodę przez syfony i wyłapuje z niej mikroskopijny pokarm. Nie poluje ani nie musi szukać drogi, więc głowa z oczami i czułkami nie jest jej potrzebna. **Ośmiornica (głowonóg)** jest szybkim, aktywnym **drapieżnikiem** – musi wypatrzyć ofiarę i wroga, zaplanować atak, błyskawicznie zmienić barwę skóry i sterować ośmioma ramionami, dlatego potrzebuje znakomitych oczu i sprawnego układu nerwowego.'
```

```reveal
title: 'Zagadka biologiczna 2 – żywi strażnicy wody pitnej'
prompt: 'W niektórych stacjach uzdatniania wody pitnej w specjalnych zbiornikach z wodą rzeczną żyją małże z przyklejonymi do skorupek miniaturowymi czujnikami. Wyjaśnij, w jaki sposób biologia małża pozwala wykorzystać go do kontrolowania czystości wody.'
hint: 'Przypomnij sobie, jak małż pobiera wodę i jak reaguje na niebezpieczeństwo lub drażniące substancje.'
answer: 'Małże cały czas otwierają lekko muszlę, aby pobierać i **filtrować wodę** przez syfony. Są niezwykle wrażliwe na chemiczne zanieczyszczenia – gdy w wodzie pojawią się szkodliwe substancje, małże natychmiast zamykają dwuklapową muszlę za pomocą mięśni zwieraczy. Czujniki wykrywają jednoczesne zamknięcie kilku małży i natychmiast alarmują pracowników wodociągów, zanim zanieczyszczona woda trafi do kranów.'
```

## Sprawdź się

```quiz
title: 'Pięć pytań o ślimaki, małże i głowonogi'
questions:
  - question: 'Która część ciała mięczaka tworzy ochronny fałd okrywający worek trzewiowy i u większości gatunków wytwarza wapienną muszlę?'
    options:
      - text: 'Tarka (radula).'
        feedback: 'Tarka znajduje się w jamie gębowej ślimaków i służy do zeskrobywania pokarmu.'
      - text: 'Siodełko.'
        feedback: 'Siodełko występuje u pierścienic (np. dżdżownicy), a nie u mięczaków.'
      - text: 'Płaszcz.'
        correct: true
      - text: 'Chitynowy pancerz zewnętrzny.'
        feedback: 'Chitynowy oskórek z członowanymi odnóżami to cecha stawonogów, nie mięczaków.'
    explanation: 'Płaszcz to fałd skórny otaczający worek trzewiowy; jego komórki wydzielają związki wapnia budujące muszlę.'
  - question: 'Które zdanie **prawidłowo** opisuje budowę i tryb życia **ślimaków**?'
    options:
      - text: 'Mają wyraźną głowę z czułkami, szeroką nogę wydzielającą śluz i tarkę do zeskrobywania pokarmu; żyją na lądzie, w wodach słodkich i w morzach.'
        correct: true
      - text: 'Żyją wyłącznie w morzach i poruszają się za pomocą napędu odrzutowego.'
        feedback: 'To cechy głowonogów; ślimaki są jedyną gromadą mięczaków, która podbiła również ląd.'
      - text: 'Nie mają głowy ani czułków, a pokarm odcedzają z wody za pomocą dwóch syfonów.'
        feedback: 'Tak żyją małże, nie ślimaki.'
      - text: 'Ślimaki nagie (jak pomrowik) należą do pierścienic, ponieważ nie mają muszli.'
        feedback: 'Ślimak nagi to wciąż mięczak – ma gładkie, nieczłonowane ciało, wyraźną głowę z czułkami i tarkę.'
    explanation: 'Ślimaki wyróżniają się głową z czułkami, szeroką nogą, tarką (radulą) oraz najczęściej jednoczęściową, spiralną muszlą (która u gatunków nagich zanikła).'
  - question: 'Po których cechach natychmiast rozpoznasz **małża** (np. szczeżuję wielką lub omułka)?'
    options:
      - text: 'Po 8 ramionach z przyssawkami oraz rogowym dziobie na głowie.'
        feedback: 'To opis ośmiornicy, czyli głowonoga.'
      - text: 'Po 10 członowanych nogach krocznych i dwóch parach czułków.'
        feedback: 'To opis dużego skorupiaka (np. raka lub kraba).'
      - text: 'Po spiralnie skręconej jednoczęściowej muszli i dwóch parach czułków z oczami.'
        feedback: 'Tak wygląda lądowy ślimak, np. winniczek.'
      - text: 'Po dwuklapowej muszli, całkowitym braku głowy, klinowatej nodze i filtrowaniu wody przez syfony.'
        correct: true
    explanation: 'Małże to wyłącznie wodne filtratory osłonięte dwuklapową muszlą, pozbawione głowy i zaopatrzone w syfony oraz wielkie skrzela.'
  - question: 'W jakie narządy przekształciła się mięśniowa **noga** u **głowonogów** (ośmiornicy, kałamarnicy, mątwy)?'
    options:
      - text: 'W szeroką podeszwę ślizgającą się po śluzie i wapienne wieczko.'
        feedback: 'Szeroką podeszwę do pełzania mają ślimaki.'
      - text: 'W wieniec ramion z przyssawkami wokół otworu gębowego oraz lejek do napędu odrzutowego.'
        correct: true
      - text: 'W trzy pary członowanych odnóży pływnych i parę skrzydeł.'
        feedback: 'Członowane odnóża i skrzydła to cechy owadów (stawonogów).'
      - text: 'W mięśnie zwieracze zamykające dwie połówki muszli.'
        feedback: 'Mięśnie zwieracze utrzymują zamkniętą dwuklapową muszlę małży.'
    explanation: 'U głowonogów noga przekształciła się w ramiona (macki) z przyssawkami do chwytania zdobyczy oraz w lejek wyrzucający strumień wody w napędzie odrzutowym.'
  - question: 'Zaznacz **wszystkie** prawdziwe informacje o znaczeniu mięczaków w przyrodzie i dla człowieka.'
    multiple: true
    options:
      - text: 'Wszystkie mięczaki żyją wyłącznie na dnie słonych oceanów i nie występują w polskich rzekach ani ogrodach.'
        feedback: 'W Polsce żyje wiele lądowych i słodkowodnych ślimaków (winniczek, błotniarka) oraz słodkowodnych małży (szczeżuja, skójka).'
      - text: 'Małże oczyszczają rzeki i jeziora poprzez filtrowanie wody, a nawet pomagają kontrolować jakość wody w stacjach wodociągowych.'
        correct: true
      - text: 'Perła powstaje wtedy, gdy płaszcz małża otacza ciało obce (np. drobny pasożyt lub ziarenko piasku) kolejnymi warstwami masy perłowej.'
        correct: true
      - text: 'Mięczaki są ważnym ogniwem łańcuchów pokarmowych oraz cenionymi owocami morza, ale niektóre ślimaki nagie (np. ślinik luzytański) bywają szkodnikami upraw.'
        correct: true
    explanation: 'Mięczaki oczyszczają wody, stanowią pokarm wielu zwierząt i ludzi, dostarczają pereł i masy perłowej, a część ślimaków lądowych wyrządza szkody w ogrodach.'
```

## Podsumowanie

- **Mięczaki** mają miękkie, nieczłonowane ciało pokryte śluzem; ich wspólny plan budowy obejmuje **głowę** (brak u małży), **worek trzewiowy**, umięśnioną **nogę** oraz **płaszcz**, który zwykle wytwarza wapienną **muszlę**.
- **Ślimaki** (winniczek, błotniarka, pomrowik) opanowały lądy i wody; mają wyraźną głowę z czułkami, szeroką nogę pełzającą po śluzie, **tarkę (radulę)** do zeskrobywania pokarmu i zazwyczaj jednoczęściową, spiralną muszlę.
- **Małże** (szczeżuja, skójka, omułek, ostryga) są wyłącznie wodnymi **filtratorami**: mają **dwuklapową muszlę**, **nie mają głowy**, zakopują się klinowatą nogą i odcedzają mikroskopijny pokarm z wody za pomocą **syfonów** i skrzeli.
- **Głowonogi** (ośmiornica, kałamarnica, mątwa, łodzik) to zwinne, morskie drapieżniki o świetnie rozwiniętym układzie nerwowym i oczach; ich noga przekształciła się w **ramiona z przyssawkami** oraz **lejek odrzutowy**, a w obronie pomaga kamuflaż i **gruczoł czernidłowy**.
- Mięczaki są naturalnymi filtrami oczyszczającymi wody (i żywymi czujnikami w wodociągach), ważnym ogniwem sieci pokarmowych, źródłem owoców morza oraz **pereł** i masy perłowej, choć niektóre ślimaki nagie niszczą uprawy.
