---
title: 'Projekt badawczy: matematyka w nauce i sztuce oraz cyfrowe modelowanie procesów'
requirements: ["S1.1", "S1.2", "VI.2", "VI.3"]
minutes: 45
status: szkic
goals:
  - wyszukasz i krytycznie przeanalizujesz przykłady zastosowania matematyki w naukach ścisłych, medycynie, technice, naukach społecznych lub sztuce, oceniając poprawność wnioskowania w źródłach,
  - dobierzesz model matematyczny do wybranego procesu rzeczywistego (np. dawkowania leku, wzrostu populacji, spłaty kredytu lub optymalizacji trasy) i zasymulujesz jego działanie w narzędziu cyfrowym,
  - wskażesz założenia i ograniczenia swojego modelu matematycznego oraz ocenisz adekwatność otrzymanych wyników wobec rzeczywistości,
  - przygotujesz przejrzystą prezentację lub raport badawczy dokumentujący źródła, obliczenia cyfrowe oraz końcowe wnioski.
keywords:
  - modelowanie matematyczne
  - ograniczenia modelu
  - matematyka w nauce i sztuce
  - krytyczna ocena wnioskowania
  - narzędzia cyfrowe
  - arkusz kalkulacyjny
  - GeoGebra
  - ciąg rekurencyjny
  - spłata kredytu
  - optymalizacja trasy
---

## Kiedy wzór chroni pacjenta – i kiedy bezbłędny rachunek daje absurdalny wynik?

Wyobraź sobie dwa realne problemy, z którymi matematycy, lekarze i inżynierowie stykają się każdego dnia.

W pierwszym problemie pacjent przyjmuje regularnie dawkę $100\ \text{mg}$ leku co $12$ godzin. W ciągu każdej dwunastogodzinnej przerwy organizm usuwa dokładnie połowę leku obecnego we krwi (zostaje więc ułamek $q = 0{,}5$). Intuicja mogłaby podpowiadać niepokojące pytanie: skoro pacjent bez końca dokłada nowe dawki po $100\ \text{mg}$, czy ilość leku w organizmie będzie rosła bez ograniczeń i w końcu zatruje pacjenta? Policzmy pierwsze cztery chwile tuż po przyjęciu dawki:

- po pierwszej dawce w organizmie jest $100\ \text{mg}$ leku;
- po drugiej dawce zostaje połowa pierwszej ($50\ \text{mg}$) i dochodzi nowa dawka ($100\ \text{mg}$), co daje $150\ \text{mg}$;
- po trzeciej dawce zostaje połowa poprzedniej ilości ($75\ \text{mg}$) plus $100\ \text{mg}$, co daje $175\ \text{mg}$;
- po czwartej dawce mamy $87{,}5\ \text{mg} + 100\ \text{mg} = 187{,}5\ \text{mg}$.

Przyrosty z każdą dawką maleją o połowę ($+50$, $+25$, $+12{,}5\ \text{mg}$...) i ilość leku nigdy nie przekroczy $200\ \text{mg}$ – granicy wyznaczonej przez model. Prosty model rekurencyjny (i zbieżny szereg geometryczny) natychmiast wyjaśnia, dlaczego przy regularnym dawkowaniu ilość leku w organizmie ustala się na stałym poziomie.

Teraz spójrz na drugi problem. W laboratorium startuje kolonia $1000$ bakterii, która podwaja swoją liczebność co godzinę: $N_n = 1000 \cdot 2^n$. Dla pierwszych kilku godzin wzór zgadza się z pomiarem co do sztuki. Jeśli jednak bezkrytycznie podstawisz do tego samego wzoru czas $n = 48$ godzin (zaledwie dwie doby), otrzymasz $1000 \cdot 2^{48} \approx 2{,}8 \cdot 10^{17}$ bakterii – przy masie jednej komórki bakteryjnej rzędu $10^{-12}\ \text{g}$ daje to blisko $280\ \text{kg}$ biomasy w jednej małej szalce laboratoryjnej! W rachunkach nie ma żadnego błędu arytmetycznego; zawiódł **model**, ponieważ wzór wykładniczy zakładał nieograniczony dostęp do pożywki i miejsca w szalce.

Ten kontrast jest sercem dzisiejszej lekcji projektowej. Nauczysz się dwóch kluczowych umiejętności badacza: jak **krytycznie analizować obecność matematyki w nauce i sztuce** oraz jak **budować, symulować cyfrowo i testować ograniczenia modeli matematycznych** opisujących procesy ze świata rzeczywistego.

```recap
title: 'Zanim zaczniesz projekt – przypomnij sobie narzędzia, z których powstają modele'
prompt: 'Większość realnych modeli w klasie trzeciej opiera się na ciągach, funkcjach wykładniczych i odległościach na płaszczyźnie. Otwórz wybraną zakładkę, jeśli chcesz odświeżyć wzory bazowe.'
tabs:
  - label: 'Ciąg geometryczny'
    text: 'W ciągu geometrycznym każdy kolejny wyraz powstaje przez pomnożenie poprzedniego przez stały iloraz $q$: $a_{n+1} = a_n \cdot q$, a wyraz ogólny wynosi $a_n = a_1 \cdot q^{n - 1}$. Tak zachowują się procesy ze stałym procentowym wzrostem lub zanikiem.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/ciag-geometryczny
    linkLabel: 'Wróć do ciągu geometrycznego'
  - label: 'Funkcja wykładnicza'
    text: 'Funkcja $f(x) = a^x$ ($a > 0$, $a \neq 1$) rośnie bardzo szybko dla $a > 1$ (wzrost kapitału, podział komórek) i maleje ku zeru dla $0 < a < 1$ (rozpad promieniotwórczy, spadek stężenia substancji).'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/funkcja-wykladnicza
    linkLabel: 'Wróć do funkcji wykładniczej'
  - label: 'Odległość na płaszczyźnie'
    text: 'Długość odcinka między punktami $A(x_A, y_A)$ i $B(x_B, y_B)$ wynosi $\lvert AB \rvert = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$ i stanowi fundament modeli tras, zasięgu nadajników oraz lokalizacji obiektów.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/symetrie-odleglosc-i-srodek-odcinka
    linkLabel: 'Wróć do odległości na płaszczyźnie'
  - label: 'Jak to się łączy z dzisiejszym projektem?'
    text: 'W szkole rozwiązujemy zwykle gotowe równania z podanymi danymi. W projekcie badawczym samodzielnie przekładasz zjawisko rzeczywiste na wzór (np. rekurencję, szereg geometryczny, fale trygonometryczne lub wektory), uruchamiasz symulację w arkuszu kalkulacyjnym, GeoGebrze lub Pythonie, a na końcu oceniasz, gdzie model przestaje pasować do rzeczywistości.'
```

## Cykl modelowania cyfrowego i krytyczna ocena źródeł

```callout
kind: definicja
title: 'Model matematyczny i jego ograniczenia'
text: |
  **Model matematyczny** to uproszczony opis wybranego wycinka rzeczywistości zapisany językiem matematyki (za pomocą wzorów, ciągów, funkcji, równań, nierówności lub figur geometrycznych).

  Każdy model opiera się na świadomych **założeniach upraszczających** (na przykład stałe oprocentowanie kredytu, płaski teren bez przeszkód, stałe tempo usuwania leku z organizmu). **Ograniczenia modelu** określają warunki i przedziały wartości, poza którymi te uproszczenia przestają być dopuszczalne i prowadzą do nieadekwatnych wniosków.
```

Niezależnie od tego, czy realizujesz projekt indywidualnie, czy w grupie, warto trzymać się uporządkowanej pięcioetapowej procedury pracy.

```steps
title: 'Pięć etapów projektu badawczego i modelowania cyfrowego'
steps:
  - icon: '1'
    title: 'Wybór tematu i pytania badawczego'
    text: 'Zdecyduj, czy analizujesz konkretny przykład zastosowania matematyki w nauce albo sztuce (na podstawie rzetelnej literatury popularnonaukowej lub prasy naukowej), czy modelujesz cyfrowo wybrany proces rzeczywisty (np. dawkowanie leku, wzrost populacji, spłatę kredytu, optymalizację trasy).'
  - icon: '2'
    title: 'Zapis założeń i dobór aparatu matematycznego'
    text: 'Wypisz jawnie wszystkie uproszczenia i nazwij zmienne wraz z jednostkami. Wybierz odpowiednie narzędzie matematyczne: ciąg rekurencyjny, szereg geometryczny, funkcję trygonometryczną, równanie okręgu lub rachunek wektorowy.'
  - icon: '3'
    title: 'Eksploracja w narzędziu cyfrowym'
    text: 'Przenieś model do **arkusza kalkulacyjnego** (tabele krok po kroku i wykresy), **GeoGebry** (dynamiczne suwaki i optymalizacja geometryczna) albo **Pythona** (szybkie symulacje wielu scenariuszy). Zmieniaj parametry, aby przetestować hipotezy typu „co się stanie, jeśli podwoję ratę albo zmniejszę dawkę?”.'
  - icon: '4'
    title: 'Analiza ograniczeń i kontrola poprawności wnioskowania'
    text: 'Sprawdź przypadki brzegowe (czas bardzo długi, małe wartości, ujemne parametry) i oceń, czy wynik ma sens praktyczny. Jeśli analizujesz artykuł lub film popularnonaukowy, samodzielnie przelicz kluczowy wzór i sprawdź, czy autor nie popełnił błędu logicznego albo nie naciągnął danych.'
  - icon: '5'
    title: 'Prezentacja wyników w formie ustalonej z nauczycielem'
    text: 'Uporządkuj pracę jako raport, prezentację slajdową, plakat lub interaktywny arkusz z komentarzem. Pokaż problem, przyjęte założenia, tabelę lub wykres z narzędzia cyfrowego, analizę matematyczną oraz wyraźne wnioski o ograniczeniach modelu.'
done: 'Zobacz teraz dwa pełne studia przypadków, które pokazują ten warsztat w praktyce!'
```

```callout
kind: uwaga
title: 'Trzy sygnały alarmowe podczas lektury tekstów popularnonaukowych o matematyce'
text: |
  Oceniając poprawność wnioskowania w artykule z internetu, prasy naukowej lub w opisie dzieła sztuki, zawsze zadaj trzy pytania kontrolne:
  1. **Czy pomiary nie zostały dobrane „pod tezę”?** (Na przykład dorysowywanie spiral złotego podziału na dowolnych zdjęciach w przypadkowych miejscach bez odniesienia do prawdziwej geometrii obiektu.)
  2. **Czy model nie jest rozciągany poza obszar ważności?** (Na przykład przewidywanie trendu na 50 lat do przodu na podstawie trzech punktów pomiarowych.)
  3. **Czy autor nie myli obliczeń na procentach, korelacji lub średniej z przyczynowością?** (Zbieżność dwóch wykresów w czasie nie dowodzi jeszcze, że jedno zjawisko powoduje drugie.)
```

## Studium przypadku 1: Cyfrowy model dawkowania leku (rekurencja i szereg)

Załóżmy, że w arkuszu kalkulacyjnym modelujemy stężenie leku przyjmowanego w stałej dawce $d = 80\ \text{mg}$ co $8$ godzin. Badania kliniczne wskazują, że po $8$ godzinach w organizmie pacjenta pozostaje $60\%$ substancji czynnej ($q = 0{,}6$), a pozostałe $40\%$ ulega usunięciu.

W arkuszu tworzymy kolumnę numeru dawki $n$ oraz kolumnę masy leku $a_n$ bezpośrednio po podaniu $n$-tej dawki. W komórce dla $n = 1$ wpisujemy `80`, a w kolejnych wierszach formułę rekurencyjną `= 0,6 * poprzednia_komorka + 80`:

| Numer dawki $n$ | Pozostałość poprzedniej ilości $0{,}6 a_{n-1}$ | Nowa dawka | Łączna masa leku $a_n$ |
|---:|---:|---:|---:|
| $1$ | $0\ \text{mg}$ | $80\ \text{mg}$ | $80{,}00\ \text{mg}$ |
| $2$ | $48{,}00\ \text{mg}$ | $80\ \text{mg}$ | $128{,}00\ \text{mg}$ |
| $3$ | $76{,}80\ \text{mg}$ | $80\ \text{mg}$ | $156{,}80\ \text{mg}$ |
| $4$ | $94{,}08\ \text{mg}$ | $80\ \text{mg}$ | $174{,}08\ \text{mg}$ |
| $10$ | $118{,}79\ \text{mg}$ | $80\ \text{mg}$ | $198{,}79\ \text{mg}$ |

Arkusz sugeruje mocną hipotezę: ciąg $(a_n)$ rośnie coraz wolniej i zbliża się do granicy $200\ \text{mg}$. Sprawdźmy tę hipotezę analitycznie za pomocą szeregu geometrycznego oraz równania granicznego!

```scene
model: matematyka/ciag-rekurencyjny-pajeczyna
title: 'Model dawkowania jako schodki'
caption: 'Niebieska prosta to przepis aₙ₊₁ = 0,6aₙ + 80, przerywana – przekątna y = x. Przycisk „Następny wyraz” (albo suwak dawek) dokłada kolejną dawkę, biały punkt (pierwsza dawka) przeciągasz po osi. Pod wykresem masy leku na jednej osi.'
height: 480
markers: false
params: { p: 0.6, d: 80, jednostka: mg, xmin: 0, xmax: 250, krokA1: 10 }
controls:
  - { id: a1, label: 'Pierwsza dawka a₁ (mg)', type: slider, min: 0, max: 250, step: 10, value: 80 }
  - { id: krok, label: 'Ile kolejnych dawek', type: slider, min: 0, max: 10, step: 1, value: 0 }
steps:
  - title: Przepis arkusza jako prosta
    text: 'Formuła z arkusza „$= 0{,}6 \cdot$ poprzednia $+ 80$” to prosta $y = 0{,}6x + 80$. Po pierwszej dawce w organizmie jest $a_1 = 80\ \text{mg}$.'
    focus: wykres-f
    state: { a1: 80, krok: 0 }
  - title: Te same liczby co w tabeli
    text: 'Schodki dają $a_2 = 128$, $a_3 = 156{,}8$, $a_4 = 174{,}08$ – dokładnie kolumnę arkusza. Każdy schodek jest niższy od poprzedniego.'
    focus: schodki
    state: { a1: 80, krok: 3 }
  - title: Róg przy przekątnej
    text: 'Schodki wpadają w róg, gdzie prosta przecina przekątną. Tam $g = 0{,}6g + 80$, czyli $g = 200$ – to granica z arkusza.'
    focus: punkt-staly
    state: { a1: 80, krok: 9 }
  - title: Dlaczego nigdy nie przekroczy 200 mg
    text: 'Z przepisu $a_{n+1} - 200 = 0{,}6 \cdot (a_n - 200)$: brak do $200$ mg maleje z każdą dawką o $40\%$ – ze $120$ do $72$, potem do $43{,}2$… Ujemna liczba pomnożona przez $0{,}6$ zostaje ujemna, więc masa leku pozostaje poniżej $200$ mg.'
    state: { a1: 80, krok: 4 }
  - title: Start powyżej granicy
    text: 'Gdyby w organizmie było na start $240$ mg, schodki schodziłyby w dół – także do $200$ mg. Przy $p = 0{,}6 < 1$ punkt stały przyciąga z obu stron.'
    state: { a1: 240, krok: 5 }
  - title: Twoja kolej
    text: 'Przeciągnij pierwszą dawkę i klikaj „Następny wyraz”. Czy granica $200$ mg zależy od pierwszej dawki?'
    state: { a1: 0, krok: 0 }
parts:
  - id: wykres-f
    name: 'Przepis y = 0,6x + 80'
    text: 'Z masy leku po jednej dawce liczy masę po następnej.'
  - id: przekatna
    name: Przekątna y = x
    text: 'Przenosi wynik z powrotem na oś poziomą.'
  - id: schodki
    name: Schodki
    text: 'Każdy narożnik na przekątnej to kolejny wyraz $a_n$.'
  - id: punkt-staly
    name: Punkt stały g = 200
    text: 'Masa, przy której dawka dokładnie równoważy usuwanie leku: $0{,}4 \cdot 200 = 80$.'
  - id: os
    name: Masy na osi
    text: 'Te same wyrazy na jednej osi – skoki w prawo coraz krótsze.'
  - id: przycisk
    name: Następna dawka
    text: 'Dokłada jeden krok przepisu.'
```

```derivation
title: 'Analityczna weryfikacja granicznego stężenia leku z modelu cyfrowego'
intro: 'Rozważamy ciąg rekurencyjny $a_1 = 80$ oraz $a_{n+1} = 0{,}6 a_n + 80$ (w miligramach). Wyznaczamy dokładną wartość graniczną masy leku w organizmie dla $n \to \infty$.'
steps:
  - label: 'Krok 1 – Rozpisanie wyrazu a_n jako sumy śladów wszystkich dawnych dawek'
    text: 'Każda wcześniejsza dawka $80\ \text{mg}$ była mnożona przez $0{,}6$ tyle razy, ile przerw minęło od jej podania. Po $n$-tej dawce łączna masa leku jest skończoną sumą wyrazów ciągu geometrycznego.'
    eq: 'a_n = 80 + 80 \cdot 0{,}6 + 80 \cdot 0{,}6^2 + \dots + 80 \cdot 0{,}6^{n - 1}'
    op: 'Przechodzimy do granicy przy $n \to \infty$ i sprawdzamy warunek zbieżności szeregu geometrycznego'
    why: 'Iloraz ciągu geometrycznego wynosi $q = 0{,}6$. Ponieważ zachodzi nierówność $\lvert 0{,}6 \rvert < 1$, nieskończony szereg geometryczny jest zbieżny i ma skończoną sumę.'
  - label: 'Krok 2 – Zastosowanie wzoru na sumę zbieżnego szeregu geometrycznego'
    eq: 'S = \frac{80}{1 - 0{,}6}'
    op: 'Obliczamy różnicę $1 - 0{,}6 = 0{,}4$ w mianowniku'
    why: 'Zamiana mianownika na ułamek dziesiętny $0{,}4$ (czyli $\frac{2}{5}$) pozwala łatwo wykonać dzielenie.'
  - label: 'Krok 3 – Wyznaczenie sumy granicznej'
    eq: 'S = \frac{80}{0{,}4}'
    op: 'Dzielimy $80$ przez $0{,}4$ (czyli mnożymy $80$ przez $\frac{5}{2}$)'
    why: 'Otrzymujemy dokładną wartość sumy zbieżnego szeregu geometrycznego.'
  - label: 'Krok 4 – Graniczna masa leku z szeregu geometrycznego'
    eq: 'S = 200'
    op: 'Przeprowadzamy niezależną kontrolę metodą punktu stałego: przechodzimy z $n \to \infty$ w równaniu $a_{n+1} = 0{,}6 a_n + 80$'
    why: 'Jeśli ciąg $(a_n)$ dąży do skończonej granicy $g$, to zarówno $a_n$, jak i $a_{n+1}$ dążą do tej samej liczby $g$.'
  - label: 'Krok 5 – Równanie punktu stałego'
    eq: 'g = 0{,}6 g + 80'
    op: 'Odejmujemy $0{,}6 g$ od obu stron równania granicznego'
    why: 'Zgrupowanie wyrazów z niewiadomą $g$ po lewej stronie daje proste równanie liniowe.'
  - label: 'Krok 6 – Uproszczone równanie graniczne'
    eq: '0{,}4 g = 80'
    op: 'Dzielimy obie strony równania przez $0{,}4$'
    why: 'Potwierdzamy dokładnie ten sam wynik niezależną metodą punktu stałego.'
  - label: 'Krok 7 – Weryfikacja granicy z rekurencji'
    eq: 'g = 200'
result: 'W przyjętym modelu masa leku w organizmie rośnie ściśle monotonicznie i dąży do granicy $200\ \text{mg}$, nigdy jej nie przekraczając. **Ograniczenia modelu:** wzór zakłada natychmiastowe wchłanianie leku, identyczne ośmiogodzinne przerwy oraz stałą sprawność wątroby i nerek; pomija też spadek stężenia tuż przed kolejną dawką (w stanie granicznym masa leku tuż przed następną dawką dąży do $0{,}6 \cdot 200\ \text{mg}$, czyli $120\ \text{mg}$, co lekarz musi porównać z minimalnym progiem skuteczności).'
```

## Studium przypadku 2: Spłata kredytu i prawda o matematyce w sztuce

Drugim klasycznym zastosowaniem arkusza kalkulacyjnego jest modelowanie **spłaty kredytu ratalnego**. Załóżmy, że kwota pożyczki wynosi $K_0 = 10\,000\ \text{zł}$, miesięczne oprocentowanie wynosi $r = 1\%$ (czyli $0{,}01$), a stała miesięczna rata wynosi $R = 500\ \text{zł}$. Na końcu każdego miesiąca bank najpierw nalicza odsetki ($1\%$ bieżącego zadłużenia), a potem odejmuje wpłaconą ratę $R$:

$$
K_{n + 1} = 1{,}01 \cdot K_n - R
$$

Sprawdźmy w modelu, jak zmienia się dług w pierwszych dwóch miesiącach i przy jakiej racie kredyt przestałby w ogóle maleć!

```scene
model: matematyka/ciag-rekurencyjny-pajeczyna
title: 'Kredyt: kiedy dług stoi w miejscu?'
caption: 'Przepis Kₙ₊₁ = 1,01Kₙ − R na wykresie pajęczynowym (widać tylko fragment osi od 6000 do 12 000 zł). Suwak R zmienia ratę, przycisk „Następny wyraz” (albo suwak miesięcy) dokłada kolejny miesiąc.'
height: 480
markers: false
params: { p: 1.01, a1: 10000, litera: K, od: 0, dokl: 2, xmin: 6000, xmax: 12000, krokA1: 500 }
controls:
  - { id: R, label: 'Rata R (zł)', type: slider, min: 0, max: 700, step: 50, value: 500 }
  - { id: krok, label: 'Ile miesięcy', type: slider, min: 0, max: 10, step: 1, value: 0 }
steps:
  - title: Prosta pod przekątną
    text: 'Dla raty $R = 500$ zł prosta $y = 1{,}01x - 500$ leży w tym fragmencie pod przekątną: każdy miesiąc kończy się mniejszym długiem niż się zaczął.'
    focus: wykres-f
    state: { R: 500, krok: 0, a1: 10000 }
  - title: Schodki w lewo
    text: 'Z $K_0 = 10\,000$ zł dostajemy $K_1 = 9600$, $K_2 = 9196$ – schodki idą w lewo i są coraz dłuższe, bo odsetki maleją razem z długiem.'
    focus: schodki
    state: { R: 500, krok: 4, a1: 10000 }
  - title: Rata równa odsetkom
    text: 'Dla $R = 100$ zł prosta przecina przekątną dokładnie w $10\,000$: $g = 1{,}01g - 100$ daje $g = 10\,000$. Rata pokrywa same odsetki – dług stoi w miejscu.'
    focus: punkt-staly
    state: { R: 100, krok: 4, a1: 10000 }
  - title: Rata za mała
    text: 'Dla $R = 50$ zł punkt stały $g = 5000$ leży poniżej długu, a odległość od niego rośnie $1{,}01$ razy na miesiąc – dług rośnie.'
    state: { R: 50, krok: 6, a1: 10000 }
  - title: Twoja kolej
    text: 'Zmieniaj ratę i obserwuj, po której stronie przekątnej leży prosta w punkcie $10\,000$. Jak to się ma do warunku $R > 100$?'
    state: { R: 300, krok: 0, a1: 10000 }
parts:
  - id: wykres-f
    name: 'Przepis y = 1,01x − R'
    text: 'Odsetki $1\%$ i odjęcie raty – z długu na początku miesiąca liczy dług na końcu.'
  - id: przekatna
    name: Przekątna y = x
    text: 'Prosta pod nią – dług maleje, nad nią – rośnie.'
  - id: schodki
    name: Schodki
    text: 'Kolejne miesiące spłaty.'
  - id: punkt-staly
    name: Punkt stały g = 100R
    text: 'Dług, przy którym rata równa się odsetkom ($0{,}01g = R$). Start poniżej $g$ – dług maleje, powyżej – rośnie.'
  - id: os
    name: Dług na osi
    text: 'Kolejne wartości długu: skoki w lewo – spłata postępuje.'
  - id: przycisk
    name: Następny miesiąc
    text: 'Dokłada jeden miesiąc modelu.'
```

```derivation
title: 'Model spłaty kredytu i wyznaczenie minimalnej sensownej raty'
intro: 'Dla zadłużenia początkowego $K_0 = 10\,000\ \text{zł}$, miesięcznej stopy procentowej $1\%$ oraz raty $R = 500\ \text{zł}$ obliczamy zadłużenie po pierwszym i drugim miesiącu, a następnie badamy, dla jakich wartości raty $R$ dług w pierwszym miesiącu w ogóle nie maleje.'
steps:
  - label: 'Krok 1 – Zadłużenie po pierwszym miesiącu spłaty'
    text: 'Podstawiamy $K_0 = 10\,000$ oraz $R = 500$ do wzoru rekurencyjnego $K_1 = 1{,}01 \cdot K_0 - R$.'
    eq: 'K_1 = 1{,}01 \cdot 10\,000 - 500'
    op: 'Obliczamy $1{,}01 \cdot 10\,000 = 10\,100$ i odejmujemy ratę $500$'
    why: 'W pierwszym miesiącu bank nalicza $100\ \text{zł}$ odsetek, więc z raty $500\ \text{zł}$ dokładnie $400\ \text{zł}$ zmniejsza sam kapitał długu.'
  - label: 'Krok 2 – Wartość długu K_1 i przejście do drugiego miesiąca'
    eq: 'K_1 = 9\,600'
    op: 'Podstawiamy nowe zadłużenie $K_1 = 9\,600$ do tego samego wzoru dla drugiego miesiąca'
    why: 'W drugim miesiącu odsetki naliczają się od mniejszej kwoty $9\,600\ \text{zł}$, więc wyniosą już tylko $96\ \text{zł}$.'
  - label: 'Krok 3 – Wyrażenie na zadłużenie po drugim miesiącu'
    eq: 'K_2 = 1{,}01 \cdot 9\,600 - 500'
    op: 'Obliczamy $1{,}01 \cdot 9\,600 = 9\,696$ i odejmujemy ratę $500$'
    why: 'W drugim miesiącu kapitał spadnie o $404\ \text{zł}$ – wraz ze spłatą maleje część odsetkowa raty, a rośnie część kapitałowa.'
  - label: 'Krok 4 – Wartość długu K_2'
    eq: 'K_2 = 9\,196'
    op: 'Stawiamy warunek graniczny: kiedy po pierwszym miesiącu dług nie zmaleje ($K_1 \ge K_0$)?'
    why: 'Badanie przypadków brzegowych modelu pokazuje, jaką minimalną ratę musi wybrać kredytobiorca, aby w ogóle spłacać kapitał.'
  - label: 'Krok 5 – Nierówność na brak spadku zadłużenia'
    eq: '1{,}01 \cdot 10\,000 - R \ge 10\,000'
    op: 'Odejmujemy $10\,000$ od obu stron i przenosimy $R$ na prawą stronę'
    why: 'Otrzymujemy $100 \ge R$, czyli próg równy dokładnie odsetkom za pierwszy miesiąc.'
  - label: 'Krok 6 – Krytyczna granica raty R'
    eq: 'R \le 100'
result: 'Dla raty $500\ \text{zł}$ zadłużenie spada coraz szybciej ($10\,000 \to 9\,600 \to 9\,196\ \text{zł}$). Jeśli jednak rata spełnia $R \le 100\ \text{zł}$, dług nigdy się nie zmniejszy (a dla $R < 100\ \text{zł}$ zacznie rosnąć w nieskończoność!). **Ograniczenia modelu:** prosty wzór pomija prowizje bankowe, zmienność stóp procentowych w czasie oraz zaokrąglanie rat do pełnych groszy.'
```

A jak wygląda rzetelna matematyka w **sztuce, architekturze i projektowaniu**? W internecie łatwo trafić na błędne twierdzenie, że „wszystkie piękne proporcje – w tym zwykła kartka papieru A4 – wynikają ze złotego podziału $\varphi = \frac{1 + \sqrt{5}}{2} \approx 1{,}618$”. Sprawdźmy to krytycznie! Kartka A4 ma wymiary $210\ \text{mm} \times 297\ \text{mm}$, więc stosunek jej boków wynosi $\frac{297}{210} \approx 1{,}414$, co wyraźnie odbiega od liczby $1{,}618$. Skąd naprawdę wzięły się proporcje formatu A4?

```derivation
title: 'Weryfikacja twierdzenia o projektowaniu: dlaczego kartka A4 ma proporcję pierwiastka z dwóch?'
intro: 'Projektanci normy ISO 216 postawili konkretny warunek użytkowy: po złożeniu prostokątnej kartki o bokach $a$ i $b$ ($b > a > 0$) dokładnie na pół wzdłuż dłuższego boku $b$ nowy prostokąt (format A5) musi być **podobny** do wyjściowego prostokąta A4 (tak, aby skalowanie wydruków nie zostawiało pustych marginesów).'
steps:
  - label: 'Krok 1 – Zapisanie warunku podobieństwa prostokątów A4 i A5'
    text: 'Wyjściowa kartka ma krótszy bok $a$ i dłuższy bok $b$. Po złożeniu na pół mniejszy prostokąt ma boki długości $\frac{b}{2}$ oraz $a$. Gdyby dłuższym bokiem mniejszego prostokąta nadal było $\frac{b}{2}$, warunek podobieństwa $\frac{b}{a} = \frac{b/2}{a}$ dałby sprzeczność $1 = \frac{1}{2}$; zatem teraz dłuższym bokiem jest $a$, a krótszym $\frac{b}{2}$. Równość stosunków dłuższego boku do krótszego daje proporcję.'
    eq: '\frac{b}{a} = \frac{a}{\frac{b}{2}}'
    op: 'Zamieniamy dzielenie przez ułamek $\frac{b}{2}$ na mnożenie przez jego odwrotność $\frac{2}{b}$'
    why: 'Upraszczamy ułamek piętrowy po prawej stronie do zwykłego ilorazu.'
  - label: 'Krok 2 – Uproszczenie prawej strony proporcji'
    eq: '\frac{b}{a} = \frac{2a}{b}'
    op: 'Mnożymy obie strony przez dodatni iloczyn $ab$'
    why: 'Długości boków $a$ i $b$ są ściśle dodatnie, więc mnożenie przez $ab$ jest równoważnym przekształceniem uwalniającym równanie od ułamków.'
  - label: 'Krok 3 – Zależność między kwadratami boków'
    eq: 'b^2 = 2a^2'
    op: 'Dzielimy obie strony przez $a^2$ i wyciągamy pierwiastek kwadratowy (korzystając z $\frac{b}{a} > 0$)'
    why: 'Szukamy bezwymiarowego stosunku dłuższego boku do krótszego $\frac{b}{a}$, który jest liczbą dodatnią.'
  - label: 'Krok 4 – Dokładna proporcja normy ISO 216'
    eq: '\frac{b}{a} = \sqrt{2} \approx 1{,}414'
result: 'Proporcja formatu A4 wynosi dokładnie $\sqrt{2} \approx 1{,}414$, a nie $\varphi \approx 1{,}618$! To doskonały przykład rzetelnej weryfikacji wnioskowania: zamiast powtarzać popularny mit o złotym podziale, wyprowadziliśmy prawdziwą zasadę matematyczną stojącą za codziennym projektem użytkowym.'
```

## Bank tematów do własnego projektu badawczego

Poniższa tabela porządkuje cztery bogate tematy projektowe do realizacji indywidualnej lub w zespole – łączące rzetelną analizę źródeł z nauki i sztuki oraz cyfrowe modelowanie zjawisk rzeczywistych.

| Obszar i propozycja tematu | Narzędzie matematyczne i cyfrowe | Kluczowe pytanie badawcze i ograniczenie do analizy |
|---|---|---|
| **Biologia: populacja wykładnicza kontra model logistyczny** | Ciąg rekurencyjny; arkusz kalkulacyjny lub Python | Jak bardzo rozchodzą się prognozy wzrostu populacji z pojemnością środowiska $K$ i bez niej? Kiedy model dyskretny przestaje być stabilny? |
| **Ekonomia: symulator spłaty kredytu i nadpłat** | Ciąg rekurencyjny i szereg; arkusz kalkulacyjny | O ile miesięcy skraca się spłata i ile odsetek znika przy regularnej nadpłacie $200\ \text{zł}$ miesięcznie? Jak wpływa zmiana stopy procentowej? |
| **Inżynieria i geografia: optymalizacja trasy lub punktu zbiórki** | Odległość punktów, wektory, odbicie symetryczne; GeoGebra | Gdzie ustawić stację bazową lub most nad rzeką, aby zminimalizować łączną długość drogi? Jakie przeszkody terenowe pomija płaski model? |
| **Nauka i sztuka: matematyka w muzyce, perspektywie lub medycynie** | Trygonometria, potęgi ($2^{1/12}$), geometria rzutowa lub fraktale; prasa naukowa + GeoGebra | Jakie dokładnie pojęcia matematyczne opisują strój muzyczny, perspektywę renesansową albo fraktale w architekturze? Czy znalezione źródło poprawnie argumentuje swoje tezy? |

```recap
title: 'Dodatkowe wsparcie do wybranych tematów projektowych'
prompt: 'Jeśli Twój projekt sięga po ogólne wzory ciągów lub obliczenia geometryczne z trygonometrią, te trzy karty przypomną kluczowe punkty zaczepienia.'
tabs:
  - label: 'Ciąg jako model krok po kroku'
    text: 'Każdy ciąg liczbowy przyporządkowuje kolejnym krokom czasu $n \in \mathbb{N}_+$ konkretną wartość $a_n$. Zapis rekurencyjny idealnie przekłada się na kolejne wiersze arkusza kalkulacyjnego lub pętlę w Pythonie.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/ciag-liczbowy-i-wzor-ogolny
    linkLabel: 'Przypomnij ciągi liczbowe'
  - label: 'Trygonometria w pomiarach i falach'
    text: 'Funkcje sinus, cosinus i tangens pozwalają wyznaczać niedostępne wysokości i odległości w terenie, a w rozszerzeniu (w mierze łukowej) opisują drgania akustyczne, dźwięk instrumentów i cykliczne zmiany temperatury.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/trygonometria-w-obliczeniach-geometrycznych
    linkLabel: 'Przypomnij trygonometrię w geometrii'
  - label: 'Co musi zawierać rzetelny raport z projektu?'
    text: 'Dobra prezentacja lub raport zawiera pięć elementów: (1) jasno postawione pytanie badawcze i wiarygodne źródła, (2) zapis modelu matematycznego wraz z założeniami, (3) wyniki symulacji cyfrowej, (4) krytyczną analizę ograniczeń modelu lub poprawności wnioskowania oraz (5) zwięzłe wnioski końcowe.'
```

## Zadania do samodzielnego rozwiązania

Zanim uruchomisz własny projekt, przećwicz wszystkie trzy kompetencje badawcze: porównanie dwóch modeli wzrostu populacji, optymalizację trasy w układzie współrzędnych oraz wykrywanie błędnego wnioskowania w tekście popularnonaukowym.

```reveal
title: 'Zadanie 1 – Model wykładniczy kontra model logistyczny populacji ryb'
prompt: 'W stawie o maksymalnej pojemności środowiska $K = 1000$ ryb na początku pływa $N_0 = 200$ ryb. Porównaj przewidywania po jednym roku ($N_1$) oraz po dwóch latach ($N_2$) dla dwóch modeli: (A) modelu wykładniczego $N_{n+1} = 1{,}5 N_n$ oraz (B) modelu logistycznego $N_{n+1} = N_n + 0{,}5 N_n \left(1 - \frac{N_n}{1000}\right)$. Następnie sprawdź, co przewiduje model logistyczny, gdy populacja osiągnie stan $N_n = 1000$, i wskaż jedno ograniczenie tego modelu.'
hint: 'W modelu logistycznym czynnik $\left(1 - \frac{N_n}{1000}\right)$ pełni rolę hamulca środowiskowego: im bliżej pojemności $1000$, tym mniejszy staje się procentowy przyrost.'
steps:
  - label: 'Krok 1 – Prognoza modelu wykładniczego dla n = 1 i n = 2'
    text: 'W modelu wykładniczym co roku liczebność rośnie o stałe $50\%$ bez względu na zapełnienie stawu.'
    eq: '\begin{aligned} N_1^{\text{(wykł.)}} &= 1{,}5 \cdot 200 = 300 \\ N_2^{\text{(wykł.)}} &= 1{,}5 \cdot 300 = 450 \end{aligned}'
    op: 'Przechodzimy do modelu logistycznego i obliczamy $N_1$ dla $N_0 = 200$'
    why: 'Dla $N_0 = 200$ ułamek zapełnienia stawu wynosi $\frac{200}{1000} = 0{,}2$, więc czynnik hamujący jest równy $1 - 0{,}2 = 0{,}8$.'
  - label: 'Krok 2 – Pierwszy rok w modelu logistycznym'
    eq: 'N_1^{\text{(log.)}} = 200 + 0{,}5 \cdot 200 \cdot (1 - 0{,}2)'
    op: 'Obliczamy $0{,}5 \cdot 200 \cdot 0{,}8 = 80$ i dodajemy do $200$'
    why: 'Zamiast pełnego przyrostu $100$ ryb środowisko pozwala na przyrost $80$ ryb.'
  - label: 'Krok 3 – Liczebność po pierwszym roku w modelu logistycznym'
    eq: 'N_1^{\text{(log.)}} = 280'
    op: 'Podstawiamy $N_1 = 280$ do wzoru logistycznego, aby wyznaczyć $N_2$'
    why: 'Teraz ułamek zapełnienia wzrósł do $\frac{280}{1000} = 0{,}28$, więc czynnik hamujący spadł do $1 - 0{,}28 = 0{,}72$.'
  - label: 'Krok 4 – Drugi rok w modelu logistycznym'
    eq: 'N_2^{\text{(log.)}} = 280 + 0{,}5 \cdot 280 \cdot 0{,}72'
    op: 'Obliczamy iloczyn $140 \cdot 0{,}72 = 100{,}8$ i dodajemy do $280$'
    why: 'Otrzymujemy wynik niecałkowity $380{,}8$, który w interpretacji biologicznej zaokrąglamy do ok. $381$ ryb.'
  - label: 'Krok 5 – Wynik drugiego roku i sprawdzenie równowagi N_n = 1000'
    eq: 'N_2^{\text{(log.)}} = 380{,}8'
    note: 'Gdy $N_n = 1000$, czynnik $\left(1 - \frac{1000}{1000}\right)$ wynosi dokładnie $0$, więc $N_{n+1} = 1000 + 0 = 1000$: populacja stabilizuje się na granicy pojemności stawu.'
result: 'Po dwóch latach model wykładniczy przewiduje $450$ ryb (i dalej rośnie bez granic), natomiast model logistyczny przewiduje ok. $381$ ryb i stabilizuje populację na poziomie $K = 1000$. **Ograniczenia modelu logistycznego:** daje liczby niecałkowite ($380{,}8$ ryby), pomija drapieżniki, choroby, sezonowość oraz losowe wahania klimatu.'
```

```reveal
title: 'Zadanie 2 – Optymalizacja trasy wodociągu z użyciem odbicia symetrycznego'
prompt: 'Dwie wsie położone w punktach $A(1, 2)$ oraz $B(7, 4)$ leżą po tej samej stronie prostej rzeki przebiegającej wzdłuż osi $Ox$ ($y = 0$). Na brzegu rzeki trzeba zbudować jedną przepompownię w punkcie $P(x, 0)$ tak, aby łączna długość rurociągu $\lvert AP \rvert + \lvert PB \rvert$ była jak najmniejsza. Wykorzystaj odbicie symetryczne punktu $A$ względem osi $Ox$ (konstrukcja łatwa do sprawdzenia w GeoGebrze!), wyznacz dokładne współrzędne punktu $P$ oraz minimalną długość rurociągu.'
hint: 'Odbij punkt $A(1, 2)$ symetrycznie względem osi $Ox$, otrzymując punkt $A''(1, -2)$. Dla każdego punktu $P$ na osi $Ox$ zachodzi $\lvert AP \rvert = \lvert A''P \rvert$, więc suma $\lvert A''P \rvert + \lvert PB \rvert$ osiąga minimum wtedy, gdy punkty $A'', P, B$ leżą na jednej prostej!'
steps:
  - label: 'Krok 1 – Odbicie symetryczne punktu A względem brzegu rzeki (osi Ox)'
    text: 'Odbicie punktu $A(1, 2)$ względem osi $Ox$ zachowuje pierwszą współrzędną i zmienia znak drugiej współrzędnej.'
    eq: 'A''(1, -2)'
    op: 'Wykorzystujemy symetrię: $\lvert AP \rvert = \lvert A''P \rvert$ dla dowolnego $P(x, 0)$'
    why: 'Z nierówności trójkąta najkrótsza droga łamana $A'' \to P \to B$ to odcinek prosty $A''B$. Optymalny punkt $P$ jest więc punktem przecięcia prostej $A''B$ z osią $Ox$.'
  - label: 'Krok 2 – Wyznaczenie współczynnika kierunkowego prostej A''B'
    text: 'Obliczamy współczynnik kierunkowy prostej przechodzącej przez punkty $A''(1, -2)$ i $B(7, 4)$.'
    eq: 'a = \frac{4 - (-2)}{7 - 1}'
    note: 'W liczniku mamy $6$ i w mianowniku mamy $6$, więc współczynnik kierunkowy wynosi $a = 1$.'
    op: 'Zapisujemy równanie prostej $y = x + b$ i podstawiamy współrzędne punktu $B(7, 4)$'
    why: 'Podstawienie znanego punktu na prostej pozwala wyznaczyć wyraz wolny $b$.'
  - label: 'Krok 3 – Równanie na wyraz wolny b prostej A''B'
    eq: '4 = 7 + b'
    op: 'Odejmujemy $7$ od obu stron równania, otrzymując $b = -3$, i zapisujemy warunek przecięcia prostej $y = x - 3$ z osią $Ox$'
    why: 'Punkt $P(x, 0)$ leży na osi $Ox$, więc podstawiamy $y = 0$ do równania prostej $y = x - 3$.'
  - label: 'Krok 4 – Wyznaczenie odciętej optymalnego punktu P'
    eq: '0 = x - 3'
    op: 'Dodajemy $3$ do obu stron równania ($x = 3$, czyli $P(3, 0)$) i zapisujemy wzór na długość odcinka $A''B$'
    why: 'Skoro punkt $P(3, 0)$ leży na odcinku $A''B$, zachodzi $\lvert AP \rvert + \lvert PB \rvert = \lvert A''P \rvert + \lvert PB \rvert = \lvert A''B \rvert$.'
  - label: 'Krok 5 – Podstawienie do wzoru na długość odcinka A''B'
    eq: '\lvert A''B \rvert = \sqrt{(7 - 1)^2 + (4 - (-2))^2}'
    op: 'Obliczamy $6^2 + 6^2 = 72$ i wyłączamy czynnik $6$ przed znak pierwiastka'
    why: 'Ponieważ $72 = 36 \cdot 2$, dostajemy najprostszą postać dokładną $\sqrt{72} = 6\sqrt{2}$.'
  - label: 'Krok 6 – Minimalna długość trasy'
    eq: '\lvert A''B \rvert = 6\sqrt{2}'
result: 'Przepompownię należy zbudować w punkcie $P(3, 0)$, a minimalna łączna długość rurociągu wynosi $6\sqrt{2} \approx 8{,}49$ jednostki. (W praktyce inżynier sprawdziłby jeszcze ograniczenia modelu: rzeźbę terenu, własność działek oraz koszty przekopu na różnych gruntach.)'
```

```reveal
title: 'Zadanie 3 – Krytyczna ocena wnioskowania z tekstu popularnonaukowego o procentach'
prompt: 'W artykule konsumenckim pojawiło się zdanie: *„Podwyżka ceny biletu o $20\%$, a następnie obniżka nowej ceny o $20\%$ przywracają cenę wyjściową; z kolei dwie kolejne zniżki – najpierw o $20\%$, a potem o $10\%$ – dają łącznie rabat $30\%$”*. Oceń poprawność obu wniosków, przeprowadzając rachunek najpierw dla przykładowej ceny $C_0 = 100\ \text{zł}$, a potem ogólnie dla dowolnej dodatniej ceny $C_0 > 0$.'
hint: 'Każdą zmianę procentową zapisuj jako mnożenie przez odpowiedni czynnik (np. $+20\%$ to mnożenie przez $1{,}2$, a $-20\%$ to mnożenie przez $0{,}8$), pamiętając, że druga zmiana liczona jest już od **nowej** ceny, a nie od $C_0$!'
steps:
  - label: 'Krok 1 – Test pierwszego twierdzenia na przykładzie C_0 = 100 zł'
    text: 'Po podwyżce o $20\%$ bilet kosztuje $1{,}2 \cdot 100\ \text{zł} = 120\ \text{zł}$. Obniżka o $20\%$ działa teraz na większą kwotę $120\ \text{zł}$ (odejmujemy $24\ \text{zł}$, a nie $20\ \text{zł}$!).'
    eq: 'C_{\text{po}} = 0{,}8 \cdot 120\ \text{zł}'
    note: 'Po wykonaniu mnożenia otrzymujemy $C_{\text{po}} = 96\ \text{zł}$.'
    op: 'Uogólniamy ten rachunek na dowolną cenę początkową $C_0 > 0$'
    why: 'Zapis symboliczny dowodzi, że błąd występuje dla każdej dodatniej ceny, a nie tylko dla kwoty $100\ \text{zł}$.'
  - label: 'Krok 2 – Ogólna analiza podwyżki o 20% i obniżki o 20%'
    eq: 'C_{\text{po}} = 0{,}8 \cdot (1{,}2 \cdot C_0)'
    op: 'Wymnażamy współczynniki $0{,}8 \cdot 1{,}2 = 0{,}96$ i interpretujemy wynik'
    why: 'Skoro $C_{\text{po}} = 0{,}96 \cdot C_0$, cena końcowa wynosi $96\%$ ceny początkowej, czyli jest o $4\%$ niższa od $C_0$ – pierwsze twierdzenie z artykułu jest fałszywe.'
  - label: 'Krok 3 – Ogólna analiza dwóch kolejnych rabatów o 20% i o 10%'
    text: 'Po pierwszej obniżce klient płaci $0{,}8 C_0$ (dla $100\ \text{zł}$ jest to $80\ \text{zł}$), a druga obniżka o $10\%$ zmniejsza tę nową kwotę do jej $90\%$ (czyli mnożymy przez $0{,}9$).'
    eq: 'C_{\text{rabat}} = 0{,}9 \cdot (0{,}8 \cdot C_0)'
    op: 'Wymnażamy współczynniki $0{,}9 \cdot 0{,}8 = 0{,}72$ i odejmujemy wynik od jedynki'
    why: 'Skoro kupujący płaci $C_{\text{rabat}} = 0{,}72 \cdot C_0$, czyli $72\%$ ceny początkowej (dla $100\ \text{zł}$ płaci $72\ \text{zł}$), to rzeczywista obniżka wynosi $1 - 0{,}72 = 0{,}28$.'
  - label: 'Krok 4 – Rzeczywisty łączny rabat'
    eq: 'r_{\text{łączny}} = 28\%'
result: '**Oba wnioski w artykule są błędne:** podwyżka o $20\%$ i obniżka o $20\%$ dają ostatecznie spadek ceny o $4\%$ (ponieważ obniżka dotyczy wyższej bazy), a kolejne zniżki $20\%$ i $10\%$ dają łączny rabat $28\%$, a nie $30\%$ (ponieważ procenty kolejnych zmian mnoży się przez czynniki, a nie dodaje).'
```

## Sprawdź się

```quiz
title: 'Modelowanie matematyczne i analiza źródeł – sprawdzian zrozumienia'
questions:
  - question: 'Kolonia bakterii w szalce laboratoryjnej jest opisana modelem $N_n = 500 \cdot 2^n$ (gdzie $n$ oznacza liczbę godzin). Przez pierwsze $6$ godzin model idealnie pasuje do pomiarów, ale dla $n = 48$ daje wynik około $1{,}4 \cdot 10^{17}$ bakterii, czyli ponad sto kilogramów biomasy na jednej małej szalce. Jaki wniosek należy zapisać w raporcie z projektu?'
    options:
      - text: 'Wzór $N_n = 500 \cdot 2^n$ zawiera błąd algebraiczny i nie wolno go stosować nawet dla $n = 2$.'
        feedback: 'Wzór może być bardzo dokładny w początkowej fazie wzrostu, gdy pożywki jest pod dostatkiem – problem dotyczy zakresu jego ważności, a nie arytmetyki.'
      - text: 'Narzędzie cyfrowe źle policzyło potęgę $2^{48}$ z powodu błędu zaokrągleń.'
        feedback: 'Liczba $500 \cdot 2^{48} \approx 1{,}4 \cdot 10^{17}$ jest rzeczywiście ogromna; komputer policzył ją poprawnie, ale to sam model wykładniczy przestał odpowiadać rzeczywistości.'
      - text: 'Model wykładniczy ma wyraźne ograniczenie czasowe – opisuje dobrze początkową fazę wzrostu, ale w dłuższym czasie zawodzi, bo pomija wyczerpywanie się pożywki i miejsca.'
        correct: true
      - text: 'Aby naprawić model na nieskończenie długi czas, wystarczy zmienić liczbę początkową z $500$ na $50$.'
        feedback: 'Zmniejszenie liczby początkowej jedynie opóźni chwilę wybuchu wykładniczego o kilka godzin – nadal zabraknie mechanizmu hamującego wzrost.'
    explanation: |
      Każdy model matematyczny działa w granicach swoich założeń. Model wykładniczy zakłada nieograniczone zasoby środowiska, dlatego świetnie opisuje początek hodowli, lecz dla dużych wartości $n$ wymaga zastąpienia modelem z ograniczeniem pojemności środowiska (np. modelem logistycznym).
  - question: 'W cyfrowym modelu dawkowania leku masa substancji w organizmie po $n$-tej dawce spełnia rekurencję $a_1 = 40\ \text{mg}$ oraz $a_{n+1} = 0{,}75 a_n + 40\ \text{mg}$. Do jakiej wartości granicznej dąży masa leku w tym modelu przy $n \to \infty$?'
    options:
      - text: '$160\ \text{mg}$'
        correct: true
      - text: '$120\ \text{mg}$'
        feedback: 'Wartość $120\ \text{mg}$ ($160\ \text{mg} - 40\ \text{mg}$) to graniczna masa leku tuż przed przyjęciem kolejnej dawki, podczas gdy ciąg $(a_n)$ opisuje ilość leku bezpośrednio po podaniu dawki.'
      - text: '$70\ \text{mg}$'
        feedback: 'Liczba $70\ \text{mg}$ to dopiero stan po drugiej dawce ($0{,}75 \cdot 40 + 40 = 70\ \text{mg}$), a masa leku rośnie dalej w kolejnych krokach.'
      - text: 'Masa leku rośnie bez ograniczeń do $+\infty$.'
        feedback: 'Ponieważ w każdej przerwie organizm usuwa $25\%$ substancji ($\lvert q \rvert = 0{,}75 < 1$), odpowiadający procesowi szereg geometryczny jest zbieżny do skończonej granicy.'
    explanation: |
      Rozpatrywany proces odpowiada szeregowi geometrycznemu o pierwszym wyrazie $a_1 = 40\ \text{mg}$ i ilorazie $q = 0{,}75$. Ponieważ $\lvert 0{,}75 \rvert < 1$, obliczamy granicę ze wzoru na sumę szeregu zbieżnego:

      $$
      S = \frac{40}{1 - 0{,}75}
      $$

      $$
      S = \frac{40}{0{,}25}
      $$

      $$
      S = 160\ \text{mg}
      $$
  - question: 'Na portalu internetowym znajdujesz artykuł twierdzący, że słynny obraz zawdzięcza swoje piękno złotemu podziałowi $\varphi \approx 1{,}618$, a jako dowód autor wkleja na reprodukcję kilka ręcznie przesuniętych prostokątów. Które postępowanie świadczy o rzetelnej ocenie poprawności wnioskowania?'
    options:
      - text: 'Przepisanie tezy z artykułu bez sprawdzania, ponieważ złoty podział często pojawia się w tekstach o sztuce.'
        feedback: 'Popularność twierdzenia w internecie nie jest dowodem jego prawdziwości – w projekcie badawczym zawsze weryfikujemy źródła.'
      - text: 'Uznanie, że matematyka w ogóle nie występuje w sztuce i architekturze.'
        feedback: 'Matematyka naprawdę odgrywa ogromną rolę w sztuce (np. geometria perspektywy, symetrie, proporcje akustyczne w muzyce) – należy jedynie oddzielać rzetelne fakty od mitów.'
      - text: 'Sprawdzenie wyłącznie jednego wybranego fragmentu ramy obrazu bez mierzenia całego płótna.'
        feedback: 'Selektywny wybór jednego pasującego odcinka to właśnie błąd dopasowywania danych pod gotową tezę.'
      - text: 'Samodzielne zmierzenie oficjalnych wymiarów płótna oraz głównych linii kompozycji, obliczenie rzeczywistych stosunków i sprawdzenie, czy nie zostały arbitralnie dopasowane pod tezę.'
        correct: true
    explanation: |
      Krytyczna ocena źródła polega na niezależnym sprawdzeniu danych liczbowych, definicji pomiaru oraz logiki wnioskowania. Ręczne nakładanie figur na obraz bez obiektywnych punktów odniesienia pozwala dopasować niemal dowolną liczbę do niemal dowolnego zdjęcia.
  - question: 'Kredyt o kwocie początkowej $K_0 = 20\,000\ \text{zł}$ jest oprocentowany w wysokości $0{,}5\%$ miesięcznie, a zadłużenie opisuje model $K_{n+1} = 1{,}005 K_n - R$. Jaki warunek musi spełniać stała miesięczna rata $R$, aby zadłużenie po pierwszym miesiącu było ściśle mniejsze niż $20\,000\ \text{zł}$?'
    options:
      - text: '$R > 1000\ \text{zł}$'
        feedback: 'Pomylono stopę $0{,}5\%$ ze stopą $5\%$: pół procenta z $20\,000\ \text{zł}$ to dziesięciokrotnie mniejsza kwota.'
      - text: '$R > 100\ \text{zł}$'
        correct: true
      - text: '$R \ge 100\ \text{zł}$'
        feedback: 'Dla raty dokładnie równej $100\ \text{zł}$ zadłużenie po pierwszym miesiącu wynosi nadal $20\,000\ \text{zł}$, więc nie maleje ściśle.'
      - text: '$R > 200\ \text{zł}$'
        feedback: 'Kwota $200\ \text{zł}$ odpowiada oprocentowaniu $1\%$ miesięcznie, a tutaj stopa wynosi $0{,}5\%$.'
    explanation: |
      Aby zadłużenie po pierwszym miesiącu było ściśle mniejsze od $K_0 = 20\,000\ \text{zł}$, musi zachodzić nierówność:

      $$
      1{,}005 \cdot 20\,000 - R < 20\,000
      $$

      Obliczamy iloczyn po lewej stronie ($0{,}005 \cdot 20\,000 = 100$):

      $$
      20\,100 - R < 20\,000
      $$

      Przenosimy $20\,000$ na lewą stronę, a $R$ na prawą stronę:

      $$
      R > 100\ \text{zł}
      $$
```

## Podsumowanie

- **Matematyka w nauce i sztuce:** od farmakokinetyki i populacji biologicznych, przez spłatę kredytów i optymalizację tras, po akustykę muzyczną, perspektywę i projektowanie użytkowe – za każdym razem te same narzędzia matematyczne przekładają realny problem na konkretne przewidywania.
- **Krytyczna ocena źródeł:** czytając artykuły popularnonaukowe lub analizy dzieł sztuki, zawsze sprawdzaj rzetelność danych, poprawność rachunków (np. w działaniach na procentach i proporcjach) oraz czy autor nie dopasował pomiarów pod z góry założoną tezę.
- **Cyfrowe modelowanie procesów:** arkusz kalkulacyjny, GeoGebra i Python pozwalają w kilka chwil zbudować symulację krok po kroku, badać wrażliwość modelu na zmianę parametrów oraz testować hipotezy na wielu scenariuszach.
- **Każdy model ma swoje ograniczenia:** brak błędu rachunkowego nie oznacza jeszcze prawdziwości prognozy – zawsze wypisuj założenia upraszczające i wskazuj moment, w którym model przestaje być adekwatny do rzeczywistości.
- **Rzetelna prezentacja projektu:** kompletne opracowanie łączy czytelne pytanie badawcze, precyzyjny zapis matematyczny, wyniki pracy w narzędziu cyfrowym oraz świadomą ocenę granic stosowalności wniosków.
