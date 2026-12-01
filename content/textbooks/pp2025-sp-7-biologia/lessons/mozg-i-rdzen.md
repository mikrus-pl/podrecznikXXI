---
title: "Mózg, móżdżek, pień mózgu i rdzeń kręgowy"
requirements: ["III.8.1"]
minutes: 45
status: szkic
goals:
  - 'wskażesz cztery główne części ośrodkowego układu nerwowego: mózg, móżdżek, pień mózgu i rdzeń kręgowy,'
  - 'podasz najważniejsze funkcje każdej z tych czterech części oraz czterech płatów kory mózgowej,'
  - 'wyjaśnisz, na czym polega pofałdowanie kory mózgowej i skrzyżowanie półkul,'
  - 'opiszesz sposoby ochrony ośrodkowego układu nerwowego i uzasadnisz, dlaczego warto nosić kask.'
keywords: [ośrodkowy układ nerwowy, mózgowie, mózg, kora mózgowa, płat czołowy, płat ciemieniowy, płat skroniowy, płat potyliczny, móżdżek, pień mózgu, rdzeń kręgowy, opony mózgowo-rdzeniowe, płyn mózgowo-rdzeniowy]
---

## Narząd wielkości dwóch pięści, który rządzi całym ciałem

Złóż obie dłonie w pięści i przyłóż je kciukami do siebie. Mniej więcej tyle miejsca zajmuje ludzkie **mózgowie**. Waży zaledwie około 1,3–1,4 kg – czyli mniej więcej tyle, ile dwie małe butelki wody – a mimo to zużywa około **20% całej energii i tlenu** potrzebnych organizmowi!

Dlaczego ten jeden narząd jest aż tak „energożerny”? Bo mieści około **86 miliardów neuronów**, które bez sekundy przerwy analizują obraz z oczu, dźwięki, wspomnienia, planują kolejne ruchy, pilnują równowagi i dbają o to, żeby płuca nie przestały oddychać. Zamiast robić wszystko w jednym miejscu, **ośrodkowy układ nerwowy (OUN)** podzielił zadania między cztery wyspecjalizowane części: **mózg**, **móżdżek**, **pień mózgu** (te trzy razem tworzą **mózgowie**) oraz **rdzeń kręgowy**.

```scene
model: biologia/mozgowie
title: Cztery części ośrodkowego układu nerwowego
caption: 'Głowa i szyja z boku – twarz jest po lewej, więc widzisz lewą półkulę. Czaszkę i kręgosłup narysowano w przekroju, kolory płatów i proporcje są umowne. Kliknij część, żeby przeczytać, czym steruje.'
height: 460
start: steps
params: { widok: bok, oslony: false, osrodki: brak }
controls:
  - { id: oslony, label: Pokaż osłony, type: toggle, value: false }
steps:
  - title: Mózgowie i rdzeń kręgowy
    text: 'W czaszce leży **mózgowie**: największy jest **mózg** (różowe płaty), pod nim **móżdżek** i **pień mózgu**. Pień przechodzi w **rdzeń kręgowy**, schowany w kręgosłupie. Te cztery części razem to **OUN**.'
    state: { oslony: false }
  - title: Kora jest pofałdowana
    text: 'Mózg okrywa cienka **kora mózgowa**. Ciemne linie to **bruzdy**, a wypukłości między nimi to **zakręty**. Pomarszczona kora jak zgnieciona kartka mieści się w małej czaszce. Każda półkula ma cztery **płaty**.'
  - title: Płat czołowy
    text: 'Z przodu, tuż za czołem. Myślenie, planowanie, decyzje, koncentracja, **świadome ruchy** mięśni i wypowiadanie mowy.'
    focus: plat-czolowy
  - title: Płat ciemieniowy
    text: 'U góry i nieco z tyłu. Odbiera **dotyk, ból i temperaturę**, pomaga orientować się w przestrzeni i czuć ułożenie własnego ciała.'
    focus: plat-ciemieniowy
  - title: Płat skroniowy
    text: 'Z boku głowy, nad uchem. **Słuch**, rozumienie mowy, rozpoznawanie dźwięków i zapamiętywanie.'
    focus: plat-skroniowy
  - title: Płat potyliczny
    text: 'Z tyłu głowy. Tu z informacji z oczu powstaje świadomy **obraz**.'
    focus: plat-potyliczny
  - title: Móżdżek
    text: 'Pod płatem potylicznym leży **móżdżek**. Nie decyduje, *czy* się ruszyć, tylko pilnuje, *jak*: równowagi, płynności i precyzji ruchów.'
    focus: mozdzek
  - title: Pień mózgu i rdzeń kręgowy
    text: 'Przed móżdżkiem jest **pień mózgu** – „autopilot” oddychania, pracy serca i ciśnienia krwi. W dół przechodzi w **rdzeń kręgowy**, od którego odchodzą nerwy rdzeniowe.'
    focus: pien-mozgu
parts:
  - id: plat-czolowy
    name: Płat czołowy
    text: 'Z przodu, za czołem. Myślenie, planowanie, podejmowanie decyzji, koncentracja, świadome ruchy mięśni i wypowiadanie mowy.'
  - id: plat-ciemieniowy
    name: Płat ciemieniowy
    text: 'U góry i nieco z tyłu głowy. Dotyk, ból i temperatura, orientacja w przestrzeni, czucie ułożenia własnego ciała.'
  - id: plat-skroniowy
    name: Płat skroniowy
    text: 'Z boku głowy, nad uszami. Słuch, rozumienie mowy, rozpoznawanie dźwięków i pamięć.'
  - id: plat-potyliczny
    name: Płat potyliczny
    text: 'Z tyłu głowy. Analiza informacji z oczu – powstaje świadomy obraz (wzrok).'
  - id: mozdzek
    name: Móżdżek
    text: 'Z tyłu czaszki, pod płatem potylicznym. Równowaga, płynność i precyzja ruchów, napięcie mięśni.'
  - id: pien-mozgu
    name: Pień mózgu
    text: 'U podstawy mózgowia, przechodzi w rdzeń kręgowy. Samoczynnie steruje oddychaniem, pracą serca i ciśnieniem krwi; kaszel, kichanie, przełykanie.'
  - id: rdzen-kregowy
    name: Rdzeń kręgowy
    text: 'W kanale kręgowym kręgosłupa. Przewodzi impulsy w obie strony między ciałem a mózgowiem i kieruje szybkimi odruchami.'
```

## Mózg (kresomózgowie) – siedziba myśli, mowy i zmysłów

Największą częścią mózgowia jest **mózg** (nazywany też kresomózgowiem). Składa się z dwóch **półkul mózgowych** – lewej i prawej – połączonych grubym pasmem włókien nerwowych, które pozwalają im stale wymieniać informacje.

Zewnętrzną warstwę półkul tworzy cienka (2–4 mm), ale niezwykle ważna **kora mózgowa** – to w niej skupiają się ciała miliardów neuronów odpowiedzialnych za myślenie, pamięć, uczenie się, mowę, emocje i świadome odczuwanie zmysłów. Jeśli spojrzysz na model mózgu, od razu zauważysz, że jego powierzchnia jest mocno pomarszczona – pokryta licznymi **zakrętami** i głębokimi **bruzdami**.

Po co to pofałdowanie? Spróbuj włożyć rozłożoną kartkę A4 do małego kubka – nie zmieści się. Ale gdy ją pognieciesz w kulkę, wejdzie bez trudu, choć jej powierzchnia pozostała dokładnie taka sama! Silne pofałdowanie kory mózgowej sprawia, że wewnątrz stosunkowo małej czaszki mieści się ogromna powierzchnia kory (po rozprostowaniu miałaby niemal rozmiar dużej poszewki na poduszkę!).

Każda półkula dzieli się na **cztery płaty**, a każdy z nich specjalizuje się w innych zadaniach:

| płat kory mózgowej | gdzie leży? | najważniejsze zadania |
|---|---|---|
| **płat czołowy** | z przodu, tuż za czołem | myślenie, planowanie, podejmowanie decyzji, koncentracja, świadome ruchy mięśni, wypowiadanie mowy |
| **płat ciemieniowy** | u góry i nieco z tyłu głowy | odbieranie dotyku, bólu i temperatury, orientacja w przestrzeni, czucie ułożenia własnego ciała |
| **płat skroniowy** | z boku głowy, nad uszami | słuch, rozumienie mowy, rozpoznawanie dźwięków, zapamiętywanie (pamięć) |
| **płat potyliczny** | z tyłu głowy | analiza informacji z oczu – powstawanie świadomego obrazu (wzrok) |

```scene
model: biologia/mozgowie
title: Lewa półkula steruje prawą stroną ciała
caption: 'Postać widzisz od tyłu – jej lewa ręka jest po Twojej lewej. Głowę i mózg powiększono, drogi nerwowe są schematyczne. Fioletowa droga niesie rozkaz ruchu w dół, niebieska – meldunek o dotyku w górę.'
height: 460
start: steps
params: { widok: tyl, strona: prawa, droga: obie }
controls:
  - id: strona
    label: Strona ciała
    type: choice
    options: [{ value: prawa, label: prawa }, { value: lewa, label: lewa }]
  - id: droga
    label: Impuls
    type: choice
    options: [{ value: ruch, label: rozkaz ruchu }, { value: dotyk, label: dotyk }, { value: obie, label: oba }]
steps:
  - title: Dwie półkule
    text: 'Mózg ma dwie **półkule** – lewą i prawą. Każda łączy się z ciałem drogami nerwowymi, które biegną przez pień mózgu i rdzeń kręgowy.'
    state: { strona: prawa, droga: obie }
  - title: Rozkaz dla prawej ręki
    text: 'Chcesz poruszyć **prawą** ręką. Rozkaz rusza z kory **lewej** półkuli (z płata czołowego). Śledź bursztynową kropkę.'
    focus: droga-ruchowa
    state: { strona: prawa, droga: ruch }
  - title: Drogi się krzyżują
    text: 'W **pniu mózgu** droga przechodzi na drugą stronę. Dalej biegnie prawą połową rdzenia kręgowego – do prawej ręki i prawej nogi.'
    focus: skrzyzowanie
    state: { strona: prawa, droga: ruch }
  - title: Dotyk też na krzyż
    text: 'Dotyk prawej dłoni wysyła meldunek w górę. Też krzyżuje się w pniu mózgu i dociera do kory **lewej** półkuli (płat ciemieniowy).'
    focus: droga-czuciowa
    state: { strona: prawa, droga: dotyk }
  - title: A lewa strona ciała?
    text: 'Lustrzane odbicie: lewą ręką i lewą nogą steruje **prawa** półkula i to ona czuje dotyk z lewej strony ciała.'
    state: { strona: lewa, droga: obie }
  - title: Twoja kolej
    text: 'Piszesz prawą ręką. Ustaw stronę ciała i rodzaj impulsu, a potem naciśnij **„Wyślij impuls”**. Która półkula pracuje?'
    state: { strona: lewa, droga: ruch }
parts:
  - id: polkula-lewa
    name: Lewa półkula
    text: 'Steruje ruchami prawej strony ciała i odbiera dotyk z prawej strony ciała.'
  - id: polkula-prawa
    name: Prawa półkula
    text: 'Steruje ruchami lewej strony ciała i odbiera dotyk z lewej strony ciała.'
  - id: skrzyzowanie
    name: Pień mózgu – skrzyżowanie dróg
    text: 'Tu drogi nerwowe przechodzą na przeciwną stronę: z lewej półkuli na prawą połowę rdzenia i odwrotnie.'
  - id: rdzen-kregowy
    name: Rdzeń kręgowy
    text: 'Każda jego połowa prowadzi drogi do „swojej” strony ciała – ręki i nogi.'
  - id: droga-ruchowa
    name: Droga ruchowa
    text: 'Niesie rozkazy w dół – z kory mózgowej przez pień mózgu i rdzeń kręgowy do mięśni.'
  - id: droga-czuciowa
    name: Droga czuciowa
    text: 'Niesie meldunki o dotyku w górę – od skóry przez rdzeń kręgowy i pień mózgu do kory mózgowej.'
```

```callout
kind: ciekawostka
title: 'Skrzyżowanie półkul – lewa steruje prawą!'
text: 'Drogi nerwowe biegnące z mózgu w dół ciała krzyżują się w pniu mózgu. Z tego powodu **lewa półkula** odbiera dotyk z prawej strony ciała i steruje ruchami prawej ręki oraz prawej nogi, natomiast **prawa półkula** zarządza lewą stroną ciała. Gdy piszesz prawą ręką, pracują ośrodki ruchowe w lewym płacie czołowym!'
```

## Móżdżek – trener równowagi i precyzji

Z tyłu głowy, tuż pod płatem potylicznym, leży **móżdżek**. Choć zajmuje tylko około jednej dziesiątej objętości mózgowia, ma tak drobno pofałdowaną powierzchnię, że mieści ponad połowę wszystkich neuronów całego mózgowia!

Móżdżek nie podejmuje decyzji „czy pojechać na rowerze”, ale dba o to, **jak** ten ruch wykonać. Na bieżąco porównuje plan ruchu wysłany przez mózg z tym, co naprawdę robią mięśnie i narząd równowagi w uchu. Dzięki móżdżkowi:
- utrzymujesz **równowagę** podczas stania, biegania czy jazdy na hulajnodze,
- ruchy są **płynne i dokładne** – bez drżenia i pudłowania (np. gra na gitarze, nawlekanie nitki na igłę, rzut piłką do kosza),
- mięśnie zachowują odpowiednie **napięcie**, dzięki czemu trzymasz prostą postawę ciała.

## Pień mózgu – życiowy autopilot

Pod mózgiem i przed móżdżkiem znajduje się **pień mózgu** – niewielki, ale absolutnie kluczowy obszar łączący mózgowie z rdzeniem kręgowym. To nasz **życiowy autopilot**.

Znajdują się tu ośrodki sterujące podstawowymi procesami niezbędnymi do przetrwania, które muszą działać bez przerwy i bez naszego świadomego udziału:
- **oddychanie** (rytm wdechów i wydechów),
- **praca serca** i **ciśnienie krwi**,
- ważne odruchy obronne i pokarmowe: **przełykanie, kaszel, kichanie, wymioty** oraz mruganie.

```callout
kind: uwaga
title: 'Dlaczego uraz pnia mózgu jest tak groźny?'
text: 'Człowiek może żyć po uszkodzeniu wielu różnych obszarów kory mózgowej (choć traci wtedy część sprawności, np. mowę czy ruch ręki). Natomiast silny uraz **pnia mózgu** natychmiast zagraża życiu, ponieważ może zatrzymać samodzielne oddychanie i pracę serca.'
```

## Rdzeń kręgowy – autostrada sygnałów i centrum szybkich odruchów

Z dolnej części pnia mózgu wychodzi **rdzeń kręgowy** – przypominający gruby na mały palec biały sznur (długości około 40–45 cm u dorosłego człowieka), schowany w kostnym kanale kręgosłupa. Odchodzą od niego symetrycznie **nerwy rdzeniowe** do całego tułowia, rąk i nóg.

Rdzeń kręgowy pełni dwa fundamentalne zadania:
1. **Przewodzi impulsy nerwowe w obie strony** – jest dwukierunkową autostradą: przekazuje meldunki czuciowe ze skóry i mięśni w górę do mózgowia, a polecenia ruchowe z mózgowia w dół do mięśni i narządów.
2. **Kieruje wieloma szybkimi odruchami** – np. błyskawicznym cofnięciem dłoni od gorącego przedmiotu lub odruchem kolanowym. Dzięki temu ciało reaguje na zagrożenie natychmiast, bez czekania na analizę w korze mózgowej!

| część OUN | położenie | główne zadania |
|---|---|---|
| **mózg (kresomózgowie)** | górna, największa część wnętrza czaszki | myślenie, pamięć, mowa, emocje, decyzje, świadome ruchy i analiza wrażeń zmysłowych |
| **móżdżek** | z tyłu czaszki, pod płatem potylicznym | równowaga, płynność i precyzja ruchów, napięcie mięśni |
| **pień mózgu** | u podstawy mózgowia, przechodzi w rdzeń kręgowy | automatyczne sterowanie oddychaniem, pracą serca i ciśnieniem krwi; kaszel, kichanie, przełykanie |
| **rdzeń kręgowy** | wewnątrz kanału kręgowego w kręgosłupie | dwukierunkowe przewodzenie impulsów między ciałem a mózgowiem; szybkie odruchy ratunkowe |

## Potrójna tarcza: jak organizm chroni OUN?

Tkanka nerwowa mózgowia i rdzenia kręgowego jest niezwykle miękka i delikatna – w dotyku przypomina miękką galaretkę. Dodatkowo dojrzałe neurony w ośrodkowym układzie nerwowym prawie w ogóle się nie dzielą, więc ich uszkodzenia są bardzo trudne do naprawienia. Dlatego organizm wyposażył OUN w **trzy warstwy ochrony**:

```scene
model: biologia/mozgowie
title: Trzy warstwy ochrony OUN
caption: 'Przekrój czaszki i kręgosłupa z boku. Ramka pokazuje warstwy w dużym powiększeniu – od kości do mózgu. Grubości warstw są umowne.'
height: 460
start: steps
params: { widok: bok, oslony: true, osrodki: brak }
controls:
  - { id: oslony, label: Pokaż osłony, type: toggle, value: true }
steps:
  - title: Miękka jak galaretka
    text: 'Tkanka mózgowia i rdzenia kręgowego jest bardzo delikatna. Wyłącz i włącz **„Pokaż osłony”**, a zobaczysz, co ją chroni.'
    state: { oslony: true }
  - title: '1. Kości – czaszka'
    text: 'Mózgowie otacza mocna, sklepiona **czaszka**. W ramce to beżowa warstwa na górze.'
    focus: czaszka
    state: { oslony: true }
  - title: '1. Kości – kręgosłup'
    text: 'Rdzeń kręgowy biegnie w kostnym tunelu – w **kanale kręgowym**, który tworzą ułożone jeden na drugim kręgi **kręgosłupa**.'
    focus: kregoslup
  - title: '2. Trzy opony'
    text: 'Pod kośćmi leżą trzy błony – **opony mózgowo-rdzeniowe** (różowe). Oddzielają tkankę nerwową od twardej kości i doprowadzają naczynia krwionośne.'
    focus: opony
  - title: '3. Płyn mózgowo-rdzeniowy'
    text: 'Między oponami jest przezroczysty **płyn mózgowo-rdzeniowy** (niebieski). Mózgowie unosi się w nim jak w poduszce wodnej, która łagodzi wstrząsy.'
    focus: plyn
parts:
  - id: czaszka
    name: Czaszka
    text: 'Twarda, sklepiona puszka z kości. Chroni mózgowie przed uderzeniami.'
  - id: kregoslup
    name: Kręgosłup
    text: 'Kręgi ułożone jeden na drugim. Otwory w kręgach tworzą kanał kręgowy, w którym leży rdzeń kręgowy.'
  - id: opony
    name: Opony mózgowo-rdzeniowe
    text: 'Trzy łącznotkankowe błony pod kośćmi. Oddzielają tkankę nerwową od kości i doprowadzają naczynia krwionośne.'
  - id: plyn
    name: Płyn mózgowo-rdzeniowy
    text: 'Przezroczysty płyn między oponami. Amortyzuje wstrząsy przy chodzeniu, bieganiu i skakaniu.'
```

```steps
title: Trzy linie obrony mózgowia i rdzenia kręgowego
steps:
  - icon: 🦴
    title: '1. Kości – twardy pancerz'
    text: 'Mózgowie otacza mocna, sklepiona **czaszka**, a rdzeń kręgowy biegnie w kostnym tunelu utworzonym przez kręgi **kręgosłupa**.'
  - icon: 🛡️
    title: '2. Opony mózgowo-rdzeniowe – trzy błony ochronne'
    text: 'Bezpośrednio pod kośćmi leżą trzy warstwy łącznotkankowych błon zwanych **oponami**. Oddzielają delikatną tkankę nerwową od twardej kości i doprowadzają naczynia krwionośne.'
  - icon: 💧
    title: '3. Płyn mózgowo-rdzeniowy – wodna poduszka'
    text: 'Przestrzeń między oponami wypełnia przezroczysty **płyn mózgowo-rdzeniowy**. Mózgowie dosłownie unosi się w nim jak w amortyzatorze – płyn łagodzi wstrząsy podczas chodzenia, biegania czy skakania.'
done: Naturalna tarcza świetnie radzi sobie w codziennym ruchu – ale przy upadku na asfalt potrzebuje wsparcia!
```

```callout
kind: wskazowka
title: 'Dlaczego kask na rowerze i hulajnodze naprawdę działa?'
text: 'Naturalny płyn mózgowo-rdzeniowy amortyzuje zwykłe podskoki, ale przy zderzeniu głową z asfaltem albo krawężnikiem siła uderzenia jest zbyt duża – miękki mózg gwałtownie uderza wtedy o wewnętrzną ścianę czaszki (powstaje wstrząśnienie mózgu lub groźniejszy uraz). Pianka wewnątrz **kasku** zgniata się w ułamku sekundy i pochłania znaczną część energii uderzenia, zanim dotrze ona do kości czaszki i mózgowia. Kask warto zapinać także na nartach, rolkach i deskorolce – podobnie jak warto unikać skoków „na główkę” do nieznanej wody, które grożą trwałym przerwaniem rdzenia kręgowego.'
```

## Poćwicz i rozwiąż zagadki

```match
title: Dopasuj część OUN lub płat kory do jej głównej funkcji
pairs:
  - { left: 'płat potyliczny', right: 'analiza bodźców wzrokowych z oczu' }
  - { left: 'płat skroniowy', right: 'słuch, rozumienie mowy i pamięć' }
  - { left: 'płat czołowy', right: 'planowanie, podejmowanie decyzji i świadome ruchy' }
  - { left: 'móżdżek', right: 'utrzymywanie równowagi i precyzja ruchów' }
  - { left: 'pień mózgu', right: 'automatyczna regulacja oddychania i pracy serca' }
  - { left: 'rdzeń kręgowy', right: 'przewodzenie sygnałów z ciała do mózgowia i szybkie odruchy' }
```

```reveal
title: 'Zadanie 1 – zagadka neurologiczna'
prompt: 'Po silnym uderzeniu w tył głowy rowerzysta bez kasku widzi na chwilę „mroczki” i ma trudności z utrzymaniem równowagi podczas stania. Które dwa obszary mózgowia mogły doznać wstrząsu w wyniku tego uderzenia? Uzasadnij odpowiedź.'
hint: 'Sprawdź w tabelach, co leży z tyłu czaszki i odpowiada za wzrok oraz za równowagę.'
answer: 'Z tyłu głowy leżą **płat potyliczny** kory mózgowej (odpowiada za analizę wzroku – stąd zaburzenia widzenia i „mroczki”) oraz leżący tuż pod nim **móżdżek** (odpowiada za równowagę i koordynację ruchów – stąd trudności ze staniem). Taka osoba wymaga pilnej konsultacji lekarskiej.'
```

```reveal
title: 'Zadanie 2 – co się stanie po przerwaniu autostrady?'
prompt: 'W wyniku poważnego wypadku podczas skoku do płytkiej wody doszło do uszkodzenia rdzenia kręgowego w dolnej części pleców. Mózg tej osoby jest całkowicie zdrowy, a mięśnie nóg nie zostały zranione. Dlaczego mimo to osoba nie może świadomie poruszać nogami ani nie czuje dotyku stóp?'
hint: 'Przypomnij sobie dwie role rdzenia kręgowego w połączeniu między mózgowiem a kończynami.'
answer: 'Rdzeń kręgowy jest **dwukierunkową autostradą** dla impulsów nerwowych. Uszkodzenie przerywa drogę dla obu rodzajów sygnałów: impulsy czuciowe ze skóry stóp nie mogą dotrzeć w górę do płata ciemieniowego mózgu (brak czucia), a rozkazy ruchowe z płata czołowego nie mogą dotrzeć w dół do mięśni nóg (brak świadomego ruchu), mimo że same mięśnie i mózg są zdrowe.'
```

## Sprawdź się

```quiz
title: 'Cztery części OUN – pięć pytań'
questions:
  - question: 'Dlaczego kora mózgowa człowieka jest tak mocno pofałdowana?'
    options:
      - text: 'Dzięki pofałdowaniu w niewielkiej objętości czaszki mieści się bardzo duża powierzchnia kory i ogromna liczba neuronów.'
        correct: true
      - text: 'Żeby krew mogła szybciej chłodzić mózg jak kaloryfer.'
        feedback: 'Głównym zyskiem pofałdowania jest wielokrotne zwiększenie powierzchni kory mózgowej.'
      - text: 'Pofałdowanie pojawia się dopiero w starszym wieku na skutek kurczenia się kości czaszki.'
        feedback: 'Zakręty i bruzdy powstają już podczas rozwoju przed narodzinami.'
    explanation: 'Zakręty i bruzdy pozwalają upakować bardzo dużą powierzchnię kory mózgowej w ograniczonej przestrzeni czaszki.'
  - question: 'Która część mózgowia odpowiada przede wszystkim za równowagę, napięcie mięśni oraz płynność i precyzję ruchów?'
    options:
      - text: 'móżdżek'
        correct: true
      - text: 'pień mózgu'
        feedback: 'Pień mózgu kieruje oddychaniem, pracą serca i ciśnieniem krwi, a nie precyzją jazdy na rowerze.'
      - text: 'płat potyliczny'
        feedback: 'Płat potyliczny zajmuje się przetwarzaniem wrażeń wzrokowych.'
      - text: 'rdzeń kręgowy'
        feedback: 'Rdzeń kręgowy przewodzi impulsy i kieruje prostymi odruchami, ale nie jest częścią mózgowia.'
    explanation: 'Móżdżek na bieżąco koryguje pracę mięśni, dbając o równowagę i dokładność ruchów.'
  - question: 'Który płat kory mózgowej analizuje przede wszystkim dźwięki i pomaga rozumieć mowę?'
    options:
      - text: 'płat skroniowy'
        correct: true
      - text: 'płat czołowy'
        feedback: 'Płat czołowy odpowiada za myślenie, decyzje, świadomy ruch i wypowiadanie mowy, a za słuch – płat leżący nad uszami.'
      - text: 'płat potyliczny'
        feedback: 'Płat potyliczny odpowiada za wzrok.'
      - text: 'płat ciemieniowy'
        feedback: 'Płat ciemieniowy analizuje dotyk, ból, temperaturę i orientację w przestrzeni.'
    explanation: 'Płat skroniowy leży po bokach głowy nad uszami i zawiera ośrodki słuchu, rozumienia mowy oraz pamięci.'
  - question: 'Gdy piszesz długopisem trzymanym w prawej dłoni, która półkula mózgu steruje tym ruchem?'
    options:
      - text: 'lewa półkula mózgu'
        correct: true
      - text: 'prawa półkula mózgu'
        feedback: 'Pamiętaj o skrzyżowaniu dróg nerwowych: każda półkula steruje przeciwną stroną ciała!'
      - text: 'wyłącznie rdzeń kręgowy bez udziału półkul'
        feedback: 'Pisanie to złożony, świadomy ruch sterowany przez korę mózgową.'
    explanation: 'Drogi nerwowe krzyżują się w pniu mózgu, dlatego lewa półkula steruje prawą stroną ciała, a prawa – lewą.'
  - question: 'Zaznacz WSZYSTKIE elementy, które naturalnie chronią mózgowie przed urazami mechanicznymi.'
    multiple: true
    options:
      - { text: 'kości czaszki', correct: true }
      - { text: 'opony mózgowo-rdzeniowe', correct: true }
      - { text: 'płyn mózgowo-rdzeniowy', correct: true }
      - { text: 'żebra i mostek', feedback: 'Żebra i mostek tworzą klatkę piersiową chroniącą serce i płuca, a nie mózgowie.' }
```

## Podsumowanie

- **Mózgowie** składa się z trzech części: **mózgu (kresomózgowia)**, **móżdżku** i **pnia mózgu**; razem z **rdzeniem kręgowym** tworzy **ośrodkowy układ nerwowy (OUN)**.
- **Mózg** z silnie pofałdowaną **korą mózgową** odpowiada za myślenie, pamięć, mowę, świadome ruchy i zmysły w czterech płatach: **czołowym, ciemieniowym, skroniowym i potylicznym**; drogi nerwowe krzyżują się, więc każda półkula steruje przeciwną stroną ciała.
- **Móżdżek** odpowiada za równowagę, postawę i precyzję ruchów, a **pień mózgu** pilnuje czynności życiowych (oddychania, bicia serca, ciśnienia krwi, przełykania, kaszlu).
- **Rdzeń kręgowy** przewodzi sygnały w obie strony między ciałem a mózgowiem i steruje wieloma szybkimi odruchami.
- OUN chronią **kości** (czaszka i kręgosłup), **opony mózgowo-rdzeniowe** oraz amortyzujący **płyn mózgowo-rdzeniowy** – a podczas jazdy na rowerze czy nartach dodatkową tarczą jest kask.
