---
title: "Równoważność masy i energii, elektrownie jądrowe i synteza w gwiazdach"
requirements: ["VI.6", "VI.7", "VI.8"]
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

$$E = m \cdot c^2$$

gdzie $c \approx 3 \cdot 10^8\ \text{m/s}$ to prędkość światła w próżni. Ponieważ podnosimy tę prędkość do kwadratu, przelicznik między kilogramami a dżulami jest astronomicznie wielki:

$$c^2 \approx 9 \cdot 10^{16}\ \frac{\text{m}^2}{\text{s}^2}$$

Co to oznacza w reakcjach jądrowych? Jeśli po rozszczepieniu ciężkiego jądra albo po połączeniu dwóch lekkich jąder zmierzymy z ogromną precyzją łączną masę wszystkich produktów, okaże się, że jest ona **nieznacznie mniejsza** od łącznej masy składników sprzed reakcji! Tę różnicę nazywamy **deficytem (ubytkiem) masy $\Delta m$**. Brakująca masa nie ginie bez śladu – zamienia się w energię kinetyczną produktów oraz energię promieniowania:

$$\Delta E = \Delta m \cdot c^2$$

```callout
kind: definicja
title: Deficyt masy i skala energii jądrowej
text: 'Jeżeli w przemianie jądrowej łączna masa produktów jest mniejsza od łącznej masy substratów o ubytek $\Delta m$, to wydziela się energia równa $\Delta E = \Delta m \cdot c^2$. Choć w reakcjach jądrowych w energię zamienia się zaledwie ułamek procenta masy paliwa (ok. $0{,}1\%$ przy rozszczepieniu i ok. $0{,}7\%$ przy syntezie wodoru w hel), potężny czynnik $c^2$ sprawia, że na jednostkę masy uwalniają się **miliony razy większe porcje energii** niż podczas spalania paliw kopalnych.'
```

Zobacz to na liczbach. Gdyby w dowolnej reakcji jądrowej zniknął zaledwie **jeden gram** masy ($\Delta m = 1\ \text{g} = 0{,}001\ \text{kg}$), wyzwolona energia wyniosłaby:

$$\Delta E = 0{,}001\ \text{kg} \cdot \left(3 \cdot 10^8\ \frac{\text{m}}{\text{s}}\right)^2 = 9 \cdot 10^{13}\ \text{J} = 25\,000\,000\ \text{kWh}$$

To wystarczyłoby na zasilenie prądem około **dziesięciu tysięcy mieszkań przez cały rok**!

## Rozszczepienie jąder i jak naprawdę działa elektrownia jądrowa

Współczesne elektrownie jądrowe wykorzystują zjawisko **rozszczepienia ciężkich jąder** – przede wszystkim izotopu uranu-235 (${}^{235}_{\ 92}\text{U}$). Kiedy powolny neutron trafia w jądro uranu-235, zostaje przez nie pochłonięty. Powstaje skrajnie niestabilne jądro uranu-236, które niemal natychmiast pęka na dwa lżejsze jądra (np. bar i krypton) oraz **dwa lub trzy nowe neutrony**, uwalniając dużą porcję energii.

Jeśli te nowe neutrony trafią w kolejne jądra uranu-235, uruchamia się **reakcja łańcuchowa**. W reaktorze energetycznym reakcja musi przebiegać w sposób spokojny i idealnie kontrolowany – chcemy, aby średnio dokładnie **jeden neutron** z każdego rozszczepienia wywoływał następne. Utrzymują to w ryzach dwa kluczowe elementy:

- **Moderator** (najczęściej zwykła woda pod ciśnieniem albo grafit) – zderzając się z prędkimi neutronami powstałymi w rozszczepieniu, spowalnia je do prędkości „termicznych”, ponieważ jądra uranu-235 najłatwiej pochłaniają właśnie **powolne neutrony**. W nowoczesnych reaktorach wodnych woda jest zarazem chłodziwem i moderatorem: jeśli rdzeń zbytnio się nagrzeje i woda zacznie wrzeć, para wodna gorzej spowalnia neutrony, więc reakcja **samoczynnie słabnie**! To wbudowane, fizyczne zabezpieczenie.
- **Pręty regulacyjne (sterujące)** (wykonane z materiałów silnie pochłaniających neutrony, np. boru lub kadmu) – działają jak hamulec reaktora. Wsuwanie prętów między paliwo wyłapuje nadmiar neutronów i zmniejsza moc (lub całkowicie zatrzymuje reaktor); wysuwanie pozwala utrzymać zadaną moc.

A jak energia z rozszczepienia staje się prądem w naszym gniazdku? W gruncie rzeczy elektrownia jądrowa to niezwykle zaawansowany, bezemisyjny „czajnik” produkujący parę dla turbiny – z trzema całkowicie rozdzielonymi obiegami wody:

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

$${}^2_1\text{H} + {}^3_1\text{H} \longrightarrow {}^4_2\text{He} + {}^1_0\text{n} + \text{energia}$$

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
answer: '1. Obliczamy energię w dżulach: $\Delta E = 2 \cdot 10^{-6}\ \text{kg} \cdot \left(3 \cdot 10^8\ \frac{\text{m}}{\text{s}}\right)^2 = 2 \cdot 10^{-6} \cdot 9 \cdot 10^{16}\ \text{J} = 1{,}8 \cdot 10^{11}\ \text{J}$ (czyli $180\ \text{GJ}$). 2. Przeliczamy na kilowatogodziny: $E = \frac{1{,}8 \cdot 10^{11}\ \text{J}}{3{,}6 \cdot 10^6\ \text{J/kWh}} = 50\,000\ \text{kWh}$. Zaledwie dwa miligramy zamienionej masy to tyle energii, ile zużywa około $20$ mieszkań przez cały rok!'
```

```reveal
title: 'Zadanie 2: Naturalny hamulec w nowoczesnym reaktorze wodnym'
prompt: 'W większości działających na świecie reaktorów jądrowych zwykła woda pełni równocześnie rolę chłodziwa i moderatora. Wyjaśnij, dlaczego w takim reaktorze nagły wzrost temperatury i zamiana części wody w pęcherzyki pary automatycznie spowalniają reakcję łańcuchową, zamiast ją przyspieszać.'
hint: 'Przypomnij sobie, jakie neutrony najskuteczniej rozszczepiają uran-235 i co lepiej je spowalnia: gęsta ciekła woda czy rzadsza para wodna.'
answer: 'Uran-235 najskuteczniej pochłania **powolne** neutrony, spowalniane przez zderzenia z cząsteczkami ciekłej wody-moderatora. Kiedy temperatura wzrasta i w rdzeniu pojawia się para wodna (o znacznie mniejszej gęstości), neutrony zderzają się z mniejszą liczbą cząsteczek i pozostają zbyt szybkie. Mniej szybkich neutronów wywołuje kolejne rozszczepienia, więc moc reaktora **samoczynnie spada**.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Co fizycznie oznacza wzór Alberta Einsteina E = mc² w kontekście energetyki jądrowej?
    options:
      - text: Masa jest skoncentrowaną formą energii, więc nawet mikroskopijny ubytek masy w reakcji jądrowej uwalnia ogromną ilość energii.
        correct: true
      - text: Aby uzyskać energię jądrową, trzeba rozpędzić uran do prędkości światła.
        feedback: Prędkość światła c pełni we wzorze rolę stałego przelicznika jednostek między masą a energią; paliwo w reaktorze pozostaje w spoczynku.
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
