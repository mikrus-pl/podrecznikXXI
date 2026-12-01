---
title: "Paliwa kopalne, smog, klimat i rola katalizatorów"
requirements: ["VIII.9", "IV.7", "IV.3", "VI.8"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, w jaki sposób spalanie paliw kopalnych uwalnia CO₂, SO₂, CO oraz pyły zawieszone i jak wpływają one na klimat, przyrodę i zdrowie,'
  - 'odróżnisz lokalny problem smogu od globalnej zmiany klimatu,'
  - 'opiszesz rolę katalizatorów w samochodach spalinowych oraz instalacji oczyszczania i odsiarczania spalin w elektrowniach,'
  - 'wyjaśnisz różnicę między nieodnawialnymi a odnawialnymi źródłami energii (OZE) i uzasadnisz potrzebę transformacji energetycznej.'
keywords: [efekt cieplarniany, globalne ocieplenie, kwaśne deszcze, smog, pyły zawieszone, PM2.5, PM10, katalizator, reaktor katalityczny, odsiarczanie spalin, OZE, nieodnawialne źródła energii]
---

## Fioletowy alarm w aplikacji i topniejące lodowce

Mroźny, bezwietrzny styczniowy wieczór w polskim mieście. Z setek kominów unosi się gęsty dym, a powietrze staje się szare i gryzące w gardle. W telefonie wyskakuje ostrzeżenie: „Przekroczono normę pyłu $\text{PM}_{2{,}5}$ o 400%. Ogranicz przebywanie na zewnątrz”. Z kolei latem słyszymy o rekordowych falach upałów, wysychających rzekach i coraz szybszym cofaniu się lodowców w Alpach i na Grenlandii.

Na pierwszy rzut oka to dwa zupełnie różne kłopoty: zimowy smog na naszym osiedlu oraz ocieplający się klimat całej planety. W rzeczywistości oba mają jedno wspólne źródło chemiczne – **masowe spalanie paliw kopalnych**. Sprawdźmy dokładnie, co wydostaje się z kominów i rur wydechowych, jak chemicy i inżynierowie próbują zatrzymać te zanieczyszczenia i dlaczego samo oczyszczanie spalin nie wystarczy.

## Czterech głównych „pasażerów” ze spalania paliw kopalnych

Z poprzednich lekcji wiesz już, że węgiel, ropa naftowa i gaz ziemny składają się głównie ze związków węgla i wodoru, ale zawierają też domieszki siarki, związków azotu oraz niepalnych substancji mineralnych (popiołu). Kiedy spalamy te paliwa w elektrowniach, domowych piecach i silnikach samochodowych, do atmosfery trafiają cztery główne grupy substancji o bardzo różnych skutkach.

| Zanieczyszczenie | Skąd się bierze? | Główne skutki dla klimatu, środowiska i zdrowia |
|---|---|---|
| **Tlenek węgla(IV) ($\text{CO}_2$)** | powstaje przy **każdym** spalaniu paliw zawierających węgiel (nawet idealnie czystym i całkowitym!) | wzmacnia **efekt cieplarniany** i napędza **globalne ocieplenie** (fale upałów, susze, gwałtowne burze, topnienie lodowców, wzrost poziomu mórz) |
| **Tlenek siarki(IV) ($\text{SO}_2$)** | powstaje podczas spalania domieszek siarki zawartych w węglu i ropie naftowej | w chmurach reaguje z wodą, powodując **kwaśne deszcze** (niszczą lasy, zakwaszają gleby i jeziora, przyspieszają korozję zabytków); silnie podrażnia drogi oddechowe i nasila astmę |
| **Tlenek węgla(II) ($\text{CO}$, czad)** | powstaje podczas spalania przy ograniczonym dostępie tlenu (stare piece, niesprawne silniki) | silnie toksyczny gaz – blokuje transport tlenu przez hemoglobinę, powoduje bóle głowy, omdlenia i śmiertelne zatrucia |
| **Pyły zawieszone ($\text{PM}_{10}$ i $\text{PM}_{2{,}5}$)** | mikroskopijne drobinki sadzy, popiołu i szkodliwych związków ze spalania paliw stałych (zwłaszcza w starych kotłach) oraz z silników i ścierania opon | główny składnik **smogu**; wnikają głęboko do płuc i krwiobiegu, powodując choroby układu oddechowego (astmę, przewlekłe zapalenie oskrzeli, nowotwory) oraz choroby serca i układu krążenia |

### Jak działa efekt cieplarniany i dlaczego nadmiar CO₂ jest problemem?

```scene
model: fizyka/efekt-cieplarniany
title: Koc z gazów cieplarnianych
caption: 'Zmieniaj ilość gazów cieplarnianych i patrz na termometr oraz bilans energii. Model jest uproszczony – jedna warstwa atmosfery, fale nie w skali, a sekunda w modelu to wiele lat. Liczby są orientacyjne.'
height: 480
controls:
  - id: gazy
    label: Gazy cieplarniane
    type: choice
    options: [{ value: brak, label: brak }, { value: naturalnie, label: naturalna ilość }, { value: wiecej, label: więcej CO₂ }]
    value: naturalnie
  - { id: podczerwien, label: Pokaż podczerwień, type: toggle, value: true }
steps:
  - title: Słońce ogrzewa Ziemię
    text: 'Światło słoneczne (krótkie, jasne paczki fal) przechodzi przez powietrze i ogrzewa powierzchnię Ziemi. Część odbija się od chmur, śniegu i lodu i wraca w kosmos.'
    focus: slonce
    camera: [0.2, 2.4, 12.4]
    target: [0.2, 1.75, 0]
    state: { gazy: brak, podczerwien: false }
  - title: Ziemia oddaje ciepło
    text: 'Ogrzana powierzchnia wysyła niewidzialne **promieniowanie podczerwone** – w modelu dłuższe, szare paczki fal (kolor umowny). Im cieplejsza powierzchnia, tym więcej paczek.'
    focus: powierzchnia
    camera: [0.2, 2.4, 12.4]
    target: [0.2, 1.75, 0]
    state: { gazy: brak, podczerwien: true }
  - title: 'Bez gazów cieplarnianych: ok. −18 °C'
    text: 'Gdyby powietrze przepuszczało całą podczerwień, ciepło uciekałoby w kosmos, a średnia temperatura Ziemi wynosiłaby ok. **−18 °C**.'
    focus: termometr
    camera: [1.7, 2.0, 9.6]
    target: [1.7, 1.4, 0]
    state: { gazy: brak, podczerwien: true }
  - title: 'Naturalny koc: ok. +15 °C'
    text: 'Para wodna, $\text{CO}_2$ i metan przepuszczają światło, ale **zatrzymują część podczerwieni** i oddają ją we wszystkie strony – także w dół. Średnia temperatura ustala się na ok. **+15 °C**.'
    focus: gazy
    camera: [0.2, 2.4, 12.4]
    target: [0.2, 1.75, 0]
    state: { gazy: naturalnie, podczerwien: true }
  - title: Spalamy paliwa kopalne
    text: 'Spalanie węgla, ropy i gazu uwalnia węgiel zamknięty pod ziemią przez miliony lat. W modelu – mniej więcej dwa razy więcej $\text{CO}_2$. Koc jest grubszy: przez jakiś czas ucieka mniej energii, niż przychodzi, więc temperatura rośnie, aż ustali się nowa, wyższa równowaga.'
    focus: termometr
    camera: [1.7, 2.0, 9.6]
    target: [1.7, 1.4, 0]
    state: { gazy: wiecej, podczerwien: true }
parts:
  - id: slonce
    name: Słońce
    text: Źródło energii dla Ziemi – głównie światło widzialne.
  - id: swiatlo
    name: Światło widzialne
    text: Przechodzi przez atmosferę i ogrzewa powierzchnię. Część odbija się od chmur, śniegu i lodu.
  - id: powierzchnia
    name: Powierzchnia Ziemi
    text: Pochłania światło i wysyła podczerwień – tym więcej, im jest cieplejsza.
  - id: podczerwien
    name: Podczerwień
    text: Promieniowanie cieplne Ziemi. Oko go nie widzi – kolor w modelu jest umowny.
  - id: atmosfera
    name: Atmosfera
    text: W modelu gruba na pół sceny – naprawdę to cienka powłoka wokół Ziemi.
  - id: azot-tlen
    name: Azot i tlen
    text: Ok. 99% powietrza. Podczerwieni prawie nie pochłaniają.
  - id: gazy
    name: Gazy cieplarniane
    text: 'Para wodna, $\text{CO}_2$, metan. Pochłaniają podczerwień i część oddają z powrotem w dół.'
  - id: termometr
    name: Termometr
    text: Średnia temperatura powierzchni. Zmienia się stopniowo, aż ustali się nowa równowaga.
  - id: bilans
    name: Bilans energii
    text: Dopływ energii od Słońca minus odpływ w kosmos. Dodatni – planeta się ogrzewa; zero – temperatura stoi.
```

Samo zjawisko **efektu cieplarnianego** jest naturalne i wręcz niezbędne do życia! Słońce ogrzewa powierzchnię Ziemi, a ta oddaje ciepło z powrotem w kosmos jako promieniowanie podczerwone. Gazy cieplarniane w atmosferze – między innymi para wodna, $\text{CO}_2$ i metan ($\text{CH}_4$) – przepuszczają światło słoneczne do Ziemi, ale zatrzymują część uciekającego ciepła, działając jak szklany dach szklarni albo koc. Bez naturalnego efektu cieplarnianego średnia temperatura na Ziemi wynosiłaby ok. $-18\ ^\circ\text{C}$ zamiast przyjaznych ok. $+15\ ^\circ\text{C}$.

Problem polega na **gwałtownym zaburzeniu równowagi**. Przez setki milionów lat węgiel był bezpiecznie uwięziony pod ziemią w pokładach węgla, ropy i gazu. Spalając paliwa kopalne w ciągu zaledwie dwóch stuleci, uwalniamy ten pradawny węgiel do atmosfery w postaci miliardów ton $\text{CO}_2$ rocznie. „Koc” nad Ziemią staje się coraz grubszy, więc średnia temperatura planety rośnie szybciej, niż ekosystemy i rolnictwo potrafią się przystosować.

### Dlaczego pył PM2,5 jest groźniejszy niż grubszy kurz?

Skrót **PM** pochodzi od angielskiego *particulate matter* (cząstki stałe zawieszone w powietrzu), a liczba oznacza ich maksymalną średnicę w mikrometrach ($\mu\text{m}$, czyli tysięcznych częściach milimetra). Dla porównania ludzki włos ma średnicę ok. 50–70 $\mu\text{m}$.

- **Pył $\text{PM}_{10}$** (cząstki mniejsze niż 10 $\mu\text{m}$) trafia do górnych dróg oddechowych i oskrzeli, wywołując kaszel i stany zapalne.
- **Pył $\text{PM}_{2{,}5}$** (cząstki mniejsze niż 2,5 $\mu\text{m}$ – ponad dwadzieścia razy cieńsze od włosa!) bez trudu omija naturalne filtry w nosie i gardle. Dociera aż do najdrobniejszych pęcherzyków płucnych, a nawet przenika do naczyń krwionośnych, zwiększając ryzyko zawałów serca, udarów i chorób płuc.

```callout
kind: uwaga
title: Nie myl smogu z globalnym ociepleniem!
text: '**Smog** (pyły $\text{PM}_{2{,}5}$ i $\text{PM}_{10}$, $\text{SO}_2$, $\text{CO}$) działa głównie lokalnie – najbardziej szkodzi zdrowiu w mieście lub dolinie tu i teraz, zwłaszcza zimą przy bezwietrznej pogodzie. **Zmiana klimatu** napędzana nadmiarem $\text{CO}_2$ ma zasięg globalny i trwa przez dziesiątki oraz setki lat. Spalanie paliw kopalnych wywołuje oba te problemy jednocześnie!'
```

## Jak chemia oczyszcza spaliny? Katalizatory w autach i elektrowniach

Z rozdziału o reakcjach chemicznych w klasie VII znasz już pojęcie **katalizatora** – to substancja, która znacznie przyspiesza reakcję chemiczną, a sama nie zużywa się w jej trakcie. Ten genialny pomysł z laboratoriów chemicznych trafił pod podwozie niemal każdego współczesnego samochodu oraz do kominów wielkich elektrowni.

### Reaktor katalityczny (katalizator samochodowy)

W silniku spalinowym paliwo spala się w ułamku sekundy, w wysokiej temperaturze i pod dużym ciśnieniem. Tlenu nie zawsze wystarcza w każdym zakamarku cylindra, a wysoka temperatura sprawia dodatkowo, że reagują ze sobą azot i tlen z powietrza. W efekcie z silnika wydostają się bardzo szkodliwe gazy: trujący **tlenek węgla(II)** ($\text{CO}$), niespalone resztki paliwa (węglowodory) oraz toksyczne **tlenki azotu** ($\text{NO}_x$).

Aby nie trafiały prosto na ulice miast, w układzie wydechowym montuje się **reaktor katalityczny** (potocznie nazywany katalizatorem).

```scene
model: chemia/katalizator-samochodowy
title: Co dzieje się w katalizatorze?
caption: 'Naciśnij **Start**: porcja spalin przepłynie przez kanaliki. Patrz na ścianki i na bilans pod spodem. To model – 15 drobin zamiast miliardów, a kanalików naprawdę są tysiące.'
height: 480
controls:
  - id: wnetrze
    label: Wnętrze
    type: choice
    options: [{ value: plaster, label: plaster miodu }, { value: rura, label: pusta rura }]
    value: plaster
  - { id: metal, label: 'Warstwa Pt, Pd, Rh', type: toggle, value: true }
steps:
  - title: W układzie wydechowym
    text: 'Katalizator jest w układzie wydechowym – między silnikiem a końcem rury. Wszystkie spaliny muszą przez niego przepłynąć.'
    focus: uklad
    state: { wnetrze: plaster, metal: true }
  - title: Ceramiczny plaster miodu
    text: 'W środku jest ceramiczny wkład z tysiącami cienkich kanalików – na przekroju wygląda jak plaster miodu. Dzięki temu gorące spaliny mają kontakt z ogromną powierzchnią ścianek.'
    focus: plaster
    state: { wnetrze: plaster, metal: true }
  - title: Warstwa metali szlachetnych
    text: 'Ścianki kanalików pokrywa cieniutka warstwa **platyny, palladu i rodu** (kropki). To właśnie te metale są katalizatorem.'
    focus: metal
    state: { wnetrze: plaster, metal: true }
  - title: Przelot spalin
    text: 'Naciśnij **Start**. Z silnika płyną: trujący $\text{CO}$, tlenki azotu (tu $\text{NO}$), niespalone węglowodory (tu najprostszy z nich, $\text{CH}_4$) i tlen. Drobina, która dotknie metalu, przemienia się (błysk): $\text{CO}$ w $\text{CO}_2$, $\text{CH}_4$ w $\text{CO}_2$ i $\text{H}_2\text{O}$, a $\text{NO}$ rozkłada się do $\text{N}_2$ i tlenu.'
    state: { wnetrze: plaster, metal: true }
  - title: Bilans na wylocie
    text: 'Na wylocie nie ma już $\text{CO}$, $\text{NO}$ ani $\text{CH}_4$. Za to $\text{CO}_2$ jest **więcej** niż na wlocie – 7 zamiast 2. Katalizator zamienia w niego czad i węglowodory.'
    state: { wnetrze: plaster, metal: true, koniec: true }
  - title: Sama ceramika nie wystarczy
    text: 'Wyłączona warstwa metalu: drobiny odbijają się od ścianek (szare pierścienie) i wylatują bez zmian. Naciśnij **Start** i porównaj bilans.'
    state: { wnetrze: plaster, metal: false }
  - title: A gdyby była pusta rura?
    text: 'W pustej rurze metalu dotykają tylko drobiny lecące przy samym brzegu – reszta przelatuje bez zmian. Dlatego wkład ma tysiące kanalików: ogromna powierzchnia ścianek.'
    state: { wnetrze: rura, metal: true }
  - title: Czego katalizator nie robi?
    text: 'Kropek metalu po przelocie jest tyle samo – katalizator się nie zużywa. Ale **nie usuwa $\text{CO}_2$**, więc samochód spalinowy z katalizatorem nadal przyczynia się do globalnego ocieplenia.'
    focus: metal
    state: { wnetrze: plaster, metal: true, koniec: true }
parts:
  - id: uklad
    name: Układ wydechowy
    text: Spaliny płyną z silnika przez katalizator do rury wydechowej i dalej do powietrza.
  - id: plaster
    name: Przekrój wkładu
    text: Ceramiczny „plaster miodu” z tysiącami kanalików (w modelu kilkanaście). Przełącz na pustą rurę i porównaj.
  - id: kanaly
    name: Kanaliki i ścianki
    text: Cienkie ścianki z ceramiki. Im więcej kanalików, tym większa powierzchnia, której dotykają spaliny.
  - id: metal
    name: Platyna, pallad, rod
    text: Cieniutka warstwa metali szlachetnych na ściankach – to one przyspieszają przemiany. Po przelocie spalin jest ich tyle samo.
  - id: spaliny
    name: Spaliny
    text: 'Drobiny: $\text{CO}$ (szary węgiel + czerwony tlen), $\text{NO}$ (niebieski azot + tlen), $\text{CH}_4$, $\text{O}_2$, a także $\text{CO}_2$ i $\text{H}_2\text{O}$ z silnika.'
  - id: trucizny
    name: Szkodliwe gazy
    text: 'Czad $\text{CO}$, tlenki azotu ($\text{NO}$) i niespalone węglowodory ($\text{CH}_4$). Liczby: ile wpłynęło i ile wypłynęło.'
  - id: produkty
    name: Mniej szkodliwe gazy
    text: '$\text{CO}_2$, para wodna i azot. Uwaga: $\text{CO}_2$ to gaz cieplarniany – na wylocie jest go więcej niż na wlocie.'
  - id: tlen
    name: Tlen
    text: 'Tlen z powietrza zużywa się na ściankach na utlenianie $\text{CO}$ i węglowodorów. Atomów każdego pierwiastka jest na wylocie tyle samo co na wlocie.'
  - id: wynik
    name: Co się stało?
    text: Krótkie podsumowanie przelotu.
```

```steps
title: Jak działa reaktor katalityczny w samochodzie?
steps:
  - icon: 🍯
    title: Ceramiczny „plaster miodu”
    text: 'Wnętrze katalizatora przypomina gęsty plaster miodu z tysiącami cienkich kanalików. Dzięki temu gorące spaliny mają kontakt z ogromną powierzchnią ścianek.'
  - icon: ✨
    title: Warstwa metali szlachetnych
    text: 'Ścianki kanalików pokryte są cieniutką warstwą **platyny, palladu i rodu**. To właśnie te metale pełnią rolę katalizatorów, przyspieszając reakcje oczyszczania spalin.'
  - icon: 🔄
    title: Przemiana trucizn w mniej szkodliwe gazy
    text: 'Na powierzchni katalizatora toksyczny czad dopala się do tlenku węgla(IV) ($\text{2 CO} + \text{O}_2 \to \text{2 CO}_2$), niespalone węglowodory zamieniają się w $\text{CO}_2$ i parę wodną ($\text{H}_2\text{O}$), a szkodliwe tlenki azotu rozkładają się z powrotem do obojętnego azotu ($\text{N}_2$) i tlenu.'
  - icon: ⚠️
    title: Czego katalizator NIE robi?
    text: 'Reaktor katalityczny znakomicie chroni powietrze w miastach przed truciznami, ale **nie usuwa $\text{CO}_2$** – wręcz zamienia w niego $\text{CO}$ i węglowodory! Samochód spalinowy z katalizatorem nadal więc przyczynia się do globalnego ocieplenia.'
done: Rozumiem działanie katalizatora!
```

### Jak oczyszcza się spaliny w elektrowniach węglowych?

Nowoczesna elektrownia węglowa nie wypuszcza z komina surowego dymu – za kotłem znajduje się cały ciąg ogromnych instalacji oczyszczających:

- **Elektrofiltry (filtry elektrostatyczne)** – nadają drobinkom popiołu i pyłów ładunek elektryczny, a następnie przyciągają je do naładowanych płyt. Wyłapują nawet ponad 99% pyłów zawieszonych, zanim spaliny dotrą do komina.
- **Instalacje odsiarczania spalin** – spaliny przepuszcza się przez wodną zawiesinę związków wapnia (najczęściej rozdrobnionego kamienia wapiennego – węglanu wapnia). Gazowy $\text{SO}_2$ zostaje chemicznie związany i przekształcony w stały, nieszkodliwy **gips** (siarczan(VI) wapnia), który wykorzystuje się później w budownictwie (np. do produkcji płyt gipsowo-kartonowych)!
- **Katalizatory odazotowania (instalacje SCR)** – w obecności specjalnego katalizatora (tlenków metali) szkodliwe tlenki azotu reagują z amoniakiem i zamieniają się w nieszkodliwy azot ($\text{N}_2$) oraz parę wodną ($\text{H}_2\text{O}$).

```callout
kind: ciekawostka
title: Biały „dym” z elektrowni – co naprawdę widać nad chłodniami?
text: 'Wysokie, rozszerzające się ku dołowi wieże przy elektrowniach to **chłodnie kominowe**, a nie kominy dymowe. Unoszące się z nich wielkie białe obłoki to zwykła, czysta **para wodna** skraplająca się w chłodniejszym powietrzu! Rzeczywiste spaliny (oczyszczone z większości pyłów i $\text{SO}_2$, ale nadal zawierające niewidoczny $\text{CO}_2$) uchodzą osobnymi, smukłymi kominami.'
```

## Nieodnawialne a odnawialne źródła energii (OZE)

Katalizatory i filtry potrafią zatrzymać pyły, $\text{SO}_2$, $\text{CO}$ i tlenki azotu, ale nie zmieniają dwóch podstawowych faktów: zasoby paliw kopalnych pod ziemią kiedyś się wyczerpią, a ich spalanie nieuchronnie uwalnia $\text{CO}_2$ napędzający zmianę klimatu. Właśnie dlatego świat poszukuje alternatywnych, bezemisyjnych źródeł energii.

```callout
kind: definicja
title: Źródła nieodnawialne i odnawialne (OZE)
text: |
  **Nieodnawialne źródła energii** to surowce, których zasoby na Ziemi są skończone i w skali życia człowieka nie odtwarzają się po zużyciu (węgiel kamienny, węgiel brunatny, ropa naftowa, gaz ziemny, a także uran wykorzystywany w elektrowniach jądrowych).

  **Odnawialne źródła energii (OZE)** to zasoby, które stale i naturalnie odnawiają się w przyrodzie w bardzo krótkim czasie – nie można ich wyczerpać codziennym użytkowaniem.
```

```scene
model: fizyka/zrodla-energii
title: Ile CO₂ na każdą kilowatogodzinę?
caption: 'Emisja $\text{CO}_2$ w całym cyklu życia źródła energii (od wydobycia surowców i budowy po rozbiórkę), w gramach na $1\ \text{kWh}$. Liczby są orientacyjne. Kliknij wiersz, żeby porównać źródło z węglem.'
height: 460
params: { widok: emisje }
controls:
  - { id: pogoda, label: Zaznacz zależne od pogody, type: toggle, value: false }
steps:
  - title: Jedna oś dla wszystkich
    text: 'Długość paska to emisja $\text{CO}_2$ na każdą kilowatogodzinę energii – liczona w całym cyklu życia elektrowni. Zielone paski to źródła odnawialne (OZE), fioletowe – nieodnawialne.'
    state: { widok: emisje, wybor: '', pogoda: false }
  - title: Paliwa kopalne
    text: 'Węgiel: ok. $820\ \text{g}$, gaz ziemny: ok. $490\ \text{g}$ $\text{CO}_2$ na $1\ \text{kWh}$. To dwa najdłuższe paski – spalanie uwalnia węgiel zamknięty pod ziemią przez miliony lat.'
    focus: slupki
    state: { widok: emisje, wybor: wegiel, pogoda: false }
  - title: Wiatr
    text: 'Wiatr: $11\text{–}12\ \text{g/kWh}$, czyli **68–75 razy mniej** niż węgiel. Kliknij inne wiersze, żeby porównać je z węglem.'
    state: { widok: emisje, wybor: wiatr, pogoda: false }
  - title: Biomasa
    text: 'Biomasa jest odnawialna, ale też ją spalamy – ok. $230\ \text{g/kWh}$. Dlatego musi pochodzić ze zrównoważonych źródeł (np. odpadów rolniczych), a nie z wycinania lasów.'
    state: { widok: emisje, wybor: biomasa, pogoda: false }
  - title: Uran – nieodnawialny, ale niskoemisyjny
    text: 'Zasoby uranu są skończone, więc energetyka jądrowa jest fioletowa (nieodnawialna). Jej emisja to jednak tylko ok. $12\ \text{g/kWh}$ – tyle co wiatr.'
    state: { widok: emisje, wybor: atom, pogoda: false }
  - title: Haczyk – pogoda
    text: 'Słońce i wiatr zależą od pogody i pory dnia – słońce nie świeci nocą, a wiatr nie zawsze wieje. Dlatego OZE łączy się z magazynami energii i stabilnymi źródłami bezemisyjnymi.'
    focus: pogoda
    state: { widok: emisje, wybor: '', pogoda: true }
parts:
  - id: typy
    name: Typ źródła
    text: 'Zielony – odnawialne (słońce, wiatr, woda, geotermia, biomasa). Fioletowy – nieodnawialne (węgiel, gaz, uran).'
  - id: slupki
    name: Emisja w cyklu życia
    text: 'Gramy $\text{CO}_2$ na $1\ \text{kWh}$ energii. Jaśniejsza końcówka paska to przedział (np. fotowoltaika 40–48).'
  - id: os
    name: Oś emisji
    text: Od 0 do 900 g CO₂ na kilowatogodzinę – jedna skala dla wszystkich źródeł.
  - id: porownanie
    name: Porównanie z węglem
    text: Ile razy mniej CO₂ niż węgiel wytwarza wybrane źródło na każdą kilowatogodzinę.
  - id: pogoda
    name: Zależne od pogody
    text: Fotowoltaika i wiatr – produkują tylko wtedy, gdy świeci słońce lub wieje wiatr. Potrzebują magazynów energii.
```

Do najważniejszych **odnawialnych źródeł energii** należą:

- **Energia słoneczna** – panele fotowoltaiczne zamieniają światło bezpośrednio na energię elektryczną, a kolektory słoneczne ogrzewają wodę w domach.
- **Energia wiatru** – turbiny wiatrowe na lądzie i morskie farmy wiatrowe napędzają prądnice bez żadnej emisji spalin.
- **Energia wody** – elektrownie wodne wykorzystują energię płynących rzek lub morskich pływów.
- **Energia geotermalna** – ciepło z głębi Ziemi ogrzewa budynki (w Polsce np. na Podhalu czy w Uniejowie) i w krajach wulkanicznych (jak Islandia) produkuje prąd.
- **Biomasa i biogaz** – materia organiczna z roślin i odpadów rolniczych (np. pelet drzewny, biogaz z odpadów spożywczych), przy czym musi być pozyskiwana w sposób zrównoważony, by nie niszczyć lasów.

Przejście na OZE przynosi ogromne korzyści: czystsze powietrze bez smogu, mniejszą emisję gazów cieplarnianych oraz większe bezpieczeństwo energetyczne (słońce i wiatr są dostępne lokalnie). Wiąże się też z wyzwaniami inżynierskimi – słońce nie świeci nocą, a wiatr nie zawsze wieje równie mocno. Dlatego nowoczesna energetyka łączy OZE z **magazynami energii** (akumulatorami, elektrowniami szczytowo-pompowymi, wodorem), inteligentnymi sieciami oraz stabilnymi źródłami bezemisyjnymi, takimi jak energetyka jądrowa.

## Poćwicz w praktyce

```flashcards
title: Fiszki – kluczowe pojęcia modułu klimatycznego
cards:
  - { front: 'Efekt cieplarniany (wzmacniany przez człowieka)', back: 'Zatrzymywanie coraz większej ilości ciepła w atmosferze przez nadmiar gazów cieplarnianych (głównie $\text{CO}_2$ ze spalania paliw kopalnych), prowadzące do globalnego ocieplenia.' }
  - { front: 'Kwaśne deszcze', back: 'Opady o obniżonym pH powstające m.in. w wyniku reakcji $\text{SO}_2$ (ze spalania związków siarki) oraz tlenków azotu z wodą w atmosferze.' }
  - { front: 'Pyły zawieszone $\text{PM}_{2{,}5}$', back: 'Bardzo drobne cząstki stałe o średnicy poniżej 2,5 mikrometra – wnikają głęboko do pęcherzyków płucnych i krwiobiegu, powodując choroby płuc i serca.' }
  - { front: 'Reaktor katalityczny (katalizator samochodowy)', back: 'Urządzenie w wydechu z warstwą platyny, palladu i rodu; przekształca toksyczne $\text{CO}$, węglowodory i tlenki azotu w mniej szkodliwe $\text{CO}_2$, $\text{H}_2\text{O}$ i $\text{N}_2$.' }
  - { front: 'Odsiarczanie spalin', back: 'Proces w elektrowniach, w którym gazowy $\text{SO}_2$ jest wiązany przez związki wapnia i zamieniany w stały, użyteczny gips.' }
```

```match
title: Połącz problem lub urządzenie z właściwym opisem
pairs:
  - { left: 'Emisja $\text{CO}_2$', right: 'Główna przyczyna wzmacniania efektu cieplarnianego i globalnego ocieplenia' }
  - { left: 'Emisja $\text{SO}_2$', right: 'Powstawanie kwaśnych deszczów i podrażnienie dróg oddechowych' }
  - { left: 'Elektrofiltr w elektrowni', right: 'Wyłapywanie ponad 99% pyłów zawieszonych z komina' }
  - { left: 'Katalizator samochodowy', right: 'Zamiana $\text{CO}$, tlenków azotu i węglowodorów w $\text{CO}_2$, $\text{N}_2$ i $\text{H}_2\text{O}$' }
```

```reveal
title: Pytanie krytyczne – czy katalizator rozwiązuje problem klimatu?
prompt: 'Podczas dyskusji o ekologii pada argument: „Nowoczesne samochody benzynowe mają bardzo sprawne katalizatory, więc nie szkodzą już klimatowi”. Oceń prawdziwość tej opinii, używając konkretnych argumentów chemicznych.'
hint: 'Zastanów się, w jaki związek chemiczny katalizator zamienia tlenek węgla(II) ($\text{CO}$) oraz niespalone węglowodory – i jaką rolę ten związek odgrywa w atmosferze.'
answer: |
  Ta opinia jest **nieprawdziwa** (myląca).

  1. **Co katalizator robi świetnie:** usuwa z wydechu bezpośrednie trucizny szkodzące zdrowiu ludzi w miastach – przekształca toksyczny $\text{CO}$, niespalone węglowodory i tlenki azotu w mniej szkodliwe $\text{CO}_2$, parę wodną ($\text{H}_2\text{O}$) oraz obojętny azot ($\text{N}_2$).

  2. **Czego katalizator nie usuwa:** w wyniku spalania benzyny i dopalania spalin nadal powstają duże ilości **tlenku węgla(IV) ($\text{CO}_2$)**, który jest głównym gazem cieplarnianym. Dlatego nawet bardzo nowoczesny samochód spalinowy nadal przyczynia się do globalnego ocieplenia.
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Które z wymienionych zanieczyszczeń powstaje przede wszystkim ze spalania domieszek siarki w węglu i odpowiada za powstawanie kwaśnych deszczów?
    options:
      - text: 'tlenek siarki(IV) ($\text{SO}_2$)'
        correct: true
      - text: 'tlenek węgla(II) ($\text{CO}$)'
        feedback: 'Czad ($\text{CO}$) jest silną trucizną powstającą z niecałkowitego spalania węgla, nie zawiera siarki.'
      - text: 'para wodna ($\text{H}_2\text{O}$)'
        feedback: 'Sama para wodna nie zakwasza opadów – potrzebne są tlenki takie jak $\text{SO}_2$ lub tlenki azotu.'
      - text: 'azot ($\text{N}_2$)'
        feedback: 'Azot cząsteczkowy stanowi 78% czystego powietrza i jest gazem obojętnym.'
  - question: Co dzieje się w reaktorze katalitycznym samochodu z toksycznym tlenkiem węgla(II) ($\text{CO}$) oraz tlenkami azotu?
    options:
      - text: '$\text{CO}$ utlenia się do mniej szkodliwego $\text{CO}_2$, a tlenki azotu ulegają rozkładowi m.in. do obojętnego azotu ($\text{N}_2$).'
        correct: true
      - text: 'Zostają zamienione z powrotem w ciekłą benzynę i wracają do baku.'
        feedback: 'Katalizator nie odtwarza paliwa – przekształca toksyczne spaliny w mniej szkodliwe gazy.'
      - text: 'Całkowicie znikają z układu wydechowego, dzięki czemu auto nie emituje nawet $\text{CO}_2$.'
        feedback: 'Zgodnie z prawem zachowania masy atomy węgla nie znikają – $\text{CO}$ zamienia się właśnie w $\text{CO}_2$.'
      - text: 'Reagują z wodą, tworząc stały gips w rurze wydechowej.'
        feedback: 'Powstawanie gipsu to proces odsiarczania spalin w elektrowniach węglowych, a nie działanie katalizatora samochodowego.'
  - question: Dlaczego pyły zawieszone $\text{PM}_{2{,}5}$ są szczególnie groźne dla zdrowia człowieka?
    options:
      - text: 'Są tak małe, że omijają filtry górnych dróg oddechowych, docierają do pęcherzyków płucnych, a nawet do krwiobiegu.'
        correct: true
      - text: 'Mają średnicę większą niż ziarnko piasku i natychmiast zatykają tchawicę.'
        feedback: 'Jest dokładnie odwrotnie – $\text{PM}_{2{,}5}$ ma średnicę poniżej 2,5 mikrometra (ponad 20 razy mniej niż grubość włosa).'
      - text: 'Zjawisko dotyczy wyłącznie terenów polarnych i nie występuje w polskich miastach.'
        feedback: 'Wysokie stężenia $\text{PM}_{2{,}5}$ to główny problem zimowego smogu w wielu polskich miastach i wsiach.'
  - question: Który zestaw zawiera wyłącznie odnawialne źródła energii (OZE)?
    options:
      - text: 'energia słoneczna, energia wiatru, energia geotermalna, energia wody'
        correct: true
      - text: 'energia słoneczna, gaz ziemny, energia wiatru'
        feedback: 'Gaz ziemny to paliwo kopalne – należy do źródeł nieodnawialnych.'
      - text: 'węgiel kamienny, ropa naftowa, biomasa'
        feedback: 'Węgiel kamienny i ropa naftowa to źródła nieodnawialne.'
      - text: 'energia wiatru, uran, torf'
        feedback: 'Uran i torf mają skończone zasoby w skorupie ziemskiej – są nieodnawialnymi źródłami energii.'
  - question: W jaki sposób nowoczesna elektrownia węglowa ogranicza emisję $\text{SO}_2$ oraz pyłów?
    options:
      - text: 'Stosuje instalacje odsiarczania (wiążące $\text{SO}_2$ np. w gips) oraz elektrofiltry wyłapujące pyły.'
        correct: true
      - text: 'Wykorzystuje wyłącznie wyższe kominy, dzięki czemu zanieczyszczenia znikają w kosmosie.'
        feedback: 'Wysoki komin tylko rozprasza spaliny na większym obszarze – nie zmniejsza emisji.'
      - text: 'Dolewa wodę do węgla przed spaleniem, aby zamienić go w energię słoneczną.'
        feedback: 'Woda nie zamienia węgla w OZE – do usuwania $\text{SO}_2$ i pyłów służą specjalne instalacje chemiczne i elektrofiltry.'
```

## Podsumowanie

- Spalanie paliw kopalnych prowadzi do emisji czterech głównych zanieczyszczeń: **$\text{CO}_2$** (wzmacnia efekt cieplarniany i napędza zmianę klimatu), **$\text{SO}_2$** (kwaśne deszcze i choroby dróg oddechowych), **$\text{CO}$** (śmiertelnie toksyczny czad) oraz **pyłów zawieszonych $\text{PM}_{10}$ i $\text{PM}_{2{,}5}$** (smog i choroby płuc oraz serca).
- **Katalizatory (reaktory katalityczne)** w samochodach zamieniają trujące $\text{CO}$, węglowodory i tlenki azotu w mniej szkodliwe $\text{CO}_2$, $\text{H}_2\text{O}$ i $\text{N}_2$, natomiast w elektrowniach **elektrofiltry, instalacje odsiarczania i katalizatory SCR** drastycznie ograniczają emisję pyłów, $\text{SO}_2$ i tlenków azotu.
- Żaden katalizator nie usuwa głównego produktu spalania paliw kopalnych – **$\text{CO}_2$**. Dlatego ochrona klimatu wymaga stopniowego odchodzenia od paliw kopalnych.
- **Nieodnawialne źródła energii** (węgiel, ropa, gaz, uran) mają skończone zasoby, natomiast **odnawialne źródła energii (OZE)** – słońce, wiatr, woda, geotermia i zrównoważona biomasa – odtwarzają się stale i pozwalają produkować energię bez niszczenia klimatu.
