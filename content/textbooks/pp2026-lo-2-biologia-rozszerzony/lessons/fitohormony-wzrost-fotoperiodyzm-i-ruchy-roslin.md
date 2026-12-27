---
title: "Fitohormony, wzrost, fotoperiodyzm oraz tropizmy i nastie"
kind: lekcja
requirements: ["IX.6.1", "IX.6.2", "IX.6.3", "IX.6.4", "IX.7.1", "IX.7.2"]
minutes: 50
status: recenzja
goals:
  - opiszesz budowę nasienia bielmowego oraz zaplanujesz doświadczenia badające czynniki kiełkowania i rolę liścieni w rozwoju siewki,
  - wyjaśnisz działanie głównych fitohormonów – szczególnie auksyn i etylenu – w regulacji wzrostu, dojrzewania i opadania organów,
  - scharakteryzujesz fotoperiodyzm i odróżnisz rośliny dnia długiego, dnia krótkiego oraz neutralne,
  - porównasz tropizmy i nastie, zaplanujesz doświadczenie wykazujące różnice geotropizmu korzenia i pędu oraz wyjaśnisz rolę auksyn w ruchach wzrostowych.
keywords: [nasienie bielmowe, kiełkowanie, liścienie, fitohormony, auksyny, etylen, dominacja wierzchołkowa, fotoperiodyzm, fitochrom, tropizmy, nastie, fototropizm, grawitropizm]
---

## Skąd przewrócona doniczka „wie”, gdzie jest góra, i dlaczego jedno dojrzałe jabłko przyspiesza dojrzewanie całej kiści bananów?

Z regulacją wzrostu roślin stykasz się każdego dnia. Pelargonia na parapecie wygina się ku szybie, zielone banany w torbie z dojrzałym jabłkiem żółkną dwa razy szybciej, a przycięta u szczytu bazylia wypuszcza gęste gałązki boczne. Rośliny nie mają oczu, mózgu, nerwów ani mięśni, lecz precyzyjnie wyczuwają światło, grawitację i długość nocy.

Zrozumienie działania fitohormonów, fotoperiodyzmu oraz ruchów roślin wyjaśnia, jak nieruchomy organizm steruje kiełkowaniem, porą kwitnienia i kierunkiem wzrostu. Tę wiedzę wykorzystasz przy projektowaniu doświadczeń biologicznych, w zrozumieniu nowoczesnego ogrodnictwa i transportu owoców oraz w porównaniu regulacji roślinnej z układem nerwowym i hormonalnym zwierząt.

```recap
title: Zanim zaczniesz – odśwież budowę nasienia, turgor i podstawy kiełkowania
prompt: Zanim przejdziesz do regulacji hormonalnej, fotoperiodyzmu i ruchów roślin, możesz odświeżyć budowę nasienia z poprzedniej lekcji oraz mechanizm turgoru.
tabs:
  - label: Budowa nasienia i powstanie bielma
    text: 'Nasiono okrytonasiennych powstaje z zalążka i składa się z łupiny nasiennej (2n), zarodka (2n) oraz tkanki zapasowej (bielma wtórnego 3n lub liścieni).'
    link: /lekcja/pp2026-lo-2-biologia-rozszerzony/rozmnazanie-roslin-przemiana-pokolen-kwiat-i-nasiono
    linkLabel: Wróć do poprzedniej lekcji o nasionach i owocach
  - label: Turgor i rola ABA w szparkach
    text: 'Zmiany turgoru napędzają szybkie ruchy komórek roślinnych, a kwas abscysynowy (ABA) zamyka szparki w czasie suszy i utrzymuje spoczynek.'
    link: /lekcja/pp2026-lo-2-biologia-rozszerzony/gospodarka-wodna-potencjal-wody-i-szparki
    linkLabel: Wróć do gospodarki wodnej i turgoru
  - label: Kiełkowanie nasion (podstawy)
    text: 'Aby uśpione nasiono rozpoczęło wzrost, potrzebuje przede wszystkim wody (pęcznienie), odpowiedniej temperatury oraz tlenu do oddychania komórkowego.'
    link: /lekcja/pp2025-sp-5-biologia/kielkowanie-nasion
    linkLabel: Wróć do kiełkowania nasion (klasa V)
```

## Budowa nasienia bielmowego, kiełkowanie i rola liścieni

Nasiono to „kapsuła przetrwania” zawierająca młodego sporofita w stanie spoczynku. Pod względem miejsca magazynowania substancji zapasowych dzielimy nasiona na **bielmowe** (np. pszenica, kukurydza, rącznik) oraz **bezbielmowe** (np. fasola, groch). Nasienie bezbielmowe nie jest pozbawione zapasów pokarmowych – podczas dojrzewania bielmo zostało po prostu wchłonięte do grubych, mięsistych liścieni zarodka.

Typowe **nasienie bielmowe** (np. ziarniak kukurydzy lub nasiono rącznika) składa się z trzech głównych części:

1. **Łupina nasienna** – twarda warstwa ochronna (powstała z osłonek zalążka), zabezpieczająca wnętrze przed wysychaniem, urazami i mikroorganizmami; u traw zrośnięta jest z cienką owocnią w ziarniak.
2. **Bielmo** – rozległa tkanka spichrzowa bogata w skrobię, białka (warstwa aleuronowa) i tłuszcze, służąca jako magazyn paliwa na start kiełkowania.
3. **Zarodek** – miniaturowa roślina złożona z **korzenia zarodkowego**, **łodyżki zarodkowej** (część podliścieniowa – hipokotyl i nadliścieniowa – epikotyl), **pączka zarodkowego** oraz jednego (u jednoliściennych, u traw zwanego **tarczką**) albo dwóch **liścieni** (u dwuliściennych).

### Czynniki kiełkowania nasion i plan doświadczenia

Na rozpoczęcie kiełkowania wpływają **czynniki zewnętrzne**: woda (pęcznienie i aktywacja enzymów hydrolitycznych), odpowiednia temperatura, tlen do intensywnego oddychania oraz – u części gatunków, np. sałaty – światło. Ważne są też **czynniki wewnętrzne**: żywotność i dojrzałość zarodka oraz równowaga hormonalna, w której **gibereliny** przerywają spoczynek, a **kwas abscysynowy (ABA)** go utrzymuje.

Przeanalizuj klasyczne czteroszalkowe doświadczenie z kiełkowaniem fasoli i zwróć uwagę na prawidłowy dobór par kontrolnych.

```scene
model: biologia/nasiona-podroz-i-kielkowanie
title: 'Doświadczenie: wpływ wody, światła i temperatury na kiełkowanie nasion fasoli'
caption: 'Przesuwaj suwak dni lub uruchamiaj upływ czasu i przełączaj badany czynnik, aby sprawdzić, które dwie szalki tworzą prawidłową parę kontrolną i badawczą.'
height: 490
start: steps
params: { widok: doswiadczenie, dzien: 7, czynnik: wszystko }
controls:
  - { id: dzien, label: Dzień obserwacji, type: slider, min: 0, max: 7, step: 1, value: 7 }
  - id: czynnik
    label: Badany czynnik (para szalek)
    type: choice
    value: wszystko
    options:
      - { value: wszystko, label: wszystkie szalki }
      - { value: woda, label: 'woda (A – B)' }
      - { value: swiatlo, label: 'światło (A – C)' }
      - { value: temperatura, label: 'temperatura (C – D)' }
steps:
  - title: 'Wpływ wody: porównujemy szalkę A i szalkę B'
    text: 'Obie szalki stoją w świetle i temperaturze $22\ ^\circ\text{C}$, różnią się wyłącznie obecnością wody. Nasiona w mokrej szalce A pęcznieją i kiełkują, a w suchej B pozostają w spoczynku.'
    focus: szalka-b
    state: { widok: doswiadczenie, dzien: 7, czynnik: woda }
  - title: 'Wpływ światła: porównujemy szalkę A i szalkę C'
    text: 'Nasiona fasoli kiełkują równie sprawnie w świetle (A), jak i w ciemnej szafce (C). W ciemności siewki są jednak blade i silnie wydłużone (**etiolacja**), bo nie syntetyzują chlorofilu.'
    focus: szalka-c
    state: { widok: doswiadczenie, dzien: 7, czynnik: swiatlo }
  - title: 'Wpływ temperatury: dlaczego porównujemy C i D, a NIE A i D?'
    text: 'W lodówce (D: $4\ ^\circ\text{C}$) jest ciemno! Aby zmieniać wyłącznie jedną zmienną (temperaturę), próbą kontrolną dla lodówki musi być ciemna, ciepła szalka C ($22\ ^\circ\text{C}$). Chłód hamuje enzymy i zatrzymuje kiełkowanie.'
    focus: szalka-d
    state: { widok: doswiadczenie, dzien: 7, czynnik: temperatura }
parts:
  - id: szalka-a
    name: 'Szalka A (mokra, 22 °C, światło)'
    text: 'Pełne, szybkie kiełkowanie i zdrowe zielone siewki; próba kontrolna dla wody i światła.'
  - id: szalka-b
    name: 'Szalka B (sucha, 22 °C, światło)'
    text: 'Brak wody uniemożliwia pęcznienie i aktywację enzymów – nasiona nie kiełkują.'
  - id: szalka-c
    name: 'Szalka C (mokra, 22 °C, ciemność)'
    text: 'Nasiona fasoli kiełkują bez światła, lecz siewki są wyblakłe i wydłużone (etiolowane); próba kontrolna dla lodówki.'
  - id: szalka-d
    name: 'Szalka D (mokra, 4 °C, ciemność)'
    text: 'Nasiona pęcznieją od wody, lecz niska temperatura blokuje aktywność enzymów – brak kiełkowania.'
  - id: licznik
    name: Licznik dni
    text: 'Kolejne doby obserwacji od pęcznienia łupiny po pojawienie się korzenia i pędu.'
```

### Doświadczenie: rola liścieni we wzroście i rozwoju siewki

Gdy z nasienia fasoli wyłania się młoda siewka (kiełkowanie nadziemne – **epigeiczne**, w przeciwieństwie do podziemnego kiełkowania grochu – **hipogeicznego**), liścienie zostają wyniesione nad glebę. Jak wykazać ich znaczenie dla młodej rośliny?

- **Problem badawczy:** W jaki sposób usunięcie jednego lub obu liścieni wpływa na tempo wzrostu i przeżywalność młodej siewki fasoli?
- **Hipoteza:** Liścienie są głównym źródłem substancji zapasowych (a po zazielenieniu także wstępnej fotosyntezy), więc ich usunięcie silnie spowolni lub zatrzyma wzrost siewki.
- **Przebieg (3 grupy po 10 jednakowych siewek fasoli tuż po rozłożeniu liścieni):**
  - **Grupa I (próba kontrolna):** siewki z zachowanymi obydwoma liścieniami.
  - **Grupa II (próba badawcza 1):** ostrożnie odcięto jeden liścień.
  - **Grupa III (próba badawcza 2):** ostrożnie odcięto oba liścienie (przed rozwinięciem pierwszych liści właściwych).
- **Wynik i wniosek:** Po $14$ dniach siewki z grupy kontrolnej są najwyższe i najbardziej masywne, siewki z jednym liścieniem są wyraźnie mniejsze, a siewki pozbawione obu liścieni karłowacieją lub obumierają. Potwierdza to, że liścienie odżywiają rozwijający się zarodek do czasu wykształcenia samodzielnych liści właściwych.

## Fitohormony: auksyny, etylen i pozostali regulatorzy rozwoju

**Fitohormon** to organiczny związek sygnałowy wytwarzany przez roślinę w minimalnych stężeniach, który reguluje podziały komórkowe, wzrost, kwitnienie, dojrzewanie i reakcje na stres. Nie jest on składnikiem odżywczym ani źródłem energii, a w przeciwieństwie do hormonów zwierzęcych nie powstaje w specjalnych gruczołach dokrewnych, lecz w aktywnych tkankach (np. w stożkach wzrostu, liściach czy dojrzewających owocach). Dwie najważniejsze grupy to **auksyny** oraz **etylen**.

### 1. Auksyny (np. IAA – kwas indolilo-3-octowy)

Auksyny powstają głównie w **stożku wzrostu pędu**, młodych liściach i rozwijających się nasionach. Ich działanie jest wielokierunkowe i **silnie zależy od stężenia oraz rodzaju organu**:

- **Wzrost wydłużeniowy komórek**: auksyny aktywują pompy protonowe w błonie, które zakwaszają ścianę komórkową. W kwaśnym środowisku enzymy rozluźniają wiązania między włóknami celulozy, co pozwala ciśnieniu turgorowemu rozciągnąć komórkę.
- **Dominacja wierzchołkowa**: wysokie stężenie auksyn spływających z pąka szczytowego **hamuje wzrost pąków bocznych**. Dlatego gdy ogrodnik przycina wierzchołek żywopłotu lub bazylii, usuwa źródło auksyn, pąki boczne budzą się i roślina gęsto się krzewi!
- **Ukorzenianie i rozwój owoców**: auksyny pobudzają tworzenie korzeni przybyszowych (wykorzystywane w ogrodniczych **ukorzeniaczach** do sadzonek) oraz stymulują rozwój zalążni w owoc (nawet bez zapylenia – tzw. **partenokarpia**, dająca owoce beznasienne). Hamują też przedwczesne opadanie liści i owoców.
- **Różna wrażliwość pędu i korzenia**: stężenie auksyn, które **pobudza** wydłużanie komórek łodygi, jest dla znacznie bardziej wrażliwego korzenia za wysokie i **hamuje** jego wzrost! Ta jedna zależność wyjaśnia mechanizm grawitropizmu.

### 2. Etylen ($\text{C}_2\text{H}_4$) – jedyny gazowy fitohormon

Etylen jest małą, lotną cząsteczką gazową, która swobodnie przenika przez przestwory międzykomórkowe, a nawet przez powietrze między sąsiednimi owocami:

- **Przyspiesza dojrzewanie owoców** (zwłaszcza tzw. owoców klimakterycznych: bananów, jabłek, pomidorów, gruszek, awokado) – uruchamia rozkład chlorofilu (zmiana barwy), rozkład pektyn (mięknięcie) i przemianę skrobi w słodkie cukry proste. W handlu banany transportuje się zielone w chłodniach z pochłaniaczami etylenu, a przed sprzedażą traktuje gazowym etylenem w dojrzewalniach.
- **Stymuluje starzenie i opadanie organów**: jesienią przy spadku stężenia auksyn etylen uruchamia tworzenie warstwy odcinającej u nasady ogonków liściowych i szypułek owoców.
- **Reakcja na przeszkody mechaniczne**: u kiełkującej siewki natrafiającej na twardy kamień w glebie etylen hamuje wydłużanie i pogrubia łodyżkę, pomagając ominąć przeszkodę.

Obok auksyn i etylenu działają trzy kolejne ważne klasy fitohormonów. **Gibereliny** stymulują silne wydłużanie międzywęźli i przerywają spoczynek nasion, a **cytokininy** pobudzają podziały komórkowe, opóźniają starzenie liści i aktywują pąki boczne. Z kolei **kwas abscysynowy (ABA)** jest hormonem stresu – zamyka szparki w czasie suszy i utrzymuje spoczynek zimowy pąków oraz nasion.

## Fotoperiodyzm: jak rośliny mierzą pory roku?

Skąd chryzantema wie, że nadeszła jesień, a pszenica jara, że zbliża się lato? Temperatura bywa zdradliwa, natomiast długość dnia i nocy powtarza się co roku z astronomiczną dokładnością. **Fotoperiodyzm** to reakcja rozwojowa rośliny (przede wszystkim indukcja kwitnienia) na względną długość dnia i nocy w cyklu dobowym – nie jest to więc sam proces fotosyntezy ani reakcja na samo natężenie światła.

Kluczowe odkrycie fizjologów było zaskakujące: rośliny mierzą w rzeczywistości **długość nieprzerwanej nocy**, a nie dnia! Bodziec ten odbierają w liściach za pomocą **fitochromu** – białkowego fotoreceptora przełączającego się pod wpływem światła czerwonego i dalekiej czerwieni (nie jest to barwnik fotosyntetyczny taki jak chlorofil).

- **Rośliny dnia długiego (LDP)** – np. *pszenica, owies, szpinak, rzodkiewka*: zakwitają wiosną lub wczesnym latem, gdy **noc jest krótsza** od krytycznej długości dla gatunku.
- **Rośliny dnia krótkiego (SDP)** – np. *chryzantema, soja, poinsecja (gwiazda betlejemska), tytoń*: zakwitają późnym latem lub jesienią, gdy **nieprzerwana noc jest dłuższa** od krytycznej. Wystarczy krótki błysk światła czerwonego w środku długiej nocy, aby „przerwać” pomiar ciemności i całkowicie zablokować ich kwitnienie!
- **Rośliny neutralne fotoperiodycznie** – np. *pomidor, ogórek, groch, mniszek*: zakwitają po osiągnięciu odpowiedniego wieku i masy, niezależnie od długości dnia.

```scene
model: biologia/przerwana-noc
title: Czy każdy błysk przerywa sygnał do kwitnienia?
experiment: Przesuń błysk o godzinę w jedną i drugą stronę od miejsca, w którym dłuższy odcinek wynosi 10 godzin. Po której stronie progu roślina dostaje sygnał?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: slider
    label: Błysk po zmroku
    min: 0
    max: 14
    step: 1
    unit: h
    value: 0
steps:
  - title: Czternaście godzin ciemności
    text: Wyobraź sobie roślinę krótkiego dnia. W uproszczonym modelu sygnał do kwitnienia wymaga ponad 10 godzin nieprzerwanej ciemności. Błysk na samej granicy dnia i nocy pozostawia całą noc ciemną.
    state:
      wartosc: 0
  - title: Dokładnie pośrodku
    text: Czerwone światło dzieli noc na dwie części. Każda trwa siedem godzin. Porównaj dłuższy odcinek z progiem. Czy wystarczy dodać do siebie krótkie odcinki?
    state:
      wartosc: 7
  - title: Tuż przed świtem
    text: Pierwszy odcinek trwa już dwanaście godzin. Drugi tylko dwie. Sama długość nocy pozostała taka sama. Model pokazuje zasadę ciągłości, wrażliwość na błysk zależy też od gatunku i fazy rytmu dobowego.
    state:
      wartosc: 12
```

## Ruchy roślin: tropizmy i nastie

Mimo zakorzenienia w jednym miejscu rośliny wykonują dwa precyzyjne rodzaje ruchów – **tropizmy** oraz **nastie**. **Tropizm** to kierunkowy ruch wzrostowy ku bodźcowi (dodatni) lub od niego (ujemny), zwykle wolny i nieodwracalny. **Nastia** to reakcja na bodziec bezkierunkowy (np. ciepło lub dotyk z dowolnej strony), wynikająca z budowy organu i oparta głównie na szybkich, odwracalnych zmianach turgoru, a nie na wzroście.

W odbiorze grawitacji pomagają roślinie **statolity** – ciężkie plastydy wypełnione skrobią (amyloplasty) w komórkach czapeczki korzeniowej i łodygi, które opadają zgodnie z kierunkiem ciążenia (nie są to kryształy mineralne ani elementy układu nerwowego).

| Cecha porównawcza | Tropizmy | Nastie |
|---|---|---|
| **Zależność od kierunku bodźca** | **zależne od kierunku** bodźca (dodatnie – w stronę bodźca; ujemne – od bodźca) | **niezależne od kierunku** bodźca (kierunek ruchu wynika z budowy anatomicznej organu) |
| **Mechanizm i odwracalność** | głównie **ruchy wzrostowe** (nierównomierne wydłużanie komórek), zazwyczaj **wolne i nieodwracalne** | głównie **ruchy turgorowe** (szybkie zmiany ciśnienia wody w komórkach), zwykle **szybkie i odwracalne** |
| **Główne przykłady** | **fototropizm** (pęd dodatni ku światłu, korzeń ujemny), **grawitropizm/geotropizm** (korzeń dodatni w dół, pęd ujemny w górę), **chemotropizm** (wzrost łagiewki pyłkowej do zalążka), **tigmotropizm** (owijanie wąsów pnączy), **hydrotropizm** (korzenie ku wodzie) | **termonastia** (otwieranie kwiatów tulipana i krokusa w cieple), **fotonastia** (otwieranie koszyczków mniszka w słońcu), **sejsmonastia** (składanie liści mimozy wstydliwej po dotknięciu lub wstrząsie), **tigmonastia** (zamykanie pułapki muchołówki po podrażnieniu włosków czuciowych) |

### Rola auksyn w ruchach wzrostowych: fototropizm i grawitropizm

Jak dokładnie jeden hormon – **auksyna** – steruje zarówno wyginaniem pędu do okna, jak i przeciwnym kierunkiem wzrostu korzenia i łodygi w ciemności?

```derivation
title: Mechanizm działania auksyn w fototropizmie i grawitropizmie
task: '\text{Dlaczego przemieszczenie auksyn wygina pęd ku górze, a korzeń w dół?}'
idea: 'W obu tropizmach auksyny gromadzą się nierównomiernie po jednej stronie organu. Kluczowa jest różna wrażliwość pędu (auksyny pobudzają wzrost) i korzenia (wysokie stężenie auksyn hamuje wzrost).'
steps:
  - text: '1. Fototropizm dodatni pędu (jednostronne oświetlenie z prawej strony):'
    eq: '\text{Światło z prawej} \implies \text{auksyny przemieszczają się na stronę lewą (zacienioną)}'
    op: 'Wyższe stężenie auksyn w pędzie silniej pobudza wydłużanie komórek strony zacienionej.'
    why: 'Strona zacieniona wydłuża się szybciej niż oświetlona, więc pęd wygina się łukiem w prawo – w stronę światła.'
  - text: '2. Grawitropizm pędu ułożonego poziomo (w ciemności):'
    eq: '\text{Statolity opadają w dół} \implies \text{auksyny gromadzą się po dolnej stronie łodygi}'
    op: 'W łodydze wysokie stężenie auksyn POBUDZA wydłużanie komórek dolnej strony.'
    why: 'Dolna strona łodygi rośnie szybciej od górnej, więc pęd wygina się w górę (grawitropizm ujemny).'
  - text: '3. Grawitropizm korzenia ułożonego poziomo (w ciemności):'
    eq: '\text{Statolity w czapeczce opadają w dół} \implies \text{auksyny gromadzą się po dolnej stronie korzenia}'
    op: 'W korzeniu to samo wysokie stężenie auksyn HAMUJE wydłużanie komórek dolnej strony.'
    why: 'Górna strona korzenia (o niższym, optymalnym stężeniu auksyn) rośnie szybciej od dolnej, więc korzeń zgina się pionowo w dół (grawitropizm dodatni).'
final: '\text{Ta sama asymetria auksyn po dolnej stronie} \implies \text{pęd w górę (pobudzenie), korzeń w dół (hamowanie)}'
result: 'Różnica wrażliwości tkanek pędu i korzenia na stężenie auksyn gwarantuje, że każda siewka ustawia się zawsze prawidłowo względem grawitacji.'
```

### Plan doświadczenia: wykazanie różnic geotropizmu korzenia i pędu

- **Problem badawczy:** W jaki sposób kierunek działania siły grawitacji wpływa na kierunek wzrostu korzenia i pędu młodej siewki?
- **Hipoteza:** Korzeń wykazuje geotropizm (grawitropizm) dodatni i zagina się w dół, natomiast pęd wykazuje geotropizm ujemny i zagina się ku górze.
- **Zestaw doświadczalny:** Kilka świeżo skiełkowanych nasion fasoli lub kukurydzy (z prostym korzonkiem długości ok. $2\ \text{cm}$ i młodym pędem) przypinamy szpilkami do wilgotnej płytki korkowej. Szpilki wbijamy przez liścienie, bez uszkadzania osi zarodka, a płytkę umieszczamy w wilgotnym naczyniu.
  - **Próba badawcza:** siewki ułożone **poziomo**, całość umieszczona w **całkowitej ciemności** (w szafce lub pod czarnym kloszem), aby całkowicie wyeliminować wpływ światła (fototropizm)!
  - **Próba kontrolna:** identyczne siewki ustawione **pionowo** (korzeń w dół, pęd w górę) w tej samej ciemności i temperaturze.
- **Obserwacja po $24\text{–}48$ godzinach i wniosek:** W próbie kontrolnej oba organy rosną dalej prosto pionowo. W próbie badawczej końcówki wszystkich korzeni wygięły się o $90^\circ$ pionowo **w dół** (geotropizm dodatni), a pędy wygięły się o $90^\circ$ pionowo **w górę** (geotropizm ujemny). Brak światła w obu próbach dowodzi, że jedynym bodźcem kierującym ruchem była grawitacja.

```callout
kind: wskazowka
title: Pamiętaj o wykluczeniu światła w doświadczeniu z geotropizmem!
text: 'Na maturze częstym pytaniem jest wskazanie błędu w doświadczeniu z grawitropizmem postawionym na słonecznym parapecie. Światło padające z góry wywołałoby dodatni fototropizm pędu i nie można byłoby rozstrzygnąć, czy pęd wygiął się w górę z powodu grawitacji, czy z powodu światła. Dlatego doświadczenie zawsze prowadzimy w **ciemności**.'
```

Oprócz kierunkowych ruchów wzrostowych światło silnie wpływa również na końcowe rozmiary organów rośliny w terenie – sprawdź jeszcze raz na wykresie rozrzutu, jak odmiennie rosną liście mniszka w słońcu i w cieniu.

```scene
model: biologia/zmiennosc-roslin
title: 'Wpływ natężenia światła na wzrost liści mniszka pospolitego'
caption: 'Zwróć uwagę na skalę różnicy wzrostu liści między stanowiskiem silnie nasłonecznionym a zacienionym – to wynik świetlnej regulacji rozwoju rośliny.'
height: 450
start: steps
params: { zmierzone: 10, srednie: true, odtwarzaj: false }
controls:
  - { id: zmierzone, label: Liczba pomiarów, type: slider, min: 1, max: 10, step: 1, value: 10 }
  - { id: srednie, label: Pokaż średnie, type: toggle, value: true }
steps:
  - title: 'Zacienienie pobudza silne wydłużanie organów'
    text: 'W cieniu (stanowisko B) rośliny reagują tzw. zespołem unikania cienia – ich liście wydłużają się ponad dwukrotnie ($19{,}0\ \text{cm}$ wobec $8{,}0\ \text{cm}$), aby przechwycić maksymalną dawkę światła.'
    focus: wykres
    state: { zmierzone: 10, srednie: true }
parts:
  - id: stanowisko-slonce
    name: Stanowisko słoneczne
    text: 'Krótkie, zwarte liście przy pełnym nasłonecznieniu.'
  - id: stanowisko-cien
    name: Stanowisko cieniste
    text: 'Silnie wydłużone liście zwiększające powierzchnię asymilacyjną.'
  - id: wykres
    name: Zestawienie pomiarów
    text: 'Dwa rozłączne zbiory potwierdzają powtarzalną reakcję wzrostową na warunki świetlne.'
  - id: srednie
    name: Wartości średnie
    text: 'Średnie wymiary liści wyraźnie obrazują siłę reakcji rozwojowej.'
```

## Sprawdź się w zadaniach

```reveal
title: 'Zadanie 1: Dlaczego błysk światła w środku nocy hamuje kwitnienie chryzantemy?'
prompt: 'Chryzantema jest rośliną dnia krótkiego (SDP) o krytycznej długości nocy wynoszącej $10$ godzin. W szklarni zastosowano cykl $10$ godzin światła i $14$ godzin ciemności, lecz dokładnie w $7.$ godzinie nocy włączono na $5$ minut lampę emitującą światło czerwone. Czy chryzantemy zakwitną? Uzasadnij odpowiedź.'
hint: 'Zastanów się, co mierzy roślina (dzień czy nieprzerwaną noc?) oraz jak krótki błysk światła czerwonego dzieli 14-godzinną ciemność.'
answer: 'Chryzantemy **nie zakwitną**. Rośliny dnia krótkiego potrzebują **nieprzerwanej** nocy dłuższej niż $10$ godzin. Pięciominutowy błysk światła czerwonego w połowie ciemności przełącza barwnik **fitochrom** i rozbija $14$-godzinną noc na dwa krótkie odcinki po około $7$ godzin, z których żaden nie przekracza długości krytycznej ($10\ \text{h}$).'
```

```reveal
title: 'Zadanie 2: Przycinanie wierzchołków bazylii – wyjaśnienie hormonalne'
prompt: 'Ogrodnicy regularnie uszczykują (odcinają) wierzchołkowe pąki młodych sadzonek bazylii i pomidorów, gdy chcą uzyskać gęsty, rozkrzewiony pokrój rośliny. Wyjaśnij ten efekt z punktu widzenia gospodarki fitohormonami.'
hint: 'Przypomnij sobie zjawisko dominacji wierzchołkowej i rolę pąka szczytowego w produkcji auksyn.'
answer: 'Pąk wierzchołkowy jest głównym miejscem syntezy **auksyn**, które spływają w dół pędu i hamują rozwój pąków bocznych (**dominacja wierzchołkowa**). Odcięcie wierzchołka gwałtownie obniża stężenie auksyn w łodydze, co znosi hamowanie (względną przewagę zyskują cytokininy z korzeni). W rezultacie pąki boczne zaczynają się intensywnie rozwijać i tworzą liczne pędy boczne.'
```

## Quiz podsumowujący

```quiz
title: 'Sprawdź się – fitohormony, kiełkowanie, fotoperiodyzm i ruchy roślin'
questions:
  - question: 'Dlaczego u poziomo ułożonej w ciemności siewki korzeń zgina się w dół, podczas gdy łodyga wygina się w górę?'
    options:
      - text: 'Auksyny gromadzą się po dolnej stronie obu organów, ale wysokie ich stężenie pobudza wydłużanie komórek łodygi, a hamuje wydłużanie komórek bardziej wrażliwego korzenia.'
        correct: true
      - text: 'W łodydze auksyny gromadzą się po stronie górnej, a w korzeniu po stronie dolnej.'
        feedback: 'Pod wpływem grawitacji (opadania statolitów) auksyny gromadzą się po DOLNEJ stronie zarówno w łodydze, jak i w korzeniu.'
      - text: 'Korzeń reaguje wyłącznie na etylen, a łodyga wyłącznie na światło.'
        feedback: 'Doświadczenie przebiega w ciemności, a oba organy reagują na nierównomierne rozmieszczenie auksyn.'
      - text: 'Górna strona łodygi obumiera w ciemności i kurczy się.'
        feedback: 'Żadna strona nie obumiera – ruch jest wynikiem różnego tempa wzrostu wydłużeniowego żywych komórek.'
    explanation: 'Kluczem do przeciwnego kierunku wygięcia jest odmienna wrażliwość tkanek: ta sama podwyższona dawka auksyn po dolnej stronie stymuluje wzrost łodygi i hamuje wzrost korzenia.'
  - question: 'Która z wymienionych reakcji rośliny jest przykładem nastii, a NIE tropizmu?'
    options:
      - text: 'Szybkie złożenie listków mimozy wstydliwej po dotknięciu (niezależnie od tego, z której strony nastąpił dotyk).'
        correct: true
      - text: 'Wyginanie się pędu pelargonii na parapecie w stronę szyby okiennej.'
        feedback: 'Kierunek wygięcia zależy tu ściśle od kierunku padania światła – to fototropizm dodatni.'
      - text: 'Wzrost łagiewki pyłkowej w stronę substancji chemicznych wydzielanych przez zalążek.'
        feedback: 'Wzrost łagiewki jest ukierunkowany gradientem chemicznym – to chemotropizm dodatni.'
      - text: 'Spiralne owijanie się wąsa czepnego grochu wokół patyczka po stronie dotkniętej podporą.'
        feedback: 'Kierunek owijania zależy od strony kontaktu z podporą – to tigmotropizm.'
    explanation: 'Nastie (takie jak sejsmonastia mimozy czy termonastia tulipana) nie zależą od kierunku bodźca, są zwykle szybkie i odwracalne (turgorowe).'
  - question: 'Jaką funkcję pełni etylen w fizjologii roślin?'
    options:
      - text: 'Jako jedyny gazowy fitohormon przyspiesza dojrzewanie owoców oraz stymuluje starzenie i opadanie liści.'
        correct: true
      - text: 'Utrzymuje silną dominację wierzchołkową i hamuje opadanie dojrzałych owoców.'
        feedback: 'Dominację wierzchołkową i hamowanie opadania organów wywołują auksyny, a nie etylen.'
      - text: 'Zastępuje chlorofil podczas fotosyntezy w ciemności.'
        feedback: 'Etylen jest gazowym hormonem regulacyjnym, a nie barwnikiem fotosyntetycznym.'
      - text: 'Pobudza natychmiastowe otwieranie aparatów szparkowych w czasie suszy.'
        feedback: 'W czasie suszy aparaty szparkowe zamykają się pod wpływem kwasu abscysynowego (ABA).'
    explanation: 'Etylen (C₂H₄) koordynuje dojrzewanie owoców (np. jabłek i bananów) oraz procesy starzenia i opadania organów.'
  - question: 'W doświadczeniu sprawdzającym wpływ niskiej temperatury (lodówka: 4 °C, ciemność) na kiełkowanie nasion fasoli, która szalka stanowi poprawną próbę kontrolną?'
    options:
      - text: 'Szalka z mokrą watą ustawiona w ciemnej szafce w temperaturze pokojowej (22 °C).'
        correct: true
      - text: 'Szalka z mokrą watą ustawiona na słonecznym parapecie w temperaturze pokojowej (22 °C).'
        feedback: 'Taka para różniłaby się aż dwoma czynnikami naraz (temperaturą i światłem), co jest błędem metodologicznym.'
      - text: 'Szalka z suchą watą ustawiona w lodówce (4 °C).'
        feedback: 'Taka para sprawdzałaby wpływ wody w chłodzie, a nie wpływ temperatury.'
      - text: 'Szalka z suchą watą ustawiona na parapecie w temperaturze 22 °C.'
        feedback: 'Szalki różniłyby się aż trzema zmiennymi: wodą, światłem i temperaturą.'
    explanation: 'Zasada jednej zmiennej wymaga, aby próba kontrolna i badawcza różniły się wyłącznie badanym czynnikiem – tutaj temperaturą (obie muszą być mokre i w ciemności).'
```

## Podsumowanie

- **Nasienie bielmowe** składa się z łupiny nasiennej, zapasowego **bielma** oraz **zarodka** (korzeń, łodyżka, pączek, liścień/liścienie); kiełkowanie wymaga wody, tlenu i właściwej temperatury, a **liścienie** odżywiają młodą siewkę na starcie wzrostu.
- **Auksyny** pobudzają wzrost wydłużeniowy pędu, wywołują **dominację wierzchołkową** i ukorzenianie, natomiast gazowy **etylen** przyspiesza dojrzewanie owoców oraz starzenie i opadanie liści.
- **Fotoperiodyzm** to reakcja roślin na długość **nieprzerwanej nocy** odbieraną przez **fitochrom**, dzieląca gatunki na rośliny dnia długiego, dnia krótkiego i neutralne.
- **Tropizmy** są kierunkowymi ruchami wzrostowymi (np. fototropizm i grawitropizm sterowane asymetrycznym rozmieszczeniem **auksyn** przy różnej wrażliwości pędu i korzenia), a **nastie** to bezkierunkowe, zwykle szybkie i odwracalne ruchy turgorowe (np. mimoza, tulipan, muchołówka).
