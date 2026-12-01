---
title: "Kwasy i wodorotlenki w praktyce: od kuchni do przemysłu"
requirements: ["VI.3"]
minutes: 45
status: szkic
goals:
  - 'wymienisz najważniejsze zastosowania sześciu kwasów: HNO₃, H₂SO₄, H₂CO₃, H₃PO₄, CH₃COOH i HCl(aq),'
  - 'wymienisz najważniejsze zastosowania trzech wodorotlenków: NaOH, Ca(OH)₂ i Mg(OH)₂,'
  - 'powiążesz właściwości wybranych kwasów i wodorotlenków z ich zastosowaniami oraz zasadami bezpiecznego obchodzenia się z nimi.'
keywords: [zastosowania kwasów, zastosowania wodorotlenków, soda kaustyczna, wapno gaszone, woda wapienna, mleczko magnezowe, ocet, kwas żołądkowy, bezpieczeństwo chemiczne]
---

## Z laboratorium prosto do Twojego domu

Kiedy słyszysz nazwy „kwas chlorowodorowy”, „kwas siarkowy(VI)” czy „wodorotlenek sodu”, przed oczami mogą od razu stanąć szklane butelki z ostrzegawczymi etykietami. Łatwo odnieść wrażenie, że to substancje zarezerwowane wyłącznie dla naukowców w białych fartuchach.

Tymczasem już dziś – od rana do wieczora – korzystasz ze skutków pracy niemal wszystkich dziewięciu związków z tej lekcji! Jeden z nich właśnie działa w Twoim żołądku, drugi sprawia, że woda gazowana przyjemnie musuje, trzeci napędza rozrusznik w rodzinnym samochodzie, czwarty pomógł wyprodukować kartki Twojego zeszytu, a piąty może przynieść ulgę przy zgadze. Sprawdźmy, gdzie spotykamy sześć kluczowych kwasów i trzy najważniejsze wodorotlenki.

## Sześć kwasów w akcji

Zanim poznasz zastosowania, zobacz, co każdy z tych związków robi w wodzie – od tego w dużej mierze zależy, do czego służy.

```scene
model: chemia/dysocjacja
title: 'Co robi w wodzie, do tego służy'
caption: 'Modele kwasów i wodorotlenków z lekcji. Przełącz „W wodzie” i obserwuj, czy związek rozpada się na jony i jak mocno. Wielkości drobin są umowne; znak ostrzegawczy dotyczy substancji stężonych.'
height: 440
params: { jony: true, rownanie: true }
controls:
  - id: zwiazek
    label: Związek
    type: choice
    options: [{ value: hcl, label: 'HCl' }, { value: hno3, label: 'HNO₃' }, { value: h2so4, label: 'H₂SO₄' }, { value: h2co3, label: 'H₂CO₃' }, { value: h3po4, label: 'H₃PO₄' }, { value: ch3cooh, label: 'CH₃COOH' }, { value: naoh, label: 'NaOH' }, { value: caoh2, label: 'Ca(OH)₂' }, { value: mgoh2, label: 'Mg(OH)₂' }]
  - { id: rozpad, label: W wodzie, type: toggle, value: false }
steps:
  - title: Chlorowodór w wodzie
    text: 'Gazowy chlorowodór rozpuszczony w wodzie rozpada się na jony $\text{H}^+$ i $\text{Cl}^-$ – powstaje **kwas solny**. Rozcieńczony (ok. $0{,}4$–$0{,}5\%$) pracuje w Twoim żołądku, stężony jest żrący.'
    state: { zwiazek: hcl, rozpad: true }
  - title: Dwa kationy wodoru
    text: 'Kwas siarkowy(VI) oddaje w wodzie **dwa** jony $\text{H}^+$. Roztwór pełen jonów przewodzi prąd – dlatego jest elektrolitem w akumulatorach samochodowych. Stężony jest skrajnie żrący.'
    state: { zwiazek: h2so4, rozpad: true }
    focus: wodor
  - title: Słaby i nietrwały
    text: 'Kwas węglowy rozpada się na jony tylko w części i łatwo rozkłada się na wodę i $\text{CO}_2$. Bez znaku ostrzegawczego – to on musuje w wodzie gazowanej.'
    state: { zwiazek: h2co3, rozpad: true }
    focus: rownanie
  - title: Kwas z kuchennej szafki
    text: 'Kwas octowy też jest słaby, a w occie spożywczym jest go tylko $6$–$10\%$. Taki roztwór bezpiecznie konserwuje ogórki i usuwa kamień z czajnika.'
    state: { zwiazek: ch3cooh, rozpad: true }
  - title: Soda kaustyczna
    text: '$\text{NaOH}$ bardzo dobrze rozpuszcza się w wodzie i daje mnóstwo jonów $\text{OH}^-$. Rozpuszcza tłuszcze i białka (mydło, udrażnianie rur) – ale tak samo niszczy skórę.'
    state: { zwiazek: naoh, rozpad: true }
    focus: piktogram
  - title: Woda wapienna
    text: '$\text{Ca(OH)}_2$ rozpuszcza się słabo. Jego klarowny roztwór – **woda wapienna** – mętnieje pod wpływem $\text{CO}_2$. Wapno gaszone drażni skórę i może uszkodzić oczy.'
    state: { zwiazek: caoh2, rozpad: true }
  - title: Twoja kolej
    text: 'Wsyp do wody $\text{Mg(OH)}_2$, a potem $\text{NaOH}$. Czym się różnią i dlaczego ma to znaczenie dla leku na zgagę? Sprawdzisz to w zadaniu problemowym 1.'
    state: { zwiazek: mgoh2, rozpad: true }
parts:
  - id: wodor
    name: Wodór kwasowy
    text: 'Atomy wodoru, które w wodzie odrywają się jako kationy $\text{H}^+$. To one nadają roztworom kwasów kwaśny smak i odczyn.'
  - id: reszta
    name: Reszta kwasowa
    text: 'Część cząsteczki kwasu, która zostaje po oderwaniu wodoru – w wodzie jako anion. Z niej powstaje potem nazwa soli.'
  - id: metal
    name: Kation metalu
    text: 'W wodorotlenku jon dodatni. Liczba przy plusie to ładunek równy wartościowości metalu.'
  - id: grupa-oh
    name: Aniony wodorotlenkowe
    text: 'Jony $\text{OH}^-$. Im więcej ich w roztworze, tym silniej zasadowy i bardziej żrący jest roztwór.'
  - id: woda
    name: Zlewka z wodą
    text: 'W wodzie kwasy i rozpuszczalne wodorotlenki rozpadają się na jony (dysocjacja elektrolityczna).'
  - id: rownanie
    name: Równanie dysocjacji
    text: 'Zapis rozpadu na jony, z $\text{H}_2\text{O}$ nad strzałką. Pod spodem uwaga o tym, jak mocno związek dysocjuje albo jak się rozpuszcza.'
  - id: piktogram
    name: Substancja żrąca
    text: 'Znak na etykietach stężonych kwasów i wodorotlenków. Pracuje się z nimi w okularach ochronnych i rękawicach, a kwas zawsze wlewa się do wody.'
```

### 1. Kwas chlorowodorowy (solny) HCl(aq) – strażnik w żołądku i pogromca rdzy
- **W organizmie człowieka:** Sok żołądkowy zawiera rozcieńczony (ok. 0,4–0,5%) kwas chlorowodorowy! Zabija on większość groźnych bakterii dostających się z pokarmem oraz uaktywnia enzymy trawiące białka (pepsynę). Ściany żołądka chroni przed nim gruba warstwa zasadowego śluzu.
- **W przemyśle i gospodarstwie:** Służy do oczyszczania (trawienia) powierzchni metali z rdzy przed cynkowaniem lub lutowaniem, do usuwania twardego kamienia kotłowego z instalacji oraz do produkcji tworzyw sztucznych (np. PCW), barwników i leków.

### 2. Kwas azotowy(V) HNO₃ – paliwo dla rolnictwa
- **Nawozy azotowe:** Największa część produkowanego na świecie $\text{HNO}_3$ trafia do produkcji nawozów sztucznych (np. saletry amonowej i potasowej), bez których współczesne rolnictwo nie wyżywiłoby miliardów ludzi.
- **Przemysł chemiczny:** Wykorzystywany do produkcji **barwników**, **leków**, lakierów, tworzyw sztucznych oraz materiałów wybuchowych używanych w górnictwie i przy wyburzeniach.
- **Właściwość ostrzegawcza:** Stężony $\text{HNO}_3$ jest silnie żrący i w kontakcie z białkiem (także ze skórą!) pozostawia trwałe, żółte plamy.

### 3. Kwas siarkowy(VI) H₂SO₄ – „król przemysłu chemicznego”
- **Akumulatory samochodowe:** Roztwór kwasu siarkowego(VI) o stężeniu ok. 30–37% pełni rolę elektrolitu w akumulatorach kwasowo-ołowiowych, które dostarczają prąd do uruchomienia silnika.
- **Przemysł wielkotonażowy:** Produkcja nawozów sztucznych (np. superfosfatu), **detergentów** i proszków do prania, barwników, leków, papieru i włókien sztucznych oraz **oczyszczanie (rafinacja) olejów** i produktów ropy naftowej.
- **Silna higroskopijność:** Stężony $\text{H}_2\text{SO}_4$ zachłannie pochłania parę wodną z otoczenia, dlatego w laboratoriach służy do osuszania gazów (a na papierze lub cukrze powoduje zwęglenie, wyrywając z nich wodę!).

### 4. Kwas węglowy H₂CO₃ – tajemnica bąbelków
- **Woda gazowana i napoje musujące:** Kwas węglowy powstaje, gdy pod wysokim ciśnieniem wtłoczymy do wody tlenek węgla(IV) ($\text{CO}_2$). Nadaje wodzie orzeźwiający, lekko kwaskowaty smak i naturalnie spowalnia rozwój bakterii.
- **Nietrwałość w praktyce:** Zaraz po odkręceniu zakrętki ciśnienie spada – nietrwały kwas rozpada się z powrotem na wodę i ulatujący gaz $\text{CO}_2$. To właśnie dlatego „wywietrzała” woda gazowana traci bąbelki i smakuje łagodniej.

### 5. Kwas fosforowy(V) H₃PO₄ – od napoju cola po odrdzewiacze
- **Przemysł spożywczy:** Jako bezpieczny w małych dawkach **regulator kwasowości E338** nadaje ostry, kwaskowaty smak popularnym napojom typu cola.
- **Odrdzewiacze:** Wchodzi w skład preparatów do usuwania rdzy ze stali – nie tylko rozpuszcza nalot, lecz także tworzy na metalu cienką warstwę ochronną spowalniającą dalsze rdzewienie.
- **Rolnictwo i stomatologia:** Służy do wytwarzania **nawozów fosforowych** oraz specjalistycznych żeli dentystycznych, które przygotowują powierzchnię zęba przed założeniem plomby.

### 6. Kwas octowy (etanowy) CH₃COOH – król kuchennej szafki
- **Ocet spożywczy (6–10%):** Niezbędny jako przyprawa oraz środek do **konserwowania przetworów** (ogórki konserwowe, papryka, marynowane grzyby) – kwaśne środowisko blokuje psucie się żywności przez mikroorganizmy.
- **Domowy odkamieniacz:** Rozcieńczony ocet znakomicie i niedrogo usuwa biały kamień z czajnika, pralki i kranów.
- **Przemysł:** Surowiec do produkcji leków (np. aspiryny), tworzyw sztucznych, włókien i rozpuszczalników.

## Trzy wodorotlenki w akcji

### 7. Wodorotlenek sodu NaOH – soda kaustyczna (żrąca)
- **Mydło i detergenty:** Kluczowy składnik produkcji **mydeł twardych** (reaguje z tłuszczami roślinnymi lub zwierzęcymi) oraz silnych środków odtłuszczających.
- **Udrażnianie rur:** Granulki i żele do przetykania zatkanych zlewów zawierają właśnie $\text{NaOH}$ – rozpuszcza on osady z tłuszczu oraz białka (np. włosy).
- **Papiernictwo i przemysł:** Niezastąpiony przy produkcji papieru (pomaga oddzielić celulozę od drewna), sztucznego jedwabiu, szkła wodnego i aluminium.

### 8. Wodorotlenek wapnia Ca(OH)₂ – wapno gaszone i woda wapienna
- **Budownictwo:** Główny składnik tradycyjnych **zapraw murarskich i tynków**. Świeża zaprawa pochłania z powietrza $\text{CO}_2$ i powoli zamienia się w twardy węglan wapnia – dzięki temu mury stoją setki lat!
- **Sadownictwo i rolnictwo:** Zawiesina wapna gaszonego (tzw. mleko wapienne) służy do **bielenia pni drzew owocowych** zimą i wczesną wiosną (biały kolor odbija słońce i chroni korę przed pękaniem) oraz do odkwaszania zbyt kwaśnych gleb.
- **Laboratorium:** Klarowny wodny roztwór $\text{Ca(OH)}_2$, czyli **woda wapienna**, to klasyczny odczynnik do **wykrywania dwutlenku węgla** – pod wpływem $\text{CO}_2$ natychmiast mętnieje!

### 9. Wodorotlenek magnezu Mg(OH)₂ – łagodny pomocnik w apteczce
- **Leki na nadkwasotę i zgagę:** Zawiesina wodorotlenku magnezu w wodzie to tzw. **mleczko magnezowe**. Ponieważ $\text{Mg(OH)}_2$ bardzo słabo rozpuszcza się w wodzie, działa łagodnie i nie parzy przełyku jak żrący $\text{NaOH}$ – bezpiecznie zobojętnia nadmiar kwasu solnego w żołądku.
- **Dodatki uniepalniające:** Dodaje się go do osłon kabli elektrycznych i tworzyw sztucznych. Podczas pożaru rozkłada się z wydzieleniem pary wodnej, która schładza płomień i ogranicza zadymienie. Służy też do oczyszczania kwaśnych ścieków przemysłowych.

## Wielkie zestawienie dziewięciu związków

| Substancja | Nazwa potoczna / handlowa | Najważniejsze zastosowania | Poziom ostrożności |
|---|---|---|---|
| $\text{HCl(aq)}$ | kwas solny | kwas żołądkowy, trawienie metali, odkamienianie, produkcja PCW | stężony – silnie żrący i drażniący |
| $\text{HNO}_3$ | – | nawozy azotowe, barwniki, leki, materiały wybuchowe | stężony – silnie żrący i utleniający |
| $\text{H}_2\text{SO}_4$ | olej witriolowy (dawniej) | akumulatory samochodowe, nawozy, detergenty, oczyszczanie olejów | stężony – skrajnie żrący i higroskopijny |
| $\text{H}_2\text{CO}_3$ | – | woda gazowana i napoje musujące | bezpieczny (słaby, nietrwały) |
| $\text{H}_3\text{PO}_4$ | dodatek E338 | napoje typu cola, odrdzewiacze, nawozy fosforowe, stomatologia | stężony – żrący; rozcieńczony w żywności |
| $\text{CH}_3\text{COOH}$ | ocet (roztwór 6–10%) | konserwowanie przetworów, przyprawa, odkamienianie czajnika | stężony – żrący; ocet kuchenny bezpieczny |
| $\text{NaOH}$ | soda kaustyczna (żrąca) | produkcja mydła, udrażnianie rur, papiernictwo | bardzo silnie żrący! |
| $\text{Ca(OH)}_2$ | wapno gaszone, woda wapienna | zaprawy murarskie, bielenie pni drzew, wykrywanie $\text{CO}_2$ | drażniący dla oczu i skóry |
| $\text{Mg(OH)}_2$ | mleczko magnezowe | leki na zgagę i nadkwasotę, dodatki uniepalniające | łagodny, bezpieczny w lekach |

## Bezpieczeństwo przede wszystkim – zasady, które chronią zdrowie

```scene
model: chemia/skala-ph-i-zobojetnianie
title: 'Końce skali pH – tam trzeba uważać'
caption: 'Typowe wartości pH produktów z lekcji (kropki na skali). Znak substancji żrącej pojawia się przy bardzo niskim i bardzo wysokim pH. Liczby jonów w lupie są umowne.'
height: 460
params: { widok: skala, wskaznik: papierek }
controls:
  - { id: ph, label: pH roztworu, type: slider, min: 0, max: 14, step: 0.5, value: 7 }
steps:
  - title: Kwas w żołądku
    text: 'Sok żołądkowy z rozcieńczonym $\text{HCl}$ ma pH ok. $1{,}5$ – tak kwaśny roztwór jest żrący. Ścianę żołądka chroni gruba warstwa śluzu.'
    state: { ph: 1.5 }
    focus: piktogram
  - title: Ocet i cola
    text: 'Ocet (kwas octowy) i napoje z kwasem fosforowym(V) E338 mają pH ok. $3$. Są kwaśne, ale kwasu jest w nich niewiele – bez znaku ostrzegawczego.'
    state: { ph: 3 }
  - title: Środek skali
    text: 'Woda destylowana: $\text{pH} = 7$, tyle samo jonów $\text{H}^+$ co $\text{OH}^-$.'
    state: { ph: 7 }
  - title: Mydło
    text: 'Woda z mydłem (mydło produkuje się z użyciem $\text{NaOH}$) ma odczyn lekko zasadowy, pH ok. $9{,}5$.'
    state: { ph: 9.5 }
  - title: Środek do rur
    text: 'Granulki do udrażniania rur z $\text{NaOH}$: pH ok. $13{,}5$. Znak żrący wraca – silna zasada jest równie groźna jak silny kwas. Rękawice, a pod zlew się nie pochylamy.'
    state: { ph: 13.5 }
    focus: piktogram
  - title: Twoja kolej
    text: 'Klikaj kropki na skali. Które produkty leżą blisko końców skali i wymagają szczególnej ostrożności?'
    state: { ph: 5 }
parts:
  - id: skala
    name: Skala pH
    text: 'Liczby od 0 do 14. Limonkowa wskazówka pokazuje pH roztworu w zlewce, pasek – barwy papierka uniwersalnego.'
  - id: produkty
    name: Produkty
    text: 'Kropki to typowe wartości pH: sok żołądkowy, sok z cytryny, ocet i cola, kawa, woda destylowana, woda z kranu, soda oczyszczona, woda z mydłem, środek do udrażniania rur. Kliknij kropkę.'
  - id: piktogram
    name: Substancja żrąca
    text: 'Roztwory o bardzo niskim albo bardzo wysokim pH niszczą skórę i oczy. Przy zachlapaniu – długie płukanie chłodną, bieżącą wodą i pomoc dorosłych.'
  - id: lupa
    name: Lupa
    text: 'Pojedyncze drobiny w roztworze. Liczby jonów są umowne.'
  - id: jon-h
    name: Kationy wodoru
    text: 'Im niższe pH, tym więcej jonów $\text{H}^+$.'
  - id: jon-oh
    name: Aniony wodorotlenkowe
    text: 'Im wyższe pH, tym większa przewaga jonów $\text{OH}^-$.'
```

Silne kwasy ($\text{H}_2\text{SO}_4$, $\text{HNO}_3$, stężony $\text{HCl}$) i silne wodorotlenki (zwłaszcza $\text{NaOH}$) są oznaczone piktogramem **substancji żrącej** – potrafią w kilka sekund poważnie oparzyć skórę i trwale uszkodzić wzrok.

```callout
kind: uwaga
title: 'Złota rymowanka chemików: ZAWSZE kwas do wody!'
text: '„Pamiętaj, chemiku młody, **wlewaj zawsze kwas do wody**!” Podczas rozcieńczania stężonego kwasu (zwłaszcza $\text{H}_2\text{SO}_4$) wydziela się ogromna ilość ciepła. Ciężki kwas wlewany powoli, cienkim strumieniem do dużej ilości wody opada na dno i bezpiecznie oddaje ciepło całej objętości cieczy. Gdyby wlać lżejszą wodę na powierzchnię stężonego kwasu, woda mogłaby natychmiast zawrzeć i rozprysnąć żrący kwas prosto na twarz!'
```

```callout
kind: wskazowka
title: 'Trzy zasady bezpieczeństwa w domu'
text: '1) Przy używaniu środków do udrażniania rur z $\text{NaOH}$ zawsze zakładaj rękawice i nie pochylaj się nad zlewem – rozpuszczanie $\text{NaOH}$ w wodzie mocno rozgrzewa roztwór! 2) **Nigdy nie mieszaj różnych domowych środków czyszczących** (np. kwaśnego odkamieniacza z chlorowym wybielaczem – może wydzielić się silnie trujący gaz chlor!). 3) W razie kontaktu skóry ze środkiem żrącym natychmiast płucz to miejsce dużą ilością chłodnej, bieżącej wody przez kilkanaście minut i wezwij pomoc dorosłych lub lekarza.'
```

## Poćwicz zastosowania w praktyce

```match
title: Połącz związek chemiczny z jego najbardziej znanym zastosowaniem
pairs:
  - { left: '$\text{H}_2\text{SO}_4$', right: 'elektrolit w akumulatorach samochodowych' }
  - { left: '$\text{H}_3\text{PO}_4$', right: 'regulator kwasowości E338 w coli i odrdzewiacze' }
  - { left: '$\text{HNO}_3$', right: 'produkcja nawozów azotowych, barwników i leków' }
  - { left: '$\text{NaOH}$', right: 'produkcja mydła, papieru i udrażnianie rur' }
  - { left: '$\text{Ca(OH)}_2$', right: 'zaprawy murarskie, bielenie drzew i wykrywanie $\text{CO}_2$' }
  - { left: '$\text{Mg(OH)}_2$', right: 'mleczko magnezowe w lekach na nadkwasotę i zgagę' }
```

```flashcards
title: Zagadki – jaka to substancja?
cards:
  - { front: 'Związek obecny w naszym żołądku w stężeniu ok. 0,4–0,5%; pomaga trawić białka.', back: 'Kwas chlorowodorowy (solny) – $\text{HCl(aq)}$.' }
  - { front: 'Nietrwały kwas nadający orzeźwiający smak wodzie gazowanej.', back: 'Kwas węglowy – $\text{H}_2\text{CO}_3$.' }
  - { front: 'Kwas z kuchennej szafki, który konserwuje ogórki i odkamienia czajnik.', back: 'Kwas octowy (etanowy) – $\text{CH}_3\text{COOH}$ (jako ocet 6–10%).' }
  - { front: 'Soda kaustyczna – rozpuszcza tłuszcze i białka w zatkanych rurach.', back: 'Wodorotlenek sodu – $\text{NaOH}$.' }
  - { front: 'Jego klarowny roztwór wodny to woda wapienna, która mętnieje w obecności $\text{CO}_2$.', back: 'Wodorotlenek wapnia – $\text{Ca(OH)}_2$.' }
  - { front: 'Dodaje się go do kabli jako bezpieczny środek uniepalniający oraz do tabletek na zgagę.', back: 'Wodorotlenek magnezu – $\text{Mg(OH)}_2$.' }
```

```reveal
title: 'Zadanie problemowe 1: dlaczego na zgagę bierzemy $\text{Mg(OH)}_2$, a nie $\text{NaOH}$?'
prompt: 'Zarówno wodorotlenek sodu ($\text{NaOH}$), jak i wodorotlenek magnezu ($\text{Mg(OH)}_2$) potrafią zobojętniać kwas chlorowodorowy obecny w żołądku. Dlaczego jednak w aptece kupisz tabletki z $\text{Mg(OH)}_2$, a połknięcie choćby odrobiny $\text{NaOH}$ grozi ciężkim oparzeniem i śmiercią?'
hint: 'Porównaj rozpuszczalność obu wodorotlenków w wodzie oraz stężenie anionów $\text{OH}^-$, jakie tworzą.'
answer: '$\text{NaOH}$ jest **bardzo dobrze rozpuszczalny w wodzie** i tworzy silnie żrącą zasadę o bardzo wysokim pH (ok. 13–14), która natychmiast niszczy białka i tkanki przełyku oraz żołądka. Natomiast $\text{Mg(OH)}_2$ jest **praktycznie nierozpuszczalny w wodzie** – tworzy łagodną zawiesinę (mleczko magnezowe), która reaguje stopniowo dopiero z nadmiarem kwasu w żołądku, nie parząc błon śluzowych.'
```

```reveal
title: 'Zadanie problemowe 2: dobierz właściwy związek do czterech sytuacji z życia'
prompt: 'Wskaż po jednym związku spośród 9 omawianych w lekcji, który najlepiej sprawdzi się w każdej z opisanych sytuacji, i krótko uzasadnij wybór: a) na dnie czajnika osadził się biały kamień wodny, b) trzeba sprawdzić, czy w wydychanym powietrzu znajduje się $\text{CO}_2$, c) na ogrodowym zawiasie ze stali pojawiła się rdza, d) w starym sadzie trzeba zabezpieczyć pnie jabłoni przed zimowym słońcem.'
hint: 'Pomyśl o kuchennym odkamieniaczu, odczynniku mętniejącym pod wpływem $\text{CO}_2$, odrdzewiaczu oraz bieleniu pni drzew.'
answer: 'a) **Kwas octowy $\text{CH}_3\text{COOH}$** (jako ocet spożywczy 6–10%) – bezpiecznie rozpuszcza kamień wodny w naczyniach kuchennych. b) **Wodorotlenek wapnia $\text{Ca(OH)}_2$** (woda wapienna) – mętnieje po przepuszczeniu przez nią $\text{CO}_2$. c) **Kwas fosforowy(V) $\text{H}_3\text{PO}_4$** (składnik odrdzewiaczy) – usuwa rdzę i tworzy cienką warstwę ochronną na stali. d) **Wodorotlenek wapnia $\text{Ca(OH)}_2$** (wapno gaszone jako mleko wapienne) – biała warstwa odbija promienie słoneczne i chroni korę przed pękaniem.'
```

## Sprawdź się

```quiz
title: Sprawdź swoją wiedzę o zastosowaniach kwasów i wodorotlenków
questions:
  - question: 'Który kwas pełni funkcję elektrolitu w akumulatorach samochodowych oraz jest używany do oczyszczania olejów i produkcji detergentów?'
    options:
      - text: 'kwas siarkowy(VI) $\text{H}_2\text{SO}_4$'
        correct: true
      - text: 'kwas węglowy $\text{H}_2\text{CO}_3$'
        feedback: 'Kwas węglowy jest słaby i nietrwały – występuje w wodzie gazowanej, a nie w akumulatorach.'
      - text: 'kwas octowy $\text{CH}_3\text{COOH}$'
        feedback: 'Kwas octowy stosujemy jako ocet w kuchni oraz do odkamieniania, nie w akumulatorach samochodowych.'
  - question: 'Na etykiecie napoju typu cola widnieje napis „regulator kwasowości: E338”. Jaki to kwas?'
    options:
      - text: 'kwas fosforowy(V) $\text{H}_3\text{PO}_4$'
        correct: true
      - text: 'kwas azotowy(V) $\text{HNO}_3$'
        feedback: 'Kwasu azotowego(V) nie dodaje się do żywności – służy m.in. do produkcji nawozów, barwników i leków.'
      - text: 'kwas chlorowodorowy $\text{HCl(aq)}$'
        feedback: 'Kwas solny pracuje w naszym żołądku, ale nie jest dodatkiem E338 w napojach.'
  - question: 'Który wodorotlenek jest składnikiem zapraw murarskich, służy do bielenia pni drzew, a jego wodny roztwór wykrywa $\text{CO}_2$?'
    options:
      - text: 'wodorotlenek wapnia $\text{Ca(OH)}_2$'
        correct: true
      - text: 'wodorotlenek sodu $\text{NaOH}$'
        feedback: '$\text{NaOH}$ to soda kaustyczna do produkcji mydła, papieru i udrażniania rur.'
      - text: 'wodorotlenek magnezu $\text{Mg(OH)}_2$'
        feedback: '$\text{Mg(OH)}_2$ stosuje się w lekach na nadkwasotę (mleczko magnezowe) oraz jako dodatek uniepalniający.'
  - question: 'Jak należy prawidłowo rozcieńczać stężony kwas siarkowy(VI)?'
    options:
      - text: 'Powoli wlewać kwas do dużej ilości chłodnej wody, cały czas mieszając.'
        correct: true
      - text: 'Szybko wlewać wodę do butelki ze stężonym kwasem.'
        feedback: 'Nigdy odwrotnie! Woda wlana na powierzchnię ciężkiego kwasu może gwałtownie zawrzeć i rozprysnąć żrący kwas.'
      - text: 'Kolejność nie ma żadnego znaczenia, wystarczy założyć rękawice.'
        feedback: 'Kolejność jest kluczowa dla bezpieczeństwa ze względu na ogromne ilości ciepła wydzielane podczas rozpuszczania kwasu.'
  - question: 'Która para zawiera wyłącznie substancje, z którymi masz bezpieczny kontakt w codziennej kuchni lub domowej apteczce (w odpowiednim stężeniu)?'
    options:
      - text: 'kwas octowy $\text{CH}_3\text{COOH}$ (ocet), kwas węglowy $\text{H}_2\text{CO}_3$ (woda gazowana), wodorotlenek magnezu $\text{Mg(OH)}_2$ (lek na zgagę)'
        correct: true
      - text: 'wodorotlenek sodu $\text{NaOH}$, kwas azotowy(V) $\text{HNO}_3$, kwas siarkowy(VI) $\text{H}_2\text{SO}_4$'
        feedback: 'Wszystkie trzy substancje z tej opcji są silnie żrące – żadna z nich nie nadaje się do spożycia ani do apteczki!'
      - text: 'stężony $\text{HCl}$, wapno gaszone $\text{Ca(OH)}_2$, stężony $\text{HNO}_3$'
        feedback: 'Stężone kwasy solny i azotowy(V) są niebezpieczne, a wapno gaszone służy w budownictwie, nie w kuchni.'
```

## Podsumowanie

- **Kwasy z codzienności i żołądka:** $\text{HCl(aq)}$ pracuje w żołądku i czyści metale; $\text{H}_2\text{CO}_3$ musuje w wodzie gazowanej; $\text{CH}_3\text{COOH}$ jako ocet konserwuje przetwory i odkamienia czajnik; $\text{H}_3\text{PO}_4$ to regulator kwasowości E338 w napojach cola, składnik odrdzewiaczy i nawozów fosforowych.
- **Kwasy wielkiego przemysłu:** $\text{HNO}_3$ służy głównie do produkcji nawozów azotowych, barwników i leków; $\text{H}_2\text{SO}_4$ pracuje w akumulatorach samochodowych oraz przy produkcji nawozów, detergentów i oczyszczaniu olejów.
- **Trzy praktyczne wodorotlenki:** $\text{NaOH}$ (soda kaustyczna) produkuje mydło, papier i udrażnia rury; $\text{Ca(OH)}_2$ (wapno gaszone) wiąże zaprawy murarskie, bieli pnie drzew i jako woda wapienna wykrywa $\text{CO}_2$; $\text{Mg(OH)}_2$ (mleczko magnezowe) łagodzi zgagę i działa jako dodatek uniepalniający.
- Przy rozcieńczaniu silnych kwasów obowiązuje żelazna zasada: **zawsze wlewaj kwas do wody, nigdy odwrotnie!**
- Nigdy nie mieszaj w domu różnych środków chemicznych i zawsze chroń oczy oraz dłonie przy kontakcie z preparatami żrącymi.
