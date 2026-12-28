---
title: "Polimery addycyjne (PE, PP, PCW, PTFE, PS, PMMA): jak z małych monomerów powstają gigantyczne łańcuchy?"
requirements: ["XIII.4", "XIII.5"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz mechanizm polimeryzacji addycyjnej oraz rozróżnisz pojęcia monomer, mer i polimer,'
  - 'na podstawie wzoru fragmentu polimeru bezbłędnie wskażesz mer i zapiszesz wzór jego monomeru,'
  - 'powiążesz budowę podstawników z właściwościami i zastosowaniami sześciu najważniejszych tworzyw addycyjnych: PE, PP, PCW, PTFE, PS i PMMA.'
keywords: [polimer, monomer, mer, polimeryzacja addycyjna, polietylen, polipropylen, teflon, polistyren, pleksi]
---

## Jak z niewidzialnego gazu powstaje twarda nakrętka od butelki?

Rozejrzyj się wokół: obudowa smartfona, izolacja kabla ładowarki, ramy okienne, przezroczysta linijka, kubek do jogurtu i nieprzywierająca powłoka patelni. Wszystkie te przedmioty mają całkowicie różne właściwości – jedne są miękkie i elastyczne, inne sztywne jak szkło, a jeszcze inne znoszą ogień pod patelnią bez przywierania jajecznicy.

A teraz najciekawsze: fundamentem wielu z nich jest gaz znany choćby z dojrzewających bananów i jabłek – **eten (etylen, $\text{CH}_2=\text{CH}_2$)** albo jego najbliżsi krewni! W temperaturze pokojowej eten jest bezbarwnym, łatwopalnym gazem o masie cząsteczkowej zaledwie $28\text{ u}$. Jak to możliwe, że z samych tylko małych, lotnych cząsteczek gazu powstaje twardy kanister albo wytrzymała rura wodociągowa?

Odpowiedź kryje się w jednym z najbardziej genialnych mechanizmów chemii – **polimeryzacji addycyjnej**.

## Głębokie „dlaczego?”: jak działa polimeryzacja addycyjna?

```recap
title: Przypomnienie – alkeny, wiązania podwójne i oddziaływania międzycząsteczkowe
tabs:
  - label: Alkeny i wiązanie C=C
    text: |
      Alkeny to węglowodory nienasycone zawierające wiązanie podwójne $\text{C}=\text{C}$. Słabsza składowa tego wiązania łatwo otwiera się w reakcjach przyłączania (addycji) oraz polimeryzacji.
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/alkeny-addycja-i-polimeryzacja
  - label: Wiązania σ i π
    text: |
      W wiązaniu podwójnym jedna para elektronów tworzy mocne wiązanie na osi między atomami ($\sigma$), a druga słabsze, bardziej odsłonięte wiązanie ($\pi$), które otwiera się jako pierwsze.
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/bloki-s-p-wiazania-sigma-pi-i-alotropia
  - label: Oddziaływania międzycząsteczkowe
    text: |
      Długie niepolarne łańcuchy przyciągają się siłami van der Waalsa. Im dłuższy łańcuch, tym większa powierzchnia styku i tym twardszy, mniej lotny staje się materiał.
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/wiazania-wodorowe-i-wlasciwosci-fizyczne
```

Spójrz na cząsteczkę etenu: $\text{CH}_2=\text{CH}_2$. Pomiędzy dwoma atomami węgla leży **wiązanie podwójne** złożone z dwóch wspólnych par elektronowych, ale te dwa wiązania **nie są równe**:
- pierwsza para tworzy mocne, trwałe wiązanie na linii łączącej jądra obu atomów węgla;
- **druga para tworzy wiązanie słabsze i bardziej odsłonięte**, które łatwo otworzyć.

Gdy w reaktorze pojawi się odpowiedni bodziec – **katalizator** (substancja przyspieszająca reakcję) lub **inicjator** (cząsteczka uruchamiająca start łańcucha) – w pierwszej cząsteczce słabsze wiązanie otwiera się. Uwolnione elektrony łączą się z sąsiednią cząsteczką etenu, ta otwiera swoje wiązanie i chwyta kolejną.

W ułamku sekundy z małych cząsteczek wyjściowych (**monomerów**) powstaje jeden gigantyczny łańcuch – **polimer**, złożony z tysięcy jednakowych, powtarzających się klocków zwanych **merami**. Zastąpienie słabszej części wiązania $\text{C}=\text{C}$ mocnymi wiązaniami pojedynczymi $-\text{C}-\text{C}-$ obniża energię układu, więc polimer jest bardzo trwały.

W tej reakcji **nie powstaje żaden produkt uboczny**: wszystkie atomy monomerów w całości wchodzą do łańcucha. Dlatego nazywamy ją **polimeryzacją addycyjną** (od łac. *additio* – dodawanie).

A dlaczego z gazu robi się ciało stałe? Cząsteczka polietylenu zawiera nie $2$, lecz nawet $50\,000$ atomów węgla. Tak długie łańcuchy splatają się ze sobą i silnie przyciągają sumą **sił van der Waalsa** (słabych przyciągań działających między stykającymi się niepolarnymi powierzchniami).

Zobacz teraz tę przemianę na czterech cząsteczkach etenu i innych monomerów.

```scene
model: chemia/polimeryzacja-addycyjna
title: 'Od czterech cząsteczek gazu do jednego łańcucha'
caption: 'Naciśnij „Polimeryzuj” (w trakcie – pauza). Cztery cząsteczki to wycinek: w prawdziwym łańcuchu są ich tysiące. Zapis płaski, jak we wzorze strukturalnym – nie pokazuje kątów między wiązaniami.'
height: 470
controls:
  - id: monomer
    label: Monomer
    type: choice
    value: eten
    options:
      - { value: eten, label: eten }
      - { value: propen, label: propen }
      - { value: chlorek-winylu, label: chlorek winylu }
      - { value: tetrafluoroeten, label: tetrafluoroeten }
      - { value: styren, label: styren }
      - { value: metakrylan, label: metakrylan metylu }
  - { id: polimer, label: Gotowy łańcuch, type: toggle, value: false }
  - { id: mer, label: Zaznacz mer, type: toggle, value: true }
steps:
  - title: Cztery cząsteczki etenu
    text: 'Każda cząsteczka to dwa atomy węgla i cztery atomy wodoru. Między atomami węgla są **dwie kreski** – wiązanie podwójne $\text{C}=\text{C}$. Limonkowa kreska to to słabsze, „drugie” wiązanie.'
    state: { monomer: eten, polimer: false, mer: true }
    focus: wiazanie-podwojne
  - title: Twoja kolej – uruchom reakcję
    text: 'Naciśnij **Polimeryzuj**. W pierwszej cząsteczce słabsze wiązanie się otwiera: każdy z dwóch atomów węgla zostaje z jednym niesparowanym elektronem (żółta kropka) i „szuka” sąsiada.'
    state: { monomer: eten, polimer: false, mer: true }
  - title: Efekt domina
    text: 'Każda kolejna cząsteczka robi to samo: otwiera swoje wiązanie podwójne i łączy się **pojedynczym** wiązaniem $\text{C}-\text{C}$ z końcem łańcucha. Popatrz na liczniki – cząsteczek ubywa, wiązań podwójnych też.'
    state: { monomer: eten, polimer: true, mer: false }
    focus: lancuch
  - title: Nic nie odpadło
    text: 'Liczba atomów przed reakcją i po niej jest **taka sama** – wszystkie weszły do łańcucha. Dlatego polimeryzację addycyjną zapisujemy bez produktu ubocznego.'
    state: { monomer: eten, polimer: true, mer: false }
    focus: licznik
  - title: Mer – powtarzający się fragment
    text: 'Nawias obejmuje **dwa atomy węgla łańcucha głównego z ich podstawnikami**. To jest mer. Litera $n$ mówi, ile razy się powtarza, a przerywane linie – że łańcuch biegnie dalej w obie strony.'
    state: { monomer: eten, polimer: true, mer: true }
    focus: mer
  - title: Inny podstawnik – ten sam mechanizm
    text: 'W chlorku winylu jeden atom wodoru zastępuje atom chloru. Wiązanie podwójne otwiera się tak samo, a chlor **przepisuje się bez zmian** – trafia co drugi atom węgla łańcucha.'
    state: { monomer: chlorek-winylu, polimer: true, mer: true }
    focus: podstawnik
  - title: Sprawdź pozostałe monomery
    text: 'Wybierz pod sceną propen, tetrafluoroeten, styren albo metakrylan metylu i uruchom reakcję. Za każdym razem zmienia się tylko to, co wisi z boku łańcucha.'
    state: { monomer: propen, polimer: false, mer: true }
parts:
  - id: wiazanie-podwojne
    name: Wiązanie podwójne C=C
    text: 'Dwie wspólne pary elektronowe. Jedna tworzy mocne wiązanie na linii łączącej atomy węgla, druga – słabsze, które otwiera się pod wpływem katalizatora albo inicjatora.'
  - id: lancuch
    name: Łańcuch główny
    text: 'Atomy węgla połączone pojedynczymi wiązaniami $\text{C}-\text{C}$. Limonkowe kreski to nowe wiązania, które powstały między cząsteczkami monomeru.'
  - id: podstawnik
    name: Podstawniki
    text: 'Atomy i grupy przyczepione z boku łańcucha: H, Cl, F, $\text{CH}_3$, pierścień $\text{C}_6\text{H}_5$ albo grupa estrowa. To one decydują o właściwościach tworzywa.'
  - id: mer
    name: Mer
    text: 'Najmniejszy powtarzający się fragment łańcucha: dwa atomy węgla łańcucha głównego wraz z podstawnikami. Widoczny po zakończeniu reakcji.'
  - id: rownanie
    name: Równanie reakcji
    text: 'Zapis ogólny: $n$ cząsteczek monomeru daje łańcuch z $n$ merów. Po prawej stronie nie ma żadnego produktu ubocznego.'
  - id: licznik
    name: Liczniki
    text: 'Liczone z rysunku: ile jest osobnych cząsteczek, ile wiązań podwójnych i ile atomów razem.'
```

```text
  Monomery (osobne czasteczki z wiazaniem podwojnym C=C):

    H   H        H   H        H   H
    |   |        |   |        |   |
    C = C   +    C = C   +    C = C   +  ...
    |   |        |   |        |   |
    H   H        H   H        H   H

         |   otwarcie slabszego drugiego wiazania (katalizator / inicjator)
         v

  Polimer (jeden dlugi lancuch pojedynczych wiazan C-C):

       H   H   H   H   H   H
       |   |   |   |   |   |
   --- C - C - C - C - C - C ---      zapis skrocony:  [-CH2-CH2-]n
       |   |   |   |   |   |
       H   H   H   H   H   H
```

```callout
kind: definicja
title: Monomer, mer, polimer i stopień polimeryzacji
text: |
  - **Monomer** (*gr. monos = jeden*) – mała, wyjściowa cząsteczka, z której budowany jest polimer (w polimeryzacji addycyjnej zawiera wiązanie wielokrotne, najczęściej podwójne $\text{C}=\text{C}$).
  - **Mer** (*gr. meros = część*) – powtarzający się fragment strukturalny w łańcuchu polimeru (np. $-\text{CH}_2-\text{CH}_2-$).
  - **Polimer** (*gr. polys = wiele*) – wielkocząsteczkowy związek chemiczny (makrocząsteczka) zbudowany z bardzo wielu powtarzających się merów.
  - **Stopień polimeryzacji ($n$)** – liczba merów połączonych w jeden łańcuch polimeru. Ogólny zapis reakcji dla pochodnych etenu (gdzie $\text{X}$ to podstawnik): $n\,\text{CH}_2=\text{CHX} \longrightarrow [-\text{CH}_2-\text{CHX}-]_n$.
```

## Jak z wzoru polimeru błyskawicznie odzyskać wzór monomeru?

To jedna z najważniejszych umiejętności w chemii tworzyw. W polimeryzacji addycyjnej nic nie odpada, a wiązanie podwójne $\text{C}=\text{C}$ tylko otwiera się na sąsiednie cząsteczki. Możesz więc cofnąć ten proces w myśli: wycinasz jeden mer i zamykasz jego końce z powrotem w $\text{C}=\text{C}$.

Zobacz ten prosty schemat na rysunku.

```scene
model: chemia/polimeryzacja-addycyjna
title: 'Cofnij reakcję: od łańcucha do monomeru'
caption: 'Przejdź kroki po kolei. W dwóch pierwszych nazwa i wzór monomeru są zakryte – spróbuj podać je, zanim przejdziesz dalej.'
height: 470
params: { monomer: chlorek-winylu }
steps:
  - title: Fragment nieznanego łańcucha
    text: 'Widzisz kawałek polimeru. W łańcuchu głównym są same pojedyncze wiązania, a co drugi atom węgla ma atom chloru. Co się tu powtarza?'
    state: { polimer: true, mer: false, zagadka: true }
  - title: Wytnij mer
    text: 'Najmniejszy powtarzający się klocek to **dwa atomy węgla łańcucha głównego** z podstawnikami: $-\text{CH}_2-\text{CHCl}-$. Z jakiej cząsteczki powstał? Zapisz wzór na kartce.'
    state: { polimer: true, mer: true, zagadka: true }
    focus: mer
  - title: Zamknij wolne końce
    text: 'Po wycięciu każdy z dwóch atomów węgla ma tylko 3 wiązania. Brakujące wiązanie zamykają między sobą – wraca wiązanie podwójne. Monomer to $\text{CH}_2=\text{CHCl}$, czyli chloroeten (chlorek winylu).'
    state: { polimer: false, mer: true, zagadka: false }
    focus: wiazanie-podwojne
  - title: Kontrola
    text: 'Policz kreski przy każdym atomie węgla monomeru: zawsze cztery. Uruchom **Polimeryzuj** i sprawdź, że z tych cząsteczek powstaje dokładnie ten sam łańcuch.'
    state: { polimer: false, mer: true, zagadka: false }
parts:
  - id: mer
    name: Mer
    text: 'Dwa atomy węgla łańcucha głównego z podstawnikami – fragment, który powtarza się $n$ razy.'
  - id: wiazanie-podwojne
    name: Wiązanie podwójne monomeru
    text: 'Powstaje w myśli z dwóch „wolnych końców” wyciętego meru.'
  - id: podstawnik
    name: Podstawniki
    text: 'Przepisujesz je bez zmian – w monomerze są przy tych samych atomach węgla co w merze.'
```

```steps
title: Algorytm odzyskiwania monomeru w 4 prostych krokach
steps:
  - icon: 🔍
    title: 'Krok 1: Odnajdź powtarzający się fragment (mer)'
    text: 'Spójrz na długi łańcuch, np. $-\text{CH}_2-\text{CHCl}-\text{CH}_2-\text{CHCl}-\text{CH}_2-\text{CHCl}-$. Wytnij najmniejszy powtarzający się klocek z dwoma atomami węgla z głównego łańcucha (wraz z ich podstawnikami): $-\text{CH}_2-\text{CHCl}-$.'
  - icon: ✂️
    title: 'Krok 2: Usuń nawiasy, literę n i wiązania zewnętrzne'
    text: 'Z zapisu $[-\text{CH}_2-\text{CHCl}-]_n$ zostaje sam fragment z dwoma „wolnymi końcami”: $\cdot\text{CH}_2-\text{CHCl}\cdot$.'
  - icon: 🔗
    title: 'Krok 3: Zamknij wolne końce w wiązanie podwójne C=C'
    text: 'Każdy z dwóch atomów węgla łańcucha głównego ma teraz tylko 3 wiązania, więc zamykają one swoje „wolne ręce” między sobą! Otrzymujesz monomer: $\text{CH}_2=\text{CHCl}$ (chloroeten, czyli chlorek winylu).'
  - icon: ✅
    title: 'Krok 4: Kontrola czterowartościowości węgla'
    text: 'Policz wiązania przy każdym atomie węgla w monomerze: pierwszy tworzy $2 + 2 = 4$ wiązania ($2$ z wodorem i $2$ w wiązaniu podwójnym), a drugi tworzy $1 + 1 + 2 = 4$ wiązania ($1$ z wodorem, $1$ z chlorem i $2$ w wiązaniu podwójnym). Jeśli suma jest inna niż $4$, sprawdź, czy nie brakuje żadnego podstawnika!'
done: Teraz odczytasz monomer z każdego polimeru addycyjnego!
```

```derivation
title: 'Przykład – monomer dla PMMA (pleksi)'
intro: 'Dane: wzór PMMA (pleksi) – mer ma przy drugim atomie węgla dwa podstawniki: grupę metylową ($-\text{CH}_3$) i grupę estrową ($-\text{COOCH}_3$). Szukane: wzór monomeru.'
idea: 'Polimeryzacja addycyjna „otwiera” wiązanie podwójne: $\text{C}=\text{C}$ w monomerze staje się pojedyncze, a uwolnione wiązania łączą sąsiednie cząsteczki w łańcuch. Żeby odzyskać monomer, cofamy ten proces: bierzemy jeden mer, odcinamy wiązania do sąsiadów i zamykamy je z powrotem w $\text{C}=\text{C}$.'
steps:
  - eq: '\left[-\text{CH}_2-\text{C}(\text{CH}_3)(\text{COOCH}_3)-\right]_n'
    op: 'Usuwamy nawias, indeks $n$ i wiązania zewnętrzne'
    why: 'Nawias z indeksem $n$ mówi tylko, że ten sam mer powtarza się $n$ razy. Kreski wychodzące poza nawias to wiązania z sąsiednimi merami – w samym monomerze ich nie ma. Podstawniki boczne, nawet rozbudowane, przepisujemy bez zmian.'
  - eq: '\cdot\text{CH}_2-\text{C}(\text{CH}_3)(\text{COOCH}_3)\cdot'
    op: 'Zamykamy wolne końce w wiązanie podwójne $\text{C}=\text{C}$'
    why: 'Każdy z dwóch węgli łańcucha głównego ma teraz tylko $3$ wiązania. Gdy wolne elektrony z obu końców utworzą drugie wiązanie między tymi węglami, każdy znów ma $4$ wiązania – odtwarzamy wiązanie podwójne, które polimeryzacja otworzyła.'
final: '\text{CH}_2=\text{C}(\text{CH}_3)\text{COOCH}_3'
result: 'Monomerem pleksi (PMMA) jest **metakrylan metylu**. Kontrola czterowartościowości: pierwszy węgiel tworzy $2 + 2 = 4$ wiązania, a drugi $2 + 1 + 1 = 4$ (wiązanie podwójne, $-\text{CH}_3$ i $-\text{COOCH}_3$).'
```

## Wielka szóstka polimerów addycyjnych: jak podstawnik zmienia wszystko?

Wszystkie sześć najważniejszych polimerów addycyjnych ma dokładnie ten sam szkielet: pojedyncze wiązania $-\text{C}-\text{C}-\text{C}-\text{C}-$. O ogromnych różnicach między miękką folią, twardą rurą, teflonem i szkłem akrylowym decydują **podstawniki** – atomy lub grupy atomów przyłączone z boku łańcucha zamiast atomów wodoru.

### 1. PE – polietylen
Powstaje z **etenu** ($\text{CH}_2=\text{CH}_2$), więc wzdłuż łańcucha ma wyłącznie małe atomy wodoru: $[-\text{CH}_2-\text{CH}_2-]_n$. Jest lekki (pływa po wodzie!), odporny na kwasy i zasady, ale ma dwie odmiany zależne od kształtu łańcuchów:
- **HDPE** (polietylen dużej gęstości) – długie, **nierozgałęzione** łańcuchy, które układają się ciasno jak ołówki w pudełku. Jest sztywny, twardy i wytrzymały (nakrętki, kanistry, butelki po chemii gospodarczej, rury wodociągowe).
- **LDPE** (polietylen małej gęstości) – łańcuchy mają liczne boczne **rozgałęzienia**, więc nie mogą się ciasno upakować. Materiał jest miękki, giętki i łatwo rozciągliwy (folie spożywcze, worki, reklamówki).

### 2. PP – polipropylen
Powstaje z **propenu** ($\text{CH}_2=\text{CH}-\text{CH}_3$). Co drugi atom węgla ma boczną grupę metylową ($-\text{CH}_3$), która utrudnia ślizganie się łańcuchów i podnosi temperaturę topnienia (ok. $160\text{–}170^\circ\text{C}$ wobec ok. $110\text{–}135^\circ\text{C}$ dla PE).

PP jest sztywniejszy od PE i niezwykle odporny na wielokrotne zginanie. Robi się z niego **pojemniki do mikrofalówki**, **strzykawki** (znoszą sterylizację parą), zderzaki, liny oraz nakrętki szamponów z „żywym zawiasem”.

### 3. PCW (PVC) – poli(chlorek winylu)
Powstaje z **chloroetenu** (chlorku winylu, $\text{CH}_2=\text{CHCl}$). Co drugi atom węgla ma tu silnie elektroujemny atom **chloru**, więc wiązanie $\text{C}-\text{Cl}$ jest **polarne** ($\text{C}^{\delta+}-\text{Cl}^{\delta-}$). Sąsiednie łańcuchy przyciągają się elektrycznie (**oddziaływania dipol–dipol**), przez co czysty PCW jest twardy i sztywny – idealny na **rury kanalizacyjne** i **ramy okienne**.

Po dodaniu **plastyfikatorów** (substancji rozluźniających i zmiękczających tworzywo) powstają z niego elastyczne izolacje kabli i węże ogrodowe. Obecność chloru czyni PCW trudnopalnym, lecz w silnym pożarze uwalnia on toksyczny, żrący chlorowodór ($\text{HCl}$).

### 4. PTFE – politetrafluoroetylen (teflon)
Powstaje z **tetrafluoroetenu** ($\text{CF}_2=\text{CF}_2$), w którym wszystkie cztery atomy wodoru zastąpiono atomami **fluoru**: $[-\text{CF}_2-\text{CF}_2-]_n$.

```callout
kind: ciekawostka
title: 'Głębokie „dlaczego?”: czemu jajecznica nie przywiera do teflonu?'
text: 'Wiązanie $\text{C}-\text{F}$ należy do **najsilniejszych wiązań pojedynczych** w chemii organicznej – dlatego PTFE jest odporny na żrące kwasy i temperatury aż do ok. $260^\circ\text{C}$. Atomy fluoru szczelnie osłaniają łańcuch i bardzo ciasno trzymają swoje elektrony, przez co powierzchnia teflonu nie tworzy wiązań wodorowych z wodą i generuje znikome siły van der Waalsa z tłuszczami.'
```

PTFE stosuje się na powłoki patelni oraz taśmy uszczelniające w hydraulice. Powstają z niego także śliskie łożyska bez smaru, odporna aparatura chemiczna i wodoodporne, oddychające membrany w kurtkach górskich (np. Gore-Tex).

### 5. PS – polistyren
Powstaje ze **styrenu** (fenyloetenu, $\text{CH}_2=\text{CH}-\text{C}_6\text{H}_5$). Bocznym podstawnikiem jest tu duży, sztywny **pierścień benzenowy** ($-\text{C}_6\text{H}_5$ – płaski pierścień sześciu atomów węgla), który utrudnia zginanie łańcucha. Lity polistyren jest twardy, przezroczysty i dość kruchy (pudełka, kubki, obudowy).

Po spienieniu gazem (np. pentanem) powstaje **styropian**, złożony w ok. $98\%$ z nieruchomego powietrza w zamkniętych pęcherzykach. Ponieważ powietrze świetnie izoluje ciepło i amortyzuje wstrząsy, styropian służy do ociepleń budynków i pakowania elektroniki.

### 6. PMMA – poli(metakrylan metylu) (pleksi, szkło akrylowe)
Powstaje z **metakrylanu metylu** ($\text{CH}_2=\text{C}(\text{CH}_3)\text{COOCH}_3$). Dwa niesymetryczne podstawniki przy tym samym węglu ($-\text{CH}_3$ i grupa estrowa $-\text{COOCH}_3$) blokują układanie się łańcuchów w regularne kryształy – polimer pozostaje **amorficzny (bezpostaciowy)**.

Brak kryształków sprawia, że światło nie rozprasza się wewnątrz materiału: PMMA przepuszcza aż ok. **$92\%$ światła** (więcej niż zwykłe szkło), a jest dwukrotnie lżejszy i odporniejszy na stłuczenie. Używa się go na szyby lotnicze, reflektory, ściany wielkich akwariów, ekrany akustyczne i soczewki wewnątrzgałkowe.

### Zestawienie wielkiej szóstki

| Skrót | Nazwa polimeru | Wzór monomeru | Wzór polimeru (z merem) | Dlaczego ma takie właściwości? | Typowe zastosowania |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **PE** | polietylen | $\text{CH}_2=\text{CH}_2$ | $[-\text{CH}_2-\text{CH}_2-]_n$ | proste (HDPE) lub rozgałęzione (LDPE) łańcuchy niepolarne | folie, worki (LDPE); nakrętki, kanistry, rury (HDPE) |
| **PP** | polipropylen | $\text{CH}_2=\text{CH}-\text{CH}_3$ | $[-\text{CH}_2-\text{CH}(\text{CH}_3)-]_n$ | grupy $-\text{CH}_3$ usztywniają łańcuch i podnoszą $T_t$ | pudełka do mikrofalówki, strzykawki, zderzaki, liny |
| **PCW** (PVC) | poli(chlorek winylu) | $\text{CH}_2=\text{CHCl}$ | $[-\text{CH}_2-\text{CHCl}-]_n$ | polarne wiązania $\text{C}-\text{Cl}$ silnie przyciągają łańcuchy | rury kanalizacyjne, ramy okienne, izolacje kabli |
| **PTFE** | politetrafluoroetylen | $\text{CF}_2=\text{CF}_2$ | $[-\text{CF}_2-\text{CF}_2-]_n$ | supermocne wiązania $\text{C}-\text{F}$ i minimalne oddziaływania z innymi cząsteczkami | powłoki patelni, taśmy hydrauliczne, membrany odzieżowe |
| **PS** | polistyren | $\text{CH}_2=\text{CH}-\text{C}_6\text{H}_5$ | $[-\text{CH}_2-\text{CH}(\text{C}_6\text{H}_5)-]_n$ | duże, sztywne pierścienie benzenowe; łatwo się spienia | styropian (ocieplenia, opakowania), pudełka, kubki |
| **PMMA** | poli(metakrylan metylu) | $\text{CH}_2=\text{C}(\text{CH}_3)\text{COOCH}_3$ | $[-\text{CH}_2-\text{C}(\text{CH}_3)(\text{COOCH}_3)-]_n$ | budowa amorficzna nie rozprasza światła, niska gęstość | pleksi, reflektory, akwaria, szyby lotnicze, ekrany |

## Przećwicz rozpoznawanie monomerów i tworzyw

```match
title: Połącz polimer z jego znakiem rozpoznawczym
pairs:
  - { left: 'PE (polietylen)', right: 'monomer: eten; występuje w odmianie miękkiej (LDPE) i sztywnej (HDPE)' }
  - { left: 'PP (polipropylen)', right: 'monomer: propen; znosi sterylizację parą i wielokrotne zginanie' }
  - { left: 'PCW / PVC', right: 'zawiera polarne wiązania C–Cl; służy do produkcji rur i ram okiennych' }
  - { left: 'PTFE (teflon)', right: 'wszystkie atomy H zastąpione fluorem; rekordowo niska przyczepność' }
  - { left: 'PS (polistyren)', right: 'ma boczne pierścienie benzenowe; po spienieniu tworzy styropian' }
  - { left: 'PMMA (pleksi)', right: 'amorficzne szkło akrylowe przepuszczające ok. 92% światła' }
```

```reveal
title: 'Zadanie 1: Odzyskaj monomer ze wzoru nieznanego polimeru'
prompt: |
  Poniżej zapisano fragment łańcucha polimeru addycyjnego stosowanego do produkcji włókien syntetycznych przypominających wełnę (poli(akrylonitrylu)):

  $$
  -\text{CH}_2-\text{CH}(\text{CN})-\text{CH}_2-\text{CH}(\text{CN})-\text{CH}_2-\text{CH}(\text{CN})-
  $$

  (a) Zapisz wzór polimeru w nawiasach kwadratowych z zaznaczonym merem.
  (b) Zapisz wzór półstrukturalny monomeru.
hint: 'Znajdź powtarzający się dwuwęglowy fragment łańcucha głównego, a potem zamknij jego zewnętrzne wiązania w wiązanie podwójne $\text{C}=\text{C}$.'
idea: 'Łańcuch polimeru addycyjnego to ten sam dwuwęglowy fragment (mer) powtórzony wiele razy – każdy pochodzi z jednej cząsteczki monomeru, w której otworzyło się wiązanie $\text{C}=\text{C}$. Wzór monomeru odzyskujemy, cofając to otwarcie.'
parts:
  - label: '(a) wzór polimeru'
    steps:
      - text: 'Co dwa atomy węgla łańcucha głównego powtarza się ten sam fragment z grupą $-\text{CN}$:'
        eq: '-\text{CH}_2-\text{CH}(\text{CN})-'
        op: 'Ujmujemy mer w nawias i dopisujemy indeks $n$'
        why: 'Indeks $n$ (stopień polimeryzacji) mówi, ile takich samych merów połączyło się w jeden łańcuch – zamiast przepisywać fragment tysiące razy, zapisujemy go raz.'
    final: '\left[-\text{CH}_2-\text{CH}(\text{CN})-\right]_n'
  - label: '(b) wzór monomeru'
    steps:
      - eq: '\left[-\text{CH}_2-\text{CH}(\text{CN})-\right]_n'
        op: 'Usuwamy nawias, indeks $n$ i wiązania zewnętrzne'
        why: 'Kreski wychodzące poza nawias łączyły mer z sąsiadami – w pojedynczej cząsteczce monomeru ich nie ma.'
      - eq: '\cdot\text{CH}_2-\text{CH}(\text{CN})\cdot'
        op: 'Zamykamy wolne końce w wiązanie podwójne $\text{C}=\text{C}$'
        why: 'Łańcuch powstał przez otwarcie wiązań podwójnych – cofając ten proces, odtwarzamy $\text{C}=\text{C}$ między węglami szkieletu, a grupę $-\text{CN}$ przepisujemy bez zmian. Każdy węgiel ma znów $4$ wiązania: pierwszy $2 + 2$, drugi $2 + 1 + 1$.'
    final: '\text{CH}_2=\text{CH}-\text{CN}\ \ (\text{akrylonitryl})'
```

```reveal
title: 'Zadanie 2: Ile cząsteczek etenu wchodzi w jedną makrocząsteczkę PE?'
prompt: 'Średnia masa cząsteczkowa pewnego gatunku polietylenu wynosi $M_{\text{PE}} = 140\,000\text{ u}$. Oblicz średni stopień polimeryzacji $n$ tego polimeru (czyli liczbę merów w jednym łańcuchu). Przyjmij masy atomowe: $m_{\text{C}} = 12\text{ u}$, $m_{\text{H}} = 1\text{ u}$.'
hint: 'Najpierw oblicz masę jednego meru $-\text{CH}_2-\text{CH}_2-$ (jest taka sama jak masa cząsteczki monomeru $\text{C}_2\text{H}_4$, bo w polimeryzacji addycyjnej nic się nie odłącza!), a potem podziel masę polimeru przez masę meru.'
idea: 'Makrocząsteczka polietylenu to $n$ jednakowych merów połączonych w łańcuch, więc jej masa to $n$ razy masa meru. W polimeryzacji addycyjnej nic się nie odłącza – mer waży tyle co cząsteczka etenu.'
steps:
  - text: 'Mer $-\text{CH}_2-\text{CH}_2-$: $2$ atomy C i $4$ atomy H – tyle samo co cząsteczka etenu $\text{C}_2\text{H}_4$:'
    eq: 'M_{\text{mer}} = 2 \cdot 12\text{ u} + 4 \cdot 1\text{ u} = 28\text{ u}'
    op: 'Zapisujemy masę całego łańcucha'
    why: 'Przy otwieraniu wiązania podwójnego żaden atom nie odpada – cząsteczka etenu w całości staje się merem. Łańcuch z $n$ merów waży więc $n$ razy tyle co jeden mer.'
  - eq: 'M_{\text{PE}} = n \cdot M_{\text{mer}}'
    op: 'Dzielimy obie strony przez $M_{\text{mer}}$'
    why: 'Jak na wadze szalkowej: to samo działanie po obu stronach zachowuje równość, a po jednej stronie zostaje samo $n$.'
  - eq: 'n = \frac{M_{\text{PE}}}{M_{\text{mer}}}'
    op: 'Podstawiamy masy – unity się skracają'
    why: 'W liczniku i w mianowniku są unity, więc $n$ jest samą liczbą – liczbą merów w łańcuchu.'
  - eq: 'n = \frac{140\,000\text{ u}}{28\text{ u}}'
    op: 'Dzielimy: $140 : 28 = 5$'
    why: '$140\,000$ to $140 \cdot 1\,000$, a $140 : 28 = 5$ – wynik to $5 \cdot 1\,000$.'
final: 'n = 5\,000'
result: 'Średni stopień polimeryzacji wynosi **$n = 5\,000$**. Jedna makrocząsteczka tego polietylenu powstała z połączenia średnio **$5\,000$ cząsteczek gazowego etenu** (czyli zawiera aż $10\,000$ atomów węgla w łańcuchu!).'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Co jest warunkiem koniecznym, aby cząsteczka monomeru mogła ulec polimeryzacji addycyjnej takiej jak powstawanie PE, PP czy PTFE?'
    options:
      - text: 'Obecność wiązania wielokrotnego (najczęściej podwójnego $\text{C}=\text{C}$), które może się otworzyć i połączyć z sąsiednimi cząsteczkami.'
        correct: true
      - text: 'Obecność wyłącznie pojedynczych wiązań $\text{C}-\text{C}$ jak w etanie czy propanie.'
        feedback: 'Alkany mają same nasycone wiązania pojedyncze i nie ulegają polimeryzacji addycyjnej – brakuje im „dodatkowej pary rąk” z wiązania podwójnego.'
      - text: 'Wydzielanie cząsteczki wody przy przyłączaniu każdego kolejnego monomeru.'
        feedback: 'W polimeryzacji addycyjnej nie powstaje żaden produkt uboczny – wszystkie atomy monomerów wbudowują się w łańcuch.'
  - question: 'Który wzór przedstawia poprawny monomer służący do otrzymania poli(chlorku winylu) $[-\text{CH}_2-\text{CHCl}-]_n$?'
    options:
      - text: '$\text{CH}_2=\text{CHCl}$'
        correct: true
      - text: '$\text{CH}_3-\text{CH}_2\text{Cl}$'
        feedback: 'Chloroetan nie ma wiązania podwójnego $\text{C}=\text{C}$ i ma o dwa atomy wodoru za dużo w porównaniu z merem $-\text{CH}_2-\text{CHCl}-$.'
      - text: '$\text{CHCl}=\text{CHCl}$'
        feedback: 'Ten monomer ma aż dwa atomy chloru na cząsteczkę, więc dałby polimer $[-\text{CHCl}-\text{CHCl}-]_n$, a nie PCW.'
  - question: 'Dlaczego powierzchnia politetrafluoroetylenu (PTFE, teflonu) jest tak wyjątkowo śliska i nieprzywierająca?'
    options:
      - text: 'Ponieważ mocne wiązania $\text{C}-\text{F}$ szczelnie osłaniają łańcuch, a silnie elektroujemne atomy fluoru ciasno trzymają swoje elektrony, przez co oddziaływania międzycząsteczkowe z wodą i tłuszczami są minimalne.'
        correct: true
      - text: 'Ponieważ PTFE w czasie smażenia stale wydziela warstwę ciekłego oleju z wnętrza powłoki.'
        feedback: 'PTFE to czysto chemiczna powierzchnia polimerowa bez ukrytego oleju – jej nieprzywieralność wynika bezpośrednio z budowy elektronowej wiązań $\text{C}-\text{F}$.'
      - text: 'Ponieważ PTFE składa się z krótkich, gazowych cząsteczek, które odpychają się ładunkiem ujemnym.'
        feedback: 'PTFE jest długim, elektrycznie obojętnym polimerem o bardzo dużej masie cząsteczkowej.'
  - question: 'Które tworzywo najlepiej sprawdzi się jako lekki, odporny na stłuczenie i maksymalnie przezroczysty materiał na ścianę wielkiego akwarium lub szybę samolotu?'
    options:
      - text: 'PMMA – poli(metakrylan metylu), czyli pleksi'
        correct: true
      - text: 'HDPE – polietylen dużej gęstości'
        feedback: 'Częściowo krystaliczny HDPE jest mętny/nieprzezroczysty, więc nie nadaje się na przezroczyste szyby.'
      - text: 'PTFE – politetrafluoroetylen'
        feedback: 'PTFE jest białym, nieprzezroczystym tworzywem.'
```

## Podsumowanie

- **Polimeryzacja addycyjna** polega na łączeniu tysięcy małych cząsteczek z wiązaniem podwójnym (**monomerów**) w długi łańcuch (**polimer**) złożony z powtarzających się **merów** bez powstawania jakiegokolwiek produktu ubocznego.
- Aby ze wzoru polimeru $[-\text{CH}_2-\text{CHX}-]_n$ odzyskać wzór monomeru, wyodrębniamy mer, usuwamy wiązania zewnętrzne i zamykamy je w wiązanie podwójne $\text{C}=\text{C}$: $\text{CH}_2=\text{CHX}$.
- Mimo wspólnego szkieletu węglowego $-\text{C}-\text{C}-$, właściwości tworzyw dramatycznie zależą od **podstawników** i upakowania łańcuchów:
  - **PE** (LDPE miękki, HDPE sztywny), **PP** (wyższa $T_t$, odporny na zginanie) i **PCW** (polarne wiązania $\text{C}-\text{Cl}$ zwiększają sztywność).
  - **PTFE** (mocne wiązania $\text{C}-\text{F}$, brak przywierania), **PS** (pierścienie benzenowe, baza styropianu) i **PMMA** (amorficzne, przezroczyste szkło akrylowe).
