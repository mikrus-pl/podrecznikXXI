---
title: "Nabłonek – żywa powłoka ciała"
requirements: ["2.2"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym jest tkanka i jak budowa tkanki nabłonkowej chroni organizm,'
  - 'odróżnisz nabłonek jednowarstwowy od wielowarstwowego oraz dopasujesz ich odmiany do miejsca w ciele,'
  - 'wskażesz związek między budową nabłonka w płucach, jelicie, drogach oddechowych i skórze a jego funkcją,'
  - 'wymienisz cztery główne funkcje tkanki nabłonkowej, w tym rolę nabłonka gruczołowego i zmysłowego.'
keywords: [tkanka, tkanka nabłonkowa, nabłonek jednowarstwowy, nabłonek wielowarstwowy, naskórek, mikrokosmki, rzęski, gruczoły, regeneracja]
---

## Żywa tapeta Twojego ciała

Spójrz na wierzch swojej dłoni. Widzisz gładką, elastyczną powierzchnię, która nie przepuszcza wody z kranu, brudu ani bakterii. Ale Twoje ciało ma też „powierzchnie wewnętrzne”: wyściółkę jamy ustnej, ściany żołądka, wnętrze jelit, tchawicy i mikroskopijnych pęcherzyków płucnych.

Każdą z tych granic – zewnętrzną i wewnętrzną – pokrywa **tkanka nabłonkowa**, nazywana krócej **nabłonkiem**. Znasz już jej komórki z rozdziału 1, gdy pod mikroskopem ogląda się płaskie komórki z wewnętrznej strony policzka. Teraz sprawdzimy, dlaczego nabłonek w płucach wygląda zupełnie inaczej niż nabłonek na dłoni.

```callout
kind: definicja
title: Czym jest tkanka?
text: '**Tkanka** to zespół komórek o podobnej budowie i wspólnym pochodzeniu, które razem wykonują określone zadanie w organizmie. U człowieka wyróżniamy cztery główne grupy tkanek: **nabłonkową**, **mięśniową**, **łączną** i **nerwową**.'
```

## Jak cegły w szczelnym murze

Wyobraź sobie ścianę, która ma chronić dom przed deszczem i wiatrem. Cegły muszą przylegać do siebie tak ciasno, żeby między nimi nie było szpar. Dokładnie tak zbudowana jest **tkanka nabłonkowa**.

Jej trzy najważniejsze cechy to:
- **komórki ściśle przylegają do siebie** – między nimi jest **minimalna ilość substancji międzykomórkowej**,
- **nie ma własnych naczyń krwionośnych** (dlatego płytkie zadrapanie samego naskórka w ogóle nie krwawi!), a składniki odżywcze przenikają do niej z głębiej położonej tkanki,
- **bardzo szybko się odnawia (regeneruje)** – komórki przy podstawie stale się dzielą, zastępując te, które się starły lub uszkodziły.

```callout
kind: ciekawostka
title: Miliony komórek dziennie
text: 'Zewnętrzne komórki Twojego naskórka bez przerwy obumierają i złuszczają się w postaci niewidocznych płatków – codziennie tracisz ich kilkadziesiąt milionów! Dzięki szybkim podziałom głębiej położonych komórek naskórek odnawia się całkowicie mniej więcej co miesiąc, a drobne otarcie kolana znika w kilka dni.'
```

## Jedna warstwa czy wiele warstw?

Czy jedna, identyczna ściana sprawdzi się wszędzie? Na dłoni potrzebujesz pancerza odpornego na tarcie. Ale w płucach tlen musi błyskawicznie przenikać z powietrza do krwi – gruby pancerz udusiłby organizm! Dlatego natura tworzy dwa podstawowe warianty nabłonka: **jednowarstwowy** i **wielowarstwowy**.

```scene
model: biologia/mikroskop-tkanek
title: Cztery nabłonki pod mikroskopem
caption: 'Przełączaj preparaty i obiektywy. Kółko pokazuje mniejszy wycinek niż prawdziwy mikroskop (dzięki temu komórki są lepiej widoczne), ale wielkości komórek zgadzają się z podziałką.'
height: 470
params: { preparat: nablonek-plaski, obiektyw: 10, barwnik: he }
controls:
  - id: preparat
    label: Preparat
    type: choice
    value: nablonek-plaski
    options:
      - { value: nablonek-plaski, label: "płaski (płuco)" }
      - { value: nablonek-walcowaty, label: "walcowaty (jelito)" }
      - { value: nablonek-migawkowy, label: "migawkowy (tchawica)" }
      - { value: nablonek-wielowarstwowy, label: "wielowarstwowy (skóra)" }
  - id: obiektyw
    label: Obiektyw
    type: choice
    value: 10
    options: [{ value: 4, label: "4×" }, { value: 10, label: "10×" }, { value: 40, label: "40×" }]
  - { id: podpisy, label: Podpisy, type: toggle, value: true }
steps:
  - title: Płuco przy małym powiększeniu
    text: 'Przekrój płuca przy powiększeniu 100×. Jasne „dziury” to **pęcherzyki płucne** wypełnione powietrzem. Oddzielają je bardzo cienkie, różowe ścianki.'
    state: { preparat: nablonek-plaski, obiektyw: 10 }
    focus: pecherzyk
  - title: Jedna cieniutka warstwa
    text: 'Przy 400× widać, że ściankę pęcherzyka buduje **nabłonek jednowarstwowy płaski**: jedna warstwa cienkich komórek ze **spłaszczonymi jądrami**. Przez tak cienką ścianę tlen szybko przechodzi do krwi.'
    state: { preparat: nablonek-plaski, obiektyw: 40 }
    focus: jadro
  - title: Tuż obok – naczynie włosowate
    text: 'W ściance leży **naczynie włosowate** z krwinką. Między powietrzem a krwią są tylko cienkie komórki.'
    state: { preparat: nablonek-plaski, obiektyw: 40 }
    focus: naczynie
  - title: Jelito – las kosmków
    text: 'Przekrój jelita cienkiego przy 40×. Palczaste wypustki to **kosmki jelitowe**. Każdy kosmek pokrywa jedna warstwa komórek.'
    state: { preparat: nablonek-walcowaty, obiektyw: 4 }
    focus: kosmek
  - title: Wysokie komórki i mikrokosmki
    text: 'Przy 400× widać szczyt kosmka. Pokrywają go **wysokie, walcowate komórki** stojące ciasno jedna przy drugiej. Ich górny brzeg tworzy różowy rąbek – to **mikrokosmki**, które zwiększają powierzchnię wchłaniania.'
    state: { preparat: nablonek-walcowaty, obiektyw: 40 }
    focus: mikrokosmki
  - title: Tchawica – rzęski i śluz
    text: 'W tchawicy komórki walcowate mają na górze **rzęski**. Między nimi stoją **komórki kubkowe** pełne jasnego śluzu. Na rzęskach leży warstwa śluzu z przyklejonym pyłem.'
    state: { preparat: nablonek-migawkowy, obiektyw: 40 }
    focus: rzeski
  - title: Naskórek – wiele warstw
    text: 'Naskórek to **nabłonek wielowarstwowy**. Na dole leży **warstwa podstawna** – tu komórki się dzielą. Wyżej komórki są coraz bardziej płaskie, a na samej górze leżą martwe, **zrogowaciałe** łuski bez jąder.'
    state: { preparat: nablonek-wielowarstwowy, obiektyw: 40 }
    focus: warstwy
  - title: Nabłonek nie ma naczyń
    text: 'Naczynia krwionośne leżą dopiero **pod** nabłonkiem, w tkance łącznej. Dlatego płytkie otarcie samego naskórka nie krwawi. Teraz przejdź do „Odkrywaj” i obejrzyj wszystkie cztery nabłonki.'
    state: { preparat: nablonek-wielowarstwowy, obiektyw: 40 }
    focus: naczynie
parts:
  - id: pecherzyk
    name: Pęcherzyk płucny
    text: 'Jasna przestrzeń wypełniona powietrzem. Jego ściankę wyściela **nabłonek jednowarstwowy płaski**.'
  - id: komorka-plaska
    name: Płaska komórka nabłonka
    text: Bardzo cienka komórka w ściance pęcherzyka. Jedna taka warstwa wystarcza, żeby tlen szybko przeszedł do krwi.
  - id: naczynie
    name: Naczynie krwionośne
    text: 'Leży **pod** nabłonkiem, w tkance łącznej (w płucu – w cienkiej ściance między pęcherzykami). Sam nabłonek nie ma naczyń.'
  - id: kosmek
    name: Kosmek jelitowy
    text: Palczasta wypustka ściany jelita cienkiego. Pokrywa ją jedna warstwa walcowatych komórek.
  - id: komorki-walcowate
    name: Komórki walcowate
    text: Wysokie komórki ustawione ciasno, jedna przy drugiej, w jednej warstwie. Ich jądra leżą bliżej podstawy.
  - id: mikrokosmki
    name: Mikrokosmki
    text: Gęsty rąbek drobnych wypustek błony na górnym brzegu komórek jelita. Wielokrotnie zwiększają powierzchnię wchłaniania.
  - id: komorka-kubkowa
    name: Komórka kubkowa
    text: 'Komórka nabłonka wypełniona jasnym **śluzem**. Śluz chroni i nawilża powierzchnię, a w tchawicy łapie pył i bakterie.'
  - id: rzeski
    name: Rzęski
    text: Ruchome wypustki na górze komórek nabłonka migawkowego. Falując, przesuwają śluz z pyłem w stronę gardła.
  - id: warstwy
    name: Wiele warstw komórek
    text: W naskórku komórki leżą jedna na drugiej w wielu warstwach. Gruba warstwa chroni przed otarciami i wysychaniem.
  - id: warstwa-podstawna
    name: Warstwa podstawna
    text: Najniższa warstwa naskórka. Jej komórki stale się dzielą i zastępują te, które złuszczają się na powierzchni.
  - id: warstwa-rogowa
    name: Warstwa zrogowaciała
    text: Na samej górze leżą martwe, płaskie łuski wypełnione keratyną, bez jąder. Tworzą twardą osłonę.
```

### Nabłonek jednowarstwowy – mistrz transportu i oczyszczania

Składa się z **jednej cienkiej warstwy komórek**. Ponieważ jest cienki, łatwo przenikają przez niego gazy albo składniki pokarmowe. Zależnie od zadania jego komórki mają różne kształty i dodatki:

- **Nabłonek jednowarstwowy płaski** – zbudowany z cieniutkich, spłaszczonych komórek przypominających płytki chodnikowe. Wyściela **pęcherzyki płucne** oraz najcieńsze naczynia krwionośne (włosowate). Dzięki mikroskopijnej grubości tlen ($\text{O}_2$) i dwutlenek węgla ($\text{CO}_2$) przenikają przez niego w ułamku sekundy!
- **Nabłonek jednowarstwowy walcowaty z mikrokosmkami** – tworzą go wysokie, słupkowate komórki wyścielające **jelito cienkie**. Ich górna błona komórkowa tworzy tysiące maleńkich wypustek zwanych **mikrokosmkami** (wyglądają jak gęste pętelki ręcznika frotte!). Zwiększają one wielokrotnie powierzchnię wchłaniania strawionego pokarmu do krwi.
- **Nabłonek migawkowy (z rzęskami)** – wyściela **drogi oddechowe** (m.in. jamę nosową, tchawicę i oskrzela). Jego komórki mają na powierzchni ruchome **rzęski**, a między nimi leżą komórki wytwarzające lepki śluz.

```steps
title: Jak działa „ruchomy chodnik” w Twojej tchawicy?
steps:
  - icon: 🌬️
    title: Wdech pełen pyłków
    text: 'Z każdym oddechem do dróg oddechowych wpadają drobinki kurzu, pyłki roślin i bakterie.'
  - icon: 💧
    title: Pułapka ze śluzu
    text: 'Komórki nabłonka wydzielają cienką warstwę lepkiego śluzu, do którego przyklejają się zanieczyszczenia.'
  - icon: 🧹
    title: Falowanie rzęsek
    text: 'Tysiące mikroskopijnych **rzęsek** nabłonka migawkowego uderzają rytmicznie falami w jednym kierunku – w górę, ku gardłu.'
  - icon: 🗣️
    title: Oczyszczenie płuc
    text: 'Śluz z kurzem wędruje jak po ruchomych schodach do gardła, gdzie odruchowo go połykamy albo odkrztuszamy. Dzięki temu delikatne pęcherzyki płucne pozostają czyste!'
done: Genialny filtr!
```

### Nabłonek wielowarstwowy – tarcza przed urazami

Składa się z **wielu warstw komórek** ułożonych jedna na drugiej. Buduje m.in. **naskórek** skóry (gdzie górne warstwy wypełniają się twardym białkiem keratyną, obumierają i tworzą rogową osłonę) oraz wyściela **jamę ustną** i **przełyk** (gdzie przesuwają się twarde kęsy pokarmu). Jeśli górna warstwa zetrze się przy upadku albo podczas gryzienia chrupiącej skórki chleba, dolne warstwy natychmiast ją zastępują.

| rodzaj nabłonka | wygląd komórek | gdzie występuje | związek budowy z funkcją |
|---|---|---|---|
| **jednowarstwowy płaski** | bardzo cienkie, płaskie komórki | pęcherzyki płucne, ściany naczyń włosowatych | minimalna grubość ułatwia szybkie przenikanie $\text{O}_2$ i $\text{CO}_2$ |
| **jednowarstwowy walcowaty z mikrokosmkami** | wysokie słupki z mikroskopijnymi fałdkami | wyściółka jelita cienkiego | mikrokosmki ogromnie zwiększają powierzchnię wchłaniania pokarmu |
| **migawkowy (z rzęskami)** | komórki z ruchomymi rzęskami i komórkami śluzowymi | drogi oddechowe (tchawica, oskrzela) | śluz wyłapuje kurz i bakterie, a rzęski wymiatają je ku gardłu |
| **wielowarstwowy** | wiele warstw komórek jedna na drugiej | naskórek, jama ustna, przełyk | gruba warstwa chroni przed urazami, tarciem, wysychaniem i drobnoustrojami |

## Nie tylko osłona – cztery zadania nabłonka

Ochrona i transport to dopiero początek. Wyspecjalizowane komórki nabłonkowe potrafią robić dwie kolejne niezwykłe rzeczy: **wytwarzać substancje** oraz **odbierać sygnały ze świata**.

1. **Funkcja ochronna** – naskórek i wyściółki narządów osłaniają ciało przed urazami, wysychaniem, promieniowaniem i wnikaniem drobnoustrojów.
2. **Funkcja transportowa (wchłanianie i wymiana)** – cienkie nabłonki jednowarstwowe przepuszczają gazy w płucach i wchłaniają strawione składniki pokarmowe w jelicie.
3. **Funkcja wydzielnicza (gruczołowa)** – komórki nabłonka tworzą **gruczoły**, które produkują i wydzielają potrzebne ciału płyny: ślinę (ślinianki), pot (gruczoły potowe), łój natłuszczający włosy, sok żołądkowy, łzy czy hormony.
4. **Odbieranie bodźców (funkcja zmysłowa)** – specjalne komórki nabłonkowe w jamie nosowej reagują na cząsteczki zapachowe, a w kubkach smakowych na języku rozpoznają smaki słodki, słony, kwaśny, gorzki i umami.

```callout
kind: zapamietaj
title: Złota zasada tkanki nabłonkowej
text: 'Komórki nabłonka przylegają **ściśle** jak cegły i szybko się **regenerują**. Gdy potrzebna jest szybka wymiana lub wchłanianie – nabłonek jest **jednowarstwowy**. Gdy potrzebna jest mocna ochrona przed ścieraniem – nabłonek jest **wielowarstwowy**.'
```

```flashcards
title: Słowniczek nabłonków – kliknij i sprawdź pamięć
cards:
  - { front: 'nabłonek jednowarstwowy płaski', back: 'Cieniutka pojedyncza warstwa płaskich komórek (pęcherzyki płucne, naczynia włosowate) – ułatwia szybką wymianę gazów.' }
  - { front: 'mikrokosmki', back: 'Tysiące drobnych wypustek błony komórek nabłonka walcowatego w jelicie cienkim – wielokrotnie zwiększają powierzchnię wchłaniania pokarmu.' }
  - { front: 'nabłonek migawkowy', back: 'Nabłonek dróg oddechowych z ruchomymi rzęskami i komórkami śluzowymi – wymiata kurz i bakterie ku gardłu.' }
  - { front: 'nabłonek wielowarstwowy', back: 'Wiele warstw komórek (np. naskórek, przełyk) – chroni przed urazami mechanicznymi, wysychaniem i drobnoustrojami.' }
  - { front: 'nabłonek gruczołowy', back: 'Wyspecjalizowane komórki nabłonkowe wytwarzające wydzieliny, np. ślinę, pot, łój, łzy czy sok żołądkowy.' }
```

## Poćwicz myślenie biologiczne

```match
title: Dopasuj rodzaj nabłonka do miejsca w organizmie
pairs:
  - { left: 'nabłonek jednowarstwowy płaski', right: 'pęcherzyki płucne' }
  - { left: 'nabłonek walcowaty z mikrokosmkami', right: 'jelito cienkie' }
  - { left: 'nabłonek migawkowy z rzęskami', right: 'tchawica i oskrzela' }
  - { left: 'nabłonek wielowarstwowy', right: 'naskórek i wyściółka przełyku' }
  - { left: 'nabłonek gruczołowy', right: 'ślinianki i gruczoły potowe' }
```

```reveal
title: Zagadka 1 – dlaczego nie pancerz w płucach?
prompt: 'Naskórek na dłoni ma wiele warstw i świetnie chroni przed uszkodzeniami. Wyjaśnij, co by się stało, gdyby pęcherzyki płucne również były wyścielone grubym nabłonkiem wielowarstwowym.'
hint: 'Pomyśl, co musi nieustannie przechodzić przez ścianę pęcherzyka płucnego.'
answer: 'Przez ścianę pęcherzyków płucnych tlen z powietrza przenika do krwi, a dwutlenek węgla w przeciwną stronę. Przez gruby nabłonek wielowarstwowy gazy przenikałyby zbyt wolno – organizm nie nadążałby z dostarczaniem tlenu do komórek. Dlatego pęcherzyki wyściela cieniutki **nabłonek jednowarstwowy płaski**.'
```

```reveal
title: Zagadka 2 – dlaczego dym papierosowy szkodzi tchawicy?
prompt: 'Substancje zawarte w dymie papierosowym paraliżują i niszczą rzęski nabłonka w drogach oddechowych. Jaki jest tego bezpośredni skutek i dlaczego osoby palące często kaszlą rano?'
hint: 'Przypomnij sobie rolę „ruchomego chodnika” w tchawicy.'
answer: 'Gdy rzęski przestają falować, lepki śluz z kurzem, smołą i bakteriami nie jest wymiatany w stronę gardła – zalega w oskrzelach i sprzyja zakażeniom. Organizm próbuje wtedy usunąć zalegający śluz siłą – właśnie przez silny, męczący kaszel.'
```

## Sprawdź się

```quiz
title: Pięć pytań o tkankę nabłonkową
questions:
  - question: '1. Która cecha jest najbardziej charakterystyczna dla budowy tkanki nabłonkowej?'
    options:
      - text: 'Komórki ściśle przylegają do siebie, a substancji międzykomórkowej jest minimalna ilość.'
        correct: true
      - text: 'Komórki leżą luźno rozrzucone w dużej ilości twardej substancji międzykomórkowej.'
        feedback: 'To cecha tkanki łącznej (np. kostnej), a nie nabłonkowej.'
      - text: 'Tkanka jest gęsto poprzecinana naczyniami krwionośnymi między każdą parą komórek.'
        feedback: 'Nabłonek nie zawiera własnych naczyń krwionośnych.'
  - question: '2. W jelicie cienkim nabłonek jednowarstwowy walcowaty ma mikrokosmki. Jaka jest ich rola?'
    options:
      - text: 'Zwiększają powierzchnię wchłaniania strawionych składników pokarmowych.'
        correct: true
      - text: 'Wymiatają kurz i bakterie w stronę gardła.'
        feedback: 'To zadanie rzęsek nabłonka migawkowego w drogach oddechowych.'
      - text: 'Chronią jelito przed wysychaniem na słońcu.'
        feedback: 'Ochrona przed wysychaniem to zadanie zrogowaciałego naskórka na powierzchni skóry.'
  - question: '3. Który nabłonek wyściela przełyk i chroni go przed otarciami przez twarde kęsy pokarmu?'
    options:
      - text: 'nabłonek wielowarstwowy'
        correct: true
      - text: 'nabłonek jednowarstwowy płaski'
        feedback: 'Taki nabłonek jest zbyt delikatny – występuje tam, gdzie ważna jest szybka wymiana gazów (np. w płucach).'
      - text: 'nabłonek migawkowy'
        feedback: 'Nabłonek z rzęskami wyściela drogi oddechowe, nie przełyk.'
  - question: '4. Dlaczego bardzo płytkie otarcie samego naskórka nie krwawi?'
    options:
      - text: 'Ponieważ w tkance nabłonkowej nie ma naczyń krwionośnych.'
        correct: true
      - text: 'Ponieważ w skórze człowieka w ogóle nie płynie krew.'
        feedback: 'W głębszej warstwie skóry (skórze właściwej) jest mnóstwo naczyń krwionośnych – dlatego głębsze rozcięcie już krwawi.'
      - text: 'Ponieważ naskórek jest zbudowany z tkanki kostnej.'
  - question: '5. Zaznacz wszystkie funkcje, jakie pełni tkanka nabłonkowa w organizmie człowieka.'
    multiple: true
    options:
      - { text: 'ochronna (np. naskórek)', correct: true }
      - { text: 'transportowa – wchłanianie i wymiana gazów (np. jelito, płuca)', correct: true }
      - { text: 'wydzielnicza – tworzenie gruczołów (np. ślinianki, gruczoły potowe)', correct: true }
      - { text: 'odbieranie bodźców (np. smakowych i zapachowych)', correct: true }
      - { text: 'kurczenie się i poruszanie kośćmi', feedback: 'Ruch kości to zadanie tkanki mięśniowej szkieletowej.' }
```

## Podsumowanie

- **Tkanka nabłonkowa** składa się ze **ściśle przylegających komórek** z minimalną ilością substancji międzykomórkowej, nie ma własnych naczyń krwionośnych i szybko się **regeneruje**.
- **Nabłonek jednowarstwowy** ułatwia wymianę i oczyszczanie: **płaski** umożliwia szybką wymianę gazów w płucach, **walcowaty z mikrokosmkami** wchłania pokarm w jelicie cienkim, a **migawkowy z rzęskami** oczyszcza drogi oddechowe.
- **Nabłonek wielowarstwowy** (np. naskórek, wyściółka jamy ustnej i przełyku) chroni organizm przed urazami, tarciem, wysychaniem i drobnoustrojami.
- Cztery główne funkcje nabłonka to: **ochronna**, **transportowa**, **wydzielnicza** (w gruczołach) oraz **odbieranie bodźców** (zmysłowa).
