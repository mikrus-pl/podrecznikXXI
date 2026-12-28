---
title: 'Powtórka przed maturą rozszerzoną cz. 2: trygonometria, geometria, przekroje, kombinatoryka i Bayes'
requirements: ["VII.1", "VII.4", "VII.5", "VII.6", "VII.7", "VIII.1", "VIII.2", "IX.1", "IX.3", "IX.4", "X.2", "XI.1", "XI.2", "XII.1"]
minutes: 60
status: szkic
goals:
  - 'scalisz w spójny zestaw egzaminacyjny metody trygonometrii rozszerzonej, planimetrii syntetycznej, geometrii analitycznej z wektorami, stereometrii przekrojowej, kombinatoryki oraz rachunku prawdopodobieństwa z regułą Bayesa,'
  - dobierzesz na podstawie treści zadania optymalną reprezentację problemu – od radianów i wzorów sumy kątów, przez dwusieczną i twierdzenie Talesa, po odległość punktu od prostej i drzewko prawdopodobieństwa,
  - wyćwiczysz wyznaczanie figur przekrojów graniastosłupów i ostrosłupów oraz bezbłędne rozróżnianie niezależności, wykluczania się i odwracania prawdopodobieństwa warunkowego.
keywords:
  - powtórka maturalna
  - radiany i równania trygonometryczne
  - wzory na sumę kątów
  - twierdzenie Talesa
  - środkowe i dwusieczna
  - twierdzenie sinusów i cosinusów
  - czworokąt wpisany i opisany
  - równanie ogólne prostej i okręgu
  - wektory
  - przekroje brył
  - kombinatoryka
  - prawdopodobieństwo warunkowe i reguła Bayesa
---

## Mapa geometrii, trygonometrii i prawdopodobieństwa – jak wybrać pierwszy ruch?

W drugiej połowie materiału matury rozszerzonej rzadko przegrywa się przez trudną algebrę. Znacznie częściej decyduje pierwszy wybór reprezentacji problemu: czy rozbić kąt wzorem sumy, czy użyć twierdzenia cosinusów zamiast szukać kąta prostego.

Podobnie jest dalej. Odległość punktu od prostej $d(S, l)$ rozstrzyga położenie prostej i okręgu szybciej niż układ równań, a w zadaniach z prawdopodobieństwa kluczowe jest rozróżnienie kierunku warunku: $P(A \mid H)$ wobec $P(H \mid A)$. Ta powtórka porządkuje sygnały w treści zadania, aby pierwszy ruch był zawsze trafny.

Poniższa tabela zestawia wszystkie cztery bloki tej części powtórki wraz z ich głównymi pułapkami.

| Blok tematyczny | Sygnał w treści zadania | Główne narzędzie | Typowa pułapka maturalna |
|---|---|---|---|
| **Trygonometria rozszerzona** | Miara w radianach, funkcje kąta rozwartego lub ujemnego, $\sin(\alpha \pm \beta)$, $\cos(2x)$, równanie w przedziale | Zamiana $\pi\ \text{rad} = 180^\circ$, wzory redukcyjne, wzory sumy i kąta podwojonego, okresowość | Dzielenie równania przez $\sin x$ lub $\cos x$ z utratą rozwiązań albo zgubienie drugiej serii w przedziale |
| **Planimetria, analityczna i wektory** | Proste równoległe, środkowe, dwusieczna, okrąg opisany/wpisany, $Ax + By + C = 0$, wektory | Twierdzenie Talesa, podział $2:1$, twierdzenie o dwusiecznej, sinusy i cosinusy, $d(S, l)$, $\overrightarrow{AB} = [x_B - x_A, y_B - y_A]$ | Mylenie warunków dla czworokąta wpisanego ($\alpha + \gamma = 180^\circ$) i opisanego ($a + c = b + d$) lub pomylenie $r^2$ z promieniem $r$ |
| **Przekroje brył** | Płaszczyzna tnąca graniastosłup prosty lub ostrosłup prawidłowy, kąt nachylenia przekroju do podstawy | Równoległość śladów na ścianach równoległych, trójkąt pomocniczy 2D i funkcje trygonometryczne | Przyjęcie krawędzi bocznej za wysokość przekroju albo błędne wskazanie kąta dwuściennego |
| **Kombinatoryka i Bayes** | Liczba delegacji/kodów, „pod warunkiem że”, niezależność, dwie maszyny lub test diagnostyczny | Reguła mnożenia, $\binom{n}{k}$, $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$, prawdopodobieństwo całkowite i reguła Bayesa | Mylenie niezależności ($P(A \cap B) = P(A)P(B)$) z wykluczaniem się ($A \cap B = \emptyset$) lub zamiana $P(A \mid B)$ z $P(B \mid A)$ |

```recap
title: 'Przypomnienie 1: Fundamenty trygonometrii i geometrii z poziomu podstawowego'
prompt: 'Odśwież wybrane pojęcia z poziomu podstawowego, zanim przejdziesz do rozszerzonych zadań z planimetrii i geometrii analitycznej.'
tabs:
  - label: 'Trójkąty podobne'
    text: 'Trójkąty o jednakowych kątach są podobne, więc stosunki długości odpowiadających sobie boków są równe stałej skali podobieństwa $k$, a stosunek ich pól wynosi $k^2$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-1
    linkLabel: 'Wróć do trójkątów podobnych'
  - label: 'Trygonometria i jedynka'
    text: 'Jedynka trygonometryczna $\sin^2 \alpha + \cos^2 \alpha = 1$, związek $\operatorname{tg} \alpha = \frac{\sin \alpha}{\cos \alpha}$ (dla $\cos \alpha \neq 0$) oraz wzór na pole trójkąta $P = \frac{1}{2} ab \sin \gamma$ działają zarówno dla kątów ostrych, jak i rozwartych.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/trygonometria-w-obliczeniach-geometrycznych
    linkLabel: 'Wróć do trygonometrii w geometrii'
  - label: 'Proste równoległe i prostopadłe'
    text: 'Dla prostych $y = a_1 x + b_1$ oraz $y = a_2 x + b_2$ równoległość oznacza $a_1 = a_2$, a prostopadłość oznacza $a_1 a_2 = -1$ (z pominięciem prostych pionowych $x = c$).'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/proste-rownolegle-i-prostopadle
    linkLabel: 'Wróć do prostych równoległych i prostopadłych'
  - label: 'Jak to się łączy z drugą częścią powtórki?'
    text: 'Podobieństwo trójkątów uogólniamy przez twierdzenie Talesa i twierdzenie o dwusiecznej, jedynkę trygonometryczną łączymy z miarą łukową i kątami sumy, a równanie kierunkowe zastępujemy równaniem ogólnym $Ax + By + C = 0$ z bezpośrednim wzorem na odległość punktu od prostej.'
```

```recap
title: 'Przypomnienie 2: Fundamenty stereometrii i prawdopodobieństwa z poziomu podstawowego'
prompt: 'Ta zakładka przypomina bazy obliczeń w bryłach oraz zasady zliczania i rysowania drzewek probabilistycznych.'
tabs:
  - label: 'Graniastosłupy i ostrosłupy'
    text: 'Obliczanie wysokości i kątów w bryłach polega na wyjęciu płaskiego trójkąta prostokątnego (np. z wysokością bryły i połową przekątnej podstawy) i użyciu twierdzenia Pitagorasa lub trygonometrii.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/pola-i-objetosci-graniastoslupow-i-ostroslupow
    linkLabel: 'Wróć do graniastosłupów i ostrosłupów'
  - label: 'Reguła mnożenia i dodawania'
    text: 'Gdy wybór składa się z kolejnych niezależnych etapów, liczby możliwości mnożymy; gdy dzielimy sytuację na rozłączne przypadki, liczby możliwości dodajemy.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/regula-mnozenia-i-regula-dodawania
    linkLabel: 'Wróć do reguły mnożenia i dodawania'
  - label: 'Prawdopodobieństwo i drzewka'
    text: 'Na drzewku probabilistycznym prawdopodobieństwa wzdłuż jednej gałęzi mnożymy, a prawdopodobieństwa różnych gałęzi sprzyjających zdarzeniu dodajemy.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/prawdopodobienstwo-klasyczne
    linkLabel: 'Wróć do prawdopodobieństwa i drzewek'
  - label: 'Jak to się łączy z przekrojami i regułą Bayesa?'
    text: 'W przekrojach brył stosujemy ten sam pomysł trójkąta pomocniczego do figury wyciętej płaszczyzną, a na drzewku probabilistycznym odwracamy kierunek pytania – ze znanych prawdopodobieństw gałęzi wyliczamy za pomocą reguły Bayesa szansę konkretnej hipotezy początkowej.'
```

## Blok 1: Trygonometria dowolnego kąta, wzory sumy i równania trygonometryczne

Na poziomie rozszerzonym funkcje trygonometryczne działają dla dowolnego kąta – w stopniach albo w **radianach** (miarze łukowej opartej na długości łuku okręgu o promieniu $1$, gdzie $\pi\ \text{rad} = 180^\circ$). Funkcje te są okresowe: **okres podstawowy** (najmniejszy dodatni krok powtarzania wykresu) wynosi $2\pi$ dla sinusa i cosinusa oraz $\pi$ dla tangensa. **Wzory redukcyjne** sprowadzają wartości dowolnego kąta do kąta ostrego z pierwszej ćwiartki.

Dlaczego potrzebujemy osobnych wzorów na $\sin(\alpha + \beta)$ i $\cos(\alpha + \beta)$ zamiast prostego dodawania? Sprawdź na przykładzie: $\sin(30^\circ + 60^\circ) = 1$, natomiast $\sin 30^\circ + \sin 60^\circ = \frac{1 + \sqrt{3}}{2} \approx 1{,}37 > 1$, co nie może być sinusem żadnego kąta. Wzory sumy ($\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$, $\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$ i $\operatorname{tg}(\alpha + \beta) = \frac{\operatorname{tg}\alpha + \operatorname{tg}\beta}{1 - \operatorname{tg}\alpha\operatorname{tg}\beta}$) dają przy $\alpha = \beta$ także wzory kąta podwojonego.

Równania trygonometryczne najłatwiej odczytać na **okręgu jednostkowym** (okręgu o środku w $(0, 0)$ i promieniu $1$). Druga współrzędna punktu na tym okręgu to sinus kąta, a pierwsza to cosinus – przetestuj to na scenie poniżej.

```scene
model: matematyka/okrag-jednostkowy-i-sinusoida
title: 'Przypomnij i sprawdź: sin x = ½ i sin x = −1'
caption: 'Sinus to wysokość punktu na okręgu, więc równanie $\sin x = c$ to prosta pozioma $y = c$. Pod okręgiem (na szerokim ekranie obok) wykres sinusa od $-2\pi$ do $4\pi$. Suwak $c$ przesuwa prostą, suwak $k$ – wyróżnione rozwiązania o pełne obroty.'
height: 520
params: { tryb: rownanie, funkcja: sin }
controls:
  - { id: c, label: 'Prawa strona c', type: slider, min: -1.5, max: 1.5, step: 0.05, value: 0.5 }
  - { id: k, label: 'Liczba k', type: slider, min: -1, max: 1, step: 1, value: 0 }
steps:
  - title: 'Przypomnij: dwa punkty na wysokości ½'
    text: 'Prosta $y = \frac{1}{2}$ przecina okrąg w dwóch punktach symetrycznych względem osi $OY$: dla kątów $\frac{\pi}{6}$ i $\pi - \frac{\pi}{6} = \frac{5\pi}{6}$.'
    focus: prosta
    state: { c: 0.5, pokaz: 2, k: 0 }
  - title: 'Przedział [0, 2π]'
    text: 'Na wykresie każda seria powtarza się co $2\pi$. W przedziale $[0,\; 2\pi]$ leżą tylko rozwiązania dla $k = 0$: $\frac{\pi}{6}$ i $\frac{5\pi}{6}$. Dla $k = 1$ wypadają już za $2\pi$.'
    state: { c: 0.5, pokaz: 3, k: 0 }
  - title: 'Sprawdź: sin x = −1'
    text: 'Ile punktów wspólnych z okręgiem ma prosta $y = -1$ i ile rozwiązań ma równanie $\sin x = -1$ w przedziale $[0,\; 2\pi]$? Odpowiedz, zanim przejdziesz dalej.'
    state: { c: 0.5, pokaz: 3, k: 0 }
  - title: 'Odpowiedź: jedna seria'
    text: 'Prosta $y = -1$ dotyka okręgu tylko w najniższym punkcie – oba punkty zlały się w jeden. Zostaje jedna seria $x = \frac{3\pi}{2} + 2k\pi$, a w $[0,\; 2\pi]$ jedno rozwiązanie $\frac{3\pi}{2}$. Razem z poprzednimi: $\frac{\pi}{6}$, $\frac{5\pi}{6}$, $\frac{3\pi}{2}$.'
    focus: okrag
    state: { c: -1, pokaz: 3, k: 0 }
  - title: 'Sprawdź: a gdyby t = −3/2?'
    text: 'Gdyby równanie pomocnicze dało $t = \sin x = -\frac{3}{2}$, ile rozwiązań miałoby równanie $\sin x = -\frac{3}{2}$?'
    state: { c: -1, pokaz: 3, k: 0 }
  - title: 'Odpowiedź: żadnego'
    text: 'Prosta $y = -\frac{3}{2}$ leży pod okręgiem i nie ma z nim punktów wspólnych. Dlatego przy podstawieniu $t = \sin x$ od razu zapisujemy warunek $t \in [-1,\; 1]$.'
    state: { c: -1.5, pokaz: 3, k: 0 }
parts:
  - id: okrag
    name: Okrąg jednostkowy
    text: 'Dwa punkty przecięcia to dwie serie; punkt styczności – jedna; prosta obok okręgu – brak rozwiązań.'
  - id: prosta
    name: Prosta y = c
    text: 'Punkty okręgu na wysokości $c$ – kąty, których sinus wynosi $c$.'
  - id: seria-1
    name: Pierwsza seria
    text: 'Kąt $x_0$ i jego pełne obroty: $x_0 + 2k\pi$.'
  - id: seria-2
    name: Druga seria
    text: 'Odbicie w osi $OY$: $\pi - x_0 + 2k\pi$.'
  - id: wykres
    name: Wykres sinusa
    text: 'Każde przecięcie fali z prostą $y = c$ to jedno rozwiązanie.'
  - id: okres
    name: Okres 2π
    text: 'Odstęp między sąsiednimi rozwiązaniami tej samej serii.'
```

```derivation
title: 'Przykład 1: Cosinus sumy i równanie z kątem podwojonym'
intro: 'Oblicz dokładną wartość $\cos\frac{5\pi}{12}$ (rozbijając kąt na sumę kątów tablicowych), a następnie rozwiąż w przedziale $x \in [0,\; 2\pi]$ równanie $\cos(2x) - \sin x = 0$.'
parts:
  - label: 'a) wartość $\cos\frac{5\pi}{12}$'
    task: '\cos\frac{5\pi}{12}'
    idea: 'Kąt $\frac{5\pi}{12}$ to $75^\circ = 45^\circ + 30^\circ$ – suma kątów z tabeli: $\frac{5\pi}{12} = \frac{3\pi}{12} + \frac{2\pi}{12} = \frac{\pi}{4} + \frac{\pi}{6}$. Wzór na cosinus sumy wyraża go przez funkcje tych kątów.'
    steps:
      - eq: '\cos\frac{5\pi}{12} = \cos\left(\frac{\pi}{4} + \frac{\pi}{6}\right)'
        op: 'Stosujemy wzór $\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$'
        why: 'Cosinus sumy łączy jednakowe funkcje ($\cos \cdot \cos$ i $\sin \cdot \sin$) i **odwraca** znak: przy sumie kątów między iloczynami stoi minus.'
      - eq: '\cos\frac{5\pi}{12} = \cos\frac{\pi}{4}\cos\frac{\pi}{6} - \sin\frac{\pi}{4}\sin\frac{\pi}{6}'
        op: 'Wstawiamy wartości z tabeli'
      - eq: '\cos\frac{5\pi}{12} = \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} - \frac{\sqrt{2}}{2} \cdot \frac{1}{2}'
        op: 'Mnożymy ułamki'
        why: 'Pierwiastki mnożymy pod jednym pierwiastkiem: $\sqrt{2} \cdot \sqrt{3} = \sqrt{6}$. Oba iloczyny mają mianownik $2 \cdot 2 = 4$.'
      - eq: '\cos\frac{5\pi}{12} = \frac{\sqrt{6}}{4} - \frac{\sqrt{2}}{4}'
        op: 'Zapisujemy na jednej kresce ułamkowej'
    final: '\cos\frac{5\pi}{12} = \frac{\sqrt{6} - \sqrt{2}}{4}'
  - label: 'b) równanie $\cos(2x) - \sin x = 0$'
    task: '\cos(2x) - \sin x = 0, \quad x \in [0,\; 2\pi]'
    idea: 'W równaniu są dwie różne funkcje. Wybieramy postać $\cos(2x) = 1 - 2\sin^2 x$, bo zawiera tylko sinusa – wtedy podstawienie $t = \sin x$ daje zwykłe równanie kwadratowe. Pamiętamy, że sinus przyjmuje tylko wartości z $[-1,\; 1]$.'
    steps:
      - text: 'Wstawiamy $\cos(2x) = 1 - 2\sin^2 x$:'
        eq: '1 - 2\sin^2 x - \sin x = 0'
        op: 'Mnożymy obie strony przez $-1$'
        why: 'Mnożenie przez $-1$ zmienia znaki wszystkich wyrazów, a zero zostaje zerem. Dostajemy dodatni współczynnik przy kwadracie.'
      - eq: '2\sin^2 x + \sin x - 1 = 0'
        op: 'Podstawiamy $t = \sin x$, $t \in [-1,\; 1]$'
        why: 'Zbiorem wartości sinusa jest $[-1,\; 1]$ – rozwiązania $t$ spoza tego przedziału trzeba będzie odrzucić.'
      - eq: '2t^2 + t - 1 = 0'
        op: 'Liczymy wyróżnik i pierwiastki'
        why: '$\Delta = 1^2 - 4 \cdot 2 \cdot (-1) = 9$, $\sqrt{9} = 3$, więc $t_1 = \frac{-1 - 3}{4} = -1$ i $t_2 = \frac{-1 + 3}{4} = \frac{1}{2}$ – oba leżą w $[-1,\; 1]$.'
      - eq: '\sin x = -1 \qquad \text{lub} \qquad \sin x = \frac{1}{2}'
        op: 'Odczytujemy kąty z przedziału $[0,\; 2\pi]$'
        why: 'Sinus to wysokość punktu na okręgu jednostkowym. Wysokość $-1$ ma tylko najniższy punkt: $x = \frac{3\pi}{2}$. Wysokość $\frac{1}{2}$ mają dwa punkty – w I ćwiartce $x = \frac{\pi}{6}$, a w II ćwiartce $x = \pi - \frac{\pi}{6} = \frac{5\pi}{6}$.'
    final: 'x \in \left\{\frac{\pi}{6},\; \frac{5\pi}{6},\; \frac{3\pi}{2}\right\}'
```

## Blok 2: Planimetria syntetyczna, geometria analityczna i wektory

W **planimetrii syntetycznej** (geometrii płaskiej bez układu współrzędnych) cztery grupy twierdzeń stanowią fundament niemal każdego zadania:
- **Twierdzenie Talesa i twierdzenie odwrotne:** proste równoległe przecinające ramiona kąta wycinają na nich odcinki proporcjonalne. I odwrotnie – równość stosunków odpowiednich odcinków (np. $\frac{2}{3} = \frac{4}{6}$) dowodzi równoległości prostych.
- **Środkowe i dwusieczna:** **środkowa** (odcinek od wierzchołka do środka przeciwległego boku) dzieli się w punkcie przecięcia $G$ w stosunku $2 : 1$ od wierzchołka. **Dwusieczna** (półprosta dzieląca kąt na połowy) dzieli przeciwległy bok proporcjonalnie do pozostałych boków (np. boki $6$ i $9$ dzielą bok długości $10$ na $4$ i $6$).
- **Twierdzenie sinusów, cosinusów i odwrotne do Pitagorasa:** w dowolnym trójkącie zachodzą $\frac{a}{\sin\alpha} = 2R$ oraz $c^2 = a^2 + b^2 - 2ab\cos\gamma$. Równość $a^2 + b^2 = c^2$ dowodzi, że kąt naprzeciwko boku $c$ jest prosty.
- **Czworokąty związane z okręgiem:** w czworokącie **wpisanym** w okrąg (wierzchołki leżą na okręgu) sumy przeciwległych kątów wynoszą $180^\circ$. W czworokącie **opisanym** na okręgu (boki są styczne do okręgu) równe są sumy przeciwległych boków ($a + c = b + d$).

```derivation
title: 'Przykład 2: Twierdzenie cosinusów, dwusieczna i okrąg opisany'
intro: 'W trójkącie $ABC$ dane są długości boków $\lvert AC \rvert = 6$, $\lvert BC \rvert = 10$ oraz kąt rozwarty $\sphericalangle ACB = 120^\circ$. Wyznacz długość boku $AB$, długości odcinków $AD$ i $DB$, na jakie dwusieczna kąta $\sphericalangle ACB$ dzieli bok $AB$, oraz promień $R$ okręgu opisanego na trójkącie $ABC$.'
parts:
  - label: 'a) bok $AB$'
    task: '\lvert AB \rvert^2 = \lvert AC \rvert^2 + \lvert BC \rvert^2 - 2\lvert AC \rvert \lvert BC \rvert \cos 120^\circ'
    idea: 'Znamy dwa boki i kąt między nimi – twierdzenie cosinusów to „twierdzenie Pitagorasa z poprawką”: dla kąta prostego poprawka znika, bo $\cos 90^\circ = 0$.'
    steps:
      - eq: '\lvert AB \rvert^2 = 6^2 + 10^2 - 2 \cdot 6 \cdot 10 \cdot \cos 120^\circ'
        op: 'Wstawiamy $\cos 120^\circ = -\frac{1}{2}$'
        why: 'Kąt $120^\circ$ leży w II ćwiartce, gdzie cosinus jest ujemny: $\cos 120^\circ = -\cos 60^\circ$. Minus razy minus daje plus, więc poprawka **dodaje** $60$ – bok naprzeciw kąta rozwartego jest dłuższy, niż byłby przy kącie prostym.'
      - eq: '\lvert AB \rvert^2 = 36 + 100 + 60 = 196'
        op: 'Pierwiastkujemy'
        why: 'Długość jest dodatnia, więc bierzemy dodatni pierwiastek: $14^2 = 196$.'
    final: '\lvert AB \rvert = 14'
  - label: 'b) odcinki $AD$ i $DB$'
    task: '\frac{\lvert AD \rvert}{\lvert DB \rvert} = \frac{\lvert AC \rvert}{\lvert BC \rvert}'
    idea: 'Twierdzenie o dwusiecznej: dwusieczna kąta dzieli przeciwległy bok w takim stosunku, w jakim są boki przyległe do tego kąta.'
    steps:
      - eq: '\frac{\lvert AD \rvert}{\lvert DB \rvert} = \frac{6}{10} = \frac{3}{5}'
        op: 'Oznaczamy $\lvert AD \rvert = 3k$ i $\lvert DB \rvert = 5k$'
        why: 'Stosunek $3 : 5$ znaczy, że bok $AB$ składa się z $3 + 5 = 8$ równych części: $3$ przypadają na $AD$, a $5$ na $DB$.'
      - eq: '3k + 5k = 14 \implies k = \frac{14}{8} = \frac{7}{4}'
        op: 'Liczymy obie długości'
    final: '\lvert AD \rvert = \frac{21}{4} = 5{,}25 \qquad \text{oraz} \qquad \lvert DB \rvert = \frac{35}{4} = 8{,}75'
  - label: 'c) promień okręgu opisanego'
    task: '\frac{\lvert AB \rvert}{\sin 120^\circ} = 2R'
    idea: 'Twierdzenie sinusów: stosunek boku do sinusa kąta leżącego naprzeciw jest dla każdego boku taki sam i równa się średnicy okręgu opisanego $2R$. Znamy bok $AB = 14$ i kąt naprzeciw niego.'
    steps:
      - text: '$\sin 120^\circ = \sin 60^\circ = \frac{\sqrt{3}}{2}$ – w II ćwiartce sinus jest dodatni:'
        eq: '2R = \frac{14}{\frac{\sqrt{3}}{2}}'
        op: 'Dzielenie przez ułamek zamieniamy na mnożenie przez odwrotność'
        why: 'Podzielić przez $\frac{\sqrt{3}}{2}$ to pomnożyć przez $\frac{2}{\sqrt{3}}$.'
      - eq: '2R = \frac{28}{\sqrt{3}}'
        op: 'Dzielimy obie strony przez $2$'
      - eq: 'R = \frac{14}{\sqrt{3}}'
        op: 'Usuwamy pierwiastek z mianownika'
        why: 'Mnożymy licznik i mianownik przez $\sqrt{3}$ – to mnożenie przez $1$, a $\sqrt{3} \cdot \sqrt{3} = 3$.'
    final: 'R = \frac{14\sqrt{3}}{3}'
```

W **geometrii analitycznej** (geometrii w układzie współrzędnych) **równanie ogólne prostej** $Ax + By + C = 0$ opisuje każdą prostą – także pionową. Daje ono szybki wzór na odległość punktu $S(x_0, y_0)$ od prostej $l$: $d(S, l) = \frac{\lvert Ax_0 + By_0 + C \rvert}{\sqrt{A^2 + B^2}}$.

Porównanie odległości $d(S, l)$ z promieniem $r$ okręgu $(x - a)^2 + (y - b)^2 = r^2$ w jednym kroku rozstrzyga, czy prosta jest sieczną, styczną, czy rozłączną. Z kolei **wektor** $\overrightarrow{AB} = [x_B - x_A,\; y_B - y_A]$ (skierowany odcinek opisany przesunięciem w poziomie i w pionie, o długości $\sqrt{u_x^2 + u_y^2}$) ułatwia liczenie długości **cięciw** (odcinków między dwoma punktami okręgu) i sprawdzanie równoległości ($\vec{v} = k\vec{u}$).

```scene
model: matematyka/prosta-i-okrag-stycznosc
title: 'Przypomnij i sprawdź: d(S, l) kontra r'
caption: 'Okrąg $(x - 1)^2 + (y + 2)^2 = 25$ z przykładu 3 i proste $x + y + C = 0$ – suwak $C$ (albo uchwyt na prostej) przesuwa prostą równolegle. Pod rysunkiem oś porównania odległości $d(S, l)$ z promieniem $r$. Pytanie pada w jednym kroku, odpowiedź – w następnym.'
height: 480
params: { tryb: okrag, a: 1, b: -2, A: 1, B: 1, xmin: -5, xmax: 9, ymin: -8, ymax: 6 }
controls:
  - { id: C, label: 'Wyraz wolny C', type: slider, min: -12, max: 10, step: 1, value: -4 }
  - { id: r, label: 'Promień r', type: slider, min: 1, max: 7, step: 1, value: 5 }
steps:
  - title: 'Przypomnij: sieczna z przykładu 3'
    text: 'Dla $l: x + y - 4 = 0$ odległość $d(S, l) = \frac{\lvert 1 - 2 - 4 \rvert}{\sqrt{2}} = \frac{5}{\sqrt{2}} \approx 3{,}54 < 5$ – prosta przecina okrąg w punktach $(1, 3)$ i $(6, -2)$.'
    focus: punkty-wspolne
    state: { C: -4, r: 5 }
  - title: 'Sprawdź: x + y − 6 = 0'
    text: 'Przesuwamy prostą dalej od środka. Ile punktów wspólnych z okręgiem ma prosta $x + y - 6 = 0$? Policz $d$ i porównaj z $r$, zanim przejdziesz dalej.'
    state: { C: -4, r: 5 }
  - title: 'Odpowiedź: wciąż dwa'
    text: '$d = \frac{\lvert 1 - 2 - 6 \rvert}{\sqrt{2}} = \frac{7}{\sqrt{2}} \approx 4{,}95 < 5$ – to nadal sieczna, choć punkty wspólne są już blisko siebie.'
    focus: porownanie
    state: { C: -6, r: 5 }
  - title: 'Sprawdź: x + y − 7 = 0'
    text: 'Jeszcze jeden krok: ile punktów wspólnych ma prosta $x + y - 7 = 0$?'
    state: { C: -6, r: 5 }
  - title: 'Odpowiedź: żadnego'
    text: '$d = \frac{8}{\sqrt{2}} = 4\sqrt{2} \approx 5{,}66 > 5$ – prosta jest rozłączna z okręgiem. Styczna leży między nimi: $\lvert C - 1 \rvert = 5\sqrt{2}$, czyli $C = 1 - 5\sqrt{2} \approx -6{,}07$. Na oko tego nie rozstrzygniesz – trzeba policzyć $d$.'
    focus: porownanie
    state: { C: -7, r: 5 }
  - title: Twoja kolej
    text: 'Wróć do prostej $x + y - 4 = 0$ i zmieniaj promień. Przy jakim największym całkowitym $r$ prosta nie ma z okręgiem punktów wspólnych?'
    state: { C: -4, r: 5 }
parts:
  - id: okrag
    name: Okrąg
    text: 'Środek $S = (1, -2)$, promień $r$.'
  - id: srodek
    name: Środek S
    text: 'Od niego mierzymy odległość do prostej.'
  - id: prosta
    name: Prosta l
    text: 'Postać ogólna $x + y + C = 0$.'
  - id: odleglosc
    name: Odległość d(S, l)
    text: '$\frac{\lvert 1 - 2 + C \rvert}{\sqrt{2}}$.'
  - id: promien
    name: Promień r
    text: 'Rysowany obok $d$, w tę samą stronę.'
  - id: punkty-wspolne
    name: Punkty wspólne
    text: 'Dwa, jeden albo żaden – zależnie od porównania $d$ z $r$.'
  - id: porownanie
    name: Oś porównania
    text: 'Gdzie leży $d$ względem $r$: sieczna, styczna, rozłączna.'
```

```derivation
title: 'Przykład 3: Prosta i okrąg – punkty wspólne i cięciwa'
intro: 'Dany jest okrąg $o\colon (x - 1)^2 + (y + 2)^2 = 25$ oraz prosta $l\colon x + y - 4 = 0$. Ustal wzajemne położenie prostej $l$ i okręgu $o$, wyznacz współrzędne ich punktów wspólnych $A$ i $B$, a następnie oblicz współrzędne i długość wektora $\overrightarrow{AB}$.'
parts:
  - label: 'a) położenie prostej i okręgu'
    task: 'd(S, l) = \frac{\lvert A x_S + B y_S + C \rvert}{\sqrt{A^2 + B^2}}'
    idea: 'Prosta jest sieczną, gdy środek okręgu leży od niej bliżej niż promień ($d < r$), styczną, gdy $d = r$, a rozłączną, gdy $d > r$. Wystarczy porównać odległość środka od prostej z promieniem – bez rozwiązywania układu.'
    steps:
      - text: 'Z postaci $(x - 1)^2 + (y - (-2))^2 = 5^2$ odczytujemy środek i promień (uwaga: $r = \sqrt{25}$, a nie $25$):'
        eq: 'S(1,\; -2), \qquad r = 5'
        op: 'Liczymy odległość $S$ od prostej $1 \cdot x + 1 \cdot y - 4 = 0$'
        why: 'Współrzędne środka wstawiamy do lewej strony równania prostej, bierzemy wartość bezwzględną (odległość nie jest ujemna) i dzielimy przez $\sqrt{A^2 + B^2}$.'
      - eq: 'd(S, l) = \frac{\lvert 1 \cdot 1 + 1 \cdot (-2) - 4 \rvert}{\sqrt{1^2 + 1^2}} = \frac{5}{\sqrt{2}}'
        op: 'Porównujemy z promieniem'
        why: '$\frac{5}{\sqrt{2}} = \frac{5\sqrt{2}}{2} \approx 3{,}54$, a to mniej niż $r = 5$ – środek jest bliżej prostej niż brzeg okręgu, więc prosta przecina okrąg w dwóch punktach.'
    final: 'd(S, l) = \frac{5\sqrt{2}}{2} < 5 = r \implies l \text{ jest sieczną}'
  - label: 'b) punkty wspólne $A$ i $B$'
    task: '\begin{cases} (x - 1)^2 + (y + 2)^2 = 25 \\ x + y - 4 = 0 \end{cases}'
    idea: 'Punkty wspólne spełniają oba równania naraz. Z równania prostej wyznaczamy $y = 4 - x$ i podstawiamy do równania okręgu – zostaje równanie kwadratowe z jedną niewiadomą $x$.'
    steps:
      - text: 'Podstawiamy $y = 4 - x$:'
        eq: '(x - 1)^2 + (4 - x + 2)^2 = 25'
        op: 'Upraszczamy $4 - x + 2 = 6 - x$ i rozwijamy kwadraty'
        why: 'Ze wzoru $(a - b)^2 = a^2 - 2ab + b^2$: $(x - 1)^2 = x^2 - 2x + 1$ oraz $(6 - x)^2 = 36 - 12x + x^2$.'
      - eq: 'x^2 - 2x + 1 + 36 - 12x + x^2 = 25'
        op: 'Porządkujemy i odejmujemy $25$ od obu stron'
      - eq: '2x^2 - 14x + 12 = 0'
        op: 'Dzielimy obie strony przez $2$'
      - eq: 'x^2 - 7x + 6 = 0'
        op: 'Rozkładamy na czynniki'
        why: 'Liczby $1$ i $6$ mają sumę $7$ i iloczyn $6$, więc $x^2 - 7x + 6 = (x - 1)(x - 6)$.'
      - eq: '(x - 1)(x - 6) = 0'
        op: 'Wyznaczamy $x$ i dobieramy $y = 4 - x$'
        why: 'Iloczyn jest zerem, gdy któryś czynnik jest zerem: $x = 1$ albo $x = 6$. Wtedy $y = 4 - 1 = 3$ albo $y = 4 - 6 = -2$.'
    final: 'A(1,\; 3), \qquad B(6,\; -2)'
  - label: 'c) wektor $\overrightarrow{AB}$'
    task: '\overrightarrow{AB} = [x_B - x_A,\; y_B - y_A]'
    idea: 'Współrzędne wektora to koniec minus początek, a jego długość liczymy z twierdzenia Pitagorasa. Długość $\overrightarrow{AB}$ to długość cięciwy, którą prosta wycina z okręgu.'
    steps:
      - eq: '\overrightarrow{AB} = [6 - 1,\; -2 - 3] = [5,\; -5]'
        op: 'Liczymy długość'
        why: 'Przesunięcia poziome i pionowe to przyprostokątne, więc $\lvert [u_x, u_y] \rvert = \sqrt{u_x^2 + u_y^2}$.'
      - eq: '\lvert \overrightarrow{AB} \rvert = \sqrt{5^2 + (-5)^2} = \sqrt{50}'
        op: 'Wyłączamy kwadrat spod pierwiastka'
        why: '$50 = 25 \cdot 2$, a $\sqrt{25 \cdot 2} = \sqrt{25} \cdot \sqrt{2} = 5\sqrt{2}$.'
    final: '\lvert \overrightarrow{AB} \rvert = 5\sqrt{2}'
```

## Blok 3: Przekroje graniastosłupów prostych i ostrosłupów prawidłowych

**Przekrój bryły** to figura płaska otrzymana po przecięciu bryły płaszczyzną, a **ślad płaszczyzny** na ścianie to odcinek wspólny tej płaszczyzny i ściany. Nie trzeba zgadywać kształtu przekroju „na oko”: **jeśli płaszczyzna przecina dwie ściany równoległe, to jej ślady na tych ścianach są równoległe**.

Do obliczeń wyjmujemy z bryły płaski **trójkąt prostokątny pomocniczy** (często z **przekroju osiowego**, czyli przekroju przechodzącego przez wysokość bryły). Pamiętaj, że **kąt nachylenia przekroju do podstawy** wyznaczają dwa odcinki prostopadłe do wspólnej krawędzi – jeden w podstawie, a drugi w przekroju.

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: 'Przypomnij i sprawdź: przekrój AB′C'
caption: 'Graniastosłup z Przykładu 4: $a = 6$ cm, płaszczyzna przez przekątną $AC$ i wierzchołek $B''$ nachylona do podstawy pod kątem $60^\circ$ (stąd $H = 3\sqrt{6}$ cm). Pytanie jest w jednym kroku, odpowiedź – w następnym. Przeciągnij bryłę w bok, żeby ją obrócić.'
height: 460
markers: false
params: { widok: przekroj, bryla: graniastoslup, n: 4, a: 6, H: 7.348469228349534, przekroj: "A,C,B'" }
controls:
  - { id: obrot, label: Obrót, type: slider, min: -180, max: 180, step: 5, value: 30 }
  - id: wyjmij
    label: Obok bryły
    type: choice
    value: brak
    options:
      - { value: brak, label: nic }
      - { value: trojkat, label: trójkąt pomocniczy }
      - { value: przekroj, label: przekrój }
steps:
  - title: Przypomnij – trzy punkty
    text: 'Płaszczyznę wyznaczają $A$, $C$ i $B''$. Pierwsza reguła: łączymy tylko punkty leżące na jednej ścianie.'
    state: { etap: 0, pomocniczy: '', wyjmij: brak, licz: '', obrot: 30 }
  - title: Sprawdź – jaki to trójkąt?
    text: 'Każda para punktów leży na jednej ścianie, więc przekrój to trójkąt $AB''C$. Jaki – i dlaczego? Odpowiedz, zanim przejdziesz dalej.'
    state: { etap: 1, pomocniczy: '', wyjmij: brak, licz: '', obrot: 30 }
  - title: Odpowiedź
    text: 'Równoramienny: $AB''$ i $CB''$ to przekątne przystających ścian bocznych $ABB''A''$ i $CBB''C''$.'
    state: { etap: 3, pomocniczy: '', wyjmij: brak, licz: typ, obrot: 30 }
  - title: Sprawdź – gdzie jest kąt nachylenia?
    text: 'Z którego punktu krawędzi $AC$ poprowadzisz oba ramiona kąta nachylenia – jedno w podstawie, drugie w przekroju?'
    state: { etap: 3, pomocniczy: '', wyjmij: brak, licz: typ, obrot: 30 }
  - title: Odpowiedź
    text: 'Ze środka $O$ przekątnej $AC$: $OB \perp AC$ w podstawie i $OB'' \perp AC$ w przekroju. Trójkąt $B''BO$ ma kąt prosty przy $B$ i kąt $60^\circ$ przy $O$.'
    focus: trojkat
    state: { etap: 3, pomocniczy: "B',B,O", kat: O, wyjmij: trojkat, licz: '', obrot: 30 }
  - title: Pole
    text: 'Podstawa $6\sqrt{2}$, wysokość $|B''O| = 6\sqrt{2}$, więc pole $36\ \text{cm}^2$.'
    state: { etap: 3, pomocniczy: '', wyjmij: przekroj, licz: 'typ,pole', obrot: 30 }
parts:
  - id: bryla
    name: Graniastosłup
    text: 'Prawidłowy czworokątny, krawędź podstawy $6$ cm.'
  - id: przekroj
    name: Przekrój AB′C
    text: 'Trójkąt równoramienny o podstawie $AC$.'
  - id: trojkat
    name: Trójkąt B′BO
    text: 'Kąt prosty przy $B$, przyprostokątne $|OB| = 3\sqrt{2}$ i $H$.'
  - id: kat
    name: Kąt nachylenia
    text: 'Kąt $B''OB$ – oba ramiona prostopadłe do $AC$.'
  - id: wyjety
    name: Przekrój na płasko
    text: 'Trójkąt $AB''C$ z wysokością $B''O$.'
  - id: obliczenia
    name: Rodzaj i pole
    text: 'Liczone z modelu.'
```

```derivation
title: 'Przykład 4: Przekrój graniastosłupa prawidłowego czworokątnego'
intro: 'Dany jest graniastosłup prawidłowy czworokątny $ABCDA''B''C''D''$ o krawędzi podstawy $a = 6\ \text{cm}$. Płaszczyzna przechodząca przez przekątną $AC$ dolnej podstawy i wierzchołek $B''$ górnej podstawy jest nachylona do płaszczyzny podstawy pod kątem $\alpha = 60^\circ$. Rozpoznaj figurę przekroju i oblicz jej pole.'
idea: 'Przekrój wyznaczają punkty $A$, $C$ i $B''$ – to trójkąt $AB''C$. Jego pole to połowa iloczynu podstawy i wysokości: podstawą jest przekątna $AC$, a wysokością odcinek $B''O$ ($O$ – środek kwadratu), który obliczymy z trójkąta prostokątnego $B''OB$ z kątem $60^\circ$.'
steps:
  - label: 'Figura przekroju'
    text: 'Odcinki $AC$, $AB''$ i $CB''$ leżą na powierzchni graniastosłupa ($AC$ w dolnej podstawie, $AB''$ i $CB''$ na przystających ścianach bocznych $ABB''A''$ i $CBB''C''$), więc przekrojem jest trójkąt równoramienny $AB''C$ ($\lvert AB'' \rvert = \lvert CB'' \rvert$). Ponieważ $OB \perp AC$ oraz $BB'' \perp (ABCD)$, z twierdzenia o trzech prostych prostopadłych $B''O \perp AC$, więc kąt nachylenia to $\sphericalangle B''OB = 60^\circ$.'
    eq: '\lvert AC \rvert = a\sqrt{2} = 6\sqrt{2}\ \text{cm}'
    op: 'Liczymy $\lvert OB \rvert$ – połowę drugiej przekątnej'
    why: 'Przekątna kwadratu ma długość $a\sqrt{2}$ (z twierdzenia Pitagorasa: $a^2 + a^2 = 2a^2$). Obie przekątne kwadratu są równe i dzielą się w środku $O$ na połowy.'
  - label: 'Wysokość przekroju'
    eq: '\lvert OB \rvert = \frac{6\sqrt{2}}{2} = 3\sqrt{2}\ \text{cm}'
    op: 'Zapisujemy cosinus kąta $60^\circ$ w trójkącie $B''OB$'
    why: 'Trójkąt $B''OB$ ma kąt prosty przy $B$, bo krawędź $BB''$ jest prostopadła do podstawy. Cosinus to przyprostokątna przy kącie przez przeciwprostokątną: $\cos 60^\circ = \frac{\lvert OB \rvert}{\lvert B''O \rvert}$, a $\cos 60^\circ = \frac{1}{2}$.'
  - eq: '\frac{1}{2} = \frac{3\sqrt{2}}{\lvert B''O \rvert}'
    op: 'Mnożymy obie strony przez $2\lvert B''O \rvert$'
    why: 'Wolno, bo długość $\lvert B''O \rvert$ jest dodatnia. Po lewej zostaje $\lvert B''O \rvert$, po prawej $2 \cdot 3\sqrt{2}$.'
  - eq: '\lvert B''O \rvert = 2 \cdot 3\sqrt{2} = 6\sqrt{2}\ \text{cm}'
    op: 'Liczymy pole trójkąta $AB''C$'
    why: 'Podstawą jest $\lvert AC \rvert = 6\sqrt{2}\ \text{cm}$, a skoro $B''O \perp AC$, odcinek $B''O$ jest wysokością opuszczoną na tę podstawę.'
  - label: 'Pole'
    eq: 'P = \frac{1}{2} \cdot 6\sqrt{2} \cdot 6\sqrt{2} = \frac{1}{2} \cdot 72'
final: 'P = 36\ \text{cm}^2'
result: 'Przekrojem graniastosłupa jest trójkąt równoramienny $AB''C$ o polu $36\ \text{cm}^2$.'
```

## Blok 4: Kombinatoryka, prawdopodobieństwo warunkowe, niezależność i reguła Bayesa

W zadaniach kombinatorycznych zamiast zgadywać nazwę wzoru, zadaj dwa proste pytania: **czy kolejność wybranych elementów ma znaczenie?** oraz **czy elementy mogą się powtarzać?** Spośród $10$ osób trzyosobowy zarząd z różnymi rolami (prezes, wiceprezes, skarbnik) wybieramy z uwzględnieniem kolejności na $10 \cdot 9 \cdot 8 = 720$ sposobów. Trzyosobowa delegacja bez ról ignoruje kolejność, więc dzielimy przez $3! = 6$ i otrzymujemy symbol Newtona $\binom{10}{3} = 120$.

W rachunku prawdopodobieństwa wiedza o zajściu zdarzenia $B$ ($P(B) > 0$) zawęża przestrzeń wyników do samego zbioru $B$. Stąd pochodzi **prawdopodobieństwo warunkowe** $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$. Gdy wiedza o $B$ nie zmienia szansy $A$, zdarzenia są **niezależne**: zachodzi $P(A \cap B) = P(A) \cdot P(B)$.

W doświadczeniach dwuetapowych najpierw zachodzi jedna z **rozłącznych hipotez** $H_1, \dots, H_k$ (wykluczających się przyczyn o dodatnich prawdopodobieństwach, które wyczerpują całą przestrzeń $\Omega$), a potem zdarzenie $A$. **Twierdzenie o prawdopodobieństwie całkowitym** sumuje wkład wszystkich gałęzi drzewka:

$$
P(A) = P(H_1)P(A \mid H_1) + P(H_2)P(A \mid H_2) + \dots + P(H_k)P(A \mid H_k)
$$

Z kolei **reguła Bayesa** (dla $P(A) > 0$) odwraca kierunek pytania: skoro zaszedł już skutek $A$, jaką jego część dała konkretna przyczyna $H_i$?

$$
P(H_i \mid A) = \frac{P(H_i) \cdot P(A \mid H_i)}{P(A)}
$$

Na poniższej scenie z testem medycznym występują dwa pojęcia z diagnostyki: **czułość testu** to odsetek chorych wykrytych wynikiem dodatnim, czyli $P(+ \mid C)$, a **swoistość testu** to odsetek zdrowych poprawnie uznanych za zdrowych, czyli $P(- \mid C')$. Zobacz, jak częstość choroby wpływa na wynik $P(C \mid +)$.

```scene
model: matematyka/bayes-siatka-1000-pacjentow
title: 'Przypomnij i sprawdź: siatka 1000 osób'
caption: 'Różowa kratka – osoba chora, szara – zdrowa; pełna – wynik testu dodatni, blada – ujemny. Pytanie jest w jednym kroku, odpowiedź – w następnym.'
height: 460
params: { tryb: bayes }
controls:
  - { id: czestosc, label: Częstość choroby, type: slider, min: 0.5, max: 30, step: 0.5, value: 1, unit: '%' }
  - { id: czulosc, label: Czułość testu, type: slider, min: 50, max: 100, step: 0.5, value: 99, unit: '%' }
  - { id: swoistosc, label: Swoistość testu, type: slider, min: 50, max: 100, step: 0.5, value: 99, unit: '%' }
  - id: warunek
    label: Kogo liczymy
    type: choice
    value: brak
    options:
      - { value: brak, label: wszystkich }
      - { value: B, label: tylko wyniki + }
      - { value: A, label: tylko chorych }
steps:
  - title: Przypomnij – fałszywe alarmy
    text: 'Choroba u $1\%$ osób, test o czułości i swoistości $99\%$. Wśród wyników dodatnich chorych jest tylko połowa: $P(C \mid +) = 50\%$.'
    state: { pokaz: 'A,B', warunek: B, czestosc: 1, czulosc: 99, swoistosc: 99 }
  - title: Sprawdź – inna grupa badanych
    text: 'Ten sam test, ale badamy osoby z objawami: choruje $20\%$. Czy $P(C \mid +)$ będzie większe, czy mniejsze niż $50\%$? Oszacuj z prawdopodobieństwa całkowitego.'
    state: { pokaz: A, warunek: brak, czestosc: 20, czulosc: 99, swoistosc: 99 }
  - title: Odpowiedź
    text: 'Większe: chorych z wynikiem dodatnim jest $198$, zdrowych tylko $8$, więc $P(C \mid +) = \frac{198}{206} \approx 96{,}1\%$.'
    state: { pokaz: 'A,B', warunek: B, czestosc: 20, czulosc: 99, swoistosc: 99 }
  - title: Sprawdź – kierunek warunku
    text: 'Czułość testu to $P(+ \mid C)$ czy $P(C \mid +)$? W którym świecie kratek ją odczytasz?'
    state: { pokaz: 'A,B', warunek: brak, czestosc: 1, czulosc: 99, swoistosc: 99 }
  - title: Odpowiedź
    text: 'Czułość to $P(+ \mid C)$ – udział pełnych kratek w świecie chorych. Tu $99\%$, choć $P(C \mid +)$ wynosiło tylko $50\%$.'
    state: { pokaz: 'A,B', warunek: A, czestosc: 1, czulosc: 99, swoistosc: 99 }
parts:
  - id: a-i-b
    name: Chorzy z wynikiem dodatnim
    text: 'Gałąź „chory i +” drzewka: $P(C) \cdot P(+ \mid C)$.'
  - id: b-bez-a
    name: Zdrowi z wynikiem dodatnim
    text: 'Gałąź „zdrowy i +”: $P(C'') \cdot P(+ \mid C'')$ – fałszywe alarmy.'
  - id: wynik
    name: Prawdopodobieństwo w bieżącym świecie
    text: 'Udział różowych kratek wśród pełnych to $P(C \mid +)$; udział pełnych wśród różowych – $P(+ \mid C)$.'
  - id: przycisk
    name: Tylko wyniki dodatnie
    text: 'Zawęża świat do osób z wynikiem dodatnim.'
```

```callout
kind: uwaga
title: 'Dwa najgroźniejsze błędy w rachunku prawdopodobieństwa'
text: |
  1. **Niezależność to NIE wykluczanie się!** Dwa zdarzenia o dodatnich prawdopodobieństwach, które się wykluczają ($A \cap B = \emptyset$), są wręcz **silnie zależne**: jeśli zaszło $B$, to prawdopodobieństwo $A$ natychmiast spada do zera ($P(A \mid B) = 0 \neq P(A)$).
  2. **Kolejność w symbolu $P(A \mid B)$ ma ogromne znaczenie:** $P(\text{test dodatni} \mid \text{wada})$ oznacza czułość testu, natomiast $P(\text{wada} \mid \text{test dodatni})$ to prawdopodobieństwo, że wykryty egzemplarz jest naprawdę wadliwy – te dwie liczby potrafią różnić się kilkukrotnie!
```

```match
title: 'Szybkie dopasowanie metod z drugiej części powtórki'
task: 'Połącz każdą sytuację zadaniową z warunkiem lub metodą, która ją rozstrzyga.'
pairs:
  - left: 'Wybór $k$-osobowej delegacji bez rozróżniania ról z grupy $n$ osób'
    right: 'Symbol Newtona $\binom{n}{k} = \frac{n!}{k!(n - k)!}$'
  - left: 'Czworokąt wpisany w okrąg (wierzchołki leżą na okręgu)'
    right: 'Sumy miar przeciwległych kątów są równe $180^\circ$'
  - left: 'Niezależność dwóch zdarzeń $A$ i $B$'
    right: 'Równość $P(A \cap B) = P(A) \cdot P(B)$'
  - left: 'Wyznaczenie szansy konkretnej przyczyny $H_k$ przy zaobserwowanym skutku $A$'
    right: 'Reguła Bayesa $P(H_k \mid A) = \frac{P(H_k)P(A \mid H_k)}{P(A)}$'
```

## Zadania do samodzielnego rozwiązania

Rozwiąż poniższe trzy zadania w pełnej formie pisemnej (ok. 20 minut), a następnie sprawdź rozwiązanie krok po kroku i przyznaj punkty według schematu.

```reveal
title: 'Zadanie otwarte 1 (4 pkt): Trapez opisany na okręgu i twierdzenie Talesa'
prompt: 'Trapez prostokątny $ABCD$ ($AB \parallel CD$, kąt prosty przy wierzchołku $A$) jest opisany na okręgu, a jego podstawy mają długości $\lvert AB \rvert = 12\ \text{cm}$ oraz $\lvert CD \rvert = 4\ \text{cm}$. Oblicz długości ramion $AD$ i $BC$ tego trapezu. Następnie prosta równoległa do podstaw przecięła ramię $AD$ w punkcie $E$ oraz ramię $BC$ w punkcie $F$ tak, że $\lvert AE \rvert : \lvert ED \rvert = 2 : 3$. Oblicz długość odcinka $BF$.'
hint: 'Z warunku opisania czworokąta na okręgu dostaniesz sumę $\lvert AD \rvert + \lvert BC \rvert = 16\ \text{cm}$. Opuść wysokość $CK$ z wierzchołka $C$ na podstawę $AB$ i użyj twierdzenia Pitagorasa, a w drugiej części zastosuj twierdzenie Talesa do trzech prostych równoległych $AB$, $EF$ i $CD$.'
parts:
  - label: 'a) ramiona $AD$ i $BC$'
    task: '\lvert AD \rvert + \lvert BC \rvert = \lvert AB \rvert + \lvert CD \rvert'
    idea: 'W czworokąt można wpisać okrąg dokładnie wtedy, gdy sumy przeciwległych boków są równe – stąd suma ramion. Drugie równanie da twierdzenie Pitagorasa w trójkącie odciętym wysokością.'
    steps:
      - eq: '\lvert AD \rvert + \lvert BC \rvert = 12 + 4 = 16\ \text{cm}'
        op: 'Oznaczamy $\lvert AD \rvert = h$, więc $\lvert BC \rvert = 16 - h$'
        why: 'Ramię $AD$ jest prostopadłe do podstaw, więc jest zarazem wysokością trapezu. Jedna niewiadoma zamiast dwóch – wystarczy jedno równanie.'
      - text: 'Prowadzimy wysokość $CK \perp AB$. Czworokąt $ADCK$ jest prostokątem, więc $\lvert AK \rvert = \lvert CD \rvert = 4\ \text{cm}$ i $\lvert CK \rvert = h$. Stąd $\lvert KB \rvert = 12 - 4 = 8\ \text{cm}$, a w trójkącie prostokątnym $CKB$:'
        eq: 'h^2 + 8^2 = (16 - h)^2'
        op: 'Rozwijamy prawą stronę'
        why: 'Ze wzoru $(a - b)^2 = a^2 - 2ab + b^2$: $(16 - h)^2 = 256 - 32h + h^2$.'
      - eq: 'h^2 + 64 = 256 - 32h + h^2'
        op: 'Odejmujemy $h^2$ od obu stron'
        why: '$h^2$ stoi po obu stronach – zdejmujemy go jak ten sam odważnik z obu szalek. Zostaje równanie liniowe.'
      - eq: '64 = 256 - 32h'
        op: 'Dodajemy $32h$ i odejmujemy $64$ po obu stronach'
      - eq: '32h = 192'
        op: 'Dzielimy przez $32$'
    final: '\lvert AD \rvert = h = 6\ \text{cm}, \qquad \lvert BC \rvert = 16 - 6 = 10\ \text{cm}'
  - label: 'b) odcinek $BF$'
    task: '\frac{\lvert BF \rvert}{\lvert FC \rvert} = \frac{\lvert AE \rvert}{\lvert ED \rvert}'
    idea: 'Twierdzenie Talesa: proste równoległe $AB$, $EF$, $CD$ tną oba ramiona na odcinki w tym samym stosunku.'
    steps:
      - eq: '\frac{\lvert BF \rvert}{\lvert FC \rvert} = \frac{2}{3}'
        op: 'Oznaczamy $\lvert BF \rvert = 2t$ i $\lvert FC \rvert = 3t$'
        why: 'Stosunek $2 : 3$ znaczy, że ramię $BC = 10\ \text{cm}$ składa się z $2 + 3 = 5$ równych części: $2$ na $BF$, $3$ na $FC$.'
      - eq: '2t + 3t = 10 \implies t = 2'
        op: 'Liczymy $\lvert BF \rvert = 2t$'
    final: '\lvert BF \rvert = 2 \cdot 2 = 4\ \text{cm}'
answer: |
  **Schemat punktowania (0–4 pkt):**
  - **1 pkt** – zapisanie warunku czworokąta opisanego na okręgu $\lvert AD \rvert + \lvert BC \rvert = 16$,
  - **1 pkt** – ułożenie równania Pitagorasa $h^2 + 8^2 = (16 - h)^2$,
  - **1 pkt** – obliczenie długości ramion $\lvert AD \rvert = 6\ \text{cm}$ oraz $\lvert BC \rvert = 10\ \text{cm}$,
  - **1 pkt** – zastosowanie twierdzenia Talesa i poprawne wyznaczenie $\lvert BF \rvert = 4\ \text{cm}$.
```

```reveal
title: 'Zadanie otwarte 2 (4 pkt): Przekrój ostrosłupa prawidłowego czworokątnego'
prompt: 'W ostrosłupie prawidłowym czworokątnym $ABCDS$ krawędź podstawy ma długość $a = 4\ \text{cm}$, a wysokość ostrosłupa wynosi $H = 8\ \text{cm}$. Przez krawędź podstawy $AB$ oraz środki $M$ i $N$ krawędzi bocznych odpowiednio $CS$ i $DS$ poprowadzono płaszczyznę przekroju. Uzasadnij, że przekrój $ABMN$ jest trapezem równoramiennym, i oblicz jego pole.'
hint: 'W ścianie bocznej $\triangle CDS$ odcinek $MN$ łączy środki dwóch boków, więc jest równoległy do $CD$ i ma długość równą połowie $CD$. Wysokość trapezu $ABMN$ wyznaczysz z trójkąta przekroju osiowego $\triangle PQS$ przechodzącego przez środki $P$ i $Q$ krawędzi $AB$ i $CD$.'
parts:
  - label: 'a) kształt przekroju i podstawy'
    idea: 'Odcinek łączący środki dwóch boków trójkąta jest równoległy do trzeciego boku i dwa razy od niego krótszy. Czworokąt z parą boków równoległych to trapez, a równe ramiona dadzą trapez równoramienny.'
    steps:
      - text: 'W ścianie $CDS$ punkty $M$ i $N$ są środkami boków $CS$ i $DS$:'
        eq: 'MN \parallel CD, \qquad \lvert MN \rvert = \frac{1}{2}\lvert CD \rvert'
        op: 'Łączymy z równoległością boków kwadratu'
        why: 'Trójkąt $NMS$ to trójkąt $DCS$ zmniejszony dwa razy (skala $\frac{1}{2}$ od wierzchołka $S$), stąd równoległość i połowa długości. W kwadracie $AB \parallel CD$, więc także $MN \parallel AB$ – a przez dwie proste równoległe przechodzi jedna płaszczyzna, więc $A$, $B$, $M$, $N$ leżą w jednej płaszczyźnie.'
      - eq: 'MN \parallel AB'
        op: 'Porównujemy ramiona $BM$ i $AN$'
        why: 'W ostrosłupie prawidłowym ściany $BCS$ i $ADS$ są przystające, a $BM$ i $AN$ to odpowiadające sobie środkowe tych ścian – mają więc równe długości. Czworokąt $ABMN$ jest zatem trapezem równoramiennym.'
      - eq: '\lvert BM \rvert = \lvert AN \rvert'
        op: 'Liczymy długości podstaw'
    final: '\lvert AB \rvert = 4\ \text{cm}, \qquad \lvert MN \rvert = \frac{4}{2} = 2\ \text{cm}'
  - label: 'b) wysokość trapezu'
    task: 'h_t = \lvert PR \rvert'
    idea: 'Odcinek $PR$ łączący środki podstaw trapezu równoramiennego ($P$ – środek $AB$, $R$ – środek $MN$) jest jego osią symetrii, więc jest prostopadły do podstaw – to wysokość. Leży w przekroju osiowym $PQS$ ($Q$ – środek $CD$, $O$ – środek podstawy), gdzie policzymy go z twierdzenia Pitagorasa.'
    steps:
      - text: 'Punkt $R$ jest środkiem boku $QS$ w trójkącie prostokątnym $SOQ$. Opuszczamy $RK \perp PQ$; wtedy $RK \parallel SO$ łączy środki boków tego trójkąta, więc jest połową $SO = H$, a $K$ jest środkiem $OQ$ ($\lvert OQ \rvert = 2\ \text{cm}$):'
        eq: '\lvert RK \rvert = \frac{H}{2} = 4\ \text{cm}, \qquad \lvert OK \rvert = \frac{\lvert OQ \rvert}{2} = 1\ \text{cm}'
        op: 'Liczymy $\lvert PK \rvert = \lvert PO \rvert + \lvert OK \rvert$'
        why: '$\lvert PO \rvert$ to połowa boku kwadratu, czyli $2\ \text{cm}$, a $K$ leży za środkiem $O$, po stronie $Q$ – odległości się dodają.'
      - eq: '\lvert PK \rvert = 2 + 1 = 3\ \text{cm}'
        op: 'Stosujemy twierdzenie Pitagorasa w trójkącie $PKR$'
        why: 'Kąt przy $K$ jest prosty, bo $RK \perp PQ$. Przyprostokątne to $\lvert PK \rvert = 3\ \text{cm}$ i $\lvert RK \rvert = 4\ \text{cm}$, a $PR$ jest przeciwprostokątną.'
      - eq: 'h_t = \lvert PR \rvert = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25}'
    final: 'h_t = 5\ \text{cm}'
  - label: 'c) pole przekroju'
    task: 'P = \frac{\lvert AB \rvert + \lvert MN \rvert}{2} \cdot h_t'
    idea: 'Pole trapezu to średnia długość podstaw razy wysokość.'
    steps:
      - eq: 'P = \frac{4 + 2}{2} \cdot 5 = 3 \cdot 5'
    final: 'P = 15\ \text{cm}^2'
answer: |
  **Schemat punktowania (0–4 pkt):**
  - **1 pkt** – poprawne uzasadnienie, że przekrój $ABMN$ jest trapezem równoramiennym o górnej podstawie $\lvert MN \rvert = 2\ \text{cm}$,
  - **1 pkt** – wyznaczenie składowych rzutu w przekroju osiowym: $\lvert RK \rvert = 4\ \text{cm}$ oraz $\lvert PK \rvert = 3\ \text{cm}$,
  - **1 pkt** – obliczenie wysokości trapezu $h_t = 5\ \text{cm}$,
  - **1 pkt** – obliczenie pola przekroju $P = 15\ \text{cm}^2$.
```

```reveal
title: 'Zadanie otwarte 3 (4 pkt): Prawdopodobieństwo całkowite i reguła Bayesa'
prompt: 'W zakładzie działają dwie maszyny produkujące jednakowe śruby. Maszyna I dostarcza $60\%$ produkcji, a $2\%$ jej śrub jest wadliwych. Maszyna II dostarcza pozostałe $40\%$ produkcji, a $5\%$ jej śrub jest wadliwych. Z całej produkcji wylosowano jedną śrubę. Oblicz: (a) prawdopodobieństwo, że wylosowana śruba jest wadliwa; (b) prawdopodobieństwo, że śruba pochodzi z maszyny II, pod warunkiem że okazała się wadliwa.'
hint: 'Zdefiniuj jasno hipotezy $H_1$ (śruba z maszyny I), $H_2$ (śruba z maszyny II) i zdarzenie $W$ (śruba wadliwa). Najpierw policz $P(W)$ ze wzoru na prawdopodobieństwo całkowite, a potem zastosuj regułę Bayesa do $P(H_2 \mid W)$.'
idea: 'Oznaczmy: $H_1$ – śruba z maszyny I, $H_2$ – śruba z maszyny II, $W$ – śruba wadliwa. Dane: $P(H_1) = 0{,}6$, $P(W \mid H_1) = 0{,}02$, $P(H_2) = 0{,}4$, $P(W \mid H_2) = 0{,}05$. Losowanie to drzewo o dwóch etapach – najpierw maszyna, potem wada – a prawdopodobieństwo gałęzi to iloczyn liczb na niej.'
parts:
  - label: '(a) śruba wadliwa'
    task: 'P(W) = P(H_1) \cdot P(W \mid H_1) + P(H_2) \cdot P(W \mid H_2)'
    idea: 'Wzór na prawdopodobieństwo całkowite: wadliwa śruba mogła przyjść jedną z dwóch rozłącznych gałęzi drzewa ($H_1$ i $H_2$ wyczerpują wszystko: $0{,}6 + 0{,}4 = 1$), więc dodajemy prawdopodobieństwa obu gałęzi zakończonych wadą.'
    steps:
      - eq: 'P(W) = 0{,}6 \cdot 0{,}02 + 0{,}4 \cdot 0{,}05'
        op: 'Mnożymy i dodajemy'
        why: 'Gałąź „maszyna I i wada” to $2\%$ z $60\%$ produkcji: $0{,}6 \cdot 0{,}02 = 0{,}012$. Gałąź „maszyna II i wada”: $0{,}4 \cdot 0{,}05 = 0{,}020$.'
      - eq: 'P(W) = 0{,}012 + 0{,}020'
    final: 'P(W) = 0{,}032'
  - label: '(b) maszyna II, gdy śruba jest wadliwa'
    task: 'P(H_2 \mid W) = \frac{P(H_2) \cdot P(W \mid H_2)}{P(W)}'
    idea: 'Reguła Bayesa: wiemy już, że śruba jest wadliwa, więc patrzymy tylko na gałęzie zakończone wadą (razem $0{,}032$) i pytamy, jaką ich część stanowi gałąź „maszyna II i wada”.'
    steps:
      - eq: 'P(H_2 \mid W) = \frac{0{,}4 \cdot 0{,}05}{0{,}032} = \frac{0{,}020}{0{,}032}'
        op: 'Mnożymy licznik i mianownik przez $1\,000$'
        why: 'Ułamek nie zmienia wartości, gdy licznik i mianownik pomnożymy przez tę samą liczbę – a znikają przecinki.'
      - eq: 'P(H_2 \mid W) = \frac{20}{32}'
        op: 'Skracamy przez $4$'
    final: 'P(H_2 \mid W) = \frac{5}{8} = 0{,}625'
result: 'Prawdopodobieństwo wylosowania śruby wadliwej to $3{,}2\%$. Choć maszyna II wytwarza tylko $40\%$ wszystkich śrub, to z powodu ponad dwukrotnie wyższej wadliwości aż $62{,}5\%$ wadliwych śrub pochodzi właśnie z niej.'
answer: |
  **Schemat punktowania (0–4 pkt):**
  - **1 pkt** – jasne zdefiniowanie hipotez $H_1, H_2$ i zdarzenia $W$ oraz zapisanie wzoru na prawdopodobieństwo całkowite,
  - **1 pkt** – poprawne obliczenie $P(W) = 0{,}032$,
  - **1 pkt** – poprawne zapisanie reguły Bayesa dla $P(H_2 \mid W)$,
  - **1 pkt** – obliczenie wyniku $P(H_2 \mid W) = \frac{5}{8} = 0{,}625$.
```

## Sprawdź się

```quiz
title: 'Test diagnostyczny: trygonometria, geometria, przekroje, kombinatoryka i Bayes'
questions:
  - question: 'Z grupy $8$ uczniów wybieramy $3$-osobową delegację bez podziału na role. Na ile różnych sposobów można utworzyć taką delegację?'
    options:
      - text: '$336$'
        feedback: 'Liczba $8 \cdot 7 \cdot 6 = 336$ uwzględnia kolejność wyboru (wariacje bez powtórzeń). W delegacji bez podziału na role kolejność nie ma znaczenia, więc wynik trzeba podzielić przez $3! = 6$.'
      - text: '$24$'
        feedback: 'Mnożenie $8 \cdot 3$ nie zlicza podzbiorów trzyelementowych – zastosuj symbol Newtona $\binom{8}{3}$.'
      - text: '$56$'
        correct: true
      - text: '$512$'
        feedback: 'Liczba $8^3 = 512$ dopuszcza zarówno kolejność, jak i wielokrotny wybór tej samej osoby.'
    explanation: |
      Kolejność wyboru osób w delegacji bez ról nie ma znaczenia i żadna osoba nie może zostać wybrana dwa razy, więc stosujemy kombinacje (symbol Newtona):

      $$
      \binom{8}{3} = \frac{8 \cdot 7 \cdot 6}{3 \cdot 2 \cdot 1}
      $$

      Skracamy czynnik $6$ w liczniku i mianowniku:

      $$
      \binom{8}{3} = 8 \cdot 7 = 56
      $$
  - question: 'Boki pewnego trójkąta mają długości $9\ \text{cm}$, $12\ \text{cm}$ oraz $15\ \text{cm}$, a jedna ze środkowych tego trójkąta ma długość $7{,}5\ \text{cm}$. Punkt $G$ jest punktem przecięcia środkowych. Które zdanie jest prawdziwe?'
    options:
      - text: 'Trójkąt jest prostokątny, a punkt $G$ leży w odległości $5\ \text{cm}$ od wierzchołka, z którego poprowadzono tę środkową.'
        correct: true
      - text: 'Trójkąt jest prostokątny, a punkt $G$ leży w odległości $3{,}75\ \text{cm}$ od wierzchołka tej środkowej.'
        feedback: 'Punkt przecięcia środkowych $G$ dzieli każdą środkową w stosunku $2 : 1$ (czyli $\frac{2}{3}$ od wierzchołka), a nie na połowy ($1 : 1$).'
      - text: 'Trójkąt jest ostrokątny, a punkt $G$ leży w odległości $5\ \text{cm}$ od wierzchołka tej środkowej.'
        feedback: 'Sprawdź twierdzenie odwrotne do twierdzenia Pitagorasa: suma $9^2 + 12^2 = 225$ jest dokładnie równa $15^2 = 225$, więc trójkąt jest prostokątny.'
      - text: 'Trójkąt jest prostokątny, a punkt $G$ leży w odległości $2{,}5\ \text{cm}$ od wierzchołka tej środkowej.'
        feedback: 'Odcinek długości $2{,}5\ \text{cm}$ ($\frac{1}{3}$ środkowej) łączy punkt $G$ ze środkiem boku przeciwległego, natomiast dłuższa część ($5\ \text{cm}$) łączy punkt $G$ z wierzchołkiem.'
    explanation: |
      Najpierw sprawdzamy rodzaj trójkąta za pomocą twierdzenia odwrotnego do twierdzenia Pitagorasa:

      $$
      9^2 + 12^2 = 81 + 144 = 225
      $$

      $$
      15^2 = 225
      $$

      Ponieważ $9^2 + 12^2 = 15^2$, trójkąt jest prostokątny. Środek ciężkości $G$ dzieli każdą środkową w stosunku $2 : 1$ licząc od wierzchołka, więc odległość punktu $G$ od wierzchołka wynosi:

      $$
      \frac{2}{3} \cdot 7{,}5\ \text{cm} = 5\ \text{cm}
      $$
  - question: 'Dane są dwa okręgi: $o_1\colon (x + 2)^2 + (y - 1)^2 = 9$ oraz $o_2\colon (x - 4)^2 + (y - 9)^2 = 49$. Jakie jest wzajemne położenie okręgów $o_1$ oraz $o_2$?'
    options:
      - text: 'Okręgi są rozłączne zewnętrznie.'
        feedback: 'Oblicz dokładnie długość wektora $\overrightarrow{S_1 S_2} = [6,\; 8]$ łączącego środki: $\sqrt{36 + 64} = 10$, a suma promieni to również $3 + 7 = 10$.'
      - text: 'Okręgi przecinają się w dwóch punktach.'
        feedback: 'Okręgi przecinają się w dwóch punktach tylko wtedy, gdy odległość środków spełnia ostrą nierówność $\lvert r_1 - r_2 \rvert < \lvert S_1 S_2 \rvert < r_1 + r_2$. Tutaj zachodzi równość $10 = 3 + 7$.'
      - text: 'Okręgi są styczne wewnętrznie.'
        feedback: 'Styczność wewnętrzna wymaga równości $\lvert S_1 S_2 \rvert = \lvert r_1 - r_2 \rvert = 4$, podczas gdy odległość środków wynosi $10$.'
      - text: 'Okręgi są styczne zewnętrznie.'
        correct: true
    explanation: |
      Odczytujemy środki i promienie obu okręgów (pamiętając o pierwiastkowaniu prawych stron):

      $$
      S_1(-2,\; 1),\quad r_1 = 3 \qquad \text{oraz} \qquad S_2(4,\; 9),\quad r_2 = 7
      $$

      Wyznaczamy wektor $\overrightarrow{S_1 S_2}$ i jego długość:

      $$
      \overrightarrow{S_1 S_2} = [4 - (-2),\; 9 - 1] = [6,\; 8]
      $$

      $$
      \lvert S_1 S_2 \rvert = \sqrt{6^2 + 8^2} = 10
      $$

      Ponieważ odległość między środkami wynosi $\lvert S_1 S_2 \rvert = 10$ i suma promieni również wynosi $r_1 + r_2 = 10$, okręgi $o_1$ oraz $o_2$ są styczne zewnętrznie.
  - question: 'Dla dwóch zdarzeń $A$ i $B$ wiadomo, że $P(A) = 0{,}5$, $P(B) = 0{,}4$ oraz $P(A \cap B) = 0{,}2$. Ile wynosi $P(A \mid B)$ i czy zdarzenia $A$ oraz $B$ są niezależne?'
    options:
      - text: '$P(A \mid B) = 0{,}4$, zdarzenia $A$ i $B$ są zależne.'
        feedback: 'W mianowniku wzoru na $P(A \mid B)$ stoi prawdopodobieństwo warunku $P(B) = 0{,}4$, a nie $P(A) = 0{,}5$: $\frac{0{,}2}{0{,}4} = 0{,}5$.'
      - text: '$P(A \mid B) = 0{,}5$, zdarzenia $A$ i $B$ są niezależne.'
        correct: true
      - text: '$P(A \mid B) = 0{,}5$, zdarzenia $A$ i $B$ są zależne, ponieważ $P(A \cap B) \neq 0$.'
        feedback: 'Warunek $P(A \cap B) = 0$ opisuje wykluczanie się zdarzeń, a nie niezależność! Niezależność sprawdza się równością $P(A \cap B) = P(A) \cdot P(B)$.'
      - text: '$P(A \mid B) = 0{,}8$, zdarzenia $A$ i $B$ są niezależne.'
        feedback: 'Iloraz $\frac{0{,}2}{0{,}4}$ wynosi $\frac{1}{2} = 0{,}5$, a nie $0{,}8$.'
    explanation: |
      Obliczamy prawdopodobieństwo warunkowe $P(A \mid B)$ z definicji:

      $$
      P(A \mid B) = \frac{P(A \cap B)}{P(B)}
      $$

      $$
      P(A \mid B) = \frac{0{,}2}{0{,}4} = 0{,}5
      $$

      Sprawdzamy warunek niezależności zdarzeń $A$ i $B$:

      $$
      P(A) \cdot P(B) = 0{,}5 \cdot 0{,}4 = 0{,}2
      $$

      Ponieważ otrzymany iloczyn jest dokładnie równy $P(A \cap B) = 0{,}2$ (oraz równoważnie $P(A \mid B) = P(A)$), zdarzenia $A$ i $B$ są niezależne.
```

## Podsumowanie

- **W równaniach trygonometrycznych najpierw ujednolić argument i funkcję:** wzory redukcyjne, sumy oraz kąta podwojonego sprowadzają równanie do jednej niewiadomej. Zawsze wyłączaj czynnik przed nawias zamiast dzielić przez funkcję, aby nie stracić rozwiązań.
- **Dobór twierdzenia w planimetrii zależy od obiektu na rysunku:** proste równoległe wskazują Talesa, dwusieczna daje proporcję boków, a środkowe dzielą się w stosunku $2 : 1$. Dowolny trójkąt rozwiązują sinusy i cosinusy, a czworokąty na okręgu – sumy kątów lub boków.
- **W geometrii analitycznej odległość $d(S, l)$ i wektory skracają rachunki:** porównanie $d(S, l)$ z promieniem $r$ natychmiast klasyfikuje położenie prostej względem okręgu, a wektor $\overrightarrow{S_1 S_2}$ pozwala jednocześnie wyznaczyć odległość środków dwóch okręgów i sprawdzić równoległość kierunków.
- **Przekroje brył zawsze sprowadzamy na płaszczyznę:** najpierw uzasadniamy kształt figury z równoległości śladów i odcinków łączących środki boków, a potem wyjmujemy trójkąt prostokątny z przekroju osiowego.
- **W kombinatoryce i probabilistyce decyduje struktura doświadczenia:** najpierw sprawdź rolę kolejności i powtórzeń, odróżniaj niezależność ($P(A \cap B) = P(A)P(B)$) od wykluczania się, a przy odwracaniu prawdopodobieństwa warunkowego przechodź konsekwentnie od prawdopodobieństwa całkowitego do reguły Bayesa.
