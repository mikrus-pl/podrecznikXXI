---
title: "Skąd się biorą gatunki? Izolacja i dobór naturalny"
requirements: ["IX.4", "IX.6", "IX.7"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz biologiczną koncepcję gatunku jako izolowanej puli genowej,
  - opiszesz krok po kroku, jak izolacja geograficzna prowadzi do powstania nowych gatunków,
  - odróżnisz dobór naturalny od doboru sztucznego i wyjaśnisz, dlaczego ewolucja nie ma z góry ustalonego celu,
  - rozróżnisz dobór kierunkowy, stabilizujący, rozrywający i płciowy na konkretnych przykładach.
keywords: [gatunek, pula genowa, izolacja geograficzna, specjacja, dobór naturalny, dobór sztuczny, dobór kierunkowy, dobór stabilizujący, dobór rozrywający, dobór płciowy]
---

## Czym właściwie jest gatunek?

Chihuahua i dog niemiecki różnią się rozmiarem bardziej niż wilk od szakala, a jednak biologowie zaliczają oba te psy do **jednego gatunku**. Z kolei dwa gatunki ptaków żyjące w tym samym lesie mogą wyglądać dla ludzkiego oka niemal identycznie, ale nigdy nie krzyżują się ze sobą w naturze.

Widać od razu, że sam wygląd nie wystarcza, aby rozstrzygnąć, czy dwa organizmy należą do tego samego gatunku. Zamiast polegać wyłącznie na podobieństwie zewnętrznym, biologia opiera się na **przepływie genów**.

```callout
kind: definicja
title: Biologiczna koncepcja gatunku
text: '**Gatunek** (w ujęciu biologicznym) to zbiór populacji organizmów zdolnych w warunkach naturalnych do krzyżowania się ze sobą i wydawania **płodnego potomstwa**, które jednocześnie nie krzyżują się z innymi populacjami. Gatunek tworzy więc wspólną, **izolowaną pulę genową** (zbiór wszystkich wersji genów krążących w jego populacjach).'
```

Koń i osioł mogą mieć potomstwo (muła), ale muł jest niemal zawsze bezpłodny. Geny koni i osłów nie mieszają się więc dalej w kolejnych pokoleniach, dlatego koń i osioł to dwa osobne gatunki.

## Jak z jednego gatunku powstają dwa?

Żeby z jednego gatunku powstały dwa osobne gatunki, musi najpierw zostać przerwany przepływ genów między dwiema częściami tej samej populacji. Najczęstszym sposobem, w jaki dzieje się to w przyrodzie, jest **izolacja geograficzna**.

```steps
title: Specjacja przez izolację geograficzną
steps:
  - icon: 🐿️
    title: 1. Jedna wspólna populacja
    text: Wyobraź sobie jedną populację wiewiórek żyjącą w dużym lesie. Osobniki swobodnie się przemieszczają i krzyżują, więc ich geny mieszają się we wspólnej puli genowej.
  - icon: 🏜️
    title: 2. Pojawia się bariera geograficzna
    text: Rzeka żłobi głęboki kanion, powstaje pasmo górskie albo część osobników zostaje przeniesiona przez sztorm na oddaloną wyspę. Dwie grupy nie mogą się już spotykać ani krzyżować.
  - icon: 🧬
    title: 3. Osobne mutacje i różne warunki życia
    text: W każdej z dwóch oddzielonych populacji pojawiają się przypadkowe, inne mutacje. Po obu stronach bariery panują też nieco inne warunki (inny pokarm, drapieżniki lub klimat), więc w każdej grupie lepiej radzą sobie inne cechy.
  - icon: 🚫
    title: 4. Powstaje izolacja rozrodcza
    text: Po tysiącach pokoleń różnice genetyczne, anatomiczne lub w zachowaniu godowym stają się tak duże, że nawet gdyby bariera zniknęła i obie grupy znowu się spotkały, nie potrafiłyby już wydać płodnego potomstwa. Mamy teraz **dwa osobne gatunki**.
done: Mechanizm jest jasny!
```

Klasycznymi przykładami gatunków powstałych przez izolację geograficzną są **zięby Darwina** na archipelagu Galapagos (gdzie z jednego gatunku przodka rozwinęło się kilkanaście gatunków o dziobach dostosowanych do innego pokarmu na różnych wyspach) oraz **wiewiórki Abert i Kaibab**, rozdzielone przez Wielki Kanion w Ameryce Północnej.

## Najważniejsza pułapka: ewolucja nie ma planu ani celu

W potocznych rozmowach często słyszy się zdania w rodzaju: „żyrafa wyciągała szyję, aż jej urosła” albo „motyl specjalnie pociemniał, żeby ukryć się na drzewach”. Takie opisy są **błędne**, ponieważ sugerują, że organizmy same celowo zmieniają swoje geny w odpowiedzi na potrzebę.

Zobacz najpierw, jak to wygląda naprawdę – na populacji ślimaków, na które poluje drozd.

```scene
model: biologia/dobor-naturalny
title: Drozd i ślimaki – dobór naturalny przez kolejne pokolenia
caption: Każde ustawienie zaczyna od tej samej populacji 80 ślimaków. Barwę muszli wyznacza 5 genów. Liczby są umowne, kierunek zmian – zgodny z biologią.
height: 500
start: steps
params: { podloze: ciemne, drozd: false, rzeka: false, pokolenie: 0, odtwarzaj: false }
steps:
  - title: Ślimaki nie są jednakowe
    text: 'Na ciemnym podłożu żyje 80 ślimaków. Ich muszle mają różne odcienie, od jasnych po ciemne. Ta **zmienność** istnieje od początku: bierze się z losowych mutacji i mieszania się genów rodziców. Słupki pokazują, ile ślimaków ma muszlę o danej barwie.'
    state: { podloze: ciemne, drozd: false, rzeka: false, pokolenie: 0, odtwarzaj: false }
  - title: Przylatuje drozd
    text: Drozd poluje wzrokiem. Najłatwiej wypatrzy muszle, które **odcinają się od tła**, czyli na ciemnym podłożu te jasne. Rozbija je o kamień. Rozbite skorupki to jego ofiary, a różowe ramki na wykresie pokazują, jakie miały barwy.
    state: { drozd: true, pokolenie: 0, odtwarzaj: false }
  - title: Potomstwo mają tylko ocalałe
    text: 'Rozmnażają się ślimaki, które przeżyły. Potomstwo dziedziczy geny po rodzicach, więc ma podobną barwę. Patrz, jak mijają kolejne pokolenia. Jasnozielona kreska to średnia barwa populacji: przesuwa się w stronę ciemnych muszli. To **dobór kierunkowy**.'
    state: { drozd: true, odtwarzaj: true }
  - title: Nikt tu niczego nie planuje
    text: 'Żaden ślimak nie pociemniał za życia i żaden „nie chciał” być ciemny. Każde pokolenie to po prostu potomkowie tych, których drozd nie zauważył. Wyłącz drozda: wtedy giną przypadkowe ślimaki, a populacja nie zmierza w żadną stronę.'
    state: { pokolenie: 30, odtwarzaj: false }
  - title: Szare podłoże
    text: 'Na szarym podłożu drozd wyjada **obie skrajności**: najjaśniejsze i najciemniejsze muszle. Przeżywają ślimaki pośrednie, więc skrajne barwy zdarzają się coraz rzadziej. To **dobór stabilizujący**.'
    state: { podloze: szare, drozd: true, rzeka: false, pokolenie: 30, odtwarzaj: false }
  - title: Dwa podłoża obok siebie
    text: 'Po lewej jasne skały, po prawej ciemne. Najgorzej mają się **pośrednie**, szare ślimaki, bo widać je na obu podłożach. Populacja rozdziela się na dwie grupy barw. To **dobór rozrywający**. Na granicy wciąż jednak rodzą się szare mieszańce jasnych i ciemnych rodziców.'
    state: { podloze: dwa, drozd: true, rzeka: false, pokolenie: 30, odtwarzaj: false }
  - title: Rzeka przerywa przepływ genów
    text: 'Teraz teren przecina rzeka. Ślimaki z dwóch brzegów nie spotykają się, więc ich geny przestają się mieszać. Każda grupa zmienia się osobno i mieszańców już nie ma. Tak zaczyna się powstawanie nowych gatunków przez **izolację geograficzną**.'
    state: { podloze: dwa, drozd: true, rzeka: true, pokolenie: 30, odtwarzaj: false }
parts:
  - id: podloze
    name: Podłoże
    text: Tło, na którym żyją ślimaki. Od jego barwy zależy, które muszle są dobrze ukryte, a które od razu rzucają się w oczy.
  - id: slimaki
    name: Ślimaki
    text: Każdy ślimak ma muszlę o barwie wyznaczonej przez geny odziedziczone po rodzicach. Za życia barwa się nie zmienia.
  - id: drozd
    name: Drozd
    text: 'Poluje wzrokiem i rozbija muszle o kamień. To on jest tu **czynnikiem doboru**: od niego zależy, które warianty barwy przeżyją.'
  - id: ofiary
    name: Rozbite muszle
    text: Ślimaki zjedzone w tym pokoleniu. Zwykle te, których muszla najbardziej odcina się od tła.
  - id: histogram
    name: Rozkład barw
    text: 'Słupki pokazują, ile ślimaków ma muszlę o danej barwie: od jasnej (po lewej) do ciemnej (po prawej). Różowe ramki to ślimaki zjedzone, kropkowana linia to stan z pokolenia 0, a jasnozielona kreska to średnia barwa.'
controls:
  - id: podloze
    label: Podłoże
    type: choice
    value: ciemne
    options: [{ value: jasne, label: jasne }, { value: szare, label: szare }, { value: ciemne, label: ciemne }, { value: dwa, label: dwa }]
  - { id: drozd, label: Drozd poluje, type: toggle, value: false }
  - { id: rzeka, label: Rzeka, type: toggle, value: false }
  - { id: pokolenie, label: Pokolenie, type: slider, min: 0, max: 30, step: 1, value: 0 }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
```

W rzeczywistości **dobór naturalny** działa bez żadnego planu i bez świadomego wyboru. W każdej populacji osobniki od początku lekko się od siebie różnią dzięki losowym mutacjom i rekombinacji genów. Jeśli w danym środowisku pewna istniejąca już cecha zwiększa szansę na przeżycie i odchowanie liczniejszego potomstwa, to w kolejnym pokoleniu geny warunkujące tę cechę będą występować po prostu częściej.

- **Dobór naturalny** prowadzi środowisko: przeżywają i przekazują geny osobniki lepiej dopasowane do aktualnych warunków (klimatu, drapieżników, pokarmu).
- **Dobór sztuczny** prowadzi człowiek: świadomie wybiera do rozmnażania osobniki o cechach pożądanych przez hodowcę (np. krowy dające dużo mleka, pszenicę o dużych ziarnach albo konkretne rasy psów).

## Cztery oblicza doboru naturalnego

W zależności od tego, które warianty danej cechy (np. mały, średni czy duży rozmiar ciała) sprzyjają przetrwaniu lub zdobyciu partnera, dobór naturalny działa na cztery sposoby.

Trzy pierwsze sposoby możesz wywołać w modelu ślimaków powyżej: wystarczy zmienić podłoże.

| rodzaj doboru | które osobniki mają przewagę | jak zmienia się populacja | przykład z przyrody |
|---|---|---|---|
| **dobór kierunkowy** | osobniki z jednego skrajnego końca rozkładu cechy | średnia wartość cechy przesuwa się w jedną stronę | ciemniejsza forma krępaka nabrzozaka na okopconej korze w okręgach przemysłowych |
| **dobór stabilizujący** | osobniki o pośredniej (typowej) wartości cechy | rozkład cechy zawęża się, a skrajności są eliminowane | masa urodzeniowa noworodków człowieka lub optymalna liczba jaj w lęgu ptaków |
| **dobór rozrywający** | osobniki z obu skrajnych końców, a nie ze środka | populacja rozdziela się na dwie wyraźne grupy (może prowadzić do powstania nowych gatunków) | ptaki zjadające wyłącznie bardzo drobne albo bardzo twarde nasiona (pośredni dziób radzi sobie gorzej z oboma typami) |
| **dobór płciowy** | osobniki skuteczniej przyciągające partnerów lub wygrywające rywalizację o nich | rozwijają się cechy ułatwiające zdobycie partnera, czasem nawet utrudniające ucieczkę przed drapieżnikiem | barwny ogon pawia, okazałe poroże jelenia, złożone pieśni samców ptaków |

```callout
kind: ciekawostka
title: Dlaczego paw nosi ogon, który utrudnia mu lot?
text: 'Okazały, ciężki ogon pawia jest kosztowny energetycznie i ułatwia drapieżnikowi zauważenie ptaka. A jednak utrwalił się przez **dobór płciowy**: samice częściej wybierają samce z najbujniejszym, zdrowym ogonem, ponieważ tylko bardzo silny i wolny od pasożytów samiec może sobie pozwolić na wyhodowanie takiej ozdoby i wciąż przeżyć.'
```

## Dopasuj, przemyśl i sprawdź się

```match
title: Rozpoznaj rodzaj doboru w każdej sytuacji
pairs:
  - { left: 'hodowca wybiera do siewu tylko pomidory o najsłodszych owocach', right: 'dobór sztuczny' }
  - { left: 'podczas wieloletniej suszy przeżywają głównie rośliny o najgłębszych korzeniach', right: 'dobór kierunkowy' }
  - { left: 'silne wichury zabijają ptaki o zbyt krótkich i zbyt długich skrzydłach, przeżywają ptaki o skrzydłach średniej długości', right: 'dobór stabilizujący' }
  - { left: 'samce jeleni walczą okazałym porożem o dostęp do samic', right: 'dobór płciowy' }
```

```reveal
title: 'Zadanie problemowe: Ślimaki na dwukolorowym brzegu'
prompt: 'Na skalistym wybrzeżu żyje populacja ślimaków o muszlach w odcieniach od bardzo jasnego przez szary po bardzo ciemny. Jasne ślimaki świetnie zlewają się z białymi skałami wapiennymi, a ciemne z czarnym bazaltem. Ptaki drapieżne najłatwiej dostrzegają i wyjadają ślimaki szare, które źle maskują się na obu podłożach. Jaki rodzaj doboru działa na tę populację i do czego może doprowadzić?'
hint: 'Zastanów się, czy przewagę mają osobniki pośrednie, jedna skrajność, czy obie skrajności naraz.'
answer: 'Działa tutaj **dobór rozrywający**, ponieważ usuwane są osobniki o pośredniej (szarej) barwie muszli, a przeżywają obie skrajności: bardzo jasne na wapieniu oraz bardzo ciemne na bazalcie. W dłuższym czasie populacja podzieli się na dwie wyraźne formy barwne, co może być początkiem powstania dwóch osobnych gatunków.'
```

```flashcards
title: Kluczowe pojęcia lekcji
cards:
  - { front: 'Czym jest pula genowa?', back: 'Zbiorem wszystkich alleli (wersji genów) obecnych w danej populacji lub w całym gatunku.' }
  - { front: 'Kiedy dwie rozdzielone populacje stają się osobnymi gatunkami?', back: 'Gdy na skutek nagromadzonych różnic powstanie izolacja rozrodcza i osobniki z obu grup nie mogą już wydawać płodnego potomstwa w naturze.' }
  - { front: 'Czym różni się dobór stabilizujący od rozrywającego?', back: 'Stabilizujący faworyzuje cechy pośrednie i zawęża zmienność, natomiast rozrywający faworyzuje obie skrajności i eliminuje formy pośrednie.' }
```

```quiz
title: Sprawdź się
questions:
  - question: Dlaczego według biologicznej koncepcji gatunku koń i osioł należą do różnych gatunków, skoro potrafią wydać na świat muła?
    options:
      - text: Ponieważ muł jest niemal zawsze bezpłodny, więc nie dochodzi do trwałego przepływu genów między populacjami koni i osłów.
        correct: true
      - text: Ponieważ osioł ma dłuższe uszy i mniejszy wzrost niż koń.
        feedback: Sam wygląd nie rozstrzyga o przynależności gatunkowej (pomyśl o rasach psów). Decyduje zdolność do wydawania płodnego potomstwa i wymiany genów.
      - text: Ponieważ konie i osły żyją wyłącznie w niewoli u człowieka.
  - question: Które zdanie najdokładniej opisuje, jak działa dobór naturalny?
    options:
      - text: Z istniejącej w populacji losowej zmienności środowisko „przepuszcza” do kolejnego pokolenia głównie te osobniki, których cechy sprzyjają przetrwaniu i rozrodowi.
        correct: true
      - text: Organizmy wyczuwają zmianę klimatu i w odpowiedzi celowo zmieniają swoje DNA.
        feedback: Mutacje zachodzą losowo, a nie na życzenie organizmu. Środowisko selekcjonuje dopiero gotowe warianty cech.
      - text: Każde pokolenie jest zawsze większe i bardziej złożone od poprzedniego.
        feedback: Ewolucja nie dąży do większych rozmiarów ani złożoności; liczy się wyłącznie dopasowanie do lokalnych warunków (np. pasożyty często upraszczają swoją budowę).
  - question: Na wyspie po zmianie klimatu zaczęły dominować rośliny o bardzo twardych łupinach nasion. Średnia grubość dziobów ptaków żywiących się tymi nasionami wyraźnie wzrosła w ciągu kilku pokoleń. Jaki to rodzaj doboru?
    options:
      - text: dobór kierunkowy
        correct: true
      - text: dobór stabilizujący
        feedback: Dobór stabilizujący utrzymywałby średnią bez zmian. Tutaj średnia przesunęła się wyraźnie w stronę grubszych dziobów.
      - text: dobór sztuczny
        feedback: Nikt celowo nie hodował tych ptaków; selekcję wymusiły naturalne warunki środowiska.
```

## Podsumowanie

- W ujęciu biologicznym **gatunek** stanowi izolowaną pulę genową osobników zdolnych do wydawania w naturze płodnego potomstwa.
- **Izolacja geograficzna** przerywa przepływ genów między populacjami; z czasem osobne mutacje i różne warunki środowiska mogą doprowadzić do izolacji rozrodczej i powstania nowych gatunków.
- **Dobór naturalny** nie ma planu ani celu: utrwala w kolejnych pokoleniach te losowo powstałe warianty cech, które w danych warunkach zwiększają szanse przeżycia i rozmnażania.
- Wyróżniamy dobór **kierunkowy** (przesuwa średnią), **stabilizujący** (faworyzuje wartości pośrednie), **rozrywający** (faworyzuje skrajności) oraz **płciowy** (związany z wyborem partnera lub rywalizacją o niego).
