---
title: "Ssaki łożyskowe: futro, mleko i opieka nad potomstwem"
requirements: ["II.6.12.a", "II.6.12.b", "II.6.12.d", "II.6.12.e"]
minutes: 45
status: szkic
goals:
  - 'wykażesz różnorodność środowisk życia i budowy ssaków – od lądu i podziemi po powietrze i oceany,'
  - 'wymienisz cechy wspólne ssaków (włosy, gruczoły skóry, zróżnicowane uzębienie, małżowina uszna, płuca pęcherzykowe z przeponą, stałocieplność),'
  - 'wyjaśnisz, jak przebiega rozmnażanie i rozwój ssaków łożyskowych oraz jaką rolę pełnią łożysko, pępowina i mleko matki,'
  - 'przedstawisz znaczenie ssaków w przyrodzie i dla człowieka.'
keywords: [ssaki, ssaki łożyskowe, włosy, sierść, wibrysy, gruczoły mlekowe, gruczoły potowe, uzębienie, małżowina uszna, płuca pęcherzykowe, przepona, żyworodność, łożysko, pępowina, echolokacja]
---

## Co łączy nietoperza, kreta i płetwala błękitnego?

Wyobraź sobie trzy zupełnie różne zwierzęta: maleńkiego nietoperza śmigającego nocą nad parkową latarnią, niemal ślepego kreta drążącego podziemne korytarze pod trawnikiem oraz trzydziestometrowego płetwala błękitnego – największe zwierzę, jakie kiedykolwiek żyło na Ziemi – płynącego w lodowatym oceanie. Jedno z nich lata, drugie kopie w ziemi, trzecie nigdy nie wychodzi na ląd!

A jednak biologowie zaliczają całą trójkę do dokładnie jednej gromady kręgowców – **ssaków**. Skąd wzięła się ich nazwa? Z niezwykle prostej i wyjątkowej cechy: **wszystkie samice ssaków karmią swoje młode mlekiem wytwarzanym przez gruczoły mlekowe (u niemal wszystkich gatunków młode ssą je od pierwszych chwil życia)!** Zobacz, jak ten sam ogólny plan budowy pozwolił ssakom opanować niemal każde środowisko naszej planety.

## Mistrzowie każdego środowiska – różnorodność budowy ssaków

```scene
model: biologia/ssak-cechy-i-konczyny
title: 'Te same kości, cztery różne kończyny'
caption: 'U góry wybrany ssak z kośćmi kończyny przedniej widocznymi jak na prześwietleniu, u dołu cztery kończyny obok siebie. Ta sama kość ma u każdego zwierzęcia ten sam kolor. Rysunki są schematyczne: zwierzęta nie są w jednej skali, a liczba kostek w palcach jest uproszczona.'
height: 500
start: steps
markers: false
params: { widok: konczyny }
controls:
  - id: zwierze
    label: Ssak
    type: choice
    value: wilk
    options:
      - { value: wilk, label: wilk }
      - { value: kret, label: kret }
      - { value: nietoperz, label: nietoperz }
      - { value: delfin, label: delfin }
steps:
  - title: 'Wilk – kończyna do biegu'
    text: 'Kończyna przednia ma trzy odcinki: **ramię** z jedną kością, **przedramię** z dwiema kośćmi i **dłoń** z nadgarstkiem i palcami. Wilk stąpa na palcach, a długie kości dłoni stoją prawie pionowo. Noga jest przez to długa i każdy krok sięga daleko.'
    state: { zwierze: wilk }
  - title: 'Kret – kończyna do kopania'
    text: 'Te same kości są u kreta krótkie i grube, a kość ramienia jest bardzo szeroka. Szeroka dłoń z krótkimi palcami i wielkimi **pazurami** jest wywinięta na zewnątrz. Działa jak łopata, która odgarnia ziemię na boki.'
    state: { zwierze: kret }
  - title: 'Nietoperz – kończyna do lotu'
    text: 'U nietoperza przedramię jest długie, a cztery palce są **bardzo wydłużone**. Rozpinają cienką **błonę lotną** jak druty parasola. Krótki kciuk z pazurem zostaje wolny.'
    state: { zwierze: nietoperz }
    focus: dlon
  - title: 'Delfin – kończyna do pływania'
    text: 'U delfina kości ramienia i przedramienia są krótkie i płaskie, a całą kończynę okrywa skóra – powstaje **płetwa piersiowa**. Palce zbudowane są z wielu drobnych kostek, które usztywniają płetwę.'
    state: { zwierze: delfin }
  - title: 'Jeden plan budowy'
    text: 'Porównaj cztery kończyny na dole. U każdego zwierzęcia jest jedna kość ramienia, dwie kości przedramienia i dłoń z palcami. Różnią się tylko długość, grubość i kształt kości – dlatego ta sama kończyna służy do biegu, kopania, lotu albo pływania.'
    state: { zwierze: wilk }
  - title: 'Twoja kolej'
    text: 'Klikaj kończyny na dole. Znajdź zwierzę, które ma najdłuższe palce, i zwierzę, które ma w palcach najwięcej drobnych kostek. Wyjaśnij, do czego każdemu z nich to służy.'
    state: { zwierze: wilk }
parts:
  - id: ramie
    name: Ramię
    text: 'Najbliższy tułowia odcinek kończyny – jedna kość. U kreta krótka i bardzo szeroka, u nietoperza długa i smukła.'
  - id: przedramie
    name: Przedramię
    text: 'Środkowy odcinek kończyny – dwie kości leżące obok siebie.'
  - id: dlon
    name: Dłoń z palcami
    text: 'Kości nadgarstka, dłoni i palców. Tu kończyny różnią się najbardziej: palce są łopatą kreta, rusztowaniem skrzydła nietoperza i szkieletem płetwy delfina.'
  - id: sylwetka
    name: Sylwetka zwierzęcia
    text: 'Kształt ciała też pasuje do środowiska: wilk ma długie nogi, kret walcowate ciało, nietoperz błonę lotną, a delfin opływowe ciało bez tylnych kończyn.'
```

Ssaki spotkać można od gorących pustyń po mroźną Arktykę, a także pod ziemią, w koronach drzew, w powietrzu i w głębinach mórz. Ten sam zestaw narządów – cztery kończyny, skóra z włosami i płuca – przekształcił się u różnych gatunków w zadziwiająco różne „narzędzia”:

- **Na lądzie (bieganie, skakanie, obrona):** **wilk** ma długie, wytrzymałe nogi z pazurami przystosowane do wielokilometrowego biegu za zdobyczą; **sarna** porusza się lekko i sprężyście na smukłych nogach zakończonych **racicami** (a **koń** pędzi na nogach zakończonych pojedynczym twardym **kopytem**); **zając** odpycha się potężnymi tylnymi kończynami, wykonując wielometrowe susy; a **jeż** biega na krótkich łapkach, chroniąc grzbiet pancerzem z ostrych kolców.
- **Pod ziemią (kopanie tuneli):** **kret** ma walcowate, opływowe ciało bez wystających małżowin usznych, bardzo drobne oczy ukryte w gęstym, aksamitnym futrze (układającym się w każdą stronę – dzięki temu nie przeszkadza przy cofaniu w wąskim korytarzu!) oraz **kończyny przednie krótkie, szerokie i wywinięte na zewnątrz jak prawdziwe łopaty** z potężnymi pazurami!
- **W powietrzu (aktywny lot):** **nietoperze** (np. gacek brunatny, nocek duży) to **jedyne ssaki na Ziemi potrafiące aktywnie latać!** (Latające wiewiórki – polatuchy – potrafią tylko szybować w dół między drzewami). Skrzydło nietoperza nie ma piór jak u [ptaków](/lekcja/pp2025-sp-6-biologia/ptaki-mistrzowie-przestworzy) – tworzy je cienka, elastyczna **błona lotna** rozpięta między niezwykle wydłużonymi palcami przednich kończyn, bokami tułowia i tylnymi nogami. Ponieważ polskie nietoperze polują po zmroku na owady, posługują się **echolokacją**: wydają niesłyszalne dla ludzkiego ucha ultradźwięki i nasłuchują ich echa – dzięki temu bezbłędnie oceniają odległość, kierunek i ruch gałęzi oraz lecących owadów nawet w zupełnych ciemnościach!
- **W wodzie (pływanie i nurkowanie):**
  - **Bóbr** (ssak ziemnowodny) ma bardzo gęste, nieprzemakalne futro, palce tylnych nóg spięte błoną pławną oraz szeroki, płaski ogon (kielnię) działający jak ster.
  - **Foka** ma opływowe ciało, kończyny przekształcone w płetwy i grubą warstwę tłuszczu pod skórą.
  - **Delfin** i **płetwal błękitny** (walenie) spędzają całe życie w wodzie: ich przednie kończyny zamieniły się w płetwy piersiowe, tylne całkowicie zanikły, a potężny napęd daje pozioma płetwa ogonowa (porusza się góra–dół, odwrotnie niż pionowy ogon [ryb kostnoszkieletowych](/lekcja/pp2025-sp-6-biologia/ryby-kostnoszkieletowe)!). Choć z wyglądu przypominają ryby (a płetwal należy do oceanicznych gigantów), **nadal oddychają płucami** i muszą regularnie wynurzać się po świeże powietrze!

| środowisko życia | przykłady ssaków | przystosowania kończyn i kształtu ciała | inne ważne cechy ułatwiające życie |
|---|---|---|---|
| **ląd** (lasy, łąki, pola, góry) | wilk, sarna, zając, jeż | nogi dostosowane do biegu, skoków lub wspinaczki; stopy zakończone pazurami, kopytami lub racicami | gęsta sierść chroniąca przed zimnem (u jeża przekształcona na grzbiecie w kolce); wyostrzone zmysły węchu i słuchu |
| **podziemia** (gleba łąk i ogrodów) | kret | walcowate ciało; **kończyny przednie szerokie i płaskie jak łopaty** z mocnymi pazurami do rozgarniania ziemi | krótkie, aksamitne futro bez jednego kierunku ułożenia; brak wystających małżowin usznych; wrażliwy dotyk i węch |
| **powietrze** (nocne łowy nad lasami i wodami) | nietoperze (np. gacek brunatny, borowiec wielki) | przednie kończyny przekształcone w skrzydła z cienką **błoną lotną** rozpiętą między wydłużonymi palcami | **echolokacja** (orientacja za pomocą odbitych ultradźwięków) oraz duże, wrażliwe uszy |
| **woda** (rzeki, morza, oceany) | bóbr, foka, delfin, płetwal błękitny | opływowe ciało; błona pławna u bobra albo kończyny przekształcone w **płetwy** u fok i waleni | gruba **podskórna warstwa tłuszczu** chroniąca przed wyziębieniem; nozdrza u waleni przesunięte na czubek głowy do szybkiego oddechu przy wynurzeniu |

## Znak rozpoznawczy ssaka – cechy wspólne gromady

Mimo tak wielkiej różnorodności kształtów wszystkie ssaki łączą wyraźne cechy budowy, które wyróżniają je spośród pozostałych gromad kręgowców.

### 1. Skóra pokryta włosami i jej wytwory

```scene
model: biologia/ssak-cechy-i-konczyny
title: 'Przekrój skóry ssaka'
caption: 'Schematyczny przekrój skóry: nad nią włosy, pod nią warstwa tłuszczu. Wybierz element przyciskiem albo kliknij go na rysunku. Gruczoły nie są w skali – gruczoł mlekowy jest w rzeczywistości dużo większy od pozostałych i u samca nie wytwarza mleka.'
height: 500
start: steps
markers: false
params: { widok: skora }
controls:
  - id: pokaz
    label: Element skóry
    type: choice
    value: wlos
    options:
      - { value: wlos, label: włosy }
      - { value: gruczol-lojowy, label: gruczoł łojowy }
      - { value: gruczol-potowy, label: gruczoł potowy }
      - { value: gruczol-zapachowy, label: gruczoł zapachowy }
      - { value: gruczol-mlekowy, label: gruczoł mlekowy }
      - { value: tluszcz, label: tłuszcz }
steps:
  - title: 'Włosy'
    text: 'Każdy **włos** wyrasta z mieszka w głębi skóry. Między gęstymi włosami futra zostaje warstwa ogrzanego, nieruchomego powietrza. Powietrze słabo przewodzi ciepło, więc ciało wolniej się wychładza.'
    state: { pokaz: wlos }
  - title: 'Gruczoł łojowy'
    text: 'Przy włosie leży **gruczoł łojowy**. Wydziela tłusty łój do mieszka włosa. Łój pokrywa włos i skórę, dzięki czemu futro jest elastyczne i wolniej nasiąka wodą.'
    state: { pokaz: gruczol-lojowy }
  - title: 'Gruczoł potowy'
    text: '**Gruczoł potowy** to długa, zwinięta rurka. Wodnisty pot płynie nią na powierzchnię skóry i tam paruje. Do parowania potrzebne jest ciepło, które woda zabiera ze skóry – ciało się ochładza.'
    state: { pokaz: gruczol-potowy }
  - title: 'Gruczoł zapachowy'
    text: '**Gruczoł zapachowy** wydziela substancje o silnym zapachu. Zwierzę oznacza nimi swoje terytorium, a członkowie stada rozpoznają się po zapachu. Skunks i tchórz odstraszają nimi drapieżniki.'
    state: { pokaz: gruczol-zapachowy }
  - title: 'Gruczoł mlekowy'
    text: '**Gruczoł mlekowy** wytwarza mleko. Przewody prowadzą je do brodawki, z której ssie młode. Takich gruczołów nie ma żadna inna gromada kręgowców – od nich pochodzi nazwa „ssaki”.'
    state: { pokaz: gruczol-mlekowy }
  - title: 'Warstwa tłuszczu'
    text: 'Pod skórą leży **warstwa tłuszczu**. Tłuszcz też słabo przewodzi ciepło. Delfiny i wieloryby mają prawie nagą skórę, a przed zimnem wody chroni je właśnie gruba warstwa tłuszczu.'
    state: { pokaz: tluszcz }
  - title: 'Twoja kolej'
    text: 'Klikaj elementy przekroju. Wskaż dwa, które chronią przed zimnem, jeden, który chłodzi ciało, i jeden, który występuje tylko u ssaków.'
    state: { pokaz: wlos }
parts:
  - id: wlos
    name: Włos
    text: 'Wytwór naskórka. Gęste włosy tworzą futro, które zatrzymuje przy skórze warstwę ciepłego powietrza.'
  - id: gruczol-lojowy
    name: Gruczoł łojowy
    text: 'Wydziela łój, który natłuszcza włosy i skórę.'
  - id: gruczol-potowy
    name: Gruczoł potowy
    text: 'Wydziela pot. Parujący pot chłodzi ciało.'
  - id: gruczol-zapachowy
    name: Gruczoł zapachowy
    text: 'Wydziela substancje zapachowe: znaki terytorium, sygnały dla stada, u niektórych gatunków – obronę.'
  - id: gruczol-mlekowy
    name: Gruczoł mlekowy
    text: 'Wytwarza mleko, którym samica karmi młode. Występuje tylko u ssaków.'
  - id: tluszcz
    name: Warstwa tłuszczu
    text: 'Leży pod skórą. Chroni przed utratą ciepła i jest zapasem energii.'
```

Większość ssaków ma skórę okrytą **włosami** tworzącymi **futro (sierść)**. Podobnie jak pióra ptaków, gęste włosy zatrzymują tuż przy skórze warstwę ogrzanego powietrza, które bardzo słabo przewodzi ciepło. To bezcenna izolacja dla **stałocieplnego** ciała! Jak pamiętasz z [lekcji o kręgowcach zmienno- i stałocieplnych](/lekcja/pp2025-sp-6-biologia/kregowce-zmienno-i-stalocieplne), utrzymanie stałej temperatury (zwykle ok. 36–39 °C) kosztuje dużo energii – futro pozwala zaoszczędzić sporo „paliwa”! U waleni (delfinów i wielorybów) włosy występują tylko szczątkowo (np. u młodych przy pysku), ponieważ w wodzie gładka skóra stawia mniejszy opór (a przy głębokim nurkowaniu ciśnienie wody wyciskałoby powietrze spomiędzy włosów), więc rolę cieplnej kołdry przejęła gruba warstwa tłuszczu podskórnego.

Niektóre włosy pełnią funkcje specjalne: długie, sztywne **wibrysy** (wąsy czuciowe na pysku kotów, myszy czy fok) są połączone z czułymi zakończeniami nerwowymi i pozwalają wyczuwać przeszkody w całkowitych ciemnościach albo drgania wody po przepływającej rybie! Z tej samej warstwy zrogowaciałego naskórka co włosy powstają także inne charakterystyczne wytwory skóry ssaków: **pazury** (wilk, kret), **paznokcie** (człowiek, małpy), **kopyta i racice** (koń, sarna), **rogi** (krowa, żubr) oraz ostre **kolce** (jeż).

### 2. Skóra bogata w gruczoły

W przeciwieństwie do suchej skóry [gadów](/lekcja/pp2025-sp-6-biologia/gady-podboj-ladu) oraz cienkiej skóry [ptaków](/lekcja/pp2025-sp-6-biologia/ptaki-mistrzowie-przestworzy) (u których występuje tylko jeden gruczoł – kuprowy), skóra ssaków zawiera aż **cztery ważne typy gruczołów**:

- **gruczoły potowe** – wydzielają wodnisty pot; kiedy pot paruje z powierzchni skóry, odbiera z organizmu nadmiar ciepła i skutecznie go chłodzi (dlatego podczas biegu albo w upalny dzień na skórze pojawiają się krople potu!),
- **gruczoły łojowe** – wytwarzają tłusty łój, który natłuszcza skórę i włosy, nadając im elastyczność i chroniąc futro przed szybkim zamoknięciem,
- **gruczoły zapachowe** – wydzielają substancje służące do oznaczania terytorium, rozpoznawania osobników ze stada, a u niektórych ssaków (np. skunksa czy tchórza) także do odstraszania drapieżników,
- **gruczoły mlekowe** – unikalny znak rozpoznawczy ssaków! Produkują odżywcze **mleko**, którym samice karmią potomstwo.

### 3. Zróżnicowane uzębienie – komplet narzędzi w pysku

U ryb i gadów zęby mają zazwyczaj jednakowy, stożkowaty kształt i służą niemal wyłącznie do przytrzymania zdobyczy (zwierzę połyka ją w całości). U ssaków zęby podzieliły się na wyspecjalizowane rodzaje (wyjątkiem są m.in. wieloryby fiszbinowe, jak płetwal błękitny, które zamiast zębów mają rogowe płyty do odcedzania pokarmu z wody):

- **siekacze** (z przodu szczęk) – ostre i płaskie jak dłutka, służą do odgryzania kęsów,
- **kły** (tuż za siekaczami) – długie i spiczaste, służą do chwytania, przytrzymywania ofiary i rozrywania pokarmu,
- **przedtrzonowce i trzonowce** (w głębi pyska) – szerokie, z guzkami lub listewkami, rozcierają, żują i miażdżą pokarm.

Dlaczego żucie jest dla ssaków takie ważne? Dokładnie rozdrobniony pokarm ma znacznie większą powierzchnię, do której od razu docierają soki trawienne – dlatego szybciej ulega trawieniu w żołądku i jelitach, a stałocieplny ssak potrzebuje sprawnego dopływu energii!

Porównaj uzębienie dwóch znanych polskich ssaków: **wilka** i **sarny**. Drapieżny **wilk** ma potężne, ostre **kły** do chwytania zdobyczy oraz zaostrzone zęby boczne działające jak nożyce do cięcia mięsa. Roślinożerna **sarna** w ogóle nie potrzebuje kłów ani górnych siekaczy – skubie trawę i pędy dolnymi siekaczami przyciśniętymi do twardego podniebienia, a następnie godzinami rozciera twarde rośliny szerokimi, płaskimi **przedtrzonowcami i trzonowcami**, które działają dokładnie jak kamienie młyńskie!

### 4. Małżowina uszna, płuca pęcherzykowe, przepona i rozwinięty mózg

- **Małżowina uszna:** u ssaków wokół otworu słuchowego wyrosła chrzęstna, pokryta skórą **małżowina uszna** (nie mają jej ryby, płazy, gady ani ptaki!; u nielicznych ssaków podziemnych i wodnych, jak kret czy delfin, zanikła, by nie przeszkadzać w kopaniu lub pływaniu). Działa jak lejek zbierający fale dźwiękowe i kierujący je w głąb ucha, co znacznie wyostrza słuch. Wiele ssaków (jak zając, koń czy pies) potrafi dodatkowo obracać uszami w stronę podejrzanego szelestu!
- **Płuca pęcherzykowe i przepona:** płuca ssaków przypominają niezwykle delikatną gąbkę złożoną z milionów mikroskopijnych **pęcherzyków płucnych** oplecionych gęstą siecią naczyń krwionośnych. Dzięki takiemu podziałowi łączna powierzchnia wymiany gazowej jest gigantyczna (u dorosłego człowieka po rozłożeniu miałaby powierzchnię porównywalną z połową kortu tenisowego!). Wciąganie i wypychanie powietrza napędza silny mięsień oddzielający klatkę piersiową od jamy brzusznej – **przepona** (narząd obecny wyłącznie u ssaków!). Gdy przepona się kurczy i opada w dół, powiększa objętość klatki piersiowej – ciśnienie w płucach spada poniżej ciśnienia na zewnątrz i świeże powietrze napływa do środka.
- **Silnie rozwinięty mózg:** duża, pofałdowana kora mózgowa daje ssakom świetną pamięć, zdolność szybkiego uczenia się przez zabawę i doświadczenie oraz budowanie złożonych więzi społecznych (watahy wilków, stada delfinów i słoni, kolonie bobrów).

```callout
kind: definicja
title: 'Cechy wspólne ssaków'
text: '**Ssaki** to kręgowce **stałocieplne** o skórze pokrytej zwykle **włosami (futrem)** i bogatej w gruczoły (potowe, łojowe, zapachowe oraz **gruczoły mlekowe**). Większość ma **zróżnicowane uzębienie** i **małżowiny uszne**, wszystkie oddychają bardzo wydajnymi **płucami pęcherzykowymi** wspomaganymi pracą **przepony**, mają silnie rozwinięty mózg oraz karmią młode mlekiem.'
```

## Rozmnażanie i rozwój ssaków łożyskowych

U ssaków zachodzi **zapłodnienie wewnętrzne**, a niemal wszystkie gatunki są **żyworodne**. Zamiast składać jaja w środowisku zewnętrznym, gdzie zagrażają im chłód i drapieżniki, samica ssaka łożyskowego chroni rozwijający się zarodek wewnątrz własnego ciała – w mięśniowym narządzie zwanym **macicą**. Zobacz krok po kroku, jak ten niezwykły system działa!

Łożysko łączy rozwijający się płód z matką. Tak wygląda w ogromnym powiększeniu miejsce, w którym krew matki spotyka się z krwią płodu.

```scene
model: biologia/ciaza-i-lozysko
title: 'Co przenika przez łożysko?'
caption: 'Schemat bardzo małego fragmentu łożyska, bez zachowania skali: naczynie z krwią matki u góry, naczynie z krwią płodu u dołu. Kropki i sześciokąty to cząsteczki, nie ich prawdziwe rozmiary. Przełączniki pod schematem włączają kolejne substancje.'
height: 480
start: steps
params: { widok: lozysko, tlen: false, glukoza: false, igg: false, etanol: false, nikotyna: false, bakterie: false }
controls:
  - { id: tlen, label: 'Tlen i dwutlenek węgla', type: toggle, value: false }
  - { id: glukoza, label: 'Składniki odżywcze (glukoza)', type: toggle, value: false }
steps:
  - title: 'Dwie krwie obok siebie'
    text: 'Górne naczynie niesie **krew matki**, dolne – **krew płodu**, która pępowiną płynie do płodu i z powrotem. Krwinki płyną każde swoim naczyniem.'
    state: { tlen: false, glukoza: false }
  - title: 'Cienka bariera'
    text: 'Oba naczynia oddziela cienka **bariera**. Krew matki i krew płodu **nie mieszają się**. To ważne, bo mogą mieć różne grupy krwi, a wysokie ciśnienie krwi matki uszkodziłoby delikatne naczynia płodu.'
    state: { tlen: false, glukoza: false }
    focus: bariera
  - title: 'Tlen i dwutlenek węgla'
    text: 'Płód w macicy nie oddycha płucami. **Tlen** przenika przez barierę z krwi matki do krwi płodu, a **dwutlenek węgla** płodu – w drugą stronę.'
    state: { tlen: true, glukoza: false }
  - title: 'Składniki odżywcze'
    text: 'Tą samą drogą płód dostaje **składniki odżywcze**, na przykład cukier glukozę. Z nich buduje ciało i czerpie energię.'
    state: { tlen: false, glukoza: true }
  - title: 'Twoja kolej'
    text: 'Włącz oba przełączniki. Powiedz, co płynie od matki do płodu, co od płodu do matki i co zostaje w swoim naczyniu.'
    state: { tlen: false, glukoza: false }
parts:
  - id: krew-matki
    name: Krew matki
    text: 'Przynosi do łożyska tlen i składniki odżywcze. Krwinki matki zostają w jej naczyniach.'
  - id: bariera
    name: Bariera
    text: 'Cienka warstwa między krwią matki a krwią płodu. Przenikają przez nią potrzebne substancje, ale krew się nie miesza.'
  - id: krew-plodu
    name: Krew płodu
    text: 'Płynie naczyniami pępowiny do płodu i z powrotem. Zabiera tlen i pokarm, oddaje dwutlenek węgla.'
  - id: substancje
    name: Co przechodzi przez barierę
    text: 'Lista włączonych substancji i krwinek. Krwinki zostają w swoim naczyniu.'
```

```steps
title: 'Od zarodka do samodzielności – rozwój ssaka łożyskowego'
steps:
  - icon: 🛡️
    title: 'Bezpieczny rozwój w macicy (ciąża)'
    text: 'Po zapłodnieniu wewnętrznym zarodek zagnieżdża się w ściance **macicy**. Wewnątrz ciała matki ma idealną, stałą temperaturę i skuteczną osłonę przed drapieżnikami – przez cały czas trwania ciąży.'
  - icon: 🔗
    title: 'Łożysko i pępowina – bezpieczny most wymiany'
    text: 'W macicy powstaje **łożysko**, połączone z rozwijającym się płodem elastyczną **pępowiną**. Ważne **„dlaczego?”**: **krew matki i krew płodu NIE mieszają się ze sobą**, ponieważ mogą różnić się np. grupą krwi (zmieszanie wywołałoby groźną reakcję obronną), a ciśnienie krwi matki mogłoby uszkodzić delikatne naczynia płodu! Dlatego oba krwiobiegi płyną w sąsiadujących naczyniach oddzielonych cieniutką barierą. Przez tę barierę z krwi matki przenikają do płodu **tlen i składniki odżywcze**, a z krwi płodu do krwi matki wracają **dwutlenek węgla i zbędne produkty przemiany materii**.'
  - icon: 🍼
    title: 'Poród i karmienie mlekiem'
    text: 'Po porodzie młode ssie **mleko** z **gruczołów mlekowych** matki. Mleko to idealnie dobrany posiłek na start życia: dostarcza białek (do wzrostu), tłuszczów i cukrów (energii), wody, witamin, soli mineralnych oraz **przeciwciał**, które chronią noworodka przed chorobami!'
  - icon: 🐺
    title: 'Długa szkoła życia pod opieką rodziców'
    text: 'Opieka ssaków nad potomstwem nie kończy się na karmieniu! Młode lisy, wilki, wydry czy niedźwiedzie przez miesiące (a słonie i ludzie przez lata) obserwują rodziców i ćwiczą przez zabawę, ucząc się polowania, szukania pokarmu i unikania wrogów.'
done: 'Rozumiesz już, na czym polega żyworodność z łożyskiem i dlaczego daje młodym tak duże szanse przeżycia!'
```

```callout
kind: ciekawostka
title: 'Czy wszystkie ssaki na świecie mają łożysko?'
text: 'Prawie wszystkie – ale w dalekiej Australii i na Nowej Gwinei (a część torbaczy także w Amerykach!) żyją dwie niezwykłe grupy wyjątków! **Stekowce** (dziobak i kolczatka) składają jaja w skórzastej osłonce, ale po wykluciu młode zlizują mleko sączące się po futrze matki. Z kolei **torbacze** (np. kangur, koala) rodzą maleńkie, zaledwie kilkucentymetrowe młode, które samo wpełza do torby lęgowej na brzuchu matki i tam kończy rozwój, ssąc mleko. **Wszystkie dziko żyjące ssaki w Polsce – oraz sam człowiek! – to ssaki łożyskowe.**'
```

## Znaczenie ssaków w przyrodzie i dla człowieka

Ssaki odgrywają ogromną rolę w utrzymywaniu równowagi w przyrodzie, a jednocześnie są najbliższymi zwierzętami w codziennym życiu człowieka.

### Rola w przyrodzie

- **Regulacja liczebności zwierząt:** drapieżniki takie jak **wilki, lisy, rysie i łasice** polują na gryzonie (myszy, nornice) oraz na chore lub osłabione roślinożerce. Dzięki temu zapobiegają nadmiernemu rozmnażaniu się jednych gatunków i ograniczają szerzenie się chorób w stadach.
- **Naturalni inżynierowie wody:** **bobry** budują tamy na strumieniach, tworząc rozlewiska i mokradła. Zatrzymują w ten sposób wodę w czasie suszy, oczyszczają ją i stwarzają bezcenne siedliska dla ryb, płazów oraz ptaków wodnych!
- **Nocna ochrona przed owadami:** jeden niewielki **nietoperz** potrafi w ciągu jednej letniej nocy zjeść nawet **ponad tysiąc komarów** i drobnych ciem!
- **Rozsiewanie nasion:** **wiewiórki** i niektóre inne gryzonie (np. myszy leśne) zakopują lub chowają na zimę zapasy orzechów i żołędzi – z tych, o których zapomną, wyrastają młode drzewa i krzewy.

### Znaczenie dla człowieka

- **Hodowla i rolnictwo:** udomowione ssaki hodowlane (bydło, świnie, owce, kozy, konie) dostarczają mleka i nabiału, mięsa, naturalnej wełny oraz skóry.
- **Towarzystwo i niezwykła praca:** psy i koty to nasi bliscy towarzysze; wyszkolone **psy przewodniki** pomagają osobom niewidomym bezpiecznie poruszać się po mieście, **psy ratownicze** odnajdują zaginionych pod lawinami i gruzami, a konie wspierają rehabilitację dzieci i dorosłych (hipoterapia).
- **Nauka i medycyna:** badania nad fizjologią ssaków pomogły opracować szczepionki, antybiotyki i nowoczesne metody leczenia wielu ludzkich chorób.
- **Szkody i zagrożenia zdrowotne:** niektóre gatunki potrafią wyrządzać szkody w uprawach i magazynach (np. **dziki** ryjące pola ziemniaków, **nornice** i **myszy** zjadające ziarno i obgryzające korę młodych drzewek). Dzikie ssaki (np. lisy, nietoperze, kuny) mogą też przenosić groźne choroby, w tym śmiertelną **wściekliznę** – dlatego nigdy nie wolno dotykać ani głaskać dzikich zwierząt, zwłaszcza gdy nie uciekają przed człowiekiem!

## Trening wiedzy o ssakach

```match
title: 'Połącz element budowy ssaka z jego głównym zadaniem'
pairs:
  - { left: 'gruczoły potowe', right: 'chłodzą ciało dzięki parowaniu potu z powierzchni skóry' }
  - { left: 'wibrysy', right: 'sztywne włosy czuciowe pomagające wyczuć przeszkody w ciemności lub ruch wody' }
  - { left: 'przepona', right: 'mięsień napędzający nabieranie i wydychanie powietrza przez płuca pęcherzykowe' }
  - { left: 'łożysko', right: 'narząd w macicy umożliwiający wymianę tlenu, pokarmu i dwutlenku węgla między matką a płodem' }
  - { left: 'małżowina uszna', right: 'zbiera fale dźwiękowe jak lejek i kieruje je w głąb ucha' }
  - { left: 'kły', right: 'spiczaste zęby służące drapieżnikom do chwytania i rozrywania zdobyczy' }
```

```flashcards
title: 'Fiszki – zapamiętaj pojęcia o ssakach łożyskowych'
cards:
  - { front: 'Łożysko', back: 'Narząd powstający w macicy ssaków łożyskowych, przez który (bez mieszania się krwi!) przenikają tlen i składniki odżywcze z krwi matki do płodu, a w drugą stronę dwutlenek węgla.' }
  - { front: 'Przepona', back: 'Silny mięsień oddzielający klatkę piersiową od jamy brzusznej (obecny tylko u ssaków), który napędza pracę płuc podczas wdechu i wydechu.' }
  - { front: 'Wibrysy', back: 'Długie, sztywne włosy czuciowe (np. wąsy u kota, myszy czy foki) odbierające dotyk i drgania otoczenia.' }
  - { front: 'Echolokacja', back: 'Sposób orientacji nietoperzy (i delfinów) polegający na wysyłaniu ultradźwięków i odbieraniu ich echa odbitego od przeszkód oraz zdobyczy.' }
  - { front: 'Gruczoły mlekowe', back: 'Charakterystyczne wyłącznie dla ssaków gruczoły skóry wytwarzające pożywne mleko z przeciwciałami dla młodych.' }
  - { front: 'Ssaki łożyskowe', back: 'Najliczniejsza grupa żyworodnych ssaków, u których zarodek rozwija się długo w macicy odżywiany przez łożysko – należą tu wszystkie dzikie ssaki Polski i człowiek.' }
```

```reveal
title: 'Zagadka ze szkolnej pracowni – porównaj dwie czaszki!'
prompt: 'Na zajęciach biologii Kuba obejrzał dwie czaszki ssaków. Czaszka A ma długie, bardzo ostre kły i tnące zęby boczne. Czaszka B w ogóle nie ma kłów ani górnych siekaczy, ale ma długi rząd szerokich, płaskich zębów trzonowych z twardymi listewkami. Rozpoznaj, która czaszka należała do drapieżnika, a która do roślinożercy, podaj po jednym polskim przykładzie oraz wyjaśnij, dlaczego kształt zębów pomaga tym ssakom jako zwierzętom stałocieplnym.'
hint: 'Zastanów się, czy do rozcierania twardej trawy potrzebne są ostre kły, czy szerokie „kamienie młyńskie”, oraz co daje dokładne rozdrobnienie pokarmu.'
answer: '**Czaszka A** należała do **drapieżnika** (np. wilka lub lisa) – ostre kły chwytają zdobycz, a tnące zęby boczne dzielą mięso na kęsy. **Czaszka B** należała do **roślinożercy** (np. sarny lub jelenia) – szerokie, płaskie trzonowce jak żarna rozcierają twarde liście i pędy. Ponieważ ssaki są **stałocieplne**, potrzebują szybkiego dopływu energii: dokładnie rozdrobniony w jamie ustnej pokarm znacznie szybciej ulega trawieniu i dostarcza komórkom paliwa!'
```

## Sprawdź się

```quiz
title: 'Sprawdź swoją wiedzę o ssakach łożyskowych'
questions:
  - question: 'Która cecha występuje u **wszystkich** gatunków ssaków bez wyjątku – zarówno u nietoperza, kreta, delfina, jak i człowieka?'
    options:
      - text: 'Posiadanie czterech kończyn krocznych zakończonych kopytami.'
        feedback: 'Kopyta ma tylko część ssaków (np. koń, sarna), a u delfinów tylne kończyny zanikły, zaś przednie są płetwami.'
      - text: 'Zdolność do oddychania zarówno płucami, jak i wilgotną skórą.'
        feedback: 'Przez skórę oddychają płazy – ssaki oddychają wyłącznie płucami pęcherzykowymi.'
      - text: 'Obecność gruczołów mlekowych i karmienie młodych mlekiem.'
        correct: true
      - text: 'Pokrycie całego ciała grubym, gęstym futrem przez całe życie.'
        feedback: 'U waleni (delfinów, wielorybów) włosy uległy niemal całkowitej redukcji – ciepło zatrzymuje gruba warstwa tłuszczu.'
    explanation: 'Karmienie młodych mlekiem wytwarzanym przez gruczoły mlekowe to cecha wspólna wszystkich ssaków (stąd sama nazwa gromady!).'
  - question: 'Jaką rolę pełni **łożysko** podczas rozwoju zarodka u ssaków łożyskowych?'
    options:
      - text: 'Przez jego cienką barierę przenikają tlen i składniki odżywcze z krwi matki do krwi płodu, a w drugą stronę dwutlenek węgla – bez mieszania się krwi.'
        correct: true
      - text: 'Łączy naczynia krwionośne matki i płodu w jeden wspólny krwiobieg, w którym ich krew całkowicie się miesza.'
        feedback: 'Krew matki i krew płodu NIE mieszają się ze sobą – oddziela je cienka bariera, przez którą przenikają tylko wybrane substancje!'
      - text: 'Tworzy twardą wapienną skorupkę wokół rozwijającego się zarodka.'
        feedback: 'Twardą wapienną skorupkę mają jaja ptaków, nie zarodki ssaków łożyskowych.'
      - text: 'Wytwarza mleko potrzebne młodemu tuż po narodzinach.'
        feedback: 'Mleko wytwarzają gruczoły mlekowe w skórze matki, a nie łożysko.'
    explanation: 'Łożysko i pępowina działają jak bezpieczny most wymiany: dostarczają płodowi tlen i pokarm oraz usuwają dwutlenek węgla, jednocześnie nie dopuszczając do mieszania krwi matki i płodu.'
  - question: 'Dlaczego nietoperz potrafi aktywnie latać i sprawnie polować na owady w zupełnych ciemnościach?'
    options:
      - text: 'Ma przednie kończyny pokryte lotkami i kości pneumatyczne.'
        feedback: 'Lotki i kości pneumatyczne to przystosowania ptaków, a nie ssaków.'
      - text: 'Jego skóra jest naga i wilgotna, co ułatwia szybowanie w nocnym powietrzu.'
        feedback: 'Nietoperz jest ssakiem – jego ciało pokrywa futro.'
      - text: 'Potrafi jedynie zeskakiwać z wysokich drzew i szybować na fałdach skóry.'
        feedback: 'Szybują wiewiórki polatuchy – nietoperze to jedyne ssaki zdolne do prawdziwego, aktywnego lotu!'
      - text: 'Ma cienką błonę lotną rozpiętą między wydłużonymi palcami i orientuje się w przestrzeni dzięki echolokacji.'
        correct: true
    explanation: 'Skrzydła nietoperza tworzy błona lotna rozpięta na wydłużonych palcach dłoni, a wysyłanie i odbieranie echa ultradźwięków (echolokacja) pozwala mu bezbłędnie namierzać owady w ciemności.'
  - question: 'Który narząd występuje **wyłącznie u ssaków** i działa jak tłok napędzający wdech oraz wydech w płucach pęcherzykowych?'
    options:
      - text: 'Worki powietrzne.'
        feedback: 'Worki powietrzne są charakterystyczne dla ptaków.'
      - text: 'Przepona.'
        correct: true
      - text: 'Pęcherz pławny.'
        feedback: 'Pęcherz pławny występuje u ryb kostnoszkieletowych i reguluje głębokość zanurzenia.'
      - text: 'Gruczoł kuprowy.'
        feedback: 'Gruczoł kuprowy występuje u ptaków i natłuszcza pióra.'
    explanation: 'Przepona to silny mięsień oddzielający klatkę piersiową od jamy brzusznej. Jej skurcze i rozkurcze sprawnie wentylują płuca pęcherzykowe ssaków.'
  - question: 'Jaką ważną korzyść przynoszą przyrodzie **bobry** żyjące w dolinach rzek i strumieni?'
    options:
      - text: 'Zjadają tysiące komarów w trakcie nocnych lotów nad wodą.'
        feedback: 'To niezwykła rola nietoperzy, nie bobrów!'
      - text: 'Polują na chore wilki i rysie, ograniczając ich liczebność.'
        feedback: 'Bobry są roślinożercami – żywią się korą, gałązkami i roślinami wodnymi.'
      - text: 'Budują tamy tworzące rozlewiska i mokradła, które zatrzymują wodę w krajobrazie i dają siedlisko wielu gatunkom.'
        correct: true
      - text: 'Zapylają kwiaty nadbrzeżnych drzew podczas zbierania nektaru.'
        feedback: 'Kwiaty zapylają głównie owady, a w ciepłych strefach także niektóre ptaki (kolibry) i nietoperze żywiące się nektarem.'
    explanation: 'Bobrowe tamy spowalniają odpływ wody, chronią okolicę przed skutkami suszy i tworzą cenne mokradła pełne życia dla ryb, płazów i ptaków wodnych.'
```

## Podsumowanie

- **Ssaki** opanowały wszystkie środowiska Ziemi dzięki ogromnej różnorodności kończyn i budowy ciała – od lądowych biegaczy (wilk, sarna, zając) i podziemnego kopacza (kret z łopatowatymi łapami), przez jedyne aktywnie latające ssaki (nietoperze z błoną lotną i echolokacją), po mieszkańców wód (bóbr, foka, delfin, płetwal błękitny oddychające płucami).
- Cechy wspólne ssaków to: **stałocieplność**, skóra z **włosami** (lub grubym tłuszczem podskórnym u waleni) i **gruczołami** (potowymi, łojowymi, zapachowymi i **mlekowymi**), zwykle **zróżnicowane uzębienie** (siekacze, kły, przedtrzonowce i trzonowce) i **małżowiny uszne**, **płuca pęcherzykowe z przeponą** oraz silnie rozwinięty mózg.
- **Ssaki łożyskowe** są **żyworodne** – zarodek rozwija się bezpiecznie w macicy matki, otrzymując tlen i składniki odżywcze przez **łożysko i pępowinę** (bez mieszania krwi matki i płodu), a po porodzie jest karmiony bogatym w przeciwciała **mlekiem** i długo uczy się życia pod opieką rodziców.
- W przyrodzie ssaki regulują liczebność innych zwierząt (drapieżniki, nietoperze), zatrzymują wodę w krajobrazie (bobry) i rozsiewają nasiona (wiewiórki), a dla człowieka są cennymi zwierzętami hodowlanymi, towarzyszącymi i pracującymi (choć część może powodować szkody w uprawach lub przenosić wściekliznę).
