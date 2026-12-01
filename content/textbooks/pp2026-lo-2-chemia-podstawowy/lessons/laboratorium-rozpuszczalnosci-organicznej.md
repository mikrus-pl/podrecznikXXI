---
title: "Podobne rozpuszcza podobne: laboratorium rozpuszczalności w wodzie i benzynie ekstrakcyjnej"
requirements: ["III.4", "XII.4"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz głęboką przyczynę reguły „podobne rozpuszcza podobne” na poziomie oddziaływań między cząsteczkami rozpuszczalnika i substancji rozpuszczanej,'
  - 'sformułujesz uzasadnione hipotezy dotyczące rozpuszczalności glukozy, sacharozy, kwasu cytrynowego, heksanu, ksylenu i mentolu w wodzie oraz benzynie ekstrakcyjnej,'
  - 'bezpiecznie przeprowadzisz pod kierunkiem nauczyciela serię prób rozpuszczalności, przestrzegając zasad BHP dla lotnych i łatwopalnych rozpuszczalników organicznych,'
  - 'zinterpretujesz obserwacje laboratoryjne – w tym pozorny paradoks mentolu – łącząc budowę cząsteczki z charakterem rozpuszczalnika.'
keywords: [podobne rozpuszcza podobne, rozpuszczalnik polarny, rozpuszczalnik niepolarny, benzyna ekstrakcyjna, hipoteza badawcza, wiązania wodorowe, mentol, BHP w laboratorium]
---

## Mit „nienawiści” wody do oleju: co tu się TAK NAPRAWDĘ dzieje?

Każdy, kto choć raz w życiu próbował zmyć tłusty sos z patelni samą zimną wodą albo usunąć plamę z żywicy na dłoniach, zna potoczne wyjaśnienie: „woda i tłuszcz się odpychają, bo woda nienawidzi oleju”. Problem w tym, że z punktu widzenia fizyki i chemii to wyjaśnienie jest **fałszywe**!

Gdyby położyć jedną samotną cząsteczkę wody obok jednej cząsteczki heksanu w próżni, wcale by od siebie nie uciekły – wręcz przeciwnie, działałoby między nimi słabe przyciąganie elektrostatyczne. Skoro więc woda wcale nie odpycha cząsteczek niepolarnych, dlaczego olej i heksan zawsze oddzielają się od wody w osobną warstwę?

Sekret nie tkwi w „nienawiści” wody do heksanu, lecz w **ogromnej „miłości” cząsteczek wody do samych siebie**!

```scene
model: chemia/krysztal-jonowy-vs-molekularny
title: 'Przypomnij sobie w obrazie: cząsteczki wody trzymają się nawzajem'
caption: 'Jedna warstwa cząsteczek wody w dużym powiększeniu – najpierw w lodzie, gdzie sieć oddziaływań widać najlepiej. Rysunek jest uproszczony: prawdziwa sieć jest przestrzenna.'
height: 440
params: { panel: molekularny, temperatura: -10 }
controls:
  - { id: temperatura, label: Temperatura, type: slider, min: -20, max: 120, step: 5, value: -10, unit: '°C' }
steps:
  - title: Sieć w lodzie
    text: 'Każda cząsteczka wody jest połączona z sąsiadkami kropkowanymi liniami: wodór jednej cząsteczki przyciąga tlen drugiej. To wiązania wodorowe.'
    state: { temperatura: -10 }
    focus: oddzialywania
  - title: Cząsteczki zostają całe
    text: 'Grube kreski to wiązania kowalencyjne wewnątrz cząsteczki. Są dużo mocniejsze i nie biorą udziału w rozpuszczaniu.'
    state: { temperatura: -10 }
    focus: czasteczka-wody
  - title: Ciekła woda
    text: 'W $20^\circ\text{C}$ cząsteczki się przemieszczają, ale wciąż mocno przyciągają się nawzajem – stale zrywają i odtwarzają wiązania wodorowe z kolejnymi sąsiadkami.'
    state: { temperatura: 20 }
  - title: Intruz bez „rąk”
    text: 'Wyobraź sobie między nimi cząsteczkę heksanu: nie ma ani tlenu, ani wodoru $\delta^+$. Żeby ją wpuścić, woda musiałaby zerwać część swoich wiązań i nic by w zamian nie dostała.'
    state: { temperatura: 20 }
parts:
  - id: czasteczka-wody
    name: Cząsteczka wody
    text: 'Czerwony atom tlenu ($\delta^-$) i dwa atomy wodoru ($\delta^+$) połączone mocnymi wiązaniami kowalencyjnymi.'
  - id: oddzialywania
    name: Wiązania wodorowe między cząsteczkami
    text: 'Kropkowane linie od wodoru jednej cząsteczki do tlenu sąsiedniej. Pojedyncze są słabe, ale jest ich bardzo dużo – razem spajają wodę.'
  - id: termometr
    name: Temperatura
    text: 'Lód topi się w $0^\circ\text{C}$, woda wrze w $100^\circ\text{C}$ – w obu przemianach cząsteczki zostają całe.'
```

Cząsteczki wody ($\text{H}_2\text{O}$) są silnymi dipolami i tworzą między sobą gęstą, trójwymiarową sieć bardzo mocnych przyciągań zwanych **wiązaniami wodorowymi** (dodatni biegun $\delta^+$ wodoru jednej cząsteczki przyciąga ujemny biegun $\delta^-$ tlenu sąsiadki). Wyobraź sobie zatłoczoną salę balową, w której tancerze mocno trzymają się za ręce. Co się stanie, gdy na środek spróbuje wejść ktoś, kto nie ma rąk, za które można go złapać (niepolarna cząsteczka heksanu)?

1. Żeby wpuścić heksan między cząsteczki wody, trzeba **rozerwać** silne wiązania wodorowe między cząsteczkami $\text{H}_2\text{O}$.
2. Heksan nie ma żadnych grup $-\text{OH}$ ani $-\text{COOH}$, więc **nie oddaje w zamian żadnych silnych wiązań**.
3. Cząsteczki wody musiałyby ustawić się wokół intruza w sztywną, uporządkowaną „klatkę”, tracąc swobodę ruchu.
4. Dlatego znacznie korzystniej energetycznie jest, gdy cząsteczki wody **chwytają się z powrotem za ręce ze sobą i wypychają niepolarne cząsteczki heksanu na zewnątrz** – poza swoją sieć!

A co się dzieje w drugą stronę – dlaczego cukier (glukoza lub sacharoza) świetnie rozpuszcza się w wodzie, ale leży nietknięty na dnie probówki z benzyną ekstrakcyjną?

```scene
model: chemia/roztwor-i-rozpuszczalnosc
title: 'Kryształ cukru w wodzie: model drobinowy'
caption: 'Kremowe kwadraty to cząsteczki cukru, niebieskie kółka – cząsteczki wody. Model jest umowny: prawdziwych cząsteczek jest niewyobrażalnie więcej i mają inne kształty.'
height: 440
params: { widok: drobiny, substancja: cukier }
controls:
  - { id: mieszanie, label: Rozpuszczanie i mieszanie, type: slider, min: 0, max: 100, step: 5, value: 0, unit: '%' }
steps:
  - title: Kryształ na dnie
    text: 'W krysztale cząsteczki cukru leżą ciasno, sczepione ze sobą wiązaniami wodorowymi swoich grup $-\text{OH}$.'
    state: { substancja: cukier, mieszanie: 0, dolej: 0 }
  - title: Woda wchodzi w grę
    text: 'Cząsteczki wody też mają grupy $\text{O}-\text{H}$, więc potrafią utworzyć z cukrem równie silne wiązania. Odrywają cząsteczki z wierzchu kryształu jedną po drugiej.'
    state: { substancja: cukier, mieszanie: 45, dolej: 0 }
  - title: Roztwór
    text: 'Kryształ zniknął, ale cukier nie: te same cząsteczki są rozłożone równomiernie między cząsteczkami wody. Policz kwadraty – ich liczba się nie zmieniła.'
    state: { substancja: cukier, mieszanie: 100, dolej: 0 }
  - title: A w benzynie?
    text: 'Zamień w myślach wodę na niepolarne alkany. Nie mają czym „chwycić” cząsteczek cukru, więc obraz z pierwszego kroku by się nie zmienił: kryształ zostałby na dnie.'
    state: { substancja: cukier, mieszanie: 0, dolej: 0 }
parts:
  - id: zlewka
    name: Naczynie z cieczą
    text: 'Niebieskie tło to woda widziana gołym okiem.'
  - id: woda
    name: Cząsteczki wody
    text: 'Rozpuszczalnik polarny – każda cząsteczka może tworzyć wiązania wodorowe.'
  - id: substancja
    name: Cząsteczki cukru
    text: 'Mają wiele grup $-\text{OH}$ (glukoza 5, sacharoza 8), więc łatwo „wymieniają” wiązania cukier–cukier na wiązania cukier–woda.'
  - id: licznik
    name: Liczniki drobin
    text: 'Liczba cząsteczek cukru jest taka sama przed rozpuszczeniem i po nim.'
```

- **W wodzie:** cząsteczka glukozy ma aż pięć polarnych „rąk” ($-\text{OH}$). Gdy wchodzi między cząsteczki wody, wprawdzie rozrywa wiązania woda–woda, ale **natychmiast tworzy w ich miejsce równie silne wiązania wodorowe glukoza–woda**. Bilans się opłaca, więc kryształ rozpada się na pojedyncze cząsteczki i znika w roztworze!
- **W benzynie ekstrakcyjnej (mieszaninie lekkich ciekłych alkanów):** cząsteczki rozpuszczalnika są niepolarne i trzymają się siebie tylko bardzo słabymi siłami. Kiedy wrzucisz do nich kryształ glukozy lub kwasu cytrynowego, słabe cząsteczki alkanów **nie mają dość siły**, aby oderwać od siebie cząsteczki glukozy, które w krysztale są mocno posklejane wiązaniami wodorowymi! Natomiast niepolarny heksan czy ksylen nie ma żadnych wiązań wodorowych, więc jego cząsteczki bez trudu wsuwają się między podobne do siebie cząsteczki benzyny.

```text
  WODA (rozpuszczalnik polarny)          BENZYNA EKSTRAKCYJNA (niepolarne alkany)

  H2O --- H2O --- [GLUKOZA] --- H2O      alkan ... alkan ... [HEKSAN] ... alkan
   |       |       (5x -OH)      |         slabe sily miedzy czasteczkami:
  H2O --- H2O --- [wiazania] --- H2O       niepolarne latwo mieszaja sie ze soba!
  NOWE silne wiazania wodorowe ->
  ROZPUSZCZA SIE!

  H2O --- H2O                            alkan ... alkan   |  [GLUKOZA]--[GLUKOZA]
   |       |     [HEKSAN wypchniety                        |   (silnie sklejony
  H2O --- H2O     na zewnatrz sieci!]    alkan ... alkan   |    krysztal z -OH!)
  Dwie warstwy -> NIE MIESZA SIE!        Alkany nie rozerwa krysztalu -> OSAD!
```

```callout
kind: definicja
title: Reguła „podobne rozpuszcza podobne”
text: 'Substancje o budowie **polarnej** (zawierające liczne grupy polarne, np. $-\text{OH}$ lub $-\text{COOH}$, albo związki jonowe) dobrze rozpuszczają się w **rozpuszczalnikach polarnych** (np. wodzie), ponieważ mogą tworzyć z nimi silne oddziaływania elektrostatyczne i wiązania wodorowe. Substancje **niepolarne** (np. węglowodory) dobrze rozpuszczają się w **rozpuszczalnikach niepolarnych** (np. benzynie ekstrakcyjnej), gdzie słabe oddziaływania rozpuszczalnik–rozpuszczalnik łatwo ustępują miejsca podobnym oddziaływaniom z cząsteczką rozpuszczaną.'
```

## Planowanie doświadczenia: sześć substancji i Twoje hipotezy

W dzisiejszym laboratorium sprawdzisz działanie reguły „podobne rozpuszcza podobne” na sześciu powszechnie znanych związkach organicznych. Zanim otworzysz pierwszą butelkę z odczynnikiem, przeanalizuj budowę każdego z nich i **zapisz w zeszycie własne hipotezy** (w wodzie oraz w benzynie ekstrakcyjnej):

1. **Glukoza** ($\text{C}_6\text{H}_{12}\text{O}_6$) – biały proszek krystaliczny, cukier prosty: ma $6$ atomów $\text{C}$ i aż **$5$ grup $-\text{OH}$** (oraz atom tlenu w pierścieniu).
2. **Sacharoza** ($\text{C}_{12}\text{H}_{22}\text{O}_{11}$) – zwykły cukier spożywczy (dwucukier): na $12$ atomów $\text{C}$ przypada aż **$8$ grup $-\text{OH}$**!
3. **Kwas cytrynowy** ($\text{C}_6\text{H}_8\text{O}_7$, czyli $\text{HOOC}-\text{CH}_2-\text{C(OH)(COOH)}-\text{CH}_2-\text{COOH}$) – białe kryształki znane z kuchni: na $6$ atomów $\text{C}$ ma **$3$ grupy $-\text{COOH}$** oraz **$1$ grupę $-\text{OH}$** (czyli $4$ silne grupy polarne!).
4. **Heksan** ($\text{C}_6\text{H}_{14}$) – bezbarwna, lotna ciecz: prosty alkan zbudowany wyłącznie z niepolarnych wiązań $\text{C}-\text{C}$ i $\text{C}-\text{H}$.
5. **Ksylen** (dimetylobenzen, $\text{C}_6\text{H}_4(\text{CH}_3)_2$) – bezbarwna ciecz o charakterystycznym zapachu rozpuszczalnika do farb: pierścień benzenowy i dwie grupy metylowe ($-\text{CH}_3$), zero atomów tlenu.
6. **Mentol** ($\text{C}_{10}\text{H}_{20}\text{O}$) – bezbarwne igiełkowate kryształki o silnym, odświeżającym zapachu mięty: pierścień cykloheksanowy z rozgałęzionymi podstawnikami węglowodorowymi (**$10$ atomów $\text{C}$**) i **tylko $1$ grupą $-\text{OH}$**!

```callout
kind: wskazowka
title: Pułapka dla krytycznego myślenia – uważaj na mentol!
text: 'Zanim postawisz hipotezę dla **mentolu**, nie patrz wyłącznie na to, że „ma grupę $-\text{OH}$”. Przypomnij sobie zasadę przeciągania liny z poprzedniej lekcji: w mentolu na **jedną** małą grupę hydroksylową przypada aż **$10$ atomów węgla** w masywnym pierścieniu i dwóch łańcuchach bocznych! Jak myślisz – czy jedna grupa $-\text{OH}$ udźwignie tak wielki niepolarny bagaż w wodzie?'
```

## Bezpieczeństwo (BHP) i wyposażenie stanowiska

W tym laboratorium po raz pierwszy na chemii organicznej pracujesz z lotnymi rozpuszczalnikami niepolarnymi. Wymagają one bezwzględnej dyscypliny.

```callout
kind: uwaga
title: Obowiązkowe zasady BHP przy pracy z benzyną ekstrakcyjną, heksanem i ksylenem
text: 'Pracuj w **okularach ochronnych**, fartuchu i **rękawiczkach nitrylowych**. **Benzyna ekstrakcyjna, heksan i ksylen są wysoce łatwopalne i bardzo lotne** – ich pary są cięższe od powietrza, mogą przemieszczać się po stole i zapalić nawet od odległej iskry lub gorącej płyty grzejnej! Dlatego: **(1)** w całej pracowni obowiązuje **bezwzględny zakaz używania otwartego ognia** (palników, zapałek, zapalniczek); **(2)** doświadczenie prowadź **pod wyciągiem (dygestorium)** lub przy włączonej wentylacji w małej skali (tylko ok. $2\text{ cm}^3$ rozpuszczalnika na probówkę); **(3)** natychmiast zakręcaj butelki po pobraniu cieczy, aby nie wdychać drażniących par (zwłaszcza ksylenu i heksanu); **(4)** **NIGDY nie wylewaj benzyny ekstrakcyjnej, heksanu, ksylenu ani ich mieszanin do zlewu** – po zakończeniu ćwiczenia zlej je do wyraźnie opisanej butli na **odpady organiczne niehalogenowane**.'
```

### Szkło, sprzęt i odczynniki (na zespół 2–3-osobowy)

- **Sprzęt:** statyw z $12$ czystymi, **całkowicie suchymi** probówkami (ważne: w probówkach z benzyną nawet kropla wody ze zmywania zafałszuje obserwację!), marker do szkła, $6$ małych łyżeczek/szpatułek (osobna do każdej substancji stałej), czyste pipety Pasteura do cieczy, zlewka lub butla na odpady organiczne pod wyciągiem.
- **Rozpuszczalniki:** woda destylowana ($\text{H}_2\text{O}$), benzyna ekstrakcyjna (mieszanina lekkich alkanów $\text{C}_5-\text{C}_7$).
- **Badane substancje (6):** glukoza, sacharoza, kwas cytrynowy (ciała stałe); heksan, ksylen (ciecze); mentol (ciało stałe).

## Przebieg doświadczenia krok po kroku

```steps
title: Instrukcja wykonania laboratorium rozpuszczalności
steps:
  - icon: '🏷️'
    title: 'Przygotowanie dwóch serii probówek'
    text: 'Ustaw w statywie $12$ czystych, suchych probówek w dwóch rzędach po $6$. Pierwszy rząd opisz jako **1W – 6W** (seria z wodą), a drugi jako **1B – 6B** (seria z benzyną ekstrakcyjną). Każdemu numerowi przypisz kolejno: $1$ – glukoza, $2$ – sacharoza, $3$ – kwas cytrynowy, $4$ – heksan, $5$ – ksylen, $6$ – mentol.'
  - icon: '💧'
    title: 'Odmierzenie rozpuszczalników'
    text: 'Do probówek **1W – 6W** wlej po ok. $2\text{ cm}^3$ wody destylowanej. Następnie pod wyciągiem (z dala od źródeł ciepła!) do probówek **1B – 6B** wlej po ok. $2\text{ cm}^3$ benzyny ekstrakcyjnej i natychmiast zakręć butelkę.'
  - icon: '🥄'
    title: 'Dodanie substancji stałych (probówki 1, 2, 3 i 6)'
    text: 'Dodaj po bardzo małej porcji (tyle, ile zmieści się na samym czubku szpatułki – ok. $0{,}1\text{ g}$) glukozy do **1W** i **1B**, sacharozy do **2W** i **2B**, kwasu cytrynowego do **3W** i **3B** oraz po $2$–$3$ drobne kryształki mentolu do **6W** i **6B**. Zbyt duża ilość proszku utrudni ocenę, czy substancja się rozpuszcza!'
  - icon: '🧪'
    title: 'Dodanie substancji ciekłych (probówki 4 i 5)'
    text: 'Pod wyciągiem dodaj czystymi pipetami po ok. $1\text{ cm}^3$ heksanu do **4W** i **4B** oraz po ok. $1\text{ cm}^3$ ksylenu do **5W** i **5B**. Zwróć uwagę na to, czy powstaje granica faz (dwie warstwy) i która warstwa znajduje się wyżej.'
  - icon: '🔄'
    title: 'Wstrząsanie i rejestracja obserwacji'
    text: 'Delikatnie wymieszaj zawartość każdej probówki (stukając palcem w jej dół lub używając czystej bagietki – nie zatykaj wylotu probówki palcem!). Odczekaj ok. $1$–$2$ minuty i zapisz w tabeli **dokładne obserwacje** (klarowny roztwór / nierozpuszczone kryształki / dwie wyraźne warstwy).'
  - icon: '♻️'
    title: 'Bezpieczne sprzątanie i utylizacja'
    text: 'Zawartość wszystkich probówek z benzyną ekstrakcyjną (**1B – 6B**) oraz wodnych probówek z heksanem, ksylenem i mentolem (**4W, 5W, 6W**) zlej pod wyciągiem do butli na **odpady organiczne**. Jedynie klarowne roztwory wodne cukrów i kwasu cytrynowego (**1W, 2W, 3W**) można po potwierdzeniu nauczyciela zlać do zlewu z dużą ilością wody.'
done: 'Porównaj teraz zapisane obserwacje ze swoimi hipotezami sprzed doświadczenia – szczególnie sprawdź probówki 6W i 6B z mentolem!'
```

## Karta obserwacji i analiza wyników

Porównaj swoje obserwacje z wynikami wzorcowymi dla wszystkich dwunastu probówek:

| Nr | Substancja (kluczowe fragmenty) | Obserwacje w wodzie (seria W) | Obserwacje w benzynie ekstrakcyjnej (seria B) | Wniosek o charakterze cząsteczki |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Glukoza** ($\text{C}_6\text{H}_{12}\text{O}_6$; $5 \times -\text{OH}$) | Kryształki znikają – powstaje klarowny, bezbarwny roztwór | Białe kryształki pozostają nierozpuszczone na dnie | Silnie **polarna** (hydrofilowa) |
| **2** | **Sacharoza** ($\text{C}_{12}\text{H}_{22}\text{O}_{11}$; $8 \times -\text{OH}$) | Kryształki szybko znikają – klarowny, bezbarwny roztwór | Białe kryształki opadają na dno i nie rozpuszczają się | Bardzo silnie **polarna** (hydrofilowa) |
| **3** | **Kwas cytrynowy** ($\text{C}_6\text{H}_8\text{O}_7$; $3 \times -\text{COOH}$, $1 \times -\text{OH}$) | Kryształki znikają – powstaje klarowny, bezbarwny roztwór | Białe kryształki pozostają nierozpuszczone na dnie | Silnie **polarna** (hydrofilowa) |
| **4** | **Heksan** ($\text{C}_6\text{H}_{14}$; tylko $\text{C}-\text{C}$ i $\text{C}-\text{H}$) | Nie miesza się – tworzą się **dwie warstwy** (heksan u góry) | Miesza się natychmiast – jedna klarowna, jednorodna ciecz | Całkowicie **niepolarny** (hydrofobowy) |
| **5** | **Ksylen** ($\text{C}_6\text{H}_4(\text{CH}_3)_2$; pierścień benzenowy + $2 \times -\text{CH}_3$) | Nie miesza się – tworzą się **dwie warstwy** (ksylen u góry) | Miesza się całkowicie – jedna klarowna, jednorodna ciecz | **Niepolarny** (hydrofobowy) |
| **6** | **Mentol** ($\text{C}_{10}\text{H}_{20}\text{O}$; $10$ atomów $\text{C}$, tylko $1 \times -\text{OH}$) | Kryształki praktycznie **nie rozpuszczają się** (unoszą się przy powierzchni) | Kryształki szybko znikają – powstaje klarowny roztwór | Dominuje fragment **niepolarny**! |

### Dwa ważne szczegóły, które warto zauważyć w wynikach

1. **Dlaczego w probówkach 4W i 5W warstwa węglowodoru pływa na wierzchu wody?**
   Gdy dwie ciecze się nie mieszają, o tym, która znajdzie się na górze, decyduje **gęstość** ($d$). Gęstość wody wynosi $1{,}00\text{ g/cm}^3$, podczas gdy heksan ma gęstość ok. $0{,}66\text{ g/cm}^3$, a ksylen ok. $0{,}87\text{ g/cm}^3$. Oba węglowodory są lżejsze od wody – dokładnie z tego samego powodu plamy ropy naftowej i benzyny unoszą się na powierzchni morza.
2. **Rozwiązanie zagadki mentolu – lekcja krytycznego myślenia:**
   Mentol jest formalnie **alkoholem** – ma przecież grupę $-\text{OH}$. Gdyby stosować regułę bezmyślnie („ma $-\text{OH}$, więc rozpuszcza się w wodzie”), hipoteza okazałaby się błędna! W rzeczywistości rozpuszczalność mentolu w wodzie w $20^\circ\text{C}$ wynosi zaledwie ok. $0{,}04\text{ g}$ na $100\text{ g}$ wody (wystarczy na ledwo wyczuwalny miętowy zapach, ale kryształki zostają nietknięte). Tymczasem w benzynie ekstrakcyjnej (i w etanolu!) mentol rozpuszcza się błyskawicznie, bo jego ogromny, dziesięciowęglowy szkielet hydrofobowy bez trudu wpasowuje się między niepolarne łańcuchy alkanów.

### Jak zapisać wzorcowy raport z laboratorium?

Dobra dokumentacja laboratoryjna zawsze rozdziela cztery warstwy rozumowania naukowego:

1. **Pytanie badawcze i hipoteza z uzasadnieniem:** nie pisz samego „glukoza się rozpuści”, lecz dopisz *dlaczego* („ponieważ ma $5$ polarnych grup $-\text{OH}$ zdolnych do tworzenia wiązań wodorowych z wodą”).
2. **Suche obserwacje makroskopowe:** zapisuj wyłącznie to, co widzisz w probówce (np. „kryształki zniknęły, ciecz jest bezbarwna i klarowna” albo „utworzyły się dwie bezbarwne warstwy, ciecz badana pływa u góry”) – bez wpisywania tu słów „polarny” ani „wiązania wodorowe”.
3. **Wnioski na poziomie cząsteczek:** dopiero tutaj łączysz obserwację z budową substancji i regułą „podobne rozpuszcza podobne”.
4. **Weryfikacja hipotezy i analiza błędów:** zaznacz uczciwie, czy Twoja pierwotna hipoteza dla wszystkich $6$ substancji (zwłaszcza mentolu!) się potwierdziła, czy wymagała korekty pod wpływem doświadczenia – w nauce poprawienie hipotezy na podstawie eksperymentu to sukces, a nie porażka!

## Myśl jak badacz – zadania laboratoryjne

```reveal
title: 'Zadanie 1: Dlaczego krople miętowe robi się na etanolu, a nie na samej wodzie?'
prompt: 'W aptece można kupić krople miętowe zawierające mentol rozpuszczony w stężonym etanolu ($\text{C}_2\text{H}_5\text{OH}$). Wyjaśnij na podstawie budowy cząsteczki etanolu, dlaczego etanol potrafi świetnie rozpuścić mentol, skoro woda sobie z nim nie radzi.'
hint: 'Przypomnij sobie dwie twarze cząsteczki etanolu: czym różni się $\text{CH}_3\text{CH}_2\text{OH}$ od $\text{H}_2\text{O}$?'
answer: 'Cząsteczka wody ($\text{H}_2\text{O}$) jest całkowicie polarna – jej gęsta sieć wiązań wodorowych wypycha $10$-węglowy szkielet mentolu. Tymczasem **etanol** ($\text{CH}_3\text{CH}_2\text{OH}$) jest rozpuszczalnikiem o pośrednim charakterze: ma **polarną grupę $-\text{OH}$** (która oddziałuje z grupą $-\text{OH}$ mentolu), a jednocześnie **niepolarny fragment etylowy** ($-\text{CH}_2\text{CH}_3$), który dobrze otacza niepolarny pierścień i łańcuchy mentolu. Dzięki temu etanol jest świetnym „pomostem” między światem polarnym a niepolarnym.'
```

```reveal
title: 'Zadanie 2: Zaprojektuj rozdział mieszaniny białych kryształków'
prompt: 'Na stole laboratoryjnym pomieszały się przypadkiem dwa białe proszki: **sacharoza** i **mentol**. Zaproponuj prosty, bezpieczny schemat doświadczenia (krok po kroku), który pozwoli rozdzielić tę mieszaninę na dwa czyste składniki, wykorzystując wiedzę z dzisiejszego laboratorium.'
hint: 'Dodaj taki rozpuszczalnik, który rozpuści TYLKO jeden składnik, a drugi pozostawi w postaci stałej – potem przypomnij sobie dwie podstawowe metody rozdziału mieszanin: sączenie i krystalizację/odparowanie.'
answer: '1. Do zlewki z mieszaniną sacharozy i mentolu dodaj **wodę destylowaną** i dokładnie zamieszaj – sacharoza rozpuści się całkowicie, a nierozpuszczalny mentol pozostanie w postaci stałych kryształków. 2. Przeprowadź **sączenie** przez lejek z bibułą filtracyjną: na sączku zostanie czysty **mentol** (należy go wysuszyć na powietrzu w temperaturze pokojowej, ponieważ łatwo sublimuje/topi się już w $42^\circ\text{C}$). 3. Przesącz (wodny roztwór sacharozy) odparuj delikatnie, aby odzyskać czystą **sacharozę**. *(Wersja alternatywna pod wyciągiem: użycie benzyny ekstrakcyjnej – rozpuści się mentol, na sączku zostanie sacharoza, a z przesączu odparuje się benzynę pod wyciągiem z dala od ognia – jednak metoda z wodą jest bezpieczniejsza!)*'
```

```match
title: 'Połącz substancję z wynikiem w wodzie i benzynie ekstrakcyjnej'
pairs:
  - { left: 'kwas cytrynowy (3 × –COOH, 1 × –OH)', right: 'klarowny roztwór w wodzie; osad na dnie w benzynie ekstrakcyjnej' }
  - { left: 'sacharoza (8 × –OH na 12 atomów C)', right: 'znakomicie rozpuszczalna w wodzie; nierozpuszczalna w benzynie' }
  - { left: 'heksan (łańcuch 6 atomów C, bez tlenu)', right: 'tworzy górną warstwę na wodzie; miesza się całkowicie z benzyną' }
  - { left: 'ksylen (pierścień benzenowy + 2 × –CH₃)', right: 'pływa jako osobna warstwa na wodzie; miesza się z benzyną' }
  - { left: 'mentol (10 atomów C, tylko 1 × –OH)', right: 'praktycznie nierozpuszczalny w wodzie; klarowny roztwór w benzynie' }
```

## Sprawdź się

```quiz
title: Laboratorium rozpuszczalności – test badacza
questions:
  - question: 'Dlaczego niepolarny heksan nie miesza się z wodą, lecz tworzy nad nią osobną warstwę?'
    options:
      - text: 'Cząsteczki wody są ze sobą bardzo silnie powiązane wiązaniami wodorowymi i wypychają niepolarne cząsteczki heksanu poza swoją sieć, aby tych wiązań nie tracić.'
        correct: true
      - text: 'Cząsteczki wody i heksanu mają jednoimienne ładunki elektryczne, więc silnie się odpychają.'
        feedback: 'Obie cząsteczki są elektrycznie obojętne, a pomiędzy wodą i heksanem działa nawet słabe przyciąganie – kluczowa jest ogromna przewaga siły wiązań woda–woda!'
      - text: 'Heksan ma większą gęstość niż woda, dlatego nie może się w niej rozpuścić.'
        feedback: 'Po pierwsze gęstość nie decyduje o rozpuszczalności, a po drugie heksan ma MNIEJSZĄ gęstość niż woda ($0{,}66\text{ g/cm}^3 < 1{,}00\text{ g/cm}^3$), dlatego pływa po wierzchu.'
    explanation: 'Zjawisko rozdziału faz wynika z energetycznego i entropowego bilansu sieci wiązań wodorowych wody – woda „woli” wiązać się ze sobą niż wpuszczać niepolarne cząsteczki, które nie oferują w zamian wiązań wodorowych.'
  - question: 'Która z poniższych par substancji zachowa się w ten sam sposób: NIE rozpuści się w wodzie, ale rozpuści się w benzynie ekstrakcyjnej?'
    options:
      - text: 'ksylen i mentol'
        correct: true
      - text: 'glukoza i mentol'
        feedback: 'Glukoza ma $5$ grup $-\text{OH}$ na $6$ atomów węgla, więc świetnie rozpuszcza się w wodzie i nie rozpuszcza się w benzynie.'
      - text: 'kwas cytrynowy i sacharoza'
        feedback: 'Obie te substancje mają bardzo dużo grup polarnych, więc rozpuszczają się w wodzie, a nie w benzynie.'
      - text: 'kwas cytrynowy i heksan'
        feedback: 'Kwas cytrynowy jest silnie polarny (rozpuszcza się w wodzie), a heksan niepolarny (miesza się z benzyną) – zachowują się dokładnie odwrotnie.'
    explanation: 'Ksylen jest całkowicie niepolarny, a w mentolu $10$-węglowy szkielet niepolarny zdecydowanie dominuje nad jedną grupą $-\text{OH}$ – oba związki rozpuszczają się w benzynie ekstrakcyjnej.'
  - question: 'Podczas eksperymentu z benzyną ekstrakcyjną i ksylenem ktoś z zespołu chce lekko podgrzać probówkę nad palnikiem gazowym, żeby przyspieszyć rozpuszczanie. Jak należy zareagować?'
    options:
      - text: 'Natychmiast zakazać użycia palnika – pary benzyny ekstrakcyjnej i ksylenu są wysoce łatwopalne i mogą wywołać gwałtowny pożar lub wybuch.'
        correct: true
      - text: 'Pozwolić, ale tylko jeśli probówka jest otwarta i trzymana w drewnianej łapie.'
        feedback: 'Otwarty wylot probówki właśnie wypuszcza łatwopalne pary prosto w stronę płomienia! Przy lotnych rozpuszczalnikach organicznych otwarty ogień jest bezwzględnie zakazany.'
      - text: 'Pozwolić, ponieważ benzyna ekstrakcyjna jest niepalną mieszaniną alkanów.'
        feedback: 'Alkany tworzące benzynę ekstrakcyjną są jednymi z najbardziej łatwopalnych cieczy w pracowni chemicznej!'
    explanation: 'Zasada BHP numer jeden w laboratorium organicznym: przy lotnych rozpuszczalnikach węglowodorowych (benzyna ekstrakcyjna, heksan, ksylen) obowiązuje całkowity zakaz otwartego ognia oraz praca pod wyciągiem.'
  - question: 'Dlaczego kryształ sacharozy ($\text{C}_{12}\text{H}_{22}\text{O}_{11}$) nie rozpuszcza się w benzynie ekstrakcyjnej?'
    options:
      - text: 'Cząsteczki sacharozy w krysztale są mocno połączone wiązaniami wodorowymi między swoimi $8$ grupami $-\text{OH}$, a słabe, niepolarne cząsteczki alkanów z benzyny nie potrafią tych wiązań rozerwać.'
        correct: true
      - text: 'Cząsteczki sacharozy są zbyt małe, by zmieścić się między cząsteczkami benzyny.'
        feedback: 'Cząsteczka sacharozy ($12$ atomów $\text{C}$, $11$ atomów $\text{O}$) jest wręcz wyraźnie większa od cząsteczek alkanów benzyny ($\text{C}_5-\text{C}_7$).'
      - text: 'Benzyna ekstrakcyjna nie zawiera atomów wodoru, więc nie może niczego rozpuszczać.'
        feedback: 'Benzyna to mieszanina węglowodorów (zawiera dużo atomów $\text{H}$), ale są to niepolarne wiązania $\text{C}-\text{H}$, które nie tworzą wiązań wodorowych.'
    explanation: 'Rozpuszczenie kryształu wymaga pokonania sił spajających jego cząsteczki. Niepolarne alkany z benzyny ekstrakcyjnej oddziałują zbyt słabo, by zrekompensować rozerwanie sieci wiązań wodorowych w sacharozie.'
```

## Podsumowanie

- Hasło **„podobne rozpuszcza podobne”** nie oznacza, że woda „odpycha” olej: w rzeczywistości silna sieć **wiązań wodorowych** spaja cząsteczki wody tak mocno, że wypychają one na zewnątrz niepolarne cząsteczki, które nie potrafią tworzyć nowych wiązań wodorowych.
- Substancje bogate w grupy polarne – **glukoza** ($5 \times -\text{OH}$), **sacharoza** ($8 \times -\text{OH}$) i **kwas cytrynowy** ($3 \times -\text{COOH}$, $1 \times -\text{OH}$) – rozpuszczają się świetnie w wodzie, ale nie rozpuszczają się w benzynie ekstrakcyjnej.
- Węglowodory niepolarne – **heksan** i **ksylen** – mieszają się całkowicie z benzyną ekstrakcyjną, a z wodą tworzą dwie warstwy (pływając po wierzchu ze względu na mniejszą gęstość).
- **Mentol** ($\text{C}_{10}\text{H}_{20}\text{O}$) uczy krytycznego patrzenia na wzór: mimo obecności jednej grupy $-\text{OH}$ jego $10$-węglowy szkielet hydrofobowy całkowicie dominuje, dlatego mentol nie rozpuszcza się w wodzie, a świetnie w benzynie ekstrakcyjnej i etanolu.
- Praca z benzyną ekstrakcyjną, heksanem i ksylenem wymaga **okularów, rękawiczek, wyciągu (dygestorium), całkowitego zakazu otwartego ognia** oraz zlewania pozostałości wyłącznie do pojemnika na **odpady organiczne**.
