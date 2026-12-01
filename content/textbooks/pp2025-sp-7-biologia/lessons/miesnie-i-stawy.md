---
title: "Mięśnie, ścięgna i stawy – jak się poruszamy"
requirements: ["III.2.3", "III.2.4", "III.2.5"]
minutes: 45
status: szkic
goals:
  - 'odróżnisz połączenia nieruchome, półruchome i ruchome kości oraz opiszesz budowę stawu,'
  - 'wyjaśnisz, dlaczego mięśnie szkieletowe potrafią tylko ciągnąć i na czym polega ich praca antagonistyczna,'
  - 'wyjaśnisz związek między pracą mięśni a uwalnianiem ciepła i utrzymywaniem stałej temperatury ciała,'
  - 'ocenisz wpływ regularnej aktywności fizycznej na układ ruchu oraz wymienisz sposoby zapobiegania wadom postawy.'
keywords: [mięśnie szkieletowe, ścięgno, staw, więzadło, chrząstka stawowa, maź stawowa, praca antagonistyczna, biceps, triceps, ciepło, dreszcze, wady postawy]
---

## Poczuj własne mięśnie w akcji

Połóż lewą dłoń z przodu prawego ramienia i powoli zegnij rękę w łokciu – tak jak przy podnoszeniu ciężkiego plecaka. Natychmiast czujesz pod skórą, jak mięsień pęcznieje i robi się twardy. Teraz wyprostuj rękę, opierając dłoń o blat ławki, i dotknij tylnej strony ramienia: przedni mięsień jest miękki, za to twardy robi się mięsień z tyłu!

A teraz inna codzienna sytuacja: stoisz w zimny listopadowy poranek na przystanku bez ruchu i nagle ciało zaczyna samo drżeć. Dlaczego w obu tych sytuacjach – przy podnoszeniu plecaka i podczas dreszczy na mrozie – główną rolę grają te same narządy? Poznaj **czynną część układu ruchu**: mięśnie szkieletowe, ścięgna i stawy.

## Jak kości łączą się ze sobą?

Aby szkielet mógł zarówno chronić delikatne narządy, jak i wykonywać płynne ruchy, kości łączą się ze sobą na trzy różne sposoby:

| rodzaj połączenia | zakres ruchu | budowa i przykłady w ciele |
|---|---|---|
| **nieruchome (szwy)** | brak ruchu | ząbkowane brzegi kości zazębione jak puzzle – np. kości mózgoczaszki tworzące mocny pancerz dla mózgu |
| **półruchome (chrząstkozrosty)** | niewielki, elastyczny ruch | kości połączone sprężystą chrząstką – np. kręgi przedzielone krążkami międzykręgowymi, połączenia żeber z mostkiem |
| **ruchome (stawy)** | duży, płynny ruch | specjalna konstrukcja z gładkimi powierzchniami i „smarem” – np. staw łokciowy, kolanowy, barkowy, biodrowy |

### Budowa stawu – zawias, który nie skrzypi przez całe życie

```scene
model: biologia/ramie-miesnie
title: Budowa stawu i zakres ruchu
caption: 'U góry przekrój przez staw – schemat, szczeliny między kośćmi powiększone. Na dole porównanie ruchu: przerywane pola pokazują, gdzie może się znaleźć koniec kości.'
height: 480
start: steps
params: { widok: stawy, zgiecie: 30, kierunek: 130 }
controls:
  - { id: zgiecie, label: Zgięcie w stawie zawiasowym, type: slider, min: 0, max: 140, step: 1, value: 30, unit: "°" }
  - { id: kierunek, label: Kierunek w stawie kulistym, type: slider, min: 0, max: 360, step: 5, value: 130, unit: "°" }
steps:
  - title: Główka i panewka
    text: 'Staw łączy dwie kości. Wypukły koniec jednej to **główka stawowa**, a pasujące do niej wgłębienie drugiej – **panewka stawowa**.'
    focus: glowka
  - title: Chrząstka stawowa
    text: 'Główkę i panewkę pokrywa gładka, śliska **chrząstka stawowa** (jasnoniebieska). Zmniejsza tarcie i amortyzuje wstrząsy.'
    focus: chrzastka-stawowa
  - title: Torebka i maź
    text: 'Staw zamyka szczelna **torebka stawowa** (fioletowa). W środku jest **jama stawowa** z lepką **mazią stawową** – naturalnym smarem.'
    focus: jama-stawowa
  - title: Więzadła
    text: '**Więzadła** to mocne pasma, które łączą **kość z kością** i trzymają staw w ryzach, żeby kości nie wyskoczyły na boki.'
    focus: wiezadla
  - title: Staw zawiasowy
    text: 'Łokieć i kolano to **stawy zawiasowe**. Kość porusza się jak drzwi na zawiasach – tylko w **jednej płaszczyźnie**. Przesuń suwak zgięcia.'
    focus: staw-zawiasowy
    state: { zgiecie: 120 }
  - title: Staw kulisty
    text: 'Bark i biodro to **stawy kuliste**. Okrągła główka w panewce pozwala na ruch **we wszystkie strony**. Przesuń suwak kierunku – koniec kości zakreśla koło.'
    focus: staw-kulisty
    state: { kierunek: 250 }
  - title: Porównaj w ruchu
    text: 'Naciśnij w scenie **„Poruszaj stawami”**. Zawias tylko zgina się i prostuje, a staw kulisty zatacza pełne koło.'
    state: { zgiecie: 30, kierunek: 130 }
parts:
  - id: glowka
    name: Główka stawowa
    text: 'Wypukły koniec jednej z kości tworzących staw.'
  - id: panewka
    name: Panewka stawowa
    text: 'Wklęsłe wgłębienie drugiej kości, w które wchodzi główka.'
  - id: chrzastka-stawowa
    name: Chrząstka stawowa
    text: 'Gładka, śliska warstwa na główce i panewce. Zmniejsza tarcie i amortyzuje wstrząsy; odżywia się mazią stawową.'
  - id: torebka-stawowa
    name: Torebka stawowa
    text: 'Szczelna, mocna otoczka zamykająca staw. Wytwarza maź stawową.'
  - id: jama-stawowa
    name: Jama stawowa z mazią
    text: 'Przestrzeń w stawie wypełniona lepką mazią – kości ślizgają się po sobie z minimalnym tarciem.'
  - id: wiezadla
    name: Więzadła
    text: 'Wytrzymałe pasma tkanki łącznej spinające kość z kością. Stabilizują staw.'
  - id: staw-zawiasowy
    name: Staw zawiasowy
    text: 'Np. łokciowy, kolanowy, stawy palców: zginanie i prostowanie w jednej płaszczyźnie.'
  - id: staw-kulisty
    name: Staw kulisty
    text: 'Np. barkowy i biodrowy: okrągła główka w panewce, ruch we wszystkich kierunkach.'
```

Spróbuj zaprojektować w myślach zawias, który wykona dziesiątki milionów ruchów przez 80 lat, zniesie ciężar biegnącego człowieka i nie zetrze się na pył. Staw w ludzkim ciele rozwiązuje ten problem po mistrzowsku:

- **Główka stawowa i panewka stawowa** – dopasowane do siebie końce dwóch kości (jedna jest wypukła, druga wklęsła).
- **Chrząstka stawowa** – niezwykle gładka, śliska warstwa pokrywająca główkę i panewkę; zmniejsza tarcie i amortyzuje wstrząsy.
- **Torebka stawowa** – szczelna, mocna otoczka zamykająca staw i produkująca płyn smarujący.
- **Jama stawowa wypełniona mazią stawową** – lepki płyn działający jak naturalny olej silnikowy; sprawia, że kości ślizgają się po sobie z minimalnym tarciem.
- **Więzadła** – bardzo wytrzymałe pasma tkanki łącznej spinające **kość z kością** na zewnątrz (a czasem i wewnątrz) stawu; trzymają staw w ryzach, żeby kości nie „wyskoczyły” na boki.

Kształt główki i panewki decyduje o tym, w ilu kierunkach możesz poruszać kończyną:
- **Staw zawiasowy** (np. łokieć, kolano, stawy palców) działa jak zawias w drzwiach – pozwala zginać i prostować kończynę w jednej płaszczyźnie.
- **Staw kulisty** (np. barkowy i biodrowy) ma okrągłą główkę w głębszej lub płytszej panewce – pozwala na ruch we wszystkie strony, jak drążek sterowy (możesz zakreślić całą ręką koło w powietrzu!).

```callout
kind: uwaga
title: 'Nie myl ścięgna z więzadłem!'
text: '**Więzadło** łączy **kość z kością** – wzmacnia i stabilizuje staw. **Ścięgno** łączy **mięsień z kością** – to mocna, nierozciągliwa „lina”, która przekazuje siłę skurczu mięśnia na kość. Łatwo wyczujesz palcami potężne **ścięgno Achillesa** z tyłu nad piętą – łączy mięsień łydki z kością piętową.'
```

## Mięśnie potrafią tylko ciągnąć – zasada pracy antagonistycznej

Aby zrozumieć, jak poruszamy rękami i nogami, wyobraź sobie linę przywiązaną do otwartych drzwi. Pociągając za linę, z łatwością zamkniesz drzwi. Ale spróbuj tą samą liną drzwi **popchnąć** – lina natychmiast zwiotczeje!

Dokładnie tak działają **mięśnie szkieletowe** (zbudowane z tkanki mięśniowej poprzecznie prążkowanej szkieletowej, podlegającej naszej woli). Włókna mięśniowe potrafią się aktywnie **skurczyć** (skrócić i pociągnąć kość za pośrednictwem ścięgna) albo **rozluźnić**, ale **nigdy nie potrafią odepchnąć kości**.

```scene
model: biologia/ramie-miesnie
title: Biceps i triceps – para, która ciągnie na zmianę
caption: 'Ramię z boku, przód w prawo – schemat. Limonkowa obwódka i strzałka oznaczają mięsień, który się kurczy i przez ścięgno ciągnie kość. Krótszy mięsień robi się grubszy.'
height: 480
start: steps
params: { widok: ramie, kat: 0, ruch: "", kubek: false, cieplo: false }
controls:
  - { id: kat, label: Zgięcie łokcia, type: slider, min: 0, max: 140, step: 1, value: 0, unit: "°" }
  - { id: kubek, label: Kubek w dłoni, type: toggle, value: false }
steps:
  - title: Ręka zwisa swobodnie
    text: 'Kość ramienna, dwie kości przedramienia i **staw łokciowy**. Z przodu ramienia leży **biceps** (mięsień dwugłowy), z tyłu – **triceps** (mięsień trójgłowy). Teraz oba są rozluźnione.'
    state: { kat: 0, ruch: "", kubek: false }
  - title: Ścięgna
    text: 'Mięśnie łączą się z kośćmi mocnymi, nierozciągliwymi **ścięgnami** (jasne linki). Ścięgno przenosi siłę skurczu na kość.'
    focus: sciegna
    state: { kat: 0, ruch: "", kubek: false }
  - title: Zginanie
    text: '**Biceps kurczy się** – skraca, grubieje i przez ścięgno ciągnie przedramię w górę. **Triceps się rozluźnia**, żeby nie stawiać oporu.'
    state: { kat: 120, ruch: zginanie, kubek: false }
  - title: Prostowanie
    text: 'Role się odwracają: **triceps kurczy się** i ciągnie za wyrostek kości łokciowej (za łokciem), więc przedramię opada. **Biceps się rozluźnia**.'
    state: { kat: 10, ruch: prostowanie, kubek: false }
  - title: Zawias w łokciu
    text: '**Staw łokciowy** to staw zawiasowy – przedramię zgina się i prostuje tylko w jednej płaszczyźnie.'
    focus: staw-lokciowy
    state: { kat: 70, ruch: "", kubek: false }
  - title: Twoja kolej – podnieś kubek
    text: 'Naciśnij w scenie **„Zegnij rękę”**, a potem **„Wyprostuj rękę”**. Możesz też przesuwać suwak. Patrz, który mięsień kurczy się przy każdym ruchu.'
    state: { kat: 0, ruch: "", kubek: true }
parts:
  - id: biceps
    name: Mięsień dwugłowy ramienia (biceps)
    text: 'Leży z przodu ramienia. Kurcząc się, zgina rękę w łokciu.'
  - id: triceps
    name: Mięsień trójgłowy ramienia (triceps)
    text: 'Leży z tyłu ramienia. Kurcząc się, prostuje rękę w łokciu – to antagonista bicepsa.'
  - id: sciegna
    name: Ścięgna
    text: 'Łączą mięsień z kością i przenoszą na nią siłę skurczu. Mięsień może przez nie tylko ciągnąć, nigdy pchać.'
  - id: staw-lokciowy
    name: Staw łokciowy
    text: 'Staw zawiasowy – zginanie i prostowanie w jednej płaszczyźnie.'
  - id: kosc-ramienna
    name: Kość ramienna
    text: 'Kość ramienia. Do niej i do łopatki przyczepiają się mięśnie ramienia.'
  - id: przedramie
    name: Kości przedramienia
    text: 'Kość promieniowa (z przodu) i łokciowa (z wyrostkiem za łokciem). Biceps ciągnie kość promieniową, triceps – łokciową.'
  - id: lopatka
    name: Łopatka
    text: 'Część obręczy barkowej. Przyczepiają się do niej górne ścięgna bicepsa i tricepsa.'
```

Skoro każdy mięsień działa tylko w jedną stronę, jak możemy najpierw zgiąć rękę w łokciu, a potem ją wyprostować? Przy każdym ruchomym stawie pracują **pary (lub grupy) mięśni o przeciwnym działaniu**, czyli **mięśnie antagonistyczne**:

- **Zginanie ręki w łokciu:** **mięsień dwugłowy ramienia (biceps)** z przodu ramienia **kurczy się** i ciągnie kość przedramienia w górę; w tym samym momencie leżący z tyłu **mięsień trójgłowy ramienia (triceps)** **rozluźnia się**, aby nie stawiać oporu.
- **Prostowanie ręki w łokciu:** role się odwracają – **triceps kurczy się** i ciągnie przedramię w dół, podczas gdy **biceps rozluźnia się**.

```callout
kind: definicja
title: 'Praca antagonistyczna mięśni'
text: '**Praca antagonistyczna** polega na tym, że jeden mięsień (lub grupa mięśni) kurczy się i powoduje ruch w jedną stronę (np. zginanie), a współpracujący z nim mięsień po przeciwnej stronie stawu w tym czasie się rozluźnia. Przy ruchu powrotnym (np. prostowaniu) mięśnie zamieniają się rolami.'
```

```steps
title: 'Co dzieje się w ciele, gdy podnosisz kubek ze stołu?'
steps:
  - icon: 1️⃣
    title: 'Rozkaz z układu nerwowego'
    text: 'Mózg wysyła impulsy elektryczne nerwami do włókien mięśnia dwugłowego ramienia (bicepsa).'
  - icon: 2️⃣
    title: 'Skurcz z użyciem energii'
    text: 'Włókna bicepsa skracają się, korzystając z energii uwolnionej w mitochondriach podczas oddychania komórkowego.'
  - icon: 3️⃣
    title: 'Pociągnięcie przez ścięgno'
    text: 'Ścięgno bicepsa przenosi siłę skurczu na kość przedramienia jak mocna lina.'
  - icon: 4️⃣
    title: 'Gładki ruch w stawie'
    text: 'Kości przedramienia obracają się płynnie w zawiasowym stawie łokciowym (dzięki śliskiej chrząstce i mazi), a rozluźniony triceps nie hamuje ruchu.'
  - icon: 5️⃣
    title: 'Odkładanie kubka'
    text: 'Gdy opuszczasz rękę, biceps stopniowo się rozluźnia, a kontrolowane prostowanie zapewnia skurcz tricepsa.'
done: 'Czynna i bierna część układu ruchu zadziałały razem!'
```

## Mięśnie jak wewnętrzne grzejniki – skąd bierze się ciepło?

Zauważ, co dzieje się na lekcji WF-u albo podczas szybkiego marszu jesienią: nawet jeśli na początku jest chłodno, po kilku minutach ruchu zdejmujesz bluzę, bo robi się gorąco. Dlaczego?

```scene
model: biologia/ramie-miesnie
title: Mięśnie jak grzejniki
caption: 'Zabarwienie mięśni i falki nad nimi pokazują umownie, ile ciepła już wytworzyły – to nie jest pomiar temperatury. Podział energii skurczu na ruch i ciepło – liczby z lekcji.'
height: 480
start: steps
params: { widok: ramie, kat: 0, ruch: "", cieplo: true, rozgrzanie: 0 }
controls:
  - { id: kat, label: Zgięcie łokcia, type: slider, min: 0, max: 140, step: 1, value: 0, unit: "°" }
steps:
  - title: Energia do skurczu
    text: 'Każdy skurcz zużywa energię z **oddychania komórkowego**. Panel po lewej pokazuje, na co ona idzie.'
    focus: energia
    state: { kat: 0, ruch: "", rozgrzanie: 0 }
  - title: Ruch to mniejsza część
    text: 'Tylko ok. **25–30%** tej energii porusza ręką. Aż **70–75%** od razu zamienia się w **ciepło** – jak w pracującym silniku.'
    focus: energia
    state: { kat: 0, ruch: "", rozgrzanie: 0 }
  - title: Rozgrzewka
    text: 'Naciśnij kilka razy **„Zegnij rękę”** i **„Wyprostuj rękę”**. Z każdym ruchem mięśnie wytwarzają więcej ciepła (zabarwienie i falki).'
    state: { kat: 0, ruch: "", rozgrzanie: 0 }
  - title: Po serii ćwiczeń
    text: 'Tak wyglądają mięśnie po wielu powtórzeniach: wytworzyły dużo ciepła. Krew rozniesie je po ciele – dlatego na WF-ie szybko robi się gorąco.'
    state: { kat: 120, ruch: zginanie, rozgrzanie: 0.85 }
  - title: Dreszcze
    text: 'Gdy marzniesz bez ruchu, mózg uruchamia **dreszcze**. Naciśnij **„Dreszcze”**: mięśnie drgają drobno i szybko, ręka zostaje w miejscu, a energia skurczów zamienia się w ciepło.'
    state: { kat: 0, ruch: "", rozgrzanie: 0 }
parts:
  - id: energia
    name: Energia skurczu
    text: 'Ok. 25–30% energii uwalnianej w pracującym mięśniu idzie na ruch, a ok. 70–75% zamienia się w ciepło.'
  - id: biceps
    name: Biceps
    text: 'Pracujący mięsień – przy każdym skurczu wytwarza ciepło.'
  - id: triceps
    name: Triceps
    text: 'Też wytwarza ciepło, gdy się kurczy – np. przy prostowaniu ręki albo podczas dreszczy.'
```

Do każdego skurczu mięśni potrzebna jest energia z **oddychania komórkowego**. Jednak mięsień nie zamienia całej tej energii w ruch mechaniczny – podobnie jak pracujący silnik samochodu czy laptop, mocno się nagrzewa! Zaledwie około **25–30% energii** uwalnianej w pracujących mięśniach idzie na sam ruch, a aż **70–75% zamienia się bezpośrednio w ciepło**.

Dla człowieka – organizmu stałocieplnego, który musi utrzymywać w głębi ciała około $36{,}6^\circ\text{C}$ – ta „cieplna” właściwość mięśni jest bezcenna:

- **Kiedy marzniesz bez ruchu**, mózg automatycznie uruchamia **dreszcze** (szczękanie zębami, drżenie mięśni). To drobne, szybkie, mimowolne skurcze mięśni szkieletowych, które nie przemieszczają ciała, lecz błyskawicznie zamieniają energię z pokarmu w ciepło, ogrzewając organizm od środka!
- **Kiedy podczas intensywnego sportu mięśnie wytwarzają nadmiar ciepła**, krew rozprowadza je ku powierzchni skóry (policzki czerwienieją), a gruczoły potowe wydzielają **pot**, który parując, odbiera nadmiar ciepła i chroni organizm przed przegrzaniem.

```callout
kind: zapamietaj
title: 'Ruch daje ciepło!'
text: 'Większość energii zużywanej podczas skurczu mięśni (ok. 70–75%) zamienia się w **ciepło**. Dlatego bieganie szybko rozgrzewa ciało, a na mrozie pojawiają się **dreszcze** – naturalny sposób układu ruchu na pomoc w utrzymaniu stałej temperatury ciała.'
```

## Ruch a zdrowie stawów, mięśni i kręgosłupa

Regularna aktywność fizyczna (dla nastolatków zaleca się średnio około **60 minut ruchu dziennie**) przynosi całemu układowi ruchu korzyści, których nie zastąpi żaden suplement:

- **Wzmacnia mięśnie i ścięgna** – regularnie obciążane włókna mięśniowe stają się grubsze i bardziej wytrzymałe, a silny „gorset mięśniowy” brzucha i grzbietu odciąża kręgosłup.
- **Odżywia chrząstkę stawową** – to fascynujący szczegół biologii: chrząstka w stawie nie ma własnych naczyń krwionośnych! Działa jak gąbka – podczas ruchu raz jest lekko ściskana, raz się rozpręża i w ten sposób „wsysa” składniki odżywcze z mazi stawowej. Długie siedzenie bez ruchu dosłownie „głodzi” stawy!
- **Chroni przed wadami postawy** – osłabione mięśnie pleców i nawykowe garbienie się nad biurkiem albo telefonem mogą prowadzić do **wad postawy**, takich jak **skolioza** (boczne skrzywienie kręgosłupa), **plecy okrągłe** (nadmierne wygięcie piersiowe) czy **płaskostopie**.

Jak chronić stawy i kręgosłup na co dzień?
1. Co 30–45 minut siedzenia wstań na 2–3 minuty, przeciągnij się i rozruszaj ramiona.
2. Trzymaj ekran telefonu wyżej – na linii wzroku – zamiast pochylać głowę głęboko w dół (głowa dorosłego waży ok. 5 kg, ale silnie pochylona obciąża szyję kilkukrotnie mocniej!).
3. Przed intensywnym sportem zawsze wykonaj **5–10 minut rozgrzewki**: rozgrzane mięśnie i lepiej nasmarowane stawy są znacznie mniej narażone na bolesne **skręcenie** (nadmierne rozciągnięcie lub naderwanie więzadeł) czy **zwichnięcie** (przemieszczenie główki poza panewkę).

```callout
kind: ciekawostka
title: 'Ile mięśni pracuje, gdy tylko się uśmiechasz?'
text: 'W całym ciele człowieka znajduje się ponad **600 mięśni szkieletowych**, które stanowią około 35–45% masy ciała. Nawet pozornie proste czynności wymagają zgranej orkiestry kilkunastu lub kilkudziesięciu mięśni – przy spokojnym kroku współpracuje ponad 200 mięśni, a na samej twarzy ponad 40 mięśni mimicznych odpowiada za uśmiech, zdziwienie i mruganie.'
```

## Ćwiczenia

```match
title: 'Połącz element układu ruchu z jego zadaniem'
pairs:
  - { left: 'chrząstka stawowa', right: 'gładka warstwa na końcach kości zmniejszająca tarcie i amortyzująca wstrząsy' }
  - { left: 'maź stawowa', right: 'lepki płyn w jamie stawowej smarujący i odżywiający staw' }
  - { left: 'ścięgno', right: 'mocne pasmo przyczepiające mięsień do kości' }
  - { left: 'więzadło', right: 'wytrzymała taśma łącząca kość z kością i stabilizująca staw' }
  - { left: 'staw kulisty', right: 'połączenie pozwalające na ruch w wielu płaszczyznach, np. w barku i biodrze' }
  - { left: 'dreszcze', right: 'mimowolne skurcze mięśni wytwarzające ciepło, gdy organizm marznie' }
```

```reveal
title: 'Zadanie 1 – mini-eksperyment na własnej ręce i nodze'
prompt: 'Połóż dłoń na przedniej stronie uda (mięsień czworogłowy uda), siedząc na krześle, i wyprostuj nogę w kolanie. Następnie zegnij ją mocno do tyłu i dotknij tylnej strony uda. a) Co czujesz pod dłonią przy prostowaniu, a co przy zginaniu kolana? b) Wyjaśnij, dlaczego pojedynczy mięsień nie mógłby jednocześnie zginać i prostować nogi w kolanie.'
hint: 'Przypomnij sobie porównanie mięśnia z liną przywiązaną do drzwi.'
answer: 'a) Przy prostowaniu nogi w kolanie napina się (twardnieje) mięsień z przodu uda, a mięsień z tyłu jest rozluźniony; przy mocnym zginaniu nogi do tyłu twardnieją mięśnie z tyłu uda, a przedni się rozluźnia. b) Mięsień potrafi **tylko ciągnąć** kość podczas skurczu – nigdy jej nie popycha. Dlatego do wykonywania ruchów w dwie przeciwne strony (zginania i prostowania) potrzebna jest para mięśni pracujących **antagonistycznie**.'
```

```reveal
title: 'Zadanie 2 – zimowy przystanek i bieg na rozgrzewkę'
prompt: 'Dwie osoby wyszły zimą na dwór w takich samych kurtkach. Pierwsza stała nieruchomo przez 15 minut i zaczęła się trząść z zimna, a druga przeszła szybkim krokiem 1,5 km i po dotarciu na miejsce była wyraźnie rozgrzana. Wyjaśnij oba zjawiska z punktu widzenia fizjologii mięśni.'
answer: 'Podczas skurczu mięśni większość energii uwalnianej w oddychaniu komórkowym (ok. 70–75%) zamienia się w **ciepło**. U osoby idącej szybkim krokiem intensywnie pracujące mięśnie nóg wytwarzały na bieżąco dużo ciepła, które rozgrzało całe ciało. U osoby stojącej bez ruchu organizm zaczął tracić ciepło do otoczenia, więc układ nerwowy uruchomił **dreszcze** – szybkie, mimowolne skurcze mięśni, których celem jest wyprodukowanie ciepła i utrzymanie stałej temperatury ciała.'
```

## Sprawdź się

```quiz
title: 'Quiz: mięśnie, ścięgna i stawy'
questions:
  - question: 'Czym różni się ścięgno od więzadła?'
    options:
      - text: 'Ścięgno łączy mięsień z kością, a więzadło łączy kość z kością i stabilizuje staw.'
        correct: true
      - text: 'Więzadło łączy mięsień z kością, a ścięgno łączy dwie kości w czaszce.'
        feedback: 'Jest dokładnie odwrotnie – pamiętaj o ścięgnie Achillesa łączącym mięsień łydki z kością piętową!'
      - text: 'Oba słowa oznaczają dokładnie tę samą strukturę.'
        feedback: 'Ścięgna i więzadła pełnią różne zadania w układzie ruchu.'
  - question: 'Co dzieje się z bicepsem i tricepsem podczas PROSTOWANIA zgiętej ręki w łokciu?'
    options:
      - text: 'Triceps się kurczy, a biceps się rozluźnia.'
        correct: true
      - text: 'Biceps się kurczy, a triceps się rozluźnia.'
        feedback: 'Skurcz bicepsa zgina rękę w łokciu – do jej wyprostowania musi się skurczyć leżący z tyłu triceps!'
      - text: 'Biceps wypycha kość przedramienia w dół, bez udziału tricepsa.'
        feedback: 'Mięsień nigdy nie potrafi popychać kości – potrafi jedynie ciągnąć!'
    explanation: 'Biceps jest zginaczem łokcia, a triceps jego prostownikiem – działają antagonistycznie.'
  - question: 'Która para stawów to wyłącznie stawy KULISTE, umożliwiające ruch w wielu kierunkach?'
    options:
      - text: 'staw barkowy i staw biodrowy'
        correct: true
      - text: 'staw łokciowy i staw kolanowy'
        feedback: 'Łokieć i kolano to stawy zawiasowe – poruszają się głównie w jednej płaszczyźnie (zginanie i prostowanie).'
      - text: 'szwy czaszki i staw barkowy'
        feedback: 'Szwy czaszki to połączenia nieruchome, a nie stawy!'
  - question: 'Dlaczego w mroźny dzień u marznącej osoby pojawiają się dreszcze?'
    options:
      - text: 'Są to mimowolne, szybkie skurcze mięśni szkieletowych, które uwalniają energię w postaci ciepła i pomagają utrzymać stałą temperaturę ciała.'
        correct: true
      - text: 'Krew zamarza w tętnicach i wprawia kości w drganie.'
        feedback: 'Krew w organizmie nie zamarza przy dreszczach – to celowa reakcja mięśni kierowana przez mózg, żeby wyprodukować ciepło.'
      - text: 'Mięśnie kurczą się wyłącznie po to, aby zmusić człowieka do pójścia do domu.'
        feedback: 'Dreszcze mają konkretny cel fizjologiczny – produkcję ciepła podczas skurczów włókien mięśniowych.'
  - question: 'Zaznacz WSZYSTKIE poprawne stwierdzenia o stawach i aktywności fizycznej.'
    multiple: true
    options:
      - text: 'Maź stawowa zmniejsza tarcie w stawie i odżywia chrząstkę stawową.'
        correct: true
      - text: 'Regularny ruch wzmacnia mięśnie grzbietu i brzucha, co pomaga zapobiegać wadom postawy.'
        correct: true
      - text: 'Rozgrzewka przed sportem zmniejsza ryzyko skręceń i urazów mięśni.'
        correct: true
      - text: 'Długotrwałe siedzenie bez ruchu jest najzdrowsze dla chrząstki stawowej, bo pozwala jej odpocząć.'
        feedback: 'Chrząstka stawowa nie ma własnych naczyń krwionośnych – właśnie ruch sprawia, że pobiera substancje odżywcze z mazi stawowej!'
```

## Podsumowanie

- Kości łączą się ze sobą na trzy sposoby: **nieruchomo** (szwy czaszki), **półruchomo** (chrząstki między kręgami) i **ruchomo** (**stawy**).
- **Staw** tworzą główka i panewka pokryte gładką **chrząstką stawową**, szczelna torebka z **mazią stawową** oraz stabilizujące go **więzadła** (np. staw zawiasowy w kolanie i łokciu, staw kulisty w barku i biodrze).
- Mięśnie szkieletowe (przyczepione do kości **ścięgnami**) potrafią wyłącznie **ciągnąć**, dlatego pracują **antagonistycznie** (np. biceps zgina łokieć, a triceps go prostuje).
- Podczas pracy mięśni większość energii z oddychania komórkowego (ok. 70–75%) zamienia się w **ciepło** – dlatego ruch rozgrzewa, a na mrozie pojawiają się **dreszcze**.
- Regularna aktywność fizyczna, przerwy od siedzenia, ergonomiczna postawa i rozgrzewka chronią stawy, wzmacniają mięśnie i zapobiegają **wadom postawy**.
