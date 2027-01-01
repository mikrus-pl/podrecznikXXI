# Tematy „Świata 3D”

Każdy temat to jeden katalog z funkcją budującą `Body` (interfejs w `../playground/objects/shapes.ts`). Czysty three.js,
bez Reacta, bez DOM i bez plików z sieci: ten sam model działa w podglądzie, w portalu i w testach w Node.

- Podgląd: `npm run dev`, potem `http://localhost:5191/?temat=komorka` (opcjonalnie `&poziom=3`). Strzałki w dół i w górę: poziomy,
  w lewo i w prawo: obrót, `+` i `-`: zbliżenie; myszka i dotyk obracają i przybliżają.
- Zrzuty i pomiary: `npm run zrzuty -- komorka` (opcje w nagłówku `tools/zrzuty.mts`; `--pomiar --skad` mówi, co ile kosztuje).
  Zrzut sam liczy błędne piksele (NaN i nieskończone).
- Wzorzec: `komorka/`.
- W portalu model zajmuje cały ekran, a poza nim jest tylko powrót (`corner`). Na komputerze widok pyta raz na wizytę, czym sterować
  (`control: 'ask'`); telefon i tablet nie dostają tego pytania.
- Żaden gest nie może zgubić modelu (`TopicStage`: `distance`, `around`, `keep`): zbliżenie i przesunięcie mają granice, obrót idzie wokół
  oglądanego miejsca, a po puszczeniu nic nie kręci się z rozpędu. Pilnują tego testy w `tests/topics.test.ts`.
- Dwa szczypnięcia powiększają i zmniejszają model z każdego miejsca kadru, także tam, gdzie obok modelu jest pusto (`TopicStage.only`).
  Jedna dłoń dalej łapie tylko to, co ma pod palcami, żeby przypadkowy ruch niczego nie przesunął.
- Telefony nie mają kamery ani gestów dłoni (decyzja autora, 30 grudnia 2026): portal otwiera widok z `hands: false`, a zamiast
  przycisku jest informacja, że to działa na komputerze, laptopie i tablecie. Rozstrzyga `isPhone()` w `apps/web/src/world3d/phone.ts`.
- Obraz z kamery jest na start mocno przyciemniony (`DIM` w `stage.ts`), a suwak „Przyciemnienie kamery” zmienia to od widocznego pokoju
  do samych wykrytych dłoni (autor, 1 stycznia 2027). Wybór zostaje na urządzeniu. Dłonie rysuje osobno `HandPainter.cutout`: im ciemniejsze
  tło, tym ciaśniejsze wycięcie, żeby wokół palców nie zostawały kawałki pokoju.

## Budowa modelu

- Cały model mieści się w promieniu ok. 1 wokół zera. Głębsze poziomy leżą **naprawdę w środku** poprzednich, w możliwie prawdziwej skali:
  scena radzi sobie z powiększeniem miliony razy. Drobny poziom buduj w osobnej grupie z własnymi jednostkami (np. nanometry)
  i `scale`, żeby liczby w shaderach nie były maleńkie.
- `levels[i]`: `anchor` i `radius` (co ma wypełnić kadr), `view` i `up` (skąd patrzeć i co jest u góry), `labels` (3–7 krótkich
  podpisów; `enter: true` przy tym, w co wchodzimy dalej), `note` (1–2 krótkie zdania dla ucznia, odpowiedź na pytanie tematu),
  `model` (jedno krótkie zdanie o tym, co jest umowne), `look` (światło, tło, mgła, rozmycie, ekspozycja).
- `fading(obiekt, between(od, do))`: na jakich poziomach coś widać. Zanikanie trwa 0,56 poziomu, więc `between(0, 2.4)` znika
  całkiem przed poziomem 3, a `between(2.6, 4)` nie widać jeszcze na poziomie 2. Zostawiaj sąsiedztwo, żeby było widać, gdzie jesteśmy.
- Ruch: `root.userData.tick = (t, level, dt) => …`, czas w sekundach. Licz tylko to, co widać na tym poziomie. Nie używaj `Math.random`
  ani zegara; losowość z `rng(ziarno)`. Bez `new` w każdej klatce.

- `more` przy podpisie: wyjaśnienie na tabliczkę, dwa albo trzy krótkie zdania (do 200 znaków), bez słów, które same wymagają wyjaśnienia. Mają je wszystkie podpisy poza wejściem.
- `pace`: tempo poziomu. Gdzie dużo się rusza, ustaw wolniej (wnętrze protonu ma 0,22), żeby dało się patrzeć i czytać.
- Podpis ma wskazywać miejsce, które nie skacze. Coś, co znika i rodzi się gdzie indziej, trzymaj w jednej okolicy.

## Miejsca do wyboru (Układ Słoneczny)

- Zwykły temat ma jedną drogę w głąb. Gdy temat to kilka równorzędnych rzeczy, daj `Body.places`: każde miejsce ma własne poziomy
  od drugiego w dół, a `levels[0]` jest wspólny. Widok sam dodaje pasek miejsc, a główny przycisk prowadzi dalej, także z ostatniego
  poziomu jednego miejsca do następnego.
- `turn(id)` mówi modelowi, które miejsce pokazać głębiej. Na poziomie 1 widać wszystko, więc widoczność licz jako
  `chosen === id ? 1 : between(0, 1.3)(level)`.
- `enter: 'mars'` w podpisie prowadzi do miejsca; `enter: true` jak dotąd poziom głębiej.
- Lot między miejscami (`glide.ts`, `TopicStage.travel`) najpierw się oddala, w połowie widać całość i wtedy model się przestawia.
- `hidden: true`: miejsca nie ma na pasku, otwiera je tylko strona, która o nie poprosi (np. lekcja).
- Testy przechodzą wszystkie miejsca same; `npm run zrzuty -- uklad-sloneczny --miejsce=mars --poziom=2` robi zrzut jednego.

## Tabliczki i pokaz

- Palec, kursor na podpisie i otwarta tabliczka zatrzymują model (`TopicView.pass`). Po przytrzymaniu palca, kliknięciu albo dotknięciu
  otwiera się tabliczka (`card.ts`). Znika sama po czasie potrzebnym na przeczytanie, a czeka, gdy ktoś na nią wskazuje lub ją trzyma.
  Zamyka ją też „×”, Esc i odciągnięcie myszką albo dłonią (`pull.ts`).
- **Tabliczka nie zasłania tego, co opisuje** (`miejsce.ts`). Staje z boku na wysokości swojego miejsca, a gdy by je zasłoniła, ustępuje:
  wyżej, niżej albo na drugą stronę modelu. Omija też w miarę możności pozostałe opisane miejsca. Na telefonie stoi pod modelem, tak jak
  słowa pokazu. Raz ustawiona nie rusza się, dopóki ktoś nie obróci modelu tak, że zaczęłaby coś zasłaniać.
- Opisana rzecz bywa większa niż jej punkt. Wtedy `clear` w podpisie wymienia miejsca, które też mają zostać odsłonięte: droga wybuchu na
  Słońcu, obrys przedniej szybki oka, końce szczebla DNA, Ziemia przy strzałkach.
- Opisana rzecz bywa zdarzeniem. Wtedy `live` puszcza je od początku, a model się nie zatrzymuje: kto otworzy „wybuch na Słońcu”, zobaczy
  wybuch, a nie zastygłe Słońce bez niego.
- Sprawdzanie: `npm run zrzuty -- oko --tabliczki --rozmiar=375x812` (co się zasłania albo nie mieści), z `--arkusz=5` także zdjęcie każdej.
  Przed tą zmianą (31 grudnia 2026) swoje miejsce zasłaniało 41 ze 181 tabliczek na dużym ekranie i 66 na mniejszym komputerze.
- Palec trafia w to, co zwróci `TopicView.aim`: podpis, opisane miejsce, przycisk. Dopiero gdy nic tam nie ma, schodzi poziom głębiej.
- `Body.show`: pokaz dla kogoś, kto widzi to pierwszy raz. Użytkownik tylko patrzy, a kamera sama podchodzi do rzeczy, o której mowa.
  Krok (`Step`) ma zdanie, krótkie wyjaśnienie, stan modelu (`set`), zbliżenie (`focus`) i najwyżej cztery dopiski (`tags`).
  Kroki zmieniają się same (`player.ts`), można je zatrzymać i cofnąć, a ostatni czeka. Na poziomie 1 leci całość, głębiej tylko ten poziom,
  więc każdy krok musi być zrozumiały także bez poprzednich poziomów.
- `Level.play`: własny pokaz poziomu zamiast kroków wspólnego. `Step.place`: miejsce, w którym dzieje się krok; kamera sama tam przeleci.
- Coś, co trwa chwilę (wybuch, zderzenie), powtarzaj w kółko tak długo, jak trwa krok, i zaczynaj zawsze od tej samej chwili
  (`burza.ts`, `grawitacja.ts`). Widoczność części ustawiaj przez `fading`, bo własne `visible` widok nadpisuje w każdej klatce.
- W pokazie dłonie są wyłączone (`Hands.rest`), bo łatwo coś trącić i go przerwać. Wracają po nim, a pokaz kończy się wtedy sam.

### Wyjaśnia model, a nie karta (autor, 31 grudnia 2026)

- Pokaz to film: model ma cały ekran, a pod nim stoją słowa. Nie ma rysunków obok. Jeśli coś trzeba narysować, narysuj to na modelu.
- Próba dla każdego kroku: zatrzymany kadr bez słów ma pokazywać to, o czym mówi zdanie. Jeśli widać na nim „jakiś ładny model”, krok jest do poprawy.
- Co się dzieje, ma się dziać na modelu: kulki się tłoczą, pęcherzyki rosną, temperatura barwi powierzchnię, siła jest strzałką.
  Liczbę, o której mówi zdanie, daj dopiskiem przy rzeczy, której dotyczy (`430°C` po dziennej stronie, `−180°C` po nocnej).
- Porównanie do czegoś z domu zostaje w zdaniu („jak piłka na sznurku”). Na modelu może stanąć jako zarys, gdy naprawdę pomaga.
- Znaki są w `znaki.ts`: `stream` (płynące groty: światło, krew, ciepło), `arrow` (siła, prędkość), `sign` (litera albo cyfra jadąca z modelem),
  `ring` (kółko „patrz tu” albo rozchodzący się dźwięk), `ghost` (prześwitujący zarys: człowiek z `person()`, płuca). Barwy znaczą zawsze to samo.
  Mało: jedna, dwie rzeczy naraz. Znak ma pomagać patrzeć na model, a nie go zasłaniać.
- Dopisek (`tags`) stoi z boku, a kreska prowadzi do miejsca. `side` wybiera stronę, `near` stawia go tuż nad ruchomą rzeczą (`'below'` pod nią),
  `tone: 'cold'` pokazuje przeciwieństwo, `text` może być funkcją (licznik), a `when` pokazuje go tylko w części ruchu.
- Kadr: rzecz, o której mowa, jest duża, cała widoczna i nie leży pod słowami. Ekran jest teraz szeroki, więc dwie rzeczy, które od siebie zależą,
  pokaż obok siebie (drzewo i oko, Słońce i Ziemia). `focus` na poziomie 1 może się też oddalić, do 5 promieni poziomu.
- `radius` w `focus` dobieraj do wysokości ekranu komputera, a `wide` mówi, ile razy szersza niż wyższa jest scena: na telefonie kamera
  sama stanie dalej, a dopiski na komputerze odsuną się na boki. Bez `wide` szeroka scena jest na komputerze za mała albo ucięta na telefonie.
- `look` poziomu może mieć gettery: scena czyta go przy każdym wejściu na poziom głębszy niż 1, więc pokaz może mieć inne światło, mgłę
  i ostrość niż zwykły widok (`komorka/index.ts`).
- Gdy dwa kroki mają ten sam kadr i nic się na nim nie zmienia, połącz je albo pokaż różnicę.
- To, co pokaz dorysowuje, trzymaj w osobnym pliku z jednym `play(nazwa kroku)` i czasem liczonym od chwili, gdy kamera doleci na miejsce.
  Wzorzec: `uklad-sloneczny/wyjasnienia.ts`. Poza pokazem nic z tego nie widać.
- Sprawdzanie: `npm run zrzuty -- serce --pokaz=wszystkie --arkusz=3 --rozmiar=1440x900`, potem to samo z `--rozmiar=375x812`,
  a na końcu `--sprawdz` (czy słowa i dopiski się mieszczą). Drogę kamery między krokami pokazuje `--pokaz=2,3 --wlocie=0.35,0.5,0.65`.

### Każdy tekst rozumie ktoś bez kontekstu (autor, 31 grudnia 2026, trzecia taka uwaga)

„Wybuch, ale wybuch CZEGO?” Uczeń podchodzi do jednej tabliczki. Nie zna tematu, nie czytał pozostałych i nie wie, na co patrzy.
Dotyczy to tytułów, tabliczek, dopisków, kroków, opisów poziomów i przycisków.

- Próba: przeczytaj tekst na głos komuś w drugim pokoju. Jeśli zapyta „czego?”, „kto?” albo „gdzie?”, tekst jest do poprawy.
- Tytuł mówi, co to jest i czego część: „wybuch na Słońcu”, „oś turbiny”, „kratery na Merkurym”; nie „wybuch”, „oś”, „dalej: wolniej”.
  Jedno słowo wystarcza tylko nazwie własnej (Mars). Pilnuje tego test.
- Pierwsze zdanie nazywa rzecz. „On”, „ta”, „tu”, „druga” muszą mieć swój rzeczownik w tym samym tekście, a nie w tabliczce obok.
- Pierwsze zdanie mówi też, gdzie jesteśmy: „Procesor to część komputera, która liczy.”, „DNA to drabinka z przepisem na Twoje ciało.”
  Powtórzenie w kilku tabliczkach nie szkodzi, bo mało kto czyta wszystkie. Słowo „oko”, „serce” albo „wulkan” ma paść w każdej.
- Przezwisko („kulka”, „kran”, „bateryjka”) za każdym razem dostaje dopowiedzenie, co to jest i gdzie.
- Uwaga na słowa, które bez kontekstu znaczą co innego: „komórka” to telefon (pisz „komórka ciała”), „Uran” to pierwiastek („planeta Uran”),
  „burza” ma pioruny, „tłok” jest w silniku. Zamiast „umowne” i „w skali”: „kolory wybraliśmy sami”, „rozmiary nie są prawdziwe”.
- Krok pokazu też czyta się osobno: „W roztopionej skale siedzi gaz”, a nie „W dodatku siedzi w niej gaz”.
- Przycisk pyta o konkret („Dlaczego wulkan wybucha?”), nigdy „Co tu się dzieje?”.
- Własne czytanie tego nie wyłapuje. Po napisaniu daj teksty nowym czytelnikom (osobnym agentom, a najlepiej też ludziom), którzy nie widzą modelu ani tematu:
  `npm run teksty -- --bez-kontekstu --czesc=1/4` wypisuje je wymieszane i bez nazw. Popraw i daj następnym (31 grudnia 2026: 225 niejasnych
  z 345 przy pierwszym czytaniu, 29 przy drugim).

### Jak pisać pokaz (uwagi autora z 30 grudnia 2026)

- Najpierw pytanie, na końcu odpowiedź na nie. Po drodze jedna myśl na krok i zawsze „dlaczego”, a nie wykaz części.
- Bez fachowych słów w zdaniach i dopiskach; pilnuje tego test. Nazwa ze szkoły stoi małym drukiem w `term`, gdy już wiadomo, co to jest.
  Nazwa, której w szkole się nie używa, dostaje jeszcze `rare: true` (wtedy pisze się „Nazwa naukowa”).
- Jedno słowo znaczy jedno: jeśli „kulka” to proton, elektron nazywa się inaczej.
- Słowa stoją zawsze w tym samym miejscu, a dopisek przez cały krok po tej samej stronie. Nic nie skacze po ekranie.
- Podpisy i opisy poziomów też prosto: „elektrownia (mitochondrium)”, a nie sama nazwa.

## Narzędzia

- `matter()`: materiał fizyczny z fakturą z shadera: `relief` (wypukłości), `tint` (kolor), `shine` (własne światło), `keep` (wycięcie),
  `move` (ruch wierzchołków), `rim` (prześwitywanie na brzegu), `wet` (mokry połysk). `p` to położenie w osiach siatki, `px` rozmiar piksela.
  Znika przez rzednące próbki, więc jednego materiału nie dziel między części o różnym `fading`.
- `veil()`: przezroczysta warstwa z własnym shaderem (dym, blask, mgła). Musi mnożyć krycie przez `uFade`; `uTime` ustaw w `tick`.
- `mesh.ts`: `surface` (bryła z funkcji odległości), `pipe`, `copies` (InstancedMesh), `weld`, `bend`, `dye`, `noise`, `along`.
- `surface(…, skip)`: gdy funkcja jest odległością, omija puste obszary i bierze normalne z siatki; kilka razy szybciej (serce: 1,3 s zamiast 6 s).
  W funkcjach liczonych miliony razy pisz `Math.sqrt` zamiast `Math.hypot`.
- `shadowOf()`: cień bryły, którą porusza `move` albo wycina `keep`; przypisz go do `customDepthMaterial`.
- `molecule.ts`: białka i cząsteczki jako powierzchnie.
- Obiektyw sam dodaje cienie w zagłębieniach, cienie rzucane (`castShadow`/`receiveShadow` ustawia model), nieostrość i poświatę
  (świeci to, co jaśniejsze niż 1).

## Jakość i wydajność

- Trzy progi (`PRESETS` w `stage.ts`): wysoka (do 5 mln punktów obrazu), średnia (2,3 mln, bez nieostrości), niska (1 mln, bez cieni,
  co druga drobinka). Widok sam dobiera próg przy starcie, mierząc kilka klatek, i schodzi niżej, gdy obraz się zacina.
  Wybór z listy zostaje w przeglądarce i wtedy nic nie zmienia się samo. Na telefonie dobieranie zaczyna od średniej.
- Prawie cały koszt to punkty obrazu razy faktura w shaderze; obliczenia w JavaScripcie i liczba rysowań są pomijalne.
- `sparse()` oznacza gromadę, z której niska jakość rysuje połowę; listę kopii trzeba wcześniej potasować (`shuffle`).
- Przy zatrzymanym ruchu i nieruchomym widoku nic się nie rysuje, a na ekranie 120 Hz rysuje się co druga klatka.
- Pomiar progu: `npm run zrzuty -- komorka --pomiar --jakosc=low`; start na wolnym procesorze: `--wolno=4`.

## Model w lekcji

- `TopicView.open(…, { place: 'grawitacja', embed: true })`: sam model z podpisami i przyciskiem pokazu, bez paska miejsc i przycisków;
  kółko i palec dalej przewijają stronę. `startShow()` puszcza pokaz od razu. Wzór: `apps/web/src/scenes/fizyka/slonce-znika.scene.tsx`
  (plakat, a kod modelu dopiero po kliknięciu, bo budowanie blokuje przewijanie).
- Rozmiary w `view.css` liczą się od szerokości widoku (`cqw`), a nie okna, więc ten sam pokaz mieści się w ramce i na całym ekranie.

## Dobór tematu (autor, 31 grudnia 2026)

- Duży temat pokazuj szeroko. Pokaz całego Układu Słonecznego nie może sprowadzać się do jednego pytania („dlaczego nie spadamy na
  Słońce?”): każda planeta ma własne zbliżenie i 3–7 rzeczy do odkrycia, a pytanie z jednej lekcji idzie do tej lekcji.

- Jeden konkretny przedmiot, w który się wchodzi (atom, procesor, serce, oko), a nie wędrówka przez kilka bytów. Głębsze poziomy to jego
  własne części, a na końcu jest coś, co się rusza i wyjaśnia działanie.
- Miniatura na stronie „Świat 3D”: arkusz `apps/web/src/world3d/tematy.webp`, 4 × 2 pola po 512 px na czarnym tle; serce i oko to zrzuty modeli.

## Granice i pułapki

- Wycinanie w shaderze (`keep`) wyłącza szybkie odrzucanie zasłoniętych punktów. Dużą bryłę podziel: tnij tylko pas przy cięciu
  (`trim` w `serce/ksztalt.ts`), a płaski przekrój zbuduj osobno (`slice`), wtedy jego krawędź jest ostra z każdej odległości.
- `between(od, do)` gaśnie dopiero 0,56 poziomu dalej: przy `od` = 1,55 rzecz ma na poziomie 1 jeszcze 1% krycia i kosztuje jak cała.
- Ruchome miejsce nie może być `anchor` poziomu ani `focus`: kadr kołysze się razem z nim. Wyjątek to pokaz, w którym kamera celowo jedzie
  za jedną rzeczą (bąbel w kominie wulkanu).
- W pokazie stan modelu musi się zgadzać z dopiskiem przez cały krok (serce: `otwarte` i `zamkniete` w `rytm.ts` zatrzymują zastawkę,
  a krew płynie dalej).
- Dodatki pokazu muszą mieć własne `rng(ziarno)`: wspólny los przesunąłby ułożenie reszty modelu.
- Kratery i inna drobnica na dużej planecie: licz nachylenie wprost (`slope`, `craterSlope` w `skora.ts`), a nie z trzech pomiarów
  wysokości. Merkury kosztował 26 ms, teraz 8.
- `pow(1.0 - abs(szum), n)` też potrafi wyjść poza dziedzinę o ułamek: zawsze `max(0.0, …)`. Tak samo wartość z wierzchołków w `exp(-x)`:
  na krawędzi trójkąta bywa ujemna i robi się z niej świecąca plamka.
- Najgłębszy poziom kładź możliwie blisko początku układu `root` i nie rób go mniejszego niż promień ok. 2e-5: bliska płaszczyzna
  kamery kończy się na 1e-6, a cienie liczą się w pojedynczej precyzji. Jeśli skala musi być przez to umowna, napisz to w `model`.
- `veil()` nie zapisuje głębi: przy `blur` większym od zera daleka mgła przed bryłą rozmyje się razem z tłem.
- Normalna z różnic pikseli (`cross(dFdx(p), dFdy(p))`) bywa zerowa; sprawdź długość przed `normalize`.

## Zasady

- Poprawność naukowa przed efektem; fakty sprawdzone w źródłach. Żadnych ozdób, które można wziąć za coś prawdziwego.
- `pow`, `sqrt`, `log` i `normalize(0)` poza dziedziną to błędny piksel: używaj `max(0.0, …)`.
- Cel: najwyżej ok. 8 ms na klatkę przy 2560×1440, twardy limit 15 ms. Najdroższy bywa szum w shaderze razy liczba warstw bryły
  jedna za drugą, a nie liczba trójkątów (do ok. 2 mln).
- Budowanie modelu do ok. 1,5 s, bo blokuje stronę.
