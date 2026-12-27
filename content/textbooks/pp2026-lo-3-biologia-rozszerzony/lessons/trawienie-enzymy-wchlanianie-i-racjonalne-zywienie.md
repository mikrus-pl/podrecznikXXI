---
title: "Trawienie enzymatyczne, wchłanianie, witaminy i zasady racjonalnego żywienia"
requirements: ["XI.2.1.g", "XI.2.1.h", "XI.2.1.i", "XI.2.1.j", "XI.2.1.k", "XI.2.1.l", "XI.2.1.m", "XI.2.1.n"]
minutes: 50
status: recenzja
goals:
  - opiszesz mechanizm wchłaniania cukrów prostych, aminokwasów, tłuszczów, wody i witamin przez kosmki jelitowe do krwi i limfy,
  - wyjaśnisz metaboliczną rolę wątroby oraz wpływ mikrobioty jelitowej na zdrowie organizmu człowieka,
  - przedstawisz działanie ośrodka głodu i sytości w podwzgórzu oraz obliczysz bilans energetyczny i wskaźnik BMI,
  - omówisz zasady racjonalnego żywienia, skutki zaburzeń odżywiania i otyłości oraz znaczenie gastroskopii, kolonoskopii i USG w profilaktyce nowotworów.
keywords: [wchłanianie, kosmki jelitowe, żyła wrotna, wątroba, mikrobiota jelitowa, ośrodek głodu i sytości, BMI, bilans energetyczny, anoreksja, bulimia, otyłość, kolonoskopia, gastroskopia]
---

## Co dzieje się ze strawionym posiłkiem, gdy opuszcza światło jelita?

W ciągu kilkunastu minut po zjedzeniu obiadu stężenie glukozy we krwi zaczyna rosnąć, a po kolejnym kwadransie pojawia się uczucie sytości. Dopóki jednak produkty trawienia znajdują się w świetle jelita cienkiego, nadal leżą poza środowiskiem wewnętrznym organizmu. Aby zasilić mięśnie i mózg, muszą przejść przez nabłonek jelitowy do naczyń krwionośnych lub limfatycznych i trafić pod kontrolę wątroby.

Znajomość tych mechanizmów pomaga zrozumieć codzienny apetyt, wpływ mikrobioty na odporność oraz przyczyny otyłości, anoreksji, bulimii i nowotworów jelit. Wiedza o wchłanianiu, pracy wątroby i bilansie energetycznym przygotowuje też do dalszych lekcji o transporcie substancji we krwi, odporności błon śluzowych oraz hormonalnej regulacji glikemii przez insulinę i glukagon.

```recap
title: 'Zanim zaczniesz – szybkie przypomnienie trawienia, transportu przez błonę i wątroby'
prompt: 'W tej lekcji łączymy końcowe etapy obróbki pokarmu z transportem błonowym, metabolizmem wątroby i profilaktyką chorób układu pokarmowego.'
tabs:
  - label: Przewód pokarmowy i enzymy
    text: 'Enzymy w jamie ustnej, żołądku i jelicie cienkim rozkładają makrocząsteczki do cukrów prostych, aminokwasów, kwasów tłuszczowych i glicerolu.'
    link: /lekcja/pp2026-lo-3-biologia-rozszerzony/uklady-pokarmowe-zwierzat-i-przewod-czlowieka
    linkLabel: Układy pokarmowe zwierząt i budowa przewodu pokarmowego człowieka
  - label: Transport przez błonę i osmoza
    text: 'Woda przenika biernie przez błonę na drodze osmozy, a glukoza i aminokwasy korzystają z białek nośnikowych i transportu aktywnego.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/blona-komorkowa-transport-i-osmoza
    linkLabel: Błona komórkowa, transport i osmoza
  - label: Glikogenoliza i glukoneogeneza
    text: 'Wątroba utrzymuje stały poziom glukozy we krwi dzięki rozkładowi glikogenu oraz syntezie glukozy ze związków niecukrowych.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/fermentacja-bilans-energetyczny-glukoneogeneza-i-glikogenoliza
    linkLabel: Fermentacja, glukoneogeneza i glikogenoliza
  - label: Mikrobiota jelitowa
    text: 'Bakterie zasiedlające jelito grube rozkładają błonnik, produkują witaminy i konkurują z drobnoustrojami chorobotwórczymi.'
    link: /lekcja/pp2026-lo-2-biologia-podstawowy/mikrobiota-jelitowa-prebiotyki-i-probiotyki
    linkLabel: Mikrobiota jelitowa, prebiotyki i probiotyki
```

## Wchłanianie w jelicie cienkim: kosmki, krew i limfa

**Wchłanianie** to przenikanie strawionych, drobnych cząsteczek ze światła przewodu pokarmowego przez nabłonek do krwi lub limfy. Proces ten nie jest tym samym co trawienie chemiczne, ponieważ wchłanianie polega na transporcie gotowych produktów, a nie na rozrywaniu wiązań w makrocząsteczkach.

Aby wchłanianie przebiegało szybko i wydajnie, jelito cienkie zwiększa swoją powierzchnię wewnętrzną na trzech kolejnych poziomach budowy:

1. **Fałdy okrężne** błony śluzowej wydłużają drogę treści pokarmowej.
2. **Kosmki jelitowe** to miliony wielokomórkowych, palczastych wypustek błony śluzowej zwiększających powierzchnię chłonną, a nie pojedyncze komórki.
3. **Mikrokosmki** to mikroskopijne wypustki błony pojedynczych komórek nabłonka kosmków, czyli **enterocytów** (komórek odpowiedzialnych za transport produktów trawienia). Łączna powierzchnia chłonna jelita cienkiego wynosi około $30\text{–}40\text{ m}^2$ (tyle, ile małe mieszkanie).

Produkty trawienia wędrują z enterocytów dwiema oddzielnymi trasami transportu. Glukoza i aminokwasy trafiają do naczyń krwionośnych, natomiast kwasy tłuszczowe łączą się w enterocytach z białkami w **chylomikrony** (drobne kuleczki tłuszczowo-białkowe transportujące lipidy do naczynia limfatycznego, a nie bezpośrednio do krwi).

```scene
model: biologia/podroz-kesa
title: Wchłanianie produktów trawienia w kosmku jelitowym
caption: 'Zbliżenie pojedynczego kosmka jelitowego. Wybierz rodzaj cząsteczek, aby prześledzić, które trafiają do naczyń krwionośnych, które do limfy, a które pozostają w świetle jelita.'
height: 480
start: steps
params: { widok: kosmek, ladunek: wszystko }
controls:
  - id: ladunek
    label: Wchłaniany składnik
    type: choice
    value: wszystko
    options:
      - { value: wszystko, label: wszystkie }
      - { value: glukoza, label: glukoza }
      - { value: aminokwasy, label: aminokwasy }
      - { value: tluszcze, label: tłuszcze }
      - { value: male, label: woda, sole, witaminy }
      - { value: blonnik, label: błonnik }
steps:
  - title: Budowa kosmka jelitowego
    text: 'Powierzchnię kosmka tworzy cienki, jednowarstwowy nabłonek z mikrokosmkami. W jego wnętrzu biegnie gęsta sieć naczyń włosowatych krwionośnych oraz centralne naczynie limfatyczne.'
    focus: kosmek
    state: { ladunek: wszystko }
  - title: Glukoza i aminokwasy trafiają do krwi
    text: 'Monosacharydy i aminokwasy przechodzą przez enterocyty (często przy udziale transportu aktywnego i wspomaganego) wprost do naczyń włosowatych krwionośnych, skąd żyłą wrotną popłyną do wątroby.'
    focus: naczynia-krwionosne
    state: { ladunek: glukoza }
  - title: Tłuszcze wybierają drogę przez limfę
    text: 'Kwasy tłuszczowe i monoglicerydy wnikają do enterocytów w micelach, a w ich wnętrzu łączą się z powrotem w trójglicerydy otoczone białkami (chylomikrony). Te duże kompleksy trafiają do naczynia limfatycznego.'
    focus: naczynie-limfatyczne
    state: { ladunek: tluszcze }
  - title: Woda, sole mineralne i witaminy
    text: 'Woda przenika głównie na drodze osmozy, a jony mineralne i witaminy rozpuszczalne w wodzie trafiają do krwi. Witaminy A, D, E i K wchłaniają się razem z tłuszczami do limfy.'
    focus: nablonek
    state: { ladunek: male }
  - title: Błonnik zostaje w świetle jelita
    text: 'Włókna błonnika są zbyt duże i niestrawione przez ludzkie enzymy, więc nie przenikają przez nabłonek. Wędrują dalej do jelita grubego.'
    focus: swiatlo-jelita
    state: { ladunek: blonnik }
parts:
  - id: kosmek
    name: Kosmek jelitowy
    text: 'Palczasta wypustka błony śluzowej jelita cienkiego zwielokrotniająca powierzchnię wchłaniania.'
  - id: nablonek
    name: Nabłonek jednowarstwowy
    text: 'Pojedyncza warstwa enterocytów skracająca drogę dyfuzji i transportu cząsteczek do naczyń.'
  - id: mikrokosmki
    name: Mikrokosmki
    text: 'Mikroskopijne wypustki błony enterocytów (rąbek szczoteczkowy) z wbudowanymi enzymami końcowymi.'
  - id: naczynia-krwionosne
    name: Naczynia włosowate krwionośne
    text: 'Odbierają glukozę, aminokwasy, wodę, sole mineralne i witaminy rozpuszczalne w wodzie i kierują je do wątroby.'
  - id: naczynie-limfatyczne
    name: Naczynie limfatyczne (mleczowe)
    text: 'Odbiera chylomikrony bogate w trójglicerydy oraz rozpuszczone w nich witaminy A, D, E i K.'
  - id: swiatlo-jelita
    name: Światło jelita
    text: 'Wnętrze jelita, z którego wchłaniane są produkty trawienia i w którym pozostaje niestrawiony błonnik.'
```

W **jelicie grubym** nie ma już kosmków jelitowych. Głównym zadaniem tego odcinka jest intensywne wchłanianie zwrotne **wody** i **soli mineralnych** (zwłaszcza jonów $\text{Na}^+$ i $\text{Cl}^-$) oraz formowanie mas kałowych.

```scene
model: biologia/drogi-wchlaniania
title: Którędy składniki posiłku opuszczają kosmek?
experiment: Zatrzymaj znacznik w połowie drogi. Zmieniaj składnik. Kiedy znacznik trafia do innego naczynia? Dokończ obie trasy.
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    label: Składnik
    type: choice
    options:
      - value: 0
        label: Glukoza
      - value: 1
        label: Aminokwas
      - value: 2
        label: Chylomikron
    value: 0
  - id: droga
    label: Droga po wchłonięciu
    type: slider
    min: 0
    max: 100
    step: 1
    unit: "%"
    value: 0
steps:
  - title: Dwa naczynia w jednym kosmku
    text: Na początku widzisz dwie możliwe trasy. Przesuń znacznik od nabłonka do końca drogi. Glukoza trafia do naczyń krwionośnych kosmka. Krew niesie ją przez żyłę wrotną do wątroby.
    state:
      wartosc: 0
  - title: Czy aminokwas skręci gdzie indziej?
    text: Porównaj położenie znacznika z poprzednim widokiem. Gdy aminokwas opuści nabłonek, popłynie do wątroby tą samą trasą co glukoza.
    state:
      wartosc: 1
  - title: Osobna droga tłuszczów
    text: W komórkach nabłonka tłuszcze zawierające długołańcuchowe kwasy tłuszczowe trafiają do dużych pakietów zwanych chylomikronami. Wędrują one z limfą, która uchodzi do krwi żylnej.
    state:
      wartosc: 2
```

## Wątroba jako metaboliczny filtr i magazyn

Krew odpływająca z jelit nie płynie bezpośrednio do serca i mózgu. Najpierw zbiera ją **żyła wrotna** – duże naczynie kierujące krew bogatą w wchłonięte składniki z jelit prosto do **wątroby**, a nie od razu do krążenia ogólnego. Dzięki temu wątroba przechwytuje wchłonięte związki, reguluje ich stężenie we krwi i neutralizuje potencjalne trucizny.

Główne zadania wątroby w gospodarce składnikami pokarmowymi to:

- **Regulacja poziomu glukozy (glikemii):** po posiłku wątroba łączy nadmiar glukozy w zapasowy wielocukier **glikogen** (ten proces syntezy to **glikogeneza**). Między posiłkami rozkłada glikogen z powrotem do glukozy (**glikogenoliza**) albo wytwarza nową glukozę ze związków niecukrowych, np. aminokwasów (**glukoneogeneza**).
- **Przemiany aminokwasów:** wątroba przeprowadza **dezaminację**, czyli odrywanie grup aminowych od nadmiaru aminokwasów, a powstały toksyczny amoniak przekształca w bezpieczny **mocznik** wydalany przez nerki. Wytwarza też kluczowe białka osocza, w tym albuminy i białka krzepnięcia (fibrynogen, protrombinę).
- **Gospodarka lipidami i witaminami:** syntetyzuje cholesterol oraz lipoproteiny transportujące tłuszcze we krwi, produkuje żółć oraz magazynuje witaminy **A, D, $\text{B}_{12}$** i **żelazo** (w postaci ferrytyny).
- **Detoksykacja:** rozkłada alkohol etylowy, leki i toksyny bakteryjne wchłonięte z przewodu pokarmowego.

## Mikrobiota jelitowa – symbiotyczny ekosystem

Jelito grube zasiedlają biliony bakterii, archeowców i drożdży. Cały ten zespół żywych mikroorganizmów nazywamy **mikrobiotą jelitową**, a zbiór ich wszystkich genów określamy jako **mikrobiom** – w zdrowym organizmie nie są to groźne pasożyty, lecz pożyteczni symbionci. Choć starsze publikacje często zawyżały ich masę, nowoczesne pomiary pokazują, że mikrobiota dorosłego człowieka waży około **$200\text{ g}$**.

```callout
kind: uwaga
title: 'Obalamy szkolny mit: czy bakterie jelitowe ważą 1–2 kilogramy?'
text: 'Nie! Według aktualnych szacunków (m.in. badań z Instytutu Weizmanna) liczba bakterii w ciele człowieka jest zbliżona do liczby własnych komórek organizmu (stosunek ok. $1{,}3 : 1$), a ich łączna masa wynosi około **$200\text{ g}$**, nie $1\text{–}1{,}5\text{ kg}$. Mimo niewielkiej masy pełnią one gigantyczną pracę biochemiczną.'
```

Pożyteczne bakterie jelitowe (np. z rodzajów *Bifidobacterium* i *Lactobacillus*) wspierają organizm na cztery sposoby:

1. **Fermentacja błonnika:** rozkładają niestrawione polisacharydy do krótkołańcuchowych kwasów tłuszczowych (np. kwasu masłowego). Kwasy te odżywiają komórki nabłonka jelita grubego i hamują stany zapalne.
2. **Synteza witamin:** wytwarzają **witaminę K** (niezbędną do krzepnięcia krwi) oraz niektóre **witaminy z grupy B** (np. biotynę i kwas foliowy).
3. **Ochrona przed patogenami:** zajmują powierzchnię śluzówki i zużywają składniki pokarmowe, nie dopuszczając do namnażania się chorobotwórczych bakterii i grzybów.
4. **Trening odporności:** stale stymulują układ odpornościowy błon śluzowych, ucząc go odróżniania niegroźnych składników pokarmu od rzeczywistych patogenów.

Skład mikrobioty niszczy nadużywanie antybiotyków i dieta uboga w warzywa. Jej odbudowę wspierają **prebiotyki** – niestrawiane składniki pożywienia (głównie błonnik) karmiące dobre bakterie, a nie same żywe bakterie. Żywe kultury korzystnych mikroorganizmów obecne w kiszonkach, jogurtach lub preparatach aptecznych nazywamy **probiotykami**.

## Jak mózg steruje apetytem? Ośrodek głodu i sytości

Uczucie głodu i sytości nie powstaje wyłącznie w żołądku, lecz przede wszystkim w mózgu. Przyjmowaniem pokarmu zarządzają dwa przeciwstawne skupiska neuronów w **podwzgórzu** (części międzymózgowia): **ośrodek głodu** oraz **ośrodek sytości**. Reagują one na dwa typy informacji – szybkie sygnały nerwowe i wolniejsze sygnały chemiczne z krwi.

- **Stężenie glukozy we krwi:** spadek glikemii wykrywają glukoreceptory w podwzgórzu, co pobudza ośrodek głodu i skłania do posiłku. Wzrost stężenia glukozy po jedzeniu aktywuje ośrodek sytości.
- **Rozciąganie ścian żołądka:** pełny żołądek wysyła impulsy przez nerw błędny do mózgu, wyłączając uczucie głodu po około $15\text{–}20\text{ minutach}$ od rozpoczęcia jedzenia.
- **Sygnały hormonalne:** pusty żołądek wydziela **grelinę** (hormon pobudzający apetyt). Z kolei wypełniona tkanka tłuszczowa uwalnia **leptynę**, a jelita i trzustka po posiłku wydzielają **cholecystokininę** i **insulinę** – te hormony pobudzają ośrodek sytości i hamują dalsze jedzenie.

## Zasady racjonalnego żywienia, bilans energetyczny i BMI

Racjonalne żywienie pokrywa zarówno zapotrzebowanie na energię, jak i na wszystkie składniki budulcowe oraz regulacyjne. Współczesnym wzorcem proporcji posiłków jest **Talerz Zdrowego Żywienia** opracowany przez Narodowy Instytut Zdrowia Publicznego PZH.

```scene
model: biologia/talerz-skladnikow
title: Talerz Zdrowego Żywienia i skutki diet wykluczających
caption: 'Przetestuj działanie skrajnych diet („mitów żywieniowych”), aby zobaczyć, których składników i ról fizjologicznych zaczyna wtedy brakować w organizmie.'
height: 480
start: steps
params: { widok: talerz, wybor: wszystko, mit: brak }
controls:
  - id: mit
    label: Testowana dieta
    type: choice
    value: brak
    options:
      - { value: brak, label: pełny talerz }
      - { value: bez-weglowodanow, label: bez węglowodanów }
      - { value: bez-tluszczu, label: zero tłuszczu }
      - { value: same-soki, label: same soki }
steps:
  - title: Proporcje pełnego talerza
    text: 'Połowę talerza stanowią warzywa i owoce (z przewagą warzyw), ćwierć pełnoziarniste produkty zbożowe, a drugą ćwierć źródła białka. Uzupełnieniem są tłuszcze roślinne i woda.'
    state: { mit: brak }
  - title: Skutki wykluczenia tłuszczów
    text: 'Całkowite usunięcie tłuszczów z diety odcina dostęp do NNKT potrzebnych do budowy błon komórkowych oraz drastycznie pogarsza wchłanianie witamin rozpuszczalnych w tłuszczach (A, D, E, K).'
    focus: tluszcze
    state: { mit: bez-tluszczu }
  - title: Skutki wykluczenia węglowodanów
    text: 'Brak produktów zbożowych i owoców odbiera organizmowi główne paliwo i znaczną część błonnika, zmuszając komórki do czerpania energii wyłącznie z tłuszczów i białek.'
    focus: weglowodany
    state: { mit: bez-weglowodanow }
  - title: Pułapka „detoksu” samymi sokami
    text: 'Wyciskanie soku zostawia cenny błonnik w wytłoczynach, a w szklance zostają głównie woda i cukry proste bez białka i tłuszczów.'
    focus: blonnik
    state: { mit: same-soki }
parts:
  - id: bialka
    name: Białka
    text: 'Główny materiał budulcowy tkanek, enzymów i przeciwciał.'
  - id: weglowodany
    name: Węglowodany
    text: 'Podstawowe paliwo dla mózgu, erytrocytów i pracujących mięśni.'
  - id: tluszcze
    name: Tłuszcze
    text: 'Źródło NNKT, zapasu energii i nośnik witamin A, D, E i K.'
  - id: witaminy
    name: Witaminy
    text: 'Regulatory przemian biochemicznych działające często jako koenzymy.'
  - id: mineralne
    name: Składniki mineralne
    text: 'Pierwiastki budulcowe (wapń, fosfor) i regulacyjne (żelazo, jod, potas).'
  - id: blonnik
    name: Błonnik pokarmowy
    text: 'Pobudza perystaltykę jelit i karmi pożyteczną mikrobiotę jelitową.'
  - id: woda
    name: Woda
    text: 'Środowisko reakcji chemicznych i podstawa termoregulacji.'
  - id: budulcowa
    name: Rola budulcowa
    text: 'Tworzenie nowych komórek, błon biologicznych, mięśni i kości.'
  - id: energetyczna
    name: Rola energetyczna
    text: 'Dostarczanie substratów do oddychania komórkowego i syntezy ATP.'
  - id: regulacyjna
    name: Rola regulacyjna
    text: 'Utrzymanie sprawnego przebiegu reakcji metabolicznych i homeostazy.'
```

Podstawowe zasady racjonalnego żywienia obejmują: jedzenie urozmaiconych, regularnych posiłków, ograniczenie cukrów prostych, tłuszczów nasyconych i soli kuchennej (poniżej $5\text{ g}$ dziennie) oraz picie głównie wody.

Równowagę między energią pobraną z pożywienia a energią wydatkowaną nazywamy **bilansem energetycznym**. Na **całkowitą przemianę materii ($\text{CPM}$)** składa się **podstawowa przemiana materii ($\text{PPM}$)** – minimalna energia potrzebna do pracy narządów w pełnym spoczynku – powiększona o wydatek na aktywność fizyczną. Do wstępnej oceny masy ciała dorosłych służy **wskaźnik BMI** (*Body Mass Index*), czyli iloraz masy ciała i kwadratu wzrostu; nie mierzy on bezpośrednio zawartości tkanki tłuszczowej ani masy mięśniowej.

```derivation
title: 'Obliczanie i interpretacja wskaźnika BMI u osoby dorosłej'
intro: 'Dane: dorosła osoba o wzroście $h = 1{,}70\text{ m}$ i masie ciała $m = 65\text{ kg}$ oraz druga osoba o wzroście $h = 1{,}70\text{ m}$ i masie ciała $m = 92\text{ kg}$. Szukane: wartości $\text{BMI}$ i ich klasyfikacja.'
idea: 'Wskaźnik $\text{BMI}$ to iloraz masy ciała w kilogramach i kwadratu wzrostu wyrażonego w metrach. Zakres prawidłowy dla dorosłych wynosi $18{,}5\text{–}24{,}9\text{ kg/m}^2$, nadwaga $25{,}0\text{–}29{,}9\text{ kg/m}^2$, a otyłość od $30{,}0\text{ kg/m}^2$.'
parts:
  - label: 'a) osoba o masie $65\text{ kg}$ i wzroście $1{,}70\text{ m}$'
    steps:
      - eq: '\text{BMI} = \frac{m}{h^2}'
        op: 'Zapisujemy wzór definicyjny wskaźnika BMI'
        why: 'Wzrost musi być podany w metrach (nie w centymetrach), ponieważ jednostką BMI jest $\text{kg/m}^2$.'
      - eq: '\text{BMI}_1 = \frac{65}{(1{,}70)^2} = \frac{65}{2{,}89}'
        op: 'Podnosimy wzrost do kwadratu i podstawiamy dane'
        why: 'Kwadrat wzrostu ($2{,}89\text{ m}^2$) pozwala porównywać masę ciała osób różnego wzrostu.'
    final: '\text{BMI}_1 \approx 22{,}5\text{ kg/m}^2'
  - label: 'b) osoba o masie $92\text{ kg}$ i wzroście $1{,}70\text{ m}$'
    steps:
      - eq: '\text{BMI}_2 = \frac{92}{(1{,}70)^2} = \frac{92}{2{,}89}'
        op: 'Dzielimy masę ciała przez kwadrat wzrostu'
        why: 'Wynik powyżej $30{,}0\text{ kg/m}^2$ przekracza próg otyłości.'
    final: '\text{BMI}_2 \approx 31{,}8\text{ kg/m}^2'
result: 'Pierwsza osoba ma prawidłową masę ciała ($\text{BMI} \approx 22{,}5\text{ kg/m}^2$), natomiast druga przekracza próg otyłości ($\text{BMI} \approx 31{,}8\text{ kg/m}^2$). Pamiętaj, że u wyczynowych sportowców o bardzo dużej masie mięśniowej samo BMI może zawyżać ocenę otłuszczenia.'
```

## Zaburzenia odżywiania, otyłość i diagnostyka chorób przewodu pokarmowego

Długotrwałe zaburzenie bilansu energetycznego prowadzi do groźnych chorób. **Otyłość** to przewlekła choroba polegająca na nadmiernym nagromadzeniu tkanki tłuszczowej wskutek trwale dodatniego bilansu energetycznego. Jej głównymi przyczynami są dieta bogata w żywność wysokoprzetworzoną i słodkie napoje, niska aktywność fizyczna, przewlekły stres, niedobór snu oraz czynniki genetyczne i hormonalne (np. niedoczynność tarczycy).

Otyłość zwiększa ryzyko cukrzycy typu 2, nadciśnienia, miażdżycy, stłuszczenia wątroby i przeciążenia stawów. Skuteczna profilaktyka opiera się na trwałej zmianie nawyków żywieniowych (zamiast głodówek) oraz regularnej aktywności fizycznej.

Odmienną grupą poważnych chorób o podłożu psychicznym są **zaburzenia odżywiania**:

- **Anoreksja (jadłowstręt psychiczny):** wynika z zaburzonego obrazu własnego ciała i obsesyjnego lęku przed przytyciem. Chora osoba drastycznie ogranicza jedzenie, co prowadzi do skrajnego wyniszczenia, niedokrwistości, zaniku miesiączki, osteoporozy oraz zagrażających życiu zaburzeń rytmu serca.
- **Bulimia (żarłoczność psychiczna):** polega na nawracających napadach niekontrolowanego objadania się, po których następują zachowania kompensacyjne, najczęściej prowokowanie wymiotów lub nadużywanie środków przeczyszczających. Częste wymioty prowadzą do uszkodzenia szkliwa zębów i błony śluzowej przełyku przez kwas żołądkowy oraz do groźnego niedoboru potasu (hipokaliemii), który zaburza pracę serca.

Wiele ciężkich chorób układu pokarmowego – w tym choroba wrzodowa, **rak żołądka** i **rak jelita grubego** – rozwija się początkowo bez wyraźnych objawów. Wczesne wykrycie zmian przednowotworowych ratuje życie, dlatego kluczowe znaczenie mają trzy badania diagnostyczne:

| badanie diagnostyczne | na czym polega | znaczenie w profilaktyce i diagnostyce |
|---|---|---|
| **gastroskopia** | wprowadzenie cienkiego, giętkiego endoskopu z kamerą przez jamę ustną do przełyku, żołądka i dwunastnicy | wykrywa stany zapalne, wrzody, zakażenie *Helicobacter pylori* i wczesne stadium **raka żołądka**; pozwala od razu pobrać wycinek do biopsji |
| **kolonoskopia** | obejrzenie od wewnątrz całego jelita grubego za pomocą giętkiego endoskopu wprowadzonego przez odbyt | najskuteczniejsze badanie profilaktyczne w kierunku **raka jelita grubego**; umożliwia jednoczesne usunięcie łagodnych polipów, zanim zamienią się w nowotwór złośliwy |
| **USG jamy brzusznej** | bezbolesne obrazowanie narządów wewnętrznych falami ultradźwiękowymi przez powłoki brzucha | pozwala ocenić wątrobę (np. stłuszczenie), pęcherzyk żółciowy (kamica żółciowa) i trzustkę bez promieniowania rentgenowskiego |

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Jaką drogą wchłaniane są w kosmku jelitowym produkty trawienia tłuszczów (kwasy tłuszczowe i monoglicerydy) wraz z witaminami A, D, E i K?'
    options:
      - text: 'Bezpośrednio do naczyń włosowatych krwionośnych i żyłą wrotną do wątroby.'
        feedback: 'Do naczyń krwionośnych i żyły wrotnej trafiają monosacharydy, aminokwasy oraz witaminy rozpuszczalne w wodzie.'
      - text: 'W enterocytach odtwarzane są w trójglicerydy (chylomikrony) i kierowane do naczynia limfatycznego w osi kosmka.'
        correct: true
      - text: 'Nie ulegają wchłanianiu w jelicie cienkim, lecz przechodzą do jelita grubego.'
        feedback: 'Wchłanianie tłuszczów zachodzi w jelicie cienkim; do jelita grubego trafia niestrawiony błonnik.'
    explanation: 'Produkty trawienia lipidów wchodzą do enterocytów w micelach, a wewnątrz komórek ulegają resyntezie do trójglicerydów pakowanych w chylomikrony i transportowanych drogą limfatyczną.'
  - question: 'Który zestaw hormonów prawidłowo odzwierciedla działanie ośrodka głodu i ośrodka sytości w podwzgórzu?'
    options:
      - text: 'Grelina pobudza ośrodek głodu, natomiast leptyna wydzielana przez tkankę tłuszczową pobudza ośrodek sytości.'
        correct: true
      - text: 'Leptyna wywołuje silne uczucie głodu po opróżnieniu żołądka, a grelina hamuje apetyt po posiłku.'
        feedback: 'Role tych dwóch hormonów są dokładnie odwrotne.'
      - text: 'Ośrodek głodu reaguje wyłącznie na ilość wypitej wody, a stężenie glukozy nie ma dla niego znaczenia.'
        feedback: 'Glukoreceptory podwzgórza są niezwykle czułe na spadek stężenia glukozy we krwi, który silnie aktywuje ośrodek głodu.'
    explanation: 'Pusty żołądek wydziela grelinę stymulującą apetyt. Wzrost glikemii, rozciąganie żołądka oraz leptyna i insulina sygnalizują mózgowi sytość.'
  - question: 'Dlaczego kolonoskopia jest uznawana za badanie nie tylko wykrywające, ale także zapobiegające rozwojowi raka jelita grubego?'
    options:
      - text: 'Ponieważ fale ultradźwiękowe podczas kolonoskopii niszczą wszystkie bakterie w jelicie grubym.'
        feedback: 'Ultradźwięki wykorzystuje USG, a nie kolonoskopia; bakterie jelitowe są pożyteczne dla zdrowia jelita.'
      - text: 'Ponieważ pozwala uwidocznić i od razu usunąć łagodne polipy błony śluzowej, zanim przekształcą się w złośliwy nowotwór.'
        correct: true
      - text: 'Ponieważ zastępuje wątrobę w produkcji żółci i enzymów trawiennych.'
        feedback: 'Kolonoskopia jest badaniem endoskopowym jelita grubego i nie zastępuje pracy gruczołów.'
    explanation: 'Większość raków jelita grubego rozwija się przez wiele lat z początkowo łagodnych polipów. Ich usunięcie podczas kolonoskopii przerywa proces nowotworzenia.'
  - question: 'Które z poniższych stwierdzeń dotyczących mikrobioty jelitowej człowieka jest prawdziwe?'
    options:
      - text: 'Mikrobiota jelitowa waży ok. $200\text{ g}$, fermentuje błonnik oraz syntetyzuje witaminę K i wybrane witaminy z grupy B.'
        correct: true
      - text: 'Mikrobiota jelitowa waży ponad $2\text{ kg}$ i odpowiada za trawienie białek w żołądku.'
        feedback: 'Masa mikrobioty to ok. $200\text{ g}$, a jej głównym siedliskiem jest jelito grube, nie kwaśny żołądek.'
      - text: 'Probiotyki to niestrawne włókna roślinne, a prebiotyki to żywe szczepy bakterii.'
        feedback: 'Jest odwrotnie: prebiotyki to pożywka (np. błonnik), a probiotyki to żywe korzystne mikroorganizmy.'
    explanation: 'Mikrobiota jelita grubego (ok. $200\text{ g}$) wspomaga odporność, konkuruje z patogenami, wytwarza krótkołańcuchowe kwasy tłuszczowe z błonnika oraz syntetyzuje witaminy K i z grupy B.'
```

## Podsumowanie

- **Kosmki jelitowe** i **mikrokosmki** wielokrotnie zwiększają powierzchnię wchłaniania. Glukoza, aminokwasy, woda, sole i witaminy rozpuszczalne w wodzie trafiają do **krwi** (i żyłą wrotną do wątroby), a tłuszcze z witaminami A, D, E i K – do **limfy**.
- **Wątroba** reguluje stężenie glukozy we krwi (glikogeneza, glikogenoliza), przeprowadza dezaminację i syntezę mocznika, detoksykuje organizm oraz magazynuje witaminy A, D, $\text{B}_{12}$ i żelazo.
- **Mikrobiota jelitowa** (masa ok. $200\text{ g}$) rozkłada frakcje błonnika, syntetyzuje witaminę K i witaminy z grupy B, trenuje odporność i chroni śluzówkę przed patogenami.
- Przyjmowaniem pokarmu sterują **ośrodki głodu i sytości w podwzgórzu**, odbierające sygnały o glikemii, rozciąganiu żołądka oraz poziomie hormonów (greliny i leptyny).
- Profilaktyka chorób układu pokarmowego opiera się na racjonalnym żywieniu (Talerz Zdrowego Żywienia, zrównoważony bilans energetyczny), wczesnym leczeniu zaburzeń odżywiania (anoreksja, bulimia) oraz badaniach diagnostycznych (**gastroskopia, kolonoskopia, USG**).
