---
title: "Ekologia populacji, metapopulacje i zależności międzygatunkowe"
requirements: ["XVII.2.1", "XVII.2.2", "XVII.3.1", "XVII.3.2", "XVII.3.3", "XVII.3.4", "XVII.3.5"]
minutes: 50
status: recenzja
goals:
  - scharakteryzujesz cechy populacji (liczebność, zagęszczenie, strukturę przestrzenną, wiekową i płciową) oraz odróżnisz wzrost wykładniczy od logistycznego,
  - wyjaśnisz teorię metapopulacji i znaczenie migracji w przepływie genów dla przetrwania gatunku,
  - porównasz zależności nieantagonistyczne (mutualizm obligatoryjny i fakultatywny, komensalizm) oraz antagonistyczne (konkurencja, drapieżnictwo, pasożytnictwo, roślinożerność),
  - wyjaśnisz cykliczne wahania w układzie drapieżnik – ofiara oraz zestawisz adaptacje zdobywania pokarmu i obrony.
keywords: [populacja, zagęszczenie, struktura przestrzenna, struktura wiekowa, pojemność środowiska, metapopulacja, korytarz ekologiczny, mutualizm obligatoryjny, mutualizm fakultatywny, komensalizm, konkurencja, zasada Gausego, drapieżnictwo, pasożytnictwo, roślinożerność, mimikra]
---

## Co łączy rozdrobniony las, stado wilków i kolonię rzęsy na stawie?

Kiedy autostrada lub rozległe pola uprawne rozcinają puszczę na kilka mniejszych fragmentów, sarny, wilki i żaby nie znikają natychmiast. Zamiast jednej zwartej grupy powstaje sieć mniejszych skupisk, a przejścia dla zwierząt nad drogami stają się warunkiem ich przetrwania.

Zrozumienie dynamiki populacji i sieci powiązań między gatunkami pozwala planować korytarze ekologiczne, racjonalnie chronić gatunki zagrożone i przewidywać skutki biologicznego zwalczania szkodników. Ta lekcja otwiera także drogę do analizy nisz ekologicznych, przepływu energii w ekosystemach oraz ochrony bioróżnorodności.

```recap
title: 'Zanim zaczniesz – szybkie przypomnienie populacji, dryfu i oddziaływań'
prompt: 'Ekologia populacji rozwija pojęcia struktury grupy, przepływu genów oraz bilansu zysków i strat między gatunkami.'
tabs:
  - label: Podstawowe cechy populacji
    text: 'Populacja to zbiór osobników tego samego gatunku żyjących na określonym obszarze w tym samym czasie i mogących się ze sobą krzyżować.'
    link: /lekcja/pp2025-sp-8-biologia/cechy-populacji-i-prognozy
    linkLabel: Cechy populacji i prognozy liczebności
  - label: Dryf genetyczny i przepływ genów
    text: 'Małe, izolowane populacje szybko tracą zmienność genetyczną przez dryf, natomiast migracje między płatami podtrzymują przepływ genów.'
    link: /lekcja/pp2026-lo-4-biologia-rozszerzony/dowody-ewolucji-dobor-naturalny-i-dryf-genetyczny
    linkLabel: Dowody ewolucji, dobór naturalny i dryf genetyczny
  - label: Zależności w ekosystemie
    text: 'Oddziaływania między gatunkami dzielimy według bilansu zysków ($+$), strat ($-$) i obojętności ($0$) na antagonistyczne i nieantagonistyczne.'
    link: /lekcja/pp2025-sp-8-biologia/ekosystem-i-oddzialywania
    linkLabel: Ekosystem i oddziaływania między gatunkami
  - label: Symbioza roślin z bakteriami i grzybami
    text: 'Mikoryza oraz symbioza bobowatych z bakteriami brodawkowymi to klasyczne przykłady ścisłej współpracy przynoszącej korzyść obu partnerom.'
    link: /lekcja/pp2026-lo-2-biologia-rozszerzony/odzywianie-mineralne-mikoryza-i-symbioza-roslin
    linkLabel: Odżywianie mineralne, mikoryza i symbioza roślin
```

## Cechy populacji i granice jej wzrostu

**Populacja** to zbiór osobników jednego gatunku żyjących na określonym obszarze w tym samym czasie i mogących się krzyżować – nie myl jej z **biocenozą**, która obejmuje wszystkie różne gatunki zamieszkujące dany ekosystem. Każdą populację opisujemy za pomocą pięciu podstawowych cech mierzalnych w terenie:

- **Liczebność ($N$):** całkowita liczba osobników w populacji.
- **Zagęszczenie:** liczba osobników przypadająca na jednostkę powierzchni lub objętości (np. $12\text{ sosen}/\text{ar}$ albo $200\text{ rozwielitek}/\text{dm}^3$ wody) – nie jest tożsame z liczebnością, bo taka sama grupa na mniejszym terenie ma większe zagęszczenie.
- **Struktura przestrzenna:** określa rozmieszczenie osobników w terenie. Najczęstsza w naturze jest struktura **skupiskowa** (stada zwierząt, kępy roślin na żyznych płatach). Struktura **równomierna** wynika z silnej konkurencji lub terytorializmu (gniazda ptaków kolonialnych, krzewy na pustyni), a rzadka struktura **losowa** pojawia się w jednorodnym środowisku bez silnych interakcji.
- **Struktura wiekowa:** udział osobników w wieku przedrozrodczym, rozrodczym i porozrodczym. Przewaga młodych oznacza populację **rosnącą (progresywną)**, równowaga grup – **ustabilizowaną**, a przewaga starych – **wymierającą (regresywną)**.
- **Struktura płciowa:** stosunek liczby samic do samców, kluczowy dla tempa rozrodu (szczególnie ważna jest liczba zdolnych do rozrodu samic).

Zmiany liczebności populacji w czasie zależą od bilansu czterech procesów: **rozrodczości** i **imigracji** (które dodają osobniki) oraz **śmiertelności** i **emigracji** (które je ujmują). **Rozrodczość** to rzeczywista liczba nowych osobników pojawiających się w populacji w jednostce czasu – nie należy jej mylić z **potencjałem rozrodczym**, czyli maksymalną teoretyczną zdolnością gatunku do wydawania potomstwa. **Śmiertelność** oznacza natomiast liczbę osobników ginących w populacji w jednostce czasu wskutek starości, chorób, drapieżnictwa lub niekorzystnych warunków.

Przy nieograniczonych zasobach przewaga rozrodczości nad śmiertelnością wywołuje wzrost według **krzywej wykładniczej (krzywej J)**, w którym liczebność podwaja się w stałych odstępach czasu. W przyrodzie wzrost ten napotyka jednak **opór środowiska** (ograniczenia pokarmu, przestrzeni, choroby i drapieżniki). Liczebność wyhamowuje wtedy na poziomie **pojemności środowiska ($K$)** – maksymalnej wielkości populacji, jaką dany teren może trwale utrzymać – i przyjmuje kształt **krzywej logistycznej (krzywej S)**.

Zobacz w symulacji z rzęsą wodną różnicę między nieograniczonym wzrostem wykładniczym a wzrostem ograniczonym pojemnością środowiska.

```scene
model: biologia/wzrost-populacji
title: Wzrost wykładniczy (krzywa J) a wzrost logistyczny (krzywa S)
caption: 'Przełącz opór środowiska i przesuwaj suwak dni. Zauważ, jak w modelu wykładniczym połowa stawu zarasta dopiero przedostatniego dnia, a opór środowiska wyhamowuje wzrost na poziomie pojemności K.'
height: 450
start: steps
params: { dzien: 10, dni: 20, odtwarzaj: false, liniowy: false, opor: false }
controls:
  - { id: dzien, label: Dzień obserwacji, type: slider, min: 0, max: 20, step: 1, value: 10 }
  - { id: opor, label: Opór środowiska (krzywa S), type: toggle, value: false }
  - { id: liniowy, label: Porównaj ze wzrostem liniowym, type: toggle, value: false }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
steps:
  - title: Wzrost wykładniczy – złudny spokój pierwszych dni
    text: 'Gdy rzęsa podwaja powierzchnię każdego dnia, jeszcze w $10.$ dniu zajmuje zaledwie ok. $6\%$ stawu. W kolejnych dniach przyrost gwałtownie przyspiesza (krzywa J).'
    focus: krzywa-j
    state: { dzien: 10, dni: 14, odtwarzaj: false, liniowy: false, opor: false }
  - title: Dzień 13 – połowa stawu tuż przed pełnym zarośnięciem
    text: 'Przy podwajaniu co dobę połowa powierzchni stawu zostaje zajęta dopiero w $13.$ dniu, zaledwie jeden dzień przed całkowitym pokryciem ($100\%$).'
    focus: polowa
    state: { dzien: 13, dni: 14, odtwarzaj: false, liniowy: true, opor: false }
  - title: Opór środowiska – krzywa logistyczna (S) i pojemność K
    text: 'W rzeczywistym stawie brak wolnej powierzchni i soli mineralnych stopniowo spowalnia podziały. Liczebność stabilizuje się przy granicy pojemności środowiska $K$.'
    focus: pojemnosc
    state: { dzien: 18, dni: 20, odtwarzaj: false, liniowy: false, opor: true }
parts:
  - id: staw
    name: Powierzchnia stawu z rzęsą
    text: 'Obrazuje fizyczną przestrzeń zajmowaną przez rosnącą populację.'
  - id: odczyt
    name: Odczyt liczbowy
    text: 'Pokazuje dzień, aktualne pokrycie stawu i dobowy przyrost.'
  - id: wykres
    name: Wykres liczebności N(t)
    text: 'Przedstawia przebieg zmian wielkości populacji w czasie.'
  - id: krzywa-j
    name: Krzywa wzrostu populacji
    text: 'Krzywa J (wykładnicza) bez ograniczeń lub krzywa S (logistyczna) z oporem środowiska.'
  - id: liniowy
    name: Odniesienie liniowe
    text: 'Pokazuje stały przyrost dobowy dla porównania z tempem wykładniczym.'
  - id: pojemnosc
    name: Pojemność środowiska (K)
    text: 'Maksymalna liczebność populacji, jaką dane środowisko może trwale utrzymać.'
  - id: polowa
    name: Poziom 50% zasobu
    text: 'Wskazuje moment zajęcia połowy dostępnej przestrzeni.'
```

## Teoria metapopulacji i rola migracji

W rzeczywistym krajobrazie środowisko rzadko bywa jednolite. Odpowiednie płaty siedlisk (np. śródpolne oczka wodne dla płazów, stare bory dla dzięciołów czy łąki dla motyli) są oddzielone terenami niekorzystnymi, takimi jak pola uprawne, drogi i osiedla.

**Metapopulacja** to zbiór lokalnych populacji tego samego gatunku zamieszkujących oddzielne płaty siedlisk, ale **powiązanych okresową migracją osobników** – nie jest to ani jedna szczelnie odizolowana grupa, ani zbiorowisko różnych gatunków. Nawet jeśli pojedyncza subpopulacja lokalnie wyginie (np. wskutek suszy, choroby lub lokalnego pożaru), pusty płat może zostać ponownie zasiedlony (**rekolonizacja**) przez imigrantów z sąsiednich płatów.

**Korytarze ekologiczne** (pasy naturalnych siedlisk i przejścia nad drogami umożliwiające migrację zwierząt) oraz sama wymiana osobników pełnią dwie kluczowe funkcje dla przetrwania całego gatunku:

1. **Ratują puste lub słabnące płaty** przed trwałym wyginięciem (efekt ratunkowy i rekolonizacja).
2. **Podtrzymują przepływ genów między subpopulacjami**, co zapobiega utracie zmienności genetycznej przez dryf genetyczny oraz chroni małe grupy przed negatywnymi skutkami chowu wsobnego (kojarzenia blisko spokrewnionych osobników).

```scene
model: biologia/wyspy-siedlisk
title: Czy po wymarciu populacji wystarczy zachować siedlisko?
experiment: Zostań w widoku „Później”. Otwórz i zamknij korytarz. Skąd pochodzi para osobników w środkowym siedlisku?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    label: Chwila
    type: choice
    options:
      - label: Przed
        value: 0
      - label: Po wymarciu
        value: 1
      - label: Później
        value: 2
    value: 0
  - id: korytarz
    label: Połącz siedliska
    type: toggle
    value: false
steps:
  - title: Trzy płaty
    text: Każda wyspa jest odpowiednim siedliskiem. Dwa osobniki w lewym płacie oznaczyliśmy na niebiesko. To one mogą dotrzeć do środkowego płata.
    state:
      wartosc: 0
  - title: Wymarcie w jednym płacie
    text: Środkowa populacja zanikła. Miejsce dalej się nadaje. Włącz połączenie i przewidź, czy samo pojawienie się drogi oznacza już powrót populacji.
    state:
      wartosc: 1
  - title: Dwa scenariusze
    text: Porównaj wynik z korytarzem i bez niego. Zakładamy, że osobniki nie pokonują bariery poza korytarzem. Pokazany powrót to jedna z możliwości. W naturze sama droga nie gwarantuje zasiedlenia.
    state:
      wartosc: 2
```

## Zależności nieantagonistyczne i antagonistyczne między gatunkami

W biocenozie populacje różnych gatunków nieustannie na siebie oddziałują. Klasyfikujemy je według bilansu korzyści ($+$), strat ($-$) lub neutralności ($0$):

**Zależności nieantagonistyczne** (żadna ze stron nie ponosi straty):

- **Mutualizm obligatoryjny (symbioza ścisła, $+/+$):** oba gatunki czerpią korzyści i nie potrafią bez siebie przetrwać w naturze. Przykłady to grzyb i glon tworzące porost, bakterie brodawkowe (*Rhizobium*) i rośliny bobowate oraz wiciowce w jelicie termitów trawiące celulozę.
- **Mutualizm fakultatywny (protokooperacja, $+/+$):** współpraca jest korzystna dla obu stron, lecz każdy partner potrafi żyć samodzielnie, co odróżnia ją od symbiozy ścisłej. Przykładem jest ukwiał na muszli raka pustelnika, pszczoła zapylająca różne gatunki kwiatów oraz bąkojad wyjadający pasożyty ze skóry bawoła.
- **Komensalizm ($+/0$):** jeden gatunek odnosi korzyść (transport, schronienie, resztki pokarmu), a dla drugiego relacja jest obojętna – nie myl go z mutualizmem (gdzie zyskują obie strony) ani z pasożytnictwem (gdzie gospodarz traci). Przykłady to ryba remora podróżująca z rekinem, epifity rosnące na konarach drzew oraz hieny korzystające z resztek zdobyczy większych drapieżników.

**Zależności antagonistyczne** (co najmniej jedna strona ponosi stratę):

- **Konkurencja ($-/-$):** rywalizacja o ten sam ograniczony zasób (pokarm, światło, wodę, terytorium, partnera), która obniża kondycję obu stron, a nie tylko słabszego rywala. **Konkurencja wewnątrzgatunkowa** (w obrębie jednego gatunku) jest najsilniejsza, bo osobniki mają identyczne nisze – prowadzi do terytorializmu, hierarchii i regulacji zagęszczenia. **Konkurencja międzygatunkowa** prowadzi do wyparcia słabszego konkurenta (**zasada wypierania konkurencyjnego Gausego**) albo do **rozdzielenia nisz** (zawężenia niszy podstawowej do niszy realizowanej).
- **Drapieżnictwo ($+/-$):** drapieżnik szybko zabija i zjada wiele ofiar w ciągu życia.
- **Pasożytnictwo ($+/-$):** pasożyt żyje kosztem jednego lub kilku żywicieli i zwykle nie zabija ich od razu, co odróżnia go od drapieżnika – potrzebuje żywego gospodarza do przetrwania i rozrodu.
- **Roślinożerność ($+/-$):** roślinożerca zjada całą roślinę lub jej organy (liście, pędy, nasiona), obniżając jej przyrost lub sukces rozrodczy.

### Dynamika w układzie drapieżnik – ofiara

Liczebności populacji drapieżnika i ofiary są ze sobą ściśle sprzężone na zasadzie **sprzężenia zwrotnego ujemnego**, co tworzy przesunięte w fazie wahania (model Lotki–Volterry). Gdy rośnie liczebność ofiar (np. zajęcy lub jeleni), drapieżniki mają pod dostatkiem pokarmu i z pewnym opóźnieniem ich liczebność również wzrasta. Liczne drapieżniki intensywnie redukują liczbę ofiar; brak pokarmu powoduje wtedy spadek liczebności drapieżników, po którym populacja ofiar znów się odbudowuje.

Przeanalizuj wszystkie sześć głównych typów oddziaływań międzygatunkowych oraz wykres cyklicznych wahań wilków i jeleni w interaktywnej scenie.

```scene
model: biologia/oddzialywania-miedzygatunkowe
title: Bilans oddziaływań międzygatunkowych i cykl drapieżnik – ofiara
caption: 'Przełączaj pary organizmów, aby porównać bilans korzyści i strat (+ / – / 0). W widoku drapieżnictwa obserwuj na wykresie opóźnienie szczytu liczebności wilków względem jeleni.'
height: 470
start: steps
params: { para: drapieznictwo, czas: 30, ukryj: false, odtwarzaj: false }
controls:
  - id: para
    label: Rodzaj oddziaływania
    type: choice
    value: drapieznictwo
    options:
      - { value: mutualizm, label: mutualizm (+/+) }
      - { value: komensalizm, label: komensalizm (+/0) }
      - { value: konkurencja, label: konkurencja (–/–) }
      - { value: drapieznictwo, label: drapieżnictwo (+/–) }
      - { value: roslinozernosc, label: roślinożerność (+/–) }
      - { value: pasozytnictwo, label: pasożytnictwo (+/–) }
  - { id: czas, label: Lata obserwacji (wykres), type: slider, min: 0, max: 30, step: 1, value: 30 }
steps:
  - title: Mutualizm (+/+) – obustronna korzyść
    text: 'Pszczoła zdobywa nektar i pyłek, a kwiat jabłoni zostaje zapylony. Brak minusa zalicza tę relację do oddziaływań nieantagonistycznych.'
    focus: przeplyw
    state: { para: mutualizm, ukryj: false }
  - title: Komensalizm (+/0) – korzyść bez szkody dla partnera
    text: 'Remora zyskuje transport i resztki pokarmu, podczas gdy dla rekina jej obecność jest praktycznie obojętna.'
    focus: znaki
    state: { para: komensalizm, ukryj: false }
  - title: Konkurencja (–/–) – oba gatunki ponoszą koszt
    text: 'Lis i myszołów polują na te same norniki. Obecność konkurenta zmniejsza ilość dostępnego pokarmu i zwiększa wydatek energetyczny obu drapieżników.'
    focus: grupy
    state: { para: konkurencja, ukryj: false }
  - title: Drapieżnictwo (+/–) – przesunięte cykle liczebności
    text: 'Na wykresie w układzie wilk – jeleń szczyt liczebności drapieżników pojawia się ok. $2$ lata po szczycie liczebności ofiar. Oba gatunki wzajemnie regulują swoją liczebność.'
    focus: wykres
    state: { para: drapieznictwo, czas: 30, ukryj: false }
parts:
  - id: organizm-a
    name: Pierwszy gatunek w relacji
    text: 'Przedstawia rolę oraz konsekwencje oddziaływania dla pierwszego partnera.'
  - id: organizm-b
    name: Drugi gatunek w relacji
    text: 'Przedstawia konsekwencje oddziaływania dla drugiego partnera.'
  - id: znaki
    name: Bilans znaków (+ / – / 0)
    text: 'Określa, czy oddziaływanie jest korzystne, szkodliwe czy obojętne dla każdej ze stron.'
  - id: przeplyw
    name: Przedmiot oddziaływania
    text: 'Pokazuje zasób (pokarm, nektar, krew, transport) przekazywany lub dzielony między gatunkami.'
  - id: grupy
    name: Podział na oddziaływania antagonistyczne i nieantagonistyczne
    text: 'Wystarczy jeden znak minus, aby relację zaklasyfikować jako antagonistyczną.'
  - id: wykres
    name: Wykres oscylacji drapieżnik – ofiara
    text: 'Obrazuje cykliczne, przesunięte w czasie wahania liczebności ofiar i drapieżników.'
```

## Ewolucyjny wyścig zbrojeń: adaptacje ataku i obrony

Wieloletnie oddziaływanie między zjadającymi a zjadanymi napędza **koewolucję** – wzajemne dopasowywanie się adaptacji zdobywania pokarmu oraz mechanizmów obronnych.

| Układ | Adaptacje do zdobywania pokarmu | Adaptacje obronne |
| :--- | :--- | :--- |
| **Drapieżnik – ofiara** | Wyostrzone zmysły, szybkość i zwinność, ostre kły i pazury, jad, pułapki (sieci pajęcze), kamuflaż, polowanie zespołowe | Ubarwienie maskujące (kamuflaż), upodobnienie do tła (np. patyczak), ubarwienie ostrzegawcze (aposematyczne), **mimikra** (np. nieszkodliwy bzyg udający osę – mimikra batesowska; wspólny wzór gatunków trujących – mimikra müllerowska), pancerze, kolce, życie w stadzie, szybka ucieczka |
| **Pasożyt – żywiciel** | Narządy czepne (przyssawki, haczyki), odporny oskórek, ogromna płodność, uproszczone zmysły, antykoagulanty w ślinie (kleszcz, pijawka) | Bariery anatomiczne (skóra, błony śluzowe), reakcje odpornościowe, zachowania higieniczne (iskanie, kąpiele pyłowe) |
| **Roślinożerca – roślina** | Szerokie zęby trzonowe, długi przewód pokarmowy, symbionty trawiące celulozę (np. w żwaczu przeżuwaczy), wyspecjalizowane aparaty gębowe | Obrona mechaniczna (kolce, ciernie, włoski parzące, krzemionka w trawach) oraz chemiczna (alkaloidy, garbniki, glikozydy, żywice) |

## Zadanie do samodzielnego sprawdzenia

```reveal
title: 'Zadanie maturalne: Skutki przerwania korytarza ekologicznego w metapopulacji'
prompt: 'Na rozległym obszarze rolniczym zachowały się cztery niewielkie torfowiska zamieszkane przez zagrożony gatunek motyla. W wyniku budowy szerokiego węzła drogowego bez przejść dla zwierząt jedno ze skrajnych torfowisk zostało całkowicie odcięte od pozostałych trzech. Wyjaśnij dwa niezależne mechanizmy biologiczne, przez które odizolowana subpopulacja jest znacznie bardziej narażona na wyginięcie.'
hint: 'Pomyśl osobno o czynnikach genetycznych w małej, izolowanej grupie oraz o tym, co stanie się po lokalnej suszy lub chłodnej wiośnie.'
steps:
  - label: 'Skutek 1 – brak przepływu genów i spadek zmienności'
    eq: '\text{Brak migracji} \longrightarrow \text{silny dryf genetyczny + chów wsobny}'
    op: 'Konsekwencje genetyczne izolacji małej subpopulacji'
    why: 'Bez napływu nowych alleli z sąsiednich płatów rośnie homozygotyczność (chów wsobny), ujawniają się szkodliwe allele recesywne, a populacja traci zdolność adaptacji do zmian środowiska.'
  - label: 'Skutek 2 – brak możliwości rekolonizacji po lokalnym załamaniu'
    eq: '\text{Lokalna katastrofa} + \text{brak imigrantów} \longrightarrow \text{trwałe wymarcie płata}'
    op: 'Konsekwencje demograficzne w teorii metapopulacji'
    why: 'Gdy pojedyncza susza lub pasożyt zniszczy motyle na odciętym torfowisku, osobniki z sąsiednich torfowisk nie mogą dotrzeć na pusty płat i odtworzyć populacji.'
final: '\text{1) Utrata zmienności genetycznej (dryf, chów wsobny); 2) Brak rekolonizacji po lokalnym wymarciu}'
result: 'Odcięcie płata siedliska wstrzymuje **przepływ genów** (prowadząc do dryfu genetycznego i chowu wsobnego) oraz uniemożliwia **rekolonizację** (efekt ratunkowy) po losowym spadku liczebności.'
```

## Sprawdź się

```quiz
title: Sprawdź się – populacje, metapopulacje i zależności międzygatunkowe
questions:
  - question: 'Dwa gatunki pantofelków hodowane osobno w pożywce osiągały wysoką liczebność. Gdy umieszczono je razem w jednym naczyniu ze wspólnym pokarmem, po dwóch tygodniach przetrwał wyłącznie jeden gatunek. Jaką zależność i jaką regułę ilustruje to doświadczenie?'
    options:
      - text: 'Konkurencję międzygatunkową oraz zasadę wypierania konkurencyjnego Gausego.'
        correct: true
      - text: 'Mutualizm obligatoryjny oraz prawo tolerancji Shelforda.'
        feedback: 'W mutualizmie oba gatunki odnosiłyby korzyść i rosły lepiej razem niż osobno.'
      - text: 'Komensalizm oraz krzywą wzrostu wykładniczego.'
        feedback: 'W komensalizmie jeden gatunek zyskuje, a drugi nie ponosi straty – tutaj drugi gatunek całkowicie wyginął.'
    explanation: 'Dwa gatunki o identycznych niszach ekologicznych nie mogą trwale współistnieć w tym samym miejscu – silniejszy konkurent wypiera słabszego (zasada Gausego).'
  - question: 'Która z wymienionych par stanowi przykład mutualizmu obligatoryjnego (ścisłej symbiozy)?'
    options:
      - text: 'Termity oraz zasiedlające ich jelito wiciowce wytwarzające enzymy trawiące celulozę.'
        correct: true
      - text: 'Ryba remora przyczepiająca się do ciała rekina.'
        feedback: 'Relacja remory i rekina to komensalizm (+/0).'
      - text: 'Ukwiał przyczepiony do muszli zamieszkanej przez raka pustelnika.'
        feedback: 'To przykład mutualizmu fakultatywnego (protokooperacji) – oba gatunki potrafią żyć osobno.'
    explanation: 'Bez wiciowców termit nie strawi drewna, a wiciowce nie przeżyją poza środowiskiem jego jelita – zależność jest niezbędna dla obu stron.'
  - question: 'Na wykresie zmian liczebności w układzie ryś – zając zaobserwowano cykliczne szczyty obu populacji. Która zależność czasowa jest prawidłowa?'
    options:
      - text: 'Szczyt liczebności rysi (drapieżników) pojawia się z opóźnieniem po szczycie liczebności zajęcy (ofiar).'
        correct: true
      - text: 'Szczyt liczebności rysi pojawia się zawsze wcześniej niż szczyt liczebności zajęcy.'
        feedback: 'Populacja drapieżnika nie może gwałtownie wzrosnąć, zanim pojawi się nadmiar pokarmu w postaci licznych ofiar.'
      - text: 'Wzrost liczby zajęcy powoduje natychmiastowy spadek liczby rysi do zera.'
        feedback: 'Większa baza pokarmowa poprawia przeżywalność młodych drapieżników i zwiększa ich liczebność.'
    explanation: 'Liczebność drapieżników podąża za zmianami bazy pokarmowej z opóźnieniem wynikającym z czasu rozrodu i dorastania potomstwa.'
  - question: 'Nieszkodliwa muchówka – bzyg prążkowany – ma żółto-czarne pasy bardzo podobne do ubarwienia jadowitej osy. Jak nazywa się ta adaptacja obronna?'
    options:
      - text: 'Mimikra batesowska.'
        correct: true
      - text: 'Mimikra müllerowska.'
        feedback: 'Mimikra müllerowska występuje wtedy, gdy oba upodobnione do siebie gatunki są naprawdę trujące lub jadowite (np. osa i szerszeń).'
      - text: 'Kamuflowanie (ubarwienie maskujące).'
        feedback: 'Żółto-czarne pasy nie ukrywają owada w tle, lecz wyraźnie ostrzegają drapieżnika.'
    explanation: 'W mimikrze batesowskiej bezbronny gatunek naśladuje sygnał ostrzegawczy gatunku groźnego lub niejadalnego.'
```

## Podsumowanie

- Populację charakteryzują: liczebność, zagęszczenie, struktura przestrzenna (skupiskowa, równomierna, losowa), wiekowa i płciowa; opór środowiska zmienia wzrost wykładniczy (krzywa J) w logistyczny (krzywa S) ograniczony pojemnością $K$.
- **Metapopulacja** to sieć lokalnych populacji połączonych migracją – przepływ genów i rekolonizacja chronią gatunek przed wyginięciem w rozdrobnionym krajobrazie.
- Oddziaływania **nieantagonistyczne** to mutualizm obligatoryjny ($+/+$), mutualizm fakultatywny ($+/+$) i komensalizm ($+/0$), a **antagonistyczne** to konkurencja ($-/-$), drapieżnictwo, pasożytnictwo i roślinożerność ($+/-$).
- W układzie drapieżnik – ofiara liczebności falują z opóźnieniem drapieżników względem ofiar, a presja selekcyjna napędza koewolucję adaptacji zdobywania pokarmu i obrony.
