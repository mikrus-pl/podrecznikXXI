---
title: "Poznajemy pracownię: szkło i sprzęt laboratoryjny"
requirements: ["I.2", "I.6"]
minutes: 45
status: szkic
goals:
  - 'rozpoznasz 26 podstawowych naczyń, przyrządów i akcesoriów szkolnej pracowni chemicznej,'
  - 'dobierzesz właściwe szkło i sprzęt do konkretnej czynności laboratoryjnej,'
  - 'wyjaśnisz zasady bezpiecznego posługiwania się naczyniami miarowymi, grzewczymi i rozdzielającymi.'
keywords: [szkło laboratoryjne, sprzęt laboratoryjny, probówka, zlewka, kolba, cylinder miarowy, pipeta, rozdzielacz, palnik, statyw]
---

## Dlaczego w laboratorium nie wystarczą same słoiki?

W kuchni nikt nie kroi chleba łyżką do zupy i nie smaży naleśników w kubku do herbaty. Każde naczynie ma kształt dopasowany do swojej roli. W pracowni chemicznej jest dokładnie tak samo – a stawka bywa jeszcze wyższa, bo pracujemy z wysoką temperaturą, żrącymi cieczami i dokładnymi pomiarami.

W szkolnej pracowni spotkasz **26 podstawowych elementów szkła i sprzętu laboratoryjnego**. Zamiast uczyć się długiej listy na pamięć, podzielimy je na **pięć logicznych rodzin** według tego, do czego służą.

```scene
model: chemia/piktogramy-i-szklo
title: Stół pracowni – pięć rodzin sprzętu
caption: 'Wybierz rodzinę i klikaj sprzęt, żeby przeczytać, do czego służy. Rysunki są schematyczne, a rozmiary umowne (nie w jednej skali).'
height: 460
params: { widok: szklo }
controls:
  - id: rodzina
    label: Rodzina sprzętu
    type: choice
    options: [{ value: 1, label: '1' }, { value: 2, label: '2' }, { value: 3, label: '3' }, { value: 4, label: '4' }, { value: 5, label: '5' }]
    value: 1
steps:
  - title: 'Rodzina 1: tu substancje się spotykają'
    text: 'Probówka, zlewka, dwie kolby, szkiełko zegarkowe i szalka Petriego. W nich **mieszamy, obserwujemy i przeprowadzamy reakcje**. Większość jest ze szkła żaroodpornego.'
    state: { rodzina: 1, wyroznij: '' }
  - title: Zlewka czy kolba stożkowa?
    text: 'Obie mają płaskie dno i kreski z mililitrami. Zlewka jest szeroka i ma dzióbek do przelewania. Kolba stożkowa zwęża się ku górze – można nią kręcić bez rozchlapywania. Ich podziałka jest tylko **orientacyjna**.'
    state: { rodzina: 1, wyroznij: 'zlewka,kolba-stozkowa' }
  - title: 'Rodzina 2: pomiary'
    text: 'Do **dokładnego** odmierzania cieczy służą cylinder miarowy i pipeta. Masę wyznacza waga laboratoryjna, a temperaturę – termometr.'
    state: { rodzina: 2, wyroznij: 'cylinder-miarowy,pipeta' }
  - title: 'Rodzina 3: rozdzielanie'
    text: 'Lejek z bibułą oddziela ciało stałe od cieczy. Rozdzielacz oddziela dwie niemieszające się ciecze – na rysunku olej jest na górze, woda na dole.'
    state: { rodzina: 3, wyroznij: 'lejek,bibula,rozdzielacz' }
  - title: Parownica czy krystalizator?
    text: 'Porcelanowa **parownica** stoi nad palnikiem – woda odparowuje szybko. Szklany **krystalizator** stoi spokojnie w temperaturze pokojowej – kryształy rosną powoli i są duże.'
    state: { rodzina: 3, wyroznij: 'parownica,krystalizator' }
  - title: 'Rodzina 4: ogrzewanie'
    text: 'Palnik daje płomień. Na trójnogu kładzie się siatkę z wkładem ceramicznym – rozprowadza ciepło po dnie naczynia. Łyżeczka do spalań wnosi małą porcję substancji do płomienia.'
    state: { rodzina: 4, wyroznij: '' }
  - title: 'Rodzina 5: uchwyty i drobny sprzęt'
    text: 'Dwa statywy to dwie różne rzeczy: **statyw na probówki** to niski stojak z otworami, a **statyw laboratoryjny** – wysoki pręt z pierścieniem. Bagietka miesza ciecz, szpatułka nabiera proszki.'
    state: { rodzina: 5, wyroznij: 'statyw-na-probowki,statyw-laboratoryjny' }
parts:
  - id: probowka
    name: Probówka
    text: 'Wąska szklana rurka zaokrąglona z jednego końca. Do reakcji z małymi ilościami substancji i ogrzewania małych próbek cieczy. Sama nie ustoi – stawia się ją w statywie.'
  - id: zlewka
    name: Zlewka
    text: 'Szerokie naczynie z płaskim dnem i dzióbkiem. Do przygotowywania roztworów, mieszania, przelewania i ogrzewania większych ilości cieczy. Podziałka jest tylko orientacyjna.'
  - id: kolba-stozkowa
    name: Kolba stożkowa
    text: 'Zwana też kolbą Erlenmeyera: szerokie płaskie dno i zwężająca się szyjka. Pozwala mieszać ciecz ruchem okrężnym bez rozchlapywania; zbiera się w niej ciecz podczas sączenia.'
  - id: kolba-kulista
    name: Kolba kulista
    text: 'Kulisty brzuch i długa wąska szyjka. Kulisty kształt najlepiej znosi zmiany temperatury – do równomiernego ogrzewania cieczy i destylacji. Na rysunku stoi na podstawce.'
  - id: szkielko-zegarkowe
    name: Szkiełko zegarkowe
    text: 'Małe, lekko wklęsłe okrągłe szkiełko. Na nim odważa się proszki, ogląda małe próbki albo przykrywa nim zlewkę.'
  - id: szalka-petriego
    name: Szalka Petriego
    text: 'Płaskie, niskie naczynko z nieco większym wieczkiem. Do obserwacji próbek na dużej powierzchni i krystalizacji małych porcji.'
  - id: cylinder-miarowy
    name: Cylinder miarowy
    text: 'Wysoka, wąska rura na stopce z gęstą podziałką. Do **dokładnego** odmierzania cieczy; odczyt na wysokości oczu przy dolnym menisku.'
  - id: pipeta
    name: Pipeta
    text: 'Cienka rurka – z podziałką albo z gumową gruszką (pipeta Pasteura, jak na rysunku). Nabiera i przenosi bardzo małe ilości cieczy, nawet po kropli.'
  - id: waga
    name: Waga laboratoryjna
    text: 'Waga elektroniczna z przyciskiem **TARE** (zerowanie). Substancję waży się na szkiełku zegarkowym albo kartce – po wyzerowaniu wagi.'
  - id: termometr
    name: Termometr
    text: 'Szklana rurka z podziałką w stopniach Celsjusza albo cyfrowa sonda. Mierzy temperaturę cieczy, roztworów i otoczenia.'
  - id: lejek
    name: Lejek
    text: 'Stożek zakończony wąską nóżką. Ułatwia przelewanie do naczyń z wąską szyjką i podtrzymuje sączek podczas sączenia.'
  - id: bibula
    name: Bibuła filtracyjna
    text: 'Porowaty krążek papieru, składany w stożek – **sączek**. Przepuszcza ciecz, a zatrzymuje drobinki osadu.'
  - id: rozdzielacz
    name: Rozdzielacz
    text: 'Naczynie w kształcie gruszki z korkiem u góry i **kranikiem** u dołu. Rozdziela dwie niemieszające się ciecze, np. olej i wodę – dolną warstwę spuszcza się kranikiem.'
  - id: parownica
    name: Parownica
    text: 'Płytka **porcelanowa** miseczka z dzióbkiem. Do szybkiego odparowywania wody z roztworu nad palnikiem.'
  - id: krystalizator
    name: Krystalizator
    text: 'Płaskie, szerokie naczynie ze **szkła** o niskich ściankach. Roztwór powoli paruje w temperaturze pokojowej, a kryształy rosną duże i regularne.'
  - id: palnik
    name: Palnik laboratoryjny
    text: 'Daje kontrolowany płomień – gazowy (np. Bunsena, Teklu) albo spirytusowy. Do bezpiecznego ogrzewania naczyń i substancji.'
  - id: trojnog
    name: Trójnóg z siatką
    text: 'Metalowy pierścień na trzech nogach i siatka z wkładem ceramicznym. Podpiera naczynie nad palnikiem; siatka rozprowadza ciepło i chroni szkło przed pęknięciem.'
  - id: lyzeczka-do-spalan
    name: Łyżeczka do spalań
    text: 'Mała metalowa miseczka na długim drucie. Do ogrzewania i spalania małych porcji substancji stałych, np. siarki lub węgla.'
  - id: statyw-na-probowki
    name: Statyw na probówki
    text: 'Niski stojak z rzędem otworów. Trzyma probówki pionowo – probówka z zaokrąglonym dnem sama nie ustoi.'
  - id: statyw-laboratoryjny
    name: Statyw laboratoryjny
    text: 'Ciężka podstawa i pionowy pręt, na którym mocuje się pierścienie, łączniki i łapy. Trzyma lejki, kolby i rozdzielacze na wybranej wysokości.'
  - id: lapa-do-probowek
    name: Łapa do probówek
    text: 'Drewniany uchwyt działający jak długa klamerka. Trzyma probówkę podczas ogrzewania nad płomieniem – chroni palce przed oparzeniem.'
  - id: szczypce
    name: Szczypce
    text: 'Metalowe kleszcze z wygiętymi końcówkami. Do chwytania i przenoszenia gorących naczyń, np. parownicy.'
  - id: mozdzierz
    name: Moździerz z tłuczkiem
    text: 'Gruba porcelanowa miseczka i porcelanowy tłuczek. Rozciera grudki i kryształy na drobny proszek.'
  - id: bagietka
    name: Bagietka
    text: 'Gładka szklana pałeczka. Miesza ciecze, a podczas sączenia ciecz spływa po niej na sączek bez rozchlapywania.'
  - id: szpatulka
    name: Szpatułka
    text: 'Wąska metalowa łopatka, często z jednej strony w kształcie łyżeczki. Nabiera i przesypuje małe porcje substancji stałych – zamiast palców!'
  - id: korek
    name: Korek
    text: 'Gumowy, korkowy albo szklany, pełny lub z otworem na rurkę. Szczelnie zamyka probówki, kolby i butelki.'
```

## Rodzina 1: Naczynia do mieszania, obserwacji i reakcji

To naczynia, w których substancje spotykają się ze sobą. Wiele z nich wykonuje się ze specjalnego **szkła borokrzemowego (żaroodpornego)**, które nie pęka przy ostrożnym podgrzewaniu.

| Nazwa przyrządu | Jak go rozpoznać? | Do czego służy? |
| --- | --- | --- |
| **Probówka** | Wąska szklana rurka zamknięta i zaokrąglona z jednego końca. | Przeprowadzanie reakcji z małymi ilościami substancji, rozpuszczanie i ogrzewanie niewielkich próbek cieczy. |
| **Zlewka** | Walcowate, szerokie naczynie z płaskim dnem, małym dzióbkiem (wylewem) i orientacyjną podziałką. | Przygotowywanie roztworów, mieszanie, przelewanie i ogrzewanie większych objętości cieczy. |
| **Kolba stożkowa** | Naczynie o szerokim, płaskim dnie i zwężającej się ku górze stożkowej szyjce (zwana też kolbą Erlenmeyera). | Mieszanie cieczy ruchem okrężnym bez rozchlapywania, przechowywanie roztworów i zbieranie cieczy podczas sączenia. |
| **Kolba kulista** | Naczynie o okrągłym, kulistym brzuchu i długiej wąskiej szyjce (z dnem okrągłym lub lekko spłaszczonym). | Równomierne ogrzewanie cieczy (kulisty kształt najlepiej znosi zmiany temperatury) oraz destylacja. |
| **Szkiełko zegarkowe** | Małe, lekko wklęsłe, okrągłe szkiełko przypominające dawne szkło z zegarka kieszonkowego. | Oglądanie małych próbek ciał stałych, odważanie proszków na wadze, przykrycie zlewki lub odparowanie kropli cieczy. |
| **Szalka Petriego** | Płaskie, okrągłe, niskie naczynko z nieco większym szklanym wieczkiem. | Obserwacja próbek na dużej powierzchni, krystalizacja małych porcji, suszenie lub badanie reakcji barwnych (częsta też w biologii). |

```callout
kind: wskazowka
title: Podziałka na zlewce nie służy do dokładnego odmierzania!
text: 'Kreski z mililitrami na zlewce i kolbie stożkowej są tylko **orientacyjne**. Jeśli instrukcja każe odmierzyć dokładnie $25\ \text{cm}^3$ wody, sięgnij po cylinder miarowy albo pipetę!'
```

## Rodzina 2: Pomiar objętości, masy i temperatury

Nowoczesna chemia opiera się na dokładnych pomiarach – pamiętasz rewolucję Antoine’a Lavoisiera? Oto czwórka przyrządów pomiarowych, bez których nie ma rzetelnego wyniku.

| Nazwa przyrządu | Jak go rozpoznać? | Do czego służy? |
| --- | --- | --- |
| **Cylinder miarowy** | Wysoka, wąska rura na stabilnej stopce, z gęstą i dokładną podziałką objętości (w $\text{cm}^3$ lub $\text{ml}$). | Dokładne odmierzanie określonych objętości cieczy. |
| **Pipeta** | Cienka szklana rurka (z podziałką lub z jedną kreską) albo pipeta kroplomierzowa (Pasteura) z gumową gruszką. | Precyzyjne nabieranie i przenoszenie bardzo małych objętości cieczy lub odmierzanie jej po kropli. |
| **Waga laboratoryjna** | Elektroniczna (lub szalkowa) waga o dużej dokładności, z przyciskiem zerowania/tarowania (`TARE`). | Dokładne wyznaczanie masy substancji stałych i naczyń. |
| **Termometr** | Szklana rurka z podziałką w stopniach Celsjusza ($^\circ\text{C}$) albo cyfrowa sonda temperaturowa. | Pomiar temperatury cieczy, roztworów i otoczenia podczas doświadczeń. |

```scene
model: fizyka/menzurka
title: Odczyt cylindra miarowego
caption: 'Dolewaj wody i zmieniaj wysokość oka. Żółta przerywana linia pokazuje, jak biegnie wzrok. 1 ml = 1 cm³.'
height: 460
params: { naczynie: cylinder, kamien: false, dzialka: false }
controls:
  - { id: woda, label: Woda, type: slider, min: 10, max: 90, step: 2, value: 50, unit: ml }
  - { id: oko, label: "Oko: niżej ↔ wyżej", type: slider, min: -1, max: 1, step: 0.1, value: 0 }
  - { id: odczyt, label: Pokaż odczyt, type: toggle, value: true }
steps:
  - title: Gęsta podziałka
    text: 'Na cylindrze liczby są co 10 ml, a między nimi krótsze kreski co **2 ml**. Dlatego cylinder mierzy dużo dokładniej niż zlewka.'
    focus: skala
    state: { woda: 50, oko: 0, odczyt: true }
  - title: Menisk wklęsły
    text: 'Powierzchnia wody w wąskim cylindrze wygina się w dół – to **menisk wklęsły**. Objętość odczytujemy przy jego **dolnej granicy**.'
    focus: menisk
  - title: Oko za wysoko
    text: 'Patrzysz z góry. Linia wzroku przecina podziałkę powyżej menisku – odczytujesz za dużo: **56 ml** zamiast 50 ml.'
    focus: oko
    camera: [-1.3, 1.4, 3.2]
    target: [0.45, 1.0, 0.4]
    state: { oko: 0.9 }
  - title: Oko na wysokości menisku
    text: 'Oko jest dokładnie na wysokości menisku, a linia wzroku – pozioma. Odczyt jest poprawny: **50 ml**, czyli $50\ \text{cm}^3$.'
    focus: oko
    camera: [-1.3, 1.4, 3.2]
    target: [0.45, 1.0, 0.4]
    state: { oko: 0 }
parts:
  - id: skala
    name: Podziałka
    text: Kreski i liczby na ściance. Liczby są co 10 ml, a najkrótsze kreski co 2 ml.
  - id: menisk
    name: Menisk
    text: Wklęsła powierzchnia wody w wąskim naczyniu. Wynik odczytujemy przy jego **dolnym brzegu**.
  - id: oko
    name: Oko i linia wzroku
    text: 'Oko musi być **na wysokości menisku**. Gdy patrzysz z góry, odczytujesz za dużo, a gdy z dołu – za mało.'
```

```callout
kind: zapamietaj
title: Jak odczytywać cylinder miarowy i używać wagi?
text: 'Powierzchnia wody w wąskim cylindrze lekko się wygina w dół (tworzy **menisk wklęsły**). Odczytuj objętość zawsze **na wysokości oczu**, patrząc na **dolną granicę menisku**. Natomiast na wadze elektronicznej nie syp nigdy substancji wprost na szalkę – połóż na niej szkiełko zegarkowe lub kartkę, naciśnij **TARE** (wyzeruj wagę) i dopiero wtedy nasyp odczynnik.'
```

## Rodzina 3: Rozdzielanie mieszanin i odparowywanie

Chemicy bez przerwy rozdzielają substancje – na przykład oddzielają piasek od słonej wody, olej od wody albo odzyskują kryształy soli z roztworu. Służy do tego pięć wyspecjalizowanych przyrządów.

| Nazwa przyrządu | Jak go rozpoznać? | Do czego służy? |
| --- | --- | --- |
| **Lejek** | Stożkowate naczynie szklane zakończone wąską nóżką (rurką). | Bezpieczne przelewanie cieczy do naczyń z wąską szyjką oraz podtrzymywanie sączka podczas sączenia. |
| **Bibuła filtracyjna** | Porowaty, biały papier w kształcie krążka (składany w stożek – sączek). | Oddzielanie nierozpuszczalnego ciała stałego (osadu) od cieczy podczas sączenia – przepuszcza ciecz, a zatrzymuje drobinki osadu. |
| **Rozdzielacz** | Szklane naczynie w kształcie gruszki lub cylindra z korkiem na górze i **kranikiem** na dole. | Rozdzielanie dwóch niemieszających się cieczy o różnej gęstości (np. oleju i wody) – dolną warstwę spuszcza się kranikiem. |
| **Parownica** | Płytka, biała **porcelanowa** miseczka z małym dzióbkiem. | Szybkie odparowywanie rozpuszczalnika (np. wody z roztworu soli) przez ogrzewanie nad palnikiem. |
| **Krystalizator** | Płaskie, szerokie, okrągłe naczynie szklane o niskich ściankach (bez dzióbka albo z małym wylewem). | Powolne odparowywanie roztworu w temperaturze pokojowej w celu otrzymania dużych, regularnych kryształów. |

## Rodzina 4: Ogrzewanie i spalanie

Wiele przemian chemicznych wymaga podniesienia temperatury albo sprawdzenia, jak substancja zachowuje się w płomieniu.

| Nazwa przyrządu | Jak go rozpoznać? | Do czego służy? |
| --- | --- | --- |
| **Palnik laboratoryjny** | Urządzenie dające kontrolowany płomień – gazowy (np. palnik Bunsena/Teklu z regulacją dopływu powietrza) lub spirytusowy. | Bezpieczne ogrzewanie naczyń i substancji w laboratorium. |
| **Trójnóg z siatką** | Metalowy pierścień na trzech nogach, na którym kładzie się **siatkę z wkładem ceramicznym**. | Stabilna podstawka pod zlewkę, kolbę lub parownicę stawianą nad palnikiem; siatka równomiernie rozprowadza ciepło i chroni szkło przed pęknięciem. |
| **Łyżeczka do spalań** | Maleńka metalowa miseczka na długim pionowym uchwycie z drutu. | Ogrzewanie i spalanie małych porcji substancji stałych (np. siarki, węgla, magnezu) w płomieniu lub wewnątrz naczynia z tlenem. |

## Rodzina 5: Statywy, uchwyty, rozdrabnianie i drobny sprzęt

Bez tych ośmiu pomocników praca w pracowni byłaby niewygodna – a czasem wręcz niemożliwa, bo nie dałoby się utrzymać gorącej parownicy ani rozetrzeć kryształków na proszek!

| Nazwa przyrządu | Jak go rozpoznać? | Do czego służy? |
| --- | --- | --- |
| **Statyw na probówki** | Drewniana, metalowa lub plastikowa podstawka z rzędem okrągłych otworów. | Bezpieczne stawianie probówek w pionie (probówka ma zaokrąglone dno i sama nie ustoi na stole!). |
| **Statyw laboratoryjny** | Ciężka podstawa z pionowym metalowym prętem, na którym mocuje się łączniki, pierścienie i łapy. | Stabilne mocowanie kolb, lejków, rozdzielaczy lub probówek na wybranej wysokości podczas doświadczeń. |
| **Łapa do probówek** | Drewniany (albo metalowy) uchwyt działający jak długa klamerka. | Trzymanie probówki podczas jej ogrzewania nad płomieniem – chroni palce przed poparzeniem. |
| **Szczypce** | Metalowe kleszcze przypominające długie nożyczki z wygiętymi końcówkami. | Chwytanie i przenoszenie gorących naczyń (np. parownicy) lub kawałków metali wkładanych w płomień. |
| **Moździerz** | Gruba, ciężka porcelanowa miseczka z pasującym porcelanowym **tłuczkiem**. | Rozdrabnianie i ucieranie grudek oraz kryształów ciał stałych na drobny proszek. |
| **Bagietka** | Prosta, gładka szklana pałeczka o zaokrąglonych końcach. | Mieszanie cieczy i roztworów oraz bezpieczne przelewanie cieczy po jej ściance (np. podczas sączenia). |
| **Szpatułka** | Długa wąska metalowa lub porcelanowa łopatka (często z jednego końca w kształcie małej łyżeczki). | Nabieranie i przesypywanie niewielkich porcji substancji stałych ze słoika – zamiast palców! |
| **Korek** | Gumowy, korkowy lub szklany zatyczkowy stożek (pełny lub z otworem na rurkę). | Szczelne zamykanie probówek, kolb i butelek lub mocowanie w nich termometru i rurek odprowadzających gaz. |

```callout
kind: uwaga
title: Nie myl tych trzech par sprzętu!
text: |
  1. **Statyw na probówki** to niski stojak z dziurkami; **statyw laboratoryjny** to wysoki metalowy pręt z uchwytami.
  2. **Bagietka** to szklana pałeczka do mieszania cieczy; **szpatułka** to łopatka do nabierania proszków.
  3. **Parownica** jest z porcelany i służy do szybkiego odparowywania na ogniu; **krystalizator** jest ze szkła i służy do powolnego wzrostu kryształów.
```

## Ćwiczenia praktyczne

Połącz zadanie laboratoryjne z właściwym przyrządem.

```match
title: Dobierz sprzęt do zadania
pairs:
  - { left: 'Odmierzyć dokładnie 40 cm³ wody', right: 'Cylinder miarowy' }
  - { left: 'Rozdzielić niemieszającą się mieszaninę oleju i wody', right: 'Rozdzielacz' }
  - { left: 'Rozetrzeć grube kryształy siarczanu miedzi na drobny proszek', right: 'Moździerz' }
  - { left: 'Utrzymać probówkę bezpiecznie nad płomieniem palnika', right: 'Łapa do probówek' }
  - { left: 'Szybko odparować wodę ze słonego roztworu nad palnikiem', right: 'Parownica' }
  - { left: 'Przenieść dokładnie 5 kropli wskaźnika do probówki', right: 'Pipeta' }
```

Sprawdź, jak szybko rozpoznajesz przyrządy z opisów.

```flashcards
title: Zagadki sprzętowe – co to jest?
cards:
  - { front: 'Stożkowate naczynie szklane z szerokim dnem, w którym można mieszać ciecz ruchem okrężnym bez rozchlapywania.', back: 'Kolba stożkowa (Erlenmeyera)' }
  - { front: 'Płaskie, niskie naczynko szklane z wieczkiem, używane do obserwacji próbek na dużej powierzchni.', back: 'Szalka Petriego' }
  - { front: 'Małe, lekko wklęsłe okrągłe szkiełko służące m.in. do odważania próbek ciał stałych na wadze.', back: 'Szkiełko zegarkowe' }
  - { front: 'Metalowa miseczka na długim drucianym uchwycie do spalania małych porcji siarki lub węgla.', back: 'Łyżeczka do spalań' }
  - { front: 'Porowaty papierowy krążek składany w stożek i wkładany do lejka, by zatrzymać osad.', back: 'Bibuła filtracyjna' }
  - { front: 'Metalowa podstawka na trzech nogach z ceramicznym wkładem, na której stawia się zlewkę nad palnikiem.', back: 'Trójnóg z siatką' }
```

```reveal
title: Zadanie – skompletuj stanowisko młodego badacza
prompt: 'Masz do wykonania zadanie: **odważ 5 g soli, rozpuść ją w dokładnie 50 cm³ wody, zmierz temperaturę roztworu i zamknij naczynie tak, aby roztwór nie wyparował**. Wypisz co najmniej 6 elementów szkła i sprzętu laboratoryjnego, których potrzebujesz do wykonania wszystkich kroków.'
hint: 'Pomyśl po kolei o każdym kroku: nabranie i odważenie soli, odmierzenie wody, rozpuszczenie i wymieszanie, pomiar temperatury oraz szczelne zamknięcie.'
answer: |
  Przykładowy poprawny zestaw sprzętu:

  1. **Szpatułka** – do nabrania soli ze słoika.
  2. **Szkiełko zegarkowe** i **waga laboratoryjna** – do dokładnego odważenia $5\ \text{g}$ soli.
  3. **Cylinder miarowy** – do odmierzenia dokładnie $50\ \text{cm}^3$ wody.
  4. **Kolba stożkowa** (lub zlewka, a potem kolba z korkiem) i **bagietka** – do rozpuszczenia i wymieszania roztworu.
  5. **Termometr** – do zmierzenia temperatury roztworu.
  6. **Korek** – do szczelnego zamknięcia kolby.
```

## Sprawdź się

```quiz
title: Szkło i sprzęt laboratoryjny
questions:
  - question: 'Który przyrząd wybierzesz, aby rozdzielić mieszaninę wody i oleju roślinnego (dwóch niemieszających się cieczy)?'
    options:
      - text: 'Rozdzielacz zamocowany na statywie laboratoryjnym.'
        correct: true
      - text: 'Lejek z bibułą filtracyjną.'
        feedback: 'Bibuła filtracyjna zatrzymuje ciała stałe (np. piasek), ale przepuszcza zarówno wodę, jak i olej.'
      - text: 'Moździerz z tłuczkiem.'
        feedback: 'Moździerz służy do rozdrabniania ciał stałych na proszek.'
      - text: 'Parownicę porcelanową.'
        feedback: 'Parownica służy do odparowania cieczy, a nie do prostego rozdzielenia dwóch warstw cieczy za pomocą kranika.'
    explanation: 'Rozdzielacz ma na dole kranik, którym można precyzyjnie spuścić dolną, cięższą warstwę cieczy (wodę), pozostawiając olej w naczyniu.'
  - question: 'Po co na trójnogu nad palnikiem kładzie się siatkę z wkładem ceramicznym przed postawieniem zlewki?'
    options:
      - text: 'Aby równomiernie rozprowadzać ciepło płomienia i uchronić szklane naczynie przed pęknięciem.'
        correct: true
      - text: 'Aby całkowicie zatrzymać ciepło i nie dopuścić do ogrzania cieczy.'
        feedback: 'Siatka przepuszcza ciepło, ale rozprasza je równomiernie po całym dnie naczynia.'
      - text: 'Aby przefiltrować dym powstający w palniku.'
        feedback: 'Siatka grzewcza nie jest filtrem do dymu – jej zadaniem jest równomierne ogrzewanie i podparcie naczynia.'
      - text: 'Aby zważyć zlewkę w trakcie ogrzewania.'
        feedback: 'Do wyznaczania masy służy waga laboratoryjna, nie trójnóg.'
    explanation: 'Bezpośredni kontakt dna zlewki z punktowym płomieniem mógłby wywołać naprężenia i pęknięcie szkła.'
  - question: 'Jak prawidłowo odczytać objętość wody w cylindrze miarowym?'
    options:
      - text: 'Ustawić wzrok na poziomie powierzchni cieczy i odczytać kreskę na wysokości dolnego menisku.'
        correct: true
      - text: 'Patrzeć z góry pod kątem i odczytać górną krawędź wody przylegającej do ścianki.'
        feedback: 'Patrzenie z góry fałszuje wynik, a dla wody (menisk wklęsły) odczytujemy dolną granicę menisku.'
      - text: 'Unieść cylinder nad głowę i odczytać wynik od spodu.'
        feedback: 'Cylinder powinien stać na równej powierzchni, a wzrok musi znajdować się dokładnie na poziomie menisku.'
      - text: 'Przelać wodę do zlewki i sprawdzić tamtejszą podziałkę.'
        feedback: 'Podziałka na zlewce jest tylko orientacyjna – znacznie mniej dokładna niż w cylindrze miarowym.'
    explanation: 'Odczyt na wysokości oczu przy dolnym menisku eliminuje błąd odczytu.'
  - question: 'Które z naczyń najlepiej nadaje się do powolnego otrzymywania ładnych kryształów przez odparowanie roztworu w temperaturze pokojowej?'
    options:
      - text: 'Krystalizator.'
        correct: true
      - text: 'Łyżeczka do spalań.'
        feedback: 'Łyżeczka do spalań służy do spalania małych porcji substancji stałych w płomieniu.'
      - text: 'Kolba kulista zatkana korkiem.'
        feedback: 'W szczelnie zatkanej kolbie rozpuszczalnik nie może odparowywać.'
      - text: 'Cylinder miarowy.'
        feedback: 'Wąski cylinder ma bardzo małą powierzchnię parowania i służy wyłącznie do odmierzania objętości.'
    explanation: 'Krystalizator ma dużą powierzchnię i niskie ścianki, dzięki czemu woda spokojnie odparowuje, a kryształy rosną równomiernie.'
  - question: 'Do czego w pracowni służą szczypce oraz łapa do probówek?'
    options:
      - text: 'Szczypce do chwytania gorących przedmiotów (np. parownicy), a łapa do bezpiecznego trzymania probówki podczas ogrzewania.'
        correct: true
      - text: 'Oba przyrządy służą do mieszania cieczy w zlewce.'
        feedback: 'Do mieszania cieczy używa się szklanej bagietki.'
      - text: 'Szczypce służą do zamykania kolb, a łapa do rozdrabniania kryształów.'
        feedback: 'Kolby zamykamy korkiem, a kryształy rozdrabniamy w moździerzu.'
      - text: 'Oba służą do dokładnego odmierzania małych objętości roztworów.'
        feedback: 'Do małych objętości cieczy służy pipeta.'
    explanation: 'Uchwyty chronią dłonie przed poparzeniem przy pracy z ogniem i gorącym sprzętem.'
```

## Podsumowanie

- Wszystkie **26 elementów** sprzętu pracowni można zapamiętać w pięciu rodzinach:
  1. **Mieszanie i reakcje:** probówka, zlewka, kolba stożkowa, kolba kulista, szkiełko zegarkowe, szalka Petriego.
  2. **Pomiary:** cylinder miarowy, pipeta, waga laboratoryjna, termometr.
  3. **Rozdzielanie i odparowywanie:** lejek, bibuła filtracyjna, rozdzielacz, parownica, krystalizator.
  4. **Ogrzewanie i spalanie:** palnik laboratoryjny, trójnóg z siatką, łyżeczka do spalań.
  5. **Statywy, uchwyty i drobny sprzęt:** statyw na probówki, statyw laboratoryjny, łapa do probówek, szczypce, moździerz, bagietka, szpatułka, korek.
- Do dokładnego odmierzania cieczy wybieraj **cylinder miarowy** lub **pipetę** (nie zlewkę!), a objętość wody odczytuj na wysokości oczu według **dolnego menisku**.
- Każdą substancję stałą nabieraj **szpatułką**, waż na **szkiełku zegarkowym** po wytarowaniu wagi, a gorące naczynia trzymaj **łapą do probówek** lub **szczypcami**.
