---
title: "Reakcja jądrowa a reakcja chemiczna"
requirements: ["3.5"]
minutes: 45
status: szkic
goals:
  - 'wskażesz najważniejsze różnice między reakcją chemiczną a reakcją jądrową,'
  - 'podasz przykłady reakcji jądrowych zachodzących naturalnie w przyrodzie (w Słońcu, gwiazdach i skorupie Ziemi),'
  - 'omówisz najważniejsze zastosowania przemian jądrowych przez człowieka oraz przygotujesz krótką, rzetelną prezentację na wybrany temat.'
keywords: [reakcja jądrowa, reakcja chemiczna, fuzja jądrowa, rozszczepienie jądra, promieniotwórczość, elektrownia jądrowa, radioterapia, datowanie radiowęglowe]
---

## Dlaczego alchemikom nigdy nie udało się zrobić złota?

Przez ponad tysiąc lat alchemicy w tajemnych pracowniach próbowali zamienić tani ołów w czyste złoto. Topili metale w rozgrzanych piecach, zalewali je żrącymi kwasami, destylowali, mieszali z siarką i rtęcią. Odkryli przy tym mnóstwo cennych substancji i naczyń laboratoryjnych, ale złota z ołowiu nie wyprodukowali nigdy.

Dlaczego? Bo wszystko, co robili w swoich kolbach i piecach, to były **reakcje chemiczne**. A w reakcji chemicznej atomy tylko zamieniają się partnerami i przestawiają zewnętrzne elektrony – **ich jądra pozostają całkowicie nietknięte!** Ołów ma w jądrze $82$ protony, złoto ma $79$ protonów. Żaden palnik ani kwas nie potrafi wybić z jądra ołowiu trzech protonów.

A jednak we wszechświecie zamiana jednych pierwiastków w drugie dzieje się na potęgę! Codziennie we wnętrzu Słońca setki milionów ton wodoru zamieniają się w hel – i właśnie dzięki temu na Ziemi świeci słońce, wieje wiatr i rosną rośliny. To jednak zupełnie inny świat przemian: **reakcje jądrowe**.

## Dwa światy przemian: chemiczna kontra jądrowa

Porównajmy te dwa rodzaje przemian obok siebie. Różnica leży w tym, **która część atomu bierze udział w zmianie**.

```scene
model: chemia/budowa-atomu-i-izotopy
title: Co wolno zmienić w reakcji chemicznej, a co w jądrowej?
caption: 'W krokach o reakcji chemicznej liczniki jądra są zablokowane, w krokach o reakcji jądrowej – odblokowane. Model umowny: nie zachowuje skali.'
height: 440
params: { protony: 11, neutrony: 12, elektrony: 11, zablokuj: jadro }
controls:
  - id: wyroznij
    label: Wyróżnij
    type: choice
    value: nic
    options:
      - { value: nic, label: wszystko }
      - { value: protony, label: protony }
      - { value: neutrony, label: neutrony }
      - { value: elektrony, label: elektrony }
steps:
  - title: Atom sodu przed reakcją chemiczną
    text: 'Obojętny atom sodu ${}^{23}_{11}\text{Na}$: jądro z $11$ protonów i $12$ neutronów oraz $11$ elektronów w chmurze.'
    state: { protony: 11, neutrony: 12, elektrony: 11, zablokuj: jadro, wyroznij: nic }
  - title: Po reakcji chemicznej
    text: 'Sód przereagował – na przykład z chlorem, tworząc sól. Zmieniła się **chmura elektronowa**: ubył jeden elektron. Jądro jest dokładnie takie samo, więc to nadal sód.'
    state: { protony: 11, neutrony: 12, elektrony: 10, zablokuj: jadro, wyroznij: elektrony }
  - title: Marzenie alchemika
    text: 'Kliknij **+** albo **−** przy protonach. Nic się nie dzieje: żaden piec ani kwas nie sięga jądra. Dlatego reakcją chemiczną nie da się zamienić jednego pierwiastka w drugi.'
    state: { protony: 11, neutrony: 12, elektrony: 10, zablokuj: jadro, wyroznij: protony }
  - title: Reakcja jądrowa – jądro przed przemianą
    text: 'Teraz inny świat. To promieniotwórczy węgiel ${}^{14}_{6}\text{C}$: $6$ protonów i $8$ neutronów. Jego jądro samo się zmieni.'
    state: { protony: 6, neutrony: 8, elektrony: 6, zablokuj: nic, wyroznij: nic }
  - title: Reakcja jądrowa – jądro po przemianie
    text: 'Jeden neutron zamienił się w proton. W jądrze jest teraz $7$ protonów i $7$ neutronów – to już **azot** ${}^{14}_{7}\text{N}$. Zmieniło się samo jądro, więc powstał inny pierwiastek.'
    state: { protony: 7, neutrony: 7, elektrony: 7, zablokuj: nic, porownaj: C-14, wyroznij: nic }
  - title: Twoja kolej
    text: 'Jądro jest odblokowane. Zmieniaj liczbę protonów i czytaj nazwę pierwiastka. Której cząstki trzeba dodać albo ująć, żeby z tlenu zrobić fluor, a której – żeby zrobić inny izotop tlenu?'
    state: { protony: 8, neutrony: 8, elektrony: 8, zablokuj: nic, wyroznij: nic }
parts:
  - id: jadro
    name: Jądro atomowe
    text: 'Maleńkie centrum atomu zbudowane z protonów i neutronów. Skupia prawie całą masę atomu i zawsze ma ładunek dodatni.'
  - id: chmura
    name: Chmura elektronowa
    text: 'Obszar wokół jądra, w którym przebywają elektrony. Niebieskie kropki pokazują tylko, **ile** ich jest – elektron nie ma wyznaczonego toru. Chmura jest gęstsza bliżej jądra.'
  - id: proton
    name: Protony
    text: 'Różowe kulki w jądrze, każda o ładunku $+1$. Przyciski zmieniają ich liczbę – a razem z nią pierwiastek.'
  - id: neutron
    name: Neutrony
    text: 'Szare kulki w jądrze, ładunek $0$. Dodają masy i pomagają utrzymać protony razem, ale nie zmieniają ani ładunku, ani pierwiastka.'
  - id: elektron
    name: Elektrony
    text: 'Niebieskie kropki w chmurze, każda o ładunku $-1$. Tylko ich liczbę atom zmienia w zjawiskach chemicznych.'
```

| Cecha przemiany | Reakcja chemiczna | Reakcja jądrowa (przemiana jądrowa) |
|---|---|---|
| **Co się zmienia w atomie?** | wyłącznie **chmury elektronowe** (elektrony i połączenia między atomami) | samo **jądro atomowe** (zmienia się liczba protonów lub neutronów) |
| **Czy powstają nowe pierwiastki?** | **Nie!** Z węgla i tlenu powstaje związek ($\text{CO}_2$), ale atomy nadal są węglem i tlenem | **Tak!** Bardzo często powstają atomy **zupełnie innych pierwiastków** lub innych izotopów |
| **Ile energii się uwalnia lub pochłania?** | stosunkowo niewiele (np. płomień zapałki, spalanie gazu w kuchence) | **miliony razy więcej** w przeliczeniu na tę samą masę materii! |
| **Czy zależy od temperatury lub rozdrobnienia?** | tak – podgrzanie lub rozdrobnienie zwykle przyspiesza reakcję chemiczną | rozpady naturalne zachodzą w swoim stałym tempie – zwykły piec ich nie zatrzyma ani nie przyspieszy |
| **Przykłady** | spalanie drewna, rdzewienie żelaza, trawienie pokarmu, pieczenie ciasta | świecenie Słońca (wodór $\rightarrow$ hel), praca reaktora jądrowego, naturalny rozpad ${}^{14}_{6}\text{C}$ w ${}^{14}_{7}\text{N}$ |

```callout
kind: definicja
title: Reakcja jądrowa
text: '**Reakcja jądrowa** to przemiana, w której zmienia się skład lub stan **jądra atomowego** (liczba protonów lub neutronów). W jej wyniku powstają inne jądra atomowe – często należące do zupełnie innych pierwiastków chemicznych – a procesowi towarzyszą olbrzymie ilości energii oraz emisja promieniowania.'
```

Skąd bierze się ta oszałamiająca różnica w energii? Wiązania elektronowe, które przestawiają się podczas spalania węgla, są jak słabe rzepy – łatwo je rozerwać i łatwo skleić. Natomiast protony i neutrony w jądrze trzymają się razem dzięki najpotężniejszej sile w przyrodzie (oddziaływaniu jądrowemu). Zmiana układu jądra uwalnia gigantyczną porcję energii: zaledwie **1 gram paliwa jądrowego** (tyle co mała tabletka) może dostarczyć tyle energii cieplnej, co spalenie około **2–3 ton węgla kamiennego**!

## Trzy główne oblicza przemian jądrowych

W przyrodzie i technice spotykamy przede wszystkim trzy typy reakcji jądrowych:

```steps
title: Jak mogą się zmieniać jądra atomowe?
steps:
  - icon: ☀️
    title: '1. Synteza (fuzja) jądrowa – łączenie lekkich jąder'
    text: 'Dwa bardzo lekkie jądra (np. izotopy wodoru) w ekstremalnej temperaturze zderzają się tak mocno, że łączą się w cięższe jądro (np. helu ${}^{4}_{2}\text{He}$). Przy okazji wydziela się ogromna energia – dokładnie tak świecą Słońce i gwiazdy!'
  - icon: ⚡
    title: '2. Rozszczepienie jądra – dzielenie ciężkiego jądra'
    text: 'Bardzo ciężkie jądro (np. uranu ${}^{235}_{92}\text{U}$) po pochłonięciu neutronu pęka na dwa lżejsze jądra i wyrzuca kolejne neutrony oraz mnóstwo ciepła. Te neutrony mogą rozszczepić następne jądra – powstaje **reakcja łańcuchowa**, kontrolowana w elektrowniach jądrowych.'
  - icon: ☢️
    title: '3. Naturalny rozpad promieniotwórczy'
    text: 'Niektóre jądra są niestabilne (mają za dużo neutronów albo są za ciężkie). Samorzutnie wypromieniowują cząstki lub energię, zamieniając się w stabilniejsze jądro innego pierwiastka – tak np. promieniotwórczy węgiel ${}^{14}_{6}\text{C}$ powoli zamienia się w stabilny azot ${}^{14}_{7}\text{N}$.'
done: Jasne!
```

Dwie z tych przemian prześledź nukleon po nukleonie.

```scene
model: fizyka/rozpad-jadra
title: Naturalny rozpad węgla-14
caption: 'Nukleony ułożyliśmy płasko, żeby każdy było widać: protony są różowe, neutrony szare. Wylatujący elektron jest powiększony. Przycisk „rozpad β⁻” to nazwa tej przemiany używana przez fizyków.'
height: 440
params: { widok: rozpad, jadro: C-14, wykonane: 0 }
controls:
  - id: jadro
    label: Jądro
    type: choice
    value: C-14
    options:
      - { value: C-14, label: węgiel-14 }
      - { value: H-3, label: tryt }
steps:
  - title: Węgiel-14 przed rozpadem
    text: 'Jądro ${}^{14}_{6}\text{C}$: $6$ protonów i $8$ neutronów. Jest niestabilne – prędzej czy później samo się zmieni.'
    state: { jadro: C-14, wykonane: 0 }
  - title: Neutron zmienia się w proton
    text: 'Jeden neutron (w obwódce) zamienił się w proton, a z jądra wyleciał elektron. Protonów jest teraz $7$ – powstał azot ${}^{14}_{7}\text{N}$.'
    state: { jadro: C-14, wykonane: 1 }
  - title: Co się zgadza po obu stronach?
    text: 'Kulek w jądrze jest nadal $14$ – zmienił się tylko rodzaj jednej z nich. Dlatego górna liczba zostaje, a dolna rośnie o $1$.'
    focus: zapis
    state: { jadro: C-14, wykonane: 1 }
  - title: Azot-14 jest trwały
    text: 'Kliknij dowolny przycisk przemiany. Nic się nie stanie: azot-14 to jądro stabilne i nie rozpada się dalej.'
    state: { jadro: C-14, wykonane: 1 }
  - title: Twoja kolej
    text: 'To tryt ${}^{3}_{1}\text{H}$ – promieniotwórczy izotop wodoru. Zanim klikniesz przycisk, przewidź: ile protonów będzie miało nowe jądro i jaki to pierwiastek?'
    state: { jadro: H-3, wykonane: 0 }
parts:
  - id: proton
    name: Protony
    text: 'Różowe kulki. W tej przemianie przybywa jeden proton, więc zmienia się pierwiastek.'
  - id: neutron
    name: Neutrony
    text: 'Szare kulki. Jeden z nich zamienia się w proton.'
  - id: liczniki
    name: Liczniki Z, N, A
    text: 'Skład jądra policzony z rysunku: $Z$ – protony, $N$ – neutrony, $A$ – wszystkie razem.'
  - id: zapis
    name: Zapis przemiany
    text: 'Po lewej jądro przed przemianą, po prawej nowe jądro i wyrzucona cząstka.'
  - id: czastka
    name: Wyrzucona cząstka
    text: 'Elektron, który powstał w jądrze w chwili przemiany neutronu w proton. To nie jest elektron z chmury elektronowej.'
  - id: przemiany
    name: Przyciski przemian
    text: 'Działa tylko ta przemiana, której dane jądro naprawdę ulega. Jądro trwałe nie reaguje na żaden przycisk.'
```

```scene
model: fizyka/reaktor-jadrowy
title: Rozszczepienie jądra uranu-235
caption: 'W jądrze uranu widać wszystkie 235 nukleonów. Model nie zachowuje skali, a neutrony są powiększone.'
height: 440
params: { widok: rozszczepienie, etap: przed, produkty: 3n }
controls:
  - id: produkty
    label: Na co pęka jądro
    type: choice
    value: 3n
    options:
      - { value: 3n, label: 'bar, krypton i 3 neutrony' }
      - { value: 2n, label: 'bar, krypton i 2 neutrony' }
steps:
  - title: Neutron leci w stronę jądra
    text: 'To ciężkie jądro uranu ${}^{235}_{92}\text{U}$: $92$ protony i $143$ neutrony. Z lewej nadlatuje pojedynczy neutron.'
    state: { etap: przed, produkty: 3n }
  - title: Jądro pęka
    text: 'Jądro pochłonęło neutron, wydłużyło się i pękło na **dwa lżejsze jądra** – tu bar i krypton, czyli zupełnie inne pierwiastki. Wyleciały też $3$ nowe neutrony.'
    state: { etap: po, produkty: 3n }
  - title: Nic nie zginęło
    text: 'Policz pod równaniem: nukleonów po obu stronach jest tyle samo, protonów też. Przestawiły się między jądrami, ale żaden nie zniknął.'
    focus: bilans
    state: { etap: po, produkty: 3n }
  - title: Początek reakcji łańcuchowej
    text: 'Każdy z nowych neutronów może trafić w następne jądro uranu i je rozszczepić. Tak powstaje **reakcja łańcuchowa**, którą w elektrowni jądrowej trzyma się pod kontrolą.'
    focus: neutrony
    state: { etap: po, produkty: 3n }
  - title: Nie zawsze tak samo
    text: 'Inne jądro uranu może pęknąć trochę inaczej – na przykład uwolnić $2$ neutrony zamiast $3$. Zawsze jednak powstają jądra innych pierwiastków.'
    state: { etap: po, produkty: 2n }
parts:
  - id: paliwo
    name: Jądro uranu i jego fragmenty
    text: 'Przed przemianą jedno ciężkie jądro uranu-235, po niej dwa lżejsze jądra innych pierwiastków.'
  - id: neutrony
    name: Neutrony
    text: 'Jeden neutron wywołuje rozszczepienie, a z pękającego jądra wylatują $2$ albo $3$ nowe.'
  - id: bilans
    name: Równanie przemiany
    text: 'Zapis reakcji z sumami: liczba nukleonów i liczba protonów po obu stronach strzałki są równe.'
```

```callout
kind: ciekawostka
title: 'Jesteśmy zrobieni z gwiezdnego pyłu!'
text: 'Po narodzinach Wszechświata istniały prawie wyłącznie najprostsze pierwiastki: wodór i hel. Wszystkie cięższe pierwiastki – węgiel w Twoich mięśniach, wapń w kościach, tlen w powietrzu, żelazo we krwi – zostały „wykute” właśnie w **reakcjach syntezy jądrowej** wewnątrz dawnych gwiazd i rozrzucone w kosmos podczas ich wybuchów!'
```

## Gdzie zachodzą reakcje jądrowe w przyrodzie?

Wbrew obiegowemu przekonaniu zjawiska jądrowe nie są wynalazkiem człowieka – towarzyszą nam od zawsze i bez nich Ziemia byłaby zamarzniętą, martwą skałą.

- **Słońce i wszystkie gwiazdy** – to gigantyczne naturalne reaktory fuzji jądrowej. W jądrze Słońca w temperaturze około 15 milionów stopni Celsjusza wodór łączy się w hel, wysyłając w kosmos światło i ciepło.
- **Wnętrze i skorupa Ziemi** – w ziemskich skałach naturalnie występują niewielkie ilości promieniotwórczych izotopów (np. uranu, toru i potasu-40). Ich powolne rozpady ogrzewają głębokie warstwy planety, napędzają ruch płyt tektonicznych i utrzymują płynne jądro Ziemi, które daje nam ochronne pole magnetyczne!
- **Górna atmosfera Ziemi** – promieniowanie kosmiczne zderza się z jądrami azotu w powietrzu i nieustannie tworzy niewielkie ilości promieniotwórczego izotopu węgla ${}^{14}_{6}\text{C}$, który trafia do roślin i organizmów żywych.

## Jak człowiek korzysta z reakcji jądrowych?

Odkrycie promieniotwórczości pod koniec XIX wieku otworzyło ludziom dostęp do zupełnie nowych technologii – zarówno niezwykle pożytecznych, jak i wymagających ogromnej odpowiedzialności.

```timeline
title: Kamienie milowe wiedzy o jądrze atomowym
events:
  - year: 1896
    label: 'Henri Becquerel – odkrycie promieniotwórczości'
    text: 'Francuski fizyk przypadkowo zauważa, że sole uranu zaczerniają kliszę fotograficzną nawet w ciemnej szufladzie – same z siebie wysyłają niewidzialne promieniowanie.'
  - year: 1898
    label: 'Maria Skłodowska-Curie i Piotr Curie – polon i rad'
    text: 'Polska uczona wspólnie z mężem bada promieniotwórcze rudy, wprowadza sam termin „promieniotwórczość” i odkrywa dwa nowe pierwiastki: polon (nazwany na cześć Polski!) oraz rad.'
  - year: 1938
    label: 'Odkrycie rozszczepienia uranu'
    text: 'Otto Hahn, Fritz Strassmann, Lise Meitner i Otto Frisch odkrywają i wyjaśniają, że jądro uranu może pęknąć na dwa lżejsze jądra, uwalniając gigantyczną energię.'
  - year: 1954
    label: 'Pierwsze elektrownie jądrowe i medycyna nuklearna'
    text: 'W latach 50. ruszają pierwsze elektrownie produkujące prąd z rozszczepienia jądrowego, a izotopy promieniotwórcze zaczynają ratować pacjentów w szpitalach.'
```

Najważniejsze współczesne zastosowania reakcji jądrowych:

1. **Elektrownie jądrowe** – kontrolowane rozszczepienie jąder uranu ogrzewa wodę do postaci pary, która kręci turbiną i wytwarza prąd elektryczny. Wielką zaletą jest brak spalania węgla czy gazu (brak dymu i niemal zerowa emisja $\text{CO}_2$ podczas pracy elektrowni) oraz ogromna wydajność. Wyzwaniem pozostają bardzo wysokie koszty budowy, rygorystyczne procedury bezpieczeństwa oraz bezpieczne, wieloletnie składowanie odpadów promieniotwórczych.
2. **Medycyna nuklearna i radioterapia** – bezpieczne, maleńkie dawki izotopów promieniotwórczych pozwalają zajrzeć do wnętrza organizmu i wykryć choroby tarczycy, serca czy nowotwory na bardzo wczesnym etapie (np. badania scyntygraficzne i PET). Silniejsze, precyzyjnie wycelowane wiązki promieniowania służą w **radioterapii** do niszczenia komórek nowotworowych oraz do sterylizacji jednorazowych strzykawek i bandaży.
3. **Datowanie radiowęglowe (${}^{14}\text{C}$)** – za życia każdy organizm pobiera z pokarmem niewielką, stałą porcję izotopu ${}^{14}_{6}\text{C}$. Po śmierci organizmu dopływ się kończy, a ${}^{14}_{6}\text{C}$ powoli rozpada się w azot (połowa znika po ok. 5730 latach). Mierząc, ile węgla-14 zostało w starych kościach, drewnie lub papirusie, archeolodzy potrafią bardzo dokładnie ustalić ich wiek (nawet do 50 tysięcy lat!).
4. **Przemysł i codzienne bezpieczeństwo** – mikroskopijne, dobrze osłonięte źródła izotopu ameryku-241 pracują w jonizacyjnych **czujnikach dymu**; promieniowanie pozwala też prześwietlać spawy w rurociągach i mierzyć grubość blach w fabrykach bez ich dotykania.

```callout
kind: uwaga
title: 'Energia jądrowa wymaga szacunku i wiedzy'
text: 'Reakcje jądrowe niosą wielkie korzyści (czysta energia, leczenie nowotworów), ale także realne zagrożenia: promieniowanie jonizujące w dużych dawkach uszkadza komórki, a awarie reaktorów (np. w Czarnobylu w 1986 r.) lub broń jądrowa mają tragiczne skutki. Dlatego każda technologia jądrowa podlega ścisłej kontroli międzynarodowej i wielostopniowym zabezpieczeniom.'
```

## Warsztat badacza: wyszukaj, przetwórz i zaprezentuj!

```callout
kind: wskazowka
title: 'Mini-zadanie badawcze (zgodne z wymaganiami podstawy programowej)'
text: 'Wybierz **jedno** zagadnienie: (1) jak działa datowanie radiowęglowe ${}^{14}\text{C}$, (2) jak w medycynie wykorzystuje się izotopy promieniotwórcze, (3) jak powstaje prąd w elektrowni jądrowej, albo (4) nad czym pracują naukowcy w projektach fuzji jądrowej na Ziemi (np. ITER). Wyszukaj informacje w co najmniej dwóch wiarygodnych źródłach naukowych (np. strona Państwowej Agencji Atomistyki, instytutu fizyki, encyklopedii naukowej) i przygotuj 3-minutową prezentację lub jednostronicowy plakat z trzema blokami: **Jak to działa?**, **Jakie daje korzyści?**, **Jakie ma ograniczenia lub wymogi bezpieczeństwa?**'
```

## Ćwiczenia praktyczne

```match
title: Połącz zjawisko lub urządzenie z rodzajem przemiany i mechanizmem
pairs:
  - { left: 'Świecenie Słońca', right: 'reakcja jądrowa – fuzja (łączenie) lekkich jąder wodoru w hel' }
  - { left: 'Praca reaktora elektrowni jądrowej', right: 'reakcja jądrowa – kontrolowane rozszczepienie ciężkich jąder uranu' }
  - { left: 'Datowanie starego drewna metodą ¹⁴C', right: 'reakcja jądrowa – naturalny rozpad promieniotwórczy węgla-14' }
  - { left: 'Spalanie węgla w piecu', right: 'reakcja chemiczna – jądra węgla i tlenu pozostają niezmienione' }
  - { left: 'Rdzewienie żelaznego gwoździa', right: 'reakcja chemiczna – zmieniają się wyłącznie połączenia elektronowe między atomami' }
```

```reveal
title: Zadanie 1 – Czy da się zamienić rtęć w złoto?
prompt: 'Współcześni fizycy naprawdę potrafią w akceleratorach cząstek zamienić atomy rtęci ($Z = 80$) w atomy złota ($Z = 79$), ale koszt uzyskania jednego grama takiego złota jest miliony razy wyższy niż jego cena u jubilera. Wyjaśnij: a) Czy jest to reakcja chemiczna, czy jądrowa? b) Co dokładnie musi się zmienić w jądrze atomu rtęci, żeby stał się atomem złota?'
answer: 'a) To jest **reakcja jądrowa**, ponieważ powstaje zupełnie inny pierwiastek chemiczny. b) Jądro rtęci ma $80$ protonów, a jądro złota ma $79$ protonów – w jądrze rtęci musi więc **zmniejszyć się liczba protonów o $1$** (z $80$ na $79$). W żadnej reakcji chemicznej nie da się tego osiągnąć.'
```

```reveal
title: Zadanie 2 – Spalanie gazu kontra elektrownia jądrowa
prompt: 'Elektrownia węglowa i elektrownia jądrowa mają podobny koniec łańcucha produkcji prądu: gorąca para wodna obraca turbinę połączoną z generatorem. Czym jednak zasadniczo różni się źródło ciepła w obu elektrowniach? Podaj jedną zaletę i jedno wyzwanie energetyki jądrowej.'
answer: 'W elektrowni węglowej ciepło pochodzi z **reakcji chemicznej** (spalania węgla z tlenem, z emisją $\text{CO}_2$ i pyłów), natomiast w elektrowni jądrowej ciepło powstaje w **reakcji jądrowej** (kontrolowanym rozszczepieniu ciężkich jąder, np. uranu). **Przykładowa zaleta:** brak spalania paliw kopalnych i bardzo niska emisja gazów cieplarnianych podczas produkcji prądu oraz ogromna wydajność małej masy paliwa. **Przykładowe wyzwanie:** konieczność bezpiecznego składowania odpadów promieniotwórczych oraz wysokie koszty budowy i rygorystycznego zabezpieczenia reaktora.'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: reakcja jądrowa a reakcja chemiczna'
questions:
  - question: 'Co odróżnia reakcję jądrową od reakcji chemicznej?'
    options:
      - text: 'w reakcji jądrowej zmieniają się jądra atomowe (mogą powstawać inne pierwiastki), a w chemicznej jądra pozostają nietknięte'
        correct: true
      - text: 'w reakcji chemicznej powstają nowe pierwiastki, a w jądrowej tylko nowe cząsteczki'
        feedback: 'Jest dokładnie odwrotnie! Nowe pierwiastki powstają w reakcjach jądrowych, a w chemicznych tylko nowe połączenia tych samych pierwiastków.'
      - text: 'reakcje chemiczne wydzielają miliony razy więcej energii niż jądrowe'
        feedback: 'To reakcje jądrowe uwalniają miliony razy większe porcje energii z tej samej masy substancji.'
      - text: 'reakcje jądrowe zachodzą wyłącznie w laboratoriach zbudowanych przez człowieka'
        feedback: 'Reakcje jądrowe zachodzą naturalnie w Słońcu, gwiazdach, skorupie ziemskiej i górnej atmosferze!'
  - question: 'Jaki rodzaj przemiany jest źródłem światła i ciepła wysyłanego przez Słońce?'
    options:
      - text: 'synteza (fuzja) jądrowa lekkich jąder wodoru w jądra helu'
        correct: true
      - text: 'spalanie wodoru w tlenie, czyli zwykła reakcja chemiczna'
        feedback: 'W kosmosie wokół Słońca nie ma atmosfery tlenowej, a chemiczne spalanie wyczerpałoby paliwo Słońca w kilka tysięcy lat, a nie w miliardy!'
      - text: 'rozszczepienie ciężkich jąder uranu'
        feedback: 'Rozszczepienie uranu wykorzystujemy w elektrowniach jądrowych na Ziemi; w Słońcu lekkie jądra wodoru łączą się (fuzja).'
      - text: 'parowanie gorącej wody z powierzchni Słońca'
        feedback: 'Na Słońcu nie ma wody w stanie ciekłym – jest niezwykle gorąca plazma wodorowo-helowa.'
  - question: 'Do czego archeolodzy wykorzystują naturalny rozpad promieniotwórczego izotopu węgla ¹⁴C?'
    options:
      - text: 'do określania wieku dawnych szczątków organicznych (np. drewna, kości, tkanin)'
        correct: true
      - text: 'do wytwarzania prądu elektrycznego na wykopaliskach'
        feedback: 'Ilość ¹⁴C w organizmach jest mikroskopijna – nie nadaje się do zasilania, służy jako precyzyjny „zegar” historyczny.'
      - text: 'do zamiany glinianych naczyń w złoto'
        feedback: 'Rozpad węgla-14 zamienia go powoli w azot-14, nie ma nic wspólnego ze złotem.'
      - text: 'do oczyszczania wykopanych monet z rdzy'
        feedback: 'Datowanie radiowęglowe pozwala zmierzyć wiek próbek organicznych, a nie czyścić metale.'
  - question: 'Które z poniższych procesów są przykładami reakcji CHEMICZNYCH, a NIE jądrowych? (Zaznacz wszystkie poprawne.)'
    multiple: true
    options:
      - text: 'spalanie gazu ziemnego w kuchence'
        correct: true
      - text: 'kwaśnienie mleka i pieczenie chleba'
        correct: true
      - text: 'rozszczepienie jąder uranu w reaktorze jądrowym'
        feedback: 'To reakcja jądrowa – pękają same jądra atomowe uranu.'
      - text: 'łączenie jąder wodoru w hel we wnętrzu gwiazd'
        feedback: 'To reakcja syntezy (fuzji) jądrowej.'
  - question: 'Które zastosowanie reakcji jądrowych i izotopów promieniotwórczych jest bezpośrednio związane z ochroną zdrowia ludzi?'
    options:
      - text: 'diagnostyka obrazowa narządów, radioterapia nowotworów i sterylizacja sprzętu medycznego'
        correct: true
      - text: 'zwykłe gotowanie wody na palniku gazowym'
        feedback: 'Palnik gazowy wykorzystuje reakcję chemiczną spalania gazu.'
      - text: 'rozpuszczanie soli kuchennej w wodzie do płukania gardła'
        feedback: 'Rozpuszczanie soli to proces fizyczny, bez żadnych zmian w jądrach atomowych.'
      - text: 'ładowanie akumulatora w telefonie energią z ogniwa chemicznego'
        feedback: 'W akumulatorze telefonu zachodzą odwracalne reakcje chemiczne.'
```

## Podsumowanie

- W **reakcji chemicznej** zmieniają się wyłącznie elektrony i wiązania między atomami – **jądra atomowe pozostają nietknięte** i nie powstają nowe pierwiastki.
- W **reakcji jądrowej** zmienia się **samo jądro atomowe** – powstają inne pierwiastki lub izotopy i uwalniają się miliony razy większe porcje energii.
- Główne typy przemian jądrowych to **fuzja (synteza)** lekkich jąder, **rozszczepienie** ciężkich jąder oraz **naturalny rozpad promieniotwórczy**.
- W przyrodzie reakcje jądrowe zasilają **Słońce i gwiazdy** (fuzja), ogrzewają **wnętrze Ziemi** (rozpady w skałach) i wytwarzają węgiel-14 w atmosferze.
- Człowiek wykorzystuje przemiany jądrowe m.in. w **elektrowniach jądrowych**, **medycynie nuklearnej i radioterapii**, **datowaniu radiowęglowym ${}^{14}\text{C}$** oraz w czujnikach dymu i przemyśle – przy zachowaniu rygorystycznych zasad bezpieczeństwa.
