---
title: 'Twierdzenie sinusów, twierdzenie cosinusów i twierdzenie odwrotne do Pitagorasa'
requirements: ["IV.3"]
minutes: 45
status: szkic
goals:
  - zastosujesz twierdzenie cosinusów do obliczania nieznanego boku lub miary kąta w dowolnym trójkącie,
  - zastosujesz twierdzenie odwrotne do twierdzenia Pitagorasa oraz kryterium oparte na twierdzeniu cosinusów do rozpoznawania trójkątów ostrokątnych, prostokątnych i rozwartokątnych,
  - zastosujesz twierdzenie sinusów do wyznaczania długości boków, miar kątów oraz promienia okręgu opisanego na trójkącie,
  - dobierzesz właściwe twierdzenie do danych w zadaniu i skontrolujesz przypadek dwóch możliwych kątów w twierdzeniu sinusów.
keywords: [twierdzenie cosinusów, twierdzenie sinusów, twierdzenie odwrotne do twierdzenia Pitagorasa, promień okręgu opisanego, trójkąt ostrokątny, trójkąt rozwartokątny, rozwiązywanie trójkątów]
---

## Jak zmierzyć odległość przez jezioro, gdy brakuje kąta prostego?

Geodeta musi wyznaczyć szerokość jeziora między przystaniami $A$ i $B$, lecz nie może rozciągnąć taśmy mierniczej po powierzchni wody. Wybiera więc punkt obserwacyjny $C$ na brzegu, z którego bez przeszkód mierzy odległości do obu przystani: $\lvert CA \rvert = 300\text{ m}$ oraz $\lvert CB \rvert = 500\text{ m}$, a kątomierzem geodezyjnym wyznacza kąt między liniami celowania: $\angle ACB = 120^\circ$.

W tym miejscu narzędzia z pierwszej klasy zatrzymują się przed ścianą. Trójkąt $\triangle ABC$ jest rozwartokątny – **nie ma w nim żadnego kąta prostego**, więc nie wolno zapisać równości $\lvert AB \rvert^2 = 300^2 + 500^2$, ani wprost użyć definicji sinusa czy cosinusa jako ilorazu przyprostokątnej i przeciwprostokątnej.

Właśnie to ograniczenie pokonują dwa fundamenty planimetrii rozszerzonej: **twierdzenie cosinusów** (będące dokładnym uogólnieniem twierdzenia Pitagorasa na dowolny trójkąt) oraz **twierdzenie sinusów** (wiążące długości boków i kąty trójkąta z promieniem okręgu opisanego). Z twierdzenia cosinusów niemal za darmo otrzymamy także **twierdzenie odwrotne do twierdzenia Pitagorasa**, które pozwala bez kątomierza rozstrzygnąć, czy dany trójkąt jest prostokątny, ostrokątny czy rozwartokątny.

```recap
title: Zanim zaczniesz – przypomnij sobie kąty rozwarte i kąty w okręgu
prompt: Wybierz kartę, aby odświeżyć podstawy z geometrii i trygonometrii, na których opierają się dzisiejsze twierdzenia.
tabs:
  - label: Trygonometria kąta ostrego
    text: 'W trójkącie prostokątnym sinus kąta ostrego to stosunek przyprostokątnej leżącej naprzeciw tego kąta do przeciwprostokątnej, a cosinus to stosunek przyprostokątnej przyległej do przeciwprostokątnej.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Wróć do trygonometrii kąta ostrego
  - label: Sinus i cosinus kąta rozwartego
    text: 'Dla kąta rozwartego $\alpha \in (90^\circ;\, 180^\circ)$ sinus pozostaje dodatni: $\sin(180^\circ - \alpha) = \sin\alpha$ (np. $\sin 120^\circ = \sin 60^\circ = \frac{\sqrt{3}}{2}$), natomiast cosinus jest ujemny: $\cos(180^\circ - \alpha) = -\cos\alpha$ (np. $\cos 120^\circ = -\frac{1}{2}$).'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/trygonometria-kata-rozwartego
    linkLabel: Wróć do trygonometrii kąta rozwartego
  - label: Kąty wpisane i kąt oparty na średnicy
    text: 'Kąty wpisane oparte na tym samym łuku okręgu są równe. W szczególności każdy kąt wpisany oparty na średnicy okręgu ma miarę $90^\circ$, dzięki czemu trójkąt o boku będącym średnicą jest prostokątny.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-iv-4
    linkLabel: Wróć do okręgu i kątów wpisanych
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Znak cosinusa kąta $\gamma$ w twierdzeniu cosinusów decyduje o tym, czy trzeci bok jest krótszy czy dłuższy niż w trójkącie prostokątnym. Z kolei własność kąta wpisanego opartego na średnicy pozwoli bezpośrednio połączyć stosunek $\frac{a}{\sin\alpha}$ z podwojonym promieniem $2R$ okręgu opisanego.'
```

## Twierdzenie cosinusów: uogólniony Pitagoras dla każdego trójkąta

```scene
model: matematyka/trojkat-sinusow-i-cosinusow
title: Zawias – trzeci bok trójkąta a kąt między dwoma danymi
caption: 'Przeciągnij wierzchołek B albo przesuń suwak kąta γ. Przerywany trójkąt to ustawienie pod kątem prostym. Pasek pokazuje c² na tle a² + b².'
height: 480
params: { tryb: zawias, a: 3, b: 5 }
controls:
  - { id: gamma, label: Kąt γ, type: slider, min: 5, max: 175, step: 5, value: 90, unit: '°' }
  - { id: wysokosc, label: 'Wysokość h i odcinek x = a·cos γ', type: toggle, value: false }
steps:
  - title: Kąt prosty – Pitagoras
    text: 'Patyki $a = 3$ i $b = 5$ pod kątem $90^\circ$: $c^2 = 9 + 25 = 34$. Poprawka wynosi zero, bo $\cos 90^\circ = 0$.'
    state: { gamma: 90, wysokosc: false }
  - title: Domykasz zawias
    text: 'Przy $\gamma = 60^\circ$ koniec $B$ zbliża się do $A$ – bok $c$ jest krótszy niż w przerywanym trójkącie prostokątnym. Poprawka $-2 \cdot 3 \cdot 5 \cdot \cos 60^\circ = -15$, więc $c^2 = 19$.'
    focus: poprawka
    state: { gamma: 60, wysokosc: false }
  - title: Rozchylasz zawias
    text: 'Przy $\gamma = 120^\circ$ koniec $B$ oddala się od $A$. Cosinus kąta rozwartego jest ujemny, więc poprawka zmienia znak: $+15$ i $c^2 = 49$, czyli $c = 7$.'
    focus: poprawka
    state: { gamma: 120, wysokosc: false }
  - title: Skąd bierze się poprawka
    text: 'Wysokość $h$ z wierzchołka $B$ odcina na boku $b$ odcinek $x = a\cos\gamma$. Z dwóch trójkątów prostokątnych: $c^2 = h^2 + (b - x)^2 = a^2 + b^2 - 2bx$ – a $2bx$ to właśnie $2ab\cos\gamma$.'
    focus: wysokosc
    state: { gamma: 60, wysokosc: true }
  - title: Kąt rozwarty – spodek poza bokiem
    text: 'Teraz wysokość spada na przedłużenie boku $CA$, a $x = a\cos\gamma$ jest ujemne. Przyprostokątna ma długość $b + |x|$, więc $c^2$ rośnie – ten sam wzór, sam zmienia znak poprawki.'
    focus: wysokosc
    state: { gamma: 120, wysokosc: true }
  - title: Jezioro geodety
    text: 'Trójkąt $3$, $5$, $7$ w skali $1 : 100\text{ m}$ to pomiar z początku lekcji: $300\text{ m}$, $500\text{ m}$ i kąt $120^\circ$ dają $700\text{ m}$ między przystaniami.'
    state: { gamma: 120, wysokosc: false }
parts:
  - id: bok-a
    name: Bok a
    text: 'Ramię zawiasu o stałej długości – obraca się wokół $C$.'
  - id: bok-b
    name: Bok b
    text: 'Drugie ramię zawiasu, nieruchome.'
  - id: bok-c
    name: Bok c
    text: 'Zamyka trójkąt. Jego kwadrat to $a^2 + b^2 - 2ab\cos\gamma$.'
  - id: kat
    name: Kąt γ
    text: 'Kąt **między** bokami $a$ i $b$ – leży naprzeciw boku $c$.'
  - id: pitagoras
    name: Trójkąt prostokątny
    text: 'Punkt odniesienia: dla $\gamma = 90^\circ$ mamy $c^2 = a^2 + b^2$.'
  - id: wysokosc
    name: Wysokość h i odcinek x
    text: 'Wysokość dzieli trójkąt na dwa prostokątne. Odcinek $x = a\cos\gamma$ jest dodatni dla kąta ostrego, ujemny dla rozwartego.'
  - id: poprawka
    name: Poprawka −2ab·cos γ
    text: 'O tyle $c^2$ różni się od $a^2 + b^2$. Jej znak mówi, czy kąt $\gamma$ jest ostry, prosty czy rozwarty.'
```

Wyobraź sobie dwa sztywne patyki o długościach $a = 3$ oraz $b = 5$, połączone zawiasem w wierzchołku $C$ pod zmiennym kątem $\gamma$. Trzeci bok $c$ zamyka trójkąt między końcami patyków. Sprawdź, jak zmienia się kwadrat trzeciego boku $c^2$, gdy obracasz zawias:
- Gdy zawias jest ustawiony pod **kątem prostym** ($\gamma = 90^\circ$), działa klasyczne twierdzenie Pitagorasa: $c^2 = 3^2 + 5^2$, czyli $c^2 = 34$. Zauważ, że $\cos 90^\circ = 0$.
- Gdy **domykasz zawias** do kąta ostrego $\gamma = 60^\circ$, końce patyków zbliżają się do siebie, więc $c^2$ musi być **mniejsze** od $34$. Dokładna poprawka wynosi $-2 \cdot 3 \cdot 5 \cdot \cos 60^\circ = -15$, skąd $c^2 = 34 - 15$, czyli $c^2 = 19$ ($c = \sqrt{19} \approx 4{,}36$).
- Gdy **rozchylasz zawias** do kąta rozwartego $\gamma = 120^\circ$, końce patyków oddalają się od siebie, więc $c^2$ musi być **większe** od $34$. Ponieważ $\cos 120^\circ = -\frac{1}{2}$ jest ujemny, poprawka $-2 \cdot 3 \cdot 5 \cdot \left(-\frac{1}{2}\right)$ daje $+15$, skąd $c^2 = 34 + 15$, czyli $c^2 = 49$ ($c = 7$)!

To właśnie rozwiązuje zagadkę geodety znad jeziora: po pomnożeniu wszystkich boków trójkąta o bokach $3$, $5$, $7$ przez $100\text{ m}$ odległość między przystaniami $A$ i $B$ wynosi dokładnie $700\text{ m}$.

```callout
kind: definicja
title: Twierdzenie cosinusów
text: |
  W dowolnym trójkącie o bokach długości $a, b, c$ i kątach $\alpha, \beta, \gamma$ leżących odpowiednio naprzeciw boków $a, b, c$, kwadrat długości każdego boku jest równy sumie kwadratów długości pozostałych dwóch boków pomniejszonej o ich podwojony iloczyn i cosinus kąta między nimi:

  $$
  c^2 = a^2 + b^2 - 2ab\cos\gamma
  $$

  Analogiczne równości zachodzą dla pozostałych dwóch boków:

  $$
  a^2 = b^2 + c^2 - 2bc\cos\alpha, \qquad b^2 = a^2 + c^2 - 2ac\cos\beta
  $$

  Po przekształceniu wzoru można bezpośrednio wyznaczać cosinus szukanego kąta z trzech znanych boków:

  $$
  \cos\gamma = \frac{a^2 + b^2 - c^2}{2ab}
  $$
```

Skąd bierze się człon poprawkowy $-2ab\cos\gamma$? Wyprowadźmy twierdzenie cosinusów w trójkącie ostrokątnym, korzystając wyłącznie z twierdzenia Pitagorasa i definicji cosinusa.

```derivation
title: 'Dowód: Wyprowadzenie twierdzenia cosinusów w trójkącie ostrokątnym'
intro: 'W trójkącie ostrokątnym $\triangle ABC$ o bokach $a = \lvert BC \rvert$, $b = \lvert AC \rvert$, $c = \lvert AB \rvert$ i kącie $\gamma = \angle ACB$ opuszczamy wysokość $h = \lvert BD \rvert$ na bok $AC$. Spodek wysokości $D$ dzieli bok $AC$ na odcinki $x = \lvert CD \rvert$ oraz $b - x = \lvert DA \rvert$.'
steps:
  - label: Krok 1 – Zastosowanie twierdzenia Pitagorasa w trójkącie prostokątnym △ABD
    text: 'Bok $c$ jest przeciwprostokątną trójkąta prostokątnego $\triangle ABD$ o przyprostokątnych $h$ oraz $b - x$.'
    eq: 'c^2 = h^2 + (b - x)^2'
    op: 'Rozwijamy kwadrat różnicy $(b - x)^2$ ze wzoru skróconego mnożenia'
    why: 'Chcemy wyodrębnić wyrażenie $h^2 + x^2$, które pojawia się w drugim trójkącie prostokątnym $\triangle CBD$.'
  - label: Krok 2 – Rozwinięcie nawiasu
    eq: 'c^2 = h^2 + b^2 - 2bx + x^2'
    op: 'Zastępujemy sumę $h^2 + x^2$ kwadratem przeciwprostokątnej $a^2$'
    why: 'W trójkącie prostokątnym $\triangle CBD$ przyprostokątne mają długości $h$ i $x$, a przeciwprostokątna ma długość $a$, więc z twierdzenia Pitagorasa $h^2 + x^2 = a^2$.'
  - label: Krok 3 – Usunięcie wysokości h z równania
    eq: 'c^2 = a^2 + b^2 - 2bx'
    op: 'Wyrażamy odcinek $x$ przez bok $a$ oraz $\cos\gamma$, podstawiając $x = a\cos\gamma$'
    why: 'W trójkącie prostokątnym $\triangle CBD$ zachodzi $\cos\gamma = \frac{x}{a}$, czyli $x = a\cos\gamma$. Dzięki temu pozbywamy się pomocniczego odcinka $x$.'
  - label: Krok 4 – Ostateczna postać twierdzenia cosinusów
    eq: 'c^2 = a^2 + b^2 - 2ab\cos\gamma'
    note: 'Gdy kąt $\gamma$ jest rozwarty, spodek wysokości $D$ leży na przedłużeniu boku $AC$ poza wierzchołkiem $C$ w odległości $x = a\cos(180^\circ - \gamma) = -a\cos\gamma$. Wówczas przyprostokątna $\lvert DA \rvert$ w trójkącie $\triangle ABD$ ma długość $b + x$, więc $c^2 = h^2 + (b + x)^2 = (h^2 + x^2) + b^2 + 2bx = a^2 + b^2 - 2ab\cos\gamma$. Z kolei dla kąta prostego $\gamma = 90^\circ$ zachodzi $\cos 90^\circ = 0$, więc wzór sprowadza się wprost do twierdzenia Pitagorasa $c^2 = a^2 + b^2$ (a gdyby kąt przy wierzchołku $A$ był rozwarty przy ostrym kącie $\gamma$, mielibyśmy $\lvert DA \rvert = x - b$, ale $(x - b)^2 = (b - x)^2$). Wzór obowiązuje więc w każdym trójkącie.'
result: 'Udowodniliśmy twierdzenie cosinusów: w każdym trójkącie zachodzi równość $c^2 = a^2 + b^2 - 2ab\cos\gamma$.'
```

Zobacz teraz, jak twierdzenie cosinusów pozwala wyznaczyć dokładną miarę kąta, gdy znasz wyłącznie długości wszystkich trzech boków trójkąta.

```derivation
title: 'Przykład 1: Wyznaczenie kąta w trójkącie o znanych trzech bokach'
intro: 'W trójkącie $\triangle ABC$ długości boków wynoszą $a = 5\text{ cm}$, $b = 7\text{ cm}$ oraz $c = 8\text{ cm}$. Wyznaczymy miarę kąta $\beta$ leżącego naprzeciw boku $b$.'
steps:
  - label: Krok 1 – Zapisanie twierdzenia cosinusów dla boku b
    text: 'Ponieważ szukamy kąta $\beta$, po lewej stronie równości stawiamy kwadrat boku leżącego naprzeciw tego kąta, czyli $b^2$.'
    eq: 'b^2 = a^2 + c^2 - 2ac\cos\beta'
    op: 'Podstawiamy długości $a = 5$, $b = 7$ oraz $c = 8$'
    why: 'Wstawiamy dane liczbowe, aby otrzymać równanie liniowe względem niewiadomej $\cos\beta$.'
  - label: Krok 2 – Obliczenie potęg i iloczynu
    eq: '7^2 = 5^2 + 8^2 - 2 \cdot 5 \cdot 8 \cdot \cos\beta'
    op: 'Wykonujemy potęgowania oraz mnożenie $2 \cdot 5 \cdot 8 = 80$'
    why: 'Upraszczamy liczby po obu stronach równania.'
  - eq: '49 = 25 + 64 - 80\cos\beta'
    op: 'Dodajemy $25 + 64 = 89$, przenosimy $-80\cos\beta$ na lewą stronę, a $49$ na prawą'
    why: 'Porządkujemy równanie tak, aby wyraz z niewiadomą $\cos\beta$ miał znak dodatni.'
  - eq: '80\cos\beta = 89 - 49'
    op: 'Obliczamy różnicę $89 - 49 = 40$ i dzielimy obie strony przez $80$'
    why: 'Wyznaczamy dokładną wartość $\cos\beta$.'
  - label: Krok 3 – Wyznaczenie wartości cos β
    eq: '\cos\beta = \frac{40}{80}'
    op: 'Skracamy ułamek przez $40$'
    why: 'Sprowadzamy wartość cosinusa do najprostszego ułamka zwykłego.'
  - eq: '\cos\beta = \frac{1}{2}'
    op: 'Odczytujemy jedyny kąt z przedziału $(0^\circ;\, 180^\circ)$, którego cosinus wynosi $\frac{1}{2}$'
    why: 'Funkcja cosinus jest ściśle malejąca na przedziale $(0^\circ;\, 180^\circ)$, więc każdej wartości $\cos\beta \in (-1;\, 1)$ odpowiada dokładnie jedna miara kąta trójkąta.'
  - label: Krok 4 – Odczytanie miary kąta β
    eq: '\beta = 60^\circ'
    note: 'Zauważ ogromną zaletę twierdzenia cosinusów: funkcja cosinus jednoznacznie odróżnia kąt ostry ($\cos\beta > 0$) od kąta rozwartego ($\cos\beta < 0$), więc nie ma tu żadnej dwuznaczności.'
result: 'Kąt $\beta$ leżący naprzeciw boku długości $7\text{ cm}$ ma miarę dokładnie $60^\circ$.'
```

## Twierdzenie odwrotne do twierdzenia Pitagorasa i rozpoznawanie rodzaju trójkąta

Starożytni egipscy mierniczowie potrafili wytyczyć idealny kąt prosty na polu po wylewach Nilu za pomocą zwykłej zamkniętej liny z dwunastoma równymi węzłami. Rozciągali linę tak, aby boki trójkąta liczyły $3$, $4$ i $5$ odstępów, i wiedzieli, że między bokami $3$ i $4$ powstaje kąt $90^\circ$. Zauważ jednak uważnie: samo twierdzenie Pitagorasa mówi tylko „jeśli trójkąt jest prostokątny, to $a^2 + b^2 = c^2$”. Gwarancję działania w **przeciwną stronę** daje dopiero **twierdzenie odwrotne do twierdzenia Pitagorasa**!

Dzięki twierdzeniu cosinusów nie tylko udowodnimy twierdzenie odwrotne w czterech przejrzystych krokach, lecz jednocześnie zyskamy pełny test pozwalający sklasyfikować **każdy** trójkąt jako ostrokątny, prostokątny lub rozwartokątny wyłącznie na podstawie długości jego boków.

```derivation
title: 'Dowód: Twierdzenie odwrotne do twierdzenia Pitagorasa z twierdzenia cosinusów'
intro: 'Zakładamy, że boki trójkąta $\triangle ABC$ o długościach $a, b, c$ spełniają równość $a^2 + b^2 = c^2$. Udowodnimy, że kąt $\gamma = \angle ACB$ leżący naprzeciw boku $c$ jest kątem prostym.'
steps:
  - label: Krok 1 – Zapisanie twierdzenia cosinusów dla boku c
    text: 'Twierdzenie cosinusów zachodzi w każdym trójkącie, niezależnie od tego, jakie miary mają jego kąty.'
    eq: 'c^2 = a^2 + b^2 - 2ab\cos\gamma'
    op: 'Korzystamy z założenia i podstawiamy $a^2 + b^2$ za $c^2$ po lewej stronie'
    why: 'Chcemy powiązać założenie $a^2 + b^2 = c^2$ z wartością $\cos\gamma$.'
  - label: Krok 2 – Podstawienie założenia
    eq: 'a^2 + b^2 = a^2 + b^2 - 2ab\cos\gamma'
    op: 'Odejmujemy sumę $a^2 + b^2$ od obu stron równości'
    why: 'Po odjęciu tych samych dodatnich składników po lewej stronie zostaje zero.'
  - eq: '0 = -2ab\cos\gamma'
    op: 'Dzielimy obie strony równania przez $-2ab$'
    why: 'Długości boków trójkąta spełniają warunki $a > 0$ oraz $b > 0$, więc iloczyn $-2ab$ jest różny od zera i dzielenie jest w pełni uprawnione.'
  - label: Krok 3 – Wyznaczenie cosinusa i miary kąta γ
    eq: '\cos\gamma = 0'
    op: 'Wyznaczamy jedyny kąt trójkąta z przedziału $(0^\circ;\, 180^\circ)$ spełniający $\cos\gamma = 0$'
    why: 'Wśród kątów o miarach między $0^\circ$ a $180^\circ$ cosinus zeruje się wyłącznie dla kąta prostego.'
  - eq: '\gamma = 90^\circ'
    note: 'Warto wiedzieć, że w czystej geometrii syntetycznej to samo twierdzenie dowodzi się również bez trygonometrii, budując pomocniczy trójkąt prostokątny o przyprostokątnych $a, b$ i powołując się na cechę przystawania BBB.'
result: 'Jeżeli w trójkącie zachodzi równość $a^2 + b^2 = c^2$, to kąt leżący naprzeciw boku $c$ ma miarę $90^\circ$, więc trójkąt jest prostokątny.'
```

```callout
kind: definicja
title: Twierdzenie odwrotne do Pitagorasa i test rodzaju trójkąta
text: |
  Niech $a, b, c$ będą długościami boków trójkąta (spełniającymi nierówność trójkąta $a + b > c$), przy czym **$c$ jest najdłuższym bokiem** ($a \le c$ oraz $b \le c$). Ponieważ największy kąt $\gamma$ leży zawsze naprzeciw najdłuższego boku $c$, a $\cos\gamma = \frac{a^2 + b^2 - c^2}{2ab}$, zachodzą trzy równoważności:

  - $a^2 + b^2 > c^2$ (wtedy $\cos\gamma > 0$, więc największy kąt $\gamma$ jest mniejszy od $90^\circ$, a tym bardziej pozostałe dwa kąty są ostre) – trójkąt jest **ostrokątny**,
  - $a^2 + b^2 = c^2$ (wtedy $\cos\gamma = 0$, więc $\gamma = 90^\circ$) – trójkąt jest **prostokątny** (twierdzenie odwrotne do twierdzenia Pitagorasa),
  - $a^2 + b^2 < c^2$ (wtedy $\cos\gamma < 0$, więc $\gamma$ jest większy od $90^\circ$) – trójkąt jest **rozwartokątny**.
```

```callout
kind: uwaga
title: Najdłuższy bok ZAWSZE stawiasz jako c!
text: |
  Sprawdź pułapkę na trójkącie o bokach $3$, $5$ i $7$. Gdyby błędnie sprawdzić $3^2 + 7^2 = 58 > 25 = 5^2$, można by fałszywie uznać trójkąt za ostrokątny – tymczasem ten rachunek dowodzi jedynie, że kąt naprzeciw boku $5$ jest ostry! W każdym trójkącie co najmniej dwa kąty są ostre; o rodzaju całego trójkąta decyduje wyłącznie **największy kąt**, czyli kąt naprzeciw **najdłuższego boku** ($3^2 + 5^2 = 34 < 49 = 7^2$, więc trójkąt jest rozwartokątny). Przed testem zawsze upewnij się też, że suma dwóch krótszych boków jest większa od najdłuższego (np. z odcinków $2$, $3$, $6$ w ogóle nie zbudujesz trójkąta).
```

## Twierdzenie sinusów i promień okręgu opisanego

Twierdzenie cosinusów jest świetne, gdy znasz dwa boki i kąt między nimi albo wszystkie trzy boki. Co jednak zrobić, gdy znasz **tylko jeden bok i dwa kąty**, albo gdy zadanie pyta o **promień $R$ okręgu opisanego na trójkącie**? Wtedy na scenę wchodzi **twierdzenie sinusów**.

Zanim podamy ogólny wzór, wykonaj prosty eksperyment liczbowy na trójkącie prostokątnym o bokach $a = 6$, $b = 8$ i przeciwprostokątnej $c = 10$. Wiesz z podstawówki, że środek okręgu opisanego na trójkącie prostokątnym leży w środku przeciwprostokątnej, więc średnica tego okręgu wynosi $2R = 10$ (czyli $R = 5$). Oblicz teraz stosunek każdego boku do sinusa kąta leżącego naprzeciw tego boku:
- dla boku $a = 6$: $\sin\alpha = \frac{6}{10}$ (czyli $\frac{3}{5}$), więc iloraz $\frac{a}{\sin\alpha}$ wynosi $\frac{6}{3/5}$, czyli dokładnie $10$;
- dla boku $b = 8$: $\sin\beta = \frac{8}{10}$ (czyli $\frac{4}{5}$), więc iloraz $\frac{b}{\sin\beta}$ wynosi $\frac{8}{4/5}$, czyli dokładnie $10$;
- dla przeciwprostokątnej $c = 10$: $\sin 90^\circ = 1$, więc iloraz $\frac{c}{\sin 90^\circ}$ wynosi $\frac{10}{1}$, czyli również $10$!

Wszystkie trzy ilorazy są równe średnicy okręgu opisanego $2R = 10$. Najbardziej zdumiewający fakt planimetrii mówi, że **identyczna równość zachodzi w absolutnie każdym trójkącie** – również ostrokątnym i rozwartokątnym!

```scene
model: matematyka/trojkat-sinusow-i-cosinusow
title: Trójkąt w okręgu – bok, kąt naprzeciw i średnica
caption: 'Przeciągnij wierzchołek A po okręgu o promieniu 5. Długości i kąty są liczone ze współrzędnych (stąd znak ≈ przy wartościach zaokrąglonych).'
height: 480
params: { tryb: okrag, R: 5 }
controls:
  - { id: alfa, label: Kąt α, type: slider, min: 15, max: 165, step: 5, value: 36.87, unit: '°' }
  - { id: srednica, label: Średnica BD, type: toggle, value: false }
steps:
  - title: Trójkąt 6, 8, 10
    text: 'To trójkąt prostokątny z eksperymentu: $a = 6$, $b = 8$, $c = 10$, a przeciwprostokątna jest średnicą okręgu. Wszystkie trzy ilorazy „bok : sinus kąta naprzeciw” dają $10$.'
    state: { alfa: 36.87, pa: 53.13, srednica: false }
  - title: Przesuń wierzchołek A
    text: 'Trójkąt przestaje być prostokątny, zmieniają się $b$, $c$, $\beta$ i $\gamma$. Kąt $\alpha$ zostaje – to kąt wpisany oparty wciąż na tym samym łuku $BC$. Ilorazy nadal wynoszą $10 = 2R$.'
    focus: ilorazy
    state: { alfa: 36.87, pa: 110, srednica: false }
  - title: Średnica BD
    text: 'Prowadzimy średnicę $BD$. Kąt przy $D$ jest oparty na tym samym łuku $BC$ co kąt przy $A$, więc też ma miarę $\alpha$. Kąt przy $C$ jest oparty na średnicy – jest prosty.'
    focus: kat-prosty
    state: { alfa: 36.87, pa: 110, srednica: true }
  - title: Sinus z trójkąta prostokątnego
    text: 'W trójkącie prostokątnym $BCD$: $\sin\alpha = \frac{|BC|}{|BD|} = \frac{a}{2R}$. Stąd $\frac{a}{\sin\alpha} = 2R$ – dla każdego położenia wierzchołka $A$.'
    focus: srednica
    state: { alfa: 36.87, pa: 110, srednica: true }
  - title: Kąt rozwarty
    text: 'Dla $\alpha = 120^\circ$ punkt $D$ leży po tej samej stronie cięciwy $BC$ co środek okręgu, a kąt przy $D$ ma $180^\circ - \alpha = 60^\circ$. Sinus jest ten sam, więc iloraz znowu wynosi $2R$.'
    state: { alfa: 120, pa: 90, srednica: true }
  - title: Kąt prosty
    text: 'Dla $\alpha = 90^\circ$ bok $a$ sam jest średnicą: $a = 2R$, a $\sin 90^\circ = 1$.'
    state: { alfa: 90, pa: 60, srednica: true }
parts:
  - id: okrag
    name: Okrąg opisany
    text: 'Przechodzi przez wszystkie trzy wierzchołki; jego promień to $R$.'
  - id: bok-a
    name: Bok a
    text: 'Cięciwa $BC$ – leży naprzeciw kąta $\alpha$. Jej długość to $2R\sin\alpha$.'
  - id: kat-alfa
    name: Kąt α
    text: 'Kąt wpisany oparty na łuku $BC$. Nie zmienia się, gdy $A$ wędruje po okręgu.'
  - id: wierzcholek-a
    name: Wierzchołek A
    text: 'Przeciągnij go po łuku – powstają różne trójkąty o tym samym boku $a$ i tym samym kącie $\alpha$.'
  - id: srednica
    name: Średnica BD
    text: 'Ma długość $2R$ i jest przeciwprostokątną trójkąta $BCD$.'
  - id: kat-prosty
    name: Trójkąt prostokątny BCD
    text: 'Kąt przy $C$ jest oparty na średnicy, więc ma $90^\circ$. Kąt przy $D$ to $\alpha$ (albo $180^\circ - \alpha$, gdy $\alpha$ jest rozwarty).'
  - id: ilorazy
    name: Trzy równe ilorazy
    text: '$\frac{a}{\sin\alpha} = \frac{b}{\sin\beta} = \frac{c}{\sin\gamma} = 2R$.'
```

Skąd bierze się związek ze średnicą $2R$ w dowolnym trójkącie $\triangle ABC$? Opisz okrąg o promieniu $R$ na trójkącie $\triangle ABC$ i poprowadź średnicę $BD$ o długości $2R$. Jeśli kąt $\alpha = \angle BAC$ jest ostry, to kąt wpisany $\angle BDC$ jest oparty na tym samym łuku $BC$, więc także ma miarę $\alpha$. Ponieważ kąt $\angle BCD$ jest oparty na średnicy $BD$, trójkąt $\triangle BCD$ jest **prostokątny** przy wierzchołku $C$. W tym trójkącie prostokątnym $\sin\alpha = \frac{\lvert BC \rvert}{\lvert BD \rvert}$, czyli $\sin\alpha = \frac{a}{2R}$, skąd po przekształceniu dostajemy $\frac{a}{\sin\alpha} = 2R$. Gdy kąt $\alpha$ jest prosty ($\alpha = 90^\circ$), sam bok $BC$ jest średnicą okręgu o długości $a = 2R$, a ponieważ $\sin 90^\circ = 1$, równość $\frac{a}{\sin 90^\circ} = 2R$ również zachodzi. Gdy kąt $\alpha$ jest rozwarty, punkt $D$ leży po przeciwnej stronie cięciwy $BC$, a kąt $\angle BDC$ wynosi $180^\circ - \alpha$; ponieważ $\sin(180^\circ - \alpha) = \sin\alpha$, wynik pozostaje dokładnie ten sam!

```callout
kind: definicja
title: Twierdzenie sinusów
text: |
  W dowolnym trójkącie stosunek długości każdego boku do sinusa kąta leżącego naprzeciw tego boku jest stały i równy podwojonemu promieniowi $R$ okręgu opisanego na tym trójkącie:

  $$
  \frac{a}{\sin\alpha} = \frac{b}{\sin\beta} = \frac{c}{\sin\gamma} = 2R
  $$
```

```derivation
title: 'Przykład 2: Wyznaczenie boku i promienia okręgu opisanego z twierdzenia sinusów'
intro: 'W trójkącie $\triangle ABC$ bok $a = \lvert BC \rvert$ ma długość $6\sqrt{2}\text{ cm}$, kąt $\alpha = \angle BAC$ wynosi $45^\circ$, a kąt $\beta = \angle ABC$ wynosi $60^\circ$. Obliczymy promień $R$ okręgu opisanego na tym trójkącie oraz długość boku $b = \lvert AC \rvert$.'
steps:
  - label: Krok 1 – Zapisanie pary (bok, kąt naprzeciw) z twierdzenia sinusów
    text: 'Znamy parę tworzoną przez bok $a = 6\sqrt{2}$ oraz kąt naprzeciw tego boku $\alpha = 45^\circ$. Pozwala to w jednym kroku wyznaczyć średnicę $2R$.'
    eq: '\frac{a}{\sin\alpha} = 2R'
    op: 'Podstawiamy $a = 6\sqrt{2}$ oraz $\sin 45^\circ = \frac{\sqrt{2}}{2}$'
    why: 'Zamiast dzielić przez ułamek, zobaczymy, jak pierwiastki $\sqrt{2}$ skracają się ze sobą.'
  - label: Krok 2 – Podstawienie wartości liczbowych
    eq: '\frac{6\sqrt{2}}{\frac{\sqrt{2}}{2}} = 2R'
    op: 'Zamieniamy dzielenie przez $\frac{\sqrt{2}}{2}$ na mnożenie przez odwrotność $\frac{2}{\sqrt{2}}$'
    why: 'W ten sposób bezpiecznie upraszczamy ułamek piętrowy.'
  - eq: '6\sqrt{2} \cdot \frac{2}{\sqrt{2}} = 2R'
    op: 'Skracamy $\sqrt{2}$ i mnożymy $6 \cdot 2$'
    why: 'Otrzymujemy dokładną długość średnicy $2R$.'
  - label: Krok 3 – Wyznaczenie średnicy 2R
    eq: '2R = 12'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Promień okręgu opisanego stanowi połowę średnicy $2R = 12$.'
  - label: Krok 4 – Wartość promienia R
    eq: 'R = 6\text{ cm}'
    op: 'Korzystamy z drugiej części twierdzenia sinusów: $\frac{b}{\sin\beta} = 2R$'
    why: 'Skoro znamy już wartość $2R = 12$ oraz kąt $\beta = 60^\circ$, w jednym kroku wyznaczymy długość boku $b$.'
  - label: Krok 5 – Zapisanie równania na długość boku b
    eq: '\frac{b}{\sin 60^\circ} = 12'
    op: 'Mnożymy obie strony przez $\sin 60^\circ = \frac{\sqrt{3}}{2}$'
    why: 'Izolujemy szukaną długość boku $b$ po lewej stronie równości.'
  - eq: 'b = 12 \cdot \frac{\sqrt{3}}{2}'
    op: 'Dzielimy $12$ przez $2$'
    why: 'Upraszczamy iloczyn do najprostszej postaci z pierwiastkiem.'
  - label: Krok 6 – Długość boku b
    eq: 'b = 6\sqrt{3}\text{ cm}'
    note: 'Szybka kontrola geometrii: skoro $\beta = 60^\circ > 45^\circ = \alpha$, bok $b = 6\sqrt{3} \approx 10{,}39\text{ cm}$ musi być dłuższy od boku $a = 6\sqrt{2} \approx 8{,}49\text{ cm}$ – wynik zgadza się z własnością trójkąta.'
result: 'Promień okręgu opisanego wynosi $R = 6\text{ cm}$, a bok $b$ ma długość $6\sqrt{3}\text{ cm}$.'
```

```callout
kind: uwaga
title: Pułapka dwóch kątów w twierdzeniu sinusów
text: |
  Gdy z twierdzenia sinusów wyznaczasz **nieznany kąt** (na przykład dostajesz $\sin\gamma = \frac{1}{2}$), pamiętaj, że w przedziale $(0^\circ;\, 180^\circ)$ istnieją **dwa różne kąty** o tym samym sinusie: kąt ostry $\gamma_1 = 30^\circ$ oraz kąt rozwarty $\gamma_2 = 180^\circ - 30^\circ = 150^\circ$! Zawsze sprawdź oba warianty:
  - czy suma kątów z podanym wcześniej kątem jest mniejsza od $180^\circ$,
  - czy naprzeciw dłuższego boku leży większy kąt.
  Czasami oba warianty są poprawne i zadanie ma **dwa różne trójkąty** jako odpowiedź!
```

```match
title: Dobierz najlepsze narzędzie do danych w zadaniu
pairs:
  - left: 'Znasz dwa boki $a, b$ i kąt $\gamma$ zawarty między nimi – szukasz trzeciego boku $c$.'
    right: 'Twierdzenie cosinusów'
  - left: 'Znasz wszystkie trzy boki $a, b, c$ – szukasz miary kąta lub określasz, czy trójkąt jest ostrokątny.'
    right: 'Twierdzenie cosinusów lub twierdzenie odwrotne do Pitagorasa'
  - left: 'Znasz jeden bok i dwa kąty trójkąta – szukasz pozostałych boków.'
    right: 'Twierdzenie sinusów'
  - left: 'Znasz jeden bok oraz miarę kąta leżącego naprzeciw tego boku – szukasz promienia $R$ okręgu opisanego.'
    right: 'Twierdzenie sinusów ($\frac{a}{\sin\alpha} = 2R$)'
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Połączenie twierdzenia cosinusów i twierdzenia sinusów'
prompt: 'W trójkącie $\triangle ABC$ boki mają długości $\lvert BC \rvert = 8\text{ cm}$ oraz $\lvert AC \rvert = 7\text{ cm}$, a kąt między tymi bokami wynosi $\angle ACB = 120^\circ$. Oblicz długość trzeciego boku $\lvert AB \rvert$ oraz promień $R$ okręgu opisanego na trójkącie $\triangle ABC$.'
hint: 'Najpierw użyj twierdzenia cosinusów dla kąta $120^\circ$ (pamiętaj, że $\cos 120^\circ = -\frac{1}{2}$), aby obliczyć bok $c = \lvert AB \rvert$. Gdy będziesz znać bok $c$ i leżący naprzeciw kąt $120^\circ$, zastosuj twierdzenie sinusów do wyznaczenia $R$.'
steps:
  - label: Krok 1 – Zapisanie twierdzenia cosinusów dla boku c = |AB|
    text: 'Oznaczamy $a = 8$, $b = 7$, $\gamma = 120^\circ$ oraz $c = \lvert AB \rvert$.'
    eq: 'c^2 = a^2 + b^2 - 2ab\cos\gamma'
    op: 'Podstawiamy $a = 8$, $b = 7$ oraz $\cos 120^\circ = -\frac{1}{2}$'
    why: 'Znamy dwa boki i kąt zawarty między nimi, więc twierdzenie cosinusów od razu wyznacza kwadrat trzeciego boku.'
  - label: Krok 2 – Podstawienie danych liczbowych
    eq: 'c^2 = 8^2 + 7^2 - 2 \cdot 8 \cdot 7 \cdot \left(-\frac{1}{2}\right)'
    op: 'Wykonujemy potęgowania ($8^2 = 64$, $7^2 = 49$) oraz mnożenie $-2 \cdot \left(-\frac{1}{2}\right) = +1$'
    why: 'Iloczyn dwóch liczb ujemnych daje znak plus – bok naprzeciw kąta rozwartego musi być dłuższy niż w trójkącie prostokątnym.'
  - eq: 'c^2 = 64 + 49 + 56'
    op: 'Dodajemy trzy otrzymane liczby'
    why: 'Suma $64 + 49 + 56$ jest dokładnym kwadratem liczby całkowitej.'
  - eq: 'c^2 = 169'
    op: 'Wyciągamy pierwiastek kwadratowy, pamiętając, że długość boku $c$ jest dodatnia'
    why: 'Liczba $169$ równa się $13^2$, więc dodatnie rozwiązanie to $13$.'
  - eq: 'c = 13\text{ cm}'
    op: 'Stosujemy twierdzenie sinusów dla pary $(c,\, \gamma)$, aby obliczyć promień $R$'
    why: 'Znamy już bok $c = 13$ oraz kąt naprzeciw tego boku $\gamma = 120^\circ$.'
  - label: Krok 3 – Wyznaczenie promienia okręgu opisanego R
    eq: '2R = \frac{c}{\sin 120^\circ}'
    op: 'Podstawiamy $c = 13$ oraz $\sin 120^\circ = \frac{\sqrt{3}}{2}$'
    why: 'Sinus kąta rozwartego $120^\circ$ jest dodatni i równy $\sin 60^\circ$.'
  - eq: '2R = \frac{13}{\frac{\sqrt{3}}{2}}'
    op: 'Zamieniamy dzielenie przez $\frac{\sqrt{3}}{2}$ na mnożenie przez odwrotność $\frac{2}{\sqrt{3}}$'
    why: 'Pozbywamy się ułamka piętrowego po prawej stronie.'
  - eq: '2R = \frac{26}{\sqrt{3}}'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Wyznaczamy promień $R$ z równania na średnicę $2R$.'
  - eq: 'R = \frac{13}{\sqrt{3}}'
    op: 'Usuwamy niewymierność z mianownika, mnożąc licznik i mianownik przez $\sqrt{3}$'
    why: 'Zapisujemy promień w standardowej postaci z wymiernym mianownikiem.'
  - label: Krok 4 – Ostateczna wartość promienia R
    eq: 'R = \frac{13\sqrt{3}}{3}\text{ cm}'
    note: 'Wartość przybliżona promienia wynosi $R \approx 7{,}51\text{ cm}$, a średnica (z dokładnej postaci $\frac{26\sqrt{3}}{3}$) wynosi $2R \approx 15{,}01\text{ cm}$, więc jest większa od najdłuższego boku $13\text{ cm}$ – warunek geometryczny jest spełniony.'
result: 'Bok $\lvert AB \rvert$ ma długość $13\text{ cm}$, a promień okręgu opisanego wynosi $R = \frac{13\sqrt{3}}{3}\text{ cm}$.'
```

```reveal
title: 'Zadanie 2: Twierdzenie odwrotne do Pitagorasa i własności trójkąta'
prompt: 'Dane są długości trzech boków trójkąta: $a = 8\text{ cm}$, $b = 15\text{ cm}$ oraz $c = 17\text{ cm}$. Rozstrzygnij, czy ten trójkąt jest ostrokątny, prostokątny czy rozwartokątny, a następnie oblicz jego pole oraz promień okręgu opisanego na tym trójkącie.'
hint: 'Sprawdź najpierw nierówność trójkąta, a potem porównaj sumę kwadratów dwóch krótszych boków $a^2 + b^2$ z kwadratem najdłuższego boku $c^2$. Jeśli okaże się, że trójkąt jest prostokątny, pole i promień okręgu opisanego obliczysz w jednym kroku.'
steps:
  - label: Krok 1 – Sprawdzenie nierówności trójkąta i sumy kwadratów krótszych boków
    text: 'Najdłuższym bokiem jest $c = 17\text{ cm}$. Ponieważ suma dwóch krótszych boków $8 + 15 = 23$ jest większa od $17$, taki trójkąt istnieje. Porównujemy teraz $a^2 + b^2$ oraz $c^2$.'
    eq: 'a^2 + b^2 = 8^2 + 15^2'
    op: 'Obliczamy kwadraty $8^2 = 64$ i $15^2 = 225$, a następnie je dodajemy'
    why: 'Wyznaczamy dokładną wartość sumy kwadratów dwóch krótszych boków.'
  - eq: 'a^2 + b^2 = 289'
    op: 'Obliczamy kwadrat najdłuższego boku $c = 17$'
    why: 'Chcemy porównać sumę $a^2 + b^2$ z wartością $c^2$.'
  - eq: 'c^2 = 17^2'
    op: 'Obliczamy $17 \cdot 17 = 289$'
    why: 'Oba wyrażenia można teraz bezpośrednio porównać.'
  - eq: 'c^2 = 289'
    op: 'Zestawiamy oba wyniki ($a^2 + b^2 = 289 = c^2$) i powołujemy się na twierdzenie odwrotne do twierdzenia Pitagorasa'
    why: 'Ponieważ zachodzi ścisła równość $a^2 + b^2 = c^2$, kąt leżący naprzeciw boku $c = 17\text{ cm}$ ma miarę $90^\circ$.'
  - label: Krok 2 – Wniosek o rodzaju trójkąta i wzór na pole
    text: 'Trójkąt jest prostokątny o przyprostokątnych $a = 8\text{ cm}$ i $b = 15\text{ cm}$ oraz przeciwprostokątnej $c = 17\text{ cm}$.'
    eq: 'P = \frac{1}{2} \cdot 8 \cdot 15'
    op: 'Wykonujemy mnożenie $\frac{1}{2} \cdot 8 = 4$ oraz $4 \cdot 15$'
    why: 'W trójkącie prostokątnym dwie przyprostokątne tworzą parę podstawy i wysokości.'
  - eq: 'P = 60\text{ cm}^2'
    op: 'Wyznaczamy promień okręgu opisanego z własności przeciwprostokątnej (lub z twierdzenia sinusów)'
    why: 'W trójkącie prostokątnym przeciwprostokątna jest średnicą okręgu opisanego, co potwierdza także twierdzenie sinusów: $2R = \frac{17}{\sin 90^\circ} = 17$.'
  - label: Krok 3 – Wyznaczenie promienia okręgu opisanego R
    eq: 'R = \frac{17}{2}'
    op: 'Zapisujemy ułamek w postaci dziesiętnej'
    why: 'Dzielenie $17$ przez $2$ daje dokładną liczbę $8{,}5$.'
  - eq: 'R = 8{,}5\text{ cm}'
    note: 'Zauważ, jak twierdzenie odwrotne do Pitagorasa znacząco uprościło zarówno obliczenie pola, jak i wyznaczenie promienia $R$.'
result: 'Trójkąt jest prostokątny (kąt prosty leży naprzeciw boku $17\text{ cm}$), jego pole wynosi $60\text{ cm}^2$, a promień okręgu opisanego jest równy $8{,}5\text{ cm}$.'
```

```reveal
title: 'Zadanie 3: Przypadek dwóch możliwych kątów w twierdzeniu sinusów'
prompt: 'W trójkącie $\triangle ABC$ dane są długości boków $\lvert AB \rvert = 6\sqrt{3}$ oraz $\lvert BC \rvert = 6$, a także miara kąta $\angle BAC = 30^\circ$. Wyznacz wszystkie możliwe miary kąta $\angle ACB$.'
hint: 'Oznacz $\gamma = \angle ACB$ (ten kąt leży naprzeciw boku $\lvert AB \rvert = 6\sqrt{3}$). Wyznacz $\sin\gamma$ z twierdzenia sinusów, a potem koniecznie sprawdź oba kąty z przedziału $(0^\circ;\, 180^\circ)$ – ostry i rozwarty – czy z kątem $30^\circ$ tworzą poprawny trójkąt.'
steps:
  - label: Krok 1 – Ułożenie proporcji z twierdzenia sinusów
    text: 'Oznaczamy $c = \lvert AB \rvert = 6\sqrt{3}$, $a = \lvert BC \rvert = 6$, $\alpha = \angle BAC = 30^\circ$ oraz szukany kąt $\gamma = \angle ACB$.'
    eq: '\frac{c}{\sin\gamma} = \frac{a}{\sin\alpha}'
    op: 'Podstawiamy $c = 6\sqrt{3}$, $a = 6$ oraz $\sin 30^\circ = \frac{1}{2}$'
    why: 'Otrzymujemy równanie z jedną niewiadomą $\sin\gamma$.'
  - label: Krok 2 – Podstawienie danych do proporcji
    eq: '\frac{6\sqrt{3}}{\sin\gamma} = \frac{6}{\frac{1}{2}}'
    op: 'Obliczamy prawą stronę ($\frac{6}{1/2} = 6 \cdot 2 = 12$)'
    why: 'Dzielenie przez $\frac{1}{2}$ to mnożenie przez $2$.'
  - eq: '\frac{6\sqrt{3}}{\sin\gamma} = 12'
    op: 'Mnożymy obie strony przez $\sin\gamma$ i dzielimy przez $12$'
    why: 'Izolujemy $\sin\gamma$ po lewej stronie równania.'
  - eq: '\sin\gamma = \frac{6\sqrt{3}}{12}'
    op: 'Skracamy ułamek przez $6$'
    why: 'Otrzymujemy standardową wartość tablicową $\frac{\sqrt{3}}{2}$.'
  - label: Krok 3 – Wyznaczenie wartości sin γ
    eq: '\sin\gamma = \frac{\sqrt{3}}{2}'
    op: 'Wypisujemy WSZYSTKIE kąty z przedziału $(0^\circ;\, 180^\circ)$ spełniające równanie $\sin\gamma = \frac{\sqrt{3}}{2}$'
    why: 'W przedziale kątów trójkąta sinus przyjmuje wartość $\frac{\sqrt{3}}{2}$ dwukrotnie: dla kąta ostrego $60^\circ$ oraz dla kąta rozwartego $180^\circ - 60^\circ = 120^\circ$.'
  - label: Krok 4 – Weryfikacja obu kandydatów na kąt trójkąta
    eq: '\gamma_1 = 60^\circ \qquad \text{lub} \qquad \gamma_2 = 120^\circ'
    op: 'Sprawdzamy trzeci kąt $\beta = 180^\circ - \alpha - \gamma$ w obu przypadkach'
    why: 'Kandydat na kąt trójkąta jest dopuszczalny wtedy i tylko wtedy, gdy trzeci kąt $\beta$ pozostaje dodatni.'
  - label: Krok 5 – Obliczenie trzeciego kąta dla obu wariantów
    eq: '\beta_1 = 180^\circ - 30^\circ - 60^\circ \qquad \text{oraz} \qquad \beta_2 = 180^\circ - 30^\circ - 120^\circ'
    op: 'Wykonujemy odejmowania'
    why: 'Sprawdzamy, czy obie różnice są ściśle dodatnie.'
  - label: Krok 6 – Sprawdzenie poprawności obu trójkątów
    eq: '\beta_1 = 90^\circ > 0^\circ \qquad \text{oraz} \qquad \beta_2 = 30^\circ > 0^\circ'
    note: 'W pierwszym wariancie powstaje trójkąt prostokątny o kątach $30^\circ, 60^\circ, 90^\circ$ i przeciwprostokątnej $\lvert AC \rvert = \frac{6}{\sin 30^\circ} = 12$. W drugim wariancie powstaje trójkąt równoramienny o kątach $30^\circ, 30^\circ, 120^\circ$ i trzecim boku $\lvert AC \rvert = 6$. Oba trójkąty spełniają wszystkie warunki zadania!'
result: 'Kąt $\angle ACB$ może mieć miarę $60^\circ$ albo $120^\circ$ – oba przypadki są geometrycznie możliwe.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'W trójkącie $\triangle ABC$ dwa boki mają długości $a = 4$ oraz $b = 6$, a kąt zawarty między nimi wynosi $\gamma = 60^\circ$. Jaka jest długość trzeciego boku $c$?'
    options:
      - text: '$2\sqrt{13}$'
        feedback: 'Obliczono $4^2 + 6^2 = 52$, jakby kąt $\gamma$ wynosił $90^\circ$. Dla kąta ostrego $60^\circ$ trzeba odjąć wyraz $2ab\cos 60^\circ = 24$.'
      - text: '$2\sqrt{19}$'
        feedback: 'Dodano $24$ zamiast odjąć! Wartość $\cos 60^\circ = \frac{1}{2}$ jest dodatnia, więc człon $-2ab\cos 60^\circ$ zmniejsza kwadrat trzeciego boku.'
      - text: '$2\sqrt{7}$'
        correct: true
      - text: '$4\sqrt{7}$'
        feedback: 'Sprawdź wyciąganie czynnika przed pierwiastek: $\sqrt{28} = \sqrt{4 \cdot 7} = 2\sqrt{7}$, a nie $4\sqrt{7}$.'
    explanation: |
      Stosujemy twierdzenie cosinusów dla boku $c$:

      $$
      c^2 = 4^2 + 6^2 - 2 \cdot 4 \cdot 6 \cdot \cos 60^\circ
      $$

      Podstawiamy $\cos 60^\circ = \frac{1}{2}$ oraz potęgi $4^2 = 16$ i $6^2 = 36$:

      $$
      c^2 = 16 + 36 - 24
      $$

      $$
      c^2 = 28
      $$

      Ponieważ $c > 0$, wyciągamy pierwiastek:

      $$
      c = \sqrt{28}
      $$

      Rozkładamy liczbę pod pierwiastkiem jako $4 \cdot 7$:

      $$
      c = 2\sqrt{7}
      $$
  - question: 'Trójkąt ma boki długości $7\text{ cm}$, $9\text{ cm}$ oraz $12\text{ cm}$. Jaki to trójkąt?'
    options:
      - text: 'Rozwartokątny'
        correct: true
      - text: 'Ostrokątny'
        feedback: 'Porównaj sumę kwadratów dwóch krótszych boków z kwadratem najdłuższego boku: $7^2 + 9^2 = 130$, a $12^2 = 144$. Ponieważ $130 < 144$, cosinus największego kąta jest ujemny.'
      - text: 'Prostokątny'
        feedback: 'Suma $7^2 + 9^2 = 49 + 81 = 130$ nie jest równa $12^2 = 144$, więc żaden kąt tego trójkąta nie jest prosty.'
      - text: 'Taki trójkąt nie istnieje.'
        feedback: 'Nierówność trójkąta jest spełniona: suma dwóch krótszych boków $7 + 9 = 16$ jest większa od najdłuższego boku $12$.'
    explanation: |
      Najdłuższym bokiem jest $c = 12\text{ cm}$. Sprawdzamy nierówność trójkąta ($7 + 9 = 16 > 12$), a następnie obliczamy $a^2 + b^2$ oraz $c^2$:

      $$
      7^2 + 9^2 = 49 + 81
      $$

      $$
      a^2 + b^2 = 130
      $$

      $$
      12^2 = 144
      $$

      Ponieważ $7^2 + 9^2 < 12^2$, cosinus kąta leżącego naprzeciw boku $12\text{ cm}$ jest ujemny, więc ten kąt jest rozwarty.
  - question: 'W trójkącie $\triangle ABC$ bok $\lvert BC \rvert = 10\text{ cm}$ leży naprzeciw kąta $\angle BAC = 150^\circ$. Ile wynosi promień $R$ okręgu opisanego na tym trójkącie?'
    options:
      - text: '$5\text{ cm}$'
        feedback: 'Zapomniano o dwójce we wzorze $\frac{a}{\sin\alpha} = 2R$ albo przyjęto błędnie $\sin 150^\circ = 1$. Pamiętaj, że $\sin 150^\circ = \frac{1}{2}$.'
      - text: '$20\text{ cm}$'
        feedback: 'Liczba $20\text{ cm}$ to średnica $2R$ okręgu opisanego! Pytanie dotyczy promienia $R$, który jest połową średnicy.'
      - text: '$\frac{10\sqrt{3}}{3}\text{ cm}$'
        feedback: 'Użyto $\frac{\sqrt{3}}{2}$ (czyli $\sin 120^\circ$) zamiast $\sin 150^\circ = \sin 30^\circ = \frac{1}{2}$.'
      - text: '$10\text{ cm}$'
        correct: true
    explanation: |
      Ze wzoru redukcyjnego $\sin 150^\circ$ jest równy $\sin(180^\circ - 30^\circ)$, czyli $\sin 30^\circ = \frac{1}{2}$. Z twierdzenia sinusów zapisujemy:

      $$
      2R = \frac{10}{\sin 150^\circ}
      $$

      Podstawiamy wartość $\sin 150^\circ = \frac{1}{2}$:

      $$
      2R = \frac{10}{\frac{1}{2}}
      $$

      Zamieniamy dzielenie przez $\frac{1}{2}$ na mnożenie przez $2$:

      $$
      2R = 20\text{ cm}
      $$

      Dzielimy obie strony przez $2$:

      $$
      R = 10\text{ cm}
      $$
  - question: 'Które z poniższych zestawów danych pozwala w JEDNYM kroku wyznaczyć kąt $\alpha$ za pomocą twierdzenia cosinusów?'
    options:
      - text: 'Bok $a = 8$ oraz promień okręgu opisanego $R = 5$.'
        feedback: 'Bok i promień okręgu opisanego wiąże twierdzenie sinusów ($\sin\alpha = \frac{a}{2R}$), a nie twierdzenie cosinusów.'
      - text: 'Wszystkie trzy boki trójkąta: $a = 6$, $b = 7$, $c = 8$.'
        correct: true
      - text: 'Bok $a = 10$ oraz miary dwóch pozostałych kątów $\beta = 50^\circ$ i $\gamma = 70^\circ$.'
        feedback: 'Gdy znasz dwa kąty, trzeci kąt wyznaczasz bezpośrednio z sumy kątów trójkąta ($180^\circ - 50^\circ - 70^\circ$), bez twierdzenia cosinusów.'
      - text: 'Dwa boki $a = 5$, $b = 9$ oraz kąt $\beta = 40^\circ$ naprzeciw boku $b$.'
        feedback: 'Kąt $\beta$ nie leży między bokami $a$ i $b$, lecz naprzeciw boku $b$ – tutaj najprościej użyć twierdzenia sinusów, aby wyznaczyć $\sin\alpha$.'
    explanation: |
      Przekształcone twierdzenie cosinusów dla kąta $\alpha$ ma postać:

      $$
      \cos\alpha = \frac{b^2 + c^2 - a^2}{2bc}
      $$

      Wystarczy więc znać długości wszystkich trzech boków $a, b, c$, aby jednoznacznie wyznaczyć $\cos\alpha$, a stąd miarę kąta $\alpha$.
```

## Podsumowanie

- **Twierdzenie cosinusów** ($c^2 = a^2 + b^2 - 2ab\cos\gamma$) uogólnia twierdzenie Pitagorasa na dowolny trójkąt: pozwala obliczyć trzeci bok z dwóch boków i kąta między nimi oraz jednoznacznie wyznaczyć cosinus dowolnego kąta z trzech znanych boków.
- **Twierdzenie odwrotne do twierdzenia Pitagorasa** gwarantuje, że jeśli $a^2 + b^2 = c^2$, to kąt naprzeciw boku $c$ jest prosty; w ogólności dla najdłuższego boku $c$ znak różnicy $a^2 + b^2 - c^2$ rozstrzyga, czy trójkąt jest ostrokątny ($>$), prostokątny ($=$) czy rozwartokątny ($<$).
- **Twierdzenie sinusów** ($\frac{a}{\sin\alpha} = \frac{b}{\sin\beta} = \frac{c}{\sin\gamma} = 2R$) łączy pary „bok – kąt naprzeciw” z podwojonym promieniem okręgu opisanego na trójkącie.
- Podczas wyznaczania nieznanego kąta z twierdzenia sinusów zawsze sprawdzaj **oba kąty** z przedziału $(0^\circ;\, 180^\circ)$ dające tę samą wartość sinusa (kąt ostry $\gamma$ i kąt rozwarty $180^\circ - \gamma$), bo zadanie może dopuszczać dwa różne trójkąty.
- Dobór narzędzia wynika z danych: dwa boki i kąt między nimi albo trzy boki kierują do twierdzenia cosinusów, natomiast znana para „bok – kąt naprzeciw” lub promień $R$ kierują do twierdzenia sinusów.
