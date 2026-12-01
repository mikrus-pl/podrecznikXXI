---
title: "Równoważność masy i energii, elektrownie jądrowe i synteza w gwiazdach"
requirements: ["XI.6", "XI.9", "XI.10", "XI.11"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz sens fizyczny równoważności masy i energii E = mc² oraz pojęcie deficytu masy w reakcjach jądrowych,'
  - 'opiszesz przebieg reakcji łańcuchowej rozszczepienia uranu-235, rolę moderatora i prętów regulacyjnych oraz zasadę działania elektrowni jądrowej,'
  - 'odróżnisz fakty naukowe od mitów dotyczących bezpieczeństwa energetyki jądrowej i gospodarki odpadami promieniotwórczymi,'
  - 'wyjaśnisz mechanizm syntezy termojądrowej w gwiazdach oraz główne wyzwania inżynierskie jej opanowania na Ziemi.'
keywords: [równoważność masy i energii, deficyt masy, rozszczepienie jądra, reakcja łańcuchowa, moderator, pręty regulacyjne, elektrownia jądrowa, synteza termojądrowa, plazma, tokamak]
---

## Pastylka wielkości opuszka palca kontra tona węgla

Jedna niewielka, ceramiczna pastylka paliwa uranowego ważąca zaledwie około **$10\ \text{g}$** (wielkości opuszka palca) pozwala wyprodukować w elektrowni jądrowej mniej więcej tyle samo energii elektrycznej, co spalenie **całej tony węgla kamiennego**!

Jak to fizycznie możliwe, że dziesięć gramów jednej substancji bije na głowę milion gramów drugiej? W spalaniu węgla biorą udział wyłącznie zewnętrzne elektrony atomów (reakcja chemiczna). W reaktorze jądrowym sięgamy głębiej – do samego jądra atomowego, gdzie siły wiążące nukleony są miliony razy potężniejsze, a o skali uwalnianej energii decyduje najsłynniejszy wzór fizyki: $E = mc^2$.

## Co naprawdę oznacza E = mc² i skąd bierze się deficyt masy?

W 1905 roku Albert Einstein wykazał, że masa i energia nie są dwoma zupełnie odrębnymi bytami. Masa każdego ciała jest niezwykle skoncentrowaną formą energii – nazywamy to **równoważnością masy i energii spoczynkowej**:

$$
E = m \cdot c^2
$$

gdzie $c \approx 3 \cdot 10^8\ \text{m/s}$ to prędkość światła w próżni. Ponieważ podnosimy tę prędkość do kwadratu, przelicznik między kilogramami a dżulami jest astronomicznie wielki:

$$
c^2 \approx 9 \cdot 10^{16}\ \frac{\text{m}^2}{\text{s}^2}
$$

Zobacz to na reakcji, do której wrócimy pod koniec lekcji: połączeniu dwóch lekkich jąder wodoru.

```scene
model: fizyka/synteza-jadrowa
title: Te same nukleony, a masa mniejsza
caption: 'Masy jąder podano w jednostkach masy atomowej u. Przechył wagi jest mocno przesadzony – prawdziwa różnica mas to mniej niż pół procenta.'
height: 440
params: { widok: bilans, ubytek: 1 }
controls:
  - { id: ubytek, label: Ubytek masy Δm, type: slider, min: 0.1, max: 1, step: 0.1, value: 1, unit: g }
steps:
  - title: Dwa lekkie jądra na wadze
    text: 'Na lewej szalce leżą dwa jądra wodoru: **deuter** (proton i neutron) oraz **tryt** (proton i dwa neutrony). Razem to $2$ protony i $3$ neutrony.'
    focus: substraty
    state: { ubytek: 1 }
  - title: Te same nukleony po reakcji
    text: 'Po połączeniu powstają jądro helu-4 i wolny neutron. Policz kulki na prawej szalce: znów $2$ protony i $3$ neutrony. Żaden nukleon nie zniknął.'
    focus: wynik
    state: { ubytek: 1 }
  - title: A jednak lżej
    text: 'Masy podano w jednostkach $\text{u}$, znanych Ci z chemii. Lewa strona waży $5{,}0301\ \text{u}$, prawa $5{,}0113\ \text{u}$. Waga przechyla się w lewo.'
    state: { ubytek: 1 }
  - title: Deficyt masy
    text: 'Różnica $\Delta m = 0{,}0188\ \text{u}$ to **deficyt masy** – około $0{,}37\%$ masy paliwa. Ta masa nie przepadła: stała się energią ruchu helu i neutronu.'
    focus: ubytek
    state: { ubytek: 1 }
  - title: Przelicznik c²
    text: 'Gdy takich reakcji zajdzie tyle, że ubędzie $1\ \text{g}$ masy, wydzieli się $\Delta E = 0{,}001\ \text{kg} \cdot (3 \cdot 10^8\ \text{m/s})^2 = 9 \cdot 10^{13}\ \text{J}$.'
    focus: energia
    state: { ubytek: 1 }
  - title: Twoja kolej
    text: 'Ustaw suwakiem $\Delta m = 0{,}5\ \text{g}$. Zanim spojrzysz na wynik, przewidź: ile razy mniej energii się wydzieli? Dla ilu mieszkań jej wystarczy?'
    state: { ubytek: 1 }
parts:
  - id: substraty
    name: Deuter i tryt
    text: 'Dwa izotopy wodoru przed reakcją: ${}^2_1\text{H}$ o masie $2{,}0141\ \text{u}$ i ${}^3_1\text{H}$ o masie $3{,}0160\ \text{u}$.'
  - id: wynik
    name: Hel-4 i neutron
    text: 'Produkty reakcji: ${}^4_2\text{He}$ o masie $4{,}0026\ \text{u}$ i neutron o masie $1{,}0087\ \text{u}$. Nukleony są te same, tylko inaczej połączone.'
  - id: waga
    name: Waga
    text: 'Porównuje łączną masę przed reakcją i po niej. Przechył narysowano z dużą przesadą.'
  - id: ubytek
    name: Deficyt masy
    text: 'Różnica mas $\Delta m$ między substratami a produktami. W reakcji deuteru z trytem to ok. $0{,}37\%$, a w Słońcu, gdzie z wodoru powstaje hel, ok. $0{,}7\%$.'
  - id: energia
    name: Energia z ubytku masy
    text: 'Wzór $\Delta E = \Delta m \cdot c^2$ z przeliczeniem na kilowatogodziny. Przyjęto, że mieszkanie zużywa $2500\ \text{kWh}$ rocznie.'
```

Co to oznacza w reakcjach jądrowych? Jeśli po rozszczepieniu ciężkiego jądra albo po połączeniu dwóch lekkich jąder zmierzymy z ogromną precyzją łączną masę wszystkich produktów, okaże się, że jest ona **nieznacznie mniejsza** od łącznej masy składników sprzed reakcji! Tę różnicę nazywamy **deficytem (ubytkiem) masy $\Delta m$**. Brakująca masa nie ginie bez śladu – zamienia się w energię kinetyczną produktów oraz energię promieniowania:

$$
\Delta E = \Delta m \cdot c^2
$$

```callout
kind: definicja
title: Deficyt masy i skala energii jądrowej
text: 'Jeżeli w przemianie jądrowej łączna masa produktów jest mniejsza od łącznej masy substratów o ubytek $\Delta m$, to wydziela się energia równa $\Delta E = \Delta m \cdot c^2$. Choć w reakcjach jądrowych w energię zamienia się zaledwie ułamek procenta masy paliwa (ok. $0{,}1\%$ przy rozszczepieniu i ok. $0{,}7\%$ przy syntezie wodoru w hel), potężny czynnik $c^2$ sprawia, że na jednostkę masy uwalniają się **miliony razy większe porcje energii** niż podczas spalania paliw kopalnych.'
```

```derivation
title: 'Przykład – ile energii kryje się w jednym gramie masy?'
intro: 'Dane: ubytek masy w reakcji jądrowej $\Delta m = 1\ \text{g}$, prędkość światła $c \approx 3 \cdot 10^8\ \text{m/s}$, $1\ \text{kWh} = 3{,}6 \cdot 10^6\ \text{J}$. Szukane: wyzwolona energia $\Delta E$ w dżulach i w kilowatogodzinach.'
idea: 'Wzór Einsteina $\Delta E = \Delta m \cdot c^2$ mówi, że masa jest formą energii: gdy w reakcji masy ubywa, wyzwala się energia równa temu ubytkowi razy kwadrat prędkości światła. Ten mnożnik jest gigantyczny, więc nawet gram masy to ogrom energii.'
parts:
  - label: 'a) energia w dżulach'
    task: '\Delta E = \Delta m \cdot c^2'
    steps:
      - eq: '\Delta m = 1\ \text{g} = 0{,}001\ \text{kg} = 10^{-3}\ \text{kg}'
        op: 'Podstawiamy masę i prędkość światła'
        why: 'Gram to tysięczna część kilograma. Dżul to $\text{kg} \cdot \frac{\text{m}^2}{\text{s}^2}$, więc żeby wynik wyszedł w dżulach, masa musi być w kilogramach, a prędkość w metrach na sekundę.'
      - eq: '\Delta E = 10^{-3}\ \text{kg} \cdot \left(3 \cdot 10^8\ \frac{\text{m}}{\text{s}}\right)^2'
        op: 'Podnosimy do kwadratu cały nawias'
        why: 'Kwadrat to mnożenie przez siebie: $(3 \cdot 10^8)^2 = 3 \cdot 10^8 \cdot 3 \cdot 10^8 = 9 \cdot 10^{16}$ – wykładnik się podwaja. Do kwadratu idą też jednostki: $\frac{\text{m}^2}{\text{s}^2}$.'
      - eq: '\Delta E = 10^{-3} \cdot 9 \cdot 10^{16}\ \text{J}'
        op: 'Mnożymy potęgi dziesiątki – wykładniki dodajemy'
        why: '$10^{16}$ to mnożenie przez $10$ szesnaście razy, a $10^{-3}$ – dzielenie przez $10$ trzy razy. Razem zostaje $13$ mnożeń: $-3 + 16 = 13$.'
    final: '\Delta E = 9 \cdot 10^{13}\ \text{J}'
  - label: 'b) energia w kilowatogodzinach'
    task: '1\ \text{kWh} = 3{,}6 \cdot 10^6\ \text{J}'
    steps:
      - eq: '\Delta E = \frac{9 \cdot 10^{13}\ \text{J}}{3{,}6 \cdot 10^6\ \text{J/kWh}}'
        op: 'Dzielimy osobno liczby i osobno potęgi'
        why: 'Jedna kilowatogodzina to $1000\ \text{W} \cdot 3600\ \text{s} = 3{,}6 \cdot 10^6\ \text{J}$. Pytamy, ile takich porcji mieści się w naszej energii; dżule się skracają, zostają kilowatogodziny. Wynik w kilowatogodzinach łatwo porównać ze zużyciem prądu w mieszkaniu.'
      - eq: '\Delta E = \frac{9}{3{,}6} \cdot 10^{13 - 6}\ \text{kWh} = 2{,}5 \cdot 10^7\ \text{kWh}'
        op: 'Zapisujemy bez potęgi'
        why: '$9 : 3{,}6 = 90 : 36 = 2{,}5$. Przy dzieleniu potęg dziesiątki wykładniki odejmujemy: $13 - 6 = 7$. A $2{,}5 \cdot 10^7$ to $2{,}5$ z przecinkiem przesuniętym o $7$ miejsc w prawo.'
    final: '\Delta E = 2{,}5 \cdot 10^7\ \text{kWh} = 25\,000\,000\ \text{kWh}'
result: 'Zamiana zaledwie jednego grama masy w energię wyzwala **$9 \cdot 10^{13}\ \text{J}$**, czyli **$25\,000\,000\ \text{kWh}$** – tyle wystarczyłoby na zasilenie prądem około **dziesięciu tysięcy mieszkań przez cały rok**!'
```

## Rozszczepienie jąder i jak naprawdę działa elektrownia jądrowa

```scene
model: fizyka/reaktor-jadrowy
title: Od jednego rozszczepienia do reakcji łańcuchowej
caption: 'Model jest umowny: pokazuje cztery rozszczepienia i dziesięć neutronów. W prawdziwym rdzeniu jąder jest niewyobrażalnie wiele, a reaktor odchodzi od stanu „dokładnie jeden następny” o ułamki procenta.'
height: 440
params: { widok: rdzen, prety: 50, moderator: true }
controls:
  - id: widok
    label: Widok
    type: choice
    value: rozszczepienie
    options:
      - { value: rozszczepienie, label: jedno jądro }
      - { value: rdzen, label: rdzeń reaktora }
  - { id: prety, label: Zanurzenie prętów, type: slider, min: 0, max: 100, step: 25, value: 50, unit: '%' }
  - { id: moderator, label: Woda w rdzeniu, type: toggle, value: true }
steps:
  - title: Neutron leci w stronę jądra
    text: 'To jądro uranu-235: $92$ protony i $143$ neutrony. Z lewej nadlatuje powolny neutron. Kliknij **wyślij neutron** albo przejdź dalej.'
    state: { widok: rozszczepienie, etap: przed, produkty: 3n }
  - title: Jądro pęka
    text: 'Jądro pochłania neutron i na chwilę staje się uranem-236. Wydłuża się i pęka na dwa lżejsze jądra – tu bar i krypton – oraz $3$ nowe neutrony. Sprawdź sumy pod równaniem.'
    state: { widok: rozszczepienie, etap: po, produkty: 3n }
  - title: Nie zawsze tak samo
    text: 'Inne jądro uranu może pęknąć inaczej, na przykład na bar-144, krypton-90 i $2$ neutrony. Liczba nukleonów i ładunek zawsze się zgadzają.'
    state: { widok: rozszczepienie, etap: po, produkty: 2n }
  - title: Cztery rozszczepienia w rdzeniu
    text: 'W prętach paliwowych pękły $4$ jądra (rozdzielone, w obwódkach) i wyrzuciły razem $10$ neutronów. Śledź ich tory. Zygzak to zderzenia z cząsteczkami wody, które spowalniają neutron.'
    state: { widok: rdzen, prety: 50, moderator: true }
  - title: Reakcja stała
    text: 'Dwa neutrony pochłonęły **pręty regulacyjne**, cztery przepadły, a cztery rozszczepiły kolejne jądra. Z $4$ rozszczepień są $4$ następne, więc moc reaktora się nie zmienia.'
    state: { widok: rdzen, prety: 50, moderator: true }
  - title: Pręty głębiej
    text: 'Wsuwamy pręty do końca. Przecinają tory kolejnych neutronów i z $4$ rozszczepień zostają $2$ następne, potem $1$. Reakcja **wygasa** – tak wyłącza się reaktor.'
    state: { widok: rdzen, prety: 100, moderator: true }
  - title: Pręty wyżej
    text: 'Wyciągnięte pręty nie pochłaniają nic: $4$ rozszczepienia dają $6$ następnych i każde pokolenie jest liczniejsze. Reakcja **narasta**.'
    state: { widok: rdzen, prety: 0, moderator: true }
  - title: Gdy woda zamienia się w parę
    text: 'Bez ciekłej wody neutrony nie mają o co się zderzać i zostają szybkie. Takich jądra uranu-235 prawie nie wychwytują, więc reakcja sama słabnie.'
    state: { widok: rdzen, prety: 50, moderator: false }
parts:
  - id: paliwo
    name: Jądra uranu-235
    text: 'W widoku jednego jądra widać wszystkie nukleony. W rdzeniu każde małe grono kulek to jedno jądro w pręcie paliwowym; rozdzielone grona w obwódce to jądra, które właśnie pękły.'
  - id: neutrony
    name: Neutrony
    text: 'Każde rozszczepienie uwalnia $2$ albo $3$ neutrony. Obwódka wokół jądra na końcu toru oznacza, że ten neutron wywoła następne rozszczepienie.'
  - id: prety
    name: Pręty regulacyjne
    text: 'Zawierają bor albo kadm, które silnie pochłaniają neutrony. Im głębiej są wsunięte, tym więcej torów przecinają.'
  - id: moderator
    name: Woda – moderator i chłodziwo
    text: 'Neutrony z rozszczepienia są bardzo szybkie. W zderzeniach z cząsteczkami wody zwalniają, a powolne neutrony jądra uranu-235 wychwytują najłatwiej. Ta sama woda odbiera ciepło z prętów.'
  - id: straty
    name: Neutrony stracone
    text: 'Część neutronów ucieka z rdzenia, a część pochłaniają woda i materiały konstrukcyjne (krzyżyk). W modelu to zawsze $4$ z $10$.'
  - id: bilans
    name: Bilans
    text: 'W widoku jednego jądra: równanie reakcji z sumami indeksów. W rdzeniu: ile z $10$ neutronów pochłonęły pręty, ile przepadło i ile wywoła kolejne rozszczepienia.'
  - id: pokolenia
    name: Kolejne pokolenia
    text: 'Liczba rozszczepień w następnych pokoleniach neutronów, gdy w pierwszym było ich $100$. Słupki równe – reakcja stała, coraz niższe – wygasa, coraz wyższe – narasta.'
```

Współczesne elektrownie jądrowe wykorzystują zjawisko **rozszczepienia ciężkich jąder** – przede wszystkim izotopu uranu-235 (${}^{235}_{\ 92}\text{U}$). Kiedy powolny neutron trafia w jądro uranu-235, zostaje przez nie pochłonięty. Powstaje skrajnie niestabilne jądro uranu-236, które niemal natychmiast pęka na dwa lżejsze jądra (np. bar i krypton) oraz **dwa lub trzy nowe neutrony**, uwalniając dużą porcję energii.

Jeśli te nowe neutrony trafią w kolejne jądra uranu-235, uruchamia się **reakcja łańcuchowa**. W reaktorze energetycznym reakcja musi przebiegać w sposób spokojny i idealnie kontrolowany – chcemy, aby średnio dokładnie **jeden neutron** z każdego rozszczepienia wywoływał następne. Utrzymują to w ryzach dwa kluczowe elementy:

- **Moderator** (najczęściej zwykła woda pod ciśnieniem albo grafit) – zderzając się z prędkimi neutronami powstałymi w rozszczepieniu, spowalnia je do prędkości „termicznych”, ponieważ jądra uranu-235 najłatwiej pochłaniają właśnie **powolne neutrony**. W nowoczesnych reaktorach wodnych woda jest zarazem chłodziwem i moderatorem: jeśli rdzeń zbytnio się nagrzeje i woda zacznie wrzeć, para wodna gorzej spowalnia neutrony, więc reakcja **samoczynnie słabnie**! To wbudowane, fizyczne zabezpieczenie.
- **Pręty regulacyjne (sterujące)** (wykonane z materiałów silnie pochłaniających neutrony, np. boru lub kadmu) – działają jak hamulec reaktora. Wsuwanie prętów między paliwo wyłapuje nadmiar neutronów i zmniejsza moc (lub całkowicie zatrzymuje reaktor); wysuwanie pozwala utrzymać zadaną moc.

A jak energia z rozszczepienia staje się prądem w naszym gniazdku? W gruncie rzeczy elektrownia jądrowa to niezwykle zaawansowany, bezemisyjny „czajnik” produkujący parę dla turbiny – z trzema całkowicie rozdzielonymi obiegami wody:

```scene
model: fizyka/reaktor-jadrowy
title: Trzy obiegi wody w elektrowni jądrowej
caption: 'Schemat bloku z reaktorem wodnym ciśnieniowym – bez zachowania skali. Każdy obieg ma swój kolor; liczby dotyczą typowego dużego bloku.'
height: 440
params: { widok: elektrownia, moc: 100 }
controls:
  - { id: moc, label: Moc reaktora, type: slider, min: 0, max: 100, step: 10, value: 100, unit: '%' }
  - { id: odtwarzaj, label: Odtwarzaj przepływ, type: toggle, value: false }
steps:
  - title: Cały blok na jednym rysunku
    text: 'Po lewej reaktor w grubej obudowie, u góry turbina z generatorem, po prawej chłodnia kominowa. Woda krąży w trzech osobnych obiegach.'
    state: { moc: 100 }
  - title: Obieg pierwszy
    text: 'Pompa tłoczy wodę przez rdzeń. Woda nagrzewa się do około $300\ ^\circ\text{C}$, ale nie wrze, bo jest pod wysokim ciśnieniem. Ten obieg nie opuszcza obudowy bezpieczeństwa.'
    focus: obieg-1
    state: { moc: 100 }
  - title: Wytwornica pary
    text: 'Gorąca woda płynie rurkami przez wytwornicę i oddaje ciepło wodzie drugiego obiegu, która zamienia się w parę. Ścianki rurek rozdzielają obie wody – nic się nie miesza.'
    focus: wytwornica
    state: { moc: 100 }
  - title: Obieg drugi
    text: 'Para pędzi do turbiny i ją obraca. Potem trafia do skraplacza, znów staje się wodą, a pompa tłoczy ją z powrotem do wytwornicy.'
    focus: obieg-2
    state: { moc: 100 }
  - title: Turbina i generator
    text: 'Turbina obraca wał generatora, który wytwarza prąd. Z około $3400\ \text{MW}$ ciepła z rdzenia powstaje około $1100\ \text{MW}$ mocy elektrycznej.'
    focus: generator
    state: { moc: 100 }
  - title: Obieg trzeci
    text: 'Parę w skraplaczu chłodzi woda trzeciego obiegu. Ogrzana, oddaje ciepło powietrzu w chłodni kominowej. Obłok nad chłodnią to czysta para wodna.'
    focus: obieg-3
    state: { moc: 100 }
  - title: Twoja kolej
    text: 'Zmniejsz moc reaktora suwakiem. Co dzieje się z prętami regulacyjnymi, z obłokiem nad chłodnią i z mocą generatora? Włącz **Odtwarzaj przepływ** i prześledź każdy obieg.'
    state: { moc: 100 }
parts:
  - id: reaktor
    name: Reaktor
    text: 'Stalowy zbiornik z rdzeniem: pręty paliwowe i wsuwane od góry pręty regulacyjne. Tu energia rozszczepień staje się ciepłem.'
  - id: obudowa
    name: Obudowa bezpieczeństwa
    text: 'Gruba, szczelna powłoka z żelbetu. Zamyka reaktor, wytwornicę pary i cały pierwszy obieg.'
  - id: obieg-1
    name: Obieg pierwszy
    text: 'Woda pod wysokim ciśnieniem krąży między rdzeniem a wytwornicą pary. Ma około $300\ ^\circ\text{C}$ i nie wrze. Tylko ta woda styka się z paliwem.'
  - id: wytwornica
    name: Wytwornica pary
    text: 'Wymiennik ciepła. Woda pierwszego obiegu płynie w rurkach, woda drugiego obiegu omywa je z zewnątrz i wrze.'
  - id: obieg-2
    name: Obieg drugi
    text: 'Para z wytwornicy napędza turbinę, skrapla się w skraplaczu i wraca jako woda.'
  - id: turbina
    name: Turbina
    text: 'Para uderza w łopatki i obraca wał – tak samo jak w elektrowni węglowej czy gazowej.'
  - id: generator
    name: Generator
    text: 'Zamienia energię obracającego się wału na energię elektryczną. W prąd przechodzi mniej więcej jedna trzecia ciepła z rdzenia.'
  - id: skraplacz
    name: Skraplacz
    text: 'Para z turbiny oddaje tu ciepło zimnym rurkom trzeciego obiegu i zamienia się w wodę.'
  - id: obieg-3
    name: Obieg trzeci
    text: 'Woda chłodząca krąży między skraplaczem a chłodnią kominową (albo płynie z rzeki lub morza). Nie styka się ani z parą turbiny, ani z wodą z rdzenia.'
  - id: chlodnia
    name: Chłodnia kominowa
    text: 'Ogrzana woda ochładza się tu w strumieniu powietrza. Z komina unosi się wyłącznie para wodna.'
```

```steps
title: Od rozszczepienia uranu do prądu w gniazdku
steps:
  - icon: ⚛️
    title: 'Obieg pierwszy (zamknięty): Rdzeń reaktora'
    text: 'Kontrolowane rozszczepienie uranu rozgrzewa pręty paliwowe, a te ogrzewają wodę pod wysokim ciśnieniem (ok. $300^\circ\text{C}$ – dzięki wysokiemu ciśnieniu woda nie wrze). Ten obieg jest szczelnie zamknięty wewnątrz grubej żelbetowej obudowy bezpieczeństwa.'
  - icon: ♨️
    title: 'Wytwornica pary: Przekazanie ciepła bez mieszania'
    text: 'Gorąca woda z pierwszego obiegu przepływa przez rurki wymiennika ciepła i podgrzewa osobną wodę w **drugim obiegu**, zamieniając ją w parę pod wysokim ciśnieniem. Woda z obu obiegów nigdy się ze sobą nie miesza.'
  - icon: ⚡
    title: 'Obieg drugi: Turbina i generator'
    text: 'Strumień pary wodnej napędza łopatki wielkiej turbiny połączonej wałem z generatorem prądu – dokładnie tak samo jak w klasycznej elektrowni parowej.'
  - icon: ☁️
    title: 'Obieg trzeci: Skraplacz i chłodnia kominowa'
    text: 'Po przejściu przez turbinę para musi się skroplić z powrotem w wodę, by zamknąć cykl. Ciepło odbiera trzeci obieg chłodzący (woda z rzeki, morza lub z chłodni kominowej). Białe obłoki nad chłodnią kominową to wyłącznie **czysta para wodna**, a nie dym ani substancje promieniotwórcze!'
done: Zasada działania jest jasna!
```

## Fakty i mity o bezpieczeństwie energetyki jądrowej

Wokół energetyki jądrowej narosło wiele emocji, dlatego najlepiej oddzielić mity od potwierdzonych faktów naukowych i inżynierskich:

- **Czy reaktor jądrowy może wybuchnąć jak bomba atomowa?** **Nie – jest to fizycznie niemożliwe.** Ładunek jądrowy wymaga paliwa wzbogaconego powyżej $90\%$ uranu-235 oraz błyskawicznego sprasowania w masę nadkrytyczną. Paliwo w elektrowni zawiera zaledwie **$3\text{–}5\%$** uranu-235 (reszta to nierozszczepialny powolnymi neutronami uran-238). Historyczne katastrofy – w Czarnobylu (1986, przestarzały radziecki reaktor RBMK pozbawiony obudowy bezpieczeństwa i o wadliwej konstrukcji z dodatnim sprzężeniem) oraz w Fukushimie (2011, zalanie generatorów awaryjnych przez ogromne tsunami po trzęsieniu ziemi) – nie były wybuchami jądrowymi, lecz wypadkami przegrzania rdzenia oraz eksplozji pary i wodoru. Współczesne reaktory generacji III/III+ posiadają wielokrotne, niezależne i pasywne (działające dzięki samej grawitacji i konwekcji, bez prądu!) systemy chłodzenia oraz pancerne obudowy zdolne wytrzymać nawet uderzenie samolotu.
- **Jak wypada atom w statystykach bezpieczeństwa i klimatu?** W przeliczeniu na każdą wyprodukowaną jednostkę energii (nawet po wliczeniu ofiar Czarnobyla i Fukushimy!) energetyka jądrowa należy – obok wiatru i fotowoltaiki – do **najbezpieczniejszych i najczystszych źródeł energii**. Dla porównania spalanie węgla i innych paliw kopalnych każdego roku przyczynia się na świecie do milionów przedwczesnych zgonów w wyniku smogu i chorób układu oddechowego oraz napędza zmianę klimatu.
- **Co z odpadami promieniotwórczymi?** To realne wyzwanie inżynierskie, ale o dobrze poznanych rozwiązaniach. Po pierwsze, objętość odpadów jest zaskakująco mała: całe zużyte paliwo potrzebne do zasilania jednej osoby przez całe życie zmieściłoby się w jednej małej puszce po napoju! Po drugie, wypalone paliwo chłodzi się najpierw w basenach, potem przechowuje w pancernych, suchych pojemnikach betonowo-stalowych, można je też poddawać recyklingowi (odzyskując większość uranu i plutonu). Ostatecznym rozwiązaniem są głębokie składowiska geologiczne w stabilnych skałach kilkaset metrów pod ziemią – pierwszy taki obiekt na świecie (**Onkalo** w Finlandii) został już zbudowany.

```callout
kind: uwaga
title: Białe kłęby nad chłodnią kominową to nie spaliny
text: 'Na zdjęciach w mediach często ilustruje się zanieczyszczenie powietrza widokiem wielkich chłodni kominowych elektrowni jądrowych lub węglowych. Z samej chłodni kominowej unosi się jednak wyłącznie **skraplająca się para wodna** z trzeciego obiegu chłodzenia – taka sama chmura kropelek jak nad czajnikiem w zimny dzień.'
```

## Synteza termojądrowa – silnik Słońca i największe wyzwanie inżynierii

Dotychczas dzieliliśmy ciężkie jądra. Okazuje się jednak, że ogromną energię można uzyskać także z procesu dokładnie odwrotnego: **łączenia (syntezy) bardzo lekkich jąder** w nieco cięższe jądro! Ten proces to **synteza termojądrowa (fuzja)** – prawdziwy silnik Słońca i niemal wszystkich gwiazd we Wszechświecie.

W gorącym wnętrzu Słońca jądra wodoru łączą się w wieloetapowym cyklu w jądra helu (${}^4_2\text{He}$). Co sekundę Słońce przetwarza około $600$ milionów ton wodoru, przy czym około **$4$ miliony ton masy** zamienia się w czystą energię promieniowania, która ogrzewa naszą planetę i podtrzymuje na niej życie.

W badaniach nad przyszłymi elektrowniami termojądrowymi na Ziemi najczęściej łączy się dwa izotopy wodoru – **deuter** (${}^2_1\text{H}$) i **tryt** (${}^3_1\text{H}$):

$$
{}^2_1\text{H} + {}^3_1\text{H} \longrightarrow {}^4_2\text{He} + {}^1_0\text{n} + \text{energia}
$$

```scene
model: fizyka/synteza-jadrowa
title: Zderzenie deuteru z trytem
caption: 'Model uproszczony: tryt stoi w miejscu, skala energii jest umowna, a próg 100 mln °C – ostry. W prawdziwej plazmie łączą się tylko najszybsze jądra i pomagają im w tym zjawiska kwantowe.'
height: 440
params: { widok: zderzenie, temperatura: 20 }
controls:
  - { id: temperatura, label: Temperatura plazmy, type: slider, min: 1, max: 150, step: 1, value: 20, unit: mln °C }
steps:
  - title: Dwa dodatnie jądra
    text: '**Deuter** (proton i neutron) leci w stronę **trytu** (proton i dwa neutrony). Oba jądra są dodatnie, więc się odpychają – różowe strzałki rosną, gdy jądra się zbliżają.'
    state: { temperatura: 20 }
  - title: Górka odpychania
    text: 'Różowa krzywa to energia odpychania: im bliżej, tym stromiej rośnie. Limonkowa kreska to energia ruchu jąder. Tam, gdzie kreska dotyka górki, jądra zawracają.'
    state: { temperatura: 20 }
  - title: Temperatura wnętrza Słońca
    text: 'Przy $15\ \text{mln }^\circ\text{C}$ jądra zawracają daleko od siebie. Słońcu pomaga ogromne ciśnienie: jądra są tam ściśnięte i zderzają się niezwykle często, choć łączy się znikoma ich część.'
    state: { temperatura: 15 }
  - title: Goręcej, czyli bliżej
    text: 'Wyższa temperatura to szybsze jądra. Przy $50\ \text{mln }^\circ\text{C}$ dochodzą na dwa zasięgi sił jądrowych – ale tu górka jest najbardziej stroma.'
    state: { temperatura: 50 }
  - title: Dołek za szczytem
    text: 'Tam, gdzie jądra prawie się stykają, zaczynają działać przyciągające **siły jądrowe**. Na wykresie to głęboki dołek. Narysowano go spłaszczony – naprawdę jest kilkadziesiąt razy głębszy, niż górka jest wysoka.'
    focus: dolek
    state: { temperatura: 50 }
  - title: Synteza
    text: 'Powyżej około $100\ \text{mln }^\circ\text{C}$ jądra pokonują górkę i wpadają do dołka. Powstają hel-4 i neutron, a uwolniona energia staje się energią ich ruchu. Neutron odlatuje cztery razy szybciej niż hel.'
    state: { temperatura: 120 }
  - title: Twoja kolej
    text: 'Przesuwaj suwak i klikaj **zderz**. Od jakiej temperatury jądra w tym modelu się łączą? Ile razy jest ona wyższa od temperatury wnętrza Słońca?'
    state: { temperatura: 60 }
parts:
  - id: deuter
    name: Deuter
    text: 'Jądro wodoru ${}^2_1\text{H}$: proton i neutron. Ładunek $+e$.'
  - id: tryt
    name: Tryt
    text: 'Jądro wodoru ${}^3_1\text{H}$: proton i dwa neutrony. Ładunek $+e$. W modelu stoi w miejscu, bo liczy się tylko to, jak szybko jądra zbliżają się do siebie.'
  - id: gorka
    name: Energia odpychania
    text: 'Dwa dodatnie ładunki odpychają się tym silniej, im są bliżej. Żeby się zbliżyć, jądra muszą „wtoczyć się” na tę górkę kosztem energii ruchu.'
  - id: energia-ruchu
    name: Energia ruchu jąder
    text: 'Rośnie razem z temperaturą plazmy. Kulka pokazuje, jak wysoko na górkę jądra zdołały się wspiąć.'
  - id: dolek
    name: Dołek sił jądrowych
    text: 'Siły jądrowe przyciągają bardzo mocno, ale tylko z bliska. Gdy jądra wpadną do dołka, zostają razem i oddają energię.'
  - id: produkty
    name: Hel-4 i neutron
    text: 'Po syntezie: ${}^4_2\text{He}$ i szybki neutron. Neutron unosi około czterech piątych uwolnionej energii.'
```

Dlaczego mimo dziesięcioleci badań wciąż nie mamy na Ziemi komercyjnych elektrowni termojądrowych? Przeszkody fizyczne i inżynierskie są niezwykłe:

1. **Odpychanie elektrostatyczne jąder:** oba jądra wodoru mają ładunek dodatni, więc odpychają się z ogromną siłą. Aby zbliżyły się na odległość, na której zadziała przyciągająca siła jądrowa, muszą zderzać się z zawrotną prędkością.
2. **Ekstremalna temperatura plazmy:** na Słońcu wystarczy ok. $15$ milionów stopni Celsjusza, bo pomaga potężne ciśnienie grawitacyjne gwiazdy. Na Ziemi musimy rozgrzać gaz do **100–150 milionów stopni Celsjusza** – dziesięć razy goręcej niż w centrum Słońca! W takich warunkach materia staje się **plazmą** (zjonizowaną zupą jąder i elektronów).
3. **Utrzymanie plazmy bez dotykania ścian:** żaden znany materiał nie wytrzyma stu milionów stopni. Dlatego gorącą plazmę zawiesza się w próżni za pomocą potężnych pól magnetycznych wytwarzanych przez nadprzewodzące magnesy – m.in. w urządzeniach w kształcie obwarzanka nazywanych **tokamakami** (jak budowany we Francji wielki międzynarodowy reaktor badawczy **ITER**) albo ściska ułamkowo krótkimi, potężnymi impulsami laserów.
4. **Dodatni bilans energii netto:** najtrudniejszym krokiem jest sprawienie, by cała elektrownia stabilnie i nieprzerwanie dostarczała do sieci znacznie więcej energii elektrycznej, niż sama zużywa na podgrzanie plazmy i zasilenie magnesów.

```callout
kind: ciekawostka
title: Dlaczego ludzkość tak wytrwale walczy o fuzję?
text: 'Gdy uda się opanować komercyjną syntezę termojądrową, otrzymamy źródło energii o wyjątkowych zaletach: paliwo (deuter pozyskiwany ze zwykłej wody morskiej oraz lit do produkcji trytu) wystarczyłoby na tysiące lat, reakcja nie emituje $\text{CO}_2$, nie produkuje długowiecznych odpadów promieniotwórczych jak w rozszczepieniu uranu, a w razie jakiejkolwiek usterki plazma natychmiast stygnie i reakcja samoczynnie gaśnie w ułamku sekundy.'
```

| Cecha procesu | Rozszczepienie jąder | Synteza termojądrowa |
| --- | --- | --- |
| Na czym polega? | Podział ciężkiego jądra (np. ${}^{235}_{\ 92}\text{U}$) na dwa lżejsze pod wpływem neutronu | Połączenie dwóch lekkich jąder (np. deuteru i trytu) w jądro helu |
| Źródło energii | Deficyt masy ($\Delta E = \Delta m \cdot c^2$) | Deficyt masy ($\Delta E = \Delta m \cdot c^2$), jeszcze większy na gram paliwa |
| Gdzie zachodzi? | Działające elektrownie jądrowe na świecie | Wnętrze Słońca i gwiazd; na Ziemi w reaktorach badawczych (np. tokamaki, ITER) |
| Główne wyzwanie | Bezpieczne zarządzanie zużytym paliwem, wysokie koszty inwestycji | Utrzymanie plazmy o temp. $>100\ \text{mln }^\circ\text{C}$ i uzyskanie dodatniego bilansu energii netto |

## Poćwicz obliczenia i zrozumienie mechanizmów

```match
title: Połącz pojęcie fizyki jądrowej z jego właściwą funkcją
pairs:
  - { left: 'Moderator', right: 'Spowalnia szybkie neutrony, by mogły łatwiej rozszczepiać uran-235' }
  - { left: 'Pręty regulacyjne', right: 'Pochłaniają nadmiar neutronów, regulując moc lub wygaszając reaktor' }
  - { left: 'Deficyt masy', right: 'Różnica mas substratów i produktów zamieniona w energię według E = mc²' }
  - { left: 'Chłodnia kominowa', right: 'Skrapla parę w trzecim obiegu elektrowni, wypuszczając czystą parę wodną' }
  - { left: 'Tokamak', right: 'Urządzenie utrzymujące gorącą plazmę w silnym polu magnetycznym do badań nad fuzją' }
```

```reveal
title: 'Zadanie 1: Ile prądu kryje się w dwóch miligramach masy?'
prompt: 'W pewnym procesie jądrowym łączny ubytek (deficyt) masy wyniósł zaledwie $\Delta m = 2\ \text{mg}$ ($2 \cdot 10^{-6}\ \text{kg}$). Oblicz wydzieloną energię $\Delta E$ w dżulach oraz przelicz ją na kilowatogodziny. Przyjmij $c = 3 \cdot 10^8\ \text{m/s}$ oraz $1\ \text{kWh} = 3{,}6 \cdot 10^6\ \text{J}$.'
hint: 'Podstaw dane do wzoru $\Delta E = \Delta m \cdot c^2$, a otrzymany wynik w dżulach podziel przez $3{,}6 \cdot 10^6\ \text{J/kWh}$.'
intro: 'Dane: $\Delta m = 2\ \text{mg} = 2 \cdot 10^{-6}\ \text{kg}$, $c = 3 \cdot 10^8\ \text{m/s}$, $1\ \text{kWh} = 3{,}6 \cdot 10^6\ \text{J}$. Szukane: wydzielona energia $\Delta E$ w dżulach i w kilowatogodzinach.'
idea: 'Jak w przykładzie z gramem: ubytek masy razy kwadrat prędkości światła daje wyzwoloną energię. Masa musi być w kilogramach – miligram to milionowa część kilograma, $1\ \text{mg} = 10^{-6}\ \text{kg}$.'
parts:
  - label: 'a) energia w dżulach'
    task: '\Delta E = \Delta m \cdot c^2'
    steps:
      - eq: '\Delta E = 2 \cdot 10^{-6}\ \text{kg} \cdot \left(3 \cdot 10^8\ \frac{\text{m}}{\text{s}}\right)^2'
        op: 'Podnosimy prędkość światła do kwadratu'
        why: 'Kwadrat obejmuje wszystko w nawiasie: liczbę ($3^2 = 9$), potęgę dziesiątki ($(10^8)^2 = 10^{16}$) i jednostki ($\frac{\text{m}^2}{\text{s}^2}$). Kilogram razy $\frac{\text{m}^2}{\text{s}^2}$ to dżul.'
      - eq: '\Delta E = 2 \cdot 10^{-6} \cdot 9 \cdot 10^{16}\ \text{J}'
        op: 'Mnożymy liczby: $2 \cdot 9 = 18$; wykładniki dodajemy: $-6 + 16 = 10$'
        why: 'Kolejność mnożenia nie ma znaczenia, więc liczby mnożymy osobno, a potęgi dziesiątki osobno.'
      - eq: '\Delta E = 18 \cdot 10^{10}\ \text{J}'
        op: 'Zapisujemy w notacji naukowej'
        why: 'W notacji naukowej przed potęgą stoi liczba od $1$ do $10$: $18 = 1{,}8 \cdot 10$, więc $18 \cdot 10^{10} = 1{,}8 \cdot 10^{11}$. Giga to miliard ($10^9$), więc to także $180\ \text{GJ}$.'
    final: '\Delta E = 1{,}8 \cdot 10^{11}\ \text{J} = 180\ \text{GJ}'
  - label: 'b) energia w kilowatogodzinach'
    task: '1\ \text{kWh} = 3{,}6 \cdot 10^6\ \text{J}'
    steps:
      - eq: '\Delta E = \frac{1{,}8 \cdot 10^{11}\ \text{J}}{3{,}6 \cdot 10^6\ \text{J/kWh}}'
        op: 'Dzielimy osobno liczby i osobno potęgi'
        why: 'Pytamy, ile porcji po $3{,}6 \cdot 10^6\ \text{J}$ mieści się w naszej energii. Dżule się skracają, zostają kilowatogodziny.'
      - eq: '\Delta E = 0{,}5 \cdot 10^5\ \text{kWh}'
        op: 'Zapisujemy bez potęgi'
        why: '$1{,}8 : 3{,}6 = 0{,}5$ – połowa. Wykładniki odejmujemy: $11 - 6 = 5$. A $0{,}5 \cdot 100\,000 = 50\,000$.'
    final: '\Delta E = 50\,000\ \text{kWh}'
result: 'Wydzielona energia wynosi **$1{,}8 \cdot 10^{11}\ \text{J}$** ($180\ \text{GJ}$), czyli **$50\,000\ \text{kWh}$**. Zaledwie dwa miligramy zamienionej masy to tyle energii, ile zużywa około $20$ mieszkań przez cały rok!'
```

```reveal
title: 'Zadanie 2: Naturalny hamulec w nowoczesnym reaktorze wodnym'
prompt: 'W większości działających na świecie reaktorów jądrowych zwykła woda pełni równocześnie rolę chłodziwa i moderatora. Wyjaśnij, dlaczego w takim reaktorze nagły wzrost temperatury i zamiana części wody w pęcherzyki pary automatycznie spowalniają reakcję łańcuchową, zamiast ją przyspieszać.'
hint: 'Przypomnij sobie, jakie neutrony najskuteczniej rozszczepiają uran-235 i co lepiej je spowalnia: gęsta ciekła woda czy rzadsza para wodna.'
answer: 'Uran-235 najskuteczniej pochłania **powolne** neutrony, spowalniane przez zderzenia z cząsteczkami ciekłej wody-moderatora. Kiedy temperatura wzrasta i w rdzeniu pojawia się para wodna (o znacznie mniejszej gęstości), neutrony zderzają się z mniejszą liczbą cząsteczek i pozostają zbyt szybkie. Szybkie neutrony znacznie rzadziej wywołują kolejne rozszczepienia, więc moc reaktora **samoczynnie spada**.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Co fizycznie oznacza wzór Alberta Einsteina $E = mc^2$ w kontekście energetyki jądrowej?'
    options:
      - text: Masa jest skoncentrowaną formą energii, więc nawet mikroskopijny ubytek masy w reakcji jądrowej uwalnia ogromną ilość energii.
        correct: true
      - text: Aby uzyskać energię jądrową, trzeba rozpędzić uran do prędkości światła.
        feedback: 'Prędkość światła $c$ pełni we wzorze rolę stałego przelicznika jednostek między masą a energią; paliwo w reaktorze pozostaje w spoczynku.'
      - text: W reakcjach chemicznych, takich jak spalanie węgla, uwalnia się tyle samo energii na gram paliwa co w reakcjach jądrowych.
        feedback: Reakcje jądrowe uwalniają miliony razy więcej energii z tej samej masy niż spalanie węgla.
  - question: Jaką funkcję w reaktorze jądrowym pełnią pręty regulacyjne (wykonane np. z boru lub kadmu)?
    options:
      - text: Pochłaniają nadmiar neutronów, umożliwiając regulację mocy reaktora i jego bezpieczne wyłączenie.
        correct: true
      - text: Dostarczają dodatkowe ilości uranu-235 do rdzenia podczas pracy.
        feedback: Paliwo znajduje się w prętach paliwowych; pręty regulacyjne służą do pochłaniania neutronów i hamowania reakcji.
      - text: Wytwarzają parę wodną i zamieniają ją w prąd elektryczny.
        feedback: Parę wytwarza wymiennik ciepła (wytwornica pary), a prąd – generator napędzany przez turbinę.
  - question: Dlaczego reaktor w elektrowni jądrowej nie może wybuchnąć jak bomba atomowa?
    options:
      - text: Paliwo reaktorowe ma zbyt niskie wzbogacenie w uran-235 (ok. 3–5% zamiast ponad 90%) oraz inną konstrukcję fizyczną, uniemożliwiającą eksplozję jądrową.
        correct: true
      - text: Ponieważ wewnątrz reaktora w ogóle nie zachodzi reakcja łańcuchowa.
        feedback: W reaktorze zachodzi kontrolowana reakcja łańcuchowa, ale przy niskim wzbogaceniu paliwa i obecności uranu-238 nie może ona przejść w detonację jądrową.
      - text: Ponieważ w elektrowni jądrowej wykorzystuje się wyłącznie syntezę wodoru, a nie rozszczepienie.
        feedback: Wszystkie działające dziś komercyjne elektrownie jądrowe wykorzystują rozszczepienie ciężkich jąder (np. uranu).
  - question: Dlaczego przeprowadzenie kontrolowanej syntezy termojądrowej na Ziemi wymaga temperatury rzędu ponad stu milionów stopni Celsjusza?
    options:
      - text: Aby dodatnio naładowane jądra lekkich pierwiastków poruszały się wystarczająco szybko, by przełamać wzajemne odpychanie elektrostatyczne i zbliżyć się na zasięg sił jądrowych.
        correct: true
      - text: Aby stopić ciężkie jądra uranu i rozbić je na mniejsze części.
        feedback: Uran wykorzystuje się w rozszczepieniu (w temperaturze kilkuset stopni), a w syntezie łączy się lekkie jądra izotopów wodoru.
      - text: Ponieważ w niższych temperaturach wodór nie posiada w ogóle protonów.
        feedback: Jądro wodoru zawsze zawiera proton niezależnie od temperatury; wysoka temperatura daje energię kinetyczną potrzebną do przełamania odpychania ładunków dodatnich.
  - question: Które z poniższych stwierdzeń są zgodne z wiedzą naukową?
    multiple: true
    options:
      - { text: 'Źródłem energii Słońca i gwiazd jest synteza termojądrowa lekkich jąder wodoru w hel.', correct: true }
      - { text: 'Białe obłoki unoszące się nad chłodniami kominowymi elektrowni jądrowej to czysta para wodna.', correct: true }
      - { text: 'W nowoczesnej elektrowni jądrowej woda mająca kontakt z rdzeniem reaktora nie miesza się z wodą napędzającą turbinę ani z wodą w chłodni.', correct: true }
      - { text: 'W elektrowni jądrowej z komina ulatują duże ilości dwutlenku węgla i pyłów smogowych.' }
    explanation: Elektrownia jądrowa nie spala żadnego paliwa, więc podczas pracy nie emituje CO₂ ani smogu – nad chłodnią widać wyłącznie parę wodną z odrębnego obiegu chłodzenia.
```

## Podsumowanie

- Zgodnie ze wzorem Alberta Einsteina **$E = mc^2$** masa jest skoncentrowaną formą energii; nawet minimalny **deficyt masy** $\Delta m$ w reakcjach jądrowych uwalnia miliony razy więcej energii niż spalanie takiej samej masy paliw kopalnych.
- W elektrowni jądrowej zachodzi kontrolowana **reakcja łańcuchowa rozszczepienia** jąder (np. ${}^{235}_{\ 92}\text{U}$), nad którą czuwają **moderator** (spowalniający neutrony) i **pręty regulacyjne** (pochłaniające ich nadmiar).
- Elektrownia jądrowa zamienia ciepło z rdzenia na energię elektryczną w rozdzielonych obiegach parowo-turbinowych; podczas pracy nie emituje $\text{CO}_2$ ani smogu, a nad chłodniami kominowymi unosi się wyłącznie para wodna.
- Reaktor jądrowy **nie może wybuchnąć jak bomba atomowa**, energetyka jądrowa należy do najbezpieczniejszych i najniżej emisyjnych źródeł energii, a jej niewielkie objętościowo odpady zabezpiecza się w specjalnych pojemnikach, poddaje recyklingowi lub docelowo umieszcza w głębokich składowiskach geologicznych.
- **Synteza termojądrowa** (łączenie lekkich jąder, np. wodoru w hel) zasila Słońce i gwiazdy; na Ziemi jej opanowanie wymaga utrzymania plazmy o temperaturze ponad $100\ \text{mln }^\circ\text{C}$ w polu magnetycznym (m.in. w tokamakach) i osiągnięcia dodatniego bilansu energii netto.
