---
title: "Ściana komórkowa i wakuola: pancerz, magazyn barwników i broń chemiczna komórek"
requirements: ["III.6", "III.7"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz związek między budową chemiczną a funkcjami ściany komórkowej roślin (celuloza), grzybów (chityna) i bakterii (mureina),
  - wytłumaczysz, dlaczego antybiotyki takie jak penicylina niszczą bakterie, nie uszkadzając komórek człowieka,
  - opiszesz budowę wakuoli roślinnej (tonoplast i sok komórkowy) oraz jej współpracę ze ścianą komórkową w utrzymaniu turgoru,
  - wymienisz i wyjaśnisz znaczenie substancji zapasowych, barwników (antocyjanów) oraz związków obronnych (alkaloidów, garbników, glikozydów) gromadzonych w wakuoli.
keywords: [ściana komórkowa, celuloza, lignina, plazmodesmy, chityna, mureina, wakuola, tonoplast, turgor, antocyjany, alkaloidy, garbniki]
---

## Jak drzewo rośnie na sto metrów bez ani jednej kości?

Najwyższe drzewa na Ziemi – sekwoje wieczniezielone – sięgają ponad $100$ metrów wysokości, ważą setki ton i potrafią oprzeć się huraganowym wichrom. A zwykły tulipan w wazonie trzyma ciężki kielich pionowo w górze, choć nie ma ani kręgosłupa, ani mięśni, ani nawet odrobiny drewna. Wystarczy jednak zapomnieć o podlaniu tulipana na dwa dni, by jego łodyga natychmiast zwiesiła się jak miękki sznurek.

W dodatku roślina ma jeszcze jeden dramatyczny problem: **nie potrafi uciekać**. Kiedy zbliża się głodna gąsienica, ślimak albo sarna, drzewo nie może pobiec do lasu ani zamknąć się w norze.

Jak zatem rośliny rozwiązują jednocześnie problem **wytrzymałości mechanicznej** i **obrony przed zjedzeniem**? Sekret tkwi w zgranym duecie dwóch struktur komórkowych: **ściany komórkowej** oraz **wakuoli**.

## Głębokie dlaczego: napompowany balon w stalowej siatce

Żeby zrozumieć, jak działa zielona łodyga bez kości, wyobraź sobie cienki gumowy balon włożony do ciasnej, nierozciągliwej siatki z mocnych linek. Gdy balon jest pusty, cała konstrukcja wiotko leży na stole. Kiedy jednak mocno napompujesz balon, guma napiera od środka na każdą linkę siatki i całość staje się **twarda jak kamień**!

Dokładnie tak funkcjonuje każda żywa komórka roślinna:
- „Balonem” jest wypełniona wodą **wakuola** (otoczona półprzepuszczalną błoną – **tonoplastem**), która zasysa wodę przez osmozę.
- „Mocną siatką” jest zewnętrzna **ściana komórkowa z włókien celulozy**, która nie pozwala komórce pęknąć.

```scene
model: biologia/blona-plynna-mozaika-i-plazmoliza
title: Balon w siatce – wakuola, ściana i turgor
caption: 'Model jednej komórki roślinnej (skórka czerwonej cebuli – wakuola jest fioletowa od antocyjanów). Żółte kropki to cząstki rozpuszczone, błękitne strzałki – woda przechodząca przez błonę. Proporcje i liczby są umowne.'
height: 470
start: steps
params: { widok: osmoza, komorka: cebula, roztwor: hipo }
controls:
  - id: roztwor
    label: Roztwór na zewnątrz
    type: choice
    value: hipo
    options: [{ value: hipo, label: hipotoniczny }, { value: izo, label: izotoniczny }, { value: hiper, label: hipertoniczny }]
steps:
  - title: Napompowany balon
    text: 'Komórka ma pod dostatkiem wody. **Wakuola** jest pełna i dociska protoplast do ściany – limonkowe strzałki pokazują ten nacisk. To **turgor**.'
    focus: wakuola
    state: { roztwor: hipo }
  - title: Skąd wakuola bierze wodę?
    text: 'W soku komórkowym jest dużo cząstek rozpuszczonych (żółte kropki), a na zewnątrz prawie wcale. Woda przechodzi więc przez błonę głównie do środka – tak działa osmoza. Wakuola niczego nie „pompuje”.'
    state: { roztwor: hipo }
  - title: Mocna siatka
    text: 'Bez ściany taka komórka pęczniałaby aż do pęknięcia. **Ściana komórkowa** z włókien celulozy nie daje się rozciągnąć: przejmuje nacisk i zatrzymuje napływ wody.'
    focus: sciana
    state: { roztwor: hipo }
  - title: Zapomniany tulipan
    text: 'Gdy wody zaczyna brakować, wakuola przestaje napierać na ścianę. Ściany mają ten sam kształt co przedtem, ale komórki są wiotkie – łodyga traci podporę i się zwiesza.'
    state: { roztwor: izo }
  - title: Balon bez powietrza
    text: 'W roztworze bardziej stężonym niż sok komórkowy woda wypływa z wakuoli. Protoplast kurczy się i odstaje od ściany. Ściana zostaje na miejscu – sama nie daje jędrności, potrzebuje nacisku od środka.'
    state: { roztwor: hiper }
  - title: Podlewamy
    text: 'Wraca woda, wakuola znowu pęcznieje i dociska protoplast do ściany. Duet „balon i siatka” znów trzyma roślinę w pionie.'
    state: { roztwor: hipo }
parts:
  - id: sciana
    name: Ściana komórkowa
    text: '„Siatka”: włókna celulozy wytrzymałe na rozciąganie. Przepuszcza wodę i substancje rozpuszczone, a komórce nie pozwala pęknąć.'
  - id: wakuola
    name: Wakuola
    text: '„Balon”: zbiornik soku komórkowego otoczony tonoplastem. Rozpuszczone w nim cukry i jony sprawiają, że woda napływa do środka.'
  - id: protoplast
    name: Protoplast
    text: 'Błona komórkowa, cytoplazma z jądrem i wakuola. W turgorze przylega do ściany na całej powierzchni.'
  - id: roztwor
    name: Roztwór wokół komórki
    text: 'Im więcej kropek, tym większe stężenie substancji rozpuszczonych na zewnątrz.'
  - id: woda
    name: Przepływ wody
    text: 'Woda przechodzi przez błonę w obie strony. Grubsza strzałka pokazuje, który strumień przeważa.'
```

Wewnątrz żywej komórki roślinnej panuje ciśnienie hydrostatyczne (**turgor**) rzędu **$5\text{–}10$ atmosfer** – ponad dwukrotnie wyższe niż w napompowanej oponie samochodowej! To właśnie miliony takich miniaturowych „opon” ściśniętych obok siebie utrzymują w pionie łodygę tulipana i chrupkość liścia sałaty. A u drzew ściany wtórne zostają dodatkowo zabetonowane twardym polimerem – **ligniną** – tworząc materiał, który w przeliczeniu na jednostkę masy dorównuje wytrzymałością stali!

```text
           WSPOLPRACA SCIANY KOMORKOWEJ I WAKUOLI (TURGOR)

   +===================================================+  <-- SCIANA CELULOZOWA
   |  +---------------------------------------------+  |      (w pelni przepuszczalna,
   |  |  cytozol + blona komorkowa                  |  |       wytrzymala na rozciaganie)
   |  |    +-----------------------------------+    |  |
   |  |    |        ^        ^        ^        |    |  |  <-- TONOPLAST
   |  |    |        |  WAKUOLA (sok kom.)      |    |  |      (polprzepuszczalna blona
   |  |    |   <----+   cisnienie 5-10 atm +-->|    |  |       otaczajaca wakuole)
   |  |    |        |   (TURGOR!)              |    |  |
   |  |    |        v        v        v        |    |  |
   |  |    +-----------------------------------+    |  |
   |  +---------------------------------------------+  |
   +=====================[   ]=========================+
                           ^
                     PLAZMODESMA (kanal laczacy cytoplazme sasiednich komorek!)
```

## Trzy ściany komórkowe: celuloza, chityna i mureina

Ściana komórkowa nie powstała tylko u roślin – wykształciły ją także **grzyby** oraz **bakterie**. W każdej z tych trzech grup zbudowana jest jednak z **innego głównego polimeru**, ściśle dopasowanego do trybu życia organizmu!

```scene
model: biologia/cztery-komorki
title: Kto ma ścianę komórkową?
caption: 'Modele bez skali: komórka bakterii jest naprawdę ok. 10 razy mniejsza od pozostałych. Ściana ma w modelu ten sam kolor u wszystkich – naprawdę zbudowana jest z trzech różnych związków.'
height: 480
start: steps
controls:
  - { id: ruch, label: Ruch cytoplazmy, type: toggle, value: false }
  - { id: etykiety, label: Podpisy komórek, type: toggle, value: true }
steps:
  - title: Trzy ściany i jeden wyjątek
    text: 'Podświetlona powłoka to **ściana komórkowa**. Mają ją komórka roślinna, grzybowa i bakteryjna. Komórka zwierzęca jej nie ma.'
    focus: sciana
    camera: [0.55, 0.9, 8.7]
    target: [0.15, -0.05, 0]
    state: { ruch: false }
  - title: Roślina – celuloza
    text: 'Ściana roślinna to sieć włókien **celulozy**. W środku widać wielką wakuolę – to ona napiera na ścianę od wewnątrz.'
    focus: wakuola
    camera: [2.15, 1.75, 4.4]
    target: [1.75, 1.3, 0]
    state: { ruch: false }
  - title: Grzyb – chityna
    text: 'Ściana komórki drożdży zawiera **chitynę** – ten sam związek, który buduje pancerze owadów.'
    camera: [-1.45, -0.95, 3.6]
    target: [-1.6, -1.3, 0]
    state: { ruch: false }
  - title: Bakteria – mureina
    text: 'Ściana bakterii jest z **mureiny**. Tego związku nie ma w żadnej komórce człowieka, dlatego lek, który w niego celuje, nie szkodzi naszym komórkom.'
    camera: [2.1, -1.0, 3.3]
    target: [1.7, -1.35, 0]
    state: { ruch: false }
parts:
  - id: sciana
    name: Ściana komórkowa
    text: 'U **bakterii** z mureiny, u **roślin** z celulozy, u **grzybów** z chityną. Komórka zwierzęca jej nie ma.'
  - id: jadro
    name: Jądro komórkowe
    text: 'Mają je komórki roślin, grzybów i zwierząt (eukariotyczne). Bakteria ma zamiast niego nukleoid.'
  - id: nukleoid
    name: Nukleoid i plazmidy
    text: 'Kolisty chromosom bakterii leżący w cytoplazmie, bez otoczki. Plazmidy to małe, koliste cząsteczki DNA.'
  - id: chloroplasty
    name: Chloroplasty
    text: 'Tylko w komórce roślinnej. Zielone, soczewkowate ziarna widoczne już w mikroskopie świetlnym.'
  - id: wakuola
    name: Wakuola
    text: 'W komórce roślinnej jedna, duża, centralna. U grzybów jedna lub kilka mniejszych. W komórce zwierzęcej brak dużej wakuoli.'
  - id: mitochondria
    name: Mitochondria
    text: 'W komórkach roślin, grzybów i zwierząt. Bakterie ich nie mają.'
  - id: rybosomy
    name: Rybosomy
    text: 'We wszystkich czterech komórkach. U bakterii mniejsze (70S), w cytoplazmie eukariontów większe (80S).'
  - id: blona
    name: Błona komórkowa
    text: 'Mają ją wszystkie komórki – oddziela wnętrze od otoczenia i kontroluje transport.'
  - id: rzeska
    name: Wić bakterii
    text: 'Występuje u części bakterii; obraca się i napędza komórkę.' 
```

### 1. Ściana komórkowa roślin – naturalny żelbeton z kanałami łączności

- **Budowa:** Jej szkielet tworzą długie, proste łańcuchy glukozy splecione w niezwykle mocne włókna (**mikrofibryle celulozy**). Przypominają one stalowe pręty zbrojeniowe, zatopione w elastycznej „zaprawie” z **pektyn** i **hemiceluloz** (stąd porównanie do żelbetonu). Ponieważ ściana jest w pełni przepuszczalna dla wody i małych cząsteczek, nie blokuje osmozy. Aby sąsiednie komórki nie były od siebie całkowicie odcięte pancerzem, w ścianie znajdują się przewężenia i otworki (**jamki**), przez które biegną cienkie pasemka cytoplazmy – **plazmodesmy** – łączące komórki w jedną sieć komunikacyjną.
- **Modyfikacje wzmacniające:** U roślin wieloletnich i drzew ściana ulega **drewnieniu (lignifikacji)** – zostaje wysycona **ligniną**, dzięki czemu drewno znosi ogromne obciążenia ściskające. Zewnętrzne ściany skórki pokrywają się woskami i **kutyną** (ochrona przed parowaniem), kora ulega **korkowaceniu (suberynizacji)**, a trawy i skrzypy odkładają w ścianach ostrą **krzemionkę**, która ściera zęby roślinożerców.

### 2. Ściana komórkowa grzybów – giętka zbroja odporna na enzymy

- **Budowa:** Głównym składnikiem jest **chityna** – wytrzymały polisacharyd zawierający azot (dokładnie ten sam materiał buduje pancerze owadów i skorupiaków!), uzupełniony glukanami i białkami.
- **Związek budowy z funkcją:** Grzyby trawią pokarm **zewnętrznie** – wydzielają do gleby lub drewna silne enzymy rozkładające m.in. celulozę (celulazy). Gdyby same miały ściany z celulozy, strawiłyby własne strzępki! Chitynowa ściana jest odporna na te enzymy, a jednocześnie wystarczająco giętka i mocna pod wpływem wysokiego ciśnienia osmotycznego, by cienkie strzępki mogły wrastać jak kliny w twarde pnie drzew, a owocniki pieczarek potrafiły nawet przebijać asfalt!

### 3. Ściana komórkowa bakterii – pancerz z mureiny i pięta achillesowa w medycynie

- **Budowa:** Tworzy ją sztywna, trójwymiarowa siatka z **mureiny (peptydoglikanu)** – długich łańcuchów cukrowych spiętych poprzecznie krótkimi mostkami z aminokwasów (peptydów). Chroni mikroskopijną bakterię przed rozerwaniem w wodzie (środowisku hipotonicznym) i nadaje jej charakterystyczny kształt (kuleczki, pałeczki, spirali).

```callout
kind: ciekawostka
title: Jak penicylina dziurawi pancerz bakterii, nie szkodząc człowiekowi?
text: 'Większość klasycznych antybiotyków – takich jak **penicylina** czy **amoksycylina** – celuje właśnie w bakteryjną ścianę z **mureiny**! Penicylina blokuje enzymy zapinające poprzeczne mostki peptydowe podczas wzrostu i podziału bakterii. Ściana komórkowa bakterii staje się dziurawa i nie wytrzymuje wewnętrznego ciśnienia osmotycznego – bakteria pęcznieje i **pęka (ulega lizie)**. Dlaczego ten lek jest bezpieczny dla naszych komórek? Bo **komórki zwierzęce w ogóle nie mają ściany komórkowej ani mureiny**! (Z tego samego powodu penicylina nie działa na grzyby z chityną ani na wirusy, które nie mają ścian komórkowych).'
```

### Porównanie trzech typów ścian komórkowych

| Cecha | Ściana roślinna | Ściana grzybowa | Ściana bakteryjna |
|---|---|---|---|
| **Główny polimer** | **celuloza** (+ pektyny, hemicelulozy; u drzew dodatkowo **lignina**) | **chityna** (+ glukany i białka) | **mureina (peptydoglikan)** |
| **Główna zaleta tego materiału** | ogromna odporność na rozciąganie (a z ligniną też na ściskanie); łączy się w sztywne tkanki | odporność na enzymy trawiące celulozę w glebie; giętkość i wytrzymałość strzępek | sztywna siatka chroniąca przed pękaniem osmotycznym w rozcieńczonej wodzie |
| **Element szczególny** | **plazmodesmy** umożliwiające wymianę między sąsiednimi komórkami | występowanie chityny (wspólnej także dla pancerzy stawonogów) | cel działania wielu antybiotyków (np. penicyliny) |

## Wakuola roślinna: zbiornik, paleta barw i arsenał chemiczny

```callout
kind: definicja
title: Wakuola roślinna i tonoplast
text: '**Wakuola** to duże, otoczone pojedynczą błoną (**tonoplastem**) organellum komórki roślinnej, wypełnione wodnym **sokiem komórkowym**. U dojrzałej komórki zajmuje często $80\text{–}90\%$ jej objętości, odpowiadając za utrzymanie **turgoru**, wzrost komórki, trawienie zużytych struktur (funkcja podobna do lizosomów zwierząt) oraz gromadzenie substancji zapasowych, barwników i związków obronnych.'
```

Otwórzmy „sejf” wakuoli i sprawdźmy, co dokładnie kryje jej sok komórkowy i po co roślinie każdy z tych składników!

```steps
title: 'Cztery skarby ukryte w soku wakuoli'
steps:
  - icon: 💧
    title: '1. Woda i jony -> turgor i tani wzrost komórki'
    text: 'Wakuola gromadzi jony mineralne i cukry, podnosząc stężenie osmotyczne w środku. Dzięki temu osmotycznie zasysa wodę, buduje **turgor** i pozwala młodej komórce szybko urosnąć na długość bez marnowania energii na produkcję ogromnych ilości białek cytozolu.'
  - icon: 🍬
    title: '2. Substancje zapasowe (i odpady)'
    text: 'W soku wakuoli odkładają się rozpuszczalne cukry (**sacharoza** w buraku cukrowym i trzcinie cukrowej, glukoza i fruktoza w owocach), zapasowe białka (tworzące **ziarna aleuronowe** w wyspecjalizowanych wakuolach nasion grochu i fasoli) oraz kwasy organiczne (nadające kwaśny smak cytrynom i niedojrzałym jabłkom). Odkładają się tu też kryształy **szczawianu wapnia** – neutralizują nadmiar kwasu szczawiowego, a w formie ostrych igieł (rafidów) ranią pysk roślinożerców.'
  - icon: 🎨
    title: '3. Barwniki wakuolarne -> antocyjany i flawony'
    text: 'W przeciwieństwie do nierozpuszczalnych karotenoidów w chromoplastach, **antocyjany** rozpuszczają się w wodzie soku wakuoli i barwią kwiaty oraz owoce na czerwono, różowo, fioletowo lub niebiesko (np. jagody, chabry, czerwona cebula, czerwona kapusta), a pokrewne **flawony** nadają płatkom barwy kremowe i jasnożółte. Zwabiają zapylaczy i roznosicieli nasion oraz chronią młode liście przed promieniowaniem UV jak naturalny filtr przeciwsłoneczny!'
  - icon: ☠️
    title: '4. Związki obronne -> wojna chemiczna roślin!'
    text: 'Ponieważ roślina nie może uciec przed głodnym owadem ani ssakiem, zamyka w wakuoli broń chemiczną (bezpiecznie odizolowaną tonoplastem od własnego cytozolu!): **alkaloidy**, **garbniki (taniny)** oraz **glikozydy**. Gdy roślinożerca przegryza liść, wakuole pękają i uwalniają gorzki, cierpki lub trujący ładunek!'
done: 'Wakuola to znacznie więcej niż zwykły zbiornik na wodę!'
```

### Chemia w kuchni: dlaczego czerwona kapusta zmienia kolor w cytrynie i sodzie?

Jeśli wrzucisz liście czerwonej kapusty do gorącej wody, wywar będzie **fioletowy** – to rozpuszczone **antocyjany** uwolnione ze zniszczonych wakuol. Wypróbuj prosty domowy eksperyment z dwiema szklankami tego wywaru:
- Wlej do pierwszej szklanki sok z cytryny lub ocet (środowisko **kwaśne**, niskie pH): wywar natychmiast zmieni kolor na **jaskrawoczerwony / różowy**!
- Dosyp do drugiej szklanki szczyptę sody oczyszczonej (środowisko **zasadowe**, wysokie pH): wywar stanie się **niebieski lub niebieskozielony**!

Dlaczego tak się dzieje? Zmiana stężenia jonów wodorowych ($\text{H}^+$) powoduje przyłączanie lub odłączanie protonu w cząsteczce antocyjanu, co zmienia układ jej wiązań i sposób pochłaniania światła! Dzięki temu sama roślina (np. kwiaty **miodunki** czy **wilca**, które wraz ze wzrostem pH soku wakuoli zmieniają barwę z różowoczerwonej na niebieską!) może sterować barwą swoich płatków, regulując wyłącznie **pH soku wakuoli**!

### Arsenał obronny wakuoli: trzy główne grupy broni chemicznej

| Grupa związków obronnych | Przykłady z przyrody | Jak działają na roślinożercę i jakie mają znaczenie dla rośliny? |
|---|---|---|
| **Alkaloidy** | **kofeina** (kawa, herbata), **nikotyna** (tytoń), **morfina** (mak), **atropina** (pokrzyk), **solanina** (ziemniak) | Silnie gorzkie związki azotowe działające toksycznie na **układ nerwowy** owadów i kręgowców (kofeina i nikotyna to niezwykle skuteczne naturalne środki owadobójcze!). Chronią liście, nasiona i bulwy przed zjedzeniem. |
| **Garbniki (taniny)** | kora dębu, liście herbaty, niedojrzałe owoce (tarnina, aronia, banan) | Mają silnie **cierpki, ściągający smak**. Wiążą się z białkami i **unieruchamiają enzymy trawienne** w jelicie roślinożercy, czyniąc roślinę niestrawną i niesmaczną, a dodatkowo hamują rozwój grzybów i bakterii na ranach kory. |
| **Glikozydy** | **amigdalina** (pestki gorzkich migdałów, śliwek, wiśni), glikozydy nasercowe (naparstnica, konwalia) | W nienaruszonej komórce są nieszkodliwe, ale po przegryzieniu tkanki spotykają enzym z cytozolu i uwalniają silne trucizny (np. cyjanowodór z pestek!) lub zaburzają pracę serca zwierzęcia. Zniechęcają do rozgryzania cennych nasion! |

```callout
kind: uwaga
title: Dlaczego roślina nie truje sama siebie własnymi alkaloidami i glikozydami?
text: 'Kluczem jest **kompartmentacja**! Tonoplast oddziela toksyczne związki w wakuoli od wrażliwych enzymów w cytozolu. W przypadku glikozydów cyjanogennych (np. w pestkach wiśni lub liściach koniczyny białej) roślina stosuje wręcz „dwuskładnikowy zapalnik”: nieaktywny glikozyd leży w **wakuoli**, a rozkładający go enzym w **cytozolu lub ścianie**. Oba składniki mieszają się dopiero wtedy, gdy roślinożerca zmiażdży komórki zębami!'
```

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Dlaczego antybiotyk nie wyleczy grzybicy paznokci ani grypy?'
prompt: 'Pacjent z infekcją grzybiczą skóry (wywołaną przez grzyby mikroskopijne) poprosił lekarza o penicylinę, argumentując, że „skoro penicylina niszczy ścianę komórkową mikroorganizmów, to zniszczy też ścianę grzyba”. Wyjaśnij precyzyjnie, dlaczego penicylina NIE zadziała na grzyba (ani na wirusa grypy).'
hint: 'Porównaj budulec ściany komórkowej bakterii i grzyba oraz zastanów się, czy wirus w ogóle ma budowę komórkową.'
answer: 'Penicylina blokuje wyłącznie enzymy budujące ścianę z **mureiny (peptydoglikanu)**, która występuje u **bakterii**. Ściana komórkowa grzybów jest zbudowana z zupełnie innego polimeru – **chityny**, więc penicylina w ogóle na nią nie wpływa (do leczenia grzybic potrzebne są osobne leki przeciwgrzybicze). Wirusy natomiast nie mają budowy komórkowej ani ściany komórkowej, dlatego antybiotyki są wobec nich całkowicie bezskuteczne.'
```

```reveal
title: 'Zadanie 2: Cierpki niedojrzały owoc i słodki dojrzały owoc'
prompt: 'Niedojrzała śliwka lub persymona jest twarda, kwaśna i bardzo cierpka w smaku („ściąga język”), a po dojrzeniu staje się miękka, słodka i gładka. Wyjaśnij, jakie zmiany zachodzą w zawartości **wakuol** (garbniki, cukry) podczas dojrzewania owocu i jaki jest ich sens ewolucyjny dla rośliny.'
hint: 'Kiedy roślina chce ODSTRASZYĆ zwierzęta od owocu, a kiedy chce je ZACHĘCIĆ do jego zjedzenia?'
answer: 'W niedojrzałym owocu wakuole gromadzą duże ilości **garbników (tanin)** oraz kwasów organicznych, które nadają cierpki, niesmaczny smak – **odstraszają roślinożerców**, zanim nasiona w środku zdążą dojrzeć. Kiedy nasiona są już gotowe do rozsiania, w wakuolach spada udział czynnych garbników, a rośnie stężenie słodkich **cukrów prostych i dwucukrów** (oraz często antocyjanów nadających wyrazisty kolor). Smaczny owoc nagradza zwierzęta, które zjadają miąższ i roznoszą nasiona na duże odległości.'
```

```match
title: Połącz substancję z jej lokalizacją i funkcją biologiczną
pairs:
  - { left: 'celuloza + lignina', right: 'ściana komórkowa roślin drzewiastych – odporność na rozciąganie i ściskanie' }
  - { left: 'chityna', right: 'ściana komórkowa grzybów – giętkość i odporność na enzymy rozkładające celulozę' }
  - { left: 'mureina (peptydoglikan)', right: 'ściana komórkowa bakterii – cel działania antybiotyków takich jak penicylina' }
  - { left: 'antocyjany', right: 'barwniki rozpuszczalne w soku wakuoli – barwienie zależne od pH, wabienie zwierząt i ochrona przed UV' }
  - { left: 'kofeina i nikotyna (alkaloidy)', right: 'związki obronne w wakuoli – gorzkie trucizny paraliżujące układ nerwowy owadów' }
  - { left: 'garbniki (taniny)', right: 'cierpkie związki w wakuoli – blokują enzymy trawienne roślinożerców' }
```

```flashcards
title: Fiszki – ściana komórkowa i wakuola
cards:
  - { front: 'Czym jest tonoplast?', back: 'Pojedyncza, półprzepuszczalna błona biologiczna otaczająca wakuolę komórki roślinnej i oddzielająca sok komórkowy od cytozolu.' }
  - { front: 'Dlaczego penicylina zabija bakterie, ale nie niszczy komórek człowieka ani grzybów?', back: 'Penicylina blokuje syntezę mureiny (peptydoglikanu) w ścianie bakterii; komórki człowieka nie mają ściany, a grzyby budują ją z chityny.' }
  - { front: 'Jak zmienia się barwa antocyjanów z czerwonej kapusty wraz ze zmianą pH?', back: 'W środowisku kwaśnym są czerwone/różowe, w obojętnym fioletowe, a w zasadowym niebieskie lub niebieskozielone.' }
  - { front: 'Czym są plazmodesmy?', back: 'Cienkie pasma cytoplazmy biegnące przez otworki (jamki) w celulozowej ścianie komórkowej, łączące sąsiednie komórki roślinne.' }
```

## Sprawdź się

```quiz
title: Sprawdź się – ściana komórkowa i wakuola
questions:
  - question: 'Dlaczego zwiędła łodyga rośliny zielnej (np. tulipana) traci sztywność i opada, mimo że celulozowe ściany komórkowe jej komórek nadal są nienaruszone?'
    options:
      - text: 'Ponieważ z wakuol uciekła woda i spadło wewnętrzne ciśnienie hydrostatyczne (turgor), które od środka napinało celulozowe ściany jak powietrze napinające siatkę wokół balonu.'
        correct: true
      - text: 'Ponieważ w suszy celuloza zamienia się w płynną chitynę.'
        feedback: 'Celuloza nigdy nie zamienia się w chitynę i nie rozpuszcza się podczas więdnięcia.'
      - text: 'Ponieważ roślina w czasie suszy traci wszystkie plazmodesmy.'
        feedback: 'Plazmodesmy służą do komunikacji między komórkami, a nie do utrzymywania ciśnienia hydrostatycznego.'
    explanation: 'Sztywność tkanek niezdrewniałych wynika ze współpracy obu struktur: nieustępliwej ściany celulozowej oraz wewnętrznego ciśnienia turgorowego wakuoli.'
  - question: 'Jaką funkcję pełnią plazmodesmy w ścianie komórkowej roślin?'
    options:
      - text: 'Są to pasemka cytoplazmy przechodzące przez otworki (jamki) w ścianie, umożliwiające transport substancji i komunikację między sąsiednimi komórkami.'
        correct: true
      - text: 'Są to zielone barwniki odpowiadające za fotosyntezę w ścianie komórkowej.'
        feedback: 'Za fotosyntezę odpowiada chlorofil w chloroplastach, a ściana komórkowa nie prowadzi fotosyntezy.'
      - text: 'Są to koliste cząsteczki DNA obecne w ścianie komórkowej bakterii.'
        feedback: 'Koliste cząsteczki DNA w bakteriach to plazmidy (leżą w cytoplazmie, nie w ścianie). Nie myl plazmidów bakterii z plazmodesmami roślin!'
    explanation: 'Plazmodesmy rozwiązują problem izolacji wywołany grubą ścianą celulozową – łączą wnętrza sąsiednich komórek roślinnych w jedną sieć.'
  - question: 'Dlaczego niektóre rośliny (np. kawowiec, tytoń, pokrzyk) wydatkują cenną energię na produkcję kofeiny, nikotyny lub atropiny i gromadzenie ich w wakuolach?'
    options:
      - text: 'Są to alkaloidy obronne – działają gorzko i toksycznie na układ nerwowy owadów oraz innych roślinożerców, chroniąc nieruchomą roślinę przed zjedzeniem.'
        correct: true
      - text: 'Są to główne barwniki fotosyntetyczne wspomagające chlorofil w pochłanianiu światła.'
        feedback: 'Alkaloidy nie biorą udziału w fotosyntezie – są metabolitami wtórnymi służącymi do obrony chemicznej.'
      - text: 'Są to główne polimery budujące chitynową ścianę komórkową roślin.'
        feedback: 'Rośliny mają ścianę celulozową (nie chitynową), a alkaloidy gromadzą w soku wakuoli.'
    explanation: 'Alkaloidy to jeden z najskuteczniejszych elementów chemicznej obrony roślin przed roślinożercami – kawa nie wytwarza kofeiny dla porannego pobudzenia ludzi, lecz by odstraszać i zabijać owady!'
  - question: 'Co sprawiło, że wywar z liści czerwonej kapusty zmienił kolor z fioletowego na intensywnie czerwony po dolaniu soku z cytryny?'
    options:
      - text: 'Obniżenie pH (zakwaszenie roztworu) zmieniło strukturę i barwę rozpuszczonych w wodzie antocyjanów pochodzących z wakuol kapusty.'
        correct: true
      - text: 'Kwas cytrynowy przekształcił chloroplasty kapusty w czerwone chromoplasty z likopenem.'
        feedback: 'We wrzącym wywarze komórki są martwe i żadne przekształcenia żywych plastydów nie zachodzą; czerwoną kapustę barwią wakuolarne antocyjany.'
      - text: 'Sok z cytryny rozpuścił celulozową ścianę komórkową i uwolnił z niej czerwony barwnik.'
        feedback: 'Ściana celulozowa jest bezbarwna i nie rozpuszcza się w soku z cytryny.'
    explanation: 'Antocyjany w wakuolach działają jak naturalne wskaźniki pH: w środowisku kwaśnym są czerwone, w obojętnym fioletowe, a w zasadowym niebieskie lub zielonkawe.'
```

## Podsumowanie

- **Ściana komórkowa** współpracuje z **turgorem wakuoli** jak mocna siatka otaczająca napompowany balon, nadając komórce kształt, odporność mechaniczną i ochronę przed pękaniem osmotycznym.
- Trzy główne typy ścian mają budulec dopasowany do trybu życia: **roślinna z celulozy** (z plazmodesmami do komunikacji, u drzew wzmocniona ligniną), **grzybowa z chityny** (giętka i odporna na enzymy trawiące celulozę) oraz **bakteryjna z mureiny** (cel działania antybiotyków takich jak penicylina).
- **Wakuola roślinna** (otoczona błoną – **tonoplastem**) magazynuje **substancje zapasowe** (cukry jak sacharoza, ziarna aleuronowe z białkiem, kryształy szczawianu wapnia) oraz rozpuszczalne w wodzie **barwniki – antocyjany** (zmieniające barwę zależnie od pH, wabiące zwierzęta i chroniące przed UV).
- W wakuoli rośliny przechowują również arsenał **związków obronnych** chroniących je przed roślinożercami: gorzkie i neurotoksyczne **alkaloidy** (kofeina, nikotyna, morfina), cierpkie **garbniki** blokujące trawienie oraz trujące po uszkodzeniu tkanki **glikozydy**.
