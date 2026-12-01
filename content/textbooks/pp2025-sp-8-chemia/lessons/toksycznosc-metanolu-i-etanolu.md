---
title: "Laboratorium: wpływ etanolu na białko i toksyczność alkoholi"
requirements: ["IX.2", "X.6"]
minutes: 45
status: szkic
goals:
  - 'przeprowadzisz i opiszesz doświadczenie pokazujące wpływ etanolu na materiał biologiczny (białko jaja kurzego lub świeżą wątróbkę),'
  - 'wyjaśnisz, czym jest denaturacja białka i dlaczego proces ten jest nieodwracalny,'
  - 'scharakteryzujesz metanol jako silną truciznę i wyjaśnisz, dlaczego nie da się go bezpiecznie odróżnić od etanolu zapachem ani smakiem,'
  - 'omówisz rzetelnie negatywne skutki spożywania etanolu dla rozwijającego się organizmu, zwłaszcza mózgu i wątroby.'
keywords: [etanol, metanol, denaturacja, białko, próba kontrolna, toksyczność, nerw wzrokowy, wątroba]
---

## Dlaczego płyn do dezynfekcji zabija bakterie?

Wyobraź sobie zwykły żel do dezynfekcji rąk, który często stoi w szkole, przychodni albo autobusie. Jego głównym składnikiem jest **etanol** (zwykle w stężeniu około 70%). Wystarczy kilkanaście sekund pocierania dłoni, żeby większość bakterii i wiele wirusów przestała być groźna.

Jak alkohol to robi? Przecież nie „rozpuszcza” bakterii jak kwas metalu. Odpowiedź kryje się w najważniejszych „maszynach” każdej żywej komórki – w **białkach**. Białka budują ściany i błony komórkowe, transportują tlen, kierują reakcjami chemicznymi i przekazują sygnały w układzie nerwowym. A etanol działa na nie w sposób gwałtowny i nieodwracalny. Zaraz sprawdzisz to na własne oczy w probówce.

## Czym jest struktura białka i jego denaturacja?

Zanim wlejemy alkohol do probówki, wyobraź sobie cząsteczkę białka. Nie jest to prosta, sztywna kulka. Białko przypomina bardzo długą nitkę (łańcuch z setek lub tysięcy drobnych cegiełek), która została precyzyjnie zwinięta w konkretny, trójwymiarowy kształt – trochę jak misterny klucz dopasowany do jednego zamka.

Białko potrafi pełnić swoją funkcję w komórce **tylko wtedy, gdy zachowuje ten dokładny kształt przestrzenny**. Gdy coś rozerwie delikatne oddziaływania utrzymujące łańcuch w zgrabnym zwoju, nitka rozwija się, plącze z sąsiednimi nitkami i zbija w twarde grudki. W kuchni oglądasz ten proces za każdym razem, gdy wbijasz jajko na gorącą patelnię: przezroczyste, płynne białko natychmiast bieleje i staje się stałe. Nawet jeśli włożysz ugotowane jajko z powrotem do lodówki, białko nigdy już nie wróci do postaci płynnej.

```callout
kind: definicja
title: Denaturacja białka
text: '**Denaturacja** to nieodwracalne zniszczenie przestrzennej struktury białka (jego naturalnego zwinięcia) pod wpływem czynników takich jak wysoka temperatura, silne kwasy, sole metali ciężkich czy alkohole – na przykład **etanol**. Zdenaturowane białko ścina się, traci swoje właściwości biologiczne i nie może już wrócić do pierwotnego kształtu.'
```

## Doświadczenie: jak etanol działa na białko?

Sprawdźmy doświadczalnie, czy etanol rzeczywiście niszczy białko w temperaturze pokojowej – bez żadnego podgrzewania. Aby mieć pewność, że zmianę wywołuje właśnie alkohol, a nie samo dolanie cieczy, potrzebujemy **próby kontrolnej** z wodą.

**Pytanie badawcze:** Jak stężony etanol wpływa na białko obecne w materiale biologicznym (białku jaja kurzego lub świeżej wątróbce)?

**Sprzęt i odczynniki:**
- dwie czyste probówki w statywie (oznaczone **1** i **2**),
- pipeta lub zakraplacz,
- świeże białko jaja kurzego (ok. $2\ \text{cm}^3$ do każdej probówki) **albo** dwa niewielkie, jednakowe kawałki świeżej wątróbki,
- woda destylowana (ok. $3\ \text{cm}^3$ – do próby kontrolnej),
- etanol o wysokim stężeniu, np. ok. 96% lub 70% (ok. $3\ \text{cm}^3$ – do próby badawczej),
- okulary ochronne i rękawiczki.

```steps
title: Przebieg doświadczenia krok po kroku
steps:
  - icon: 🥽
    title: 1. Zasady bezpieczeństwa
    text: 'Załóż okulary ochronne. Pamiętaj, że etanol jest cieczą **łatwopalną** – podczas całego doświadczenia w pobliżu stanowiska nie może być żadnego otwartego płomienia ani palnika.'
  - icon: 🧪
    title: 2. Przygotowanie dwóch probówek
    text: 'Do obu probówek (1 i 2) wprowadź taką samą ilość materiału biologicznego: po około $2\ \text{cm}^3$ przezroczystego białka jaja kurzego (lub po jednym małym kawałku świeżej, czerwonej wątróbki).'
  - icon: 💧
    title: 3. Próba kontrolna (probówka 1)
    text: 'Do probówki 1 dodaj około $3\ \text{cm}^3$ wody i delikatnie zamieszaj zawartość. To punkt odniesienia – pokazuje, co dzieje się z białkiem po dolaniu obojętnej cieczy.'
  - icon: ⚗️
    title: 4. Próba badawcza (probówka 2)
    text: 'Do probówki 2 dodaj około $3\ \text{cm}^3$ etanolu i delikatnie potrząśnij probówką. Obserwuj zawartość obu probówek od razu oraz po 2–3 minutach.'
  - icon: 🔍
    title: 5. Porównanie wyników
    text: 'Zestaw obie probówki obok siebie na jasnym i ciemnym tle. Sprawdź, czy po dolaniu dużej ilości wody do probówki 2 ścięty osad rozpuści się z powrotem.'
done: Zapisz obserwacje i wniosek
```

```scene
model: chemia/denaturacja-bialka
title: 'Białko w wodzie i w etanolu – probówki i model'
caption: 'Przesuwaj etapy doświadczenia i porównuj obie lupy. Model umowny: łańcuch prawdziwego białka ma setki cegiełek, a limonkowe kreski to słabe oddziaływania, które trzymają jego kształt.'
height: 480
params: { widok: doswiadczenie }
controls:
  - { id: etap, label: Etap doświadczenia, type: slider, min: 0, max: 3, step: 1, value: 0 }
  - id: material
    label: Materiał
    type: choice
    options: [{ value: bialko, label: białko jaja }, { value: watrobka, label: wątróbka }]
steps:
  - title: Dwie jednakowe probówki
    text: 'W obu probówkach jest tyle samo przezroczystego białka jaja. W lupach: łańcuchy białka zwinięte w swój kształt, trzymany przez słabe oddziaływania (limonkowe kreski).'
    state: { etap: 0, material: bialko }
  - title: Woda i etanol
    text: 'Do probówki 1 dolewamy wodę – to **próba kontrolna**. Do probówki 2 – etanol. Etanol jest łatwopalny, dlatego w pobliżu nie może być ognia.'
    state: { etap: 1, material: bialko }
  - title: Etanol rozrywa oddziaływania
    text: 'W lupie 2 drobiny etanolu wciskają się między fragmenty łańcuchów. Oddziaływania pękają, a łańcuchy zaczynają się **rozwijać**. W wodzie nic się nie zmienia.'
    state: { etap: 1, material: bialko }
    focus: lancuch
  - title: Po 2–3 minutach
    text: 'Probówka 2 zmętniała, widać biały, kłaczkowaty osad. Rozwinięte łańcuchy splątały się z sąsiednimi i zbiły w grudki – białko się **ścięło**. W probówce 1 bez zmian.'
    state: { etap: 2, material: bialko }
  - title: Czy da się to cofnąć?
    text: 'Do probówki 2 dolewamy dużo wody. Osad zostaje, a łańcuchy nie wracają do dawnego kształtu – **denaturacja jest nieodwracalna**.'
    state: { etap: 3, material: bialko }
  - title: Z wątróbką podobnie
    text: 'Kawałek świeżej wątróbki w etanolu blednie do szaroróżowego i twardnieje, a w wodzie zostaje czerwony – jej białka też uległy denaturacji.'
    state: { etap: 2, material: watrobka }
  - title: Twoja kolej
    text: 'Wróć do etapu 0 i przejdź doświadczenie jeszcze raz, patrząc tylko na lupę 1. Po co w tym doświadczeniu jest probówka z wodą?'
    state: { etap: 0, material: bialko }
parts:
  - id: probowka-1
    name: Probówka 1 – próba kontrolna
    text: 'Białko + woda. Pokazuje, że samo dolanie cieczy i wstrząśnięcie nie ścina białka.'
  - id: probowka-2
    name: Probówka 2 – próba badawcza
    text: 'Białko + etanol. Białko mętnieje, bieleje i ścina się w kłaczkowaty osad.'
  - id: lupa-1
    name: Lupa 1 – białko w wodzie
    text: 'Łańcuchy zachowują swój zwinięty kształt – białko może pełnić swoją funkcję.'
  - id: lupa-2
    name: Lupa 2 – białko w etanolu
    text: 'Łańcuchy rozwijają się, plączą i zbijają w grudki. Tak wygląda denaturacja w modelu drobinowym.'
  - id: lancuch
    name: Łańcuch białka
    text: 'Długa nitka z drobnych cegiełek (każdy koralik to jedna cegiełka), precyzyjnie zwinięta w przestrzeni.'
  - id: oddzialywania
    name: Słabe oddziaływania
    text: 'Utrzymują łańcuch w zgrabnym zwoju. Gdy je zerwie etanol albo wysoka temperatura, kształt się rozpada.'
  - id: woda-drobiny
    name: Cząsteczki wody
    text: 'Woda otacza łańcuchy białka, ale ich nie rozwija.'
  - id: piktogram
    name: Etanol – substancja łatwopalna
    text: 'Piktogram z płomieniem: przy pracy z etanolem w pobliżu nie może być otwartego ognia ani palnika.'
```

### Co obserwujemy i jaki wniosek z tego płynie?

| Probówka | Zawartość | Obserwacje (białko jaja kurzego) | Obserwacje (świeża wątróbka) |
| --- | --- | --- | --- |
| **1 (próba kontrolna)** | materiał biologiczny + woda | Roztwór pozostaje niemal przezroczysty, płynny; brak stałego osadu. | Fragment wątróbki zachowuje czerwonawą barwę i miękką, sprężystą konsystencję. |
| **2 (próba badawcza)** | materiał biologiczny + etanol | Białko szybko **mętnieje**, bieleje i **ścina się** – powstaje stały, kłaczkowaty osad, który nie rozpuszcza się po dolaniu wody. | Powierzchnia wątróbki **blednie** (staje się szaroróżowa), twardnieje i traci sprężystość. |

**Wniosek:** Etanol powoduje **denaturację białek** obecnych w materiale biologicznym – niszczy ich strukturę przestrzenną już w temperaturze pokojowej. Zmiana jest **nieodwracalna**: dolanie wody nie przywraca białku pierwotnej postaci.

```callout
kind: ciekawostka
title: Dlaczego żel do rąk ma około 70% etanolu, a nie 100%?
text: 'To zaskakujący szczegół z chemii! Czysty etanol (bliski 100%) tak błyskawicznie ścina białka na samej powierzchni bakterii, że tworzy wokół niej twardą „skorupkę”, która utrudnia alkoholowi przeniknięcie do wnętrza komórki. Roztwór około **70%** zawiera trochę wody – dzięki niej etanol wnika głębiej do wnętrza mikroorganizmów i skuteczniej niszczy wszystkie ich białka.'
```

## Metanol – trucizna w przebraniu

W poprzedniej lekcji pojawiły się dwa najprostsze alkohole: **metanol** ($\text{CH}_3\text{OH}$) i **etanol** ($\text{C}_2\text{H}_5\text{OH}$). Ich wzory różnią się tylko jednym atomem węgla i dwoma atomami wodoru. W codziennym odbiorze różnica jest jeszcze trudniejsza do zauważenia – a konsekwencje pomyłki są dramatyczne.

| Cecha | Metanol ($\text{CH}_3\text{OH}$) | Etanol ($\text{C}_2\text{H}_5\text{OH}$) |
| --- | --- | --- |
| Stan skupienia i barwa | bezbarwna ciecz | bezbarwna ciecz |
| Zapach i smak | charakterystyczny, alkoholowy – **niemal nieodróżnialny od etanolu** | charakterystyczny, alkoholowy |
| Toksyczność | **silna trucizna** – już bardzo mała dawka grozi ślepotą lub śmiercią | substancja toksyczna i psychoaktywna – szkodzi układowi nerwowemu i narządom |
| Typowe zastosowania | rozpuszczalnik przemysłowy, surowiec chemiczny, składnik paliw i płynów technicznych | przemysł farmaceutyczny, kosmetyczny, dezynfekcja, rozpuszczalnik, biopaliwa |

```scene
model: chemia/denaturacja-bialka
title: 'Dwa alkohole: wyglądają tak samo, działają inaczej'
caption: 'Schemat uproszczony: pokazuje tylko te przemiany w wątrobie, o których mówi lekcja.'
height: 460
params: { widok: dwa-alkohole }
controls:
  - { id: odkryj, label: 'Pokaż, co jest w butelkach', type: toggle, value: false }
steps:
  - title: Dwie butelki
    text: 'W obu jest bezbarwna ciecz o alkoholowym zapachu. Wyglądem, zapachem ani smakiem nie da się ich odróżnić.'
    state: { odkryj: false }
    focus: butelki
  - title: Metanol i etanol
    text: 'W jednej jest metanol $\text{CH}_3\text{OH}$, w drugiej etanol $\text{C}_2\text{H}_5\text{OH}$. Ich wzory różnią się tylko jednym atomem węgla i dwoma atomami wodoru.'
    state: { odkryj: true }
    focus: butelki
  - title: Metanol w wątrobie
    text: 'Enzymy wątroby zamieniają metanol w silnie trujące związki, m.in. **kwas mrówkowy**. Atakują one nerw wzrokowy i siatkówkę oka oraz zakwaszają krew.'
    state: { odkryj: true }
    focus: szlak-metanol
  - title: Etanol też szkodzi
    text: 'Z etanolu w wątrobie powstaje szkodliwy **aldehyd octowy**, który uszkadza jej komórki. Sam etanol spowalnia przekazywanie sygnałów w układzie nerwowym.'
    state: { odkryj: true }
    focus: szlak-etanol
  - title: Jedna zasada
    text: 'Metanol wykrywa się tylko badaniem laboratoryjnym. Dlatego nie wąchamy i nie próbujemy cieczy bez etykiety ani płynów technicznych.'
    state: { odkryj: true }
    focus: zasada
parts:
  - id: butelki
    name: Dwie bezbarwne ciecze
    text: 'Metanol i etanol mają niemal identyczny wygląd, zapach i smak.'
  - id: szlak-metanol
    name: Metanol w organizmie
    text: 'W wątrobie powstają z niego m.in. kwas mrówkowy i inne trujące związki – uszkadzają nerw wzrokowy i siatkówkę, zakwaszają krew.'
  - id: szlak-etanol
    name: Etanol w organizmie
    text: 'Rozkładany głównie w wątrobie; produkt pośredni – aldehyd octowy – szkodzi jej komórkom. Etanol spowalnia też pracę układu nerwowego.'
  - id: zasada
    name: Zasada bezpieczeństwa
    text: 'Nigdy nie spożywa się alkoholu niewiadomego pochodzenia ani płynów technicznych i nie sprawdza nieznanych cieczy zapachem.'
```

Dlaczego metanol jest aż tak śmiertelnie groźny? Po dostaniu się do organizmu (przez wypicie, ale też wdychanie dużych ilości oparów lub wchłonięcie przez skórę!) trafia do wątroby. Tam enzymy – te same, które rozkładają etanol – zamieniają metanol w wyjątkowo trujące związki (m.in. kwas mrówkowy).

Te produkty przemiany atakują komórki szczególnie wrażliwe na brak energii – przede wszystkim **nerw wzrokowy** i siatkówkę oka – oraz silnie zakwaszają krew.
- Wypicie już **ok. 10–15 ml** czystego metanolu (niewielki łyk!) może doprowadzić do **trwałej, nieodwracalnej ślepoty**.
- Dawka **ok. 30 ml** (mały kieliszek) bywa dla dorosłego człowieka **śmiertelna**.

```callout
kind: uwaga
title: Nigdy nie sprawdzaj alkoholu zapachem ani smakiem!
text: 'Metanol wygląda, pachnie i smakuje niemal identycznie jak etanol. Nawet doświadczony chemik nie odróżni ich „na nos” – do wykrycia metanolu potrzebne są badania laboratoryjne. Dlatego **nigdy nie wolno spożywać alkoholu niewiadomego pochodzenia**, bez oryginalnego oznakowania i banderoli, ani żadnych płynów technicznych (np. denaturatu czy zimowych płynów do spryskiwaczy).'
```

## Jak etanol działa na organizm człowieka?

Skoro metanol jest silną trucizną, to czy etanol jest „bezpieczny”? Nie – w chemii i medycynie etanol również klasyfikuje się jako **substancję toksyczną i psychoaktywną**, czyli wpływającą na pracę mózgu. Warto znać fakty biologiczne i chemiczne bez moralizowania, żeby rozumieć, co naprawdę dzieje się w organizmie.

- **Układ nerwowy i mózg nastolatka:** etanol spowalnia przekazywanie sygnałów między komórkami nerwowymi. Mózg człowieka intensywnie dojrzewa i przebudowuje połączenia nerwowe aż do około **25. roku życia** – zwłaszcza w korze przedczołowej, odpowiedzialnej za planowanie, koncentrację, pamięć i panowanie nad emocjami. Regularny kontakt z etanolem w młodym wieku zaburza ten rozwój i wielokrotnie zwiększa ryzyko **uzależnienia** w dorosłości.
- **Koordynacja ruchowa i czas reakcji:** nawet niewielka ilość etanolu we krwi wydłuża czas reakcji, zaburza ocenę odległości, równowagę i ostrość widzenia. Dlatego prowadzenie samochodu, roweru czy hulajnogi po alkoholu tak często kończy się groźnym wypadkiem.
- **Wątroba i układ pokarmowy:** etanol jest rozkładany głównie w wątrobie, a produktem pośrednim tej przemiany jest szkodliwy aldehyd octowy. Przy częstym obciążeniu komórki wątroby ulegają uszkodzeniu i obumierają (co prowadzi do stłuszczenia, a w skrajnych przypadkach do marskości wątroby). Alkohol podrażnia także błonę śluzową żołądka i przełyku, gdzie jego wysokie stężenie działa denaturująco na komórki nabłonka.
- **Ostre zatrucie alkoholowe:** przy wysokim stężeniu etanolu we krwi dochodzi do zaburzeń oddychania, utraty przytomności i wychłodzenia organizmu (alkohol rozszerza naczynia krwionośne w skórze, przez co ciało szybko traci ciepło, mimo chwilowego uczucia rozgrzania). Taki stan bezpośrednio zagraża życiu i wymaga pilnej pomocy medycznej.

```callout
kind: zapamietaj
title: Dwa alkohole – dwa ważne wnioski
text: '1. **Metanol** ($\text{CH}_3\text{OH}$) to silna trucizna – nie da się go odróżnić zapachem ani smakiem od etanolu, a nawet mała dawka może spowodować ślepotę lub śmierć. 2. **Etanol** ($\text{C}_2\text{H}_5\text{OH}$) wywołuje nieodwracalną **denaturację białek**, spowalnia układ nerwowy, obciąża wątrobę i jest szczególnie szkodliwy dla rozwijającego się mózgu młodych ludzi.'
```

## Poćwicz analizę doświadczenia

```match
title: Połącz pojęcie lub substancję z właściwym opisem
pairs:
  - { left: 'denaturacja białka', right: 'nieodwracalne zniszczenie przestrzennej struktury białka (ścięcie)' }
  - { left: 'próba kontrolna z wodą', right: 'pokazuje, że sama woda nie ścina białka jaja kurzego' }
  - { left: 'metanol (CH₃OH)', right: 'silna trucizna uszkadzająca nerw wzrokowy; zapachem przypomina etanol' }
  - { left: 'etanol (C₂H₅OH)', right: 'alkohol niszczący bakterie w płynach do dezynfekcji, ale toksyczny dla mózgu i wątroby' }
  - { left: 'kora przedczołowa mózgu', right: 'obszar odpowiedzialny za pamięć i planowanie, dojrzewający do ok. 25. roku życia' }
```

```reveal
title: Zadanie 1 – po co była probówka z wodą?
prompt: 'Osoba wykonująca doświadczenie wlała etanol do probówki z białkiem jaja kurzego i pominęła drugą probówkę z wodą, twierdząc: „Przecież i tak widać, że białko się ścięło!”. Wyjaśnij, dlaczego w rzetelnym doświadczeniu próba kontrolna z wodą jest niezbędna.'
hint: 'Pomyśl, co można by zarzucić wynikowi, gdyby nie było porównania z drugą bezbarwną cieczą.'
answer: 'Próba kontrolna z wodą pozwala wykluczyć inne przyczyny zmiany – na przykład samo rozcieńczenie białka, wstrząsanie probówką albo temperaturę w sali. Dopiero porównanie probówki z wodą (brak ścięcia) i probówki z etanolem (wyraźne zmętnienie i ścięcie) dowodzi, że przyczyną denaturacji jest właśnie **obecność etanolu**.'
```

```reveal
title: Zadanie 2 – dlaczego nie wolno ufać zapachowi?
prompt: 'W warsztacie znaleziono nieoznakowaną butelkę z bezbarwną cieczą o wyraźnym zapachu alkoholu. Ktoś sugeruje, żeby powąchać ją dokładnie i sprawdzić, czy to spirytus (etanol), czy metanol. Oceń ten pomysł i uzasadnij odpowiedź dwoma argumentami.'
hint: 'Przypomnij sobie właściwości fizyczne i toksyczność metanolu.'
answer: 'To bardzo niebezpieczny i nieskuteczny pomysł. Po pierwsze, **metanol i etanol mają niemal identyczny wygląd i zapach**, więc nie da się ich odróżnić węchem. Po drugie, **metanol jest silnie toksyczny** także po wdychaniu jego oparów – nieoznakowane odczynniki i płyny techniczne zawsze traktuje się jako potencjalną truciznę i nigdy się ich nie próbuje ani intensywnie nie wącha.'
```

## Sprawdź się

```quiz
title: 'Sprawdź wiedzę: denaturacja białka i toksyczność alkoholi'
questions:
  - question: Co zaobserwujesz po dodaniu stężonego etanolu do probówki ze świeżym białkiem jaja kurzego?
    options:
      - text: Białko zmętnieje i zetnie się w biały, stały osad, którego nie da się już rozpuścić wodą.
        correct: true
      - text: Białko rozpuści się całkowicie i stanie się jeszcze bardziej przezroczyste.
        feedback: Etanol nie poprawia rozpuszczalności białka jaja – wręcz przeciwnie, wywołuje jego nieodwracalną denaturację.
      - text: Białko zetnie się na chwilę, ale po dolaniu wody wróci do pierwotnego stanu płynnego.
        feedback: Denaturacja białka jest procesem nieodwracalnym – po zniszczeniu struktury przestrzennej białko nie wraca do stanu wyjściowego.
      - text: Nie zajdzie żadna widoczna zmiana, bo denaturacja wymaga gotowania.
        feedback: Wysoka temperatura to tylko jeden z czynników denaturujących. Etanol ścina białko już w temperaturze pokojowej!
    explanation: Etanol powoduje nieodwracalną denaturację białka – zniszczenie jego struktury przestrzennej objawiające się zmętnieniem i ścięciem.
  - question: Na czym polega denaturacja białka?
    options:
      - text: Na nieodwracalnym zniszczeniu jego przestrzennej struktury, przez co białko traci swoje naturalne właściwości.
        correct: true
      - text: Na zamrożeniu wody otaczającej cząsteczki białka.
        feedback: Zamrożenie wody to odwracalna przemiana fizyczna, a denaturacja niszczy samo zwinięcie łańcucha białkowego.
      - text: Na odwracalnym wymieszaniu białka z wodą bez zmiany jego budowy.
        feedback: Wymieszanie białka jaja z wodą (próba kontrolna) nie niszczy jego struktury i nie jest denaturacją.
      - text: Na spaleniu białka do dwutlenku węgla i pary wodnej.
        feedback: Denaturacja nie wymaga spalania – zachodzi np. pod wpływem etanolu w temperaturze pokojowej.
  - question: Które zdanie o metanolu ($\text{CH}_3\text{OH}$) jest PRAWDZIWE?
    options:
      - text: Jest bezbarwną cieczą o zapachu niemal nieodróżnialnym od etanolu, a już mała dawka może spowodować ślepotę lub śmierć.
        correct: true
      - text: Łatwo odróżnić go od etanolu, ponieważ ma intensywną niebieską barwę i gryzący zapach siarki.
        feedback: Czysty metanol jest bezbarwny i pachnie niemal tak samo jak etanol – właśnie dlatego pomyłki są tak śmiertelnie groźne!
      - text: Jest mniej szkodliwy niż etanol, ponieważ jego cząsteczka zawiera mniej atomów węgla.
        feedback: Jest dokładnie odwrotnie – metanol jest znacznie silniejszą trucizną niż etanol, bo w wątrobie przekształca się w silnie toksyczne związki niszczące m.in. nerw wzrokowy.
      - text: Szkodzi wyłącznie po wypiciu – jego opary są całkowicie nieszkodliwe.
        feedback: Metanol wchłania się do organizmu również przez drogi oddechowe i skórę.
  - question: Dlaczego spożywanie etanolu jest szczególnie groźne dla nastolatków?
    options:
      - text: Ponieważ ich mózg wciąż intensywnie się rozwija (do ok. 25. roku życia), więc alkohol łatwiej zaburza pamięć, uczenie się i prowadzi do uzależnienia.
        correct: true
      - text: Ponieważ u nastolatków etanol zamienia się w organizmie w metanol.
        feedback: Etanol nie zamienia się w metanol – sam etanol i produkty jego rozkładu szkodzą rozwijającemu się układowi nerwowemu oraz wątrobie.
      - text: Ponieważ nastolatki nie mają w organizmie żadnych białek.
        feedback: Białka są podstawowym budulcem każdego żywego organizmu niezależnie od wieku!
      - text: Etanol szkodzi wyłącznie po 30. roku życia, gdy zwalnia praca wątroby.
        feedback: Jest odwrotnie – rozwijający się organizm nastolatka jest na działanie etanolu znacznie bardziej wrażliwy.
  - question: Który narząd wykonuje główną pracę przy rozkładaniu alkoholu w organizmie i jest szczególnie narażony na uszkodzenie przy częstym spożywaniu etanolu?
    options:
      - text: Wątroba
        correct: true
      - text: Płuca
        feedback: Przez płuca wydychana jest tylko niewielka część alkoholu – głównym „laboratorium” rozkładającym etanol jest wątroba.
      - text: Śledziona
        feedback: Śledziona odpowiada m.in. za układ odpornościowy i usuwanie zużytych krwinek, a rozkład alkoholu zachodzi głównie w wątrobie.
      - text: Kości
        feedback: Głównym narządem metabolizującym alkohol jest wątroba.
```

## Podsumowanie

- **Denaturacja białka** to nieodwracalne zniszczenie jego struktury przestrzennej, prowadzące do ścięcia białka i utraty jego funkcji biologicznych.
- W doświadczeniu z białkiem jaja kurzego lub świeżą wątróbką **etanol** wywołuje wyraźną denaturację, podczas gdy w **próbie kontrolnej z wodą** białko się nie ścina.
- **Metanol** ($\text{CH}_3\text{OH}$) jest **silną trucizną** – wygląda, pachnie i smakuje niemal identycznie jak etanol, a już niewielka dawka może uszkodzić **nerw wzrokowy** (powodując trwałą ślepotę) albo doprowadzić do śmierci.
- Nigdy nie wolno spożywać alkoholu z niepewnego, nieoznakowanego źródła ani płynów technicznych.
- **Etanol** ($\text{C}_2\text{H}_5\text{OH}$) również jest substancją toksyczną: spowalnia reakcje i koordynację, obciąża wątrobę, a u nastolatków szczególnie silnie zaburza rozwój mózgu i sprzyja uzależnieniu.
