---
title: "Skąd bierze się magnetyzm? Magnesy, materiały magnetyczne i linie pola B"
requirements: ["VIII.1", "VIII.3", "VIII.7.a"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz na poziomie atomów i domen magnetycznych, dlaczego magnes przyciąga żelazo, a nie przyciąga drewna czy aluminium,
  - rozróżnisz ferromagnetyki, paramagnetyki i diamagnetyki oraz podasz ich przykłady z natury i techniki,
  - uzasadnisz, dlaczego po przełamaniu magnesu na pół zawsze powstają dwa kompletne magnesy i dlaczego linie pola B są krzywymi zamkniętymi,
  - narysujesz i zinterpretujesz linie pola magnetycznego magnesu sztabkowego, podkowiastego oraz Ziemi.
keywords: [magnes, domeny magnetyczne, ferromagnetyk, paramagnetyk, diamagnetyk, indukcja magnetyczna, tesla, linie pola magnetycznego, pole magnetyczne Ziemi]
---

## Puszka po napoju, miedziany drucik i stalowy spinacz

Zbliż powoli silny magnes neodymowy do trzech metalowych przedmiotów leżących na biurku: stalowego spinacza, aluminiowej puszki po napoju oraz miedzianego drucika. Stalowy spinacz błyskawicznie przeskakuje i z trzaskiem przykleja się do magnesu. A puszka z aluminium i drut z miedzi? Ani drgną! (Przy szybkim ruchu magnesu puszka może lekko drgnąć, ale to inne zjawisko – prądy wirowe, które poznasz przy indukcji.)

Chwileczkę – przecież stal, aluminium i miedź to **metale**! Wszystkie trzy świetnie przewodzą prąd elektryczny i mają mnóstwo elektronów. Dlaczego więc magnes z taką mocą przyciąga żelazo i stal, a zupełnie ignoruje aluminium, miedź, złoto albo drewno? Żeby odpowiedzieć na to pytanie, trzeba zajrzeć głęboko do wnętrza atomu.

## Głębokie „dlaczego?”: mikroskopijne magnesiki wewnątrz atomów

Źródłem wszelkiego magnetyzmu w materii są **elektrony**. Każdy elektron zachowuje się jak miniaturowy, niewyobrażalnie mały magnesik z własnym biegunem północnym (N) i południowym (S). Skąd to się bierze? Z dwóch przyczyn:

1. **Spin elektronu** (ang. *electron spin*) – podstawowa, wrodzona własność kwantowa każdego elektronu. Możesz myśleć o nim obrazowo jak o wbudowanym w elektron mikroskopijnym magnesie igiełkowym, który nigdy nie słabnie.
2. **Ruch orbitalny elektronu** wokół jądra atomowego – krążący ładunek tworzy mikroskopijną pętlę prądu, która również wytwarza maleńkie pole magnetyczne.

Skoro **wszystkie** atomy mają elektrony, to dlaczego nie wszystkie rzeczy wokół nas są magnesami?

W większości pierwiastków elektrony na powłokach atomowych łączą się w pary o **przeciwnie skierowanych spinach** ($\uparrow\downarrow$). Dwa maleńkie magnesiki ustawione „na odwrót” dokładnie się znoszą! Dopiero gdy atom ma **niesparowane elektrony** – a szczególnie w takich pierwiastkach jak **żelazo ($\text{Fe}$), kobalt ($\text{Co}$) oraz nikiel ($\text{Ni}$)** – cały atom staje się wyraźnym magnesikiem.

Co więcej, w żelazie, kobalcie i niklu działa szczególne oddziaływanie kwantowe między sąsiednimi atomami: „zmusza” ono miliardy sąsiadujących atomów do ustawienia swoich magnetycznych strzałek **równolegle w tę samą stronę**! Takie mikroskopijne obszary kryształu, w których wszystkie atomy wskazują jeden kierunek, nazywamy **domenami magnetycznymi** (ang. *magnetic domains*).

### Dlaczego zwykły żelazny gwóźdź nie przyciąga innych gwoździ, ale magnes przyciąga gwóźdź?

Prześledź ten mechanizm krok po kroku!

```steps
title: 'Co dzieje się w domenach żelaznego gwoździa?'
steps:
  - title: '1. Zwykły, nienamagnesowany gwóźdź'
    text: 'Wewnątrz gwoździa istnieje mnóstwo domen magnetycznych, ale są one ustawione **chaotycznie we wszystkie strony** (jedna w górę, druga w lewo, trzecia w dół). Ich pola magnetyczne na zewnątrz znoszą się do zera – gwóźdź nie działa jak magnes.'
  - title: '2. Zbliżasz zewnętrzny magnes (np. biegunem N)'
    text: 'Zewnętrzne pole magnetyczne działa na domeny w gwoździu: domeny skierowane zgodnie z polem powiększają się kosztem sąsiednich, a pozostałe obracają się wzdłuż pola. Wszystkie strzałki zaczynają wskazywać jedną stronę!'
  - title: '3. Gwóźdź sam staje się chwilowym magnesem'
    text: 'Po stronie gwoździa bliższej biegunowi N magnesu tworzy się biegun **S**, a na dalszym końcu biegun **N**. Ponieważ przeciwne bieguny (N i S) się przyciągają, gwóźdź natychmiast lgnie do magnesu – i póki do niego przylega, potrafi nawet podnieść kolejny spinacz!'
  - title: '4. Co po zabraniu magnesu?'
    text: 'W **miękkim żelazie** (ang. *soft iron*) domeny szybko wracają do chaosu i gwóźdź przestaje być magnesem. W **stali hartowanej** lub stopach neodymowych ($\text{Nd}_2\text{Fe}_{14}\text{B}$) domeny „zacinają się” w nowym ustawieniu – powstaje **magnes trwały** (ang. *permanent magnet*). Dopiero silne uderzenie albo nagrzanie powyżej tzw. **temperatury Curie** (dla żelaza ok. $770^\circ\text{C}$) tak mocno roztrzęsie atomy, że domeny znów się rozpadną i magnes straci swoje właściwości!'
done: 'Namagnesowanie żelaza polega na uporządkowaniu jego domen magnetycznych.'
```

```text
Nienamagnesowane żelazo (chaos domen):    Namagnesowane żelazo (domeny uporządkowane):
  +-------+-------+-------+                 +-------+-------+-------+
  |  -->  |   ^   |  <--  |                 |  -->  |  -->  |  -->  |
  +-------+-------+-------+    ---> B --->  +-------+-------+-------+
  |   v   |  -->  |   ^   |                 | S-->  |  -->  |  -->N |
  +-------+-------+-------+                 +-------+-------+-------+
  Wypadkowe pole na zewnątrz = 0            Powstaje silny magnes S ---> N!
```

## Trzy rodziny materiałów magnetycznych

Gdy zbadamy reakcję absolutnie każdej substancji w przyrodzie na bardzo silne pole magnetyczne, okazuje się, że **każda** materia reaguje na magnes – tylko w trzech zupełnie różnych stylach!

| rodzina materiałów | po angielsku | co dzieje się w atomach? | reakcja na magnes | przykłady |
|---|---|---|---|---|
| **Ferromagnetyki** | *ferromagnets* | niesparowane elektrony tworzą **domeny magnetyczne**, wzmacniające pole setki i tysiące razy | **bardzo silne przyciąganie**; mogą zostać magnesami trwałymi | żelazo ($\text{Fe}$), kobalt ($\text{Co}$), nikiel ($\text{Ni}$), stal, stopy neodymowe |
| **Paramagnetyki** | *paramagnets* | atomy/cząsteczki mają niesparowane elektrony, ale **brak domen**; lekko ustawiają się wzdłuż pola | **bardzo słabe przyciąganie** (widać dopiero w bardzo silnym polu) | aluminium ($\text{Al}$), platyna, sód, ciekły tlen ($\text{O}_2$!) |
| **Diamagnetyki** | *diamagnets* | wszystkie elektrony są sparowane; zewnętrzne pole wymusza mikroskopijne „kontrpole” skierowane przeciwnie | **bardzo słabe odpychanie** od każdego bieguna magnesu! | woda ($\text{H}_2\text{O}$), grafit, bizmut, miedź, srebro, złoto, drewno, tkanki żywe |

Warto wiedzieć, że słaba reakcja diamagnetyczna pojawia się w atomach **każdej** substancji (jako zmiana ruchu orbitalnego elektronów), lecz w paramagnetykach i ferromagnetykach zostaje całkowicie przytłoczona przez znacznie silniejsze ustawianie się niesparowanych spinów elektronowych.

```callout
kind: ciekawostka
title: 'Lewitująca żaba i grafit unoszący się nad magnesem'
text: 'Skoro diamagnetyki są lekko **odpychane** przez magnes, to czy można sprawić, aby zwykła woda albo żywy organizm unosiły się w powietrzu? Tak! W 1997 roku fizyk Andre Geim (późniejszy laureat Nagrody Nobla za grafen) umieścił małą żywą żabę w potężnym polu magnetycznym o wartości $16\text{ T}$. Ponieważ ciało żaby składa się głównie z diamagnetycznej wody, siła odpychania magnetycznego dokładnie zrównoważyła grawitację i żaba spokojnie lewitowała w powietrzu (bez żadnej szkody dla zdrowia!). W mniejszej skali możesz to zobaczyć z cienką płytką grafitu pirolitycznego unoszącą się nad silnymi magnesami neodymowymi.'
```

## Głębokie „dlaczego?”: czemu nie da się odciąć bieguna N od bieguna S?

Każdy magnes ma dwa bieguny: **północny N** (ang. *North*) i **południowy S** (ang. *South*). Bieguny **jednoimienne** (N i N albo S i S) **odpychają się**, a **różnoimienne** (N i S) **przyciągają się**.

W elektrostatyce możesz bez problemu rozdzielić ładunek $+$ i ładunek $-$ na dwie osobne kulki. Spróbuj jednak zrobić to samo z magnesem sztabkowym – przetnij go piłą dokładnie w połowie! Czy dostaniesz osobny kawałek z samym biegunem N i osobny z samym S?

Zanim przeczytasz odpowiedź, przetnij magnes w scenie i zobacz, co pokażą kompasy.

```scene
model: fizyka/pole-magnesu
title: Przecinamy magnes sztabkowy
caption: 'Na stole leży magnes, wokół niego małe kompasy. Fioletowy koniec igły to jej biegun północny (N). Biegun N magnesu jest fioletowy, biegun S – szary; kolory są umowne. Duży kompas możesz przeciągać.'
height: 480
controls:
  - id: rozciety
    label: Magnes
    type: choice
    value: caly
    options:
      - { value: caly, label: cały }
      - { value: przeciety, label: przecięty }
  - { id: linie, label: Linie pola, type: toggle, value: false }
steps:
  - title: Cały magnes i kompasy
    text: 'Igła kompasu to mały magnes, który może się obracać. Jej fioletowy koniec (biegun N) jest odpychany od bieguna **N** sztabki i przyciągany do bieguna **S** – jednoimienne się odpychają, różnoimienne przyciągają. Przy środku sztabki igły leżą równolegle do niej.'
    state: { magnes: true, obrot: 0, rozciety: caly, linie: false, opilki: false, igly: true }
  - title: Cięcie w połowie
    text: 'Przecinamy sztabkę i rozsuwamy połówki. Popatrz na igły przy szczelinie: obróciły się tak, jakby po obu stronach cięcia były bieguny. I są – każda połówka ma od razu **własny biegun N i własny biegun S**.'
    state: { magnes: true, obrot: 0, rozciety: przeciety, linie: false, opilki: false, igly: true }
  - title: Dwa kompletne pola
    text: 'Włączamy linie pola. Każda połówka ma swój komplet linii, biegnących na zewnątrz od jej bieguna N do jej bieguna S. Przeciągnij duży kompas do szczeliny: fioletowy koniec igły wskazuje tam od nowego bieguna N jednej połówki do nowego bieguna S drugiej.'
    state: { magnes: true, obrot: 0, rozciety: przeciety, linie: true, opilki: false, igly: true }
  - title: Składamy z powrotem
    text: 'Zsuwamy połówki. Bieguny przy cięciu „znikają”, bo N jednej połówki styka się z S drugiej i na zewnątrz ich działania się znoszą. Wniosek: bieguny nie siedzą tylko na końcach sztabki. Cały magnes to rząd małych magnesików ustawionych N do S – gdziekolwiek go przetniesz, odsłonisz parę biegunów.'
    state: { magnes: true, obrot: 0, rozciety: caly, linie: true, opilki: false, igly: true }
parts:
  - id: magnes
    name: Magnes sztabkowy
    text: 'Uporządkowane domeny magnetyczne w całej objętości sztabki. Pole na zewnątrz jest najsilniejsze przy końcach – biegunach.'
  - id: biegun-n
    name: Biegun północny (N)
    text: 'Z tego końca linie pola wychodzą na zewnątrz. Po przecięciu magnesu każda połówka ma własny biegun N.'
  - id: biegun-s
    name: Biegun południowy (S)
    text: 'Do tego końca linie pola wchodzą. Samego bieguna S, bez N, nie da się otrzymać żadnym cięciem.'
  - id: kompas
    name: Kompas
    text: 'Próbnik pola magnetycznego: jego igła ustawia się wzdłuż pola w miejscu, w którym stoi. Przeciągnij go do szczeliny między połówkami.'
  - id: igly
    name: Małe kompasy
    text: 'Każda igła pokazuje kierunek pola w swoim punkcie. Daleko od magnesu skręcają ku północy – tam przeważa pole Ziemi, które też jest w modelu.'
  - id: linie
    name: Linie pola
    text: 'Biegną tak, jak ustawiają się igły; na zewnątrz magnesu od N do S. Po przecięciu każda połówka ma własny komplet.'
```

**Nigdy!** Zamiast izolowanych biegunów w miejscu cięcia natychmiast pojawią się nowe bieguny i otrzymasz **dwa mniejsze, kompletne magnesy N–S**. Przetnij każdy z nich znowu, i znowu, aż do pojedynczego atomu – zawsze dostaniesz parę N–S!

```text
Cały magnes sztabkowy:       [ S  --->  --->  --->  --->  --->  N ]

Po przełamaniu na pół:       [ S  --->  --->  N ]   [ S  --->  --->  N ]

Po kolejnym podziale:        [ S -> N ] [ S -> N ]  [ S -> N ] [ S -> N ]
```

**Dlaczego tak się dzieje?** Bo bieguny N i S nie są „farbą magnetyczną” przyklejoną do końców sztabki ani osobno istniejącymi ładunkami magnetycznymi. Magnetyzm pochodzi od milionów ułożonych w rzędzie mikroskopijnych strzałek (domen i atomów). Wyobraź sobie rząd identycznych strzałek `---> ---> ---> --->`: gdziekolwiek przetniesz ten rząd, każdy fragment nadal będzie miał na jednym końcu ogon (S), a na drugim grot (N)! W przyrodzie jak dotąd nie zaobserwowano pojedynczych biegunów, czyli tzw. **monopoli magnetycznych** (ang. *magnetic monopoles*).

## Pole magnetyczne, wektor B i linie pola

Podobnie jak ładunek elektryczny wytwarza wokół siebie pole elektrostatyczne $\vec{E}$, tak każdy magnes zmienia przestrzeń wokół siebie, wytwarzając **pole magnetyczne** (ang. *magnetic field*). Wielkość opisującą kierunek, zwrot i siłę tego pola w danym punkcie nazywamy **wektorem indukcji magnetycznej** $\vec{B}$.

| wielkość po polsku | po angielsku | symbol | jednostka w układzie SI |
|---|---|---|---|
| indukcja magnetyczna (pole magnetyczne) | *magnetic field / magnetic flux density* (oznaczenie historyczne Maxwella) | $\vec{B}$ | tesla ($\text{T}$, od Nikoli Tesli) |
| biegun północny / południowy | *North pole / South pole* | $\text{N}$ / $\text{S}$ | – |
| domena magnetyczna | *magnetic domain* | – | – |

Jednostka $1\text{ T}$ (jedna tesla) oznacza niezwykle silne pole! Dla porównania:
- pole magnetyczne Ziemi w Polsce wynosi zaledwie ok. $50\text{ }\mu\text{T}$ ($0{,}00005\text{ T}$),
- magnes na lodówce wytwarza ok. $5\text{ mT}$ ($0{,}005\text{ T}$),
- silny magnes neodymowy w pobliżu powierzchni daje ok. $0{,}5\text{–}1\text{ T}$,
- medyczny skaner rezonansu magnetycznego (MRI) pracuje w polu $1{,}5\text{–}3\text{ T}$.

### Jak rysować i czytać linie pola magnetycznego?

Zacznij od próbnika pola – kompasu – i sprawdź, jak z jego wskazań powstaje rysunek linii.

```scene
model: fizyka/pole-magnesu
title: 'Od igły kompasu do linii pola B'
caption: 'Przeciągaj duży kompas po stole, rozsyp opiłki, włącz linie pola. Model pokazuje płaski przekrój pola na zewnątrz magnesu; słabe pole Ziemi (skierowane w głąb sceny) jest w nim przesadzone, żeby było je widać obok magnesu.'
height: 500
controls:
  - { id: magnes, label: Magnes na stole, type: toggle, value: true }
  - { id: obrot, label: Obrót magnesu, type: slider, min: 0, max: 360, step: 5, value: 0, unit: "°" }
  - { id: opilki, label: Opiłki żelaza, type: toggle, value: false }
  - { id: linie, label: Linie pola, type: toggle, value: false }
steps:
  - title: Jeden kompas jako próbnik
    text: 'Przeciągaj kompas wokół magnesu. W każdym punkcie igła staje inaczej – wzdłuż wektora $\vec{B}$ w tym miejscu. Zwrot pola to strona, w którą patrzy **fioletowy** koniec igły (jej biegun N). Blisko biegunów igła ustawia się szybko i pewnie: tam pole jest silne.'
    state: { magnes: true, obrot: 0, rozciety: caly, linie: false, opilki: false, igly: false }
  - title: Wiele kompasów naraz
    text: 'Siatka małych kompasów pokazuje kierunek $\vec{B}$ w wielu punktach jednocześnie. Idź wzrokiem od igły do igły, zawsze w stronę fioletowego końca: wychodzisz z bieguna N i łukiem dochodzisz do bieguna S.'
    state: { magnes: true, obrot: 0, rozciety: caly, linie: false, opilki: false, igly: true }
  - title: Opiłki żelaza
    text: 'Zamiast kompasów rozsypujemy opiłki. Każdy opiłek namagnesowuje się w polu i ustawia jak maleńka igła. Kształt łuków widać świetnie, ale opiłek nie ma oznaczonych końców – **zwrotu** pola z opiłków nie odczytasz.'
    state: { magnes: true, obrot: 0, rozciety: caly, linie: false, opilki: true, igly: false }
  - title: Linie pola
    text: 'Łączymy wskazania igieł w ciągłe linie ze strzałkami. Na zewnątrz magnesu biegną od N do S, a najgęściej leżą przy biegunach. Scena rysuje tylko to, co na zewnątrz sztabki – w jej wnętrzu każda linia biegnie dalej, od S do N, i zamyka się w pętlę.'
    state: { magnes: true, obrot: 0, rozciety: caly, linie: true, opilki: false, igly: true }
  - title: Obracamy magnes
    text: 'Magnes obrócił się o ćwierć obrotu, a cały układ linii i igieł poszedł za nim. Pole należy do magnesu. Tylko dalekie igły nie nadążają w pełni – ciągnie je jeszcze coś innego.'
    state: { magnes: true, obrot: 90, rozciety: caly, linie: true, opilki: false, igly: true }
  - title: Zabieramy magnes
    text: 'Magnesu nie ma, a igły nie stanęły byle jak: wszystkie fioletowe końce wskazują tę samą stronę. Ustawia je pole magnetyczne Ziemi – w Polsce około $50\text{ }\mu\text{T}$, tysiące razy słabsze niż przy biegunie magnesu neodymowego. Jaki biegun magnetyczny musi leżeć tam, dokąd celują fioletowe końce? Wrócimy do tego niżej.'
    state: { magnes: false, obrot: 0, rozciety: caly, linie: false, opilki: false, igly: true }
parts:
  - id: magnes
    name: Magnes sztabkowy
    text: 'Źródło pola magnetycznego. Indukcja $B$ jest największa przy jego biegunach.'
  - id: biegun-n
    name: Biegun północny (N)
    text: 'Na zewnątrz magnesu linie pola wychodzą z tego bieguna. Fioletowe końce igieł odwracają się od niego.'
  - id: biegun-s
    name: Biegun południowy (S)
    text: 'Na zewnątrz magnesu linie pola wchodzą do tego bieguna. Fioletowe końce igieł zwracają się ku niemu.'
  - id: kompas
    name: Kompas
    text: 'Igła magnetyczna na osi. Ustawia się stycznie do linii pola, a jej biegun N (fioletowy koniec) wskazuje zwrot wektora $\vec{B}$.'
  - id: igly
    name: Małe kompasy
    text: 'Wskazują kierunek sumy pól magnesu i Ziemi. Blisko magnesu rządzi magnes, daleko – Ziemia.'
  - id: linie
    name: Linie pola
    text: 'W każdym punkcie styczne do wektora $\vec{B}$. Gęściej oznacza silniejsze pole. Nigdzie się nie przecinają.'
```

Kształt linii pola magnetycznego najprościej zobaczyć, kładąc na magnesie kartkę papieru i posypując ją drobnymi **opiłkami żelaza** (ang. *iron filings*). Każdy opiłek namagnesowuje się jak tyci kompasik i ustawia wzdłuż linii pola. Natomiast **zwrot** (grot strzałki) linii pola sprawdzamy igłą kompasu: **grot linii pola $\vec{B}$ zawsze wskazuje tę stronę, w którą obraca się biegun północny (N) igły magnetycznej**.

Stół z kompasami pokazał tylko jeden płaski przekrój. A jak wygląda to pole w przestrzeni?

```scene
model: fizyka/magnes-z-czastek
title: Pole magnesu w przestrzeni
caption: 'Rysunek z cząstek światła – do oglądania; możesz go złapać i obrócić. Biegun N jest tu żółtozielony, a światełka biegną po liniach pola od N do S. Rysunek pokazuje tylko pole na zewnątrz sztabki.'
height: 420
steps:
  - title: Jedna warstwa
    text: 'Jasne linie leżą w jednej płaszczyźnie – tyle pokazują kompasy i opiłki na kartce. Światełka płyną od bieguna **N** łukiem do bieguna **S**: to zwrot wektora $\vec{B}$ na zewnątrz magnesu.'
    state: { ksztalt: magnes-stol }
  - title: Pole wypełnia przestrzeń
    text: 'Takie same łuki biegną nad sztabką, pod nią i po bokach. Pole magnetyczne nie jest płaskim rysunkiem – wektor $\vec{B}$ jest określony w każdym punkcie przestrzeni wokół magnesu.'
    state: { ksztalt: magnes-przestrzen }
  - title: Gdzie pole jest najsilniejsze?
    text: 'Obróć rysunek i porównaj okolice biegunów ze środkiem sztabki. Przy biegunach linie zbiegają się najgęściej, więc indukcja $B$ jest tam największa – przy silnym magnesie neodymowym sięga $0{,}5\text{–}1\text{ T}$. Obok środka sztabki linie są rzadkie.'
    state: { ksztalt: magnes-przestrzen }
  - title: Czego tu nie widać
    text: 'Wróć do jednej warstwy i prześledź dowolny łuk od N do S. Na rysunku urywa się on przy biegunie S, ale prawdziwa linia tam się nie kończy: biegnie dalej przez wnętrze sztabki, od S do N, i wraca do punktu wyjścia. Każda linia pola magnetycznego jest zamkniętą pętlą.'
    state: { ksztalt: magnes-stol }
```

```callout
kind: definicja
title: 'Cechy linii pola magnetycznego (Magnetic field lines)'
text: |
  1. Linie pola magnetycznego są **ZAWSZE krzywymi zamkniętymi** – nie mają ani początku, ani końca (pole magnetyczne jest bezźródłowe). **Na zewnątrz** magnesu biegną od bieguna **N do S**, natomiast **wewnątrz** magnesu zamykają się i biegną od **S z powrotem do N**!
  2. W każdym punkcie wektor $\vec{B}$ jest **styczny** do linii pola.
  3. Gęstsze linie oznaczają silniejsze pole $\vec{B}$ (najgęstsze są przy samych biegunach). Równoległe i równo oddalone linie między ramionami magnesu podkowiastego oznaczają **pole jednorodne**.
  4. Linie pola magnetycznego **nigdy się nie przecinają**.
```

```text
Magnes sztabkowy (linie są pętlami ZAMKNIĘTYMI!):

              .----------<----------.
            .'    .-----<------.     '.
           /    .'              '.     \
          |    |  +------------+  |     |
          |    '->| S  ---->  N|--'     |
          |       +------------+        |
           \    .'              '.     /
            '.    '-----<------'     .'
              '----------<----------'
      Na zewnątrz: N ---> S    Wewnątrz: S ---> N

Magnes podkowiasty (wygięty w kształt litery U; pole jednorodne między ramionami):
       .-----------[ N ]
     .'  ^           |   |   |   |   |   (na zewnątrz: N ---> S,
    |    |           v   v   v   v   v    linie równoległe, jednakowo gęste)
     '.  |
       '-----------[ S ]
       (wewnątrz podkowy linie zamykają się łukiem od S do N)
```

```callout
kind: zapamietaj
title: 'Kluczowa różnica: linie pola elektrycznego vs linie pola magnetycznego'
text: 'Linie pola **elektrostatycznego** $\vec{E}$ są krzywymi **otwartymi**: zaczynają się na ładunkach dodatnich ($+$) i kończą na ładunkach ujemnych ($-$). Linie pola **magnetycznego** $\vec{B}$ są **zawsze zamkniętymi pętlami** (bez początku i końca), co bezpośrednio wynika z faktu, że w przyrodzie nie ma pojedynczych biegunów magnetycznych!'
```

## Wielki magnes pod naszymi stopami: pole magnetyczne Ziemi

Nasza planeta sama jest gigantycznym magnesem! Jej pole magnetyczne powstaje dzięki prądom elektrycznym płynącym w gorącym, ciekłym żelazno-niklowym jądrze zewnętrznym (tzw. geodynamo). To pole tworzy wokół Ziemi tarczę – **magnetosferę**, która odchyla naładowane cząstki wiatru słonecznego i chroni naszą atmosferę przed zdmuchnięciem w kosmos.

Ale uwaga na słynną zagadkę, która zaskakuje niemal każdego! Weź do ręki kompas. Pomarańczowy lub niebieski koniec igły oznaczony literą **N** (biegun północny igły magnetycznej) wskazuje geograficzną północ – kierunek na Arktykę. Zatrzymaj się i pomyśl: **przecież przyciągają się bieguny RÓŻNOIMIENNE!**

Jeśli więc **północny (N)** biegun igły kompasu jest przyciągany w stronę północnej półkuli Ziemi, to jaki biegun magnetyczny Ziemi musi się tam znajdować?!

```text
             Geograficzny biegun PÓŁNOCNY (Arktyka)
                           |
                .--->-[ mag. S ]-<---.    <-- przyciąga biegun N igły kompasu!
              .'           |           '.
             /             v             \
            |       Ziemia | (wewnątrz:   |  <-- na zewnątrz linie B biegną
            ^              |   S ---> N)  ^      w GÓRĘ (od mag. N do mag. S)
            |              v              |
             \             |             /
              '.           |           .'
                '---<-[ mag. N ]->---'
                           |
             Geograficzny biegun POŁUDNIOWY (Antarktyda)
```

W pobliżu **geograficznego bieguna północnego** Ziemi znajduje się fizycznie jej **magnetyczny biegun POŁUDNIOWY (S)**! Z kolei w pobliżu geograficznego bieguna południowego (na Antarktydzie) leży **magnetyczny biegun północny (N)** Ziemi! Co więcej, oś magnetyczna nie pokrywa się idealnie z osią obrotu Ziemi (jest przesunięta o kilkaset kilometrów i powoli wędruje), więc kompas wskazuje kierunek lekko odchylony od prawdziwej geograficznej północy – ten kąt nazywamy **deklinacją magnetyczną** (ang. *magnetic declination*).

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Zagadka dwóch jednakowych sztabek'
prompt: 'Masz przed sobą dwie identycznie wyglądające, nieoznakowane sztabki z szarego metalu: jedna jest magnesem trwałym, a druga zwykłym kawałkiem nienamagnesowanego żelaza. Nie masz kompasu ani żadnych innych przedmiotów. Jak jednym prostym ruchem rozpoznasz, która sztabka jest magnesem?'
hint: 'Pomyśl, w którym miejscu magnesu sztabkowego jego pole magnetyczne jest najsilniejsze, a w którym najsłabsze (prawie zerowe).'
answer: 'Przyłóż koniec sztabki A prostopadle do samego **środka** sztabki B (tworząc literę T). Pole magnesu sztabkowego jest najsilniejsze na jego końcach (biegunach), a w samym środku niemal nie przyciąga. Jeśli poczujesz silne przyciąganie – oznacza to, że sztabka A (jej koniec!) jest magnesem, a B jest zwykłym żelazem. Jeśli nie ma prawie żadnego przyciągania – to środek należy do magnesu B, a końcem dotyka go zwykłe żelazo A!'
```

```reveal
title: 'Zadanie 2: Ustawienie małego kompasu obok magnesu'
prompt: 'Na stole leży poziomo magnes sztabkowy: po lewej stronie ma biegun N, a po prawej biegun S. Tuż **nad środkiem** tego magnesu stawiasz mały kompas. W którą stronę (w lewo czy w prawo) obróci się biegun północny (N) igły kompasu?'
hint: 'Przypomnij sobie, w którą stronę biegną linie pola magnetycznego **na zewnątrz** magnesu: od N do S czy od S do N?'
answer: 'Na zewnątrz magnesu linie pola biegną od bieguna N (po lewej) łukiem do bieguna S (po prawej). Ponieważ biegun N igły kompasu zawsze ustawia się **zgodnie z grotem linii pola**, igła obróci się swoim biegunem N **w prawo** (ku biegunowi S magnesu).'
```

## Utrwal pojęcia – fiszki polsko-angielskie

```flashcards
title: 'Fiszki: magnetyzm i materiały magnetyczne'
cards:
  - { front: 'Indukcja magnetyczna ($\vec{B}$, jednostka $\text{T}$)', back: 'ang. *magnetic field / magnetic flux density* – wektor opisujący siłę i kierunek pola magnetycznego; jednostką jest tesla ($\text{T}$).' }
  - { front: 'Domeny magnetyczne', back: 'ang. *magnetic domains* – mikroskopijne obszary w ferromagnetykach, w których miliardy atomów mają jednakowo ustawione spiny magnetyczne.' }
  - { front: 'Ferromagnetyk', back: 'ang. *ferromagnet* – substancja z domenami magnetycznymi, bardzo silnie przyciągana przez magnes (np. żelazo, kobalt, nikiel).' }
  - { front: 'Paramagnetyk', back: 'ang. *paramagnet* – substancja z niesparowanymi elektronami, lecz bez domen; bardzo słabo przyciągana przez magnes (np. aluminium, ciekły tlen).' }
  - { front: 'Diamagnetyk', back: 'ang. *diamagnet* – substancja o sparowanych elektronach, bardzo słabo **odpychana** przez magnes (np. woda, miedź, grafit, bizmut).' }
  - { front: 'Temperatura Curie', back: 'ang. *Curie temperature* – temperatura, powyżej której drgania cieplne niszczą domeny magnetyczne i ferromagnetyk przestaje być ferromagnetyczny (dla żelaza ok. $770^\circ\text{C}$).' }
```

## Sprawdź się

```quiz
title: 'Sprawdź się: magnesy i pole magnetyczne'
questions:
  - question: 'Dlaczego po przecięciu magnesu sztabkowego na pół ZAWSZE otrzymujesz dwa kompletne magnesy (każdy z biegunem N i S), a nigdy osobnego bieguna N?'
    options:
      - text: 'Magnetyzm wynika z uporządkowanych mikroskopijnych dipoli atomowych i domen w całej objętości materiału – każdy kawałek takiego rzędu strzałek nadal ma dwa końce (S i N).'
        correct: true
      - text: 'Podczas cięcia piłą do metalu tarcie elektryzuje miejsce przecięcia i dokłada nowe bieguny z powietrza.'
        feedback: 'Nawet bez tarcia (np. przy pęknięciu kruchego magnesu ferrytowego) oba kawałki natychmiast mają po dwa bieguny – to wewnętrzna struktura domen.'
      - text: 'Można uzyskać sam biegun N, wystarczy przeciąć magnes idealnie wzdłuż, a nie w poprzek.'
        feedback: 'Przecięcie wzdłuż daje dwa cieńsze magnesy, z których każdy nadal ma na jednym końcu N, a na drugim S.'
  - question: 'Który zestaw substancji zawiera kolejno: ferromagnetyk, paramagnetyk i diamagnetyk?'
    options:
      - text: 'nikiel, aluminium, woda'
        correct: true
      - text: 'żelazo, miedź, kobalt'
        feedback: 'Kobalt jest ferromagnetykiem (jak żelazo i nikiel), a miedź jest diamagnetykiem.'
      - text: 'drewno, stal, tlen'
        feedback: 'Drewno jest diamagnetykiem, stal ferromagnetykiem, a tlen paramagnetykiem – inna kolejność!'
  - question: 'Które zdanie najdokładniej opisuje przebieg linii pola magnetycznego magnesu sztabkowego?'
    options:
      - text: 'Są to krzywe zamknięte: na zewnątrz magnesu biegną od bieguna N do S, a wewnątrz magnesu od S z powrotem do N.'
        correct: true
      - text: 'Zaczynają się na biegunie N i kończą na biegunie S – wewnątrz magnesu pole nie istnieje.'
        feedback: 'To częsty błąd przez skojarzenie z polem elektrycznym! Linie pola $\vec{B}$ nigdy się nie urywają – zamykają się przez wnętrze magnesu.'
      - text: 'Biegną od bieguna S do N na zewnątrz magnesu i mogą się przecinać w pobliżu jego środka.'
        feedback: 'Na zewnątrz biegną od N do S i nigdy się nie przecinają.'
  - question: 'Dlaczego biegun północny (N) igły kompasu wskazuje kierunek na geograficzną północ (Arktykę)?'
    options:
      - text: 'Ponieważ w pobliżu geograficznego bieguna północnego Ziemi znajduje się jej magnetyczny biegun południowy (S), a bieguny różnoimienne się przyciągają.'
        correct: true
      - text: 'Ponieważ w Arktyce znajduje się magnetyczny biegun północny (N) Ziemi, a dwa bieguny północne się przyciągają.'
        feedback: 'Jednoimienne bieguny (N i N) zawsze się odpychają! Igłę N musi przyciągać magnetyczny biegun S.'
      - text: 'Ponieważ na biegunie północnym nie działa grawitacja, więc igła kieruje się tam sama.'
        feedback: 'Grawitacja działa na biegunach tak samo (nawet lekko mocniej ze względu na spłaszczenie Ziemi), a kompas reaguje wyłącznie na pole magnetyczne.'
```

## Podsumowanie

- Źródłem magnetyzmu w materii są **spiny i ruch orbitalny elektronów**. W **ferromagnetykach** ($\text{Fe, Co, Ni}$) niesparowane elektrony ustawiają się grupowo w **domeny magnetyczne**, co powoduje bardzo silne przyciąganie przez magnes.
- **Paramagnetyki** (np. aluminium, ciekły tlen) są słabo przyciągane, natomiast **diamagnetyki** (np. woda, grafit, miedź) są słabo **odpychane** przez magnes.
- Przełamanie magnesu zawsze daje dwa kompletne magnesy N–S (brak monopoli magnetycznych), dlatego **linie pola magnetycznego $\vec{B}$ są zawsze krzywymi zamkniętymi** (na zewnątrz N → S, wewnątrz S → N).
- Siłę pola magnetycznego określa **indukcja magnetyczna** $\vec{B}$ wyrażana w **teslach ($\text{T}$)**.
- W pobliżu **geograficznego bieguna północnego** Ziemi znajduje się fizycznie jej **magnetyczny biegun południowy (S)** – dlatego przyciąga on północny koniec (N) igły kompasu.
