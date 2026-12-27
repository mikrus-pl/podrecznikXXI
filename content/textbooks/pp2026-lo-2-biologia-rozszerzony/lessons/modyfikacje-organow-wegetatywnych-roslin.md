---
title: "Modyfikacje korzeni, łodyg i liści jako adaptacje do środowiska"
kind: lekcja
requirements: ["IX.2.7"]
minutes: 45
status: recenzja
goals:
  - rozpoznasz główne modyfikacje korzeni, łodyg i liści u roślin lądowych i wodnych,
  - uzasadnisz, w jaki sposób konkretne przekształcenie organu wegetatywnego stanowi adaptację do warunków siedliska,
  - odróżnisz organy homologiczne (różne przekształcenia tego samego organu) od organów analogicznych (różne organy pełniące tę samą funkcję),
  - wyjaśnisz różnicę między trwałymi adaptacjami ewolucyjnymi a plastycznością fenotypową liści tego samego gatunku.
keywords: [modyfikacje organów, korzenie spichrzowe, pneumatofory, welamen, haustoria, kłącza, bulwy pędowe, rozłogi, ciernie, liście pułapkowe, homologia, analogia]
---

## Dlaczego bulwa ziemniaka nie jest korzeniem, a cierń kaktusa nie jest tym samym co kolec róży?

Gdy wkładasz na targu do jednego koszyka marchew, ziemniaki i cebulę, wszystkie trzy produkty wykopano spod ziemi i wszystkie magazynują pokarm. Botanik widzi w nich jednak trzy zupełnie różne organy: marchew to spichrzowy **korzeń**, ziemniak to podziemna **łodyga** (zdradzają ją „oczka”, czyli pąki), a cebula to krótka łodyga otoczona mięsistymi **liśćmi spichrzowymi**.

Zakorzeniona roślina nie potrafi uciec przed suszą, bagiennym mułem ani roślinożercami, dlatego ewolucja przekształciła jej korzenie, łodygi i liście w wyspecjalizowane narzędzia przetrwania. Rozpoznawanie prawdziwego pochodzenia organów pomoże Ci bezbłędnie odróżniać homologię od analogii oraz zrozumieć kolejne lekcje o odżywianiu, rozmnażaniu wegetatywnym i fotosyntezie na pustyni.

```recap
title: Zanim zaczniesz – odśwież budowę organów, zmienność roślin i typy ewolucji
prompt: Zanim przejdziesz do nietypowych przekształceń, możesz odświeżyć typową budowę korzenia, łodygi i liścia oraz pojęcia ewolucji zbieżnej i rozbieżnej.
tabs:
  - label: Typowa budowa korzenia, łodygi i liścia
    text: 'W typowej roślinie korzeń pobiera wodę i kotwiczy organizm, łodyga przewodzi i nosi pąki w węzłach, a liść przeprowadza fotosyntezę.'
    link: /lekcja/pp2026-lo-2-biologia-rozszerzony/budowa-pierwotna-i-wtorna-organow-roslin
    linkLabel: Wróć do poprzedniej lekcji o budowie organów
  - label: Zmienność roślin w terenie
    text: 'Nawet ten sam gatunek rośliny zmienia kształt i rozmiary liści w zależności od nasłonecznienia stanowiska.'
    link: /lekcja/pp2026-sp-8-biologia/zmiennosc-roslin-w-terenie
    linkLabel: Wróć do zmienności roślin (klasa VIII)
  - label: Ewolucja rozbieżna i zbieżna
    text: 'Dywergencja różnicuje ten sam organ w różne strony, a konwergencja upodabnia różne organy pełniące tę samą funkcję.'
    link: /lekcja/pp2026-lo-2-biologia-podstawowy/ewolucja-zbiezna-rozbiezna-i-rownolegla
    linkLabel: Wróć do typów ewolucji (LO podstawa)
```

## Plastyczność fenotypowa a trwałe modyfikacje ewolucyjne

Zanim przyjrzymy się skrajnym przekształceniom organów, warto odróżnić dwa poziomy przystosowań roślin. Pierwszy to **plastyczność fenotypowa (zmienność modyfikacyjna)** – zdolność organizmu o tym samym zestawie genów do zmiany rozmiarów lub kształtu organu pod wpływem środowiska. Nie jest to mutacja ani trwała zmiana dziedziczna przekazywana nasionom. Zobacz na przykładzie mniszka pospolitego, jak silnie samo nasłonecznienie zmienia blaszkę liściową.

```scene
model: biologia/zmiennosc-roslin
title: 'Plastyczność liści mniszka pospolitego na stanowisku słonecznym i cienistym'
caption: 'Porównaj długość i szerokość największego zdrowego liścia u 10 roślin w pełnym słońcu oraz w cieniu. Przesuwaj suwak pomiarów lub klikaj punkty na wykresie.'
height: 490
start: steps
params: { zmierzone: 10, srednie: true, odtwarzaj: false }
controls:
  - { id: zmierzone, label: Liczba zmierzonych roślin, type: slider, min: 1, max: 10, step: 1, value: 10 }
  - { id: srednie, label: Pokaż średnie, type: toggle, value: true }
steps:
  - title: 'Liście w pełnym słońcu – małe i mocno powcinane'
    text: 'Na nasłonecznionej łące liście mniszka są krótkie (średnio $8{,}0\ \text{cm}$), wąskie i głęboko powcinane. Mniejsza powierzchnia ogranicza przegrzewanie i nadmierną utratę wody przez transpirację.'
    focus: stanowisko-slonce
    state: { zmierzone: 10, srednie: true }
  - title: 'Liście w głębokim cieniu – długie i szerokie'
    text: 'Pod okapem drzew ten sam gatunek tworzy ponad dwukrotnie dłuższe ($19{,}0\ \text{cm}$) i szersze liście. Większa blaszka pozwala wyłapać jak najwięcej rozproszonego światła do fotosyntezy.'
    focus: stanowisko-cien
    state: { zmierzone: 10, srednie: true }
  - title: 'Wyraźny rozdział dwóch chmur punktów'
    text: 'Na wykresie obie grupy tworzą dwa rozłączne skupiska. Pokazuje to, że środowisko silnie modeluje budowę organu w ramach genetycznych możliwości gatunku.'
    focus: srednie
    state: { zmierzone: 10, srednie: true }
parts:
  - id: stanowisko-slonce
    name: Stanowisko słoneczne
    text: 'Liście krótsze, węższe i grubsze – przystosowanie do silnego nasłonecznienia i wyższej transpiracji.'
  - id: stanowisko-cien
    name: Stanowisko cieniste
    text: 'Liście długie, szerokie i cieńsze – maksymalizują powierzchnię chłonącą światło w półmroku.'
  - id: linijka
    name: Skala pomiarowa
    text: 'Jednakowa skala w centymetrach umożliwia rzetelne porównanie rozmiarów organów.'
  - id: wykres
    name: Wykres rozrzutu
    text: 'Każdy punkt odpowiada jednej roślinie; kliknięcie punktu wyświetla liść tego okazu.'
  - id: srednie
    name: Średnie dla stanowisk
    text: 'Krzyżyki wyznaczają średnią długość i szerokość liścia w obu środowiskach.'
```

Drugim poziomem są **trwałe modyfikacje ewolucyjne organów wegetatywnych**, czyli dziedziczne przekształcenia utrwalone w genach całych gatunków, a nie doraźna reakcja pojedynczej rośliny na cień. Powstają one w wyniku wielopokoleniowego doboru naturalnego i często całkowicie zmieniają wygląd oraz główną funkcję korzenia, łodygi lub liścia.

## Modyfikacje korzeni

Gdy gleba jest uboga w tlen, roślina rośnie wysoko na konarach drzew albo musi przetrwać mroźną zimę, korzeń przejmuje całkiem nowe zadania:

| Rodzaj modyfikacji korzenia | Przykłady roślin | Funkcja i związek ze środowiskiem |
|---|---|---|
| **Korzenie spichrzowe** (korzeń palowy lub bulwy korzeniowe) | marchew, burak, pietruszka, dalia, batat | gromadzą skrobię lub sacharozę w silnie rozwiniętym miękiszu spichrzowym, umożliwiając przetrwanie zimy i szybki start wiosną |
| **Korzenie oddechowe (pneumatofory)** | namorzyny, cypryśnik błotny | rosną pionowo ponad beztlenowy muł; doprowadzają $\text{O}_2$ przez przetchlinki i aerenchymę do zalanych korzeni (nie pobierają soli z powietrza) |
| **Korzenie powietrzne z welamenem** | storczyki tropikalne, filodendrony (epifity) | zwisają z konarów drzew; wielowarstwowa gąbczasta skórka (**welamen**) chłonie deszczówkę z powietrza (epifity nie są pasożytami drzewa) |
| **Korzenie podporowe i szkarpowe** | kukurydza, figowiec, wysokie drzewa lasów równikowych | wyrastają z dolnych węzłów łodygi lub nasady pnia i stabilizują wysoką roślinę na grząskim albo płytkim podłożu |
| **Korzenie czepne** | bluszcz pospolity | krótkie korzenie przybyszowe wyrastające wzdłuż pędu wczepiają się w szczeliny kory i murów, pomagając pnączu wspinać się ku światłu |
| **Korzenie ssawkowe (haustoria)** | jemioła pospolita, kanianka, zaraza | wrastają w wiązki przewodzące żywiciela, pobierając z jego drewna wodę i sole mineralne (półpasożyty) lub także asymilaty z łyka (pasożyty całkowite) |

## Modyfikacje łodyg

Łodyga może zejść pod ziemię, aby przeczekać mróz i suszę, zamienić się w organ fotosyntetyzujący na pustyni albo zastąpić wąsy wspinaczkowe w gęstym lesie:

- **Kłącza** (*kosaciec, perz właściwy, narecznica*): poziome, podziemne łodygi spichrzowe z węzłami, łuskowatymi liśćmi i pąkami. Służą do przetrwania zimy oraz szybkiego rozmnażania wegetatywnego (dlatego pocięte kłącze perzu łatwo odrasta).
- **Bulwy pędowe** (*ziemniak, kalarepa*): silnie zgrubiałe odcinki podziemnych (u ziemniaka) lub nadziemnych (u kalarepy) łodyg wypełnione miękiszem ze skrobią. Ich pędowe pochodzenie zdradzają zagłębione pąki („oczka”).
- **Rozłogi** (*truskawka, poziomka, rozchodnik*): cienkie, płożące się po ziemi łodygi o długich międzywęźlach, które ukorzeniają się w węzłach i dają początek nowym, samodzielnym roślinom.
- **Łodygi wodonośne i asymilacyjne (sukulenty pędowe i gałęziaki)**: u *kaktusów* i pustynnych *wilczomleczy* mięsista, zielona łodyga magazynuje wodę w miękiszu wodonośnym i przejmuje fotosyntezę za zredukowane liście. U *myszopłocha* spłaszczone łodygi (**gałęziaki / fyllokladia**) do złudzenia przypominają liście.
- **Wąsy pędowe i łodygi wijące się**: u *winorośli* część bocznych pędów przekształca się w czułe na dotyk wąsy owijające się wokół podpór, a u *chmielu* czy *powoju* wokół podpory owija się cała giętka łodyga.
- **Ciernie pędowe** (*tarnina, głóg, dzika grusza*): krótkie, zdrewniałe i ostro zakończone pędy boczne z własną wiązką przewodzącą, które skutecznie zniechęcają roślinożerne ssaki do zgryzania gałęzi.

```scene
model: biologia/oczka-bulwy
title: Który fragment bulwy może wypuścić pęd?
experiment: Wróć do pierwszego widoku. Co pozwala przewidzieć miejsce pojawienia się pędu, zanim zobaczysz zieloną łodygę?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: choice
    label: Szczegół
    value: 0
    options:
      - label: Bulwa
        value: 0
      - label: Fragmenty
        value: 1
      - label: Wynik
        value: 2
steps:
  - title: Pod ziemią
    text: Ziemniak rośnie pod ziemią. Samo położenie nie rozstrzyga, czy to korzeń, czy łodyga. Znajdź zagłębienia na bulwie. To oczka zawierające pąki.
    state:
      wartosc: 0
  - title: Pąki
    text: Porównaj dwa podobnej wielkości fragmenty. Tylko jeden ma oczko z żywym pąkiem. Oba mają zapas skrobi. Który ma szansę wypuścić pęd?
    state:
      wartosc: 1
  - title: Nowe pędy
    text: W tym przykładzie pęd wyrósł z oczka. Zapas skrobi w drugim fragmencie sam nie zastąpi pąka. Oczka są rozmieszczone w węzłach skróconej, zgrubiałej łodygi.
    state:
      wartosc: 2
```

## Modyfikacje liści

Liść jest najbardziej plastycznym organem rośliny. W skrajnych środowiskach potrafi niemal całkowicie zrezygnować z fotosyntezy na rzecz obrony, magazynowania, wspinaczki, a nawet polowania na owady:

- **Liście spichrzowe**: w **cebuli** (np. *cebula zwyczajna, tulipan*) krótka, spłaszczona łodyga zwana piętką dźwiga grube, bezchlorofilowe łuski liściowe bogate w cukry i wodę. U sukulentów liściowych (*aloes, grubosz, rozchodnik*) grube, zielone liście łączą fotosyntezę z magazynowaniem wody.
- **Ciernie liściowe** (*kaktusy, berberys, robinia akacjowa*): silnie zredukowane, zdrewniałe liście lub przylistki. U kaktusów minimalizują powierzchnię parowania w klimacie pustynnym i jednocześnie chronią pełną wody łodygę przed zwierzętami.
- **Wąsy czepne liściowe** (*groch zwyczajny, wyka*): szczytowe listki liścia złożonego zamieniają się w cienkie, zwijające się spiralnie nitki, które podtrzymują wiotką łodygę pnącza.
- **Liście łuskowate** (*pąki drzew, łodygi pasożytów*): drobne, bezchlorofilowe, często skórzaste i pokryte żywicą łuski chroniące delikatne stożki wzrostu przed mrozem i wysychaniem zimą.
- **Liście pułapkowe roślin drapieżnych** (*rosiczka okrągłolistna, muchołówka amerykańska, dzbanecznik, pływacz*): występują na kwaśnych, ubogich w przyswajalny azot torfowiskach. Rośliny te są samożywne (prowadzą fotosyntezę), ale chwytają i trawią drobne bezkręgowce, aby uzupełnić **deficyt związków azotu**. Rosiczka chwyta ofiary na lepkie włoski gruczołowe, muchołówka zamyka dwie klapy jak zatrzask, a dzbanecznik topi owady w liściu w kształcie dzbanka z enzymami trawiennymi.

## Homologia a analogia w modyfikacjach organów roślinnych

Zestawienie powyższych modyfikacji odsłania dwie kluczowe koncepcje ewolucyjne: **homologię** oraz **analogię**. **Narządy homologiczne** wywodzą się ze wspólnego organu wyjściowego, choć mogą pełnić odmienne funkcje – nie decyduje tu więc podobny wygląd zewnętrzny. **Narządy analogiczne** pełnią podobną funkcję i bywają do siebie podobne, ale powstały z różnych organów – ich zbieżność nie świadczy o wspólnym pochodzeniu danej struktury.

```steps
title: 'Jak odróżnić narządy homologiczne od analogicznych u roślin?'
steps:
  - icon: 🧬
    title: '1. Narządy homologiczne – wspólne pochodzenie, różne funkcje'
    text: 'Powstają przez modyfikację **tego samego organu wyjściowego** u różnych gatunków (efekt ewolucji rozbieżnej – dywergencji). Przykład: liść asymilacyjny jabłoni, cierń kaktusa, wąs czepny grochu, mięsista łuska cebuli i liść pułapkowy rosiczki są ze sobą **homologiczne**, bo wszystkie są przekształconymi liśćmi.'
  - icon: 🎯
    title: '2. Narządy analogiczne – różne pochodzenie, ta sama funkcja'
    text: 'Powstają z **różnych organów**, które niezależnie przystosowały się do pełnienia identycznej roli w podobnym środowisku (efekt ewolucji zbieżnej – konwergencji). Przykład: wąsy czepne grochu (z liścia) i wąsy czepne winorośli (z łodygi) są **analogiczne**.'
  - icon: 🌵
    title: '3. Klasyczna trójka pułapkowa: ciernie i kolce'
    text: '**Ciernie kaktusa** powstają z liści, **ciernie tarniny** z bocznych pędów (mają wiązki przewodzące – trudno je oderwać), a **kolce róży i maliny** to powierzchowne wytwory skórki i kory (łatwo je odłamać bez uszkodzenia drewna). Wszystkie trzy pełnią funkcję obronną – są więc **analogiczne**.'
done: 'Aby ustalić pochodzenie organu, zawsze szukaj pąków (cecha łodygi), wiązek przewodzących i położenia względem węzłów.'
```

```callout
kind: uwaga
title: Rośliny drapieżne nie są cudzożywne!
text: 'Częsty szkolny mit głosi, że rosiczka lub muchołówka są heterotrofami. W rzeczywistości wszystkie rośliny drapieżne mają chlorofil i wytwarzają związki organiczne w procesie **fotosyntezy** (są autotrofami pod względem źródła węgla i energii). Trawienie owadów służy im wyłącznie jako dodatkowe źródło **soli mineralnych – przede wszystkim azotu i fosforu** – których brakuje w ubogim podłożu torfowiskowym.'
```

## Sprawdź się w zadaniach

```reveal
title: 'Zadanie 1: Bulwa ziemniaka kontra korzeń marchwi'
prompt: 'Na stole leżą bulwa ziemniaka oraz korzeń spichrzowy marchwi. Oba organy są podziemne i magazynują węglowodany. Wyjaśnij, w jaki sposób można bez cięcia pod mikroskopem udowodnić, że bulwa ziemniaka jest zmodyfikowaną łodygą, oraz nazwij relację ewolucyjną między tymi dwoma organami.'
hint: 'Przyjrzyj się powierzchni bulwy ziemniaka – co wyrasta z niej wiosną w ciepłej spiżarni?'
answer: 'Na powierzchni bulwy ziemniaka znajdują się zagłębienia zwane „oczkami”, w których leżą **pąki boczne** osadzone w kątach silnie zredukowanych liści łuskowatych. Pąki i węzły występują wyłącznie na łodygach, nigdy na typowych korzeniach. Ponieważ bulwa ziemniaka (łodyga) i spichrzowy korzeń marchwi (korzeń) mają **różne pochodzenie**, lecz pełnią **tę samą funkcję spichrzową**, są to **narządy analogiczne**.'
```

```reveal
title: 'Zadanie 2: Adaptacje kaktusa do skrajnej suszy'
prompt: 'Kaktusy rosnące na gorących półpustyniach nie mają typowych płaskich blaszek liściowych, a zamiast nich wytwarzają gęste ciernie oraz grubą, żebrowaną, zieloną łodygę. Wyjaśnij, jak te dwie modyfikacje współdziałają w oszczędzaniu wody.'
hint: 'Pomyśl o powierzchni parowania, ochronie przed roślinożercami oraz miejscu magazynowania wody i prowadzenia fotosyntezy.'
answer: 'Przekształcenie liści w **ciernie** drastycznie zmniejsza powierzchnię transpiracji i chroni roślinę przed spragnionymi roślinożercami (a gęste ciernie dodatkowo rzucają cień na powierzchnię pędu). Funkcję fotosyntezy przejmuje zielona **łodyga**, która ma znacznie mniejszy stosunek powierzchni do objętości niż płaskie liście i mieści wewnątrz obszerny **miękisz wodonośny**, potrafiący zmagazynować zapas wody po krótkim deszczu.'
```

## Quiz podsumowujący

```quiz
title: 'Sprawdź się – modyfikacje organów wegetatywnych'
questions:
  - question: 'Która para struktur roślinnych stanowi przykład narządów homologicznych (mających wspólne pochodzenie z tego samego organu)?'
    options:
      - text: 'Wąsy czepne grochu oraz mięsiste łuski cebuli zwyczajnej.'
        correct: true
      - text: 'Wąsy czepne grochu oraz wąsy czepne winorośli.'
        feedback: 'Wąsy grochu są przekształconymi liśćmi, natomiast wąsy winorośli to zmodyfikowane łodygi – to para analogiczna.'
      - text: 'Ciernie kaktusa oraz ciernie tarniny.'
        feedback: 'Ciernie kaktusa pochodzą z liści, a ciernie tarniny z pędów bocznych – mają więc różne pochodzenie (są analogiczne).'
      - text: 'Bulwa ziemniaka oraz bulwa korzeniowa dalii.'
        feedback: 'Bulwa ziemniaka jest łodygą, a bulwa dalii korzeniem – to klasyczny przykład narządów analogicznych.'
    explanation: 'Zarówno wąsy czepne grochu, jak i spichrzowe łuski cebuli są zmodyfikowanymi liśćmi, mają więc wspólne pochodzenie narządowe (homologia).'
  - question: 'Jaką funkcję pełnią korzenie oddechowe (pneumatofory) u drzew namorzynowych i cypryśnika błotnego?'
    options:
      - text: 'Umożliwiają doprowadzenie tlenu z powietrza do podziemnych części korzenia zanurzonych w beztlenowym, grząskim mule.'
        correct: true
      - text: 'Służą do chwytania drobnych owadów i uzupełniania azotu.'
        feedback: 'Owady chwytają zmodyfikowane liście pułapkowe roślin drapieżnych, a nie korzenie oddechowe.'
      - text: 'Przeprowadzają fotosyntezę zamiast nieobecnych liści.'
        feedback: 'Namorzyny i cypryśnik mają w pełni rozwinięte zielone liście; pneumatofory odpowiadają za wymianę gazową w glebie.'
      - text: 'Magazynują skrobię na okres zimowy w miękiszu spichrzowym.'
        feedback: 'Pneumatofory są wypełnione miękiszem powietrznym (aerenchymą), a nie tkanką spichrzową.'
    explanation: 'W zalanych wodą, beztlenowych glebach korzenie nie mogłyby oddychać tlenowo bez wystających nad wodę pneumatoforów z aerenchymą.'
  - question: 'Dlaczego rośliny takie jak rosiczka okrągłolistna czy muchołówka wykształciły liście pułapkowe?'
    options:
      - text: 'Rosną na ubogich w przyswajalny azot torfowiskach i uzupełniają braki pierwiastków mineralnych, trawiąc ciała schwytanych bezkręgowców.'
        correct: true
      - text: 'Nie posiadają chlorofilu i muszą pobierać gotową glukozę od owadów.'
        feedback: 'Rośliny drapieżne są zielone, zawierają chlorofil i samodzielnie wytwarzają cukry w procesie fotosyntezy.'
      - text: 'Potrzebują owadów wyłącznie do zapylenia swoich liści.'
        feedback: 'Zapylanie zachodzi w kwiatach (które u rosiczki wyrastają na wysokim pędzie z dala od pułapek, aby nie zjadać własnych zapylaczy!).'
      - text: 'W ten sposób usuwają nadmiar wody na podmokłych terenach.'
        feedback: 'Usuwanie nadmiaru wody odbywa się przez transpirację lub gutację, a nie przez trawienie owadów.'
    explanation: 'Kwaśne torfowiska są skrajnie ubogie w dostępne związki azotu, dlatego trawienie białek owadów daje roślinom drapieżnym przewagę konkurencyjną.'
  - question: 'Czym różnią się kolce róży od cierni głogu lub tarniny?'
    options:
      - text: 'Kolce róży są powierzchownymi wytworami skórki i kory bez wiązek przewodzących, natomiast ciernie tarniny to przekształcone, zdrewniałe pędy boczne z wiązkami przewodzącymi.'
        correct: true
      - text: 'Kolce róży są zmodyfikowanymi liśćmi, a ciernie tarniny wytworami korzeni.'
        feedback: 'Z liści powstają ciernie kaktusa lub berberysu, a nie kolce róży.'
      - text: 'Kolce róży zawierają chlorofil i prowadzą fotosyntezę, a ciernie tarniny magazynują wodę.'
        feedback: 'Obie struktury są martwe lub zdrewniałe i pełnią funkcję mechaniczną – obronną przed roślinożercami.'
      - text: 'Nie ma między nimi żadnej różnicy anatomicznej – to dwie nazwy tej samej struktury.'
        feedback: 'W botanice rozróżniamy kolce (wytwory powierzchowne, łatwe do odłamania) od cierni (przekształcone całe organy z tkanką przewodzącą).'
    explanation: 'Pochodzenie kolców (skórka/kora) i cierni (cały pęd lub liść z wiązką) sprawia, że są one strukturami analogicznymi, a nie homologicznymi.'
```

## Podsumowanie

- **Modyfikacje korzeni** obejmują korzenie spichrzowe (marchew, dalia), oddechowe – pneumatofory (namorzyny), powietrzne z welamenem (epifity), podporowe (kukurydza), czepne (bluszcz) i ssawkowe – haustoria (jemioła).
- **Modyfikacje łodyg** to podziemne kłącza (kosaciec, perz) i bulwy pędowe (ziemniak), naziemne rozłogi (truskawka), wodonośne łodygi sukulentów (kaktusy), gałęziaki, wąsy pędowe (winorośl) oraz ciernie pędowe (tarnina).
- **Modyfikacje liści** to liście spichrzowe (cebula, aloes), ciernie liściowe (kaktus, berberys), wąsy czepne (groch), łuski pąkowe oraz **liście pułapkowe** roślin drapieżnych uzupełniających niedobór azotu na torfowiskach.
- Przekształcenia tego samego organu w różnych kierunkach to **narządy homologiczne** (np. cierń kaktusa i wąs grochu), natomiast różne organy pełniące tę samą funkcję to **narządy analogiczne** (np. bulwa ziemniaka i korzeń marchwi).
