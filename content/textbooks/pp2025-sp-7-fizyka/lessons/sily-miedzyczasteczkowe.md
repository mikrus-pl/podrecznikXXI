---
title: "Cząsteczki się przyciągają: krople, menisk i napięcie powierzchniowe"
requirements: ["V.8"]
minutes: 45
status: szkic
goals:
  - podasz przykłady, które pokazują, że cząsteczki się przyciągają, i odróżnisz spójność od przylegania,
  - wyjaśnisz, skąd się bierze napięcie powierzchniowe i dlaczego krople są okrągłe,
  - wyjaśnisz, dlaczego woda w szklanej rurce tworzy menisk wklęsły, a rtęć – wypukły,
  - wymienisz zjawiska z codziennego życia, w których widać siły międzycząsteczkowe.
keywords: [siły międzycząsteczkowe, spójność, przyleganie, napięcie powierzchniowe, kropla, menisk, włoskowatość, zjawisko kapilarne]
---

## Spinacz na wodzie

Nalej wody do miseczki. Połóż na wodzie kawałek bibułki, a na bibułce – stalowy spinacz. Po chwili bibułka nasiąknie i opadnie na dno, a spinacz… zostanie na powierzchni.

To dziwne. Stal ma gęstość prawie 8 razy większą niż woda, a przecież na lekcji o gęstości ustaliliśmy, że ciało gęstsze od wody tonie. Coś trzyma spinacz na powierzchni.

Wystarczy jedna kropla płynu do mycia naczyń dodana z boku miseczki – i spinacz od razu opada na dno. Żeby to wyjaśnić, zajrzyjmy najpierw do wnętrza wody.

## Cząsteczki się przyciągają

Każda substancja składa się z drobin – cząsteczek albo atomów. Kilka codziennych obserwacji pokazuje, że te drobiny się przyciągają.

```steps
title: Ślady przyciągania
steps:
  - icon: 🪵
    text: 'Żeby złamać patyk albo rozerwać nitkę, trzeba użyć siły. Ciało stałe trzyma kształt, bo jego cząsteczki trzymają się razem.'
  - icon: 🚰
    text: 'Kropla wody wisi chwilę na kranie, zanim spadnie. Cząsteczki wody trzymają się siebie nawzajem i metalu kranu.'
  - icon: 🪟
    text: 'Dwie mokre szklane płytki trudno od siebie oderwać. Woda między nimi przyciąga obie płytki.'
  - icon: 🧩
    text: 'Te siły działają tylko na bardzo małe odległości – rzędu rozmiarów cząsteczek. Dlatego dwóch kawałków stłuczonego kubka nie skleisz, przykładając je do siebie: nie zbliżysz ich aż tak w wielu miejscach naraz.'
done: Dalej
```

```callout
kind: definicja
title: Siły międzycząsteczkowe
text: '**Siły międzycząsteczkowe** to siły, którymi przyciągają się drobiny leżące bardzo blisko siebie. **Spójność** to przyciąganie drobin tej samej substancji (woda–woda). **Przyleganie** to przyciąganie drobin różnych substancji (woda–szkło, klej–papier, kreda–tablica).'
```

## Skąd się bierze napięcie powierzchniowe?

Popatrz na wodę w ogromnym powiększeniu i porównaj dwie cząsteczki: jedną w głębi i jedną na samej powierzchni.

```scene
model: fizyka/sily-miedzyczasteczkowe
title: Cząsteczka w głębi i na powierzchni
caption: 'Kulki to cząsteczki wody (ogromne powiększenie, układ uproszczony). Żółte strzałki to przyciąganie przez najbliższych sąsiadów, różowa – ich wypadkowa. Kliknij dowolną cząsteczkę, żeby zobaczyć działające na nią siły.'
height: 440
params: { tryb: czasteczki, wybrana: srodek, blona: false }
controls:
  - { id: blona, label: Pokaż warstwę powierzchniową, type: toggle, value: false }
steps:
  - title: W głębi wody
    text: 'Wybrana cząsteczka jest w głębi. Sąsiedzi przyciągają ją z każdej strony – z góry, z dołu i z boków – tak samo mocno. Te siły się równoważą: wypadkowa jest bliska zeru.'
    state: { wybrana: srodek, blona: false }
    focus: srodek
  - title: Na powierzchni
    text: 'Cząsteczka na powierzchni ma sąsiadów tylko z boków i od dołu. Nad nią jest powietrze – jego cząsteczek jest bardzo mało i są daleko. Wypadkowa przyciągania ciągnie ją **w głąb wody**.'
    state: { wybrana: powierzchnia, blona: false }
    focus: wypadkowa
  - title: Napięta błona
    text: 'Tak jest z każdą cząsteczką powierzchni. Cała warstwa powierzchniowa jest ściągana w głąb wody i napięta jak cienka, sprężysta błona. To zjawisko nazywamy **napięciem powierzchniowym**.'
    state: { wybrana: powierzchnia, blona: true }
    focus: blona
  - title: Twoja kolej
    text: 'Kliknij kilka cząsteczek – w głębi i przy powierzchni. Gdzie wypadkowa jest duża, a gdzie prawie znika?'
    state: { wybrana: srodek, blona: false }
parts:
  - id: srodek
    name: Cząsteczka w głębi
    text: 'Otoczona sąsiadami ze wszystkich stron. Przyciąganie się równoważy.'
  - id: powierzchnia
    name: Cząsteczka na powierzchni
    text: 'Ma sąsiadów tylko z boków i od dołu. Wypadkowa ciągnie ją w głąb cieczy.'
  - id: sily
    name: Przyciąganie sąsiadów
    text: 'Każda żółta strzałka to przyciąganie przez jednego najbliższego sąsiada.'
  - id: wypadkowa
    name: Wypadkowa
    text: 'Suma wszystkich sił przyciągania działających na wybraną cząsteczkę.'
  - id: blona
    name: Warstwa powierzchniowa
    text: 'Cząsteczki powierzchni ściągane w głąb wody. Razem tworzą jakby napiętą błonę.'
  - id: powietrze
    name: Powietrze
    text: 'Cząsteczki powietrza są daleko od siebie i od wody, więc prawie nie przyciągają cząsteczek powierzchni.'
```

```callout
kind: definicja
title: Napięcie powierzchniowe
text: '**Napięcie powierzchniowe** to zjawisko, w którym powierzchnia cieczy zachowuje się jak napięta, sprężysta błona. Powstaje, bo cząsteczki przy powierzchni są przyciągane przez sąsiadów w głąb cieczy.'
```

Teraz wiadomo, co trzyma spinacz na wodzie. Naciska on na powierzchnię i lekko ją ugina – jak kulka położona na trampolinie. Napięta „błona” wody nie pęka i podtrzymuje go od dołu. Płyn do naczyń osłabia przyciąganie cząsteczek na powierzchni: błona słabnie i spinacz tonie.

Tak samo po stawie chodzą **nartniki**. Ich długie, cienkie nogi pokryte włoskami tylko uginają powierzchnię wody, ale jej nie przebijają.

## Dlaczego krople są okrągłe?

Napięta powierzchnia „chce” być jak najmniejsza – tak jak rozciągnięta gumka chce się skurczyć. Ze wszystkich brył o tej samej objętości najmniejszą powierzchnię ma **kula**. Dlatego mała kropla w powietrzu jest kulista.

```scene
model: fizyka/sily-miedzyczasteczkowe
title: Ta sama kropla na różnych podłożach
caption: 'Wszystkie krople mają tę samą objętość. Żółte strzałki to spójność (woda–woda), zielona – przyleganie (woda–podłoże); ich długości tylko porównują siły. Wybierz podłoże przyciskiem pod sceną i dodaj płyn do naczyń.'
height: 420
params: { tryb: kropla, podloze: lisc, plyn: false }
controls:
  - id: podloze
    label: Podłoże
    type: choice
    options: [{ value: lisc, label: liść z woskowym nalotem }, { value: szklo, label: czysta szyba }]
  - { id: plyn, label: Dodaj płyn do naczyń, type: toggle, value: false }
steps:
  - title: Kropla w powietrzu
    text: 'Mała kropla w powietrzu jest kulą: napięcie powierzchniowe ściąga jej powierzchnię do najmniejszej możliwej.'
    state: { podloze: lisc, plyn: false }
    focus: kula
  - title: Kropla na liściu
    text: 'Liść kapusty albo lotosu ma woskowy nalot. Woda słabo do niego przylega, a spójność trzyma kroplę razem – kropla jest prawie kulista i łatwo się stacza.'
    state: { podloze: lisc, plyn: false }
    focus: kropla
  - title: Kropla na szybie
    text: 'Woda silnie przylega do czystego szkła. Przyleganie rozciąga kroplę po szybie – ta sama kropla jest płaska i szeroka.'
    state: { podloze: szklo, plyn: false }
    focus: przyleganie
  - title: Woda z płynem do naczyń
    text: 'Płyn do naczyń osłabia napięcie powierzchniowe. Krople się spłaszczają, a woda lepiej rozpływa się po talerzu i wnika w zabrudzenia. Dlatego woda z płynem lepiej myje.'
    state: { podloze: szklo, plyn: true }
    focus: kropla
parts:
  - id: kropla
    name: Kropla na podłożu
    text: 'Jej kształt zależy od tego, co jest silniejsze: spójność wody czy przyleganie wody do podłoża.'
  - id: spojnosc
    name: Spójność
    text: 'Przyciąganie cząsteczek wody przez inne cząsteczki wody. Trzyma kroplę razem.'
  - id: przyleganie
    name: Przyleganie
    text: 'Przyciąganie cząsteczek wody przez cząsteczki podłoża. Rozciąga kroplę po powierzchni.'
  - id: podloze
    name: Podłoże
    text: 'Liść z woskowym nalotem albo czysta szyba.'
  - id: kula
    name: Kropla w powietrzu
    text: 'Kula – bryła o najmniejszej powierzchni przy danej objętości.'
```

## Menisk i woda w cienkich rurkach

Na lekcji o odczytywaniu przyrządów widzieliśmy, że powierzchnia wody w menzurce nie jest płaska – przy ściankach wody jest wyżej. Ta zakrzywiona powierzchnia to **menisk**. Teraz wiadomo, skąd się bierze.

```scene
model: fizyka/sily-miedzyczasteczkowe
title: Woda i rtęć w szklanych rurkach
caption: 'Cienkie szklane rurki stoją w naczyniach z wodą i z rtęcią. Suwak zmienia promień rurki. Rurki narysowano szerzej, niż są naprawdę; wysokości słupków odpowiadają prawdziwym wartościom w milimetrach.'
height: 440
params: { tryb: menisk, r: 0.5 }
controls:
  - { id: r, label: Promień rurki, type: slider, min: 0.25, max: 2, step: 0.25, value: 0.5, unit: mm }
steps:
  - title: Menisk wklęsły
    text: 'Woda silnie przylega do szkła – silniej, niż jej cząsteczki przyciągają się nawzajem. Przy ściankach woda „wspina się” w górę. Menisk jest **wklęsły**.'
    state: { r: 0.5 }
    focus: menisk-wklesly
  - title: Woda w cienkiej rurce
    text: 'W cienkiej rurce woda podnosi się wyżej niż w naczyniu: przy promieniu 0,5 mm o około 3 cm. To **włoskowatość** (zjawisko kapilarne).'
    state: { r: 0.5 }
    focus: woda
  - title: Im cieńsza, tym wyżej
    text: 'Przy promieniu 0,25 mm woda podnosi się już o około 6 cm, a przy 2 mm – tylko o niecały centymetr. Im cieńsza rurka, tym wyżej sięga woda.'
    state: { r: 0.25 }
    focus: woda
  - title: Rtęć – odwrotnie
    text: 'Cząsteczki rtęci przyciągają się nawzajem mocniej, niż rtęć przylega do szkła. Menisk jest **wypukły**, a słupek w rurce opada **poniżej** poziomu w naczyniu.'
    state: { r: 0.5 }
    focus: menisk-wypukly
parts:
  - id: woda
    name: Woda w rurce
    text: 'Podnosi się powyżej poziomu w naczyniu – tym wyżej, im cieńsza rurka.'
  - id: rtec
    name: Rtęć w rurce
    text: 'Opada poniżej poziomu w naczyniu. Rtęć jest trująca – w szkole oglądamy ją tylko na rysunku.'
  - id: menisk-wklesly
    name: Menisk wklęsły
    text: 'Przyleganie do szkła silniejsze niż spójność cieczy (woda).'
  - id: menisk-wypukly
    name: Menisk wypukły
    text: 'Spójność cieczy silniejsza niż przyleganie do szkła (rtęć).'
  - id: rurka
    name: Szklana rurka
    text: 'Cienka rurka nazywa się kapilarą (od łacińskiego słowa „włos”).'
```

```callout
kind: zapamietaj
title: Spójność czy przyleganie?
text: 'Gdy **przyleganie** cieczy do ścianek jest silniejsze niż **spójność** cieczy, menisk jest wklęsły, ciecz zwilża ścianki i wznosi się w cienkich rurkach (woda w szkle). Gdy silniejsza jest spójność, menisk jest wypukły, a ciecz w cienkiej rurce opada (rtęć w szkle).'
```

Z powodu menisku przy odczycie menzurki patrzymy na **dno** wklęsłej powierzchni – przypomnij sobie lekcję [Jak odczytać przyrząd?](/lekcja/pp2025-sp-7-fizyka/zakres-i-dzialka).

## Siły międzycząsteczkowe wokół nas

```match
title: Połącz zjawisko z wyjaśnieniem
pairs:
  - { left: ręcznik papierowy wciąga rozlaną wodę, right: 'włoskowatość – woda wspina się w cienkich szczelinach między włóknami' }
  - { left: nartnik chodzi po stawie, right: 'napięcie powierzchniowe – powierzchnia wody działa jak sprężysta błona' }
  - { left: zamek z mokrego piasku trzyma kształt, right: 'woda między ziarnami przylega do nich i je łączy' }
  - { left: rosa ma kształt kulek na liściach, right: 'krople przybierają kształt o najmniejszej powierzchni' }
  - { left: klej łączy dwie kartki, right: 'przyleganie kleju do papieru' }
```

Siły międzycząsteczkowe widać też w bańkach mydlanych (cienka błona wody z mydłem), w kredzie, która zostawia ślad na tablicy (przyleganie), i w glebie, w której woda przesuwa się w cienkich szczelinach między grudkami.

## Doświadczenia do domu

```steps
title: Trzy proste doświadczenia
steps:
  - icon: 🪙
    title: Ile kropel zmieści się na monecie?
    text: 'Połóż monetę na talerzyku. Zakraplaczem albo słomką kapnij na nią po kropli wody i licz. Woda tworzy wypukłą „kopułkę”, zanim się przeleje – trzyma ją napięcie powierzchniowe. Powtórz z wodą z kroplą płynu do naczyń. Kiedy kropel jest więcej?'
  - icon: 🧂
    title: Uciekający pieprz
    text: 'Posyp powierzchnię wody w talerzu pieprzem. Dotknij środka palcem umoczonym w płynie do naczyń. Płyn osłabia napięcie powierzchniowe w środku, a napięta powierzchnia dookoła odciąga pieprz do brzegów.'
  - icon: 🧻
    title: Wspinająca się woda
    text: 'Zabarw wodę w szklance farbką. Zanurz w niej koniec paska ręcznika papierowego. Obserwuj, jak barwna woda wędruje w górę paska – to włoskowatość.'
  - title: Bezpieczeństwo
    text: 'Wody z płynem do naczyń nie pij. Po doświadczeniach umyj ręce i wytrzyj rozlaną wodę.'
done: Do dzieła
```

## Sprawdź się

```quiz
title: Siły międzycząsteczkowe
questions:
  - question: 'Jak nazywamy przyciąganie się cząsteczek tej samej substancji, np. wody i wody?'
    options:
      - text: 'spójność'
        correct: true
      - text: 'przyleganie'
        feedback: 'Przyleganie to przyciąganie cząsteczek **różnych** substancji, np. wody i szkła.'
      - text: 'napięcie powierzchniowe'
        feedback: 'Napięcie powierzchniowe to skutek przyciągania cząsteczek, a nie nazwa samego przyciągania.'
  - question: 'Dlaczego cząsteczka na powierzchni wody jest wciągana w głąb cieczy?'
    options:
      - text: 'bo sąsiadów, którzy ją przyciągają, ma tylko z boków i od dołu'
        correct: true
      - text: 'bo przyciąga ją Ziemia'
        feedback: 'Ziemia przyciąga każdą cząsteczkę wody tak samo. Tu chodzi o przyciąganie przez sąsiednie cząsteczki.'
      - text: 'bo powietrze naciska na nią mocniej niż woda'
        feedback: 'Cząsteczek powietrza nad wodą jest mało i są daleko. W głąb ciągną ją sąsiednie cząsteczki wody.'
  - question: 'Dlaczego mała kropla deszczu ma kształt kuli?'
    options:
      - text: 'bo napięcie powierzchniowe zmniejsza jej powierzchnię, a kula ma najmniejszą powierzchnię przy danej objętości'
        correct: true
      - text: 'bo spada i opór powietrza ją zaokrągla'
        feedback: 'Kropla na liściu też jest prawie kulista, choć nie spada. Kształt nadaje jej napięcie powierzchniowe.'
      - text: 'bo woda jest cięższa od powietrza'
        feedback: 'To wyjaśnia, dlaczego kropla spada, a nie dlaczego jest okrągła.'
  - question: 'Woda w szklanej rurce ma menisk wklęsły. Co to mówi o siłach?'
    options:
      - text: 'przyleganie wody do szkła jest silniejsze niż spójność wody'
        correct: true
      - text: 'spójność wody jest silniejsza niż przyleganie do szkła'
        feedback: 'Tak jest w przypadku rtęci – wtedy menisk jest wypukły.'
      - text: 'woda i szkło się nie przyciągają'
        feedback: 'Przyciągają się, i to mocno – dlatego woda „wspina się” po ściankach rurki.'
  - question: 'Dlaczego stalowy spinacz tonie, gdy do wody doda się płynu do naczyń?'
    options:
      - text: 'bo płyn osłabia napięcie powierzchniowe i powierzchnia przestaje go utrzymywać'
        correct: true
      - text: 'bo płyn zwiększa gęstość wody'
        feedback: 'Gdyby gęstość wody wzrosła, ciałom byłoby łatwiej pływać. Liczy się osłabienie napięcia powierzchniowego.'
      - text: 'bo płyn rozpuszcza spinacz'
        feedback: 'Spinacz zostaje cały. Zmienia się tylko powierzchnia wody.'
  - question: 'W której rurce woda podniesie się najwyżej?'
    options:
      - text: 'w najcieńszej'
        correct: true
      - text: 'w najszerszej'
        feedback: 'W szerokiej rurce podniesienie jest najmniejsze. Im cieńsza rurka, tym wyżej wchodzi woda.'
      - text: 'we wszystkich tak samo'
        feedback: 'Wysokość zależy od grubości rurki: im cieńsza rurka, tym wyżej wchodzi woda.'
```

## Podsumowanie

- Drobiny substancji przyciągają się, gdy są bardzo blisko siebie. **Spójność** – przyciąganie drobin tej samej substancji, **przyleganie** – różnych substancji.
- Cząsteczki na powierzchni cieczy są wciągane w głąb, więc powierzchnia zachowuje się jak napięta błona – to **napięcie powierzchniowe**. Utrzymuje spinacz i nartnika na wodzie.
- Napięcie powierzchniowe nadaje kroplom kształt kuli. Na podłożu kształt kropli zależy od tego, czy silniejsza jest spójność, czy przyleganie.
- Woda w szkle tworzy **menisk wklęsły** i wznosi się w cienkich rurkach (**włoskowatość**); rtęć tworzy menisk wypukły i w cienkich rurkach opada.
- Płyn do naczyń osłabia napięcie powierzchniowe – dlatego woda z płynem lepiej zwilża i myje.
