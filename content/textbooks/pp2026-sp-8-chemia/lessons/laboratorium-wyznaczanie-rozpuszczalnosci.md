---
title: "Laboratorium: wyznaczamy rozpuszczalność soli i szukamy błędów"
requirements: ["4.3"]
minutes: 45
status: szkic
goals:
  - 'wyznaczysz doświadczalnie rozpuszczalność soli w wodzie metodą odparowania rozpuszczalnika z odważonej porcji roztworu nasyconego,'
  - 'wyznaczysz rozpuszczalność soli drugą metodą – przez dodanie odważonego nadmiaru soli, odsączenie, wysuszenie i zważenie nierozpuszczonej pozostałości,'
  - 'porównasz wynik doświadczalny z danymi tablicowymi (np. dla NaCl w 20 °C ok. 36,0 g/100 g wody),'
  - 'wskażesz źródła błędów pomiarowych, przewidzisz kierunek zniekształcenia wyniku i zaproponujesz konkretne ulepszenia procedury.'
keywords: [wyznaczanie rozpuszczalności, parownica, odparowanie, sączenie, bibuła filtracyjna, błędy pomiarowe, suszenie do stałej masy]
---

## Skąd chemicy znają liczby z tablic rozpuszczalności?

W poprzedniej lekcji korzystaliśmy z gotowej tabeli rozpuszczalności: w $20^\circ\text{C}$ w $100\ \text{g}$ wody rozpuszcza się dokładnie **$36{,}0\ \text{g}$ chlorku sodu ($\text{NaCl}$)**. Ale skąd autorzy tablic w ogóle znają tę liczbę? Nie wyliczyli jej z głowy – ktoś musiał ją rzetelnie **zmierzyć w laboratorium**!

Podczas dzisiejszego laboratorium poznasz i przeanalizujesz **dwie klasyczne metody doświadczalnego wyznaczania rozpuszczalności** soli w wodzie, porównasz wyniki pomiarów z literaturą i wcielisz się w rolę badaczki lub badacza tropiącego źródła błędów pomiarowych.

## Warunek startowy: skąd pewność, że roztwór jest nasycony?

```scene
model: chemia/roztwor-i-rozpuszczalnosc
title: 'Kiedy roztwór jest naprawdę nasycony?'
caption: 'Model z danych tablicowych: 50 g wody, sól dosypywana porcjami. W prawdziwym pomiarze wynik zawsze trochę odbiega od tablic – o tym jest dalsza część lekcji.'
height: 460
params: { woda: 50 }
controls:
  - id: sol
    label: Substancja
    type: choice
    options: [{ value: NaCl, label: NaCl }, { value: KNO3, label: KNO₃ }]
  - { id: temperatura, label: Temperatura, type: slider, min: 0, max: 80, step: 10, value: 20, unit: '°C' }
  - { id: masa, label: Masa wsypanej soli, type: slider, min: 0, max: 40, step: 1, value: 10, unit: g }
steps:
  - title: Pierwsza porcja
    text: 'Do 50 g wody o temperaturze $20^\circ\text{C}$ wsypano 10 g $\text{NaCl}$ i wymieszano. Na dnie nic nie zostało – roztwór jest nienasycony, więc do pomiaru rozpuszczalności jeszcze się nie nadaje.'
    state: { sol: NaCl, temperatura: 20, masa: 10 }
  - title: Dosypujemy dalej
    text: 'Przy 18 g roztwór jest już nasycony, ale w pracowni tego nie widać: ciecz wygląda tak samo jak przed chwilą.'
    state: { sol: NaCl, temperatura: 20, masa: 18 }
  - title: Osad, którego nie ubywa
    text: 'Dopiero **nadmiar** daje pewność. Po wsypaniu 25 g na dnie zostaje osad i mimo mieszania już nie maleje – ciecz nad nim jest roztworem nasyconym. Według tablic powinno zostać 7 g osadu.'
    state: { sol: NaCl, temperatura: 20, masa: 25 }
  - title: Dlaczego mierzymy temperaturę?
    text: 'Ten sam nadmiar, ale azotan(V) potasu: w $20^\circ\text{C}$ w 50 g wody rozpuszcza się 16 g, na dnie leży 9 g.'
    state: { sol: KNO3, temperatura: 20, masa: 25 }
  - title: Wystarczy 10 stopni
    text: 'Gdy roztwór ogrzeje się do $30^\circ\text{C}$, rozpuszczają się już 23 g i osadu zostają 2 g. Wynik pomiaru byłby zupełnie inny! Dlatego temperaturę kontrolujemy termometrem przez cały czas i zapisujemy w dzienniku.'
    state: { sol: KNO3, temperatura: 30, masa: 25 }
parts:
  - id: zlewka
    name: Zlewka z 50 g wody
    text: 'Nad zlewką temperatura roztworu – bez niej wartość rozpuszczalności nic nie mówi.'
  - id: osad
    name: Nierozpuszczony osad
    text: 'Znak, że ciecz nad nim jest roztworem nasyconym. W Metodzie 2 właśnie ten osad odsącza się, suszy i waży.'
  - id: lupa
    name: Powiększenie roztworu
    text: 'Drobiny soli w cieczy nad osadem (umownie). W roztworze nasyconym jest ich tyle, ile najwyżej może być w tej temperaturze.'
  - id: odczyty
    name: Odczyty z tablic
    text: 'Limit dla 50 g wody to połowa rozpuszczalności z tablic. „W roztworze” – tyle soli rozpuściło się naprawdę.'
  - id: punkt
    name: Punkt na wykresie
    text: 'Gdy leży nad krzywą, w zlewce jest osad.'
```

W obu metodach kluczowy jest punkt wyjścia: roztwór musi być **naprawdę nasycony** w znanej, zmierzonej temperaturze (np. $20^\circ\text{C}$). Jak to zapewnić?

- Do wody o zmierzonej temperaturze dosypujemy sól porcjami przy energicznym mieszaniu bagietką.
- Gdy na dnie zlewki pozostaje wyraźna warstwa nierozpuszczonej soli i mimo dalszego mieszania przez kilka minut jej ilość już nie maleje, ciecz nad osadem to **roztwór nasycony**.
- Zawsze mierzymy temperaturę tego roztworu **termometrem** i zapisujemy ją w dzienniku (ponieważ bez podania temperatury wartość rozpuszczalności nic nie mówi!).

```callout
kind: uwaga
title: BHP przy ogrzewaniu parownicy i sączeniu
text: 'Podczas odparowywania roztworu zawsze zakładaj **okulary ochronne i fartuch** – gorący roztwór soli potrafi pryskać drobnymi kropelkami! Gorącą parownicę zdejmuj wyłącznie za pomocą **szczypiec laboratoryjnych** i nigdy nie stawiaj gorącego naczynia bezpośrednio na szalce wagi elektronicznej – najpierw ostudź je na płytce ceramicznej lub siatce do temperatury pokojowej.'
```

## Metoda 1: Odparowanie rozpuszczalnika z porcji roztworu nasyconego

```scene
model: chemia/stezenie-procentowe
title: 'Metoda 1: trzy ważenia parownicy'
caption: 'Schemat doświadczenia z liczbami z tabeli pomiarów w tej lekcji (NaCl, 20 °C). Parownicę ogrzewa się łagodnie, w okularach ochronnych, a waży dopiero po ostudzeniu.'
height: 440
params: { naczynie: parownica, skala: 40, dokl: 2, tara: 42.5, tarowanie: false, ms: 8.9, woda: 25.1 }
controls:
  - { id: odparuj, label: Odparowana woda, type: slider, min: 0, max: 25.1, step: 0.1, value: 0, unit: g }
steps:
  - title: 'Pierwsze ważenie: pusta parownica'
    text: 'Sucha, pusta parownica ma masę $m_1 = 42{,}50\ \text{g}$. Wagi nie tarujemy – masę naczynia odejmiemy sami.'
    state: { ms: 0, woda: 0, odparuj: 0, pokaz: waga }
  - title: 'Drugie ważenie: z roztworem nasyconym'
    text: 'Do parownicy trafia porcja klarownego roztworu znad osadu. Waga pokazuje $m_2 = 76{,}50\ \text{g}$. Wiemy, ile waży roztwór ($76{,}50 - 42{,}50 = 34{,}00\ \text{g}$), ale jeszcze nie wiemy, ile w nim soli, a ile wody.'
    state: { ms: 8.9, woda: 25.1, odparuj: 0, pokaz: waga }
  - title: Odparowujemy wodę do sucha
    text: 'Podczas łagodnego ogrzewania ulatuje tylko woda. Na dnie zostaje sucha, biała sól. Po ostudzeniu waga pokazuje $m_3 = 51{,}40\ \text{g}$.'
    state: { ms: 8.9, woda: 25.1, odparuj: 25.1, pokaz: waga }
  - title: Dwa odejmowania
    text: 'Kremowy klocek to sól: $m_s = m_3 - m_1 = 51{,}40 - 42{,}50 = 8{,}90\ \text{g}$. Pusty niebieski zarys to woda, która odparowała: $m_{\text{wody}} = m_2 - m_3 = 76{,}50 - 51{,}40 = 25{,}10\ \text{g}$.'
    state: { ms: 8.9, woda: 25.1, odparuj: 25.1, pokaz: masy }
  - title: Przeliczamy na 100 g wody
    text: 'Skoro 8,90 g soli nasycało 25,10 g wody, to na 100 g wody przypada $R = 8{,}90 : 25{,}10 \cdot 100\ \text{g} \approx 35{,}5\ \text{g}$. Tablice podają 36,0 g – blisko!'
    state: { ms: 8.9, woda: 25.1, odparuj: 25.1, pokaz: R }
parts:
  - id: waga
    name: Waga (bez tarowania)
    text: 'Pokazuje masę parownicy razem z zawartością: kolejno $m_1$, $m_2$ i $m_3$.'
  - id: naczynie
    name: Parownica
    text: 'Porcelanowe naczynie do odparowywania. Najpierw jest w niej klarowny roztwór nasycony, na końcu – sama sucha sól.'
  - id: klocki
    name: Porcja roztworu przed odparowaniem
    text: 'Kremowy klocek – sól, niebieski – woda. Razem $m_2 - m_1$.'
  - id: klocki-po
    name: Po odparowaniu
    text: 'Zostaje tylko sól. Pusty zarys to woda, która uleciała jako para.'
  - id: odczyty
    name: Obliczenia
    text: 'Masa soli, masa wody w pobranej porcji roztworu i rozpuszczalność przeliczona na 100 g wody.'
```

Pomysł jest genialnie prosty: bierzemy dowolną porcję klarownego roztworu nasyconego (nie musi to być wcale $100\ \text{g}$ wody!), ważymy ją w parownicy, odparowujemy całą wodę do sucha i ważymy suchą sól, która została na dnie. Z różnicy mas znamy dokładnie zarówno masę soli, jak i masę odparowanej wody!

**Sprzęt i odczynniki:** zlewka z roztworem nasyconym $\text{NaCl}$ (z niewielkim osadem na dnie), lejek z sączkiem lub pipeta, **parownica porcelanowa**, waga laboratoryjna, termometr, palnik i trójnóg z siatką (najlepiej łaźnia wodna), szczypce.

```steps
title: Przebieg doświadczenia – Metoda 1 (odparowanie)
steps:
  - icon: '1'
    title: 'Zważ pustą, suchą parownicę'
    text: 'Zapisz w tabeli jej dokładną masę jako $m_1$.'
  - icon: '2'
    title: 'Wlej porcję klarownego roztworu nasyconego i zważ ponownie'
    text: 'Ostrożnie odsącz lub odciągnij pipetą klarowny roztwór znad osadu (bez ani jednego ziarenka z dna!) do parownicy. Zapisz masę parownicy z roztworem jako $m_2$ oraz temperaturę roztworu.'
  - icon: '3'
    title: 'Powoli odparuj całą wodę do sucha'
    text: 'Ogrzewaj parownicę łagodnie (najlepiej na łaźni wodnej lub na małym płomieniu, a pod koniec przykryj ją szkiełkiem zegarkowym, aby sól nie pryskała). Kontynuuj, aż pozostanie całkowicie suchy biały osad.'
  - icon: '4'
    title: 'Ostudź parownicę i zważ z suchą solą'
    text: 'Gdy parownica osiągnie temperaturę pokojową, zważ ją i zapisz masę jako $m_3$. Dla pewności można jeszcze raz lekko podsuszyć, ostudzić i zważyć – gdy wynik się nie zmienia, osiągnięto tzw. **stałą masę**.'
done: 'Mamy wszystkie trzy liczby (m₁, m₂, m₃) – czas policzyć rozpuszczalność!'
```

### Realistyczne pomiary i obliczenia (Metoda 1, NaCl w 20 °C)

| Pomiar / obliczenie | Symbol | Wartość | Sposób wyznaczenia |
| :--- | :---: | :---: | :--- |
| Masa pustej, suchej parownicy | $m_1$ | $42{,}50\ \text{g}$ | pomiar na wadze |
| Masa parownicy z roztworem nasyconym ($20^\circ\text{C}$) | $m_2$ | $76{,}50\ \text{g}$ | pomiar na wadze |
| Masa parownicy z suchą solą po odparowaniu | $m_3$ | $51{,}40\ \text{g}$ | pomiar po ostudzeniu |
| Masa pobranego roztworu nasyconego | $m_r$ | $34{,}00\ \text{g}$ | $m_2 - m_1 = 76{,}50 - 42{,}50$ |
| **Masa rozpuszczonej soli** | **$m_s$** | **$8{,}90\ \text{g}$** | **$m_3 - m_1 = 51{,}40 - 42{,}50$** |
| **Masa odparowanej wody** | **$m_{\text{wody}}$** | **$25{,}10\ \text{g}$** | **$m_2 - m_3 = 76{,}50 - 51{,}40$** |

Teraz przeliczamy wynik z $25{,}10\ \text{g}$ wody na standardowe $100\ \text{g}$ wody:

```derivation
title: 'Obliczenie rozpuszczalności NaCl z danych pomiarowych (Metoda 1)'
steps:
  - label: 'Krok 1 – Masa suchej soli ($m_s = m_3 - m_1$)'
    eq: 'm_s = 51{,}40\ \text{g} - 42{,}50\ \text{g} = 8{,}90\ \text{g}'
    op: 'Obliczamy masę wody, która odparowała ($m_{\text{wody}} = m_2 - m_3$)'
    why: 'Podczas ogrzewania uleciała wyłącznie woda, więc spadek masy parownicy z zawartością to dokładnie masa wody w badanej porcji roztworu.'
  - label: 'Krok 2 – Masa odparowanej wody'
    eq: 'm_{\text{wody}} = 76{,}50\ \text{g} - 51{,}40\ \text{g} = 25{,}10\ \text{g}'
    op: 'Zapisujemy wzór na rozpuszczalność w $100\ \text{g}$ wody'
    why: 'Rozpuszczalność podajemy zawsze w przeliczeniu na $100\ \text{g}$ rozpuszczalnika, a nie na losową porcję $25{,}10\ \text{g}$.'
  - label: 'Krok 3 – Wzór na rozpuszczalność'
    eq: 'R = \frac{m_s}{m_{\text{wody}}} \cdot 100\ \text{g}'
    op: 'Podstawiamy $m_s = 8{,}90\ \text{g}$ oraz $m_{\text{wody}} = 25{,}10\ \text{g}$'
    why: 'W liczniku wpisujemy masę soli, a w mianowniku masę wody, w której ta sól była rozpuszczona.'
  - label: 'Krok 4 – Podstawienie danych'
    eq: 'R = \frac{8{,}90\ \text{g}}{25{,}10\ \text{g}} \cdot 100\ \text{g}'
    op: 'Skracamy gramy w ułamku i zaokrąglamy wynik do jednego miejsca po przecinku'
    why: 'Wartość tablicową podaje się z dokładnością do $0{,}1\ \text{g}$, więc wynik zaokrąglamy tak samo.'
  - label: 'Krok 5 – Wyznaczona rozpuszczalność'
    eq: 'R \approx 35{,}5\ \text{g} / 100\ \text{g}\ \text{wody}'
result: 'Wyznaczona rozpuszczalność wynosi około **$35{,}5\ \text{g} / 100\ \text{g}$ wody**.'
```

**Porównanie z literaturą:** Tablice chemiczne podają dla $\text{NaCl}$ w $20^\circ\text{C}$ wartość **$36{,}0\ \text{g}/100\ \text{g}$ wody**. Nasz wynik ($35{,}5\ \text{g}$) różni się zaledwie o $-0{,}5\ \text{g}$ (czyli około $1{,}4\%$ – znakomita dokładność jak na szkolną pracownię!).

## Metoda 2: Odważony nadmiar soli i odsączenie pozostałości

W drugiej metodzie w ogóle nie gotujemy roztworu! Zamiast tego do dokładnie odmierzonej porcji wody (np. $50{,}0\ \text{g}$) wsypujemy **świadomie odważony nadmiar soli** (więcej, niż się zmieści), mieszamy aż roztwór się nasyci, a potem odsączamy, suszymy i ważymy tę sól, która **nie dała rady się rozpuścić**. Różnica między solą wsypaną a pozostałą na sączku to dokładnie masa soli rozpuszczonej!

**Sprzęt i odczynniki:** zlewka, waga laboratoryjna, szkiełko zegarkowe, szpatułka, cylinder miarowy, bagietka, termometr, lejek, **bibuła filtracyjna (sączek)**, kolba stożkowa na przesącz, suszarka (lub ciepłe miejsce do wysuszenia sączka).

```steps
title: Przebieg doświadczenia – Metoda 2 (nadmiar i odsączenie)
steps:
  - icon: '1'
    title: 'Odmierz wodę i odważ nadmiar soli'
    text: 'Do zlewki wlej dokładnie $50{,}0\ \text{g}$ ($50{,}0\ \text{cm}^3$) wody destylowanej o zmierzonej temperaturze ($20^\circ\text{C}$). Na wytarowanym szkiełku odważ wyraźny nadmiar $\text{NaCl}$, np. $m_{\text{wsyp}} = 25{,}0\ \text{g}$ (wiemy, że w $50\ \text{g}$ wody zmieści się poniżej $20\ \text{g}$ soli).'
  - icon: '2'
    title: 'Wsyp całą sól i długo mieszaj'
    text: 'Przesyp ostrożnie całą odważoną sól do zlewki i mieszaj bagietką przez kilka minut, aż roztwór całkowicie się nasyci, a na dnie pozostanie nierozpuszczony osad.'
  - icon: '3'
    title: 'Zważ suchy sączek i odsącz osad'
    text: 'Zważ suchy sączek z bibuły filtracyjnej ($m_{\text{filtru}}$) przed włożeniem go do lejka. Przelej zawartość zlewki przez sączek. Jeśli na ściankach zlewki zostały kryształki osadu, spłucz je na sączek **częścią zebranego przesączu** (nigdy czystą wodą, bo rozpuściłaby osad!).'
  - icon: '4'
    title: 'Wysusz sączek z osadem i zważ'
    text: 'Ostrożnie wyjmij sączek z nierozpuszczoną solą, wysusz go dokładnie do stałej masy (w suszarce lub na szalce w ciepłym miejscu), ostudź i zważ ($m_{\text{razem}}$).'
done: 'Różnica między solą wsypaną a odsączoną pokaże nam, ile gramów rozpuściło się w 50 g wody!'
```

### Realistyczne pomiary i obliczenia (Metoda 2, NaCl w 20 °C)

| Pomiar / obliczenie | Symbol | Wartość | Sposób wyznaczenia |
| :--- | :---: | :---: | :--- |
| Masa użytej wody ($20^\circ\text{C}$) | $m_{\text{wody}}$ | $50{,}0\ \text{g}$ | pomiar / cylinder miarowy |
| Masa wsypanej soli (nadmiar) | $m_{\text{wsyp}}$ | $25{,}0\ \text{g}$ | odważono na wadze |
| Masa suchego sączka przed sączeniem | $m_{\text{filtru}}$ | $1{,}20\ \text{g}$ | pomiar na wadze |
| Masa sączka z wysuszonym osadem | $m_{\text{razem}}$ | $7{,}70\ \text{g}$ | pomiar po wysuszeniu |
| Masa nierozpuszczonej soli (osadu) | $m_{\text{osadu}}$ | $6{,}50\ \text{g}$ | $7{,}70 - 1{,}20$ |
| **Masa soli, która się rozpuściła** | **$m_s$** | **$18{,}50\ \text{g}$** | **$25{,}0 - 6{,}50$** |

Przeliczamy wynik z tabeli na $100\ \text{g}$ wody:

```derivation
title: 'Obliczenie rozpuszczalności NaCl z danych pomiarowych (Metoda 2)'
steps:
  - label: 'Krok 1 – Masa nierozpuszczonego osadu ($m_{\text{osadu}} = m_{\text{razem}} - m_{\text{filtru}}$)'
    eq: 'm_{\text{osadu}} = 7{,}70\ \text{g} - 1{,}20\ \text{g} = 6{,}50\ \text{g}'
    op: 'Odejmujemy masę osadu od masy całej wsypanej soli ($25{,}0\ \text{g}$)'
    why: 'Część soli, która nie została na sączku, rozpuściła się w $50{,}0\ \text{g}$ wody.'
  - label: 'Krok 2 – Masa soli rozpuszczonej w $50{,}0\ \text{g}$ wody'
    eq: 'm_s = 25{,}0\ \text{g} - 6{,}50\ \text{g} = 18{,}50\ \text{g}'
    op: 'Przeliczamy wynik z $50{,}0\ \text{g}$ wody na standardowe $100\ \text{g}$ wody'
    why: 'Skoro w $50{,}0\ \text{g}$ wody rozpuściło się $18{,}50\ \text{g}$ soli, to w dwa razy większej masie wody rozpuści się dwa razy więcej soli.'
  - label: 'Krok 3 – Podstawienie do wzoru na rozpuszczalność'
    eq: 'R = \frac{18{,}50\ \text{g}}{50{,}0\ \text{g}} \cdot 100\ \text{g}'
    op: 'Skracamy $\frac{100}{50} = 2$ i mnożymy $18{,}50 \cdot 2$'
    why: 'Otrzymujemy dokładną wartość rozpuszczalności przeliczoną na $100\ \text{g}$ wody.'
  - label: 'Krok 4 – Wyznaczona rozpuszczalność'
    eq: 'R = 37{,}0\ \text{g} / 100\ \text{g}\ \text{wody}'
result: 'Wyznaczona rozpuszczalność wynosi **$37{,}0\ \text{g} / 100\ \text{g}$ wody**.'
```

**Porównanie z literaturą:** Wobec wartości tablicowej $36{,}0\ \text{g}/100\ \text{g}$ wody wynik z Metody 2 ($37{,}0\ \text{g}$) jest o $+1{,}0\ \text{g}$ **zawyżony** (błąd względny ok. $2{,}8\%$). Dlaczego tak wyszło? Sprawdźmy typowe źródła błędów!

## Analiza źródeł błędów – jak poprawić wynik?

W prawdziwej nauce wynik, który nieco różni się od tablicowego, to nie porażka – to punkt startowy do detektywistycznej analizy! Zobacz, jak poszczególne niedokładności zniekształcają wyznaczoną rozpuszczalność i jak im zapobiegać:

| Źródło błędu | Metoda | Wpływ na wynik $R$ | Jak poprawić postępowanie? |
| :--- | :---: | :--- | :--- |
| **Rozchlapywanie soli** przy zbyt gwałtownym gotowaniu | 1 | **zaniża $R$** (część soli wyprysła, więc $m_s$ jest mniejsze, a $m_{\text{wody}}$ pozornie większe) | Odparowywać powoli na łaźni wodnej; pod koniec suszenia przykryć parownicę szkiełkiem zegarkowym. |
| **Niedosuszenie soli** w parownicy (została wilgoć) | 1 | **zawyża $R$** (woda w osadzie udaje sól: większe $m_s$, mniejsze $m_{\text{wody}}$) | Suszyć **do stałej masy** (powtórzyć podsuszanie, ostudzenie i ważenie aż wynik się nie zmienia). |
| **Ważenie gorącej parownicy** na wadze | 1 | fałszuje pomiar (zwykle **zaniża $m_3$** przez prądy unoszącego się ciepłego powietrza) | Zawsze ostudzić parownicę do temperatury pokojowej przed postawieniem na wadze. |
| **Część nierozpuszczonej soli została w zlewce** lub na bagietce | 2 | **zawyża $R$** (zważono za mało osadu, więc z odejmowania wychodzi za dużo soli rozpuszczonej) | Starannie przenieść cały osad na sączek, spłukując ścianki zlewki niewielką porcją **nasyconego przesączu**. |
| **Niedosuszenie sączka** z osadem | 2 | **zaniża $R$** (wilgoć zawyża masę osadu, więc po odjęciu wychodzi mniej soli rozpuszczonej) | Dokładnie wysuszyć sączek z osadem do stałej masy; nie używać zbyt grubej bibuły. |
| **Zbyt krótkie mieszanie** (roztwór nie zdążył się nasycić) | 1 i 2 | **zaniża $R$** (rozpuściło się mniej soli, niż wynosi rzeczywisty limit) | Mieszać dłużej i upewnić się, że ilość osadu na dnie już nie maleje. |
| **Wahania temperatury** w trakcie pomiaru | 1 i 2 | wyższa temp. zwykle **zawyża $R$**, niższa **zaniża $R$** (szczególnie silnie dla $\text{KNO}_3$!) | Kontrolować temperaturę termometrem przez cały czas i prowadzić doświadczenie w łaźni wodnej o stałej temperaturze. |

```callout
kind: zapamietaj
title: Dlaczego w Metodzie 2 NIE wolno spłukiwać osadu czystą wodą?
text: 'Jeśli na ściankach zlewki zostały kryształki nierozpuszczonej soli i spłuczesz je czystą wodą z tryskawki, ta czysta woda **rozpuści część osadu** i przeleci przez sączek! Wtedy zważony osad będzie sztucznie mały, a obliczona rozpuszczalność mocno zawyżona. Osad spłukujemy wyłącznie **przesączem** (roztworem już nasyconym, który nie rozpuści ani odrobiny więcej soli!).'
```

## Zadania z analizy danych i błędów

```match
title: Połącz błąd popełniony w pracowni z kierunkiem zmiany obliczonej rozpuszczalności R
pairs:
  - { left: 'Metoda 1: podczas gotowania część soli wyprysła poza parownicę', right: 'Wynik R będzie zaniżony (zmierzono za mało soli)' }
  - { left: 'Metoda 1: sól w parownicy była jeszcze lekko wilgotna podczas ważenia', right: 'Wynik R będzie zawyżony (woda została policzona jako sól)' }
  - { left: 'Metoda 2: sączek z osadem nie doschnął przed ważeniem', right: 'Wynik R będzie zaniżony (zawyżona masa osadu zmniejsza różnicę)' }
  - { left: 'Metoda 2: część nierozpuszczonej soli została przyklejona do zlewki', right: 'Wynik R będzie zawyżony (zaniżona masa osadu zwiększa różnicę)' }
```

```reveal
title: 'Zadanie 1 – oblicz rozpuszczalność KNO₃ z danych laboratoryjnych (Metoda 1)'
prompt: 'Zespół wyznaczył metodą odparowania rozpuszczalność azotanu(V) potasu ($\text{KNO}_3$) w temperaturze $20^\circ\text{C}$ i zapisał wyniki: masa pustej parownicy $m_1 = 38{,}0\ \text{g}$, masa parownicy z roztworem nasyconym $m_2 = 64{,}2\ \text{g}$, masa parownicy z suchą solą po odparowaniu i ostudzeniu $m_3 = 44{,}2\ \text{g}$. Oblicz wyznaczoną rozpuszczalność i porównaj ją z wartością literaturową ($31{,}6\ \text{g}/100\ \text{g}$ wody).'
hint: 'Oblicz osobno $m_s = m_3 - m_1$ oraz $m_{\text{wody}} = m_2 - m_3$, a następnie przelicz na $100\ \text{g}$ wody.'
steps:
  - label: 'Krok 1 – Masa suchej soli ($m_s = m_3 - m_1$)'
    eq: 'm_s = 44{,}2\ \text{g} - 38{,}0\ \text{g}'
    op: 'Obliczamy różnicę'
    why: 'Od masy parownicy z suchą solą odejmujemy masę samej parownicy.'
  - eq: 'm_s = 6{,}2\ \text{g}'
    op: 'Wyznaczamy masę wody, która odparowała ($m_{\text{wody}} = m_2 - m_3$)'
    why: 'Różnica masy przed odparowaniem i po odparowaniu daje masę wody w pobranej porcji roztworu.'
  - label: 'Krok 2 – Masa odparowanej wody'
    eq: 'm_{\text{wody}} = 64{,}2\ \text{g} - 44{,}2\ \text{g}'
    op: 'Obliczamy różnicę'
    why: 'Otrzymujemy dokładną masę wody potrzebną do przeliczenia na $100\ \text{g}$.'
  - eq: 'm_{\text{wody}} = 20{,}0\ \text{g}'
    op: 'Podstawiamy $m_s = 6{,}2\ \text{g}$ i $m_{\text{wody}} = 20{,}0\ \text{g}$ do wzoru na rozpuszczalność'
    why: 'Przeliczamy masę rozpuszczonej soli z $20{,}0\ \text{g}$ wody na standardowe $100\ \text{g}$ wody.'
  - label: 'Krok 3 – Rozpuszczalność $\text{KNO}_3$ w $20^\circ\text{C}$'
    eq: 'R = \frac{6{,}2\ \text{g}}{20{,}0\ \text{g}} \cdot 100\ \text{g}'
    op: 'Skracamy $\frac{100}{20} = 5$ i mnożymy $6{,}2 \cdot 5$'
    why: 'W $100\ \text{g}$ wody rozpuści się dokładnie pięć razy więcej soli niż w $20{,}0\ \text{g}$ wody.'
  - eq: 'R = 31{,}0\ \text{g} / 100\ \text{g}\ \text{wody}'
result: 'Wyznaczona rozpuszczalność to **$31{,}0\ \text{g} / 100\ \text{g}$ wody** – jest bardzo bliska wartości literaturowej ($31{,}6\ \text{g}$). Niewielka różnica ($-0{,}6\ \text{g}$) mogła wyniknąć np. z minimalnego rozchlapania albo niepełnego nasycenia roztworu.'
```

```reveal
title: 'Zadanie 2 – zagadka zaniżonego wyniku (Metoda 2)'
prompt: 'Podczas badania rozpuszczalności $\text{NaCl}$ w $20^\circ\text{C}$ Metodą 2 zespół otrzymał wynik $R = 31{,}0\ \text{g}/100\ \text{g}$ wody, czyli o $5\ \text{g}$ za mało w porównaniu z tablicami ($36{,}0\ \text{g}$). Zauważono, że bibuła filtracyjna z osadem była w dotyku chłodna i lekko wilgotna w momencie ważenia. Wyjaśnij krok po kroku, dlaczego wilgotny sączek spowodował właśnie **zaniżenie**, a nie zawyżenie wyniku!'
hint: 'Przypomnij sobie wzór na masę rozpuszczonej soli w Metodzie 2: $m_s = m_{\text{wsyp}} - m_{\text{osadu}}$. Co się dzieje z różnicą, gdy $m_{\text{osadu}}$ jest sztucznie za duże?'
answer: 'Woda uwięziona w wilgotnym sączku zwiększyła zmierzoną masę sączka z osadem ($m_{\text{razem}}$), przez co obliczona masa nierozpuszczonej soli ($m_{\text{osadu}}$) wyszła **sztucznie za duża**. Ponieważ masę soli rozpuszczonej liczymy przez odejmowanie ($m_s = m_{\text{wsyp}} - m_{\text{osadu}}$), odjęcie za dużej liczby dało **za małą masę soli rozpuszczonej $m_s$**, a w konsekwencji wyraźnie zaniżoną rozpuszczalność $R$. Poprawa: dosuszyć sączek w suszarce do stałej masy.'
```

## Sprawdź się

```quiz
title: Sprawdź się – laboratorium wyznaczania rozpuszczalności
questions:
  - question: 'W Metodzie 1 (odparowanie) zważono kolejno: pustą parownicę (40 g), parownicę z roztworem nasyconym (74 g) oraz parownicę z suchą solą po odparowaniu (49 g). Ile wynoszą masa soli i masa odparowanej wody?'
    options:
      - text: '9 g soli i 25 g wody'
        correct: true
      - text: '9 g soli i 34 g wody'
        feedback: '34 g to masa całego roztworu (74 g - 40 g), a nie samej wody! Masa wody to różnica przed i po odparowaniu: 74 g - 49 g = 25 g.'
      - text: '49 g soli i 25 g wody'
        feedback: 'Od 49 g trzeba odjąć masę samej parownicy (40 g), aby otrzymać masę soli (9 g).'
  - question: 'Co trzeba zrobić w Metodzie 1, aby mieć pewność, że cała woda naprawdę odparowała z soli w parownicy?'
    options:
      - text: 'Podgrzać osad ponownie, ostudzić, zważyć i powtarzać to aż dwie kolejne wagi dadzą ten sam wynik (suszenie do stałej masy).'
        correct: true
      - text: 'Zważyć parownicę natychmiast po zdjęciu z palnika, póki jest bardzo gorąca.'
        feedback: 'Gorącej parownicy nigdy nie stawiamy na wadze – prądy ciepłego powietrza fałszują odczyt i można uszkodzić wagę.'
      - text: 'Dolać kilku kropli wody, aby wyrównać powierzchnię soli.'
        feedback: 'Dolanie wody cofa efekt suszenia i zafałszowuje pomiar.'
  - question: 'Dlaczego w Metodzie 2 (z nadmiarem substancji stałej) przy przenoszeniu osadu ze zlewki na sączek NIE wolno spłukiwać zlewki czystą wodą?'
    options:
      - text: 'Ponieważ czysta woda rozpuściłaby część nierozpuszczonego osadu, zmniejszając jego masę i zawyżając wyznaczoną rozpuszczalność.'
        correct: true
      - text: 'Ponieważ czysta woda zniszczyłaby bibułę filtracyjną.'
        feedback: 'Bibuła filtracyjna bez problemu przepuszcza czystą wodę – problem polega na rozpuszczeniu odważanego osadu!'
      - text: 'Ponieważ czysta woda obniżyłaby wynik rozpuszczalności do zera.'
        feedback: 'Czysta woda rozpuszcza część osadu, co sztucznie obniża masę pozostałości na sączku i tym samym ZAWYŻA obliczoną rozpuszczalność.'
  - question: 'Podczas oznaczania rozpuszczalności soli w 20 °C Metodą 1 roztwór gwałtownie wrzał i drobne kryształki soli wyprysły z parownicy na stół. Jak ten błąd wpłynie na obliczoną wartość rozpuszczalności?'
    options:
      - text: 'Zaniży wynik, ponieważ w parownicy zostanie mniej suchej soli niż było w roztworze, a ubytek masy zostanie błędnie zaliczony do odparowanej wody.'
        correct: true
      - text: 'Zawyży wynik, ponieważ parownica stanie się lżejsza.'
        feedback: 'Lżejsza parownica po odparowaniu oznacza mniejszą masę soli (m₃ - m₁) i pozornie większą masę odparowanej wody (m₂ - m₃), więc wynik R będzie mniejszy!'
      - text: 'Nie wpłynie na wynik, bo wyprysła tylko niewielka ilość soli.'
        feedback: 'Każda utrata soli w trakcie odparowywania bezpośrednio zaniża licznik i zawyża mianownik we wzorze na R.'
  - question: 'Dlaczego w obu metodach wyznaczania rozpuszczalności należy koniecznie zapisać temperaturę roztworu?'
    options:
      - text: 'Ponieważ rozpuszczalność substancji zależy od temperatury i porównanie z literaturą ma sens tylko dla tej samej temperatury.'
        correct: true
      - text: 'Ponieważ waga elektroniczna wymaga wpisania temperatury, aby zważyć parownicę.'
        feedback: 'Waga waży masę bez pytania o temperaturę roztworu – temperatura jest potrzebna, bo sama rozpuszczalność zmienia się wraz z temperaturą!'
      - text: 'Ponieważ w 20 °C wszystkie sole mają dokładnie taką samą rozpuszczalność.'
        feedback: 'Każda sól ma własną, charakterystyczną rozpuszczalność w danej temperaturze.'
```

## Podsumowanie

- Rozpuszczalność substancji stałej w wodzie można wyznaczyć w pracowni dwiema metodami: przez **odparowanie rozpuszczalnika** z odważonej porcji roztworu nasyconego (Metoda 1) albo przez dodanie **odważonego nadmiaru soli** oraz odsączenie, wysuszenie i zważenie nierozpuszczonej pozostałości (Metoda 2).
- W Metodzie 1 kluczowe są trzy ważenia ($m_1$ – pusta parownica, $m_2$ – z roztworem, $m_3$ – z suchą solą): $m_s = m_3 - m_1$, $m_{\text{wody}} = m_2 - m_3$, a następnie $R = \frac{m_s}{m_{\text{wody}}} \cdot 100\ \text{g}$.
- W Metodzie 2 od masy wsypanej soli odejmujemy masę wysuszonego osadu na sączku ($m_s = m_{\text{wsyp}} - m_{\text{osadu}}$) i przeliczamy wynik na $100\ \text{g}$ wody.
- Wynik doświadczalny zawsze porównujemy z danymi tablicowymi dla **tej samej temperatury** (np. dla $\text{NaCl}$ w $20^\circ\text{C}$ ok. $36{,}0\ \text{g}/100\ \text{g}$ wody).
- Jakość pomiaru znacząco poprawiają: powolne odparowywanie bez pryskania, suszenie do stałej masy, studzenie naczyń przed ważeniem, spłukiwanie osadu przesączem oraz kontrola stałej temperatury.
