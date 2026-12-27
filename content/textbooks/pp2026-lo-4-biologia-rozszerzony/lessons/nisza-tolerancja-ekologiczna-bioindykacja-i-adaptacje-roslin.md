---
title: "Nisza ekologiczna, tolerancja, bioindykacja i adaptacje roślin do siedlisk"
requirements: ["XVII.1.1", "XVII.1.2", "XVII.1.3", "XVII.1.4", "XVII.1.5", "XVII.1.6"]
minutes: 50
status: recenzja
goals:
  - rozróżnisz czynniki biotyczne i abiotyczne oraz precyzyjnie odróżnisz niszę ekologiczną od siedliska,
  - zinterpretujesz krzywą tolerancji ekologicznej (minimum, optimum, pesimum, maksimum) i określisz środowisko życia organizmu na podstawie jego tolerancji,
  - wykażesz znaczenie stenobiontów w bioindykacji na przykładzie skali porostowej oraz gatunków wskaźnikowych wód i gleb,
  - porównasz anatomiczne i morfologiczne adaptacje hydrofitów, higrofitów, mezofitów oraz kserofitów.
keywords: [czynniki biotyczne, czynniki abiotyczne, nisza ekologiczna, siedlisko, tolerancja ekologiczna, optimum, pesimum, stenobiont, eurybiont, bioindykacja, skala porostowa, hydrofity, higrofity, mezofity, kserofity, sklerofity, sukulenty]
---

## Dlaczego pstrąg nie przeżyje w ciepłym stawie, w którym doskonale radzi sobie karaś?

W górskim potoku woda płynie szybko, jest zimna i nasycona tlenem. Pstrąg potokowy regularnie odbywa tam tarło, lecz po przeniesieniu do letniego stawu o temperaturze $25\,^\circ\text{C}$ szybko ginie – choć w tym samym zbiorniku swobodnie rozmnaża się karaś pospolity. Podobnie po obecności porostów na korze drzew w mieście ekolodzy odczytują czystość powietrza bez użycia drogich czujników.

Różnice te wynikają z fizjologicznych granic wytrzymałości organizmów i ich przystosowań do konkretnego środowiska. Zrozumienie tolerancji ekologicznej, bioindykacji i adaptacji roślin wyjaśnia, jak ocieplenie klimatu i susze zmieniają zasięgi gatunków, oraz przygotowuje do tematów obiegu materii i ochrony przyrody.

```recap
title: 'Zanim zaczniesz – szybkie przypomnienie tolerancji i gospodarki wodnej roślin'
prompt: 'Ta lekcja łączy podstawowe pojęcia ekologii z budową organów roślinnych, regulacją transpiracji oraz fotosyntezą roślin sucholubnych.'
tabs:
  - label: Tolerancja i bioindykatory
    text: 'Każdy gatunek ma określony przedział wartości danego czynnika, w którym potrafi przetrwać. Wąska tolerancja czyni organizm cennym wskaźnikiem stanu środowiska.'
    link: /lekcja/pp2025-sp-8-biologia/tolerancja-i-gatunki-wskaznikowe
    linkLabel: Tolerancja ekologiczna i gatunki wskaźnikowe
  - label: Gospodarka wodna i szparki roślin
    text: 'Rośliny pobierają wodę korzeniami i wyparowują ją w procesie transpiracji przez aparaty szparkowe. Bilans wodny decyduje o przetrwaniu w suchym siedlisku.'
    link: /lekcja/pp2026-lo-2-biologia-rozszerzony/gospodarka-wodna-potencjal-wody-i-szparki
    linkLabel: Gospodarka wodna, potencjał wody i aparaty szparkowe
  - label: Modyfikacje organów roślin
    text: 'Liście, łodygi i korzenie ulegają przekształceniom (np. ciernie, łodygi magazynujące wodę), które dopasowują roślinę do lokalnych warunków.'
    link: /lekcja/pp2026-lo-2-biologia-rozszerzony/modyfikacje-organow-wegetatywnych-roslin
    linkLabel: Modyfikacje organów wegetatywnych roślin
  - label: Fotosynteza C3, C4 i CAM
    text: 'Sukulenty stosują fotosyntezę CAM i otwierają aparaty szparkowe nocą, co drastycznie ogranicza utratę wody w gorącym klimacie.'
    link: /lekcja/pp2026-lo-2-biologia-rozszerzony/fotosynteza-c3-c4-cam-i-odzywianie-roslin
    linkLabel: Fotosynteza C3, C4, CAM i odżywianie roślin
```

## Czynniki środowiska, siedlisko i nisza ekologiczna

Na każdy organizm w środowisku oddziałują jednocześnie dwie grupy czynników:

- **Czynniki abiotyczne (nieożywione):** właściwości fizyczne i chemiczne otoczenia, takie jak temperatura, natężenie światła, dostępność wody, wilgotność powietrza, zasolenie, pH gleby lub wody, stężenie tlenu oraz siła wiatru.
- **Czynniki biotyczne (ożywione):** obecność i oddziaływania innych organizmów – konkurentów, drapieżników, roślinożerców, pasożytów, zapylaczy, patogenów i symbiontów.

W języku potocznym pojęcia „siedlisko” i „nisza” bywają używane zamiennie, lecz w biologii oznaczają dwie zupełnie różne rzeczy:

- **Siedlisko (biotop)** to fizyczne **miejsce życia** organizmu o określonych warunkach abiotycznych – na przykład las łęgowy, wysokie torfowisko, dno stawu albo korona sosny. Nie obejmuje ono roli gatunku w sieci pokarmowej, lecz wskazuje jego „adres”.
- **Nisza ekologiczna** to **całokształt wymagań życiowych i roli gatunku w ekosystemie**, a nie wycinek przestrzeni na mapie. Obejmuje tolerancję na czynniki abiotyczne, rodzaj pobieranego pokarmu, porę aktywności dobowej, sposób ukrywania się przed wrogami oraz wszystkie relacje z innymi gatunkami.

Jedno siedlisko – na przykład ten sam bór sosnowy – zamieszkuje wiele gatunków o różnych niszach. Dzięcioł duży wydobywa larwy spod kory pni, sikora sosnówka zbiera drobne owady w gałązkach koron, a dzik ryje w ściółce leśnej. Rozróżniamy ponadto **niszę podstawową** (pełny zakres warunków, w których gatunek mógłby żyć bez konkurentów i wrogów) oraz **niszę realizowaną** (węższy, faktycznie zajmowany zakres ograniczony przez obecność innych gatunków).

```scene
model: biologia/przeciecie-nisz
title: Czy odpowiednia temperatura wystarczy do życia?
experiment: Włącz oba warunki. Zmniejszaj liczbę wilgotnych miejsc. Czy może zabraknąć odpowiedniego miejsca, chociaż część zbocza wciąż jest wilgotna?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    label: Warunek
    type: choice
    options:
      - label: Ciepło
        value: 0
      - label: Woda
        value: 1
      - label: Oba
        value: 2
    value: 0
  - id: woda
    label: Wilgotne miejsca
    type: slider
    min: 0
    max: 6
    step: 1
    value: 4
steps:
  - title: Wystarczająco ciepło
    text: Na zboczu mamy sześć miejsc. Dla tej rośliny dostatecznie ciepło jest od C do F. Na razie zaznaczamy tylko ten warunek.
    state:
      wartosc: 0
  - title: Wystarczająco wilgotno
    text: Najwilgotniej jest po lewej. Przesuwając suwak, zmieniasz zasięg wilgotnego obszaru. Zanim nałożysz oba warunki, wskaż miejsca, które spełnią je jednocześnie.
    state:
      wartosc: 1
  - title: Część wspólna
    text: Szukaj kolumn z dwoma kolorowymi polami. Złota ramka obejmuje miejsca, gdzie jest dość ciepło i wilgotno. W rzeczywistości także inne czynniki ograniczają występowanie roślin.
    state:
      wartosc: 2
```

## Zakres tolerancji ekologicznej i odczytywanie środowiska życia

Zależność kondycji populacji od natężenia wybranego czynnika abiotycznego (np. temperatury) opisuje **krzywa tolerancji ekologicznej** (prawo tolerancji Shelforda). Wyznacza ona trzy charakterystyczne strefy:

- **Minimum i maksimum ekologiczne:** dolna i górna granica przeżywalności gatunku. Poniżej minimum oraz powyżej maksimum leży **strefa śmierci**, w której organizm ginie.
- **Strefy stresu (pesimum):** obszary tuż przy granicach tolerancji, których nie należy mylić ze strefą śmierci. Osobniki potrafią tam jeszcze przeżyć, ale słabną, wolniej rosną i zwykle **nie rozmnażają się**.
- **Optimum ekologiczne:** przedział najkorzystniejszych wartości czynnika, w którym organizmy osiągają najwyższą liczebność, najlepszą kondycję i swobodnie się rozmnażają.

Odległość między minimum a maksimum nazywamy **zakresem tolerancji ekologicznej**. Gatunki o szerokim zakresie tolerancji wobec danego czynnika to **eurybionty** (np. karaś pospolity względem temperatury), natomiast gatunki o wąskim zakresie to **stenobionty** (np. pstrąg potokowy albo koralowce rafowe).

Pamiętaj, że pojęcia te zawsze odnoszą się do konkretnego czynnika – gatunek może być stenobiontem względem temperatury, a jednocześnie eurybiontem względem zasolenia. Według **prawa minimum Liebiga** o występowaniu i wzroście organizmu decyduje ten niezbędny czynnik, którego wartość jest najbliższa granicy tolerancji (czynnik ograniczający).

Zbadaj w symulacji krzywe tolerancji termicznej pstrąga, karasia i koralowców rafowych oraz sprawdź, jak na tej podstawie określić środowisko życia gatunku.

```scene
model: biologia/zakres-tolerancji
title: Krzywa tolerancji ekologicznej – stenobionty i eurybionty
caption: 'Przesuwaj temperaturę wody i przełączaj gatunki. Porównaj wąską krzywą pstrąga i koralowców (stenobionty) z szeroką krzywą karasia (eurybiont).'
height: 460
start: steps
params: { gatunek: pstrag, temperatura: 12, ukryj: false }
controls:
  - id: gatunek
    label: Gatunek
    type: choice
    value: pstrag
    options:
      - { value: pstrag, label: pstrąg potokowy }
      - { value: karas, label: karaś pospolity }
      - { value: koralowiec, label: koralowce rafowe }
      - { value: porownanie, label: 'porównanie: pstrąg i karaś' }
  - { id: temperatura, label: Temperatura wody, type: slider, min: 0, max: 40, step: 1, value: 12, unit: "°C" }
steps:
  - title: Pstrąg w optimum (12 °C) – zimny, natleniony potok
    text: 'Pstrąg potokowy osiąga optimum w chłodnej wodzie ($7$–$15\,^\circ\text{C}$). W tych warunkach dorosłe osobniki są liczne i pojawia się narybek.'
    focus: optimum
    state: { gatunek: pstrag, temperatura: 12, ukryj: false }
  - title: Pstrąg w strefie stresu (19 °C) i powyżej maksimum (25 °C)
    text: 'W temperaturze $19\,^\circ\text{C}$ pstrąg trafia do strefy pesimum – słabnie i przestaje się rozmnażać. Przekroczenie $22\,^\circ\text{C}$ zabija całą populację.'
    focus: maksimum
    state: { gatunek: pstrag, temperatura: 19, ukryj: false }
  - title: Porównanie – stenobiont kontra eurybiont w 24 °C
    text: 'W wodzie o temperaturze $24\,^\circ\text{C}$ pstrąg nie występuje, podczas gdy eurytermiczny karaś pospolity znajduje się dokładnie w środku swojego optimum.'
    focus: srodowisko
    state: { gatunek: porownanie, temperatura: 24, ukryj: false }
  - title: Koralowce rafowe – ekstremalny stenobiont ciepłolubny
    text: 'Koralowce mają bardzo wąski zakres tolerancji ($18$–$30\,^\circ\text{C}$) przesunięty w stronę ciepłych wód. Wzrost temperatury wody o zaledwie $2\,^\circ\text{C}$ ponad optimum wywołuje bielenie i zamieranie rafy.'
    focus: zakres
    state: { gatunek: koralowiec, temperatura: 29, ukryj: false }
parts:
  - id: krzywa
    name: Krzywa tolerancji ekologicznej
    text: 'Pokazuje kondycję i aktywność rozrodczą populacji w funkcji natężenia czynnika.'
  - id: optimum
    name: Strefa optimum
    text: 'Przedział wartości zapewniający najlepszy wzrost i rozmnażanie.'
  - id: stres
    name: Strefy stresu (pesimum)
    text: 'Osobniki przeżywają, lecz mają obniżoną kondycję i nie wydają potomstwa.'
  - id: minimum
    name: Minimum ekologiczne
    text: 'Dolna granica przeżywalności gatunku.'
  - id: maksimum
    name: Maksimum ekologiczne
    text: 'Górna granica przeżywalności gatunku.'
  - id: zakres
    name: Zakres tolerancji
    text: 'Szerokość przedziału między minimum a maksimum – mała u stenobiontów, duża u eurybiontów.'
  - id: srodowisko
    name: Środowisko z organizmami
    text: 'Obrazuje realny stan populacji (dorosłe osobniki, narybek lub bielenie) w wybranej temperaturze.'
  - id: temperatura
    name: Bieżąca wartość czynnika
    text: 'Pionowy wskaźnik pozwalający odczytać strefę tolerancji dla konkretnej temperatury.'
```

Krzywa tolerancji działa w obie strony: znając tolerancję gatunku na temperaturę, zasolenie czy pH, potrafimy dokładnie określić jego środowisko życia. Gatunek o wąskim zakresie tolerancji i optimum w $5\,^\circ\text{C}$ zasiedla zimne wody (np. potoki górskie lub głębiny), a gatunek o wąskim zakresie przy wysokim zasoleniu jest mieszkańcem mórz i oceanów, nie słodkowodnych jezior.

## Bioindykacja – wykorzystanie stenobiontów w ocenie środowiska

Dlaczego do oceny czystości powietrza lub wody ekolodzy używają wyłącznie **stenobiontów**, a nie eurybiontów? Ponieważ eurybiont (np. wróbel lub mniszek lekarski) żyje zarówno w nieskażonym lesie, jak i w centrum przemysłowego miasta, więc jego obecność nic nie mówi o stopniu zanieczyszczenia.

Organizmy o wąskim zakresie tolerancji reagują natomiast natychmiast na niewielkie zmiany wybranego czynnika. Nazywamy je **gatunkami wskaźnikowymi (bioindykatorami)** – czyli żywymi organizmami sygnalizującymi konkretny stan środowiska (a nie pospolitymi gatunkami obecnymi wszędzie). Ocenę jakości powietrza, wody lub gleby na podstawie ich obecności i kondycji nazywamy **bioindykacją**, która uzupełnia pomiary chemiczne, ukazując długotrwały wpływ skażeń na życie. Przykłady bioindykatorów:

- **Porosty epifityczne (skala porostowa):** niezwykle wrażliwe na dwutlenek siarki ($\text{SO}_2$) w powietrzu, ponieważ pobierają wodę i sole całą powierzchnią plechy bez ochronnej kutykuli.
- **Larwy widelnic, jętek oraz rak szlachetny i pstrąg:** wskaźniki bardzo czystych, dobrze natlenionych wód (I klasa czystości), natomiast larwy ochotek i rureczniki tolerują wody silnie zanieczyszczone.
- **Rośliny wskaźnikowe gleb:** pokrzywa zwyczajna wskazuje gleby żyzne i bogate w azot, wrzos zwyczajny i szczaw polny – gleby kwaśne, a soliród – gleby zasolone.

Prześledź w symulacji, jak rosnące stężenie $\text{SO}_2$ w powietrzu eliminuje kolejne morfologiczne formy porostów w siedmiostopniowej skali porostowej.

```scene
model: biologia/porosty-i-miasto
title: Bioindykacja czystości powietrza – skala porostowa
caption: 'Zwiększaj stężenie dwutlenku siarki (SO₂) i obserwuj kolejność ustępowania plech porostów od strefy VII (powietrze najczystsze) po strefę I (pustynia porostowa).'
height: 440
start: steps
params: { widok: porosty, so2: 8 }
controls:
  - { id: so2, label: Stężenie SO₂ (skala umowna), type: slider, min: 0, max: 100, step: 2, value: 8 }
steps:
  - title: Strefy VI–VII – obecność porostów krzaczkowatych
    text: 'Gdy stężenie $\text{SO}_2$ jest minimalne, na gałązkach zwisają rozgałęzione porosty krzaczkowate (np. brodaczki). Mają największą powierzchnię styku z powietrzem, więc są najwrażliwsze.'
    focus: krzaczkowate
    state: { widok: porosty, so2: 8 }
  - title: Strefy IV–V – dominują porosty listkowate
    text: 'Przy umiarkowanym zanieczyszczeniu porosty krzaczkowate giną. Na korze pozostają plechy listkowate (np. złotorosty, tarczownice) oraz odporniejsze skorupiaste.'
    focus: listkowate
    state: { widok: porosty, so2: 40 }
  - title: Strefy II–III – przetrwają tylko porosty skorupiaste
    text: 'Silne zanieczyszczenie eliminuje formy listkowate. Ściśle przylegające do kory porosty skorupiaste wchłaniają mniej toksycznego gazu z powietrza.'
    focus: skorupiaste
    state: { widok: porosty, so2: 72 }
  - title: Strefa I – pustynia porostowa
    text: 'Bardzo wysokie stężenie $\text{SO}_2$ uniemożliwia życie nawet porostom skorupiastym. Na korze drzew pozostaje co najwyżej zielony nalot odpornych glonów.'
    focus: glony
    state: { widok: porosty, so2: 96 }
parts:
  - id: kora
    name: Kora drzewa liściastego
    text: 'Podłoże dla epifitycznych porostów wskaźnikowych.'
  - id: krzaczkowate
    name: Porosty krzaczkowate
    text: 'Najwrażliwsze bioindykatory, występujące wyłącznie w bardzo czystym powietrzu.'
  - id: listkowate
    name: Porosty listkowate
    text: 'Wskaźniki powietrza dość czystego lub umiarkowanie zanieczyszczonego.'
  - id: skorupiaste
    name: Porosty skorupiaste
    text: 'Najbardziej wytrzymała forma porostów, utrzymująca się w strefach II–III.'
  - id: glony
    name: Nalot wolno żyjących glonów
    text: 'Jedyna zieleń przetrwająca w strefie I (pustyni porostowej).'
  - id: skala
    name: Siedmiostopniowa skala porostowa
    text: 'Pozwala przełożyć skład plech porostów na klasę czystości powietrza.'
```

## Adaptacje form ekologicznych roślin do dostępności wody

Ponieważ rośliny nie mogą przenieść się do innego siedliska, wykształciły wyraziste adaptacje anatomiczne i morfologiczne odpowiadające stosunkom wodnym danego miejsca. Na tej podstawie wyróżniamy cztery główne grupy ekologiczne roślin:

```steps
title: Cztery grupy ekologiczne roślin względem dostępności wody
steps:
  - icon: 🌊
    title: 1. Hydrofity (rośliny wodne, np. moczarka, grążel żółty)
    text: 'Woda podpiera ciało i dostarcza soli, więc tkanki mechaniczne, przewodzące oraz korzenie są silnie zredukowane. Liście zanurzone nie mają kutykuli ani szparek, natomiast liście pływające mają szparki wyłącznie po górnej stronie. Charakterystyczną cechą jest rozbudowany miękisz powietrzny (**aerenchyma**) ułatwiający unoszenie się i wymianę gazową.'
  - icon: 🌿
    title: 2. Higrofity (rośliny siedlisk wilgotnych i cienistych, np. niecierpek, kaczeniec)
    text: 'Mają duże, cienkie blaszki liściowe z cienką kutykulą, liczne szeroko otwarte aparaty szparkowe i płytki system korzeniowy. Aby pozbyć się nadmiaru wody przy wysokiej wilgotności powietrza, wiele z nich posiada **wypotniki (hydatody)** przeprowadzające **gutację** (wydzielanie kropel wody na brzegach liści).'
  - icon: 🌳
    title: 3. Mezofity (rośliny siedlisk umiarkowanie wilgotnych, np. dąb, buk, trawy łąkowe)
    text: 'Mają dobrze rozwinięte tkanki przewodzące, mechaniczne i korzenie, umiarkowanie grubą kutykulę oraz aparaty szparkowe głównie po dolnej stronie liści. Drzewa liściaste klimatu umiarkowanego zrzucają liście na zimę, aby uniknąć **suszy fizjologicznej** – stanu, w którym woda jest w glebie (jako lód lub roztwór zasolony), lecz korzenie nie potrafią jej pobrać.'
  - icon: 🌵
    title: 4. Kserofity (rośliny siedlisk suchych – sklerofity i sukulenty)
    text: '**Sklerofity** (np. wrzos, sosna, oliwka) ograniczają transpirację dzięki małym, twardym liściom lub igłom, grubej kutykuli z woskiem, jasnym włoskom, szparkom ukrytym w zagłębieniach (kryptach) i głębokim korzeniom palowym. **Sukulenty** (np. kaktusy, rozchodniki) magazynują wodę w **miękiszu wodonośnym** łodyg lub liści, redukują liście do cierni, mają płytkie, rozległe korzenie i często prowadzą fotosyntezę **CAM** (otwierają szparki nocą).'
done: 'Rozpoznanie przekroju liścia lub korzenia pozwala natychmiast wskazać siedlisko rośliny na arkuszu maturalnym.'
```

```callout
kind: wskazowka
title: 'Jak na maturze połączyć cechę budowy rośliny z funkcją?'
text: 'Nie pisz ogólnie: „kaktus ma ciernie, bo żyje na pustyni”. Zawsze podawaj pełny ciąg przyczynowo-skutkowy: „przekształcenie liści w ciernie drastycznie zmniejsza powierzchnię parowania, co ogranicza transpirację i pozwala zatrzymać wodę w suchym klimacie”.'
```

## Zadanie do samodzielnego sprawdzenia

```reveal
title: 'Zadanie maturalne: Rozpoznawanie grupy ekologicznej rośliny z przekroju liścia'
prompt: 'Na mikrofotografii przekroju poprzecznego liścia pewnej rośliny okrytonasiennej zaobserwowano: grubą warstwę kutykuli na obu powierzchniach skórki, gęste jasne włoski (kutner), aparaty szparkowe umieszczone wyłącznie w głębokich zagłębieniach dolnej skórki oraz liczne włókna sklerenchymy. Określ grupę ekologiczną tej rośliny oraz wyjaśnij znaczenie zagłębionych aparatów szparkowych w regulacji bilansu wodnego.'
hint: 'Zastanów się, jak zagłębienia (krypty) osłonięte włoskami zmieniają ruch powietrza i wilgotność bezpośrednio przy otworach szparkowych.'
steps:
  - label: 'Identyfikacja grupy ekologicznej na podstawie cech anatomicznych'
    eq: '\text{Gruba kutykula} + \text{kutner} + \text{krypty szparkowe} + \text{sklerenchyma}'
    op: 'Rozpoznanie zespołu przystosowań do suszy'
    why: 'Taki zespół cech minimalizuje parowanie i zapobiega więdnięciu liścia – to typowa budowa **kserofitu (sklerofitu)**.'
  - label: 'Mechanizm ograniczania transpiracji przez krypty szparkowe'
    eq: '\text{Krypta + włoski} \longrightarrow \text{zastój wilgotnego powietrza} \longrightarrow \downarrow\text{transpiracja}'
    op: 'Związek budowy z fizjologią wymiany gazowej'
    why: 'Zagłębienia osłonięte włoskami chronią aparaty szparkowe przed bezpośrednim działaniem wiatru i zatrzymują lokalną warstwę pary wodnej. Zmniejsza to różnicę stężeń pary wodnej między wnętrzem liścia a otoczeniem i spowalnia transpirację.'
final: '\text{Kserofit (sklerofit) – ograniczenie strat wody przez zmniejszenie transpiracji}'
result: 'Roślina jest **kserofitem (sklerofitem)**. Zagłębione aparaty szparkowe zatrzymują przy ujściu warstwę wilgotnego, nieruchomego powietrza osłoniętą przed wiatrem, dzięki czemu ograniczają utratę wody przez transpirację.'
```

## Sprawdź się

```quiz
title: Sprawdź się – nisza, tolerancja, bioindykacja i adaptacje roślin
questions:
  - question: 'Które zdanie najprecyzyjniej wyjaśnia różnicę między siedliskiem a niszą ekologiczną?'
    options:
      - text: 'Siedlisko to fizyczne miejsce występowania gatunku, natomiast nisza ekologiczna to całokształt jego wymagań środowiskowych, pokarmowych i roli pełnionej w ekosystemie.'
        correct: true
      - text: 'Siedlisko obejmuje wyłącznie czynniki biotyczne, a nisza wyłącznie czynniki abiotyczne.'
        feedback: 'Jest odwrotnie – siedlisko opisują głównie warunki abiotyczne miejsca, a nisza uwzględnia zarówno wymagania abiotyczne, jak i wszystkie relacje biotyczne.'
      - text: 'Siedlisko i nisza to synonimy oznaczające powierzchnię lasu zajmowaną przez jeden gatunek.'
        feedback: 'W jednym siedlisku współistnieje wiele gatunków o odmiennych niszach ekologicznych.'
    explanation: 'Siedlisko odpowiada „adresowi” organizmu, a nisza ekologiczna jego „zawodowi” i pełnemu zestawowi wymagań.'
  - question: 'Dlaczego do bioindykacji stanu czystości środowiska wykorzystuje się przede wszystkim stenobionty, a nie eurybionty?'
    options:
      - text: 'Stenobionty mają wąski zakres tolerancji na badany czynnik, więc nawet niewielka jego zmiana wyraźnie wpływa na ich obecność i kondycję.'
        correct: true
      - text: 'Stenobionty potrafią przetrwać w każdych warunkach, nawet przy skrajnym skażeniu środowiska.'
        feedback: 'Szeroka wytrzymałość na zmienne warunki to cecha eurybiontów, nie stenobiontów.'
      - text: 'Stenobionty występują wyłącznie w ekosystemach morskich i nie żyją na lądzie.'
        feedback: 'Stenobionty żyją we wszystkich typach środowisk, np. porosty krzaczkowate na lądzie czy pstrągi w rzekach.'
    explanation: 'Wąska tolerancja sprawia, że obecność stenobiontu precyzyjnie wskazuje określony przedział wartości czynnika środowiskowego.'
  - question: 'Na korze drzew liściastych w badanym parku miejskim występują wyłącznie porosty skorupiaste, a brakuje plech listkowatych i krzaczkowatych. O czym świadczy ten wynik?'
    options:
      - text: 'O silnym lub średnim zanieczyszczeniu powietrza dwutlenkiem siarki (strefy II–III skali porostowej).'
        correct: true
      - text: 'O całkowicie czystym powietrzu pozbawionym zanieczyszczeń siarkowych (strefa VII).'
        feedback: 'W strefie VII występują wrażliwe porosty krzaczkowate (np. brodaczki).'
      - text: 'O występowaniu pustyni porostowej (strefa I).'
        feedback: 'W pustyni porostowej nie występują żadne porosty – nawet skorupiaste.'
    explanation: 'Obecność wyłącznie najbardziej odpornych porostów skorupiastych wskazuje na strefy II–III (powietrze silnie lub średnio zanieczyszczone).'
  - question: 'Który zestaw cech jest charakterystyczny dla hydrofitów (roślin wodnych) o liściach zanurzonych?'
    options:
      - text: 'Silnie rozwinięta aerenchyma, brak aparatów szparkowych i kutykuli oraz redukcja tkanek mechanicznych i przewodzących.'
        correct: true
      - text: 'Gruba kutykula, szparki w głębokich kryptach oraz rozbudowany miękisz wodonośny.'
        feedback: 'To zespół przystosowań kserofitów chroniący przed utratą wody na suchym lądzie.'
      - text: 'Rozległy korzeń palowy sięgający głęboko w podłoże oraz liczne włókna sklerenchymy w liściach.'
        feedback: 'W wodzie siła wyporu zastępuje tkanki mechaniczne, a korzenie służą co najwyżej do zakotwiczenia.'
    explanation: 'Rośliny zanurzone chłoną wodę i gazy całą powierzchnią, a przestwory aerenchymy magazynują gazy i nadają pędowi wyporność.'
```

## Podsumowanie

- Na organizmy działają **czynniki abiotyczne** (nieożywione) i **biotyczne** (ożywione). **Siedlisko** to miejsce życia organizmu, a **nisza ekologiczna** to jego rola, wymagania i sieć powiązań w ekosystemie.
- **Tolerancja ekologiczna** wyznacza minimum, maksimum, strefy stresu (pesimum) i optimum; na podstawie krzywej tolerancji można określić środowisko życia gatunku.
- W **bioindykacji** stosuje się **stenobionty** (np. porosty w skali porostowej), ponieważ ich wąska tolerancja pozwala precyzyjnie ocenić natężenie czynnika.
- Rośliny dzielimy według adaptacji wodnych na **hydrofity** (aerenchyma, redukcja tkanek), **higrofity** (cienkie duże liście, hydatody), **mezofity** (pośrednie, zrzucanie liści na zimę) i **kserofity** (sklerofity ograniczające transpirację oraz sukulenty magazynujące wodę).
