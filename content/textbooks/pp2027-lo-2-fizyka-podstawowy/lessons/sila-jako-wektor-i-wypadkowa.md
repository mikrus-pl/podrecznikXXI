---
title: "Siła jako wektor: skutki działania sił i wypadkowa"
requirements: ["VIII.1", "VIII.5"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, czym jest siła jako miara wzajemnego oddziaływania dwóch ciał i wskażesz cztery cechy wektora siły,
  - odróżnisz skutki statyczne (odkształcenia) od skutków dynamicznych (zmian wektora prędkości) oraz zrozumiesz ich przyczyny,
  - wyznaczysz graficznie i rachunkowo siłę wypadkową sił działających wzdłuż jednej prostej oraz pod kątem,
  - przeanalizujesz wpływ siły wypadkowej (w tym sytuacji równowagi sił) na stan ruchu ciała.
keywords: [siła, wektor, niuton, skutki statyczne, skutki dynamiczne, siła wypadkowa, reguła równoległoboku, równowaga sił]
---

## Kto „ma w sobie” siłę? Wielki mit z języka potocznego

W codziennym języku mówimy bez wahania: „ta piłka leci tak szybko, bo ma wielką siłę”, „silnik ma mnóstwo siły”, „wiatr ma siłę”. W fizyce takie zdania kryją groźną pułapkę. Żaden przedmiot **nie magazynuje** w sobie siły jak baterii czy zapasu paliwa.

Spróbuj wykonać prosty eksperyment myślowy: zamachnij się pięścią w zupełnie pustym powietrzu i spróbuj „pchnąć próżnię” z całych sił. Nie poczujesz żadnego oporu i nie przyłożysz żadnej znaczącej siły. Siła pojawia się dopiero wtedy, gdy spotkają się **dwa ciała**, które na siebie wpływają – stopa i piłka, Ziemia i jabłko, dwa magnesy, opona i asfalt.

W fizyce **siła** to **miara wzajemnego oddziaływania dwóch ciał**. Skoro zawsze opisuje relację między obiektami, to ma nie tylko wielkość („jak mocno?”), lecz także kierunek w przestrzeni („w którą stronę?”). Dlatego siła jest **wielkością wektorową**.

Zanim zaczniemy rysować strzałki i układać wzory, rozszyfrujmy pochodzenie liter i terminów, które będą towarzyszyć całej mechanice.

| Pojęcie po polsku | Po angielsku | Symbol i źródło | Jednostka SI |
|---|---|---|---|
| Siła | *Force* | $\vec{F}$ (od ang. *Force*) | niuton ($\text{N}$, *newton*) |
| Siła wypadkowa | *Net force* / *Resultant force* | $\vec{F}_{\text{w}}$ ($\text{w}$ od *wypadkowa*; po ang. $\vec{F}_{\text{net}}$) | $\text{N}$ |
| Wektor | *Vector* | strzałka nad literą (np. $\vec{F}$; z łac. *vehere*) | zależy od wielkości |
| Odkształcenie | *Deformation* | – | np. $\text{m}$, $\text{mm}$ |
| Równowaga sił | *Equilibrium* | $\vec{F}_{\text{w}} = \vec{0}$ | – |

## Cztery pytania, bez których siła nie ma sensu

Wyobraź sobie, że pomagasz przestawić ciężką szafę i słyszysz polecenie: „Popchnij ją siłą $100\text{ N}$!”. Nadal nie wiesz, co dokładnie zrobić. Masz pchnąć w lewo czy w prawo? Poziomo czy ukośnie w górę? Chwycić u dołu przy podłodze czy u samej góry (gdzie szafa łatwo się przewróci)?

Zanim nazwiemy te informacje, obejrzyj je na strzałce jednej siły.

```scene
model: fizyka/sily-wokol-nas
title: Jedna strzałka, cztery informacje
caption: 'Ciągniesz sanki z bagażem (razem 15 kg) równym tempem. Każda strzałka to jedna siła działająca na sanki. Długości strzałek są proporcjonalne do wartości sił (pasek w legendzie pokazuje skalę; w każdej sytuacji jest inna). Scena przyjmuje $g = 10\ \text{N/kg}$. Żółte strzałki to siły kontaktowe, fioletowe – działające na odległość.'
height: 460
params: { sytuacja: sanki }
controls:
  - id: sytuacja
    label: Sytuacja
    type: choice
    options:
      - { value: sanki, label: Sanki }
      - { value: stol, label: Książka }
      - { value: spadochron, label: Spadochron }
      - { value: pilka, label: Piłka }
      - { value: magnes, label: Magnes }
      - { value: balon, label: Balon }
steps:
  - title: Siła ma nadawcę i odbiorcę
    text: 'Sznurek ciągnie sanki. Żółta strzałka pokazuje tę jedną siłę, a karta u góry mówi, **kto działa na co**: sznurek (Twoja ręka) działa na sanki. Bez drugiego ciała nie byłoby żadnej strzałki – siła to zawsze oddziaływanie dwóch ciał.'
    state: { sytuacja: sanki }
    focus: ciag
  - title: 'Pierwsza informacja: wartość'
    text: 'Jak mocno? **30 N** – to ostatnia liczba na karcie. Na rysunku wartość widać jako **długość** strzałki: pasek w legendzie na dole odpowiada 50 N, więc strzałka 30 N jest od niego krótsza.'
    state: { sytuacja: sanki }
    focus: ciag
  - title: 'Druga informacja: kierunek'
    text: 'Przerywana linia przechodząca przez strzałkę to prosta, wzdłuż której działa siła. Tutaj jest **pozioma**. Sam kierunek nie mówi jeszcze, czy siła działa w prawo, czy w lewo.'
    state: { sytuacja: sanki }
    focus: ciag
  - title: 'Trzecia informacja: zwrot'
    text: 'Zwrot pokazuje **grot**. Porównaj siłę tarcia śniegu o płozy z siłą ciągu: ta sama wartość (30 N), ten sam kierunek (poziomy), ale zwrot **w lewo** zamiast w prawo. Dwie siły mogą się różnić wyłącznie zwrotem – i wtedy działają przeciwko sobie.'
    state: { sytuacja: sanki }
    focus: tarcie
  - title: 'Czwarta informacja: punkt przyłożenia'
    text: 'Kropka na początku strzałki to miejsce, w którym siła „chwyta” ciało. Siłę ciężkości rysujemy od **środka** sanek, bo Ziemia przyciąga każdy ich kawałek. Siła ciągu zaczyna się tam, gdzie przywiązany jest sznurek, a tarcie – na styku płóz ze śniegiem.'
    state: { sytuacja: sanki }
    focus: ciezkosc
  - title: Twoja kolej
    text: 'Wybierz inną sytuację i kliknij dowolną strzałkę. Zanim przeczytasz kartę, powiedz na głos cztery informacje: wartość, kierunek, zwrot i punkt przyłożenia – oraz to, które dwa ciała na siebie działają.'
    state: { sytuacja: spadochron }
parts:
  - id: ciag
    name: Siła ciągu sznurka
    text: 'Wartość 30 N, kierunek poziomy, zwrot w prawo, punkt przyłożenia – miejsce, w którym sznurek jest przywiązany do sanek. Działa: sznurek na sanki.'
  - id: tarcie
    name: Siła tarcia
    text: 'Wartość 30 N, kierunek poziomy, zwrot w lewo (przeciwnie do ruchu), punkt przyłożenia – styk płóz ze śniegiem. Działa: śnieg na sanki.'
  - id: ciezkosc
    name: Siła ciężkości
    text: 'Kierunek pionowy, zwrot w dół, punkt przyłożenia – środek ciała. Działa: Ziemia na ciało, bez dotyku. Dla sanek z bagażem (15 kg) jej wartość to 150 N.'
  - id: sprezystosc
    name: Siła sprężystości podłoża
    text: 'Kierunek pionowy, zwrot w górę, punkt przyłożenia – powierzchnia styku. Podłoże ugina się odrobinę i wypycha ciało prostopadle do swojej powierzchni.'
  - id: nacisk
    name: Siła nacisku
    text: 'Uwaga na odbiorcę: książka naciska **na stół**. Punkt przyłożenia tej siły leży na blacie, a nie na książce.'
  - id: opor
    name: Siła oporu powietrza
    text: 'Kierunek pionowy, zwrot w górę – przeciwnie do ruchu opadającego spadochronu. Punkt przyłożenia: czasza, w którą uderza powietrze.'
  - id: wypor
    name: Siła wyporu
    text: 'Kierunek pionowy, zwrot w górę. Punkt przyłożenia: środek zanurzonej części piłki, czyli niżej niż punkt przyłożenia siły ciężkości.'
  - id: magnetyczna
    name: Siła magnetyczna
    text: 'Magnes działa na spinacz bez dotyku. Kierunek pionowy, zwrot w górę, wartość 0,05 N – większa niż siła ciężkości spinacza (0,02 N).'
  - id: elektryczna
    name: Siła elektryczna
    text: 'Naelektryzowany balon działa na skrawek papieru bez dotyku. Wartość jest malutka (0,003 N), ale strzałka nadal ma kierunek, zwrot i punkt przyłożenia.'
  - id: legenda
    name: Kolory i skala
    text: 'Pasek „skala” mówi, ilu niutonom odpowiada dana długość strzałki. Bez skali z rysunku nie da się odczytać wartości siły.'
```

Aby całkowicie opisać wektor siły, trzeba podać **cztery cechy**:

1. **Wartość** (*magnitude*) – liczba z jednostką, np. $100\text{ N}$. Na rysunku odpowiada jej długość strzałki w ustalonej skali (np. $1\text{ cm} \leftrightarrow 20\text{ N}$).
2. **Kierunek** (*line of action / direction*) – prosta, wzdłuż której działa siła (np. poziomy, pionowy, pod kątem $45^\circ$ do poziomu).
3. **Zwrot** (*sense / orientation*) – informacja, w którą stronę wzdłuż tej prostej skierowana jest siła (w prawo czy w lewo, w górę czy w dół); zaznaczamy go grotem strzałki.
4. **Punkt przyłożenia** (*point of application*) – konkretne miejsce na ciele, na które działa siła. Spróbuj otworzyć ciężkie drzwi, naciskając palcem tuż przy zawiasach, a potem przy klamce – ta sama wartość, kierunek i zwrot, ale inny punkt przyłożenia daje zupełnie inny efekt!

```callout
kind: definicja
title: Siła jako wielkość wektorowa
text: '**Siła** ($\vec{F}$, ang. *force*) jest fizyczną miarą wzajemnego oddziaływania ciał. Jest wielkością **wektorową**, określoną przez cztery cechy: wartość, kierunek, zwrot oraz punkt przyłożenia. Jednostką siły w układzie SI jest **niuton** ($1\text{ N}$).'
```

```callout
kind: ciekawostka
title: Ile to jest jeden niuton na własnej dłoni?
text: 'Aby poczuć $1\text{ N}$, nie potrzebujesz laboratorium. Połóż na otwartej dłoni średniej wielkości jabłko lub tabliczkę czekolady o masie około $100\text{ g}$ (dokładniej $102\text{ g}$). Siła, z jaką Ziemia przyciąga ten przedmiot – a więc siła, którą musisz go podtrzymywać – wynosi niemal dokładnie $1\text{ N}$. Człowiek o masie $60\text{ kg}$ naciska na podłogę siłą prawie $600\text{ N}$.'
```

## Co siła potrafi zrobić? Głębokie spojrzenie na skutki działania sił

Skoro siła jest niewidzialna – nie widzimy samych „strzałek” w przyrodzie – rozpoznajemy ją wyłącznie po **skutkach**, jakie wywołuje. Dzielimy je na dwie wielkie rodziny: **skutki statyczne** (*static effects*) i **skutki dynamiczne** (*dynamic effects*).

### Skutki statyczne: co dzieje się w środku stołu i sprężyny?

**Skutek statyczny** to **odkształcenie** (*deformation*), czyli zmiana kształtu lub objętości ciała. Czasem odkształcenie jest oczywiste (rozciągnięta gumka recepturka, zgnieciona puszka), a czasem tak drobne, że gołym okiem go nie dostrzeżesz. Gdy stawiasz kubek z herbatą na grubym dębowym biurku, blat naprawdę ugina się pod nim o ułamek milimetra!

**Głębokie „dlaczego?”: skąd bierze się sprężystość ciał stałych?**

Na poziomie mikroskopowym żadne ciało stałe nie jest gładkim, jednolitym blokiem. To uporządkowana sieć miliardów atomów połączonych wiązaniami chemicznymi. Te wiązania działają jak **niewidzialne mikroskopijne sprężynki**:
- w spoczynku atomy siedzą w takiej odległości od siebie, przy której przyciąganie elektryczne (jądra i elektronów sąsiednich atomów) dokładnie równoważy odpychanie chmur elektronowych,
- gdy rozciągasz drut albo ściskasz blat stołu, wytrącasz atomy z tych ulubionych pozycji – chmury elektronów zbliżają się za bardzo (odpychają się) albo oddalają (przyciągają się z powrotem),
- jeśli siła nie jest zbyt duża, po jej ustaniu atomy wracają na dawne miejsca – mówimy o **odkształceniu sprężystym** (*elastic deformation*), jak w gumce, sprężynie czy trampolinie,
- jeśli jednak siła przekroczy granicę sprężystości, całe warstwy atomów prześlizgują się po sobie i tworzą nowe sąsiedztwa – ciało zachowuje nowy kształt na stałe, co nazywamy **odkształceniem plastycznym** (*plastic deformation*), jak w plastelinie czy zgiętym spinaczu.

### Skutki dynamiczne: zmiana wektora prędkości

**Skutek dynamiczny** to **zmiana wektora prędkości** $\vec{v}$ ciała. Pamiętaj, że prędkość również jest wektorem, więc może się zmienić na dwa sposoby:
- zmienia się jej **wartość** – ciało rusza z miejsca, przyspiesza albo hamuje,
- zmienia się jej **kierunek** – ciało skręca, odbija się od bandy albo zakrzywia swój tor po łuku, **nawet jeśli jego szybkość na liczniku w ogóle nie drgnęła**!

W praktyce oba skutki często występują razem: gdy noga kopie piłkę, piłka przez ułamek sekundy mocno się spłaszcza (skutek statyczny), a jednocześnie gwałtownie zyskuje prędkość i odlatuje (skutek dynamiczny).

| Rodzaj skutku | Co zmienia się w ciele? | Przykłady z życia |
|---|---|---|
| **Statyczny** (sprężysty) | Kształt lub objętość chwilowo się zmieniają, potem wracają | Naciągnięta cięciwa łuku, ugięty materac, ugięcie mostu pod ciężarówką |
| **Statyczny** (plastyczny) | Kształt zmienia się trwale | Ulepiona figurka z gliny, zgnieciona puszka, zderzak po stłuczce |
| **Dynamiczny** (zmiana wartości $\vec{v}$) | Ciało rusza, przyspiesza albo hamuje | Startujący pociąg, hamujący rower, spadający kasztan |
| **Dynamiczny** (zmiana kierunku $\vec{v}$) | Tor zakrzywia się (nawet przy stałej szybkości) | Skręcający autobus, piłka odbita rakietą, satelita krążący wokół Ziemi |

## Siła wypadkowa: jak sumuje się kilka sił naraz?

W realnym świecie niezwykle rzadko na ciało działa tylko jedna siła. Na jadący rower działają jednocześnie: siła grawitacji (w dół), siła podparcia asfaltu (w górę), siła napędowa od kręcącego się koła (do przodu) oraz opór powietrza i tarcie toczenia (do tyłu).

Ciało nie potrafi „posłuchać” każdej siły osobno i rozlecieć się w cztery strony naraz. Zamiast tego reaguje dokładnie tak, jakby działała na nie **jedna zastępcza siła**, będąca sumą wektorową wszystkich przyłożonych sił. Nazywamy ją **siłą wypadkową** (*net force* / *resultant force*, $\vec{F}_{\text{w}}$).

```callout
kind: definicja
title: Siła wypadkowa
text: '**Siła wypadkowa** ($\vec{F}_{\text{w}}$, ang. *net force*) to jedna siła, która zastępuje jednoczesne działanie kilku sił przyłożonych do tego samego ciała – wywołuje dokładnie taki sam skutek dynamiczny jak wszystkie te siły razem. Zapisujemy ją jako sumę wektorową: $\vec{F}_{\text{w}} = \vec{F}_1 + \vec{F}_2 + \dots$'
```

Najpierw zobacz to na wózku, który pchają dwie osoby – reguły zapiszemy zaraz potem.

```scene
model: fizyka/wozek-sily
title: Dwie siły na jednej prostej – jedna siła wypadkowa
caption: 'Ciężki wózek (250 kg) na poziomym torze, opory ruchu pomijamy. $F_1$ zawsze działa w prawo, zwrot $F_2$ wybierasz pod sceną. Limonkowa strzałka u góry to siła wypadkowa $F_w$ (pusty krążek oznacza $F_w = 0$). Kreski na torze są co 1 m, kamera jedzie razem z wózkiem.'
height: 460
params: { tryb: wozek, rachunek: fw, m: 250, skala: 400, czas: 5, v0: 2, vmax: 8, n1: 'F₁', n2: 'F₂', poprzedni: false }
controls:
  - { id: f1, label: 'Siła F₁ (w prawo)', type: slider, min: 0, max: 200, step: 10, value: 200, unit: N }
  - { id: f2, label: 'Siła F₂', type: slider, min: 0, max: 200, step: 10, value: 0, unit: N }
  - id: lewa
    label: Zwrot siły F₂
    type: choice
    options:
      - { value: zgodna, label: 'w prawo, jak F₁' }
      - { value: lina, label: 'w lewo, przeciwnie' }
  - { id: rozped, label: Rozpędź wcześniej wózek, type: toggle, value: false }
steps:
  - title: Jedna siła
    text: 'Jedna osoba pcha wózek w prawo siłą $F_1 = 200\ \text{N}$. Innych sił poziomych nie ma, więc ta jedna siła jest od razu siłą wypadkową: $F_w = 200\ \text{N}$ w prawo.'
    state: { f1: 200, f2: 0, lewa: zgodna, rozped: false, graj: false }
  - title: Ten sam zwrot – dodajemy
    text: 'Dołącza druga osoba i pcha w tę samą stronę siłą $F_2 = 150\ \text{N}$ – jak przy zepsutym aucie z Kroku 1 poniżej. Strzałki ustawiają się jedna za drugą: $F_w = 200\ \text{N} + 150\ \text{N} = 350\ \text{N}$. Wózek reaguje tak, jakby pchała go jedna osoba siłą 350 N – i szybko nabiera prędkości.'
    state: { f1: 200, f2: 150, lewa: zgodna, rozped: false, graj: true }
  - title: Przeciwne zwroty – odejmujemy
    text: 'Druga osoba przechodzi na drugą stronę i pcha **w lewo** siłą 150 N. Teraz siły działają przeciwko sobie: 150 N z siły $F_1$ idzie na zniesienie $F_2$, a na zmianę ruchu zostaje tylko nadwyżka: $F_w = 200\ \text{N} - 150\ \text{N} = 50\ \text{N}$ w prawo. Wózek rusza, ale siedem razy wolniej nabiera prędkości niż przed chwilą.'
    state: { f1: 200, f2: 150, lewa: lina, rozped: false, graj: true }
  - title: Zwrot wypadkowej wyznacza silniejsza siła
    text: 'Zamieniamy wartości: w prawo 150 N, w lewo 200 N. Wartość wypadkowej jest ta sama, $F_w = 200\ \text{N} - 150\ \text{N} = 50\ \text{N}$, ale jej zwrot jest teraz **w lewo** – i w lewo rusza wózek. Na wykresie prędkość schodzi poniżej zera, czyli wózek jedzie w lewo.'
    state: { f1: 150, f2: 200, lewa: lina, rozped: false, graj: true }
  - title: Równowaga sił w spoczynku
    text: 'Obie osoby pchają tak samo mocno: 200 N w prawo i 200 N w lewo. $F_w = 0\ \text{N}$ – zamiast strzałki widzisz pusty krążek. Siły **działają**, ale się równoważą, więc stojący wózek dalej stoi.'
    state: { f1: 200, f2: 200, lewa: lina, rozped: false, graj: true }
  - title: Równowaga sił w ruchu
    text: 'Te same siły, 200 N i 200 N, ale wózek wcześniej rozpędzono do 2 m/s. Wypadkowa znów jest zerem, więc nic nie zmienia prędkości: wózek jedzie dalej ze **stałą prędkością** 2 m/s, a wykres $v(t)$ jest poziomą linią. Równowaga sił to nie bezruch, tylko brak zmiany prędkości.'
    state: { f1: 200, f2: 200, lewa: lina, rozped: true, graj: true }
  - title: Wypadkowa przeciwna do ruchu
    text: 'Wózek jedzie w prawo z prędkością 2 m/s, a siła w lewo przeważa: $F_w = 50\ \text{N}$ w lewo, czyli przeciwnie do prędkości. Wózek **hamuje** – po 5 s jedzie już tylko 1 m/s, choć wciąż w prawo.'
    state: { f1: 150, f2: 200, lewa: lina, rozped: true, graj: true }
  - title: Twoja kolej
    text: 'Ustaw obie siły i zwrot $F_2$. Zanim naciśniesz start, policz wartość $F_w$, określ jej zwrot i przewidź: wózek ruszy, przyspieszy, zahamuje czy zachowa prędkość? Sprawdź też wózek wcześniej rozpędzony.'
    state: { f1: 120, f2: 80, lewa: lina, rozped: false, graj: false }
parts:
  - id: wozek
    name: Wózek
    text: 'Ciało, na które działają obie siły. Wypadkową wolno liczyć tylko z sił przyłożonych do **tego samego** ciała.'
  - id: sila-ciagu
    name: Siła F₁ (i F₂ o tym samym zwrocie)
    text: 'Fioletowe strzałki działają w prawo. Gdy $F_2$ ma ten sam zwrot co $F_1$, jej strzałka jest doklejona za strzałką $F_1$ – długości, a więc i wartości, się dodają.'
  - id: sila-oporu
    name: Siła F₂ o przeciwnym zwrocie
    text: 'Pomarańczowa strzałka w lewo. Ma ten sam kierunek co $F_1$ (poziomy), ale przeciwny zwrot, dlatego jej wartość odejmujemy.'
  - id: sila-wypadkowa
    name: Siła wypadkowa Fw
    text: 'Jedna siła, która zastępuje obie. Jej zwrot jest taki jak zwrot silniejszej siły. Pusty krążek oznacza $F_w = 0\ \text{N}$ – siły się równoważą.'
  - id: tor
    name: Tor
    text: 'Kreski co 1 m, liczby co 5 m. Kamera jedzie razem z wózkiem, więc to tor przesuwa się pod kołami.'
  - id: wykres
    name: Wykres v(t)
    text: 'Prędkość wózka od czasu. Linia rośnie albo opada tylko wtedy, gdy $F_w \neq 0$; przy równowadze sił jest pozioma. Wartości poniżej zera oznaczają jazdę w lewo.'
```

Jak wyznaczyć wypadkową graficznie i liczbowo? Przejdź przez trzy podstawowe przypadki krok po kroku.

```steps
title: Wyznaczanie siły wypadkowej w trzech sytuacjach
steps:
  - icon: ➡️
    title: 'Krok 1: Jedna prosta, ten sam zwrot'
    text: |
      Gdy dwie osoby pchają zepsute auto w tę samą stronę siłami $F_1 = 200\text{ N}$ i $F_2 = 150\text{ N}$, wektory „współpracują”. Dodajemy ich wartości:

      $$
      F_{\text{w}} = F_1 + F_2
      $$

      $$
      F_{\text{w}} = 200\text{ N} + 150\text{ N}
      $$

      $$
      F_{\text{w}} = 350\text{ N}
      $$

      Kierunek i zwrot są takie same jak u obu sił.
  - icon: ⚖️
    title: 'Krok 2: Jedna prosta, przeciwne zwroty'
    text: 'Gdy siły ciągną w przeciwne strony (jak w przeciąganiu liny), częściowo się znoszą. Odejmujemy mniejszą wartość od większej: $F_{\text{w}} = \lvert F_1 - F_2 \rvert$, a zwrot wypadkowej jest zgodny ze zwrotem **silniejszej** siły. Jeśli $F_1 = F_2$, to $F_{\text{w}} = 0\text{ N}$ – mówimy, że **siły się równoważą**.'
  - icon: 📐
    title: 'Krok 3: Siły pod kątem (reguła równoległoboku i trójkąta)'
    text: 'Gdy wektory nie leżą na jednej prostej, zwykłe dodawanie liczb zawodzi! Z rysunku w skali korzystamy z **reguły równoległoboku** (ze wspólnego początku obu strzałek budujemy równoległobok; wypadkowa to przekątna wychodząca z tego samego punktu) albo **reguły trójkąta** (przesuwamy początek drugiego wektora na grot pierwszego; wypadkowa łączy wolny początek z ostatnim grotem).'
done: Znam wszystkie trzy metody składania sił
```

Spójrz na oba sposoby składania wektorów na prostym schemacie:

```text
1. Sily wzdluz jednej prostej (przeciwne zwroty):
   <------ F2 = 30 N ------[ KLOCEK ]---------- F1 = 50 N ---------->
   Wypadkowa:              [ KLOCEK ]---- Fw = 20 N ---->

2. Dwa holowniki pod katem 90 stopni (regula rownolegloboku i trojkata):

   Regula rownolegloboku:               Regula trojkata (grot do poczatku):
     ^-----------------. (koniec Fw)                      ^ (koniec Fw)
     |             /   :                                / |
     | F2         /    :                               /  | F2 = 4000 N
     | 4000 N    / Fw  :                              /   |
     |          /      :                             / Fw |
     |         / 5000 N:                            /5000N|
   [BARKA]------------->                 [BARKA]--------->+
            F1 = 3000 N                           F1 = 3000 N
```

### Przykład rozwiązany: Dwa holowniki w porcie

```derivation
title: 'Przykład rozwiązany – Dwa holowniki w porcie'
intro: 'Dwa holowniki ciągną ciężką barkę za pomocą lin ustawionych do siebie pod kątem prostym ($90^\circ$). Pierwszy ciągnie dokładnie na wschód siłą $F_1 = 3\,000\text{ N}$, a drugi dokładnie na północ siłą $F_2 = 4\,000\text{ N}$. Wyznaczamy wartość siły wypadkowej $F_{\text{w}}$ działającej na barkę.'
steps:
  - label: 'Krok 1 – Zapisujemy wzór dla sił prostopadłych'
    text: 'Ponieważ wektory $\vec{F}_1$ i $\vec{F}_2$ są prostopadłe, zbudowany na nich równoległobok jest **prostokątem**. Siła wypadkowa $\vec{F}_{\text{w}}$ jest jego przekątną, czyli przeciwprostokątną trójkąta prostokątnego o przyprostokątnych $F_1$ i $F_2$:'
    eq: 'F_{\text{w}} = \sqrt{F_1^2 + F_2^2}'
    op: 'Podstawiamy dane liczbowe z jednostkami'
    why: 'Symbol $F$ pochodzi od ang. *force* (siła), a indeks $\text{w}$ oznacza wypadkową (ang. *net force*). Wstawiamy $F_1 = 3\,000\text{ N}$ i $F_2 = 4\,000\text{ N}$ wraz z niutonami ($\text{N}$) pod kwadrat, aby zweryfikować poprawność jednostki wyniku.'
  - eq: 'F_{\text{w}} = \sqrt{(3\,000\text{ N})^2 + (4\,000\text{ N})^2}'
    op: 'Podnosimy obie wartości sił do kwadratu'
    why: 'Zgodnie z kolejnością działań najpierw potęgujemy liczby i jednostki: $(3\,000\text{ N})^2 = 9\,000\,000\text{ N}^2$ oraz $(4\,000\text{ N})^2 = 16\,000\,000\text{ N}^2$. Pod pierwiastkiem nie wolno „opuszczać” kwadratów ani dodawać $3\,000 + 4\,000$ przed podniesieniem do potęgi.'
  - eq: 'F_{\text{w}} = \sqrt{9\,000\,000\text{ N}^2 + 16\,000\,000\text{ N}^2}'
    op: 'Dodajemy wyrażenia pod pierwiastkiem'
    why: 'Oba składniki mają tę samą jednostkę $\text{N}^2$, więc możemy je zsumować: $9\,000\,000 + 16\,000\,000 = 25\,000\,000$.'
  - eq: 'F_{\text{w}} = \sqrt{25\,000\,000\text{ N}^2}'
    op: 'Wyciągamy pierwiastek kwadratowy z liczby i jednostki'
    why: 'Ponieważ $5\,000^2 = 25\,000\,000$, a $\sqrt{\text{N}^2} = \text{N}$ (wartość siły jest nieujemna), otrzymujemy wynik w niutonach.'
  - eq: 'F_{\text{w}} = 5\,000\text{ N}'
result: 'Na barkę działa siła wypadkowa o wartości $F_{\text{w}} = 5\,000\text{ N}$, skierowana w stronę północno-wschodnią (nieco bliżej północy niż wschodu, bo holownik północny ciągnie mocniej).'
```

Zwróć uwagę na bardzo ważny wniosek matematyczny: dwie siły o wartościach $3\,000\text{ N}$ i $4\,000\text{ N}$ nigdy nie dadzą wypadkowej większej niż $7\,000\text{ N}$ (ten sam zwrot, kąt $0^\circ$) ani mniejszej niż $1\,000\text{ N}$ (przeciwne zwroty, kąt $180^\circ$). Dlaczego? W regule trójkąta długość trzeciego boku zawsze musi mieścić się między różnicą a sumą długości dwóch pozostałych boków (nierówność trójkąta), więc dla każdego kąta pośredniego wartość wypadkowej leży dokładnie pomiędzy tymi granicami!

## Co siła wypadkowa robi z ruchem ciała?

Skoro potrafisz już wyznaczyć siłę wypadkową $\vec{F}_{\text{w}}$, zadaj najważniejsze pytanie całej dynamiki: **co ona właściwie robi z ruchem ciała?**

- **Gdy $\vec{F}_{\text{w}} = \vec{0}$ (siły się równoważą):** wektor prędkości $\vec{v}$ **nie zmienia się**. Oznacza to jedną z dwóch możliwości:
  - ciało **spoczywa** ($\vec{v} = \vec{0}$) i pozostaje w spoczynku (np. lampa wisząca u sufitu), **ALBO**
  - ciało porusza się **ruchem jednostajnym prostoliniowym** ($\vec{v} = \text{const}$), nie przyspieszając, nie hamując i nie skręcając!
- **Gdy $\vec{F}_{\text{w}} \neq \vec{0}$ (siły się nie równoważą):** wektor prędkości $\vec{v}$ **musi się zmieniać** dokładnie w stronę wskazywaną przez wypadkową:
  - $\vec{F}_{\text{w}}$ zgodna ze zwrotem $\vec{v}$ → ciało **przyspiesza**,
  - $\vec{F}_{\text{w}}$ przeciwna do zwrotu $\vec{v}$ → ciało **hamuje**,
  - $\vec{F}_{\text{w}}$ prostopadła do $\vec{v}$ → ciało **skręca** (zmienia kierunek ruchu).

```callout
kind: uwaga
title: 'Najczęstszy błąd: równowaga sił NIE oznacza bezruchu!'
text: 'Wiele osób sądzi, że skoro samolot pasażerski pędzi z prędkością $850\text{ km/h}$ na stałej wysokości, to siła ciągu silników musi być znacznie większa niż opór powietrza. To nieprawda! Gdyby siła ciągu była większa od oporu, samolot musiałby nieustannie **przyspieszać**. Skoro leci prosto ze **stałą prędkością**, wszystkie cztery główne siły się równoważą: ciąg równoważy opór powietrza, a siła nośna skrzydeł równoważy ciężar samolotu ($\vec{F}_{\text{w}} = \vec{0}$).'
```

## Poćwicz wyznaczanie wypadkowej

```reveal
title: 'Zadanie 1: Przeciąganie liny'
prompt: 'Podczas zawodów w przeciąganiu liny drużyna A ciągnie linę w lewo za pomocą dwóch zawodników działających siłami $F_1 = 320\text{ N}$ i $F_2 = 280\text{ N}$. Drużyna B ciągnie linę w prawo łączną siłą $F_3 = 550\text{ N}$. Oblicz wartość i określ zwrot siły wypadkowej działającej na linę.'
hint: 'Najpierw zsumuj siły działające w tę samą stronę (w lewo), a potem odejmij od nich siłę skierowaną w przeciwną stronę (w prawo).'
steps:
  - label: 'Krok 1 – Łączna siła drużyny A (ten sam zwrot)'
    text: 'Dwóch zawodników drużyny A ciągnie linę w lewo, więc ich wektory sił mają ten sam kierunek i zwrot – dodajemy ich wartości:'
    eq: 'F_{\text{A}} = F_1 + F_2'
    op: 'Podstawiamy wartości sił z jednostkami'
    why: 'Siły działające wzdłuż jednej prostej w tę samą stronę sumują się. Symbol $F$ pochodzi od ang. *force* (siła), a podstawową jednostką siły w układzie SI jest niuton ($\text{N}$).'
  - eq: 'F_{\text{A}} = 320\text{ N} + 280\text{ N}'
    op: 'Obliczamy łączną siłę drużyny A'
    why: 'Dodajemy dwie wielkości wyrażone w tych samych jednostkach ($\text{N}$).'
  - eq: 'F_{\text{A}} = 600\text{ N}'
    note: 'Wektor $\vec{F}_{\text{A}}$ jest skierowany w lewo.'
    op: 'Uwzględniamy przeciwną siłę drużyny B ($F_3 = 550\text{ N}$ w prawo)'
    why: 'Wektory $\vec{F}_{\text{A}}$ i $\vec{F}_3$ leżą na jednej prostej, ale mają przeciwne zwroty, więc częściowo się znoszą – od większej wartości odejmujemy mniejszą.'
  - label: 'Krok 2 – Siła wypadkowa obu drużyn'
    eq: 'F_{\text{w}} = F_{\text{A}} - F_3'
    op: 'Podstawiamy obliczoną siłę $F_{\text{A}}$ oraz siłę $F_3$'
    why: 'Indeks $\text{w}$ w $F_{\text{w}}$ oznacza siłę wypadkową (ang. *net force*). Ponieważ $F_{\text{A}} > F_3$, zwrot wypadkowej będzie zgodny ze zwrotem silniejszej drużyny A.'
  - eq: 'F_{\text{w}} = 600\text{ N} - 550\text{ N}'
    op: 'Wykonujemy odejmowanie'
    why: 'Wyznaczamy różnicę wartości przeciwnie skierowanych sił.'
  - eq: 'F_{\text{w}} = 50\text{ N}'
result: 'Siła wypadkowa działająca na linę ma wartość $F_{\text{w}} = 50\text{ N}$ i jest skierowana **w lewo** (w stronę silniejszej drużyny A).'
```

```reveal
title: 'Zadanie 2: Dron na bocznym wietrze'
prompt: 'Śmigła drona wytwarzają poziomą siłę ciągu $F_1 = 6\text{ N}$ skierowaną na północ. W tej samej chwili boczny podmuch wiatru pcha drona dokładnie na zachód siłą $F_2 = 8\text{ N}$. Oblicz wartość poziomej siły wypadkowej działającej na drona i określ jej przybliżony kierunek.'
hint: 'Północ i zachód tworzą kąt prosty ($90^\circ$). Zastosuj regułę równoległoboku (prostokąta) i twierdzenie Pitagorasa.'
steps:
  - label: 'Krok 1 – Wzór dla dwóch sił prostopadłych'
    text: 'Kierunki północny i zachodni są do siebie prostopadłe ($90^\circ$), więc wartość siły wypadkowej wyznaczamy z twierdzenia Pitagorasa:'
    eq: 'F_{\text{w}} = \sqrt{F_1^2 + F_2^2}'
    op: 'Podstawiamy dane liczbowe z jednostkami'
    why: 'Równoległobok zbudowany na wektorach prostopadłych jest prostokątem, a wypadkowa $\vec{F}_{\text{w}}$ (ang. *net force*) jest jego przekątną. Podstawiamy $F_1 = 6\text{ N}$ oraz $F_2 = 8\text{ N}$.'
  - eq: 'F_{\text{w}} = \sqrt{(6\text{ N})^2 + (8\text{ N})^2}'
    op: 'Podnosimy wartości sił do kwadratu'
    why: 'Zgodnie z kolejnością działań najpierw podnosimy do kwadratu liczby oraz jednostki: $(6\text{ N})^2 = 36\text{ N}^2$ i $(8\text{ N})^2 = 64\text{ N}^2$.'
  - eq: 'F_{\text{w}} = \sqrt{36\text{ N}^2 + 64\text{ N}^2}'
    op: 'Dodajemy wyrażenia pod pierwiastkiem'
    why: 'Sumujemy kwadraty obu prostopadłych składowych: $36 + 64 = 100$ w jednostce $\text{N}^2$.'
  - eq: 'F_{\text{w}} = \sqrt{100\text{ N}^2}'
    op: 'Wyciągamy pierwiastek kwadratowy'
    why: 'Ponieważ $10^2 = 100$ i $\sqrt{\text{N}^2} = \text{N}$, otrzymujemy wartość wypadkowej w niutonach.'
  - eq: 'F_{\text{w}} = 10\text{ N}'
result: 'Pozioma siła wypadkowa działająca na drona ma wartość $F_{\text{w}} = 10\text{ N}$ i jest skierowana w kierunku północno-zachodnim (nieco bardziej na zachód niż na północ, bo wiatr działa silniej).'
```

```match
title: 'Słowniczek polsko-angielski i skutki sił'
task: 'Połącz każde pojęcie fizyczne z jego angielskim odpowiednikiem lub opisem.'
pairs:
  - { left: 'Siła ($\vec{F}$)', right: 'ang. *Force* – miara wzajemnego oddziaływania dwóch ciał' }
  - { left: 'Siła wypadkowa ($\vec{F}_{\text{w}}$)', right: 'ang. *Net force* – jedna siła zastępująca kilka sił naraz' }
  - { left: 'Skutek statyczny', right: 'ang. *Deformation* – zmiana kształtu lub objętości ciała' }
  - { left: 'Skutek dynamiczny', right: 'ang. *Dynamic effect* – zmiana wartości lub kierunku wektora prędkości $\vec{v}$' }
  - { left: 'Równowaga sił ($\vec{F}_{\text{w}} = \vec{0}$)', right: 'ang. *Equilibrium* – brak zmiany prędkości (spoczynek lub ruch jednostajny prostoliniowy)' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego fizycy mówią, że rzucona piłka lecąca w powietrzu NIE „ma w sobie” siły rzutu?'
    options:
      - text: 'Ponieważ siła nie jest własnością pojedynczego ciała, lecz miarą wzajemnego oddziaływania dwóch ciał – gdy dłoń przestaje dotykać piłki, siła rzutu znika.'
        correct: true
      - text: 'Ponieważ w powietrzu działają wyłącznie skutki statyczne, a nie dynamiczne.'
        feedback: 'W powietrzu działają realne siły (grawitacja i opór powietrza), które wywołują skutki dynamiczne. Kluczowe jest to, że siła ręki ustaje z chwilą utraty kontaktu z piłką.'
      - text: 'Ponieważ siła jest wielkością skalarną i natychmiast zamienia się w masę.'
        feedback: 'Siła jest wielkością wektorową i nigdy nie zamienia się w masę.'
    explanation: 'Siła opisuje oddziaływanie między dwoma ciałami. Gdy dłoń przestaje stykać się z piłką, przestaje na nią działać – w locie działają na piłkę już tylko grawitacja Ziemi oraz opór powietrza.'
  - question: 'Na pewien obiekt działają dwie siły o wartościach $5\text{ N}$ i $12\text{ N}$ ustawione względem siebie pod kątem prostym ($90^\circ$). Jaka jest wartość ich siły wypadkowej?'
    options:
      - text: '$13\text{ N}$'
        correct: true
      - text: '$17\text{ N}$'
        feedback: '$17\text{ N}$ otrzymasz wyłącznie wtedy, gdy siły działają wzdłuż jednej prostej i mają ten sam zwrot.'
      - text: '$7\text{ N}$'
        feedback: '$7\text{ N}$ to wynik dla sił o przeciwnych zwrotach wzdłuż jednej prostej.'
      - text: '$60\text{ N}$'
        feedback: 'Wartości sił nie mnożymy przez siebie; dla kąta prostego stosujemy twierdzenie Pitagorasa.'
    explanation: |
      Z reguły równoległoboku dla kąta $90^\circ$ dostajemy prostokąt, więc wartość wypadkowej obliczamy z twierdzenia Pitagorasa:

      $$
      F_{\text{w}} = \sqrt{(5\text{ N})^2 + (12\text{ N})^2}
      $$

      Podnosimy obie wartości do kwadratu i dodajemy je pod pierwiastkiem:

      $$
      F_{\text{w}} = \sqrt{25\text{ N}^2 + 144\text{ N}^2}
      $$

      $$
      F_{\text{w}} = \sqrt{169\text{ N}^2}
      $$

      Po wyciągnięciu pierwiastka otrzymujemy końcowy wynik:

      $$
      F_{\text{w}} = 13\text{ N}
      $$
  - question: 'Dwie siły o wartościach $6\text{ N}$ i $10\text{ N}$ mogą działać na ten sam klocek pod dowolnym kątem. Której wartości ich siła wypadkowa na pewno NIE może przyjąć?'
    options:
      - text: '$3\text{ N}$'
        correct: true
      - text: '$4\text{ N}$'
        feedback: '$4\text{ N}$ to dokładnie wartość wypadkowej, gdy obie siły mają przeciwne zwroty ($10\text{ N} - 6\text{ N}$).'
      - text: '$10\text{ N}$'
        feedback: '$10\text{ N}$ leży między $4\text{ N}$ a $16\text{ N}$, więc taką wypadkową można uzyskać dla odpowiedniego kąta rozwartego.'
      - text: '$16\text{ N}$'
        feedback: '$16\text{ N}$ to maksymalna wypadkowa, gdy obie siły mają ten sam kierunek i zwrot ($10\text{ N} + 6\text{ N}$).'
    explanation: 'Wartość wypadkowej dwóch sił zawsze leży w przedziale od $\lvert F_1 - F_2 \rvert = 4\text{ N}$ do $F_1 + F_2 = 16\text{ N}$. Wyniku $3\text{ N}$ nie da się uzyskać pod żadnym kątem.'
  - question: 'Pociąg jedzie po prostym torze ze stałą prędkością $120\text{ km/h}$. Co można powiedzieć o sile wypadkowej działającej na ten pociąg?'
    options:
      - text: 'Siła wypadkowa jest równa zeru – siła napędowa lokomotywy dokładnie równoważy wszystkie opory ruchu.'
        correct: true
      - text: 'Siła wypadkowa jest skierowana do przodu i jest bardzo duża, skoro pociąg jedzie tak szybko.'
        feedback: 'Niezerowa siła wypadkowa skierowana do przodu oznaczałaby, że pociąg wciąż przyspiesza, a prędkość rośnie.'
      - text: 'Na pociąg nie działają żadne siły.'
        feedback: 'Na pociąg działa wiele realnych sił (grawitacja, reakcja szyn, ciąg, tarcie, opór powietrza), ale ich suma wektorowa wynosi zero.'
    explanation: 'Stała prędkość po linii prostej oznacza brak zmiany wektora prędkości, a to zachodzi wyłącznie wtedy, gdy siły się równoważą ($\vec{F}_{\text{w}} = \vec{0}$).'
```

## Podsumowanie

- **Siła** ($\vec{F}$, ang. *force*, jednostka $\text{N}$) nie jest czymś „posiadanym” przez ciało – to wektorowa miara wzajemnego oddziaływania dwóch ciał, opisana przez wartość, kierunek, zwrot i punkt przyłożenia.
- **Skutki statyczne** polegają na odkształceniu ciała (zmianie ułożenia atomów i wiązań między nimi), a **skutki dynamiczne** na zmianie wartości lub kierunku wektora prędkości.
- **Siła wypadkowa** ($\vec{F}_{\text{w}}$, ang. *net force*) zastępuje działanie wielu sił naraz – dodajemy ją wektorowo: wzdłuż jednej prostej sumujemy lub odejmujemy wartości, a pod kątem stosujemy regułę równoległoboku lub trójkąta (dla kąta $90^\circ$: $F_{\text{w}} = \sqrt{F_1^2 + F_2^2}$).
- Gdy siły się **równoważą** ($\vec{F}_{\text{w}} = \vec{0}$), ciało nie zmienia prędkości – może zarówno spoczywać, jak i poruszać się ruchem jednostajnym prostoliniowym.
- Każda niezerowa siła wypadkowa ($\vec{F}_{\text{w}} \neq \vec{0}$) zmienia prędkość ciała: przyspiesza je, hamuje albo zakrzywia jego tor.
