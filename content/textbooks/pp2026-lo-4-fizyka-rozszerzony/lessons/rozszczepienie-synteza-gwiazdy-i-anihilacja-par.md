---
title: 'Rozszczepienie uranu, synteza termojądrowa, ewolucja gwiazd oraz kreacja i anihilacja par'
requirements: ["XII.15", "XII.16", "XII.17", "XII.18", "XII.19"]
minutes: 50
status: recenzja
goals:
  - opiszesz mechanizm rozszczepienia uranu-235, warunki podtrzymania reakcji łańcuchowej, rolę moderatora i prętów regulacyjnych oraz zasadę działania elektrowni jądrowej,
  - wyjaśnisz warunki zachodzenia syntezy termojądrowej w gwiazdach oraz przedstawisz dwie główne ścieżki ewolucji gwiazd w zależności od ich masy początkowej,
  - wyznaczysz zużycie paliwa jądrowego w elektrowni, ubytek masy Słońca z mocy promieniowania oraz energię i długość fali fotonów powstających w anihilacji par,
  - uzasadnisz z zasad zachowania energii, pędu i ładunku konieczność powstawania co najmniej dwóch fotonów w anihilacji oraz obecności jądra atomowego w kreacji par.
keywords: [rozszczepienie jądra, reakcja łańcuchowa, masa krytyczna, moderator, pręty regulacyjne, elektrownia jądrowa, synteza termojądrowa, cykl proton-proton, ewolucja gwiazd, biały karzeł, supernowa, gwiazda neutronowa, czarna dziura, kreacja par, anihilacja par, pozyton]
---

## Co łączy reaktor jądrowy, blask gwiazd i szpitalny skaner PET?

Na pierwszy rzut oka elektrownia jądrowa, wybuch supernowej oddalonej o tysiące lat świetlnych i nowoczesny tomograf PET w szpitalu onkologicznym nie mają ze sobą nic wspólnego. A jednak wszystkie trzy działają dzięki dokładnie temu samemu prawu przyrody – zamianie masy spoczynkowej w energię (i odwrotnie) opisanej równaniem $E_0 = mc^2$, przy jednoczesnym rygorystycznym zachowaniu pędu, ładunku elektrycznego i liczby nukleonów.

Z poprzednich lekcji wiesz już, dlaczego krzywa energii wiązania na nukleon ma szczyt w okolicy żelaza ${}^{56}_{26}\text{Fe}$. Teraz zobaczymy oba zbocza tej krzywej w akcji: **rozszczepienie** ciężkiego uranu w ziemskich reaktorach oraz **syntezę** lekkiego wodoru napędzającą życie i śmierć gwiazd. Na koniec dotrzemy do najbardziej radykalnej przemiany materii w promieniowanie – **anihilacji** i **kreacji** par elektron–pozyton, w których $100\%$ masy spoczynkowej zamienia się w fotony gamma!

```recap
title: Zanim zaczniesz – odśwież krzywą energii wiązania, równoważność masy i ewolucję gwiazd
prompt: Wybierz kartę, jeśli chcesz szybko przypomnieć sobie deficyt masy, wzór E₀ = mc² albo podstawowe pojęcia z energetyki jądrowej i astrofizyki.
tabs:
  - label: Deficyt masy i krzywa energii wiązania
    text: 'Energia wiązania na nukleon $\frac{E_w}{A}$ jest bliska maksimum dla żelaza ${}^{56}_{26}\text{Fe}$ ($\approx 8{,}8\ \text{MeV}$). Energia uwalnia się zarówno przy rozszczepianiu bardzo ciężkich jąder (uran), jak i przy syntezie lekkich jąder (wodór w hel).'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/jadro-atomowe-deficyt-masy-i-energia-wiazania
    linkLabel: Otwórz lekcję o deficycie masy i energii wiązania
  - label: Równoważność masy i energii
    text: 'Każdej masie spoczynkowej $m$ odpowiada energia spoczynkowa $E_0 = mc^2$. Gdy ciało (np. Słońce) wypromieniowuje energię $\Delta E$, jego masa maleje dokładnie o $\Delta m = \frac{\Delta E}{c^2}$.'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/szczegolna-teoria-wzglednosci-i-energia-relatywistyczna
    linkLabel: Otwórz lekcję o szczególnej teorii względności
  - label: Elektrownie jądrowe i synteza – ujęcie podstawowe
    text: 'W reaktorze jądrowym energia rozszczepienia ogrzewa wodę, para napędza turbinę i generator prądu. W jądrach gwiazd ciśnienie i wysoka temperatura pozwalają na fuzję wodoru w hel.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-vi-6
    linkLabel: Otwórz lekcję podstawową o elektrowniach jądrowych i gwiazdach
  - label: Życie i śmierć gwiazd
    text: 'Gwiazda żyje dzięki równowadze między grawitacją ściskającą gaz do środka a ciśnieniem gorącej plazmy i promieniowania wypychającym ją na zewnątrz. Gdy paliwo w jądrze się wyczerpie, los gwiazdy zależy od jej masy początkowej.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/ewolucja-gwiazd
    linkLabel: Otwórz lekcję podstawową o ewolucji gwiazd
```

## Rozszczepienie uranu-235, reakcja łańcuchowa i elektrownia jądrowa

Jądro izotopu uranu ${}^{235}_{\ 92}\text{U}$ jest niezwykle ciężkie i niestabilne – niczym napięta, drgająca kropla cieczy. Gdy pochłonie ono **powolny (termiczny) neutron**, na ułamek sekundy powstaje wzbudzone jądro ${}^{236}_{\ 92}\text{U}^*$, które wydłuża się, przewęża w środku i pęka pod wpływem odpychania elektrostatycznego swoich $92$ protonów na dwa lżejsze jądra (zwane fragmentami rozszczepienia) oraz $2$ lub $3$ nowe szybkie neutrony. Jeden z typowych kanałów rozszczepienia ma postać:

$$
{}^{235}_{\ 92}\text{U} + {}^1_0\text{n} \to {}^{141}_{\ 56}\text{Ba} + {}^{92}_{36}\text{Kr} + 3\,{}^1_0\text{n} + Q \quad (Q \approx 200\ \text{MeV})
$$

Sprawdź od razu bilans: $235 + 1 = 141 + 92 + 3 \cdot 1 = 236$ oraz $92 + 0 = 56 + 36 + 0 = 92$. Ponieważ produkty (bar i krypton oraz jądra powstające w ich kolejnych szybkich rozpadach $\beta^-$) mają energię wiązania na nukleon o ok. $0{,}85\ \text{MeV}$ wyższą niż uran-235, w każdym pojedynczym rozszczepieniu uwalnia się średnio $235 \cdot 0{,}85\ \text{MeV} \approx 200\ \text{MeV}$ energii (głównie jako energia kinetyczna odpychających się fragmentów, która szybko zamienia się w ciepło paliwa)!

Kluczowym odkryciem było to, że rozszczepienie wywołane przez **jeden** neutron uwalnia średnio **$2{,}5$ nowych neutronów**, które mogą wywołać kolejne rozszczepienia – powstaje **reakcja łańcuchowa**. O jej przebiegu decyduje **współczynnik powielania neutronów $k$** (stosunek liczby rozszczepień w kolejnym pokoleniu do liczby rozszczepień w pokoleniu poprzednim):
- **$k < 1$ (stan podkrytyczny):** każde kolejne pokolenie jest mniejsze – reakcja samorzutnie wygasa.
- **$k = 1$ (stan krytyczny):** dokładnie jeden neutron z każdego rozszczepienia wywołuje następne rozszczepienie – reaktor pracuje ze stałą, kontrolowaną mocą.
- **$k > 1$ (stan nadkrytyczny):** liczba rozszczepień rośnie wykładniczo – niewielkie $k > 1$ służy kontrolowanemu zwiększaniu mocy przy rozruchu reaktora, a gwałtowne niekontrolowane $k \gg 1$ prowadzi do wybuchu jądrowego.

Aby reakcja łańcuchowa w ogóle mogła się utrzymać ($k \ge 1$), próbka materiału rozszczepialnego musi mieć co najmniej **masę krytyczną** – w zbyt małym kawałku paliwa stosunek powierzchni do objętości jest duży i zbyt wiele neutronów ucieka na zewnątrz, zanim trafi w kolejne jądro uranu.

Przetestuj w poniższej scenie, jak **moderator** (woda) i **pręty regulacyjne** pozwalają sterować współczynnikiem $k$ w rdzeniu reaktora.

```scene
experiment: 'Porównaj wpływ moderatora i prętów na neutrony. Co zmienia ich prędkość, a co usuwa je z reakcji łańcuchowej?'
model: fizyka/reaktor-jadrowy
title: Od jednego rozszczepienia do reakcji łańcuchowej
caption: 'Model jest umowny: pokazuje cztery rozszczepienia i dziesięć neutronów. W prawdziwym rdzeniu jąder jest niewyobrażalnie wiele, a reaktor odchodzi od stanu „dokładnie jeden następny” o ułamki procenta.'
height: 440
params: { widok: rdzen, prety: 50, moderator: true }
controls:
  - id: widok
    label: Widok
    type: choice
    value: rozszczepienie
    options:
      - { value: rozszczepienie, label: jedno jądro }
      - { value: rdzen, label: rdzeń reaktora }
  - { id: prety, label: Zanurzenie prętów, type: slider, min: 0, max: 100, step: 25, value: 50, unit: '%' }
  - { id: moderator, label: Woda w rdzeniu, type: toggle, value: true }
steps:
  - title: Neutron leci w stronę jądra
    text: 'To jądro uranu-235: $92$ protony i $143$ neutrony. Z lewej nadlatuje powolny neutron. Kliknij **wyślij neutron** albo przejdź dalej.'
    state: { widok: rozszczepienie, etap: przed, produkty: 3n }
  - title: Jądro pęka
    text: 'Jądro pochłania neutron i na chwilę staje się uranem-236. Wydłuża się i pęka na dwa lżejsze jądra – tu bar i krypton – oraz $3$ nowe neutrony. Sprawdź sumy pod równaniem.'
    state: { widok: rozszczepienie, etap: po, produkty: 3n }
  - title: Nie zawsze tak samo
    text: 'Inne jądro uranu może pęknąć inaczej, na przykład na bar-144, krypton-90 i $2$ neutrony. Liczba nukleonów i ładunek zawsze się zgadzają.'
    state: { widok: rozszczepienie, etap: po, produkty: 2n }
  - title: Cztery rozszczepienia w rdzeniu
    text: 'W prętach paliwowych pękły $4$ jądra (rozdzielone, w obwódkach) i wyrzuciły razem $10$ neutronów. Śledź ich tory. Zygzak to zderzenia z cząsteczkami wody, które spowalniają neutron.'
    state: { widok: rdzen, prety: 50, moderator: true }
  - title: Reakcja stała
    text: 'Dwa neutrony pochłonęły **pręty regulacyjne**, cztery przepadły, a cztery rozszczepiły kolejne jądra. Z $4$ rozszczepień są $4$ następne, więc moc reaktora się nie zmienia.'
    state: { widok: rdzen, prety: 50, moderator: true }
  - title: Pręty głębiej
    text: 'Wsuwamy pręty do końca. Przecinają tory kolejnych neutronów i z $4$ rozszczepień zostają $2$ następne, potem $1$. Reakcja **wygasa** – tak wyłącza się reaktor.'
    state: { widok: rdzen, prety: 100, moderator: true }
  - title: Pręty wyżej
    text: 'Wyciągnięte pręty nie pochłaniają nic: $4$ rozszczepienia dają $6$ następnych i każde pokolenie jest liczniejsze. Reakcja **narasta**.'
    state: { widok: rdzen, prety: 0, moderator: true }
  - title: Gdy woda zamienia się w parę
    text: 'Bez ciekłej wody neutrony nie mają o co się zderzać i zostają szybkie. Takich jądra uranu-235 prawie nie wychwytują, więc reakcja sama słabnie.'
    state: { widok: rdzen, prety: 50, moderator: false }
parts:
  - id: paliwo
    name: Jądra uranu-235
    text: 'W widoku jednego jądra widać wszystkie nukleony. W rdzeniu każde małe grono kulek to jedno jądro w pręcie paliwowym; rozdzielone grona w obwódce to jądra, które właśnie pękły.'
  - id: neutrony
    name: Neutrony
    text: 'Każde rozszczepienie uwalnia $2$ albo $3$ neutrony. Obwódka wokół jądra na końcu toru oznacza, że ten neutron wywoła następne rozszczepienie.'
  - id: prety
    name: Pręty regulacyjne
    text: 'Zawierają bor albo kadm, które silnie pochłaniają neutrony. Im głębiej są wsunięte, tym więcej torów przecinają.'
  - id: moderator
    name: Woda – moderator i chłodziwo
    text: 'Neutrony z rozszczepienia są bardzo szybkie. W zderzeniach z cząsteczkami wody zwalniają, a powolne neutrony jądra uranu-235 wychwytują najłatwiej. Ta sama woda odbiera ciepło z prętów.'
  - id: straty
    name: Neutrony stracone
    text: 'Część neutronów ucieka z rdzenia, a część pochłaniają woda i materiały konstrukcyjne (krzyżyk). W modelu to zawsze $4$ z $10$.'
  - id: bilans
    name: Bilans
    text: 'W widoku jednego jądra: równanie reakcji z sumami indeksów. W rdzeniu: ile z $10$ neutronów pochłonęły pręty, ile przepadło i ile wywoła kolejne rozszczepienia.'
  - id: pokolenia
    name: Kolejne pokolenia
    text: 'Liczba rozszczepień w następnych pokoleniach neutronów, gdy w pierwszym było ich $100$. Słupki równe – reakcja stała, coraz niższe – wygasa, coraz wyższe – narasta.'
```

**Sprawdź na modelu.** Porównaj los neutronu po zderzeniu z moderatorem i po pochłonięciu przez pręt regulacyjny. Który proces usuwa neutron z reakcji łańcuchowej?

```callout
kind: zapamietaj
title: Nie myl roli moderatora z rolą prętów regulacyjnych!
text: |
  To jedna z najczęstszych pułapek na maturze z fizyki:
  - **Moderator** (lekka woda $\text{H}_2\text{O}$, ciężka woda $\text{D}_2\text{O}$ lub grafit) **SPOWALNIA** szybkie neutrony w zderzeniach sprężystych, ale **NIE pochłania** ich masowo. Dzięki spowolnieniu neutronów do prędkości termicznych prawdopodobieństwo wychwytu przez ${}^{235}_{\ 92}\text{U}$ rośnie kilkaset razy – moderator więc **ułatwia** reakcję łańcuchową!
  - **Pręty regulacyjne** (z boru lub kadmu) **POCHŁANIAJĄ** nadmiar neutronów. Ich głębsze wsunięcie zmniejsza $k$ i **spowalnia lub wygasza** reakcję łańcuchową.
```

W typowej współczesnej **elektrowni jądrowej z reaktorem wodnym ciśnieniowym (PWR)** energia przepływa przez **trzy hermetycznie rozdzielone obiegi wody**, co gwarantuje bezpieczeństwo radiologiczne:
1. **Obieg pierwotny (zamknięty w żelbetowej obudowie bezpieczeństwa):** woda pod ciśnieniem ok. $15\ \text{MPa}$ (dzięki czemu nie wrze mimo temperatury ok. $320^\circ\text{C}$) pełni rolę moderatora i chłodziwa, odbierając ciepło z prętów paliwowych (wzbogacony $\text{UO}_2$, ok. $3\text{–}5\%$ izotopu ${}^{235}\text{U}$) i oddając je w wymienniku ciepła (wytwornicy pary).
2. **Obieg wtórny:** czysta, nieradioaktywna woda zamienia się w wytwornicy w parę pod wysokim ciśnieniem, napędza turbinę parową połączoną z generatorem prądu elektrycznego, a następnie skrapla się w skraplaczu i wraca do wytwornicy.
3. **Obieg chłodzący (trzeci):** woda z rzeki, morza lub chłodni kominowej chłodzi skraplacz (białe obłoki nad chłodniami kominowymi to zwykła para wodna z trzeciego obiegu, a nie „dym” ani substancje promieniotwórcze!).

**Bilans korzyści i wyzwań energetyki jądrowej:**
- **Korzyści:** niemal zerowa emisja gazów cieplarnianych ($\text{CO}_2$) i pyłów w czasie pracy, stabilna moc niezależna od pogody i pory doby, znikome zużycie paliwa i mała powierzchnia terenu w porównaniu z elektrowniami węglowymi czy OZE.
- **Wyzwania i ryzyka:** powstawanie wysokoaktywnego wypalonego paliwa wymagającego wieloletniego chłodzenia, a potem bezpiecznego składowania geologicznego (lub przerobu), bardzo wysokie koszty i długi czas budowy, oraz konieczność wielostopniowych, pasywnych systemów chłodzenia awaryjnego (aby zapobiec stopieniu rdzenia przez ciepło powyłączeniowe rozpadów promieniotwórczych produktów rozszczepienia).

## Synteza termojądrowa i ewolucja gwiazd

Zajrzyjmy teraz na lewe zbocze krzywej energii wiązania. Dlaczego Słońce i miliardy innych gwiazd świecą przez miliardy lat? Źródłem ich energii jest **synteza termojądrowa (fuzja)** – łączenie lekkich jąder w cięższe. W jądrze Słońca (w temperaturze ok. $15\ \text{mln K}$ i przy ogromnym ciśnieniu) dominuje wieloetapowy **cykl proton–proton**, którego sumaryczny bilans sprowadza się do przemiany czterech protonów w jedno jądro helu-4:

$$
4\,{}^1_1\text{H} + 2\,e^- \to {}^4_2\text{He} + 2\,\nu_e + Q \quad (Q \approx 26{,}7\ \text{MeV})
$$

(Wartość $Q \approx 26{,}7\ \text{MeV}$ obejmuje również anihilację dwóch powstałych pozytonów z dwoma elektronami plazmy słonecznej; ok. $2\%$ tej energii unoszą z wnętrza Słońca niemal nieoddziałujące neutrina $\nu_e$.)

Dodatnie jądra wodoru odpychają się elektrycznie. W gorącym i gęstym wnętrzu Słońca zderzenia są częste, ale nawet tam typowa energia protonów jest znacznie niższa od wysokości **bariery Coulomba**. Dzięki zjawisku **tunelowania kwantowego** protony mogą z małym prawdopodobieństwem przeniknąć przez barierę. Wzrost temperatury zwiększa udział zderzeń, przy których takie zbliżenie jest bardziej prawdopodobne.

Życie każdej gwiazdy to nieustanne przeciąganie liny między **grawitacją** (ciągnącą materię do środka) a **ciśnieniem gorącego gazu i promieniowania** (wypychającym warstwy na zewnątrz). Gdy gwiazda powstaje z zapadającego się obłoku gazu i pyłu i w jej jądrze zapala się synteza wodoru w hel, wchodzi na stabilny **ciąg główny** (na którym spędza ok. $90\%$ życia – Słońce ma tu łącznie ok. $10$ miliardów lat). Co dzieje się, gdy w jądrze skończy się wodór? Dalszy los gwiazdy rozwidla się na **dwie główne ścieżki**, zależne od jej masy początkowej (granicą jest ok. $8\,M_\odot$, czyli ośmiokrotność masy Słońca):

- **Ścieżka 1 – gwiazdy o małej i średniej masie ($M \lesssim 8\,M_\odot$, jak Słońce):** jądro kurczy się i rozgrzewa, a zewnętrzne warstwy rozdymają się ogromnie – gwiazda staje się **czerwonym olbrzymem**. W jądrze zapala się synteza helu w węgiel i tlen, lecz gwiazda nie ma dość masy, by osiągnąć temperaturę syntezy cięższych pierwiastków. Na końcu zewnętrzna otoczka odrywa się jako świecąca **mgławica planetarna**, a odsłonięte, gorące, niezwykle gęste jądro węglowo-tlenowe stygnie powoli jako **biały karzeł** (masa rzędu Słońca ściśnięta do rozmiarów Ziemi!).
- **Ścieżka 2 – gwiazdy masywne ($M > 8\,M_\odot$):** wypalają paliwo znacznie szybciej (żyją tylko miliony lat!), rozdymają się do **czerwonych nadolbrzymów** i dzięki ogromnej masie osiągają temperatury pozwalające na kolejne etapy syntezy: hel $\to$ węgiel $\to$ neon $\to$ tlen $\to$ krzem $\to$ **żelazo ${}^{56}_{26}\text{Fe}$**. W jądrze bogatym w pierwiastki z grupy żelaza dalsza synteza nie zapewnia już energii potrzebnej do utrzymania równowagi. Gdy ciśnienie przestaje równoważyć grawitację, jądro zapada się. Może dojść do wybuchu supernowej. Pozostałością po zapadnięciu jądra jest gwiazda neutronowa lub czarna dziura.

**Skąd pochodzą cięższe pierwiastki?** Jądra mogą wychwytywać neutrony, a późniejsze rozpady beta zmieniają liczbę protonów. Powolny wychwyt neutronów w późnych fazach życia gwiazd prowadzi m.in. do powstawania ołowiu. Szybki wychwyt, np. w materii wyrzuconej podczas zderzenia gwiazd neutronowych, pozwala wytworzyć m.in. złoto i uran.

Obejrzyj na nocnym zimowym niebie prawdziwe przykłady gwiazd na różnych etapach obu tych ścieżek – Syriusza (z jego towarzyszem białym karłem), pomarańczową Betelgezę i gorącego niebieskiego Rigla!

```scene
experiment: 'Wybierz dwie gwiazdy o różnej jasności widomej. Jakich danych jeszcze potrzebujesz, by porównać ich moce promieniowania?'
model: fizyka/nocne-niebo
title: 'Etapy życia gwiazd na zimowym niebie'
caption: 'Niebo nad Polską, widok na południe, 15 stycznia o 22:00. Położenia i jasności jasnych gwiazd są prawdziwe, barwy oddano w przybliżeniu. Słabe gwiazdy tła rozmieszczono umownie.'
height: 460
params: { tryb: kompas, widok: poludnie, pora: zima }
controls:
  - { id: nazwy, label: Linie i nazwy gwiazdozbiorów, type: toggle, value: true }
  - { id: pomoc, label: Linie prowadzące, type: toggle, value: false }
steps:
  - title: Orion i Syriusz
    text: 'Wszystkie te punkty wyglądają podobnie, ale to gwiazdy o różnych masach i w różnym wieku. Trzy z nich pokazują trzy etapy ewolucji gwiazd z tej lekcji: **Syriusz**, **Betelgeza** i **Rigel**.'
    state: { nazwy: true, pomoc: false, luna: 0 }
  - title: 'Syriusz: ciąg główny'
    text: 'Najjaśniejsza gwiazda nocnego nieba ma masę ok. $2\,M_\odot$ i tak jak Słońce spokojnie zamienia wodór w hel. Krąży wokół niej niewidoczny gołym okiem towarzysz, Syriusz B – **biały karzeł**: masa zbliżona do Słońca ściśnięta do rozmiarów Ziemi. Tak wygląda koniec ścieżki 1.'
    focus: syriusz
    state: { nazwy: true, pomoc: true, luna: 0 }
  - title: 'Betelgeza: czerwony nadolbrzym'
    text: 'Gwiazda w lewym górnym rogu Oriona ma pomarańczowy odcień. To gwiazda o masie kilkunastu $M_\odot$, która zużyła wodór w jądrze i rozdęła się setki razy. Jej powierzchnia ostygła do ok. $3500\text{ K}$ – stąd barwa. Czeka ją wybuch supernowej: koniec ścieżki 2.'
    focus: orion
    state: { nazwy: true, pomoc: false, luna: 0 }
  - title: 'Rigel: masywna i gorąca'
    text: 'Gwiazda w prawym dolnym rogu Oriona świeci niebieskawo: powierzchnia Rigla ma ok. $12\,000\text{ K}$. To też gwiazda masywna, o mocy promieniowania dziesiątki tysięcy razy większej niż Słońce. Takie gwiazdy żyją zaledwie miliony lat – wszystkie, które dziś widzisz, są kosmicznie młode.'
    focus: orion
    state: { nazwy: true, pomoc: false, luna: 0 }
  - title: Gdzie rodzą się nowe gwiazdy?
    text: 'Poniżej trzech gwiazd Pasa Oriona leży Mgławica Oriona – obłok gazu i pyłu, w którym właśnie powstają gwiazdy (scena jej nie rysuje; pod ciemnym niebem widać ją jako mglistą plamkę). Materię do takich obłoków dostarczyły wcześniejsze pokolenia gwiazd.'
    state: { nazwy: true, pomoc: true, luna: 0 }
  - title: 'Twoja kolej: ile pożyje Syriusz?'
    text: 'Skorzystaj ze wzoru $\frac{L}{L_\odot} \approx \left(\frac{M}{M_\odot}\right)^{3{,}5}$ dla $M = 2\,M_\odot$ i oszacuj czas życia Syriusza na ciągu głównym, jeśli Słońce ma na to $10$ miliardów lat. Kliknij też **obracaj niebo** i sprawdź, w którą stronę wędruje Orion w ciągu nocy.'
    state: { nazwy: true, pomoc: false, luna: 0 }
parts:
  - id: orion
    name: Orion
    text: 'Gwiazdozbiór z dwiema masywnymi gwiazdami u kresu życia: pomarańczową Betelgezą (czerwony nadolbrzym) i niebieskawym Riglem. Barwa gwiazdy zdradza temperaturę jej powierzchni.'
  - id: syriusz
    name: Syriusz
    text: 'Gwiazda ciągu głównego o masie ok. $2\,M_\odot$, odległa o niecałe 9 lat świetlnych. Jej towarzysz, Syriusz B, to jeden z najbliższych białych karłów.'
  - id: droga-mleczna
    name: Droga Mleczna
    text: 'Dysk naszej Galaktyki widziany od środka. W jego obłokach gazu i pyłu rodzą się kolejne pokolenia gwiazd.'
```

```recap
title: Moc, sprawność i przeliczanie liczby jąder przez masę molową
prompt: W pierwszych dwóch przykładach rachunkowych połączymy fizykę jądrową z mocą elektrowni oraz stałą Avogadra. Odśwież te dwa narzędzia przed obliczeniami.
tabs:
  - label: Moc, energia i sprawność elektrowni
    text: 'Moc to energia przekazywana w jednostce czasu: $P = \frac{E}{t}$, skąd $E = P \cdot t$. Sprawność elektrowni cieplnej lub jądrowej wynosi $\eta = \frac{P_{\text{el}}}{P_{\text{ciepl}}}$, więc wymagana moc cieplna reaktora jest większa od mocy elektrycznej: $P_{\text{ciepl}} = \frac{P_{\text{el}}}{\eta}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/praca-moc-i-pole-pod-wykresem
    linkLabel: Otwórz lekcję o pracy i mocy
  - label: Liczba jąder z masy molowej i stałej Avogadra
    text: 'Jeden mol substancji zawiera $N_A = 6{,}022 \cdot 10^{23}$ cząstek (jąder) i ma masę molową $M$ (dla ${}^{235}\text{U}$: $M = 235\ \text{g/mol} = 0{,}235\ \text{kg/mol}$). Zatem masa $N$ jąder wynosi $m = N \cdot \frac{M}{N_A}$, a masa jednego jądra to $m_1 = \frac{M}{N_A}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: Otwórz lekcję o jednostkach SI i szacowaniu
```

## Kreacja i anihilacja par cząstka–antycząstka

W rozszczepieniu uranu w energię zamienia się zaledwie ok. $0{,}09\%$ masy jądra, a w syntezie wodoru w Słońcu ok. $0{,}7\%$. Czy istnieje proces, w którym **całe $100\%$ masy spoczynkowej** zamienia się w czyste promieniowanie – i proces odwrotny, w którym z czystego światła powstaje materia? Tak!

Każda cząstka elementarna materii ma swoją **antycząstkę** o dokładnie tej samej masie spoczynkowej, lecz przeciwnym znaku ładunku elektrycznego. Antycząstką elektronu ($e^-$, masa $m_e$, ładunek $-e$) jest **pozyton** ($e^+$, masa $m_e$, ładunek $+e$, odkryty w 1932 roku przez Carla Andersona w promieniowaniu kosmicznym). Ich energia spoczynkowa wynosi:

$$
\begin{gathered}
E_{0,e} = m_e c^2 = 9{,}109 \cdot 10^{-31}\ \text{kg} \cdot \left(2{,}998 \cdot 10^8\ \text{m/s}\right)^2 \\
\approx 8{,}187 \cdot 10^{-14}\ \text{J} \approx 0{,}511\ \text{MeV}
\end{gathered}
$$

Zanim przeanalizujemy oba procesy, przypomnij sobie wzór na pęd fotonu oraz zasadę zachowania pędu – bez nich nie zrozumiesz najważniejszych warunków kreacji i anihilacji!

```recap
title: Pęd fotonu i zasada zachowania pędu – klucz do kreacji i anihilacji par
prompt: Zarówno liczba fotonów w anihilacji, jak i konieczność obecności jądra atomowego w kreacji par wynikają wprost z zasady zachowania pędu dla fotonów. Odśwież te trzy karty!
tabs:
  - label: Pęd fotonu p = E/c = h/λ
    text: 'Choć foton ma zerową masę spoczynkową, zawsze niesie niezerowy pęd skierowany wzdłuż kierunku swego ruchu: $p_\gamma = \frac{E_\gamma}{c} = \frac{hf}{c} = \frac{h}{\lambda}$. Foton o energii $E_\gamma > 0$ nigdy nie może mieć pędu równego zeru!'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/widma-atomowe-model-bohra-i-odrzut-atomu
    linkLabel: Otwórz lekcję o pędzie fotonu i odrzucie atomu
  - label: Zasada zachowania pędu
    text: 'W układzie izolowanym wektorowa suma pędów wszystkich cząstek (i fotonów!) przed zjawiskiem musi być dokładnie równa wektorowej sumie pędów po zjawisku: $\vec{p}_{\text{przed}} = \vec{p}_{\text{po}}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/ped-poped-i-zasada-zachowania-pedu
    linkLabel: Otwórz lekcję o zasadzie zachowania pędu
  - label: Energia, częstotliwość i długość fali fotonu
    text: 'Energia fotonu wiąże się z częstotliwością $f$ i długością fali $\lambda$ wzorem $E_\gamma = hf = \frac{hc}{\lambda}$, gdzie $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$ oraz $c = 3{,}00 \cdot 10^8\ \text{m/s}$.'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/promieniowanie-termiczne-fotony-i-zjawisko-fotoelektryczne
    linkLabel: Otwórz lekcję o fotonach i zjawisku fotoelektrycznym
```

```callout
kind: definicja
title: Anihilacja oraz kreacja pary elektron–pozyton
text: |
  1. **Anihilacja pary elektron–pozyton:** gdy elektron spotyka pozyton, obie cząstki znikają, a cała ich energia (spoczynkowa plus kinetyczna) zamienia się w energię **co najmniej dwóch fotonów gamma**:

  $$
  e^- + e^+ \to \gamma_1 + \gamma_2
  $$

  - **Zachowanie ładunku:** $(-e) + (+e) = 0 \to 0 + 0$.
  - **Dlaczego MUSZĄ powstać co najmniej DWA fotony?** Rozważmy spoczywającą parę ($E_k \approx 0$). Jej całkowity pęd przed anihilacją wynosi $\vec{p}_{\text{przed}} = \vec{0}$. Gdyby powstał tylko **jeden** foton o energii $2m_e c^2$, miałby niezerowy pęd $p_\gamma = \frac{2m_e c^2}{c} = 2m_e c \neq 0$, co złamałoby zasadę zachowania pędu! Powstają więc dwa fotony o przeciwnych wektorach pędu ($\vec{p}_1 = -\vec{p}_2$), a więc o **równych wartościach pędów i równych energiach** lecące pod kątem $180^\circ$ względem siebie:

  $$
  E_{\gamma,1} = E_{\gamma,2} = m_e c^2 = 0{,}511\ \text{MeV} \quad (\text{dla pary spoczywającej})
  $$

  2. **Kreacja pary elektron–pozyton:** wysokoenergetyczny foton $\gamma$, przechodząc w silnym polu elektrycznym w pobliżu **jądra atomowego** (lub innej cząstki), może zniknąć, tworząc parę cząstka–antycząstka:

  $$
  \gamma \xrightarrow{\text{pole jądra}} e^- + e^+
  $$

  - **Energia progowa (minimalna) fotonu:** aby w ogóle mogły powstać dwie cząstki o masie $m_e$ każda, energia fotonu musi wynosić co najmniej:

  $$
  E_{\gamma,\min} = 2 m_e c^2 = 1{,}022\ \text{MeV}
  $$

  - **Dlaczego kreacja pary przez pojedynczy foton NIE może zajść w idealnej próżni (bez jądra atomowego)?** Gdyby samotny foton zamienił się w parę $e^- + e^+$ w próżni, to w układzie środka masy powstałej pary całkowity pęd pary wynosiłby zero ($\vec{p}'_{\text{pary}} = \vec{0}$), a jej energia wynosiłaby co najmniej $2m_e c^2 > 0$. Tymczasem foton w żadnym układzie odniesienia nie ma zerowego pędu, dopóki ma niezerową energię ($p'_\gamma = \frac{E'_\gamma}{c} > 0$)! Obecność ciężkiego jądra atomowego w pobliżu ratuje bilans: jądro przejmuje nadmiar pędu, pobierając przy tym znikomą energię kinetyczną ($\frac{p_{\text{jądra}}^2}{2M_{\text{jądra}}} \approx 0$).
```

Zjawisko anihilacji nie jest wyłącznie ciekawostką z akceleratorów – każdego dnia ratuje życie w **pozytonowej tomografii emisyjnej (PET)**! Pacjentowi podaje się glukozę znakowaną izotopem ${}^{18}_{\ 9}\text{F}$ (rozpad $\beta^+$), która gromadzi się najintensywniej w komórkach nowotworowych. Wyemitowany pozyton po przebyciu ok. $1\ \text{mm}$ wyhamowuje niemal do zera i anihiluje z napotkanym elektronem tkanki, wysyłając **dwa fotony $\gamma$ po $0{,}511\ \text{MeV}$ dokładnie w przeciwnych kierunkach**. Pierścień detektorów otaczający pacjenta rejestruje oba fotony jednocześnie i wyznacza prostą łączącą oba trafienia, co pozwala z milimetrową dokładnością zrekonstruować trójwymiarowy obraz ogniska choroby!

## Przykłady rozwiązane krok po kroku

W poniższych przykładach przyjmujemy stałe: $c = 3{,}00 \cdot 10^8\ \text{m/s}$, $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$, $1\ \text{MeV} = 1{,}602 \cdot 10^{-13}\ \text{J}$, $N_A = 6{,}022 \cdot 10^{23}\ \text{mol}^{-1}$, $m_e c^2 = 0{,}511\ \text{MeV}$.

### Przykład 1: Ile kilogramów uranu-235 zużywa na dobę wielka elektrownia jądrowa?

Porównajmy apetyt paliwowy reaktora jądrowego ze zwykłą elektrownią węglową! Obliczmy masę czystego izotopu ${}^{235}_{\ 92}\text{U}$ ulegającą rozszczepieniu w ciągu jednej doby w bloku energetycznym o mocy elektrycznej $1000\ \text{MW}$.

```derivation
title: 'Przykład 1: Dobowe zużycie uranu-235 w elektrowni o mocy 1000 MW'
intro: 'Elektrownia jądrowa pracuje ze stałą mocą elektryczną $P_{\text{el}} = 1000\ \text{MW}$ i sprawnością $\eta = 33\%$. W każdym rozszczepieniu jednego jądra ${}^{235}_{\ 92}\text{U}$ (masa molowa $M = 0{,}235\ \text{kg/mol}$) wydziela się średnio energia cieplna $E_1 = 200\ \text{MeV}$. Oblicz masę ${}^{235}_{\ 92}\text{U}$ rozszczepionego w ciągu jednej doby ($t = 86\,400\ \text{s}$).'
task: '\begin{gathered}P_{\text{el}} = 1{,}00 \cdot 10^9\ \text{W},\; \eta = 0{,}33,\; t = 86\,400\ \text{s}, \\ E_1 = 200\ \text{MeV},\; M = 0{,}235\ \text{kg/mol} \implies m =\;?\end{gathered}'
idea: 'Wyprowadzamy jeden spójny wzór na literach: z mocy elektrycznej i sprawności liczymy energię cieplną $E_{\text{ciepl}} = \frac{P_{\text{el}} t}{\eta}$, dzielimy ją przez energię jednego rozszczepienia $E_1$, aby dostać liczbę rozszczepień $N$, a następnie mnożymy $N$ przez masę jednego jądra $\frac{M}{N_A}$.'
steps:
  - label: 'Energia cieplna wytworzona w rdzeniu w ciągu doby'
    eq: 'E_{\text{ciepl}} = P_{\text{ciepl}} \cdot t = \frac{P_{\text{el}} \cdot t}{\eta}'
    op: 'Dzielimy energię cieplną $E_{\text{ciepl}}$ przez energię jednego rozszczepienia $E_1$, aby wyznaczyć liczbę rozszczepionych jąder $N$'
    why: 'Skoro jedno rozszczepienie uwalnia energię $E_1$, to $N$ rozszczepień uwalnia łącznie $N \cdot E_1 = E_{\text{ciepl}}$.'
  - eq: 'N = \frac{E_{\text{ciepl}}}{E_1} = \frac{P_{\text{el}} \cdot t}{\eta \cdot E_1}'
    op: 'Mnożymy liczbę jąder $N$ przez masę jednego jądra $m_1 = \frac{M}{N_A}$, otrzymując łączną masę zużytego ${}^{235}\text{U}$'
    why: 'Jeden mol o masie $M$ zawiera $N_A$ jąder, więc masa $N$ jąder wynosi $m = N \cdot \frac{M}{N_A}$.'
  - eq: 'm = \frac{P_{\text{el}} \cdot t \cdot M}{\eta \cdot E_1 \cdot N_A}'
    op: 'Przeliczamy energię $E_1 = 200\ \text{MeV}$ na dżule oraz kontrolujemy jednostki całego wzoru'
    why: 'Aby waty ($\text{J/s}$) i sekundy skróciły się z $E_1$, musimy wyrazić $E_1$ w dżulach: $E_1 = 200 \cdot 1{,}602 \cdot 10^{-13}\ \text{J} = 3{,}204 \cdot 10^{-11}\ \text{J}$. Wymiar wzoru: $\frac{(\text{J/s})\cdot\text{s}\cdot(\text{kg/mol})}{1\cdot\text{J}\cdot\text{mol}^{-1}} = \text{kg}$.'
  - eq: '\begin{gathered}m = \\ \frac{1{,}00 \cdot 10^9\ \text{W} \cdot 8{,}64 \cdot 10^4\ \text{s} \cdot 0{,}235\ \text{kg/mol}}{0{,}33 \cdot 3{,}204 \cdot 10^{-11}\ \text{J} \cdot 6{,}022 \cdot 10^{23}\ \text{mol}^{-1}}\end{gathered}'
    op: 'Obliczamy osobno licznik ($2{,}0304 \cdot 10^{13}$) oraz mianownik ($6{,}3672 \cdot 10^{12}$)'
    why: 'Oddzielne uporządkowanie potęg dziesiątki ($10^9 \cdot 10^4 = 10^{13}$ w liczniku; $10^{-11} \cdot 10^{23} = 10^{12}$ w mianowniku) chroni przed błędem o rząd wielkości.'
  - eq: 'm = \frac{2{,}0304 \cdot 10^{13}}{6{,}3672 \cdot 10^{12}}\ \text{kg}'
    op: 'Wykonujemy dzielenie ($2{,}0304 : 6{,}3672 \approx 0{,}3189$), mnożymy przez $10^{13-12} = 10$ ($3{,}19\ \text{kg}$) i zaokrąglamy wynik do dwóch cyfr znaczących (jak w podanej sprawności $\eta = 33\%$)'
    why: 'Sprawność $33\%$ jest podana z dokładnością do dwóch cyfr znaczących, więc rzetelny zapis końcowy to ok. $3{,}2\ \text{kg}$.'
final: 'm \approx 3{,}2\ \text{kg}'
result: 'Elektrownia o mocy $1000\ \text{MW}$ (zasilająca ponad milion gospodarstw domowych!) rozszczepia w ciągu całej doby zaledwie ok. $3{,}2\ \text{kg}$ uranu-235 (co odpowiada ok. $8{,}2 \cdot 10^{24}$ rozszczepieniom). Elektrownia węglowa o identycznej mocy spala w tej samej dobie ponad $10\,000$ ton węgla – kilkaset wagonów towarowych każdego dnia!'
```

### Przykład 2: Ile milionów ton masy traci Słońce w każdej sekundzie?

Moc promieniowania elektromagnetycznego wysyłanego przez Słońce we wszystkich kierunkach wynosi około $P_\odot = 3{,}83 \cdot 10^{26}\ \text{W}$. Cała ta energia pochodzi z ubytku masy podczas syntezy wodoru w hel w jądrze Słońca. Policzmy, ile kilogramów masy „wypromieniowuje” Słońce w każdej sekundzie!

```derivation
title: 'Przykład 2: Ubytek masy Słońca w każdej sekundzie'
intro: 'Moc promieniowania Słońca wynosi $P_\odot = 3{,}83 \cdot 10^{26}\ \text{W}$. Korzystając z równoważności masy i energii $\Delta E = \Delta m \cdot c^2$ ($c = 3{,}00 \cdot 10^8\ \text{m/s}$), oblicz masę $\Delta m$ traconą przez Słońce na promieniowanie w każdej sekundzie ($\Delta t = 1\ \text{s}$).'
task: '\begin{gathered}P_\odot = 3{,}83 \cdot 10^{26}\ \text{W},\; c = 3{,}00 \cdot 10^8\ \text{m/s} \\ \implies \frac{\Delta m}{\Delta t} =\;?\end{gathered}'
idea: 'Z definicji mocy w czasie $\Delta t$ Słońce wypromieniowuje energię $\Delta E = P_\odot \Delta t$. Z równania Einsteina $\Delta E = \Delta m \cdot c^2$ porównujemy oba wyrażenia i wyznaczamy szybkość ubytku masy $\frac{\Delta m}{\Delta t} = \frac{P_\odot}{c^2}$.'
steps:
  - label: 'Połączenie definicji mocy z równoważnością masy i energii'
    eq: '\Delta m \cdot c^2 = P_\odot \cdot \Delta t'
    op: 'Dzielimy obie strony równania przez $c^2 \cdot \Delta t > 0$'
    why: 'Otrzymujemy szukany ubytek masy w jednostce czasu $\frac{\Delta m}{\Delta t}$ wyrażony wyłącznie przez znane wielkości $P_\odot$ i $c$.'
  - eq: '\frac{\Delta m}{\Delta t} = \frac{P_\odot}{c^2}'
    op: 'Sprawdzamy jednostki SI i podstawiamy $P_\odot = 3{,}83 \cdot 10^{26}\ \text{W}$ oraz $c = 3{,}00 \cdot 10^8\ \text{m/s}$'
    why: 'Ponieważ $1\ \text{W} = 1\ \frac{\text{J}}{\text{s}} = 1\ \frac{\text{kg}\cdot\text{m}^2}{\text{s}^3}$, dzielenie przez $\text{m}^2/\text{s}^2$ daje dokładnie $\frac{\text{kg}}{\text{s}}$.'
  - eq: '\begin{gathered}\frac{\Delta m}{\Delta t} = \\ \frac{3{,}83 \cdot 10^{26}\ \text{W}}{\left(3{,}00 \cdot 10^8\ \text{m/s}\right)^2}\end{gathered}'
    op: 'Podnosimy mianownik do kwadratu: $(3{,}00 \cdot 10^8)^2 = 9{,}00 \cdot 10^{16}\ \text{m}^2/\text{s}^2$'
    why: 'Pamiętaj, że do kwadratu podnosimy zarówno mantysę ($3{,}00^2 = 9{,}00$), jak i potęgę dziesiątki ($(10^8)^2 = 10^{16}$).'
  - eq: '\frac{\Delta m}{\Delta t} = \frac{3{,}83 \cdot 10^{26}}{9{,}00 \cdot 10^{16}}\ \text{kg/s}'
    op: 'Dzielimy $3{,}83 : 9{,}00 \approx 0{,}4256$ oraz odejmujemy wykładniki $26 - 16 = 10$, zapisując wynik w notacji naukowej'
    why: 'Otrzymujemy $0{,}4256 \cdot 10^{10}\ \text{kg/s} = 4{,}26 \cdot 10^9\ \text{kg/s}$.'
final: '\frac{\Delta m}{\Delta t} \approx 4{,}26 \cdot 10^9\ \text{kg/s} = 4{,}26\ \text{mln ton/s}'
result: 'Słońce zamienia w promieniowanie elektromagnetyczne około $4{,}26$ miliona ton swojej masy w każdej sekundzie! Mimo tej niewyobrażalnej liczby masa Słońca jest tak ogromna ($M_\odot \approx 1{,}99 \cdot 10^{30}\ \text{kg}$), że przez całe $10$ miliardów lat życia na ciągu głównym straci z tego powodu mniej niż $0{,}07\%$ swojej masy.'
```

### Przykład 3: Anihilacja rozpędzonej pary elektron–pozyton

W akceleratorze zderzaczowym naprzeciw siebie lecą elektron i pozyton, z których każdy ma energię kinetyczną $E_k = 0{,}20\ \text{MeV}$. Obie cząstki anihilują, dając dwa identyczne fotony $\gamma$. Obliczmy energię, częstotliwość i długość fali każdego fotonu oraz porównajmy wynik z anihilacją w tomografie PET!

```derivation
prediction:
  question: 'Przed anihilacją całkowity pęd jest zerowy. Jak mogą odlecieć dwa fotony?'
  choices:
    - label: 'Przeciwnie, z dowolnym podziałem energii'
      correct: false
      feedback: 'Przeciwne zwroty wystarczą tylko przy równych długościach wektorów. Foton o większej energii miałby też większy pęd.'
    - label: 'Przeciwnie, z równymi energiami'
      correct: true
      feedback: 'Wektory pędów muszą się znieść. Z $p=E/c$ wynika równość energii, więc każdy foton zabiera połowę energii całego układu, łącznie z energią spoczynkową.'
  figure:
    model: fizyka/ped-fotonow
    alt: 'Dopasuj kąt między pędami dwóch fotonów tak, aby ich suma była zerowa.'
title: 'Przykład 3: Energia, częstotliwość i długość fali fotonów z anihilacji pary e⁻ + e⁺'
intro: 'Elektron i pozyton o równych energiach kinetycznych $E_k = 0{,}20\ \text{MeV}$ lecą dokładnie naprzeciw siebie i ulegają anihilacji na dwa fotony $\gamma$. Przyjmując $m_e c^2 = 0{,}511\ \text{MeV}$, $1\ \text{MeV} = 1{,}602 \cdot 10^{-13}\ \text{J}$, $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$ oraz $c = 3{,}00 \cdot 10^8\ \text{m/s}$, wyznacz energię $E_\gamma$, częstotliwość $f$ i długość fali $\lambda$ każdego z fotonów.'
task: '\begin{gathered}e^- + e^+ \to 2\gamma,\; E_k = 0{,}20\ \text{MeV}, \\ m_e c^2 = 0{,}511\ \text{MeV} \implies E_\gamma,\; f,\; \lambda =\;?\end{gathered}'
idea: 'Ponieważ elektron i pozyton mają równe masy, równe energie kinetyczne i przeciwne zwroty prędkości, ich całkowity pęd przed zderzeniem wynosi zero ($\vec{p}_{\text{przed}} = \vec{0}$). Z zasady zachowania pędu dwa powstałe fotony muszą odlecieć w przeciwnych kierunkach z równymi pędami $p_1 = p_2$, a więc i z równymi energiami $E_{\gamma,1} = E_{\gamma,2} = E_\gamma$. Całkowitą energię układu dzielimy równo na dwa fotony!'
steps:
  - label: 'Zasada zachowania energii całkowitej dla anihilacji'
    eq: '2E_\gamma = 2 m_e c^2 + 2 E_k'
    op: 'Dzielimy obie strony równania przez $2$, wyznaczając energię jednego fotonu $E_\gamma$'
    why: 'Energia całkowita jednej cząstki to suma jej energii spoczynkowej $m_e c^2$ i energii kinetycznej $E_k$. Ponieważ oba fotony są jednakowe, każdy zabiera połowę całkowitej energii układu.'
  - eq: 'E_\gamma = m_e c^2 + E_k'
    op: 'Podstawiamy $m_e c^2 = 0{,}511\ \text{MeV}$ oraz $E_k = 0{,}20\ \text{MeV}$ i dodajemy'
    why: 'Obie energie są wyrażone w megaelektronowoltach.'
  - eq: '\begin{gathered}E_\gamma = 0{,}511\ \text{MeV} + 0{,}20\ \text{MeV} \\ = 0{,}711\ \text{MeV}\end{gathered}'
    op: 'Przeliczamy energię jednego fotonu z $\text{MeV}$ na dżule, mnożąc przez $1{,}602 \cdot 10^{-13}\ \text{J/MeV}$'
    why: 'Do obliczenia częstotliwości z $E_\gamma = hf$ (gdzie $h$ jest w $\text{J}\cdot\text{s}$) energia musi być w dżulach.'
  - eq: '\begin{gathered}E_\gamma = 0{,}711 \cdot 1{,}602 \cdot 10^{-13}\ \text{J} \\ \approx 1{,}139 \cdot 10^{-13}\ \text{J}\end{gathered}'
    op: 'Wyznaczamy częstotliwość fotonu ze wzoru $f = \frac{E_\gamma}{h}$ i podstawiamy dane'
    why: 'Jednostka $\frac{\text{J}}{\text{J}\cdot\text{s}} = \text{s}^{-1} = \text{Hz}$.'
  - eq: '\begin{gathered}f = \frac{1{,}139 \cdot 10^{-13}\ \text{J}}{6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}} \\ \approx 1{,}72 \cdot 10^{20}\ \text{Hz}\end{gathered}'
    op: 'Obliczamy długość fali ze wzoru $\lambda = \frac{c}{f}$ (z niezaokrągloną wartością $f = 1{,}718 \cdot 10^{20}\ \text{Hz}$)'
    why: 'Jednostka $\frac{\text{m/s}}{\text{s}^{-1}} = \text{m}$. Użycie wartości pośredniej bez zaokrąglenia eliminuje błąd zaokrągleń.'
  - eq: '\lambda = \frac{3{,}00 \cdot 10^8\ \text{m/s}}{1{,}718 \cdot 10^{20}\ \text{Hz}}'
    op: 'Wykonujemy dzielenie ($3{,}00 : 1{,}718 \approx 1{,}746$), zamieniamy metry na pikometry ($1\ \text{pm} = 10^{-12}\ \text{m}$) i zestawiamy wszystkie trzy wyniki końcowe'
    why: 'Długość fali $1{,}75\ \text{pm}$ (pikometra) leży głęboko w zakresie wysokoenergetycznego promieniowania gamma.'
final: '\begin{gathered}E_\gamma = 0{,}711\ \text{MeV} \approx 1{,}14 \cdot 10^{-13}\ \text{J}, \\ f \approx 1{,}72 \cdot 10^{20}\ \text{Hz}, \quad \lambda \approx 1{,}75\ \text{pm}\end{gathered}'
result: 'Każdy z dwóch fotonów unosi energię $0{,}711\ \text{MeV}$ i ma długość fali $1{,}75\ \text{pm}$. Gdyby para anihilowała w spoczynku ($E_k \approx 0$), jak w szpitalnym tomografie PET, każdy foton miałby energię $0{,}511\ \text{MeV}$ i nieco dłuższą falę $\lambda \approx 2{,}43\ \text{pm}$ – właśnie na detekcję fotonów $511\ \text{keV}$ lecących w przeciwnych kierunkach skalibrowane są pierścienie skanerów PET!'
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania samodzielnie, zanim odsłonisz rozwiązania – zadanie 3 to klasyczne, bardzo często nagradzane punktami zadanie na uzasadnienie fizyczne z zasady zachowania pędu!

```reveal
title: 'Zadanie 1: Bilansowanie rozszczepienia uranu-235 i bezpieczeństwo moderatora'
prompt: 'a) Uzupełnij brakujące jądro ${}^A_Z\text{Y}$ w jednym z kanałów rozszczepienia uranu-235: ${}^{235}_{\ 92}\text{U} + {}^1_0\text{n} \to {}^{140}_{\ 54}\text{Xe} + {}^A_Z\text{Y} + 2\,{}^1_0\text{n}$. b) W reaktorze wodnym ciśnieniowym (PWR) zwykła woda pełni jednocześnie rolę chłodziwa i moderatora. Wyjaśnij w dwóch zdaniach, dlaczego przegrzanie wody i pojawienie się w niej pęcherzyków pary wodnej automatycznie **zmniejsza** współczynnik powielania neutronów $k$ i samoczynnie hamuje reakcję łańcuchową.'
hint: 'W podpunkcie a) pamiętaj o współczynniku $2$ przed neutronem ${}^1_0\text{n}$ po prawej stronie! W podpunkcie b) zastanów się, jak spadek gęstości wody (para zamiast cieczy) wpływa na spowalnianie szybkich neutronów.'
parts:
  - label: 'a) Wyznaczenie drugiego fragmentu rozszczepienia'
    task: '{}^{235}_{\ 92}\text{U} + {}^1_0\text{n} \to {}^{140}_{\ 54}\text{Xe} + {}^A_Z\text{Y} + 2\,{}^1_0\text{n}'
    idea: 'Bilansujemy liczbę masową $A$ (górne indeksy) oraz ładunek $Z$ (dolne indeksy), pamiętając o dwóch neutronach po prawej stronie.'
    steps:
      - eq: '\begin{gathered}235 + 1 = 140 + A + 2 \cdot 1 \\ 92 + 0 = 54 + Z + 2 \cdot 0\end{gathered}'
        op: 'Obliczamy sumy ($236 = 142 + A$ oraz $92 = 54 + Z$) i wyznaczamy $A$ oraz $Z$'
        why: 'Zasady zachowania liczby nukleonów i ładunku elektrycznego dają dokładne liczby całkowite.'
      - eq: '\begin{gathered}A = 236 - 142 = 94 \\ Z = 92 - 54 = 38\end{gathered}'
        op: 'Odczytujemy pierwiastek o liczbie atomowej $Z = 38$ (stront $\text{Sr}$) i zapisujemy pełne równanie'
        why: 'Sprawdzenie: $140 + 94 + 2 = 236$ oraz $54 + 38 = 92$.'
    final: '{}^{235}_{\ 92}\text{U} + {}^1_0\text{n} \to {}^{140}_{\ 54}\text{Xe} + {}^{94}_{38}\text{Sr} + 2\,{}^1_0\text{n}'
  - label: 'b) Samoregulacja reaktora wodnego (ujemny współczynnik parowy)'
    task: '\text{woda ciekła} \to \text{para wodna} \implies \Delta k < 0'
    idea: 'Łączymy gęstość moderatora z efektywnością spowalniania neutronów i przekrojem czynnym na wychwyt przez ${}^{235}_{\ 92}\text{U}$.'
    steps:
      - eq: '\rho_{\text{pary}} \ll \rho_{\text{wody}} \implies \text{słabsza moderacja}'
        op: 'Wnioskujemy o liczbie kolejnych rozszczepień wywoływanych przez szybkie neutrony'
        why: 'Para wodna ma setki razy mniejszą gęstość niż ciekła woda, więc szybkie neutrony rzadziej zderzają się z cząsteczkami wody i pozostają szybkie. Jądra ${}^{235}_{\ 92}\text{U}$ znacznie słabiej wychwytują szybkie neutrony niż powolne, więc spada współczynnik powielania $k$ i moc reaktora maleje.'
    final: 'k\text{ maleje (reakcja samoczynnie słabnie)}'
result: 'Drugim produktem rozszczepienia jest izotop strontu ${}^{94}_{38}\text{Sr}$. Właściwość z podpunktu b) to tzw. ujemny współczynnik reaktywności parowej – fundamentalna cecha biernego bezpieczeństwa współczesnych reaktorów wodnych (odwrotnie niż w dawnych reaktorach grafitowych RBMK, gdzie rolę moderatora pełnił stały grafit!).'
```

```reveal
title: 'Zadanie 2: Kreacja pary elektron–pozyton – próg długości fali i energia kinetyczna'
prompt: 'Foton promieniowania gamma przechodzący w pobliżu ciężkiego jądra ołowiu tworzy parę elektron–pozyton ($\gamma \to e^- + e^+$). Przyjmij $m_e c^2 = 0{,}511\ \text{MeV}$, $1\ \text{MeV} = 1{,}602 \cdot 10^{-13}\ \text{J}$, $h = 6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s}$, $c = 3{,}00 \cdot 10^8\ \text{m/s}$. a) Wyznacz minimalną (progową) energię fotonu $E_{\min}$ w $\text{MeV}$ oraz odpowiadającą jej maksymalną długość fali $\lambda_{\max}$, przy której kreacja pary jest jeszcze możliwa. b) Oblicz łączną energię kinetyczną powstałej pary elektron–pozyton, jeśli energia padającego fotonu wynosiła $E_\gamma = 1{,}622\ \text{MeV}$ (zaniedbaj znikomą energię kinetyczną odrzutu ciężkiego jądra ołowiu).'
hint: 'Minimalna energia fotonu musi pokryć masy spoczynkowe DWÓCH cząstek ($2m_e c^2$). Nadwyżka energii fotonu ponad $2m_e c^2$ staje się łączną energią kinetyczną elektronu i pozytonu.'
parts:
  - label: 'a) Energia progowa i maksymalna długość fali fotonu'
    task: '\begin{gathered}E_{\min} = 2m_e c^2, \\ \lambda_{\max} = \frac{hc}{E_{\min}} =\;?\end{gathered}'
    idea: 'Ponieważ energia fotonu jest odwrotnie proporcjonalna do długości fali ($E = \frac{hc}{\lambda}$), minimalnej energii odpowiada maksymalna długość fali $\lambda_{\max}$.'
    steps:
      - eq: '\begin{gathered}E_{\min} = 2 m_e c^2 \\ = 2 \cdot 0{,}511\ \text{MeV} = 1{,}022\ \text{MeV}\end{gathered}'
        op: 'Przeliczamy energię progową z $\text{MeV}$ na dżule, mnożąc przez $1{,}602 \cdot 10^{-13}\ \text{J/MeV}$'
        why: 'Do wzoru $\lambda_{\max} = \frac{hc}{E_{\min}}$ w jednostkach SI potrzebujemy energii w dżulach.'
      - eq: '\begin{gathered}E_{\min} = 1{,}022 \cdot 1{,}602 \cdot 10^{-13}\ \text{J} \\ \approx 1{,}6372 \cdot 10^{-13}\ \text{J}\end{gathered}'
        op: 'Podstawiamy $h$, $c$ oraz niezaokrągloną wartość pośrednią $E_{\min} \approx 1{,}6372 \cdot 10^{-13}\ \text{J}$ do wzoru $\lambda_{\max} = \frac{hc}{E_{\min}}$'
        why: 'Kontrola jednostek: $\frac{(\text{J}\cdot\text{s})\cdot(\text{m/s})}{\text{J}} = \text{m}$. Zachowanie dodatkowej cyfry w mianowniku chroni przed błędem podwójnego zaokrąglenia.'
      - eq: '\begin{gathered}\lambda_{\max} = \\ \frac{6{,}63 \cdot 10^{-34}\ \text{J}\cdot\text{s} \cdot 3{,}00 \cdot 10^8\ \text{m/s}}{1{,}6372 \cdot 10^{-13}\ \text{J}}\end{gathered}'
        op: 'Obliczamy licznik ($1{,}989 \cdot 10^{-25}$) i dzielimy przez $1{,}6372 \cdot 10^{-13}$ ($1{,}989 : 1{,}6372 \approx 1{,}2149$)'
        why: 'Wykładnik dziesiątki wynosi $-25 - (-13) = -12$, więc otrzymujemy $1{,}21 \cdot 10^{-12}\ \text{m} = 1{,}21\ \text{pm}$.'
    final: '\begin{gathered}E_{\min} = 1{,}022\ \text{MeV}, \\ \lambda_{\max} \approx 1{,}21 \cdot 10^{-12}\ \text{m} = 1{,}21\ \text{pm}\end{gathered}'
  - label: 'b) Łączna energia kinetyczna pary dla fotonu 1,622 MeV'
    task: '\begin{gathered}E_\gamma = 1{,}622\ \text{MeV}, \\ E_{k,\text{całk}} = E_{k,e^-} + E_{k,e^+} =\;?\end{gathered}'
    idea: 'Z zasady zachowania energii całkowitej (przy pomijalnej energii odrzutu ciężkiego jądra) $E_\gamma = 2m_e c^2 + E_{k,\text{całk}}$.'
    steps:
      - eq: 'E_\gamma = 2 m_e c^2 + E_{k,\text{całk}}'
        op: 'Przenosimy $2m_e c^2$ na lewą stronę i podstawiamy wartości w $\text{MeV}$'
        why: 'Wyznaczamy szukaną nadwyżkę energii zamienioną w energię kinetyczną obu cząstek.'
      - eq: 'E_{k,\text{całk}} = 1{,}622\ \text{MeV} - 1{,}022\ \text{MeV}'
        op: 'Wykonujemy odejmowanie, otrzymując łączną energię kinetyczną pary (przy symetrycznym podziale każda cząstka dostaje po $0{,}300\ \text{MeV}$)'
        why: 'Podział energii kinetycznej między elektron a pozyton zależy od szczegółów oddziaływania z jądrem, lecz ich suma jest ściśle ustalona.'
    final: 'E_{k,\text{całk}} = 0{,}600\ \text{MeV}'
result: 'Kreacja pary elektron–pozyton wymaga fotonu $\gamma$ o długości fali nie większej niż $1{,}21\ \text{pm}$ (czyli ok. $300\,000$ razy krótszej od fal światła widzialnego!). Dla fotonu $1{,}622\ \text{MeV}$ łączna energia kinetyczna pary wynosi dokładnie $0{,}600\ \text{MeV}$.'
```

```reveal
title: 'Zadanie 3: Uzasadnienie z zasady zachowania pędu (dlaczego jeden foton nie wystarczy?)'
prompt: 'Wykaż krótko i ściśle, odwołując się do zasad zachowania energii i pędu oraz wzoru na pęd fotonu $p_\gamma = \frac{E_\gamma}{c}$, że w próżni (bez obecności żadnych innych ciał): a) spoczywająca para elektron–pozyton NIE może zanihilować w pojedynczy foton ($e^- + e^+ \not\to \gamma$), b) pojedynczy foton o dowolnie dużej energii NIE może zamienić się w parę elektron–pozyton ($\gamma \not\to e^- + e^+$).'
hint: 'W podpunkcie a) porównaj pęd układu przed i po anihilacji. W podpunkcie b) rozważ to samo zjawisko w układzie odniesienia środka masy powstałej pary $e^- + e^+$ (w którym całkowity pęd pary wynosi zero)!'
parts:
  - label: 'a) Niemożliwość anihilacji spoczywającej pary w jeden foton'
    task: 'e^- + e^+ \text{ (spoczynek)} \not\to 1\,\gamma'
    idea: 'Zakładamy nie wprost, że powstał jeden foton, i sprawdzamy jednocześnie zachowanie energii oraz zachowanie pędu.'
    steps:
      - eq: '\vec{p}_{\text{przed}} = \vec{p}_{e^-} + \vec{p}_{e^+} = \vec{0}'
        op: 'Z zasady zachowania energii wyznaczamy energię, a ze wzoru $p_\gamma = \frac{E_\gamma}{c}$ pęd hipotetycznego pojedynczego fotonu'
        why: 'Skoro obie cząstki spoczywają, ich całkowity pęd wynosi zero, a energia wynosi $2m_e c^2$.'
      - eq: 'E_\gamma = 2m_e c^2 > 0 \implies p_\gamma = \frac{E_\gamma}{c} = 2m_e c \neq 0'
        op: 'Porównujemy pęd przed anihilacją ($\vec{0}$) z pędem po anihilacji ($p_\gamma \neq 0$)'
        why: 'Otrzymujemy sprzeczność: $0 \neq 2m_e c$. Jeden foton nie może unieść zerowego pędu przy niezerowej energii, więc muszą powstać co najmniej dwa fotony o przeciwnych zwrotach pędów!'
    final: '\vec{p}_{\text{przed}} = \vec{0} \neq \vec{p}_\gamma \implies \text{sprzeczność}'
  - label: 'b) Niemożliwość kreacji pary przez jeden foton w próżni'
    task: '\gamma \text{ (próżnia)} \not\to e^- + e^+'
    idea: 'Gdyby kreacja w próżni była możliwa, musiałaby spełniać zasady zachowania w każdym układzie inercjalnym – wybieramy układ środka masy pary $e^- + e^+$.'
    steps:
      - eq: '\vec{p}\,''_{\text{pary}} = \vec{0}, \qquad E''_{\text{pary}} \ge 2m_e c^2 > 0'
        op: 'Z zasady zachowania pędu w tym układzie wyznaczamy pęd i energię padającego fotonu'
        why: 'Dla dwóch cząstek obdarzonych masą zawsze istnieje układ inercjalny środka masy, w którym ich całkowity pęd jest równy zeru, a ich energia całkowita wynosi co najmniej $2m_e c^2$.'
      - eq: '\begin{gathered}\vec{p}\,''_\gamma = \vec{p}\,''_{\text{pary}} = \vec{0} \\ \implies E''_\gamma = p''_\gamma c = 0\end{gathered}'
        op: 'Zestawiamy energię przed kreacją ($0$) z energią po kreacji ($\ge 2m_e c^2$)'
        why: 'Otrzymujemy sprzeczność z zasadą zachowania energii: $0 \neq E''_{\text{pary}} \ge 2m_e c^2$. Dlatego do kreacji pary przez pojedynczy foton niezbędna jest trzecia cząstka (np. pobliskie jądro atomowe), która przejmie nadmiar pędu!'
    final: 'E''_\gamma = 0 < 2m_e c^2 \le E''_{\text{pary}} \implies \text{sprzeczność}'
result: 'Ten dwukrokowy dowód pokazuje piękną jedność fizyki relatywistycznej: ponieważ masa spoczynkowa fotonu jest równa zeru ($E = pc$), a masa spoczynkowa pary jest większa od zera ($E > pc$), pojedynczy foton nigdy nie może być równoważny parze cząstek z masą bez udziału drugiego fotonu lub jądra atomowego!'
```

## Sprawdź się

```quiz
title: Sprawdź, czy pewnie rozumiesz reaktor, gwiazdy oraz kreację i anihilację par
questions:
  - question: 'Jaką funkcję w reaktorze jądrowym z paliwem z uranu-235 pełni **moderator** (np. woda lub grafit), a jaką **pręty regulacyjne** (np. z boru lub kadmu)?'
    options:
      - text: 'Moderator pochłania nadmiar neutronów, a pręty regulacyjne je przyspieszają.'
        feedback: 'Jest odwrotnie – to pręty regulacyjne pochłaniają neutrony, a szybkie neutrony utrudniają rozszczepienie uranu-235 zamiast mu pomagać.'
      - text: 'Zarówno moderator, jak i pręty regulacyjne służą wyłącznie do pochłaniania neutronów i wygaszania reakcji.'
        feedback: 'Gdyby moderator pochłaniał neutrony, uniemożliwiłby podtrzymanie reakcji łańcuchowej.'
      - text: 'Moderator dostarcza dodatkowych neutronów, a pręty regulacyjne spowalniają neutrony w zderzeniach sprężystych.'
        feedback: 'Neutrony powstają wyłącznie w rozszczepieniu jąder paliwa, a nie w moderatorze.'
      - text: 'Moderator spowalnia szybkie neutrony w zderzeniach sprężystych (ułatwiając ich wychwyt przez ${}^{235}\text{U}$), a pręty regulacyjne pochłaniają nadmiar neutronów, regulując współczynnik $k$.'
        correct: true
    explanation: 'Jądra ${}^{235}_{\ 92}\text{U}$ najłatwiej pochłaniają powolne neutrony termiczne – stąd konieczność spowalniania ich przez moderator. Mocą reaktora steruje się przez wsuwanie lub wysuwanie prętów z boru lub kadmu, które silnie pochłaniają neutrony.'
  - question: 'Dlaczego reakcja syntezy termojądrowej lekkich jąder (np. wodoru w hel) wymaga temperatury rzędu kilkunastu milionów kelwinów?'
    options:
      - text: 'Ponieważ dodatnio naładowane jądra silnie odpychają się elektrostatycznie i przy wyższej temperaturze częściej zbliżają się na tyle, by mogło dojść do tunelowania przez barierę Coulomba.'
        correct: true
      - text: 'Ponieważ dopiero w milionach kelwinów oddziaływanie silne zmienia znak z odpychającego na przyciągający.'
        feedback: 'Oddziaływanie silne na odległościach jądrowych ($1\text{–}2\ \text{fm}$) jest przyciągające niezależnie od temperatury – problemem jest dotarcie jąder tak blisko siebie mimo odpychania elektrostatycznego.'
      - text: 'Ponieważ reakcja syntezy wodoru w hel jest endoenergetyczna i pochłania energię cieplną z otoczenia.'
        feedback: 'Synteza wodoru w hel jest silnie egzoenergetyczna ($Q \approx +26{,}7\ \text{MeV}$); wysoka temperatura zwiększa prawdopodobieństwo zajścia reakcji.'
      - text: 'Ponieważ w niższych temperaturach protony nie mają masy spoczynkowej potrzebnej do utworzenia helu.'
        feedback: 'Masa spoczynkowa protonu jest stałą fizyczną niezależną od temperatury.'
    explanation: 'Dwa jądra wodoru mają dodatnie ładunki i odpychają się siłą Coulomba. Bardzo wysoka temperatura nadaje im prędkości termiczne wystarczające, by (wraz z kwantowym tunelowaniem) pokonać barierę Coulomba i połączyć się pod działaniem krótkodystansowego oddziaływania silnego.'
  - question: 'Skąd w Układzie Słonecznym (i na Ziemi) wzięły się pierwiastki cięższe od żelaza, takie jak złoto, ołów czy uran?'
    options:
      - text: 'Powstały podczas spokojnego spalania wodoru i helu w jądrach gwiazd takich jak Słońce.'
        feedback: 'Gwiazdy o masie Słońca kończą spokojną syntezę na węglu i tlenie, a nawet najmasywniejsze gwiazdy w spokojnej ewolucji docierają tylko do żelaza ${}^{56}\text{Fe}$.'
      - text: 'Powstały w pierwszych trzech minutach po Wielkim Wybuchu razem z wodorem i helem.'
        feedback: 'Pierwotna nukleosynteza po Wielkim Wybuchu wytworzyła niemal wyłącznie wodór, hel i śladowe ilości litu.'
      - text: 'Powstawały m.in. w procesach powolnego i szybkiego wychwytu neutronów, w różnych środowiskach astrofizycznych.'
        correct: true
      - text: 'Powstają nieustannie we wnętrzu Ziemi wskutek naturalnego rozszczepienia uranu.'
        feedback: 'Rozszczepienie rozbija ciężki uran na pierwiastki LŻEJSZE (np. bar, krypton), nie tworzy natomiast uranu ani złota z lżejszych pierwiastków.'
    explanation: 'Powolny wychwyt neutronów w starzejących się gwiazdach pozwala wytworzyć m.in. ołów. Szybki wychwyt, np. podczas zderzenia gwiazd neutronowych, prowadzi m.in. do powstania złota i uranu.'
  - question: 'W tkance pacjenta podczas badania PET spoczywający pozyton spotyka spoczywający elektron i dochodzi do anihilacji. Jakie promieniowanie rejestruje pierścień detektorów?'
    options:
      - text: 'Jeden foton $\gamma$ o energii $1{,}022\ \text{MeV}$ lecący w losowym kierunku.'
        feedback: 'Powstanie jednego fotonu ze spoczywającej pary złamałoby zasadę zachowania pędu ($0 \neq \frac{E_\gamma}{c}$).'
      - text: 'Dwa fotony $\gamma$ o energii $0{,}511\ \text{MeV}$ każdy, lecące dokładnie w przeciwnych kierunkach (pod kątem $180^\circ$).'
        correct: true
      - text: 'Dwa fotony $\gamma$ o energii $1{,}022\ \text{MeV}$ każdy, lecące w przeciwnych kierunkach.'
        feedback: 'Łączna energia spoczynkowa elektronu i pozytonu wynosi $2 \cdot 0{,}511 = 1{,}022\ \text{MeV}$, więc każdy z dwóch fotonów dostaje POŁOWĘ tej energii, czyli $0{,}511\ \text{MeV}$.'
      - text: 'Dwa fotony światła widzialnego i jedną cząstkę $\alpha$.'
        feedback: 'Energia spoczynkowa elektronu to $0{,}511\ \text{MeV}$ – promieniowanie gamma, nie światło widzialne; nie powstają też żadne nukleony.'
    explanation: 'Całkowita energia spoczynkowa pary wynosi $2m_e c^2 = 1{,}022\ \text{MeV}$, a jej pęd wynosi zero. Aby zachować jednocześnie energię i pęd, powstają dwa fotony $\gamma$ o przeciwnych pędach i równych energiach $E_\gamma = m_e c^2 = 0{,}511\ \text{MeV}$.'
  - question: 'Jakie DWA warunki muszą być spełnione, aby pojedynczy foton promieniowania gamma mógł utworzyć parę elektron–pozyton ($\gamma \to e^- + e^+$)?'
    options:
      - text: 'Energia fotonu musi wynosić co najmniej $0{,}511\ \text{MeV}$, a zjawisko musi zachodzić w idealnej próżni.'
        feedback: 'Po pierwsze potrzeba energii na DWIE cząstki ($2 \cdot 0{,}511 = 1{,}022\ \text{MeV}$), a po drugie w idealnej próżni kreacja z jednego fotonu jest niemożliwa przez zasadę zachowania pędu.'
      - text: 'Energia fotonu musi wynosić dokładnie $1{,}022\ \text{MeV}$ (nie może być większa), a temperatura ośrodka musi przekraczać milion kelwinów.'
        feedback: 'Energia fotonu może być większa od $1{,}022\ \text{MeV}$ (nadwyżka zamienia się w energię kinetyczną pary), a wysoka temperatura nie jest potrzebna.'
      - text: 'Energia fotonu musi wynosić co najmniej $1{,}022\ \text{MeV}$, a w pobliżu musi znajdować się silne pole magnetyczne Ziemi.'
        feedback: 'Pole magnetyczne Ziemi jest miliony razy za słabe; w materii nadmiar pędu przejmuje pole elektryczne pobliskiego jądra atomowego.'
      - text: 'Energia fotonu musi wynosić co najmniej $1{,}022\ \text{MeV}$, a zjawisko musi zachodzić w polu pobliskiego jądra atomowego (lub innej cząstki) przejmującego nadmiar pędu.'
        correct: true
    explanation: 'Minimalna energia fotonu musi pokryć energię spoczynkową elektronu i pozytonu ($2m_e c^2 = 1{,}022\ \text{MeV}$), a obecność jądra atomowego umożliwia jednoczesne zachowanie pędu i energii.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie – rozszczepienie, synteza, gwiazdy oraz kreacja i anihilacja par
text: |
  - **Rozszczepienie ${}^{235}_{\ 92}\text{U}$ i reaktor jądrowy:** pochłonięcie powolnego neutronu rozszczepia uran-235 na dwa lżejsze jądra i $2\text{–}3$ neutrony, uwalniając ok. $200\ \text{MeV}$. Reakcja łańcuchowa utrzymuje stałą moc przy współczynniku powielania $k = 1$ (powyżej masy krytycznej). Moderator (woda, grafit) spowalnia neutrony, ułatwiając rozszczepienie, a pręty regulacyjne (bor, kadm) pochłaniają nadmiar neutronów. W elektrowni PWR trzy rozdzielone obiegi wody zapewniają bezemisyjną produkcję prądu przy wysokim poziomie bezpieczeństwa.
  - **Synteza termojądrowa i ewolucja gwiazd:** w jądrach gwiazd wysoka temperatura i tunelowanie przez barierę Coulomba umożliwiają syntezę helu z wodoru ($4\,{}^1_1\text{H} + 2e^- \to {}^4_2\text{He} + 2\nu_e + 26{,}7\ \text{MeV}$). Gwiazdy podobne do Słońca ($M \lesssim 8\,M_\odot$) kończą jako mgławica planetarna i biały karzeł; gwiazdy masywne ($M > 8\,M_\odot$) syntetyzują pierwiastki aż do żelaza ${}^{56}\text{Fe}$, mogą wybuchnąć jako supernowe i pozostawić gwiazdę neutronową lub czarną dziurę. Cięższe pierwiastki powstają m.in. w procesach wychwytu neutronów.
  - **Anihilacja pary ($e^- + e^+ \to 2\gamma$):** cała masa spoczynkowa i energia kinetyczna pary zamienia się w fotony gamma. Z zasady zachowania pędu dla spoczywającej pary powstają co najmniej dwa fotony o równych energiach $0{,}511\ \text{MeV}$ lecące pod kątem $180^\circ$ (podstawa diagnostyki PET).
  - **Kreacja pary ($\gamma \to e^- + e^+$):** wymaga fotonu o energii progowej $E_{\min} = 2m_e c^2 = 1{,}022\ \text{MeV}$ oraz obecności pobliskiego jądra atomowego przejmującego nadmiar pędu. Nadwyżka $E_\gamma - 2m_e c^2$ staje się energią kinetyczną elektronu i pozytonu.
```
