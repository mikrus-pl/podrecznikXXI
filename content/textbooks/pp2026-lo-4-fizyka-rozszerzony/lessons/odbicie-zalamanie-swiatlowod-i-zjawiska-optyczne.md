---
title: 'Prawo odbicia i załamania, całkowite wewnętrzne odbicie, światłowód i zjawiska optyczne'
requirements: ["X.4", "X.6", "X.7", "X.17", "X.18.d", "X.18.e"]
minutes: 50
status: recenzja
goals:
  - zastosujesz prawo odbicia i prawo załamania Snelliusa do wyznaczania biegu promieni, prędkości i długości fali światła w ośrodkach,
  - wyznaczysz kąt graniczny całkowitego wewnętrznego odbicia oraz maksymalny kąt wprowadzenia światła do światłowodu,
  - zaplanujesz i opracujesz pomiar współczynnika załamania szkła z kąta granicznego wraz z oszacowaniem niepewności pomiarowej,
  - wyjaśnisz dyspersję światła białego, rozpraszanie w atmosferze oraz powstawanie tęczy, mirażu i zjawiska halo.
keywords:
  - prawo odbicia
  - prawo załamania Snelliusa
  - współczynnik załamania światła
  - całkowite wewnętrzne odbicie
  - kąt graniczny
  - światłowód
  - dyspersja światła
  - rozpraszanie Rayleigha
  - tęcza, miraż i halo
---

## Jak cienkie włókno ze szkła prowadzi światło po zakrętach i dlaczego zachodzące Słońce czerwienieje?

Spójrz na łyżeczkę zanurzoną w szklance herbaty – przy powierzchni cieczy wydaje się wyraźnie złamana, choć w rzeczywistości pozostaje prosta. Za pozornym złamaniem łyżeczki stoi to samo zjawisko załamania światła, które – doprowadzone do granicy całkowitego wewnętrznego odbicia – sprawia, że światło laserowe uwięzione w szklanym włóknie cieńszym od ludzkiego włosa potrafi biec po zakrętach przez tysiące kilometrów oceanu, przesyłając dane internetowe niemal bez strat. A kiedy wieczorem wyjdziesz na zewnątrz, to samo światło słoneczne, które w południe maluje niebo na głęboki błękit, przy horyzoncie zabarwia tarczę Słońca i chmury na intensywną czerwień.

W tej lekcji opiszemy ilościowo wszystko, co dzieje się ze światłem na granicy ośrodków oraz podczas biegu przez atmosferę. Zaczniemy od prawa odbicia i prawa Snelliusa (wraz z żelazną zasadą stałości częstotliwości światła), przejdziemy przez całkowite wewnętrzne odbicie, geometrię światłowodu i dwa doświadczenia fizyczne, a na koniec wyjaśnimy dyspersję w pryzmacie, rozpraszanie Rayleigha oraz tęczę, miraże i halo.

```recap
title: Zanim zaczniesz – przypomnij sobie odbicie, załamanie i rozpraszanie światła
prompt: Jeśli chcesz odświeżyć podstawy biegu promieni na granicy ośrodków, działanie pryzmatu albo intuicyjny obraz światłowodu i barwy nieba, otwórz odpowiednią kartę.
tabs:
  - label: Prawo odbicia ze szkoły podstawowej
    text: 'Kąty padania i odbicia mierzymy zawsze względem **normalnej** (prostej prostopadłej do powierzchni w punkcie padania). Kąt odbicia równa się kątowi padania ($\alpha'' = \alpha$).'
    link: /lekcja/pp2025-sp-8-fizyka/prawo-odbicia
    linkLabel: Otwórz lekcję o prawie odbicia
  - label: Światło białe i pryzmat
    text: 'Światło białe jest mieszaniną fal o różnych długościach (od fioletu do czerwieni). W szklanym pryzmacie różne barwy załamują się pod lekko różnymi kątami, tworząc widmo ciągłe.'
    link: /lekcja/pp2025-sp-8-fizyka/rozszczepienie-swiatla
    linkLabel: Otwórz lekcję o rozszczepieniu światła
  - label: Całkowite wewnętrzne odbicie i światłowód
    text: 'Gdy światło wychodzi z ośrodka o mniejszej prędkości światła (np. ze szkła) do ośrodka o większej prędkości (np. powietrza) pod wystarczająco dużym kątem padania, przestaje przechodzić przez granicę i w $100\%$ się odbija.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/odbicie-zalamanie-i-swiatlowod
    linkLabel: Otwórz lekcję o światłowodzie (zakres podstawowy)
  - label: Rozpraszanie światła i barwa nieba
    text: 'Cząsteczki powietrza znacznie silniej rozpraszają krótkie fale (niebieskie i fioletowe) niż długie (czerwone). Dlatego niebo w dzień jest błękitne, a Słońce przy horyzoncie czerwone.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/rozpraszanie-swiatla
    linkLabel: Otwórz lekcję o rozpraszaniu światła
```

## Prawo odbicia, współczynnik załamania i prawo Snelliusa

Gdy wiązka światła pada na gładką granicę dwóch przezroczystych ośrodków (na przykład powietrza i szkła), ulega w punkcie padania jednoczesnemu **odbiciu** i **załamaniu** (część energii fali wraca do pierwszego ośrodka, a część przechodzi do drugiego). Wszystkie kąty w optyce geometrycznej mierzymy **zawsze od normalnej** – prostej prostopadłej do powierzchni granicznej w punkcie padania promienia (nigdy od samej powierzchni!).

### Prawo odbicia światła

1. Promień padający, promień odbity i normalna wystawiona w punkcie padania leżą w **jednej płaszczyźnie**.
2. **Kąt odbicia $\alpha'$ jest równy kątowi padania $\alpha$:**

$$
\alpha' = \alpha
$$

### Bezwzględny współczynnik załamania i stałość częstotliwości

W próżni światło rozchodzi się z maksymalną prędkością $c = 3{,}00 \cdot 10^8\ \text{m/s}$. W każdym ośrodku materialnym (powietrzu, wodzie, szkle, diamencie) fala elektromagnetyczna oddziałuje z elektronami atomów ośrodka, przez co jej efektywna prędkość fazowa $v$ jest mniejsza od $c$. Jak bardzo ośrodek „spowalnia” światło, opisuje bezwymiarowy **bezwzględny współczynnik załamania światła $n$**:

$$
n = \frac{c}{v} \ge 1
$$

Im większy współczynnik załamania $n$, tym **mniejsza prędkość światła** w tym ośrodku (mówimy, że ośrodek jest bardziej **gęsty optycznie**). Dla powietrza przyjmujemy zazwyczaj $n_{\text{pow}} \approx 1{,}00$ (ściślej $1{,}0003$), dla wody $n_{\text{w}} \approx 1{,}33$, dla zwykłego szkła $n_{\text{sz}} \approx 1{,}50\text{–}1{,}60$, a dla diamentu aż $n_{\text{d}} \approx 2{,}42$.

Zastanów się teraz, co dzieje się z parametrami fali świetlnej ($\lambda$, $v$ oraz $f$), gdy promień wchodzi z próżni (lub powietrza) do wody lub szkła:
- **Prędkość $v$ maleje** $n$-krotnie: $v = \frac{c}{n}$.
- **Częstotliwość $f$ pozostaje ŚCIŚLE STAŁA!** Dlaczego? Ponieważ na samej granicy ośrodków drgania pola elektrycznego w drugim ośrodku są wymuszane dokładnie w rytmie nadbiegającej fali z pierwszego ośrodka – granica nie potrafi ani wyprodukować dodatkowych grzbietów fali, ani żadnych usunąć.
- Skoro $v = \lambda f$, a $f = \text{const}$, to **długość fali $\lambda$ musi zmaleć dokładnie $n$-krotnie** (grzbiety fali po wejściu do wolniejszego ośrodka zbliżają się do siebie jak samochody wjeżdżające z pustej autostrady w korek!):

$$
\lambda = \frac{v}{f} = \frac{c}{n f} = \frac{\lambda_0}{n}
$$

gdzie $\lambda_0$ oznacza długość fali w próżni.

### Dlaczego fala skręca na granicy? Prawo Snelliusa

Wyobraź sobie szeroki front falowy (albo przednią oś samochodu na równej drodze) wjeżdżający ukośnie z asfaltu (ośrodek szybszy, $n_1$) na miękki piasek (ośrodek wolniejszy, $n_2 > n_1$). Koło, które jako pierwsze dotknie piasku, od razu zwalnia, podczas gdy drugie koło jeszcze przez chwilę jedzie szybko po asfalcie. W efekcie cały pojazd (i prostopadły do frontu promień światła) **skręca w stronę normalnej**! Ścisły związek między kątem padania $\alpha$ a kątem załamania $\beta$ wynika bezpośrednio z geometrii tego frontu falowego.

```recap
title: Narzędzie matematyczne – trygonometria kąta ostrego i kąty naprzemianległe
prompt: W prawie Snelliusa i w zadaniach z płytką równoległościenną lub światłowodem korzystamy z funkcji sinus, cosinus oraz własności kątów przy prostych równoległych.
tabs:
  - label: Sinus i cosinus kąta ostrego
    text: 'W trójkącie prostokątnym $\sin\alpha$ to stosunek przyprostokątnej naprzeciw kąta $\alpha$ do przeciwprostokątnej, a $\cos\alpha = \sin(90^\circ - \alpha)$ oraz $\sin^2\alpha + \cos^2\alpha = 1$. W przedziale $(0^\circ; 90^\circ)$ funkcja sinus jest ściśle rosnąca: większy kąt oznacza większy sinus.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Otwórz lekcję o sinusie, cosinusie i tangensie
  - label: Kąty przy prostych równoległych
    text: 'Gdy dwie normalne (np. na dwóch równoległych ściankach płytki szklanej) są równoległe, promień biegnący między nimi tworzy równe kąty naprzemianległe wewnętrzne.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/katy-i-przekatne-czworokatow
    linkLabel: Otwórz lekcję o kątach w geometrii
```

```callout
kind: definicja
title: Prawo załamania światła (prawo Snelliusa)
text: |
  1. Promień padający, promień załamany i normalna w punkcie padania leżą w **jednej płaszczyźnie**.
  2. Iloczyn współczynnika załamania ośrodka i sinusa kąta między promieniem a normalną jest taki sam po obu stronach granicy ośrodków:

  $$
  n_1 \sin\alpha = n_2 \sin\beta
  $$

  W postaci ilorazowej (dla $\alpha, \beta \neq 0^\circ$) prawo Snelliusa wiąże kąty bezpośrednio ze **względnym współczynnikiem załamania** ośrodka drugiego względem pierwszego $n_{2,1} = \frac{n_2}{n_1}$, a także z prędkościami i długościami fali w obu ośrodkach:

  $$
  \frac{\sin\alpha}{\sin\beta} = n_{2,1} = \frac{n_2}{n_1} = \frac{v_1}{v_2} = \frac{\lambda_1}{\lambda_2}
  $$

  **Kierunek ugięcia promienia:**
  - gdy światło przechodzi do ośrodka **gęstszego optycznie** ($n_2 > n_1$, mniejsza prędkość), to $\sin\beta < \sin\alpha$, czyli **$\beta < \alpha$** (promień załamuje się **ku normalnej**),
  - gdy światło przechodzi do ośrodka **rzadszego optycznie** ($n_2 < n_1$, większa prędkość), to $\sin\beta > \sin\alpha$, czyli **$\beta > \alpha$** (promień załamuje się **od normalnej**),
  - przy padaniu prostopadłym ($\alpha = 0^\circ$) mamy $\beta = 0^\circ$ – kierunek promienia nie ulega zmianie, ale prędkość $v$ i długość fali $\lambda$ nadal się zmieniają!
```

## Całkowite wewnętrzne odbicie, kąt graniczny i światłowód

Przyjrzyjmy się teraz wyjątkowej sytuacji, gdy światło biegnie z ośrodka **gęstszego optycznie** (np. szkła lub wody, $n_1$) do ośrodka **rzadszego optycznie** (np. powietrza, $n_2 < n_1$). Ponieważ $n_1 > n_2$, z prawa Snelliusa wynika $\sin\beta = \frac{n_1}{n_2}\sin\alpha > \sin\alpha$, czyli kąt załamania $\beta$ jest zawsze większy od kąta padania $\alpha$ i rośnie szybciej od niego!

Gdy stopniowo zwiększasz kąt padania $\alpha$, w pewnej chwili kąt załamania osiąga swoją maksymalną możliwą wartość $\beta = 90^\circ$ – promień załamany kładzie się dokładnie wzdłuż granicy ośrodków. Kąt padania odpowiadający tej granicznej sytuacji nazywamy **kątem granicznym $\alpha_{\text{gr}}$**. Podstawmy $\alpha = \alpha_{\text{gr}}$ oraz $\beta = 90^\circ$ (pamiętając, że $\sin 90^\circ = 1$) do prawa Snelliusa:

$$
n_1 \sin\alpha_{\text{gr}} = n_2 \sin 90^\circ = n_2 \implies \sin\alpha_{\text{gr}} = \frac{n_2}{n_1}
$$

A co się stanie, jeśli kąt padania będzie jeszcze większy ($\alpha > \alpha_{\text{gr}}$)? Wtedy ze wzoru Snelliusa wynikałoby $\sin\beta = \frac{n_1}{n_2}\sin\alpha > 1$, a żadna liczba rzeczywista $\beta$ nie ma sinusa większego od jedności! Brak rozwiązania dla $\beta$ oznacza fizycznie, że **promień załamany w ogóle nie powstaje** – cała energia fali ($100\%$) odbija się z powrotem do pierwszego ośrodka zgodnie z prawem odbicia ($\alpha' = \alpha$). Zjawisko takie nazywamy **całkowitym wewnętrznym odbiciem**.

```callout
kind: zapamietaj
title: Dwa konieczne warunki całkowitego wewnętrznego odbicia (CWO)
text: |
  Aby na granicy ośrodków zaszło całkowite wewnętrzne odbicie, muszą być spełnione **jednocześnie oba warunki**:
  1. Światło musi biec z ośrodka o **większym** współczynniku załamania do ośrodka o **mniejszym** współczynniku załamania: **$n_1 > n_2$** (np. ze szkła do powietrza albo z rdzenia do płaszcza światłowodu – nigdy odwrotnie!).
  2. Kąt padania $\alpha$ (mierzony od normalnej!) musi być większy od kąta granicznego: **$\alpha > \alpha_{\text{gr}}$**, gdzie $\sin\alpha_{\text{gr}} = \frac{n_2}{n_1}$.
```

### Jak zbudowany jest i jak działa światłowód?

**Światłowód** to cienkie, elastyczne włókno ze szkła kwarcowego (lub tworzywa) o budowie warstwowej:
- **rdzeń** – wewnętrzny cylinder o **większym** współczynniku załamania $n_1$ (np. $n_1 = 1{,}49$), w którym rozchodzi się impuls świetlny,
- **płaszcz** – warstwa szklana otaczająca rdzeń o nieco **mniejszym** współczynniku załamania $n_2 < n_1$ (np. $n_2 = 1{,}40$),
- **osłona ochronna** – zewnętrzna warstwa z tworzywa chroniąca włókno przed uszkodzeniami mechanicznymi i pochłaniająca ewentualne światło uciekające z płaszcza.

Światło wprowadzone w płaskie czoło prostoliniowego odcinka rdzenia (prostopadłe do osi włókna) pod niezbyt dużym kątem wejścia $\theta$ – mierzonym względem osi światłowodu, czyli normalnej do jego czoła – załamuje się do wnętrza rdzenia i trafia na boczną granicę **rdzeń–płaszcz** pod dużym kątem padania $\varphi$ (mierzonym od normalnej do ścianki bocznej). Dopóki $\varphi > \varphi_{\text{gr}}$ (gdzie $\sin\varphi_{\text{gr}} = \frac{n_2}{n_1}$), przy każdym odbiciu od granicy rdzeń–płaszcz zachodzi **całkowite wewnętrzne odbicie** bez żadnych strat odbiciowych – dzięki temu wiązka podąża zygzakiem także przez łagodnie zakrzywione włókno (dopóki nie zegniemy go zbyt ciasno, bo ostre zgięcie zmniejsza lokalny kąt padania $\varphi$ poniżej $\varphi_{\text{gr}}$). Rola płaszcza jest kluczowa: izoluje optycznie granicę odbicia od brudu, wilgoci i zarysowań z zewnątrz.

Przetestuj w symulacji, co dzieje się z promieniem laserowym w światłowodzie przy zmianie kąta wejścia $\theta$.

```scene
experiment: 'Znajdź najmniejszy kąt padania, przy którym promień pozostaje we włóknie. Od której prostej mierzysz ten kąt?'
model: fizyka/swiatlowod
title: Promień w światłowodzie
caption: 'Odcinek światłowodu w ogromnym powiększeniu: rdzeń (n = 1,49), płaszcz (n = 1,40) i osłona, która pochłania światło. Grubość włókna jest przesadzona względem jego długości. Kąt padania φ mierzymy od normalnej do granicy rdzeń–płaszcz.'
height: 460
params: { tryb: swiatlowod }
controls:
  - { id: kat, label: 'Kąt wejścia θ', type: slider, min: 0, max: 60, step: 1, value: 15, unit: "°" }
steps:
  - title: Wzdłuż osi
    text: 'Laser świeci dokładnie wzdłuż osi włókna. Światło biegnie prosto i całe dociera do końca.'
    focus: promien
    state: { kat: 0 }
  - title: Pod niewielkim kątem
    text: 'Światło wpada pod kątem 15°. Na czole rdzenia załamuje się, a potem trafia na granicę z płaszczem pod kątem około 80°. To więcej niż kąt graniczny (70°), więc odbija się w całości – i tak przy każdym odbiciu.'
    focus: rdzen
    state: { kat: 15 }
  - title: Po co płaszcz?
    text: 'Gdyby rdzeń graniczył wprost z powietrzem, każdy brud, rysa czy dotknięcie palcem psułyby odbicie i wypuszczały światło. Płaszcz chroni granicę, na której zachodzi całkowite odbicie.'
    focus: plaszcz
    state: { kat: 15 }
  - title: Za duży kąt
    text: 'Przy kącie wejścia 40° światło trafia na granicę z płaszczem pod kątem około 64°, mniejszym od granicznego. Przy każdym odbiciu większość światła ucieka do płaszcza i ginie w osłonie. Do końca włókna prawie nic nie dociera.'
    focus: wyciek
    state: { kat: 40 }
  - title: Twoja kolej
    text: 'Znajdź suwakiem największy kąt wejścia, przy którym całe światło dociera do końca włókna.'
    state: { kat: 20 }
parts:
  - id: laser
    name: Laser
    text: 'Źródło wąskiej wiązki światła. W telekomunikacji to laser podczerwieni, który miga miliardy razy na sekundę.'
  - id: rdzen
    name: Rdzeń
    text: 'Środek włókna. Tu biegnie światło. Prędkość światła jest w nim nieco mniejsza niż w płaszczu.'
  - id: plaszcz
    name: Płaszcz
    text: 'Warstwa wokół rdzenia, w której światło jest trochę szybsze. Na granicy rdzenia i płaszcza zachodzi całkowite wewnętrzne odbicie.'
  - id: oslona
    name: Osłona
    text: 'Zewnętrzna warstwa z tworzywa. Chroni włókno przed zgięciem i uszkodzeniem i pochłania światło, które uciekło z rdzenia.'
  - id: promien
    name: Promień światła
    text: 'Biegnie zygzakiem, odbijając się od granicy rdzeń–płaszcz.'
  - id: wyciek
    name: Światło uciekające do płaszcza
    text: 'Gdy kąt padania jest mniejszy od granicznego, przy każdym odbiciu część światła przechodzi do płaszcza.'
  - id: koniec
    name: Koniec włókna
    text: 'Pokazuje, jaka część światła dotarła do końca.'
```

**Sprawdź na modelu.** Znajdź granicę, przy której światło przestaje być prowadzone w rdzeniu. Zwróć uwagę, względem której prostej mierzony jest każdy z kątów.

Całkowite wewnętrzne odbicie jest także najwygodniejszą i najdokładniejszą metodą laboratoryjnego wyznaczania współczynnika załamania szkła lub tworzywa (pleksi). Zanim zaplanujemy opracowanie wyników takiego doświadczenia, przypomnij sobie reguły szacowania niepewności pomiarowej.

```recap
title: Narzędzie laboratoryjne – niepewności pomiarowe i zaokrąglanie wyniku
prompt: W pomiarze współczynnika załamania z kąta granicznego niepewność kąta Δα przenosi się na niepewność wyznaczonego współczynnika Δn. Przypomnij sobie metodę wartości skrajnych i zapis wyniku.
tabs:
  - label: Niepewność pomiaru bezpośredniego i złożonego
    text: 'Dla pomiaru pojedynczego przyrządem z podziałką (np. tarczą kątową co $1^\circ$) przyjmujemy niepewność $\Delta\alpha = 1^\circ$. Niepewność wielkości wyliczanej ze wzoru $n(\alpha)$ wyznaczamy metodą wartości skrajnych: $\Delta n = \frac{n_{\max} - n_{\min}}{2}$, zaokrąglając $\Delta n$ w górę do $1\text{–}2$ cyfr znaczących i dopasowując miejsca po przecinku wyniku $n$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: Otwórz lekcję o niepewnościach pomiarowych
  - label: Wiarygodność i powtarzanie pomiarów
    text: 'Powtarzanie odczytu kilka razy (np. po obu stronach normalnej) pozwala wychwycić błąd systematyczny przesunięcia zera na tarczy i zmniejszyć wpływ błędów przypadkowych.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-i-3
    linkLabel: Otwórz lekcję o wiarygodności wyników
```

```callout
kind: doswiadczenie
title: 'Doświadczenie 1: Wyznaczanie współczynnika załamania szkła lub pleksi z pomiaru kąta granicznego'
text: |
  - **Cel doświadczenia:** wyznaczenie bezwzględnego współczynnika załamania $n$ przezroczystego półwalca szklanego (lub z pleksi) na podstawie pomiaru kąta granicznego $\alpha_{\text{gr}}$ na granicy materiał–powietrze oraz oszacowanie niepewności pomiarowej $\Delta n$.
  - **Układ pomiarowy:** półwalec optyczny ze szkła lub pleksi, tarcza kątowa Hartla (lub drukowany kątomierz kołowy o rozdzielczości działki $1^\circ$), źródło wąskiej wiązki światła (wskaźnik laserowy klasy 2 o mocy $< 1\ \text{mW}$ lub szczelinowa lampa optyczna).
  - **Dlaczego półwalec?** Ustawiamy półwalec tak, aby środek jego płaskiej ściany leżał dokładnie w środku tarczy kątowej. Gdy kierujemy promień od strony **zakrzywionej** ściany prosto w środek płaskiej ściany, promień biegnie wzdłuż promienia koła – pada na powierzchnię walcową **prostopadle** ($\alpha_0 = 0^\circ$) i **nie ulega załamaniu na wejściu**! Dzięki temu kąt odczytany na tarczy jest bezpośrednio kątem padania $\alpha$ na płaskiej granicy szkło–powietrze.
  - **Zmienne i przebieg (z zasadami BHP):** **BHP:** nigdy nie kieruj wiązki lasera w stronę oczu ani w stronę lustrzanych powierzchni odbijających na wysokości wzroku; obserwuj bieg wiązki wyłącznie z góry na matowej tarczy. Obracaj tarczę (zwiększając kąt padania $\alpha$ od $0^\circ$), obserwując promień załamany wychodzący do powietrza oraz rosnącą jasność promienia odbitego wewnątrz półwalca. Uchwyć moment, w którym promień załamany ślizga się po płaskiej ściance ($\beta = 90^\circ$) i dokładnie znika – odczytaj kąt $\alpha_{\text{gr}}$ z obu stron normalnej (np. po lewej i po prawej), uśredniając wynik w celu wyeliminowania błędu ustawienia zera.
  - **Opracowanie wyników i niepewność:** przyjmując $n_{\text{pow}} = 1{,}00$, obliczamy $n = \frac{1}{\sin\alpha_{\text{gr}}}$. Jeśli niepewność odczytu kąta wynosi $\Delta\alpha = 1^\circ$, to ze względu na to, że $\sin\alpha$ rośnie z kątem, wartości skrajne wynoszą $n_{\max} = \frac{1}{\sin(\alpha_{\text{gr}} - \Delta\alpha)}$ oraz $n_{\min} = \frac{1}{\sin(\alpha_{\text{gr}} + \Delta\alpha)}$, a niepewność $\Delta n = \frac{n_{\max} - n_{\min}}{2}$. Końcowy wynik zapisujemy w postaci $n \pm \Delta n$ (np. dla szkła kronowego ok. $1{,}52 \pm 0{,}03$).
```

## Widmo światła białego, dyspersja, rozpraszanie i zjawiska optyczne w przyrodzie

Światło białe (na przykład słoneczne) nie jest jedną falą o jednej długości – to mieszanina fal elektromagnetycznych o ciągłym widmie długości fali od ok. **$380\ \text{nm}$ (barwa fioletowa)** przez niebieską, zieloną, żółtą i pomarańczową aż po ok. **$750\ \text{nm}$ (barwa czerwona)**.

### Dyspersja światła w pryzmacie

W próżni wszystkie barwy światła biegną z identyczną prędkością $c = 3{,}00 \cdot 10^8\ \text{m/s}$. Jednak w ośrodkach materialnych (szkle, wodzie, kwarcu) prędkość światła, a tym samym współczynnik załamania $n(\lambda)$, zależy nieznacznie od długości fali – zjawisko to nazywamy **dyspersją światła**. W typowych materiałach przezroczystych (dyspersja normalna) współczynnik załamania rośnie wraz ze skracaniem długości fali:

$$
n_{\text{fiolet}} > n_{\text{niebieski}} > n_{\text{zielony}} > n_{\text{żółty}} > n_{\text{czerwony}}
$$

Gdy wąska wiązka światła białego przechodzi przez szklany pryzmat, załamuje się dwukrotnie (na ściance wejściowej i wyjściowej) w stronę podstawy pryzmatu. Ponieważ światło **fioletowe** ma największy współczynnik załamania, zwalnia w szkle najbardziej i **odchyla się najsilniej** od pierwotnego kierunku, podczas gdy światło **czerwone** odchyla się **najsłabiej**. W rezultacie za pryzmatem wiązka rozszczepia się na barwne widmo ciągłe.

### Rozpraszanie światła: błękit nieba, czerwony zachód i białe chmury

Gdy światło słoneczne przechodzi przez ziemską atmosferę, napotyka miliardy cząsteczek azotu ($\text{N}_2$) i tlenu ($\text{O}_2$), których rozmiary (ok. $0{,}3\ \text{nm}$) są ponad tysiąc razy mniejsze od długości fali światła widzialnego. Pole elektryczne fali wprawia elektrony tych cząsteczek w drgania wymuszone, a drgające ładunki wypromieniowują falę ponownie we wszystkich kierunkach – zachodzi **rozpraszanie Rayleigha**.

Natężenie światła rozproszonego w rozpraszaniu Rayleigha zależy niezwykle gwałtownie od długości fali – jest **odwrotnie proporcjonalne do czwartej potęgi długości fali**:

$$
I_{\text{rozpr}} \propto \frac{1}{\lambda^4}
$$

Porównajmy światło niebieskie ($\lambda_{\text{nieb}} \approx 450\ \text{nm}$) ze światłem czerwonym ($\lambda_{\text{cz}} \approx 680\ \text{nm}$): stosunek długości fal wynosi $\frac{680}{450} \approx 1{,}51$, ale stosunek natężeń światła rozproszonego to już $(1{,}51)^4 \approx 5{,}2$ (a dla skrajnego fioletu względem czerwieni aż ok. $10$-krotnie więcej!). Wynikają z tego dwa znane wszystkim obrazy:
- **Błękitne niebo w dzień:** gdy patrzysz w dowolny punkt nieba z dala od tarczy Słońca, do oka dociera światło rozproszone przez powietrze, zdominowane przez najkrótsze fale (niebieskie i fioletowe; oko ludzkie jest słabiej czułe na fiolet, więc widzimy intensywny błękit).
- **Czerwone i pomarańczowe zachody (oraz wschody) Słońca:** gdy Słońce znajduje się nisko nad horyzontem, jego promienie przebywają w atmosferze drogę wielokrotnie dłuższą niż w południe. Po drodze niemal cała składowa niebieska i zielona zostaje rozproszona na boki, więc wprost do obserwatora docierają głównie fale najdłuższe – pomarańczowe i czerwone.
- **Dlaczego chmury i mgła są białe?** Kropelki wody i kryształki lodu w chmurach mają rozmiary rzędu kilkunastu mikrometrów – znacznie większe od długości fali światła. Na tak dużych obiektach rozpraszanie (tzw. rozpraszanie Mie) działa niemal jednakowo dla wszystkich barw widma, więc mieszanina wszystkich rozproszonych barw daje światło **białe** (lub szare, gdy gruba chmura pochłania i rozprasza część światła z powrotem w górę).

Prześledź zmianę drogi światła w atmosferze i barwy tarczy Słońca w interaktywnej scenie!

```scene
experiment: 'Porównaj drogę światła przez atmosferę przy niskim i wysokim położeniu Słońca. Jak zmienia się barwa światła bezpośredniego?'
model: fizyka/rozpraszanie-swiatla
title: Słońce wysoko i nisko nad horyzontem
caption: 'Warstwa powietrza na rysunku jest płaska i ogromnie pogrubiona. Droga światła liczona jest dla prawdziwej, kulistej Ziemi. Barwy są przybliżone – model uwzględnia tylko rozpraszanie na cząsteczkach powietrza, bez pyłu i pary wodnej.'
height: 440
markers: false
params: { tryb: niebo }
controls:
  - { id: slonce, label: Wysokość Słońca, type: slider, min: 0, max: 90, step: 1, value: 60, unit: "°" }
steps:
  - title: Słońce wysoko
    text: 'W południe światło Słońca przechodzi przez stosunkowo cienką warstwę powietrza. Rozprasza się tylko niewielka część niebieskiego światła. Tarcza Słońca jest prawie biała.'
    state: { slonce: 60 }
  - title: Skąd światło nieba?
    text: 'Niebieskie światło rozproszone przez cząsteczki powietrza biegnie na wszystkie strony. Część trafia do oka z każdego kierunku – patrzysz w niebo i widzisz błękit.'
    focus: rozpraszanie
    state: { slonce: 60 }
  - title: Słońce nisko
    text: 'Gdy Słońce jest 10° nad horyzontem, jego światło biegnie w powietrzu około 45 km – pięć razy dłużej niż przy Słońcu wysoko na niebie. Po drodze traci dużo niebieskiego.'
    focus: slonce
    state: { slonce: 10 }
  - title: Zachód Słońca
    text: 'Przy samym horyzoncie droga w powietrzu ma około 320 km. Niebieskie i zielone światło prawie w całości rozproszyło się po drodze. Dociera głównie czerwone i pomarańczowe – tarcza i niebo wokół niej są czerwone.'
    focus: slonce
    state: { slonce: 0 }
  - title: Twoja kolej
    text: 'Przesuwaj Słońce i obserwuj paski. Przy jakiej wysokości Słońca dociera do nas mniej niż połowa niebieskiego światła?'
    state: { slonce: 40 }
parts:
  - id: slonce
    name: Słońce
    text: 'Wysyła białe światło. Jego barwa na niebie zależy od tego, ile niebieskiego straciło po drodze.'
  - id: atmosfera
    name: Warstwa powietrza
    text: 'Cząsteczki azotu i tlenu, które rozpraszają światło. Na rysunku jest ogromnie pogrubiona.'
  - id: droga
    name: Droga światła w powietrzu
    text: 'Im niżej Słońce, tym dłuższa – i tym więcej niebieskiego światła rozprasza się po drodze.'
  - id: rozpraszanie
    name: Światło rozproszone
    text: 'Głównie niebieskie. Dociera do oka z całego nieba.'
  - id: obserwator
    name: Obserwator
    text: 'Widzi tarczę Słońca (światło, które przeszło) i błękitne niebo (światło rozproszone).'
  - id: niebo
    name: Niebo
    text: 'Jego barwa to barwa światła rozproszonego.'
```

Dokładnie ten sam efekt „niebieskiego nieba” i „czerwonego zachodu Słońca” możesz odtworzyć na stole laboratoryjnym w prostym, efektownym pokazie optycznym!

```callout
kind: doswiadczenie
title: 'Doświadczenie 2: Model błękitnego nieba i zachodu Słońca – rozpraszanie światła białego w wodzie z mlekiem'
text: |
  - **Cel pokazu:** doświadczalna obserwacja selektywnego rozpraszania światła białego na drobnych zawieszonych cząstkach (efekt analogiczny do rozpraszania Rayleigha w atmosferze).
  - **Układ pomiarowy:** prostopadłościenne przezroczyste akwarium lub długa szklana kuweta napełniona czystą wodą (ok. $2\text{–}3\ \text{dm}^3$), silna latarka LED o skupionej wiązce światła białego, biały ekran ustawiony za naczyniem, pipeta z niewielką ilością chudego mleka, mieszadełko, zaciemnione pomieszczenie.
  - **Zmienne:** zmienną niezależną jest stężenie kropelek białkowo-tłuszczowych mleka w wodzie (liczba dodanych kropel); zmienną zależną są barwa światła widocznego **z boku** wiązki (światło rozproszone) oraz barwa jasnej plamki na **ekranie** (światło przechodzące).
  - **Przebieg i obserwacje:** w czystej wodzie wiązka z boku jest prawie niewidoczna, a na ekranie pojawia się jasna, **biała** plamka. Dodaj $2\text{–}3$ krople mleka i delikatnie zamieszaj – z boku akwarium pojawia się wyraźna **błękitna (niebieskawa)** smuga światła rozproszonego! Następnie dodawaj stopniowo po kilka kolejnych kropel mleka: plamka na ekranie przechodzi kolejno z bieli w kolor **żółty, pomarańczowy, a w końcu głęboko czerwony** (jak zachodzące Słońce), podczas gdy początek wiązki obserwowany z boku pozostaje wyraźnie niebieskawy!
  - **Wniosek i BHP:** używanie źródła LED eliminuje ryzyko poparzenia oraz zagrożenia laserowego. Doświadczenie dowodzi, że drobne cząstki silniej rozpraszają na boki fale krótkie (niebieskie), zubożając wiązkę przechodzącą o niebieską część widma – dlatego po przebyciu długiej drogi w ośrodku rozpraszającym dominują w niej fale czerwone. (Zbyt duża ilość mleka powoduje wielokrotne rozpraszanie i całkowite zmętnienie – woda staje się biała jak gęsta chmura).
```

### Zjawiska optyczne w przyrodzie: tęcza, miraże i halo

Prawa załamania, odbicia i dyspersji wspólnie tworzą najbardziej widowiskowe zjawiska na niebie:
- **Tęcza** powstaje, gdy obserwator stoi tyłem do Słońca i patrzy na zasłonę drobnych kropel deszczu. Promień światła słonecznego wchodzi do kulistej kropli (pierwsze załamanie i dyspersja), odbija się od jej tylnej ścianki i wychodzi z kropli (drugie załamanie wzmacniające rozszczepienie). W **tęczy pierwotnej** (pojedyncze odbicie) promienie czerwone wychodzą pod kątem ok. $42^\circ$ względem osi antisłonecznej, a fioletowe pod kątem ok. $40^\circ$ – dlatego czerwień leży na **zewnętrznym** łuku tęczy, a fiolet na **wewnętrznym**. Rzadsza, słabsza **tęcza wtórna** (na kątach $50^\circ\text{–}53^\circ$) powstaje po **dwukrotnym** wewnętrznym odbiciu w kropli i ma odwróconą kolejność barw (fiolet na zewnątrz, czerwień wewnątrz).
- **Miraż dolny (fatamorgana na szosie lub pustyni):** rozgrzany asfalt ogrzewa cienką warstwę powietrza tuż nad ziemią. Ciepłe powietrze ma mniejszą gęstość, a więc nieco **mniejszy współczynnik załamania $n$** niż chłodniejsze powietrze wyżej. Promień światła biegnący ukośnie z nieba ku ziemi przechodzi przez warstwy o malejącym $n$, ciągle zakrzywiając się od normalnej, aż ulega całkowitemu wewnętrznemu odbiciu w górę do oka obserwatora. Mózg przedłuża promień prostoliniowo i „widzi” niebieski obraz nieba na asfalcie, który wygląda jak błyszcząca kałuża wody!
- **Miraż górny:** zachodzi odwrotnie – nad lodowatym morzem lub pokrywą śnieżną chłodne, gęstsze powietrze (większe $n$) zalega przy powierzchni, a cieplejsze (mniejsze $n$) znajduje się wyżej. Promienie od odległych statków lub wysp zakrzywiają się łukiem w dół, przez co obserwator widzi ich obrazy wysoko „zawieszone” w powietrzu (czasem nawet odwrócone do góry nogami).
- **Halo (np. halo $22^\circ$):** świetlisty pierścień otaczający Słońce lub Księżyc (często delikatnie czerwonawy od wewnątrz) wywołany **załamaniem i dyspersją światła w milionach drobnych, sześciokątnych kryształków lodu** tworzących wysokie chmury pierzaste (*cirrostratus*). Kąt minimalnego odchylenia światła w lodowym „pryzmacie” ($n_{\text{lodu}} \approx 1{,}31$) o kącie łamiącym $60^\circ$ wynosi około $22^\circ$ (nieco mniej dla barwy czerwonej niż dla niebieskiej, stąd czerwonawy wewnętrzny brzeg pierścienia)!

## Przykłady rozwiązane krok po kroku

Zastosujmy prawo Snelliusa i warunek całkowitego wewnętrznego odbicia w trzech kluczowych zadaniach obliczeniowych: przejściu promienia przez płytkę równoległościenną, analizie kąta granicznego i kąta akceptacji światłowodu oraz zmianie parametrów światła po wejściu do wody.

```derivation
prediction:
  question: 'Po wejściu z powietrza do szkła promień zbliża się do normalnej. Jak sprawdzisz wynik z prawa Snelliusa?'
  choices:
    - label: 'Kąt z normalną maleje'
      correct: true
      feedback: 'Z $n_1\sin\alpha=n_2\sin\beta$ wynika $\sin\beta=(n_1/n_2)\sin\alpha$. Ułamek jest mniejszy od jedności. Kąt z powierzchnią odpowiednio rośnie.'
    - label: 'Kąt z powierzchnią maleje'
      correct: false
      feedback: 'Normalna jest prostopadła do powierzchni. Te dwa kąty sumują się do 90°. Ustal, który z nich wstawiasz do sinusa.'
title: 'Przykład 1: Bieg promienia przez szklaną płytkę równoległościenną i przesunięcie boczne'
intro: 'Wąski promień światła pada z powietrza ($n_1 = 1{,}00$) na płaską płytkę szklaną o grubości $d = 4{,}00\ \text{cm}$ i współczynniku załamania $n_2 = 1{,}50$ pod kątem padania $\alpha = 45{,}0^\circ$. Oblicz: a) kąt załamania $\beta$ wewnątrz szkła, b) kąt wyjścia $\alpha_2$ promienia z drugiej, równoległej ścianki płytki do powietrza, c) przesunięcie boczne $x$ promienia wychodzącego względem przedłużenia promienia padającego.'
idea: 'Stosujemy prawo Snelliusa na pierwszej i drugiej granicy (wykorzystując równość kątów naprzemianległych między równoległymi normalnymi), a przesunięcie boczne wyprowadzamy na literach z dwóch trójkątów prostokątnych utworzonych przez bieg promienia w szkle.'
parts:
  - label: 'a) Kąt załamania β wewnątrz płytki szklanej'
    task: '\beta = \;?'
    steps:
      - text: 'Zapisujemy prawo Snelliusa na granicy powietrze–szkło i wyznaczamy $\sin\beta$ na literach:'
        eq: 'n_1 \sin\alpha = n_2 \sin\beta \implies \sin\beta = \frac{n_1}{n_2} \sin\alpha'
        op: 'Podstawiamy $n_1 = 1{,}00$, $n_2 = 1{,}50$ oraz $\alpha = 45{,}0^\circ$ ($\sin 45^\circ = \frac{\sqrt{2}}{2} \approx 0{,}7071$)'
        why: 'Stosunek współczynników załamania jest bezwymiarowy; spodziewamy się $\beta < 45^\circ$, bo światło wchodzi do ośrodka gęstszego optycznie.'
      - eq: '\sin\beta = \frac{1{,}00 \cdot 0{,}7071}{1{,}50} \approx 0{,}4714'
        op: 'Wyznaczamy kąt ostry $\beta$ za pomocą funkcji odwrotnej $\arcsin(0{,}4714)$'
        why: 'W przedziale $(0^\circ; 90^\circ)$ danej wartości sinusa odpowiada dokładnie jeden kąt.'
    final: '\beta \approx 28{,}1^\circ'
  - label: 'b) Kąt wyjścia α₂ z drugiej ścianki płytki'
    task: '\alpha_2 = \;?'
    steps:
      - text: 'Ponieważ obie powierzchnie płytki są równoległe, wystawione do nich normalne również są równoległe. Kąt padania promienia na drugą ściankę (wewnątrz szkła) jest kątem naprzemianległym wewnętrznym do $\beta$, więc jest mu dokładnie równy. Zapisujemy prawo Snelliusa dla wyjścia ze szkła do powietrza:'
        eq: 'n_2 \sin\beta = n_1 \sin\alpha_2'
        op: 'Zestawiamy powyższe równanie z prawem Snelliusa na pierwszej ściance ($n_1\sin\alpha = n_2\sin\beta$)'
        why: 'Wyrażenie $n_2\sin\beta$ jest wspólne dla obu równań, więc pozostałe strony są sobie równe.'
      - eq: 'n_1 \sin\alpha_2 = n_1 \sin\alpha \implies \sin\alpha_2 = \sin\alpha'
        op: 'Dzielimy przez $n_1 \neq 0$ i korzystamy z różnowartościowości sinusa dla kątów ostrych'
        why: 'Skoro $\alpha \in (0^\circ; 90^\circ)$ oraz $\alpha_2 \in (0^\circ; 90^\circ)$, równość sinusów oznacza równość samych kątów.'
    final: '\begin{gathered} \alpha_2 = \alpha = 45{,}0^\circ \\ (\text{promień wychodzi równolegle do padającego}) \end{gathered}'
  - label: 'c) Przesunięcie boczne promienia x'
    task: 'x = \;?'
    steps:
      - text: 'Oznaczmy przez $L$ długość odcinka drogi promienia wewnątrz płytki między punktem wejścia $A$ a punktem wyjścia $B$. W trójkącie prostokątnym utworzonym przez normalną o długości $d$ (grubość płytki) i przeciwprostokątną $L$ zachodzi:'
        eq: '\cos\beta = \frac{d}{L} \implies L = \frac{d}{\cos\beta}'
        op: 'Opuszczamy z punktu wyjścia $B$ odcinek $x$ prostopadły do przedłużenia promienia padającego'
        why: 'W drugim trójkącie prostokątnym przeciwprostokątną jest $L$, a kąt ostry między promieniem w szkle a przedłużeniem promienia padającego wynosi $\alpha - \beta$.'
      - eq: 'x = L \sin(\alpha - \beta) = d \cdot \frac{\sin(\alpha - \beta)}{\cos\beta}'
        op: 'Kontrolujemy jednostkę i podstawiamy $d = 4{,}00\ \text{cm}$, $\alpha - \beta \approx 45{,}0^\circ - 28{,}13^\circ = 16{,}87^\circ$ oraz $\cos\beta = \sqrt{1 - \sin^2\beta} \approx 0{,}8819$'
        why: 'Funkcje trygonometryczne są bezwymiarowe, więc wynik otrzymamy w centymetrach ($\text{cm}$); zachowanie dwóch miejsc po przecinku w kącie pośrednim zapobiega błędowi zaokrąglenia.'
      - eq: '\begin{gathered} x \approx 4{,}00\ \text{cm} \cdot \frac{\sin 16{,}87^\circ}{\cos 28{,}13^\circ} \\ \approx 4{,}00\ \text{cm} \cdot \frac{0{,}2903}{0{,}8819} \end{gathered}'
        op: 'Wykonujemy dzielenie i mnożenie, zaokrąglając do trzech cyfr znaczących'
        why: 'Przesunięcie boczne rośnie liniowo z grubością płytki $d$, ale jest mniejsze od niej ($1{,}32\ \text{cm} < 4{,}00\ \text{cm}$).'
    final: 'x \approx 1{,}32\ \text{cm}'
result: 'Promień załamuje się w szkle pod kątem $28{,}1^\circ$, wychodzi z drugiej strony płytki dokładnie pod kątem $45{,}0^\circ$ (równolegle do pierwotnego kierunku!), ale jest przesunięty równolegle w bok o ok. $1{,}32\ \text{cm}$.'
```

```derivation
title: 'Przykład 2: Kąt graniczny woda–powietrze oraz maksymalny kąt wejścia do światłowodu'
intro: 'Oblicz: a) kąt graniczny $\alpha_{\text{gr,w}}$ dla światła wychodzącego z wody ($n_w = 1{,}33$) do powietrza ($n_{\text{pow}} = 1{,}00$), b) kąt graniczny $\varphi_{\text{gr}}$ na granicy rdzeń–płaszcz prostoliniowego odcinka światłowodu wykonanego ze szkła o współczynnikach $n_1 = 1{,}50$ (rdzeń) i $n_2 = 1{,}44$ (płaszcz), c) maksymalny kąt wejścia $\theta_{\max}$ (mierzony względem osi światłowodu) wiązki wpadającej z powietrza ($n_0 = 1{,}00$) w płaskie czoło prostopadłe do osi tego światłowodu, przy którym światło w rdzeniu nie ucieka do płaszcza.'
idea: 'Wyznaczamy kąty graniczne ze wzoru $\sin\alpha_{\text{gr}} = \frac{n_{\text{mniejszy}}}{n_{\text{większy}}}$, a następnie dla promienia biegnącego w płaszczyźnie osi włókna łączymy kąt $\varphi_{\text{gr}}$ z maksymalnym kątem załamania na czole rdzenia $\beta_{\max} = 90^\circ - \varphi_{\text{gr}}$ i wyprowadzamy wzór na $\sin\theta_{\max}$ na literach.'
parts:
  - label: 'a) Kąt graniczny na granicy woda–powietrze'
    task: '\alpha_{\text{gr,w}} = \;?'
    steps:
      - text: 'Światło wychodzi z ośrodka gęstszego optycznie ($n_w = 1{,}33$) do rzadszego ($n_{\text{pow}} = 1{,}00$), więc dla $\beta = 90^\circ$ z prawa Snelliusa zapisujemy wzór na kąt graniczny:'
        eq: '\sin\alpha_{\text{gr,w}} = \frac{n_{\text{pow}}}{n_w}'
        op: 'Podstawiamy $n_{\text{pow}} = 1{,}00$ oraz $n_w = 1{,}33$'
        why: 'Iloraz jest mniejszy od $1$, co potwierdza istnienie kąta granicznego.'
      - eq: '\sin\alpha_{\text{gr,w}} = \frac{1{,}00}{1{,}33} \approx 0{,}7519'
        op: 'Obliczamy kąt $\alpha_{\text{gr,w}} = \arcsin(0{,}7519)$'
        why: 'Dla każdego kąta padania $\alpha > 48{,}8^\circ$ pod wodą promień odbije się w $100\%$ od tafli z powrotem w głąb wody.'
    final: '\alpha_{\text{gr,w}} \approx 48{,}8^\circ'
  - label: 'b) Kąt graniczny na granicy rdzeń–płaszcz światłowodu'
    task: '\varphi_{\text{gr}} = \;?'
    steps:
      - text: 'Rdzeń ma większy współczynnik załamania ($n_1 = 1{,}50$) niż płaszcz ($n_2 = 1{,}44$), więc warunek kąta granicznego na ściance bocznej ma postać:'
        eq: '\sin\varphi_{\text{gr}} = \frac{n_2}{n_1}'
        op: 'Podstawiamy $n_2 = 1{,}44$ oraz $n_1 = 1{,}50$'
        why: 'Niewielka różnica współczynników rdzenia i płaszcza oznacza kąt graniczny bliski $90^\circ$.'
      - eq: '\sin\varphi_{\text{gr}} = \frac{1{,}44}{1{,}50} = \frac{24}{25} = 0{,}960'
        op: 'Obliczamy $\varphi_{\text{gr}} = \arcsin(0{,}960)$'
        why: 'Tylko promienie padające na ściankę rdzenia pod łagodnym kątem względem osi ($\varphi > 73{,}7^\circ$ od normalnej bocznej) ulegają całkowitemu wewnętrznemu odbiciu.'
    final: '\varphi_{\text{gr}} \approx 73{,}7^\circ'
  - label: 'c) Maksymalny kąt wejścia θ z powietrza w czoło światłowodu'
    task: '\theta_{\max} = \;?'
    steps:
      - text: 'Rozważamy promień leżący w płaszczyźnie zawierającej oś prostoliniowego światłowodu. Płaskie czoło rdzenia i cylindryczna ścianka boczna są prostopadłe, więc ich normalne również tworzą kąt prosty. Kąt załamania na czole $\beta_{\max}$ oraz kąt padania na ściankę boczną $\varphi_{\text{gr}}$ dopełniają się do $90^\circ$ ($\beta_{\max} + \varphi_{\text{gr}} = 90^\circ$):'
        eq: '\sin\beta_{\max} = \sin(90^\circ - \varphi_{\text{gr}}) = \cos\varphi_{\text{gr}} = \sqrt{1 - \sin^2\varphi_{\text{gr}}} = \sqrt{1 - \left(\frac{n_2}{n_1}\right)^2}'
        op: 'Stosujemy prawo Snelliusa $n_0 \sin\theta_{\max} = n_1 \sin\beta_{\max}$ na płaskim czole rdzenia'
        why: 'Każdy kąt wejścia $\theta < \theta_{\max}$ daje $\beta < \beta_{\max}$, a tym samym $\varphi = 90^\circ - \beta > \varphi_{\text{gr}}$ (pełne uwięzienie światła w rdzeniu).'
      - eq: 'n_0 \sin\theta_{\max} = n_1 \sqrt{1 - \frac{n_2^2}{n_1^2}} = \sqrt{n_1^2 - n_2^2} \implies \sin\theta_{\max} = \frac{\sqrt{n_1^2 - n_2^2}}{n_0}'
        op: 'Podstawiamy $n_1 = 1{,}50$, $n_2 = 1{,}44$ oraz $n_0 = 1{,}00$ (wielkość $\text{NA} = \sqrt{n_1^2 - n_2^2}$ nazywamy aperturą numeryczną światłowodu)'
        why: 'Współczynniki załamania są bezwymiarowe, a warunek $\sqrt{n_1^2 - n_2^2} \le n_0$ jest spełniony.'
      - eq: '\sin\theta_{\max} = \frac{\sqrt{(1{,}50)^2 - (1{,}44)^2}}{1{,}00} = \sqrt{2{,}2500 - 2{,}0736} = \sqrt{0{,}1764} = 0{,}420'
        op: 'Obliczamy maksymalny kąt akceptacji $\theta_{\max} = \arcsin(0{,}420)$'
        why: 'Tę samą wartość $\sin\theta_{\max} = 1{,}50 \cdot 0{,}280 = 0{,}420$ daje pomnożenie $n_1$ przez $\cos\varphi_{\text{gr}} = \frac{7}{25} = 0{,}280$ (trójka pitagorejska $7\text{–}24\text{–}25$).'
    final: '\theta_{\max} \approx 24{,}8^\circ'
result: 'Kąt graniczny dla wody w powietrzu wynosi $48{,}8^\circ$, a na granicy rdzeń–płaszcz opisanego światłowodu wynosi $73{,}7^\circ$. Aby światło pozostało uwięzione w prostoliniowym rdzeniu, musi wpadać w prostopadłe czoło światłowodu z powietrza pod kątem mniejszym od granicznego kąta akceptacji $\theta_{\max} \approx 24{,}8^\circ$ względem osi włókna.'
```

```derivation
title: 'Przykład 3: Prędkość, częstotliwość i długość fali światła czerwonego w wodzie'
intro: 'Wiązka światła lasera czerwonego ma w próżni długość fali $\lambda_0 = 650\ \text{nm}$ (prędkość światła w próżni $c = 3{,}00 \cdot 10^8\ \text{m/s}$). Wiązka wchodzi do czystej wody o współczynniku załamania $n = 1{,}33$. Oblicz: a) prędkość $v$ tego światła w wodzie, b) częstotliwość $f$ fali w próżni i w wodzie, c) długość fali $\lambda_w$ w wodzie. Czy osoba nurkująca i patrząca na rozproszone światło tej wiązki pod wodą zobaczy inną barwę?'
idea: 'Prędkość i długość fali dzielimy przez współczynnik załamania $n$, natomiast częstotliwość $f = \frac{c}{\lambda_0}$ pozostaje ściśle niezmieniona przy przejściu przez granicę ośrodków.'
parts:
  - label: 'a) Prędkość światła w wodzie v'
    task: 'v = \;?'
    steps:
      - text: 'Z definicji bezwzględnego współczynnika załamania $n = \frac{c}{v}$ wyznaczamy $v$ na literach:'
        eq: 'v = \frac{c}{n}'
        op: 'Kontrolujemy jednostkę i podstawiamy $c = 3{,}00 \cdot 10^8\ \text{m/s}$ oraz $n = 1{,}33$'
        why: 'Współczynnik załamania jest bezwymiarowy, więc prędkość zachowuje jednostkę $\text{m/s}$.'
      - eq: 'v = \frac{3{,}00 \cdot 10^8\ \text{m/s}}{1{,}33}'
        op: 'Wykonujemy dzielenie i zaokrąglamy do trzech cyfr znaczących'
        why: 'W wodzie światło biegnie o ok. $25\%$ wolniej niż w próżni ($v < c$).'
    final: 'v \approx 2{,}26 \cdot 10^8\ \text{m/s}'
  - label: 'b) Częstotliwość fali f w próżni i w wodzie'
    task: 'f = \;?'
    steps:
      - text: 'Korzystamy z podstawowego związku falowego w próżni $c = \lambda_0 f$ i wyznaczamy $f$:'
        eq: 'f = \frac{c}{\lambda_0}'
        op: 'Zamieniamy $\lambda_0 = 650\ \text{nm} = 6{,}50 \cdot 10^{-7}\ \text{m}$ na metry, sprawdzamy jednostkę i podstawiamy dane'
        why: 'Jednostka to $\frac{\text{m/s}}{\text{m}} = \text{s}^{-1} = \text{Hz}$; na granicy ośrodków częstotliwość drgań fali nie ulega żadnej zmianie.'
      - eq: 'f = \frac{3{,}00 \cdot 10^8\ \text{m/s}}{6{,}50 \cdot 10^{-7}\ \text{m}}'
        op: 'Dzielimy mantysy ($\frac{3{,}00}{6{,}50} \approx 0{,}4615$) oraz potęgi dziesiątki ($10^{8 - (-7)} = 10^{15}$) i zapisujemy w notacji naukowej'
        why: 'Przesunięcie przecinka o jedno miejsce w prawo zmniejsza wykładnik z $10^{15}$ do $10^{14}$.'
    final: 'f \approx 4{,}62 \cdot 10^{14}\ \text{Hz} \quad (\text{w próżni i w wodzie taka sama})'
  - label: 'c) Długość fali światła w wodzie'
    task: '\lambda_w = \;?'
    steps:
      - text: 'Ponieważ częstotliwość $f$ jest stała, długość fali w ośrodku o współczynniku $n$ wyraża się wzorem:'
        eq: '\lambda_w = \frac{v}{f} = \frac{\lambda_0}{n}'
        op: 'Podstawiamy $\lambda_0 = 650\ \text{nm}$ oraz $n = 1{,}33$'
        why: 'Bezwymiarowe $n$ pozwala pozostawić długość fali bezpośrednio w nanometrach ($\text{nm}$).'
      - eq: '\lambda_w = \frac{650\ \text{nm}}{1{,}33}'
        op: 'Wykonujemy dzielenie i zaokrąglamy do trzech cyfr znaczących'
        why: 'Kontrola: $\lambda_w \cdot f \approx 4{,}887 \cdot 10^{-7}\ \text{m} \cdot 4{,}615 \cdot 10^{14}\ \text{Hz} \approx 2{,}26 \cdot 10^8\ \text{m/s} = v$.'
    final: '\lambda_w \approx 489\ \text{nm}'
result: 'W wodzie światło zwalnia do ok. $2{,}26 \cdot 10^8\ \text{m/s}$, a jego długość fali skraca się do ok. $489\ \text{nm}$, lecz częstotliwość $4{,}62 \cdot 10^{14}\ \text{Hz}$ pozostaje stała. Choć w powietrzu fali o długości $489\ \text{nm}$ odpowiadałby kolor niebieskozielony, pod wodą nadal widać barwę **czerwoną**, ponieważ czopki w siatkówce oka reagują na częstotliwość fali (energię fotonów $E = hf$), a zresztą przed dotarciem do siatkówki światło zawsze wchodzi do ciała szklistego oka o własnym współczynniku załamania!'
```

## Zadania do samodzielnej próby

```reveal
title: 'Zadanie 1: Dlaczego diament tak silnie błyszczy? Kąt załamania i kąt graniczny'
prompt: 'Promień światła pada z powietrza ($n_1 = 1{,}00$) na oszlifowaną ściankę diamentu ($n_2 = 2{,}42$) pod kątem padania $\alpha = 60{,}0^\circ$. Oblicz: a) kąt załamania $\beta$ promienia w diamencie, b) kąt graniczny $\alpha_{\text{gr}}$ dla światła próbującego wyjść z diamentu do powietrza. Na podstawie wyniku wyjaśnij krótko, dlaczego prawidłowo oszlifowane diamenty tak intensywnie błyszczą.'
hint: 'W podpunkcie a) użyj prawa Snelliusa z $\sin 60^\circ = \frac{\sqrt{3}}{2} \approx 0{,}8660$. W podpunkcie b) pamiętaj, że teraz światło biegnie z diamentu ($n_2 = 2{,}42$) do powietrza ($n_1 = 1{,}00$), więc $\sin\alpha_{\text{gr}} = \frac{1{,}00}{2{,}42}$.'
idea: 'Z prawa Snelliusa wyznaczamy $\beta$, a z warunku całkowitego wewnętrznego odbicia niezwykle mały kąt graniczny diamentu.'
parts:
  - label: 'a) Kąt załamania β w diamencie'
    task: '\beta = \;?'
    steps:
      - text: 'Zapisujemy prawo Snelliusa dla przejścia powietrze–diament i wyznaczamy $\sin\beta$ na literach:'
        eq: 'n_1 \sin\alpha = n_2 \sin\beta \implies \sin\beta = \frac{n_1 \sin\alpha}{n_2}'
        op: 'Podstawiamy $n_1 = 1{,}00$, $n_2 = 2{,}42$ oraz $\sin 60{,}0^\circ \approx 0{,}8660$'
        why: 'Bardzo duży współczynnik załamania diamentu silnie odchyla promień ku normalnej.'
      - eq: '\sin\beta = \frac{1{,}00 \cdot 0{,}8660}{2{,}42} \approx 0{,}3579'
        op: 'Obliczamy $\beta = \arcsin(0{,}3579)$'
        why: 'Kąt załamania jest niemal trzykrotnie mniejszy od kąta padania ($21{,}0^\circ < 60{,}0^\circ$).'
    final: '\beta \approx 21{,}0^\circ'
  - label: 'b) Kąt graniczny na granicy diament–powietrze'
    task: '\alpha_{\text{gr}} = \;?'
    steps:
      - text: 'Dla wyjścia światła z ośrodka gęstszego optycznie (diamentu, $n_2 = 2{,}42$) do rzadszego (powietrza, $n_1 = 1{,}00$) zapisujemy wzór na kąt graniczny:'
        eq: '\sin\alpha_{\text{gr}} = \frac{n_1}{n_2}'
        op: 'Podstawiamy $n_1 = 1{,}00$ oraz $n_2 = 2{,}42$'
        why: 'W liczniku stoi zawsze mniejszy współczynnik załamania, aby $\sin\alpha_{\text{gr}} < 1$.'
      - eq: '\sin\alpha_{\text{gr}} = \frac{1{,}00}{2{,}42} \approx 0{,}4132'
        op: 'Obliczamy $\alpha_{\text{gr}} = \arcsin(0{,}4132)$'
        why: 'Bardzo mała wartość $\sin\alpha_{\text{gr}}$ przekłada się na wyjątkowo mały kąt graniczny.'
    final: '\alpha_{\text{gr}} \approx 24{,}4^\circ'
result: 'Promień załamuje się w diamencie pod kątem $21{,}0^\circ$, a kąt graniczny dla diamentu wynosi zaledwie $24{,}4^\circ$ (ponad półtora raza mniej niż dla szkła!). Oznacza to, że niemal wszystkie promienie wpadające do diamentu padają na jego tylne fasetki pod kątami większymi od $24{,}4^\circ$, ulegają wielokrotnemu całkowitemu wewnętrznemu odbiciu i wracają przez górną koronę w stronę obserwatora (w dodatku rozszczepione na barwne błyski przez silną dyspersję).'
```

```reveal
title: 'Zadanie 2: Opracowanie pomiaru współczynnika załamania pleksi z analizą niepewności'
prompt: 'Podczas ćwiczenia laboratoryjnego z półwalcem z pleksi (PMMA) i tarczą kątową zmierzono kąt graniczny całkowitego wewnętrznego odbicia na granicy pleksi–powietrze: $\alpha_{\text{gr}} = 42^\circ \pm 1^\circ$ (przyjmij $n_{\text{pow}} = 1{,}00$). Oblicz wyznaczony współczynnik załamania $n$ tego tworzywa oraz oszacuj jego niepewność pomiarową $\Delta n$ metodą wartości skrajnych. Zapisz wynik końcowy zgodnie z regułami zaokrąglania.'
hint: 'Oblicz wartość środkową $n = \frac{n_{\text{pow}}}{\sin 42^\circ}$ oraz wartości skrajne dla kątów $41^\circ$ (daje $n_{\max}$) i $43^\circ$ (daje $n_{\min}$), a następnie $\Delta n = \frac{n_{\max} - n_{\min}}{2}$.'
idea: 'Ponieważ funkcja $n(\alpha) = \frac{n_{\text{pow}}}{\sin\alpha}$ jest malejąca dla kątów ostrych, najmniejszy dopuszczalny kąt ($\alpha_{\text{gr}} - \Delta\alpha = 41^\circ$) wyznacza górną granicę $n_{\max}$, a największy ($\alpha_{\text{gr}} + \Delta\alpha = 43^\circ$) – dolną granicę $n_{\min}$.'
parts:
  - task: 'n \pm \Delta n = \;?'
    steps:
      - text: 'Z warunku kąta granicznego $\sin\alpha_{\text{gr}} = \frac{n_{\text{pow}}}{n}$ zapisujemy wzór na współczynnik załamania i wzory na jego wartości skrajne:'
        eq: 'n = \frac{n_{\text{pow}}}{\sin\alpha_{\text{gr}}}, \qquad n_{\max} = \frac{n_{\text{pow}}}{\sin(\alpha_{\text{gr}} - \Delta\alpha)}, \qquad n_{\min} = \frac{n_{\text{pow}}}{\sin(\alpha_{\text{gr}} + \Delta\alpha)}'
        op: 'Podstawiamy $n_{\text{pow}} = 1{,}00$, $\alpha_{\text{gr}} = 42^\circ$ ($\sin 42^\circ \approx 0{,}6691$) dla wartości środkowej'
        why: 'Współczynnik załamania jest wielkością bezwymiarową.'
      - eq: 'n = \frac{1{,}00}{\sin 42^\circ} \approx \frac{1{,}00}{0{,}6691} \approx 1{,}4945'
        op: 'Obliczamy wartości skrajne $n_{\max}$ (dla $41^\circ$, $\sin 41^\circ \approx 0{,}6561$) oraz $n_{\min}$ (dla $43^\circ$, $\sin 43^\circ \approx 0{,}6820$)'
        why: 'Mniejszy mianownik ($\sin 41^\circ$) daje większy iloraz ($n_{\max}$).'
      - eq: '\begin{gathered} n_{\max} = \frac{1{,}00}{\sin 41^\circ} \approx \frac{1{,}00}{0{,}6561} \approx 1{,}5243 \\ n_{\min} = \frac{1{,}00}{\sin 43^\circ} \approx \frac{1{,}00}{0{,}6820} \approx 1{,}4663 \end{gathered}'
        op: 'Wyznaczamy niepewność ze wzoru $\Delta n = \frac{n_{\max} - n_{\min}}{2}$'
        why: 'Połowa rozstępu między wartościami skrajnymi szacuje niepewność wyznaczonej wielkości złożonej.'
      - eq: '\Delta n = \frac{1{,}5243 - 1{,}4663}{2} = \frac{0{,}0580}{2} = 0{,}0290'
        op: 'Zaokrąglamy $\Delta n$ w górę do jednej cyfry znaczącej ($\Delta n = 0{,}03$), a wynik $n$ do tego samego rzędu dziesiętnego (części setnych)'
        why: 'Zapis $1{,}49 \pm 0{,}03$ ma uzgodnioną dokładność miejsca po przecinku i pokrywa się z tablicową wartością dla pleksi ($1{,}49$).'
    final: 'n = 1{,}49 \pm 0{,}03'
result: 'Wyznaczony doświadczalnie współczynnik załamania pleksi wynosi $n = 1{,}49 \pm 0{,}03$. Niepewność odczytu kąta równa zaledwie $1^\circ$ przekłada się na ok. $2\%$ niepewności względnej współczynnika załamania.'
```

```reveal
title: 'Zadanie 3: Dyspersja światła białego na granicy powietrze–szkło flintowe'
prompt: 'Wąska wiązka światła białego pada z powietrza ($n_1 = 1{,}00$) na powierzchnię ciężkiego szkła flintowego pod kątem padania $\alpha = 60{,}0^\circ$. Dla światła czerwonego współczynnik załamania tego szkła wynosi $n_{\text{cz}} = 1{,}62$, a dla światła fioletowego $n_{\text{f}} = 1{,}66$. Oblicz kąty załamania $\beta_{\text{cz}}$ i $\beta_{\text{f}}$ obu barw w szkle oraz kąt rozbieżności $\Delta\beta = \beta_{\text{cz}} - \beta_{\text{f}}$ między promieniem czerwonym a fioletowym.'
hint: 'Zastosuj prawo Snelliusa oddzielnie dla obu barw ($\sin\beta = \frac{n_1\sin 60^\circ}{n}$). Ponieważ $n_{\text{f}} > n_{\text{cz}}$, promień fioletowy załamie się bliżej normalnej ($\beta_{\text{f}} < \beta_{\text{cz}}$).'
idea: 'Wyznaczamy na literach i obliczamy osobno $\beta_{\text{cz}}$ oraz $\beta_{\text{f}}$ z dokładnością do setnych części stopnia (aby nie utracić małej różnicy!) i obliczamy $\Delta\beta = \beta_{\text{cz}} - \beta_{\text{f}}$.'
parts:
  - task: '\beta_{\text{cz}},\ \beta_{\text{f}},\ \Delta\beta = \;?'
    steps:
      - text: 'Z prawa Snelliusa zapisujemy wzory na sinusy kątów załamania dla barwy czerwonej i fioletowej:'
        eq: '\sin\beta_{\text{cz}} = \frac{n_1 \sin\alpha}{n_{\text{cz}}}, \qquad \sin\beta_{\text{f}} = \frac{n_1 \sin\alpha}{n_{\text{f}}}'
        op: 'Podstawiamy $n_1 = 1{,}00$, $\sin 60{,}0^\circ = \frac{\sqrt{3}}{2} \approx 0{,}86603$, $n_{\text{cz}} = 1{,}62$ oraz $n_{\text{f}} = 1{,}66$'
        why: 'Większy mianownik $n_{\text{f}}$ da mniejszą wartość $\sin\beta_{\text{f}}$.'
      - eq: '\begin{gathered} \sin\beta_{\text{cz}} \approx \frac{1{,}00 \cdot 0{,}86603}{1{,}62} \approx 0{,}53459 \\ \sin\beta_{\text{f}} \approx \frac{1{,}00 \cdot 0{,}86603}{1{,}66} \approx 0{,}52170 \end{gathered}'
        op: 'Obliczamy oba kąty za pomocą funkcji odwrotnej $\arcsin$'
        why: 'Zachowujemy dwie cyfry po przecinku przed odejmowaniem bardzo bliskich sobie kątów ($32{,}316^\circ$ oraz $31{,}447^\circ$).'
      - eq: '\beta_{\text{cz}} \approx 32{,}32^\circ, \qquad \beta_{\text{f}} \approx 31{,}45^\circ'
        op: 'Odejmujemy $\beta_{\text{f}}$ od $\beta_{\text{cz}}$, aby wyznaczyć kątowe rozszczepienie wiązki w szkle'
        why: 'Promień fioletowy odchylił się ku normalnej mocniej niż czerwony ($\beta_{\text{f}} < \beta_{\text{cz}}$).'
      - eq: '\Delta\beta = \beta_{\text{cz}} - \beta_{\text{f}} \approx 32{,}32^\circ - 31{,}45^\circ = 0{,}87^\circ'
        op: 'Zapisujemy zestaw wyników końcowych'
        why: 'Gdyby zaokrąglić oba kąty przed odejmowaniem ($32{,}3^\circ - 31{,}4^\circ = 0{,}9^\circ$), powstałby zauważalny błąd zaokrąglenia pośredniego.'
    final: '\begin{gathered} \beta_{\text{cz}} \approx 32{,}32^\circ, \quad \beta_{\text{f}} \approx 31{,}45^\circ, \\ \Delta\beta \approx 0{,}87^\circ \end{gathered}'
result: 'W szkle flintowym promień czerwony biegnie pod kątem ok. $32{,}32^\circ$ ($32{,}3^\circ$), a fioletowy pod kątem ok. $31{,}45^\circ$ ($31{,}4^\circ$) względem normalnej – wiązka biała ulega kątowej dyspersji o ok. $0{,}87^\circ$ już na samej pierwszej granicy (w pryzmacie drugie załamanie dodatkowo zwiększa to rozszczepienie).'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: odbicie, prawo Snelliusa, światłowód i zjawiska optyczne'
questions:
  - question: 'Monochromatyczna wiązka światła przechodzi z powietrza ($n_1 = 1{,}00$) do szkła ($n_2 = 1{,}50$). Jak zmieniają się jej prędkość $v$, częstotliwość $f$ i długość fali $\lambda$?'
    options:
      - text: 'Prędkość $v$ maleje, częstotliwość $f$ maleje, a długość fali $\lambda$ pozostaje stała.'
        feedback: 'Częstotliwość fali nie może zmaleć na granicy ośrodków – to źródło i ciągłość drgań na granicy utrzymują stałe $f$, a skraca się długość fali $\lambda$!'
      - text: 'Prędkość $v$ maleje $1{,}5$-krotnie, długość fali $\lambda$ maleje $1{,}5$-krotnie, a częstotliwość $f$ pozostaje bez zmian.'
        correct: true
      - text: 'Prędkość $v$ rośnie $1{,}5$-krotnie, długość fali $\lambda$ rośnie $1{,}5$-krotnie, a częstotliwość $f$ pozostaje bez zmian.'
        feedback: 'Z definicji $n = \frac{c}{v}$ wynika $v = \frac{c}{n}$ – większy współczynnik załamania oznacza MNIEJSZĄ prędkość światła!'
      - text: 'Wszystkie trzy wielkości ($v$, $f$, $\lambda$) pozostają bez zmian, zmienia się tylko kierunek promienia.'
        feedback: 'Gdyby prędkość światła się nie zmieniała, promień w ogóle nie ulegałby załamaniu na granicy ośrodków!'
    explanation: |
      W ośrodku o współczynniku $n = 1{,}50$ prędkość światła spada do $v = \frac{c}{1{,}50}$. Częstotliwość $f$ pozostaje ściśle stała, więc z zależności $\lambda = \frac{v}{f}$ długość fali również maleje $1{,}5$-krotnie.
  - question: 'Na granicy dwóch ośrodków całkowite wewnętrzne odbicie może zajść:'
    options:
      - text: 'dla dowolnego przejścia światła, jeśli tylko kąt padania jest odpowiednio duży (bliski $90^\circ$).'
        feedback: 'Gdy światło wchodzi z ośrodka rzadszego do gęstszego ($n_1 < n_2$), to nawet dla $\alpha = 89^\circ$ istnieje kąt załamania $\beta < 90^\circ$ – całkowite wewnętrzne odbicie nigdy nie zachodzi!'
      - text: 'tylko wtedy, gdy światło przechodzi z powietrza do szkła pod kątem mniejszym od kąta granicznego.'
        feedback: 'Oba warunki zostały tu odwrócone: potrzebujemy przejścia z ośrodka gęstszego do rzadszego ($n_1 > n_2$) oraz kąta WIĘKSZEGO od granicznego.'
      - text: 'tylko przy padaniu prostopadłym do granicy ośrodków ($\alpha = 0^\circ$).'
        feedback: 'Przy padaniu prostopadłym światło wchodzi bez załamania w głąb drugiego ośrodka (odbija się tylko kilka procent).'
      - text: 'wyłącznie wtedy, gdy światło biegnie z ośrodka o większym współczynniku załamania do ośrodka o mniejszym współczynniku ($n_1 > n_2$) pod kątem padania $\alpha > \alpha_{\text{gr}}$.'
        correct: true
    explanation: |
      Aby w prawie Snelliusa $n_1 \sin\alpha = n_2 \sin\beta$ nie istniało rozwiązanie dla $\beta$, musi zachodzić $\frac{n_1}{n_2}\sin\alpha > 1$, co wymaga jednocześnie $n_1 > n_2$ oraz $\alpha > \alpha_{\text{gr}} = \arcsin\left(\frac{n_2}{n_1}\right)$.
  - question: 'W prawidłowo skonstruowanym światłowodzie telekomunikacyjnym współczynniki załamania rdzenia ($n_{\text{rdzeń}}$) i otaczającego go płaszcza ($n_{\text{płaszcz}}$) muszą spełniać warunek:'
    options:
      - text: '$n_{\text{rdzeń}} > n_{\text{płaszcz}}$, aby na granicy rdzeń–płaszcz mogło zachodzić całkowite wewnętrzne odbicie.'
        correct: true
      - text: '$n_{\text{rdzeń}} < n_{\text{płaszcz}}$, aby światło było szybsze w rdzeniu.'
        feedback: 'Gdyby $n_{\text{rdzeń}} < n_{\text{płaszcz}}$, światło uciekałoby z rdzenia do płaszcza przy każdym kącie padania!'
      - text: '$n_{\text{rdzeń}} = n_{\text{płaszcz}}$, aby granica między nimi była niewidoczna.'
        feedback: 'Przy równych współczynnikach załamania światło biegłoby prosto przez granicę bez odbicia i uciekłoby w osłonę.'
      - text: '$n_{\text{rdzeń}} = 1{,}00$, bo rdzeń światłowodu musi być pustą rurką z próżnią.'
        feedback: 'Typowe światłowody mają pełny rdzeń ze szkła kwarcowego o $n \approx 1{,}46\text{–}1{,}50$ otoczony płaszczem o nieco mniejszym $n$.'
    explanation: |
      Światło biegnące w rdzeniu odbija się całkowicie od granicy z płaszczem wyłącznie wtedy, gdy prędkość światła w rdzeniu jest mniejsza niż w płaszczu, czyli $n_{\text{rdzeń}} > n_{\text{płaszcz}}$.
  - question: 'Dlaczego w doświadczeniu z akwarium pełnym wody i kilkoma kroplami mleka wiązka latarki oglądana z boku wydaje się niebieskawa, a plamka na ekranie za akwarium staje się pomarańczowo-czerwona?'
    options:
      - text: 'Kropelki mleka pochłaniają światło czerwone, a odbijają wyłącznie niebieskie.'
        feedback: 'Gdyby światło czerwone było pochłaniane, nie mogłoby przejść przez całe akwarium i rozświetlić ekranu na czerwono!'
      - text: 'Światło czerwone zwalnia w wodzie bardziej niż niebieskie, więc nie dociera w bok akwarium.'
        feedback: 'W wodzie (dyspersja normalna) to światło niebieskie ma nieco większe $n$ i jest wolniejsze, a główną przyczyną zjawiska jest zależność rozpraszania od $\lambda^{-4}$, nie różnica prędkości.'
      - text: 'Drobne cząstki znacznie silniej rozpraszają na boki fale krótkie (niebieskie, $I_{\text{rozpr}} \propto \lambda^{-4}$), więc w wiązce przechodzącej na wprost zostają głównie fale długie (pomarańczowe i czerwone).'
        correct: true
      - text: 'Woda z mlekiem działa jak pryzmat i rozszczepia wiązkę na górną część niebieską i dolną czerwoną.'
        feedback: 'Rozszczepienie w pryzmacie wymaga ukośnych ścianek i oddziela barwy kierunkowo; tutaj wiązka wchodzi prostopadle, a barwy rozdzielają się między światło rozproszone na boki i przechodzące na wprost.'
    explanation: |
      W rozpraszaniu Rayleigha krótkie fale (niebieskie) rozpraszają się na boki wielokrotnie silniej niż fale długie (czerwone). Wskutek tego z boku widzimy światło niebieskawe, a światło przechodzące przez całą długość kuwety jest pozbawione niebieskiej składowej i barwi ekran na pomarańczowo-czerwono.
  - question: 'Gdy wiązka światła białego przechodzi przez szklany pryzmat w powietrzu, najsilniej od pierwotnego kierunku odchyla się światło:'
    options:
      - text: 'czerwone, ponieważ ma największą długość fali.'
        feedback: 'Największa długość fali wiąże się w szkle z NAJMNIEJSZYM współczynnikiem załamania $n$, więc światło czerwone odchyla się najsłabiej!'
      - text: 'fioletowe, ponieważ ma w szkle największy współczynnik załamania $n$ i najmniejszą prędkość.'
        correct: true
      - text: 'zielone, ponieważ leży dokładnie pośrodku widma widzialnego.'
        feedback: 'Światło zielone ma pośredni współczynnik załamania i leży pomiędzy czerwonym a fioletowym również po wyjściu z pryzmatu.'
      - text: 'wszystkie barwy odchylają się jednakowo, ponieważ pryzmat ma jedną wartość współczynnika $n$.'
        feedback: 'Zależność $n(\lambda)$ (dyspersja) sprawia, że różne barwy mają w szkle różne współczynniki załamania – właśnie dlatego pryzmat rozszczepia światło białe!'
    explanation: |
      W szkle zachodzi dyspersja normalna ($n_{\text{fiolet}} > n_{\text{czerwony}}$). Z prawa Snelliusa większy współczynnik załamania oznacza silniejsze załamanie na obu ściankach pryzmatu, zatem najsilniej odchyla się barwa fioletowa.
```

```callout
kind: podsumowanie
title: Podsumowanie – najkrótsza ściąga z lekcji
text: |
  - **Odbicie i załamanie (kąty ZAWSZE od normalnej!):** $\alpha' = \alpha$ oraz prawo Snelliusa $n_1\sin\alpha = n_2\sin\beta$, gdzie $n = \frac{c}{v} \ge 1$.
  - **Co zmienia się na granicy ośrodków?** Prędkość $v = \frac{c}{n}$ i długość fali $\lambda = \frac{\lambda_0}{n}$ maleją $n$-krotnie w ośrodku gęstszym optycznie, lecz **częstotliwość $f$ pozostaje ściśle stała**.
  - **Całkowite wewnętrzne odbicie i światłowód:** zachodzi wyłącznie gdy $n_1 > n_2$ oraz $\alpha > \alpha_{\text{gr}}$, gdzie $\sin\alpha_{\text{gr}} = \frac{n_2}{n_1}$. W światłowodzie $n_{\text{rdzeń}} > n_{\text{płaszcz}}$, a maksymalny kąt wejścia z ośrodka o współczynniku $n_0$ (np. powietrza o $n_0 = 1{,}00$) w prostopadłe czoło prostego włókna spełnia $n_0\sin\theta_{\max} = \sqrt{n_1^2 - n_2^2}$.
  - **Pomiar $n$ z kąta granicznego:** dla półwalca w powietrzu $n = \frac{1}{\sin\alpha_{\text{gr}}}$, a niepewność wyznaczamy metodą wartości skrajnych dla $\alpha_{\text{gr}} \pm \Delta\alpha$.
  - **Dyspersja, rozpraszanie i zjawiska w przyrodzie:** w szkle $n_{\text{fiolet}} > n_{\text{czerwony}}$ (fiolet załamuje się silniej w pryzmacie); rozpraszanie Rayleigha ($I_{\text{rozpr}} \propto \lambda^{-4}$) tłumaczy błękit nieba, czerwony zachód Słońca i pokaz z wodą i mlekiem, natomiast chmury rozpraszają wszystkie barwy jednakowo (stąd biel). Załamanie, odbicie i dyspersja wyjaśniają też tęczę, miraże i halo $22^\circ$.
```
