---
title: 'Przewodnictwo w metalach, elektrolitach i gazach, opór właściwy oraz półprzewodniki'
requirements: ["VIII.1", "VIII.2", "VIII.3", "VIII.4"]
minutes: 45
status: recenzja
goals:
  - wyjaśnisz mechanizm przepływu prądu elektrycznego i wskażesz nośniki ładunku w metalach, elektrolitach oraz zjonizowanych gazach,
  - zastosujesz wzory na natężenie prądu, opór elektryczny, moc oraz opór właściwy przewodu z uwzględnieniem stałości objętości podczas przeciągania drutu,
  - wyznaczysz zmianę oporu metalu pod wpływem temperatury ze wzoru liniowego i porównasz ją z zachowaniem półprzewodników (termistorów NTC),
  - zinterpretujesz skutki zależności oporu od temperatury w praktyce, w tym nagły skok prądu przy włączaniu żarówki wolframowej.
keywords: [prąd elektryczny, nośniki ładunku, przewodnictwo metali, elektrolity, jonizacja gazów, natężenie prądu, opór właściwy, zależność oporu od temperatury, półprzewodniki, termistor NTC]
---

## Dlaczego żarówka przepala się najczęściej dokładnie w chwili naciśnięcia włącznika?

Wchodzisz wieczorem do pokoju, naciskasz włącznik światła i słyszysz ciche „pyk” – tradycyjna żarówka z wolframowym włóknem gaśnie w ułamku sekundy. Zdarza się to niemal zawsze właśnie w momencie włączenia, a bardzo rzadko po kilku godzinach ciągłego świecenia, gdy żarnik rozgrzał się do ponad $2200\ ^\circ\text{C}$. Wydawałoby się, że rozgrzany do białości metal pracuje w znacznie trudniejszych warunkach niż zimny drut o temperaturze pokojowej.

Tymczasem w metalu działa dokładnie odwrotna zależność: im niższa temperatura wolframu, tym mniejszy jest jego opór elektryczny. Zimny żarnik ma opór ponad dziesięciokrotnie mniejszy niż rozgrzany, więc w pierwszej tysięcznej sekundy po zamknięciu obwodu płynie przez niego prąd przeszło dziesięć razy większy niż podczas normalnego świecenia. Natomiast w krzemowym półprzewodniku albo w termistorze NTC wzrost temperatury wywołuje skutek przeciwny – opór gwałtownie maleje. Aby zrozumieć oba zjawiska bez zgadywania, zajrzymy do wnętrza metalu, roztworu elektrolitu, gazu oraz kryształu półprzewodnika.

```recap
title: Zanim zaczniesz – przypomnij sobie podstawy obwodów, potencjału i jednostek
prompt: Rozwiń odpowiednią kartę, jeśli chcesz odświeżyć pojęcie napięcia, podstawowych wielkości w obwodzie lub przeliczanie przedrostków SI.
tabs:
  - label: Metale i półprzewodniki
    text: 'W metalach wzrost temperatury zwiększa opór elektryczny, ponieważ drgające jony sieci krystalicznej częściej rozpraszają elektrony. W półprzewodnikach wzrost temperatury gwałtownie zwiększa liczbę swobodnych nośników, więc opór maleje.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/opor-metali-i-polprzewodnikow
    linkLabel: Otwórz lekcję o oporze metali i półprzewodników
  - label: Podstawy obwodów
    text: 'Prąd elektryczny to uporządkowany ruch ładunków elektrycznych. Amperomierz wpinamy w obwód szeregowo (mierzy natężenie $I$), a woltomierz równolegle do badanego elementu (mierzy napięcie $U$).'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-iv-1
    linkLabel: Otwórz lekcję o obwodach i pomiarach
  - label: Napięcie i praca pola
    text: 'Napięcie elektryczne $U_{AB} = V_A - V_B = \frac{W_{A\to B}}{q}$ wyraża pracę wykonywaną przez pole elektryczne podczas przesunięcia jednostkowego ładunku dodatniego z punktu $A$ do punktu $B$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/potencjal-napiecie-praca-w-polu-i-elektronowolt
    linkLabel: Otwórz lekcję o potencjale i napięciu
  - label: Przedrostki i jednostki SI
    text: 'W obliczeniach elektrotechnicznych nieustannie pojawiają się przedrostki: $\text{m} = 10^{-3}$, $\mu = 10^{-6}$, $\text{k} = 10^3$, $\text{M} = 10^6$. Zawsze sprowadzaj wszystkie dane do podstawowych jednostek SI przed podstawieniem do wzoru.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: Otwórz lekcję o jednostkach SI i szacowaniu
```

## Przewodnictwo elektryczne w metalach, elektrolitach i gazach

**Prąd elektryczny** to uporządkowany ruch nośników ładunku elektrycznego wywołany działaniem pola elektrycznego $\vec{E}$. Aby prąd mógł płynąć przez dany ośrodek, muszą zostać spełnione dwa warunki naraz: w ośrodku muszą istnieć **swobodne nośniki ładunku** oraz musi na nie działać niezerowe **pole elektryczne** (utrzymywane przez źródło napięcia). Rodzaj nośników oraz skutki przepływu prądu różnią się jednak zasadniczo w zależności od stanu skupienia i budowy materii.

### 1. Metale – gaz elektronów swobodnych w sieci krystalicznej

W metalu atomy ułożone są w regularną **sieć krystaliczną**. Elektrony z zewnętrznych powłok walencyjnych odrywają się od macierzystych atomów i tworzą wspólny dla całego kawałka metalu **gaz elektronowy**. W węzłach sieci pozostają dodatnie jony metalu, które nie mogą przemieszczać się na duże odległości – jedynie drgają wokół swoich położeń równowagi.

Gdy do końców metalowego drutu nie jest przyłożone napięcie, elektrony swobodne wykonują niezwykle szybki, całkowicie chaotyczny ruch cieplny (z prędkościami rzędu $10^5\text{–}10^6\ \text{m/s}$), ale przez dowolny przekrój poprzeczny przewodu tyle samo elektronów przelatuje w prawo, co w lewo – wypadkowy prąd wynosi zero. Dopiero po włączeniu pola elektrycznego $\vec{E}$ wzdłuż przewodu na każdy elektron o ładunku $-e$ działa siła elektryczna $\vec{F} = -e\vec{E}$ skierowana przeciwnie do wektora $\vec{E}$. Na ruch chaotyczny nakłada się powolny, uporządkowany **ruch unoszenia (dryf)** całej chmury elektronów.

Zbadaj to mikroskopowe zjawisko w interaktywnym modelu odcinka miedzianego przewodu.

```scene
experiment: 'Prześledź jeden elektron. Jak odróżnić chaotyczny ruch od powolnego dryfu wywołanego napięciem?'
model: fizyka/przewodnik-od-srodka
title: 'Przewodnik od środka: sieć jonów i gaz elektronowy'
caption: 'Odcinek miedzianego drutu w ogromnym powiększeniu (model 3D – możesz go obracać). Proporcje są umowne: prawdziwy dryf elektronów jest miliardy razy wolniejszy od ich ruchu chaotycznego.'
height: 480
controls:
  - { id: napiecie, label: Pole elektryczne w metalu, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
  - { id: sledz, label: Śledź jeden elektron, type: toggle, value: false }
steps:
  - title: Co w metalu stoi w miejscu?
    text: 'Dodatnie **jony** miedzi – jądra atomów z elektronami wewnętrznych powłok – tworzą sieć krystaliczną. Trzymają je sąsiedzi, więc tylko drgają wokół swoich miejsc. To w nich siedzą protony: żeby je przenieść, trzeba by wyrwać cały jon z sieci.'
    focus: jony
    state: { elektrony: false, obrecz: false, napiecie: 0, sledz: false, zmienny: false }
  - title: Gaz elektronowy
    text: 'Każdy atom miedzi oddał do wspólnej puli elektron z zewnętrznej powłoki. Te **swobodne elektrony** nie należą do żadnego atomu – wypełniają cały kawałek metalu jak gaz. Metal jako całość pozostaje obojętny: ładunek jonów równoważy ładunek elektronów.'
    focus: elektrony
    state: { elektrony: true, obrecz: false, napiecie: 0, sledz: false, zmienny: false }
  - title: Jeden elektron wędruje po całym metalu
    text: 'Śledzimy jeden elektron. Pędzi, odbija się od jonów, zmienia kierunek – i po chwili jest w zupełnie innym miejscu drutu. W izolatorze taki spacer jest niemożliwy: tam każdy elektron zostaje przy swoim atomie lub cząsteczce.'
    state: { elektrony: true, obrecz: false, napiecie: 0, sledz: true, zmienny: false }
  - title: Zbliżamy naelektryzowane ciało
    text: 'W metalu pojawia się pole elektryczne (żółte strzałki). Elektrony są ujemne, więc siła pcha je **przeciwnie** do strzałek: cała chmura powoli odpływa w jedną stronę, a jony zostają na miejscach. Tak właśnie pole elektryczne wymusza uporządkowany dryf elektronów w przewodniku.'
    state: { elektrony: true, obrecz: true, napiecie: 60, sledz: true, zmienny: false }
  - title: Czego ten model nie pokazuje
    text: 'Scena pokazuje odcinek drutu w obwodzie: elektron, który wypłynie jednym końcem, wraca drugim. W odizolowanym przewodniku elektrony nie mają dokąd odpłynąć – gromadzą się na jego końcu, aż ich własne pole zrównoważy pole zewnętrzne.'
    state: { elektrony: true, obrecz: true, napiecie: 60, sledz: false, zmienny: false }
  - title: Twoja kolej
    text: 'Zmieniaj suwak i obserwuj limonkową obręcz – średnie położenie chmury elektronów. Przy zerze stoi w miejscu, przy silniejszym polu pełznie szybciej. Jony ani drgną z miejsca.'
    state: { elektrony: true, obrecz: true, napiecie: 30, sledz: false, zmienny: false }
parts:
  - id: przewod
    name: Kawałek metalu
    text: 'Odcinek miedzianego drutu. Jako całość jest obojętny – dodatni ładunek jonów równoważy ujemny ładunek swobodnych elektronów.'
  - id: jony
    name: Jony w sieci krystalicznej
    text: 'Dodatnie jony miedzi w węzłach sieci. Zawierają jądra z protonami i nie przemieszczają się – dlatego przepływ prądu w metalu nie powoduje przenoszenia masy.'
  - id: elektrony
    name: Swobodne elektrony
    text: 'Gaz elektronowy: elektrony z zewnętrznych powłok, wspólne dla całego kawałka metalu. To one stanowią jedyne nośniki prądu w metalach.'
  - id: sledzony
    name: Śledzony elektron
    text: 'Zwykły elektron z gazu elektronowego. Włącz „Śledź jeden elektron”, żeby zobaczyć jego drogę przez metal.'
  - id: pole
    name: Pole elektryczne
    text: 'Pole elektryczne utrzymywane w przewodzie przez źródło napięcia. Elektrony przesuwają się **przeciwnie** do strzałek pola, bo mają ładunek ujemny.'
  - id: srednia
    name: Średnie położenie elektronów
    text: 'Bez pola stoi w miejscu, choć każdy elektron z osobna pędzi. W polu cała chmura przesuwa się powoli w jedną stronę.'
```

```callout
kind: uwaga
title: Powolny dryf elektronów kontra niemal natychmiastowe zapalenie żarówki
text: |
  Prędkość dryfu elektronów w typowym domowym przewodzie miedzianym jest zaskakująco mała – wynosi zaledwie **ułamek milimetra na sekundę** (ok. $0{,}1\text{–}1\ \text{mm/s}$)! Dlaczego więc lampa na suficie zapala się natychmiast po naciśnięciu włącznika?

  Ponieważ w całym przewodzie swobodne elektrony znajdują się już na miejscu (jak woda wypełniająca długi wąż ogrodowy). Po zamknięciu wyłącznika wzdłuż kabla rozchodzi się zaburzenie **pola elektrycznego** z prędkością bliską prędkości światła w próżni ($v \sim 2 \cdot 10^8\ \text{m/s}$). To pole niemal równocześnie popycha wszystkie elektrony w obwodzie, w tym te, które już znajdują się w żarniku lampy.

  Pamiętaj także o **umownym kierunku prądu**: ze względów historycznych za kierunek prądu przyjmuje się kierunek ruchu ładunków **dodatnich** (od bieguna „$+$” do bieguna „$-$” w obwodzie zewnętrznym), czyli kierunek **przeciwny** do rzeczywistego dryfu elektronów w metalu!
```

### 2. Elektrolity – ruch jonów i transport materii

Czysta, destylowana woda jest bardzo słabym przewodnikiem, ponieważ niemal wszystkie jej cząsteczki są elektrycznie obojętne. Sytuacja zmienia się radykalnie po rozpuszczeniu w wodzie kwasu, zasady lub soli (np. chlorku sodu $\text{NaCl}$ albo siarczanu(VI) miedzi(II) $\text{CuSO}_4$) oraz po stopieniu kryształów soli. Pod wpływem polarnych cząsteczek wody (lub wysokiej temperatury w stopionej soli) zachodzi **dysocjacja elektrolityczna** – substancja rozpada się na swobodne, ruchliwe jony:
- **kationy** (jony dodatnie, np. $\text{Na}^+$, $\text{Cu}^{2+}$, $\text{H}^+$), które w polu elektrycznym płyną w stronę ujemnej elektrody – **katody**,
- **aniony** (jony ujemne, np. $\text{Cl}^-$, $\text{SO}_4^{2-}$, $\text{OH}^-$), które płyną w przeciwną stronę, do dodatniej elektrody – **anody**.

W przeciwieństwie do metali (gdzie przemieszczają się wyłącznie elektrony swobodne, a sieć krystaliczna metalu pozostaje nienaruszona i nie zachodzą przemiany chemiczne), przepływ prądu przez elektrolit wiąże się z **transportem materii** i reakcjami chemicznymi na elektrodach (**elektrolizą**): na katodzie osadza się np. warstwa metalicznej miedzi lub wydziela się gazowy wodór, a na anodzie wydziela się tlen lub chlor. Zjawisko to wykorzystuje się w galwanizacji (pokrywaniu metali warstwą chromu, niklu lub srebra), rafinacji miedzi oraz w działaniu akumulatorów.

### 3. Gazy – od izolatora przez jonizację do plazmy

W zwykłych warunkach (temperatura pokojowa, ciśnienie atmosferyczne, niewielkie napięcie) gaz złożony z obojętnych atomów i cząsteczek jest **izolatorem** – nie zawiera niemal żadnych swobodnych nośników ładunku. Aby gaz zaczął przewodzić prąd, trzeba go **zjonizować**, czyli oderwać elektrony od części atomów lub cząsteczek. Do jonizacji gazu dochodzi przede wszystkim na trzy sposoby:
- przez silne ogrzanie (zderzenia bardzo szybkich cząsteczek – np. w płomieniu świecy lub łuku elektrycznym),
- przez napromieniowanie (promieniowanie UV, rentgenowskie lub jądrowe wybija elektrony z atomów),
- przez **jonizację zderzeniową w silnym polu elektrycznym** (nieliczne przypadkowe elektrony rozpędzają się między zderzeniami do energii wystarczającej, by wybić kolejne elektrony z napotkanych atomów, wywołując lawinę nośników – tak powstaje iskra elektryczna, błyskawica i wyładowanie w świetlówce).

Nośnikami prądu w zjonizowanym gazie są jednocześnie **elektrony swobodne oraz jony dodatnie** (a także jony ujemne, jeśli elektron przyłączy się do obojętnej cząsteczki). Silnie zjonizowany gaz o równej gęstości ładunków dodatnich i ujemnych nazywamy **plazmą** – czwartym stanem skupienia materii.

| Ośrodek przewodzący | Swobodne nośniki ładunku | Czy towarzyszy przenoszenie materii? | Skutek wzrostu temperatury dla oporu |
| --- | --- | --- | --- |
| **Metale** | wyłącznie elektrony swobodne | nie (jony drgają w węzłach sieci) | opór **rośnie** (silniejsze drgania jonów) |
| **Elektrolity** | kationy ($+$) i aniony ($-$) | tak (elektroliza na elektrodach) | opór **maleje** (mniejsza lepkość cieczy, łatwiejszy ruch jonów) |
| **Gazy (po jonizacji)** | elektrony swobodne oraz jony ($+$ i $-$) | tak (ruch jonów i wyładowania) | opór gwałtownie **maleje** (jonizacja termiczna lawinowo zwiększa liczbę nośników) |
| **Półprzewodniki samoistne** | elektrony swobodne oraz dziury ($+$) | nie (nośniki krążą w sieci kryształu) | opór gwałtownie **maleje** (lawinowy wzrost liczby par elektron–dziura) |

## Podstawowe wielkości opisujące prąd i opór właściwy

Zanim przejdziemy do właściwości geometrycznych przewodnika, zbierzmy w jednym miejscu cztery podstawowe wielkości elektrodynamiki prądu stałego wraz z ich ścisłymi jednostkami układu SI.

```callout
kind: definicja
title: Natężenie, napięcie, opór i moc prądu elektrycznego
text: |
  1. **Natężenie prądu elektrycznego $I$** to stosunek ładunku $\Delta q$ przepływającego przez poprzeczny przekrój przewodnika do czasu $\Delta t$ tego przepływu:

  $$
  I = \frac{\Delta q}{\Delta t} \qquad [I] = \frac{1\ \text{C}}{1\ \text{s}} = 1\ \text{A}\ (\text{amper})
  $$

  Jeśli w metalu przez przekrój przechodzi $N$ elektronów o ładunku elementarnym $e = 1{,}602 \cdot 10^{-19}\ \text{C}$, to całkowity przepływający ładunek wynosi $|\Delta q| = N \cdot e$.

  2. **Napięcie elektryczne $U$** między dwoma punktami obwodu to praca $W$ wykonana przez siły pola elektrycznego przy przemieszczeniu ładunku $q$ między tymi punktami, podzielona przez wartość tego ładunku:

  $$
  U = \frac{W}{q} \qquad [U] = \frac{1\ \text{J}}{1\ \text{C}} = 1\ \text{V}\ (\text{wolt})
  $$

  3. **Opór elektryczny $R$** elementu w danym punkcie pracy definiujemy jako stosunek napięcia $U$ na zaciskach tego elementu do natężenia $I$ płynącego przez niego prądu:

  $$
  R = \frac{U}{I} \qquad [R] = \frac{1\ \text{V}}{1\ \text{A}} = 1\ \Omega\ (\text{om})
  $$

  4. **Moc prądu elektrycznego $P$** określa szybkość zamiany energii elektrycznej w inne formy energii (ciepło, światło, pracę mechaniczną):

  $$
  P = \frac{W}{\Delta t} = \frac{U \cdot \Delta q}{\Delta t} = U \cdot I \qquad [P] = 1\ \text{V}\cdot\text{A} = 1\ \text{W}\ (\text{wat})
  $$
```

### Od czego zależy opór jednorodnego drutu? Opór właściwy

Wyobraź sobie tłum ludzi przechodzący przez korytarz pełen ustawionych gęsto filarów (tak jak elektrony dryfujące między drgającymi jonami sieci). Co sprawi, że przejście przez ten korytarz będzie trudniejsze, a co je ułatwi?
- Jeśli korytarz będzie **dwa razy dłuższy** ($l$), każdy wędrowiec napotka dwa razy więcej przeszkód po drodze – opór rośnie proporcjonalnie do długości $l$.
- Jeśli korytarz będzie **dwa razy szerszy** (większe pole przekroju poprzecznego $S$), przez przekrój zmieści się dwa razy więcej osób obok siebie w tej samej sekundzie – opór jest odwrotnie proporcjonalny do pola przekroju $S$.
- Wreszcie, opór zależy od samego **materiału** (tego, jak gęsto i mocno drgają jony oraz jak gęsty jest gaz elektronowy). Tę materiałową właściwość opisuje **opór właściwy (rezystywność) $\rho$**.

```callout
kind: definicja
title: Opór elektryczny jednorodnego przewodnika i opór właściwy
text: |
  Opór elektryczny $R$ jednorodnego przewodnika o długości $l$, stałym polu przekroju poprzecznego $S$ oraz oporze właściwym $\rho$ (w ustalonej temperaturze) wyraża wzór:

  $$
  R = \rho \cdot \frac{l}{S}
  $$

  Jednostką oporu właściwego $\rho = R\frac{S}{l}$ w układzie SI jest **om razy metr**:

  $$
  [\rho] = \Omega \cdot \frac{\text{m}^2}{\text{m}} = \Omega\cdot\text{m}
  $$

  **Uwaga na jednostki techniczne:** w tablicach elektrotechnicznych podaje się czasem $\rho$ w $\frac{\Omega\cdot\text{mm}^2}{\text{m}}$. Pamiętaj o przeliczniku: $1\ \text{mm}^2 = (10^{-3}\ \text{m})^2 = 10^{-6}\ \text{m}^2$, więc $1\ \frac{\Omega\cdot\text{mm}^2}{\text{m}} = 10^{-6}\ \Omega\cdot\text{m}$.
```

| Materiał (w $20\ ^\circ\text{C}$) | Opór właściwy $\rho\ [\Omega\cdot\text{m}]$ | Współczynnik temperaturowy $\alpha\ [\text{K}^{-1}]$ | Typowe zastosowanie |
| --- | --- | --- | --- |
| Srebro ($\text{Ag}$) | $1{,}6 \cdot 10^{-8}$ | $3{,}8 \cdot 10^{-3}$ | styki precyzyjne, elektronika w.cz. |
| Miedź ($\text{Cu}$) | $1{,}7 \cdot 10^{-8}$ | $3{,}9 \cdot 10^{-3}$ | przewody instalacyjne, uzwojenia |
| Aluminium ($\text{Al}$) | $2{,}8 \cdot 10^{-8}$ | $4{,}0 \cdot 10^{-3}$ | linie wysokiego napięcia (lekkie!) |
| Wolfram ($\text{W}$) | $5{,}5 \cdot 10^{-8}$ | $4{,}5 \cdot 10^{-3}$ | włókna żarówek (wysoka temp. topnienia) |
| Konstantan (stop Cu–Ni) | $5{,}0 \cdot 10^{-7}$ | $\approx 10^{-5}$ | oporniki wzorcowe (opór prawie stały!) |
| Grafit (węgiel) | $\sim 10^{-5}$ | $< 0$ (ujemny!) | szczotki silników, rezystory węglowe |
| Krzem czysty ($\text{Si}$) | $\sim 2{,}3 \cdot 10^3$ | silnie ujemny | półprzewodniki, mikroprocesory |
| Szkło / guma (izolatory) | $10^{12}\text{–}10^{16}$ | – | izolacja kabli i wysokiego napięcia |

```recap
title: Przeliczanie pola przekroju mm² na m² oraz objętość walca
prompt: Rozwiń kartę, jeśli chcesz upewnić się przed obliczeniami, jak bezpiecznie zamieniać milimetry kwadratowe na metry kwadratowe i liczyć przekrój okrągłego drutu.
tabs:
  - label: Zamiana mm² na m²
    text: 'Ponieważ $1\ \text{mm} = 10^{-3}\ \text{m}$, podnosimy obie strony do kwadratu: $1\ \text{mm}^2 = (10^{-3}\ \text{m})^2 = 10^{-6}\ \text{m}^2$. Zatem drut o przekroju $2{,}5\ \text{mm}^2$ ma pole $S = 2{,}5 \cdot 10^{-6}\ \text{m}^2$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: Otwórz lekcję o jednostkach SI i potęgach dziesiątki
  - label: Przekrój i objętość drutu
    text: 'Przewód o przekroju kołowym ma kształt długiego walca o promieniu $r = \frac{d}{2}$. Pole jego przekroju wynosi $S = \pi r^2 = \frac{\pi d^2}{4}$, a objętość $V = S \cdot l$.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/walec-stozek-i-kula
    linkLabel: Otwórz lekcję o walcu i polu koła
```

### Przykład 1: Liczba elektronów w przewodzie i opór drutu miedzianego

```derivation
title: 'Przykład 1: Strumień elektronów i opór miedzianego przewodu o danej średnicy'
intro: 'Przez miedziany przewód o długości $l = 50\ \text{m}$ i średnicy $d = 1{,}0\ \text{mm}$ (opór właściwy miedzi w temperaturze pokojowej $\rho_{\text{Cu}} = 1{,}7 \cdot 10^{-8}\ \Omega\cdot\text{m}$) płynie stały prąd o natężeniu $I = 2{,}4\ \text{A}$ przez czas $\Delta t = 5{,}0\ \text{min}$. Oblicz liczbę elektronów, które przepłynęły przez poprzeczny przekrój drutu, oraz opór elektryczny tego przewodu. Przyjmujemy ładunek elementarny $e = 1{,}602 \cdot 10^{-19}\ \text{C}$.'
parts:
  - label: 'a) Liczba elektronów przepływających przez przekrój przewodu'
    task: '\begin{gathered}I = 2{,}4\ \text{A},\; \Delta t = 5{,}0\ \text{min},\; e = 1{,}602 \cdot 10^{-19}\ \text{C} \\ \implies N =\;?\end{gathered}'
    idea: 'Z definicji natężenia prądu $I = \frac{\Delta q}{\Delta t}$ wyznaczamy całkowity ładunek $\Delta q$, który przepłynął w czasie $\Delta t$. Ponieważ nośnikami w miedzi są wyłącznie elektrony, każdy o wartości ładunku $e$, liczbę elektronów otrzymujemy z dzielenia $N = \frac{\Delta q}{e}$.'
    steps:
      - label: 'Związek między natężeniem, czasem i liczbą elektronów'
        eq: '\Delta q = I \cdot \Delta t, \qquad \Delta q = N \cdot e'
        op: 'Przyrównujemy oba wyrażenia na ładunek $\Delta q$ i dzielimy obie strony przez $e$'
        why: 'Wyprowadzamy wzór końcowy na literach przed podstawieniem danych liczbowych.'
      - eq: 'N = \frac{I \cdot \Delta t}{e}'
        op: 'Zamieniamy czas na sekundy ($\Delta t = 5{,}0 \cdot 60\ \text{s} = 300\ \text{s}$) i podstawiamy wartości w jednostkach SI'
        why: 'Kontrola jednostek: $\frac{\text{A}\cdot\text{s}}{\text{C}} = \frac{\text{C}}{\text{C}} = 1$ (wynik jest liczbą bezwymiarową).'
      - eq: 'N = \frac{2{,}4\ \text{A} \cdot 300\ \text{s}}{1{,}602 \cdot 10^{-19}\ \text{C}}'
        op: 'Obliczamy ładunek w liczniku ($2{,}4\ \text{A} \cdot 300\ \text{s} = 720\ \text{C}$), skracamy kulomby i przenosimy $10^{-19}$ do licznika jako $10^{19}$'
        why: 'Rozdzielenie mantysy i potęgi dziesiątki chroni przed pomyłką w wykładniku.'
      - eq: '\begin{gathered}N = \frac{720}{1{,}602} \cdot 10^{19} \\ \approx 449{,}4 \cdot 10^{19}\end{gathered}'
        op: 'Zapisujemy wynik w notacji wykładniczej i zaokrąglamy do dwóch cyfr znaczących (zgodnie z dokładnością danych $2{,}4\ \text{A}$ i $5{,}0\ \text{min}$)'
        why: 'Przesuwamy przecinek o dwa miejsca w lewo i podnosimy wykładnik o $2$: $449{,}4 \cdot 10^{19} = 4{,}494 \cdot 10^{21} \approx 4{,}5 \cdot 10^{21}$.'
    final: 'N \approx 4{,}5 \cdot 10^{21}\ \text{elektronów}'
  - label: 'b) Opór elektryczny przewodu miedzianego'
    task: '\begin{gathered}l = 50\ \text{m},\; d = 1{,}0\ \text{mm},\; \rho_{\text{Cu}} = 1{,}7 \cdot 10^{-8}\ \Omega\cdot\text{m} \\ \implies R =\;?\end{gathered}'
    idea: 'Pole przekroju poprzecznego drutu o średnicy $d$ wynosi $S = \frac{\pi d^2}{4}$. Podstawiamy to wyrażenie do wzoru na opór $R = \rho \frac{l}{S}$, sprawdzamy jednostki SI i dopiero potem wykonujemy rachunek.'
    steps:
      - label: 'Wzór na opór w funkcji średnicy przewodu'
        eq: 'R = \rho_{\text{Cu}} \frac{l}{S}, \qquad S = \frac{\pi d^2}{4}'
        op: 'Podstawiamy $S = \frac{\pi d^2}{4}$ do mianownika wzoru na opór'
        why: 'Dzielenie przez ułamek $\frac{\pi d^2}{4}$ to mnożenie przez jego odwrotność $\frac{4}{\pi d^2}$.'
      - eq: 'R = \frac{4\,\rho_{\text{Cu}}\,l}{\pi d^2}'
        op: 'Zamieniamy średnicę na metry ($d = 1{,}0\ \text{mm} = 1{,}0 \cdot 10^{-3}\ \text{m}$) i podstawiamy dane'
        why: 'Kontrola jednostek: $\frac{(\Omega\cdot\text{m})\cdot\text{m}}{\text{m}^2} = \Omega$. Zauważ, że $d^2 = (1{,}0 \cdot 10^{-3}\ \text{m})^2 = 1{,}0 \cdot 10^{-6}\ \text{m}^2$.'
      - eq: '\begin{gathered}R = \frac{4 \cdot 1{,}7 \cdot 10^{-8}\ \Omega\cdot\text{m} \cdot 50\ \text{m}}{\pi \cdot (1{,}0 \cdot 10^{-3}\ \text{m})^2} \\ = \frac{340 \cdot 10^{-8}\ \Omega}{\pi \cdot 1{,}0 \cdot 10^{-6}}\end{gathered}'
        op: 'Upraszczamy potęgi dziesiątki ($\frac{10^{-8}}{10^{-6}} = 10^{-2}$), dzielimy $3{,}40$ przez $\pi$ i zaokrąglamy do dwóch cyfr znaczących'
        why: 'Mamy $340 \cdot 10^{-2} = 3{,}40$, a iloraz $\frac{3{,}40}{\pi} \approx 1{,}082\ \Omega \approx 1{,}1\ \Omega$ (zgodnie z dwucyfrową dokładnością danych $d = 1{,}0\ \text{mm}$ oraz $\rho_{\text{Cu}} = 1{,}7 \cdot 10^{-8}\ \Omega\cdot\text{m}$).'
    final: 'R \approx 1{,}1\ \Omega'
result: 'W ciągu 5 minut przez przekrój przewodu przepłynęło około $4{,}5 \cdot 10^{21}$ elektronów (ładunek $720\ \text{C}$), a 50-metrowy przewód miedziany o średnicy $1{,}0\ \text{mm}$ ma opór około $1{,}1\ \Omega$ ($1{,}08\ \Omega$ przed zaokrągleniem do dwóch cyfr znaczących).'
```

### Klasyczna pułapka maturalna: przeciąganie drutu przy stałej objętości

W zadaniach z oporu właściwego bardzo często pojawia się sytuacja, w której jednorodny drut zostaje **przeciągnięty** (rozciągnięty plastycznie), tak że jego długość rośnie $k$-krotnie bez dodawania ani ujmowania metalu. Intuicja podpowiada wielu osobom: „długość wzrosła $k$ razy, więc opór wzrośnie $k$ razy”. To **poważny błąd**, ponieważ drut rozciągnięty przy stałej objętości $V = l \cdot S = \text{const}$ musi jednocześnie stać się **$k$ razy cieńszy** pod względem pola przekroju ($S_2 = \frac{S_1}{k}$)! Zobaczmy dokładnie, jak przekłada się to na opór.

### Przykład 2: Przeciąganie drutu miedzianego przy stałej objętości

```derivation
prediction:
  question: 'Po rozciągnięciu drutu jego długość rośnie trzykrotnie. Objętość i oporność właściwa pozostają stałe. Ile razy wzrośnie opór?'
  choices:
    - label: '3 razy'
      correct: false
      feedback: 'To wynik dla niezmienionego przekroju. Pomyśl, jak cienki stanie się drut, skoro tę samą ilość miedzi rozkładasz na potrójnej długości.'
    - label: '9 razy'
      correct: true
      feedback: 'Z $Sl=\mathrm{const}$ wynika, że przekrój maleje trzykrotnie. We wzorze $R=\rho l/S$ oba efekty działają w tę samą stronę.'
title: 'Przykład 2: Jak zmienia się opór drutu wydłużonego 3 razy przy stałej objętości?'
intro: 'Jednorodny drut miedziany o oporze początkowym $R_1 = 4{,}0\ \Omega$ przeciągnięto równomiernie przez oczko w temperaturze stałej tak, że jego długość wzrosła $k = 3$ razy ($l_2 = 3 l_1$). Oblicz nowy opór elektryczny $R_2$ tego drutu.'
task: '\begin{gathered}R_1 = 4{,}0\ \Omega,\; l_2 = k l_1\ (k = 3), \\ V = \text{const},\; \rho = \text{const} \implies R_2 =\;?\end{gathered}'
idea: 'Ponieważ masa i gęstość metalu nie ulegają zmianie, objętość drutu pozostaje stała: $V = l_1 S_1 = l_2 S_2$. Wydłużenie drutu $k$-krotnie wymusza więc $k$-krotne zmniejszenie jego pola przekroju poprzecznego $S_2$. Oba te czynniki działają w tym samym kierunku – oba zwiększają opór.'
steps:
  - label: 'Warunek stałości objętości drutu'
    eq: 'l_1 S_1 = l_2 S_2'
    op: 'Podstawiamy $l_2 = k l_1$ i dzielimy obie strony przez $k l_1$'
    why: 'Wyznaczamy nowe pole przekroju $S_2$ w zależności od $S_1$ i skali wydłużenia $k$.'
  - eq: 'S_2 = \frac{l_1}{k l_1} S_1 = \frac{S_1}{k}'
    op: 'Zapisujemy wzór na nowy opór $R_2 = \rho \frac{l_2}{S_2}$ i podstawiamy $l_2 = k l_1$ oraz $S_2 = \frac{S_1}{k}$'
    why: 'Temperatura i materiał nie zmieniają się, więc opór właściwy $\rho$ pozostaje taki sam.'
  - eq: '\begin{gathered}R_2 = \rho \frac{k l_1}{S_1 / k} \\ = k^2 \cdot \left(\rho \frac{l_1}{S_1}\right)\end{gathered}'
    op: 'Rozpoznajemy w nawiasie opór początkowy $R_1 = \rho \frac{l_1}{S_1}$'
    why: 'Otrzymujemy ogólną regułę: przy stałej objętości $k$-krotne wydłużenie drutu zwiększa jego opór $k^2$-krotnie!'
  - eq: 'R_2 = k^2 R_1'
    op: 'Podstawiamy $k = 3$ oraz $R_1 = 4{,}0\ \Omega$'
    why: 'Kontrola jednostek: $k^2$ jest liczbą bezwymiarową, więc $[R_2] = [R_1] = \Omega$.'
  - eq: 'R_2 = 3^2 \cdot 4{,}0\ \Omega = 9 \cdot 4{,}0\ \Omega'
    op: 'Wykonujemy mnożenie $9 \cdot 4{,}0 = 36$'
    why: 'Otrzymujemy końcowy opór przeciągniętego drutu.'
final: 'R_2 = 36\ \Omega'
result: 'Po trzykrotnym wydłużeniu przy stałej objętości opór drutu wzrósł aż dziewięciokrotnie – z $4{,}0\ \Omega$ do $36\ \Omega$.'
```

## Wpływ temperatury na opór: metale kontra półprzewodniki

Wróćmy teraz do zagadki z początku lekcji: co dokładnie dzieje się wewnątrz metalu, gdy podgrzewamy go z $20\ ^\circ\text{C}$ do ponad $100\ ^\circ\text{C}$ lub $2200\ ^\circ\text{C}$? Liczba elektronów swobodnych w metalu praktycznie **nie zależy od temperatury** – każdy atom już oddał swój elektron walencyjny do wspólnego gazu. Natomiast rosnąca temperatura zwiększa energię drgań cieplnych jonów w węzłach sieci krystalicznej. Jony wychylają się z większą amplitudą, przez co częściej „zajeżdżają drogę” dryfującym elektronom. Elektrony częściej się z nimi zderzają, tracą uporządkowaną prędkość dryfu i opór elektryczny metalu **rośnie**.

```recap
title: Drgania sieci krystalicznej a temperatura ciała stałego
prompt: Rozwiń kartę, jeśli chcesz powiązać drgania jonów w sieci z temperaturą albo przypomnieć sobie zachowanie termistora NTC z podstawy.
tabs:
  - label: Temperatura a drgania sieci
    text: 'Wzrost temperatury ciała stałego oznacza wzrost średniej energii kinetycznej drgań atomów (lub jonów) wokół położeń równowagi w sieci krystalicznej – rośnie amplituda ich drgań.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/rozszerzalnosc-cieplna-energia-wewnetrzna-i-bilans-cieplny
    linkLabel: Otwórz lekcję o drganiach sieci i rozszerzalności
  - label: Metale a półprzewodniki
    text: 'W półprzewodnikach w temperaturze pokojowej większość elektronów jest związana w wiązaniach kowalencyjnych. Podgrzanie zrywa wiązania i lawinowo uwalnia nowe pary nośników (elektrony i dziury), dlatego opór maleje.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/opor-metali-i-polprzewodnikow
    linkLabel: Otwórz lekcję o metalach i półprzewodnikach
```

Sprawdź to zachowanie metalu na modelu miedzianej zwojnicy zanurzonej w kąpieli olejowej. Zwróć uwagę na liczbę niebieskich elektronów w okienku mikroskopowym podczas podgrzewania – pozostaje stała, zmienia się wyłącznie amplituda drgań różowych jonów!

```scene
experiment: 'Porównaj opór zimnego i rozgrzanego przewodnika. Przy tym samym napięciu kiedy popłynie większy prąd?'
model: fizyka/opor-a-temperatura
title: Drut miedziany w kąpieli
caption: 'Zwojnica z cienkiego drutu miedzianego w kąpieli olejowej, omomierz i okienko „od środka”. Powiększenie i tempo ruchu w okienku są umowne.'
height: 480
params: { material: metal }
controls:
  - { id: temperatura, label: Temperatura kąpieli, type: slider, min: -20, max: 120, step: 10, value: 20, unit: "°C" }
steps:
  - title: Miedź w temperaturze pokojowej
    text: 'Zwojnica ma w $20\ ^\circ\text{C}$ opór $5{,}00\ \Omega$. W okienku różowe jony drgają wokół swoich miejsc, a niebieskie elektrony swobodne dryfują między nimi i co chwilę się z nimi zderzają.'
    focus: elektrony
    state: { material: metal, temperatura: 20 }
  - title: Ogrzewamy
    text: 'W $120\ ^\circ\text{C}$ omomierz pokazuje $6{,}95\ \Omega$. Jony drgają mocniej i częściej zagradzają drogę elektronom. Elektron rzadziej leci daleko bez zderzenia, więc dryf słabnie, a opór rośnie.'
    focus: jony
    state: { material: metal, temperatura: 120 }
  - title: Tyle samo elektronów
    text: 'Policz elektrony w okienku – jest ich tyle samo co w $20\ ^\circ\text{C}$. W metalu ogrzewanie nie zmienia liczby nośników ładunku, zmienia tylko to, jak często się zderzają.'
    focus: elektrony
    state: { material: metal, temperatura: 120 }
  - title: Wykres prawie prosty
    text: 'Chłodzimy do $-20\ ^\circ\text{C}$: opór spada do $4{,}22\ \Omega$. Wykres oporu od temperatury jest prawie prostą: opór miedzi rośnie o około $0{,}4\%$ na każdy stopień.'
    focus: wykres
    state: { material: metal, temperatura: -20 }
parts:
  - id: probka
    name: Zwojnica z drutu miedzianego
    text: 'Cienki i długi drut – dlatego ma opór kilku omów. Ma tę samą temperaturę co kąpiel.'
  - id: termometr
    name: Termometr
    text: Pokazuje temperaturę kąpieli, a więc i próbki.
  - id: omomierz
    name: Omomierz
    text: 'Przykłada do próbki małe napięcie, mierzy prąd i wyświetla opór $R = \frac{U}{I}$.'
  - id: jony
    name: Jony metalu
    text: 'Dodatnie jony w węzłach sieci. Drgają tym mocniej, im wyższa temperatura.'
  - id: elektrony
    name: Elektrony swobodne
    text: 'Nośniki prądu w metalu. Jest ich bardzo dużo i ich liczba nie zależy od temperatury.'
  - id: wykres
    name: Wykres R(t)
    text: 'Opór zwojnicy w zakresie od $-20\ ^\circ\text{C}$ do $120\ ^\circ\text{C}$. Punkt pokazuje bieżący pomiar.'
```

**Sprawdź na modelu.** Odczytaj opór drutu w dwóch temperaturach. Oblicz przyrost oporu przypadający na jeden kelwin i porównaj wynik dla innej pary odczytów.

W szerokim zakresie temperatur (z dala od zera bezwzględnego, gdzie część metali przechodzi w stan **nadprzewodnictwa** o oporze dokładnie równym zero) zależność oporu właściwego i oporu całkowitego metalu od temperatury ma prostą postać liniową.

```callout
kind: definicja
title: Zależność oporu metalu od temperatury
text: |
  Opór właściwy $\rho(T)$ oraz opór całkowity $R(T)$ metalowego przewodnika rosną w przybliżeniu liniowo wraz z przyrostem temperatury $\Delta T = T - T_0 = t - t_0$:

  $$
  \rho(T) = \rho_0\,(1 + \alpha\,\Delta T) \qquad \text{oraz} \qquad R(T) = R_0\,(1 + \alpha\,\Delta T)
  $$

  gdzie $R_0$ (odpowiednio $\rho_0$) to opór w wybranej temperaturze odniesienia $T_0$ (najczęściej $0\ ^\circ\text{C}$ lub $20\ ^\circ\text{C}$), a $\alpha$ to **temperaturowy współczynnik oporu** wyznaczony względem tej samej temperatury $T_0$, o jednostce $[\alpha] = \text{K}^{-1}$. Dla większości czystych metali $\alpha \approx 4 \cdot 10^{-3}\ \text{K}^{-1}$ (opór rośnie o ok. $0{,}4\%$ na każdy kelwin).

  **Założenia modelu liniowego:** wzór pomija drobne zmiany wymiarów przewodnika wskutek rozszerzalności cieplnej oraz zakłada **stałość współczynnika $\alpha$** w badanym przedziale temperatur (co jest bardzo dokładne dla zmian rzędu kilkuset kelwinów; przy skrajnie dużych przyrostach $\Delta T \sim 2000\ \text{K}$, jak w żarniku wolframowym, posługujemy się wartością uśrednioną $\alpha$).
```

### Dlaczego w półprzewodnikach wzrost temperatury ZMNIEJSZA opór?

W czystym (samoistnym) półprzewodniku – takim jak krzem ($\text{Si}$) lub german ($\text{Ge}$) – każdy atom ma cztery elektrony walencyjne, które tworzą wiązania kowalencyjne z czterema sąsiadami. W bardzo niskiej temperaturze wszystkie te elektrony są „uwięzione” w wiązaniach, więc czysty półprzewodnik zachowuje się jak izolator.

Gdy ogrzewasz półprzewodnik (albo oświetlasz go światłem – jak w **fotorezystorze**!), coraz większa liczba elektronów zyskuje energię wystarczającą do zerwania wiązania kowalencyjnego i stania się **elektronem swobodnym**. W miejscu opuszczonym przez elektron pozostaje brak ładunku ujemnego – **dziura elektronowa**, która zachowuje się jak swobodny nośnik ładunku dodatniego ($+e$), ponieważ może w nią wskoczyć elektron z sąsiedniego wiązania i „pustka” wędruje po krysztale w stronę bieguna ujemnego.

W półprzewodniku zachodzą więc przy wzroście temperatury **dwa rywalizujące procesy**:
1. drgania sieci krystalicznej rosną i trochę utrudniają ruch nośników (jak w metalu),
2. ale liczba swobodnych par **elektron–dziura** rośnie **lawinowo** (wykładniczo z temperaturą!).

Ten drugi efekt wygrywa zdecydowanie nad pierwszym. Dlatego opór półprzewodnika (a w szczególności półprzewodnikowego czujnika temperatury, czyli **termistora NTC** – od ang. *Negative Temperature Coefficient*) **gwałtownie i nieliniowo maleje** wraz ze wzrostem temperatury. Dzięki temu termistory są znacznie czulsze na drobne zmiany temperatury niż zwykłe termometry metalowe.

### Przykład 3: Dlaczego żarówka wolframowa przepala się przy włączeniu?

```derivation
title: 'Przykład 3: Opór i prąd rozruchowy żarnika wolframowego w chwili włączenia'
intro: 'Żarówka przeznaczona do sieci o napięciu $U = 230\ \text{V}$ ma włókno wolframowe o oporze w temperaturze pokojowej $t_0 = 20\ ^\circ\text{C}$ równym $R_0 = 48{,}0\ \Omega$. Podczas świecenia żarnik rozgrzewa się do $t = 2220\ ^\circ\text{C}$. Przyjmując dla wolframu uśredniony temperaturowy współczynnik oporu $\alpha_W = 4{,}5 \cdot 10^{-3}\ \text{K}^{-1}$, oblicz opór gorącego włókna $R$, natężenie prądu podczas normalnego świecenia $I$ oraz natężenie prądu w pierwszej chwili po włączeniu $I_0$.'
task: '\begin{gathered}R_0 = 48{,}0\ \Omega,\; t_0 = 20\ ^\circ\text{C},\; t = 2220\ ^\circ\text{C}, \\ \alpha_W = 4{,}5 \cdot 10^{-3}\ \text{K}^{-1},\; U = 230\ \text{V} \implies R,\; I,\; I_0 =\;?\end{gathered}'
idea: 'Korzystamy ze wzoru $R = R_0(1 + \alpha_W \Delta T)$, aby wyznaczyć opór rozgrzanego żarnika. Następnie z definicji oporu $I = \frac{U}{R}$ porównujemy natężenie prądu w stanie ustalonym z prądem płynącym przez zimny żarnik w momencie zamknięcia obwodu.'
steps:
  - label: 'Obliczenie przyrostu temperatury i oporu gorącego żarnika'
    eq: '\begin{gathered}\Delta T = t - t_0 = 2220\ ^\circ\text{C} - 20\ ^\circ\text{C} = 2200\ \text{K} \\ R = R_0\,(1 + \alpha_W\,\Delta T)\end{gathered}'
    op: 'Obliczamy bezwymiarowy iloczyn $\alpha_W\,\Delta T$ i podstawiamy dane do wzoru na $R$'
    why: 'Kontrola jednostek: $\alpha_W\,\Delta T$ ma jednostkę $\text{K}^{-1}\cdot\text{K} = 1$, więc można dodać tę liczbę do $1$.'
  - eq: '\begin{gathered}\alpha_W\,\Delta T = 4{,}5 \cdot 10^{-3}\ \text{K}^{-1} \cdot 2200\ \text{K} = 9{,}9 \\ R = 48{,}0\ \Omega \cdot (1 + 9{,}9)\end{gathered}'
    op: 'Mnożymy $48{,}0\ \Omega \cdot 10{,}9$'
    why: 'Rozbicie na $48{,}0 \cdot 10 + 48{,}0 \cdot 0{,}9 = 480 + 43{,}2 = 523{,}2\ \Omega$ pozwala uniknąć błędu.'
  - eq: 'R = 523{,}2\ \Omega'
    op: 'Wyznaczamy prąd w stanie ustalonym $I = \frac{U}{R}$ (z niezaokrąglonego $R = 523{,}2\ \Omega$) oraz prąd rozruchowy $I_0 = \frac{U}{R_0}$'
    why: 'Kontrola jednostek: $\frac{\text{V}}{\Omega} = \text{A}$. W obu chwilach do zacisków żarówki przyłożone jest to samo napięcie sieci $U = 230\ \text{V}$.'
  - eq: '\begin{gathered}I = \frac{230\ \text{V}}{523{,}2\ \Omega} \approx 0{,}440\ \text{A} \\ I_0 = \frac{230\ \text{V}}{48{,}0\ \Omega} \approx 4{,}79\ \text{A}\end{gathered}'
    op: 'Zaokrąglamy wyniki końcowe i zestawiamy opór gorącego włókna z natężeniami prądu'
    why: 'Stosunek natężeń wynosi $\frac{I_0}{I} = \frac{R}{R_0} = 10{,}9$. Chwilowa moc całego zimnego włókna ($P_0 = U I_0 \approx 1100\ \text{W}$) jest niemal $11$ razy większa od mocy roboczej ($P = U I \approx 101\ \text{W}$).'
final: 'R \approx 523\ \Omega, \quad I \approx 0{,}440\ \text{A}, \quad I_0 \approx 4{,}79\ \text{A}'
result: 'Gorący żarnik ma opór około $523\ \Omega$ i pobiera moc $P = UI \approx 101\ \text{W}$ ($I \approx 0{,}44\ \text{A}$). W chwili włączenia przez zimne włókno płynie jednak prąd aż $4{,}79\ \text{A}$ (ok. $4{,}8\ \text{A}$) – prawie $11$ razy większy od roboczego! Jeśli włókno zdążyło już lokalnie pocienieć wskutek parowania wolframu, to w tym najcieńszym miejscu lokalny opór $\delta R$ jest największy, a pojemność cieplna najmniejsza – ten sam duży prąd rozruchowy $I_0$ wydziela tam gwałtowną moc $\delta P = I_0^2\,\delta R$ i przepala przewężenie w ułamku sekundy.'
```

## Zadania do samodzielnej próby

Rozwiąż trzy zadania samodzielnie. W pierwszym pilnuj przeliczenia $\text{mm}^2$ na $\text{m}^2$, w drugim zastosuj warunek stałej objętości do średnicy drutu, a w trzecim wyznacz temperaturę pieca ze wskazań platynowego termometru oporowego.

```reveal
title: 'Zadanie 1: Porównanie przekroju kabla miedzianego i aluminiowego'
prompt: 'Dwa przewody o tej samej długości $l = 100\ \text{m}$ – jeden wykonany z miedzi ($\rho_{\text{Cu}} = 1{,}7 \cdot 10^{-8}\ \Omega\cdot\text{m}$), a drugi z aluminium ($\rho_{\text{Al}} = 2{,}8 \cdot 10^{-8}\ \Omega\cdot\text{m}$) – mają mieć dokładnie taki sam opór elektryczny $R = 0{,}85\ \Omega$ w temperaturze $20\ ^\circ\text{C}$. Oblicz wymagane pola przekroju poprzecznego $S_{\text{Cu}}$ i $S_{\text{Al}}$ obu przewodów i podaj je w $\text{mm}^2$.'
hint: 'Przekształć wzór $R = \rho \frac{l}{S}$, aby wyznaczyć $S = \frac{\rho l}{R}$. Otrzymasz wynik w $\text{m}^2$, a następnie przeliczysz go na $\text{mm}^2$, pamiętając, że $1\ \text{m}^2 = 10^6\ \text{mm}^2$.'
idea: 'Wyprowadzamy ogólny wzór na pole przekroju $S = \frac{\rho l}{R}$ z definicji oporu właściwego, sprawdzamy jego wymiar w układzie SI i obliczamy pole osobno dla miedzi i dla aluminium.'
steps:
  - eq: 'R = \rho \frac{l}{S}'
    op: 'Mnożymy obie strony przez $S$ i dzielimy przez $R$'
    why: 'Wyznaczamy szukane pole przekroju $S$ na literach przed podstawieniem liczb.'
  - eq: 'S = \frac{\rho\,l}{R}'
    op: 'Podstawiamy dane dla przewodu miedzianego: $\rho_{\text{Cu}} = 1{,}7 \cdot 10^{-8}\ \Omega\cdot\text{m}$, $l = 100\ \text{m}$, $R = 0{,}85\ \Omega$'
    why: 'Kontrola jednostek: $\frac{(\Omega\cdot\text{m})\cdot\text{m}}{\Omega} = \text{m}^2$.'
  - eq: '\begin{gathered}S_{\text{Cu}} = \frac{1{,}7 \cdot 10^{-8}\ \Omega\cdot\text{m} \cdot 100\ \text{m}}{0{,}85\ \Omega} \\ = \frac{1{,}7}{0{,}85} \cdot 10^{-6}\ \text{m}^2 = 2{,}0 \cdot 10^{-6}\ \text{m}^2\end{gathered}'
    op: 'Analogicznie podstawiamy $\rho_{\text{Al}} = 2{,}8 \cdot 10^{-8}\ \Omega\cdot\text{m}$ dla przewodu aluminiowego'
    why: 'Długość i opór pozostają takie same, więc $S_{\text{Al}} = \frac{2{,}8}{0{,}85} \cdot 10^{-6}\ \text{m}^2$.'
  - eq: '\begin{gathered}S_{\text{Al}} = \frac{2{,}8 \cdot 10^{-8}\ \Omega\cdot\text{m} \cdot 100\ \text{m}}{0{,}85\ \Omega} \\ \approx 3{,}29 \cdot 10^{-6}\ \text{m}^2\end{gathered}'
    op: 'Przeliczamy oba pola z $\text{m}^2$ na $\text{mm}^2$, mnożąc przez $10^6$ (bo $10^{-6}\ \text{m}^2 = 1\ \text{mm}^2$)'
    why: 'W elektrotechnice przekroje kabli podaje się standardowo w milimetrach kwadratowych.'
final: 'S_{\text{Cu}} = 2{,}0\ \text{mm}^2, \qquad S_{\text{Al}} \approx 3{,}3\ \text{mm}^2'
result: 'Aby kabel aluminiowy miał taki sam opór jak kabel miedziany o przekroju $2{,}0\ \text{mm}^2$, musi mieć przekrój około $3{,}3\ \text{mm}^2$ (ok. $1{,}65$ razy większy). Mimo to przewód aluminiowy jest niemal dwa razy lżejszy od miedzianego, ponieważ gęstość aluminium jest ponad trzy razy mniejsza od gęstości miedzi – dlatego w liniach napowietrznych stosuje się aluminium!'
```

```reveal
title: 'Zadanie 2: Przeciąganie drutu ze zmniejszeniem średnicy o połowę'
prompt: 'Jednorodny drut oporowy o oporze $R_1 = 2{,}5\ \Omega$ przeciągnięto równomiernie przy stałej objętości i stałej temperaturze tak, że jego średnica zmniejszyła się dwukrotnie ($d_2 = \frac{d_1}{2}$). Oblicz nowy opór elektryczny $R_2$ tego drutu.'
hint: 'Uwaga! Pole przekroju koła jest proporcjonalne do KWADRATU średnicy ($S \propto d^2$). Jeśli średnica zmalała $2$ razy, to pole przekroju zmalało $4$ razy. Ile razy musiała wzrosnąć długość drutu przy stałej objętości $V = lS$?'
idea: 'Wyznaczamy najpierw stosunek pól przekroju $\frac{S_2}{S_1}$ ze wzoru na pole koła, następnie ze stałości objętości $l_1 S_1 = l_2 S_2$ wyznaczamy stosunek długości $\frac{l_2}{l_1}$, a na końcu obliczamy $R_2 = \rho \frac{l_2}{S_2}$.'
steps:
  - eq: 'S_2 = \frac{\pi d_2^2}{4} = \frac{\pi (d_1 / 2)^2}{4} = \frac{1}{4}\cdot\frac{\pi d_1^2}{4} = \frac{S_1}{4}'
    op: 'Korzystamy ze stałości objętości drutu $l_1 S_1 = l_2 S_2$, aby wyznaczyć nową długość $l_2$'
    why: 'Skoro pole przekroju zmalało $4$ razy, a objętość metalu nie uległa zmianie, drut musiał wydłużyć się $4$ razy.'
  - eq: 'l_2 = l_1 \frac{S_1}{S_2} = l_1 \frac{S_1}{S_1 / 4} = 4\,l_1'
    op: 'Podstawiamy $l_2 = 4 l_1$ oraz $S_2 = \frac{S_1}{4}$ do wzoru na opór $R_2 = \rho \frac{l_2}{S_2}$'
    why: 'Opór właściwy $\rho$ nie zmienia się przy stałej temperaturze.'
  - eq: 'R_2 = \rho \frac{4\,l_1}{S_1 / 4} = 16 \cdot \left(\rho \frac{l_1}{S_1}\right) = 16\,R_1'
    op: 'Podstawiamy $R_1 = 2{,}5\ \Omega$'
    why: 'Dwukrotne zmniejszenie średnicy przy stałej objętości zwiększa opór aż $2^4 = 16$ razy!'
  - eq: 'R_2 = 16 \cdot 2{,}5\ \Omega'
    op: 'Obliczamy iloczyn $16 \cdot 2{,}5 = 40$'
    why: 'Mamy $16 \cdot 2 = 32$ oraz $16 \cdot 0{,}5 = 8$, a $32 + 8 = 40$.'
final: 'R_2 = 40\ \Omega'
result: 'Nowy opór drutu wynosi $40\ \Omega$ – wzrósł aż szesnastokrotnie ($R \propto d^{-4}$ przy stałej objętości).'
```

```reveal
title: 'Zadanie 3: Platynowy termometr oporowy Pt100 w piecu'
prompt: 'Czujnik temperatury z cienkiego drutu platynowego (tzw. Pt100) ma w temperaturze $t_0 = 0\ ^\circ\text{C}$ opór $R_0 = 100{,}0\ \Omega$. Temperaturowy współczynnik oporu platyny wynosi $\alpha_{\text{Pt}} = 3{,}9 \cdot 10^{-3}\ \text{K}^{-1}$. Po umieszczeniu czujnika w piecu laboratoryjnym omomierz wskazał $R = 178{,}0\ \Omega$. Oblicz temperaturę $t$ panującą w piecu.'
hint: 'Z równania $R = R_0(1 + \alpha_{\text{Pt}} \Delta T)$ wyznacz najpierw $\Delta T = \frac{R - R_0}{R_0\,\alpha_{\text{Pt}}}$. Ponieważ $t_0 = 0\ ^\circ\text{C}$, otrzymany przyrost w kelwinach jest liczbowo równy temperaturze pieca w stopniach Celsjusza.'
idea: 'Przekształcamy liniową zależność $R(T) = R_0(1 + \alpha_{\text{Pt}}\Delta T)$ względem przyrostu temperatury $\Delta T$, sprawdzamy wymiar wyrażenia i podstawiamy dane pomiarowe.'
steps:
  - eq: 'R = R_0\,(1 + \alpha_{\text{Pt}}\,\Delta T)'
    op: 'Wymnażamy nawias po prawej stronie i odejmujemy $R_0$ od obu stron równania'
    why: 'Izolujemy człon zawierający szukaną zmianę temperatury $\Delta T$.'
  - eq: 'R - R_0 = R_0\,\alpha_{\text{Pt}}\,\Delta T'
    op: 'Dzielimy obie strony równania przez $R_0\,\alpha_{\text{Pt}}$'
    why: 'Wyznaczamy wzór końcowy na $\Delta T$ na literach.'
  - eq: '\Delta T = \frac{R - R_0}{R_0\,\alpha_{\text{Pt}}}'
    op: 'Podstawiamy $R = 178{,}0\ \Omega$, $R_0 = 100{,}0\ \Omega$ oraz $\alpha_{\text{Pt}} = 3{,}9 \cdot 10^{-3}\ \text{K}^{-1}$'
    why: 'Kontrola jednostek: $\frac{\Omega}{\Omega \cdot \text{K}^{-1}} = \text{K}$.'
  - eq: '\begin{gathered}\Delta T = \frac{178{,}0\ \Omega - 100{,}0\ \Omega}{100{,}0\ \Omega \cdot 3{,}9 \cdot 10^{-3}\ \text{K}^{-1}} \\ = \frac{78{,}0}{0{,}39}\ \text{K}\end{gathered}'
    op: 'Dzielimy $78{,}0$ przez $0{,}39$ i dodajemy przyrost temperatury do $t_0 = 0\ ^\circ\text{C}$'
    why: 'Iloraz $\frac{78{,}0}{0{,}39} = \frac{7800}{39} = 200\ \text{K}$. Przyrost o $\Delta T = 200\ \text{K}$ jest równy przyrostowi $\Delta t = 200\ ^\circ\text{C}$, skąd $t = t_0 + \Delta t = 0\ ^\circ\text{C} + 200\ ^\circ\text{C} = 200\ ^\circ\text{C}$.'
final: 't = 200\ ^\circ\text{C}'
result: 'Temperatura w piecu laboratoryjnym wynosi $200\ ^\circ\text{C}$. Platynowe czujniki Pt100 należą do najdokładniejszych termometrów przemysłowych właśnie dzięki bardzo stabilnej i powtarzalnej zależności $R(T)$.'
```

## Sprawdź się

```quiz
title: Sprawdź, czy pewnie rozumiesz przewodnictwo, opór właściwy i wpływ temperatury
questions:
  - question: 'Które stwierdzenie poprawnie wskazuje swobodne nośniki ładunku elektrycznego w metalach, wodnych roztworach elektrolitów oraz w zjonizowanym gazie?'
    options:
      - text: 'W metalach – protony i elektrony; w elektrolitach – elektrony; w gazach – wyłącznie jony dodatnie'
        feedback: 'Protony w metalach są uwięzione w jądrach atomowych w węzłach sieci krystalicznej i nie tworzą prądu, a w elektrolitach prąd przenoszą jony, nie swobodne elektrony.'
      - text: 'We wszystkich trzech ośrodkach jedynymi nośnikami prądu są elektrony swobodne'
        feedback: 'To prawda wyłącznie dla metali. W elektrolitach prąd przenoszą jony (kationy i aniony), a w gazach zarówno elektrony, jak i jony.'
      - text: 'W metalach – elektrony swobodne; w elektrolitach – kationy i aniony; w zjonizowanych gazach – elektrony swobodne oraz jony'
        correct: true
      - text: 'W metalach – jony metalu; w elektrolitach – obojętne cząsteczki wody; w gazach – wyłącznie elektrony'
        feedback: 'Obojętne cząsteczki nie mają ładunku wypadkowego, więc pole elektryczne nie wprawia ich w ruch uporządkowany.'
    explanation: 'W metalu prąd stanowi dryf gazu elektronów swobodnych, w elektrolicie przeciwbieżny ruch kationów i anionów, a w zjonizowanym gazie (plazmie) ruch swobodnych elektronów oraz jonów dodatnich i ujemnych.'
  - question: 'Jednorodny drut o oporze $R = 12\ \Omega$ rozcięto na dwie równe części, a następnie obie połowy ułożono równolegle obok siebie na całej długości, tworząc jeden krótszy przewód o dwukrotnie większym przekroju. Ile wynosi opór tak powstałego przewodu?'
    options:
      - text: '$6\ \Omega$'
        feedback: 'Jedna połowa drutu ma opór $6\ \Omega$, ale złożenie obu połów równolegle dodatkowo podwaja pole przekroju i ponownie dzieli opór przez $2$.'
      - text: '$3\ \Omega$'
        correct: true
      - text: '$12\ \Omega$'
        feedback: 'Długość zmalała dwukrotnie ($l_2 = l/2$), a pole przekroju wzrosło dwukrotnie ($S_2 = 2S$) – oba czynniki zmniejszają opór.'
      - text: '$24\ \Omega$'
        feedback: 'Krótszy i grubszy przewód stawia prądowi mniejszy, a nie większy opór.'
    explanation: 'Nowa długość wynosi $l_2 = \frac{l}{2}$, a nowe pole przekroju $S_2 = 2S$. Ze wzoru $R_2 = \rho \frac{l/2}{2S} = \frac{1}{4}\rho \frac{l}{S} = \frac{1}{4} R = \frac{12\ \Omega}{4} = 3\ \Omega$.'
  - question: 'Dlaczego opór elektryczny czystego metalu rośnie wraz ze wzrostem temperatury, natomiast opór czystego półprzewodnika gwałtownie maleje?'
    options:
      - text: 'Ponieważ w metalu elektrony giną przy ogrzewaniu, a w półprzewodniku przestają drgać atomy sieci'
        feedback: 'W metalu liczba elektronów swobodnych nie maleje z temperaturą, a w półprzewodniku drgania atomów sieci również rosną, lecz przegrywają z lawinowym powstawaniem nowych nośników.'
      - text: 'Ponieważ metale rozszerzają się cieplnie, a półprzewodniki kurczą się podczas ogrzewania'
        feedback: 'Wpływ rozszerzalności geometrycznej na opór metalu jest znikomy (ułamek procenta) w porównaniu ze zmianą częstości zderzeń elektronów z jonami.'
      - text: 'Ponieważ w metalu opór właściwy zależy od przekroju, a w półprzewodniku od długości próbki'
        feedback: 'Opór właściwy $\rho$ jest cechą materiału i nie zależy ani od długości, ani od pola przekroju próbki.'
      - text: 'W metalu liczba elektronów swobodnych jest stała, a silniejsze drgania jonów utrudniają ich ruch; w półprzewodniku ogrzewanie lawinowo uwalnia nowe pary elektron–dziura'
        correct: true
    explanation: 'W metalu koncentracja elektronów swobodnych jest stała, więc decydują częstsze zderzenia z mocniej drgającymi jonami sieci ($R$ rośnie). W półprzewodniku wzrost temperatury zrywa wiązania kowalencyjne i wykładniczo zwiększa liczbę nośników ładunku ($R$ gwałtownie maleje).'
  - question: 'Przez poprzeczny przekrój przewodnika przepłynął ładunek $\Delta q = 180\ \text{C}$ w czasie $\Delta t = 1{,}5\ \text{min}$. Jakie było średnie natężenie prądu w tym przewodniku?'
    options:
      - text: '$2{,}0\ \text{A}$'
        correct: true
      - text: '$120\ \text{A}$'
        feedback: 'Zapomniano zamienić minuty na sekundy! Dzielenie $180\ \text{C}$ przez $1{,}5\ \text{min}$ nie daje amperów, bo $1\ \text{A} = 1\ \text{C/s}$.'
      - text: '$0{,}50\ \text{A}$'
        feedback: 'Odwrócono ułamek i podzielono czas $90\ \text{s}$ przez ładunek $180\ \text{C}$ zamiast $I = \frac{\Delta q}{\Delta t}$.'
      - text: '$270\ \text{A}$'
        feedback: 'Pomnożono ładunek przez czas w minutach zamiast podzielić ładunek przez czas w sekundach.'
    explanation: 'Zamieniamy czas na sekundy: $\Delta t = 1{,}5 \cdot 60\ \text{s} = 90\ \text{s}$. Z definicji $I = \frac{\Delta q}{\Delta t} = \frac{180\ \text{C}}{90\ \text{s}} = 2{,}0\ \text{A}$.'
  - question: 'Metalowy przewód ma w temperaturze $0\ ^\circ\text{C}$ opór $R_0 = 10{,}0\ \Omega$ (przyjmij $\alpha = 4{,}0 \cdot 10^{-3}\ \text{K}^{-1}$). Jaki opór będzie miał ten przewód po ogrzaniu do $50\ ^\circ\text{C}$?'
    options:
      - text: '$10{,}2\ \Omega$'
        feedback: 'Obliczono $\alpha \Delta T = 0{,}2$, ale dodano $0{,}2\ \Omega$ zamiast pomnożyć przez $R_0 = 10{,}0\ \Omega$: $\Delta R = R_0 \alpha \Delta T = 2{,}0\ \Omega$.'
      - text: '$14{,}0\ \Omega$'
        feedback: 'Taki wynik odpowiadałby przyrostowi temperatury $\Delta T = 100\ \text{K}$, a przewód ogrzano o $50\ \text{K}$.'
      - text: '$12{,}0\ \Omega$'
        correct: true
      - text: '$8{,}0\ \Omega$'
        feedback: 'Opór metalu rośnie ze wzrostem temperatury, a nie maleje – odjęto $\Delta R$ zamiast dodać.'
    explanation: 'Ze wzoru $R = R_0(1 + \alpha\Delta T)$ otrzymujemy $R = 10{,}0\ \Omega \cdot (1 + 4{,}0 \cdot 10^{-3}\ \text{K}^{-1} \cdot 50\ \text{K}) = 10{,}0\ \Omega \cdot (1 + 0{,}20) = 12{,}0\ \Omega$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie – przewodnictwo, opór właściwy i półprzewodniki
text: |
  - **Nośniki ładunku w różnych ośrodkach:** w metalach prąd przenoszą wyłącznie elektrony swobodne (bez przenoszenia masy), w elektrolitach kationy i aniony (z elektrolizą na elektrodach), a w zjonizowanych gazach elektrony swobodne oraz jony.
  - **Podstawowe wielkości obwodu:** natężenie $I = \frac{\Delta q}{\Delta t}\ [\text{A}]$, napięcie $U = \frac{W}{q}\ [\text{V}]$, opór $R = \frac{U}{I}\ [\Omega]$ oraz moc $P = UI\ [\text{W}]$.
  - **Opór właściwy i geometria:** $R = \rho \frac{l}{S}$, gdzie $[\rho] = \Omega\cdot\text{m}$. Gdy przeciągasz drut przy stałej objętości ($V = lS = \text{const}$), wydłużenie $k$-krotne zmniejsza pole przekroju $k$-krotnie i zwiększa opór aż $k^2$-krotnie!
  - **Metale a temperatura:** wzrost temperatury wzmacnia drgania jonów sieci przy stałej liczbie elektronów swobodnych, więc opór metalu rośnie w przybliżeniu liniowo: $R(T) = R_0(1 + \alpha\Delta T)$. To dlatego zimna żarówka pobiera przy włączeniu prąd kilkakrotnie większy niż podczas świecenia.
  - **Półprzewodniki a temperatura:** ogrzewanie zrywa wiązania kowalencyjne i lawinowo tworzy nowe pary elektron–dziura, dzięki czemu opór półprzewodnika (np. termistora NTC) gwałtownie maleje.
```
