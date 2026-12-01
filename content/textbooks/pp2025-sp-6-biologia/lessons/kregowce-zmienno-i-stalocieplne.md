---
title: "Kręgowce: ryby, płazy, gady, ptaki i ssaki"
requirements: ["II.6.13.a", "II.6.13.b", "II.6.8.b", "II.6.9.b", "II.6.10.b", "II.6.11.c", "II.6.12.c"]
minutes: 45
status: szkic
goals:
  - 'rozpoznasz przedstawicieli pięciu gromad kręgowców (ryb, płazów, gadów, ptaków i ssaków) na podstawie widocznych cech budowy,'
  - 'porównasz pokrycie ciała, kończyny, sposób oddychania i rozmnażania wszystkich pięciu gromad,'
  - 'wyjaśnisz różnicę między zwierzętami zmiennocieplnymi a stałocieplnymi oraz wskażesz zalety i koszty obu strategii,'
  - 'unikniesz najczęstszych pułapek klasyfikacyjnych (np. nietoperz, delfin, traszka, pingwin).'
keywords: [kręgowce, kręgosłup, ryby, płazy, gady, ptaki, ssaki, zmiennocieplność, stałocieplność, łuski, pióra, sierść, gruczoły mleczne]
---

## Jaszczurka na kamieniu i sikorka na mrozie

Wyobraź sobie chłodny jesienny poranek – na termometrze zaledwie 4 °C. Na kamieniu leży niemal nieruchoma jaszczurka zwinka. Dopiero kiedy zza chmur wyjrzy słońce i nagrzeje jej ciało, jaszczurka ożywa i błyskawicznie ucieka w trawę. W tym samym czasie tuż nad nią sikorka bogatka skacze z gałęzi na gałąź z pełną energią – i będzie równie żywotna w środku stycznia przy minus dziesięciu stopniach!

Oba te zwierzęta należą do **kręgowców**, ale działają według dwóch zupełnie innych strategii cieplnych. Zanim zajrzymy do ich „systemów ogrzewania”, sprawdźmy, co łączy wszystkie kręgowce i jak bezbłędnie rozpoznać ich **pięć gromad**: ryby, płazy, gady, ptaki i ssaki.

## Co łączy wszystkie kręgowce?

Niezależnie od tego, czy patrzysz na maleńką cierniczkę, żabę, żółwia, orła czy płetwala błękitnego, w środku każdego z nich znajduje się **szkielet wewnętrzny** (kostny lub chrzęstny). Jego główną osią jest elastyczny **kręgosłup** (chroni rdzeń kręgowy i podtrzymuje całe ciało), a z przodu – **czaszka** (chroni mózg). Ponieważ szkielet wewnętrzny rośnie razem ze zwierzęciem (nie trzeba go zrzucać jak pancerza stawonogów!), kręgowce mogły osiągnąć znacznie większe rozmiary niż bezkręgowce.

## Pięć gromad kręgowców – przewodnik obserwatora

Aby rozpoznać gromadę dowolnego kręgowca w terenie, na zdjęciu lub w pracowni, najpierw spójrz na **pokrycie skóry** i **kończyny** – te dwie cechy niemal zawsze zdradzają odpowiedź od razu!

```scene
model: biologia/klucz-zwierzat
title: 'Klucz do oznaczania kręgowców'
caption: 'Pierwsze pytanie klucza dotyczy pokrycia skóry – ta cecha świeci na rysunkach. Kliknij odpowiedź, a zostanie tylko pasująca gromada. Rysunki są schematyczne, nie w skali.'
height: 470
start: steps
params: { start: pokrycie }
controls:
  - id: okaz
    label: Okaz
    type: choice
    value: auto
    options:
      - { value: auto, label: cały klucz }
      - { value: okon, label: okoń }
      - { value: zaba, label: żaba }
      - { value: jaszczurka, label: jaszczurka }
      - { value: wrobel, label: wróbel }
      - { value: wilk, label: wilk }
steps:
  - title: 'Pięć gromad, pięć okazów'
    text: 'Okoń, żaba, jaszczurka, wróbel i wilk – każde z nich należy do innej gromady kręgowców. Klucz pyta najpierw o **pokrycie skóry**: przyjrzyj się świecącym fragmentom.'
    state: { okaz: auto, sciezka: '' }
  - title: 'Ryba'
    text: '**Łuski i śluz**, **płetwy** zamiast kończyn, oddychanie skrzelami – to **ryba**.'
    state: { okaz: auto, sciezka: luski-sluz }
  - title: 'Płaz'
    text: '**Naga, wilgotna skóra** bez łusek i cztery kończyny bez pazurów – to **płaz**.'
    state: { okaz: auto, sciezka: naga }
  - title: 'Gad'
    text: '**Sucha skóra z rogowymi łuskami** i palce z **pazurami** – to **gad**. Porównaj z żabą: oba zwierzęta mają cztery nogi, a różni je skóra.'
    state: { okaz: auto, sciezka: suche-luski }
  - title: 'Ptak i ssak'
    text: '**Pióra** i rogowy dziób – to **ptak**; jego przednie kończyny to skrzydła. Kliknij „Wstecz” i sprawdź, co klucz powie o zwierzęciu z **włosami (sierścią)**.'
    state: { okaz: auto, sciezka: piora }
  - title: 'Twoja kolej'
    text: 'Oznacz okaz samodzielnie. Zła odpowiedź nie przesunie klucza – podpowie, żeby jeszcze raz spojrzeć na świecącą cechę. W menu **Okaz** wybierzesz inne zwierzę.'
    state: { okaz: wilk, sciezka: '' }
parts:
  - id: okaz
    name: Rysunki okazów
    text: 'Przedstawiciele pięciu gromad z lekcji. Świeci cecha, o którą właśnie pyta klucz.'
  - id: pytanie
    name: Pytanie klucza
    text: 'Pytanie o jedną widoczną cechę i przyciski z odpowiedziami. „Wstecz” cofa ostatnią odpowiedź.'
  - id: wynik
    name: Gromada
    text: 'Nazwa gromady, jej cechy rozpoznawcze, zmienno- albo stałocieplność i przykłady z lekcji.'
```

### 1. Ryby – mistrzowie podwodnego świata

Przykłady: **okoń, szczupak, łosoś, śledź, rekin, konik morski**.

- **Pokrycie ciała:** skóra pokryta **łuskami** i grubą warstwą śliskiego **śluzu** (zmniejsza tarcie w wodzie).
- **Kończyny:** zamiast nóg mają **płetwy** (parzyste – piersiowe i brzuszne – oraz nieparzyste – grzbietową, ogonową i odbytową). Opływowy kształt ciała ułatwia szybkie pływanie.
- **Oddychanie:** **skrzelami** (pobierają tlen rozpuszczony w wodzie).
- **Rozmnażanie:** większość jest jajorodna – składa w wodzie jaja zwane **ikrą** (zwykle zapłodnienie zewnętrzne).

### 2. Płazy – na granicy wody i lądu

Przykłady: **żaba trawna, ropucha szara, rzekotka drzewna, traszka zwyczajna, salamandra plamista**.

- **Pokrycie ciała:** **cienka, naga i wilgotna skóra** (całkowity **brak łusek**!), bogata w gruczoły śluzowe (a u ropuch i salamander także obronne gruczoły jadowe).
- **Kończyny:** dwie pary kończyn krocznych, bez pazurów; u żab tylne nogi są długie do skakania, a palce często spina błona pławna.
- **Oddychanie:** dorosłe oddychają prostymi **płucami oraz całą powierzchnią wilgotnej skóry** (dlatego wyschnięcie skóry jest dla płaza śmiertelne!). Larwy płazów – **kijanki** – żyją w wodzie i oddychają **skrzelami**.
- **Rozmnażanie:** niemal zawsze w wodzie! Składają w niej galaretowate jaja zwane **skrzekiem** (bez twardej skorupki).

### 3. Gady – pierwszy prawdziwy podbój suchego lądu

Przykłady: **jaszczurka zwinka, zaskroniec zwyczajny, żmija zygzakowata, żółw błotny, krokodyl, kameleon**.

- **Pokrycie ciała:** **sucha, gruba skóra** pokryta rogowymi **łuskami** lub **tarczkami** (u żółwi tworzy twardy pancerz). Skutecznie chroni przed utratą wody – gady mogą żyć nawet na gorącej pustyni!
- **Kończyny:** dwie pary kończyn zakończonych **pazurami** (u węży oraz beznogiej jaszczurki – padalca – kończyny wtórnie zanikły).
- **Oddychanie:** wyłącznie **płucami** (sucha, gruba skóra nie przepuszcza gazów).
- **Rozmnażanie:** w pełni uniezależnione od wody! Zapłodnienie wewnętrzne; większość składa na lądzie jaja otoczone **skórzastą lub wapienną osłonką**, która chroni zarodek przed wyschnięciem.

### 4. Ptaki – pióra, dziób i podbój przestworzy

Przykłady: **wróbel, bocian biały, orzeł bielik, sikorka, pingwin, struś**.

- **Pokrycie ciała:** **pióra** (puchowe utrzymują ciepło, a lotki i sterówki umożliwiają lot) oraz rogowy **dziób** (ptaki nie mają zębów, co obniża masę głowy!).
- **Kończyny:** kończyny przednie przekształcone w **skrzydła** (u nielotnych pingwinów działają jak doskonałe wiosła do pływania!); kończyny tylne pokryte łuskami i zakończone pazurami.
- **Oddychanie:** niezwykle wydajne **płuca połączone z workami powietrznymi** – podczas lotu mięśnie potrzebują ogromnych ilości tlenu. Kości ptaków są lekkie, często puste w środku (pneumatyczne).
- **Rozmnażanie:** wszystkie ptaki są **jajorodne** – składają jaja w twardej wapiennej skorupce, wysiadują je (ogrzewając własnym ciałem) i opiekują się pisklętami.

### 5. Ssaki – sierść, mleko i różnorodność środowisk

Przykłady: **wilk szary, jeż, nietoperz, delfin, foka, słoń, człowiek**.

- **Pokrycie ciała:** skóra pokryta **włosami / sierścią** (u waleni, jak delfin czy wieloryb, zredukowane do pojedynczych włosków, bo przed zimnem chroni gruba warstwa tłuszczu) oraz bogata w gruczoły: potowe, łojowe i – co najważniejsze – **gruczoły mleczne**!
- **Kończyny i zmysły:** kończyny niezwykle różnorodne – do biegania, kopania, chwytania, pływania (płetwy fok i delfinów), a u nietoperzy – do aktywnego lotu! Ssaki mają zróżnicowane zęby (siekacze, kły, przedtrzonowce, trzonowce) i zwykle widoczne **małżowiny uszne**.
- **Oddychanie:** wyłącznie **płucami** (o budowie pęcherzykowatej, o bardzo dużej powierzchni wymiany gazowej).
- **Rozmnażanie:** niemal wszystkie są **żyworodne** (wyjątkiem są australijskie stekowce: dziobak i kolczatka, które składają jaja), a **wszystkie bez wyjątku karmią młode mlekiem** i troskliwie się nimi opiekują!

## Porównanie pięciu gromad kręgowców

| gromada | pokrycie ciała | kończyny | oddychanie | rozmnażanie | temperatura ciała |
|---|---|---|---|---|---|
| **ryby** | łuski + śluz | płetwy | skrzela | jajorodne (ikra w wodzie) | **zmiennocieplne** |
| **płazy** | naga, wilgotna skóra | 4 kończyny bez pazurów | płuca + skóra (larwy: skrzela) | jajorodne (skrzek w wodzie) | **zmiennocieplne** |
| **gady** | sucha skóra z rogowymi łuskami / tarczkami | 4 kończyny z pazurami (u węży brak) | płuca | głównie jajorodne (osłonka na lądzie) | **zmiennocieplne** |
| **ptaki** | pióra + dziób | 2 skrzydła + 2 nogi z pazurami | płuca + worki powietrzne | jajorodne (twarda skorupka, wysiadywanie) | **stałocieplne** |
| **ssaki** | włosy / sierść + gruczoły mleczne | 4 kończyny (łapy, płetwy, skrzydła, ręce) | płuca pęcherzykowate | głównie żyworodne, **karmienie mlekiem** | **stałocieplne** |

## Zmiennocieplne kontra stałocieplne – rachunek za ogrzewanie

Wróćmy teraz do zagadki z początku lekcji: dlaczego jaszczurka zastyga w chłodny poranek, a sikorka fruwa nawet w mroźny dzień? Wszystko rozbija się o to, skąd zwierzę bierze ciepło!

```scene
model: biologia/zmienno-stalocieplne
title: 'Jaszczurka i sikorka przy tej samej pogodzie'
caption: 'Model uproszczony: jaszczurka zwinka i sikorka bogatka ważą podobnie (ok. 15–20 g), energia jest w jednostkach umownych. Przesuń suwak albo kliknij wykres, żeby zmienić temperaturę otoczenia.'
height: 470
start: steps
controls:
  - { id: otoczenie, label: Temperatura otoczenia, type: slider, min: -10, max: 35, step: 1, value: 4, unit: "°C" }
  - { id: slonce, label: Słońce, type: toggle, value: false }
  - id: wykres
    label: Wykres
    type: choice
    value: temperatura
    options:
      - { value: temperatura, label: temperatura ciała }
      - { value: energia, label: zużycie energii }
steps:
  - title: 'Chłodny poranek: 4 °C'
    text: 'Jaszczurka ma w ciele tyle, ile powietrze wokół – **4 °C** – i jest odrętwiała. Sikorka ma **41 °C**, choć jest jej tak samo zimno.'
    state: { otoczenie: 4, slonce: false, wykres: temperatura }
  - title: 'Wychodzi słońce'
    text: 'Jaszczurka **wygrzewa się** na kamieniu: słońce ogrzewa jej ciało do ok. 22 °C i dopiero wtedy jaszczurka ożywa. U sikorki nic się nie zmienia – wciąż 41 °C.'
    state: { otoczenie: 4, slonce: true, wykres: temperatura }
  - title: 'Kto zależy od otoczenia?'
    text: 'Linia jaszczurki rośnie razem z temperaturą otoczenia – to **zmiennocieplność**. Linia sikorki jest pozioma – to **stałocieplność**. Przesuń suwak i obserwuj kropki.'
    state: { otoczenie: 20, slonce: false, wykres: temperatura }
  - title: 'Mróz: −10 °C'
    text: 'Na mrozie jaszczurka nie byłaby aktywna – zimą zapada w **odrętwienie** w kryjówce pod ziemią. Sikorka wciąż ma 41 °C: napuszone pióra zatrzymują ciepło.'
    state: { otoczenie: -10, slonce: false, wykres: temperatura }
  - title: 'Rachunek za ogrzewanie'
    text: 'Nawet w ciepły dzień, gdy jaszczurka grzeje się na słońcu, sikorka zużywa **ok. 4 razy więcej** energii – a więc potrzebuje kilka razy więcej pokarmu.'
    state: { otoczenie: 25, slonce: true, wykres: energia }
  - title: 'Im zimniej, tym drożej'
    text: 'Przy −10 °C sikorka zużywa ok. **3 razy więcej** energii niż w cieple (18,6 zamiast 6 jednostek), a odrętwiała jaszczurka – prawie nic. Dlatego mała sikorka musi jeść niemal bez przerwy.'
    state: { otoczenie: -10, slonce: false, wykres: energia }
parts:
  - id: jaszczurka
    name: Jaszczurka zwinka
    text: 'Gad – zwierzę **zmiennocieplne**. Temperatura ciała zależy od otoczenia; na słońcu jaszczurka się wygrzewa, w zimnie zapada w odrętwienie.'
  - id: sikorka
    name: Sikorka bogatka
    text: 'Ptak – zwierzę **stałocieplne**. Ciepło wytwarza sama w oddychaniu komórkowym i utrzymuje ok. 41 °C; w zimnie napusza pióra.'
  - id: slonce
    name: Słońce
    text: 'Źródło ciepła z zewnątrz. Dla jaszczurki – sposób na ogrzanie ciała; sikorka go nie potrzebuje.'
  - id: wykres
    name: Wykres
    text: 'Temperatura ciała albo zużycie energii na dobę w zależności od temperatury otoczenia. Linia przerywana – jaszczurka w drugim wariancie (słońce albo cień).'
```

```callout
kind: definicja
title: 'Zmiennocieplność a stałocieplność'
text: '**Zwierzęta zmiennocieplne** (ryby, płazy, gady) nie utrzymują stałej temperatury wewnętrznej – temperatura ich ciała zmienia się wraz z temperaturą otoczenia. **Zwierzęta stałocieplne** (ptaki i ssaki) same wytwarzają dużo ciepła w procesach oddychania komórkowego i utrzymują **stałą, wysoką temperaturę ciała** (zwykle ok. 36–42 °C) niezależnie od pogody.'
```

Żadna z tych dwóch strategii nie jest „lepsza” w każdym przypadku – każda ma swoje wielkie zalety i swoją cenę:

- **Strategia zmiennocieplnych (oszczędność energii):**
  - *Zaleta:* nie marnują energii na ogrzewanie ciała, więc potrzebują **kilkukrotnie mniej jedzenia**! Krokodyl czy duży wąż potrafi po obfitym posiłku nie jeść przez wiele tygodni, a nawet miesięcy.
  - *Ograniczenie:* gdy temperatura spada, ich procesy życiowe gwałtownie zwalniają – w naszym klimacie zimą żaby, jaszczurki i węże muszą zapadać w stan odrętwienia (hibernacji) ukryte pod ziemią lub w mule. Nie spotkasz ich aktywnych na mrozie.
- **Strategia stałocieplnych (niezależność od pogody):**
  - *Zaleta:* ciało pracuje na pełnych obrotach w upale, w nocy i na mrozie! Ptaki i ssaki skolonizowały nawet lodowate obszary Arktyki i Antarktydy (pingwiny, foki, niedźwiedzie polarne). Ciepło pomagają zatrzymać **pióra**, **sierść** oraz podskórna **warstwa tłuszczu**.
  - *Koszt energetyczny:* utrzymanie „wewnętrznego pieca” wymaga **ogromnych ilości pokarmu i tlenu każdego dnia**. Mała sikorka albo ryjówka musi jeść niemal bez przerwy, by przetrwać mroźną noc!

```callout
kind: uwaga
title: 'Cztery klasyczne pułapki rozpoznawania kręgowców!'
text: 'Nie daj się zwieść środowisku życia ani kształtowi ciała! **Delfin i wieloryb** pływają w morzu i mają płetwy, ale oddychają płucami, są stałocieplne i karmią młode mlekiem – to **ssaki**, nie ryby! **Nietoperz** lata, ale ma sierść, zęby i karmi młode mlekiem – to **ssak**, nie ptak! **Pingwin** nie lata, ale ma pióra, dziób i składa jaja – to **ptak**! **Traszka** wygląda jak jaszczurka, ale ma gładką, nagą i wilgotną skórę bez łusek – to **płaz**, nie gad!'
```

## Trening klasyfikacji kręgowców

```match
title: 'Nie daj się złapać w pułapkę! Połącz zwierzę z jego gromadą'
pairs:
  - { left: 'delfin butlonosy', right: 'ssaki' }
  - { left: 'nietoperz (gacek brunatny)', right: 'ssaki' }
  - { left: 'pingwin cesarski', right: 'ptaki' }
  - { left: 'traszka zwyczajna', right: 'płazy' }
  - { left: 'padalec (beznoga jaszczurka)', right: 'gady' }
  - { left: 'konik morski', right: 'ryby' }
```

```flashcards
title: 'Jaka to gromada? Zmienno- czy stałocieplna?'
cards:
  - { front: 'Ciało pokryte suchymi, rogowymi łuskami, brak kończyn, oddycha płucami, składa jaja na lądzie.', back: 'Gad (wąż, np. zaskroniec) – kręgowiec zmiennocieplny.' }
  - { front: 'Wilgotna, naga skóra bez łusek; larwy (kijanki) żyją w wodzie i oddychają skrzelami.', back: 'Płaz (np. żaba, ropucha, salamandra) – kręgowiec zmiennocieplny.' }
  - { front: 'Ciało pokryte piórami, przednie kończyny to skrzydła, rogowy dziób, jaja w twardej skorupce.', back: 'Ptak – kręgowiec stałocieplny.' }
  - { front: 'Skóra pokryta łuskami i śluzem, płetwy, oddycha skrzelami przez całe życie.', back: 'Ryba – kręgowiec zmiennocieplny.' }
  - { front: 'Zęby zróżnicowane, małżowiny uszne, skóra z włosami, młode karmione mlekiem matki.', back: 'Ssak – kręgowiec stałocieplny.' }
```

```reveal
title: 'Zagadka energetyczna – krokodyl kontra ryjówka'
prompt: 'Dorosły krokodyl ważący 400 kg może zjeść jeden duży posiłek i potem pościć przez kilka tygodni. Tymczasem maleńka ryjówka (ssak wielkości myszy) musi zjadać codziennie porcję owadów i dżdżownic niemal równą masie własnego ciała – inaczej zginie z głodu w ciągu kilkunastu godzin! Wyjaśnij tę różnicę.'
hint: 'Porównaj strategię cieplną obu zwierząt oraz tempo utraty ciepła przez mały organizm.'
answer: 'Krokodyl jest **gadem zmiennocieplnym** – nie zużywa pokarmu na ciągłe ogrzewanie ciała, więc ma bardzo niskie zapotrzebowanie na energię. Ryjówka jest **ssakiem stałocieplnym** o bardzo małych rozmiarach – błyskawicznie traci ciepło przez skórę, więc musi stale „dokładać paliwa” do swojego wewnętrznego pieca, aby utrzymać stałą temperaturę ciała.'
```

## Sprawdź się

```quiz
title: 'Pięć pytań o kręgowce'
questions:
  - question: 'Które dwie gromady kręgowców należą do zwierząt **stałocieplnych**?'
    options:
      - text: 'Ptaki i ssaki.'
        correct: true
      - text: 'Gady i ptaki.'
        feedback: 'Gady są zmiennocieplne – dlatego jaszczurki wygrzewają się na słońcu.'
      - text: 'Ryby i ssaki.'
        feedback: 'Ryby są zmiennocieplne – temperatura ich ciała odpowiada zwykle temperaturze wody.'
      - text: 'Płazy i gady.'
        feedback: 'Zarówno płazy, jak i gady to zwierzęta zmiennocieplne.'
  - question: 'Nad leśnym strumieniem zauważono małe zwierzę o czterech nogach i ogonie. Jaką cechą **najpewniej** odróżnisz płaza (traszkę) od gada (jaszczurki)?'
    options:
      - text: 'Traszka ma cienką, nagą i wilgotną skórę bez łusek i bez pazurów, a jaszczurka ma suchą skórę z łuskami i palce z pazurami.'
        correct: true
      - text: 'Traszka jest stałocieplna, a jaszczurka zmiennocieplna.'
        feedback: 'Zarówno płazy, jak i gady są zmiennocieplne!'
      - text: 'Traszka oddycha przez całe życie wyłącznie skrzelami, a jaszczurka płucami.'
        feedback: 'Skrzelami oddychają larwy płazów; dorosła traszka oddycha płucami i skórą.'
  - question: 'Dlaczego delfin i nietoperz, mimo życia w wodzie lub w powietrzu, zaliczane są do **ssaków**?'
    multiple: true
    options:
      - text: 'Są stałocieplne i oddychają płucami pęcherzykowatymi.'
        correct: true
      - text: 'Rodzą żywe młode i karmią je mlekiem z gruczołów mlecznych.'
        correct: true
      - text: 'Mają skrzela oraz skórę pokrytą łuskami i śluzem.'
        feedback: 'To cechy ryb – delfin musi wypływać na powierzchnię, żeby zaczerpnąć powietrza płucami!'
      - text: 'Składają jaja w twardej wapiennej skorupce i wysiadują je.'
        feedback: 'To cecha ptaków.'
  - question: 'Jaką rolę odgrywa gruba, sucha skóra pokryta rogowymi łuskami u gadów?'
    options:
      - text: 'Chroni przed nadmierną utratą wody, umożliwiając życie na suchym lądzie.'
        correct: true
      - text: 'Umożliwia wymianę gazową (oddychanie skórne) podobnie jak u żab.'
        feedback: 'Przez suchą, grubą skórę gadów tlen nie przenika – gady oddychają wyłącznie płucami.'
      - text: 'Wytwarza ciepło potrzebne do utrzymania stałocieplności.'
        feedback: 'Gady są zmiennocieplne i nie ogrzewają się same od środka.'
  - question: 'Która z podanych par zawiera **wyłącznie** kręgowce **zmiennocieplne**?'
    options:
      - text: 'Żmija zygzakowata i salamandra plamista.'
        correct: true
      - text: 'Pingwin cesarski i żółw błotny.'
        feedback: 'Pingwin jest ptakiem, więc jest stałocieplny.'
      - text: 'Foka szara i szczupak.'
        feedback: 'Foka jest ssakiem (stałocieplnym), choć żyje w zimnym morzu.'
      - text: 'Bocian biały i nietoperz.'
        feedback: 'Oba te zwierzęta (ptak i ssak) są stałocieplne.'
```

## Podsumowanie

- Wszystkie **kręgowce** mają szkielet wewnętrzny z **kręgosłupem** i **czaszką**; dzielimy je na pięć gromad: **ryby, płazy, gady, ptaki i ssaki**.
- **Ryby** (łuski + śluz, płetwy, skrzela), **płazy** (naga wilgotna skóra, płuca i skóra, larwy wodne ze skrzelami) oraz **gady** (sucha skóra z łuskami/tarczkami, płuca, jaja na lądzie) są **zmiennocieplne**.
- **Ptaki** (pióra, dziób, skrzydła, jaja w skorupce) oraz **ssaki** (włosy/sierść, gruczoły mleczne, karmienie młodych mlekiem) są **stałocieplne**.
- **Zmiennocieplność** pozwala oszczędzać pokarm, ale uzależnia aktywność od pogody; **stałocieplność** daje niezależność od mrozu i nocy, ale wymaga dużych ilości jedzenia i tlenu.
- Przy rozpoznawaniu gromady patrzymy na kluczowe cechy budowy (np. gruczoły mleczne, pióra, łuski, sposób oddychania), a nie samo środowisko życia – dlatego delfin i nietoperz to ssaki, a pingwin to ptak.
