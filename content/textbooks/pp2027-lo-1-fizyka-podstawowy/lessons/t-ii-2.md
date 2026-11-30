---
title: "Energia kinetyczna i potencjalna grawitacji"
requirements: ["II.2", "II.3"]
minutes: 45
status: szkic
goals:
  - 'zastosujesz wzór na energię kinetyczną i wyjaśnisz, dlaczego podwojenie prędkości zwiększa ją czterokrotnie,'
  - 'zastosujesz wzór na energię potencjalną grawitacji i wyjaśnisz rolę poziomu odniesienia,'
  - 'przeanalizujesz przemiany energii potencjalnej w kinetyczną w codziennych zjawiskach i w sporcie,'
  - 'obliczysz prędkość ciała spadającego lub zjeżdżającego bez oporów ruchu ze wzoru v = √(2gh).'
keywords: [energia kinetyczna, energia potencjalna grawitacji, poziom odniesienia, droga hamowania, zasada zachowania energii mechanicznej]
---

## Dwa razy szybciej – dlaczego droga hamowania rośnie aż cztery razy?

Wyobraź sobie dwa identyczne samochody jadące tą samą suchą ulicą. Pierwszy jedzie z prędkością $50\ \text{km/h}$, a drugi z prędkością $100\ \text{km/h}$ – dokładnie **dwa razy szybciej**. Nagle przed oboma autami pojawia się przeszkoda i kierowcy w tej samej chwili wciskają hamulec do oporu.

Większość ludzi zgaduje na wyczucie, że szybszy samochód przejedzie podczas hamowania dwa razy dłuższą drogę. W rzeczywistości jego droga hamowania jest aż **cztery razy dłuższa**! Jeśli przy $50\ \text{km/h}$ auto zatrzymuje się po $12\ \text{m}$, to przy $100\ \text{km/h}$ potrzebuje aż $48\ \text{m}$ – prawie połowy boiska piłkarskiego!

Winowajcą tej zaskakującej (i na drodze śmiertelnie groźnej) różnicy jest jedna mała dwójka w wykładniku potęgi we wzorze na **energię kinetyczną**.

## Energia kinetyczna – energia ruchu

Każde poruszające się ciało ma **energię kinetyczną** $E_k$. Im większą ma masę i im szybciej pędzi, tym większą zmianę potrafi wywołać przy zderzeniu albo tym więcej ciepła muszą rozproszyć hamulce, aby je zatrzymać.

```callout
kind: definicja
title: Energia kinetyczna
text: |
  Energia kinetyczna ciała o masie $m$ poruszającego się z prędkością $v$ wynosi:

  $$
  E_k = \frac{m v^2}{2}
  $$

  Gdy masę podstawiamy w kilogramach ($\text{kg}$), a prędkość w metrach na sekundę ($\text{m/s}$), wynik otrzymujemy w **dżulach** ($\text{J}$): $1\ \text{J} = 1\ \text{kg}\cdot\frac{\text{m}^2}{\text{s}^2}$.
```

Dlaczego prędkość występuje w **kwadracie** ($v^2$)? Pomyśl o rozpędzaniu wózka stałą siłą. Aby rozpędzić go od zera do prędkości $2v$, trzeba pchać go dwa razy dłużej niż do prędkości $v$. Ale skoro porusza się on ze średnią prędkością dwa razy większą przez dwa razy dłuższy czas, to podczas rozpędzania przebywa aż **$2 \cdot 2 = 4$ razy dłuższą drogę**! Przekazujemy mu więc cztery razy więcej energii.

Ten sam mechanizm działa w drugą stronę podczas hamowania. Zobacz, jak błyskawicznie rośnie energia kinetyczna samochodu o masie $1200\ \text{kg}$ (którego hamulce muszą całą tę energię zamienić w ciepło):

| Prędkość w $\text{km/h}$ | Prędkość w $\text{m/s}$ | Energia kinetyczna $E_k$ | Ile razy więcej niż przy $36\ \text{km/h}$? |
| --- | --- | --- | --- |
| $36\ \text{km/h}$ | $10\ \text{m/s}$ | $60\ 000\ \text{J} = 60\ \text{kJ}$ | $1\times$ |
| $72\ \text{km/h}$ | $20\ \text{m/s}$ | $240\ 000\ \text{J} = 240\ \text{kJ}$ | $4\times$ |
| $108\ \text{km/h}$ | $30\ \text{m/s}$ | $540\ 000\ \text{J} = 540\ \text{kJ}$ | $9\times$ |
| $144\ \text{km/h}$ | $40\ \text{m/s}$ | $960\ 000\ \text{J} = 960\ \text{kJ}$ | $16\times$ |

```callout
kind: wskazowka
title: Nie zapomnij o zamianie km/h na m/s!
text: 'Najczęstszy błąd w zadaniach z energii kinetycznej to wstawienie prędkości w $\text{km/h}$ wprost do wzoru. Zawsze najpierw zamieniaj $\text{km/h}$ na $\text{m/s}$, dzieląc przez $3{,}6$ – na przykład $72\ \text{km/h}$ po podzieleniu przez $3{,}6$ daje $20\ \text{m/s}$, a $54\ \text{km/h}$ odpowiada $15\ \text{m/s}$.'
```

## Energia potencjalna grawitacji i poziom odniesienia

Kiedy podnosisz ciężki plecak na półkę albo woda zbiera się wysoko za zaporą elektrowni, układ zyskuje **energię potencjalną grawitacji** $E_p$. Jest ona jak energia „na przechowaniu” – wystarczy puścić ciało, a grawitacja zamieni ten zapas w ruch.

```callout
kind: definicja
title: Energia potencjalna grawitacji
text: |
  Energia potencjalna grawitacji ciała o masie $m$ znajdującego się na wysokości $h$ nad wybranym poziomem odniesienia wynosi:

  $$
  E_p = m g h
  $$

  gdzie $g$ to przyspieszenie ziemskie ($g \approx 9{,}81\ \text{m/s}^2$; w szybkich obliczeniach szkolnych często przyjmuje się $g \approx 10\ \text{m/s}^2$).
```

Tu pojawia się ważna i ciekawa kwestia: **od czego właściwie mierzymy wysokość $h$?**

```scene
model: fizyka/kolejka-energii
title: Gdzie jest h = 0? Poziom odniesienia na torze kolejki
caption: 'Wagonik ma masę 500 kg, $g = 10\ \text{m/s}^2$, opory ruchu pomijamy. Fioletową linię $h = 0$ możesz przesuwać suwakiem albo złapać za uchwyt po prawej stronie. Tor jest w skali, wagonik powiększony.'
height: 460
params: { masa: 500, tarcie: 0, wzory: true, odniesienie: true }
controls:
  - { id: poziom, label: 'Poziom odniesienia (h = 0)', type: slider, min: 0, max: 20, step: 1, value: 0, unit: m }
  - { id: h, label: Wysokość startu nad doliną, type: slider, min: 5, max: 20, step: 1, value: 20, unit: m }
  - { id: jazda, label: Jazda, type: toggle, value: false }
steps:
  - title: Wysokość liczona od dna doliny
    text: 'Wagonik stoi **20 m** nad dnem doliny. Fioletowa przerywana linia to **poziom odniesienia** – miejsce, w którym umawiamy się na $h = 0$. Wtedy $E_p = mgh = 500 \cdot 10 \cdot 20 = 100\ 000\ \text{J} = 100\ \text{kJ}$.'
    state: { poziom: 0, h: 20, jazda: false }
  - title: Ta sama góra, inne zero
    text: 'Przesuwamy poziom odniesienia na wysokość środkowego wzniesienia. Wagonik nie drgnął, ale teraz jest tylko **8 m** nad zerem: $E_p = 500 \cdot 10 \cdot 8 = 40\ \text{kJ}$.'
    state: { poziom: 12, h: 20, jazda: false }
  - title: Zero na starcie
    text: 'Poziom odniesienia na wysokości startu: $h = 0$, więc $E_p = 0$. Trzy wyniki – 100 kJ, 40 kJ i 0 kJ – i każdy jest poprawny. Żeby sprawdzić, co z nich wynika, puśćmy wagonik.'
    state: { poziom: 20, h: 20, jazda: false }
  - title: Pod poziomem odniesienia
    text: 'Na dnie doliny wagonik jest 20 m **poniżej** zera, więc $h = -20\ \text{m}$ i $E_p = -100\ \text{kJ}$. Energia potencjalna zmalała o 100 kJ i dokładnie tyle przybyło energii kinetycznej.'
    state: { poziom: 20, h: 20, jazda: true, do: dolina }
  - title: Liczy się zmiana
    text: 'Wracamy z zerem na dno doliny, a wagonik zostaje na miejscu. Teraz $E_p$ spadła od startu ze 100 kJ do 0 – znów **o 100 kJ**. Energia kinetyczna i prędkość (20 m/s) są takie same jak przed chwilą. O ruchu decyduje **zmiana** $\Delta E_p = mg\,\Delta h$, a nie miejsce, w którym ustawisz zero.'
    state: { poziom: 0, h: 20, jazda: false, do: dolina, odrazu: true }
  - title: Teraz Ty
    text: 'Puść wagonik i w czasie jazdy przesuwaj poziom odniesienia. Słupek $E_p$ i suma zmieniają się, ale słupek $E_k$ i sam ruch – ani trochę.'
    state: { poziom: 0, h: 20, jazda: true, do: koniec }
parts:
  - id: poziom-odniesienia
    name: Poziom odniesienia
    text: 'Miejsce, od którego mierzymy wysokość: tutaj $h = 0$ i $E_p = 0$. Wybierasz je dowolnie, zwykle w najniższym punkcie ruchu. Uchwyt po prawej stronie linii można przeciągać.'
  - id: wagonik
    name: Wagonik
    text: 'Fioletowa pionowa kreska pokazuje jego wysokość $h$ nad poziomem odniesienia (pod poziomem $h$ jest ujemne). Błękitna strzałka to prędkość. Wagonik stojący na starcie możesz przeciągnąć po torze.'
  - id: energia-potencjalna
    name: Energia potencjalna
    text: '$E_p = mgh$. Zależy od wybranego poziomu odniesienia: nad nim jest dodatnia, pod nim ujemna.'
  - id: energia-kinetyczna
    name: Energia kinetyczna
    text: '$E_k = \frac{mv^2}{2}$. Nie zależy od poziomu odniesienia – tylko od tego, o ile wagonik zjechał w dół od startu.'
  - id: energia-calkowita
    name: Suma energii
    text: 'Podczas jazdy się nie zmienia. Jej wartość też zależy od wybranego zera – ale to nie przeszkadza, bo liczą się tylko zmiany energii.'
  - id: bilans
    name: Bilans w liczbach
    text: '$E_p + E_k + E_{\text{rozpr}}$ = suma (w kilodżulach). Przesuń poziom odniesienia: pierwsza liczba i suma zmienią się o tyle samo.'
```

```derivation
title: 'Przykład – Energia potencjalna doniczki względem różnych poziomów odniesienia'
intro: 'Doniczka o masie $m = 2\ \text{kg}$ stoi na parapecie na trzecim piętrze ($1\ \text{m}$ nad podłogą pokoju i $10\ \text{m}$ nad trawnikiem przed blokiem). Przyjmujemy dla prostoty $g = 10\ \text{m/s}^2$.'
steps:
  - label: 'Względem samego parapetu ($h = 0\ \text{m}$)'
    eq: 'E_p = 2\ \text{kg} \cdot 10\ \text{m/s}^2 \cdot 0\ \text{m} = 0\ \text{J}'
    op: 'Przesuwamy poziom odniesienia na podłogę pokoju ($h = 1\ \text{m}$)'
    why: 'Gdy umowne zero ustawimy dokładnie tam, gdzie stoi ciało, wysokość $h$ (od ang. *height*) jest zerowa, więc energia potencjalna $E_p$ (od ang. *potential energy*) również wynosi zero.'
  - label: 'Względem podłogi w pokoju ($h = 1\ \text{m}$)'
    eq: 'E_p = 2\ \text{kg} \cdot 10\ \text{m/s}^2 \cdot 1\ \text{m} = 20\ \text{J}'
    op: 'Przesuwamy poziom odniesienia na trawnik przed blokiem ($h = 10\ \text{m}$)'
    why: 'Doniczka się nie poruszyła, ale jej wysokość mierzona od podłogi wynosi $1\ \text{m}$. Jednostka $\text{kg} \cdot \frac{\text{m}}{\text{s}^2} \cdot \text{m}$ daje bezpośrednio dżule ($\text{J}$).'
  - label: 'Względem trawnika przed blokiem ($h = 10\ \text{m}$)'
    eq: 'E_p = 2\ \text{kg} \cdot 10\ \text{m/s}^2 \cdot 10\ \text{m} = 200\ \text{J}'
result: 'Dla tej samej nieruchomej doniczki otrzymaliśmy trzy różne wartości: $0\ \text{J}$, $20\ \text{J}$ oraz $200\ \text{J}$.'
```

Który z tych trzech wyników jest „prawdziwy”? **Wszystkie trzy są całkowicie poprawne!** Wartość samej $E_p$ zależy od wybranego **poziomu odniesienia** (czyli miejsca, w którym umawiamy się na $h = 0$). W fizyce liczy się bowiem **zmiana energii potencjalnej** $\Delta E_p = m g \Delta h$. Jeśli doniczka spadnie z parapetu na podłogę pokoju (o $1\ \text{m}$ w dół), to niezależnie od tego, czy zero ustawimy na parapecie, podłodze czy na poziomie morza, jej energia potencjalna zmaleje dokładnie o $20\ \text{J}$ – i właśnie te $20\ \text{J}$ zamieni się w energię kinetyczną!

```callout
kind: zapamietaj
title: Poziom odniesienia wybierasz dla własnej wygody
text: 'Najwygodniej ustawić poziom zerowy ($h = 0$) w najniższym punkcie ruchu badanego ciała (np. na dole zjazdu kolejki górskiej albo na powierzchni podłogi). Wtedy wszystkie wysokości w zadaniu są dodatnie, a rachunki najprostsze.'
```

## Taniec energii potencjalnej i kinetycznej

W wielu zjawiskach z życia, techniki i sportu energia mechaniczna ($E_m = E_p + E_k$) nieustannie przelewa się między formą potencjalną a kinetyczną:

- **Kolejka górska (rollercoaster)**: łańcuch wciąga wagonik na **pierwsze, najwyższe wzniesienie** – tam zapas $E_p$ jest maksymalny. Zjeżdżając w dół, wagonik wymienia $E_p$ na $E_k$ i nabiera ogromnej prędkości. Potem wspina się na kolejne wzniesienia, znów zamieniając $E_k$ na $E_p$. Ponieważ tarcie i opór powietrza stopniowo rozpraszają część energii na ciepło, każde kolejne wzniesienie bez dodatkowego napędu musi być **niższe od poprzedniego**!
- **Wahadło i huśtawka**: w najwyższych punktach wychylenia ciało na ułamek sekundy zatrzymuje się ($E_k = 0$, $E_p$ maksymalne), a przechodząc przez najniższy punkt, porusza się najszybciej ($E_p$ minimalne, $E_k$ maksymalne).
- **Skok o tyczce**: piękny czterostopniowy łańcuch! Rozbieg daje dużą **energię kinetyczną** → przy wbiciu tyczki w dołek energia kinetyczna zamienia się w **energię potencjalną sprężystości** wygiętego włókna szklanego → prostująca się tyczka oddaje energię i zamienia ją w **energię potencjalną grawitacji** wysoko nad poprzeczką → podczas opadania na materac $E_p$ wraca w $E_k$, a materac rozprasza ją bezpiecznie na ciepło.
- **Elektrownia wodna**: woda spiętrzona za zaporą ma ogromną $E_p$, spadając kanałami, rozpędza się ($E_k$), napędza turbiny i generatory (energia elektryczna).

### Jak szybko spadnie ciało bez oporów ruchu?

```scene
model: fizyka/kolejka-energii
title: Z jaką prędkością wagonik dojedzie na dół?
caption: 'W modelu $g = 10\ \text{m/s}^2$, a opory ruchu to stała siła równa wybranemu procentowi ciężaru wagonika. Wysokości liczymy od dna pierwszej doliny. Tor jest w skali, wagonik powiększony, film przyspieszony.'
height: 460
params: { poziom: 0, wzory: true }
controls:
  - { id: h, label: Wysokość startu, type: slider, min: 5, max: 20, step: 1, value: 20, unit: m }
  - { id: masa, label: Masa wagonika, type: slider, min: 250, max: 750, step: 50, value: 500, unit: kg }
  - { id: tarcie, label: Opory ruchu, type: slider, min: 0, max: 20, step: 1, value: 0, unit: '% ciężaru' }
  - { id: jazda, label: Jazda, type: toggle, value: false }
steps:
  - title: 'Na górze: tylko energia potencjalna'
    text: 'Wagonik o masie 500 kg stoi 20 m nad dnem doliny i ma $E_p = mgh = 100\ \text{kJ}$. Nie porusza się, więc $E_k = 0$.'
    state: { h: 20, masa: 500, tarcie: 0, jazda: false }
  - title: 'Na dole: tylko energia kinetyczna'
    text: 'Bez oporów cała energia potencjalna zamieniła się w kinetyczną: $\frac{mv^2}{2} = 100\ \text{kJ}$. Dla 500 kg oznacza to $v = 20\ \text{m/s}$, czyli 72 km/h.'
    state: { h: 20, masa: 500, tarcie: 0, jazda: true, do: dolina }
  - title: Pusty wagonik
    text: 'Zmniejszamy masę o połowę. Słupki energii są dwa razy niższe (50 kJ), ale prędkość na dole się nie zmieniła: nadal 20 m/s.'
    state: { h: 20, masa: 250, tarcie: 0, jazda: true, do: dolina }
  - title: Pełny wagonik
    text: 'Przy 750 kg energia kinetyczna na dole to aż 150 kJ, a prędkość – znów 20 m/s. W równaniu $mgh = \frac{mv^2}{2}$ masa stoi po obu stronach, więc się skraca.'
    state: { h: 20, masa: 750, tarcie: 0, jazda: true, do: dolina }
  - title: Liczy się wysokość
    text: 'Start z 5 m, czyli cztery razy niżej. Prędkość na dole wynosi 10 m/s – jest tylko **dwa** razy mniejsza, bo $v = \sqrt{2gh} = \sqrt{2 \cdot 10 \cdot 5} = 10\ \text{m/s}$.'
    state: { h: 5, masa: 500, tarcie: 0, jazda: true, do: dolina }
  - title: 'Prawdziwy tor: opory ruchu'
    text: 'Z oporami wagonik ma na dole 18 m/s zamiast 20. Jego energia kinetyczna to 81 kJ, a brakujące 19 kJ rozproszyło się jako ciepło: $E_{p,\text{pocz}} = E_{k,\text{końc}} + E_{\text{rozpr}}$.'
    state: { h: 20, masa: 500, tarcie: 10, jazda: true, do: dolina }
  - title: Następne wzniesienie musi być niższe
    text: 'Po drugiej stronie wagonik nie dojeżdża już do poziomu startu: zatrzymuje się około 11 m nad doliną. Teraz Ty: z jakiej najmniejszej wysokości trzeba ruszyć przy oporach 10%, żeby przejechać 12-metrowe wzniesienie?'
    state: { h: 20, masa: 500, tarcie: 10, jazda: true, do: zwrot }
parts:
  - id: wagonik
    name: Wagonik
    text: 'Rusza bez prędkości. Masę zmieniasz suwakiem od 250 kg (pusty) do 750 kg (pełny pasażerów). Błękitna strzałka pokazuje prędkość. Wagonik stojący na starcie możesz przeciągnąć po torze wyżej albo niżej.'
  - id: tor
    name: Tor
    text: 'Dolina, wzniesienie 12 m, druga dolina (4 m) i stroma ściana. Z oporami tor w miejscach przejazdu robi się pomarańczowy – tam energia mechaniczna zamienia się w ciepło.'
  - id: poziom-startu
    name: Poziom startu
    text: 'Bez oporów wagonik po drugiej stronie dojeżdża dokładnie do tej linii. Z oporami zatrzymuje się niżej.'
  - id: energia-potencjalna
    name: Energia potencjalna
    text: '$E_p = mgh$, gdzie $h$ liczymy od dna pierwszej doliny (linia $h = 0$).'
  - id: energia-kinetyczna
    name: Energia kinetyczna
    text: '$E_k = \frac{mv^2}{2}$. Dwa razy większa prędkość to cztery razy większa energia kinetyczna.'
  - id: energia-rozproszona
    name: Energia rozproszona
    text: 'Część energii mechanicznej, którą opory ruchu zamieniły w ciepło. W tym modelu opory to stała siła, więc $E_{\text{rozpr}}$ rośnie równo z przebytą drogą: przy 10% ciężaru wagonika 500 kg siła wynosi 500 N i na 38 m zjazdu rozprasza 19 kJ.'
  - id: energia-calkowita
    name: Suma energii
    text: '$E_p + E_k + E_{\text{rozpr}}$. Nie zmienia się w czasie jazdy.'
```

Sprawdźmy, co wynika z zasady zachowania energii, gdy opory powietrza i tarcie są pomijalnie małe.

```derivation
title: 'Wyprowadzenie – Prędkość ciała spadającego lub zjeżdżającego bez oporów'
intro: 'Wagonik lub kamień o masie $m$ startuje z bezruchu z wysokości $h$. Poziom odniesienia ($h = 0$) wybieramy na dole zjazdu.'
steps:
  - label: 'Krok 1 – Bilans energii mechanicznej'
    text: 'Bez oporów ruchu cała początkowa energia potencjalna zamienia się na dole w energię kinetyczną:'
    eq: 'E_p = E_k'
    op: 'Podstawiamy wzory na energię potencjalną i kinetyczną'
    why: 'Na starcie ciało nie porusza się ($v = 0$), więc ma wyłącznie energię potencjalną $E_p = mgh$ ($h$ od ang. *height*). Na dole ($h = 0$) zostaje tylko energia kinetyczna $E_k = \frac{mv^2}{2}$ ($v$ od ang. *velocity*).'
  - eq: 'm g h = \frac{m v^2}{2}'
    op: 'Dzielimy obie strony równania przez masę $m$'
    why: 'Masa $m$ (od ang. *mass*) jest dodatnia ($m > 0$) i występuje jako czynnik po obu stronach, więc się skraca. Już tutaj widać, że końcowa prędkość nie zależy od masy ciała.'
  - label: 'Krok 2 – Wyznaczenie prędkości $v$'
    eq: 'g h = \frac{v^2}{2}'
    op: 'Mnożymy obie strony przez $2$'
    why: 'Pozbywamy się ułamka po prawej stronie, aby wyizolować kwadrat prędkości $v^2$.'
  - eq: 'v^2 = 2 g h'
    op: 'Wyciągamy pierwiastek kwadratowy z obu stron'
    why: 'Szukamy wartości prędkości, która jest nieujemna ($v \ge 0$), dlatego wybieramy pierwiastek dodatni.'
  - eq: 'v = \sqrt{2 g h}'
result: 'W idealnych warunkach (bez oporów) prędkość na dole wynosi $v = \sqrt{2gh}$.'
```

Co mówi ten wzór? W idealnych warunkach (bez oporów) prędkość na dole zjazdu albo na końcu spadania **nie zależy od masy ciała ani od kształtu toru**, lecz wyłącznie od różnicy wysokości $h$! Zarówno pusty, jak i pełny pasażerów wagonik rollercoastera rozpędzi się na dole zjazdu do tej samej prędkości (choć pełny wagonik będzie miał większą energię kinetyczną, bo ma większą masę).

W prawdziwym świecie zawsze działa pewien opór powietrza i tarcie, więc bilans wygląda tak:

$$
E_{p,\text{pocz}} = E_{k,\text{końc}} + E_{\text{rozpr}}
$$

Rzeczywista prędkość na dole jest więc zawsze nieco mniejsza niż $\sqrt{2gh}$, a różnica między energią początkową a końcową dokładnie mówi nam, ile dżuli uciekło na ciepło.

## Ćwiczenia i zadania

```match
title: Połącz moment ruchu z opisem energii mechanicznej
pairs:
  - { left: 'Wagonik kolejki górskiej na samym szczycie pierwszego wzniesienia (tuż przed zjazdem)', right: 'Maksymalna $E_p$, minimalna $E_k$' }
  - { left: 'Huśtawka przelatująca przez najniższy punkt toru', right: 'Minimalna $E_p$, maksymalna $E_k$' }
  - { left: 'Wygięta do granic możliwości tyczka w połowie skoku o tyczce', right: 'Duża energia potencjalna sprężystości w trakcie przekazywania jej skoczkowi' }
  - { left: 'Rowerzysta zjeżdżający ze stałą prędkością z wciśniętymi hamulcami', right: '$E_p$ maleje, $E_k$ jest stała, a nadmiar energii rozprasza się jako ciepło w hamulcach' }
```

```reveal
title: 'Zadanie 1: Energia kinetyczna rowerzysty i efekt podwojenia prędkości'
prompt: 'Rowerzysta wraz z rowerem ma masę $m = 80\ \text{kg}$ i jedzie z prędkością $v_1 = 18\ \text{km/h}$. Oblicz jego energię kinetyczną. Następnie sprawdź, ile wyniesie energia kinetyczna po rozpędzeniu się na zjeździe do $v_2 = 36\ \text{km/h}$.'
hint: 'Zamień najpierw obie prędkości na $\text{m/s}$, dzieląc przez $3{,}6$, a potem użyj wzoru $E_k = \frac{mv^2}{2}$.'
steps:
  - label: 'Krok 1 – Zamiana prędkości na jednostki układu SI'
    text: 'Przeliczamy pierwszą prędkość z $\text{km/h}$ na $\text{m/s}$:'
    eq: 'v_1 = \frac{18}{3{,}6}\ \text{m/s} = 5\ \text{m/s}'
    op: 'Przeliczamy w ten sam sposób drugą prędkość $v_2 = 36\ \text{km/h}$'
    why: 'Wzór na energię kinetyczną daje wynik w dżulach ($\text{J}$) tylko dla masy $m$ w kilogramach i prędkości $v$ (od ang. *velocity*) w $\text{m/s}$. Ponieważ $1\ \text{m/s} = 3{,}6\ \text{km/h}$, dzielimy przez $3{,}6$.'
  - eq: 'v_2 = \frac{36}{3{,}6}\ \text{m/s} = 10\ \text{m/s}'
    op: 'Podstawiamy $m = 80\ \text{kg}$ i $v_1 = 5\ \text{m/s}$ do wzoru $E_k = \frac{mv^2}{2}$'
    why: 'Do kwadratu podnosimy wyłącznie prędkość wraz z jej jednostką ($\text{m}^2/\text{s}^2$).'
  - label: 'Krok 2 – Energia kinetyczna dla $v_1 = 5\ \text{m/s}$'
    eq: 'E_{k1} = \frac{80\ \text{kg} \cdot (5\ \text{m/s})^2}{2}'
    op: 'Obliczamy potęgę ($5^2 = 25$) i dzielimy przez $2$'
    why: 'Jednostka $\text{kg} \cdot \frac{\text{m}^2}{\text{s}^2}$ to dżul ($\text{J}$), a $1000\ \text{J} = 1\ \text{kJ}$.'
  - eq: 'E_{k1} = 1000\ \text{J}'
    note: 'W kilodżulach to $E_{k1} = 1\ \text{kJ}$.'
    op: 'Obliczamy energię kinetyczną dla dwukrotnie większej prędkości $v_2 = 10\ \text{m/s}$'
    why: 'Ponownie korzystamy ze wzoru $E_k = \frac{mv^2}{2}$ dla tej samej masy $m = 80\ \text{kg}$.'
  - label: 'Krok 3 – Energia kinetyczna dla $v_2 = 10\ \text{m/s}$'
    eq: 'E_{k2} = \frac{80\ \text{kg} \cdot (10\ \text{m/s})^2}{2}'
    op: 'Wykonujemy potęgowanie ($10^2 = 100$) i dzielenie'
    why: 'Dwukrotnie większa prędkość po podniesieniu do kwadratu daje czterokrotnie większy czynnik ($2^2 = 4$).'
  - eq: 'E_{k2} = 4000\ \text{J}'
    note: 'W kilodżulach to $E_{k2} = 4\ \text{kJ}$.'
result: 'Dla $18\ \text{km/h}$ energia wynosi $1\ \text{kJ}$, a dla $36\ \text{km/h}$ już $4\ \text{kJ}$. Prędkość wzrosła $2$ razy, a energia kinetyczna aż **$4$ razy**!'
```

```reveal
title: 'Zadanie 2: Zjazd kolejką górską – teoria i rzeczywistość'
prompt: 'Wagonik kolejki górskiej o masie $m = 500\ \text{kg}$ rusza niemal z bezruchu ze szczytu o wysokości $h = 20\ \text{m}$ (przyjmij $g = 10\ \text{m/s}^2$). a) Jaką prędkość osiągnąłby na dole ($h = 0$), gdyby nie było żadnych oporów ruchu? b) W rzeczywistości zmierzono na dole prędkość $v_{\text{rzecz}} = 18\ \text{m/s}$. Ile energii rozproszyło się podczas zjazdu na ciepło i dźwięk?'
hint: 'W punkcie a) użyj wzoru $v = \sqrt{2gh}$. W punkcie b) porównaj początkową energię potencjalną z rzeczywistą energią kinetyczną na dole.'
steps:
  - label: 'Część a) – Prędkość bez oporów ruchu'
    text: 'Korzystamy ze wzoru $v = \sqrt{2gh}$ i podstawiamy dane:'
    eq: 'v = \sqrt{2 \cdot 10\ \text{m/s}^2 \cdot 20\ \text{m}}'
    op: 'Obliczamy iloczyn pod pierwiastkiem i pierwiastkujemy'
    why: 'Bez oporów masa wagonika skraca się w bilansie energii. Jednostka pod pierwiastkiem to $\text{m}^2/\text{s}^2$, więc po spierwiastkowaniu dostajemy $\text{m/s}$.'
  - eq: 'v = \sqrt{400\ \text{m}^2/\text{s}^2} = 20\ \text{m/s}'
    note: 'Po pomnożeniu przez $3{,}6$ odpowiada to prędkości $72\ \text{km/h}$.'
    op: 'W części b) obliczamy początkową energię potencjalną na szczycie ($E_p = mgh$)'
    why: 'Aby policzyć straty na tarcie i opór powietrza, musimy znać całkowity początkowy zapas energii na górze zjazdu.'
  - label: 'Część b) – Energia początkowa i rzeczywista energia końcowa'
    eq: 'E_p = 500\ \text{kg} \cdot 10\ \text{m/s}^2 \cdot 20\ \text{m} = 100\,000\ \text{J}'
    note: 'W kilodżulach to $E_p = 100\ \text{kJ}$.'
    op: 'Obliczamy rzeczywistą energię kinetyczną na dole dla $v_{\text{rzecz}} = 18\ \text{m/s}$'
    why: 'Podstawiamy zmierzoną prędkość do wzoru $E_k = \frac{mv^2}{2}$ ($E_k$ od ang. *kinetic energy*).'
  - eq: 'E_k = \frac{500\ \text{kg} \cdot (18\ \text{m/s})^2}{2}'
    op: 'Wyznaczamy $18^2 = 324$ i obliczamy wynik ($250 \cdot 324$)'
    why: 'Najpierw skracamy $\frac{500}{2} = 250$, a potem mnożymy przez $324$, co ułatwia rachunek.'
  - eq: 'E_k = 81\,000\ \text{J}'
    note: 'W kilodżulach to $E_k = 81\ \text{kJ}$.'
    op: 'Obliczamy energię rozproszoną z bilansu $E_{\text{rozpr}} = E_p - E_k$'
    why: 'Zgodnie z zasadą zachowania energii brakująca część energii mechanicznej nie zniknęła, lecz zamieniła się w ciepło i dźwięk.'
  - eq: 'E_{\text{rozpr}} = 100\ \text{kJ} - 81\ \text{kJ} = 19\ \text{kJ}'
result: 'a) Bez oporów wagonik osiągnąłby $20\ \text{m/s}$ ($72\ \text{km/h}$). b) Tarcie i opór powietrza rozproszyły $19\ \text{kJ}$, czyli $19\%$ początkowej energii.'
```

```reveal
title: 'Zadanie 3: Ile energii ma woda w elektrowni wodnej?'
prompt: 'W małej elektrowni wodnej każdej sekundy z wysokości $h = 30\ \text{m}$ spada na turbinę $m = 500\ \text{kg}$ wody (przyjmij $g = 10\ \text{m/s}^2$). Oblicz zmianę energii potencjalnej tej porcji wody.'
hint: 'Podstaw dane do wzoru $\Delta E_p = m g \Delta h$.'
steps:
  - label: 'Krok 1 – Wzór na zmianę energii potencjalnej'
    eq: '\Delta E_p = m g \Delta h'
    op: 'Podstawiamy masę wody, przyspieszenie ziemskie i różnicę wysokości'
    why: 'Symbol $\Delta$ oznacza zmianę wielkości. Woda opada o $\Delta h = 30\ \text{m}$, więc jej energia potencjalna $E_p$ (od ang. *potential energy*) maleje dokładnie o $mg\Delta h$.'
  - label: 'Krok 2 – Podstawienie danych i wynik'
    eq: '\Delta E_p = 500\ \text{kg} \cdot 10\ \text{m/s}^2 \cdot 30\ \text{m}'
    op: 'Obliczamy iloczyn w dżulach i zamieniamy na kilodżule'
    why: 'Jednostka $\text{kg} \cdot \frac{\text{m}}{\text{s}^2} \cdot \text{m}$ daje dżule ($\text{J}$), a $1000\ \text{J} = 1\ \text{kJ}$.'
  - eq: '\Delta E_p = 150\,000\ \text{J}'
    note: 'Czyli $\Delta E_p = 150\ \text{kJ}$.'
result: 'Zmiana energii potencjalnej wynosi $150\ \text{kJ}$. Ponieważ tyle energii dostarcza woda w każdej sekundzie, odpowiada to strumieniowi energii $150\ \text{kW}$ (część zostanie rozproszona w rurociągu i turbinie).'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Prędkość samochodu wzrosła z $30\ \text{km/h}$ do $90\ \text{km/h}$ (czyli trzykrotnie). Ile razy wzrosła jego energia kinetyczna?'
    options:
      - text: '$9$ razy'
        correct: true
      - text: '$3$ razy'
        feedback: 'Prędkość we wzorze $E_k = \frac{mv^2}{2}$ jest w kwadracie: $3^2 = 9$!'
      - text: '$6$ razy'
        feedback: 'Nie mnożymy przez $2$, tylko podnosimy czynnik zmiany prędkości do kwadratu: $3^2 = 9$.'
      - text: '$1{,}5$ razy'
        feedback: 'Wzrost prędkości powoduje znacznie szybszy (kwadratowy) wzrost energii kinetycznej.'
  - question: 'Książka o masie $1\ \text{kg}$ leży na blacie biurka o wysokości $0{,}8\ \text{m}$ na drugim piętrze ($7\ \text{m}$ nad chodnikiem). Co jest prawdą o jej energii potencjalnej grawitacji?'
    options:
      - text: 'Jej wartość zależy od wybranego poziomu odniesienia, ale zmiana $\Delta E_p$ przy zsunięciu książki na podłogę jest zawsze taka sama.'
        correct: true
      - text: 'Można ją obliczać wyłącznie względem poziomu morza.'
        feedback: 'Poziom odniesienia ($h = 0$) można wybrać dowolnie – w fizyce decyduje zmiana wysokości $\Delta h$.'
      - text: 'Energia potencjalna książki wynosi zawsze zero, ponieważ książka się nie porusza.'
        feedback: 'Brak ruchu oznacza $E_k = 0$, a nie $E_p = 0$!'
      - text: 'Energia potencjalna rośnie proporcjonalnie do kwadratu wysokości.'
        feedback: 'W $E_p = mgh$ wysokość występuje w pierwszej potędze – to prędkość w $E_k$ jest w kwadracie.'
  - question: 'Z tej samej wysokości $h = 5\ \text{m}$ upuszczono jednocześnie bez prędkości początkowej stalową kulkę o masie $1\ \text{kg}$ i drugą o masie $4\ \text{kg}$ (pomijamy opór powietrza, $g = 10\ \text{m/s}^2$). Jakie prędkości będą miały obie kulki tuż przed ziemią?'
    options:
      - text: 'Obie dokładnie taką samą: $10\ \text{m/s}$.'
        correct: true
      - text: 'Cięższa kulka będzie miała prędkość cztery razy większą.'
        feedback: 'W równaniu $mgh = \frac{mv^2}{2}$ masa się skraca, więc prędkość na dole zależy wyłącznie od wysokości i wynosi $10\ \text{m/s}$ dla obu kulek!'
      - text: 'Cięższa kulka będzie miała prędkość dwa razy większą.'
        feedback: 'Cięższa kulka ma $4$ razy większą energię kinetyczną, ale dokładnie taką samą prędkość!'
      - text: 'Obie osiągną $50\ \text{m/s}$.'
        feedback: 'Pamiętaj o pierwiastku ze wzoru $v = \sqrt{2gh}$ – z iloczynu $2 \cdot 10 \cdot 5$ (czyli $100$) dostajemy $10\ \text{m/s}$.'
  - question: 'Dlaczego w kolejce górskiej bez napędu na trasie każde kolejne wzniesienie musi być niższe od pierwszego szczytu startowego?'
    options:
      - text: 'Ponieważ tarcie i opór powietrza ciągle rozpraszają część energii mechanicznej w ciepło, więc nie starczy jej na powrót na pierwotną wysokość.'
        correct: true
      - text: 'Ponieważ przyspieszenie ziemskie $g$ maleje podczas jazdy.'
        feedback: 'Przyspieszenie ziemskie jest praktycznie stałe na całym torze kolejki.'
      - text: 'Ponieważ masa wagonika maleje w trakcie zjazdu.'
        feedback: 'Masa wagonika z pasażerami nie zmienia się w czasie przejazdu.'
      - text: 'To wyłącznie kwestia estetyki projektu.'
        feedback: 'Gdyby kolejne wzniesienie było wyższe, wagonik bez napędu nie dojechałby na jego szczyt i stoczył się z powrotem.'
  - question: 'Piłka o masie $0{,}5\ \text{kg}$ leci z prędkością $10\ \text{m/s}$. Ile wynosi jej energia kinetyczna?'
    options:
      - text: '$25\ \text{J}$'
        correct: true
      - text: '$50\ \text{J}$'
        feedback: 'We wzorze $E_k = \frac{mv^2}{2}$ trzeba jeszcze podzielić przez $2$ – połowa z $0{,}5 \cdot 100\ \text{J}$ to $25\ \text{J}$.'
      - text: '$5\ \text{J}$'
        feedback: 'Pamiętaj o podniesieniu prędkości do kwadratu: $10^2 = 100$.'
      - text: '$2{,}5\ \text{J}$'
        feedback: 'Sprawdź rachunek: połowa iloczynu $0{,}5 \cdot 100\ \text{J}$ wynosi $25\ \text{J}$.'
```

## Podsumowanie

- **Energia kinetyczna** wynosi $E_k = \frac{mv^2}{2}$. Prędkość wchodzi w kwadracie, dlatego dwukrotnie szybszy samochód ma aż **czterokrotnie** większą energię kinetyczną i czterokrotnie dłuższą drogę hamowania.
- Przed podstawieniem prędkości do wzoru na $E_k$ zawsze zamieniamy $\text{km/h}$ na $\text{m/s}$ (dzieląc przez $3{,}6$).
- **Energia potencjalna grawitacji** wynosi $E_p = mgh$. Jej wartość zależy od wybranego poziomu odniesienia, lecz fizyczne skutki zależą od **zmiany** $\Delta E_p = mg\Delta h$.
- Bez oporów ruchu przemiana $E_p \to E_k$ daje prędkość $v = \sqrt{2gh}$, niezależną od masy ciała.
- W rzeczywistych układach część energii mechanicznej rozprasza się w ciepło: $E_{p,\text{pocz}} = E_{k,\text{końc}} + E_{\text{rozpr}}$.
