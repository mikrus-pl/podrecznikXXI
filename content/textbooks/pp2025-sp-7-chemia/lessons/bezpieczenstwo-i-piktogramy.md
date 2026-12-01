---
title: "Bezpieczeństwo w pracowni, piktogramy i karty charakterystyki"
requirements: ["I.2"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz najważniejsze zasady bezpieczeństwa w pracowni chemicznej i zastosujesz je w praktyce,'
  - 'rozpoznasz wszystkie 9 piktogramów zagrożeń na odczynnikach i produktach domowych,'
  - 'odczytasz kluczowe informacje z karty charakterystyki i zareagujesz właściwie w razie zagrożenia.'
keywords: [BHP, regulamin pracowni, piktogramy GHS, karta charakterystyki, SDS, zwroty H i P, pierwsza pomoc, rozcieńczanie kwasów]
---

## Kokpit chemika i szafka pod zlewem

Zanim pilot wystartuje samolotem, sprawdza listę kontrolną – nawet jeśli latał już tysiąc razy. Dokładnie tak samo działa **pracownia chemiczna**. Doświadczenia z ogniem, szkłem i odczynnikami są bezpieczne i dają mnóstwo satysfakcji, pod warunkiem że każda osoba w sali przestrzega prostych, sprawdzonych zasad.

Co ciekawe, znajomość tych znaków przydaje się nie tylko w szkole. Zajrzyj kiedyś (ostrożnie, bez otwierania butelek!) do szafki pod zlewem albo w łazience. Płyn do udrażniania rur, wybielacz, odkamieniacz do czajnika, zmywacz do paznokci czy dezodorant w sprayu mają na opakowaniach **te same czerwono-białe znaki ostrzegawcze**, co odczynniki w prawdziwym laboratorium!

## Regulamin pracowni – zasady z sensem

Zasad BHP (bezpieczeństwa i higieny pracy) nie warto wkuwać bez zrozumienia. Kiedy wiesz, **dlaczego** każda reguła istnieje, pamiętasz ją automatycznie.

| Zasada w pracowni | Dlaczego to takie ważne? |
| --- | --- |
| **Noś okulary ochronne i fartuch (oraz rękawiczki, gdy wymaga tego instrukcja).** | Oczy są wyjątkowo wrażliwe – nawet pojedyncza kropla odczynnika może je uszkodzić. Fartuch chroni ubranie i skórę. |
| **Zwiąż długie włosy i zwiń luźne rękawy.** | Rozpuszczone włosy lub luźny sznurek od bluzy mogą wpaść do odczynnika albo zapalić się od palnika. |
| **Nie jedz, nie pij i nie żuj gumy w pracowni.** | Na blacie i na dłoniach mogą znajdować się niewidoczne ślady substancji chemicznych, które łatwo przenieść do ust. |
| **Wykonuj tylko polecone doświadczenia i czytaj etykiety przed użyciem.** | Mieszanie przypadkowych substancji „na próbę” może wywołać niekontrolowany wybuch, rozprysk lub wydzielenie trującego gazu. |
| **Wąchaj substancje wyłącznie ruchem wachlującym dłonią.** | Nigdy nie pochylaj nosa nad wylotem probówki! Delikatne skierowanie oparów ręką w stronę twarzy pozwala poczuć zapach bez podrażnienia dróg oddechowych. |
| **Podczas ogrzewania kieruj wylot probówki w bezpieczną stronę.** | Ciecz w probówce może nagle wykipieć – wylot musi być skierowany z dala od Ciebie i innych osób w sali. |
| **Utrzymuj porządek na stole i zawsze myj ręce po zakończeniu pracy.** | Na pustym, uporządkowanym stanowisku trudniej coś przewrócić, a mycie rąk usuwa ewentualne resztki substancji. |

```callout
kind: zapamietaj
title: Złota rymowanka rozcieńczania kwasów
text: '**„Pamiętaj, chemiku młody – wlewaj zawsze kwas do wody!”** Podczas rozcieńczania stężonego kwasu wydziela się bardzo dużo ciepła. Gdy wlewasz cienkim strumieniem kwas do większej ilości zimnej wody, ciepło bezpiecznie rozchodzi się po całym naczyniu. Wlanie wody do stężonego kwasu powoduje, że lżejsza woda gwałtownie wrze na powierzchni i rozpryskuje żrący kwas na boki!'
```

## 9 piktogramów zagrożeń (system GHS)

Na całym świecie obowiązuje jednolity system znakowania substancji niebezpiecznych – **GHS** (Globalnie Zharmonizowany System). Każdy piktogram to **czarny symbol w białym rombie z czerwoną ramką**. Dzięki temu nawet bez znajomości języka na etykiecie od razu widzisz, na co uważać.

```scene
model: chemia/piktogramy-i-szklo
title: Dziewięć piktogramów GHS
caption: 'Klikaj karty, żeby przeczytać, przed czym ostrzega znak i gdzie go spotkasz. Na końcu sprawdź się w trybie „dopasuj”. Rysunki są własne i schematyczne.'
height: 470
params: { widok: piktogramy }
controls:
  - id: tryb
    label: Tryb
    type: choice
    options: [{ value: poznaj, label: poznaj }, { value: dopasuj, label: dopasuj }]
    value: poznaj
steps:
  - title: Jeden wygląd – dziewięć ostrzeżeń
    text: 'Każdy znak to **biały romb z czerwoną ramką** i czarny symbol. Romb od razu rzuca się w oczy, a obrazek mówi bez słów, na co uważać.'
    state: { tryb: poznaj, wyroznij: '' }
  - title: Ogień i wybuch
    text: '**Płomień** oznacza substancję łatwopalną (np. aceton). **Wybuchająca bomba** – substancję wybuchową (np. fajerwerki).'
    state: { tryb: poznaj, wyroznij: 'latwopalne,wybuchowe' }
  - title: Płomień nad okręgiem to coś innego
    text: 'Okrąg jak litera **O** od tlenu. Substancja utleniająca sama nie musi się palić, ale **podsyca ogień** – inne materiały płoną przy niej gwałtowniej.'
    state: { tryb: poznaj, wyroznij: 'latwopalne,utleniajace' }
  - title: Groźne dla ciała
    text: '**Krople na dłoń i metal** – substancja żrąca. **Czaszka** – ostra toksyczność. **Wykrzyknik** – działanie drażniące. **Sylwetka z gwiazdą** – choroby, które pojawiają się po długim czasie.'
    state: { tryb: poznaj, wyroznij: 'zrace,toksyczne,drazniace,zdrowie' }
  - title: Butla i środowisko
    text: '**Butla** – gaz pod ciśnieniem: ogrzana butla może pęknąć. **Martwa ryba i drzewo** – substancja truje organizmy w wodzie, więc nie wylewa się jej do zlewu.'
    state: { tryb: poznaj, wyroznij: 'gaz,srodowisko' }
  - title: 'Twoja kolej: dopasuj'
    text: 'Scena podaje opis zagrożenia, a Ty stukasz właściwy znak. Karty stoją teraz w innej kolejności i nie mają podpisów.'
    state: { tryb: dopasuj, wyroznij: '' }
parts:
  - id: ghs-wybuchowe
    name: Wybuchająca bomba
    text: 'Substancje **wybuchowe** – mogą wybuchnąć od wstrząsu, tarcia, iskry lub ognia. Np. materiały pirotechniczne, fajerwerki.'
  - id: ghs-latwopalne
    name: Płomień
    text: 'Substancje **łatwopalne** – zapalają się od iskry, płomienia lub gorącej powierzchni. Np. denaturat, aceton (zmywacz do paznokci), benzyna, spraye.'
  - id: ghs-utleniajace
    name: Płomień nad okręgiem
    text: 'Substancje **utleniające** – dostarczają tlenu i gwałtownie wzmacniają pożar. Np. stężony nadtlenek wodoru, wybielacze chlorowe, azotany.'
  - id: ghs-gaz
    name: Butla gazowa
    text: 'Gazy **pod ciśnieniem** – ogrzana butla może się rozerwać, a ulatniający się skroplony gaz może odmrozić skórę. Np. butle z tlenem, gazem turystycznym, azotem.'
  - id: ghs-zrace
    name: Krople na dłoń i metal
    text: 'Substancje **żrące** – powodują poważne oparzenia skóry, trwale uszkadzają oczy i niszczą metale. Np. mocne kwasy, wodorotlenek sodu, żel do udrażniania rur.'
  - id: ghs-toksyczne
    name: Czaszka i skrzyżowane piszczele
    text: '**Ostra toksyczność** – nawet mała ilość połknięta, wdychana albo na skórze może zagrażać życiu. Np. metanol, sole cyjankowe.'
  - id: ghs-drazniace
    name: Wykrzyknik
    text: 'Działanie **drażniące lub szkodliwe** – podrażnia skórę, oczy lub drogi oddechowe, może uczulać. Np. proszki do prania, płyny do mycia szyb, kapsułki do zmywarki.'
  - id: ghs-zdrowie
    name: Sylwetka z gwiazdą na piersi
    text: '**Poważne zagrożenie dla zdrowia** – może powodować długotrwałe choroby narządów, astmę, działać rakotwórczo. Np. rozpuszczalniki organiczne, benzyna, rozcieńczalniki do farb.'
  - id: ghs-srodowisko
    name: Martwa ryba i uschnięte drzewo
    text: 'Zagrożenie dla **środowiska wodnego** – substancja truje organizmy w wodzie, nie wolno jej wylewać do zlewu. Np. wybielacze, środki ochrony roślin, farby.'
```

| Symbol na piktogramie | Nazwa zagrożenia | Co oznacza i gdzie go spotkasz? |
| --- | --- | --- |
| **Wybuchająca bomba** | Substancje wybuchowe | Mogą wybuchnąć pod wpływem wstrząsu, tarcia, iskry lub ognia (np. materiały pirotechniczne, fajerwerki, niektóre odczynniki specjalne). |
| **Płomień** | Substancje łatwopalne | Łatwo zapalają się od iskry, płomienia lub gorącej powierzchni (np. denaturat, aceton, zmywacz do paznokci, benzyna, spraye). |
| **Płomień nad okręgiem** | Substancje utleniające | Same nie muszą się palić, ale dostarczają tlenu i gwałtownie wzmacniają pożar (np. stężony nadtlenek wodoru, wybielacze chlorowe, azotany). |
| **Butla gazowa** | Gazy pod ciśnieniem | Gaz sprężony lub skroplony w butli – po ogrzaniu butla może rozerwać się jak bomba, a ulatniający się skroplony gaz może wywołać odmrożenia (np. butle z tlenem, gazem turystycznym, azotem). |
| **Krople kapiące na dłoń i metal** | Substancje żrące / korodujące | Powodują poważne oparzenia skóry, trwałe uszkodzenie oczu i niszczą metale (np. mocne kwasy, wodorotlenek sodu, żel do udrażniania rur). |
| **Czaszka i skrzyżowane piszczele** | Ostra toksyczność | Nawet mała ilość po połknięciu, wdychaniu lub kontakcie ze skórą może zagrażać życiu (np. metanol, sole cyjankowe, niektóre trucizny przemysłowe). |
| **Wykrzyknik** | Działanie drażniące lub szkodliwe | Podrażniają skórę, oczy lub drogi oddechowe, mogą wywoływać alergię albo zawroty głowy (np. proszki do prania, płyny do mycia szyb, kapsułki do zmywarki). |
| **Sylwetka człowieka z gwiazdą na piersi** | Poważne zagrożenie dla zdrowia | Mogą powodować długofalowe, ciężkie choroby narządów, astmę, uszkodzenia płuc lub działać rakotwórczo (np. rozpuszczalniki organiczne, benzyna, rozcieńczalniki do farb). |
| **Martwa ryba i uschnięte drzewo** | Zagrożenie dla środowiska wodnego | Trują organizmy żyjące w wodzie – nie wolno ich wylewać do zlewu ani wyrzucać do zwykłego kosza! (np. wybielacze, środki ochrony roślin, rozpuszczalniki, farby). |

```callout
kind: ciekawostka
title: Nie myl płomienia z płomieniem nad okręgiem!
text: 'Te dwa piktogramy wyglądają podobnie, ale oznaczają coś innego. **Zwykły płomień** to substancja łatwopalna (np. alkohol, który sam się pali). **Płomień nad okręgiem** (jak litera **O** od tlenu – *Oxygenium*) to utleniacz, który podsyca ogień i sprawia, że inne materiały płoną znacznie gwałtowniej.'
```

## Karta charakterystyki (SDS) – paszport substancji

Na małej butelce odczynnika nie zmieszczą się wszystkie szczegóły. Dlatego każda niebezpieczna substancja i mieszanina ma swój oficjalny dokument zwany **kartą charakterystyki** (ang. *Safety Data Sheet*, w skrócie **SDS**). W pracowni szkolnej nauczyciel ma dostęp do kart charakterystyki wszystkich używanych odczynników.

Co najważniejszego znajdziesz na etykiecie i w karcie charakterystyki?
- **Identyfikacja substancji** – dokładna nazwa, wzór i producent.
- **Piktogramy oraz hasło ostrzegawcze** – jedno z dwóch słów: **`Niebezpieczeństwo`** (poważniejsze zagrożenie) albo **`Uwaga`** (mniejsze zagrożenie).
- **Zwroty H** (ang. *Hazard* – zagrożenie) – opisują, co konkretnie grozi, np. `H314: Powoduje poważne oparzenia skóry oraz uszkodzenia oczu` lub `H225: Wysoce łatwopalna ciecz i pary`.
- **Zwroty P** (ang. *Precaution* – ostrożność) – mówią, jak się chronić i co zrobić w razie wypadku, np. `P280: Stosować rękawice ochronne i ochronę oczu` lub `P210: Przechowywać z dala od źródeł ciepła i ognia`.
- **Pierwsza pomoc, gaszenie pożaru i postępowanie przy rozlaniu** – dokładna instrukcja ratunkowa dla tej konkretnej substancji.

## Gdy coś pójdzie nie tak – reaguj spokojnie i szybko

W laboratorium najważniejszy jest **spokój i szybkie działanie**. Zobacz, jak należy postąpić w czterech najczęstszych sytuacjach awaryjnych.

```steps
title: Procedura reakcji na zagrożenie w pracowni
steps:
  - icon: 📣
    title: 'Krok 0 – zawsze powiadom nauczyciela!'
    text: 'Nawet drobne rozlanie, skaleczenie czy rozbicie probówki natychmiast zgłoś nauczycielowi. Nigdy nie ukrywaj wypadku ze strachu przed uwagą – liczy się bezpieczeństwo.'
  - icon: 🚿
    title: 'Zaprószenie oka lub oblanie skóry odczynnikiem'
    text: 'Natychmiast płucz skórę lub otwarte oko dużym strumieniem chłodnej bieżącej wody przez co najmniej **15 minut** (w pracowni służy do tego myjka do oczu lub kran). Zdejmij polaną odzież.'
  - icon: 🧯
    title: 'Zapalenie się substancji lub ubrania'
    text: 'Odetnij dopływ powietrza: małe płonące naczynie przykryj płytką żaroodporną albo kocem gaśniczym. Płonących cieczy organicznych (np. benzyny, oleju) **nigdy nie gaś wodą** – woda może roznieść ogień! Użyj koca gaśniczego lub odpowiedniej gaśnicy.'
  - icon: 🧹
    title: 'Rozlanie odczynnika lub stłuczenie szkła'
    text: 'Odsuń się na bezpieczną odległość i ostrzeż sąsiadów. Stłuczonego szkła nie zbieraj gołymi rękami – użyj zmiotki, szufelki i pojemnika na stłuczkę. Rozlane odczynniki neutralizuje i usuwa nauczyciel zgodnie z kartą charakterystyki.'
done: Wiem, jak zareagować
```

## Ćwiczenia praktyczne

Utrwal piktogramy za pomocą fiszek – najpierw zgadnij nazwę i znaczenie, potem odwróć kartę.

```flashcards
title: Fiszki – 9 piktogramów GHS
cards:
  - { front: 'Płomień (bez okręgu)', back: 'Substancja łatwopalna – trzymaj z dala od ognia i iskier (np. alkohol, aceton).' }
  - { front: 'Płomień nad okręgiem', back: 'Substancja utleniająca – dostarcza tlenu i gwałtownie podsyca pożar.' }
  - { front: 'Krople na dłoń i metal', back: 'Substancja żrąca / korodująca – parzy skórę, niszczy oczy i metale (np. mocne kwasy, udrażniacz do rur).' }
  - { front: 'Czaszka i skrzyżowane piszczele', back: 'Ostra toksyczność – silna trucizna zagrażająca życiu nawet w małej ilości.' }
  - { front: 'Wykrzyknik', back: 'Działanie drażniące lub szkodliwe – podrażnia oczy, skórę lub drogi oddechowe (częsty na detergentach domowych).' }
  - { front: 'Sylwetka z gwiazdą na piersi', back: 'Poważne zagrożenie dla zdrowia – może wywoływać ciężkie, długotrwałe choroby narządów.' }
  - { front: 'Martwa ryba i uschnięte drzewo', back: 'Zagrożenie dla środowiska wodnego – nie wylewaj do zlewu ani do kanalizacji!' }
  - { front: 'Butla gazowa', back: 'Gaz pod ciśnieniem – ogrzanie grozi wybuchem butli, a rozprężający się gaz odmrożeniem.' }
  - { front: 'Wybuchająca bomba', back: 'Substancja wybuchowa – wrażliwa na uderzenie, tarcie, ciepło lub iskrę.' }
```

Dopasuj sytuację do właściwej zasady lub zwrotu z etykiety.

```match
title: Piktogramy i zasady w akcji
pairs:
  - { left: 'Musisz rozcieńczyć stężony kwas wodą', right: 'Wlewaj kwas powoli do wody, nigdy odwrotnie' }
  - { left: 'Chcesz sprawdzić zapach cieczy w probówce', right: 'Skieruj opary w swoją stronę ruchem wachlującym dłoni' }
  - { left: 'Na butelce widnieje zwrot H314 i znak kropel na dłoń', right: 'Załóż okulary i rękawiczki – substancja jest silnie żrąca' }
  - { left: 'Kropla zasady prysnęła na przedramię', right: 'Zgłoś nauczycielowi i spłukuj miejsce dużym strumieniem wody przez min. 15 minut' }
```

```reveal
title: Zadanie z domu – odczytaj etykietę środka do udrażniania rur
prompt: 'Na butelce granulatu do udrażniania rur (zawierającego wodorotlenek sodu) widnieją: piktogram „krople na dłoń i metal”, hasło **Niebezpieczeństwo**, zwrot **H314** oraz zwroty **P102** („Chronić przed dziećmi”) i **P280** („Stosować rękawice ochronne i ochronę oczu”). Jakie zagrożenie stwarza ten produkt i jakie trzy konkretne kroki bezpieczeństwa trzeba podjąć podczas jego używania?'
hint: 'Zwróć uwagę na rodzaj piktogramu oraz znaczenie hasła ostrzegawczego i zwrotów P.'
answer: |
  Produkt jest **silnie żrący** (hasło „Niebezpieczeństwo” oznacza wysokie ryzyko poważnych oparzeń skóry i uszkodzenia wzroku).

  Trzy konkretne kroki bezpieczeństwa:

  1. Założyć rękawice ochronne i okulary (zwrot P280).
  2. Nie pochylać twarzy nad odpływem i nie mieszać granulatu z innymi środkami czyszczącymi (np. z odkamieniaczem kwasowym).
  3. Po użyciu szczelnie zamknąć butelkę i schować ją w miejscu niedostępnym dla małych dzieci (zwrot P102).
```

## Sprawdź się

```quiz
title: Bezpieczeństwo, piktogramy i karty charakterystyki
questions:
  - question: 'Jak prawidłowo sprawdzić zapach nieznanej, ale dopuszczonej do badania substancji w probówce?'
    options:
      - text: 'Trzymać probówkę w pewnej odległości i delikatnie skierować opary ku sobie ruchem wachlującym dłoni.'
        correct: true
      - text: 'Pochylić nos tuż nad wylotem probówki i wziąć głęboki wdech.'
        feedback: 'Bezpośrednie wdychanie stężonych oparów może dotkliwie podrażnić lub poparzyć drogi oddechowe.'
      - text: 'Najpierw mocno podgrzać probówkę nad palnikiem, a potem powąchać parę.'
        feedback: 'Ogrzewanie zwiększa stężenie oparów i ryzyko oparzenia lub zatrucia.'
      - text: 'Wylać kilka kropel na dłoń i powąchać skórę.'
        feedback: 'Nigdy nie wolno brać odczynników chemicznych gołymi rękami!'
    explanation: 'Ruch wachlujący miesza opary z powietrzem, dzięki czemu bezpiecznie wyczuwasz nawet słaby zapach.'
  - question: 'Dlaczego podczas rozcieńczania stężonego kwasu zawsze wlewamy kwas do wody, a nigdy wodę do kwasu?'
    options:
      - text: 'Ponieważ wydziela się dużo ciepła – wlana do kwasu woda wrze na powierzchni i rozpryskuje żrącą ciecz.'
        correct: true
      - text: 'Ponieważ kwas jest zawsze lżejszy od wody i pływa po wierzchu.'
        feedback: 'Jest odwrotnie – stężony kwas (np. siarkowy) jest gęstszy od wody i opada w dół, oddając ciepło całej objętości wody.'
      - text: 'Ponieważ woda po dodaniu do kwasu zamienia się w gaz wybuchowy.'
        feedback: 'Nie powstaje gaz wybuchowy – zagrożeniem jest gwałtowne wrzenie i rozprysk gorącego kwasu.'
      - text: 'To tylko dawny zwyczaj alchemików bez znaczenia dla bezpieczeństwa.'
        feedback: 'To jedna z najważniejszych praktycznych zasad chroniących przed groźnymi poparzeniami.'
    explanation: 'Wlewanie kwasu cienkim strumieniem do zimnej wody przy mieszaniu pozwala bezpiecznie rozproszyć wydzielane ciepło.'
  - question: 'Na butelce płynu do czyszczenia łazienki widzisz piktogram z martwą rybą i uschniętym drzewem. Co oznacza ten znak?'
    options:
      - text: 'Substancja jest toksyczna dla organizmów wodnych – nie wolno wylewać jej resztek do kanalizacji ani środowiska.'
        correct: true
      - text: 'Płyn jest łatwopalny i należy go chronić przed iskrami.'
        feedback: 'Łatwopalność oznacza symbol płomienia.'
      - text: 'Produkt służy wyłącznie do czyszczenia akwariów.'
        feedback: 'Wręcz przeciwnie – nawet niewielka ilość mogłaby zabić organizmy wodne!'
      - text: 'Opakowanie znajduje się pod wysokim ciśnieniem.'
        feedback: 'Gaz pod ciśnieniem oznacza symbol butli gazowej.'
    explanation: 'Piktogram zagrożenia dla środowiska wodnego nakazuje bezpieczną utylizację odpadów (np. w Punkcie Selektywnej Zbiórki Odpadów Komunalnych).'
  - question: 'Czym w karcie charakterystyki (SDS) różnią się zwroty H od zwrotów P?'
    options:
      - text: 'Zwroty H opisują rodzaj zagrożenia, a zwroty P podają zalecane środki ostrożności i sposób postępowania.'
        correct: true
      - text: 'Zwroty H dotyczą tylko pracowni szkolnych, a zwroty P wyłącznie produktów domowych.'
        feedback: 'Oba rodzaje zwrotów występują zarówno na odczynnikach laboratoryjnych, jak i na produktach z drogerii.'
      - text: 'Zwroty H oznaczają substancje bezpieczne, a zwroty P substancje trujące.'
        feedback: 'H pochodzi od angielskiego słowa Hazard (zagrożenie), a P od Precaution (środek ostrożności).'
      - text: 'Zwroty H podają cenę odczynnika, a zwroty P jego producenta.'
        feedback: 'Oba typy zwrotów dotyczą bezpieczeństwa pracy z substancją.'
    explanation: 'Zapamiętaj skojarzenie: H jak Hazard (co grozi), P jak Profilaktyka / Precaution (jak się chronić).'
  - question: 'Podczas doświadczenia kropla żrącego roztworu chlapnęła na rękę. Co należy zrobić w pierwszej kolejności?'
    options:
      - text: 'Natychmiast zgłosić to nauczycielowi i spłukiwać miejsce dużą ilością chłodnej bieżącej wody przez co najmniej 15 minut.'
        correct: true
      - text: 'Wycierać skórę suchym ręcznikiem papierowym bez użycia wody.'
        feedback: 'Suche wycieranie rozciera substancję po skórze i nie usuwa jej dokładnie – potrzebny jest silny strumień wody.'
      - text: 'Poczekać do końca lekcji, żeby nie przerywać pracy grupie.'
        feedback: 'Każda sekunda kontaktu żrącej substancji ze skórą pogłębia oparzenie – trzeba reagować od razu!'
      - text: 'Posmarować miejsce kremem do rąk, żeby zamknąć dostęp powietrza.'
        feedback: 'Krem zatrzymuje żrącą substancję na skórze i może pogorszyć oparzenie.'
    explanation: 'Szybkie powiadomienie nauczyciela i obfite płukanie bieżącą wodą to podstawa pierwszej pomocy przy kontakcie z większością odczynników.'
```

## Podsumowanie

- W pracowni chemicznej obowiązują konkretne zasady BHP: okulary ochronne, fartuch, związane włosy, zakaz jedzenia i picia, wąchanie ruchem wachlującym oraz zasada **„kwas do wody”**.
- Międzynarodowy system **GHS** obejmuje **9 piktogramów** w białym rombie z czerwoną ramką – spotkasz je zarówno w pracowni, jak i na środkach czystości w domu.
- **Karta charakterystyki (SDS)** to kompletny dokument bezpieczeństwa substancji zawierający piktogramy, hasło ostrzegawcze (`Niebezpieczeństwo` lub `Uwaga`), zwroty zagrożeń **H**, zwroty ostrożności **P** oraz zasady pierwszej pomocy.
- W każdej sytuacji awaryjnej natychmiast zawiadom nauczyciela, oparzone miejsca lub oko płucz obficie bieżącą wodą przez co najmniej 15 minut, a płonące ciecze gaś przez odcięcie dopływu powietrza (np. kocem gaśniczym), nigdy wodą.
