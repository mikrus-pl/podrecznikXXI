---
title: "Narządy rozrodcze i hormony płciowe"
requirements: ["III.11.1", "III.10.1"]
minutes: 45
status: szkic
goals:
  - 'rozpoznasz narządy żeńskiego i męskiego układu rozrodczego oraz podasz ich funkcje,'
  - 'wyjaśnisz, dlaczego jądra znajdują się w mosznie, czyli poza jamą brzuszną,'
  - 'opiszesz rolę hormonów płciowych: estrogenów, progesteronu i testosteronu w działaniu organizmu.'
keywords: [układ rozrodczy, gamety, jajnik, jajowód, macica, pochwa, jądro, moszna, najądrze, nasieniowód, prostata, prącie, estrogeny, progesteron, testosteron]
---

## Dwie komórki, z których zaczyna się człowiek

Prawie wszystkie układy narządów w ciele człowieka – pokarmowy, oddechowy, krwionośny czy nerwowy – działają u kobiet i mężczyzn według tego samego planu. Jeden układ stanowi wyjątek. To **układ rozrodczy**, który u obu płci ma odmienną budowę, a mimo to realizuje wspólny cel: umożliwia powstanie nowego organizmu oraz kieruje zmianami zachodzącymi w ciele podczas dojrzewania.

Skąd biorą się te różnice? Układ rozrodczy spełnia dwa główne zadania:
1. wytwarza wyspecjalizowane komórki rozrodcze, czyli **gamety** (u kobiet są to **komórki jajowe**, a u mężczyzn **plemniki**),
2. produkuje **hormony płciowe** – chemicznych posłańców rozprowadzanych przez krew, którzy wpływają na budowę i pracę całego organizmu.

Dodatkowo układ rozrodczy kobiety jest przystosowany do zapewnienia bezpiecznych warunków rozwoju nowego życia od chwili zapłodnienia aż do porodu.

## Żeński układ rozrodczy – budowa i funkcje

Większość narządów żeńskiego układu rozrodczego znajduje się bezpiecznie wewnątrz dolnej części jamy brzusznej (w miednicy). Na zewnątrz leży **srom** (m.in. wargi sromowe), który osłania wejście do pochwy i ujście cewki moczowej, chroniąc delikatne tkanki przed urazami i drobnoustrojami.

Przyjrzyjmy się wewnętrznym narządom krok po kroku – dokładnie tą drogą, którą wędruje komórka jajowa.

```scene
model: biologia/uklad-rozrodczy
title: Żeński układ rozrodczy – przekrój od przodu
caption: 'Schemat podręcznikowy – proporcje są umowne. W trybie „Odkrywaj” kliknij narząd, żeby przeczytać, do czego służy.'
height: 460
start: steps
params: { uklad: zenski, etap: 0, hormony: false }
steps:
  - title: Jajniki
    text: 'Po obu stronach macicy leżą dwa **jajniki** wielkości migdała. Zielone kółka to pęcherzyki – w nich dojrzewają **komórki jajowe**.'
    state: { etap: 0, hormony: false }
    focus: jajnik
  - title: Jajniki wydzielają hormony
    text: 'Jajniki są też gruczołami dokrewnymi: wydzielają prosto do krwi żeńskie hormony płciowe – **estrogeny** i **progesteron**.'
    state: { etap: 0, hormony: true }
  - title: Jajowody i strzępki
    text: '**Jajowody** to cienkie przewody. Ruchome **strzępki** na ich końcach wychwytują komórkę jajową, a rzęski wewnątrz przesuwają ją w stronę macicy.'
    state: { etap: 0, hormony: false }
    focus: jajowod
  - title: Macica
    text: '**Macica** ma grubą, mięśniową ścianę. Od środka wyściela ją ukrwiona **błona śluzowa** – w niej może zagnieździć się zarodek.'
    state: { etap: 0, hormony: false }
    focus: macica
  - title: Pochwa
    text: '**Pochwa** to elastyczny kanał łączący macicę ze środowiskiem zewnętrznym. Odpływa nią krew miesiączkowa, a podczas porodu jest kanałem rodnym.'
    state: { etap: 0, hormony: false }
    focus: pochwa
  - title: Gdzie dochodzi do zapłodnienia?
    text: 'Plemniki płyną przez macicę aż do jajowodu. To **w jajowodzie** komórka jajowa łączy się z plemnikiem – a nie w macicy. Lupa pokazuje tę chwilę w powiększeniu.'
    state: { etap: 2, hormony: false }
parts:
  - id: jajnik
    name: Jajniki
    text: 'Parzyste, wielkości migdała. Dojrzewają w nich **komórki jajowe** (w pęcherzykach) i powstają hormony **estrogeny** oraz **progesteron**.'
  - id: jajowod
    name: Jajowody
    text: 'Cienkie przewody między jajnikiem a macicą. Rzęski w ich wnętrzu przesuwają komórkę jajową. **Tu dochodzi do zapłodnienia.**'
  - id: strzepki
    name: Strzępki
    text: 'Ruchome wypustki na końcu jajowodu, tuż przy jajniku. Wychwytują komórkę jajową uwolnioną z jajnika.'
  - id: macica
    name: Macica
    text: 'Nieparzysty narząd wielkości niedużej gruszki o grubej, silnej i elastycznej ścianie mięśniowej. W czasie ciąży wielokrotnie się rozciąga, a jej skurcze pomagają podczas porodu.'
  - id: blona-sluzowa
    name: Błona śluzowa macicy
    text: 'Ukrwiona wyściółka wnętrza macicy. Co miesiąc grubieje, a gdy nie dojdzie do ciąży – złuszcza się podczas miesiączki.'
  - id: pochwa
    name: Pochwa
    text: 'Elastyczny, mięśniowo-błoniasty kanał łączący macicę ze środowiskiem zewnętrznym: odpływ krwi miesiączkowej, przyjęcie nasienia, kanał rodny podczas porodu.'
controls:
  - { id: hormony, label: Pokaż hormony, type: toggle, value: false }
```

```steps
title: Wewnętrzne narządy żeńskiego układu rozrodczego
steps:
  - icon: 🥚
    title: Jajniki (parzyste)
    text: 'Dwa niewielkie narządy kształtem i wielkością przypominające migdały. Tu dojrzewają **komórki jajowe** oraz powstają żeńskie hormony płciowe: **estrogeny** i **progesteron**.'
  - icon: 〰️
    title: Jajowody (parzyste)
    text: 'Cienkie przewody zakończone ruchomymi wypustkami (strzępkami) przy jajniku. Wnętrze jajowodów wyścielają mikroskopijne rzęski, które przesuwają komórkę jajową w stronę macicy. **To właśnie w jajowodzie dochodzi do zapłodnienia.**'
  - icon: 🍐
    title: Macica
    text: 'Nieparzysty narząd wielkości niedużej gruszki o bardzo grubej, silnej i elastycznej ścianie mięśniowej. Od wewnątrz wyściela ją ukrwiona błona śluzowa. W czasie ciąży macica wielokrotnie się rozciąga i chroni rozwijające się dziecko, a jej skurcze pomagają podczas porodu.'
  - icon: 🚪
    title: Pochwa
    text: 'Elastyczny, mięśniowo-błoniasty kanał łączący macicę ze środowiskiem zewnętrznym. Służy do odpływu krwi podczas miesiączki, przyjęcia nasienia oraz stanowi kanał rodny podczas porodu.'
done: Rozumiem budowę żeńskiego układu rozrodczego
```

```callout
kind: zapamietaj
title: Gdzie dochodzi do zapłodnienia?
text: 'Do połączenia komórki jajowej z plemnikiem dochodzi w **jajowodzie**, a nie w macicy. Dopiero kilka dni później rozwijający się zarodek dociera do macicy i zagnieżdża się w jej błonie śluzowej.'
```

Warto zauważyć, że u kobiet ujście cewki moczowej i wejście do pochwy to dwa osobne otwory. Układ moczowy i układ rozrodczy są całkowicie rozdzielone.

## Męski układ rozrodczy – budowa i zagadka temperatury

Najpierw obejrzyj schemat: gdzie leżą jądra, a gdzie pozostałe narządy?

```scene
model: biologia/uklad-rozrodczy
title: Męski układ rozrodczy – przekrój z boku
caption: 'Schemat podręcznikowy, przód ciała po lewej stronie. Przerywana linia oddziela wnętrze ciała od moszny. Proporcje są umowne.'
height: 460
start: steps
params: { uklad: meski, droga: 0, temperatura: zwykle, hormony: false }
steps:
  - title: Jądra – poza jamą brzuszną
    text: '**Jądra** leżą w skórnym worku – **mosznie**, poza jamą brzuszną. W jądrach powstają **plemniki** i męski hormon płciowy – **testosteron**.'
    state: { droga: 0, temperatura: zwykle, hormony: true }
  - title: O 2–3 °C chłodniej
    text: 'Wewnątrz ciała jest ok. 36,6 °C, a plemniki powstają prawidłowo w ok. **34–35 °C**. Dlatego jądra leżą na zewnątrz, w mosznie.'
    state: { droga: 0, temperatura: zwykle, hormony: false }
  - title: Naturalny termostat
    text: 'Gdy jest **zimno**, mięśnie w ścianie moszny kurczą się i przybliżają jądra do ciała. Gdy jest **ciepło** – rozluźniają się i jądra oddalają się od tułowia. Przełącz temperaturę pod rysunkiem.'
    state: { droga: 0, temperatura: zimno, hormony: false }
  - title: 'Droga plemników: najądrze'
    text: 'Z jądra plemniki przechodzą do **najądrza**. Tu dojrzewają – nabierają zdolności do ruchu – i są magazynowane.'
    state: { droga: 2, temperatura: zwykle, hormony: false }
  - title: Nasieniowód
    text: '**Nasieniowód** prowadzi plemniki w górę, do jamy miednicy: nad pęcherzem moczowym i za nim, aż do prostaty.'
    state: { droga: 3, temperatura: zwykle, hormony: false }
  - title: Pęcherzyki nasienne i prostata
    text: '**Pęcherzyki nasienne** i **prostata** (gruczoł krokowy) dodają **płyn nasienny**, który odżywia plemniki. Plemniki z płynem to **nasienie**.'
    state: { droga: 4, temperatura: zwykle, hormony: false }
  - title: Cewka moczowa w prąciu
    text: 'Na końcu nasienie płynie **cewką moczową** w **prąciu**. Cewka jest wspólna dla moczu i nasienia, ale mięsień przy pęcherzu moczowym pilnuje, żeby nigdy nie płynęły naraz.'
    state: { droga: 5, temperatura: zwykle, hormony: false }
parts:
  - id: jadro
    name: Jądra
    text: 'Parzyste, leżą w mosznie. Wytwarzają **plemniki** oraz **testosteron**.'
  - id: moszna
    name: Moszna
    text: 'Skórny worek poza jamą brzuszną. Mięśnie w jej ścianie przybliżają jądra do ciała w zimnie i oddalają je w cieple – jądra mają ok. 34–35 °C.'
  - id: najadrze
    name: Najądrza
    text: 'Przylegają do jąder. Plemniki dojrzewają tu (nabierają zdolności do ruchu) i są magazynowane.'
  - id: nasieniowod
    name: Nasieniowody
    text: 'Przewody biegnące od najądrzy w górę do jamy miednicy. Przewodzą dojrzałe plemniki w stronę cewki moczowej.'
  - id: pecherzyk-nasienny
    name: Pęcherzyki nasienne
    text: 'Gruczoły leżące za pęcherzem moczowym. Razem z prostatą wytwarzają **płyn nasienny**.'
  - id: prostata
    name: Gruczoł krokowy (prostata)
    text: 'Otacza początek cewki moczowej pod pęcherzem. Wytwarza część płynu nasiennego, który odżywia plemniki i chroni je przed kwaśnym środowiskiem.'
  - id: cewka-moczowa
    name: Cewka moczowa
    text: 'Biegnie od pęcherza moczowego przez prostatę i prącie. U mężczyzn to wspólny odcinek układu moczowego i rozrodczego – mocz i nasienie nigdy nie płyną nią jednocześnie.'
  - id: pracie
    name: Prącie
    text: 'Narząd zewnętrzny, przez który przebiega cewka moczowa. Umożliwia wyprowadzenie nasienia na zewnątrz ciała.'
  - id: pecherz-moczowy
    name: Pęcherz moczowy
    text: 'Należy do układu moczowego (szary kolor). Pokazany, bo nasieniowód biegnie nad nim i za nim, a cewka moczowa zaczyna się u jego ujścia.'
controls:
  - id: temperatura
    label: Temperatura otoczenia
    type: choice
    value: zwykle
    options: [{ value: zimno, label: zimno }, { value: zwykle, label: zwykle }, { value: cieplo, label: ciepło }]
  - { id: droga, label: Droga plemników, type: slider, min: 0, max: 5, step: 1, value: 0 }
  - { id: hormony, label: Pokaż hormon, type: toggle, value: false }
```

Zastanów się przez chwilę: dlaczego w ludzkim ciele tak ważne narządy jak serce, płuca czy jajniki są głęboko schowane w środku, a **jądra** znajdują się poza jamą brzuszną, w skórnym worku zwanym **moszną**?

To nie przypadek, lecz sprytne rozwiązanie biologiczne. Wewnątrz ciała temperatura wynosi około 36,6 °C. Tymczasem do prawidłowego powstawania i dojrzewania plemników potrzebna jest temperatura niższa o 2–3 °C, czyli około **34–35 °C**. Gdyby jądra znajdowały się wewnątrz brzucha, byłoby im po prostu za gorąco!

```callout
kind: ciekawostka
title: Naturalny termostat
text: 'Ściana moszny zawiera delikatne włókna mięśniowe, które działają bez udziału naszej woli. Gdy jest zimno, kurczą się i przybliżają jądra do ciepłego ciała. Gdy jest ciepło – rozluźniają się, dzięki czemu jądra oddalają się od tułowia i mogą się schłodzić.'
```

Zobaczmy teraz, jak współpracują poszczególne narządy męskiego układu rozrodczego:

| Narząd | Gdzie się znajduje | Główne zadania |
| --- | --- | --- |
| **Jądra** (parzyste) | Wewnątrz moszny | Wytwarzają **plemniki** oraz męski hormon płciowy – **testosteron** |
| **Najądrza** (parzyste) | Przylegają bezpośrednio do jąder | Miejsce dojrzewania plemników (nabierają tu zdolności do ruchu) oraz ich magazynowania |
| **Nasieniowody** (parzyste) | Biegną od najądrzy w górę do jamy miednicy i uchodzą do cewki moczowej | Przewodzą dojrzałe plemniki z najądrzy w stronę cewki moczowej |
| **Pęcherzyki nasienne i gruczoł krokowy (prostata)** | Wewnątrz miednicy, u ujścia nasieniowodów | Produkują **płyn nasienny**, który odżywia plemniki, ułatwia ich ruch i chroni je przed kwaśnym środowiskiem w drogach rodnych kobiety |
| **Prącie** | Narząd zewnętrzny | Przebiega przez nie **cewka moczowa**; umożliwia wyprowadzenie nasienia na zewnątrz ciała |

Połączenie plemników z płynem nasiennym tworzy **nasienie (spermę)**. W jednej porcji nasienia znajduje się od kilkudziesięciu do kilkuset milionów plemników, choć stanowią one zaledwie niewielką część jego objętości – resztę stanowi odżywczy płyn z gruczołów dodatkowych.

```callout
kind: uwaga
title: Jedna droga, ale nigdy naraz
text: 'U mężczyzn końcowy odcinek układu moczowego i rozrodczego jest wspólny – to **cewka moczowa** biegnąca wewnątrz prącia. Specjalny mięsień (zwieracz) przy pęcherzu moczowym pilnuje jednak, aby mocz i nasienie nigdy nie płynęły jednocześnie.'
```

## Hormony płciowe – chemiczni dyrygenci zmian

W rozdziale o homeostazie była mowa o tym, że **hormon** to chemiczny sygnał produkowany przez gruczoł i przenoszony z krwią do docelowych tkanek. Jajniki i jądra pełnią podwójną rolę: nie tylko wytwarzają komórki rozrodcze, lecz są także **gruczołami dokrewnymi** (wydzielającymi hormony prosto do krwi).

Hormony płciowe odpowiadają za pojawienie się i utrzymanie cech płciowych, regulują pracę układu rozrodczego, a także wpływają na kości, mięśnie, skórę, głos i nastrój.

| Hormon | Główne miejsce wytwarzania | Najważniejsze działania w organizmie |
| --- | --- | --- |
| **Estrogeny** | Jajniki | Odpowiadają za dojrzewanie komórek jajowych, rozwój żeńskich cech płciowych (np. rozwój piersi, zaokrąglenie bioder), odbudowę błony śluzowej macicy w cyklu miesiączkowym oraz utrzymanie mocnych kości |
| **Progesteron** | Jajniki (a w czasie ciąży także łożysko) | Przygotowuje błonę śluzową macicy do przyjęcia zarodka i odpowiada za prawidłowe utrzymanie ciąży |
| **Testosteron** | Jądra | Pobudza produkcję plemników, odpowiada za rozwój męskich cech płciowych (obniżenie głosu, rozbudowa masy mięśniowej, poszerzenie barków, zarost na twarzy i owłosienie ciała) |

```callout
kind: ciekawostka
title: Czy te hormony występują tylko u jednej płci?
text: 'Wcale nie! Zarówno w organizmie kobiety, jak i mężczyzny występują wszystkie trzy hormony płciowe (niewielkie ich ilości produkują m.in. nadnercza). Różnica polega na proporcjach: u kobiet wyraźnie dominują estrogeny i progesteron, a u mężczyzn – testosteron.'
```

Kiedy w okresie dojrzewania przysadka mózgowa wysyła sygnał do jajników lub jąder, stężenie tych hormonów gwałtownie rośnie. To właśnie ich działanie sprawia, że ciało dziecka stopniowo przekształca się w ciało dorosłego człowieka.

## Poćwicz i sprawdź zrozumienie

Ułóż w prawidłowej kolejności drogę, jaką pokonują plemniki od miejsca ich powstania aż do opuszczenia organizmu.

```order
task: Ułóż kolejno narządy na drodze plemnika w męskim układzie rozrodczym.
items:
  - 'Jądro (powstawanie plemników)'
  - 'Najądrze (dojrzewanie i magazynowanie plemników)'
  - 'Nasieniowód (transport w górę do jamy miednicy)'
  - 'Odcinek przy pęcherzykach nasiennych i prostacie (dodanie płynu nasiennego)'
  - 'Cewka moczowa w prąciu (wyprowadzenie nasienia na zewnątrz)'
```

Dopasuj każdy narząd rozrodczy do zadania, jakie wykonuje w organizmie.

```match
title: Narząd rozrodczy i jego funkcja
pairs:
  - { left: 'jajnik', right: 'wytwarza komórki jajowe, estrogeny i progesteron' }
  - { left: 'jajowód', right: 'transportuje komórkę jajową; miejsce zapłodnienia' }
  - { left: 'macica', right: 'mięśniowy narząd, w którym rozwija się płód' }
  - { left: 'jądro', right: 'wytwarza plemniki i testosteron' }
  - { left: 'najądrze', right: 'miejsce dojrzewania i magazynowania plemników' }
  - { left: 'gruczoł krokowy (prostata)', right: 'produkuje część płynu nasiennego odżywiającego plemniki' }
```

```flashcards
title: Fiszki – szybka powtórka o hormonach i gametach
cards:
  - { front: 'Estrogeny', back: 'Żeńskie hormony płciowe (z jajników): odpowiadają za dojrzewanie komórek jajowych, rozwój cech żeńskich i odbudowę błony śluzowej macicy.' }
  - { front: 'Progesteron', back: 'Żeński hormon płciowy (z jajników i łożyska): przygotowuje błonę śluzową macicy do przyjęcia zarodka i podtrzymuje ciążę.' }
  - { front: 'Testosteron', back: 'Męski hormon płciowy (z jąder): pobudza powstawanie plemników oraz rozwój cech męskich (niższy głos, masa mięśniowa, zarost).' }
  - { front: 'Dlaczego moszna leży poza jamą brzuszną?', back: 'Ponieważ do prawidłowej produkcji plemników potrzebna jest temperatura ok. 34–35 °C, czyli o 2–3 °C niższa niż wewnątrz ciała.' }
```

```reveal
title: Zagadka biologiczna – temperatura i codzienne nawyki
prompt: 'Lekarze zwracają uwagę, że częste, długie trzymanie gorącego laptopa bezpośrednio na kolanach albo noszenie bardzo ciasnej, nieprzewiewnej bielizny może obniżać płodność mężczyzn. Jak wyjaśnisz to zjawisko, opierając się na wiedzy o budowie męskiego układu rozrodczego?'
hint: 'Przypomnij sobie, w jakiej temperaturze powstają prawidłowe plemniki i dlaczego jądra znajdują się w mosznie.'
answer: 'Do prawidłowej produkcji plemników jądra potrzebują temperatury ok. 34–35 °C, czyli o 2–3 °C niższej niż temperatura wnętrza ciała. Z tego powodu są umieszczone poza jamą brzuszną, w mosznie. Gorący laptop na kolanach lub bardzo ciasna bielizna przyciskająca mosznę do ciała podnoszą temperaturę jąder, co zaburza powstawanie i ruchliwość plemników.'
```

## Sprawdź się

```quiz
title: Sprawdź wiedzę o narządach rozrodczych i hormonach
questions:
  - question: Który narząd jest miejscem wytwarzania komórek jajowych oraz estrogenów i progesteronu?
    options:
      - { text: 'jajnik', correct: true }
      - { text: 'jajowód', feedback: 'Jajowód transportuje komórkę jajową i jest miejscem zapłodnienia, ale nie produkuje gamet ani hormonów.' }
      - { text: 'macica', feedback: 'W macicy rozwija się zarodek i płód, jednak komórki jajowe powstają w jajnikach.' }
      - { text: 'pochwa', feedback: 'Pochwa to mięśniowo-błoniasty kanał łączący macicę ze środowiskiem zewnętrznym.' }
  - question: Dlaczego jądra znajdują się w mosznie, czyli poza jamą brzuszną?
    options:
      - { text: 'Ponieważ produkcja sprawnych plemników wymaga temperatury niższej o ok. 2–3 °C niż temperatura wewnątrz ciała.', correct: true }
      - { text: 'Ponieważ wewnątrz jamy brzusznej nie ma dla nich wystarczająco miejsca.', feedback: 'W jamie brzusznej bez problemu mieszczą się znacznie większe narządy – decydująca jest niższa temperatura.' }
      - { text: 'Ponieważ testosteron działa tylko w chłodniejszym otoczeniu.', feedback: 'Testosteron krąży we krwi po całym ciele w temperaturze ok. 36,6 °C – niższej temperatury wymaga powstawanie plemników.' }
  - question: Jaką funkcję pełnią pęcherzyki nasienne i gruczoł krokowy (prostata)?
    options:
      - { text: 'Wytwarzają płyn nasienny, który odżywia plemniki i ułatwia ich poruszanie się.', correct: true }
      - { text: 'Produkują plemniki.', feedback: 'Plemniki powstają wyłącznie w jądrach, a dojrzewają w najądrzach.' }
      - { text: 'Wytwarzają estrogeny i progesteron.', feedback: 'Te gruczoły należą do męskiego układu rozrodczego i produkują płyn nasienny, a nie żeńskie hormony płciowe.' }
  - question: Który hormon odpowiada przede wszystkim za przygotowanie błony śluzowej macicy do przyjęcia zarodka i utrzymanie ciąży?
    options:
      - { text: 'progesteron', correct: true }
      - { text: 'testosteron', feedback: 'Testosteron to główny męski hormon płciowy wytwarzany w jądrach.' }
      - { text: 'insulina', feedback: 'Insulina to hormon trzustki regulujący stężenie glukozy we krwi.' }
  - question: Zaznacz wszystkie narządy należące do męskiego układu rozrodczego.
    multiple: true
    options:
      - { text: 'jądra', correct: true }
      - { text: 'najądrza', correct: true }
      - { text: 'nasieniowody', correct: true }
      - { text: 'jajowody', feedback: 'Jajowody należą do żeńskiego układu rozrodczego.' }
      - { text: 'gruczoł krokowy (prostata)', correct: true }
```

## Podsumowanie

- **Układ rozrodczy** wytwarza komórki rozrodcze (**gamety**: komórki jajowe lub plemniki) oraz **hormony płciowe**.
- W **żeńskim układzie rozrodczym** jajniki produkują komórki jajowe i hormony, w jajowodach dochodzi do zapłodnienia, mięśniowa macica zapewnia warunki rozwoju dziecka, a pochwa łączy macicę ze środowiskiem zewnętrznym.
- W **męskim układzie rozrodczym** jądra w mosznie (w niższej temperaturze ok. 35 °C) wytwarzają plemniki i testosteron, najądrza służą do dojrzewania plemników, nasieniowody je transportują, a prostata i pęcherzyki nasienne produkują odżywczy płyn nasienny.
- **Estrogeny** i **progesteron** kierują rozwojem cech żeńskich, cyklem miesiączkowym i ciążą, natomiast **testosteron** odpowiada za produkcję plemników i kształtowanie cech męskich.
- Układ rozrodczy współpracuje ściśle z układem dokrewnym i nerwowym, przygotowując organizm do zmian w okresie dojrzewania.
