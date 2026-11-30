---
title: 'Powtórka przed maturą rozszerzoną cz. 2: trygonometria, geometria, przekroje, kombinatoryka i Bayes'
requirements: ["I.4", "III.5", "III.6", "III.7", "IV.1", "IV.2", "IV.3", "IV.4", "IV.6", "IV.7", "IV.8", "IV.9", "V.1", "V.2"]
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

W drugiej połowie materiału matury rozszerzonej rzadko przegrywa się przez trudną algebrę. Znacznie częściej decyduje **pierwsza decyzja o sposobie zapisu problemu**: czy kąt rozbić wzorem na sumę kątów, czy trójkąt policzyć twierdzeniem cosinusów zamiast szukać nieistniejącego kąta prostego, czy położenie prostej względem okręgu sprawdzić wzorem na odległość $d(S, l)$ zamiast od razu wstawiać ułamki do równania kwadratowego, oraz czy w zadaniu z prawdopodobieństwa szukamy szansy skutku przy znanej przyczynie $P(A \mid H)$, czy odwrotnie – szansy przyczyny przy zaobserwowanym skutku $P(H \mid A)$.

Poniższa tabela porządkuje wszystkie cztery bloki tej części powtórki i pokazuje, po jakim sygnale natychmiast rozpoznać właściwe narzędzie.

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
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-iv-1
    linkLabel: 'Wróć do trójkątów podobnych'
  - label: 'Trygonometria i jedynka'
    text: 'Jedynka trygonometryczna $\sin^2 \alpha + \cos^2 \alpha = 1$, związek $\operatorname{tg} \alpha = \frac{\sin \alpha}{\cos \alpha}$ (dla $\cos \alpha \neq 0$) oraz wzór na pole trójkąta $P = \frac{1}{2} ab \sin \gamma$ działają zarówno dla kątów ostrych, jak i rozwartych.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/trygonometria-w-obliczeniach-geometrycznych
    linkLabel: 'Wróć do trygonometrii w geometrii'
  - label: 'Proste równoległe i prostopadłe'
    text: 'Dla prostych $y = a_1 x + b_1$ oraz $y = a_2 x + b_2$ równoległość oznacza $a_1 = a_2$, a prostopadłość oznacza $a_1 a_2 = -1$ (z pominięciem prostych pionowych $x = c$).'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/proste-rownolegle-i-prostopadle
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
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/pola-i-objetosci-graniastoslupow-i-ostroslupow
    linkLabel: 'Wróć do graniastosłupów i ostrosłupów'
  - label: 'Reguła mnożenia i dodawania'
    text: 'Gdy wybór składa się z kolejnych niezależnych etapów, liczby możliwości mnożymy; gdy dzielimy sytuację na rozłączne przypadki, liczby możliwości dodajemy.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/regula-mnozenia-i-regula-dodawania
    linkLabel: 'Wróć do reguły mnożenia i dodawania'
  - label: 'Prawdopodobieństwo i drzewka'
    text: 'Na drzewku probabilistycznym prawdopodobieństwa wzdłuż jednej gałęzi mnożymy, a prawdopodobieństwa różnych gałęzi sprzyjających zdarzeniu dodajemy.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/prawdopodobienstwo-klasyczne
    linkLabel: 'Wróć do prawdopodobieństwa i drzewek'
  - label: 'Jak to się łączy z przekrojami i regułą Bayesa?'
    text: 'W przekrojach brył stosujemy ten sam pomysł trójkąta pomocniczego do figury wyciętej płaszczyzną, a na drzewku probabilistycznym odwracamy kierunek pytania – ze znanych prawdopodobieństw gałęzi wyliczamy za pomocą reguły Bayesa szansę konkretnej hipotezy początkowej.'
```

## Blok 1: Trygonometria dowolnego kąta, wzory sumy i równania trygonometryczne

Na poziomie rozszerzonym funkcje sinus, cosinus i tangens przestają być ograniczone do trójkąta prostokątnego – są określone dla dowolnego kąta w stopniach lub radianach (gdzie $\pi\ \text{rad} = 180^\circ$), okresowe (okres podstawowy $2\pi$ dla sinusa i cosinusa oraz $\pi$ dla tangensa) i powiązane **wzorami redukcyjnymi** oraz **wzorami na funkcje sumy i różnicy kątów**.

Dlaczego potrzebujemy specjalnych wzorów na $\sin(\alpha + \beta)$ i $\cos(\alpha + \beta)$ zamiast po prostu dodać wartości funkcji? Sprawdź na konkretnych kątach: $\sin(30^\circ + 60^\circ) = \sin 90^\circ = 1$, natomiast suma $\sin 30^\circ + \sin 60^\circ = \frac{1}{2} + \frac{\sqrt{3}}{2} \approx 1{,}37$, co przekracza $1$ i w ogóle nie może być sinusem żadnego kąta rzeczywistego! Wzory sumy ($\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$, $\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$, a w dziedzinie funkcji tangens $\operatorname{tg}(\alpha + \beta) = \frac{\operatorname{tg}\alpha + \operatorname{tg}\beta}{1 - \operatorname{tg}\alpha\operatorname{tg}\beta}$) rozwiązują ten problem i przy $\alpha = \beta$ natychmiast dają wzory kąta podwojonego.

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
title: 'Przykład 1: Cosinus sumy kątów w radianach i równanie z kątem podwojonym'
intro: 'Oblicz dokładną wartość $\cos\frac{5\pi}{12}$ (rozbijając kąt na sumę kątów tablicowych), a następnie rozwiąż w przedziale $x \in [0,\; 2\pi]$ równanie $\cos(2x) - \sin x = 0$.'
steps:
  - label: 'Krok 1 – Rozbicie kąta 5 pi / 12 na sumę kątów tablicowych'
    text: 'Kąt $\frac{5\pi}{12}\ \text{rad}$ odpowiada kątowi $75^\circ = 45^\circ + 30^\circ$. Zapisujemy go w radianach jako sumę $\frac{3\pi}{12} + \frac{2\pi}{12} = \frac{\pi}{4} + \frac{\pi}{6}$.'
    eq: '\cos\frac{5\pi}{12} = \cos\left(\frac{\pi}{4} + \frac{\pi}{6}\right)'
    op: 'Stosujemy wzór $\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$'
    why: 'Zwróć uwagę na zmianę znaku w cosinusie sumy: dla sumy kątów $\alpha + \beta$ między iloczynami stoi znak minus.'
  - label: 'Krok 2 – Podstawienie tablicowych wartości dla pi/4 oraz pi/6'
    eq: '\cos\frac{5\pi}{12} = \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} - \frac{\sqrt{2}}{2} \cdot \frac{1}{2}'
    op: 'Mnożymy liczniki oraz mianowniki i zapisujemy wynik na wspólnej kresce ułamkowej $4$'
    why: 'Mamy $\sqrt{2} \cdot \sqrt{3} = \sqrt{6}$ i oba ułamki mają mianownik $4$, więc dostajemy zwartą postać dokładną.'
  - label: 'Krok 3 – Dokładna wartość cos(5 pi / 12)'
    eq: '\cos\frac{5\pi}{12} = \frac{\sqrt{6} - \sqrt{2}}{4}'
    op: 'Przechodzimy do równania $\cos(2x) - \sin x = 0$ i zamieniamy $\cos(2x)$ na $1 - 2\sin^2 x$'
    why: 'Spośród trzech postaci wzoru na $\cos(2x)$ wybieramy dokładnie $1 - 2\sin^2 x$, ponieważ drugi wyraz równania zawiera wyłącznie funkcję $\sin x$.'
  - label: 'Krok 4 – Sprowadzenie równania do jednej funkcji trygonometrycznej'
    eq: '1 - 2\sin^2 x - \sin x = 0'
    op: 'Mnożymy obie strony przez $-1$ i podstawiamy zmienną pomocniczą $t = \sin x$ z warunkiem $t \in [-1,\; 1]$'
    why: 'Zbiorem wartości funkcji sinus jest przedział $[-1,\; 1]$, więc każdy pierwiastek spoza tego przedziału trzeba odrzucić.'
  - label: 'Krok 5 – Pomocnicze równanie kwadratowe względem t'
    eq: '2t^2 + t - 1 = 0'
    op: 'Obliczamy wyróżnik $\Delta = 1^2 - 4 \cdot 2 \cdot (-1) = 9$ i wyznaczamy $t_1, t_2$'
    why: 'Pierwiastek z wyróżnika wynosi $\sqrt{9} = 3$, skąd $t_1 = \frac{-1 - 3}{4} = -1$ oraz $t_2 = \frac{-1 + 3}{4} = \frac{1}{2}$.'
  - label: 'Krok 6 – Powrót do zmiennej x i wybór rozwiązań z przedziału [0, 2 pi]'
    eq: '\sin x = -1 \qquad \text{lub} \qquad \sin x = \frac{1}{2}'
    note: 'Oba pierwiastki $t_1 = -1$ i $t_2 = \frac{1}{2}$ leżą w przedziale $[-1,\; 1]$. W przedziale $[0,\; 2\pi]$ równanie $\sin x = -1$ daje $x = \frac{3\pi}{2}$, a równanie $\sin x = \frac{1}{2}$ daje dwa kąty (I i II ćwiartka): $x = \frac{\pi}{6}$ oraz $x = \pi - \frac{\pi}{6} = \frac{5\pi}{6}$.'
result: 'Dokładna wartość wynosi $\cos\frac{5\pi}{12} = \frac{\sqrt{6} - \sqrt{2}}{4}$, a zbiorem rozwiązań równania w przedziale $[0,\; 2\pi]$ jest $x \in \left\{\frac{\pi}{6},\; \frac{5\pi}{6},\; \frac{3\pi}{2}\right\}$.'
```

## Blok 2: Planimetria syntetyczna, geometria analityczna i wektory

W planimetrii syntetycznej cztery twierdzenia tworzą fundament niemal każdego dowodu i obliczenia:
- **Twierdzenie Talesa i twierdzenie do niego odwrotne:** proste równoległe przecinające ramiona kąta wycinają na nich odcinki proporcjonalne – i odwrotnie, równość stosunków odpowiednich odcinków (na przykład $\frac{2}{3} = \frac{4}{6}$) dowodzi równoległości prostych.
- **Twierdzenie o środkowych i o dwusiecznej:** środkowe każdego trójkąta przecinają się w jednym punkcie (środku ciężkości $G$), który dzieli każdą środkową w stosunku $2 : 1$ licząc od wierzchołka; z kolei dwusieczna kąta wewnętrznego dzieli bok przeciwległy proporcjonalnie do dwóch pozostałych boków (na przykład w trójkącie o bokach $6$ i $9$ dwusieczna kąta między nimi dzieli bok przeciwległy długości $10$ na odcinki o długościach $4$ i $6$).
- **Twierdzenie sinusów, cosinusów oraz odwrotne do Pitagorasa:** w dowolnym trójkącie o bokach $a, b, c$ zachodzą $\frac{a}{\sin\alpha} = 2R$ oraz $c^2 = a^2 + b^2 - 2ab\cos\gamma$, a równość $a^2 + b^2 = c^2$ rozstrzyga, że kąt naprzeciwko boku $c$ jest prosty.
- **Czworokąty związane z okręgiem:** w czworokącie **wpisanym** w okrąg sumy przeciwległych kątów wynoszą $180^\circ$ ($\alpha + \gamma = \beta + \delta = 180^\circ$), a w czworokącie **opisanym** na okręgu równe są sumy przeciwległych boków ($a + c = b + d$).

```derivation
title: 'Przykład 2: Planimetria – twierdzenie cosinusów, dwusieczna i promień okręgu opisanego'
intro: 'W trójkącie $ABC$ dane są długości boków $\lvert AC \rvert = 6$, $\lvert BC \rvert = 10$ oraz kąt rozwarty $\sphericalangle ACB = 120^\circ$. Wyznacz długość boku $AB$, długości odcinków $AD$ i $DB$, na jakie dwusieczna kąta $\sphericalangle ACB$ dzieli bok $AB$, oraz promień $R$ okręgu opisanego na trójkącie $ABC$.'
steps:
  - label: 'Krok 1 – Obliczenie boku AB z twierdzenia cosinusów'
    text: 'Znamy dwa boki oraz kąt między nimi, więc stosujemy twierdzenie cosinusów dla boku $AB$ leżącego naprzeciwko kąta $120^\circ$.'
    eq: '\lvert AB \rvert^2 = 6^2 + 10^2 - 2 \cdot 6 \cdot 10 \cdot \cos 120^\circ'
    op: 'Podstawiamy $\cos 120^\circ = -\frac{1}{2}$ (pamiętając o znaku minus w II ćwiartce!)'
    why: 'Iloczyn $-120 \cdot \left(-\frac{1}{2}\right)$ daje $+60$, co odpowiada faktowi, że bok naprzeciwko kąta rozwartego jest dłuższy niż przeciwprostokątna dla kąta prostego.'
  - label: 'Krok 2 – Wyznaczenie długości boku AB'
    eq: '\lvert AB \rvert^2 = 36 + 100 + 60 = 196'
    op: 'Wyciągamy dodatni pierwiastek $\sqrt{196} = 14$ i stosujemy twierdzenie o dwusiecznej kąta wewnętrznego'
    why: 'Dwusieczna kąta $\sphericalangle ACB$ dzieli bok przeciwległy $AB$ na odcinki $AD$ i $DB$ proporcjonalne do przyległych boków $AC$ i $BC$: $\frac{\lvert AD \rvert}{\lvert DB \rvert} = \frac{\lvert AC \rvert}{\lvert BC \rvert}$.'
  - label: 'Krok 3 – Proporcja z twierdzenia o dwusiecznej kąta wewnętrznego'
    eq: '\frac{\lvert AD \rvert}{\lvert DB \rvert} = \frac{6}{10} = \frac{3}{5}'
    op: 'Oznaczamy $\lvert AD \rvert = 3k$ i $\lvert DB \rvert = 5k$ oraz korzystamy z sumy $3k + 5k = 14$'
    why: 'Łącznie odcinek $AB$ dzieli się na $3 + 5 = 8$ równych części, więc jedna część wynosi $k = \frac{14}{8} = \frac{7}{4}$.'
  - label: 'Krok 4 – Długości odcinków AD i DB'
    eq: '\lvert AD \rvert = \frac{21}{4} = 5{,}25 \qquad \text{oraz} \qquad \lvert DB \rvert = \frac{35}{4} = 8{,}75'
    op: 'Wyznaczamy promień $R$ okręgu opisanego na trójkącie $ABC$ z twierdzenia sinusów'
    why: 'Znamy bok $\lvert AB \rvert = 14$ i kąt naprzeciwległy $120^\circ$ ($\sin 120^\circ = \frac{\sqrt{3}}{2}$), a ich iloraz daje dokładnie średnicę $2R$.'
  - label: 'Krok 5 – Obliczenie promienia R okręgu opisanego'
    eq: '2R = \frac{14}{\frac{\sqrt{3}}{2}}'
    op: 'Dzielimy obie strony przez $2$, zamieniamy dzielenie przez $\frac{\sqrt{3}}{2}$ na mnożenie przez $\frac{2}{\sqrt{3}}$ i usuwamy niewymierność z mianownika'
    why: 'Otrzymujemy $R = \frac{14}{\sqrt{3}}$, a po pomnożeniu licznika i mianownika przez $\sqrt{3}$ zapisujemy uporządkowany wynik.'
  - label: 'Krok 6 – Uporządkowana wartość promienia R'
    eq: 'R = \frac{14\sqrt{3}}{3}'
result: 'Bok ma długość $\lvert AB \rvert = 14$, dwusieczna dzieli go na odcinki $\lvert AD \rvert = 5{,}25$ i $\lvert DB \rvert = 8{,}75$, a promień okręgu opisanego wynosi $R = \frac{14\sqrt{3}}{3}$.'
```

W geometrii analitycznej **równanie ogólne prostej** $Ax + By + C = 0$ opisuje każdą prostą na płaszczyźnie (również pionową) i daje natychmiastowy wzór na odległość punktu $S(x_0, y_0)$ od prostej $l$: $d(S, l) = \frac{\lvert Ax_0 + By_0 + C \rvert}{\sqrt{A^2 + B^2}}$. Zestawienie tej odległości z promieniem $r$ okręgu $(x - a)^2 + (y - b)^2 = r^2$ rozstrzyga położenie prostej i okręgu w jednym kroku, a wektory ($\overrightarrow{AB} = [x_B - x_A,\; y_B - y_A]$, długość $\lvert \vec{u} \rvert = \sqrt{u_x^2 + u_y^2}$) pozwalają elegancko sprawdzać długości cięciw, równoległość ($\vec{v} = k\vec{u}$) i przesunięcia figur.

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
title: 'Przykład 3: Położenie prostej i okręgu, punkty wspólne oraz wektor cięciwy'
intro: 'Dany jest okrąg $o\colon (x - 1)^2 + (y + 2)^2 = 25$ oraz prosta $l\colon x + y - 4 = 0$. Ustal wzajemne położenie prostej $l$ i okręgu $o$, wyznacz współrzędne ich punktów wspólnych $A$ i $B$, a następnie oblicz współrzędne i długość wektora $\overrightarrow{AB}$.'
steps:
  - label: 'Krok 1 – Odczytanie środka S i promienia r okręgu o'
    text: 'Z postaci kanonicznej $(x - 1)^2 + (y - (-2))^2 = 5^2$ odczytujemy środek i promień okręgu (pamiętając, że $r = \sqrt{25}$, a nie $25$).'
    eq: 'S(1,\; -2), \qquad r = 5'
    op: 'Obliczamy odległość środka $S(1,\; -2)$ od prostej ogólnej $l\colon 1\cdot x + 1\cdot y - 4 = 0$'
    why: 'Porównanie odległości $d(S, l)$ z promieniem $r = 5$ rozstrzyga bez rozwiązywania układu, czy punkty wspólne w ogóle istnieją.'
  - label: 'Krok 2 – Odległość środka okręgu od prostej l'
    eq: 'd(S, l) = \frac{\lvert 1 \cdot 1 + 1 \cdot (-2) - 4 \rvert}{\sqrt{1^2 + 1^2}} = \frac{5}{\sqrt{2}}'
    note: 'Ponieważ $\frac{5}{\sqrt{2}} = \frac{5\sqrt{2}}{2} \approx 3{,}54 < 5 = r$, prosta $l$ jest **sieczną** okręgu $o$ i przecina go w dokładnie dwóch punktach $A$ oraz $B$.'
    op: 'Wyznaczamy z równania prostej $y = 4 - x$ i podstawiamy do równania okręgu'
    why: 'Eliminujemy zmienną $y$, aby uzyskać równanie kwadratowe z jedną niewiadomą $x$ na odcięte punktów przecięcia.'
  - label: 'Krok 3 – Podstawienie równania prostej do równania okręgu'
    eq: '(x - 1)^2 + (4 - x + 2)^2 = 25'
    op: 'Upraszczamy $(6 - x)^2$, podnosimy oba dwumiany do kwadratu i przenosimy $25$ na lewą stronę'
    why: 'Otrzymujemy $(x^2 - 2x + 1) + (36 - 12x + x^2) - 25 = 0$, co redukuje się do równania $2x^2 - 14x + 12 = 0$.'
  - label: 'Krok 4 – Uproszczone równanie kwadratowe po podzieleniu przez 2'
    eq: 'x^2 - 7x + 6 = 0'
    op: 'Rozkładamy trójmian na czynniki $(x - 1)(x - 6) = 0$ i wyznaczamy dla obu $x$ odpowiednie $y = 4 - x$'
    why: 'Dla $x_1 = 1$ mamy $y_1 = 4 - 1 = 3$, a dla $x_2 = 6$ mamy $y_2 = 4 - 6 = -2$.'
  - label: 'Krok 5 – Punkty wspólne A i B oraz wektor cięciwy AB'
    eq: 'A(1,\; 3),\quad B(6,\; -2), \qquad \overrightarrow{AB} = [6 - 1,\; -2 - 3] = [5,\; -5]'
    op: 'Obliczamy długość wektora $\overrightarrow{AB} = [5,\; -5]$ ze wzoru $\lvert [u_x, u_y] \rvert = \sqrt{u_x^2 + u_y^2}$'
    why: 'Współrzędne wektora od razu dają długość cięciwy wyciętej z okręgu przez prostą $l$.'
  - label: 'Krok 6 – Długość wektora AB'
    eq: '\lvert \overrightarrow{AB} \rvert = \sqrt{5^2 + (-5)^2} = 5\sqrt{2}'
result: 'Prosta $l$ jest sieczną okręgu $o$, przecina go w punktach $A(1,\; 3)$ i $B(6,\; -2)$, a wektor $\overrightarrow{AB} = [5,\; -5]$ ma długość $5\sqrt{2}$.'
```

## Blok 3: Przekroje graniastosłupów prostych i ostrosłupów prawidłowych

Kiedy płaszczyzna przecina bryłę w przestrzeni, nie musisz zgadywać kształtu przekroju „na oko”. Kieruj się jedną prostą zasadą geometryczną: **jeśli płaszczyzna przekroju przecina dwie ściany równoległe, to ślady cięcia na tych ścianach są odcinkami równoległymi**. Następnie wyjmij z bryły płaski **trójkąt prostokątny pomocniczy** (najczęściej zbudowany z wysokości bryły, odpowiedniego odcinka podstawy oraz wysokości przekroju) i przenieś obliczenia na płaszczyznę 2D.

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
title: 'Przykład 4: Przekrój graniastosłupa prawidłowego czworokątnego z trygonometrią'
intro: 'Dany jest graniastosłup prawidłowy czworokątny $ABCDA''B''C''D''$ o krawędzi podstawy $a = 6\ \text{cm}$. Płaszczyzna przechodząca przez przekątną $AC$ dolnej podstawy i wierzchołek $B''$ górnej podstawy jest nachylona do płaszczyzny podstawy pod kątem $\alpha = 60^\circ$. Rozpoznaj figurę przekroju i oblicz jej pole.'
steps:
  - label: 'Krok 1 – Rozpoznanie figury przekroju i kąta nachylenia do podstawy'
    text: 'Odcinki $AC$, $AB''$ i $CB''$ leżą w całości na powierzchni graniastosłupa ($AC$ w podstawie dolnej, a $AB''$ i $CB''$ na przystających ścianach bocznych $ABB''A''$ i $CBB''C''$), więc przekrojem jest trójkąt równoramienny $\triangle AB''C$ ($\lvert AB'' \rvert = \lvert CB'' \rvert$). Niech $O$ będzie środkiem kwadratu $ABCD$ (środkiem przekątnej $AC$). Ponieważ $OB \perp AC$ oraz $BB'' \perp (ABCD)$, z twierdzenia o trzech prostych prostopadłych mamy $B''O \perp AC$, więc szukany kąt nachylenia to $\sphericalangle B''OB = 60^\circ$.'
    eq: '\lvert AC \rvert = a\sqrt{2} = 6\sqrt{2}\ \text{cm}'
    op: 'Obliczamy długość odcinka $OB$ jako połowę przekątnej podstawy $BD$'
    why: 'Odcinek $OB$ jest przyprostokątną leżącą przy kącie $60^\circ$ w trójkącie prostokątnym $\triangle B''OB$ (kąt prosty przy wierzchołku $B$).'
  - label: 'Krok 2 – Połowa przekątnej podstawy OB'
    eq: '\lvert OB \rvert = \frac{6\sqrt{2}}{2} = 3\sqrt{2}\ \text{cm}'
    op: 'Wyznaczamy wysokość przekroju $\lvert B''O \rvert$ z definicji cosinusa w trójkącie prostokątnym $\triangle B''OB$'
    why: 'W trójkącie $\triangle B''OB$ wysokość przekroju $B''O$ jest przeciwprostokątną, a odcinek $OB$ leży przy kącie $60^\circ$, więc $\cos 60^\circ = \frac{\lvert OB \rvert}{\lvert B''O \rvert}$.'
  - label: 'Krok 3 – Równanie trygonometryczne na wysokość przekroju B''O'
    eq: '\frac{1}{2} = \frac{3\sqrt{2}}{\lvert B''O \rvert}'
    op: 'Mnożymy obie strony przez $2\lvert B''O \rvert$, aby wyznaczyć $\lvert B''O \rvert$'
    why: 'Z proporcji natychmiast otrzymujemy długość wysokości trójkąta przekroju opuszczonej na podstawę $AC$.'
  - label: 'Krok 4 – Wysokość przekroju B''O'
    eq: '\lvert B''O \rvert = 6\sqrt{2}\ \text{cm}'
    op: 'Podstawiamy długość podstawy $\lvert AC \rvert = 6\sqrt{2}\ \text{cm}$ i wysokości $\lvert B''O \rvert = 6\sqrt{2}\ \text{cm}$ do wzoru na pole trójkąta'
    why: 'Ponieważ $B''O \perp AC$, pole przekroju jest równe połowie iloczynu $\lvert AC \rvert \cdot \lvert B''O \rvert$.'
  - label: 'Krok 5 – Pole przekroju trójkątnego'
    eq: 'P = \frac{1}{2} \cdot 6\sqrt{2} \cdot 6\sqrt{2} = 36\ \text{cm}^2'
result: 'Przekrojem graniastosłupa jest trójkąt równoramienny $\triangle AB''C$, a jego pole wynosi dokładnie $36\ \text{cm}^2$.'
```

## Blok 4: Kombinatoryka, prawdopodobieństwo warunkowe, niezależność i reguła Bayesa

W zadaniach kombinatorycznych zamiast zgadywać nazwę wzoru, zadaj sobie zawsze dwa proste pytania: **czy kolejność wybranych elementów ma znaczenie?** oraz **czy elementy mogą się powtarzać?** Zobacz różnicę na jednym zbiorze $10$ osób: wybór trzyosobowego zarządu z rozróżnieniem ról (prezes, wiceprezes, skarbnik) wymaga uwzględnienia kolejności bez powtórzeń i daje $10 \cdot 9 \cdot 8 = 720$ możliwości, natomiast wybór trzyosobowej delegacji bez podziału na funkcje ignoruje kolejność i wymaga podzielenia przez $3! = 6$, co daje symbol Newtona $\binom{10}{3} = 120$.

W rachunku prawdopodobieństwa rozszerzonym dodatkowa informacja o zajściu zdarzenia $B$ ($P(B) > 0$) zawęża przestrzeń wyników z całej przestrzeni $\Omega$ wyłącznie do zbioru $B$, skąd pochodzi wzór na **prawdopodobieństwo warunkowe** $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$. Gdy prawdopodobieństwo zajścia zdarzenia $A$ nie zmienia się pod wpływem wiedzy o zajściu $B$, mówimy o **niezależności zdarzeń**: $P(A \cap B) = P(A) \cdot P(B)$. Z kolei gdy doświadczenie przebiega dwuetapowo (najpierw realizuje się jedna z rozłącznych hipotez $H_1, H_2, \dots, H_k$ o dodatnich prawdopodobieństwach $P(H_i) > 0$ i sumujących się do $\Omega$, a potem zdarzenie $A$), **twierdzenie o prawdopodobieństwie całkowitym** sumuje wkład wszystkich gałęzi:

$$
P(A) = P(H_1)P(A \mid H_1) + P(H_2)P(A \mid H_2) + \dots + P(H_k)P(A \mid H_k)
$$

a **reguła Bayesa** (dla $P(A) > 0$) pozwala zapytać „wstecz” – skoro zaszedł już skutek $A$, to jaka część jego całkowitej szansy pochodziła z konkretnej gałęzi $H_i$:

$$
P(H_i \mid A) = \frac{P(H_i) \cdot P(A \mid H_i)}{P(A)}
$$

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
steps:
  - label: 'Krok 1 – Warunek czworokąta opisanego na okręgu'
    text: 'Ponieważ trapez $ABCD$ jest opisany na okręgu, suma długości jego ramion jest równa sumie długości jego podstaw.'
    eq: '\lvert AD \rvert + \lvert BC \rvert = 12 + 4 = 16\ \text{cm}'
    op: 'Oznaczamy wysokość trapezu $\lvert AD \rvert = h > 0$ i wyrażamy ramię ukośne $\lvert BC \rvert = 16 - h$'
    why: 'Zredukowanie dwóch niewiadomych ramion do jednej zmiennej $h$ pozwala ułożyć jedno równanie z trójkąta prostokątnego.'
  - label: 'Krok 2 – Twierdzenie Pitagorasa w trójkącie CKB'
    text: 'Prowadzimy wysokość $CK \perp AB$. Ponieważ $AD \perp AB$ oraz $AB \parallel CD$, czworokąt $ADCK$ jest prostokątem, więc $\lvert AK \rvert = \lvert CD \rvert = 4\ \text{cm}$ oraz $\lvert CK \rvert = h$. Stąd $\lvert KB \rvert = 12 - 4 = 8\ \text{cm}$, a w trójkącie prostokątnym $\triangle CKB$ zachodzi:'
    eq: 'h^2 + 8^2 = (16 - h)^2'
    op: 'Rozwijamy prawą stronę ze wzoru skróconego mnożenia $(a - b)^2$ i redukujemy $h^2$ po obu stronach'
    why: 'Składniki $h^2$ znoszą się wzajemnie, więc równanie redukuje się do prostego równania liniowego $64 = 256 - 32h$.'
  - label: 'Krok 3 – Wyznaczenie długości obu ramion trapezu'
    eq: '32h = 192'
    note: 'Dzieląc obie strony przez $32$, dostajemy $\lvert AD \rvert = h = 6\ \text{cm}$, a stąd $\lvert BC \rvert = 16 - 6 = 10\ \text{cm}$.'
    op: 'Stosujemy twierdzenie Talesa dla prostych równoległych $AB \parallel EF \parallel CD$ przecinających ramiona $AD$ i $BC$'
    why: 'Proste równoległe wycinają na obu ramionach odcinki proporcjonalne, więc stosunek $\lvert BF \rvert : \lvert FC \rvert$ jest równy stosunkowi $\lvert AE \rvert : \lvert ED \rvert$.'
  - label: 'Krok 4 – Proporcja z twierdzenia Talesa na ramieniu BC'
    eq: '\frac{\lvert BF \rvert}{\lvert FC \rvert} = \frac{2}{3}'
    op: 'Zapisujemy $\lvert BF \rvert = 2t$ oraz $\lvert FC \rvert = 3t$ i wstawiamy do sumy $\lvert BF \rvert + \lvert FC \rvert = 10\ \text{cm}$'
    why: 'Ramię $BC$ o długości $10\ \text{cm}$ dzieli się na $2 + 3 = 5$ równych części po $t = 2\ \text{cm}$ każda.'
  - label: 'Krok 5 – Długość szukanego odcinka BF'
    eq: '\lvert BF \rvert = 2 \cdot 2 = 4\ \text{cm}'
result: 'Ramiona trapezu mają długości $\lvert AD \rvert = 6\ \text{cm}$ i $\lvert BC \rvert = 10\ \text{cm}$, a długość odcinka $BF$ wynosi $4\ \text{cm}$.'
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
steps:
  - label: 'Krok 1 – Uzasadnienie kształtu przekroju i długości podstaw trapezu'
    text: 'W trójkącie $\triangle CDS$ punkty $M$ i $N$ są środkami boków $CS$ i $DS$, więc $MN$ jest odcinkiem łączącym środki boków: $MN \parallel CD$ oraz $\lvert MN \rvert = \frac{1}{2}\lvert CD \rvert$. Ponieważ w kwadracie $ABCD$ zachodzi $AB \parallel CD$, otrzymujemy $MN \parallel AB$ (zatem punkty $A, B, M, N$ leżą w jednej płaszczyźnie). Ponieważ w ostrosłupie prawidłowym ściany boczne $\triangle BCS$ i $\triangle ADS$ są przystające, a punkty $M$ i $N$ są środkami krawędzi $CS$ i $DS$, odpowiednie środkowe tych ścian mają równe długości: $\lvert BM \rvert = \lvert AN \rvert$. Przekrój $ABMN$ jest zatem trapezem równoramiennym.'
    eq: '\lvert AB \rvert = 4\ \text{cm}, \qquad \lvert MN \rvert = \frac{4}{2} = 2\ \text{cm}'
    op: 'Rozważamy przekrój osiowy $\triangle PQS$ (gdzie $P$ to środek $AB$, $Q$ to środek $CD$, a $O$ to środek podstawy) oraz środek $R$ odcinka $MN$'
    why: 'W trapezie równoramiennym $ABMN$ odcinek $PR$ łączący środki równoległych podstaw $AB$ i $MN$ jest osią symetrii tego trapezu, więc $PR \perp AB$ i $PR \perp MN$ – jest zatem wysokością $h_t$ trapezu $ABMN$, leżącą w płaszczyźnie przekroju osiowego $\triangle PQS$.'
  - label: 'Krok 2 – Rzut punktu R na odcinek PQ w przekroju osiowym'
    text: 'Punkt $R$ jest środkiem wysokości ściany bocznej $QS$. Opuśćmy z punktu $R$ odcinek $RK \perp PQ$ ($RK \parallel SO$). Ponieważ $R$ jest środkiem boku $QS$ w trójkącie prostokątnym $\triangle SOQ$, punkt $K$ jest środkiem odcinka $OQ$, a długość $RK$ wynosi połowę wysokości ostrosłupa $H$.'
    eq: '\lvert RK \rvert = \frac{H}{2} = 4\ \text{cm}, \qquad \lvert OK \rvert = \frac{\lvert OQ \rvert}{2} = 1\ \text{cm}'
    op: 'Obliczamy całą przyprostokątną $\lvert PK \rvert = \lvert PO \rvert + \lvert OK \rvert$ w trójkącie prostokątnym $\triangle PKR$'
    why: 'Odcinek $\lvert PO \rvert$ to połowa boku kwadratu ($2\ \text{cm}$), a punkt $K$ leży po drugiej stronie środka $O$ w odległości $1\ \text{cm}$, więc $\lvert PK \rvert = 2 + 1 = 3\ \text{cm}$.'
  - label: 'Krok 3 – Obliczenie wysokości trapezu PR z twierdzenia Pitagorasa'
    eq: 'h_t = \lvert PR \rvert = \sqrt{3^2 + 4^2}'
    note: 'Pod pierwiastkiem otrzymujemy $9 + 16 = 25$, więc wysokość trapezu wynosi $h_t = 5\ \text{cm}$.'
    op: 'Podstawiamy długości obu podstaw ($4\ \text{cm}$ i $2\ \text{cm}$) oraz wysokość $h_t = 5\ \text{cm}$ do wzoru na pole trapezu'
    why: 'Mamy wszystkie trzy wielkości potrzebne do obliczenia dokładnego pola przekroju.'
  - label: 'Krok 4 – Pole przekroju ABMN'
    eq: 'P = \frac{4 + 2}{2} \cdot 5 = 15\ \text{cm}^2'
result: 'Przekrój $ABMN$ jest trapezem równoramiennym o podstawach $4\ \text{cm}$ i $2\ \text{cm}$ oraz wysokości $5\ \text{cm}$, a jego pole jest równe $15\ \text{cm}^2$.'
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
steps:
  - label: 'Krok 1 – Zdefiniowanie zdarzeń i zapisanie danych prawdopodobieństw'
    text: 'Niech $H_1$ oznacza wylosowanie śruby z maszyny I, $H_2$ – wylosowanie śruby z maszyny II, a $W$ – wylosowanie śruby wadliwej. Zdarzenia $H_1$ i $H_2$ są rozłączne i wyczerpują całą przestrzeń ($0{,}6 + 0{,}4 = 1$).'
    eq: '\begin{aligned} P(H_1) &= 0{,}6, & P(W \mid H_1) &= 0{,}02 \\ P(H_2) &= 0{,}4, & P(W \mid H_2) &= 0{,}05 \end{aligned}'
    op: 'Stosujemy twierdzenie o prawdopodobieństwie całkowitym, aby obliczyć $P(W)$'
    why: 'Wadliwa śruba mogła powstać na pierwszej albo na drugiej maszynie, więc sumujemy iloczyny prawdopodobieństw wzdłuż obu rozłącznych gałęzi drzewa.'
  - label: 'Krok 2 – Podstawienie do wzoru na prawdopodobieństwo całkowite'
    eq: 'P(W) = 0{,}6 \cdot 0{,}02 + 0{,}4 \cdot 0{,}05'
    op: 'Wykonujemy oba mnożenia i dodajemy wyniki'
    why: 'Otrzymujemy wkład maszyny I równy $0{,}012$ oraz wkład maszyny II równy $0{,}020$.'
  - label: 'Krok 3 – Prawdopodobieństwo wylosowania śruby wadliwej'
    eq: 'P(W) = 0{,}012 + 0{,}020 = 0{,}032'
    op: 'Stosujemy regułę Bayesa, aby obliczyć prawdopodobieństwo warunkowe $P(H_2 \mid W)$'
    why: 'Skoro wiemy już, że wylosowana śruba jest wadliwa, dzielimy udział gałęzi „maszyna II i wada” przez całe prawdopodobieństwo $P(W)$.'
  - label: 'Krok 4 – Podstawienie do reguły Bayesa'
    eq: 'P(H_2 \mid W) = \frac{0{,}4 \cdot 0{,}05}{0{,}032} = \frac{0{,}020}{0{,}032}'
    op: 'Mnożymy licznik i mianownik przez $1000$ i skracamy ułamek $\frac{20}{32}$ przez $4$'
    why: 'Zamiana ułamka dziesiętnego na nieskracalny ułamek zwykły ułatwia sprawdzenie rachunków i daje przejrzysty wynik.'
  - label: 'Krok 5 – Prawdopodobieństwo a posteriori P(H_2 | W)'
    eq: 'P(H_2 \mid W) = \frac{5}{8} = 0{,}625'
    note: 'Choć maszyna II wytwarza tylko $40\%$ wszystkich śrub, to z powodu ponad dwukrotnie wyższej wadliwości aż $62{,}5\%$ wadliwych śrub pochodzi właśnie z maszyny II.'
result: 'Prawdopodobieństwo wylosowania śruby wadliwej wynosi $P(W) = 0{,}032$ ($3{,}2\%$), a prawdopodobieństwo, że wadliwa śruba pochodzi z maszyny II, jest równe $\frac{5}{8} = 0{,}625$ ($62{,}5\%$).'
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

- **W równaniach trygonometrycznych najpierw sprowadź wyrażenia do jednego argumentu i jednej funkcji:** wzory redukcyjne oraz wzory sumy i kąta podwojonego pozwalają rozwiązać równanie w mierze łukowej bez utraty pierwiastków (zawsze wyłączaj czynnik przed nawias zamiast dzielić przez funkcję).
- **Dobór twierdzenia w planimetrii zależy od obiektu na rysunku:** proste równoległe to Tales, podział boku przez dwusieczną daje proporcję sąsiednich boków, środkowe dzielą się w stosunku $2 : 1$, dowolny trójkąt rozwiązują twierdzenia sinusów i cosinusów, a czworokąty na okręgu rozstrzygają sumy kątów lub sumy boków.
- **W geometrii analitycznej odległość $d(S, l)$ i wektory skracają rachunki:** porównanie $d(S, l)$ z promieniem $r$ natychmiast klasyfikuje położenie prostej względem okręgu, a wektor $\overrightarrow{S_1 S_2}$ pozwala jednocześnie wyznaczyć odległość środków dwóch okręgów i sprawdzić równoległość kierunków.
- **Przekroje brył zawsze sprowadzamy na płaszczyznę:** najpierw uzasadniamy kształt figury z równoległości śladów i odcinków łączących środki boków, a potem wyjmujemy trójkąt prostokątny z przekroju osiowego.
- **W kombinatoryce i probabilistyce decyduje struktura doświadczenia:** najpierw sprawdź rolę kolejności i powtórzeń, odróżniaj niezależność ($P(A \cap B) = P(A)P(B)$) od wykluczania się, a przy odwracaniu prawdopodobieństwa warunkowego przechodź konsekwentnie od prawdopodobieństwa całkowitego do reguły Bayesa.
