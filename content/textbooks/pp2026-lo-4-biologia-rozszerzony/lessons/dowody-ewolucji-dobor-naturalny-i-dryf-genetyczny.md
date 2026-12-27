---
title: "Dowody ewolucji, dobór naturalny, dryf genetyczny i zmiany częstości alleli"
requirements: ["XVI.1", "XVI.2", "XVI.3", "XVI.4", "XVI.5", "XVI.6", "XVI.7"]
minutes: 50
status: recenzja
goals:
  - rozpoznasz bezpośrednie i pośrednie dowody ewolucji oraz odczytasz pokrewieństwo gatunków z drzewa filogenetycznego,
  - wykażesz znaczenie zmienności genetycznej dla działania doboru naturalnego i rozróżnisz dobór stabilizujący, kierunkowy oraz różnicujący,
  - wyjaśnisz warunki zachodzenia dryfu genetycznego (efekt wąskiego gardła i efekt założyciela),
  - zestawisz główne czynniki zmieniające częstość alleli w puli genowej populacji.
keywords: [ewolucja, dowody ewolucji, skamieniałości, narządy homologiczne, drzewo filogenetyczne, zmienność genetyczna, dobór naturalny, dobór stabilizujący, dobór kierunkowy, dobór różnicujący, adaptacja, dryf genetyczny, efekt wąskiego gardła, efekt założyciela, pula genowa]
---

## Jak wiemy, że gatunki zmieniają się w czasie?

W latach pięćdziesiątych XX wieku penicylina niszczyła niemal wszystkie szczepy gronkowca złocistego w szpitalach. Dziś większość szczepów tej bakterii pozostaje całkowicie oporna na ten antybiotyk. Podobny zapis zmian odczytujemy w skałach sprzed $50$ milionów lat, gdzie znajdujemy czworonożne ssaki lądowe z kośćmi ucha typowymi dla współczesnych wielorybów.

Takie przykłady z medycyny i przyrody dokumentują **ewolucję biologiczną**. To stopniowe przekształcanie się populacji w kolejnych pokoleniach wskutek zmian w ich **puli genowej** – czyli w całym zbiorze alleli wszystkich osobników danej populacji, a nie świadome „udoskonalanie się” pojedynczego osobnika za jego życia. Zrozumienie tych mechanizmów otwiera drogę do obliczeń prawa Hardy'ego–Weinberga, badania powstawania gatunków oraz planowania ochrony zagrożonej przyrody.

```recap
title: 'Zanim zaczniesz – szybkie przypomnienie z poprzednich lat'
prompt: 'Mechanizmy ewolucji opierają się na pojęciach allelu, mutacji, kladogramu oraz selekcji naturalnej.'
tabs:
  - label: Kladogramy i drzewa filogenetyczne
    text: 'Drzewo filogenetyczne przedstawia hipotezę pokrewieństwa ewolucyjnego. Każdy węzeł rozgałęzienia odpowiada ostatniemu wspólnemu przodkowi dwóch linii ewolucyjnych.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/kladogramy-grupy-filogenetyczne-i-rangi-taksonomiczne
    linkLabel: Kladogramy, grupy filogenetyczne i rangi taksonomiczne
  - label: Mutacje i źródła zmienności
    text: 'Nowe allele powstają przez losowe mutacje w DNA, a mejoza i crossing-over tasują je w nowe kombinacje u potomstwa.'
    link: /lekcja/pp2026-lo-4-biologia-rozszerzony/zmiennosc-mutacje-aberracje-choroby-genetyczne-i-nowotwory
    linkLabel: Zmienność, mutacje, aberracje, choroby genetyczne i nowotwory
  - label: Podstawy doboru naturalnego
    text: 'Osobnik nie zmienia swoich genów w odpowiedzi na potrzeby środowiska. Zmienia się skład całej populacji, ponieważ najlepiej przystosowane warianty zostawiają więcej potomstwa.'
    link: /lekcja/pp2026-lo-1-biologia-podstawowy/gatunek-i-dobor-naturalny
    linkLabel: Gatunek i dobór naturalny
  - label: Lekooporność bakterii
    text: 'W każdej dużej kolonii bakterii występują losowe mutacje dające oporność na lek. Antybiotyk eliminuje komórki wrażliwe i przyspiesza dominację szczepu opornego.'
    link: /lekcja/pp2026-lo-1-biologia-podstawowy/lekoopornosc-bakterii
    linkLabel: Lekooporność bakterii
```

## Bezpośrednie i pośrednie dowody ewolucji

Wiedza o historii życia na Ziemi pochodzi z wielu niezależnych dziedzin nauki. Wyniki paleontologii, anatomii porównawczej, biogeografii i biologii molekularnej prowadzą do tego samego spójnego obrazu pokrewieństwa organizmów.

**Bezpośrednie dowody ewolucji** pozwalają odtwarzać dawne organizmy wprost z zachowanych szczątków i śladów. Należą do nich **skamieniałości** (zmineralizowane szczątki i odciski dawnych organizmów), a szczególnie **formy przejściowe** łączące cechy dwóch gromad, jak ryba mięśniopłetwa *Tiktaalik* lub praptak *Archaeopteryx*. Do tej grupy zaliczamy też **relikty** (żywe skamieniałości), czyli żyjące dziś gatunki o budowie zbliżonej do dawnych przodków (np. ryba latimeria czy miłorząb dwuklapowy) – nie oznacza to jednak, że przestały one całkowicie ewoluować.

**Pośrednie dowody ewolucji** wynikają z porównywania współcześnie żyjących organizmów na różnych poziomach ich budowy i funkcjonowania. W anatomii porównawczej kluczowe jest odróżnienie **narządów homologicznych** od **narządów analogicznych**. Narządy homologiczne mają wspólne pochodzenie i ten sam plan budowy mimo różnych funkcji (np. kończyna człowieka i płetwa wieloryba), natomiast narządy analogiczne pełnią podobną funkcję, lecz powstały niezależnie u niespokrewnionych grup (np. skrzydło motyla i skrzydło ptaka).

```steps
title: Główne grupy pośrednich dowodów ewolucji
steps:
  - icon: 🦴
    title: 1. Anatomia porównawcza
    text: '**Narządy homologiczne** realizują ten sam plan budowy odziedziczony po wspólnym przodku, mimo różnych funkcji (np. kończyna pięciopalczasta człowieka, nietoperza i wieloryba). **Narządy szczątkowe** to zredukowane struktury po przodkach, które utraciły pierwotną funkcję (np. kość ogonowa człowieka lub kości miednicy wielorybów), choć nie zawsze są bezużyteczne – wyrostek robaczkowy wspiera dziś odporność.'
  - icon: 🧬
    title: 2. Biologia molekularna i biochemia
    text: 'Wszystkie znane organizmy używają DNA, RNA, ATP oraz niemal identycznego kodu genetycznego. Im bliższe pokrewieństwo dwóch gatunków, tym mniej różnic w sekwencji nukleotydów ich DNA oraz aminokwasów konserwatywnych białek (np. cytochromu c lub hemoglobiny).'
  - icon: 🧫
    title: 3. Embriologia porównawcza
    text: 'Wczesne zarodki ryb, płazów, gadów, ptaków i ssaków są do siebie wyraźnie podobne. Wszystkie wykształcają w tym etapie strunę grzbietową, kieszonki skrzelowe oraz odcinek ogonowy, co świadczy o wspólnym przodku kręgowców.'
  - icon: 🌍
    title: 4. Biogeografia
    text: 'Rozmieszczenie gatunków na kontynentach i wyspach odzwierciedla historię dryfu kontynentów. Przykładem są torbacze dominujące w odizolowanej Australii oraz unikatowe gatunki ptaków na odizolowanych archipelagach oceanicznych.'
done: 'Każda z tych dziedzin dostarcza niezależnego potwierdzenia wspólnego pochodzenia organizmów.'
```

## Odczytywanie pokrewieństwa z drzewa filogenetycznego

**Drzewo filogenetyczne** (kladogram) to schemat przedstawiający kolejność rozdzielania się linii ewolucyjnych od wspólnych przodków, a nie drabina postępu od gatunków „niższych” do „wyższych”. Każde rozwidlenie (węzeł) oznacza **ostatniego wspólnego przodka** taksonów wyrastających z tego punktu.

Aby ocenić, które dwa gatunki są ze sobą bliżej spokrewnione, nie mierz odległości między ich nazwami na krawędzi schematu. Zawsze szukaj **najmłodszego wspólnego węzła** – im później rozdzieliły się dwie gałęzie, tym bliższe jest ich pokrewieństwo.

```callout
kind: uwaga
title: 'Częsta pułapka na maturze: obrót gałęzi wokół węzła'
text: 'Każdą gałąź drzewa filogenetycznego można obrócić wokół jej węzła jak element karuzeli bez zmiany znaczenia biologicznego. Ptaki są bliżej spokrewnione z krokodylami niż krokodyle z jaszczurkami, nawet jeśli na rysunku jaszczurka stoi tuż obok krokodyla – decyduje położenie wspólnego węzła.'
```

## Zmienność genetyczna jako warunek działania ewolucji

Aby populacja mogła ewoluować, tworzące ją osobniki muszą różnić się cechami przekazywanymi potomstwu. W przyrodzie odróżniamy dwa główne rodzaje zmienności:

- **Zmienność środowiskowa (modyfikacyjna):** wynika z wpływu warunków życia na organizm, na przykład opalenizna lub większa masa mięśniowa po treningu. Nie zmienia sekwencji DNA gamet i **nie podlega dziedziczeniu**.
- **Zmienność genetyczna (dziedziczna):** obejmuje **zmienność mutacyjną** oraz **zmienność rekombinacyjną**. Mutacje tworzą nowe allele wskutek losowych błędów replikacji DNA lub działania mutagenów. Rekombinacja układa istniejące allele w nowe kombinacje podczas crossing-over, niezależnej segregacji chromosomów w mejozie i losowego łączenia gamet.

Mutacje są jedynym źródłem zupełnie nowych alleli w puli genowej. Rekombinacja natomiast stale tasuje te allele, tworząc ogromną liczbę unikatowych genotypów, spośród których środowisko może „wybierać” najlepiej przystosowane fenotypy.

## Dobór naturalny i jego trzy główne rodzaje

Przypomnijmy pojęcie **allelu** – to jedna z wersji tego samego genu (na przykład allel ciemnej albo jasnej barwy muszli). W każdym pokoleniu na świat przychodzi więcej osobników, niż jest w stanie przeżyć i wydać potomstwo w ograniczonych zasobach środowiska.

**Dobór naturalny** to zróżnicowana przeżywalność i sukces rozrodczy osobników o odmiennych dziedzicznych cechach fenotypowych, a nie celowe „udoskonalanie się” gatunku ani prosta walka na siłę mięśni. Osobniki lepiej przystosowane do aktualnych warunków częściej dożywają dojrzałości płciowej i przekazują swoje allele potomstwu. W ten sposób w populacji utrwalają się **cechy adaptacyjne (adaptacje)**, czyli dziedziczne przystosowania zwiększające szansę przetrwania i rozrodu w konkretnym środowisku.

W zależności od tego, które warianty cechy są faworyzowane przez środowisko, wyróżniamy trzy rodzaje doboru naturalnego:

- **Dobór stabilizujący:** eliminuje osobniki o skrajnych wartościach cechy, a faworyzuje fenotypy pośrednie (średnie). Działa w stabilnym środowisku i zawęża zmienność, na przykład utrzymując optymalną masę urodzeniową noworodków człowieka oraz typową liczbę jaj w lęgu ptaków.
- **Dobór kierunkowy:** faworyzuje jeden ze skrajnych wariantów cechy, przesuwając średnią populacji w określoną stronę. Działa przy zmianie środowiska, na przykład gdy na ciemnym podłożu przeżywają ciemniejsze ślimaki albo gdy antybiotyk faworyzuje oporne szczepy bakterii.
- **Dobór różnicujący (rozrywający):** faworyzuje jednocześnie oba skrajne fenotypy, eliminując osobniki pośrednie. Zachodzi w środowisku niejednorodnym (mozaikowym) i może prowadzić do rozbicia populacji na dwie wyraźne formy.

Zobacz w interaktywnej symulacji, jak dobór naturalny zmienia rozkład barwy muszli w populacji ślimaków w zależności od barwy podłoża oraz obecności drapieżnika.

```scene
model: biologia/dobor-naturalny
title: Dobór kierunkowy, stabilizujący i różnicujący w populacji ślimaków
caption: 'Drozd najszybciej wypatruje ślimaki kontrastujące z podłożem. Porównaj rozkład barwy muszli na histogramie po 25 pokoleniach dla podłoża ciemnego, szarego i mozaikowego.'
height: 460
start: steps
params: { podloze: ciemne, drozd: true, rzeka: false, pokolenie: 0, odtwarzaj: false }
controls:
  - id: podloze
    label: Podłoże
    type: choice
    value: ciemne
    options:
      - { value: jasne, label: jasne }
      - { value: szare, label: szare }
      - { value: ciemne, label: ciemne }
      - { value: dwa, label: mozaika (jasne i ciemne) }
  - { id: drozd, label: Drozd poluje, type: toggle, value: true }
  - { id: pokolenie, label: Pokolenie, type: slider, min: 0, max: 30, step: 1, value: 0 }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
steps:
  - title: Pokolenie wyjściowe – bogata zmienność genetyczna
    text: 'Na początku populacja zawiera ślimaki o muszlach od bardzo jasnych po bardzo ciemne. Najwięcej osobników ma barwę pośrednią, co widać jako dzwonowy rozkład na histogramie.'
    focus: histogram
    state: { podloze: ciemne, drozd: true, rzeka: false, pokolenie: 0, odtwarzaj: false }
  - title: Dobór kierunkowy – ciemne podłoże
    text: 'Na ciemnej ściółce drozd łatwo dostrzega i zjada jasne ślimaki. Po $25$ pokoleniach szczyt histogramu przesuwa się wyraźnie w stronę ciemnych muszli.'
    focus: drozd
    state: { podloze: ciemne, drozd: true, rzeka: false, pokolenie: 25, odtwarzaj: false }
  - title: Dobór stabilizujący – szare podłoże
    text: 'Na jednolitym szarym podłożu giną zarówno skrajnie jasne, jak i skrajnie ciemne osobniki. Średnia nie ulega przesunięciu, ale rozkład wyraźnie się zawęża wokół form pośrednich.'
    focus: slimaki
    state: { podloze: szare, drozd: true, rzeka: false, pokolenie: 25, odtwarzaj: false }
  - title: Dobór różnicujący – dwa rodzaje podłoża
    text: 'Gdy teren składa się z jasnej i ciemnej strefy, bezpieczne są tylko muszle skrajnie jasne lub skrajnie ciemne. Ślimaki szare odcinają się wszędzie, więc histogram rozdwaja się na dwa szczyty.'
    focus: podloze
    state: { podloze: dwa, drozd: true, rzeka: false, pokolenie: 25, odtwarzaj: false }
parts:
  - id: podloze
    name: Podłoże (środowisko selekcji)
    text: 'Określa, które fenotypy zapewniają skuteczniejszy kamuflaż przed wzrokowym drapieżnikiem.'
  - id: slimaki
    name: Ocalałe ślimaki
    text: 'Osobniki, które przeżyły selekcję i przekażą swoje allele kolejnemu pokoleniu.'
  - id: ofiary
    name: Zjedzone ślimaki (rozbite muszle)
    text: 'Osobniki wyeliminowane przez drozda przed wydaniem potomstwa.'
  - id: drozd
    name: Drapieżnik (drozd)
    text: 'Czynnik selekcyjny nadający kierunek zmianom w puli genowej populacji.'
  - id: histogram
    name: Histogram częstości fenotypów
    text: 'Obrazuje liczbę osobników o różnej liczbie alleli ciemnej barwy w bieżącym pokoleniu.'
```

Drugim znakomitym przykładem współczesnego doboru kierunkowego jest narastanie antybiotykooporności u bakterii chorobotwórczych. Prześledź ten mechanizm w symulacji zakażenia.

```scene
model: biologia/lekoopornosc
title: Ewolucja w czasie rzeczywistym – dobór kierunkowy u bakterii
caption: 'Porównaj przebieg zakażenia przy przerwanej (3 dni) i pełnej (7 dni) antybiotykoterapii. Zwróć uwagę, że oporne bakterie istniały w populacji jeszcze przed podaniem leku.'
height: 440
start: steps
params: { dzien: 0, kuracja: 3, odtwarzaj: false }
controls:
  - { id: kuracja, label: Czas przyjmowania antybiotyku, type: slider, min: 0, max: 10, step: 1, value: 3, unit: dni }
  - { id: dzien, label: Dzień obserwacji, type: slider, min: 0, max: 10, step: 0.5, value: 0 }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
steps:
  - title: Dzień 0 – losowe warianty przed podaniem leku
    text: 'Zanim pacjent zażyje pierwszą tabletkę, w zakażonym gardle dominują bakterie wrażliwe, ale kilka procent komórek ma już przypadkową mutację zwiększającą oporność.'
    focus: oporne
    state: { dzien: 0, kuracja: 3, odtwarzaj: false }
  - title: Dzień 3 – przerwanie kuracji po ustąpieniu objawów
    text: 'Antybiotyk szybko niszczy komórki wrażliwe i objawy mijają. Jednak bardziej oporne bakterie wciąż żyją w organizmie.'
    focus: objawy
    state: { dzien: 3, kuracja: 3, odtwarzaj: false }
  - title: Dzień 8 – nawrót zdominowany przez szczep oporny
    text: 'Po zbyt wczesnym odstawieniu leku ocalałe komórki oporne mnożą się bez konkurencji. Cała populacja patogenu staje się oporna – zadziałał silny dobór kierunkowy.'
    focus: wykres
    state: { dzien: 8, kuracja: 3, odtwarzaj: false }
  - title: Pełna kuracja 7-dniowa – eliminacja obu wariantów
    text: 'Utrzymanie właściwego stężenia leku przez pełny zalecony okres pozwala zniszczyć także wolniej ginące komórki oporne i zapobiega nawrotowi zakażenia.'
    focus: antybiotyk
    state: { dzien: 8, kuracja: 7, odtwarzaj: false }
parts:
  - id: wrazliwe
    name: Bakterie wrażliwe
    text: 'Komórki bez mutacji opornościowej, szybko niszczone przez antybiotyk.'
  - id: oporne
    name: Bakterie oporne
    text: 'Nieliczne warianty powstałe przez losową mutację przed kontaktem z lekiem.'
  - id: antybiotyk
    name: Cząsteczki antybiotyku
    text: 'Czynnik selekcyjny działający wyłącznie w trakcie przyjmowania leku.'
  - id: wykres
    name: Wykres liczebności obu szczepów
    text: 'Pokazuje zmianę udziału bakterii wrażliwych i opornych w kolejnych dniach.'
  - id: objawy
    name: Próg objawów chorobowych
    text: 'Ustąpienie gorączki lub bólu gardła nie oznacza, że wszystkie bakterie zostały usunięte.'
```

```callout
kind: uwaga
title: 'Rozbrajamy najgroźniejszy mit ewolucyjny'
text: 'Bakterie NIE mutują po to, aby uodpornić się na antybiotyk, a żyrafy nie wydłużały szyi, by sięgać wyżej. Ewolucja nie ma celu ani planu. Najpierw w populacji powstają przypadkowe, bezkierunkowe mutacje, a dopiero potem dobór naturalny faworyzuje te warianty, które w danych warunkach przypadkiem zwiększyły sukces rozrodczy.'
```

## Dryf genetyczny i wszystkie przyczyny zmian częstości alleli

Nie każda zmiana w puli genowej jest zasługą doboru naturalnego. W niewielkiej populacji losowe zdarzenia, takie jak burza, pożar albo przypadkowe łączenie gamet, potrafią wyeliminować część alleli. Inne allele osiągają wtedy częstość $100\%$, nawet gdy nie poprawiają przystosowania.

To zjawisko nazywamy **dryfem genetycznym** – czysto losową zmianą częstości alleli w puli genowej, która nie jest doborem naturalnym, ponieważ nie faworyzuje lepszych przystosowań. Dryf zachodzi tym silniej, im **mniejsza jest liczebność populacji** i im słabszy jest przepływ genów z zewnątrz. Wyróżniamy dwie szczególne sytuacje gwałtownego dryfu:

- **Efekt wąskiego gardła (szyjki od butelki):** nagła redukcja liczebności istniejącej populacji na jej dotychczasowym terenie wskutek klęski, epidemii lub polowań (np. historia żubra europejskiego i gepardów). Ocalała garstka osobników zachowuje tylko niewielki, losowy wycinek dawnej zmienności genetycznej.
- **Efekt założyciela:** odłączenie się kilkuosobowej grupy od dużej populacji i zasiedlenie nowego, odizolowanego terenu, na przykład wyspy – w odróżnieniu od efektu wąskiego gardła populacja macierzysta nie musi przy tym ginąć. Częstość rzadkich alleli w nowej kolonii może drastycznie odbiegać od populacji wyjściowej.

Podsumowując, częstość alleli w puli genowej populacji zmienia się pod wpływem pięciu głównych czynników:

1. **Doboru naturalnego** – jedynego mechanizmu systematycznie prowadzącego do powstawania adaptacji.
2. **Dryfu genetycznego** – losowych wahań częstości alleli silnych w małych populacjach.
3. **Mutacji** – powstawania nowych alleli (tempo pojedynczej mutacji jest niskie, ale w długim czasie kluczowe).
4. **Przepływu genów (migracji)** – wymiany alleli między populacjami przez imigrację i emigrację osobników.
5. **Nielosowego kojarzenia** – w tym doboru płciowego oraz kojarzenia krewniaczego, które zmienia częstość genotypów.

```scene
model: biologia/losowa-proba
title: Jak silnie przypadek zmienia małą i dużą próbę?
experiment: Wylosuj po 20 prób dla każdej wielkości. Na wykresie wyniki mogą się nakładać. Porównaj rozrzut punktów wokół 50%. Czy większa próba zawsze daje dokładnie połowę?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    label: Kopie w próbie
    type: choice
    options:
      - label: "4"
        value: 0
      - label: "20"
        value: 1
      - label: "100"
        value: 2
    value: 0
steps:
  - title: Każda kopia ma równe szanse
    text: Wyjściowo połowa kopii allelu jest złota, połowa niebieska. Każde losowanie jest niezależne, jak rzut monetą. Wylosuj cztery kopie. Jak duży skok daje zmiana jednej?
    state:
      wartosc: 0
  - title: Zwiększ próbę
    text: Nadal losujesz z tej samej puli. Przy 20 kopiach jedna odpowiada już tylko 5 punktom procentowym. Każdy rząd zbiera wyniki dla jednej wielkości próby. Biały punkt pokazuje ostatni odsetek złotych, pozostałe punkty są żółte.
    state:
      wartosc: 1
  - title: Szukaj rozrzutu
    text: Przy stu kopiach pojedyncze odstępstwa częściej się równoważą. Porównaj rozrzut z małą próbą. Takie różnice między pokoleniami są podstawą dryfu. Każda próba zaczyna się od tej samej puli.
    state:
      wartosc: 2
```

## Zadanie do samodzielnego sprawdzenia

```reveal
title: 'Zadanie maturalne: Dlaczego po pożarze na wyspie zniknął allel odporności?'
prompt: 'Na niewielkiej wyspie żyła izolowana populacja $60$ gryzoni, wśród których $10\%$ osobników posiadało rzadki allel odporności na pewnego pasożyta. W wyniku nagłego osunięcia skarpy zginęło $50$ przypadkowych osobników, w tym wszyscy nosiciele tego allelu. Nazwij mechanizm ewolucyjny, który doprowadził do utraty allelu, i wyjaśnij, dlaczego nie był to dobór naturalny.'
hint: 'Zwróć uwagę na małą liczebność populacji po katastrofie oraz na to, czy przeżycie osunięcia skarpy zależało od posiadania allelu odporności na pasożyta.'
steps:
  - label: 'Identyfikacja zjawiska w populacji'
    eq: 'N_0 = 60 \longrightarrow N_1 = 10'
    op: 'Gwałtowne, losowe zmniejszenie liczebności populacji'
    why: 'Katastrofa geologiczna zmniejszyła populację sześciokrotnie – to klasyczny przykład **efektu wąskiego gardła**, będącego szczególnym przypadkiem **dryfu genetycznego**.'
  - label: 'Ocena roli wartości adaptacyjnej cechy'
    eq: '\text{Przeżycie osunięcia} \perp \text{odporność na pasożyta}'
    op: 'Brak związku między fenotypem a przeżyciem katastrofy'
    why: 'Dobór naturalny zachodzi wyłącznie wtedy, gdy cecha zwiększa lub zmniejsza szansę przeżycia i rozrodu w danych warunkach. Tutaj zginęli losowi osobniki niezależnie od genotypu.'
final: '\text{Mechanizm: dryf genetyczny (efekt wąskiego gardła)}'
result: 'Mechanizmem odpowiedzialnym za utratę allelu był **dryf genetyczny (efekt wąskiego gardła)**. Nie zadziałał dobór naturalny, ponieważ osunięcie skarpy wyeliminowało osobniki losowo, bez związku z ich przystosowaniem.'
```

## Sprawdź się

```quiz
title: Sprawdź się – dowody ewolucji, dobór i dryf genetyczny
questions:
  - question: 'Który zestaw narządów stanowi przykład narządów homologicznych, świadczących o pochodzeniu od wspólnego przodka?'
    options:
      - text: 'Skrzydło nietoperza, płetwa piersiowa wieloryba i kończyna przednia konia.'
        correct: true
      - text: 'Skrzydło motyla, skrzydło gołębia i skrzydło nietoperza.'
        feedback: 'Skrzydło owada ma całkowicie odmienne pochodzenie ewolucyjne i budowę niż skrzydło kręgowca – to narządy analogiczne.'
      - text: 'Oko głowonoga i oko ssaka.'
        feedback: 'Oczy głowonogów i kręgowców powstały niezależnie i są przykładem ewolucji zbieżnej (analogii).'
    explanation: 'Kończyny przednie wszystkich ssaków realizują ten sam plan budowy kończyny pięciopalczastej odziedziczony po wspólnym przodku, choć pełnią różne funkcje.'
  - question: 'W pewnej populacji ptaków samice składające bardzo mało jaj (1–2) zostawiają niewielu potomków, a samice składające bardzo dużo jaj (9–10) nie są w stanie wykarmić piskląt. Największy sukces rozrodczy osiągają ptaki składające 4–5 jaj. Jaki rodzaj doboru działa na tę cechę?'
    options:
      - text: 'Dobór stabilizujący.'
        correct: true
      - text: 'Dobór kierunkowy.'
        feedback: 'Dobór kierunkowy faworyzowałby jeden ze skrajnych wariantów i stale przesuwał średnią liczbę jaj w górę albo w dół.'
      - text: 'Dobór różnicujący.'
        feedback: 'Dobór różnicujący faworyzowałby jednocześnie bardzo małe i bardzo duże lęgi kosztem pośrednich.'
    explanation: 'Eliminacja skrajności przy faworyzowaniu wartości pośrednich (4–5 jaj) to klasyczny dobór stabilizujący.'
  - question: 'W jakich warunkach dryf genetyczny wywołuje najsilniejsze zmiany częstości alleli?'
    options:
      - text: 'W małych, izolowanych populacjach bez napływu genów z zewnątrz.'
        correct: true
      - text: 'W bardzo dużych populacjach o intensywnej migracji osobników.'
        feedback: 'Duża liczebność i migracje stabilizują częstości alleli i osłabiają działanie przypadku.'
      - text: 'Wyłącznie wtedy, gdy nowy allel daje ogromną przewagę w walce o pokarm.'
        feedback: 'Zmiany wynikające z przewagi przystosowawczej to efekt doboru naturalnego, a nie dryfu genetycznego.'
    explanation: 'Dryf genetyczny ma charakter losowy, a błędy próby statystycznej są największe właśnie w nielicznych populacjach.'
  - question: 'Dlaczego twierdzenie „bakterie zmutowały, aby obronić się przed podanym antybiotykiem” jest błędne merytorycznie?'
    options:
      - text: 'Mutacje powstają losowo przed kontaktem z lekiem, a antybiotyk jedynie selekcjonuje istniejące już warianty oporne.'
        correct: true
      - text: 'Bakterie nie posiadają DNA i nie mogą ulegać żadnym mutacjom.'
        feedback: 'Bakterie posiadają kolisty DNA (genofor) i plazmidy, w których regularnie zachodzą mutacje.'
      - text: 'Antybiotyki działają wyłącznie na wirusy, więc nie wywierają presji selekcyjnej na bakterie.'
        feedback: 'Antybiotyki działają na bakterie, a nie na wirusy.'
    explanation: 'Zmienność mutacyjna jest bezkierunkowa; kierunek nadaje dopiero dobór naturalny eliminujący komórki wrażliwe.'
```

## Podsumowanie

- Dowody ewolucji obejmują źródła **bezpośrednie** (skamieniałości, formy przejściowe, relikty) oraz **pośrednie** (narządy homologiczne i szczątkowe, embriologia, biogeografia i porównanie sekwencji DNA oraz białek).
- Na **drzewie filogenetycznym** o stopniu pokrewieństwa decyduje położenie ostatniego wspólnego węzła, a nie sąsiedztwo nazw na krawędzi rysunku.
- Surowcem dla ewolucji jest dziedziczna **zmienność genetyczna** (mutacyjna i rekombinacyjna), natomiast niedziedziczna zmienność środowiskowa nie zmienia puli genowej.
- **Dobór naturalny** (stabilizujący, kierunkowy, różnicujący) prowadzi do utrwalania adaptacji, podczas gdy **dryf genetyczny** (efekt wąskiego gardła i założyciela) zmienia częstość alleli losowo, najsilniej w małych populacjach.
- Częstość alleli w populacji kształtują wspólnie: dobór naturalny, dryf genetyczny, mutacje, przepływ genów (migracje) oraz nielosowe kojarzenie.
