---
title: "Powodzie błyskawiczne i spacer po błękitno-zielonej infrastrukturze"
requirements: ["10.p1.4", "p1.4"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz przyczyny i skutki środowiskowe powodzi błyskawicznych w miastach i na wsiach,'
  - 'zrozumiesz, czym jest miejska wyspa ciepła i jak roślinność chłodzi otoczenie,'
  - 'rozpoznasz elementy błękitno-zielonej infrastruktury (ogrody deszczowe, łąki kwietne, niecki retencyjne, zielone dachy, mokradła) i opiszesz ich działanie,'
  - 'zaplanujesz i przeprowadzisz spacer badawczy po najbliższej okolicy szkoły oraz zaproponujesz ulepszenia dla lokalnej społeczności.'
keywords: [powódź błyskawiczna, retencja, mała retencja, powierzchnia nieprzepuszczalna, spływ powierzchniowy, miejska wyspa ciepła, błękitno-zielona infrastruktura, ogród deszczowy, park kieszonkowy, łąka kwietna, zielony dach, spacer badawczy]
---

## Ulica jak rzeka, a dwa dni później – susza. Jak to możliwe?

Jest gorące lipcowe popołudnie. Nad miastem przechodzi krótka, ale niezwykle intensywna burza – w ciągu niecałej godziny spada tyle deszczu, ile czasem przez cały miesiąc. Na leśnej ścieżce kilka kilometrów za miastem woda szybko znika w warstwie mchu, ściółki i próchnicznej gleby. Tymczasem w centrum miasta dzieje się coś zupełnie innego: woda nie ma gdzie wsiąknąć, studzienki nie nadążają jej odbierać, a asfaltowa ulica w dziesięć minut zmienia się w rwący potok, zalewając przejścia podziemne i piwnice.

Najbardziej zaskakujące dzieje się dwa dni później. Wraca upał $33^\circ\text{C}$, a krótko przystrzyżone trawniki w mieście znowu są suche jak wiór. Jak to możliwe, że w tym samym tygodniu mamy **i powódź, i suszę**? Odpowiedź kryje się pod naszymi stopami – w tym, czym przykryliśmy ziemię.

## Jak działa „zabetonowane” miasto podczas ulewy i upału?

Najpierw popatrz na dwie takie same działki w tej samej pogodzie.

```scene
model: biologia/blekitno-zielone-miasto
title: Plac z kostki i działka z zielenią w tej samej ulewie
caption: 'Przekrój dwóch takich samych działek: budynek z rynną, plac, parking i studzienka. Woda płynie w stronę studzienki. Pasek pod działką pokazuje, dokąd trafiła woda z całego opadu. Proporcje są umowne – model pokazuje kierunek zmian, nie prawdziwe pomiary. W trybie „upał” kolor nawierzchni mówi, jak mocno się nagrzewa; stopnie pochodzą z tej lekcji.'
height: 470
start: steps
params: { tryb: ulewa, deszcz: 2, dach: false, ogrod: false, drzewa: true, laka: true, azur: false, niecka: false, tytulB: 'Ta sama działka z drzewem i łąką' }
steps:
  - title: Dwie takie same działki
    text: 'U góry wszystko jest szczelne: dach, kostka, asfaltowy parking. U dołu ta sama działka, ale w dwóch miejscach zamiast kostki rośnie **drzewo** i **łąka**. Pada zwykły deszcz.'
    state: { tryb: ulewa, deszcz: 2 }
  - title: Kanalizacja daje radę
    text: 'Z placu prawie cała woda spływa do studzienki (niebieski pasek). Rury zaprojektowano na zwykłe opady, więc nic się nie zalewa.'
    focus: kanalizacja
    state: { tryb: ulewa, deszcz: 2 }
  - title: Gleba jak gąbka
    text: 'Pod drzewem i łąką woda **wsiąka**: korzenie spulchniają ziemię, gleba ciemnieje od wilgoci (brązowy kawałek paska). Pod kostką ziemia zostaje sucha.'
    focus: wsiakanie
    state: { tryb: ulewa, deszcz: 2 }
  - title: Ulewa
    text: 'Deszcz się wzmaga. Kliknij **Puść ulewę** w scenie. Z placu woda wybija ze studzienki i zalewa najniższe miejsce, a na działce z zielenią podtopienie jest mniejsze.'
    state: { tryb: ulewa, deszcz: 3 }
  - title: Deszcz nawalny
    text: 'Krótka, gwałtowna burza – w godzinę tyle deszczu co w miesiąc. Zalewa obie działki: dwa skrawki zieleni to za mało. Dalej w lekcji zobaczysz, jak zatrzymać więcej wody.'
    state: { tryb: ulewa, deszcz: 4 }
  - title: Dwa dni później – upał
    text: 'Upał 33 °C. Kostka i asfalt nagrzewają się nawet do 50–60 °C. Pod koroną drzewa nawierzchnia bywa o 15–20 °C chłodniejsza: daje cień i odparowuje wodę z liści (**transpiracja**).'
    state: { tryb: upal }
  - title: Twoja kolej
    text: 'Zmieniaj natężenie deszczu. Przy jakim deszczu zaczyna się zalewać plac, a przy jakim działka z drzewem i łąką?'
    state: { tryb: ulewa, deszcz: 1 }
parts:
  - id: deszcz
    name: Opad
    text: 'Ten sam deszcz pada na obie działki. Im silniejszy, tym więcej kresek i ciemniejsza chmura.'
  - id: plac
    name: Powierzchnia nieprzepuszczalna
    text: 'Kostka i asfalt nie przepuszczają wody. Niemal cały opad zamienia się w **spływ powierzchniowy**.'
  - id: splyw
    name: Spływ powierzchniowy
    text: 'Woda płynie po nawierzchni w stronę studzienki. Im grubsza strzałka, tym więcej wody.'
  - id: kanalizacja
    name: Studzienka i kanalizacja deszczowa
    text: 'Rury przyjmą tylko tyle wody, ile przewidziano na zwykły deszcz. Resztę oddadzą rzece w kilka godzin.'
  - id: podtopienie
    name: Podtopienie
    text: 'Woda, której nie zmieściła kanalizacja, wybija ze studzienki i zalewa najniższe miejsce – to **powódź błyskawiczna**.'
  - id: drzewa
    name: Drzewo
    text: 'Korona zatrzymuje część kropli, a korzenie spulchniają glebę. Latem drzewo daje cień i chłodzi powietrze przez transpirację.'
  - id: laka-kwietna
    name: Łąka
    text: 'Gęste trawy i kwiaty z głębokimi korzeniami wpuszczają wodę w glebę.'
  - id: wsiakanie
    name: Wsiąkanie
    text: 'Woda, która wsiąkła, zasila korzenie i wody podziemne. Dzięki temu po ulewie nie przychodzi tak szybko susza.'
  - id: bilans
    name: Dokąd trafiła woda
    text: 'Pasek dzieli cały opad na trzy części: to, co spłynęło, to, co wsiąkło, i to, co zostało na miejscu. Obok – ryzyko podtopienia.'
controls:
  - { id: deszcz, label: Natężenie deszczu, type: slider, min: 1, max: 4, step: 1, value: 2 }
  - id: tryb
    label: Pogoda
    type: choice
    value: ulewa
    options:
      - { value: ulewa, label: ulewa }
      - { value: upal, label: upał }
```

W naturalnym lesie lub na łące gleba działa jak gruba **gąbka**. Korzenie roślin spulchniają ziemię, tworząc miliony drobnych kanałów. Gdy pada deszcz, ogromna część wody **wsiąka w grunt** (zasila wody podziemne i korzenie roślin), a tylko niewielka część spływa po powierzchni.

Kiedy jednak pokrywamy ziemię asfaltem, betonem, szczelną kostką brukową i dachami, tworzymy **powierzchnie nieprzepuszczalne** (potocznie mówi się o „betonozie”). Podczas ulewy woda nie może wsiąknąć – niemal cała natychmiast zamienia się w szybki **spływ powierzchniowy**. Trafia jednocześnie do rur kanalizacji deszczowej, które zostały zaprojektowane na zwykłe, spokojne opady. Woda wybija ze studzienek, zalewa niżej położone miejsca i w ciągu kilku godzin spływa rzekami daleko poza miasto. Gleba zostaje sucha!

```callout
kind: definicja
title: Powódź błyskawiczna
text: 'Nagłe, gwałtowne podtopienie lub zalanie terenu wywołane krótkotrwałym, bardzo intensywnym opadem deszczu (deszczem nawalnym), któremu towarzyszy brak możliwości wchłonięcia wody przez zabetonowaną lub przesuszoną powierzchnię i przeciążenie kanalizacji deszczowej. W przeciwieństwie do powodzi rzecznej może pojawić się **z dala od dużej rzeki**, w ciągu kilkunastu minut.'
```

### Dlaczego powodzi błyskawicznych jest coraz więcej?

Nakładają się tu dwie przyczyny – lokalna i globalna:
1. **Uszczelnianie miast i wsi** – coraz więcej parkingów, hal, wybetonowanych placów i zasypywanych rowów oraz oczek wodnych.
2. **Ocieplenie klimatu** – fizyka działa tu prosto: cieplejsze powietrze potrafi pomieścić więcej pary wodnej (około $7\%$ więcej na każdy $1^\circ\text{C}$ wzrostu temperatury). Gdy taka wilgotna masa powietrza gwałtownie się ochłodzi w chmurze burzowej, deszcz spada jak z wiadra, a pomiędzy ulewami pojawiają się dłuższe okresy upałów i suszy.

### Skutki środowiskowe powodzi błyskawicznych i miejska wyspa ciepła

Gwałtowna fala wody w mieście to nie tylko zalane garaże i samochody. Ma także poważne **skutki przyrodnicze**:
- **Zanieczyszczenie rzek i stawów** – deszczówka zmywa z ulic i parkingów oleje silnikowe, paliwo, pył z opon (mikroplastik), śmieci i metale ciężkie, kierując tę mieszankę prosto do rzek, co zagraża rybom i bezkręgowcom wodnym.
- **Erozja gleby** – rwące strugi wody wymywają żyzną warstwę gleby z pól, skarp i parków.
- **Pogłębianie suszy** – ponieważ woda uciekła rurami w ciągu kilku godzin zamiast wsiąknąć w grunt, obniża się poziom wód podziemnych, a drzewa i trawniki usychają w kolejnych tygodniach.
- **Miejska wyspa ciepła** – te same ciemne nawierzchnie z asfaltu i betonu, które nie przepuszczają wody, w słoneczny dzień nagrzewają się nawet do $50\text{–}60^\circ\text{C}$ i oddają ciepło jeszcze długo po zachodzie słońca. W rezultacie centrum zabetonowanego miasta bywa w letnią noc o kilka stopni cieplejsze niż pobliski park lub las, gdzie drzewa dają cień i chłodzą powietrze przez parowanie wody z liści (**transpirację**).

```callout
kind: ciekawostka
title: Jedno duże drzewo jak kilka klimatyzatorów
text: 'Dorosłe drzewo liściaste w upalny letni dzień potrafi odparować przez liście kilkaset litrów wody. Parowanie pochłania ciepło z otoczenia, dlatego pod koroną drzewa temperatura nawierzchni bywa nawet o 15–20 °C niższa niż na odsłoniętym asfalcie kilka metrów dalej – zupełnie bez zużycia prądu!'
```

## Błękitno-zielona infrastruktura – jak działa „miasto-gąbka”?

Skoro problemem jest zbyt szybkie uciekanie wody i brak cienia, rozwiązanie jest logiczne: **zatrzymać wodę tam, gdzie spadła** (czyli zwiększać **małą retencję**) i przywrócić zieleń w przestrzeni publicznej. Zespół rozwiązań łączących wodę („błękitne”) i roślinność („zielone”) nazywamy **błękitno-zieloną infrastrukturą (BZI)**.

```scene
model: biologia/blekitno-zielone-miasto
title: Miasto-gąbka krok po kroku
caption: 'U góry działka bez zmian, u dołu ta sama działka – włączaj kolejne elementy błękitno-zielonej infrastruktury. Wyłączony element to zwykła kostka albo asfalt. Proporcje wody są umowne; zielony dach zatrzymuje w modelu połowę opadu na dachu (lekcja: ok. 40–60%), dopóki podłoże się nie nasyci.'
height: 470
start: steps
params: { tryb: ulewa, deszcz: 4, dach: false, ogrod: false, drzewa: false, laka: false, azur: false, niecka: false, tytulB: 'Ta sama działka z błękitno-zieloną infrastrukturą' }
steps:
  - title: Punkt wyjścia
    text: 'Na razie obie działki są jednakowo szczelne. Deszcz nawalny zalewa je tak samo.'
    state: { tryb: ulewa, deszcz: 4, dach: false, ogrod: false, drzewa: false, laka: false, azur: false, niecka: false }
  - title: Zielony dach
    text: 'Warstwa podłoża z rozchodnikami zatrzymuje część deszczu na dachu. Do rynny spływa mniej wody.'
    focus: zielony-dach
    state: { tryb: ulewa, deszcz: 4, dach: true, ogrod: false, drzewa: false, laka: false, azur: false, niecka: false }
  - title: Ogród deszczowy pod rynną
    text: 'Rynna nie leje już na kostkę, tylko do zagłębienia z roślinami lubiącymi wilgoć. Woda zbiera się tam, oczyszcza w podłożu i powoli wsiąka.'
    focus: ogrod-deszczowy
    state: { tryb: ulewa, deszcz: 4, dach: true, ogrod: true, drzewa: false, laka: false, azur: false, niecka: false }
  - title: Drzewo i łąka kwietna
    text: 'Korona drzewa zatrzymuje część kropli, a głębokie korzenie łąki wpuszczają wodę w glebę – znacznie lepiej niż krótki trawnik.'
    state: { tryb: ulewa, deszcz: 4, dach: true, ogrod: true, drzewa: true, laka: true, azur: false, niecka: false }
  - title: Parking ażurowy
    text: 'Samochód stoi jak dawniej, ale między płytami rośnie trawa i woda wsiąka pod kołami.'
    focus: nawierzchnia-azurowa
    state: { tryb: ulewa, deszcz: 4, dach: true, ogrod: true, drzewa: true, laka: true, azur: true, niecka: false }
  - title: Niecka retencyjna
    text: 'Najniższe miejsce działki to płytkie trawiaste obniżenie. W ulewę napełnia się wodą jak bufor i odciąża studzienkę. Podtopienia już nie ma.'
    state: { tryb: ulewa, deszcz: 4, dach: true, ogrod: true, drzewa: true, laka: true, azur: true, niecka: true }
  - title: Ta sama działka w upale
    text: 'Zielony dach, rośliny i cień drzewa nagrzewają się słabiej niż kostka i asfalt. Miejska wyspa ciepła słabnie.'
    state: { tryb: upal, dach: true, ogrod: true, drzewa: true, laka: true, azur: true, niecka: true }
  - title: Twoja kolej
    text: 'Przy deszczu nawalnym wyłączaj po jednym elemencie. Bez którego podtopienie wraca? Który pomaga najmniej?'
    state: { tryb: ulewa, deszcz: 4, dach: true, ogrod: true, drzewa: true, laka: true, azur: true, niecka: true }
parts:
  - id: zielony-dach
    name: Zielony dach
    text: 'Podłoże i odporne rośliny (np. rozchodniki) zatrzymują ok. 40–60% deszczówki, chłodzą budynek i chronią dach.'
  - id: ogrod-deszczowy
    name: Ogród deszczowy
    text: 'Zagłębienie z warstwami żwiru, piasku i roślin (kosaćce, sit). Przejmuje wodę z rynny, oczyszcza ją i zasila grunt.'
  - id: drzewa
    name: Drzewo przyuliczne
    text: 'Rośnie w szerokim pasie przepuszczalnej gleby. Zatrzymuje część kropli na liściach, daje cień i chłodzi przez transpirację.'
  - id: laka-kwietna
    name: Łąka kwietna
    text: 'Rodzime kwiaty i trawy koszone 1–2 razy w roku. Głębokie korzenie zatrzymują więcej wody niż niski trawnik.'
  - id: nawierzchnia-azurowa
    name: Nawierzchnia ażurowa
    text: 'Kratki trawnikowe na parkingu: auto może stać, a woda wsiąka w glebę pod kołami.'
  - id: niecka
    name: Niecka retencyjna
    text: 'Płytkie obniżenie terenu – w pogodę suche, w ulewę pełne wody. Przyjmuje falę deszczu i pozwala wodzie powoli wsiąkać.'
  - id: podtopienie
    name: Podtopienie
    text: 'To, czego nie zmieściła kanalizacja. Porównaj działkę zabetonowaną z działką z zielenią.'
  - id: bilans
    name: Dokąd trafiła woda
    text: 'Niebieskie – spłynęło do kanalizacji (albo zalało teren), brązowe – wsiąkło, fioletowe – zostało na miejscu (niecka, ogród, dach, liście).'
controls:
  - { id: deszcz, label: Natężenie deszczu, type: slider, min: 1, max: 4, step: 1, value: 4 }
  - { id: dach, label: Zielony dach, type: toggle, value: false }
  - { id: ogrod, label: Ogród deszczowy, type: toggle, value: false }
  - { id: drzewa, label: Drzewo, type: toggle, value: false }
  - { id: laka, label: Łąka kwietna, type: toggle, value: false }
  - { id: azur, label: Parking ażurowy, type: toggle, value: false }
  - { id: niecka, label: Niecka retencyjna, type: toggle, value: false }
```

| Element błękitno-zielonej infrastruktury | Jak wygląda i działa? | Korzyści dla środowiska i ludzi |
|---|---|---|
| **Ogród deszczowy** | Niewielkie zagłębienie w gruncie lub szczelna skrzynia pod rynną z warstwami żwiru, piasku i roślin lubiących wilgoć (np. kosaćce, sit, trzcinnik) | Przejmuje deszczówkę z dachu lub chodnika, oczyszcza ją przez korzenie i podłoże, zasila grunt i kwitnie bez podlewania z kranu. |
| **Niecka retencyjna i staw retencyjny** | Płytkie trawiaste obniżenie terenu (w pogodę suche, w ulewę napełnia się wodą) lub zbiornik wodny w parku | Działa jak bufor – przyjmuje falę ulewy, odciąża studzienki i pozwala wodzie powoli wsiąkać. |
| **Park kieszonkowy i drzewa przyuliczne** | Mały, bogaty w zieleń skwer wciśnięty między budynki oraz drzewa sadzone w szerokich, przepuszczalnych pasach gleby | Daje cień, zmniejsza miejską wyspę ciepła, zatrzymuje pył i hałas, stanowi schronienie dla ptaków i owadów. |
| **Łąka kwietna** | Pas rodzimych wieloletnich kwiatów i traw koszony tylko 1–2 razy w roku zamiast krótkiego trawnika | Głębokie korzenie zatrzymują znacznie więcej wody niż niski trawnik, dają nektar zapylaczom i nie wymagają częstego koszenia spalinowymi kosiarkami. |
| **Zielony dach i zielony przystanek** | Dach budynku lub wiaty przystankowej pokryty warstwą podłoża i odpornych roślin (np. rozchodników) | Zatrzymuje ok. $40\text{–}60\%$ deszczówki, chłodzi budynek i pasażerów czekających na autobus, wydłuża trwałość dachu. |
| **Nawierzchnia ażurowa i przepuszczalna** | Kratki trawnikowe na parkingach, żwirowe lub mineralne alejki zamiast litego asfaltu | Samochód może zaparkować, a jednocześnie woda swobodnie wsiąka w glebę pod kołami. |
| **Zachowane mokradła, torfowiska i naturalne doliny rzek** | Naturalne bagna, starorzecza i niezabudowane brzegi rzek w pobliżu miejscowości | Największe naturalne „gąbki” w przyrodzie – magazynują miliony litrów wody i ogromne ilości węgla, a przy tym są ostoją bioróżnorodności. |

```match
title: Połącz rozwiązanie błękitno-zielonej infrastruktury z jego głównym zadaniem
pairs:
  - { left: 'ogród deszczowy pod rynną szkoły', right: 'zbiera i oczyszcza deszczówkę z dachu, zamiast puszczać ją do studzienki' }
  - { left: 'parking z płyt ażurowych porośniętych trawą', right: 'umożliwia wsiąkanie deszczu tam, gdzie dawniej był szczelny asfalt' }
  - { left: 'łąka kwietna zamiast krótko strzyżonego trawnika', right: 'głębiej zatrzymuje wilgoć w glebie i dostarcza pokarmu owadom zapylającym' }
  - { left: 'zielony dach na wiacie przystankowej', right: 'zatrzymuje część opadu i daje chłód w upalne dni' }
  - { left: 'zachowane torfowisko i dolina rzeczna', right: 'naturalna gigantyczna gąbka chroniąca przed powodzią i suszą' }
```

## Projekt terenowy: spacer badawczy wokół Twojej szkoły

Czas wyjść poza mury klasy i spojrzeć na własną okolicę oczami przyrodnika i projektanta miast! Ten spacer badawczy można przeprowadzić w grupie klasowej podczas 1–2 godzin lekcyjnych albo w małych zespołach 3–4 osobowych.

```steps
title: Plan spaceru badawczego po błękitno-zielonej infrastrukturze
steps:
  - icon: 🗺️
    title: 'Krok 1: Wyznacz trasę i przygotuj sprzęt'
    text: 'Wybierz trasę o długości ok. 1–1,5 km wokół szkoły (np. dziedziniec szkolny, pobliski parking, park lub skwer, ulica z przystankiem, ewentualnie brzeg potoku lub stawu). Zabierz mapkę okolicy (wydrukowaną lub w telefonie), kartę obserwacji, ołówek, aparat i opcjonalnie prosty termometr.'
  - icon: 🔍
    title: 'Krok 2: Zbadaj 4–6 wybranych punktów'
    text: 'W każdym punkcie zatrzymaj się na 3–5 minut i odpowiedz na trzy pytania: (1) Czy powierzchnia przepuszcza wodę, czy jest szczelna? (2) Dokąd spłynie deszczówka podczas silnej ulewy? (3) Jakie rośliny i obiekty BZI tu działają (drzewa, krzewy, niecki, łąki, zbiorniki)?'
  - icon: 📸
    title: 'Krok 3: Zbierz dowody i wypełnij kartę obserwacji'
    text: 'Zrób po jednym zdjęciu „dobrego przykładu” (miejsca dobrze zatrzymującego wodę i dającego cień) oraz „miejsca wymagającego poprawy” (np. rozgrzany betonowy plac, rynna skierowana prosto na asfalt, kałuże stojące po każdym deszczu).'
  - icon: 💡
    title: 'Krok 4: Zaprojektuj lokalne ulepszenia'
    text: 'Dla dwóch miejsc problemowych przygotuj konkretny, realistyczny pomysł zmiany – np. zbiornik na deszczówkę przy szkole do podlewania ogródka, ogród deszczowy w skrzyni, nasadzenie drzew dających cień przy ławkach, zamiana fragmentu trawnika w łąkę kwietną albo ażurowe płyty na skraju parkingu.'
  - icon: 📣
    title: 'Krok 5: Zaprezentuj wnioski społeczności'
    text: 'Przygotuj wspólną mapę okolicy (plakat w szkole lub mapę cyfrową) z zaznaczonymi „zielonymi punktami mocy” i „miejscami do odbetonowania”. Pomysły można przedstawić dyrekcji, radzie rodziców lub młodzieżowej radzie gminy.'
done: Plan spaceru przygotowany – czas w teren!
```

### Wzór karty obserwacji terenowej (do przerysowania do zeszytu)

| Nr i nazwa miejsca | Dominująca nawierzchnia (przepuszczalna / nieprzepuszczalna) | Co dzieje się z wodą w czasie ulewy? | Obecne elementy BZI (drzewa, łąki, zbiorniki, niecki) | Komfort w upał (cień, odczucie temperatury) | Propozycja konkretnego ulepszenia |
|---|---|---|---|---|---|
| 1. Dziedziniec szkolny | np. w 80% kostka betonowa | Spływa szybko do jednej studzienki, robią się kałuże | 2 młode drzewa, wąski pas trawy | Bardzo gorąco, brak cienia nad ławkami | Zbiornik na deszczówkę z rynny, ogród deszczowy w skrzyniach i 3 drzewa liściaste przy ławkach |
| 2. Pobliski skwer / park | ... | ... | ... | ... | ... |
| 3. Przystanek / parking | ... | ... | ... | ... | ... |
| 4. Brzeg rzeki / rowu / łąka | ... | ... | ... | ... | ... |

```callout
kind: wskazowka
title: Prosty test wsiąkania na terenie szkoły
text: 'Jeśli chcesz przekonać innych, jak różnie zachowuje się gleba i beton, przeprowadź podczas spaceru minutowy test: wylej po pół szklanki wody na asfalt, na silnie ubity, krótko koszony trawnik oraz na luźną ziemię pod krzewem lub w łące kwietnej. Zmierz stoperem, w ile sekund woda zniknie w podłożu – różnica mówi sama za siebie!'
```

## Zadanie projektowe

```reveal
title: Odbetonujmy szkolny plac – argumenty do rozmowy
prompt: 'Przed pewną szkołą rozciąga się duży, niemal pusty plac wyłożony szarą kostką brukową. Po każdej letniej burzy przy wejściu tworzy się ogromna kałuża, a w czerwcu na przerwach nikt nie chce tam stać, bo jest nieznośnie gorąco. Część osób obawia się jednak, że zamiana fragmentu kostki na ogród deszczowy i drzewa „zabierze miejsce” i „będzie kosztować”. Przygotuj **trzy rzeczowe argumenty** (przyrodniczy, klimatyczno-bezpieczeństwa i zdrowotny), które przekonają społeczność szkolną do wprowadzenia błękitno-zielonej infrastruktury.'
hint: 'Połącz temat wody opadowej (powódź błyskawiczna), temperatury (miejska wyspa ciepła i transpiracja) oraz bioróżnorodności i samopoczucia uczniów.'
answer: '1) **Argument przeciwpowodziowy (bezpieczeństwo):** ogród deszczowy i pasy zieleni przejmą część wody z rynien i kostki, dzięki czemu przy wejściu przestaną tworzyć się głębokie kałuże, a kanalizacja deszczowa będzie mniej obciążona w trakcie ulew. 2) **Argument zdrowotny i termiczny:** drzewa dają cień i chłodzą powietrze przez transpirację – na placu przestanie działać miejska wyspa ciepła, więc uczniowie będą mogli bezpiecznie odpoczywać na przerwach w upalne dni, bez ryzyka przegrzania. 3) **Argument przyrodniczo-edukacyjny:** pas rodzimych roślin miododajnych i krzewów stanie się domem dla owadów zapylających i ptaków oraz świetnym miejscem do obserwacji na lekcjach biologii, a zachowana większa część placu wciąż wystarczy do ruchu i apeli.'
```

## Sprawdź się

```quiz
title: Sprawdź wiedzę o powodziach błyskawicznych i błękitno-zielonej infrastrukturze
questions:
  - question: Co jest główną przyczyną powstawania powodzi błyskawicznych w miastach?
    options:
      - text: Połączenie gwałtownego, krótkotrwałego opadu deszczu z dużym udziałem powierzchni nieprzepuszczalnych (asfaltu, betonu) i przeciążeniem kanalizacji.
        correct: true
      - text: Zbyt duża liczba drzew i parków w centrum miasta.
        feedback: Drzewa i parki pomagają wchłaniać wodę, więc ograniczają, a nie wywołują powodzie błyskawiczne.
      - text: Topnienie lodowców na Antarktydzie w ciągu jednej godziny.
        feedback: Powódź błyskawiczna jest skutkiem lokalnego, bardzo intensywnego deszczu nawalnego i braku retencji wody na miejscu.
      - text: Zbyt częste stosowanie nawierzchni żwirowych i płyt ażurowych.
        feedback: Nawierzchnie przepuszczalne pozwalają wodzie wsiąkać w grunt, więc chronią przed podtopieniami.
  - question: Dlaczego po powodzi błyskawicznej w zabetonowanym mieście po kilku dniach często występuje susza?
    options:
      - text: Ponieważ woda zamiast wsiąknąć w glebę i zasilić wody podziemne, błyskawicznie spłynęła po asfalcie do kanalizacji i odpłynęła rzekami.
        correct: true
      - text: Ponieważ woda deszczowa w mieście ma inny skład chemiczny i nie nawadnia roślin.
        feedback: Deszczówka świetnie nawadnia rośliny – problemem jest to, że beton nie pozwala jej dotrzeć do gleby.
      - text: Ponieważ drzewa wypijają całą wodę z asfaltu w ciągu 10 minut.
        feedback: Drzewa pobierają wodę korzeniami z gleby, a nie z warstwy asfaltu.
      - text: Ponieważ po burzy w mieście zawsze panuje ujemna temperatura.
        feedback: Latem po burzy często wracają wysokie temperatury, a brak zmagazynowanej wody w glebie szybko prowadzi do przesuszenia.
  - question: Który skutek środowiskowy towarzyszy spływowi powierzchniowemu z miejskich ulic podczas ulewy?
    options:
      - text: Zmywanie olejów, śmieci, metali ciężkich i drobinek z opon prosto do rzek i stawów, co pogarsza stan wód i szkodzi organizmom wodnym.
        correct: true
      - text: Naturalne oczyszczanie rzek z wszelkich zanieczyszczeń chemicznych.
        feedback: Gwałtowny spływ z jezdni niesie ze sobą ładunek zanieczyszczeń, zamiast oczyszczać rzekę.
      - text: Trwałe podniesienie poziomu wód podziemnych pod asfaltowym parkingiem.
        feedback: Przez szczelny asfalt woda niemal nie wsiąka, więc wody podziemne się nie uzupełniają.
      - text: Zwiększenie grubości żyznej próchnicy na stromych skarpach.
        feedback: Szybko płynąca woda wywołuje erozję – wymywa, a nie dokłada żyzną glebę.
  - question: Czym jest miejska wyspa ciepła i co najlepiej ją łagodzi?
    options:
      - text: Zjawisko silniejszego nagrzewania się zabudowanego miasta niż okolicznych terenów zielonych; najlepiej łagodzą je drzewa, cień, zbiorniki wodne i roślinność.
        correct: true
      - text: Sztuczna wyspa na środku jeziora ogrzewana przez elektrownię.
        feedback: To zjawisko klimatyczne w gęsto zabudowanych, zabetonowanych częściach miast, które nagrzewają się znacznie mocniej niż lasy i pola obok.
      - text: Ogrzewanie mieszkań w środku zimy; najlepiej łagodzi je wylanie większej ilości czarnego asfaltu.
        feedback: Czarny asfalt pochłania bardzo dużo promieniowania słonecznego i wzmacnia miejską wyspę ciepła.
      - text: Naturalny wiatr wiejący znad lasu do miasta.
        feedback: Przepływ powietrza znad terenów zielonych (korytarze przewietrzania) pomaga chłodzić miasto i osłabia wyspę ciepła.
  - question: Które z wymienionych działań najlepiej wpisuje się w błękitno-zieloną infrastrukturę (małą retencję)?
    options:
      - text: Założenie ogrodu deszczowego przy rynnie, zamiana części trawnika na łąkę kwietną i zastosowanie ażurowych płyt na parkingu.
        correct: true
      - text: Wyłożenie całego skweru grubą warstwą szczelnego betonu i usunięcie wszystkich krzewów.
        feedback: Uszczelnienie gruntu betonem przyspiesza spływ wody i nasila powodzie błyskawiczne oraz upał.
      - text: Osuszenie pobliskiego mokradła i wyprostowanie koryta rzeki w betonowy kanał.
        feedback: Mokradła i meandrujące rzeki spowalniają falę wody – ich niszczenie zwiększa ryzyko powodzi niżej w biegu rzeki.
      - text: Cotygodniowe koszenie trawy niemal do gołej ziemi w środku upalnego lata.
        feedback: Zbyt niskie koszenie wysusza glebę i zmniejsza jej zdolność do zatrzymywania wody oraz schronienia dla owadów.
```

## Podsumowanie

- **Powódź błyskawiczna** powstaje, gdy intensywny deszcz spada na teren pokryty **powierzchniami nieprzepuszczalnymi** (asfaltem, betonem) – woda nie wsiąka, zalewa ulice, niesie zanieczyszczenia do rzek i szybko ucieka, pozostawiając glebę suchą.
- Zabetonowane przestrzenie wzmacniają także **miejską wyspę ciepła**, podczas gdy drzewa i rośliny chłodzą powietrze przez cień i parowanie wody (**transpirację**).
- Skuteczną odpowiedzią jest **błękitno-zielona infrastruktura** (mała retencja): ogrody deszczowe, niecki retencyjne, parki kieszonkowe, łąki kwietne, zielone dachy, nawierzchnie ażurowe oraz ochrona mokradeł i naturalnych dolin rzek.
- **Spacer badawczy** wokół szkoły pozwala zdiagnozować lokalne słabe punkty i zaproponować konkretne, wykonalne ulepszenia dla całej społeczności.
