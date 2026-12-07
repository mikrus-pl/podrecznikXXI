---
title: 'Zderzenia sprężyste i niesprężyste: kiedy zachowuje się pęd, a kiedy także energia?'
requirements: ["II.15", "II.16", "II.20", "II.26.b"]
minutes: 50
status: recenzja
goals:
  - rozróżnisz zderzenia doskonale niesprężyste, częściowo sprężyste i doskonale sprężyste pod względem zachowania pędu oraz energii kinetycznej,
  - wyznaczysz prędkość wspólną ciał po zderzeniu doskonale niesprężystym i obliczysz, jaka część energii kinetycznej zamieniła się w energię wewnętrzną,
  - rozwiążesz dwuetapowe zadania z wahadłem balistycznym, poprawnie rozdzielając etap zachowania pędu od etapu zachowania energii mechanicznej,
  - wyprowadzisz krok po kroku wzory na prędkości dwóch ciał po centralnym zderzeniu doskonale sprężystym i zinterpretujesz trzy kluczowe przypadki graniczne mas,
  - ocenisz rodzaj zderzenia na podstawie danych pomiarowych z toru powietrznego poprzez kontrolę bilansu pędu i energii kinetycznej.
keywords: [zderzenie sprężyste, zderzenie niesprężyste, zderzenie częściowo sprężyste, zasada zachowania pędu, energia kinetyczna, energia wewnętrzna, wahadło balistyczne, tor powietrzny]
---

## Dlaczego kula bilardowa oddaje cały ruch, a wagony po sprzęgnięciu grzeją zderzaki?

Gdy na stole bilardowym biała bila uderza centralnie w nieruchomą czerwoną bilę o tej samej masie, dzieje się coś zaskakującego: biała bila niemal natychmiast staje w miejscu, a czerwona odjeżdża z praktycznie taką samą prędkością. Gdy jednak dwa wagony kolejowe o równych masach zderzają się i łączą sprzęgiem automatycznym, oba jadą dalej razem z połową początkowej prędkości, a aż połowa początkowej energii ruchu zamienia się w ciepło w sprężynach i amortyzatorach zderzaków oraz w huk uderzenia.

W obu zderzeniach układ jest izolowany w kierunku poziomym, więc **całkowity pęd zachowuje się bez wyjątku**. Dlaczego więc raz energia kinetyczna zostaje w pełni w ruchu ciał, a innym razem w dużej części „znika” z bilansu mechanicznego? W tej lekcji nauczysz się bezbłędnie rozróżniać rodzaje zderzeń, precyzyjnie liczyć straty energii kinetycznej, rozwiązywać klasyczne zadania z wahadłem balistycznym oraz wyprowadzać wzory na zderzenie doskonale sprężyste bez ani jednego skrótu myślowego.

```recap
title: Zanim zaczniesz – odśwież zasadę zachowania pędu, energię i różnicę kwadratów
prompt: Wybierz kartę, jeśli chcesz przypomnieć sobie bilans pędu ze znakami, wzory na energię mechaniczną albo rozkład różnicy kwadratów.
tabs:
  - label: Zasada zachowania pędu ze znakami
    text: 'W układzie izolowanym (lub wzdłuż osi $OX$, dla której składowa wypadkowej siły zewnętrznej wynosi zero) suma składowych pędu przed zderzeniem równa się sumie składowych pędu po zderzeniu: $m_1 v_{1x} + m_2 v_{2x} = m_1 u_{1x} + m_2 u_{2x}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/ped-poped-i-zasada-zachowania-pedu
    linkLabel: Otwórz lekcję o pędzie i zasadzie zachowania pędu
  - label: Zasada zachowania energii całkowitej
    text: 'Energia nigdy nie ginie ani nie powstaje z niczego – zmienia jedynie formę. Gdy podczas zderzenia maleje całkowita energia kinetyczna, ubytek $\Delta E_{\text{wew}} = E_{k,\text{pocz}} - E_{k,\text{końc}}$ przechodzi w energię wewnętrzną ciał (ciepło, trwałe odkształcenia) i falę dźwiękową.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-ii-1
    linkLabel: Otwórz lekcję o formach energii i jej zachowaniu
  - label: Energia kinetyczna i potencjalna grawitacji
    text: 'Energia kinetyczna ciała o masie $m$ i prędkości $v$ to skalar nieujemny $E_k = \frac{1}{2}mv^2$ (nie zależy od zwrotu wektora prędkości!). Energia potencjalna grawitacji na wysokości $h$ nad poziomem odniesienia wynosi $E_p = mgh$.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-ii-2
    linkLabel: Otwórz lekcję o energii kinetycznej i potencjalnej
  - label: Różnica kwadratów a² − b²
    text: 'Dla dowolnych liczb rzeczywistych $a$ i $b$ zachodzi tożsamość $a^2 - b^2 = (a - b)(a + b)$. Pozwala ona w jednej linijce zamienić kwadratowe równanie bilansu energii w zderzeniu sprężystym na proste równanie liniowe.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Otwórz lekcję o wzorach skróconego mnożenia
```

## Trzy rodzaje zderzeń w układzie izolowanym

W każdym zderzeniu dwóch ciał w układzie izolowanym (albo trwającym tak krótko, że popęd sił zewnętrznych jest pomijalnie mały) siły wzajemnego oddziaływania są siłami wewnętrznymi i spełniają III zasadę dynamiki Newtona. Dlatego **całkowity pęd układu jest zachowany w każdym rodzaju zderzenia** – pęd jest wektorem i nie może „zamienić się w ciepło”.

To, co odróżnia rodzaje zderzeń, dotyczy **całkowitej energii kinetycznej** obu ciał: czy energia odkształcenia w chwili największego ściśnięcia ciał wraca w całości do ich ruchu, czy też częściowo rozprasza się jako ciepło i trwałe odkształcenie.

| Rodzaj zderzenia | Zachowanie ciał po zderzeniu | Całkowity pęd układu | Całkowita energia kinetyczna | Co dzieje się z energią w chwili zderzenia? |
| :--- | :--- | :--- | :--- | :--- |
| **Doskonale niesprężyste** | Ciała łączą się i poruszają dalej razem z jedną wspólną prędkością $\vec{u}$ | **Zachowany** ($\vec{p}_{\text{pocz}} = \vec{p}_{\text{końc}}$) | **Nie jest zachowana** ($E_{k,\text{końc}} < E_{k,\text{pocz}}$ – największa możliwa strata przy danym pędzie) | Maksymalna możliwa część $E_k$ przechodzi w energię wewnętrzną (trwałe odkształcenie, ciepło) i dźwięk |
| **Częściowo sprężyste** | Ciała odbijają się i rozdzielają, ale prędkość oddalania jest mniejsza niż prędkość zbliżania | **Zachowany** ($\vec{p}_{\text{pocz}} = \vec{p}_{\text{końc}}$) | **Nie jest zachowana** ($E_{k,\text{końc}} < E_{k,\text{pocz}}$) | Część $E_k$ wraca do ruchu po odbiciu, a część przechodzi w ciepło, dźwięk i odkształcenie (np. piłka upuszczona na asfalt) |
| **Doskonale sprężyste** | Ciała odbijają się bez trwałych odkształceń | **Zachowany** ($\vec{p}_{\text{pocz}} = \vec{p}_{\text{końc}}$) | **Zachowana** ($E_{k,\text{końc}} = E_{k,\text{pocz}}$) | W chwili kontaktu $E_k$ przechodzi przejściowo w energię potencjalną sprężystości, a następnie w $100\%$ wraca do energii kinetycznej |

```callout
kind: uwaga
title: Energia całkowita jest zawsze zachowana – ginie tylko energia kinetyczna!
text: 'Mówiąc potocznie o „stracie energii” w zderzeniu niesprężystym, zawsze mamy na myśli **ubytek energii kinetycznej** (mechanicznej) $\Delta E_k = E_{k,\text{końc}} - E_{k,\text{pocz}} < 0$. Całkowita energia układu izolowanego (suma energii kinetycznej oraz energii wewnętrznej ciał i dźwięku) jest **zawsze zachowana**! Ponadto zwróć uwagę, że w zderzeniu niesprężystym całkowity pęd układu przed zderzeniem może być różny od zera, więc po zderzeniu ciało złożone nadal się porusza – oznacza to, że nie zawsze cała energia kinetyczna zamienia się w ciepło (100% energii kinetycznej ginie tylko wtedy, gdy całkowity pęd układu wynosi zero, a więc ciała po zderzeniu stają w miejscu).'
```

## Zobacz bilans pędu i energii na żywo: tor powietrzny

Przejdź krok po kroku przez poniższą symulację toru powietrznego. Obserwuj równocześnie górne słupki pędu (które mają znak: w prawo $+$ lub w lewo $-$) oraz dolny słupek całkowitej energii kinetycznej (która jest zawsze nieujemna).

```scene
model: fizyka/zderzenia-i-odrzut-rakiety
title: 'Tor powietrzny: bilans pędu i energii w zderzeniu'
caption: 'Prędkości mają znak: plus – w prawo, minus – w lewo. Słupki pędu rosną od osi zera w prawo albo w lewo. Rodzaj zderzenia wybierasz przełącznikiem nad torem. Wszystkie liczby są liczone na bieżąco z mas i prędkości wózków.'
height: 450
markers: false
params: { tryb: zderzenie }
controls:
  - { id: ma, label: Masa wózka A, type: slider, min: 1, max: 5, step: 1, value: 2, unit: kg }
  - { id: va, label: Prędkość wózka A, type: slider, min: 0, max: 6, step: 1, value: 4, unit: 'm/s' }
  - { id: mb, label: Masa wózka B, type: slider, min: 1, max: 5, step: 1, value: 3, unit: kg }
  - { id: vb, label: Prędkość wózka B, type: slider, min: -6, max: 2, step: 1, value: 0, unit: 'm/s' }
steps:
  - title: Jeden wózek jedzie, drugi stoi
    text: 'Wózek A (2 kg) jedzie w prawo $4\ \text{m/s}$, wózek B (3 kg) stoi. Pęd układu to $2 \cdot 4 + 3 \cdot 0 = +8\ \text{kg·m/s}$. Po sczepieniu ten sam pęd niesie masa 5 kg, więc $v = \frac{8}{5} = 1{,}6\ \text{m/s}$. Słupek sumy pędów nawet nie drgnął.'
    state: { ma: 2, va: 4, mb: 3, vb: 0, rodzaj: niesprezyste }
  - title: Kto stracił, kto zyskał
    text: 'Puść wózki jeszcze raz i patrz na dwa górne słupki. Pęd A spada z $+8$ do $+3{,}2$, pęd B rośnie z $0$ do $+4{,}8$. A stracił dokładnie tyle, ile zyskał B – bo w czasie zderzenia wózki działają na siebie siłami równymi i przeciwnymi przez ten sam czas.'
    focus: ped
    state: { ma: 2, va: 4, mb: 3, vb: 0, rodzaj: niesprezyste }
  - title: Naprzeciw siebie – pędy ze znakiem
    text: 'Teraz B jedzie w lewo: $v_2 = -1\ \text{m/s}$. Jego słupek rośnie w lewo od zera. Suma: $2 \cdot 4 + 3 \cdot (-1) = +5\ \text{kg·m/s}$. Po sczepieniu $v = \frac{+5}{5} = +1\ \text{m/s}$ – wynik dodatni, więc oba jadą w prawo.'
    state: { ma: 2, va: 4, mb: 3, vb: -1, rodzaj: niesprezyste }
  - title: A energia kinetyczna?
    text: 'Przed zderzeniem wózki miały razem $\frac{1}{2} \cdot 2 \cdot 4^2 + \frac{1}{2} \cdot 3 \cdot 1^2 = 17{,}5\ \text{J}$, po sczepieniu zostaje $\frac{1}{2} \cdot 5 \cdot 1^2 = 2{,}5\ \text{J}$. Ubyło $15\ \text{J}$: poszło w odkształcenie zderzaków i ciepło. Pęd nie ma takiej „furtki” – jest wektorem i nie może zamienić się w ciepło.'
    focus: energia
    state: { ma: 2, va: 4, mb: 3, vb: -1, rodzaj: niesprezyste }
  - title: Te same wózki, zderzenie sprężyste
    text: 'Wózki ze sprężystymi zderzakami odbijają się: A wraca z prędkością $-2\ \text{m/s}$, B odjeżdża z $+3\ \text{m/s}$. Pęd: $2 \cdot (-2) + 3 \cdot 3 = +5$ – ten sam. Tym razem zachowana jest także energia kinetyczna: $17{,}5\ \text{J}$.'
    state: { ma: 2, va: 4, mb: 3, vb: -1, rodzaj: sprezyste }
  - title: Równe masy – wymiana prędkości
    text: 'Wózek A (3 kg) z prędkością $4\ \text{m/s}$ uderza sprężyście w stojący wózek B o tej samej masie. A staje w miejscu, a B odjeżdża z prędkością $4\ \text{m/s}$ – wózki wymieniają się prędkościami, jak bile na stole bilardowym.'
    state: { ma: 3, va: 4, mb: 3, vb: 0, rodzaj: sprezyste }
  - title: Zderzenie czołowe z przykładu 1
    text: 'Wózek 2 kg jedzie w prawo $5\ \text{m/s}$, wózek 3 kg w lewo $5\ \text{m/s}$ i sczepiają się. Pęd: $10 - 15 = -5\ \text{kg·m/s}$, więc razem jadą w lewo $1\ \text{m/s}$. Z 62,5 J energii kinetycznej zostaje tylko 2,5 J – 96% zamieniło się w energię wewnętrzną.'
    state: { ma: 2, va: 5, mb: 3, vb: -5, rodzaj: niesprezyste }
  - title: Twoja kolej
    text: 'Ustaw wózek A: 4 kg i $3\ \text{m/s}$, wózek B: 2 kg i $-3\ \text{m/s}$. Zanim puścisz wózki, policz sumę pędów i przewidź, w którą stronę pojadą po sczepieniu. Potem sprawdź to samo dla zderzenia sprężystego.'
    state: { ma: 4, va: 3, mb: 2, vb: -3, rodzaj: niesprezyste }
parts:
  - id: wozek-a
    name: Wózek A
    text: 'Strzałka nad wózkiem to jego prędkość ze znakiem. Pęd wózka: $p = m \cdot v$.'
  - id: wozek-b
    name: Wózek B
    text: 'Gdy jedzie w lewo, jego prędkość i pęd są ujemne.'
  - id: tor-powietrzny
    name: Tor powietrzny
    text: 'Z otworków wydmuchiwane jest powietrze, wózki unoszą się na jego poduszce i suną prawie bez tarcia – siły zewnętrzne w poziomie są pomijalne.'
  - id: ped
    name: Bilans pędu
    text: 'Pęd każdego wózka osobno i ich suma. Suma jest taka sama przed zderzeniem i po nim – w każdym rodzaju zderzenia.'
  - id: energia
    name: Energia kinetyczna
    text: 'Łączna energia kinetyczna obu wózków. Zachowuje się tylko w zderzeniu sprężystym.'
```

```callout
kind: doswiadczenie
title: 'Doświadczenie: Porównanie zderzeń sprężystych i niesprężystych na torze powietrznym'
text: |
  Aby doświadczalnie zweryfikować różnicę między rodzajami zderzeń na wypoziomowanym torze powietrznym z dwiema bramkami optycznymi, wykonaj dwie serie pomiarów dla dwóch wózków o znanych masach $m_1$ i $m_2$:
  1. **Seria zderzeń niemal sprężystych (zderzaki magnetyczne lub sprężyste):** wózki zbliżają się do siebie, odpychają bez zetknięcia (pole magnetyczne nie powoduje tarcia ani trwałych odkształceń) i przejeżdżają ponownie przez bramki. Z czasów przelotu przesłon wyznacz prędkości ze znakiem przed i po zderzeniu, a następnie porównaj $p_{\text{pocz}, x}$ z $p_{\text{końc}, x}$ oraz $E_{k,\text{pocz}}$ z $E_{k,\text{końc}}$. Obie wielkości powinny być zachowane w granicach niepewności pomiarowej (resztkowy opór powietrza powoduje jedynie minimalny spadek $E_k$ rzędu kilku procent).
  2. **Seria zderzeń doskonale niesprężystych (zderzaki z rzepem lub kulką z plasteliny):** po zderzeniu wózki sczepiają się i przejeżdżają wspólnie przez jedną bramkę. Sprawdź, że całkowity pęd wzdłuż toru nadal pozostaje zachowany w granicach niepewności (co pozwala też wyznaczyć nieznaną prędkość lub masę jednego z wózków!), natomiast całkowita energia kinetyczna wyraźnie maleje.
```

## Zderzenie doskonale niesprężyste i bilans strat energii

W zderzeniu doskonale niesprężystym dwa ciała o masach $m_1$ i $m_2$ poruszające się przed zderzeniem wzdłuż osi $OX$ ze składowymi prędkości $v_{1x}$ i $v_{2x}$ łączą się w jedno ciało o masie $m_1 + m_2$ i poruszają się dalej ze wspólną składową prędkości $u_x$. Równanie zasady zachowania pędu ma wtedy postać:

$$
m_1 v_{1x} + m_2 v_{2x} = (m_1 + m_2)\,u_x \implies u_x = \frac{m_1 v_{1x} + m_2 v_{2x}}{m_1 + m_2}
$$

Zobaczmy w pierwszym przykładzie, jak dokładnie obliczyć wspólną prędkość oraz ile dżuli i jaki procent początkowej energii kinetycznej zamieniło się w energię wewnętrzną, gdy dwa ciała jadą naprzeciw siebie.

```derivation
title: 'Przykład 1: Zderzenie czołowe doskonale niesprężyste i bilans strat energii'
intro: 'Dwa wózki na wypoziomowanym torze powietrznym jadą dokładnie naprzeciw siebie i po zderzeniu sczepiają się. Wózek 1 o masie $m_1 = 2{,}0\ \text{kg}$ porusza się w prawo z prędkością $v_1 = 5{,}0\ \text{m/s}$, a wózek 2 o masie $m_2 = 3{,}0\ \text{kg}$ porusza się w lewo z prędkością $v_2 = 5{,}0\ \text{m/s}$. Wyznacz: a) składową prędkości wspólnej $u_x$ po sczepieniu, b) ilość energii kinetycznej zamienionej w energię wewnętrzną $\Delta E_{\text{wew}}$ oraz jej udział procentowy.'
parts:
  - label: 'a) Wspólna składowa prędkości po sczepieniu'
    task: '\begin{gathered}m_1 = 2{,}0\ \text{kg},\; v_{1x} = +5{,}0\ \text{m/s}, \\ m_2 = 3{,}0\ \text{kg},\; v_{2x} = -5{,}0\ \text{m/s} \implies u_x =\;?\end{gathered}'
    idea: 'Wybieramy oś $OX$ w prawo, nadajemy przeciwnie skierowanej prędkości wózka 2 znak minus ($v_{2x} = -5{,}0\ \text{m/s}$) i wyznaczamy $u_x$ na literach z zasady zachowania pędu (zaniedbując tarcie i opór powietrza).'
    steps:
      - eq: 'm_1 v_{1x} + m_2 v_{2x} = (m_1 + m_2)\,u_x'
        op: 'Dzielimy obie strony przez sumę mas $(m_1 + m_2) > 0$'
        why: 'Przekształcamy wzór na literach, zanim wstawimy jakiekolwiek wartości liczbowe.'
      - eq: 'u_x = \frac{m_1 v_{1x} + m_2 v_{2x}}{m_1 + m_2}'
        op: 'Sprawdzamy jednostki i podstawiamy dane ze znakami: $v_{1x} = +5{,}0\ \text{m/s}$, $v_{2x} = -5{,}0\ \text{m/s}$'
        why: 'Jednostka licznika to $\text{kg}\cdot\text{m/s}$, mianownika $\text{kg}$, więc wynik ma jednostkę $\text{m/s}$. Znak minus przy $v_{2x}$ jest kluczowy – wózek 2 jedzie przeciwnie do osi $OX$.'
      - eq: '\begin{gathered}u_x = \\ \frac{2{,}0\ \text{kg} \cdot 5{,}0\ \text{m/s} + 3{,}0\ \text{kg} \cdot (-5{,}0\ \text{m/s})}{2{,}0\ \text{kg} + 3{,}0\ \text{kg}}\end{gathered}'
        op: 'Obliczamy osobno pędy w liczniku ($+10$ oraz $-15\ \text{kg}\cdot\text{m/s}$) i sumę mas w mianowniku ($5{,}0\ \text{kg}$)'
        why: 'Pęd cięższego wózka jadącego w lewo ma większą wartość niż pęd lżejszego wózka jadącego w prawo.'
      - eq: '\begin{gathered}u_x = \\ \frac{10\ \text{kg}\cdot\text{m/s} - 15\ \text{kg}\cdot\text{m/s}}{5{,}0\ \text{kg}}\end{gathered}'
        op: 'Odejmujemy w liczniku ($10 - 15 = -5{,}0\ \text{kg}\cdot\text{m/s}$) i dzielimy przez $5{,}0\ \text{kg}$'
        why: 'Wynik ujemny informuje nas jednoznacznie, że sczepione wózki poruszają się w lewo (przeciwnie do osi $OX$).'
    final: 'u_x = -1{,}0\ \text{m/s}'
  - label: 'b) Energia kinetyczna zamieniona w energię wewnętrzną (w dżulach i w procentach)'
    task: '\begin{gathered}\Delta E_{\text{wew}} = E_{k,\text{pocz}} - E_{k,\text{końc}}, \\ \frac{\Delta E_{\text{wew}}}{E_{k,\text{pocz}}} \cdot 100\% =\;?\end{gathered}'
    idea: 'Obliczamy łączną energię kinetyczną przed zderzeniem (pamiętając, że kwadrat ujemnej składowej prędkości jest dodatni!), następnie energię kinetyczną połączonych wózków po zderzeniu, a na końcu ich różnicę i iloraz procentowy.'
    steps:
      - label: 'Całkowita energia kinetyczna przed zderzeniem'
        eq: 'E_{k,\text{pocz}} = \frac{1}{2} m_1 v_{1x}^2 + \frac{1}{2} m_2 v_{2x}^2'
        op: 'Podstawiamy dane liczbowe z jednostkami i obliczamy kwadraty prędkości'
        why: 'Energia kinetyczna jest skalarem nieujemnym: dla wózka 2 mamy $(-5{,}0\ \text{m/s})^2 = +25\ \text{m}^2/\text{s}^2$, więc obie energie kinetyczne się **dodają**, nigdy nie odejmują!'
      - eq: '\begin{gathered}E_{k,\text{pocz}} = \frac{1}{2} \cdot 2{,}0\ \text{kg} \cdot (5{,}0\ \text{m/s})^2 \\ + \frac{1}{2} \cdot 3{,}0\ \text{kg} \cdot (-5{,}0\ \text{m/s})^2 \\ = 25\ \text{J} + 37{,}5\ \text{J} = 62{,}5\ \text{J}\end{gathered}'
        op: 'Obliczamy całkowitą energię kinetyczną połączonych wózków po zderzeniu ze wzoru $E_{k,\text{końc}} = \frac{1}{2}(m_1 + m_2) u_x^2$'
        why: 'Jednostka $\text{kg}\cdot\text{m}^2/\text{s}^2 = \text{J}$. Po sczepieniu oba wózki poruszają się razem z prędkością $u_x = -1{,}0\ \text{m/s}$.'
      - eq: '\begin{gathered}E_{k,\text{końc}} = \frac{1}{2}(2{,}0\ \text{kg} + 3{,}0\ \text{kg})(-1{,}0\ \text{m/s})^2 \\ = \frac{1}{2} \cdot 5{,}0\ \text{kg} \cdot 1{,}0\ \text{m}^2/\text{s}^2 = 2{,}5\ \text{J}\end{gathered}'
        op: 'Odejmujemy $E_{k,\text{końc}}$ od $E_{k,\text{pocz}}$, aby wyznaczyć ilość energii zamienionej w energię wewnętrzną'
        why: 'Z zasady zachowania energii całkowitej cały ubytek energii kinetycznej układu izolowanego przeszedł w energię wewnętrzną zderzaków (ciepło, odkształcenie) oraz dźwięk.'
      - eq: '\begin{gathered}\Delta E_{\text{wew}} = E_{k,\text{pocz}} - E_{k,\text{końc}} \\ = 62{,}5\ \text{J} - 2{,}5\ \text{J} = 60\ \text{J}\end{gathered}'
        op: 'Obliczamy udział procentowy utraconej energii kinetycznej: $\frac{\Delta E_{\text{wew}}}{E_{k,\text{pocz}}} \cdot 100\%$'
        why: 'Dzielimy energię rozproszoną ($60\ \text{J}$) przez początkową energię kinetyczną ($62{,}5\ \text{J}$): $\frac{60}{62{,}5} = \frac{120}{125} = \frac{24}{25} = 0{,}96$.'
      - eq: '\begin{gathered}\frac{60\ \text{J}}{62{,}5\ \text{J}} \cdot 100\% \\ = 0{,}96 \cdot 100\% = 96\%\end{gathered}'
        op: 'Zestawiamy wynik końcowy w dżulach oraz w procentach'
        why: 'W zderzeniu czołowym dwóch przeciwnie jadących wózków zniknęło niemal całe $E_k$ – w ruchu pozostało zaledwie $4\%$ początkowej energii kinetycznej.'
    final: '\begin{gathered}\Delta E_{\text{wew}} = 60\ \text{J} \\ \left(96\%\text{ początkowej } E_k\right)\end{gathered}'
result: 'Po zderzeniu połączone wózki jadą w lewo z prędkością $1{,}0\ \text{m/s}$, a aż $60\ \text{J}$ ($96\%$ początkowej energii kinetycznej) zamieniło się w ciepło i odkształcenie zderzaków. To właśnie dlatego zderzenia czołowe na drodze są nieporównywalnie bardziej niszczące niż najechanie na tył pojazdu jadącego w tę samą stronę!'
```

## Klasyk maturalny: wahadło balistyczne (dwa etapy, dwa różne prawa!)

Jak zmierzyć prędkość pocisku lecącego $400\ \text{m/s}$ bez ultraszybkiej kamery? Fizycy od XVIII wieku używają **wahadła balistycznego**: ciężkiego drewnianego klocka o masie $M$ zawieszonego na lekkich linkach. Pocisk o małej masie $m$ leci poziomo, wbija się w klocek i w nim zostaje, po czym cały układ wychyla się w górę na mierzalną wysokość $h$.

Najważniejszy sekret tego zadania to **rozbicie zjawiska na dwa oddzielne etapy**:
1. **Etap 1 (samo wbicie pocisku w klocek – ułamek milisekundy):** zderzenie jest **doskonale niesprężyste**! Podczas krótkiego wbicia w kierunku poziomym **pęd jest zachowany**, natomiast **energia kinetyczna NIE jest zachowana** (ogromna większość energii pocisku rozrywa włókna drewna i grzeje klocek!).
2. **Etap 2 (wznoszenie klocka z tkwiącym już w środku pociskiem na wysokość $h$):** w trakcie wychylenia **pęd NIE jest zachowany** (składowa pozioma siły naciągu nici wyhamowuje klocek w poziomie, a niezrównoważona wypadkowa ciężaru i naciągu zmienia również pęd pionowy!), natomiast **energia mechaniczna JEST zachowana** (siła naciągu nici działa zawsze prostopadle do toru, więc nie wykonuje pracy, a opór powietrza zaniedbujemy).

```recap
title: Potrzebujesz odświeżyć zamianę energii kinetycznej na potencjalną i pierwiastkowanie?
prompt: W drugim etapie wahadła balistycznego zamieniamy energię kinetyczną na energię potencjalną grawitacji i wyznaczamy prędkość pod pierwiastkiem. Rozwiń kartę, jeśli chcesz to przypomnieć.
tabs:
  - label: 'Zamiana energii kinetycznej na potencjalną'
    text: 'Gdy ciało o masie $M_{\text{całk}}$ wznosi się bez oporów ruchu z prędkością początkową $u$ na maksymalną wysokość $h$ (gdzie chwilowo się zatrzymuje), zachodzi $\frac{1}{2} M_{\text{całk}} u^2 = M_{\text{całk}} g h$. Masa skraca się po obu stronach!'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-ii-2
    linkLabel: Otwórz lekcję o energii kinetycznej i potencjalnej
  - label: Wyznaczanie u z równania u² = 2gh
    text: 'Ponieważ wartość prędkości $u$ jest liczbą dodatnią ($u > 0$), z równania $u^2 = 2gh$ otrzymujemy jedyne rozwiązanie fizyczne $u = \sqrt{2gh}$. Jednostka pod pierwiastkiem to $\frac{\text{m}}{\text{s}^2}\cdot\text{m} = \frac{\text{m}^2}{\text{s}^2}$, a po spierwiastkowaniu $\text{m/s}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
    linkLabel: Otwórz lekcję o potęgach i pierwiastkach
```

```derivation
title: 'Przykład 2: Wahadło balistyczne – wyznaczenie prędkości pocisku z wysokości wychylenia'
intro: 'Pocisk o masie $m = 0{,}010\ \text{kg}$ ($10\ \text{g}$) leci poziomo i wbija się w spoczywający drewniany klocek o masie $M = 1{,}99\ \text{kg}$ zawieszony na lekkich, nierozciągliwych niciach. Klocek wraz z pociskiem wznosi się na maksymalną wysokość $h = 0{,}20\ \text{m}$ ponad położenie początkowe. Przyjmujemy $g = 10\ \text{m/s}^2$ i zaniedbujemy opór powietrza. Wyznacz początkową prędkość pocisku $v_0$.'
task: '\begin{gathered}m = 0{,}010\ \text{kg},\; M = 1{,}99\ \text{kg}, \\ h = 0{,}20\ \text{m},\; g = 10\ \text{m/s}^2 \implies v_0 =\;?\end{gathered}'
idea: 'Rozdzielamy zjawisko na dwa etapy i rozwiązujemy zadanie od końca: z etapu 2 (wznoszenie na wysokość $h$, gdzie energia mechaniczna jest zachowana) wyznaczamy prędkość $u$ klocka z pociskiem tuż po wbiciu, a następnie podstawiamy ją do równania zasady zachowania pędu z etapu 1 (niesprężyste wbicie pocisku).'
steps:
  - label: 'Etap 2 – Wznoszenie wahadła (zasada zachowania energii mechanicznej)'
    eq: '\frac{1}{2}(m + M) u^2 = (m + M) g h'
    op: 'Dzielimy obie strony przez dodatnią masę całkowitą $(m + M) > 0$ i mnożymy przez $2$'
    why: 'Tuż po wbiciu pocisku układ ma energię kinetyczną $\frac{1}{2}(m + M)u^2$ (na poziomie odniesienia $h_0 = 0$), a w najwyższym punkcie zatrzymuje się chwilowo, więc cała ta energia staje się energią potencjalną grawitacji $(m + M)gh$. Masa $(m + M)$ skraca się po obu stronach.'
  - eq: 'u^2 = 2gh'
    op: 'Pierwiastkujemy obie strony (ponieważ wartość prędkości $u > 0$)'
    why: 'Otrzymujemy wyrażenie na prędkość układu tuż po wbiciu pocisku: $u = \sqrt{2gh}$.'
  - eq: 'u = \sqrt{2gh}'
    op: 'Podstawiamy $u = \sqrt{2gh}$ do równania zasady zachowania pędu z etapu 1 ($m v_0 = (m + M)\,u$)'
    why: 'W etapie 1 (wbicie pocisku) czas oddziaływania jest ułamkiem milisekundy, więc klocek nie zdążył się jeszcze wychylić i nici są pionowe – w kierunku poziomym nie działają siły zewnętrzne. Energia kinetyczna NIE jest tu zachowana!'
  - label: 'Etap 1 – Wbicie pocisku w klocek (zasada zachowania pędu w poziomie)'
    eq: 'm v_0 = (m + M)\sqrt{2gh}'
    op: 'Dzielimy obie strony przez masę pocisku $m > 0$'
    why: 'Uzyskujemy gotowy wzór końcowy na literach, który łączy oba prawa fizyczne bez zbędnych zaokrągleń pośrednich.'
  - eq: 'v_0 = \frac{m + M}{m}\sqrt{2gh}'
    op: 'Sprawdzamy jednostki i podstawiamy dane: $m = 0{,}010\ \text{kg}$, $M = 1{,}99\ \text{kg}$, $g = 10\ \text{m/s}^2$, $h = 0{,}20\ \text{m}$'
    why: 'Kontrola jednostek: $\frac{\text{kg}}{\text{kg}}\cdot\sqrt{\frac{\text{m}}{\text{s}^2}\cdot\text{m}} = \sqrt{\frac{\text{m}^2}{\text{s}^2}} = \text{m/s}$.'
  - eq: '\begin{gathered}v_0 = \frac{0{,}010\ \text{kg} + 1{,}99\ \text{kg}}{0{,}010\ \text{kg}} \\ \cdot \sqrt{2 \cdot 10\ \text{m/s}^2 \cdot 0{,}20\ \text{m}}\end{gathered}'
    op: 'Obliczamy osobno ułamek mas $\frac{2{,}00}{0{,}010} = 200$ oraz pierwiastek $\sqrt{4{,}0\ \text{m}^2/\text{s}^2} = 2{,}0\ \text{m/s}$'
    why: 'Mamy $2 \cdot 10 \cdot 0{,}20 = 4{,}0$, a $\sqrt{4{,}0} = 2{,}0\ \text{m/s}$ (to prędkość klocka z pociskiem tuż po wbiciu!).'
  - eq: 'v_0 = 200 \cdot 2{,}0\ \text{m/s}'
    op: 'Wykonujemy końcowe mnożenie $200 \cdot 2{,}0 = 400$'
    why: 'Otrzymujemy wynik realistyczny dla pocisku pistoletowego lub karabinowego.'
final: 'v_0 = 400\ \text{m/s}'
result: 'Pocisk leciał z prędkością $400\ \text{m/s}$, a klocek z wbitym pociskiem ruszył z prędkością $u = 2{,}0\ \text{m/s}$. Zwróć uwagę na skalę strat energii: początkowa energia kinetyczna pocisku wynosiła $E_{k0} = \frac{1}{2} \cdot 0{,}010 \cdot 400^2 = 800\ \text{J}$, a energia potencjalna w najwyższym punkcie to zaledwie $E_p = 2{,}00 \cdot 10 \cdot 0{,}20 = 4{,}0\ \text{J}$ – aż $796\ \text{J}$ ($99{,}5\%$!) zamieniło się w ciepło i zniszczenie drewna podczas wbicia!'
```

```callout
kind: uwaga
title: Zakazany skrót w wahadle balistycznym!
text: 'Nigdy nie zapisuj dla wahadła balistycznego jednego równania $\frac{1}{2} m v_0^2 = (m + M) g h$! Takie równanie milcząco zakłada, że cała początkowa energia kinetyczna pocisku zamieniła się bez strat w energię potencjalną klocka. W powyższym przykładzie ten błąd dałby absurdalny wynik $v_0 = \sqrt{\frac{2 \cdot 4{,}0}{0{,}010}} \approx 28{,}3\ \text{m/s}$ zamiast poprawnych $400\ \text{m/s}$ – błąd ponad czternastokrotny, ponieważ takie założenie ignoruje aż $99{,}5\%$ energii zamienionej w ciepło podczas niesprężystego wbicia!'
```

## Zderzenie centralne doskonale sprężyste – wyprowadzenie bez skrótów

Teraz rozważmy zderzenie **centralne** (oba ciała poruszają się wzdłuż tej samej prostej – osi $OX$) oraz **doskonale sprężyste**. Załóżmy, że ciało 1 o masie $m_1$ i prędkości $v_1$ (wzdłuż osi $+OX$) uderza w **spoczywające** ciało 2 o masie $m_2$ ($v_2 = 0$). Szukamy składowych prędkości obu ciał po zderzeniu: $u_1$ oraz $u_2$.

Ponieważ mamy **dwie niewiadome** ($u_1$ i $u_2$), potrzebujemy **dwóch niezależnych równań** – i w zderzeniu doskonale sprężystym dokładnie dwa takie równania mamy:
1. zasadę zachowania pędu wzdłuż osi $OX$,
2. zasadę zachowania całkowitej energii kinetycznej.

Bez sztuczki algebraicznej rozwiązywanie tego układu przez podstawienie daje długie równanie kwadratowe. Jednak jedno mądre użycie wzoru na **różnicę kwadratów** zamienia równanie drugiego stopnia w natychmiastowe równanie liniowe!

```recap
title: Wzór na różnicę kwadratów a² − b² i układ dwóch równań liniowych
prompt: W poniższym wyprowadzeniu wykorzystamy dwa elementarne narzędzia z algebry – rozwiń kartę, jeśli chcesz szybko odświeżyć ich zastosowanie.
tabs:
  - label: Różnica kwadratów a² − b² = (a − b)(a + b)
    text: 'Wyrażenie $v_1^2 - u_1^2$ rozkładamy natychmiast na iloczyn $(v_1 - u_1)(v_1 + u_1)$. Gdy w drugim równaniu mamy czynnik $(v_1 - u_1)$ i wiemy, że jest on różny od zera, możemy bezpiecznie podzielić oba równania stronami i całkowicie pozbyć się kwadratów!'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Otwórz lekcję o wzorach skróconego mnożenia
  - label: Układ równań liniowych metodą podstawiania
    text: 'Gdy z jednego równania mamy już wyznaczoną niewiadomą (np. $u_2 = v_1 + u_1$), podstawiamy całe to wyrażenie w nawiasie w miejsce $u_2$ do drugiego równania. Zostaje pojedyncze równanie liniowe z jedną niewiadomą $u_1$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Otwórz lekcję o układach równań
```

```derivation
title: 'Przykład 3: Pełne wyprowadzenie prędkości po centralnym zderzeniu doskonale sprężystym (v₂ = 0)'
intro: 'Ciało 1 o masie $m_1$ porusza się wzdłuż osi $OX$ ze składową prędkości $v_1 > 0$ i zderza się centralnie, doskonale sprężyście ze spoczywającym ciałem 2 o masie $m_2$ ($v_2 = 0$). Wyprowadź wzory na składowe prędkości $u_1$ oraz $u_2$ po zderzeniu.'
task: '\begin{gathered}m_1 v_1 = m_1 u_1 + m_2 u_2, \\ \frac{1}{2} m_1 v_1^2 = \frac{1}{2} m_1 u_1^2 + \frac{1}{2} m_2 u_2^2 \\ \implies u_1,\; u_2 =\;?\end{gathered}'
idea: 'Grupujemy wyrazy z masą $m_1$ po lewej stronie, a wyrazy z masą $m_2$ po prawej stronie obu równań. Rozkładamy $v_1^2 - u_1^2 = (v_1 - u_1)(v_1 + u_1)$, dzielimy równanie energii przez równanie pędu (przy jawnym założeniu $u_2 \neq 0$, bo doszło do zderzenia) i rozwiązujemy otrzymany układ liniowy.'
steps:
  - label: 'Punkt wyjścia – układ z zasady zachowania pędu i energii kinetycznej'
    eq: '\begin{gathered}(1)\; m_1 v_1 = m_1 u_1 + m_2 u_2 \\ (2)\; \frac{1}{2} m_1 v_1^2 = \frac{1}{2} m_1 u_1^2 + \frac{1}{2} m_2 u_2^2\end{gathered}'
    op: 'W równaniu (2) mnożymy obie strony przez $2$, a następnie w obu równaniach przenosimy wyrazy z $m_1$ na lewą stronę i wyłączamy $m_1$ przed nawias'
    why: 'Mnożenie przez $2$ usuwa ułamki $\frac{1}{2}$, a zgrupowanie wyrazów z $m_1$ po jednej stronie przygotowuje oba równania do eleganckiego dzielenia stronami.'
  - eq: '\begin{gathered}(1\text{a})\; m_1(v_1 - u_1) = m_2 u_2 \\ (2\text{a})\; m_1\left(v_1^2 - u_1^2\right) = m_2 u_2^2\end{gathered}'
    op: 'W lewej stronie równania (2a) rozkładamy różnicę kwadratów ze wzoru $v_1^2 - u_1^2 = (v_1 - u_1)(v_1 + u_1)$'
    why: 'Rozkład na czynniki ujawnia dokładnie ten sam blok $m_1(v_1 - u_1)$, który stoi po lewej stronie równania pędu (1a).'
  - eq: '\begin{gathered}(1\text{a})\; m_1(v_1 - u_1) = m_2 u_2 \\ (2\text{b})\; m_1(v_1 - u_1)(v_1 + u_1) = m_2 u_2^2\end{gathered}'
    op: 'Dzielimy równanie (2b) stronami przez równanie (1a), przy założeniu $u_2 \neq 0$'
    why: 'Wolno dzielić stronami tylko wtedy, gdy obie strony równania (1a) są różne od zera! Ponieważ ciała naprawdę się zderzyły, ciało 2 ruszyło z miejsca, więc $u_2 \neq 0$, czyli $m_2 u_2 \neq 0$, a z równania (1a) wynika również, że $m_1(v_1 - u_1) \neq 0$. (Odrzucone matematycznie rozwiązanie $u_2 = 0,\; u_1 = v_1$ odpowiada brakowi zderzenia – ciała minęłyby się.)'
  - eq: '\begin{gathered}\frac{m_1(v_1 - u_1)(v_1 + u_1)}{m_1(v_1 - u_1)} \\ = \frac{m_2 u_2^2}{m_2 u_2}\end{gathered}'
    op: 'Skracamy czynnik $m_1(v_1 - u_1)$ po lewej stronie oraz czynnik $m_2 u_2$ po prawej stronie'
    why: 'Z równania kwadratowego otrzymujemy niezwykle proste równanie liniowe łączące prędkości przed i po zderzeniu!'
  - eq: 'v_1 + u_1 = u_2'
    op: 'Podstawiamy $u_2 = v_1 + u_1$ do równania pędu (1a): $m_1(v_1 - u_1) = m_2 u_2$'
    why: 'Eliminujemy zmienną $u_2$, uzyskując pojedyncze równanie liniowe z jedną niewiadomą $u_1$.'
  - eq: 'm_1(v_1 - u_1) = m_2(v_1 + u_1)'
    op: 'Wymnażamy nawiasy po obu stronach równania'
    why: 'Musimy rozdzielić wyrazy zawierające znaną prędkość $v_1$ od wyrazów zawierających szukaną prędkość $u_1$.'
  - eq: 'm_1 v_1 - m_1 u_1 = m_2 v_1 + m_2 u_1'
    op: 'Przenosimy $m_2 v_1$ na lewą stronę, a $-m_1 u_1$ na prawą stronę, i wyłączamy wspólne czynniki $v_1$ oraz $u_1$'
    why: 'Po lewej stronie zostaje $(m_1 - m_2)v_1$, a po prawej $(m_1 + m_2)u_1$.'
  - eq: '(m_1 - m_2)\,v_1 = (m_1 + m_2)\,u_1'
    op: 'Dzielimy obie strony przez dodatnią sumę mas $(m_1 + m_2) > 0$, otrzymując wzór na $u_1$'
    why: 'Suma mas jest zawsze ściśle dodatnia, więc dzielenie jest zawsze wykonalne.'
  - eq: 'u_1 = \frac{m_1 - m_2}{m_1 + m_2}\,v_1'
    op: 'Wyznaczamy teraz $u_2$ z liniowej zależności $u_2 = v_1 + u_1$, sprowadzając oba składniki do wspólnego mianownika $(m_1 + m_2)$'
    why: 'Zapisujemy $v_1 = \frac{m_1 + m_2}{m_1 + m_2} v_1$, aby dodać ułamki w jednym kroku.'
  - eq: '\begin{gathered}u_2 = v_1 + \frac{m_1 - m_2}{m_1 + m_2}\,v_1 \\ = \frac{(m_1 + m_2) + (m_1 - m_2)}{m_1 + m_2}\,v_1\end{gathered}'
    op: 'Redukujemy wyrazy przeciwne $+m_2 - m_2 = 0$ oraz dodajemy $m_1 + m_1 = 2m_1$ w liczniku'
    why: 'Masy drugiego ciała znoszą się w liczniku, zostawiając przejrzysty wzór $u_2 = \frac{2m_1}{m_1 + m_2} v_1$.'
final: '\begin{gathered}u_1 = \frac{m_1 - m_2}{m_1 + m_2}\,v_1, \\ u_2 = \frac{2m_1}{m_1 + m_2}\,v_1\end{gathered}'
result: 'Oba wzory mają bezwymiarowe ułamki mas (jednostką wyniku jest od razu $\text{m/s}$). Zwróć uwagę na znak $u_1$: jeśli $m_1 > m_2$, to $u_1 > 0$ (ciało 1 nadal jedzie w prawo, tylko wolniej); jeśli $m_1 < m_2$, to $u_1 < 0$ (lżejsze ciało 1 odbija się do tyłu!). Ponadto z równania $v_1 + u_1 = u_2$ wynika elegancka reguła ogólna: prędkość względna oddalania po zderzeniu sprężystym ($u_2 - u_1$) jest dokładnie równa prędkości względnej zbliżania przed zderzeniem ($v_1 - 0$).'
```

### Trzy magiczne przypadki szczególne zderzenia sprężystego

Sprawdźmy, co wyprowadzone wzory $u_1 = \frac{m_1 - m_2}{m_1 + m_2}v_1$ oraz $u_2 = \frac{2m_1}{m_1 + m_2}v_1$ przewidują w trzech znanych sytuacjach z życia! To najlepszy test poprawności każdego wzoru w fizyce.

```callout
kind: zapamietaj
title: Trzy przypadki graniczne zderzenia doskonale sprężystego (gdy ciało 2 spoczywa)
text: |
  1. **Równe masy ($m_1 = m_2$) – kule bilardowe i kołyska Newtona:**
     Wstawiając $m_2 = m_1$, dostajemy:
     - $u_1 = \frac{m_1 - m_1}{m_1 + m_1}v_1 = 0$,
     - $u_2 = \frac{2m_1}{2m_1}v_1 = v_1$.
     Ciała **całkowicie wymieniają się prędkościami**: pierwsza kula zatrzymuje się w miejscu, a druga odlatuje z jej dokładną prędkością!

  2. **Lekkie ciało uderza w bardzo ciężkie ($m_1 \ll m_2$) – piłeczka pingpongowa uderza w ścianę lub kulę do kręgli:**
     Ponieważ $m_1$ jest zaniedbywalnie małe wobec $m_2$, mamy $m_1 - m_2 \approx -m_2$, $m_1 + m_2 \approx m_2$ oraz $\frac{2m_1}{m_2} \approx 0$:
     - $u_1 \approx \frac{-m_2}{m_2}v_1 = -v_1$,
     - $u_2 \approx 0$.
     Piłeczka odbija się dokładnie wstecz z niemal niezmienioną wartością prędkości, a ciężka ściana pozostaje praktycznie nieruchoma (choć przejmuje przyrost pędu $+2m_1 v_1$ – dwukrotność początkowego pędu piłeczki!).

  3. **Bardzo ciężkie ciało uderza w bardzo lekkie ($m_1 \gg m_2$) – ciężarówka lub kula do kręgli uderza w stojącą piłeczkę pingpongową:**
     Ponieważ $m_2$ jest zaniedbywalnie małe wobec $m_1$, mamy $m_1 - m_2 \approx m_1$ oraz $m_1 + m_2 \approx m_1$:
     - $u_1 \approx \frac{m_1}{m_1}v_1 = +v_1$,
     - $u_2 \approx \frac{2m_1}{m_1}v_1 = 2v_1$.
     Ciężkie ciało jedzie dalej niemal niezmienione, natomiast lekka piłeczka wystrzeliwuje do przodu z prędkością **prawie DWA RAZY większą** niż prędkość nadjeżdżającego ciężkiego ciała! (Z perspektywy obserwatora jadącego ciężarówką piłeczka zbliża się z prędkością $-v_1$, odbija się sprężyście z prędkością $+v_1$, co po dodaniu prędkości ciężarówki $+v_1$ daje właśnie $+2v_1$ względem ziemi!)
```

## Zadania do samodzielnej próby

Rozwiąż trzy zadania samodzielnie, dokładnie zapisując równania na literach, sprawdzając znaki składowych oraz jednostki, a potem porównaj z pełnym rozwiązaniem.

```reveal
title: 'Zadanie 1: Zderzenie doskonale sprężyste dwóch kul stalowych o różnych masach'
prompt: 'Kula stalowa o masie $m_1 = 0{,}20\ \text{kg}$ porusza się w prawo z prędkością $v_1 = 6{,}0\ \text{m/s}$ i zderza się centralnie, doskonale sprężyście ze spoczywającą kulą o masie $m_2 = 0{,}40\ \text{kg}$ ($v_2 = 0$). Oblicz składowe prędkości obu kul $u_1$ oraz $u_2$ po zderzeniu, a następnie sprawdź rachunkiem, że zachowane są zarówno całkowity pęd, jak i całkowita energia kinetyczna układu.'
hint: 'Użyj wyprowadzonych wzorów $u_1 = \frac{m_1 - m_2}{m_1 + m_2}v_1$ oraz $u_2 = \frac{2m_1}{m_1 + m_2}v_1$ na osi $OX$ skierowanej w prawo. Ponieważ $m_1 < m_2$, spodziewaj się ujemnego wyniku dla $u_1$!'
parts:
  - label: 'a) Obliczenie składowej prędkości u₁ pierwszej kuli'
    task: '\begin{gathered}m_1 = 0{,}20\ \text{kg},\; m_2 = 0{,}40\ \text{kg}, \\ v_1 = +6{,}0\ \text{m/s},\; v_2 = 0 \implies u_1 =\;?\end{gathered}'
    idea: 'Podstawiamy dane do wyprowadzonego wzoru na prędkość pierwszej kuli w zderzeniu centralnym doskonale sprężystym ze spoczywającym ciałem.'
    steps:
      - eq: 'u_1 = \frac{m_1 - m_2}{m_1 + m_2}\,v_1'
        op: 'Podstawiamy $m_1 = 0{,}20\ \text{kg}$, $m_2 = 0{,}40\ \text{kg}$ oraz $v_1 = 6{,}0\ \text{m/s}$'
        why: 'W liczniku pojawia się ujemna różnica mas ($0{,}20 - 0{,}40 = -0{,}20\ \text{kg}$), dlatego składowa $u_1$ będzie ujemna – lżejsza kula 1 odbije się w lewo.'
      - eq: '\begin{gathered}u_1 = \frac{0{,}20\ \text{kg} - 0{,}40\ \text{kg}}{0{,}20\ \text{kg} + 0{,}40\ \text{kg}} \cdot 6{,}0\ \text{m/s} \\ = \frac{-0{,}20}{0{,}60} \cdot 6{,}0\ \text{m/s}\end{gathered}'
        op: 'Skracamy ułamek $\frac{-0{,}20}{0{,}60} = -\frac{1}{3}$ i mnożymy przez $6{,}0\ \text{m/s}$'
        why: 'Kilogramy w liczniku i mianowniku skracają się, więc wynik ma jednostkę $\text{m/s}$.'
    final: 'u_1 = -2{,}0\ \text{m/s}'
  - label: 'b) Obliczenie składowej prędkości u₂ drugiej kuli'
    task: '\begin{gathered}m_1 = 0{,}20\ \text{kg},\; m_2 = 0{,}40\ \text{kg}, \\ v_1 = +6{,}0\ \text{m/s},\; v_2 = 0 \implies u_2 =\;?\end{gathered}'
    idea: 'Stosujemy wyprowadzony wzór na prędkość drugiej kuli $u_2 = \frac{2m_1}{m_1 + m_2}\,v_1$ (i weryfikujemy go warunkiem $u_2 = v_1 + u_1$).'
    steps:
      - eq: 'u_2 = \frac{2m_1}{m_1 + m_2}\,v_1'
        op: 'Podstawiamy $m_1 = 0{,}20\ \text{kg}$, $m_2 = 0{,}40\ \text{kg}$ oraz $v_1 = 6{,}0\ \text{m/s}$'
        why: 'Druga kula po uderzeniu zawsze rusza zgodnie z kierunkiem początkowej prędkości $v_1$.'
      - eq: '\begin{gathered}u_2 = \frac{2 \cdot 0{,}20\ \text{kg}}{0{,}20\ \text{kg} + 0{,}40\ \text{kg}} \cdot 6{,}0\ \text{m/s} \\ = \frac{0{,}40}{0{,}60} \cdot 6{,}0\ \text{m/s}\end{gathered}'
        op: 'Skracamy $\frac{0{,}40}{0{,}60} = \frac{2}{3}$ i mnożymy $\frac{2}{3} \cdot 6{,}0 = +4{,}0\ \text{m/s}$'
        why: 'Sprawdzenie z warunku prędkości względnych: $u_2 = v_1 + u_1 = 6{,}0 + (-2{,}0) = +4{,}0\ \text{m/s}$.'
    final: 'u_2 = +4{,}0\ \text{m/s}'
  - label: 'c) Sprawdzenie bilansu pędu'
    task: 'p_{\text{pocz}, x} \stackrel{?}{=} p_{\text{końc}, x}'
    idea: 'Osobno wyliczamy sumę składowych pędu przed zderzeniem i po zderzeniu wzdłuż osi $OX$.'
    steps:
      - eq: '\begin{gathered}p_{\text{pocz}, x} = m_1 v_1 + m_2 v_2 \\ p_{\text{końc}, x} = m_1 u_1 + m_2 u_2\end{gathered}'
        op: 'Podstawiamy masy i prędkości ze znakami do obu wyrażeń'
        why: 'Kula 1 odbiła się w lewo ($u_1 = -2{,}0\ \text{m/s}$), więc jej pęd końcowy ma znak minus.'
      - eq: '\begin{gathered}p_{\text{pocz}, x} = 0{,}20\ \text{kg} \cdot 6{,}0\ \text{m/s} + 0 \\ p_{\text{końc}, x} = 0{,}20\ \text{kg} \cdot (-2{,}0\ \text{m/s}) \\ + 0{,}40\ \text{kg} \cdot 4{,}0\ \text{m/s}\end{gathered}'
        op: 'Obliczamy wartości liczbowe obu pędów całkowitych'
        why: 'Mamy $p_{\text{końc}, x} = -0{,}40 + 1{,}60 = +1{,}2\ \text{kg}\cdot\text{m/s}$.'
    final: '\begin{gathered}p_{\text{pocz}, x} = p_{\text{końc}, x} \\ = +1{,}2\ \text{kg}\cdot\text{m/s}\end{gathered}'
  - label: 'd) Sprawdzenie bilansu energii kinetycznej'
    task: 'E_{k,\text{pocz}} \stackrel{?}{=} E_{k,\text{końc}}'
    idea: 'Osobno wyliczamy sumę energii kinetycznych obu kul przed zderzeniem i po zderzeniu.'
    steps:
      - eq: '\begin{gathered}E_{k,\text{pocz}} = \frac{1}{2} m_1 v_1^2 + 0 \\ E_{k,\text{końc}} = \frac{1}{2} m_1 u_1^2 + \frac{1}{2} m_2 u_2^2\end{gathered}'
        op: 'Podstawiamy masy i prędkości do obu wyrażeń energii kinetycznej'
        why: 'W energii kinetycznej występują kwadraty prędkości, więc ujemny znak $u_1$ staje się dodatni po podniesieniu do kwadratu.'
      - eq: '\begin{gathered}E_{k,\text{pocz}} = \frac{1}{2} \cdot 0{,}20\ \text{kg} \cdot (6{,}0\ \text{m/s})^2 \\ E_{k,\text{końc}} = \frac{1}{2} \cdot 0{,}20\ \text{kg} \cdot (-2{,}0\ \text{m/s})^2 \\ + \frac{1}{2} \cdot 0{,}40\ \text{kg} \cdot (4{,}0\ \text{m/s})^2\end{gathered}'
        op: 'Obliczamy składniki: $E_{k,\text{pocz}} = 3{,}6\ \text{J}$ oraz $E_{k,\text{końc}} = 0{,}40\ \text{J} + 3{,}20\ \text{J}$'
        why: 'Całkowita energia kinetyczna po zderzeniu wynosi dokładnie $0{,}40\ \text{J} + 3{,}20\ \text{J} = 3{,}6\ \text{J}$.'
    final: 'E_{k,\text{pocz}} = E_{k,\text{końc}} = 3{,}6\ \text{J}'
result: 'Lżejsza kula 1 odbiła się w lewo z prędkością $2{,}0\ \text{m/s}$, a cięższa kula 2 ruszyła w prawo z prędkością $4{,}0\ \text{m/s}$, przejmując aż $\frac{3{,}20}{3{,}60} \approx 89\%$ początkowej energii kinetycznej.'
```

```reveal
title: 'Zadanie 2: Wahadło balistyczne – wyznaczenie wysokości wychylenia'
prompt: 'Pocisk o masie $m = 0{,}020\ \text{kg}$ lecący poziomo z prędkością $v_0 = 250\ \text{m/s}$ wbija się w wiszący nieruchomo klocek o masie $M = 0{,}98\ \text{kg}$ i w nim pozostaje. Przyjmując $g = 10\ \text{m/s}^2$ i zaniedbując opór powietrza, oblicz: a) prędkość $u$ klocka z pociskiem tuż po zderzeniu, b) maksymalną wysokość $h$, na jaką wzniesie się wahadło.'
hint: 'W podpunkcie a) użyj zasady zachowania pędu dla zderzenia doskonale niesprężystego. W podpunkcie b) użyj zasady zachowania energii mechanicznej dla etapu wznoszenia: $\frac{1}{2}(m+M)u^2 = (m+M)gh$.'
parts:
  - label: 'a) Prędkość klocka z pociskiem tuż po wbiciu'
    task: '\begin{gathered}m = 0{,}020\ \text{kg},\; M = 0{,}98\ \text{kg}, \\ v_0 = 250\ \text{m/s} \implies u =\;?\end{gathered}'
    idea: 'Podczas bardzo krótkiego wbicia w kierunku poziomym obowiązuje zasada zachowania pędu: $m v_0 = (m + M)u$.'
    steps:
      - eq: 'm v_0 = (m + M)\,u'
        op: 'Dzielimy obie strony przez sumę mas $(m + M)$'
        why: 'Wyznaczamy szukaną prędkość $u$ na literach przed podstawieniem danych.'
      - eq: 'u = \frac{m}{m + M}\,v_0'
        op: 'Podstawiamy $m = 0{,}020\ \text{kg}$, $M = 0{,}98\ \text{kg}$ oraz $v_0 = 250\ \text{m/s}$'
        why: 'Suma mas wynosi dokładnie $0{,}020 + 0{,}98 = 1{,}00\ \text{kg}$, a kilogramy skracają się.'
      - eq: '\begin{gathered}u = \frac{0{,}020\ \text{kg}}{0{,}020\ \text{kg} + 0{,}98\ \text{kg}} \cdot 250\ \text{m/s} \\ = \frac{0{,}020}{1{,}00} \cdot 250\ \text{m/s}\end{gathered}'
        op: 'Wykonujemy mnożenie $0{,}020 \cdot 250 = 5{,}0$'
        why: 'Ponieważ $0{,}020 = \frac{1}{50}$, mamy $\frac{250}{50} = 5{,}0\ \text{m/s}$.'
    final: 'u = 5{,}0\ \text{m/s}'
  - label: 'b) Maksymalna wysokość wzniesienia wahadła'
    task: 'u = 5{,}0\ \text{m/s},\; g = 10\ \text{m/s}^2 \implies h =\;?'
    idea: 'Na etapie wznoszenia energia kinetyczna tuż po wbiciu zamienia się bez strat w energię potencjalną grawitacji.'
    steps:
      - eq: '\frac{1}{2}(m + M) u^2 = (m + M) g h'
        op: 'Dzielimy obie strony przez $(m + M)g > 0$, aby wyznaczyć wysokość $h$ na literach'
        why: 'Masa całkowita $(m + M)$ skraca się po obu stronach równania.'
      - eq: 'h = \frac{u^2}{2g}'
        op: 'Sprawdzamy jednostki i podstawiamy $u = 5{,}0\ \text{m/s}$ oraz $g = 10\ \text{m/s}^2$'
        why: 'Kontrola jednostek: $\frac{\text{m}^2/\text{s}^2}{\text{m}/\text{s}^2} = \text{m}$.'
      - eq: '\begin{gathered}h = \frac{(5{,}0\ \text{m/s})^2}{2 \cdot 10\ \text{m/s}^2} \\ = \frac{25\ \text{m}^2/\text{s}^2}{20\ \text{m/s}^2}\end{gathered}'
        op: 'Dzielimy $25$ przez $20$ (czyli $\frac{5}{4} = 1{,}25$)'
        why: 'Otrzymujemy dokładną wysokość maksymalnego wychylenia środka masy klocka.'
    final: 'h = 1{,}25\ \text{m}'
result: 'Tuż po wbiciu klocek z pociskiem rusza z prędkością $5{,}0\ \text{m/s}$ i wznosi się na wysokość $1{,}25\ \text{m}$. (Początkowa energia pocisku to $625\ \text{J}$, a energia mechaniczna wahadła to $12{,}5\ \text{J}$ – dokładnie $98\%$ energii pocisku przeszło w energię wewnętrzną przy wbiciu.)'
```

```reveal
title: 'Zadanie 3: Rozpoznanie rodzaju zderzenia na podstawie pomiarów z toru powietrznego'
prompt: 'Na wypoziomowanym torze powietrznym wózek A o masie $m_1 = 1{,}0\ \text{kg}$ porusza się w prawo z prędkością $v_{1x} = +4{,}0\ \text{m/s}$ i uderza w spoczywający wózek B o masie $m_2 = 2{,}0\ \text{kg}$ ($v_{2x} = 0$). Bramki optyczne zmierzyły, że po zderzeniu wózek A porusza się w lewo z prędkością $u_{1x} = -1{,}0\ \text{m/s}$, a wózek B porusza się w prawo z prędkością $u_{2x} = +2{,}5\ \text{m/s}$. Sprawdź bilans pędu i energii kinetycznej, oblicz energię zamienioną w energię wewnętrzną i określ rodzaj tego zderzenia.'
hint: 'Porównaj $p_{\text{pocz}, x}$ z $p_{\text{końc}, x}$ (pamiętając o minusie przy $u_{1x}$!), a następnie policz $E_{k,\text{pocz}}$ oraz $E_{k,\text{końc}}$. Czy wózki połączyły się, czy rozdzieliły? Czy $E_k$ zmalała?'
parts:
  - label: 'a) Sprawdzenie bilansu składowej pędu wzdłuż toru'
    task: 'p_{\text{pocz}, x} \stackrel{?}{=} p_{\text{końc}, x}'
    idea: 'Obliczamy całkowity pęd wzdłuż osi $OX$ przed i po zderzeniu, uwzględniając ujemny znak prędkości $u_{1x}$.'
    steps:
      - eq: '\begin{gathered}p_{\text{pocz}, x} = m_1 v_{1x} + m_2 v_{2x} \\ p_{\text{końc}, x} = m_1 u_{1x} + m_2 u_{2x}\end{gathered}'
        op: 'Podstawiamy masy oraz prędkości ze znakami do obu wzorów'
        why: 'Wózek A odbił się w lewo, więc jego składowa prędkości po zderzeniu $u_{1x} = -1{,}0\ \text{m/s}$ ma znak ujemny.'
      - eq: '\begin{gathered}p_{\text{pocz}, x} = 1{,}0\ \text{kg} \cdot 4{,}0\ \text{m/s} + 0 \\ p_{\text{końc}, x} = 1{,}0\ \text{kg} \cdot (-1{,}0\ \text{m/s}) \\ + 2{,}0\ \text{kg} \cdot 2{,}5\ \text{m/s}\end{gathered}'
        op: 'Wykonujemy działania: $p_{\text{pocz}, x} = +4{,}0$ oraz $p_{\text{końc}, x} = -1{,}0 + 5{,}0 = +4{,}0$'
        why: 'Składowa całkowitego pędu przed i po zderzeniu wynosi tyle samo – układ zachowuje się jak układ izolowany w poziomie.'
    final: '\begin{gathered}p_{\text{pocz}, x} = p_{\text{końc}, x} \\ = +4{,}0\ \text{kg}\cdot\text{m/s}\end{gathered}'
  - label: 'b) Bilans energii kinetycznej i klasyfikacja zderzenia'
    task: '\Delta E_{\text{wew}} = E_{k,\text{pocz}} - E_{k,\text{końc}}'
    idea: 'Porównujemy sumę energii kinetycznych przed i po zderzeniu. Gdy wózki rozdzielają się, ale część $E_k$ ubywa, zderzenie jest częściowo sprężyste.'
    steps:
      - eq: '\begin{gathered}E_{k,\text{pocz}} = \frac{1}{2} m_1 v_{1x}^2 + 0 \\ E_{k,\text{końc}} = \frac{1}{2} m_1 u_{1x}^2 + \frac{1}{2} m_2 u_{2x}^2\end{gathered}'
        op: 'Podstawiamy masy i prędkości do obu wyrażeń energii kinetycznej'
        why: 'Znak minus przy $u_{1x}$ znika przy podnoszeniu do kwadratu: $(-1{,}0)^2 = +1{,}0$.'
      - eq: '\begin{gathered}E_{k,\text{pocz}} = \frac{1}{2} \cdot 1{,}0\ \text{kg} \cdot (4{,}0\ \text{m/s})^2 = 8{,}0\ \text{J} \\ E_{k,\text{końc}} = \frac{1}{2} \cdot 1{,}0\ \text{kg} \cdot (-1{,}0\ \text{m/s})^2 \\ + \frac{1}{2} \cdot 2{,}0\ \text{kg} \cdot (2{,}5\ \text{m/s})^2\end{gathered}'
        op: 'Obliczamy $E_{k,\text{końc}} = 0{,}50\ \text{J} + 6{,}25\ \text{J} = 6{,}75\ \text{J}$ i odejmujemy ją od $E_{k,\text{pocz}} = 8{,}0\ \text{J}$'
        why: 'Ponieważ $6{,}75\ \text{J} < 8{,}0\ \text{J}$, część energii kinetycznej przeszła w energię wewnętrzną zderzaków (ciepło) i dźwięk.'
      - eq: '\Delta E_{\text{wew}} = 8{,}0\ \text{J} - 6{,}75\ \text{J}'
        op: 'Wykonujemy odejmowanie i klasyfikujemy zderzenie'
        why: 'Wózki nie skleiły się ($u_{1x} \neq u_{2x}$), więc zderzenie nie było doskonale niesprężyste, ale energia kinetyczna zmalała o $1{,}25\ \text{J}$, więc nie było też doskonale sprężyste.'
    final: '\begin{gathered}\Delta E_{\text{wew}} = 1{,}25\ \text{J} \\ \text{(zderzenie częściowo sprężyste)}\end{gathered}'
result: 'Pęd jest ściśle zachowany ($+4{,}0\ \text{kg}\cdot\text{m/s}$), natomiast w energię wewnętrzną przeszło $1{,}25\ \text{J}$ (ok. $15{,}6\%$ początkowej energii kinetycznej). Jest to zderzenie częściowo sprężyste – typowe dla rzeczywistych zderzaków gumowych lub sprężynowych.'
```

## Sprawdź się

```quiz
title: Sprawdź, czy pewnie analizujesz zderzenia sprężyste i niesprężyste
questions:
  - question: 'Która wielkość fizyczna jest zachowana w **każdym** zderzeniu dwóch ciał w układzie izolowanym – niezależnie od tego, czy jest ono sprężyste, częściowo sprężyste, czy doskonale niesprężyste?'
    options:
      - text: 'Całkowita energia kinetyczna układu'
        feedback: 'Całkowita energia kinetyczna jest zachowana wyłącznie w zderzeniu doskonale sprężystym; w pozostałych zderzeniach jej część przechodzi w ciepło i odkształcenia.'
      - text: 'Całkowity wektor pędu układu'
        correct: true
      - text: 'Wartość prędkości każdego z ciał z osobna'
        feedback: 'Podczas zderzenia ciała wymieniają się pędem i ich prędkości ulegają zmianie.'
      - text: 'Różnica energii kinetycznych obu ciał'
        feedback: 'Różnica energii kinetycznych nie jest wielkością zachowywaną w zderzeniach.'
    explanation: 'W układzie izolowanym na ciała działają wyłącznie siły wewnętrzne spełniające III zasadę Newtona ($\vec{F}_{12} = -\vec{F}_{21}$), więc całkowity wektor pędu układu pozostaje stały w każdym rodzaju zderzenia.'
  - question: 'Dwa identyczne wózki o masie $m = 2{,}0\ \text{kg}$ każdy jadą dokładnie naprzeciw siebie z prędkościami o tej samej wartości $v = 3{,}0\ \text{m/s}$, zderzają się doskonale niesprężyście i zatrzymują w miejscu. Ile energii kinetycznej zamieniło się w energię wewnętrzną?'
    options:
      - text: '$0\ \text{J}$, bo ich pędy przed zderzeniem się znosiły'
        feedback: 'To pędy są wektorami i sumują się do zera! Energie kinetyczne są dodatnimi skalarami i się dodają.'
      - text: '$9{,}0\ \text{J}$'
        feedback: 'To jest energia kinetyczna tylko jednego wózka ($\frac{1}{2}\cdot 2{,}0 \cdot 3{,}0^2 = 9{,}0\ \text{J}$); w zderzeniu biorą udział dwa wózki.'
      - text: '$12\ \text{J}$'
        feedback: 'Policz jeszcze raz: $\frac{1}{2}mv^2 = \frac{1}{2}\cdot 2{,}0 \cdot 9{,}0 = 9{,}0\ \text{J}$ na każdy wózek, a są dwa.'
      - text: '$18\ \text{J}$'
        correct: true
    explanation: 'Każdy z wózków ma przed zderzeniem energię kinetyczną $\frac{1}{2}\cdot 2{,}0\ \text{kg} \cdot (3{,}0\ \text{m/s})^2 = 9{,}0\ \text{J}$, więc łącznie mają $18\ \text{J}$. Po zatrzymaniu ($u = 0$) zostaje $0\ \text{J}$ energii kinetycznej – całe $18\ \text{J}$ przeszło w energię wewnętrzną.'
  - question: 'Dlaczego w zadaniu o wahadle balistycznym (pocisk wbija się w wiszący klocek, a potem klocek z pociskiem wznosi się na wysokość $h$) nie wolno zapisać bezpośrednio równania $\frac{1}{2}mv_0^2 = (m+M)gh$?'
    options:
      - text: 'Ponieważ podczas wbijania pocisku w klocek zachodzi zderzenie doskonale niesprężyste i znaczna część energii kinetycznej pocisku przechodzi w ciepło oraz odkształcenie drewna.'
        correct: true
      - text: 'Ponieważ podczas wbijania pocisku w klocek nie jest zachowany pęd układu.'
        feedback: 'Właśnie odwrotnie: w krótkim etapie wbijania poziomy pęd układu jest zachowany, natomiast nie jest zachowana energia mechaniczna!'
      - text: 'Ponieważ siła naciągu nici wykonuje dużą ujemną pracę podczas wznoszenia się klocka.'
        feedback: 'Siła naciągu nici działa zawsze prostopadle do kierunku ruchu (stycznej do łuku okręgu), więc jej praca wynosi dokładnie zero.'
      - text: 'Ponieważ energia potencjalna w najwyższym punkcie zależy tylko od masy pocisku $m$, a nie od $m + M$.'
        feedback: 'Na wysokość $h$ wznosi się klocek razem z tkwiącym w nim pociskiem, więc energia potencjalna wynosi $(m + M)gh$.'
    explanation: 'W wahadle balistycznym podczas etapu 1 (niesprężyste wbicie) zachowany jest pęd, ale większość energii mechanicznej rozprasza się jako ciepło. Dopiero w etapie 2 (wznoszenie klocka z pociskiem) zachowana jest energia mechaniczna.'
  - question: 'Kula bilardowa o masie $m$ lecąca z prędkością $v$ uderza centralnie i doskonale sprężyście w spoczywającą identyczną kulę o masie $m$. Jakie będą prędkości pierwszej ($u_1$) i drugiej ($u_2$) kuli tuż po zderzeniu?'
    options:
      - text: '$u_1 = \frac{1}{2}v$, $u_2 = \frac{1}{2}v$'
        feedback: 'Wspólna prędkość $\frac{1}{2}v$ dotyczy zderzenia doskonale niesprężystego (połączone kule), w którym połowa energii kinetycznej znika.'
      - text: '$u_1 = -v$, $u_2 = 0$'
        feedback: 'Taki wynik zachodzi, gdy bardzo lekka kula uderza w bardzo ciężką ($m_1 \ll m_2$). Dla równych mas z takim wynikiem całkowity pęd zmieniłby się z $+mv$ na $-mv$!'
      - text: '$u_1 = 0$, $u_2 = v$'
        correct: true
      - text: '$u_1 = v$, $u_2 = 2v$'
        feedback: 'Prędkość $2v$ pojawia się w granicy bardzo ciężkiego ciała uderzającego w bardzo lekkie ($m_1 \gg m_2$).'
    explanation: 'Ze wzorów $u_1 = \frac{m_1 - m_2}{m_1 + m_2}v_1$ oraz $u_2 = \frac{2m_1}{m_1 + m_2}v_1$ dla $m_1 = m_2 = m$ otrzymujemy natychmiast $u_1 = 0$ oraz $u_2 = v$ – pełną wymianę prędkości.'
  - question: 'Bardzo ciężka kula do kręgli (masa $M = 7{,}0\ \text{kg}$) toczy się z prędkością $v = 4{,}0\ \text{m/s}$ i uderza centralnie, doskonale sprężyście w spoczywającą piłeczkę pingpongową (masa $m = 0{,}0027\ \text{kg} \ll M$). Z jaką w przybliżeniu prędkością odskoczy do przodu piłeczka pingpongowa?'
    options:
      - text: 'około $4{,}0\ \text{m/s}$'
        feedback: 'Prędkość $4{,}0\ \text{m/s}$ piłeczka miałaby po przyklejeniu się do kuli (zderzenie niesprężyste). W zderzeniu sprężystym odskakuje szybciej niż sama kula!'
      - text: 'około $8{,}0\ \text{m/s}$'
        correct: true
      - text: 'około $2{,}0\ \text{m/s}$'
        feedback: 'Zastosuj granicę $m_1 \gg m_2$ we wzorze $u_2 = \frac{2m_1}{m_1 + m_2}v_1$: ułamek dąży do $2$, a nie do $\frac{1}{2}$.'
      - text: 'prawie $0\ \text{m/s}$'
        feedback: 'Prawie zerową prędkość po zderzeniu ma ciężkie ciało uderzone przez lekkie, a tutaj sytuacja jest odwrotna.'
    explanation: 'Dla $m_1 \gg m_2$ wzór $u_2 = \frac{2m_1}{m_1 + m_2}v_1$ daje $u_2 \approx 2v_1 = 2 \cdot 4{,}0\ \text{m/s} = 8{,}0\ \text{m/s}$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie – pęd i energia w zderzeniach
text: |
  - **Zasada nadrzędna:** w każdym zderzeniu w układzie izolowanym całkowity wektor pędu jest **zawsze zachowany**. Natomiast całkowita energia kinetyczna jest zachowana wyłącznie w **zderzeniu doskonale sprężystym**.
  - **Zderzenie doskonale niesprężyste:** ciała łączą się i poruszają razem z prędkością $u_x = \frac{m_1 v_{1x} + m_2 v_{2x}}{m_1 + m_2}$, a różnica $\Delta E_{\text{wew}} = E_{k,\text{pocz}} - E_{k,\text{końc}} > 0$ zamienia się w ciepło, trwałe odkształcenie i dźwięk.
  - **Wahadło balistyczne:** zawsze dziel na dwa etapy! Etap 1 (wbicie) = zasada zachowania pędu ($m v_0 = (m + M)u$, strata $E_k$); etap 2 (wznoszenie) = zasada zachowania energii mechanicznej ($\frac{1}{2}(m + M)u^2 = (m + M)gh$), skąd $v_0 = \frac{m + M}{m}\sqrt{2gh}$.
  - **Zderzenie centralne doskonale sprężyste ($v_2 = 0$):** dzięki rozkładowi $v_1^2 - u_1^2 = (v_1 - u_1)(v_1 + u_1)$ otrzymujemy $u_1 = \frac{m_1 - m_2}{m_1 + m_2}v_1$ oraz $u_2 = \frac{2m_1}{m_1 + m_2}v_1$, a z nich trzy przypadki graniczne: wymiana prędkości ($m_1 = m_2$), odbicie wstecz ($m_1 \ll m_2$, $u_1 \approx -v_1$) oraz podwójna prędkość lekkiego ciała ($m_1 \gg m_2$, $u_2 \approx 2v_1$).
```
