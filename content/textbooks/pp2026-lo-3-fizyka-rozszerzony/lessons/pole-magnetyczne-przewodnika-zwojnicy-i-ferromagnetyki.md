---
title: "Pole magnetyczne magnesów, przewodnika z prądem i zwojnicy oraz ferromagnetyki"
requirements: ["IX.1", "IX.3", "IX.6", "IX.8", "IX.15.a"]
minutes: 45
status: recenzja
goals:
  - wyjaśnisz pochodzenie pola magnetycznego oraz właściwości jego linii, w tym brak pojedynczych biegunów magnetycznych,
  - wyznaczysz kierunek i zwrot wektora indukcji magnetycznej wokół prostoliniowego przewodu i wewnątrz zwojnicy za pomocą reguły prawej dłoni,
  - obliczysz wartość indukcji magnetycznej dla długiego prostego przewodu, długiej zwojnicy z rdzeniem oraz wypadkowe pole dwóch równoległych przewodów,
  - rozróżnisz ferromagnetyki miękkie i twarde, wyjaśnisz rolę domen magnetycznych i temperatury Curie oraz opiszesz pole magnetyczne Ziemi i magnetosferę.
keywords: [pole magnetyczne, indukcja magnetyczna, tesla, linie pola magnetycznego, reguła prawej dłoni, przewód z prądem, solenoid, zwojnica, ferromagnetyki, domeny magnetyczne, temperatura Curie, pole magnetyczne Ziemi, magnetosfera]
---

## Dlaczego przecięcie magnesu nigdy nie daje samego bieguna północnego?

W poprzednich działach widzieliśmy, że ładunek dodatni można bez trudu oddzielić od ładunku ujemnego: wystarczy potrzeć szklaną pałeczkę albo rozdzielić dwie naelektryzowane kule. Wydawałoby się naturalne, że tak samo można rozdzielić magnes sztabkowy – przeciąć go piłą dokładnie w połowie, aby w jednej dłoni mieć sam biegun północny **N**, a w drugiej sam biegun południowy **S**.

Gdy jednak rzeczywiście przełamiesz magnes na pół, natura sprawi Ci niespodziankę. W miejscu pęknięcia natychmiast pojawiają się dwa nowe bieguny i zamiast pojedynczych biegunów otrzymujesz **dwa kompletne, mniejsze magnesy** – każdy z parą N i S. Możesz dzielić je aż do pojedynczych atomów, a nigdy nie wyizolujesz samotnego bieguna magnetycznego. Co więcej, w 1820 roku Hans Christian Oersted zauważył podczas wykładu, że igła kompasu gwałtownie skręca w pobliżu zwykłego miedzianego drutu – w chwili, gdy zaczyna w nim płynąć prąd elektryczny.

Te dwa fakty prowadzą do jednego głębokiego wniosku: **źródłem każdego pola magnetycznego są poruszające się ładunki elektryczne** (w przewodniku – prąd elektryczny, a w magnesie trwałym – mikroskopowy ruch orbitalny i spinowy elektronów w atomach). W tej lekcji przejdziemy od jakościowego obrazu linii pola do precyzyjnych wzorów na indukcję magnetyczną przewodu i zwojnicy, zbadamy działanie ferromagnetyków oraz wyjaśnimy, dlaczego ziemska magnetosfera chroni atmosferę przed wiatrem słonecznym.

```recap
title: Zanim zaczniesz – odśwież podstawy magnetyzmu, prądu i wektorów
prompt: Jeśli któreś z wcześniejszych pojęć wymaga szybkiego przypomnienia, rozwiń odpowiednią kartę.
tabs:
  - label: Magnesy i linie pola
    text: 'Każdy magnes ma dwa bieguny (N i S); bieguny jednoimienne się odpychają, a różnoimienne przyciągają. Igła kompasu ustawia się stycznie do linii pola magnetycznego, a jej biegun N wskazuje zwrot wektora indukcji $\vec{B}$.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/magnesy-i-pole-magnetyczne
    linkLabel: Przypomnij magnesy i linie pola magnetycznego
  - label: Doświadczenie Oersteda
    text: 'Prąd elektryczny płynący w przewodniku wytwarza wokół siebie pole magnetyczne, które znika po wyłączeniu prądu. Umowny kierunek prądu przyjmujemy od bieguna $+$ do $-$ (przeciwnie do ruchu elektronów w metalach).'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/prad-wytwarza-pole-magnetyczne
    linkLabel: Przypomnij pole magnetyczne prądu elektrycznego
  - label: Dodawanie wektorów
    text: 'Pole magnetyczne jest polem wektorowym: gdy w jednym punkcie przestrzeni nakładają się pola z dwóch źródeł, wypadkowy wektor indukcji jest ich sumą wektorową $\vec{B}_{\text{wyp}} = \vec{B}_1 + \vec{B}_2$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wektory-i-rozkladanie-na-skladowe
    linkLabel: Przypomnij dodawanie wektorów i składowe
  - label: Natężenie prądu w obwodzie
    text: 'Natężenie prądu $I = \frac{\Delta q}{\Delta t}$ wyrażamy w amperach ($\text{A}$). W oporniku omowym o oporze $R$ podłączonym do napięcia $U$ płynie prąd o natężeniu $I = \frac{U}{R}$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/przewodnictwo-opor-wlasciwy-i-zaleznosc-od-temperatury
    linkLabel: Przypomnij przewodnictwo i wielkości obwodu
```

## Wektor indukcji magnetycznej i linie pola magnetycznego

Podobnie jak pole elektrostatyczne opisywaliśmy w każdym punkcie przestrzeni wektorem natężenia pola elektrycznego $\vec{E}$, tak pole magnetyczne opisujemy wektorem **indukcji magnetycznej** $\vec{B}$. Jego jednostką w układzie SI jest **tesla** ($\text{T}$).

Aby wyrobić intuicję co do skali tej jednostki, warto zapamiętać kilka rzeczywistych wartości:
- pole magnetyczne Ziemi w Polsce ma wartość zaledwie około $50\ \mu\text{T}$ ($5{,}0 \cdot 10^{-5}\ \text{T}$),
- w pobliżu zwykłego magnesu na lodówkę indukcja wynosi około $5\ \text{mT}$,
- tuż przy biegunie silnego magnesu neodymowego indukcja sięga $0{,}5\text{–}1{,}0\ \text{T}$,
- w medycznym rezonansie magnetycznym (MRI) nadprzewodzące cewki wytwarzają pole o indukcji $1{,}5\text{–}3{,}0\ \text{T}$ (a badawcze nawet $7\ \text{T}$).

Ścisłą definicję ilościową wartości wektora indukcji magnetycznej $B$ przez maksymalną siłę elektrodynamiczną działającą na przewód z prądem poznasz już w następnej lekcji ($B = \frac{F_{\max}}{I l}$). Na tym etapie wystarczy nam operacyjna zasada: kierunek i zwrot wektora $\vec{B}$ w danym punkcie wskazuje biegun północny **N** małej igły magnetycznej (kompasu), która może się w tym punkcie swobodnie obracać.

Zbadaj w poniższej symulacji, jak od pojedynczego kompasu i opiłków żelaza przechodzimy do pełnej mapy linii pola magnesu sztabkowego.

```scene
experiment: 'Zmień ustawienie magnesu. Sprawdź kierunek linii w tym samym punkcie i porównaj zagęszczenie linii blisko biegunów i dalej.'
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

Zwróć uwagę na zasadniczą różnicę między polem elektrostatycznym a polem magnetycznym. Linie pola elektrostatycznego zaczynają się na ładunkach dodatnich i kończą na ładunkach ujemnych – mają więc źródła i ujścia. W magnetyzmie nie istnieją izolowane „ładunki magnetyczne” (monopole magnetyczne), dlatego pole magnetyczne jest **polem bezźródłowym (wirowym)**.

```callout
kind: definicja
title: Cztery cechy linii pola magnetycznego
text: |
  1. **Styczność do $\vec{B}$:** w każdym punkcie przestrzeni wektor indukcji magnetycznej $\vec{B}$ jest styczny do linii pola przechodzącej przez ten punkt, a grot strzałki na linii pokazuje jego zwrot.
  2. **Zagęszczenie odzwierciedla wartość indukcji $B$:** tam, gdzie linie pola magnetycznego biegną gęściej, wartość indukcji $B$ jest większa (np. przy biegunach magnesu lub blisko przewodu z prądem). W polu **jednorodnym** ($\vec{B} = \text{const}$) linie są równoległe i rozmieszczone w jednakowych odstępach.
  3. **Linie nigdy się nie przecinają:** gdyby dwie linie się przecięły, w punkcie przecięcia wektor $\vec{B}$ musiałby mieć jednocześnie dwa różne kierunki, co jest fizycznie niemożliwe.
  4. **Zawsze zamknięte pętle:** linie pola magnetycznego nie mają początku ani końca. Na zewnątrz magnesu biegną od bieguna **N** do **S**, ale wewnątrz sztabki wracają od **S** do **N**, zamykając się w pętlę. Wokół prostego przewodu z prądem są współśrodkowymi okręgami.
```

```callout
kind: doswiadczenie
title: Wizualizacja linii pola magnetycznego za pomocą kompasów i opiłków żelaza
text: |
  **Cel doświadczenia:** odtworzenie kształtu oraz zwrotu linii pola magnetycznego wokół magnesu sztabkowego, prostoliniowego przewodu z prądem oraz zwojnicy.

  **Układ pomiarowy i przyrządy:**
  - magnes sztabkowy, prosty przewód miedziany przechodzący pionowo przez płytkę z pleksiglasu oraz długa zwojnica nawinięta na karkasie,
  - zasilacz laboratoryjny prądu stałego z ograniczeniem prądu ($I = 2\text{–}6\ \text{A}$), przewody połączeniowe, wyłącznik,
  - szklana lub plastikowa płytka (grubość ok. $2\ \text{mm}$), drobne opiłki żelaza w solniczce z drobnym sitem, zestaw małych kompasów (igieł magnetycznych o rozdzielczości kątowej ok. $5^\circ$).

  **Zmienne i kontrola doświadczenia:** zmienną niezależną jest rodzaj źródła pola (magnes, przewód, zwojnica) oraz kierunek i natężenie prądu $I$; zmienną zależną jest układ łańcuszków opiłków i kierunek ustawienia igieł kompasowych. Z bezpośredniego otoczenia układu pomiarowego (ze stołu laboratoryjnego) usuwamy przedmioty ferromagnetyczne i inne magnesy, które mogłyby zniekształcić badane pole.

  **Zasady BHP:**
  - magnes zawsze przykrywamy czystą kartką lub płytką z pleksiglasu (nigdy nie sypiemy opiłków bezpośrednio na magnes, bo niezwykle trudno je potem usunąć),
  - opiłki żelaza nie mogą dostać się do oczu – po doświadczeniu myjemy ręce,
  - w obwodzie z prostym przewodem i zwojnicą używamy zasilacza z ograniczeniem prądu i włączamy prąd tylko na krótkie chwile (kilka sekund), aby uniknąć nagrzania przewodu i zwarcia.

  **Przebieg i opracowanie wyników:**
  1. Nad źródłem pola umieszczamy płytkę i równomiernie rozsypujemy cienką warstwę opiłków żelaza, a następnie lekko opukujemy płytkę palcem, aby pokonać tarcie statyczne opiłków o podłoże.
  2. Obserwujemy kształt linii: łuki między biegunami magnesu, współśrodkowe okręgi wokół prostego przewodu oraz gęste, równoległe linie wewnątrz zwojnicy (z układem zewnętrznym identycznym jak dla magnesu sztabkowego).
  3. Ponieważ opiłki pokazują wyłącznie **kierunek** linii (bez zwrotu), obok źródeł ustawiamy małe kompasy. Oznaczamy strzałkami zwrot wskazywany przez biegun N igły, weryfikujemy zgodność obrazu z regułą prawej dłoni i sprawdzamy, że zamiana biegunów zasilacza odwraca wszystkie igły o $180^\circ$. Na końcu szkicujemy mapy linii pola dla wszystkich trzech badanych źródeł.
```

## Pole magnetyczne długiego prostoliniowego przewodu z prądem

Przyjrzyj się teraz doświadczeniu Oersteda w interaktywnym modelu 3D. Zwróć szczególną uwagę na to, jak zmienia się odchylenie igieł kompasu, gdy rośnie natężenie prądu $I$, gdy oddalamy się od osi przewodu oraz gdy odwracamy kierunek prądu.

```scene
experiment: 'Odwróć prąd bez zmiany jego wartości. Co stanie się z kierunkiem wskazań kompasów, a co z wartością indukcji?'
model: fizyka/prad-i-kompasy
title: 'Doświadczenie Oersteda: pole wokół prostego przewodu'
caption: 'Pionowy miedziany przewód przechodzi przez szklaną płytkę z kompasami. Włącz prąd, zmieniaj natężenie i kierunek. Strzałka przy przewodzie pokazuje umowny kierunek prądu; „północ” jest w głębi sceny. Model 3D – możesz go obrócić i spojrzeć z góry.'
height: 500
controls:
  - { id: prad, label: Prąd płynie, type: toggle, value: false }
  - { id: natezenie, label: Natężenie prądu I, type: slider, min: 0, max: 10, step: 0.5, value: 6, unit: A }
  - id: kierunek
    label: Umowny kierunek prądu
    type: choice
    value: gora
    options:
      - { value: gora, label: w górę }
      - { value: dol, label: w dół }
  - { id: linie, label: Linie pola, type: toggle, value: false }
steps:
  - title: Obwód otwarty
    text: 'Prąd nie płynie. Miedź nie jest ferromagnetykiem, więc sam drut nic nie robi z igłami: wszystkie fioletowe końce (bieguny N igieł) wskazują północ, bo ustawia je pole magnetyczne Ziemi.'
    state: { prad: false, natezenie: 8, kierunek: gora, linie: false }
  - title: Zamykamy obwód
    text: 'W przewodzie płynie prąd $I = 8\text{ A}$, umownie w górę. Igły natychmiast się obracają, choć nic ich nie dotknęło, a drut dalej jest zwykłą miedzią. Źródłem nowego pola magnetycznego są **ładunki w ruchu**.'
    state: { prad: true, natezenie: 8, kierunek: gora, linie: false }
  - title: Współśrodkowe okręgi
    text: 'Fioletowe linie to linie pola $\vec{B}$ przewodu: okręgi w płaszczyźnie prostopadłej do drutu, ze środkiem na jego osi. Nie ma tu bieguna N ani S – linie po prostu zamykają się wokół prądu. Igły ustawiają się stycznie do okręgów.'
    state: { prad: true, natezenie: 8, kierunek: gora, linie: true }
  - title: Reguła prawej dłoni nr 1
    text: 'Obejmij w wyobraźni przewód **prawą** dłonią, kciuk w górę – zgodnie z umownym kierunkiem prądu. Zgięte palce pokazują zwrot linii pola. Obróć model i spójrz na płytkę z góry: czy fioletowe końce igieł okrążają przewód tak, jak Twoje palce?'
    state: { prad: true, natezenie: 8, kierunek: gora, linie: true }
  - title: 'Mniejszy prąd, większa odległość'
    text: 'Zmniejszamy natężenie do $2\text{ A}$ – cztery razy, więc i pole przewodu jest cztery razy słabsze ($B \propto \frac{I}{r}$). Staje się porównywalne z polem Ziemi i igły tylko częściowo odchylają się od północy. Najmniej odchylają się kompasy z zewnętrznego pierścienia: dalej od osi przewodu $B$ jest mniejsze.'
    state: { prad: true, natezenie: 2, kierunek: gora, linie: true }
  - title: Zamiana biegunów baterii
    text: 'Prąd płynie teraz w dół. Wszystkie igły obróciły się na drugą stronę – tak jak u Oersteda po zamianie biegunów baterii. Sprawdź regułą prawej dłoni: skieruj kciuk w dół i porównaj zwrot palców z igłami.'
    state: { prad: true, natezenie: 8, kierunek: dol, linie: true }
  - title: Co naprawdę płynie w drucie?
    text: 'Niebieskie kulki to elektrony. Suną **przeciwnie** do strzałki prądu, bo umowny kierunek prądu ustalono od $+$ do $-$, zanim odkryto elektrony. Reguła prawej dłoni dotyczy zawsze kierunku umownego – kciuk ustawiaj według strzałki, nie według elektronów.'
    focus: elektrony
    distance: 4.8
    state: { prad: true, natezenie: 8, kierunek: dol, linie: false }
parts:
  - id: przewod
    name: Przewód z prądem
    text: 'Prosty miedziany drut. Gdy płynie w nim prąd, wytwarza wokół siebie pole magnetyczne; po wyłączeniu prądu pole przewodu znika.'
  - id: elektrony
    name: Elektrony
    text: 'Ładunki ujemne poruszające się w metalu – przeciwnie do umownego kierunku prądu. Ich rozmiar i prędkość są w modelu umowne.'
  - id: kompasy
    name: Kompasy
    text: 'Igły ustawiają się wzdłuż sumy dwóch pól: przewodu i Ziemi. Fioletowy koniec to biegun N igły – wskazuje zwrot pola.'
  - id: linie
    name: 'Linie pola B'
    text: 'Współśrodkowe okręgi wokół przewodu, bez początku i końca. Bliżej przewodu pole jest silniejsze, dlatego linie są tam jaśniejsze.'
  - id: plytka
    name: Szklana płytka
    text: 'Podtrzymuje kompasy w płaszczyźnie prostopadłej do przewodu. Szkło nie zmienia pola magnetycznego.'
```

**Sprawdź na modelu.** Odwróć prąd bez zmiany jego wartości. Porównaj zwroty igieł po przeciwnych stronach przewodu i sprawdź przewidywanie regułą prawej dłoni.

Jak zapisać zależność wartości indukcji magnetycznej $B$ od natężenia prądu $I$ i odległości $r$ od osi przewodu? Zauważ pewną piękną symetrię geometryczną. Wokół bardzo długiego, prostoliniowego przewodu linie pola tworzą okręgi o obwodzie $2\pi r$. Wraz z oddalaniem się od drutu to samo „działanie” prądu rozkłada się na coraz większy okrąg o długości $2\pi r$, dlatego indukcja $B$ maleje **odwrotnie proporcjonalnie do pierwszej potęgi odległości $r$** (inaczej niż w polu ładunku punktowego, gdzie $E \propto \frac{1}{r^2}$!).

```callout
kind: definicja
title: Pole magnetyczne długiego prostoliniowego przewodu z prądem
text: |
  W modelu **bardzo długiego (w idealizacji: nieskończenie długiego), prostoliniowego i cienkiego przewodu** (długość przewodu jest znacznie większa od odległości $r$, w której badamy pole, a średnica drutu jest znacznie mniejsza od $r$) wartość wektora indukcji magnetycznej $\vec{B}$ w próżni (i z bardzo dobrym przybliżeniem w powietrzu) wynosi:

  $$
  B = \frac{\mu_0 I}{2\pi r}
  $$

  gdzie:
  - $\mu_0 = 4\pi \cdot 10^{-7}\ \frac{\text{T}\cdot\text{m}}{\text{A}}$ to **przenikalność magnetyczna próżni** (stała fizyczna),
  - $I$ to natężenie prądu w przewodzie ($\text{A}$),
  - $r$ to najkrótsza (prostopadła) odległość badanego punktu od osi przewodu ($\text{m}$).

  **Reguła prawej dłoni dla przewodu prostoliniowego:** obejmij przewód w wyobraźni prawą dłonią tak, aby wyprostowany **kciuk** wskazywał **umowny kierunek prądu $I$** (od $+$ do $-$). Wówczas **cztery zgięte palce** wskazują kierunek i zwrot kołowych linii pola magnetycznego $\vec{B}$ (wektor $\vec{B}$ w konkretnym punkcie leży w płaszczyźnie prostopadłej do przewodu i jest styczny do okręgu przechodzącego przez ten punkt).
```

W rysunkach płaskich bardzo często musimy pokazać przewód lub wektor pola $\vec{B}$, który jest prostopadły do kartki (ekranu). W fizyce obowiązuje prosta, międzynarodowa konwencja wzorowana na locie strzały z łuku:
- symbol **$\odot$** (kółko z kropką w środku) oznacza wektor lub prąd skierowany **przed płaszczyznę rysunku, ku obserwatorowi** – widzisz nadlatujący grot strzały,
- symbol **$\otimes$** (kółko z krzyżykiem w środku) oznacza wektor lub prąd skierowany **za płaszczyznę rysunku, od obserwatora** – widzisz oddalające się lotki strzały.

```recap
title: Narzędzie matematyczne – skracanie stałej π i przedrostki jednostek SI
prompt: W obliczeniach magnetycznych niemal zawsze pojawia się iloraz $\frac{\mu_0}{2\pi}$ oraz przedrostki mikro i mili – warto przypomnieć sobie sprawne skracanie potęg dziesiątki.
tabs:
  - label: Sprytne skracanie π
    text: 'Ponieważ $\mu_0 = 4\pi \cdot 10^{-7}\ \text{T}\cdot\text{m/A}$, po podstawieniu do ułamka $\frac{\mu_0}{2\pi}$ liczba $\pi$ skraca się całkowicie i otrzymujemy dokładną wartość $\frac{\mu_0}{2\pi} = 2 \cdot 10^{-7}\ \text{T}\cdot\text{m/A}$. Nie podstawiaj przybliżenia $\pi \approx 3{,}14$, dopóki najpierw nie skrócisz czynnika $\pi$!'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: Przypomnij notację wykładniczą i przedrostki SI
  - label: Działania na potęgach dziesiątki
    text: 'Przedrostki najczęściej spotykane w magnetyzmie: $1\ \text{mT} = 10^{-3}\ \text{T}$, $1\ \mu\text{T} = 10^{-6}\ \text{T}$, $1\ \text{cm} = 10^{-2}\ \text{m}$. Przy dzieleniu potęg o tej samej podstawie odejmujemy wykładniki, np. $\frac{10^{-7}}{10^{-2}} = 10^{-5}$ (ponieważ $-7 - (-2) = -5$).'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: Przypomnij działania na potęgach
```

```derivation
title: 'Przykład 1 – Indukcja magnetyczna pod linią energetyczną a pole Ziemi'
intro: 'Przez długi, prostoliniowy przewód linii przesyłowej płynie stały prąd o natężeniu $I = 250\ \text{A}$. Przyjmujemy $\mu_0 = 4\pi \cdot 10^{-7}\ \text{T}\cdot\text{m/A}$ oraz wartość indukcji ziemskiego pola magnetycznego w Polsce $B_Z = 50\ \mu\text{T}$. Oblicz wartość indukcji magnetycznej wytwarzanej przez ten przewód: a) na powierzchni ziemi w odległości $r_1 = 10\ \text{m}$ pod przewodem, b) w bliskiej odległości $r_2 = 0{,}50\ \text{m}$ od przewodu. W obu przypadkach porównaj wynik z indukcją pola Ziemi $B_Z$.'
idea: 'Stosujemy model nieskończenie długiego, prostoliniowego przewodu w powietrzu ($\mu_r \approx 1$), dla którego $B = \frac{\mu_0 I}{2\pi r}$. Najpierw skracamy czynnik $2\pi$ z licznikiem stałej $\mu_0$, kontrolujemy jednostki SI, a następnie wyznaczamy iloraz $\frac{B}{B_Z}$.'
parts:
  - label: 'a) indukcja w odległości 10 m od przewodu i porównanie z polem Ziemi'
    task: 'B_1 \text{ oraz } \frac{B_1}{B_Z} \text{ dla } r_1 = 10\ \text{m}'
    steps:
      - text: 'Zapisujemy wzór na wartość indukcji magnetycznej w odległości $r_1$ od osi długiego przewodu z prądem:'
        eq: 'B_1 = \frac{\mu_0 I}{2\pi r_1}'
        op: 'Kontrolujemy jednostki SI i podstawiamy $\mu_0 = 4\pi \cdot 10^{-7}\ \text{T}\cdot\text{m/A}$ oraz dane liczbowe'
        why: 'Jednostka wyniku: $\frac{\text{T}\cdot\text{m}}{\text{A}} \cdot \frac{\text{A}}{\text{m}} = \text{T}$, więc wymiar jest poprawny.'
      - eq: 'B_1 = \frac{4\pi \cdot 10^{-7}\ \frac{\text{T}\cdot\text{m}}{\text{A}} \cdot 250\ \text{A}}{2\pi \cdot 10\ \text{m}}'
        op: 'Skracamy $2\pi$ w liczniku i mianowniku oraz dzielimy $250$ przez $10$'
        why: '$\frac{4\pi}{2\pi} = 2$ oraz $\frac{250}{10} = 25$, co pozwala obliczyć wynik bez zaokrąglania liczby $\pi$.'
      - eq: 'B_1 = 2 \cdot 10^{-7}\ \text{T} \cdot 25 = 5{,}0 \cdot 10^{-6}\ \text{T} = 5{,}0\ \mu\text{T}'
        op: 'Dzielimy $B_1$ przez indukcję pola magnetycznego Ziemi $B_Z = 50\ \mu\text{T}$'
        why: 'Porównanie ilorazowe pokazuje bezpośrednio, jak silne jest pole linii względem naturalnego tła magnetycznego.'
      - eq: '\frac{B_1}{B_Z} = \frac{5{,}0\ \mu\text{T}}{50\ \mu\text{T}} = 0{,}10'
        op: 'Zapisujemy wynik końcowy części a)'
        why: 'Na poziomie gruntu wartość indukcji pola przewodu stanowi zaledwie $10\%$ wartości indukcji pola magnetycznego Ziemi.'
    final: 'B_1 = 5{,}0\ \mu\text{T}, \quad \frac{B_1}{B_Z} = 0{,}10'
  - label: 'b) indukcja w odległości 0,50 m od przewodu'
    task: 'B_2 \text{ oraz } \frac{B_2}{B_Z} \text{ dla } r_2 = 0{,}50\ \text{m}'
    steps:
      - text: 'Dla ustalonego natężenia prądu $I$ iloczyn $B \cdot r = \frac{\mu_0 I}{2\pi}$ jest stały ($B_2 r_2 = B_1 r_1$), skąd wyznaczamy $B_2$ na literach:'
        eq: 'B_2 = \frac{r_1}{r_2}\,B_1'
        op: 'Podstawiamy $r_1 = 10\ \text{m}$, $r_2 = 0{,}50\ \text{m}$ oraz $B_1 = 5{,}0\ \mu\text{T}$'
        why: 'Dwudziestokrotne zmniejszenie odległości od osi przewodu ($\frac{10\ \text{m}}{0{,}50\ \text{m}} = 20$) powoduje dwudziestokrotny wzrost wartości indukcji.'
      - eq: 'B_2 = \frac{10\ \text{m}}{0{,}50\ \text{m}} \cdot 5{,}0\ \mu\text{T} = 20 \cdot 5{,}0\ \mu\text{T} = 100\ \mu\text{T}'
        op: 'Dzielimy $B_2$ przez $B_Z = 50\ \mu\text{T}$ i zapisujemy wynik końcowy'
        why: 'Iloraz $\frac{100\ \mu\text{T}}{50\ \mu\text{T}} = 2{,}0$ pokazuje, że w odległości $0{,}50\ \text{m}$ od przewodu jego pole jest dwukrotnie silniejsze od pola Ziemi.'
    final: 'B_2 = 100\ \mu\text{T}\ (0{,}10\ \text{mT}), \quad \frac{B_2}{B_Z} = 2{,}0'
result: 'W odległości $10\ \text{m}$ od przewodu indukcja wynosi $B_1 = 5{,}0\ \mu\text{T}$ (dziesięciokrotnie mniej niż pole Ziemi), natomiast w odległości $0{,}50\ \text{m}$ wzrasta do $B_2 = 100\ \mu\text{T}$ (dwukrotnie więcej niż pole Ziemi).'
```

## Zasada superpozycji pól magnetycznych dwóch przewodników

Co się dzieje, gdy w pobliżu siebie biegną **dwa** równoległe przewody z prądem (na przykład dwa druty w kablu zasilającym)? Każdy z nich wytwarza własne pole magnetyczne niezależnie od obecności drugiego. W dowolnym punkcie przestrzeni $P$ wektor wypadkowej indukcji magnetycznej jest sumą wektorową indukcji składowych:

$$
\vec{B}_{\text{wyp}} = \vec{B}_1 + \vec{B}_2
$$

Aby bezbłędnie wyznaczyć pole wypadkowe w punkcie leżącym na prostej łączącej przekroje dwóch równoległych przewodów, zawsze stosuj ten sam dwukrokowy schemat:
1. **Najpierw wyznacz zwroty obu wektorów $\vec{B}_1$ i $\vec{B}_2$ regułą prawej dłoni.** W punktach leżących na jednej prostej przechodzącej przez oba przewody wektory $\vec{B}_1$ i $\vec{B}_2$ są zawsze współliniowe (prostopadłe do odcinka łączącego przewody) – mogą mieć zwroty **zgodne** albo **przeciwne**!
2. **Dopiero potem dodaj albo odejmij ich wartości:**
   - jeśli $\vec{B}_1$ i $\vec{B}_2$ mają ten sam zwrot, to $B_{\text{wyp}} = B_1 + B_2$,
   - jeśli $\vec{B}_1$ i $\vec{B}_2$ mają przeciwne zwroty, to $B_{\text{wyp}} = |B_1 - B_2|$ (a wektor wypadkowy ma zwrot silniejszego pola).

Zwróć uwagę na bardzo ważny wniosek geometryczny dotyczący **miejsca zerowania się pola** ($\vec{B}_{\text{wyp}} = \vec{0}$). Dwa wektory indukcji mogą się znieść wyłącznie tam, gdzie leżą na jednej prostej i mają przeciwne zwroty – a warunek współliniowości jest spełniony tylko **w płaszczyźnie wyznaczonej przez oba równoległe przewody**:
- gdy w obu przewodach prądy płyną w **tę samą stronę** (zwroty zgodne), wektory $\vec{B}_1$ i $\vec{B}_2$ mają przeciwne zwroty wyłącznie **w pasie między przewodami** (w płaszczyźnie obu przewodów) – właśnie tam leży prosta zerowej indukcji, przesunięta bliżej przewodu ze słabszym prądem,
- gdy prądy płyną w **przeciwne strony**, w pasie między przewodami pola się **wzmacniają** (zwroty zgodne), a przeciwne zwroty występują wyłącznie **w płaszczyźnie obu przewodów na zewnątrz pasa między nimi** – prosta zerowania się pola leży po zewnętrznej stronie przewodu ze słabszym prądem!

```recap
title: Narzędzie fizyczne – superpozycja wektorów w polu elektrycznym i magnetycznym
prompt: Szukanie miejsca, w którym znoszą się dwa pola magnetyczne, przebiega dokładnie według tej samej logiki co szukanie punktu o zerowym natężeniu pola elektrycznego.
tabs:
  - label: Wektory współliniowe i prostopadłe
    text: 'Gdy dwa wektory $\vec{B}_1$ i $\vec{B}_2$ są prostopadłe (tworzą kąt $90^\circ$), wartość wektora wypadkowego obliczamy z twierdzenia Pitagorasa: $B_{\text{wyp}} = \sqrt{B_1^2 + B_2^2}$, a kąt odchylenia od $\vec{B}_1$ spełnia $\tan\alpha = \frac{B_2}{B_1}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wektory-i-rozkladanie-na-skladowe
    linkLabel: Przypomnij składanie wektorów
  - label: Analogia z elektrostatyką
    text: 'W elektrostatyce punkt o zerowym polu $\vec{E}_{\text{wyp}} = \vec{0}$ leży zawsze bliżej mniejszego co do wartości ładunku – między ładunkami jednoimiennymi, a na zewnątrz dla różnoimiennych. W magnetyzmie tę samą rolę grają zgodne i przeciwne zwroty prądów.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/prawo-coulomba-i-natezenie-pola-elektrycznego
    linkLabel: Porównaj z superpozycją pól elektrycznych
```

```derivation
prediction:
  question: 'Wyobraź sobie najpierw dwa równoległe prądy płynące w tę samą stronę. Jak połączysz ich pola w punkcie między przewodami?'
  choices:
    - label: 'Dodam moduły'
      correct: false
      feedback: 'Punkt leży z prawej strony jednego przewodu i z lewej drugiego. Narysuj oba okręgi pola i zaznacz styczne właśnie tam.'
    - label: 'Odejmę moduły i ustalę zwrot'
      correct: true
      feedback: 'Obejmij każdy przewód prawą dłonią. Między nimi palce wskazują przeciwne zwroty. Po odwróceniu jednego prądu trzeba dodać moduły.'
  figure:
    model: fizyka/dwa-przewody
    alt: 'Wektory indukcji pola od dwóch przewodów i ich suma w wybranym punkcie.'
title: 'Przykład 2 – Superpozycja pól dwóch równoległych przewodników i prosta zerowej indukcji'
intro: 'Dwa bardzo długie, cienkie, równoległe przewody umieszczono w próżni w odległości $d = 12\ \text{cm}$ ($0{,}12\ \text{m}$) od siebie, prostopadle do płaszczyzny rysunku. W pierwszym przewodzie (po lewej) płynie prąd $I_1 = 4{,}0\ \text{A}$, a w drugim (po prawej) prąd $I_2 = 8{,}0\ \text{A}$. Przyjmujemy $\mu_0 = 4\pi \cdot 10^{-7}\ \text{T}\cdot\text{m/A}$. Wyznacz położenie prostej (w płaszczyźnie obu przewodów), na której wypadkowa indukcja magnetyczna wynosi zero, oraz wartość indukcji dokładnie w połowie odległości między przewodami, gdy: a) oba prądy płyną przed płaszczyznę rysunku ($\odot$ i $\odot$, zwroty zgodne), b) pierwszy prąd płynie przed płaszczyznę ($\odot$), a drugi za płaszczyznę ($\otimes$, zwroty przeciwne).'
idea: 'W modelu nieskończenie długich przewodów najpierw regułą prawej dłoni sprawdzamy zwroty $\vec{B}_1$ i $\vec{B}_2$ w trzech obszarach płaszczyzny obu przewodów (na lewo od przewodu 1, między przewodami, na prawo od przewodu 2). Szukamy obszaru, w którym wektory są przeciwne i leżą bliżej mniejszego prądu $I_1$, a następnie rozwiązujemy równanie $B_1 = B_2$.'
parts:
  - label: 'a) prądy o zwrotach zgodnych (⊙ i ⊙)'
    task: 'B_{\text{śr}} \text{ oraz odległość } x \text{ punktu, gdzie } \vec{B}_{\text{wyp}} = \vec{0}'
    steps:
      - text: 'Regułą prawej dłoni (kciuk ku obserwatorowi $\odot$, palce przeciwnie do wskazówek zegara) sprawdzamy zwroty pól w pasie między przewodami: po prawej stronie przewodu 1 wektor $\vec{B}_1$ jest skierowany **w górę**, a po lewej stronie przewodu 2 wektor $\vec{B}_2$ jest skierowany **w dół**. W połowie odległości ($r = \frac{d}{2}$, czyli $0{,}060\ \text{m}$) wektory mają przeciwne zwroty, przy czym $B_2 > B_1$:'
        eq: '\begin{gathered} B_{\text{śr}} = B_2 - B_1 = \frac{\mu_0 I_2}{2\pi (d/2)} - \frac{\mu_0 I_1}{2\pi (d/2)} \\ B_{\text{śr}} = \frac{\mu_0 (I_2 - I_1)}{\pi d} \end{gathered}'
        op: 'Podstawiamy dane liczbowe i skracamy czynnik $\pi$'
        why: 'Iloraz $\frac{\mu_0}{\pi}$ jest równy $4 \cdot 10^{-7}\ \text{T}\cdot\text{m/A}$, a wektor wypadkowy ma zwrot silniejszego wektora $\vec{B}_2$ (w dół).'
      - eq: '\begin{gathered} B_{\text{śr}} = \frac{4 \cdot 10^{-7}\ \frac{\text{T}\cdot\text{m}}{\text{A}} \cdot (8{,}0\ \text{A} - 4{,}0\ \text{A})}{0{,}12\ \text{m}} \\ B_{\text{śr}} = \frac{16 \cdot 10^{-7}}{0{,}12}\ \text{T} \approx 1{,}33 \cdot 10^{-5}\ \text{T} = 13{,}3\ \mu\text{T} \end{gathered}'
        op: 'Przechodzimy do wyznaczenia odległości $x$ od przewodu 1, w której $B_1(x) = B_2(d - x)$'
        why: 'Warunkiem zerowania się dwóch przeciwnie skierowanych wektorów między przewodami jest równość ich wartości: $B_1 = B_2$.'
      - text: 'Oznaczamy przez $x$ odległość szukanej prostej od przewodu 1 (wówczas jej odległość od przewodu 2 wynosi $d - x$):'
        eq: '\frac{\mu_0 I_1}{2\pi x} = \frac{\mu_0 I_2}{2\pi (d - x)}'
        op: 'Dzielimy obie strony przez $\frac{\mu_0}{2\pi}$ i mnożymy przez $x(d - x)$'
        why: 'Stała $\frac{\mu_0}{2\pi} > 0$ skraca się całkowicie, a ponieważ $x \in (0; d)$, oba mianowniki są dodatnie.'
      - eq: '\begin{gathered} I_1 (d - x) = I_2 x \\ I_1 d = (I_1 + I_2) x \end{gathered}'
        op: 'Dzielimy obie strony przez $(I_1 + I_2)$ i podstawiamy dane liczbowe'
        why: 'Otrzymujemy wzór symboliczny $x = \frac{I_1}{I_1 + I_2} d$, w którym ułamek natężeń prądów jest bezwymiarowy.'
      - eq: 'x = \frac{4{,}0\ \text{A}}{4{,}0\ \text{A} + 8{,}0\ \text{A}} \cdot 12\ \text{cm} = \frac{1}{3} \cdot 12\ \text{cm}'
        op: 'Wykonujemy mnożenie i zapisujemy odpowiedź dla części a)'
        why: 'Prosta zerowej indukcji leży między przewodami, w odległości $4{,}0\ \text{cm}$ od przewodu 1 (i $8{,}0\ \text{cm}$ od dwa razy silniejszego przewodu 2).'
    final: 'B_{\text{śr}} \approx 13{,}3\ \mu\text{T}\ (\text{w dół}), \quad x = 4{,}0\ \text{cm}\ \text{między przewodami}'
  - label: 'b) prądy o zwrotach przeciwnych (⊙ i ⊗)'
    task: 'B_{\text{śr}}'' \text{ oraz odległość } x'' \text{ punktu, gdzie } \vec{B}_{\text{wyp}} = \vec{0}'
    steps:
      - text: 'Dla prądu $I_2$ skierowanego za płaszczyznę ($\otimes$) reguła prawej dłoni daje linie zgodne ze wskazówkami zegara: po lewej stronie przewodu 2 wektor $\vec{B}_2$ jest teraz skierowany **w górę** – zgodnie ze zwrotem $\vec{B}_1$. W połowie odległości wartości obu pól się dodają:'
        eq: 'B_{\text{śr}}'' = B_1 + B_2 = \frac{\mu_0 (I_1 + I_2)}{\pi d}'
        op: 'Podstawiamy dane liczbowe'
        why: 'Tym razem licznik zawiera sumę $I_1 + I_2 = 12{,}0\ \text{A}$, a wektor wypadkowy jest skierowany w górę.'
      - eq: '\begin{gathered} B_{\text{śr}}'' = \frac{4 \cdot 10^{-7}\ \frac{\text{T}\cdot\text{m}}{\text{A}} \cdot (4{,}0\ \text{A} + 8{,}0\ \text{A})}{0{,}12\ \text{m}} \\ B_{\text{śr}}'' = \frac{48 \cdot 10^{-7}}{0{,}12}\ \text{T} = 4{,}0 \cdot 10^{-5}\ \text{T} = 40\ \mu\text{T} \end{gathered}'
        op: 'Przechodzimy do wyznaczenia odległości $x''$ na lewo od słabszego przewodu 1, gdzie $B_1(x'') = B_2(d + x'')$'
        why: 'Na lewo od przewodu 1 wektor $\vec{B}_1$ jest skierowany w dół, a $\vec{B}_2$ w górę; odległość od przewodu 2 wynosi tam $d + x''$. Po prawej stronie silniejszego przewodu 2 zachodzi jednocześnie $r_2 < r_1$ i $I_2 > I_1$, więc tam zawsze $B_2 > B_1$ i zerowanie jest niemożliwe.'
      - text: 'Zapisujemy równość wartości obu pól w odległości $x''$ na lewo od przewodu 1:'
        eq: '\frac{\mu_0 I_1}{2\pi x''} = \frac{\mu_0 I_2}{2\pi (d + x'')}'
        op: 'Skracamy $\frac{\mu_0}{2\pi}$ i mnożymy obie strony przez $x''(d + x'')$'
        why: 'Ponieważ szukamy odległości $x'' > 0$, iloczyn mianowników $x''(d + x'')$ jest dodatni i możemy przenieść wyrazy z $x''$ na jedną stronę.'
      - eq: '\begin{gathered} I_1 (d + x'') = I_2 x'' \\ I_1 d = (I_2 - I_1) x'' \end{gathered}'
        op: 'Dzielimy obie strony przez $(I_2 - I_1)$ i podstawiamy dane liczbowe'
        why: 'Dla równych prądów przeciwnych ($I_1 = I_2$) różnica $(I_2 - I_1)$ wynosiłaby zero – wtedy pole nie zeruje się w żadnym punkcie w skończonej odległości.'
      - eq: 'x'' = \frac{4{,}0\ \text{A}}{8{,}0\ \text{A} - 4{,}0\ \text{A}} \cdot 12\ \text{cm} = \frac{4{,}0}{4{,}0} \cdot 12\ \text{cm}'
        op: 'Obliczamy ostateczną odległość $x''$'
        why: 'Prosta zerowej indukcji leży $12\ \text{cm}$ na lewo od przewodu 1 (wtedy od przewodu 2 dzieli ją $24\ \text{cm}$, czyli dokładnie dwa razy więcej niż od przewodu 1, co równoważy dwa razy większe natężenie prądu $I_2$).'
    final: 'B_{\text{śr}}'' = 40\ \mu\text{T}\ (\text{w górę}), \quad x'' = 12\ \text{cm}\ \text{na lewo od przewodu 1}'
result: 'Dla prądów zgodnych w środku mamy $B_{\text{śr}} \approx 13{,}3\ \mu\text{T}$ (w dół), a pole zeruje się między przewodami $4{,}0\ \text{cm}$ od przewodu 1. Dla prądów przeciwnych w środku mamy $B_{\text{śr}}'' = 40\ \mu\text{T}$ (w górę), a pole zeruje się na zewnątrz, $12\ \text{cm}$ na lewo od przewodu 1.'
```

## Pole magnetyczne długiej zwojnicy (solenoidu) i ferromagnetyki

Pojedynczy prostoliniowy przewód wytwarza dość słabe i szybko malejące z odległością pole magnetyczne. Jak otrzymać silne i **jednorodne** pole magnetyczne w laboratorium lub elektromagnesie? Wystarczy nawinąć długi drut ciasno, zwój przy zwoju, na kształt walcowej sprężyny. Taką cewkę nazywamy **zwojnicą**, a gdy jej długość $l$ jest znacznie większa od średnicy zwojów – **solenoidem**.

Dlaczego wewnątrz solenoidu pole staje się niezwykle silne i jednorodne? Ponieważ pola magnetyczne wytwarzane przez wszystkie $N$ sąsiednich zwojów **dodają się do siebie wewnątrz walca** wzdłuż jego osi, tworząc gęstą wiązkę równoległych linii pola. Natomiast na zewnątrz solenoidu pola pochodzące od górnej i dolnej części zwojów częściowo się znoszą, więc pole na zewnątrz jest znacznie słabsze i ma kształt dokładnie taki sam jak pole magnesu sztabkowego.

```callout
kind: definicja
title: Pole magnetyczne wewnątrz długiego solenoidu i reguła prawej dłoni
text: |
  W modelu **długiej zwojnicy (solenoidu)**, której długość $l$ jest znacznie większa od średnicy zwojów, a uzwojenie jest nawinięte ciasno i równomiernie, pole magnetyczne w jej wnętrzu (z dala od samych końców) jest **jednorodne**, skierowane wzdłuż osi zwojnicy, a wartość jego indukcji wynosi:

  $$
  B = \mu_0 \mu_r \frac{N I}{l} = \mu_0 \mu_r n I
  $$

  gdzie:
  - $\mu_0 = 4\pi \cdot 10^{-7}\ \text{T}\cdot\text{m/A}$ to przenikalność magnetyczna próżni,
  - $\mu_r$ to **względna przenikalność magnetyczna** ośrodka wypełniającego wnętrze zwojnicy (wielkość bezwymiarowa; dla próżni $\mu_r = 1$, dla powietrza $\mu_r \approx 1$; w ferromagnetykach wartość $\mu_r$ zależy od stopnia namagnesowania rdzenia i w zadaniach jest podawana dla ustalonego punktu pracy poniżej nasycenia),
  - $N$ to całkowita liczba zwojów, $l$ to długość zwojnicy ($\text{m}$), a $n = \frac{N}{l}$ to **gęstość uzwojenia** (liczba zwojów na $1\ \text{m}$ długości, jednostka $\text{m}^{-1}$),
  - $I$ to natężenie prądu w uzwojeniu ($\text{A}$).

  **Reguła prawej dłoni dla zwojnicy:** obejmij zwojnicę prawą dłonią tak, aby **cztery zgięte palce** wskazywały kierunek przepływu prądu $I$ w zwojach. Wtedy odchylony **kciuk** wskaże zwrot wektora $\vec{B}$ wewnątrz zwojnicy – czyli koniec zwojnicy pełniący rolę bieguna północnego **N**!
```

Zwróć uwagę na bardzo podstępny fakt kryjący się w tym wzorze: w modelu długiego solenoidu wartość indukcji $B$ wewnątrz **nie zależy od promienia ani pola przekroju zwojnicy**, tylko od **gęstości uzwojenia $n = \frac{N}{l}$** oraz natężenia prądu $I$ i rodzaju rdzenia $\mu_r$.

### Dlaczego żelazny rdzeń potrafi wzmocnić pole tysiąckrotnie? Ferromagnetyki

Jeśli do wnętrza zwojnicy wsuniesz pręt z miedzi albo aluminium, miernik pola magnetycznego nie zarejestruje prawie żadnej zmiany (dla diamagnetyków takich jak miedź, woda czy bizmut $\mu_r$ jest odrobinę mniejsze od $1$, a dla paramagnetyków takich jak aluminium czy tlen – odrobinę większe od $1$). Jeżeli jednak wsuniesz rdzeń z **żelaza, niklu, kobaltu** lub ich specjalnych stopów, wartość indukcji $B$ skacze nagle kilkaset, a nawet kilka tysięcy razy! Te wyjątkowe substancje nazywamy **ferromagnetykami** ($\mu_r \gg 1$).

Skąd bierze się tak gigantyczne wzmocnienie? W atomach ferromagnetyków niesparowane elektrony nadają każdemu atomowi własny maleńki moment magnetyczny (jak mikroskopowa igła kompasu). Oddziaływania kwantowe sprawiają, że sąsiednie atomy w krysztale ferromagnetyka samorzutnie ustawiają swoje pola **równolegle** w całych mikroskopijnych obszarach zwanych **domenami magnetycznymi** (o rozmiarach rzędu mikrometrów).
- W nienamagnesowanym kawałku żelaza domeny są skierowane chaotycznie we wszystkie strony, więc ich pola wzajemnie się znoszą i na zewnątrz żelazo nie przyciąga spinaczy.
- Gdy włączymy zewnętrzne pole $\vec{B}_0$ zwojnicy, domeny ustawione zgodnie z polem **rozrastają się kosztem pozostałych**, a ich kierunki namagnesowania obracają się zgodnie z $\vec{B}_0$. W rezultacie miliony mikroskopowych „magnesików” rdzenia dodają swoje pole do pola zwojnicy – stąd ogromna wartość $\mu_r$. (Kiedy niemal wszystkie domeny ustawią się już w jednym kierunku, następuje **nasycenie magnetyczne** i dalszy wzrost prądu daje już znacznie mniejszy przyrost indukcji).

Nie każdy ferromagnetyk zachowuje się jednakowo po wyłączeniu prądu w zwojnicy:
- **Ferromagnetyki miękkie** (np. czyste żelazo, stal krzemowa, permaloj): ich domeny bardzo łatwo porządkują się w polu, ale po wyłączeniu prądu niemal natychmiast wracają do nieuporządkowania. Wykorzystujemy je w **rdzeniach elektromagnesów i transformatorów**, gdzie pole trzeba szybko włączać, wyłączać lub wielokrotnie w ciągu sekundy odwracać.
- **Ferromagnetyki twarde** (np. stal węglowa, stopy Alnico, spieki neodymowe NdFeB): trudniej je namagnesować, ale po usunięciu zewnętrznego pola domeny pozostają zablokowane w uporządkowanym położeniu. Z nich wytwarza się **magnesy trwałe**.

```callout
kind: zapamietaj
title: Temperatura Curie – granica magnetyzmu
text: |
  Uporządkowanie domen magnetycznych w ferromagnetyku jest nieustannie zakłócane przez chaotyczne drgania cieplne atomów. Dla każdego ferromagnetyka istnieje charakterystyczna temperatura graniczna zwana **temperaturą Curie** ($T_C$):
  - dla żelaza $T_C \approx 770^\circ\text{C}$, dla niklu $T_C \approx 358^\circ\text{C}$, dla kobaltu $T_C \approx 1120^\circ\text{C}$, a dla popularnych magnesów neodymowych już około $310^\circ\text{C}$ (choć utrata właściwości użytkowych zaczyna się znacznie niżej, ok. $80^\circ\text{C}$).

  Powyżej temperatury Curie energia drgań termicznych niszczy uporządkowanie domenowe – **ferromagnetyk traci swoje właściwości ferromagnetyczne i zamienia się w zwykły paramagnetyk** ($\mu_r \approx 1$).
```

```derivation
title: 'Przykład 3 – Indukcja magnetyczna w solenoidzie bez rdzenia i z rdzeniem stalowym'
intro: 'Długa zwojnica o długości $l = 0{,}40\ \text{m}$ składa się z $N = 800$ równo nawiniętych zwojów drutu, przez które płynie stały prąd o natężeniu $I = 1{,}5\ \text{A}$. Przyjmujemy $\mu_0 = 4\pi \cdot 10^{-7}\ \text{T}\cdot\text{m/A}$. Oblicz wartość indukcji magnetycznej w środku tej zwojnicy: a) gdy jej wnętrze wypełnia powietrze ($\mu_r = 1$), b) po wsunięciu rdzenia ze stali krzemowej o względnej przenikalności magnetycznej $\mu_r = 400$ (w zakresie poniżej nasycenia).'
idea: 'Najpierw obliczamy gęstość uzwojenia $n = \frac{N}{l}$, potem wartość indukcji w zwojnicy powietrznej $B_0 = \mu_0 n I$, a w części b) mnożymy otrzymany wynik przez bezwymiarową przenikalność względną $\mu_r$.'
parts:
  - label: 'a) zwojnica z powietrzem w środku (μr = 1)'
    task: 'B_0 = \mu_0 \frac{N I}{l}'
    steps:
      - text: 'Wyznaczamy gęstość uzwojenia $n$, czyli liczbę zwojów przypadającą na każdy metr długości solenoidu:'
        eq: 'n = \frac{N}{l} = \frac{800}{0{,}40\ \text{m}} = 2000\ \text{m}^{-1}'
        op: 'Zapisujemy wzór na indukcję magnetyczną wewnątrz długiego solenoidu dla $\mu_r = 1$'
        why: 'Model długiej zwojnicy zakłada, że pole w jej środku jest jednorodne i równe $\mu_0 n I$.'
      - eq: 'B_0 = \mu_0 n I'
        op: 'Kontrolujemy jednostki i podstawiamy dane liczbowe'
        why: 'Jednostka: $\frac{\text{T}\cdot\text{m}}{\text{A}} \cdot \frac{1}{\text{m}} \cdot \text{A} = \text{T}$, zatem wynik otrzymamy w teslach.'
      - eq: '\begin{gathered} B_0 = 4\pi \cdot 10^{-7}\ \frac{\text{T}\cdot\text{m}}{\text{A}} \cdot 2000\ \text{m}^{-1} \cdot 1{,}5\ \text{A} \\ B_0 = 4\pi \cdot 10^{-7} \cdot 3000\ \text{T} = 1{,}2\pi \cdot 10^{-3}\ \text{T} \end{gathered}'
        op: 'Podstawiamy przybliżenie $\pi \approx 3{,}1416$ i zaokrąglamy do trzech cyfr znaczących'
        why: '$1{,}2 \cdot 3{,}1416 \approx 3{,}77$, a czynnik $10^{-3}\ \text{T}$ zapisujemy wygodnie jako militesle ($\text{mT}$).'
    final: 'B_0 \approx 3{,}77 \cdot 10^{-3}\ \text{T} = 3{,}77\ \text{mT}'
  - label: 'b) zwojnica po wsunięciu rdzenia ze stali krzemowej (μr = 400)'
    task: 'B = \mu_r B_0'
    steps:
      - text: 'Wsunięcie rdzenia ferromagnetycznego o względnej przenikalności $\mu_r = 400$ wzmacnia indukcję magnetyczną dokładnie $\mu_r$-krotnie (przy niezmienionym prądzie $I$):'
        eq: 'B = \mu_r B_0 = \mu_r \cdot 1{,}2\pi \cdot 10^{-3}\ \text{T}'
        op: 'Podstawiamy $\mu_r = 400$ i wykonujemy mnożenie przed końcowym zaokrągleniem'
        why: 'Użycie niezaokrąglonej wartości $1{,}2\pi \cdot 10^{-3}\ \text{T}$ pozwala uniknąć błędu zaokrągleń pośrednich.'
      - eq: 'B = 400 \cdot 1{,}2\pi \cdot 10^{-3}\ \text{T} = 0{,}48\pi\ \text{T}'
        op: 'Obliczamy wartość liczbową dla $\pi \approx 3{,}1416$'
        why: '$0{,}48 \cdot 3{,}1416 \approx 1{,}508$, więc po zaokrągleniu do trzech cyfr znaczących otrzymujemy $1{,}51\ \text{T}$.'
    final: 'B \approx 1{,}51\ \text{T}'
result: 'Indukcja wewnątrz powietrznego solenoidu wynosi $B_0 \approx 3{,}77\ \text{mT}$, a po wsunięciu stalowego rdzenia wzrasta czterystukrotnie do $B \approx 1{,}51\ \text{T}$ (to poziom zbliżony do pola skanera MRI).'
```

## Pole magnetyczne Ziemi, magnetosfera i zorze polarne

Wróćmy teraz do pytania z ostatniego kroku pierwszej symulacji. Dlaczego biegun północny **N** igły kompasu zwraca się ku północy geograficznej? Z zasady przyciągania biegunów **różnoimiennych** wynika jednoznaczny wniosek: **w pobliżu północnego bieguna geograficznego Ziemi znajduje się południowy biegun magnetyczny S!** Natomiast w pobliżu geograficznego bieguna południowego (na Antarktydzie) leży magnetyczny biegun północny **N**, z którego wychodzą linie pola magnetycznego naszej planety.

Co wytwarza to pole? Nie jest nim żaden gigantyczny kawałek stałego żelaza w jądrze Ziemi – temperatura w jądrze przekracza $5000^\circ\text{C}$, czyli jest znacznie wyższa od temperatury Curie żelaza ($770^\circ\text{C}$), więc stały ferromagnetyzm jest tam niemożliwy. Ziemskie pole magnetyczne generuje mechanizm **geodynama**: ruchy konwekcyjne płynnego, przewodzącego prąd żelaza i niklu w zewnętrznym jądrze Ziemi połączone z ruchem obrotowym planety podtrzymują olbrzymie prądy elektryczne.

Oś magnetyczna Ziemi jest nachylona pod niewielkim kątem (obecnie ok. $10^\circ$) względem osi obrotu planety i powoli wędruje w czasie. Dlatego linie pola w Polsce nie biegną poziomo – wchodzą pod ziemię pod kątem około $67^\circ$ do poziomu (tzw. **inklinacja magnetyczna**), a kierunek północy magnetycznej różni się od północy geograficznej o kilka stopni (**deklinacja magnetyczna**). Wektor indukcji pola Ziemi rozkłada się więc na składową poziomą $B_{Z,\text{poz}} \approx 20\ \mu\text{T}$ (to ona obraca zwykłą płaską igłę kompasu) oraz silniejszą składową pionową skierowaną w dół ($B_{Z,\text{pion}} \approx 45\ \mu\text{T}$).

```callout
kind: uwaga
title: Magnetosfera jako tarcza planety i powstawanie zórz polarnych
text: |
  Przestrzeń wokół Ziemi zdominowana przez ziemskie pole magnetyczne tworzy **magnetosferę** rozciągającą się na dziesiątki tysięcy kilometrów. Słońce nieustannie wyrzuca strumień szybkich naładowanych cząstek (głównie protonów i elektronów) zwany **wiatrem słonecznym**.

  Gdy cząstki wiatru słonecznego docierają do magnetosfery, pole magnetyczne odchyla ich tory (za pomocą siły Lorentza, którą dokładnie policzymy za dwie lekcje), dzięki czemu większość promieniowania korpuskularnego omija Ziemię i nie zdmuchuje naszej atmosfery. Część cząstek zostaje jednak uwięziona i spływa po liniach pola magnetycznego w stronę obu biegunów. Tam cząstki wpadają w górne warstwy atmosfery, zderzają się z atomami tlenu i azotu, wzbudzając je do świecenia – w ten sposób powstają **zorze polarne** (zielone i czerwone światło tlenu oraz fioletowo-niebieskie azotu).
```

## Spróbuj samodzielnie

```reveal
title: 'Zadanie 1: Prąd wytwarzający pole równe polu magnetycznemu Ziemi'
prompt: 'Jakie natężenie prądu $I$ musi płynąć w długim, prostoliniowym przewodzie umieszczonym w powietrzu, aby w odległości $r_1 = 4{,}0\ \text{cm}$ od jego osi wytworzyć pole magnetyczne o indukcji $B_1 = 50\ \mu\text{T}$ (równej całkowitej indukcji pola Ziemi w Polsce)? W jakiej odległości $r_2$ od tego samego przewodu indukcja magnetyczna będzie cztery razy większa ($B_2 = 200\ \mu\text{T}$)? Przyjmujemy $\mu_0 = 4\pi \cdot 10^{-7}\ \text{T}\cdot\text{m/A}$.'
hint: 'Przekształć wzór $B_1 = \frac{\mu_0 I}{2\pi r_1}$ względem natężenia $I$ i pamiętaj o zamianie centymetrów na metry oraz mikrotesli na tesle.'
intro: 'Dane: $r_1 = 4{,}0\ \text{cm}$ ($0{,}040\ \text{m}$), $B_1 = 50\ \mu\text{T}$ ($5{,}0 \cdot 10^{-5}\ \text{T}$), $B_2 = 200\ \mu\text{T}$ ($4 B_1$), $\mu_0 = 4\pi \cdot 10^{-7}\ \text{T}\cdot\text{m/A}$.'
idea: 'W modelu długiego prostoliniowego przewodu wyznaczamy symbolicznie $I$, skracając $2\pi$ w stałej $\mu_0$, a dla odległości $r_2$ korzystamy z odwrotnej proporcjonalności $B \propto \frac{1}{r}$.'
parts:
  - label: 'a) wyznaczenie natężenia prądu I'
    task: 'I = \frac{2\pi r_1 B_1}{\mu_0}'
    steps:
      - text: 'Wychodzimy ze wzoru na wartość indukcji magnetycznej w odległości $r_1$ od osi długiego przewodu:'
        eq: 'B_1 = \frac{\mu_0 I}{2\pi r_1}'
        op: 'Mnożymy obie strony przez $2\pi r_1$ i dzielimy przez $\mu_0$'
        why: 'Wyznaczamy szukane natężenie prądu $I$ w postaci symbolicznej przed podstawieniem liczb.'
      - eq: 'I = \frac{2\pi r_1 B_1}{\mu_0}'
        op: 'Kontrolujemy jednostki i podstawiamy dane w jednostkach SI'
        why: 'Jednostka: $\frac{\text{m}\cdot\text{T}}{\text{T}\cdot\text{m/A}} = \text{A}$, a liczba $2\pi$ skróci się z $4\pi$ w stałej $\mu_0$.'
      - eq: '\begin{gathered} I = \frac{2\pi \cdot 0{,}040\ \text{m} \cdot 5{,}0 \cdot 10^{-5}\ \text{T}}{4\pi \cdot 10^{-7}\ \frac{\text{T}\cdot\text{m}}{\text{A}}} \\ I = \frac{0{,}040 \cdot 5{,}0 \cdot 10^{-5}}{2 \cdot 10^{-7}}\ \text{A} = \frac{2{,}0 \cdot 10^{-6}}{2 \cdot 10^{-7}}\ \text{A} \end{gathered}'
        op: 'Dzielimy $2{,}0 \cdot 10^{-6}$ przez $2 \cdot 10^{-7}$'
        why: 'Iloraz potęg $\frac{10^{-6}}{10^{-7}}$ wynosi $10$, więc otrzymujemy dokładnie $10\ \text{A}$.'
    final: 'I = 10\ \text{A}'
  - label: 'b) odległość r₂, w której indukcja jest czterokrotnie większa'
    task: 'r_2 = \frac{B_1}{B_2}\,r_1'
    steps:
      - text: 'Dla ustalonego natężenia $I$ zachodzi równość $B_1 r_1 = B_2 r_2$, z której wyznaczamy $r_2$:'
        eq: 'r_2 = \frac{B_1}{B_2}\,r_1'
        op: 'Podstawiamy $B_1 = 50\ \mu\text{T}$, $B_2 = 200\ \mu\text{T}$ oraz $r_1 = 4{,}0\ \text{cm}$'
        why: 'Czterokrotny wzrost wartości indukcji wymaga czterokrotnego zbliżenia się do przewodu.'
      - eq: 'r_2 = \frac{50\ \mu\text{T}}{200\ \mu\text{T}} \cdot 4{,}0\ \text{cm} = \frac{1}{4} \cdot 4{,}0\ \text{cm}'
        op: 'Wykonujemy mnożenie'
        why: 'Otrzymujemy $r_2 = 1{,}0\ \text{cm}$ (czyli $0{,}010\ \text{m}$).'
    final: 'r_2 = 1{,}0\ \text{cm}'
result: 'W przewodzie musi płynąć prąd o natężeniu $I = 10\ \text{A}$, a czterokrotnie większą indukcję ($200\ \mu\text{T}$) zaobserwujemy w odległości $r_2 = 1{,}0\ \text{cm}$ od osi przewodu.'
```

```reveal
title: 'Zadanie 2: Kompas pod poziomym przewodem w polu Ziemi'
prompt: 'Długi, prostoliniowy przewód umieszczono poziomo dokładnie w kierunku południe–północ, na wysokości $r = 5{,}0\ \text{cm}$ nad małym płaskim kompasem. W miejscu doświadczenia składowa pozioma pola magnetycznego Ziemi wynosi $B_{Z,\text{poz}} = 20\ \mu\text{T}$ i jest skierowana na północ. Przez przewód puszczono stały prąd o natężeniu $I = 5{,}0\ \text{A}$ płynący z południa na północ. Przyjmujemy $\mu_0 = 4\pi \cdot 10^{-7}\ \text{T}\cdot\text{m/A}$. Wyznacz: a) wartość i kierunek indukcji magnetycznej $B_{\text{przew}}$ wytwarzanej przez przewód w miejscu igły kompasu, b) kąt $\alpha$, o jaki igła kompasu odchyli się od północy, oraz wartość poziomej indukcji wypadkowej $B_{\text{wyp}}$.'
hint: 'Obejmij przewód prawą dłonią (kciuk na północ) i sprawdź, w którą stronę pokazują palce POD przewodem (wschód czy zachód?). Następnie złóż dwa prostopadłe wektory indukcji za pomocą twierdzenia Pitagorasa i tangensa.'
intro: 'Dane: $r = 5{,}0\ \text{cm}$ ($0{,}050\ \text{m}$), $B_{Z,\text{poz}} = 20\ \mu\text{T}$, $I = 5{,}0\ \text{A}$, $\mu_0 = 4\pi \cdot 10^{-7}\ \text{T}\cdot\text{m/A}$.'
idea: 'Przewód ustawiony wzdłuż południka wytwarza pod sobą poziome pole prostopadłe do poziomej składowej pola Ziemi (w kierunku wschód–zachód). Ponieważ igła płaskiego kompasu obraca się wyłącznie w płaszczyźnie poziomej, składamy dwa prostopadłe wektory poziome z twierdzenia Pitagorasa, a kąt odchylenia wyznaczamy z $\tan\alpha = \frac{B_{\text{przew}}}{B_{Z,\text{poz}}}$.'
parts:
  - label: 'a) indukcja magnetyczna od przewodu w miejscu igły'
    task: 'B_{\text{przew}} = \frac{\mu_0 I}{2\pi r}'
    steps:
      - text: 'Stosujemy regułę prawej dłoni: kciuk kierujemy poziomo na północ (zgodnie z prądem). Zgięte palce nad przewodem kierują się na wschód, a **pod przewodem** (w miejscu kompasu) wskazują dokładnie na **zachód**. Obliczamy wartość indukcji $B_{\text{przew}}$:'
        eq: 'B_{\text{przew}} = \frac{\mu_0 I}{2\pi r}'
        op: 'Podstawiamy dane liczbowe i skracamy czynnik $2\pi$'
        why: '$\frac{\mu_0}{2\pi} = 2 \cdot 10^{-7}\ \text{T}\cdot\text{m/A}$, a jednostki skracają się do tesli.'
      - eq: '\begin{gathered} B_{\text{przew}} = 2 \cdot 10^{-7}\ \frac{\text{T}\cdot\text{m}}{\text{A}} \cdot \frac{5{,}0\ \text{A}}{0{,}050\ \text{m}} \\ B_{\text{przew}} = 2 \cdot 10^{-7}\ \text{T} \cdot 100 = 2{,}0 \cdot 10^{-5}\ \text{T} \end{gathered}'
        op: 'Zamieniamy wynik na mikrotesle ($1\ \mu\text{T} = 10^{-6}\ \text{T}$)'
        why: 'Wartość $2{,}0 \cdot 10^{-5}\ \text{T}$ odpowiada $20\ \mu\text{T}$, czyli jest równa poziomej składowej pola Ziemi.'
    final: 'B_{\text{przew}} = 20\ \mu\text{T}\ (\text{na zachód})'
  - label: 'b) kąt odchylenia igły i wypadkowa indukcja pozioma'
    task: '\alpha \text{ oraz } B_{\text{wyp}}'
    steps:
      - text: 'Wektor $\vec{B}_{Z,\text{poz}}$ wskazuje północ, a wektor $\vec{B}_{\text{przew}}$ wskazuje zachód – oba wektory leżą w płaszczyźnie poziomej i są do siebie **prostopadłe**. Igła kompasu ustawia się wzdłuż ich sumy wektorowej $\vec{B}_{\text{wyp}}$, tworząc z północą kąt $\alpha$ na zachód:'
        eq: '\tan\alpha = \frac{B_{\text{przew}}}{B_{Z,\text{poz}}} = \frac{20\ \mu\text{T}}{20\ \mu\text{T}} = 1'
        op: 'Odczytujemy kąt ostry, dla którego $\tan\alpha = 1$, i obliczamy wartość $B_{\text{wyp}}$ z twierdzenia Pitagorasa'
        why: 'Dla $\tan\alpha = 1$ mamy $\alpha = 45^\circ$, a długość przekątnej kwadratu o boku $20\ \mu\text{T}$ wynosi $20\sqrt{2}\ \mu\text{T}$.'
      - eq: '\begin{gathered} B_{\text{wyp}} = \sqrt{B_{Z,\text{poz}}^2 + B_{\text{przew}}^2} \\ B_{\text{wyp}} = \sqrt{(20\ \mu\text{T})^2 + (20\ \mu\text{T})^2} = 20\sqrt{2}\ \mu\text{T} \end{gathered}'
        op: 'Wyznaczamy przybliżenie liczbowe dla $\sqrt{2} \approx 1{,}414$'
        why: '$20 \cdot 1{,}414 \approx 28{,}3\ \mu\text{T}$.'
    final: '\alpha = 45^\circ\ (\text{na zachód}), \quad B_{\text{wyp}} \approx 28{,}3\ \mu\text{T}'
result: 'Przewód wytwarza pod sobą pole $B_{\text{przew}} = 20\ \mu\text{T}$ skierowane na zachód. Igła kompasu odchyli się dokładnie o $45^\circ$ na zachód (wskaże północny zachód), a wypadkowa indukcja pozioma wyniesie ok. $28{,}3\ \mu\text{T}$.'
```

```reveal
title: 'Zadanie 3: Elektromagnes zasilany z akumulatora 12 V'
prompt: 'Długa zwojnica elektromagnesu ma długość $l = 0{,}50\ \text{m}$, składa się z $N = 1000$ zwojów drutu miedzianego o całkowitym oporze elektrycznym $R = 6{,}0\ \Omega$, a jej wnętrze wypełnia rdzeń z miękkiego żelaza o względnej przenikalności magnetycznej $\mu_r = 250$. Zwojnicę podłączono do akumulatora o napięciu stałym $U = 12\ \text{V}$ (pomijamy opór wewnętrzny akumulatora i przewodów doprowadzających). Przyjmujemy $\mu_0 = 4\pi \cdot 10^{-7}\ \text{T}\cdot\text{m/A}$. Wyznacz natężenie prądu $I$ w uzwojeniu oraz wartość indukcji magnetycznej $B$ wewnątrz rdzenia.'
hint: 'Połącz prawo Ohma ($I = \frac{U}{R}$) ze wzorem na indukcję wewnątrz długiego solenoidu z rdzeniem ($B = \mu_0 \mu_r \frac{N I}{l}$).'
intro: 'Dane: $l = 0{,}50\ \text{m}$, $N = 1000$, $R = 6{,}0\ \Omega$, $\mu_r = 250$, $U = 12\ \text{V}$, $\mu_0 = 4\pi \cdot 10^{-7}\ \text{T}\cdot\text{m/A}$.'
idea: 'Najpierw z prawa Ohma obliczamy prąd płynący przez uzwojenie, a następnie podstawiamy go do wzoru na indukcję magnetyczną solenoidu z rdzeniem ferromagnetycznym.'
parts:
  - task: 'I = \frac{U}{R}, \quad B = \mu_0 \mu_r \frac{N U}{l R}'
    steps:
      - text: 'W stanie ustalonym dla prądu stałego uzwojenie zachowuje się jak opornik o oporze $R$. Z prawa Ohma wyznaczamy natężenie prądu $I$ na literach i obliczamy jego wartość:'
        eq: 'I = \frac{U}{R} = \frac{12\ \text{V}}{6{,}0\ \Omega} = 2{,}0\ \text{A}'
        op: 'Zapisujemy wzór na indukcję magnetyczną wewnątrz długiego solenoidu z rdzeniem i łączymy go z $I = \frac{U}{R}$'
        why: 'Jednostką ilorazu $\frac{\text{V}}{\Omega}$ jest amper ($\text{A}$). W modelu długiej zwojnicy pole wewnątrz rdzenia jest jednorodne.'
      - eq: 'B = \mu_0 \mu_r \frac{N I}{l} = \mu_0 \mu_r \frac{N U}{l R}'
        op: 'Kontrolujemy jednostki SI i podstawiamy dane liczbowe'
        why: 'Jednostka: $\frac{\text{T}\cdot\text{m}}{\text{A}} \cdot 1 \cdot \frac{1 \cdot \text{A}}{\text{m}} = \text{T}$.'
      - eq: '\begin{gathered} B = 4\pi \cdot 10^{-7}\ \frac{\text{T}\cdot\text{m}}{\text{A}} \cdot 250 \cdot \frac{1000 \cdot 2{,}0\ \text{A}}{0{,}50\ \text{m}} \\ B = 4\pi \cdot 10^{-7} \cdot 250 \cdot 4000\ \text{T} \end{gathered}'
        op: 'Mnożymy $250 \cdot 4000 = 10^6$ i upraszczamy potęgi dziesiątki'
        why: 'Iloczyn $10^{-7} \cdot 10^6$ wynosi $10^{-1}$ ($0{,}1$), co daje dokładną postać $0{,}4\pi\ \text{T}$.'
      - eq: 'B = 4\pi \cdot 10^{-7} \cdot 10^6\ \text{T} = 0{,}4\pi\ \text{T}'
        op: 'Podstawiamy $\pi \approx 3{,}1416$ i zaokrąglamy do trzech cyfr znaczących'
        why: '$0{,}4 \cdot 3{,}1416 \approx 1{,}257\ \text{T} \approx 1{,}26\ \text{T}$.'
    final: 'I = 2{,}0\ \text{A}, \quad B \approx 1{,}26\ \text{T}'
result: 'Przez uzwojenie elektromagnesu płynie prąd o natężeniu $I = 2{,}0\ \text{A}$, który wytwarza w żelaznym rdzeniu pole magnetyczne o indukcji $B \approx 1{,}26\ \text{T}$.'
```

## Sprawdź się

```quiz
title: 'Quiz: Pole magnetyczne przewodnika, zwojnicy i ferromagnetyki'
questions:
  - question: 'Przez długi, pionowy przewód prostoliniowy płynie prąd elektryczny skierowany pionowo w dół. Patrząc na ten przewód dokładnie z góry, w którą stronę biegną linie wytwarzanego przez niego pola magnetycznego?'
    options:
      - text: 'Promieniście na zewnątrz od osi przewodu.'
        feedback: 'Linie pola magnetycznego są zawsze zamkniętymi pętlami – promieniście od źródła wychodzą linie pola elektrostatycznego, nie magnetycznego!'
      - text: 'Po współśrodkowych okręgach zgodnie z ruchem wskazówek zegara.'
        correct: true
      - text: 'Po współśrodkowych okręgach przeciwnie do ruchu wskazówek zegara.'
        feedback: 'Taki zwrot otrzymujesz dla prądu płynącego w górę albo przy użyciu lewej dłoni zamiast prawej. Skieruj kciuk PRAWEJ dłoni w dół!'
      - text: 'Równolegle do przewodu, pionowo w górę.'
        feedback: 'Linie pola magnetycznego prostego przewodu leżą zawsze w płaszczyznach prostopadłych do przewodu, nigdy równolegle do niego.'
    explanation: 'Zgodnie z regułą prawej dłoni kierujemy kciuk prawej dłoni pionowo w dół (wzdłuż prądu). Patrząc z góry, zgięte palce prawej dłoni zakręcają po okręgach zgodnie z ruchem wskazówek zegara.'
  - question: 'W odległości $r$ od długiego prostoliniowego przewodu z prądem o natężeniu $I$ wartość indukcji magnetycznej wynosi $B_0$. Ile wyniesie wartość indukcji magnetycznej, jeżeli natężenie prądu zwiększymy trzykrotnie, a odległość od przewodu zwiększymy dwukrotnie?'
    options:
      - text: '$\frac{3}{4} B_0$'
        feedback: 'Czynnik $4$ w mianowniku (czyli pomnożenie przez $\frac{1}{2^2} = \frac{1}{4}$) pojawiłby się dla zależności odwrotnie kwadratowej ($\propto \frac{1}{r^2}$). Wokół długiego przewodu indukcja zależy od pierwszej potęgi odległości: $B \propto \frac{1}{r}$!'
      - text: '$6 B_0$'
        feedback: 'Oddalenie się od przewodu osłabia pole magnetyczne (mianownik rośnie dwukrotnie), więc nie mnożymy przez $2$, lecz dzielimy przez $2$.'
      - text: '$\frac{2}{3} B_0$'
        feedback: 'Ten ułamek odpowiada odwrotnej zmianie parametrów – tutaj prąd rośnie $3$ razy (licznik $\times 3$), a odległość rośnie $2$ razy (mianownik $\times 2$).'
      - text: '$\frac{3}{2} B_0$'
        correct: true
    explanation: 'Ze wzoru $B = \frac{\mu_0 I}{2\pi r}$ dla nowych parametrów otrzymujemy $B'' = \frac{\mu_0 (3I)}{2\pi (2r)}$, czyli $B'' = \frac{3}{2} B_0$.'
  - question: 'Dwa długie równoległe przewody umieszczono w odległości $d$ od siebie. Przez przewód A płynie prąd $I_A = 2\ \text{A}$, a przez przewód B prąd $I_B = 6\ \text{A}$ w tym samym kierunku i o tym samym zwrocie. Gdzie leży prosta, na której wypadkowa indukcja magnetyczna wynosi zero?'
    options:
      - text: 'Między przewodami, w odległości $\frac{1}{4} d$ od przewodu A.'
        correct: true
      - text: 'Między przewodami, w odległości $\frac{1}{4} d$ od przewodu B.'
        feedback: 'Bliżej silniejszego prądu $I_B$ jego pole byłoby dodatkowo wzmocnione małą odległością i nigdy nie wyrównałoby słabszego pola $B_A$. Punkt zerowania leży zawsze bliżej słabszego prądu!'
      - text: 'Na zewnątrz pasa między przewodami, po stronie przewodu A.'
        feedback: 'Na zewnątrz pasa dla prądów o zgodnych zwrotach oba wektory $\vec{B}_A$ i $\vec{B}_B$ mają ten sam zwrot i dodają się do siebie – znoszą się wyłącznie między przewodami.'
      - text: 'Dokładnie w połowie odległości między przewodami ($\frac{1}{2} d$).'
        feedback: 'W połowie odległości pole zerowałoby się tylko wtedy, gdyby oba natężenia prądów były równe ($I_A = I_B$).'
    explanation: 'Dla prądów o zgodnych zwrotach wektory $\vec{B}_A$ i $\vec{B}_B$ są przeciwne w pasie między przewodami. Z równości wartości pól $\frac{I_A}{x} = \frac{I_B}{d - x}$ dla $I_A = 2\ \text{A}$ i $I_B = 6\ \text{A}$ wynika zależność $d - x = 3x$, skąd $x = \frac{1}{4} d$ od przewodu A.'
  - question: 'Dlaczego na rdzeń elektromagnesu podnoszącego złom stalowy (który musi móc szybko chwytać i puszczać ciężkie elementy) wybiera się ferromagnetyk miękki, a nie ferromagnetyk twardy?'
    options:
      - text: 'Ponieważ ferromagnetyk miękki ma wyższą temperaturę Curie niż jakikolwiek ferromagnetyk twardy.'
        feedback: 'W temperaturze pokojowej oba typy ferromagnetyków pracują znacznie poniżej temperatury Curie – o łatwym zwalnianiu ładunku decyduje zanik namagnesowania po wyłączeniu prądu, a nie wartość temperatury Curie.'
      - text: 'Ponieważ ferromagnetyk miękki ma przenikalność magnetyczną $\mu_r < 1$, co ogranicza przegrzewanie cewki.'
        feedback: 'Wszystkie ferromagnetyki mają bardzo dużą przenikalność magnetyczną $\mu_r \gg 1$; wartość $\mu_r < 1$ cechuje diamagnetyki.'
      - text: 'Ponieważ po wyłączeniu prądu ferromagnetyk miękki niemal całkowicie się rozmagnesowuje, więc elektromagnes może puścić podniesiony ładunek.'
        correct: true
      - text: 'Ponieważ ferromagnetyk twardy w ogóle nie wzmacnia pola magnetycznego wewnątrz zwojnicy.'
        feedback: 'Ferromagnetyk twardy również silnie wzmacnia pole, ale po wyłączeniu prądu sam pozostaje trwałym magnesem i ładunek nie chciałby odpaść od dźwigu!'
    explanation: 'W ferromagnetyku miękkim domeny magnetyczne łatwo ustawiają się w polu cewki, ale po wyłączeniu prądu wracają do chaotycznego ułożenia, dzięki czemu elektromagnes traci namagnesowanie i uwalnia ładunek.'
  - question: 'Które z poniższych stwierdzeń dotyczących pola magnetycznego Ziemi jest prawdziwe?'
    options:
      - text: 'Źródłem pola magnetycznego Ziemi jest stały magnes żelazny w jej gorącym jądrze.'
        feedback: 'Temperatura w jądrze Ziemi (ponad $5000^\circ\text{C}$) znacznie przekracza temperaturę Curie żelaza ($770^\circ\text{C}$), więc stałe żelazo nie może tam być ferromagnetykiem.'
      - text: 'W pobliżu północnego bieguna geograficznego Ziemi znajduje się jej południowy biegun magnetyczny (S), do którego wchodzą linie pola magnetycznego.'
        correct: true
      - text: 'Biegun północny (N) igły kompasu wskazuje północ geograficzną, ponieważ w Arktyce leży północny biegun magnetyczny (N) Ziemi.'
        feedback: 'Bieguny jednoimienne (N i N) odpychają się! Skoro biegun N igły jest przyciągany w stronę północy geograficznej, musi tam leżeć przeciwny biegun magnetyczny, czyli S.'
      - text: 'Ziemskie pole magnetyczne w Polsce ma indukcję około $0{,}5\ \text{T}$, porównywalną z silnym magnesem neodymowym.'
        feedback: 'Indukcja pola magnetycznego Ziemi w Polsce wynosi około $50\ \mu\text{T}$ ($5 \cdot 10^{-5}\ \text{T}$), czyli jest około $10\,000$ razy słabsza niż przy biegunie magnesu neodymowego.'
    explanation: 'Biegun N igły magnetycznej jest przyciągany przez biegun różnoimienny, dlatego blisko północnego bieguna geograficznego znajduje się magnetyczny biegun południowy S Ziemi, do którego wchodzą linie pola.'
```

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - Źródłem każdego pola magnetycznego są **poruszające się ładunki elektryczne** (prądy makroskopowe w przewodnikach lub ruch i spin elektronów w atomach). Pole opisujemy wektorem indukcji magnetycznej $\vec{B}$ o jednostce **tesla** ($\text{T}$).
  - **Linie pola magnetycznego** są zawsze **zamkniętymi pętlami** (nie istnieją monopole magnetyczne), nigdy się nie przecinają, są styczne do $\vec{B}$, a ich zagęszczenie odzwierciedla wartość indukcji.
  - Wokół długiego prostoliniowego przewodu z prądem $I$ linie pola tworzą okręgi (zwrot z **reguły prawej dłoni**), a indukcja maleje jak $\frac{1}{r}$: $B = \frac{\mu_0 I}{2\pi r}$ ($\mu_0 = 4\pi \cdot 10^{-7}\ \text{T}\cdot\text{m/A}$). Dla wielu przewodów stosujemy **zasadę superpozycji wektorowej** $\vec{B}_{\text{wyp}} = \vec{B}_1 + \vec{B}_2$.
  - Wewnątrz długiego **solenoidu** pole jest jednorodne i ma wartość indukcji $B = \mu_0 \mu_r \frac{N I}{l}$ (czyli $B = \mu_0 \mu_r n I$ dla gęstości uzwojenia $n = \frac{N}{l}$). Wprowadzenie rdzenia z **ferromagnetyka** ($\mu_r \gg 1$, porządkowanie domen magnetycznych) wzmacnia pole setki lub tysiące razy – aż do temperatury Curie $T_C$.
  - **Pole magnetyczne Ziemi** ($B_Z \approx 50\ \mu\text{T}$ w Polsce) ma magnetyczny biegun S w pobliżu północy geograficznej, a rozciągająca się wokół planety **magnetosfera** odchyla cząstki wiatru słonecznego i kieruje część z nich ku biegunom, wywołując zorze polarne.
```
