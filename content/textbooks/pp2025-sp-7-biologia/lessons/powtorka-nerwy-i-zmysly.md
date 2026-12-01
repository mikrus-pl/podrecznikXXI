---
title: "Powtórka: sterowanie i zmysły"
requirements: ["III.8.1", "III.8.2", "III.9.1", "III.9.2", "III.9.3", "III.9.6"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz budowę i zadania ośrodkowego i obwodowego układu nerwowego,'
  - 'utrwalisz przebieg łuku odruchowego oraz różnice między odruchami bezwarunkowymi i warunkowymi,'
  - 'powtórzysz drogę światła w oku, drogę dźwięku w uchu, wady wzroku oraz rolę błędnika,'
  - 'przećwiczysz analizę eksperymentów dotyczących współpracy zmysłów i przygotujesz się do sprawdzianu.'
keywords: [powtórka, układ nerwowy, ośrodkowy układ nerwowy, obwodowy układ nerwowy, łuk odruchowy, odruch bezwarunkowy, odruch warunkowy, oko, akomodacja, ucho, ślimak, błędnik, współpraca zmysłów]
---

## Mapa całego rozdziału w sześciu krokach

Zanim rozwiążesz zadania, przejdź szybko przez wszystkie kluczowe tematy rozdziału i sprawdź, co pamiętasz z marszu, a gdzie warto rzucić okiem do notatek.

```steps
title: Sterowanie i zmysły – szybki przegląd
steps:
  - icon: 🧠
    title: 'Układ nerwowy: centrum i sieć kabli'
    text: '**OUN** = mózgowie + rdzeń kręgowy. **Układ obwodowy** = 12 par nerwów czaszkowych + 31 par rdzeniowych (włókna czuciowe DO OUN, ruchowe OD OUN). Praca zależna od woli: **układ somatyczny**; niezależna od woli: **układ autonomiczny**.'
  - icon: 🗺️
    title: 'Cztery części OUN i ich ochrona'
    text: '**Mózg** (pofałdowana kora, 4 płaty, skrzyżowanie półkul), **móżdżek** (równowaga i precyzja ruchów), **pień mózgu** (oddychanie, serce, ciśnienie, kaszel), **rdzeń kręgowy** (autostrada sygnałów + szybkie odruchy). Ochrona: kości, opony i płyn mózgowo-rdzeniowy.'
  - icon: ⚡
    title: 'Łuk odruchowy i dwa typy odruchów'
    text: 'Łuk: **receptor → neuron czuciowy → ośrodek nerwowy → neuron ruchowy → efektor**. Odruchy **bezwarunkowe** są wrodzone i nie wygasają; **warunkowe** są wyuczone w korze mózgowej i bez powtarzania mogą wygasać.'
  - icon: 👁️
    title: 'Oko i powstawanie obrazu'
    text: 'Światło: **rogówka → źrenica → soczewka (akomodacja) → ciało szkliste → siatkówka (czopki i pręciki) → nerw wzrokowy → płat potyliczny**. Obraz na siatkówce jest pomniejszony i odwrócony. Wady: krótkowzroczność, dalekowzroczność, astygmatyzm.'
  - icon: 👂
    title: 'Ucho – słuch i równowaga'
    text: 'Dźwięk: **małżowina → przewód słuchowy → błona bębenkowa → młoteczek, kowadełko, strzemiączko → ślimak (komórki rzęsate) → nerw słuchowy → płat skroniowy**. W uchu wewnętrznym leży też **błędnik (kanały półkoliste)** – narząd równowagi!'
  - icon: 🤝
    title: 'Współpraca zmysłów i higiena układu nerwowego'
    text: 'Równowaga = wzrok + błędnik + czucie głębokie w mięśniach. Pełny „smak” = kubki smakowe (5 smaków) + węch. Zdrowie: kask, zasada 20–20–20 dla oczu, zasada 60/60 dla słuchawek, ograniczenie ekranów przed snem (melatonina!).'
done: 'Mapa w głowie? Pora na tablice, fiszki i ćwiczenia!'
```

Trzeci krok mapy zobacz w ruchu – jeden bodziec łączy tu receptor, nerwy, rdzeń kręgowy i mózg.

```scene
model: biologia/luk-odruchowy
title: 'Bodziec, odruch i „parzy!”'
caption: 'Schemat, proporcje umowne – rdzeń kręgowy narysowano w przekroju i w powiększeniu. Bursztynowa kropka to impuls nerwowy. Naciśnij „Dotknij garnka” i patrz na stoper: ruch jest 25 razy wolniejszy niż naprawdę, a czasy są przybliżone – u różnych osób trochę się różnią.'
height: 480
start: steps
params: { czas: 0, przerwijCzuciowy: false, przerwijRuchowy: false, odtwarzaj: false }
controls:
  - { id: czas, label: Czas od dotknięcia, type: slider, min: 0, max: 300, step: 1, value: 0, unit: ms }
  - { id: przerwijCzuciowy, label: Przerwij neuron czuciowy, type: toggle, value: false }
  - { id: przerwijRuchowy, label: Przerwij neuron ruchowy, type: toggle, value: false }
steps:
  - title: Bodziec – gorący garnek
    text: 'Dłoń dotyka gorącego garnka, stoper stoi na zerze. **Przypomnij:** przez jakie pięć elementów łuku odruchowego musi przejść impuls, zanim ręka się cofnie? Wymień je po kolei, potem przejdź dalej.'
    state: { czas: 0, przerwijCzuciowy: false, przerwijRuchowy: false }
  - title: 40 ms – ręka już ucieka
    text: '**Sprawdź:** receptor w skórze → neuron czuciowy → ośrodek nerwowy w **rdzeniu kręgowym** → neuron ruchowy → efektor, czyli mięsień ramienia. Po ok. 40 ms dłoń odrywa się od garnka. **Przypomnij:** czy w tej chwili czujesz już ból?'
    state: { czas: 40, przerwijCzuciowy: false, przerwijRuchowy: false }
  - title: Kopia sygnału jedzie do mózgu
    text: '**Sprawdź:** jeszcze nie. Kopia sygnału dopiero biegnie w górę rdzenia – rdzeń kręgowy to nie tylko ośrodek szybkich odruchów, ale też droga sygnałów do mózgowia. **Przypomnij:** w której części mózgu powstanie świadome „parzy!”?'
    focus: droga-do-mozgu
    state: { czas: 150, przerwijCzuciowy: false, przerwijRuchowy: false }
  - title: 250 ms – „Parzy!”
    text: '**Sprawdź:** w **korze mózgowej** (w jej części czuciowej), po ok. 250 ms – dłoń jest już bezpieczna od dawna. **Co się stanie, gdy** neuron ruchowy zostanie przerwany? Przewidź, zanim przejdziesz dalej.'
    focus: kora
    state: { czas: 250, przerwijCzuciowy: false, przerwijRuchowy: false }
  - title: Przerwany neuron ruchowy
    text: '**Sprawdź:** impuls dociera do rdzenia i do kory, więc ból **jest** odczuwany, ale polecenie nie dochodzi do mięśnia – dłoń zostaje na garnku. **A co się stanie, gdy** przerwany będzie neuron czuciowy?'
    state: { czas: 300, przerwijCzuciowy: false, przerwijRuchowy: true }
  - title: Przerwany neuron czuciowy
    text: '**Sprawdź:** impuls staje w miejscu przerwania i do rdzenia nic nie dociera – nie ma ani odruchu, ani bólu. Każdy z pięciu elementów łuku jest potrzebny. Wyłącz przerwania, przesuń suwak czasu do zera i naciśnij „Dotknij garnka”.'
    state: { czas: 300, przerwijCzuciowy: true, przerwijRuchowy: false }
parts:
  - id: receptor
    name: Receptor
    text: 'Receptory bólu i ciepła w skórze palca. Zamieniają bodziec w impuls nerwowy.'
  - id: neuron-czuciowy
    name: Neuron czuciowy
    text: 'Przewodzi impuls od receptora do ośrodka nerwowego w rdzeniu kręgowym.'
  - id: rdzen
    name: Rdzeń kręgowy
    text: 'Tu zamyka się łuk odruchu cofnięcia ręki – rozkaz dla mięśnia wychodzi, zanim mózg dowie się o bodźcu.'
  - id: neuron-posredniczacy
    name: Neuron pośredniczący
    text: 'Krótki neuron w rdzeniu. Przekazuje impuls neuronowi ruchowemu i równocześnie wysyła kopię sygnału w górę, do mózgu.'
  - id: neuron-ruchowy
    name: Neuron ruchowy
    text: 'Przewodzi polecenie z ośrodka nerwowego do efektora.'
  - id: efektor
    name: Efektor – mięsień ramienia
    text: 'Kurczy się na rozkaz z rdzenia kręgowego i odciąga dłoń od garnka.'
  - id: droga-do-mozgu
    name: Droga w górę rdzenia
    text: 'Kopia sygnału wędruje do mózgu. Droga jest dłuższa i ma więcej przełączeń na synapsach, więc trwa dłużej.'
  - id: kora
    name: Kora mózgowa
    text: 'Tu powstaje świadome odczucie bólu – myśl „parzy!”.'
  - id: stoper
    name: Stoper
    text: 'Liczy milisekundy od dotknięcia garnka i zapisuje dwa zdarzenia: cofnięcie dłoni i świadome odczucie bólu.'
```

## Szybkie zestawienie: dwa najważniejsze porównania

| narząd zmysłu | co odbiera (bodziec)? | właściwe receptory | nerw i płat kory mózgowej | jak go chronić? |
|---|---|---|---|---|
| **oko** | światło | czopki (barwy, plamka żółta) i pręciki (półmrok) w **siatkówce** | nerw wzrokowy → **płat potyliczny** | zasada 20–20–20, światło dzienne na dworze, okulary z filtrem UV |
| **ucho (słuch)** | fale dźwiękowe (drgania powietrza) | komórki rzęsate w **ślimaku** (nie odrastają!) | nerw słuchowy → **płat skroniowy** | zasada 60/60 przy słuchawkach, unikanie hałasu, brak głębokiego wkładania patyczków |

## Fiszki – sprawdź definicje

Przeczytaj hasło z przodu i spróbuj wyjaśnić je własnymi słowami, zanim odwrócisz kartę.

```flashcards
title: Dwanaście kluczowych pojęć działu
cards:
  - { front: 'ośrodkowy układ nerwowy (OUN)', back: 'Centrum sterowania złożone z mózgowia (mózg, móżdżek, pień mózgu) oraz rdzenia kręgowego.' }
  - { front: 'synapsa i neuroprzekaźnik', back: 'Szczelina między neuronami, przez którą sygnał przekazywany jest chemicznie za pomocą cząsteczek neuroprzekaźnika.' }
  - { front: 'układ somatyczny vs autonomiczny', back: 'Somatyczny kieruje ruchami zależnymi od woli (mięśnie szkieletowe); autonomiczny – narządami wewnętrznymi niezależnie od woli.' }
  - { front: 'móżdżek', back: 'Część mózgowia z tyłu głowy odpowiedzialna za równowagę, postawę oraz precyzję i płynność ruchów.' }
  - { front: 'pień mózgu', back: 'Życiowy autopilot sterujący oddychaniem, biciem serca, ciśnieniem krwi, przełykaniem, kaszlem i kichaniem.' }
  - { front: 'łuk odruchowy', back: 'Droga impulsu w odruchu: receptor → neuron czuciowy → ośrodek nerwowy → neuron ruchowy → efektor.' }
  - { front: 'odruch bezwarunkowy', back: 'Wrodzony, automatyczny, wspólny wszystkim ludziom i trwały (nie wygasa), np. cofnięcie ręki, zwężenie źrenicy.' }
  - { front: 'odruch warunkowy', back: 'Wyuczony w ciągu życia z udziałem kory mózgowej; bez powtarzania może wygasać, np. jazda na rowerze.' }
  - { front: 'akomodacja oka', back: 'Zdolność soczewki do zmiany kształtu (wypukła dla bliskich, płaska dla dalekich przedmiotów), aby obraz był ostry na siatkówce.' }
  - { front: 'czopki i pręciki', back: 'Fotoreceptory w siatkówce: czopki odpowiadają za barwy i szczegóły w jasnym świetle, pręciki – za widzenie w półmroku.' }
  - { front: 'trąbka słuchowa', back: 'Kanalik łączący ucho środkowe z gardłem, wyrównujący ciśnienie powietrza po obu stronach błony bębenkowej.' }
  - { front: 'błędnik (kanały półkoliste)', back: 'Część ucha wewnętrznego pełniąca funkcję narządu równowagi – rejestruje położenie i obroty głowy.' }
```

## Ćwiczenia powtórkowe

```order
task: Ułóż drogę fali dźwiękowej i impulsu nerwowego w uchu we właściwej kolejności.
items:
  - Małżowina uszna zbiera falę dźwiękową z powietrza
  - Przewód słuchowy zewnętrzny doprowadza falę do wnętrza ucha
  - Błona bębenkowa zaczyna drgać pod wpływem fali
  - Kosteczki słuchowe (młoteczek, kowadełko, strzemiączko) wzmacniają drgania
  - Płyn w ślimaku porusza się i ugina komórki rzęsate
  - Nerw słuchowy przewodzi impulsy do płata skroniowego kory mózgowej
```

```match
title: Połącz strukturę z całego działu z jej głównym zadaniem
pairs:
  - { left: 'płat potyliczny', right: 'tworzy świadomy, prosty obraz 3D z impulsów z oczu' }
  - { left: 'płat czołowy', right: 'odpowiada za myślenie, decyzje, mowę i świadome ruchy' }
  - { left: 'płyn mózgowo-rdzeniowy', right: 'amortyzuje wstrząsy i chroni mózgowie oraz rdzeń kręgowy' }
  - { left: 'źrenica w tęczówce', right: 'reguluje ilość światła wpadającego do wnętrza gałki ocznej' }
  - { left: 'plamka ślepa', right: 'miejsce wyjścia nerwu wzrokowego bez fotoreceptorów' }
  - { left: 'komórki rzęsate w ślimaku', right: 'zamieniają drgania płynu w impulsy nerwowe' }
```

## Cztery zadania otwarte na rozgrzewkę

Spróbuj najpierw odpowiedzieć samodzielnie (na głos albo w zeszycie), a dopiero potem sprawdź wzorcową odpowiedź.

```reveal
title: 'Zadanie 1 – cztery części OUN w jednej sytuacji'
prompt: 'Hania jedzie na rowerze ulicą osiedlową: zauważa czerwone światło na skrzyżowaniu, utrzymuje prosto kierownicę, pewnie hamuje prawą ręką, a w tym samym czasie jej płuca i serce pracują w równym rytmie. Wskaż, za które z tych działań odpowiadają: płat potyliczny, lewa półkula (płat czołowy), móżdżek oraz pień mózgu.'
hint: 'Przypomnij sobie zadania czterech głównych części OUN oraz skrzyżowanie półkul!'
answer: '**Płat potyliczny** analizuje obraz czerwonego światła z oczu. **Lewy płat czołowy** podejmuje świadomą decyzję o zatrzymaniu i wysyła rozkaz do prawej ręki (skrzyżowanie półkul!). **Móżdżek** utrzymuje równowagę i płynność ruchu na rowerze. **Pień mózgu** automatycznie steruje rytmem oddychania i pracą serca.'
```

```reveal
title: 'Zadanie 2 – łuk odruchowy i rodzaj odruchu'
prompt: 'Podczas krojenia cebuli oczy zaczynają łzawić, a gdy do oka zbliża się nagle lecąca mucha, powieka błyskawicznie się zamyka. Z kolei na dźwięk szkolnego dzwonka uczniowie automatycznie sięgają po plecaki. a) Które z tych reakcji są odruchami bezwarunkowymi, a która warunkowym? b) Wymień pięć elementów łuku odruchowego dla zamknięcia powieki.'
hint: 'Zastanów się, które z tych zachowań są wrodzone, a których trzeba się nauczyć w szkole.'
answer: 'a) Łzawienie i nagłe mruganie powieką to **odruchy bezwarunkowe** (wrodzone, ochronne, nie wygasają). Pakowanie plecaka na dźwięk dzwonka to **odruch warunkowy** (wyuczony przez powtarzanie w szkole; gdyby szkoła zmieniła dzwonek na melodię, dawny odruch stopniowo by wygasł). b) Łuk odruchowy: **receptor** (fotoreceptory siatkówki lub receptory dotyku rogówki) → **neuron czuciowy** → **ośrodek nerwowy** (w pniu mózgu) → **neuron ruchowy** → **efektor** (mięsień zamykający powiekę).'
```

```reveal
title: 'Zadanie 3 – oko i dobór okularów'
prompt: 'Dwie koleżanki z ławki skarżą się na problemy ze wzrokiem. Zosia bez problemu czyta drobny druk w książce, ale napisy na tablicy na końcu sali widzi jak rozmazaną plamę. Ania dobrze widzi znaki drogowe w oddali, lecz przy czytaniu z bliska tekst jej się rozmywa i szybko bolą ją oczy. Nazwij prawdopodobne wady wzroku obu dziewczyn, podaj miejsce powstawania obrazu względem siatkówki oraz rodzaj soczewek korygujących.'
hint: 'Skojarz nazwy wad z tym, co widać dobrze (krótkowidz widzi dobrze z bliska!).'
answer: '**Zosia ma krótkowzroczność:** obraz odległych obiektów powstaje **przed siatkówką**; korygują ją **soczewki rozpraszające (wklęsłe, „minusy”)**. **Ania ma dalekowzroczność (nadwzroczność):** obraz bliskich obiektów powstawałby **za siatkówką**; korygują ją **soczewki skupiające (wypukłe, „plusy”)**.'
```

```reveal
title: 'Zadanie 4 – współpraca zmysłów w praktyce badawczej'
prompt: 'Podczas klasowego laboratorium wyniki pokazały, że średni czas stania na jednej nodze wyniósł 52 s z otwartymi oczami i 11 s z zamkniętymi oczami. W drugim eksperymencie z zatkanym nosem tylko 1 na 5 osób odróżniła kostkę jabłka od kostki gruszki, a po odetkaniu nosa poprawnie rozpoznało je 5 na 5 osób. Sformułuj po jednym konkretnym wniosku biologicznym do każdego eksperymentu.'
hint: 'Odwołaj się bezpośrednio do współpracujących zmysłów (nie powtarzaj tylko samych liczb!).'
answer: '**Wniosek 1:** Zmysł wzroku istotnie wspiera błędnik i receptory w mięśniach w utrzymywaniu równowagi – jego wyłączenie znacznie skraca czas stania na jednej nodze. **Wniosek 2:** Zmysł węchu ściśle współpracuje ze smakiem w rozpoznawaniu pokarmów – bez udziału węchu same kubki smakowe języka nie wystarczają do odróżnienia aromatów produktów o podobnej konsystencji.'
```

## Sprawdź się

```quiz
title: 'Powtórka działu – sześć pytań'
questions:
  - question: 'Który zestaw zawiera WYŁĄCZNIE narządy należące do ośrodkowego układu nerwowego (OUN)?'
    options:
      - text: 'mózg, móżdżek, pień mózgu, rdzeń kręgowy'
        correct: true
      - text: 'mózg, rdzeń kręgowy, nerwy rdzeniowe'
        feedback: 'Nerwy rdzeniowe należą do obwodowego układu nerwowego.'
      - text: 'móżdżek, nerwy czaszkowe, pień mózgu'
        feedback: 'Nerwy czaszkowe to część obwodowego układu nerwowego.'
    explanation: 'OUN składa się z mózgowia (mózg, móżdżek, pień mózgu) oraz rdzenia kręgowego.'
  - question: 'Która para opisuje prawidłowo różnicę między układem somatycznym a autonomicznym?'
    options:
      - text: 'Somatyczny kieruje świadomym ruchem mięśni szkieletowych; autonomiczny reguluje pracę narządów wewnętrznych niezależnie od woli.'
        correct: true
      - text: 'Somatyczny działa tylko w nocy, a autonomiczny tylko w dzień.'
        feedback: 'Układ autonomiczny działa nieprzerwanie całą dobę, a somatyczny – gdy wykonujemy świadome ruchy.'
      - text: 'Somatyczny mieści się wyłącznie w rdzeniu kręgowym, a autonomiczny wyłącznie w oku.'
        feedback: 'Oba działy obejmują odpowiednie ośrodki w OUN oraz nerwy docierające do mięśni lub narządów.'
    explanation: 'Podział na układ somatyczny i autonomiczny to podział czynnościowy – ze względu na zależność od woli.'
  - question: 'Które zdanie o odruchach warunkowych jest FAŁSZYWE?'
    options:
      - text: 'Są wrodzone i dokładnie takie same u wszystkich ludzi od chwili narodzin.'
        correct: true
      - text: 'Powstają w trakcie życia dzięki uczeniu się i powtarzaniu.'
        feedback: 'To zdanie jest prawdziwe – szukamy zdania fałszywego!'
      - text: 'Bez utrwalania mogą słabnąć i wygasać.'
        feedback: 'To zdanie jest prawdziwe – wygasanie to ważna cecha odruchów warunkowych.'
      - text: 'Tworzą się z udziałem kory mózgowej.'
        feedback: 'To zdanie jest prawdziwe – szukamy zdania fałszywego!'
    explanation: 'Wrodzone i wspólne wszystkim ludziom od narodzin są odruchy bezwarunkowe, a nie warunkowe.'
  - question: 'Co dzieje się z kształtem soczewki oka podczas akomodacji, gdy przenosisz wzrok z ekranu smartfona na daleki horyzont?'
    options:
      - text: 'Soczewka staje się bardziej płaska, bo mięsień wokół niej rozluźnia się.'
        correct: true
      - text: 'Soczewka staje się bardziej wypukła i kulista.'
        feedback: 'Bardziej wypukła soczewka potrzebna jest do patrzenia z bliska (np. na smartfon), a nie w dal.'
      - text: 'Soczewka w ogóle nie zmienia kształtu – zmienia się wyłącznie wielkość źrenicy.'
        feedback: 'Źrenica reguluje ilość światła, a za ostrość odpowiada elastyczna zmiana kształtu soczewki.'
    explanation: 'Patrzenie w dal rozluźnia mięśnie akomodacji i spłaszcza soczewkę – dlatego przerwy w patrzeniu na ekran dają oczom ulgę.'
  - question: 'Które dwa elementy ucha znajdują się w uchu wewnętrznym i wypełnione są płynem?'
    options:
      - text: 'ślimak oraz kanały półkoliste (błędnik)'
        correct: true
      - text: 'błona bębenkowa oraz kosteczki słuchowe'
        feedback: 'Błona bębenkowa i kosteczki leżą w uchu środkowym wypełnionym powietrzem.'
      - text: 'małżowina uszna oraz trąbka słuchowa'
        feedback: 'Małżowina to ucho zewnętrzne, a trąbka słuchowa to część ucha środkowego.'
    explanation: 'W wypełnionym płynem uchu wewnętrznym leżą ślimak (narząd słuchu) oraz błędnik z kanałami półkolistymi (narząd równowagi).'
  - question: 'Zaznacz WSZYSTKIE poprawne stwierdzenia dotyczące współpracy zmysłów i higieny.'
    multiple: true
    options:
      - { text: 'Zatkanie nosa utrudnia rozpoznanie jabłka i gruszki, ponieważ kubki smakowe języka rozpoznają tylko 5 smaków podstawowych.', correct: true }
      - { text: 'Komórki rzęsate w ślimaku człowieka nie odrastają po zniszczeniu przez hałas.', correct: true }
      - { text: 'Zasada 20–20–20 polega na regularnym spoglądaniu w dal, co daje odpoczynek mięśniom akomodacji oka.', correct: true }
      - { text: 'Niebieskie światło smartfona tuż przed snem zwiększa wydzielanie melatoniny przez szyszynkę.', feedback: 'Jest dokładnie odwrotnie – niebieskie światło hamuje wydzielanie melatoniny i utrudnia zasypianie!' }
```

## Przed sprawdzianem

```callout
kind: wskazowka
title: Lista kontrolna przed sprawdzianem z działu
text: |
  Sprawdź, czy potrafisz bez zaglądania do podręcznika:

  1. odróżnić OUN od układu obwodowego oraz układ somatyczny od autonomicznego,
  2. wymienić funkcje mózgu (4 płaty!), móżdżku, pnia mózgu i rdzenia kręgowego oraz sposoby ich ochrony,
  3. narysować i opisać 5 elementów łuku odruchowego oraz porównać odruchy bezwarunkowe i warunkowe,
  4. wymienić elementy oka po kolei, wyjaśnić akomodację, rolę czopków i pręcików oraz 3 wady wzroku,
  5. prześledzić drogę dźwięku przez ucho zewnętrzne, środkowe i wewnętrzne oraz wyjaśnić rolę błędnika i ochronę słuchu,
  6. opisać oba eksperymenty ze współpracy zmysłów (pytanie, hipoteza, próba kontrolna/badawcza, wniosek).

  Jeśli któryś punkt sprawia trudność – poświęć 5 minut na powrót do tej konkretnej lekcji!
```

## Podsumowanie

- **Układ nerwowy** dzieli się anatomicznie na **OUN** i **układ obwodowy**, a czynnościowo na **somatyczny** (zależny od woli) i **autonomiczny** (niezależny od woli).
- Cztery główne części OUN mają jasny podział ról: **mózg** (myśli, mowa, zmysły), **móżdżek** (równowaga i precyzja), **pień mózgu** (oddychanie i serce), **rdzeń kręgowy** (przewodzenie i szybkie odruchy).
- **Łuk odruchowy** (receptor → neuron czuciowy → ośrodek → neuron ruchowy → efektor) zapewnia błyskawiczne reakcje wrodzone (**bezwarunkowe**) i wyuczone (**warunkowe**).
- **Oko** skupia światło na siatkówce (obraz pomniejszony i odwrócony, czopki i pręciki → płat potyliczny), a **ucho** zamienia drgania powietrza na impulsy w ślimaku (→ płat skroniowy) i pilnuje równowagi w błędniku.
- Zmysły zawsze **pracują zespołowo** – co potwierdzają eksperymenty z równowagą (wzrok + błędnik + czucie głębokie) oraz smakiem i węchem.
