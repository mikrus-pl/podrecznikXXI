---
title: "Mapa narządów człowieka"
requirements: ["I.1"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego jeden narząd zawsze buduje kilka współpracujących tkanek,'
  - 'wskażesz na schemacie i na własnym ciele położenie 13 najważniejszych narządów człowieka,'
  - 'podasz główną funkcję każdego z tych narządów i unikniesz typowych pomyłek lokalizacyjnych.'
keywords: [narząd, mózg, rdzeń kręgowy, serce, naczynia krwionośne, płuca, żołądek, wątroba, trzustka, nerki, pęcherz moczowy, jądra, jajniki, macica]
---

## Czy żołądek to tylko mięśniowy worek?

Po obiedzie w brzuchu czasem głośno burczy, a zjedzony posiłek znika gdzieś w głębi ciała i zamienia się w energię. Można by pomyśleć, że żołądek to po prostu zwykły worek z mięśni, który ściska jedzenie. Gdyby jednak składał się wyłącznie z jednej tkanki, bardzo szybko doszłoby do katastrofy!

Wewnątrz żołądka działa silny kwas solny i enzymy rozkładające białka. Bez szczelnej warstwy ochronnej kwas natychmiast uszkodziłby mięśnie ściany żołądka. Z kolei same komórki mięśniowe nie wiedziałyby, kiedy zacząć mieszać pokarm, gdyby nie dotarł do nich sygnał nerwowy – ani nie miałyby siły pracować, gdyby krew nie dowiozła im tlenu.

Dlatego w żołądku – tak jak w każdym innym narządzie – pracuje zgrany zespół różnych tkanek:

```steps
title: Pięć tkanek w jednym żołądku
steps:
  - icon: 🧱
    title: Tkanka nabłonkowa
    text: 'Wyściela żołądek od środka. Wydziela ochronny śluz (który broni ścianę przed kwasem) oraz sok żołądkowy z enzymami trawiennymi.'
  - icon: 💪
    title: Tkanka mięśniowa gładka
    text: 'Tworzy grube warstwy w ścianie żołądka. Kurczy się powoli i bez udziału naszej woli, dzięki czemu dokładnie miesza i rozdrabnia pokarm.'
  - icon: 🕸️
    title: Tkanka łączna
    text: 'Spaja ze sobą pozostałe warstwy, nadaje żołądkowi wytrzymałość i pozwala mu rozciągać się po dużym posiłku.'
  - icon: 🩸
    title: Krew (w naczyniach krwionośnych)
    text: 'Dostarcza komórkom żołądka tlen i substancje odżywcze, a także odbiera dwutlenek węgla.'
  - icon: ⚡
    title: Tkanka nerwowa
    text: 'Odbiera sygnały o rozciągnięciu żołądka (uczucie sytości!) i wysyła polecenia uruchamiające wydzielanie soków oraz skurcze mięśni.'
done: Rozumiem, jak powstaje narząd
```

```callout
kind: definicja
title: Narząd
text: '**Narząd** to wyodrębniona część ciała o określonym kształcie i położeniu, zbudowana z kilku różnych, współpracujących tkanek, która wykonuje określone zadania w organizmie (na przykład serce, płuca, żołądek czy wątroba).'
```

Zazwyczaj jedna tkanka odgrywa w narządzie główną rolę (w sercu jest to tkanka mięśniowa, a w mózgu – tkanka nerwowa), ale pozostałe tkanki są równie niezbędne: chronią, odżywiają, łączą i sterują.

## Wielka mapa ciała – od głowy do miednicy

Aby łatwo zapamiętać położenie najważniejszych narządów człowieka, przejdźmy po ciele z góry na dół – od czaszki, przez klatkę piersiową i jamę brzuszną, aż po jamę miednicy. Podczas czytania przykładaj dłoń do odpowiedniego miejsca na własnym ciele – wtedy pamięć przestrzenna zadziała znacznie lepiej niż samo wkuwanie tekstu.

```scene
model: biologia/mapa-narzadow
title: Mapa narządów – przód, tył i warstwy
caption: 'Postać stoi przodem do Ciebie, więc **jej prawa strona jest po Twojej lewej**. Kolor = układ narządów, żółta obwódka = narząd wydziela hormony. To schemat: kształty i kolory są umowne.'
height: 480
params: { tryb: mapa }
controls:
  - id: widok
    label: Widok
    type: choice
    value: przod
    options: [{ value: przod, label: z przodu }, { value: tyl, label: z tyłu }]
  - { id: warstwa, label: Przezroczystość, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
  - id: plec
    label: Narządy rozrodcze
    type: choice
    value: k
    options: [{ value: k, label: kobiety }, { value: m, label: mężczyzny }]
  - id: uklad
    label: Podświetl układ
    type: choice
    value: wszystkie
    options:
      - { value: wszystkie, label: wszystkie }
      - { value: nerwowy, label: nerwowy }
      - { value: krwionosny, label: krwionośny }
      - { value: oddechowy, label: oddechowy }
      - { value: pokarmowy, label: pokarmowy }
      - { value: wydalniczy, label: wydalniczy }
      - { value: rozrodczy, label: rozrodczy }
      - { value: hormonalny, label: hormonalny }
steps:
  - title: Kto stoi przed Tobą?
    text: 'Postać stoi **przodem do Ciebie**, jak osoba w lustrze. Dlatego **jej prawa strona** (napis PRAWA) jest po **Twojej lewej**. Każdy narząd na mapie opisujemy po stronie ciała tej osoby, nie po stronie kartki.'
    state: { widok: przod, warstwa: 0, plec: k, uklad: wszystkie }
  - title: Głowa i kręgosłup
    text: '**Mózg** leży w jamie czaszki. Z jego podstawy w dół pleców biegnie **rdzeń kręgowy**, schowany w kanale kręgosłupa. Oba należą do układu nerwowego.'
    state: { widok: przod, warstwa: 0, uklad: nerwowy }
  - title: Klatka piersiowa
    text: 'Dwa **płuca** wypełniają klatkę piersiową po obu stronach **serca**. Serce leży niemal pośrodku, za mostkiem – w lewo przechyla się tylko jego dolny koniuszek. Lewe płuco ma wcięcie, w którym mieści się serce.'
    state: { widok: przod, warstwa: 0, uklad: wszystkie, wyroznij: 'serce,pluca' }
  - title: Naczynia w całym ciele
    text: '**Naczynia krwionośne** biegną od serca do czubka głowy i do końców palców. Czerwone są tętnice, niebieskie – żyły (to umowne kolory z podręczników).'
    focus: naczynia
    state: { widok: przod, warstwa: 0, uklad: krwionosny }
  - title: Wątroba i żołądek – naprzeciw siebie
    text: 'Pod przeponą, tuż pod żebrami, leżą **wątroba** – po **prawej** stronie ciała – i **żołądek** – po **lewej**. Na rysunku wątroba jest więc po lewej stronie obrazka.'
    state: { widok: przod, warstwa: 0, uklad: wszystkie, wyroznij: 'watroba,zoladek' }
  - title: Trzustka – schowana za żołądkiem
    text: 'Suwak „Przezroczystość” robi przezroczystą warstwę bliżej Ciebie – zostaje z niej tylko przerywany obrys. Dopiero teraz widać **trzustkę** – podłużny gruczoł głęboko **za żołądkiem**. Należy do dwóch układów: pokarmowego i hormonalnego.'
    focus: trzustka
    state: { widok: przod, warstwa: 100, uklad: wszystkie }
  - title: Nerki – wysoko z tyłu
    text: 'Obracamy postać plecami do Ciebie – teraz **jej prawa strona jest po Twojej prawej**. **Nerki** leżą wysoko, po obu stronach kręgosłupa, częściowo pod dolnymi żebrami. Prawa nerka leży trochę niżej, bo nad nią jest wątroba.'
    focus: nerki
    state: { widok: tyl, warstwa: 0, uklad: wszystkie }
  - title: Miednica
    text: 'Nisko z przodu leży **pęcherz moczowy**, a tuż za nim – **macica**, po jej bokach **jajniki**. Przełącz „Narządy rozrodcze” na „mężczyzny”, a zobaczysz **jądra** w mosznie, poza jamą brzuszną.'
    state: { widok: przod, warstwa: 0, plec: k, uklad: wszystkie, wyroznij: 'pecherz,macica,jajniki,jadra' }
parts:
  - id: mozg
    name: Mózg
    text: 'Leży w jamie czaszki. Odbiera i analizuje informacje ze zmysłów, kieruje myśleniem, ruchem i pracą narządów. Układ nerwowy.'
  - id: rdzen
    name: Rdzeń kręgowy
    text: 'Biegnie w kanale kręgowym wewnątrz kręgosłupa, od podstawy czaszki w dół pleców. Przewodzi impulsy między mózgiem a ciałem i kieruje odruchami. Układ nerwowy.'
  - id: pluca
    name: Płuca
    text: 'Wypełniają klatkę piersiową po obu stronach serca, osłonięte żebrami. Wymiana gazowa: krew pobiera tlen i oddaje dwutlenek węgla. Układ oddechowy.'
  - id: serce
    name: Serce
    text: 'Niemal pośrodku klatki piersiowej, za mostkiem, koniuszkiem lekko w lewo. Mięśniowa pompa wielkości pięści – tłoczy krew do naczyń. Układ krwionośny.'
  - id: naczynia
    name: Naczynia krwionośne
    text: 'Sieć tętnic, żył i naczyń włosowatych w całym ciele. Transportują krew z tlenem, pokarmem, hormonami i odpadami. Układ krwionośny.'
  - id: watroba
    name: Wątroba
    text: 'Górna część jamy brzusznej, **po prawej stronie**, pod dolnymi żebrami. Największy narząd wewnętrzny: odtruwa krew, wytwarza żółć, magazynuje glikogen i witaminy. Układ pokarmowy.'
  - id: zoladek
    name: Żołądek
    text: 'Górna część jamy brzusznej, **po lewej stronie**, pod żebrami. Magazynuje i miesza pokarm, odkaża go kwasem solnym i rozpoczyna trawienie białek. Układ pokarmowy.'
  - id: trzustka
    name: Trzustka
    text: 'Głęboko w górnej części jamy brzusznej, **za żołądkiem**. Wytwarza sok trzustkowy z enzymami oraz hormony (insulinę i glukagon). Układ pokarmowy i hormonalny.'
  - id: nerki
    name: Nerki
    text: 'Dwa narządy w kształcie fasoli, **wysoko z tyłu** jamy brzusznej, przy kręgosłupie, częściowo pod dolnymi żebrami. Filtrują krew i wytwarzają mocz. Układ wydalniczy.'
  - id: pecherz
    name: Pęcherz moczowy
    text: 'Nisko z przodu, w miednicy, tuż za kością łonową. Rozciągliwy mięśniowy zbiornik, w którym gromadzi się mocz spływający z nerek. Układ wydalniczy.'
  - id: jajniki
    name: Jajniki
    text: 'U kobiet: w jamie miednicy, po obu stronach macicy. Dojrzewają w nich komórki jajowe, wytwarzają żeńskie hormony płciowe. Układ rozrodczy i hormonalny.'
  - id: macica
    name: Macica
    text: 'U kobiet: pośrodku jamy miednicy, tuż za pęcherzem moczowym. Mięśniowy narząd, w którym rozwija się zarodek i płód w czasie ciąży. Układ rozrodczy.'
  - id: jadra
    name: Jądra
    text: 'U mężczyzn: poza jamą brzuszną, w mosznie – mają tam o 2–3 °C niższą temperaturę. Wytwarzają plemniki i męskie hormony płciowe. Układ rozrodczy i hormonalny.'
```

### Głowa i kręgosłup – centrum dowodzenia

- **Mózg** leży bezpiecznie wewnątrz jamy czaszki, pod twardym pancerzem kości. Odbiera i analizuje informacje ze wszystkich zmysłów, odpowiada za myślenie, pamięć, emocje, świadome ruchy oraz kierowanie pracą narządów wewnętrznych.
- **Rdzeń kręgowy** ma postać grubego sznura tkanki nerwowej ukrytego wewnątrz kanału kręgowego w kręgosłupie – biegnie wzdłuż pleców od podstawy czaszki aż do dolnej części pleców. Przekazuje impulsy nerwowe w obie strony między mózgiem a resztą ciała i samodzielnie steruje błyskawicznymi odruchami (np. cofnięciem ręki od gorącego przedmiotu).

### Klatka piersiowa – oddychanie i krążenie

- **Płuca** to dwa lekkie, gąbczaste narządy wypełniające większą część klatki piersiowej po obu stronach serca i osłonięte żebrami. Zachodzi w nich wymiana gazowa: krew pobiera tlen z wdychanego powietrza, a oddaje zbędny dwutlenek węgla, który wydychamy.
- **Serce** leży w klatce piersiowej, niemal pośrodku za mostkiem, między płucami, i jest tylko lekko przechylone w lewą stronę. Ma wielkość mniej więcej zaciśniętej pięści i działa jak niestrudzona mięśniowa pompa, która tłoczy krew przez całe ciało.
- **Naczynia krwionośne** (tętnice, żyły oraz mikroskopijne naczynia włosowate) tworzą gęstą sieć rurek rozgałęzioną po **całym organizmie** – od czubka głowy po koniuszki palców. Transportują krew z tlenem, składnikami odżywczymi i hormonami do każdej komórki oraz odbierają produkty przemiany materii.

### Jama brzuszna – trawienie, oczyszczanie i filtracja

Klatkę piersiową oddziela od jamy brzusznej płaski mięsień oddechowy – **przepona**. Tuż pod nią mieszczą się kluczowe narządy trawienne i wydalnicze:

- **Wątroba** leży w górnej części jamy brzusznej, **po prawej stronie**, tuż pod dolnymi żebrami. To największy narząd wewnętrzny człowieka i prawdziwe laboratorium chemiczne: oczyszcza krew ze szkodliwych substancji, wytwarza żółć (ułatwiającą trawienie tłuszczów) oraz magazynuje zapasy cukru i witamin.
- **Żołądek** leży również wysoko w jamie brzusznej, ale **po lewej stronie** (tuż pod żebrami, naprzeciwko wątroby). Magazynuje pokarm po posiłku, miesza go, odkaża kwasem solnym i rozpoczyna trawienie białek.
- **Trzustka** to podłużny gruczoł ukryty głęboko w górnej części jamy brzusznej, **z tyłu za żołądkiem**. Pełni podwójną rolę: produkuje sok trzustkowy z enzymami trawiącymi pokarm w jelicie oraz wydziela do krwi hormony (insulinę i glukagon), które pilnują właściwego poziomu glukozy we krwi.
- **Nerki** to dwa narządy w kształcie dużych ziaren fasoli. Leżą **wysoko z tyłu jamy brzusznej**, po obu stronach kręgosłupa, częściowo schowane pod dolnymi żebrami. Filtrują krew jak precyzyjne oczyszczalnie – zatrzymują potrzebne substancje, a z nadmiaru wody i szkodliwych produktów przemiany materii (m.in. mocznika) tworzą mocz.

### Dolna część brzucha (miednica) – gromadzenie moczu i rozmnażanie

- **Pęcherz moczowy** znajduje się nisko z przodu, w dolnej części jamy brzusznej (w miednicy), tuż za kością łonową. Jest rozciągliwym, mięśniowym zbiornikiem, w którym tymczasowo gromadzi się mocz spływający z nerek, zanim opuści ciało.
- **Jądra** (u mężczyzn) to parzyste gruczoły rozrodcze położone poza jamą brzuszną, w worku skórno-mięśniowym zwanym moszną. Dzięki temu mają temperaturę o około 2–3 °C niższą niż wnętrze ciała, co jest konieczne do powstawania plemników. Wytwarzają męskie komórki rozrodcze (**plemniki**) oraz męskie hormony płciowe (głównie testosteron).
- **Jajniki** (u kobiet) to parzyste gruczoły wielkości migdałów położone wewnątrz jamy miednicy, po obu stronach macicy. Dojrzewają w nich żeńskie komórki rozrodcze (**komórki jajowe**) oraz powstają żeńskie hormony płciowe (estrogeny i progesteron).
- **Macica** (u kobiet) to nieparzysty, grubościenny, mięśniowy narząd kształtem przypominający odwróconą gruszkę, leżący pośrodku jamy miednicy, tuż za pęcherzem moczowym. Zapewnia zarodkowi i płodowi ochronę oraz warunki do rozwoju podczas ciąży, a silne skurcze jej mięśni umożliwiają poród.

## Zestawienie 13 kluczowych narządów człowieka

| Narząd | Położenie w ciele | Główna funkcja | Układ narządów |
|---|---|---|---|
| **Mózg** | jama czaszki (głowa) | odbiera i analizuje bodźce, kieruje myśleniem, ruchem i pracą narządów | nerwowy |
| **Rdzeń kręgowy** | kanał kręgowy w kręgosłupie | przewodzi impulsy między mózgiem a ciałem, kieruje odruchami | nerwowy |
| **Serce** | klatka piersiowa, za mostkiem, lekko po lewej | pompuje krew do naczyń krwionośnych | krwionośny |
| **Naczynia krwionośne** | sieć w całym ciele | transportują krew z tlenem, pokarmem, hormonami i odpadami | krwionośny |
| **Płuca** | klatka piersiowa, po obu stronach serca | wymiana gazowa – pobieranie tlenu i usuwanie dwutlenku węgla | oddechowy |
| **Żołądek** | górna część jamy brzusznej, po lewej stronie | miesza i odkaża pokarm, rozpoczyna trawienie białek | pokarmowy |
| **Wątroba** | górna część jamy brzusznej, po prawej stronie | odtruwa krew, wytwarza żółć, magazynuje glikogen i witaminy | pokarmowy |
| **Trzustka** | górna część jamy brzusznej, głęboko za żołądkiem | wytwarza enzymy trawienne oraz hormony regulujące cukier we krwi | pokarmowy i hormonalny |
| **Nerki** | wysoko z tyłu jamy brzusznej, przy kręgosłupie pod żebrami | filtrują krew i wytwarzają mocz, regulują ilość wody | wydalniczy |
| **Pęcherz moczowy** | dolna część brzucha (miednica), z przodu | czasowo gromadzi mocz przed jego wydaleniem | wydalniczy |
| **Jądra** | na zewnątrz jamy brzusznej, w mosznie | wytwarzają plemniki i męskie hormony płciowe | rozrodczy i hormonalny |
| **Jajniki** | jama miednicy, po obu stronach macicy | dojrzewają w nich komórki jajowe; wytwarzają żeńskie hormony płciowe | rozrodczy i hormonalny |
| **Macica** | środek jamy miednicy, za pęcherzem moczowym | miejsce rozwoju zarodka i płodu w czasie ciąży | rozrodczy |

## Uwaga na cztery najczęstsze pomyłki na mapie ciała!

```callout
kind: uwaga
title: Nie daj się złapać na te lokalizacyjne pułapki
text: |
  1. **Lustrzane odbicie na ilustracjach:** gdy patrzysz na rysunek człowieka zwróconego przodem do Ciebie, jego **prawa** strona znajduje się po **lewej** stronie kartki! Dlatego wątroba (leżąca po prawej stronie ciała) na rysunku jest po lewej stronie obrazka. Zawsze wyobrażaj sobie położenie narządów we **własnym** ciele.
  2. **Nerki nie leżą na samym dole brzucha:** wiele osób wskazuje okolicę bioder, a w rzeczywistości nerki kryją się **wysoko z tyłu, pod dolnymi żebrami** (prawa nerka leży nawet o 1–2 cm niżej od lewej, bo nad nią mieści się duża wątroba).
  3. **Serce nie leży pod lewą pachą:** znajduje się niemal pośrodku klatki piersiowej, za mostkiem, a jedynie jego dolny koniuszek jest skierowany w lewo.
  4. **Trzustka nie wisi pod żołądkiem na samym wierzchu:** jest schowana **za żołądkiem**, w głębi górnej części jamy brzusznej.
```

```callout
kind: ciekawostka
title: Czy narządy mogą być jak w lustrze?
text: 'U około 1 osoby na 10 000 zdarza się niezwykle rzadka cecha anatomiczna zwana **odwróceniem trzewi** (*situs inversus*). Taka osoba ma serce przechylone w prawo, wątrobę po lewej stronie, a żołądek po prawej! Zwykle jest zupełnie zdrowa – tylko lekarz podczas badania stetoskopem lub USG może być mocno zaskoczony.'
```

## Ćwiczenia z mapą ciała

```match
title: Połącz narząd z jego główną funkcją
pairs:
  - { left: 'wątroba', right: 'oczyszcza krew z toksyn i wytwarza żółć' }
  - { left: 'trzustka', right: 'produkuje sok trawienny oraz hormony regulujące poziom cukru' }
  - { left: 'rdzeń kręgowy', right: 'przekazuje impulsy do mózgu i kieruje szybkimi odruchami' }
  - { left: 'nerki', right: 'filtrują krew ze zbędnych substancji i wytwarzają mocz' }
  - { left: 'pęcherz moczowy', right: 'magazynuje mocz aż do jego wydalenia' }
  - { left: 'macica', right: 'chroni i odżywia rozwijający się płód w czasie ciąży' }
```

```reveal
title: Zadanie 1 – dyżur diagnostyczny
prompt: |
  Do gabinetu trafiają dwie osoby:
  - Osoba A odczuwa kłucie wysoko z tyłu, po obu stronach kręgosłupa, tuż przy dolnych żebrach.
  - Osoba B skarży się na ucisk w górnej części brzucha, pod prawymi żebrami.

  Które narządy lekarz sprawdzi w pierwszej kolejności u osoby A, a który u osoby B? Wyjaśnij, na co warto zwrócić uwagę, patrząc na rysunek anatomiczny.
hint: 'Przypomnij sobie, które narządy kryją się wysoko z tyłu przy kręgosłupie, a który duży narząd leży pod prawym łukiem żebrowym.'
answer: |
  - U **osoby A** lekarz sprawdzi w pierwszej kolejności **nerki**, ponieważ leżą one wysoko z tyłu jamy brzusznej, po obu stronach kręgosłupa, pod dolnymi żebrami (a nie w dole brzucha).
  - U **osoby B** lekarz sprawdzi **wątrobę**, która zajmuje prawą górną część jamy brzusznej tuż pod żebrami.
  - Patrząc na schemat człowieka stojącego przodem, pamiętamy o efekcie lustra: prawa strona ciała pacjenta (gdzie leży wątroba) znajduje się po lewej stronie ilustracji.
```

```reveal
title: Zadanie 2 – dlaczego serce potrzebuje więcej niż jednej tkanki?
prompt: 'Serce kojarzy się przede wszystkim z tkanką mięśniową. Wymień co najmniej **dwie inne tkanki**, które również występują w sercu, i wyjaśnij, do czego są mu potrzebne.'
hint: 'Pomyśl o gładkim wnętrzu komór serca, o dostarczaniu tlenu do grubych mięśni oraz o sterowaniu rytmem bicia.'
answer: |
  W sercu oprócz tkanki mięśniowej sercowej pracują m.in.:
  - **tkanka nabłonkowa** – wyściela gładko wnętrze serca, dzięki czemu krew przepływa bez tarcia i nie tworzą się zakrzepy,
  - **krew** (w naczyniach wieńcowych oplatających serce) – dostarcza komórkom mięśnia sercowego tlen i pokarm,
  - **tkanka łączna** – tworzy szkielet zastawek i worek osierdziowy chroniący serce (wokół serca jest też ochronna tkanka tłuszczowa),
  - **tkanka nerwowa** – reguluje tempo bicia serca (przyspiesza je podczas wysiłku i zwalnia podczas snu).
```

## Sprawdź się

```quiz
title: Pięć pytań o narządy człowieka
questions:
  - question: 'Dlaczego żołądek nazywamy narządem, a nie tkanką?'
    options:
      - text: 'Bo jest zbudowany z kilku różnych współpracujących tkanek (m.in. nabłonkowej, mięśniowej, łącznej i nerwowej) oraz pełni określone zadania.'
        correct: true
      - text: 'Bo znajduje się w jamie brzusznej, a tkanki są tylko w skórze.'
        feedback: 'Tkanki budują całe ciało – również narządy wewnętrzne w jamie brzusznej.'
      - text: 'Bo składa się z milionów dokładnie takich samych komórek jednego rodzaju.'
        feedback: 'Zespół podobnych komórek jednego rodzaju to tkanka, a nie narząd.'
  - question: 'Który narząd leży głęboko za żołądkiem i jednocześnie należy do dwóch układów – pokarmowego i hormonalnego?'
    options:
      - { text: 'trzustka', correct: true }
      - { text: 'wątroba', feedback: 'Wątroba leży po prawej stronie pod żebrami, a nie za żołądkiem.' }
      - { text: 'pęcherz moczowy', feedback: 'Pęcherz moczowy leży nisko w miednicy i należy do układu wydalniczego.' }
      - { text: 'nerka', feedback: 'Nerki filtrują krew i leżą z tyłu przy kręgosłupie; nie produkują enzymów trawiennych.' }
  - question: 'Gdzie dokładnie w organizmie człowieka leżą nerki?'
    options:
      - text: 'wysoko z tyłu jamy brzusznej, po obu stronach kręgosłupa, na wysokości dolnych żeber'
        correct: true
      - text: 'w dolnej części brzucha z przodu, tuż za kością łonową'
        feedback: 'W tym miejscu leży pęcherz moczowy, a nie nerki.'
      - text: 'w klatce piersiowej, między płucami'
        feedback: 'Między płucami w klatce piersiowej znajduje się serce.'
  - question: 'Która para poprawnie łączy narząd z jego położeniem we własnym ciele?'
    options:
      - text: 'wątroba – górna część jamy brzusznej po prawej stronie'
        correct: true
      - text: 'żołądek – górna część jamy brzusznej po prawej stronie'
        feedback: 'Żołądek leży po lewej stronie, a po prawej znajduje się wątroba.'
      - text: 'rdzeń kręgowy – klatka piersiowa za mostkiem'
        feedback: 'Rdzeń kręgowy biegnie w kanale kręgowym wewnątrz kręgosłupa na plecach.'
      - text: 'jajniki – na zewnątrz jamy brzusznej'
        feedback: 'Na zewnątrz jamy brzusznej (w mosznie) leżą jądra; jajniki są wewnątrz jamy miednicy.'
  - question: 'Zaznacz wszystkie narządy, które wytwarzają jednocześnie komórki rozrodcze (gamety) oraz hormony płciowe.'
    multiple: true
    options:
      - { text: 'jądra', correct: true }
      - { text: 'jajniki', correct: true }
      - { text: 'macica', feedback: 'Macica jest miejscem rozwoju płodu – nie wytwarza komórek jajowych.' }
      - { text: 'pęcherz moczowy', feedback: 'Pęcherz moczowy gromadzi mocz i należy do układu wydalniczego.' }
```

## Podsumowanie

- **Narząd** to część ciała o określonym kształcie i położeniu, zbudowana z kilku różnych tkanek współpracujących przy wspólnym zadaniu (np. w ścianie żołądka współdziałają nabłonek, mięśnie gładkie, tkanka łączna, krew i nerwy).
- W głowie i kręgosłupie pracują **mózg** i **rdzeń kręgowy** (centrum sterowania i odruchów), a w klatce piersiowej – **płuca** (wymiana gazowa) i **serce** (pompa tłocząca krew przez **naczynia krwionośne** w całym ciele).
- W górnej części jamy brzusznej leżą: **wątroba** (po prawej – oczyszczanie krwi, żółć, magazynowanie), **żołądek** (po lewej – mieszanie i wstępne trawienie) oraz **trzustka** (z tyłu za żołądkiem – enzymy trawienne i regulacja poziomu cukru).
- **Nerki** kryją się wysoko z tyłu pod dolnymi żebrami i filtrują krew, wytwarzając mocz, który gromadzi się nisko z przodu w **pęcherzu moczowym**.
- W układzie rozrodczym **jądra** (w mosznie) wytwarzają plemniki i hormony męskie, **jajniki** (w miednicy) – komórki jajowe i hormony żeńskie, a mięśniowa **macica** zapewnia warunki do rozwoju zarodka i płodu.
