---
title: "Ewolucja zbieżna, rozbieżna i równoległa: dlaczego skrzydło nietoperza i ptaka to co innego niż skrzydło motyla?"
requirements: ["IX.8"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, dlaczego niespokrewnione organizmy w podobnym środowisku przybierają zbliżony kształt, a blisko spokrewnione potrafią wyglądać skrajnie różnie,
  - odróżnisz ewolucję rozbieżną (dywergencję), zbieżną (konwergencję) i równoległą (paralelizm) na konkretnych przykładach zwierząt i roślin,
  - rozróżnisz narządy homologiczne i analogiczne, analizując ich plan budowy oraz pochodzenie,
  - poprawnie zinterpretujesz słynną pułapkę ewolucyjną dotyczącą skrzydeł ptaka, nietoperza i owada.
keywords: [ewolucja zbieżna, konwergencja, ewolucja rozbieżna, dywergencja, ewolucja równoległa, narządy homologiczne, narządy analogiczne, wspólny przodek]
---

## Trzy torpedy z trzech różnych światów

Wyobraź sobie, że płyniesz pod powierzchnią oceanu i widzisz sylwetkę szybkiego drapieżnika: wrzecionowate ciało o opływowym kształcie torpedy, trójkątną płetwę na grzbiecie, parę płetw sterowych po bokach i potężny ogon napędowy. Na pierwszy rzut oka łatwo wrzucić wszystkie takie stworzenia do jednego worka z napisem „ryby”.

A jednak dokładnie taką samą sylwetkę miały trzy zupełnie różne grupy kręgowców: **rekin** (ryba chrzęstnoszkieletowa), **delfin** (ssak, którego przodkowie biegali kiedyś po lądzie na czterech łapach) oraz **ichtiozaur** (wymarły gad morski z ery dinozaurów). Rekin oddycha skrzelami i porusza ogonem na boki. Delfin oddycha płucami, karmi młode mlekiem i macha ogonem w górę i w dół. Ich ostatni wspólny przodek żył ponad $400$ milionów lat temu i wcale nie wyglądał jak delfin.

Z drugiej strony porównaj ludzką dłoń, skrzydło nietoperza i płetwę wieloryba. Z zewnątrz nic ich nie łączy – jedno służy do gry na pianinie, drugie do lotu w nocy, trzecie do sterowania w lodowatym oceanie. Kiedy jednak prześwietlisz je promieniami rentgenowskimi, zobaczysz **ten sam zestaw kości ułożonych w identycznej kolejności**.

Dlaczego przyroda potrafi z zupełnie różnych przodków ulepić niemal identyczne kształty, a z jednego przodka wyprowadzić tak odmienne konstrukcje?

## Głębokie dlaczego: fizyka środowiska kontra dziedzictwo genów

Ewolucja działa jak konstruktor ograniczony dwoma potężnymi siłami naraz: **historią** oraz **prawami fizyki**.

1. **Historia (dziedzictwo genetyczne)** mówi, z jakich „klocków” organizm startuje. Ewolucja nie projektuje organizmów od czystej kartki – zawsze przerabia to, co już istnieje w ciele przodków. Ssaki wracające do wody nie wyhodowały sobie na nowo skrzeli ani rybiego kręgosłupa; musiały przerobić lądowe łapy w płetwy i zatrzymać płuca.
2. **Prawa fizyki** narzucają twarde warunki gry. Woda jest około $800$ razy gęstsza niż powietrze! Jeśli drapieżnik w oceanie ma gonić szybkie ryby i nie tracić całej energii na walkę z oporem wody, hydrodynamika zostawia mu bardzo wąski wybór kształtów: **smukła torpeda z ostrym dziobem i statecznikami**. Niezależnie od tego, czy startujesz jako ryba, gad czy lądowy ssak, dobór naturalny będzie przez miliony lat premiował dokładnie te mutacje, które przybliżają ciało do idealnej kropli wody.

Z zderzenia tych dwóch sił wynikają trzy wielkie wzorce dróg ewolucji:

```text
1. EWOLUCJA ROZBIEZNA (DYWERGENCJA)      2. EWOLUCJA ZBIEZNA (KONWERGENCJA)
   jeden przodek -> rozne srodowiska        odlegli przodkowie -> to samo srodowisko

              /---> nietoperz (lot)         ryba (rekin)  \
   ladowy    /                                             \
   przodek ---+---> czlowiek (chwytanie)    gad (ichtioz.) ---> ksztalt torpedy
   ssakow    \                                             /
              \---> wieloryb (plywanie)     ssak (delfin) /


3. EWOLUCJA ROWNOLEGLA (PARALELIZM)
   bliski wspolny przodek -> dwie niezalezne linie -> podobne srodowiska -> podobne cechy

                  /---> torbacze Australii:   wilk workowaty   kret workowaty
   wspolny       /                            =============    ==============
   przodek ------+                                 ||               ||
   ssakow        \                            =============    ==============
                  \---> lozyskowce Eurazji:   wilk szary       kret europejski
```

### Przypomnij sobie w obrazie: jeden przodek, dwa środowiska

Model ze ślimakami nie pokazuje narządów, ale pokazuje sam mechanizm: to środowisko decyduje, w którą stronę dobór przesuwa cechę.

```scene
model: biologia/dobor-naturalny
title: Dwie odcięte populacje – w różne strony albo w tę samą
caption: 'Model doboru naturalnego z klasy I: drozd zjada ślimaki, których muszla odcina się od tła. Rzeka dzieli populację na dwie części, które się nie krzyżują. Liczby są umowne; 30 pokoleń w modelu to w przyrodzie zwykle tysiące lat.'
height: 500
start: steps
params: { podloze: dwa, drozd: true, rzeka: true, pokolenie: 0, odtwarzaj: false }
steps:
  - title: Jedna populacja, jedna pula genów
    text: 'Na początku po obu stronach rzeki żyją takie same ślimaki – potomkowie wspólnych przodków. Po lewej są jasne skały, po prawej ciemne.'
    state: { podloze: dwa, drozd: true, rzeka: true, pokolenie: 0, odtwarzaj: false }
  - title: Różne środowiska – różne kierunki
    text: 'Na jasnym brzegu drozd wyjada ciemne muszle, na ciemnym – jasne. Populacje nie wymieniają genów, więc każda zmienia się osobno. Po 30 pokoleniach potomkowie tych samych przodków wyglądają inaczej. Tak działa **ewolucja rozbieżna**.'
    state: { podloze: dwa, drozd: true, rzeka: true, pokolenie: 30, odtwarzaj: false }
  - title: Takie samo środowisko – ten sam kierunek
    text: 'Teraz oba brzegi są ciemne. Populacje dalej są odcięte od siebie, a mimo to obie ciemnieją – **niezależnie**, bo działa na nie ten sam czynnik. Gdy dotyczy to blisko spokrewnionych linii, mówimy o **ewolucji równoległej**.'
    state: { podloze: ciemne, drozd: true, rzeka: true, pokolenie: 30, odtwarzaj: false }
  - title: Czego model nie pokazuje?
    text: 'Ewolucji zbieżnej: tam podobne rozwiązanie powstaje u organizmów **odlegle spokrewnionych**, z zupełnie innych struktur wyjściowych. W dalszej części lekcji sprawdzisz to na skrzydłach, oczach i płetwach.'
    state: { podloze: ciemne, drozd: true, rzeka: true, pokolenie: 30, odtwarzaj: false }
parts:
  - id: podloze
    name: Podłoże
    text: Tło, na którym żyją ślimaki. Od jego barwy zależy, które muszle są ukryte, a które rzucają się w oczy.
  - id: slimaki
    name: Ślimaki
    text: Każdy ma muszlę o barwie wyznaczonej przez geny odziedziczone po rodzicach. Za życia barwa się nie zmienia.
  - id: drozd
    name: Drozd
    text: 'Drapieżnik polujący wzrokiem – **czynnik doboru**. Od niego zależy, które warianty barwy przeżyją.'
  - id: ofiary
    name: Rozbite muszle
    text: Ślimaki zjedzone w tym pokoleniu – zwykle te, których muszla najbardziej odcina się od tła.
  - id: histogram
    name: Rozkład barw
    text: 'Słupki pokazują, ile ślimaków ma muszlę o danej barwie: od jasnej (po lewej) do ciemnej (po prawej). Kropkowana linia to stan z pokolenia 0, jasnozielona kreska – średnia.' 
controls:
  - id: podloze
    label: Podłoże
    type: choice
    value: dwa
    options: [{ value: jasne, label: jasne }, { value: szare, label: szare }, { value: ciemne, label: ciemne }, { value: dwa, label: dwa }]
  - { id: drozd, label: Drozd poluje, type: toggle, value: true }
  - { id: rzeka, label: Rzeka, type: toggle, value: true }
  - { id: pokolenie, label: Pokolenie, type: slider, min: 0, max: 30, step: 1, value: 0 }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
```

## Ewolucja rozbieżna (dywergencja) i narządy homologiczne

Kiedy populacje wywodzące się od **wspólnego przodka** trafiają do odmiennych środowisk lub zajmują różne nisze pokarmowe, dobór naturalny przekształca ich ciała w różne strony. Ten proces nazywamy **ewolucją rozbieżną (dywergencją)**.

```callout
kind: definicja
title: Ewolucja rozbieżna i narządy homologiczne
text: '**Ewolucja rozbieżna (dywergencja)** to różnicowanie się cech spokrewnionych grup organizmów wywodzących się od wspólnego przodka w odpowiedzi na różne warunki życia. **Narządy homologiczne** to struktury o **wspólnym pochodzeniu** i takim samym zasadniczym planie budowy (odziedziczonym po wspólnym przodku), które w wyniku dywergencji pełnią często **odmienne funkcje**.'
```

Najbardziej spektakularnym dowodem homologii jest **kończyna przednia kręgowców czworonożnych** (czworonogów, czyli płazów, gadów, ptaków i ssaków). Zbudowana jest według jednego planu: jedna kość w ramieniu (**ramienna**), dwie kości w przedramieniu (**promieniowa i łokciowa**), a dalej drobne kości **nadgarstka**, **śródręcza** i **palców**.

- U **człowieka** kości są długie i ruchome, a przeciwstawny kciuk umożliwia precyzyjne chwytanie.
- U **nietoperza** te same kości śródręcza i czterech palców uległy skrajnemu wydłużeniu, tworząc lekki stelaż dla błony lotnej.
- U **wieloryba i delfina** kość ramienna oraz kości przedramienia uległy silnemu skróceniu i spłaszczeniu, a palce zostały schowane we wspólnej, sztywnej płetwie.
- U **konia** cały ciężar ciała w galopie opiera się na jednym, potężnie rozbudowanym środkowym palcu (trzecim) zakończonym kopytem, podczas gdy boczne palce uległy redukcji lub zanikły (zostały po nich tylko szczątkowe kości rysikowe II i IV palca).
- U **kreta** te same kości są krótkie, masywne i przypominają szeroką łopatę do kopania tuneli.

Narządy homologiczne występują również u roślin! **Liść asymilacyjny** buku, ostre **ciernie kaktusa** (chroniące przed roślinożercami i ograniczające parowanie), czepne **wąsy grochu** (oplatające podpory) oraz grube, spichrzowe **łuski cebuli** to narządy homologiczne – wszystkie powstają z zawiązków liści (nie myl ich z kolcami róży, które są wytworami samej skórki).

## Ewolucja zbieżna (konwergencja) i narządy analogiczne

Zupełnie odwrotny proces zachodzi wtedy, gdy **niespokrewnione lub bardzo daleko spokrewnione** organizmy zasiedlają podobne środowisko i stają przed tym samym problemem fizycznym (np. jak latać, jak widzieć obraz pod wodą albo jak przetrwać na pustyni). Wtedy dobór naturalny niezależnie rzeźbi u nich struktury o podobnym działaniu, ale **zbudowane z zupełnie innych „klocków”**.

```callout
kind: definicja
title: Ewolucja zbieżna i narządy analogiczne
text: '**Ewolucja zbieżna (konwergencja)** to niezależne wykształcanie się podobnych cech i przystosowań u niespokrewnionych (lub odlegle spokrewnionych) grup organizmów żyjących w podobnych warunkach. **Narządy analogiczne** to struktury pełniące **podobną funkcję** (i nieraz zbliżone wyglądem), ale mające **odmienne pochodzenie ewolucyjne** i inny wewnętrzny plan budowy.'
```

Przyjrzyj się czterem klasycznym parom narządów analogicznych, które pokazują potęgę konwergencji:

1. **Skrzydło motyla (owada) i skrzydło ptaka lub nietoperza:** Oba służą do aktywnego lotu w powietrzu. Skrzydło ptaka i nietoperza to przekształcona kończyna przednia z wewnętrznym szkieletem kostnym. Skrzydło motyla **nie zawiera żadnych kości** – jest cienkim, podwójnym uwypukleniem zewnętrznego chitynowego oskórka, usztywnionym siecią żyłek.
2. **Oko ośmiornicy (głowonoga) i oko ssaka (kręgowca):** Oba są oczami typu kamerowego – mają rogówkę, tęczówkę, soczewkę ogniskującą światło i siatkówkę z fotoreceptorami. Jednak ich pochodzenie zarodkowe jest całkiem inne! Oko ssaka wyrasta jako uwypuklenie **mózgowia**, dlatego włókna nerwowe biegną po przedniej stronie siatkówki i muszą ją przebić, tworząc **plamkę ślepą**. Oko głowonoga powstaje przez wpuklenie **powłoki skóry**, a włókna nerwowe odchodzą z tyłu fotoreceptorów – dzięki temu ośmiornica **nie ma plamki ślepej**!
3. **Kaktusy Ameryki i wilczomlecze Afryki:** Gdy postawisz obok siebie pustynnego kaktusa z Meksyku i sukulentowego wilczomlecza z Namibii, prawie każdy weźmie je za bliskich kuzynów: oba mają grubą, żebrowaną, zieloną łodygę magazynującą wodę i rzędy cierni zamiast szerokich liści. Analiza kwiatów i soku (wilczomlecze mają trujący biały sok mleczny, kaktusy nie) dowodzi jednak, że to niespokrewnione rodziny roślin. Ich **ciernie** mają zresztą inne pochodzenie rozwojowe: ciernie kaktusa to przekształcone blaszki liściowe, a ciernie sukulentowych wilczomleczy powstają najczęściej z **przylistków** lub **pędów**!
4. **Odnóża grzebne kreta (ssaka) i turkucia podjadka (owada):** Oba zwierzęta drążą tunele pod ziemią i wykształciły szerokie, łopatowate przednie „koparki” z zębami. U kreta to endoszkielet z kości, u turkucia – chitynowy egzoszkielet owada.

## Ewolucja równoległa (paralelizm) – dwa kontynenty, podobne rozwiązania

A co się dzieje, gdy dwie grupy organizmów **są ze sobą dość blisko spokrewnione** (mają stosunkowo niedawnego wspólnego przodka i podobny „zestaw genów rozwojowych”), rozchodzą się na różne tereny i tam **niezależnie** podążają w tę samą stronę? Ten przypadek nazywamy **ewolucją równoległą (paralelizmem)**.

```callout
kind: definicja
title: Ewolucja równoległa (paralelizm)
text: '**Ewolucja równoległa** to niezależne powstawanie podobnych przystosowań w dwóch (lub więcej) stosunkowo blisko spokrewnionych liniach ewolucyjnych, które rozdzieliły się ze wspólnego przodka i rozwijały się osobno w zbliżonych warunkach środowiska.'
```

Najpiękniejszym laboratorium ewolucji równoległej okazała się **Australia**. Około $45\text{–}35$ milionów lat temu kontynent australijski ostatecznie odizolował się od Antarktydy i reszty lądów (wczesne torbacze zdążyły tam dotrzeć wcześniej, ok. $55$ mln lat temu). W Amerykach, Europie, Azji i Afryce wolne nisze ekologiczne po wymarciu wielkich dinozaurów zajęły **ssaki łożyskowe**, natomiast w izolowanej Australii te same nisze obsadziły **torbacze** (ssaki rodzące skrajnie niedojrzałe młode, które dorastają w torbie lęgowej).

Ponieważ zarówno torbacze, jak i łożyskowce startowały od wspólnego wczesnego przodka ssaków (stałocieplnego, owłosionego, karmiącego mlekiem, z podobnym planem szkieletu i uzębienia), na obu „torach” powstały zadziwiające sobowtóry:

| Nisza ekologiczna | Przedstawiciel torbaczy (Australia) | Przedstawiciel łożyskowców (inne kontynenty) | Wspólne przystosowanie |
|---|---|---|---|
| Biegający drapieżnik ścigający zdobycz | **wilk workowaty (tylacyn)** *(wymarły w XX w.)* | **wilk szary** | długi pysk, ostre kły i tnące zęby boczne, długie nogi do pościgu |
| Podziemny kopacz żywiący się bezkręgowcami | **kret workowaty** | **kret europejski** | zredukowane oczy, aksamitne futro, silne przednie pazury |
| Nadrzewny szybowiec skaczący między drzewami | **lotopałanka karłowata** | **polatucha (wiewiórka latająca)** | fałd skórny rozpięty między przednimi a tylnymi łapami |
| Zjadacz mrówek i termitów | **mrówkożer workowaty (numbat)** | **mrówkojad** | wydłużony pysk, długi lepki język, silne pazury do rozbijania kopców |

```callout
kind: wskazowka
title: Jak odróżnić ewolucję zbieżną od równoległej?
text: 'Zapytaj o **punkt startu** porównywanych grup. Jeśli startują z bardzo odległych gałęzi drzewa życia (np. owad i ptak, ryba i ssak, głowonóg i ssak) i budują podobny narząd z całkowicie odmiennych tkanek – to **ewolucja zbieżna (konwergencja)**. Jeśli obie grupy są blisko spokrewnione (np. dwie linie ssaków – torbacze i łożyskowce, albo dwie linie roślin z tej samej rodziny) i korzystając z podobnego planu budowy wyjściowej niezależnie wykształcają zbliżone formy – to **ewolucja równoległa**.'
```

## Rozbrajamy słynną pułapkę: skrzydło ptaka kontra skrzydło nietoperza!

To jedno z najczęstszych pytań-pułapek na sprawdzianach i egzaminach z biologii: **Czy skrzydło ptaka i skrzydło nietoperza to narządy homologiczne, czy analogiczne?**

Zanim odpowiesz jednym słowem, prześledź historię ewolucyjną tych dwóch struktur krok po kroku!

```steps
title: 'Dwa poziomy spojrzenia na skrzydło ptaka i nietoperza'
steps:
  - icon: 🦎
    title: '1. Kim był ich ostatni wspólny przodek?'
    text: 'Ostatni wspólny przodek ptaków (potomków dinozaurów) i nietoperzy (ssaków) żył ponad $300$ milionów lat temu. Był to **lądowy, czworonożny owodniowiec**, który chodził po ziemi na czterech kończynach – **nie potrafił latać i nie miał skrzydeł**.'
  - icon: 🦴
    title: '2. Poziom szkieletu kończyny przedniej -> HOMOLOGIA'
    text: 'Zarówno ptak, jak i nietoperz odziedziczyli po tym wspólnym przodku **ten sam plan kości kończyny przedniej** (kość ramienna, promieniowa, łokciowa, nadgarstek, śródręcze, palce). Dlatego **jako kończyny przednie kręgowców** są to **narządy homologiczne**.'
  - icon: 🪶
    title: '3. Poziom narządu lotu (skrzydła) -> ANALOGIA'
    text: 'Zdolność aktywnego lotu pojawiła się u ptaków i u nietoperzy **całkowicie niezależnie**, dziesiątki milionów lat po rozdzieleniu ich linii. Ptak tworzy powierzchnię nośną z **piór** umocowanych wzdłuż kończyny o silnie zredukowanych, zrośniętych palcach. Nietoperz rozciąga cienką **błonę skórną** między niezwykle wydłużonymi palcami (od II do V), przedramieniem i bokiem ciała.'
  - icon: 🎯
    title: '4. Precyzyjny werdykt'
    text: 'Skrzydło ptaka i skrzydło nietoperza są **homologiczne jako kończyny przednie kręgowców**, ale **analogiczne jako skrzydła (narządy lotu)**! Natomiast skrzydło ptaka i skrzydło motyla są wyłącznie **analogiczne** na obu poziomach.'
done: 'Teraz żadna pułapka egzaminacyjna Cię nie zaskoczy!'
```

## Porównanie trzech kierunków ewolucji

| Cecha porównania | Ewolucja rozbieżna (dywergencja) | Ewolucja zbieżna (konwergencja) | Ewolucja równoległa (paralelizm) |
|---|---|---|---|
| **Pokrewieństwo grup** | bliskie (jeden wspólny przodek) | dalekie (różne, odległe linie) | bliskie lub umiarkowanie bliskie (wspólny przodek) |
| **Warunki środowiska** | różne środowiska lub różne nisze | podobne środowisko i presja selekcyjna | podobne środowiska na różnych obszarach |
| **Kierunek zmian cech** | cechy oddalają się od siebie | cechy zbliżają się do siebie | cechy zmieniają się w tym samym kierunku osobno |
| **Typ powstających narządów** | **narządy homologiczne** | **narządy analogiczne** | podobne przystosowania oparte na wspólnym planie wyjściowym |
| **Klasyczne przykłady** | ręka człowieka, płetwa wieloryba, skrzydło nietoperza; dzioby zięb Darwina | skrzydło owada i ptaka; oko ośmiornicy i ssaka; ciało rekina i delfina | wilk workowaty i wilk szary; kret workowaty i kret europejski |

## Zadania i ćwiczenia

```reveal
title: 'Zadanie 1: Ziemniak i batat na jednym talerzu'
prompt: 'Ziemniak (*Solanum tuberosum*) i batat, czyli wilec ziemniaczany (*Ipomoea batatas*), wytwarzają pod ziemią grube bulwy bogate w skrobię. Jednak bulwa ziemniaka jest przekształconą **łodygą podziemną** (dlatego ma „oczka”, czyli pąki pędowe, z których wyrastają pędy), natomiast bulwa batata jest zgrubiałym **korzeniem spichrzowym** (bocznym lub przybyszowym). Czy bulwy ziemniaka i batata to narządy homologiczne, czy analogiczne? Uzasadnij odpowiedź.'
hint: 'Porównaj dwa kryteria: czy pełnią tę samą funkcję oraz czy powstają z tego samego organu roślinnego (mają wspólne pochodzenie rozwojowe).'
answer: 'Bulwy ziemniaka i batata to **narządy analogiczne** (przykład **ewolucji zbieżnej**). Pełnią identyczną funkcję (magazynowanie skrobi pod ziemią), ale mają różne pochodzenie: jedna powstała z przekształconej łodygi, a druga z przekształconego korzenia.'
```

```reveal
title: 'Zadanie 2: Dlaczego badacze nie ufają samemu wyglądowi przy ustalaniu pokrewieństwa?'
prompt: 'Dawniej niektórzy przyrodnicy łączyli wieloryby z rybami, a nietoperze zbliżali w opisach do ptaków. Wyjaśnij, dlaczego samo podobieństwo zewnętrzne może prowadzić do błędnego drzewa rodowego i jakie struktury świadczą o prawdziwym pokrewieństwie.'
hint: 'Zastanów się, które narządy powstają przez konwergencję, a które są dziedzictwem po wspólnym przodku.'
answer: 'Zewnętrzne podobieństwo (np. opływowe ciało wieloryba i rekina albo obecność skrzydeł u nietoperza i ptaka) jest często skutkiem **ewolucji zbieżnej** w tym samym środowisku – daje **narządy analogiczne**, które nie dowodzą bliskiego pokrewieństwa. O wspólnym pochodzeniu świadczą natomiast **narządy homologiczne** (wspólny wewnętrzny plan budowy, np. układ kości w płetwie wieloryba i ręce człowieka, obecność płuc i gruczołów mlekowych) oraz podobieństwo sekwencji DNA.'
```

```match
title: Dopasuj parę przykładów do właściwej kategorii
pairs:
  - { left: 'przednia łapa psa i płetwa piersiowa wieloryba', right: 'narządy homologiczne (dywergencja)' }
  - { left: 'skrzydło ważki i skrzydło sokoła', right: 'narządy analogiczne (konwergencja)' }
  - { left: 'liść buku, cierń kaktusa i wąs czepny grochu', right: 'narządy homologiczne roślin' }
  - { left: 'lotopałanka (torbacz z Australii) i polatucha (łożyskowiec z Eurazji)', right: 'ewolucja równoległa' }
  - { left: 'oko kamerowe kałamarnicy i oko człowieka', right: 'narządy analogiczne (konwergencja)' }
```

```flashcards
title: Fiszki – kluczowe pojęcia ewolucji
cards:
  - { front: 'Narządy homologiczne', back: 'Struktury mające wspólne pochodzenie ewolucyjne i ten sam plan budowy, ale często pełniące odmienne funkcje (np. ręka człowieka i płetwa wieloryba).' }
  - { front: 'Narządy analogiczne', back: 'Struktury o podobnej funkcji i często zbliżonym wyglądzie, lecz różnym pochodzeniu i innym planie budowy (np. skrzydło motyla i skrzydło ptaka).' }
  - { front: 'Dlaczego oko głowonoga nie ma plamki ślepej, a oko ssaka ją ma?', back: 'To narządy analogiczne o innym rozwoju: oko głowonoga powstaje ze skóry (nerwy odchodzą z tyłu siatkówki), a oko ssaka z mózgowia (nerwy biegną z przodu i muszą przebić siatkówkę).' }
  - { front: 'Skrzydło ptaka vs skrzydło nietoperza – homologia czy analogia?', back: 'Homologiczne jako kończyny przednie czworonogów (ten sam plan kości), ale analogiczne jako skrzydła (lot wyewoluował u nich niezależnie z użyciem piór vs błony skórnej).' }
```

## Sprawdź się

```quiz
title: Sprawdź się – kierunki ewolucji, homologia i analogia
questions:
  - question: 'Dlaczego rekin (ryba), ichtiozaur (wymarły gad) i delfin (ssak) wykształciły bardzo podobny, wrzecionowaty kształt ciała oraz płetwę grzbietową?'
    options:
      - text: 'Wskutek ewolucji zbieżnej (konwergencji) – prawa hydrodynamiki w gęstej wodzie faworyzują opływowy kształt u szybkich drapieżników, niezależnie od ich pochodzenia.'
        correct: true
      - text: 'Ponieważ delfiny i ichtiozaury wywodzą się bezpośrednio od rekinów i odziedziczyły po nich kształt ciała.'
        feedback: 'Przodkowie delfinów i ichtiozaurów byli lądowymi czworonogami, a nie rekinami. Podobny kształt powstał u nich niezależnie po powrocie do oceanu.'
      - text: 'Wskutek ewolucji rozbieżnej (dywergencji), ponieważ każde z tych zwierząt zasiedliło inne środowisko.'
        feedback: 'Dywergencja polega na różnicowaniu się cech w różnych środowiskach. Tutaj trzy odległe grupy trafiły do tego samego środowiska (tonia wodna) i upodobniły się do siebie.'
    explanation: 'Konwergencja sprawia, że niespokrewnione linie ewolucyjne poddane tej samej fizycznej presji środowiska dochodzą do podobnych rozwiązań konstrukcyjnych.'
  - question: 'Które z poniższych zestawień zawiera WYŁĄCZNIE pary narządów homologicznych?'
    options:
      - text: 'Kończyna przednia konia i płetwa piersiowa delfina; liść jabłoni i cierń kaktusa.'
        correct: true
      - text: 'Skrzydło pszczoły i skrzydło jaskółki; oko ośmiornicy i oko kota.'
        feedback: 'Obie te pary to klasyczne przykłady narządów analogicznych – pełnią tę samą funkcję, ale powstają z zupełnie innych struktur.'
      - text: 'Odnóże grzebne kreta i odnóże grzebne turkucia podjadka; bulwa ziemniaka i bulwa batata.'
        feedback: 'Kret to ssak (kości), turkuć to owad (chityna); ziemniak tworzy bulwę z łodygi, a batat z korzenia. To pary narządów analogicznych.'
    explanation: 'Homologia wymaga wspólnego pochodzenia ewolucyjnego i tego samego wyjściowego organu (kończyny czworonogów; liście roślin okrytonasiennych).'
  - question: 'Porównanie wilka workowatego (torbacza z Australii) i wilka szarego (łożyskowca z Eurazji) jest podręcznikowym przykładem:'
    options:
      - text: 'ewolucji równoległej, ponieważ dwie spokrewnione linie ssaków niezależnie rozwinęły bardzo podobne przystosowania drapieżnicze na odizolowanych kontynentach.'
        correct: true
      - text: 'ewolucji rozbieżnej, ponieważ oba gatunki pochodzą od wspólnego przodka o wyglądzie wilka i zaczęły się od siebie różnić.'
        feedback: 'Wspólny przodek torbaczy i łożyskowców był małym, prawdopodobnie nocnym ssakiem, a nie wilkiem. Obie linie niezależnie upodobniły się do drapieżników biegających.'
      - text: 'doboru sztucznego prowadzonego przez człowieka na obu kontynentach.'
        feedback: 'Zarówno wilk workowaty, jak i wilk szary powstały w wyniku doboru naturalnego bez udziału hodowców.'
    explanation: 'Ewolucja równoległa zachodzi wtedy, gdy grupy wywodzące się ze stosunkowo bliskiego wspólnego przodka (tu: ssaków) niezależnie zajmują podobne nisze i rozwijają bliźniacze przystosowania.'
  - question: 'Które stwierdzenie dotyczące skrzydła orła i skrzydła nietoperza jest biologicznie najdokładniejsze?'
    options:
      - text: 'Są homologiczne jako kończyny przednie kręgowców (mają wspólny plan szkieletu kostnego), ale analogiczne jako skrzydła (lot rozwinął się u nich niezależnie).'
        correct: true
      - text: 'Są wyłącznie homologiczne, ponieważ ostatni wspólny przodek ptaków i ssaków potrafił już latać.'
        feedback: 'Wspólny przodek ptaków i ssaków był lądowym, nielotnym czworonogiem. Zdolność lotu wyewoluowała osobno w obu grupach.'
      - text: 'Są wyłącznie analogiczne, ponieważ ptaki i nietoperze nie mają wspólnego planu kości kończyny przedniej.'
        feedback: 'Prześwietlenie rentgenowskie wyraźnie pokazuje tę samą kość ramienną, promieniową, łokciową i kości dłoni zarówno u orła, jak i u nietoperza.'
    explanation: 'Rozróżnienie poziomu kończyny (homologia) i poziomu narządu lotu (analogia) pokazuje, jak precyzyjnie trzeba określać porównywaną cechę w biologii ewolucyjnej.'
```

## Podsumowanie

- **Ewolucja rozbieżna (dywergencja)** prowadzi do różnicowania się potomków wspólnego przodka w różnych środowiskach i tworzy **narządy homologiczne** (ten sam plan budowy, często odmienna funkcja – np. ręka człowieka, płetwa wieloryba, noga konia).
- **Ewolucja zbieżna (konwergencja)** sprawia, że niespokrewnione grupy w tym samym środowisku niezależnie rozwijają **narządy analogiczne** (podobna funkcja, ale zupełnie inne pochodzenie i budowa – np. skrzydło owada i ptaka, oko głowonoga i ssaka, kaktusy i wilczomlecze).
- **Ewolucja równoległa (paralelizm)** zachodzi u blisko spokrewnionych linii rozdzielonych geograficznie, które niezależnie podążają podobną drogą adaptacji (np. torbacze Australii i łożyskowce innych kontynentów).
- **Skrzydło ptaka i skrzydło nietoperza** są **homologiczne jako kończyny przednie kręgowców**, ale **analogiczne jako narządy lotu** – bo ich wspólny przodek nie latał.
- O prawdziwym pokrewieństwie ewolucyjnym świadczą **cechy homologiczne** i zapis DNA, a nie samo zewnętrzne podobieństwo wywołane prawami fizyki środowiska.
