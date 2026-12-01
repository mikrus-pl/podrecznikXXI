---
title: Energia w ruchu drgającym i rezonans mechaniczny
requirements: ["IV.3", "IV.4", "IV.5.b"]
minutes: 45
status: szkic
goals:
  - opiszesz przemiany energii kinetycznej i potencjalnej w ruchu drgającym,
  - obliczysz energię drgań i największą prędkość ciężarka z zasady zachowania energii,
  - wyjaśnisz, dlaczego drgania gasną i jak można je podtrzymać,
  - opiszesz rezonans mechaniczny na przykładach i zaplanujesz jego pokaz.
keywords: [energia potencjalna sprężystości, energia kinetyczna, drgania tłumione, drgania wymuszone, częstotliwość drgań własnych, rezonans, wahadła Bartona]
---

## Huśtawka bez popychania

Rozhuśtana huśtawka, której nikt nie popycha, buja się coraz słabiej i w końcu staje. Gdy jednak ktoś popycha ją lekko, ale zawsze w odpowiedniej chwili, wychylenia rosną – z małych pchnięć robi się wysokie bujanie.

Obie obserwacje dotyczą energii. W tej lekcji sprawdzisz, jak energia drgającego ciała zmienia postać, dokąd ucieka, gdy drgania gasną, i dlaczego popychanie w rytm drgań działa tak skutecznie.

## Energia klocka na sprężynie

Najprostszy przypadek to klocek przyczepiony do poziomej sprężyny na bardzo gładkim torze. Siłę ciężkości klocka równoważy siła, którą działa na niego tor, więc w ruchu liczy się tylko sprężyna. Odciągamy klocek o $20\ \text{cm}$ i puszczamy.

```scene
model: fizyka/drgania-i-rezonans
title: Energia przelewa się tam i z powrotem
caption: 'Słupki pokazują energię kinetyczną Eₖ, energię potencjalną sprężystości Eₚ i ich sumę. Model: klocek 1 kg, sprężyna 10 N/m, tor bez tarcia; przy włączonych oporach ruchu pojawia się energia rozproszona Q.'
height: 460
params: { tryb: energia }
controls:
  - { id: amplituda, label: Wychylenie początkowe, type: slider, min: 5, max: 20, step: 5, value: 20, unit: cm }
  - { id: tlumienie, label: Opory ruchu, type: toggle, value: false }
  - { id: sila, label: Siła sprężystości, type: toggle, value: false }
steps:
  - title: Klocek w skrajnym położeniu
    text: 'Klocek odciągnięty o $20\ \text{cm}$ jeszcze stoi, więc jego energia kinetyczna wynosi zero. Rozciągnięta sprężyna ma za to **energię potencjalną sprężystości**: $0{,}20\ \text{J}$. To cała energia drgań.'
    focus: slupki
    state: { tryb: energia, amplituda: 20, tlumienie: false, chwila: skraj, sila: false }
  - title: W połowie drogi
    text: 'Klocek jest $10\ \text{cm}$ od położenia równowagi – w połowie drogi. Energia potencjalna spadła jednak nie do połowy, tylko do **ćwierci**: $0{,}05\ \text{J}$. Reszta, $0{,}15\ \text{J}$, to już energia kinetyczna.'
    focus: slupki
    state: { tryb: energia, amplituda: 20, tlumienie: false, chwila: polowa, sila: false }
  - title: Położenie równowagi
    text: 'Sprężyna ma tu swoją naturalną długość, więc $E_p = 0$. Cała energia jest kinetyczna, a klocek porusza się najszybciej: $0{,}63\ \frac{\text{m}}{\text{s}}$. Nie zatrzymuje się – mija równowagę i zaczyna ściskać sprężynę.'
    focus: predkosc
    state: { tryb: energia, amplituda: 20, tlumienie: false, chwila: rownowaga, sila: false }
  - title: Ruch tam i z powrotem
    text: 'Puszczamy klocek. Słupki $E_k$ i $E_p$ rosną i maleją na zmianę, a ich **suma stoi w miejscu**. Bez tarcia energia mechaniczna jest zachowana i drgania trwałyby bez końca.'
    focus: suma
    state: { tryb: energia, amplituda: 20, tlumienie: false, chwila: "", sila: false }
  - title: Siła zawsze ku środkowi
    text: 'Żółta strzałka to siła sprężystości. Zawsze jest skierowana ku położeniu równowagi, a jej wartość rośnie z odległością klocka od środka. W drodze do środka rozpędza klocek, a za środkiem go hamuje.'
    focus: klocek
    state: { tryb: energia, amplituda: 20, tlumienie: false, chwila: "", sila: true }
  - title: Opory ruchu
    text: 'Włączamy opory ruchu. Wychylenia maleją, a rośnie słupek $Q$ – energia **rozproszona**, która ogrzewa tor, klocek i powietrze. Suma wszystkich trzech słupków nadal się nie zmienia: energia nie znika, tylko zmienia postać.'
    focus: cieplo
    state: { tryb: energia, amplituda: 20, tlumienie: true, chwila: "", sila: false }
  - title: Twoja kolej
    text: 'Ustaw wychylenie $10\ \text{cm}$ i porównaj wysokość słupka sumy z wynikiem dla $20\ \text{cm}$. Ile razy mniej energii mają drgania o dwa razy mniejszej amplitudzie?'
    state: { tryb: energia, amplituda: 10, tlumienie: false, chwila: "", sila: false }
parts:
  - id: klocek
    name: Klocek
    text: 'Masa $1\ \text{kg}$. Jego energia kinetyczna $E_k = \frac{1}{2} m v^2$ jest największa w położeniu równowagi.'
  - id: sprezyna
    name: Sprężyna
    text: 'Rozciągnięta albo ściśnięta magazynuje energię potencjalną sprężystości. Jej współczynnik sprężystości to $10\ \frac{\text{N}}{\text{m}}$.'
  - id: rownowaga
    name: Położenie równowagi
    text: 'Sprężyna ma tu naturalną długość i nie działa na klocek. Tu $E_p = 0$, a prędkość jest największa.'
  - id: skraj
    name: Położenia skrajne
    text: 'Kreski w odległości amplitudy od położenia równowagi. Tu klocek na chwilę staje: $E_k = 0$, a $E_p$ jest największa.'
  - id: slupki
    name: Słupki energii
    text: 'Energia kinetyczna i potencjalna sprężystości w dżulach, w tej samej skali.'
  - id: suma
    name: Suma energii
    text: 'Bez oporów ruchu $E_k + E_p$ jest stała. Z oporami stała jest suma $E_k + E_p + Q$.'
  - id: predkosc
    name: Prędkość
    text: 'Strzałka nad klockiem. Najdłuższa w położeniu równowagi, zerowa w położeniach skrajnych.'
  - id: cieplo
    name: Energia rozproszona
    text: 'Energia, którą opory ruchu zamieniły na energię wewnętrzną toru, klocka i powietrza. Nie wraca już do drgań.'
  - id: sila
    name: Siła sprężystości
    text: 'Skierowana zawsze do położenia równowagi. Jej wartość $k \cdot x$ rośnie z odległością od środka.'
```

```callout
kind: zapamietaj
title: Przemiany energii w ruchu drgającym
text: |
  - W **położeniach skrajnych** ciało na chwilę się zatrzymuje: $E_k = 0$, a energia potencjalna jest największa.
  - W **położeniu równowagi** energia potencjalna jest najmniejsza, a kinetyczna – największa; ciało porusza się najszybciej.
  - Bez oporów ruchu suma $E_k + E_p$ jest stała – to zasada zachowania energii mechanicznej.
```

## Ile energii ma rozciągnięta sprężyna?

Energia rozciągniętej sprężyny to praca, którą trzeba wykonać, żeby ją rozciągnąć. Siła nie jest przy tym stała: z prawa Hooke'a rośnie od zera do $k \cdot x$. Pracę takiej siły obliczysz jako pole pod wykresem $F(x)$ – takim jak w poprzedniej lekcji.

```derivation
title: Energia potencjalna sprężystości
intro: 'Rozciągamy sprężynę o współczynniku $k$ od długości naturalnej o $x$. Siła rośnie równomiernie od $0$ do $k \cdot x$, więc wykres $F(x)$ jest odcinkiem prostej, a pole pod nim – trójkątem.'
steps:
  - text: 'Pole trójkąta to połowa iloczynu podstawy i wysokości. Podstawa to wydłużenie $x$, wysokość – końcowa siła $k \cdot x$.'
    eq: 'W = \frac{1}{2} \cdot x \cdot (k \cdot x)'
    op: 'Porządkujemy iloczyn'
    why: 'Praca stałej siły to iloczyn siły i przesunięcia. Tu siła rośnie, więc liczymy pole pod wykresem – to samo co średnia siła $\frac{1}{2} k x$ razy przesunięcie $x$.'
  - eq: 'E_p = W = \frac{1}{2} k x^2'
result: 'Energia potencjalna sprężystości rośnie z kwadratem wydłużenia. Dwa razy większe wydłużenie – cztery razy więcej energii. Dlatego w połowie drogi do równowagi sprężyna ma tylko ćwierć energii drgań.'
```

Teraz możesz policzyć, jak szybko porusza się drgające ciało. W skrajnym położeniu cała energia jest potencjalna, a w położeniu równowagi – kinetyczna. Bez oporów ruchu to ta sama energia.

```derivation
title: Przykład – największa prędkość ciężarka
task: 'k = 40\ \tfrac{\text{N}}{\text{m}}, \quad m = 0{,}4\ \text{kg}, \quad A = 10\ \text{cm}, \quad v_{max} = \ ?'
idea: 'Energia sprężystości w skrajnym położeniu zamienia się w całości na energię kinetyczną w położeniu równowagi: $\frac{1}{2} k A^2 = \frac{1}{2} m v_{max}^2$.'
steps:
  - eq: 'E = \frac{1}{2} \cdot 40\ \tfrac{\text{N}}{\text{m}} \cdot (0{,}1\ \text{m})^2 = 0{,}2\ \text{J}'
    op: 'Ta sama energia w położeniu równowagi'
    why: 'Bez oporów ruchu energia mechaniczna się nie zmienia, więc w położeniu równowagi $E_k = 0{,}2\ \text{J}$.'
  - eq: '\frac{1}{2} \cdot 0{,}4\ \text{kg} \cdot v_{max}^2 = 0{,}2\ \text{J}'
    op: 'Wyznaczamy $v_{max}^2$'
  - eq: 'v_{max}^2 = \frac{2 \cdot 0{,}2\ \text{J}}{0{,}4\ \text{kg}} = 1\ \tfrac{\text{m}^2}{\text{s}^2}'
    op: 'Pierwiastkujemy'
final: 'v_{max} = 1\ \tfrac{\text{m}}{\text{s}}'
result: 'Energia drgań wynosi $0{,}2\ \text{J}$, a ciężarek mija położenie równowagi z prędkością $1\ \frac{\text{m}}{\text{s}}$.'
```

Tak samo działa wahadło – tylko zamiast sprężyny pracuje grawitacja. W skrajnych położeniach ciężarek wahadła jest najwyżej i na chwilę staje: cała energia to energia potencjalna grawitacji. W najniższym punkcie ta energia zamienia się w kinetyczną. Jeśli ciężarek wahadła wznosi się $5\ \text{cm}$ ponad najniższy punkt, to z $m g h = \frac{1}{2} m v^2$ dostajesz $v = \sqrt{2 g h} = \sqrt{2 \cdot 10 \cdot 0{,}05}\ \frac{\text{m}}{\text{s}} = 1\ \frac{\text{m}}{\text{s}}$.

## Dlaczego drgania gasną i jak je podtrzymać?

Prawdziwe drgania zawsze napotykają opory: powietrze hamuje ciało, a drut sprężyny przy każdym ugięciu lekko się nagrzewa. W każdym drganiu część energii mechanicznej zamienia się w energię wewnętrzną. Amplituda maleje i drgania gasną. Takie drgania nazywamy **tłumionymi**.

Żeby drgania trwały, trzeba co chwilę dostarczać energii – tyle, ile ucieka w każdym okresie. Zegar wahadłowy robi to mechanizmem, który raz na okres lekko pcha wahadło; energię bierze z opadającego odważnika albo z naciągniętej sprężyny. Drgania podtrzymywane okresową siłą z zewnątrz nazywamy **wymuszonymi**.

## Rezonans: popychanie w rytm

Każde drgające ciało ma swój własny rytm. Ciężarek na sprężynie, wahadło czy huśtawka, wychylone i puszczone, drgają z określoną częstotliwością – **częstotliwością drgań własnych** $f_0$.

Co się stanie, gdy ciało popychamy okresowo? Zobacz klasyczny pokaz: **wahadła Bartona**. Na sznurku wiszą ciężkie wahadło wymuszające i pięć lekkich wahadeł o różnych długościach. Lekkich wahadeł nikt nie popycha – drgania docierają do nich tylko przez sznurek.

```scene
model: fizyka/drgania-i-rezonans
title: Wahadła Bartona
caption: 'Ciężkie wahadło z dużą kulą rozkołysuje sznurek, a sznurek – lekkie wahadła. Słupki na dole to amplitudy lekkich wahadeł. Ruch przyspieszony 2×. W prawdziwym pokazie wahadła kołyszą się w stronę patrzącego; tu – dla czytelności – w płaszczyźnie rysunku.'
height: 460
params: { tryb: rezonans }
controls:
  - { id: dlugosc, label: Długość wahadła wymuszającego, type: slider, min: 40, max: 100, step: 15, value: 70, unit: cm }
  - id: tlumienie
    label: Tłumienie
    type: choice
    value: slabe
    options:
      - { value: slabe, label: słabe }
      - { value: silne, label: silne }
steps:
  - title: Pięć wahadeł i jedno wymuszające
    text: 'Ciężkie wahadło ma $70\ \text{cm}$. Lekkie wahadła mają od $40$ do $100\ \text{cm}$, więc każde ma inną częstotliwość drgań własnych. Kliknij „rozkołysz” i obserwuj przez kilkanaście sekund.'
    focus: wahadla
    state: { tryb: rezonans, dlugosc: 70, tlumienie: slabe, autostart: false }
  - title: Jedno wahadło odpowiada
    text: 'Najmocniej rozkołysuje się wahadło o długości $70\ \text{cm}$ – **takiej samej** jak wymuszające. Pozostałe tylko drżą. To jest **rezonans**.'
    focus: rezonans
    state: { tryb: rezonans, dlugosc: 70, tlumienie: slabe, autostart: true }
  - title: Krzywa rezonansowa
    text: 'Słupki amplitud układają się w „górkę” z wierzchołkiem przy wahadle o długości wymuszającego. Im bardziej długość wahadła różni się od $70\ \text{cm}$, tym słabiej drga.'
    focus: amplitudy
    state: { tryb: rezonans, dlugosc: 70, tlumienie: slabe, autostart: true }
  - title: Inny rytm wymuszania
    text: 'Skracamy wahadło wymuszające do $40\ \text{cm}$. Teraz kołysze się szybciej i rozkołysuje się najkrótsze z lekkich wahadeł. Rezonans „przeskoczył” razem z rytmem wymuszania.'
    focus: rezonans
    state: { tryb: rezonans, dlugosc: 40, tlumienie: slabe, autostart: true }
  - title: Silne tłumienie
    text: 'Zwiększamy opory ruchu lekkich wahadeł. Wierzchołek górki jest teraz niski i szeroki: przy dużych stratach energii nawet wymuszanie w rytm nie da dużych wychyleń.'
    focus: amplitudy
    state: { tryb: rezonans, dlugosc: 70, tlumienie: silne, autostart: true }
  - title: Twoja kolej
    text: 'Ustaw wahadło wymuszające na $85\ \text{cm}$ i przewidź, które lekkie wahadło rozkołysze się najmocniej. Sprawdź przyciskiem „rozkołysz”.'
    state: { tryb: rezonans, dlugosc: 85, tlumienie: slabe, autostart: false }
parts:
  - id: wahadlo-wymuszajace
    name: Wahadło wymuszające
    text: 'Ciężka kula na nici. Kołysze się w swoim rytmie i przez sznurek popycha lekkie wahadła z tą samą częstotliwością.'
  - id: sznurek
    name: Sznurek
    text: 'Przenosi drgania. Kołysanie ciężkiego wahadła lekko szarpie sznurek, a ten – punkty zawieszenia lekkich wahadeł.'
  - id: wahadla
    name: Lekkie wahadła
    text: 'Pięć wahadeł o długościach $40$, $55$, $70$, $85$ i $100\ \text{cm}$. Krótsze ma większą częstotliwość drgań własnych.'
  - id: rezonans
    name: Wahadło w rezonansie
    text: 'Ma tę samą długość co wymuszające, więc jego częstotliwość drgań własnych jest równa częstotliwości wymuszania.'
  - id: amplitudy
    name: Słupki amplitud
    text: 'Największe wychylenie każdego lekkiego wahadła z ostatniego okresu. Przerywana linia to wychylenie wahadła wymuszającego.'
```

Dlaczego tylko jedno wahadło tak mocno odpowiada? Wahadło o tej samej długości drga w tym samym rytmie co sznurek. Każde szarpnięcie sznurka przychodzi wtedy, gdy wahadło porusza się w stronę szarpnięcia – siła wykonuje pracę dodatnią i dokłada energii w każdym okresie. Wahadło o innej długości raz jest popychane zgodnie z ruchem, a raz przeciwnie – energia raz przybywa, raz ubywa, więc wychylenia pozostają małe.

```callout
kind: definicja
title: Rezonans mechaniczny
text: 'Gdy na ciało działa okresowa siła o częstotliwości równej (albo bardzo bliskiej) częstotliwości drgań własnych tego ciała, amplituda jego drgań silnie rośnie. To zjawisko nazywamy **rezonansem mechanicznym**. Amplituda rośnie dopóty, dopóki energia dostarczana w każdym okresie jest większa od energii traconej na opory. Im mniejsze opory, tym większa amplituda w rezonansie.'
```

## Rezonans wokół nas

```steps
title: Gdzie spotykamy rezonans?
steps:
  - icon: 🛝
    title: Huśtawka
    text: 'Popychasz huśtawkę raz na okres, zawsze gdy odchodzi od Ciebie. Każde pchnięcie dokłada energii, a wychylenia rosną. Pchnięcie w złej chwili hamuje huśtawkę.'
  - icon: 🧺
    title: Pralka podczas wirowania
    text: 'Rozpędzający się bęben pralki przechodzi przez taką prędkość obrotów, przy której pralka wyraźnie się trzęsie. Częstotliwość obrotów jest wtedy równa częstotliwości drgań własnych bębna na sprężynach. Przy szybszych obrotach drgania znów słabną.'
  - icon: 🌉
    title: Most, który się kołysał
    text: 'Kładka Millennium w Londynie zaczęła się kołysać na boki w dniu otwarcia w 2000 roku. Piesi odruchowo dostosowywali krok do jej kołysania i popychali ją w rytm. Kładkę zamknięto po dwóch dniach; otwarto ją ponownie w 2002 roku, po zamontowaniu tłumików drgań.'
  - icon: 🏙️
    title: Wieżowiec z wahadłem
    text: 'W wieżowcu Taipei 101 na Tajwanie, między 87. a 92. piętrem, wisi stalowa kula o masie około 660 ton. To tłumik: kołysze się przeciwnie do budynku i odbiera energię drgań wywołanych wiatrem.'
  - icon: 🎸
    title: Pudło gitary
    text: 'Sama struna porusza mało powietrza i brzmi cicho. Jej drgania wymuszają drgania płyty i powietrza w pudle gitary – dopiero pudło wzmacnia dźwięk.'
done: Rozumiem
```

Rezonans bywa więc pożyteczny (huśtawka, instrumenty muzyczne), ale bywa też groźny dla konstrukcji. Inżynierowie projektują mosty, maszyny i budynki tak, żeby ich częstotliwości drgań własnych były daleko od częstotliwości wymuszeń – kroków pieszych, obrotów silnika czy porywów wiatru – albo montują tłumiki, które odbierają energię drgań.

## Pokaż rezonans w klasie

```steps
title: Pokaz – wahadła Bartona
steps:
  - icon: ❓
    title: Problem
    text: 'Które wahadło najmocniej odpowie na drgania ciężkiego wahadła, jeśli oba wiszą na tym samym sznurku?'
  - icon: 💡
    title: Hipoteza
    text: 'Najmocniej rozkołysze się wahadło o takiej samej długości jak wahadło wymuszające – bo ma tę samą częstotliwość drgań własnych.'
  - icon: 🧰
    title: Potrzebne przyrządy
    text: 'Dwa statywy, mocny sznurek (ok. 1 m) rozpięty poziomo między nimi, cztery lekkie wahadła z nici i plasteliny o długościach np. $30$, $45$, $60$ i $75\ \text{cm}$ oraz ciężkie wahadło (np. nakrętka albo ciężarek $200$–$300\ \text{g}$) o długości $60\ \text{cm}$. Długość mierz od sznurka do środka ciężarka.'
  - icon: ▶️
    title: Przebieg
    text: 'Unieruchom ręką wszystkie lekkie wahadła. Wychyl ciężkie wahadło prostopadle do sznurka i puść. Puść lekkie wahadła i obserwuj przez około minutę. Potem zmień długość ciężkiego wahadła na $30\ \text{cm}$ i powtórz.'
  - icon: 👀
    title: Obserwacje
    text: 'Po kilkunastu sekundach wahadło o długości $60\ \text{cm}$ kołysze się wyraźnie mocniej od pozostałych. Po zmianie długości wymuszającego na $30\ \text{cm}$ najmocniej drga wahadło $30\ \text{cm}$.'
  - icon: ✅
    title: Wniosek
    text: 'Okresowa siła najskuteczniej rozkołysuje to ciało, którego częstotliwość drgań własnych jest równa częstotliwości wymuszania. To rezonans mechaniczny.'
done: Rozumiem pokaz
```

```callout
kind: wskazowka
title: Co zrobić, gdy pokaz się nie udaje?
text: |
  - **Żadne wahadło się nie rozkołysuje.** Sznurek jest za mocno naciągnięty albo wahadło wymuszające jest za lekkie. Poluzuj trochę sznurek i weź cięższy ciężarek.
  - **Kołyszą się dwa sąsiednie wahadła.** Ich długości są zbyt podobne. Zwiększ różnice długości wahadeł do około $15\ \text{cm}$.
  - **Wahadło o „tej samej” długości reaguje słabo.** Sprawdź, czy długości mierzysz tak samo – od sznurka do środka ciężarka, a nie do jego dołu.
  - **Wersja domowa:** dwa jednakowe wahadła na sznurku rozpiętym między krzesłami. Rozhuśtaj jedno – po chwili zacznie się kołysać drugie, a pierwsze prawie stanie. Energia przechodzi między wahadłami tam i z powrotem.
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'W którym miejscu ciężarek drgający na sprężynie ma największą energię kinetyczną?'
    options:
      - text: 'w położeniu równowagi'
        correct: true
        feedback: 'Tak. Energia potencjalna sprężystości jest tam najmniejsza, więc cała energia drgań jest kinetyczna.'
      - text: 'w położeniu skrajnym'
        feedback: 'W położeniu skrajnym ciężarek na chwilę staje – jego energia kinetyczna wynosi zero.'
      - text: 'w każdym miejscu taką samą'
        feedback: 'Stała jest suma energii kinetycznej i potencjalnej, a nie każda z nich osobno.'
  - question: 'Amplitudę drgań ciężarka na tej samej sprężynie zwiększono trzy razy. Ile razy wzrosła energia drgań?'
    options:
      - text: '9 razy'
        correct: true
        feedback: 'Tak. $E = \frac{1}{2} k A^2$, więc energia rośnie z kwadratem amplitudy: $3^2 = 9$.'
      - text: '3 razy'
        feedback: 'Energia sprężystości zależy od kwadratu wydłużenia, a nie od samego wydłużenia.'
      - text: '6 razy'
        feedback: 'Policz kwadrat: trzy razy większa amplituda to $3 \cdot 3 = 9$ razy więcej energii.'
  - question: 'Dlaczego amplituda drgań wahadła w powietrzu stopniowo maleje?'
    options:
      - text: 'bo opory ruchu zamieniają część energii mechanicznej w energię wewnętrzną'
        correct: true
        feedback: 'Tak. Energia nie znika – ogrzewa powietrze i elementy wahadła, ale do drgań już nie wraca.'
      - text: 'bo energia drgań znika'
        feedback: 'Energia nie znika. Opory ruchu zamieniają ją w energię wewnętrzną otoczenia.'
      - text: 'bo okres drgań się wydłuża'
        feedback: 'Okres prawie się nie zmienia. Maleje amplituda, bo ubywa energii mechanicznej.'
  - question: 'Huśtawka drga swobodnie z okresem $3\ \text{s}$. Jak często trzeba ją popychać, żeby najszybciej ją rozhuśtać?'
    options:
      - text: 'co $3\ \text{s}$'
        correct: true
        feedback: 'Tak. Pchnięcia w rytmie drgań własnych przychodzą zawsze wtedy, gdy huśtawka odchodzi od Ciebie, i za każdym razem dokładają energii.'
      - text: 'co $1\ \text{s}$'
        feedback: 'Część takich pchnięć trafi w huśtawkę jadącą w Twoją stronę i ją zahamuje.'
      - text: 'jak najczęściej, nieważne kiedy'
        feedback: 'Liczy się zgodność z rytmem huśtawki. Pchnięcie w złej chwili odbiera energię.'
  - question: 'Na czym polega rezonans mechaniczny?'
    options:
      - text: 'amplituda drgań silnie rośnie, gdy częstotliwość siły wymuszającej jest równa częstotliwości drgań własnych'
        correct: true
        feedback: 'Tak. Siła działa wtedy zawsze zgodnie z ruchem ciała i w każdym okresie dokłada energii.'
      - text: 'drgania gasną, gdy działa na nie siła okresowa'
        feedback: 'Gaśnięcie drgań to tłumienie. Rezonans to silny wzrost amplitudy.'
      - text: 'każde ciało drga z częstotliwością siły, która na nie działa'
        feedback: 'Ciało rzeczywiście drga w rytmie siły wymuszającej, ale rezonans dotyczy wyjątkowo dużej amplitudy przy zgodności rytmów.'
```

## Podsumowanie

- W ruchu drgającym energia potencjalna (sprężystości albo grawitacji) zamienia się w kinetyczną i z powrotem: w położeniach skrajnych $E_k = 0$, w położeniu równowagi $E_k$ jest największa.
- Energia potencjalna sprężystości: $E_p = \frac{1}{2} k x^2$; energia drgań rośnie z kwadratem amplitudy.
- Opory ruchu zamieniają energię drgań w energię wewnętrzną – drgania są **tłumione**. Okresowa siła może je podtrzymać (**drgania wymuszone**).
- **Rezonans mechaniczny**: gdy częstotliwość wymuszania jest równa częstotliwości drgań własnych, amplituda silnie rośnie. Bywa pożyteczny (huśtawka, instrumenty) i groźny (mosty, budynki, maszyny).
- Rezonans można pokazać na wahadłach Bartona: najmocniej rozkołysze się wahadło o długości wahadła wymuszającego.
