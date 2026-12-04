---
title: "Przewodnictwo cieplne i izolacja: dlaczego płytki wydają się zimniejsze od dywanu?"
requirements: ["IV.5", "IV.8.b"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz na poziomie cząsteczek, jak zachodzi przewodnictwo cieplne w ciałach stałych i dlaczego metale przewodzą ciepło najlepiej,'
  - 'rozróżnisz dobre przewodniki ciepła od izolatorów cieplnych i podasz ich przykłady z domu i techniki,'
  - 'wyjaśnisz zagadkę bosej stopy na płytkach i dywaniku oraz rolę nieruchomego powietrza w izolacji cieplnej,'
  - 'zaplanujesz i przeprowadzisz uczciwe doświadczenie porównujące przewodnictwo cieplne różnych materiałów.'
keywords: [przewodnictwo cieplne, przewodnik ciepła, izolator cieplny, elektrony swobodne, izolacja cieplna, termos, doświadczenie]
---

## Zagadka porannego kroku w łazience

Wychodzisz rano spod kołdry i stajesz boso w łazience: jedną stopą na ceramicznej płytce, a drugą na miękkim dywaniku tuż obok. Różnica jest natychmiastowa – płytka wydaje się lodowata, a dywanik przyjemnie ciepły.

A jednak oba przedmioty leżały w tej samej łazience przez całą noc! Zarówno płytka, jak i dywanik osiągnęły już dawno [równowagę termiczną](/lekcja/pp2025-sp-7-fizyka/temperatura-i-skale-temperatur) z powietrzem w pokoju – termometr przyłożony do płytki i do dywanika pokaże dokładnie tę samą temperaturę, na przykład $21\ ^\circ\text{C}$.

Dlaczego dwa przedmioty o **identycznej temperaturze** dają zupełnie inne odczucie? Zobacz to na własne oczy w poniższej scenie.

```scene
model: fizyka/temperatura-i-energia-wewnetrzna
title: Stopa na płytce i na dywaniku
caption: 'Obie podłogi mają $21\ ^\circ\text{C}$. Pomarańczowe kropki to porcje ciepła uciekające ze stopy w pierwszej chwili po dotknięciu.'
height: 470
start: steps
params: { tryb: plytka-dywanik, tPodloga: 21, stopa: true, odtwarzaj: false }
controls:
  - { id: tPodloga, label: Temperatura podłogi, type: slider, min: 0, max: 34, step: 1, value: 21, unit: "°C" }
  - { id: stopa, label: Stopa na podłodze, type: toggle, value: true }
  - { id: odtwarzaj, label: Ruch bez przerwy, type: toggle, value: false }
steps:
  - title: Ta sama temperatura
    text: 'Płytka i dywanik leżały w łazience całą noc. Są w równowadze termicznej z powietrzem – termometr pokazuje dla obu dokładnie $21\ ^\circ\text{C}$.'
    state: { tPodloga: 21, stopa: false }
  - title: Stawiamy stopę
    text: 'Skóra stopy ma ok. $34\ ^\circ\text{C}$, więc jest cieplejsza od obu podłóg. Ciepło zaczyna płynąć ze stopy do podłogi – w obu przypadkach.'
    state: { tPodloga: 21, stopa: true }
  - title: Płytka – dobry przewodnik
    text: 'Płytka ceramiczna sprawnie odprowadza ciepło w głąb (kropki wnikają szybko i głęboko). Skóra tuż przy płytce szybko stygnie do ok. $26\ ^\circ\text{C}$.'
    state: { tPodloga: 21, stopa: true }
  - title: Dywanik – uwięzione powietrze izoluje
    text: 'Między włóknami dywanika tkwi nieruchome powietrze – świetny izolator cieplny. Ciepło ucieka ok. $6$ razy wolniej, więc skóra utrzymuje ok. $33\ ^\circ\text{C}$.'
    state: { tPodloga: 21, stopa: true }
  - title: Skóra to nie termometr
    text: 'Receptory w skórze wyczuwają, **jak szybko ucieka ciepło** i jak bardzo ochładza się skóra, a nie samą temperaturę podłogi. Dlatego płytka wydaje się lodowata.'
    state: { tPodloga: 21, stopa: true }
  - title: Twoja kolej
    text: 'Jaką temperaturę musiałaby mieć podłoga, żeby ciepło w ogóle nie uciekało ze stopy – ani do płytki, ani do dywanika? Sprawdź suwakiem.'
    state: { tPodloga: 15, stopa: true }
parts:
  - id: stopa
    name: Stopa
    text: 'Skóra ma ok. $34\ ^\circ\text{C}$. Jest cieplejsza od podłogi, więc oddaje energię w postaci ciepła.'
  - id: plytka
    name: Płytka ceramiczna
    text: 'Dobry przewodnik ciepła: energia szybko wędruje od cząsteczki do cząsteczki w głąb płytki.'
  - id: dywanik
    name: Dywanik
    text: 'Włókna i uwięzione między nimi nieruchome powietrze – izolator cieplny. Ciepło wnika w niego bardzo powoli.'
  - id: strumien
    name: Strumień ciepła
    text: 'Grubość strzałki i liczba kropek pokazują, jak szybko ciepło ucieka ze stopy.'
  - id: styk
    name: Skóra przy podłodze
    text: 'Temperatura skóry na styku i tempo ucieczki ciepła. To właśnie te dwie rzeczy sprawiają, że płytka wydaje się zimniejsza.'
```

Rozwiązanie zagadki tkwi więc nie w samej temperaturze podłogi, lecz w tym, **jak szybko dany materiał potrafi przekazywać ciepło w głąb** – czyli w zjawisku **przewodnictwa cieplnego**.

## Jak ciepło wędruje przez ciało stałe?

Kiedy mieszasz gorącą herbatę metalową łyżeczką, po kilkunastu sekundach robi się ciepła nawet końcówka rączki, która w ogóle nie dotykała napoju! Co takiego wydarzyło się wewnątrz metalu?

Zajrzyjmy w głąb ciała stałego – w świat atomów i cząsteczek:
1. **Przekazywanie drgań sąsiadom (we wszystkich ciałach stałych):** Na końcu zanurzonym w gorącej herbacie atomy (lub cząsteczki) łyżeczki zderzają się z szybkimi cząsteczkami wody i zaczynają **drgać znacznie gwałtowniej**. Ponieważ atomy w ciele stałym są ciasno powiązane z sąsiadami, mocno rozbujany atom „szturcha” sąsiedni i przekazuje mu część swojej energii kinetycznej. Ten szturcha kolejnego, tamten następnego – wzdłuż łyżeczki rozchodzi się łańcuch coraz silniejszych drgań! Zwróć uwagę na coś niezwykle ważnego: **same atomy zostają na swoich miejscach w łyżeczce, a przemieszcza się wyłącznie energia (ciepło $Q$)**.
2. **Tajna broń metali – elektrony swobodne:** Dlaczego jednak metalowa łyżeczka parzy w palce po chwili, a drewniana czy plastikowa pozostaje chłodna? W ciałach stałych takich jak drewno, szkło czy plastik energia wędruje tylko powolnym łańcuchem drgań od atomu do sąsiada. W **metalach** dzieje się coś znacznie szybszego: oprócz drgających atomów krążą tam miliardy maleńkich, bardzo ruchliwych cząstek – **elektronów swobodnych** (ang. *free electrons*), które nie są na stałe przywiązane do jednego atomu i mogą przemieszczać się przez cały kawałek metalu. Na gorącym końcu łyżeczki elektrony swobodne nabierają większej energii kinetycznej, szybko przemieszczają się między atomami w głąb chłodniejszej części metalu i zderzając się z dalszymi atomami, sprawnie je rozgrzewają!

To dlatego metale (takie jak miedź, aluminium czy stal) przewodzą ciepło **setki razy lepiej** niż drewno albo tworzywa sztuczne – w metalu obok powolnego podawania paczki z rąk do rąk kursują tysiące ekspresowych kurierów!

```callout
kind: definicja
title: Przewodnictwo cieplne, przewodniki i izolatory
text: '**Przewodnictwo cieplne** (ang. *thermal conduction*) to przekazywanie energii w postaci ciepła z obszarów o wyższej temperaturze do obszarów o niższej temperaturze **bez przemieszczania się samej substancji**. Materiały, przez które ciepło przepływa szybko (przede wszystkim metale), nazywamy **dobrymi przewodnikami ciepła** (*thermal conductors*). Materiały, które bardzo silnie hamują przepływ ciepła (np. drewno, plastik, wełna, styropian, nieruchome powietrze), nazywamy **izolatorami cieplnymi** (*thermal insulators*).'
```

## Laboratorium: które materiały najlepiej przewodzą ciepło?

Czas sprawdzić to doświadczalnie! Przeprowadzimy proste i bezpieczne badanie – wyścig trzech łyżeczek z różnych materiałów – pilnując zasad [uczciwego porównania](/lekcja/pp2025-sp-7-fizyka/jedna-zmiana-naraz) i poprawnej [notatki z doświadczenia](/lekcja/pp2025-sp-7-fizyka/notatka-z-doswiadczenia).

```callout
kind: definicja
title: Pytanie badawcze i hipoteza
text: '**Pytanie badawcze:** Który z trzech badanych materiałów – metal (stal), drewno czy tworzywo sztuczne (plastik) – najszybciej przewodzi ciepło? **Hipoteza:** Najszybciej ciepło przewiedzie łyżeczka metalowa (masło na jej rączce roztopi się i zsunie jako pierwsze), a znacznie wolniej łyżeczki plastikowa i drewniana.'
```

**Potrzebne przyrządy i materiały:**
- trzy łyżeczki **o możliwie jednakowej długości i grubości**: metalowa (stalowa lub aluminiowa), drewniana i plastikowa,
- wysoki, stabilny kubek lub zlewka,
- gorąca woda (około $70$–$80\ ^\circ\text{C}$, nie musi być wrząca),
- trzy jednakowe, małe kosteczki zimnego masła (albo trzy lekkie koraliki przyklejone równymi kropelkami masła lub miękkiej margaryny),
- stoper (np. w telefonie) i linijka do odmierzenia jednakowej wysokości.

**Plan uczciwego porównania – zmienne:**
- **Zmienna niezależna** (co celowo zmieniamy): rodzaj materiału, z którego wykonano łyżeczkę (metal, plastik, drewno).
- **Zmienna zależna** (co obserwujemy i mierzymy): czas, po którym masło mięknie i zsuwa się z rączki (lub odpada przyklejony koralik).
- **Zmienne kontrolowane** (co musi być identyczne dla wszystkich trzech łyżeczek): długość i zbliżona grubość łyżeczek, wielkość kostek masła oraz ich odległość od poziomu wody; ponadto wspólny kubek z wodą, jednakowa głębokość i jednoczesny moment zanurzenia.

```callout
kind: uwaga
title: Bezpieczeństwo podczas doświadczenia
text: 'Doświadczenie z gorącą wodą wykonuj z dala od krawędzi stołu – postaw stabilny kubek na środku blatu. Nie używaj wrzątku, wystarczy gorąca woda z czajnika lekko przestudzona (około $75\ ^\circ\text{C}$); w razie potrzeby poproś osobę dorosłą o jej nalanie. Nie chwytaj od razu mocno rozgrzanej metalowej rączki ani prętów grzanych w pracowni – najpierw ostrożnie zbliż dłoń na niewielką odległość, aby wyczuć, czy metal nie parzy.'
```

```steps
title: Przebieg doświadczenia krok po kroku
steps:
  - icon: 📏
    title: Odmierz równe wysokości
    text: 'Ułóż trzy łyżeczki (metalową, plastikową i drewnianą) obok siebie. Odmierz linijką tę samą odległość od czerpaka każdej łyżeczki – tak, aby zaznaczone miejsce znajdowało się około $2$–$3\ \text{cm}$ ponad brzegiem kubka.'
  - icon: 🧈
    title: Przyklej równe porcje masła
    text: 'Na zaznaczonej wysokości przyklej do wklęsłej lub płaskiej części każdej rączki **jednakową** małą kosteczkę chłodnego masła (możesz w każdą wcisnąć lekki koralik lub ziarenko grochu, żeby zsuwanie było jeszcze lepiej widoczne).'
  - icon: ☕
    title: Przygotuj gorącą wodę
    text: 'Nalej gorącej wody do stabilnego kubka do około dwóch trzecich jego wysokości.'
  - icon: ⏱️
    title: Włóż wszystkie łyżeczki jednocześnie i włącz stoper
    text: 'Oprzyj wszystkie trzy łyżeczki jednocześnie o ściankę kubka tak, aby ich zanurzone końce były na tej samej głębokości, a rączki nie dotykały się nawzajem. Włącz stoper i obserwuj kostki masła.'
  - icon: 📝
    title: Zapisz obserwacje i wyciągnij wniosek
    text: 'Zanotuj, w jakiej kolejności i po jakim czasie masło zaczyna się topić i zsuwać z rączek. Na koniec porównaj wynik z postawioną hipotezą.'
done: Doświadczenie gotowe do przeprowadzenia!
```

**Wariant w pracowni szkolnej:** w klasie zamiast łyżeczek często używa się specjalnego przyrządu z trzema jednakowymi prętami – na przykład z **miedzi, stali i szkła** – ogrzewanych wspólnie z jednego końca. Do prętów przykleja się woskiem kulki w równych odstępach. Zasada uczciwego porównania jest identyczna, a dodatkowo można porównać dwa różne metale: kulki z **miedzi** odpadają znacznie wcześniej niż ze **stali**, natomiast ze **szkła** odpadają najpóźniej (albo wcale)!

### Przykładowe obserwacje i wniosek

Tak wyglądają typowe obserwacje zapisane w tabeli po doświadczeniu z trzema łyżeczkami w wodzie o temperaturze około $75\ ^\circ\text{C}$:

| badany materiał | co dzieje się z masłem? | przybliżony czas zsunięcia | dotyk górnego końca rączki |
|---|---|---|---|
| **metal (stal)** | masło szybko mięknie i zsuwa się w dół rączki | ok. $45\ \text{s}$ | rączka wyraźnie ciepła |
| **plastik (tworzywo sztuczne)** | masło pozostaje w miejscu (lekko mięknie dopiero po kilku minutach) | nie zsunęło się w ciągu $4\ \text{min}$ | rączka chłodna |
| **drewno** | masło pozostaje twarde w miejscu | nie zsunęło się w ciągu $4\ \text{min}$ | rączka chłodna |

**Wniosek:** Hipoteza potwierdziła się. Spośród badanych materiałów najszybciej przewodzi ciepło **metal** (stal) – jest **dobrym przewodnikiem ciepła**. **Plastik i drewno** przewodzą ciepło bardzo słabo – są **izolatorami cieplnymi**.

```order
title: Kolejność uczciwego doświadczenia
task: Ułóż etapy badania przewodnictwa cieplnego trzech łyżeczek w poprawnej kolejności.
items:
  - 'Postawienie pytania badawczego i hipotezy oraz dobranie trzech łyżeczek o tej samej długości'
  - 'Odmierzenie jednakowej wysokości na rączkach i przyklejenie równych kosteczek masła'
  - 'Jednoczesne zanurzenie wszystkich trzech łyżeczek w jednym kubku z gorącą wodą i włączenie stopera'
  - 'Zapisanie w tabeli, w jakiej kolejności i po jakim czasie masło zsuwa się z każdej łyżeczki'
  - 'Sformułowanie wniosku wskazującego, który materiał jest najlepszym przewodnikiem ciepła'
```

## Przewodniki i izolatory wokół nas

W domu, kuchni i technice raz potrzebujemy materiału, który **błyskawicznie przekaże ciepło**, a innym razem takiego, który **zatrzyma je jak najdłużej**. Poniższa tabela porządkuje najważniejsze materiały – od najlepszych przewodników aż po najlepsze codzienne izolatory.

| materiał | grupa | jak przewodzi ciepło? | przykłady zastosowań |
|---|---|---|---|
| **miedź, aluminium** | bardzo dobre przewodniki | błyskawicznie (dużo elektronów swobodnych) | dna garnków i patelni, radiatory chłodzące procesory w komputerach, rurki grzewcze |
| **stal, żelazo** | dobre przewodniki | szybko (wolniej niż miedź, ale wciąż wielokrotnie szybciej niż szkło czy drewno) | garnki, patelnie żeliwne, grzejniki (kaloryfery) |
| **płytki ceramiczne, szkło, beton** | słabe / umiarkowane przewodniki | dużo wolniej niż metale, ale znacznie szybciej niż dywan czy powietrze | płytki podłogowe, szyby, naczynia żaroodporne |
| **woda** | słaby przewodnik | słabo przewodzi przez same zderzenia cząsteczek (ogrzewa się głównie ruchem cieczy – konwekcją!) | cienka, nieruchoma warstwa wody uwięziona pod pianką nurkową nie miesza się z zimną wodą na zewnątrz i razem z pianką zatrzymującą pęcherzyki gazu spowalnia utratę ciepła |
| **drewno, tworzywa sztuczne, korek** | izolatory cieplne | bardzo słabo (brak elektronów swobodnych) | rączki garnków i patelni, łyżki do mieszania gorącej zupy, podkładki pod gorące naczynia, podłogi drewniane |
| **wełna, puch, futro, styropian, wełna mineralna** | znakomite izolatory cieplne | niezwykle słabo dzięki uwięzionemu powietrzu | zimowe kurtki i swetry, ocieplanie ścian i dachów budynków |
| **nieruchome powietrze** | wyjątkowo dobry izolator | prawie wcale (cząsteczki gazu są bardzo daleko od siebie) | przestrzeń między szybami w oknach, pory w styropianie i tkaninach |

## Sekret najlepszych izolatorów: uwięzione, nieruchome powietrze

Zastanawiasz się czasem, co wspólnego mają zimowa kurtka puchowa, gęste futro lisa polarnego, biały styropian na murze domu, wełna mineralna na poddaszu i okna z trzema szybami? Wszystkie te rzeczy wykorzystują ten sam genialny trik przyrody i inżynierii: **więżą w sobie nieruchome powietrze!**

```scene
model: fizyka/rownowaga-termiczna
title: Ciepłe i chłodne ciało oddzielone izolatorem
caption: 'Dwa jednakowe klocki wymieniają ciepło tylko ze sobą. Między nimi może nie być niczego, może być płytka styropianu albo szczelina z próżnią, jak w termosie. Promieniowanie cieplne pomijamy, czas jest umowny.'
height: 470
start: steps
markers: false
params: { tA: 60, tB: 20, czas: 0, przegroda: brak, zagadka: false, odtwarzaj: false }
controls:
  - id: przegroda
    label: Między klockami
    type: choice
    value: brak
    options: [{ value: brak, label: nic – stykają się }, { value: izolator, label: styropian }, { value: proznia, label: próżnia }]
  - { id: czas, label: Czas od zetknięcia, type: slider, min: 0, max: 120, step: 2, value: 0, unit: s }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
steps:
  - title: Klocki stykają się bezpośrednio
    text: 'A ma na początku $60\ ^\circ\text{C}$, B – $20\ ^\circ\text{C}$. Po $30\ \text{s}$ bezpośredniego styku różnica temperatur zmalała z $40\ ^\circ\text{C}$ do $10\ ^\circ\text{C}$: A ma $45\ ^\circ\text{C}$, a B – $35\ ^\circ\text{C}$.'
    state: { przegroda: brak, czas: 30, odtwarzaj: false }
  - title: Wkładamy styropian
    text: 'Między klockami jest płytka styropianu – plastikowe pęcherzyki z uwięzionym, nieruchomym powietrzem. Po tych samych $30\ \text{s}$ A ma jeszcze $56\ ^\circ\text{C}$, a B – $24\ ^\circ\text{C}$. Ciepło płynie, ale znacznie wolniej.'
    state: { przegroda: izolator, czas: 30, odtwarzaj: false }
  - title: Izolator spowalnia, a nie zatrzymuje
    text: 'Nawet po $120\ \text{s}$ temperatury są jeszcze daleko od siebie: $48\ ^\circ\text{C}$ i $32\ ^\circ\text{C}$. Styropian nie zatrzymuje ciepła całkowicie – tylko spowalnia jego przepływ.'
    state: { przegroda: izolator, czas: 120, odtwarzaj: false }
  - title: Próżnia jak w termosie
    text: 'W szczelinie z próżnią prawie nie ma cząsteczek, które mogłyby przekazywać sobie drgania. Przewodnictwo przez tę szczelinę nie zachodzi, więc temperatury klocków się nie zmieniają.'
    state: { przegroda: proznia, czas: 120, odtwarzaj: false }
  - title: Twoja kolej
    text: 'Porównaj na wykresie klocki bez przegrody i ze styropianem. Odczytaj, po ilu sekundach różnica temperatur zmalała do połowy, czyli do $20\ ^\circ\text{C}$. Ile razy dłużej trwa to ze styropianem?'
    state: { przegroda: brak, czas: 0, odtwarzaj: false }
parts:
  - id: cialo-a
    name: Klocek A
    text: 'Cieplejszy klocek. Kółka to cząsteczki – im wyższa temperatura, tym mocniej drgają.'
  - id: cialo-b
    name: Klocek B
    text: 'Taki sam klocek, na początku chłodniejszy.'
  - id: przegroda
    name: Warstwa między klockami
    text: 'Styropian spowalnia przepływ ciepła (nieruchome powietrze w pęcherzykach słabo przewodzi ciepło). Przez próżnię przewodnictwo w ogóle nie zachodzi.'
  - id: przeplyw
    name: Przepływ ciepła
    text: 'Kierunek przepływu ciepła – od cieplejszego do chłodniejszego. Im szybciej płynie ciepło, tym grubsza strzałka.'
  - id: wykres
    name: Wykres temperatur
    text: 'Linia ciągła – temperatura A, kropkowana – temperatura B. Im wolniej płynie ciepło, tym wolniej linie się do siebie zbliżają.'
```

Dlaczego powietrze tak słabo przewodzi ciepło? Z lekcji o [masie i gęstości](/lekcja/pp2025-sp-7-fizyka/masa-i-gestosc) wiesz już, że w gazach cząsteczki są rozrzucone **bardzo daleko od siebie** – ponad dziesięć razy dalej niż w cieczach czy ciałach stałych. W tej samej objętości powietrza znajduje się około tysiąc razy mniej cząsteczek niż w wodzie czy w metalu, a do tego brak tu elektronów swobodnych i ścisłych wiązań między sąsiadami – dlatego przekazywanie energii od cząsteczki do cząsteczki idzie wyjątkowo wolno!

Jest jednak jeden warunek: to powietrze musi być **nieruchome**. Gdyby mogło swobodnie krążyć i płynąć (jak wiatr albo unoszące się prądy ciepłego powietrza – zjawisko konwekcji, które poznasz na następnej lekcji), szybko zabrałoby ciepło ze sobą! Dlatego najlepsze izolatory dzielą powietrze na miliony maleńkich, zamkniętych kieszonek:

- **Futro zwierząt i puch ptasi:** Gdy jest mróz, ptaki puszą pióra i wyglądają jak małe kulki – w ten sposób zwiększają grubość warstwy nieruchomego powietrza uwięzionego między piórkami. Podobnie gęsta zimowa sierść ssaków zatrzymuje powietrze tuż przy skórze.
- **Ubiór „na cebulkę”:** Kilka cieńszych warstw ubrań chroni przed mrozem znacznie lepiej niż jeden gruby sweter, ponieważ **pomiędzy warstwami tkanin** tworzą się dodatkowe poduszki nieruchomego powietrza!
- **Ocieplenie budynków:** Biała płyta **styropianu** to w około $98\%$ samo powietrze zamknięte w milionach drobnych plastikowych pęcherzyków! Podobnie **wełna mineralna** tworzy gęstą siatkę cienkich włókien, które unieruchamiają powietrze w ścianach i dachach, dzięki czemu zimą dom wolniej traci ciepło, a latem wolniej się nagrzewa.
- **Okna dwu- i trzyszybowe:** Zamiast jednej szyby stosuje się dwie lub trzy tafle szkła rozdzielone szczelnymi komorami z nieruchomym powietrzem albo gazem szlachetnym (np. argonem). Taka bariera wielokrotnie zmniejsza ucieczkę ciepła przez okno.
- **Termos – mistrz izolacji:** W termosie gorąca herbata nie stygnie przez wiele godzin, bo jego wnętrze tworzą **podwójne ścianki**, spomiędzy których wypompowano prawie całe powietrze, tworząc **próżnię**. Skoro między ściankami prawie nie ma cząsteczek, **przewodnictwo cieplne przez tę szczelinę praktycznie nie zachodzi** (a ciepło nie może też wędrować przez krążące prądy powietrza)! Dodatkowo lustrzane ścianki odbijają promieniowanie cieplne, a otwór zamyka korek z tworzywa – izolatora.

```callout
kind: ciekawostka
title: Czy zimowa kurtka albo wełniany koc „grzeją”?
text: 'W języku potocznym mówimy „ten sweter świetnie grzeje” – ale w fizyce to nieprawda! Jeśli owiniesz zimny termometr w najgrubszą puchową kurtkę, jego wskazanie **nie wzrośnie ani o ułamek stopnia**. Kurtka ani koc nie wytwarzają żadnego ciepła – grzeje Twój własny organizm, a kurtka (jako izolator) jedynie **spowalnia ucieczkę tego ciepła** na mróz. Co więcej, ta sama kurtka owinięta wokół kostki lodu w ciepłym pokoju... spowolniłaby jej topnienie, bo utrudniłaby dopływ ciepła z zewnątrz!'
```

## Ćwiczenia

```match
title: Połącz codzienny przykład z zasadą przewodnictwa lub izolacji
pairs:
  - { left: 'miedziane lub aluminiowe dno garnka', right: 'dobry przewodnik – szybko przekazuje ciepło od palnika do potrawy' }
  - { left: 'drewniana rączka patelni', right: 'izolator cieplny – chroni dłoń przed oparzeniem' }
  - { left: 'płyta styropianu na ścianie domu', right: 'uwięzione w pęcherzykach nieruchome powietrze hamuje ucieczkę ciepła' }
  - { left: 'ubiór „na cebulkę” w mroźny dzień', right: 'dodatkowe warstwy nieruchomego powietrza między ubraniami zwiększają izolację' }
  - { left: 'próżnia między podwójnymi ściankami termosu', right: 'brak cząsteczek praktycznie uniemożliwia przewodnictwo cieplne' }
  - { left: 'bosa stopa marznąca na płytce o temperaturze $21\ ^\circ\text{C}$', right: 'płytka szybciej niż dywanik odprowadza ciepło ze skóry' }
```

```reveal
title: Zadanie 1 – lemoniada na upalnej plaży
prompt: 'W upalny dzień ($32\ ^\circ\text{C}$) Ola chce zabrać nad jezioro butelkę zimnej lemoniady wyjętej prosto z lodówki ($6\ ^\circ\text{C}$). Mama radzi jej dokładnie owinąć butelkę grubym wełnianym ręcznikiem. Ola protestuje: „Przecież wełna grzeje, lemoniada szybciej się zagrzeje!”. Kto ma rację – Ola czy mama? Uzasadnij odpowiedź.'
hint: 'W którą stronę płynie ciepło między powietrzem ($32\ ^\circ\text{C}$) a lemoniadą ($6\ ^\circ\text{C}$)? Czy wełniany ręcznik wytwarza ciepło, czy spowalnia jego przepływ?'
answer: 'Rację ma **mama**! Wełniany ręcznik nie wytwarza ciepła – jest **izolatorem cieplnym** (dzięki uwięzionemu między włóknami nieruchomemu powietrzu). Na upalnej plaży powietrze ($32\ ^\circ\text{C}$) jest znacznie cieplejsze od lemoniady ($6\ ^\circ\text{C}$), więc ciepło próbuje płynąć **z otoczenia do środka butelki**. Gruby ręcznik utrudni ten przepływ, dzięki czemu lemoniada pozostanie zimna znacznie dłużej!'
```

```reveal
title: Zadanie 2 – błąd w doświadczeniu Antka
prompt: 'Antek chciał zbadać, czy aluminium lepiej przewodzi ciepło niż stal. Włożył do kubka z gorącą wodą krótką aluminiową łyżeczkę do herbaty i długą stalową łyżkę stołową, a jednakowe kostki masła przykleił na samych końcach obu rączek. Masło z aluminiowej łyżeczki zsunęło się dużo szybciej. Czy na podstawie tego doświadczenia Antek może uczciwie stwierdzić, że aluminium lepiej przewodzi ciepło niż stal? Wyjaśnij, co należy poprawić.'
hint: 'Sprawdź, czy Antek zmienił tylko jedną rzecz naraz, czy wkradła się druga różnica między łyżeczkami.'
answer: 'Doświadczenie Antka **nie było uczciwym porównaniem**, ponieważ zmienił jednocześnie **dwie rzeczy**: materiał (aluminium i stal) oraz **długość drogi**, jaką musiało przebyć ciepło. Na krótszej łyżeczce aluminiowej masło było znacznie bliżej gorącej wody niż na długiej łyżce stalowej! Aby uczciwie porównać oba metale, należy wziąć pręty lub łyżeczki o **jednakowej długości i grubości** oraz przykleić równe kostki masła w **identycznej odległości** od poziomu wody.'
```

```reveal
title: Zadanie 3 – metalowa poręcz latem w pełnym słońcu
prompt: 'Zimą metalowa poręcz na przystanku wydaje się w dotyku znacznie zimniejsza od drewnianej ławki tuż obok, mimo że oba przedmioty mają taką samą temperaturę. A jak będzie w upalne lato, gdy słońce nagrzeje i poręcz, i drewnianą ławkę do tej samej temperatury $50\ ^\circ\text{C}$ (wyższej od temperatury skóry, która wynosi około $34\ ^\circ\text{C}$)? Który przedmiot wyda się bardziej parzący i dlaczego?'
hint: 'Tym razem ciepło płynie w odwrotną stronę – z przedmiotu ($50\ ^\circ\text{C}$) do dłoni ($34\ ^\circ\text{C}$). Który materiał przekazuje ciepło znacznie szybciej?'
answer: 'Znacznie bardziej parząca wyda się **metalowa poręcz**! Ponieważ oba przedmioty są cieplejsze niż dłoń ($50\ ^\circ\text{C} > 34\ ^\circ\text{C}$), ciepło płynie teraz **do skóry**. Metal jako bardzo dobry przewodnik błyskawicznie dostarcza do skóry duże porcje ciepła ze swojego wnętrza (głównie dzięki elektronom swobodnym), szybko podnosząc temperaturę naskórka. Drewno jako izolator przekazuje ciepło bardzo powoli, więc nawet w $50\ ^\circ\text{C}$ nie parzy tak mocno jak metal.'
```

## Sprawdź się

```quiz
title: Przewodnictwo cieplne i izolacja
questions:
  - question: 'Dlaczego bosa stopa postawiona rano na łazienkowej płytce odczuwa znacznie większy chłód niż druga stopa stojąca na dywaniku obok (oba przedmioty mają $21\ ^\circ\text{C}$)?'
    options:
      - text: 'Bo płytka w ogrzewanej łazience ma zawsze niższą temperaturę niż dywanik.'
        feedback: 'Oba przedmioty leżały całą noc w tym samym pokoju – są w równowadze termicznej i mają jednakową temperaturę $21\ ^\circ\text{C}$.'
      - text: 'Bo dywanik sam wytwarza ciepło, ogrzewając stopę.'
        feedback: 'Dywanik nie jest źródłem ciepła – jest izolatorem, który tylko spowalnia ucieczkę ciepła ze stopy.'
      - text: 'Bo płytka nie przewodzi ciepła, więc zatrzymuje zimno na powierzchni.'
        feedback: 'Jest dokładnie odwrotnie: płytka dobrze odprowadza ciepło ze stopy w swoją głąb.'
      - text: 'Bo płytka znacznie szybciej odprowadza ciepło ze stopy niż dywanik, przez co skóra na styku szybciej się ochładza.'
        correct: true
    explanation: 'Skóra wyczuwa tempo ucieczki ciepła i własne ochładzanie. Ponieważ płytka przewodzi ciepło kilka razy szybciej niż dywanik z uwięzionym powietrzem, wydaje się dużo zimniejsza.'
  - question: 'Co przede wszystkim sprawia, że metale przewodzą ciepło setki razy lepiej niż drewno, szkło czy plastik?'
    options:
      - text: 'Metale są zawsze chłodniejsze niż inne ciała stałe.'
        feedback: 'W równowadze termicznej metal ma taką samą temperaturę jak drewno czy plastik obok niego.'
      - text: 'Obecność elektronów swobodnych, które szybko przemieszczają się w głąb metalu i przenoszą energię kinetyczną na duże odległości.'
        correct: true
      - text: 'Brak jakichkolwiek atomów drgających wewnątrz metalu.'
        feedback: 'Atomy metalu cały czas drgają – elektrony swobodne dodatkowo wielokrotnie przyspieszają transport energii.'
      - text: 'Duża ilość pęcherzyków powietrza uwięzionych wewnątrz metalu.'
        feedback: 'Uwięzione powietrze działa odwrotnie – jest świetnym izolatorem, a metale mają zwartą budowę bez pęcherzyków powietrza.'
    explanation: 'Oprócz drgań atomów w sieci krystalicznej metale mają liczne elektrony swobodne, które błyskawicznie przenoszą energię z cieplejszej części do chłodniejszej.'
  - question: 'Dlaczego styropian, wełna mineralna oraz puch ptasi są tak skutecznymi izolatorami cieplnymi?'
    options:
      - text: 'Bo więżą w swojej strukturze duże ilości nieruchomego powietrza, które bardzo słabo przewodzi ciepło.'
        correct: true
      - text: 'Bo zawierają bardzo dużo elektronów swobodnych blokujących przepływ ciepła.'
        feedback: 'Elektrony swobodne występują w metalach i sprawiają, że materiał świetnie przewodzi ciepło, a nie izoluje.'
      - text: 'Bo mają bardzo dużą gęstość i ciasno upakowane atomy.'
        feedback: 'Styropian i puch mają bardzo małą gęstość – większość ich objętości stanowi powietrze.'
      - text: 'Bo same wytwarzają ciepło zawsze wtedy, gdy na zewnątrz jest zimno.'
        feedback: 'Izolatory nie wytwarzają ciepła – wyłącznie spowalniają jego przepływ.'
    explanation: 'W gazie cząsteczki są daleko od siebie, więc nieruchome powietrze przewodzi ciepło niezwykle słabo. Włókna puchu, wełny i pęcherzyki styropianu unieruchamiają to powietrze.'
  - question: 'Na czym polega zjawisko przewodnictwa cieplnego w ciele stałym?'
    options:
      - text: 'Na przemieszczaniu się całych gorących fragmentów ciała stałego na chłodny koniec.'
        feedback: 'W przewodnictwie cieplnym sama substancja nie płynie ani nie zmienia miejsca – przemieszcza się wyłącznie energia.'
      - text: 'Na samoistnym przepływie ciepła od chłodniejszej części ciała do cieplejszej.'
        feedback: 'Ciepło zawsze przepływa samorzutnie z obszaru o wyższej temperaturze do obszaru o niższej temperaturze.'
      - text: 'Na przekazywaniu energii od cieplejszej części ciała do chłodniejszej przez zderzenia drgających cząsteczek (i elektronów swobodnych w metalach), bez przemieszczania się samej substancji.'
        correct: true
      - text: 'Na znikaniu energii kinetycznej atomów na ogrzewanym końcu.'
        feedback: 'Energia nie znika – jest przekazywana kolejnym cząsteczkom w głąb ciała.'
    explanation: 'W przewodnictwie cieplnym atomy ciała stałego pozostają wokół swoich położeń, a energia wędruje przez zderzenia sąsiadów (i w metalach przez elektrony swobodne).'
  - question: 'Który zestaw materiałów w kuchni jest najlepiej dobrany pod względem przewodnictwa cieplnego?'
    options:
      - text: 'Dno garnka ze styropianu i uchwyt z miedzi.'
        feedback: 'Styropian jest izolatorem (i stopiłby się na ogniu), a miedziany uchwyt błyskawicznie poparzyłby dłonie.'
      - text: 'Dno patelni z drewna i rączka z aluminium.'
        feedback: 'Drewno nie przewodzi dobrze ciepła (i spaliłoby się), a aluminiowa rączka szybko by się rozgrzała.'
      - text: 'Cały garnek wraz z uchwytami wykonany z grubego korka.'
        feedback: 'Korek jest izolatorem, więc potrawa nie mogłaby się sprawnie nagrzać od palnika.'
      - text: 'Dno garnka z metalu (dobrego przewodnika) oraz uchwyty z tworzywa sztucznego lub drewna (izolatora).'
        correct: true
    explanation: 'Metalowe dno sprawnie przewodzi ciepło ze źródła do potrawy, a izolujące uchwyty chronią dłonie przed oparzeniem.'
```

## Podsumowanie

- **Przewodnictwo cieplne** (*thermal conduction*) to przekazywanie ciepła z obszarów o wyższej temperaturze do obszarów o niższej temperaturze **bez przemieszczania się samej substancji**.
- W ciałach stałych energia wędruje dzięki przekazywaniu drgań od cząsteczki do sąsiada, a w **metalach** dodatkowo przenoszą ją błyskawicznie **elektrony swobodne** – dlatego metale (miedź, aluminium, stal) są najlepszymi przewodnikami ciepła.
- Płytka ceramiczna wydaje się zimniejsza od dywanika o tej samej temperaturze, ponieważ znacznie szybciej odprowadza ciepło ze stopy i szybciej ochładza skórę.
- Doświadczenie z trzema jednakowymi łyżeczkami (metalową, plastikową i drewnianą) z masłem w gorącej wodzie pozwala uczciwie porównać przewodnictwo różnych materiałów, o ile wszystkie pozostałe warunki (długość, wysokość masła, czas zanurzenia) są takie same.
- Skuteczne **izolatory cieplne** (futro, puch, wełna, ubiór „na cebulkę”, styropian, wełna mineralna, okna wieloszybowe) wykorzystują **uwięzione, nieruchome powietrze**, a **termos** idzie jeszcze dalej – między jego ściankami znajduje się **próżnia**.
