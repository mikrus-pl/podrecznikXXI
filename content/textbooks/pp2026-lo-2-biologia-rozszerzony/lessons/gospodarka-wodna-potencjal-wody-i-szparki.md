---
title: "Gospodarka wodna roślin: potencjał wody, transpiracja i aparaty szparkowe"
kind: lekcja
requirements: ["IX.3.1", "IX.3.2", "IX.3.3", "IX.3.4"]
minutes: 50
status: recenzja
goals:
  - wyjaśnisz kierunek ruchu wody w roślinie za pomocą pojęcia potencjału wody ($\Psi = \Psi_s + \Psi_p$),
  - rozróżnisz drogi transportu poprzecznego wody w korzeniu (apoplast, symplast) oraz mechanizmy transportu pionowego (parcie korzeniowe i siła ssąca liści),
  - zaplanujesz obserwację identyfikującą tkankę przewodzącą wodę oraz doświadczenie badające wpływ czynników zewnętrznych na transpirację,
  - wykażesz związek zmian potencjału osmotycznego i turgoru z mechanizmem otwierania oraz zamykania aparatów szparkowych.
keywords: [potencjał wody, potencjał osmotyczny, ciśnienie turgorowe, apoplast, symplast, parcie korzeniowe, gutacja, siła ssąca, kohezja, transpiracja, aparaty szparkowe]
---

## Jak nieruchoma sekwoja podnosi wodę na wysokość stumetrowego wieżowca bez mechanicznej pompy?

Z gospodarką wodną roślin stykasz się codziennie. Zwiędły kwiat w doniczce prostuje liście godzinę po podlaniu, o wilgotnym poranku na brzegach źdźbeł trawy lśnią kropelki wody, a dorosły buk latem odparowuje ponad $400$ litrów wody na dobę. Zwykła pompa ssąca nie podniesie wody wyżej niż na $10\ \text{m}$, lecz sekwoje przekraczają $110\ \text{m}$ bez serca i bez mięśni.

Zrozumienie fizycznego mechanizmu ruchu wody wyjaśnia, jak drzewa pokonują grawitację i w jaki sposób mikroskopijne zawory w skórce liścia chronią roślinę przed odwodnieniem. Tę samą logikę różnicy potencjałów wykorzystasz od razu w kolejnych lekcjach o suszy fizjologicznej, nawożeniu, transporcie cukrów w łyku oraz fotosyntezie w upalnym klimacie.

```recap
title: Zanim zaczniesz – odśwież osmozę, właściwości wody i budowę korzenia
prompt: Gospodarka wodna roślin łączy osmozę przez błony, wiązania wodorowe wody oraz budowę korzenia i drewna. Otwórz wybraną kartę, aby odświeżyć te podstawy.
tabs:
  - label: Osmoza i transport przez błonę
    text: 'Osmoza to bierny przepływ wody przez błonę półprzepuszczalną (m.in. przez akwaporyny), a jony mineralne przenoszą pompy białkowe zużywające ATP.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/blona-komorkowa-transport-i-osmoza
    linkLabel: Wróć do transportu przez błonę i osmozy (LO klasa 1)
  - label: Woda – kohezja i adhezja
    text: 'Polarność cząsteczek wody i wiązania wodorowe nadają jej dużą spójność (kohezję) oraz zdolność przylegania do ścian naczyń (adhezję).'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/pierwiastki-biogenne-mikroelementy-i-woda
    linkLabel: Wróć do właściwości wody (LO klasa 1)
  - label: Endoderma, drewno i budowa korzenia
    text: 'W korzeniu pasemka Caspary’ego endodermy kontrolują wnikanie roztworu do centralnego drewna przewodzącego wodę w górę pędu.'
    link: /lekcja/pp2026-lo-2-biologia-rozszerzony/budowa-pierwotna-i-wtorna-organow-roslin
    linkLabel: Wróć do budowy korzenia, łodygi i liścia
```

## Potencjał wody ($\Psi$): uniwersalny kompas ruchu wody

Aby bezbłędnie przewidzieć, czy woda wpłynie do komórki, czy z niej wypłynie, fizjolodzy stosują wielkość zwaną **potencjałem wody**, oznaczaną grecką literą $\Psi$ (psi) i podawaną w megapaskalach ($\text{MPa}$). Potencjał wody mierzy energię swobodną cząsteczek wody zdolnych do ruchu. Nie oznacza on samej objętości ani ilości wody – dwie komórki o identycznej ilości wody mogą mieć różny potencjał, jeśli różnią się stężeniem roztworu lub naciskiem ściany.

Dla czystej wody destylowanej pod ciśnieniem atmosferycznym przyjęto wartość wzorcową równą dokładnie zero:

$$
\Psi_{\text{czystej wody}} = 0\ \text{MPa}
$$

W żywej komórce roślinnej na potencjał wody wpływają dwa główne składniki:

$$
\Psi = \Psi_s + \Psi_p
$$

- **Potencjał osmotyczny ($\Psi_s$)** określa, jak mocno rozpuszczone jony soli i cukry ograniczają swobodę ruchu cząsteczek wody, wiążąc je w otoczki hydratacyjne. W roztworze **$\Psi_s$ jest zawsze ujemny** ($\Psi_s \le 0$), a nigdy dodatni – im wyższe stężenie roztworu, tym niższa (bardziej ujemna) jego wartość.
- **Potencjał ciśnienia ($\Psi_p$)** opisuje wpływ ciśnienia fizycznego działającego na wodę. W napęczniałej żywej komórce odpowiada dodatniemu **ciśnieniu turgorowemu** ściany ($\Psi_p \ge 0$), lecz nie zawsze jest dodatni – w naczyniach drewna pod wpływem zasysania przez liście panuje podciśnienie i wtedy $\Psi_p < 0$.

**Złota zasada:** woda zawsze płynie netto od potencjału **wyższego** (bliższego zeru, np. $-0{,}1\ \text{MPa}$) do potencjału **niższego** (bardziej ujemnego, np. $-0{,}6\ \text{MPa}$). Prześledź ten rachunek krok po kroku na przykładzie komórki korzenia.

```derivation
title: Obliczanie kierunku przepływu wody i równowagi turgorowej komórki
task: '\Psi = \Psi_s + \Psi_p \quad \text{dla komórki o } \Psi_s = -0{,}8\ \text{MPa} \text{ w czystej wodzie}'
idea: 'Porównujemy całkowity potencjał wody wewnątrz komórki i w roztworze zewnętrznym. Woda wnika do komórki dopóty, dopóki rosnące ciśnienie turgorowe nie wyrówna obu potencjałów.'
steps:
  - text: 'Na początku wiotka komórka ($\Psi_p = 0\ \text{MPa}$) trafia do czystej wody ($\Psi_{\text{zewn}} = 0\ \text{MPa}$):'
    eq: '\Psi_{\text{kom, start}} = \Psi_s + \Psi_p = -0{,}8\ \text{MPa} + 0\ \text{MPa} = -0{,}8\ \text{MPa}'
    op: 'Porównujemy $\Psi_{\text{zewn}}$ i $\Psi_{\text{kom, start}}$'
    why: 'Ponieważ $0\ \text{MPa} > -0{,}8\ \text{MPa}$, woda wnika osmotycznie do wnętrza komórki z roztworu o wyższym potencjale do komórki o niższym potencjale.'
  - text: 'Wnikająca woda napełnia wakuolę, a sztywna ściana komórkowa stawia opór – rośnie dodatnie ciśnienie turgorowe $\Psi_p$.'
    eq: '\Psi_{\text{kom, równowaga}} = \Psi_{\text{zewn}} = 0\ \text{MPa}'
    op: 'Wyznaczamy ciśnienie turgorowe w stanie pełnego turgoru'
    why: 'Napływ wody ustaje dokładnie w chwili, gdy potencjał wody w komórce zrówna się z potencjałem otoczenia.'
  - eq: '-0{,}8\ \text{MPa} + \Psi_p = 0\ \text{MPa} \implies \Psi_p = +0{,}8\ \text{MPa}'
    op: 'Sprawdzamy, co się stanie po przeniesieniu tej komórki do roztworu o $\Psi_{\text{zewn}} = -1{,}2\ \text{MPa}$'
    why: 'Teraz potencjał w komórce ($0\ \text{MPa}$) jest wyższy niż w roztworze ($-1{,}2\ \text{MPa}$), więc woda gwałtownie wypływa z komórki.'
  - eq: '\Psi_{\text{kom}} = 0\ \text{MPa} > \Psi_{\text{zewn}} = -1{,}2\ \text{MPa} \implies \text{wypływ wody (plazmoliza)}'
    op: 'Turgor spada do zera, a protoplast kurczy się aż do wyrównania $\Psi_s = -1{,}2\ \text{MPa}$'
final: '\text{Pełny turgor w wodzie: } \Psi_p = +0{,}8\ \text{MPa}; \quad \text{w roztworze } -1{,}2\ \text{MPa: plazmoliza}'
result: 'Komórka w czystej wodzie nie pęka, bo dodatnie ciśnienie turgorowe ($+0{,}8\ \text{MPa}$) dokładnie równoważy ujemny potencjał osmotyczny ($-0{,}8\ \text{MPa}$).'
```

Zobacz te same stany równowagi – turgor, wiotkość i plazmolizę – na interaktywnym modelu komórki skórki cebuli.

```scene
model: biologia/blona-plynna-mozaika-i-plazmoliza
title: 'Komórka roślinna w trzech wartościach zewnętrznego potencjału wody'
caption: 'Przełączaj roztwór zewnętrzny i obserwuj, jak zmienia się kierunek przepływu wody netto oraz ciśnienie turgorowe protoplastu na ścianę.'
height: 460
start: steps
params: { widok: osmoza, komorka: cebula, roztwor: hipo, podpisy: true }
controls:
  - id: roztwor
    label: Roztwór zewnętrzny
    type: choice
    value: hipo
    options:
      - { value: hipo, label: 'hipotoniczny (wysokie Ψ)' }
      - { value: izo, label: 'izotoniczny (równe Ψ)' }
      - { value: hiper, label: 'hipertoniczny (niskie Ψ)' }
steps:
  - title: 'Roztwór hipotoniczny – pełny turgor'
    text: 'Zewnętrzny potencjał wody jest wyższy niż potencjał osmotyczny soku komórkowego. Woda napływa, dopóki dodatnie ciśnienie turgorowe $\Psi_p$ nie wyrówna $\Psi$ obu stron.'
    focus: sciana
    state: { roztwor: hipo }
  - title: 'Roztwór izotoniczny – brak turgoru'
    text: 'Stężenia i potencjały osmotyczne po obu stronach błony są równe, więc $\Psi_p = 0$. Protoplast przylega do ściany bez nacisku, a tkanka staje się wiotka.'
    focus: protoplast
    state: { roztwor: izo }
  - title: 'Roztwór hipertoniczny – plazmoliza'
    text: 'Duże stężenie soli silnie obniża zewnętrzne $\Psi$. Woda ucieka z wakuoli na zewnątrz, protoplast odkleja się od ściany, a szczelinę wypełnia roztwór zewnętrzny.'
    focus: wakuola
    state: { roztwor: hiper }
parts:
  - id: sciana
    name: Ściana komórkowa
    text: 'W pełni przepuszczalna, ale sztywna – generuje ciśnienie turgorowe $\Psi_p$ zatrzymujące nadmierny napływ wody.'
  - id: protoplast
    name: Protoplast i błona komórkowa
    text: 'Błona półprzepuszczalna decyduje o różnicy potencjału osmotycznego między wnętrzem komórki a otoczeniem.'
  - id: wakuola
    name: Wakuola
    text: 'Główny magazyn wody i substancji osmotycznie czynnych determinujących $\Psi_s$ komórki.'
  - id: roztwor
    name: Roztwór zewnętrzny
    text: 'Im więcej rozpuszczonych cząstek na zewnątrz, tym bardziej ujemny potencjał wody otoczenia.'
  - id: woda
    name: Przepływ wody
    text: 'Przepływ wypadkowy biegnie zawsze w stronę niższego (bardziej ujemnego) potencjału wody.'
```

```scene
model: biologia/potencjal-przeplyw
title: W którą stronę popłynie woda?
experiment: Znajdź wartość, przy której strzałka zanika. Co trzeba zmienić, by ją odwrócić?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: slider
    label: Gleba
    min: -1
    max: 0
    step: 0.1
    unit: MPa
    value: -0.2
steps:
  - title: Porównaj wartości
    text: Gleba ma potencjał −0,2 MPa, korzeń −0,5 MPa. Wyższa liczba leży bliżej zera. Woda płynie netto do korzenia. Spróbuj przewidzieć, co stanie się przy −0,5 MPa po obu stronach.
    state:
      wartosc: -0.2
  - title: Równowaga
    text: Zaznaczone poziomy się zrównały. Woda nadal przechodzi w obie strony. Bilans wynosi zero. Przesuń suwak jeszcze trochę w lewo i sprawdź, dokąd popłynie woda.
    state:
      wartosc: -0.5
  - title: Sucha gleba
    text: Potencjał gleby spadł poniżej potencjału korzenia. Przy stałych warunkach w korzeniu woda może go teraz opuszczać. Wysokość punktu na skali mówi o potencjale wody, a jej ilość pozostaje nieznana.
    state:
      wartosc: -0.9
```

## Pobieranie wody przez korzeń i drogi transportu poprzecznego

W dobrze nawodnionej glebie potencjał wody wynosi około $-0{,}1\ \text{MPa}$, podczas gdy wewnątrz komórek włośników korzenia jest niższy (około $-0{,}3\ \text{MPa}$). Dzieje się tak między innymi dlatego, że włośniki aktywnie pompują do wnętrza jony mineralne (z udziałem pomp protonowych $\text{H}^+$-ATPaz). W efekcie **woda wpływa do korzenia biernie na drodze osmozy**, zgodnie z gradientem potencjału wody.

Z włośników woda musi przedostać się w poprzek grubej kory pierwotnej aż do centralnych naczyń drewna. Może wędrować dwiema głównymi drogami:

1. **Droga apoplastyczna (apoplast)** – woda płynie szybko przez porowate ściany komórkowe i przestwory międzykomórkowe, bez wchodzenia do wnętrza żywych protoplastów. Na granicy walca osiowego napotyka jednak nieprzepuszczalne **pasemka Caspary’ego** w komórkach endodermy. Tam woda i jony **muszą przekroczyć błonę komórkową** endodermy, dzięki czemu roślina odfiltrowuje szkodliwe substancje przed wpuszczeniem ich do naczyń.
2. **Droga symplastyczna (symplast)** – woda wchodzi do cytoplazmy włośnika i przechodzi z komórki do komórki przez mikroskopijne kanały w ścianach zwane **plazmodesmami**. Towarzyszy jej droga transmembranowa, w której woda przekracza kolejno błony komórkowe (przez akwaporyny) i wakuole.

## Transport wody w górę rośliny: parcie korzeniowe i siła ssąca liści

Kiedy woda dotrze do naczyń drewna, wznosi się ku liściom dzięki dwóm odmiennym mechanizmom fizycznym. Pierwszy pcha wodę od dołu, a drugi wciąga ją od góry.

### 1. Parcie korzeniowe (mechanizm pchający)

W nocy lub przy bardzo wysokiej wilgotności powietrza, gdy parowanie z liści ustaje, komórki walca osiowego wciąż aktywnie wtłaczają jony mineralne do naczyń drewna. Obniża to potencjał wody w naczyniach, więc woda napływa osmotycznie z gleby i buduje **parcie korzeniowe** – dodatnie ciśnienie hydrostatyczne wypychające roztwór w górę pędu. Nie jest ono jednak główną siłą transportu w wysokich drzewach podczas upału, bo wystarcza zaledwie na kilka metrów.

Widocznym skutkiem parcia korzeniowego u roślin zielnych o wilgotnych porankach jest **gutacja** – wydzielanie kropli ciekłej wody z solami na brzegach liści przez specjalne otwory zwane **hydatodami (wypotnikami)**. Gutacja nie jest rosą skraplającą się z chłodnego powietrza ani parą wodną z aparatów szparkowych. U drzew liściastych parcie korzeniowe wywołuje wiosenny „płacz roślin” z przyciętych gałęzi.

### 2. Siła ssąca liści – teoria kohezyjno-adhezyjno-transpiracyjna (mechanizm ciągnący)

W ciągu dnia głównym silnikiem transportu w wysokich drzewach jest **transpiracja** – parowanie wody z nadziemnych części rośliny, głównie w postaci pary wodnej przez aparaty szparkowe. Transpiracja nie jest zwykłą stratą, lecz napędem siły ssącej, transportu jonów mineralnych oraz chłodzenia liści. Ponieważ potencjał wody w suchym powietrzu jest skrajnie niski (często od $-30$ do $-100\ \text{MPa}$), powstaje ciągły spadek potencjału na drodze **gleba → korzeń → łodyga → liść → atmosfera**.

```steps
title: 'Jak działa nieprzerwany „słup wody” w naczyniach drzewa?'
steps:
  - icon: ☀️
    title: '1. Parowanie z komórek miękiszu liścia'
    text: 'Woda paruje z wilgotnych ścian komórek miękiszu do przestworów powietrznych i ucieka przez otwarte szparki do atmosfery. Obniża to gwałtownie potencjał wody w komórkach liścia.'
  - icon: 🧲
    title: '2. Powstanie podciśnienia (siły ssącej)'
    text: 'Odwodnione komórki miękiszu zasysają wodę z zakończeń naczyń drewna w nerwach liścia. W naczyniach powstaje silne podciśnienie ($\Psi_p < 0$), które ciągnie cały słup wody w górę.'
  - icon: 🔗
    title: '3. Kohezja i adhezja chronią słup przed zerwaniem'
    text: 'Polarne cząsteczki wody tworzą między sobą silne wiązania wodorowe (**kohezja**), dlatego w cienkiej rurce zachowują się jak stalowa lina odporna na rozrywanie. Dodatkowo cząsteczki wody przylegają do hydrofilowych ścian naczyń (**adhezja**), przeciwdziałając opadaniu słupa.'
  - icon: 🌱
    title: '4. Napływ świeżej wody z gleby'
    text: 'Podciśnienie przenosi się w dół aż do korzeni, obniżając potencjał wody w drewnie korzenia i napędzając nieustanne, bierne pobieranie wody z gleby – bez wydatku ATP ze strony liścia.'
done: 'Energię do podniesienia setek litrów wody dostarcza bezpośrednio ciepło Słońca napędzające parowanie!'
```

### Obserwacja mikroskopowa: identyfikacja tkanki przewodzącej wodę

Jak doświadczalnie udowodnić, że wodę w roślinie przewodzi właśnie drewno, a nie cały przekrój łodygi?

- **Problem badawczy:** Która tkanka w łodydze rośliny okrytonasiennej odpowiada za przewodzenie wody w górę pędu?
- **Materiały:** świeże łodygi selera naciowego (lub białego goździka / niecierpka), dwie zlewki, woda destylowana, roztwór barwnika (np. eozyny lub niebieskiego atramentu), żyletka, lupa lub mikroskop świetlny.
- **Próba badawcza i kontrolna:** Jedną łodygę umieszczamy w zlewce z wodą zabarwioną eozyną, a drugą (próba kontrolna) w czystej wodzie na $2\text{–}4$ godziny w jasnym, przewiewnym miejscu.
- **Obserwacja i wniosek:** Na przekroju poprzecznym łodygi z próby badawczej barwnik wybarwia wyłącznie **wewnętrzne części wiązek przewodzących – drewno (ksylem)** (u białego goździka barwią się także żyłki płatków). Miękisz, skórka i łyko pozostają niezabarwione. Potwierdza to, że drogą pionowego transportu wody są martwe elementy drewna.

## Mechanizm otwierania i zamykania aparatów szparkowych

Ponad $90\%$ wody parującej z rośliny ucieka przez **aparaty szparkowe** (transpiracja szparkowa; pozostałe ułamki to transpiracja kutykularna i przetchlinkowa). Roślina stoi przed trudnym kompromisem: otwarte szparki wpuszczają $\text{CO}_2$ do fotosyntezy, ale jednocześnie powodują utratę wody.

Każdy aparat szparkowy tworzą dwie żywe **komórki szparkowe** zawierające chloroplasty. Ich ściana komórkowa jest grubsza i mniej rozciągliwa od strony samej szczeliny (szparki), a cienkie włókna celulozy układają się w niej promieniście jak obręcze na beczce. Taka konstrukcja sprawia, że wzrost turgoru nie pogrubia komórki, lecz wydłuża jej zewnętrzną ścianę i **wygina obie komórki łukowato na zewnątrz, otwierając szparkę**.

| Proces | Otwieranie szparek (zwykle w dzień, przy dostatku wody) | Zamykanie szparek (noc, susza, wysokie stężenie $\text{CO}_2$) |
|---|---|---|
| **Bodziec wyzwalający** | światło (zwłaszcza niebieskie), spadek stężenia $\text{CO}_2$ w liściu | ciemność, niedobór wody (sygnał hormonu **ABA** – kwasu abscysynowego) |
| **Transport jonów** | pompy $\text{H}^+$ uruchamiają aktywny napływ jonów $\text{K}^+$ i $\text{Cl}^-$ (oraz syntezę jabłczanu) do komórek szparkowych | otwarcie kanałów i gwałtowny **odpływ jonów $\text{K}^+$** oraz anionów na zewnątrz |
| **Zmiana $\Psi_s$ i $\Psi$** | **spadek** potencjału osmotycznego $\Psi_s$ i spadek całkowitego potencjału wody $\Psi$ | **wzrost** potencjału osmotycznego $\Psi_s$ i wzrost potencjału wody $\Psi$ |
| **Ruch wody i turgor** | osmotyczny **napływ wody** z komórek sąsiednich $\to$ **wzrost ciśnienia turgorowego ($\Psi_p$)** | osmotyczny **wypływ wody** do komórek sąsiednich $\to$ **spadek turgoru** |
| **Efekt mechaniczny** | komórki szparkowe wyginają się na zewnątrz $\to$ **szparka się otwiera** | komórki szparkowe wiotczeją i prostują się $\to$ **szparka się zamyka** |

```callout
kind: zapamietaj
title: Związek potencjału wody z ruchem szparek w jednym zdaniu
text: 'Otwarcie aparatu szparkowego zawsze poprzedza **spadek potencjału osmotycznego ($\Psi_s$)** wywołany napływem jonów $\text{K}^+$, który obniża potencjał wody ($\Psi$) w komórkach szparkowych poniżej potencjału sąsiednich komórek skórki i napędza osmotyczny napływ wody.'
```

## Wpływ czynników zewnętrznych na transpirację i bilans wodny

**Bilans wodny rośliny** to różnica między ilością wody pobranej przez korzenie a ilością wody utraconej w transpiracji. Na intensywność transpiracji silnie wpływają cztery czynniki zewnętrzne:

- **Światło**: pobudza otwieranie aparatów szparkowych i ogrzewa blaszkę liściową, dlatego w świetle transpiracja jest wielokrotnie szybsza niż w ciemności.
- **Temperatura powietrza**: jej wzrost przyspiesza parowanie wody i zwiększa pojemność powietrza na parę wodną, podnosząc transpirację (aż do skrajnego upału, gdy roślina broni się przed zwiędnięciem, zamykając szparki).
- **Wilgotność powietrza**: im wyższa wilgotność powietrza, tym mniejszy gradient stężenia pary wodnej między wnętrzem liścia a otoczeniem – w nasyconej parą mgle transpiracja spada niemal do zera.
- **Ruchy powietrza (wiatr)**: zdmuchują cienką warstwę wilgotnego powietrza przy powierzchni liścia, co utrzymuje stromy gradient stężenia pary wodnej i przyspiesza transpirację (dopiero wichura i przesuszenie wymuszają zamknięcie szparek).

### Plan doświadczenia: wpływ wiatru i wilgotności na intensywność transpiracji

- **Problem badawczy:** W jaki sposób podwyższona wilgotność powietrza i ruch powietrza wpływają na intensywność transpiracji ulistnionego pędu?
- **Hipoteza:** Wiatr przyspiesza transpirację, natomiast wysoka wilgotność powietrza (pod szczelnym kloszem) ją hamuje.
- **Zestaw doświadczalny:** Trzy jednakowe, ulistnione gałązki tego samego gatunku w trzech identycznych kolbach z jednakową objętością wody. Na powierzchnię wody w każdej kolbie wlewamy **cienką warstwę oleju roślinnego**, aby całkowicie zablokować parowanie wody prosto z kolby! Całość ważymy na początku i po $24$ godzinach.
  - **Próba kontrolna (A):** kolba stojąca na parapecie w spokojnym powietrzu o temperaturze pokojowej.
  - **Próba badawcza (B – wysoka wilgotność):** identyczna kolba nakryta przezroczystym kloszem szklanym (w środku szybko gromadzi się para wodna).
  - **Próba badawcza (C – wiatr):** identyczna kolba ustawiona w strumieniu powietrza z niewielkiego wentylatora.
- **Oczekiwany wynik:** Największy ubytek masy (najsilniejsza transpiracja) odnotujemy w próbie **C**, umiarkowany w próbie kontrolnej **A**, a najmniejszy w wilgotnej próbie **B**.

## Sprawdź się w zadaniach

```reveal
title: 'Zadanie 1: Dlaczego w doświadczeniu z transpiracją wlewa się olej na powierzchnię wody?'
prompt: 'Podczas planowania doświadczenia wagowego mierzącego ubytek wody z kolby z pędem rośliny uczeń pominął warstwę oleju na powierzchni wody. Wyjaśnij, jaki błąd metodologiczny popełniono i jak wpłynąłby on na uzyskany wynik.'
hint: 'Zastanów się, skąd jeszcze mogłaby uciekać woda z otwartej kolby poza aparatami szparkowymi liści.'
answer: 'Bez warstwy oleju woda parowałaby również bezpośrednio ze swobodnej powierzchni lustra wody w kolbie (szczególnie szybko w próbie z wentylatorem). Ubytek masy nie odzwierciedlałby więc samej transpiracji rośliny, lecz sumę transpiracji i fizycznego parowania z naczynia, co zawyżyłoby wynik i zafałszowało wnioski.'
```

```reveal
title: 'Zadanie 2: Oblicz kierunek ruchu wody między dwiema sąsiednimi komórkami'
prompt: 'Komórka A ma potencjał osmotyczny $\Psi_s = -0{,}9\ \text{MPa}$ oraz ciśnienie turgorowe $\Psi_p = +0{,}4\ \text{MPa}$. Sąsiadująca z nią komórka B ma $\Psi_s = -0{,}7\ \text{MPa}$ oraz $\Psi_p = +0{,}1\ \text{MPa}$. Oblicz potencjał wody obu komórek i wskaż kierunek przepływu wody netto.'
hint: 'Dla obu komórek zastosuj wzór $\Psi = \Psi_s + \Psi_p$, a następnie pamiętaj, że woda płynie od wyższej wartości do niższej.'
idea: 'Wyznacz osobno $\Psi_A$ i $\Psi_B$, porównaj otrzymane liczby ujemne i określ kierunek przepływu netto.'
steps:
  - eq: '\Psi_A = \Psi_{s,A} + \Psi_{p,A} = -0{,}9\ \text{MPa} + 0{,}4\ \text{MPa} = -0{,}5\ \text{MPa}'
    op: 'Obliczamy potencjał wody w komórce B'
    why: 'Potencjał wody to zawsze algebraiczna suma ujemnego potencjału osmotycznego i nieujemnego ciśnienia turgorowego.'
  - eq: '\Psi_B = \Psi_{s,B} + \Psi_{p,B} = -0{,}7\ \text{MPa} + 0{,}1\ \text{MPa} = -0{,}6\ \text{MPa}'
    op: 'Porównujemy oba potencjały wody'
    why: 'Wśród liczb ujemnych wyższa jest ta, która leży bliżej zera: $-0{,}5 > -0{,}6$.'
  - eq: '\Psi_A = -0{,}5\ \text{MPa} > \Psi_B = -0{,}6\ \text{MPa} \implies \text{przepływ } A \to B'
    op: 'Wyciągamy wniosek o kierunku przepływu wody'
final: '\Psi_A = -0{,}5\ \text{MPa}, \quad \Psi_B = -0{,}6\ \text{MPa} \implies \text{woda płynie z A do B}'
result: 'Mimo wyższego stężenia substancji w komórce A, jej wysokie ciśnienie turgorowe sprawia, że to komórka A oddaje wodę komórce B.'
```

## Quiz podsumowujący

```quiz
title: 'Sprawdź się – gospodarka wodna i aparaty szparkowe'
questions:
  - question: 'Co bezpośrednio powoduje osmotyczny napływ wody do komórek szparkowych i otwarcie aparatu szparkowego o świcie?'
    options:
      - text: 'Aktywny napływ jonów potasu (K⁺) obniżający potencjał osmotyczny i potencjał wody w komórkach szparkowych poniżej wartości w komórkach sąsiednich.'
        correct: true
      - text: 'Wypływ jonów potasu podnoszący potencjał osmotyczny i zmniejszający turgor komórek szparkowych.'
        feedback: 'Odpływ jonów potasu i spadek turgoru prowadzą do zamykania, a nie otwierania aparatu szparkowego.'
      - text: 'Skurcz włókien białkowych w cytoplazmie rozsuwający mechanicznie ściany komórkowe.'
        feedback: 'Komórki roślinne nie mają włókien kurczliwych jak mięśnie – otwarcie szparki wynika wyłącznie ze wzrostu turgoru przy nierównomiernej grubości ścian.'
      - text: 'Gwałtowny wzrost stężenia kwasu abscysynowego (ABA) w świetle słonecznym.'
        feedback: 'Kwas abscysynowy (ABA) jest hormonem suszy wywołującym szybkie zamykanie aparatów szparkowych.'
    explanation: 'Napływ jonów K⁺ obniża Ψs i Ψ komórek szparkowych, co ściąga osmotycznie wodę, zwiększa turgor i wygina komórki, otwierając szparkę.'
  - question: 'Dlaczego ciągły słup wody w naczyniach wysokiego drzewa nie ulega rozerwaniu pod wpływem silnej siły ssącej liści?'
    options:
      - text: 'Dzięki siłom kohezji (wiązaniom wodorowym między cząsteczkami wody) oraz adhezji (przyleganiu wody do hydrofilowych ścian cienkich naczyń).'
        correct: true
      - text: 'Dzięki temu, że naczynia są wypełnione żywą cytoplazmą pompującą wodę kosztem ATP.'
        feedback: 'Dojrzałe naczynia drewna są martwymi, pustymi rurami – transport transpiracyjny jest bierny.'
      - text: 'Dzięki parciu korzeniowemu, które zawsze przekracza ciśnienie potrzebne do podniesienia wody na 100 metrów.'
        feedback: 'Parcie korzeniowe wystarcza zaledwie na kilka metrów i w upalne dni niemal nie odgrywa roli wobec siły ssącej liści.'
      - text: 'Dzięki nieprzepuszczalnym pasemkom Caspary’ego rozmieszczonym wzdłuż całej wysokości pnia.'
        feedback: 'Pasemka Caspary’ego występują w endodermie korzenia i kontrolują transport poprzeczny, a nie spójność słupa wody w pniu.'
    explanation: 'Połączenie wiązań wodorowych między cząsteczkami wody (kohezja) i ich przylegania do celulozowych ścian kapilar (adhezja) utrzymuje ciągłość słupa wody pod dużym napięciem.'
  - question: 'O chłodnym, mglistym poranku na brzegach liści nasturcji i traw pojawiają się regularne kropelki wody (gutacja). Jaki mechanizm wywołuje to zjawisko?'
    options:
      - text: 'Parcie korzeniowe przy niemal całkowicie zahamowanej transpiracji w wilgotnym powietrzu.'
        correct: true
      - text: 'Bardzo intensywna siła ssąca liści wywołana wysokim parowaniem.'
        feedback: 'W mglistym powietrzu wilgotność jest bliska 100%, więc transpiracja i siła ssąca praktycznie ustają.'
      - text: 'Skraplanie się dwutlenku węgla wydzielanego przez aparaty szparkowe.'
        feedback: 'Kropelki gutacyjne to płynny roztwór wodny wypychany z naczyń przez hydatody, a nie skroplony gaz.'
      - text: 'Rozrywanie ścian komórkowych na skutek silnej plazmolizy.'
        feedback: 'Gutacja zachodzi przy nadmiarze wody i pełnym turgorze, a nie przy odwodnieniu.'
    explanation: 'Gdy wysoka wilgotność powietrza blokuje transpirację, aktywne parcie korzeniowe wypycha nadmiar wody w postaci kropli przez hydatody na brzegach liści.'
  - question: 'W którym wariancie warunków środowiskowych transpiracja dobrze podlanej rośliny lądowej będzie największa?'
    options:
      - text: 'Jasne światło, ciepła i sucha pogoda, umiarkowany wiatr.'
        correct: true
      - text: 'Ciemność, chłodna pogoda, wilgotność powietrza bliska 100%, bezwietrznie.'
        feedback: 'W ciemności szparki są zamknięte, a nasycone parą wodną chłodne powietrze hamuje parowanie.'
      - text: 'Jasne światło, bardzo wysoka wilgotność (100%) w szczelnym szklanym terrarium.'
        feedback: 'Nawet przy otwartych szparkach brak gradientu stężenia pary wodnej między liściem a wilgotnym powietrzem zatrzymuje transpirację.'
      - text: 'Ciemność, silny mróz i zamarznięta gleba.'
        feedback: 'W ciemności i na mrozie szparki są zamknięte, a parowanie jest minimalne.'
    explanation: 'Światło otwiera szparki, wysoka temperatura przyspiesza parowanie, a suche, ruchome powietrze utrzymuje stromy gradient pary wodnej przy powierzchni liścia.'
```

## Podsumowanie

- **Potencjał wody** ($\Psi = \Psi_s + \Psi_p$) wyznacza kierunek ruchu wody: woda zawsze płynie biernie z obszaru o potencjale **wyższym** do obszaru o potencjale **niższym** (bardziej ujemnym).
- W korzeniu woda dociera do walca osiowego drogą **apoplastyczną** (zatrzymywaną przez pasemka Caspary’ego w endodermie) oraz **symplastyczną** (przez plazmodesmy).
- Pionowy transport wody w drewnie napędza w nocy **parcie korzeniowe** (widoczne jako **gutacja**), a w ciągu dnia głównie **siła ssąca liści** działająca dzięki transpiracji, **kohezji** i **adhezji** cząsteczek wody.
- **Aparaty szparkowe** otwierają się, gdy napływ jonów $\text{K}^+$ obniża $\Psi_s$ i $\Psi$ komórek szparkowych, co wywołuje napływ wody i wzrost turgoru. Zamykają się po odpływie jonów – na przykład w ciemności lub pod wpływem hormonu ABA w czasie suszy.
- Transpirację przyspieszają światło, wyższa temperatura i wiatr, natomiast hamuje ją wysoka wilgotność powietrza oraz niedobór wody w glebie.
