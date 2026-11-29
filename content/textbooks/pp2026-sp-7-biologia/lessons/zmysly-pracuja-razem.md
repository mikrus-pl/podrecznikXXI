---
title: "Laboratorium: zmysły pracują razem"
requirements: ["4.4", "1.2"]
minutes: 45
status: szkic
goals:
  - 'zaplanujesz i przeprowadzisz zgodnie z metodą naukową dwa eksperymenty badające współpracę zmysłów,'
  - 'sformułujesz pytanie badawcze, hipotezę, wskażesz próbę kontrolną i badawczą, zapiszesz wyniki w tabeli i wyciągniesz wnioski,'
  - 'wyjaśnisz rolę wzroku, błędnika i receptorów w mięśniach w utrzymywaniu równowagi,'
  - 'wyjaśnisz, dlaczego zmysły smaku i węchu ściśle ze sobą współpracują, i podasz codzienne przykłady integracji zmysłów.'
keywords: [współpraca zmysłów, metoda naukowa, problem badawczy, hipoteza, próba kontrolna, próba badawcza, zmienna, równowaga, błędnik, czucie głębokie, smak, węch, kubki smakowe, nabłonek węchowy]
---

## Czy zmysły kiedykolwiek pracują w pojedynkę?

W poprzednich lekcjach osobno przyglądaliśmy się oku, a osobno uchu. W prawdziwym życiu jednak żaden zmysł nie działa w izolacji! Mózg nieustannie zbiera meldunki z kilku narządów jednocześnie i łączy je w jeden spójny obraz świata – ten proces nazywamy **integracją zmysłów**.

Przekonasz się o tym w dzisiejszym laboratorium. Zamiast wierzyć podręcznikowi na słowo, sprawdzimy to jak prawdziwi badacze – za pomocą dwóch prostych, ale zaskakujących eksperymentów przeprowadzonych zgodnie z **metodą naukową**.

```callout
kind: definicja
title: 'Przypomnienie metody naukowej przed startem'
text: 'Aby wynik eksperymentu był wiarygodny, potrzebujemy jasnego **pytania badawczego**, **hipotezy** (przypuszczalnej odpowiedzi do sprawdzenia), **próby badawczej** i **próby kontrolnej** (różniących się tylko **jedną zmienną**!), starannie utrzymanych **warunków stałych** oraz **kilku powtórzeń**, żeby pojedynczy przypadek nie zafałszował wniosku.'
```

## Eksperyment 1: Rola wzroku w utrzymywaniu równowagi

Wydaje się, że za równowagę odpowiada wyłącznie ucho wewnętrzne (błędnik) i mięśnie nóg. Czy wyłączenie wzroku naprawdę utrudnia stanie na jednej nodze? Sprawdźmy to!

- **Pytanie badawcze:** Czy zmysł wzroku ułatwia utrzymanie równowagi podczas stania na jednej nodze?
- **Hipoteza:** Ograniczenie udziału wzroku (zamknięcie oczu) skraca czas utrzymania równowagi w staniu na jednej nodze.
- **Próba kontrolna:** stanie na wybranej jednej nodze z **otwartymi oczami** (wzrok działa normalnie).
- **Próba badawcza:** stanie na tej samej nodze z **zamkniętymi oczami** (zmysł wzroku jest wyłączony).
- **Zmienna badana (niezależna):** dostępność bodźców wzrokowych (oczy otwarte vs oczy zamknięte).
- **Zmienna mierzona (zależna):** czas utrzymania równowagi w sekundach (do momentu podparcia się drugą stopą, chwycenia oparcia albo otwarcia oczu w próbie badawczej).
- **Warunki stałe:** ta sama wybrana noga (np. prawa), to samo płaskie i twarde podłoże, takie samo obuwie (lub boso/w skarpetkach antypoślizgowych), ręce oparte na biodrach, spokojne otoczenie bez rozpraszania, maksymalny limit czasu pojedynczej próby np. 60 sekund.

```callout
kind: uwaga
title: 'Bezpieczeństwo podczas badania równowagi'
text: 'Eksperyment wykonuj na równej, nieśliskiej podłodze, z dala od ostrych krawędzi ławek i krzeseł. Pracuj w parze: druga osoba trzyma stoper i stoi pół kroku obok, gotowa w razie potrzeby podać dłoń. Jeśli pojawi się zawrót głowy – natychmiast postaw obie stopy na podłodze i przerwij próbę.'
```

```steps
title: Przebieg eksperymentu 1 (praca w parach)
steps:
  - icon: 1️⃣
    title: 'Przygotowanie stanowiska i pozycji'
    text: 'Wybierz nogę, na której będziesz stać we wszystkich próbach. Połóż dłonie na biodrach. Osoba badająca przygotowuje stoper.'
  - icon: 2️⃣
    title: 'Próba kontrolna – oczy otwarte (3 powtórzenia)'
    text: 'Unieś drugą stopę kilka centymetrów nad podłogę, patrz na jeden nieruchomy punkt przed sobą i stój spokojnie. Osoba ze stoperem mierzy czas aż do dotknięcia podłogi drugą nogą (albo zatrzymuje stoper po 60 s). Powtórz 3 razy z krótką przerwą.'
  - icon: 3️⃣
    title: 'Próba badawcza – oczy zamknięte (3 powtórzenia)'
    text: 'Stań na tej samej nodze, unieś drugą stopę, a dopiero potem zamknij oczy – wtedy startuje stoper! Zapisuj czas dla każdego z 3 powtórzeń.'
  - icon: 4️⃣
    title: 'Obliczenie średniej i zamiana ról'
    text: 'Policz średni czas dla obu prób i wpisz wyniki do tabeli. Zamieńcie się rolami, a na koniec porównajcie wyniki w całej klasie.'
done: 'Większa liczba powtórzeń i wyników z całej klasy zwiększa rzetelność badania!'
```

### Tabela wyników – Eksperyment 1 (do zeszytu)

| wariant próby | powtórzenie 1 (s) | powtórzenie 2 (s) | powtórzenie 3 (s) | średni czas (s) |
|---|---|---|---|---|
| **próba kontrolna (oczy otwarte)** | … | … | … | … |
| **próba badawcza (oczy zamknięte)** | … | … | … | … |

### Co mówią wyniki? Wyjaśnienie biologiczne

```scene
model: biologia/zmysly-razem
title: Móżdżek i trzech doradców
caption: 'Model, nie pomiar: kołysanie i czasy są przykładowe – u każdej osoby inne. Przerywana linia oznacza źródło wyłączone albo osłabione.'
height: 480
start: steps
params: { tryb: rownowaga, oczy: otwarte, podloze: twarde, czas: 0, odtwarzaj: false }
controls:
  - { id: odtwarzaj, label: Start stopera, type: toggle, value: false }
  - id: oczy
    label: Oczy
    type: choice
    value: otwarte
    options: [{ value: otwarte, label: otwarte }, { value: zamkniete, label: zamknięte }]
  - id: podloze
    label: Podłoże
    type: choice
    value: twarde
    options: [{ value: twarde, label: twarda podłoga }, { value: poduszka, label: miękka poduszka }]
steps:
  - title: Trzech doradców móżdżku
    text: 'Gdy stoisz na jednej nodze, **móżdżek** cały czas poprawia napięcie mięśni. Informacje dostaje z trzech źródeł: ze **wzroku**, z **błędnika** w uchu wewnętrznym i z **czucia głębokiego** w mięśniach i stawach.'
    state: { oczy: otwarte, podloze: twarde, czas: 0 }
  - title: Próba kontrolna – oczy otwarte
    text: 'Działają wszystkie trzy źródła. Ciało kołysze się tylko trochę – w modelu osoba wytrzymuje cały limit 60 s.'
    state: { oczy: otwarte, podloze: twarde, czas: 60 }
  - title: Próba badawcza – oczy zamknięte
    text: 'Zamknięte oczy wyłączają wzrok (przerywana linia). Kołysanie szybko rośnie i po ok. 27 s osoba podpiera się drugą stopą.'
    state: { oczy: zamkniete, podloze: twarde, czas: 60 }
  - title: Dwie zmienne naraz
    text: 'A gdyby w próbie badawczej zmienić też podłoże? Miękka poduszka osłabia czucie głębokie i czas spada do ok. 6 s. Nie wiadomo już, co skróciło próbę: zamknięte oczy czy poduszka. Dlatego zmieniamy tylko jedną zmienną.'
    state: { oczy: zamkniete, podloze: poduszka, czas: 60 }
  - title: Twoja kolej
    text: 'Włącz stoper i porównaj cztery próby. Co trzeba zostawić bez zmian, żeby zbadać tylko rolę wzroku?'
    state: { oczy: otwarte, podloze: twarde, czas: 0 }
parts:
  - id: mozdzek
    name: Móżdżek
    text: 'Łączy informacje z trzech źródeł i na bieżąco poprawia napięcie mięśni, żeby utrzymać pion.'
  - id: wzrok
    name: Wzrok
    text: 'Oczy widzą pionowe krawędzie ścian i poziom podłogi, więc wykrywają nawet małe przechyły ciała.'
  - id: zrodlo-blednik
    name: Błędnik
    text: 'W uchu wewnętrznym. Rejestruje pochylenie i ruch głowy.'
  - id: zrodlo-czucie
    name: Czucie głębokie
    text: 'Receptory w mięśniach, ścięgnach i stawach mówią, jak zgięta jest kostka i kolano i jak napięte są mięśnie.'
  - id: postac
    name: Osoba na jednej nodze
    text: 'Dłonie na biodrach, druga stopa kilka centymetrów nad podłogą – jak w przebiegu doświadczenia.'
  - id: oko
    name: Oko
    text: 'Otwarte albo zamknięte – to jedyna zmienna, którą zmieniamy w doświadczeniu.'
  - id: blednik
    name: Ucho wewnętrzne
    text: 'Tu leży błędnik – działa tak samo przy otwartych i zamkniętych oczach.'
  - id: czucie-glebokie
    name: Stawy i mięśnie nogi
    text: 'Na miękkiej poduszce przekazują słabszą, mniej pewną informację.'
  - id: podloze
    name: Podłoże
    text: 'Warunek stały: w obu próbach to samo twarde, płaskie podłoże.'
  - id: stoper
    name: Stoper
    text: 'Mierzy czas do podparcia się drugą stopą (zmienna mierzona). Limit próby – 60 s.'
  - id: wykres
    name: Kołysanie ciała
    text: 'Przechył ciała w czasie. Gdy przekroczy żółtą linię, osoba podpiera się drugą stopą.'
```

U zdecydowanej większości osób czas stania na jednej nodze z **zamkniętymi oczami jest znacznie krótszy** niż z oczami otwartymi – a ciało zaczyna się wyraźnie kołysać już po kilku sekundach! To **potwierdza hipotezę**: wzrok odgrywa bardzo ważną rolę w utrzymywaniu równowagi.

Dlaczego tak się dzieje? **Móżdżek** na bieżąco utrzymuje pion ciała, korzystając aż z **trzech współpracujących źródeł danych**:
1. **błędnika** w uchu wewnętrznym (rejestruje pochylenie i ruch głowy),
2. **receptorów czucia głębokiego** w mięśniach, ścięgnach i stawach (informują, jak bardzo zgięta jest kostka i kolano oraz jak mocno napięte są mięśnie),
3. **zmysłu wzroku**, który widzi pionowe krawędzie ścian i poziom podłogi, dzięki czemu wykrywa nawet minimalne przechyły ciała.

Gdy zamykasz oczy, móżdżek traci jednego z trzech „doradców” – musi radzić sobie wyłącznie na podstawie sygnałów z błędnika i mięśni, co jest znacznie trudniejsze.

## Eksperyment 2: Współpraca smaku i węchu

Dlaczego podczas mocnego kataru ulubiona zupa pomidorowa albo szarlotka smakują prawie jak bezbarwna papka? Przetestujmy w pracowni lub w domu, ile potrafi sam język bez wsparcia nosa!

- **Pytanie badawcze:** Czy zmysł węchu jest niezbędny do dokładnego rozpoznawania smaku pokarmów?
- **Hipoteza:** Wyłączenie węchu (szczelne zatkanie nosa) wyraźnie utrudnia rozpoznanie pokarmów o zbliżonej twardości i wilgotności.
- **Materiały:** pokrojone w identyczne małe kostki (ok. 1 cm) obrane ze skórki kawałki **jabłka, gruszki i surowego ziemniaka** (alternatywnie: żelki owocowe o dokładnie takim samym kształcie, np. o smaku cytryny, maliny i pomarańczy), czyste wykałaczki, kubek czystej wody dla badanej osoby, opaska na oczy (lub szczelnie zamknięte oczy).
- **Próba badawcza:** badana osoba ma zamknięte oczy i **szczelnie zatkany palcami nos** – próbuje kolejno kostek i podaje nazwę produktu.
- **Próba kontrolna:** ta sama osoba ma zamknięte oczy, ale **odetkany nos** – próbuje tych samych produktów (w zmienionej kolejności!).
- **Zmienna badana (niezależna):** udział zmysłu węchu (nos zatkany vs nos odetkany).
- **Warunki stałe:** brak podglądania wzrokiem, jednakowa wielkość, kształt i temperatura kostek, przepłukiwanie ust czystą wodą po każdej próbce, ta sama osoba badana.

```callout
kind: uwaga
title: 'Higiena i alergie – absolutna podstawa!'
text: 'Przed rozpoczęciem umyj dokładnie ręce oraz owoce i warzywa. Każdy kawałek podawaj na nowej, czystej wykałaczce. **Zawsze zapytaj osobę badaną o alergie pokarmowe** – nigdy nie podawaj nikomu produktu, na który może mieć uczulenie! Kostki surowego ziemniaka powinny być małe, świeże, bez zielonych fragmentów i dobrze obrane.'
```

### Tabela wyników – Eksperyment 2 (do zeszytu)

| nr próbki | podany produkt (tajny dla badanej osoby) | odpowiedź z zatkanym nosem (próba badawcza) | odpowiedź z odetkanym nosem (próba kontrolna) |
|---|---|---|---|
| 1 | np. jabłko | … | … |
| 2 | np. gruszka | … | … |
| 3 | np. surowy ziemniak | … | … |

### Co mówią wyniki? Wyjaśnienie biologiczne

```scene
model: biologia/zmysly-razem
title: Smak i węch pracują razem
caption: 'Przekrój głowy z boku – schemat. Fioletowe kropki to lotne cząsteczki zapachowe. Profile smaków są orientacyjne.'
height: 480
start: steps
params: { tryb: smak, pokarm: jablko, nos: otwarty }
controls:
  - id: pokarm
    label: Kęs
    type: choice
    value: jablko
    options: [{ value: jablko, label: jabłko }, { value: gruszka, label: gruszka }, { value: ziemniak, label: surowy ziemniak }]
  - id: nos
    label: Nos
    type: choice
    value: otwarty
    options: [{ value: otwarty, label: odetkany }, { value: zatkany, label: zatkany }]
steps:
  - title: Kęs na języku
    text: 'Na języku leży kostka jabłka. **Kubki smakowe** rozpoznają tylko pięć smaków podstawowych – w jabłku słodki i kwaśny.'
    state: { pokarm: jablko, nos: otwarty }
    focus: jezyk
  - title: Zapach idzie od tyłu
    text: 'Podczas żucia z jedzenia uwalniają się lotne **cząsteczki zapachowe** (fioletowe). Z wydychanym powietrzem wędrują od tyłu gardła w górę, do jamy nosowej.'
    state: { pokarm: jablko, nos: otwarty }
    focus: czasteczki
  - title: Nabłonek węchowy
    text: 'Na sklepieniu jamy nosowej leży **nabłonek węchowy**. Cząsteczki pobudzają go i biegną impulsy do mózgu. Mózg łączy smak z zapachem: „To jabłko!”.'
    state: { pokarm: jablko, nos: otwarty }
    focus: nablonek-wechowy
  - title: Zatkany nos
    text: 'Zatykamy nos. Powietrze przestaje płynąć przez jamę nosową, więc cząsteczki nie docierają do nabłonka. Zostaje sam smak z języka – słodko-kwaśny. Jabłko czy gruszka?'
    state: { pokarm: jablko, nos: zatkany }
  - title: Surowy ziemniak
    text: 'Surowy ziemniak przy zatkanym nosie prawie nie ma smaku – język czuje najwyżej lekką słodycz. Dlatego łatwo go pomylić z owocem.'
    state: { pokarm: ziemniak, nos: zatkany }
  - title: Twoja kolej
    text: 'Wybieraj kęsy i zatykaj nos. Które produkty sam język odróżnia słabo? Co zmienia się po odetkaniu nosa?'
    state: { pokarm: gruszka, nos: otwarty }
parts:
  - id: jezyk
    name: Język
    text: 'Kubki smakowe rozpoznają tylko 5 smaków podstawowych: słodki, słony, kwaśny, gorzki i umami.'
  - id: kes
    name: Kęs jedzenia
    text: 'Jabłko, gruszka albo surowy ziemniak – pokrojone w jednakowe kostki.'
  - id: jama-ustna
    name: Jama ustna
    text: 'Tu żujemy jedzenie i uwalniamy z niego cząsteczki smakowe i zapachowe.'
  - id: gardlo
    name: Gardło
    text: 'Łączy jamę ustną z jamą nosową – tędy cząsteczki zapachowe wędrują w górę.'
  - id: jama-nosowa
    name: Jama nosowa
    text: 'Przepływa przez nią powietrze. Przy zatkanym nosie lub katarze przepływ ustaje.'
  - id: nablonek-wechowy
    name: Nabłonek węchowy
    text: 'Receptory węchu na sklepieniu jamy nosowej. Rozróżniają tysiące zapachów.'
  - id: czasteczki
    name: Cząsteczki zapachowe
    text: 'Lotne cząsteczki z jedzenia. Dzięki nim rozpoznajemy aromat – „smak jabłka” to w dużej mierze zapach.'
  - id: sygnal-nos
    name: Sygnał z nosa
    text: 'Informacja z nabłonka węchowego. Przy zatkanym nosie jej brak.'
  - id: sygnal-jezyk
    name: Sygnał z języka
    text: 'Informacja z kubków smakowych – tylko smaki podstawowe.'
  - id: smaki
    name: Pięć smaków podstawowych
    text: 'Tyle rozróżnia język. Nie ma osobnego receptora „smaku jabłka”.'
  - id: mozg
    name: Mózg
    text: 'Łączy smak z języka i zapach z nosa w pełny aromat.'
```

Z zatkanym nosem i zamkniętymi oczami zaskakująco wiele osób myli jabłko z gruszką, a czasem nawet z surowym ziemniakiem – czują jedynie lekką słodycz albo wilgotną chrupkość! Wystarczy jednak puścić nos (lub wziąć wdech podczas żucia), a wyraźny aromat natychmiast zdradza, co znajduje się w ustach. **Wniosek:** to, co potocznie nazywamy „smakiem” jedzenia, jest w ogromnej mierze wspólnym dziełem **smaku i węchu**.

Dlaczego tak jest? **Kubki smakowe** na języku rozpoznają wyłącznie **pięć podstawowych smaków**: **słodki, słony, kwaśny, gorzki i umami** (smak mięsnego bulionu i dojrzałych pomidorów). Nie istnieje osobny receptor „smaku truskawki”, „smaku jabłka” ani „smaku cynamonu”! Podczas gryzienia z jedzenia uwalniają się lotne cząsteczki zapachowe, które wędrują od tyłu gardła w górę do **nabłonka węchowego** w jamie nosowej. Dopiero połączenie informacji z języka i z nosa tworzy w mózgu pełnię aromatu. Podczas kataru obrzęk i śluz blokują drogę cząsteczkom zapachowym – dlatego jedzenie traci swój charakter.

## Zmysły współpracują w każdej minucie życia

Eksperymenty laboratoryjne pokazują tylko wycinek codziennej pracy mózgu. Zobacz, jak wiele zmysłów gra w jednej drużynie w zupełnie zwykłych sytuacjach:

| sytuacja z życia | współpracujące zmysły | co zyskujemy dzięki ich współpracy? |
|---|---|---|
| **przechodzenie przez ulicę** | wzrok + słuch + równowaga | oczy oceniają odległość i prędkość aut, uszy ostrzegają przed pojazdem zza zakrętu lub karetką, a równowaga pozwala pewnie ruszyć |
| **jazda na rowerze lub gra w siatkówkę** | wzrok + równowaga (błędnik) + czucie głębokie + dotyk | precyzyjne ocenienie lotu piłki lub toru jazdy, utrzymanie pionu i wyczucie nacisku dłoni na kierownicę lub piłkę |
| **gotowanie i ocena świeżości jedzenia** | wzrok + węch + smak + dotyk (temperatura, konsystencja) | rozpoznanie, czy produkt nie jest zepsuty (np. kwaśny zapach mleka, pleśń, temperatura gorącej zupy chroniąca przed oparzeniem) |
| **rozmowa na głośnej przerwie** | słuch + wzrok | uszy wyłapują słowa, a oczy obserwują ruch warg i mimikę rozmówcy, co ułatwia zrozumienie wypowiedzi w hałasie |

```callout
kind: wskazowka
title: 'Dlaczego w Eksperymencie 2 zasłaniamy też oczy?'
text: 'Gdyby badana osoba widziała kolor i fakturę kostek, mózg natychmiast skorzystałby ze **wzroku** („żółte i chrupiące – to na pewno jabłko!”). Zasłonięcie oczu jest więc kluczowym **warunkiem stałym**, który izoluje badaną zmienną – pozwala sprawdzić wyłącznie rolę węchu.'
```

## Poćwicz i przeanalizuj badania

```match
title: Połącz codzienną sytuację z głównym zestawem współpracujących zmysłów
pairs:
  - { left: 'rozpoznanie aromatu świeżej szarlotki z cynamonem', right: 'smak + węch' }
  - { left: 'przejście wąskim krawężnikiem bez zachwiania się', right: 'wzrok + równowaga (błędnik) + czucie głębokie' }
  - { left: 'bezpieczne przejście przez ruchliwe skrzyżowanie', right: 'wzrok + słuch + równowaga' }
  - { left: 'sprawdzenie, czy zupa na talerzu nie jest zbyt gorąca i dobrze doprawiona', right: 'dotyk (temperatura) + węch + smak' }
  - { left: 'zrozumienie kolegi na hałaśliwym korytarzu', right: 'słuch + wzrok (ruch warg i mimika)' }
```

```reveal
title: 'Zadanie 1 – znajdź błąd metodologiczny!'
prompt: 'Marek chciał sprawdzić rolę wzroku w utrzymywaniu równowagi. W próbie kontrolnej stał z otwartymi oczami boso na płaskiej podłodze na prawej nodze przez 45 sekund. W próbie badawczej zamknął oczy, stanął na miękkiej poduszce na lewej nodze i wytrzymał 6 sekund. Stwierdził, że udowodnił rolę wzroku. Jakie dwa błędy popełnił Marek i jak należy je poprawić?'
hint: 'Przypomnij sobie żelazną zasadę metody naukowej: ile zmiennych wolno zmienić między próbą kontrolną a badawczą?'
answer: 'Marek zmienił **aż trzy zmienne naraz** zamiast jednej! Poza zamknięciem oczu zmienił także **podłoże** (twarda podłoga vs miękka poduszka) oraz **nogę** (prawa vs lewa). Dodatkowo wykonał tylko jedno powtórzenie. Aby badanie było rzetelne, musi w obu próbach stać na **tej samej nodze** i na **tym samym podłożu**, zmieniając wyłącznie otwarcie/zamknięcie oczu, oraz powtórzyć pomiar co najmniej 3 razy.'
```

```reveal
title: 'Zadanie 2 – dlaczego w Eksperymencie 2 zmieniamy kolejność kostek i płuczemy usta wodą?'
prompt: 'Wyjaśnij, w jaki sposób dwa proste zabiegi – zmiana kolejności podawania produktów między próbą z zatkanym i odetkanym nosem oraz przepłukiwanie ust wodą – podnoszą rzetelność wyników Eksperymentu 2.'
hint: 'Pomyśl, co mogłaby zapamiętać badana osoba i co mogłoby zostać na języku po poprzedniej próbce.'
answer: '1) **Zmiana kolejności** zapobiega zgadywaniu z pamięci („w pierwszej rundzie drugie było jabłko, więc teraz pewnie też”). 2) **Przepłukiwanie ust wodą** usuwa resztki soku i cząsteczek poprzedniego produktu z kubków smakowych, dzięki czemu poprzedni smak nie miesza się z kolejną próbką.'
```

## Sprawdź się

```quiz
title: 'Laboratorium współpracy zmysłów – pięć pytań'
questions:
  - question: 'Co jest próbą kontrolną w eksperymencie badającym rolę wzroku w staniu na jednej nodze?'
    options:
      - text: 'Stanie na wybranej jednej nodze z otwartymi oczami.'
        correct: true
      - text: 'Stanie na tej samej nodze z zamkniętymi oczami.'
        feedback: 'Zamknięcie oczu (wyłączenie wzroku) to badany czynnik – czyli próba badawcza.'
      - text: 'Stanie na obu nogach z zamkniętymi oczami.'
        feedback: 'Stanie na obu nogach zmienia pozycję ciała i nie pozwala porównać wpływu samego wzroku na stanie na jednej nodze.'
    explanation: 'Próba kontrolna pokazuje wynik w normalnych warunkach (otwarte oczy), z którym porównujemy próbę badawczą (zamknięte oczy).'
  - question: 'Które trzy źródła informacji na bieżąco łączy móżdżek, aby utrzymać równowagę podczas stania na jednej nodze?'
    options:
      - text: 'błędnik w uchu wewnętrznym, wzrok oraz receptory czucia głębokiego w mięśniach i stawach'
        correct: true
      - text: 'kubki smakowe, nabłonek węchowy oraz ślimak'
        feedback: 'Smak, węch i ślimak (słuch) nie biorą bezpośredniego udziału w utrzymywaniu równowagi.'
      - text: 'wyłącznie błędnik – oczy i mięśnie nie przesyłają informacji o położeniu ciała'
        feedback: 'Eksperyment wyraźnie dowodzi, że wyłączenie wzroku skraca czas utrzymania równowagi – więc oczy aktywnie wspierają błędnik!'
    explanation: 'Równowaga to wspólne dzieło błędnika, wzroku i receptorów w mięśniach oraz stawach, koordynowane przez móżdżek.'
  - question: 'Dlaczego podczas silnego kataru wiele potraw wydaje się „bez smaku”?'
    options:
      - text: 'Zablokowanie nosa utrudnia dotarcie lotnych cząsteczek zapachowych do nabłonka węchowego, więc odbieramy głównie 5 podstawowych smaków z języka bez bogatego aromatu.'
        correct: true
      - text: 'Wirusy przeziębienia niszczą na zawsze wszystkie kubki smakowe na języku.'
        feedback: 'Kubki smakowe działają w czasie kataru (wciąż czuć np. słoność lub słodycz), brakuje przede wszystkim udziału węchu.'
      - text: 'Podczas kataru język przestaje wydzielać ślinę.'
        feedback: 'Ślinianki pracują normalnie – główną przyczyną jest obrzęk i śluz blokujący nabłonek węchowy w nosie.'
    explanation: 'Pełnia aromatu jedzenia powstaje ze współpracy kubków smakowych języka (5 smaków podstawowych) i nabłonka węchowego w nosie.'
  - question: 'Ile podstawowych smaków rozpoznają kubki smakowe na języku człowieka?'
    options:
      - text: '5 (słodki, słony, kwaśny, gorzki, umami)'
        correct: true
      - text: '2 (słodki i słony)'
        feedback: 'Język rozróżnia znacznie więcej niż dwa smaki – także kwaśny, gorzki i umami.'
      - text: 'ponad 100 różnych smaków owoców i przypraw'
        feedback: 'Za rozróżnianie setek aromatów owoców i przypraw odpowiada zmysł węchu, a nie same kubki smakowe!'
    explanation: 'Kubki smakowe rozpoznają pięć smaków podstawowych: słodki, słony, kwaśny, gorzki i umami.'
  - question: 'Zaznacz WSZYSTKIE działania, które podnoszą rzetelność (wiarygodność) eksperymentu biologicznego.'
    multiple: true
    options:
      - { text: 'Zmienianie tylko jednej zmiennej między próbą kontrolną a badawczą.', correct: true }
      - { text: 'Wykonanie kilku powtórzeń pomiaru i obliczenie średniej.', correct: true }
      - { text: 'Zapisywanie na bieżąco dokładnych wyników w przygotowanej tabeli.', correct: true }
      - { text: 'Zmienianie jednocześnie trzech warunków, żeby badanie poszło szybciej.', feedback: 'Zmiana kilku warunków naraz uniemożliwia ustalenie, który z nich wywołał obserwowany skutek!' }
```

## Podsumowanie

- Zmysły stale **współpracują ze sobą**, a mózg scala ich sygnały w jeden spójny obraz świata.
- W utrzymywaniu **równowagi** współdziałają: **wzrok**, **błędnik** w uchu wewnętrznym oraz **receptory czucia głębokiego** w mięśniach i stawach (koordynowane przez móżdżek) – dlatego zamknięcie oczu skraca czas stania na jednej nodze.
- Odczuwanie bogatego „smaku” jedzenia to wynik współpracy **kubków smakowych języka** (5 smaków podstawowych: słodki, słony, kwaśny, gorzki, umami) oraz **nabłonka węchowego w nosie** – dlatego zatkanie nosa lub katar utrudnia rozpoznanie pokarmów.
- Rzetelny eksperyment wymaga jasnego pytania badawczego, hipotezy, **próby kontrolnej i badawczej** różniących się **jedną zmienną**, warunków stałych, powtórzeń i starannego zapisu wyników.
- Współpraca zmysłów pomaga w codziennym życiu – m.in. podczas przechodzenia przez ulicę, uprawiania sportu i gotowania.
