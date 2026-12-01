---
title: "Dualizm korpuskularno-falowy, fotony i zjawisko fotoelektryczne"
requirements: ["X.2", "X.5"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz przebieg zjawiska fotoelektrycznego zewnętrznego i wskażesz, dlaczego klasyczny opis falowy nie potrafił go wytłumaczyć,
  - obliczysz energię fotonu ze wzoru $E = h \cdot f = \frac{h \cdot c}{\lambda}$ w dżulach oraz w elektronowoltach (eV),
  - zinterpretujesz równanie Einsteina $h \cdot f = W + E_{k\max}$ oraz pojęcia pracy wyjścia i częstotliwości granicznej,
  - rozróżnisz falowy i korpuskularny opis promieniowania oraz materii, podając przykłady zastosowań (fotokomórki, panele fotowoltaiczne, mikroskop elektronowy).
keywords: [foton, zjawisko fotoelektryczne, stała Plancka, praca wyjścia, częstotliwość graniczna, elektronowolt, dualizm korpuskularno-falowy, fale de Broglie'a]
---

## Zagadka płytki cynkowej: potężna czerwień nie robi nic, a słaby nadfiolet wyrzuca elektrony

Pod koniec XIX wieku fizycy mieli powody do triumfu. Doświadczenie Younga, siatki dyfrakcyjne, polaryzacja i równania elektromagnetyzmu Maxwella tworzyły spójny, potężny gmach: wydawało się absolutnie pewne, że światło jest wyłącznie ciągłą falą elektromagnetyczną.

Aż nagle pewna niewielka obserwacja wywróciła ten obraz do góry nogami. Wyobraź sobie czystą płytkę z cynku zamocowaną na elektroskopie i naładowaną **ujemnie** (ma nadmiar swobodnych elektronów, więc listki elektroskopu są szeroko rozchylone).

1. Kierujesz na płytkę oślepiająco jasny reflektor **czerwonego** światła. Grzejesz ją mocno, dostarczasz ogromnej ilości energii – i nie dzieje się zupełnie **nic**. Listki elektroskopu ani drgną. Z metalu nie wyskakuje ani jeden elektron!
2. Gasisz potężny reflektor i włączasz w zamian słabiutką lampkę emitującą **nadfiolet (UV)** – o znacznie mniejszej mocy całkowitej. W ułamku sekundy listki elektroskopu opadają! Elektrony natychmiast uciekają z cynku w przestrzeń.

To zjawisko wybijania elektronów z powierzchni metalu przez padające promieniowanie nazywamy **zjawiskiem fotoelektrycznym zewnętrznym** (*photoelectric effect*). Dlaczego klasyczna teoria falowa poniosła na nim sromotną klęskę?

Według fizyki falowej energia fali zależy od jej **natężenia** (jasności, czyli kwadratu amplitudy pola $\vec{E}$). Jasna czerwona fala powinna bez trudu rozhuśtać elektrony w cynku i prędzej czy później wyrzucić je z metalu. Tymczasem nawet najsilniejsza czerwień nie potrafi wybić ani jednego elektronu, a najsłabszy nadfiolet robi to **natychmiast**, bez żadnego opóźnienia na „rozgrzewkę”!

## Rozwiązanie Einsteina: fotony i studnia energetyczna

W 1905 roku dwudziestosześcioletni Albert Einstein (rozwijając wcześniejszą ideę Maxa Plancka z 1900 roku) zaproponował rewolucyjne wyjaśnienie – i to właśnie za tę pracę, a nie za teorię względności, otrzymał w 1921 roku Nagrodę Nobla.

Einstein stwierdził, że podczas wymiany energii z materią światło nie płynie jak ciągły strumień wody z węża ogrodowego. Zamiast tego przekazuje energię w **niepodzielnych porcjach** – kwantach światła, które dziś nazywamy **fotonami** (*photons*). Energia jednego fotonu nie zależy od jasności lampy, lecz **wyłącznie od częstotliwości fali $f$** (czyli od jej barwy):

$$
E = h \cdot f = \frac{h \cdot c}{\lambda}
$$

gdzie:
- $h \approx 6{,}63 \cdot 10^{-34}\text{ J}\cdot\text{s}$ to **stała Plancka** (*Planck constant*), fundamentalna stała świata kwantów,
- $c \approx 3 \cdot 10^8\text{ m/s}$ to prędkość światła w próżni (*speed of light*, od łac. *celeritas*).

### Na chłopski rozum: piłeczki pingpongowe kontra kula do kręgli

Aby poczuć, co dzieje się na powierzchni cynku, wyobraź sobie, że każdy swobodny elektron w metalu siedzi na dnie **studni energetycznej**. Ściany studni symbolizują siły przyciągania ze strony dodatnich jonów metalu. Minimalną energię potrzebną, by wydobyć elektron z dna studni na zewnątrz metalu, nazywamy **pracą wyjścia $W$** (*work function*). Każdy metal ma własną głębokość studni (np. dla cezu $W \approx 2{,}1\text{ eV}$, dla cynku $W \approx 4{,}3\text{ eV}$, dla miedzi $W \approx 4{,}7\text{ eV}$).

Kluczowa zasada mikroświata brzmi: **jeden elektron pochłania naraz tylko jeden foton (oddziaływanie 1-do-1)**. Nie potrafi zbierać drobnych porcji energii na raty.

```text
   Czerwone swiatlo (milion pileczek      Nadfiolet UV (jedna ciezka kula
   pingpongowych, kazda ma hf < W):       do kregli, ma hf > W):

      o o o o o   (duzo fotonow,               O     (jeden foton UV!)
       o o o o     ale kazdy za slaby)         |
   ---|       |---                         ---| |---       e- wylatuje
      |   e-  |  <- elektron zostaje          | v  \___>   z energia Ek_max!
      |_______|     w studni                  |_______|
      glebokosc W                             glebokosc W
```

- Fotony czerwonego światła przypominają lekkie **piłeczki pingpongowe**. Możesz wrzucić do studni milion piłeczek w ciągu sekundy (oślepiająco jasny reflektor!), ale żadna z nich w pojedynkę nie ma dość energii, by wyrzucić elektron na powierzchnię.
- Foton nadfioletu jest jak ciężka **kula do kręgli** ($h \cdot f \ge W$). Wystarczy jedno trafienie – nawet przy bardzo słabej lampce UV – aby elektron natychmiast wyskoczył ze studni!
- Co dzieje się z nadwyżką energii, jeśli kula do kręgli niosła więcej energii niż wynosi głębokość studni $W$? Zgodnie z zasadą zachowania energii cała reszta zamienia się w **energię kinetyczną** rozpędzonego elektronu!

Zapisujemy to w postaci słynnego **równania Einsteina dla zjawiska fotoelektrycznego**:

$$
h \cdot f = W + E_{k\max}
$$

Dlaczego piszemy $E_{k\max}$ (energia maksymalna)? Ponieważ elektrony leżące tuż przy samej powierzchni metalu opuszczają go bez dodatkowych strat i unoszą całą nadwyżkę $h f - W$, natomiast elektrony z głębszych warstw tracą część energii po drodze w zderzeniach z atomami i wylatują z mniejszą prędkością.

Zanim uporządkujesz to w czterech scenariuszach, sprawdź je na modelu – płytka w scenie jest z cezu, bo jego próg leży w świetle widzialnym.

```scene
model: fizyka/foton-i-elektron
title: 'Cztery scenariusze na płytce z cezu'
caption: 'Płytka w modelu jest z cezu ($W \approx 2{,}1\text{ eV}$). Słupek pokazuje energię jednego fotonu w porównaniu z fotonem czerwonym (1 ×), a biały pierścień – pracę wyjścia (1,10 ×). Fotony i elektrony są ogromnie powiększone, a lampa wysyła najwyżej kilkadziesiąt fotonów na sekundę.'
height: 460
controls:
  - id: barwa
    label: Światło
    type: choice
    value: czerwone
    options:
      - { value: podczerwien, label: podczerwień }
      - { value: czerwone, label: czerwone }
      - { value: zielone, label: zielone }
      - { value: niebieskie, label: niebieskie }
      - { value: nadfiolet, label: nadfiolet }
  - { id: jasnosc, label: Jasność lampy, type: slider, min: 0, max: 100, step: 1, value: 40, unit: "%" }
  - { id: ksiegowosc, label: Księgowość energii, type: toggle, value: false }
steps:
  - title: Studnia z elektronami
    text: 'Niebieskie kulki to elektrony przy powierzchni cezu. Każdy siedzi w studni o głębokości $W \approx 2{,}1\text{ eV}$ – na wskaźniku energii to **biały pierścień**. Lampa świeci słabą czerwienią, więc fotony padają pojedynczo.'
    focus: elektrony
    state: { barwa: czerwone, jasnosc: 5, ksiegowosc: false }
  - title: '1. Foton za słaby ($h \cdot f < W$)'
    text: 'Czerwony foton ($650\text{ nm}$) niesie $E = \frac{h \cdot c}{\lambda} \approx 1{,}9\text{ eV}$ – mniej niż $2{,}1\text{ eV}$. Trafiony elektron podskakuje w studni i opada, a energia fotonu rozchodzi się w metalu jako ciepło. Słupek nie sięga pierścienia.'
    state: { barwa: czerwone, jasnosc: 45, ksiegowosc: false }
  - title: Milion piłeczek pingpongowych
    text: 'Jasność na maksimum: fotonów leci wielokrotnie więcej, a **żaden** elektron nie wylatuje. Elektron pochłania jeden foton naraz, a zanim trafi w niego następny, zdąży oddać energię sąsiadom w zderzeniach – za małe porcje się nie sumują.'
    state: { barwa: czerwone, jasnosc: 100, ksiegowosc: false }
  - title: '2. i 3. Tuż nad progiem'
    text: 'Zmieniamy **barwę**, nie jasność. Zielony foton ($530\text{ nm}$) ma ok. $2{,}3\text{ eV}$ – odrobinę więcej niż $W$. Elektrony wylatują, ale powoli: na ruch zostaje im tylko $E_{k\max} \approx 2{,}3\text{ eV} - 2{,}1\text{ eV} = 0{,}2\text{ eV}$. Próg cezu wypada w świetle żółtym, przy $\lambda_0 \approx 590\text{ nm}$.'
    state: { barwa: zielone, jasnosc: 45, ksiegowosc: false }
  - title: '3. Daleko nad progiem'
    text: 'Foton nadfioletu ($300\text{ nm}$) niesie ok. $4{,}1\text{ eV}$. Wskaźnik rozpisuje równanie Einsteina: $2{,}1\text{ eV}$ idzie na wyjście ze studni, a reszta, ok. $2{,}0\text{ eV}$, staje się energią kinetyczną. Elektrony wylatują wyraźnie szybciej niż po świetle zielonym.'
    focus: energia
    state: { barwa: nadfiolet, jasnosc: 45, ksiegowosc: true }
  - title: '4. Słaba lampa UV'
    text: 'Przyciemniamy nadfiolet. Fotonów jest mało, więc elektrony wylatują rzadko – ale każdy trafiony ucieka **od razu** i tak samo szybko jak przedtem. Nie ma „rozgrzewki”, której wymagałby obraz falowy.'
    state: { barwa: nadfiolet, jasnosc: 8, ksiegowosc: false }
  - title: '4. Mocna lampa UV'
    text: 'Ta sama barwa, pełna jasność. Więcej fotonów na sekundę to **więcej elektronów** na sekundę, czyli większy prąd fotoelektryczny. Prędkość pojedynczego elektronu się nie zmieniła, bo $h \cdot f$ i $W$ zostały te same.'
    state: { barwa: nadfiolet, jasnosc: 100, ksiegowosc: false }
  - title: 'Twoja kolej: a gdyby to był cynk?'
    text: 'Cynk ma głębszą studnię: $W \approx 4{,}3\text{ eV}$. Porównaj ją z energiami fotonów pięciu lamp ze sceny: ok. $1{,}2$; $1{,}9$; $2{,}3$; $2{,}7$ i $4{,}1\text{ eV}$. Która z nich rozładowałaby płytkę cynkową? Swoją odpowiedź sprawdź w przykładzie rozwiązanym niżej.'
    state: { barwa: niebieskie, jasnosc: 60, ksiegowosc: false }
parts:
  - id: lampa
    name: Lampa
    text: 'Wysyła fotony wybranej barwy. Suwak jasności zmienia tylko ich **liczbę** na sekundę, a nie energię pojedynczego fotonu.'
  - id: foton
    name: Foton
    text: 'Niepodzielna porcja energii $E = h \cdot f$. Trafia w **jeden** elektron i oddaje mu wszystko naraz (oddziaływanie 1-do-1).'
  - id: metal
    name: Płytka z cezu
    text: 'Cez ma wyjątkowo płytką studnię: $W \approx 2{,}1\text{ eV}$. Dla cynku ($4{,}3\text{ eV}$) i miedzi ($4{,}7\text{ eV}$) biały pierścień leżałby ponad dwa razy wyżej.'
  - id: elektrony
    name: Elektrony
    text: 'Elektrony swobodne przy powierzchni metalu. Na miejsce wybitego po chwili dopływa następny – w prawdziwej fotokomórce zamyka to obwód prądu.'
  - id: zbieracz
    name: Zbieracz
    text: 'Druga elektroda łapie wybite elektrony. Liczba elektronów docierających do niej w ciągu sekundy to natężenie prądu fotoelektrycznego.'
  - id: energia
    name: Energia jednego fotonu
    text: 'Słupek rośnie z częstotliwością światła. Po włączeniu „księgowości” widać podział $h \cdot f = W + E_{k\max}$: część „na wyjście” i część „na ruch”.'
  - id: prog
    name: Próg – praca wyjścia
    text: 'Poziom $W$. Odpowiada mu częstotliwość graniczna $f_0 = \frac{W}{h}$; dla cezu to ok. $5 \cdot 10^{14}\text{ Hz}$, czyli światło żółte.'
```

```steps
title: 'Cztery scenariusze oświetlania płytki metalowej'
steps:
  - title: '1. Zbyt mała częstotliwość ($h \cdot f < W$)'
    text: 'Energia pojedynczego fotonu jest mniejsza od pracy wyjścia metalu. Żaden elektron nie zostaje wybity, nawet gdyby lampa świeciła z ogromną mocą.'
  - title: '2. Próg zjawiska – częstotliwość graniczna ($h \cdot f_0 = W$)'
    text: 'Częstotliwość $f_0 = \frac{W}{h}$ (oraz odpowiadająca jej długość fali $\lambda_0 = \frac{c}{f_0}$) wyznacza dolną granicę, od której zjawisko w ogóle rusza. Wybity elektron ma zerową energię kinetyczną ($E_{k\max} = 0$).'
  - title: '3. Powyżej progu ($h \cdot f > W$)'
    text: 'Każdy pochłonięty foton wybija elektron, który odlatuje z maksymalną energią kinetyczną $E_{k\max} = h \cdot f - W$. Im większa częstotliwość światła, tym szybciej odlatują elektrony.'
  - title: '4. Zwiększenie jasności (natężenia) powyżej progu ($f > f_0$)'
    text: 'Mocniejsza lampa tej samej barwy wysyła **więcej fotonów na sekundę**, ale energia jednego fotonu ($h \cdot f$) się nie zmienia. W efekcie wylatuje **więcej elektronów na sekundę** (rośnie natężenie prądu fotoelektrycznego), natomiast maksymalna energia kinetyczna pojedynczego elektronu $E_{k\max}$ pozostaje dokładnie taka sama!'
done: 'Mechanizm zjawiska fotoelektrycznego opanowany!'
```

```callout
kind: definicja
title: Zjawisko fotoelektryczne zewnętrzne, foton i praca wyjścia
text: '**Zjawisko fotoelektryczne zewnętrzne** (*photoelectric effect*) to emisja elektronów z powierzchni metalu pod wpływem padającego promieniowania elektromagnetycznego. Zachodzi wyłącznie wtedy, gdy energia pojedynczego **fotonu** (*photon*) $E = h \cdot f$ jest co najmniej równa **pracy wyjścia** (*work function*) $W$ danego metalu ($h \cdot f \ge W$).'
```

Sprawdźmy polskie i angielskie nazwy wielkości oraz źródła liter pojawiających się we wzorach:

| Wielkość / pojęcie po polsku | Odpowiednik angielski | Symbol i jego źródło |
|---|---|---|
| energia fotonu | *photon energy* | $E$ (ang. *Energy*) |
| stała Plancka | *Planck constant* | $h$ (od niem. *Hilfsgröße* – „wielkość pomocnicza”) |
| częstotliwość | *frequency* | $f$ (ang. *Frequency*; w starszych książkach greckie $\nu$) |
| prędkość światła w próżni | *speed of light* | $c$ (łac. *celeritas* – szybkość) |
| długość fali | *wavelength* | $\lambda$ (grecka litera lambda) |
| praca wyjścia | *work function* | $W$ (ang. *Work*) |
| maksymalna energia kinetyczna | *maximum kinetic energy* | $E_{k\max}$ (ang. *Kinetic energy*) |
| częstotliwość graniczna | *threshold frequency* | $f_0$ (częstotliwość progowa dla $E_{k\max} = 0$) |
| elektronowolt | *electronvolt* | $\text{eV}$ ($1\text{ eV} = 1{,}6 \cdot 10^{-19}\text{ J}$) |

## Jak wygodnie liczyć energię fotonów? Poznaj elektronowolt (eV)

Dżul ($\text{J}$) sprawdza się w świecie codziennym – uniesienie jabłka na wysokość jednego metra wymaga około $1\text{ J}$. Tymczasem energia pojedynczego fotonu światła widzialnego jest rzędu $10^{-19}\text{ J}$ – to ułamek z osiemnastoma zerami po przecinku!

Dlatego w fizyce atomowej i kwantowej wprowadzono poręczną jednostkę: **elektronowolt ($\text{eV}$)**. Jest to energia, jaką zyskuje jeden elektron (o ładunku elementarnym $e \approx 1{,}6 \cdot 10^{-19}\text{ C}$) przyspieszony napięciem równym $1\text{ V}$:

$$
1\text{ eV} = 1{,}6 \cdot 10^{-19}\text{ J}
$$

- Aby przeliczyć **z $\text{eV}$ na $\text{J}$**, mnożysz przez $1{,}6 \cdot 10^{-19}$.
- Aby przeliczyć **z $\text{J}$ na $\text{eV}$**, dzielisz przez $1{,}6 \cdot 10^{-19}$.

W tej jednostce energie fotonów światła widzialnego mieszczą się w wygodnym przedziale od ok. $1{,}7\text{ eV}$ (czerwień) do ok. $3{,}2\text{ eV}$ (fiolet).

### Przykład rozwiązany: dlaczego czerwień nie rusza cynku, a UV wybija elektrony?

Praca wyjścia dla cynku wynosi $W_{\text{Zn}} = 4{,}30\text{ eV}$. Oblicz w dżulach i elektronowoltach energię:
**(a)** fotonu światła czerwonego o długości fali $\lambda_{\text{cz}} = 663\text{ nm}$,
**(b)** fotonu nadfioletu o długości fali $\lambda_{\text{UV}} = 250\text{ nm}$.
Sprawdź w obu przypadkach, czy zajdzie zjawisko fotoelektryczne na płytce cynkowej, a jeśli tak – oblicz $E_{k\max}$ wybitych elektronów.
Przyjmij: $h = 6{,}63 \cdot 10^{-34}\text{ J}\cdot\text{s}$, $c = 3 \cdot 10^8\text{ m/s}$, $1\text{ eV} = 1{,}6 \cdot 10^{-19}\text{ J}$.

```derivation
title: 'Przykład (a): Światło czerwone na płytce cynkowej'
intro: 'Dane: $\lambda_{\text{cz}} = 663\text{ nm}$, $W_{\text{Zn}} = 4{,}30\text{ eV}$, $h = 6{,}63 \cdot 10^{-34}\text{ J}\cdot\text{s}$, $c = 3 \cdot 10^8\text{ m/s}$, $1\text{ eV} = 1{,}6 \cdot 10^{-19}\text{ J}$. Szukane: energia fotonu w dżulach i w elektronowoltach oraz odpowiedź, czy zajdzie zjawisko fotoelektryczne.'
task: 'E_{\text{cz}} = \frac{h \cdot c}{\lambda_{\text{cz}}}'
idea: 'Światło oddaje energię porcjami – fotonami. Porcja jest tym większa, im większa częstotliwość, czyli im krótsza fala: $E = h \cdot f = \frac{h \cdot c}{\lambda}$. Elektron pochłania jeden foton naraz i nie zbiera energii „na raty”, więc wyleci z metalu tylko wtedy, gdy jedna porcja wystarczy na pracę wyjścia: $E \ge W$.'
steps:
  - eq: '\lambda_{\text{cz}} = 663\text{ nm} = 6{,}63 \cdot 10^{-7}\text{ m}'
    op: 'Podstawiamy do wzoru na energię fotonu'
    why: 'Stałe $h$ i $c$ są podane w jednostkach SI, więc długość fali też musi być w metrach: $1\text{ nm} = 10^{-9}\text{ m}$, a $663 \cdot 10^{-9} = 6{,}63 \cdot 10^{-7}$.'
  - eq: 'E_{\text{cz}} = \frac{6{,}63 \cdot 10^{-34}\text{ J}\cdot\text{s} \cdot 3 \cdot 10^8\text{ m/s}}{6{,}63 \cdot 10^{-7}\text{ m}}'
    op: 'Skracamy $6{,}63$ i jednostki, łączymy potęgi: $-34 + 8 - (-7) = -19$'
    why: 'Ta sama liczba $6{,}63$ stoi w liczniku i w mianowniku, więc się skraca. Sekunda skraca się z „na sekundę” w prędkości, a metr z metrem – zostają dżule. Wykładniki z licznika dodajemy, wykładnik z mianownika odejmujemy.'
  - eq: 'E_{\text{cz}} = 3{,}0 \cdot 10^{-19}\text{ J}'
    op: 'Zamieniamy na elektronowolty: dzielimy przez $1{,}6 \cdot 10^{-19}\text{ J/eV}$'
    why: 'Elektronowolt to energia, jaką zyskuje jeden elektron przyspieszony napięciem $1\text{ V}$ – wygodna miara w świecie pojedynczych elektronów. Praca wyjścia jest podana w $\text{eV}$, więc w tej jednostce łatwo porównać.'
  - eq: 'E_{\text{cz}} = \frac{3{,}0 \cdot 10^{-19}\text{ J}}{1{,}6 \cdot 10^{-19}\text{ J/eV}}'
    op: 'Skracamy $10^{-19}$ i dzielimy: $3{,}0 : 1{,}6 = 1{,}875$'
  - eq: 'E_{\text{cz}} = 1{,}875\text{ eV} \approx 1{,}88\text{ eV}'
    op: 'Porównujemy z pracą wyjścia cynku'
    why: 'Jeden foton musiałby sam dostarczyć elektronowi co najmniej $4{,}30\text{ eV}$ – tyle kosztuje wyrwanie elektronu z cynku.'
final: 'E_{\text{cz}} \approx 1{,}88\text{ eV} < W_{\text{Zn}} = 4{,}30\text{ eV}'
result: 'Foton światła czerwonego ma energię **$3{,}0 \cdot 10^{-19}\text{ J}$** (**ok. $1{,}88\text{ eV}$**), czyli ponad dwukrotnie za mało, by pokonać pracę wyjścia cynku – **zjawisko fotoelektryczne nie zachodzi**.'
```

```derivation
title: 'Przykład (b): Nadfiolet (UV) na płytce cynkowej'
intro: 'Dane: $\lambda_{\text{UV}} = 250\text{ nm}$, $W_{\text{Zn}} = 4{,}30\text{ eV}$, $h = 6{,}63 \cdot 10^{-34}\text{ J}\cdot\text{s}$, $c = 3 \cdot 10^8\text{ m/s}$, $1\text{ eV} = 1{,}6 \cdot 10^{-19}\text{ J}$. Szukane: energia fotonu i maksymalna energia kinetyczna $E_{k\max}$ wybitych elektronów.'
idea: 'Fala nadfioletu jest krótsza niż czerwona, więc porcja energii – foton – jest większa. Jeśli wystarczy na pracę wyjścia, nadwyżka zostaje elektronowi jako energia ruchu: $E_{k\max} = E - W$ (równanie Einsteina, czyli zasada zachowania energii). Liczymy najpierw energię fotonu, potem nadwyżkę.'
parts:
  - label: '1. Energia fotonu'
    task: 'E_{\text{UV}} = \frac{h \cdot c}{\lambda_{\text{UV}}}'
    steps:
      - eq: '\lambda_{\text{UV}} = 250\text{ nm} = 2{,}5 \cdot 10^{-7}\text{ m}'
        op: 'Podstawiamy do wzoru na energię fotonu'
        why: 'Stałe $h$ i $c$ są w jednostkach SI, więc długość fali wyrażamy w metrach: $250 \cdot 10^{-9}\text{ m} = 2{,}5 \cdot 10^{-7}\text{ m}$.'
      - eq: 'E_{\text{UV}} = \frac{6{,}63 \cdot 10^{-34}\text{ J}\cdot\text{s} \cdot 3 \cdot 10^8\text{ m/s}}{2{,}5 \cdot 10^{-7}\text{ m}}'
        op: 'Mnożymy w liczniku: $6{,}63 \cdot 3 = 19{,}89$, a $10^{-34} \cdot 10^{8} = 10^{-26}$'
        why: 'Sekundy i metry się skracają, zostają dżule. Najpierw upraszczamy sam licznik – mniej okazji do pomyłki w wykładnikach.'
      - eq: 'E_{\text{UV}} = \frac{19{,}89 \cdot 10^{-26}}{2{,}5 \cdot 10^{-7}}\text{ J}'
        op: 'Dzielimy $19{,}89 : 2{,}5 = 7{,}956$ i odejmujemy wykładniki: $-26 - (-7) = -19$'
      - eq: 'E_{\text{UV}} = 7{,}956 \cdot 10^{-19}\text{ J} \approx 7{,}96 \cdot 10^{-19}\text{ J}'
        op: 'Zamieniamy na elektronowolty: dzielimy przez $1{,}6 \cdot 10^{-19}\text{ J/eV}$'
        why: 'Praca wyjścia jest podana w elektronowoltach – w tej samej jednostce łatwo porównać.'
      - eq: 'E_{\text{UV}} = \frac{7{,}956 \cdot 10^{-19}\text{ J}}{1{,}6 \cdot 10^{-19}\text{ J/eV}}'
        op: 'Skracamy $10^{-19}$ i dzielimy: $7{,}956 : 1{,}6 \approx 4{,}97$'
    final: 'E_{\text{UV}} \approx 4{,}97\text{ eV} > W_{\text{Zn}} = 4{,}30\text{ eV}'
  - label: '2. Maksymalna energia kinetyczna elektronu'
    task: 'E_{k\max} = E_{\text{UV}} - W_{\text{Zn}}'
    steps:
      - eq: 'E_{k\max} = 4{,}97\text{ eV} - 4{,}30\text{ eV} = 0{,}67\text{ eV}'
        op: 'Zamieniamy na dżule: mnożymy przez $1{,}6 \cdot 10^{-19}\text{ J/eV}$'
        why: 'Część energii fotonu ($4{,}30\text{ eV}$) elektron zużywa na wyrwanie się z metalu, reszta zostaje mu jako energia ruchu. To wartość maksymalna – mają ją elektrony tuż przy powierzchni; elektrony z głębszych warstw tracą część energii po drodze w zderzeniach z atomami.'
      - eq: 'E_{k\max} \approx 0{,}67 \cdot 1{,}6 \cdot 10^{-19}\text{ J}'
    final: 'E_{k\max} \approx 0{,}67\text{ eV} \approx 1{,}07 \cdot 10^{-19}\text{ J}'
result: 'Foton nadfioletu ma energię ok. **$7{,}96 \cdot 10^{-19}\text{ J}$** (**$4{,}97\text{ eV}$**), więc **wybija elektrony z cynku**, a ich maksymalna energia kinetyczna wynosi **$E_{k\max} = 0{,}67\text{ eV}$** (ok. $1{,}07 \cdot 10^{-19}\text{ J}$).'
```

## Fala czy cząstka? Dualizm korpuskularno-falowy światła i materii

Po tych dwóch lekcjach w Twojej głowie może brzmieć jedno zasadnicze pytanie: **„To w końcu światło jest falą czy strumieniem cząstek?”**

```scene
model: fizyka/fotony
title: 'Gładki obraz z pojedynczych trafień'
caption: 'Lampa oświetla ekran z czujników – jak matrycę aparatu. Każdy „pakiecik” to jeden foton; jego długość fali jest narysowana w proporcji do prawdziwej. Wskaźnik pokazuje energię fotonu w porównaniu z fotonem czerwonym.'
height: 460
controls:
  - { id: jasnosc, label: Jasność lampy, type: slider, min: 0, max: 100, step: 1, value: 100, unit: "%" }
  - id: barwa
    label: Światło
    type: choice
    value: zielone
    options:
      - { value: podczerwien, label: podczerwień }
      - { value: czerwone, label: czerwone }
      - { value: zielone, label: zielone }
      - { value: niebieskie, label: niebieskie }
      - { value: nadfiolet, label: nadfiolet }
  - { id: sumuj, label: Sumuj trafienia, type: toggle, value: false }
steps:
  - title: Jasna lampa – obraz jak z fali
    text: 'Przy pełnej jasności ekran świeci gładko i równo. Tak wygląda światło, gdy patrzymy na nie jak na ciągłą falę: energia zdaje się docierać wszędzie naraz.'
    state: { jasnosc: 100, barwa: zielone, sumuj: false }
  - title: Przyciemniamy – pojawiają się ziarna
    text: 'Gdyby światło było tylko falą, słabsza lampa dawałaby ten sam obraz, tylko ciemniejszy. Tymczasem rozbłyskują **pojedyncze czujniki** – raz tu, raz tam. Każdy rozbłysk to cała energia jednego fotonu oddana w jednym miejscu.'
    state: { jasnosc: 22, barwa: zielone, sumuj: false }
  - title: Porcja się nie zmniejszyła
    text: 'Zielony foton ($530\text{ nm}$) niesie ok. $2{,}3\text{ eV}$ – przy pełnej jasności i przy prawie zgaszonej lampie tyle samo. Przyciemnienie zmienia liczbę fotonów na sekundę, nie wielkość porcji $E = h \cdot f$.'
    focus: energia
    state: { jasnosc: 5, barwa: zielone, sumuj: false }
  - title: Gdzie trafi następny foton?
    text: 'Tego nie da się przewidzieć. Wiadomo tylko, **z jakim prawdopodobieństwem** trafi w dane miejsce – i właśnie ten rozkład opisuje fala. Włączamy sumowanie: ekran zapamiętuje każde trafienie.'
    state: { jasnosc: 22, barwa: zielone, sumuj: true }
  - title: Z ziaren wyłania się obraz
    text: 'Po tysiącach trafień znów widać gładki obraz. Tak samo w doświadczeniu Younga przy bardzo słabym świetle prążki interferencyjne składają się z pojedynczych punktów. Światło **rozchodzi się jak fala**, a **oddaje energię jak cząstka**.'
    state: { jasnosc: 75, barwa: zielone, sumuj: true }
  - title: Twoja kolej
    text: 'Zmień barwę na niebieską, a potem na nadfiolet i obserwuj wskaźnik energii. Przy której barwie jeden foton niesie największą porcję? Jak zmienia się przy tym długość narysowanego pakiecika fali?'
    state: { jasnosc: 22, barwa: niebieskie, sumuj: false }
parts:
  - id: lampa
    name: Lampa
    text: 'Wysyła fotony w przypadkowych chwilach. Jasność (natężenie światła) to liczba fotonów na sekundę.'
  - id: foton
    name: Foton
    text: 'Kwant światła o energii $E = h \cdot f = \frac{h \cdot c}{\lambda}$. W drodze opisuje go fala, a przy pochłonięciu oddaje całą energię jednemu czujnikowi.'
  - id: ekran
    name: Ekran z czujników
    text: 'Model matrycy CMOS/CCD: foton uwalnia ładunek w jednym pikselu. To korpuskularna strona światła z tabeli poniżej.'
  - id: energia
    name: Energia jednego fotonu
    text: 'Zależy tylko od barwy, czyli od częstotliwości. Fotony światła widzialnego mają od ok. $1{,}7\text{ eV}$ (czerwień) do ok. $3{,}2\text{ eV}$ (fiolet).'
```

Odpowiedź współczesnej fizyki jest głęboka i zaskakująca: światło nie jest ani klasyczną falą na wodzie, ani zbiorem klasycznych kulek bilardowych. Jest obiektem kwantowym wykazującym **dualizm korpuskularno-falowy** (*wave-particle duality*):

- Kiedy światło **rozchodzi się w przestrzeni** (przechodzi przez szczeliny, ugina się na przeszkodach, nakłada na ekranie, polaryzuje), ujawnia swoją **naturę falową**.
- Kiedy światło **wymienia energię z materią** (jest emitowane lub pochłaniane przez atomy, wybija elektrony z metalu, naświetla piksele aparatu cyfrowego), ujawnia swoją **naturę korpuskularną** – działa w porcjach zwanych fotonami.

| Zjawisko fizyczne | Który opis je wyjaśnia? | Dlaczego? |
|---|---|---|
| polaryzacja światła | **opis falowy** | wymaga poprzecznych drgań pola elektrycznego $\vec{E}$ |
| dyfrakcja i interferencja (doświadczenie Younga) | **opis falowy** | wymaga nakładania się grzbietów i dolin fal spójnych |
| zjawisko fotoelektryczne zewnętrzne | **opis korpuskularny** | wymaga oddziaływania 1-do-1 elektronu z pojedynczym fotonem o $E = h f$ |
| działanie matrycy aparatu (CMOS/CCD) i fotokomórki | **opis korpuskularny** | pojedyncze fotony uwalniają ładunki elektryczne w pikselach i półprzewodnikach |

### Jeszcze większa niespodzianka: fale materii de Broglie'a i mikroskop elektronowy

W 1924 roku młody francuski fizyk Louis de Broglie zadał niezwykle śmiałe pytanie: skoro coś, co uważaliśmy za falę (światło), ma cechy cząstki (foton), to czy coś, co uważamy za cząstkę materii (elektron, proton, atom, a nawet piłka), ma cechy **fali**?

De Broglie zaproponował wzór wiążący długość fali z pędem $p = m \cdot v$ każdej poruszającej się cząstki (gdzie $m$ – masa, ang. *mass*; $v$ – prędkość, ang. *velocity*; a symbol pędu $p$ pochodzi od łac. *petere* – dążyć, w ang. *momentum*):

$$
\lambda = \frac{h}{p} = \frac{h}{m \cdot v}
$$

Trzy lata później, w 1927 roku, eksperymenty potwierdziły to z pełną mocą: **wiązka elektronów ugina się na kryształach – odbita od kryształu niklu (Davisson i Germer) albo przepuszczona przez cienką metalową folię (G.P. Thomson) – i tworzy jasne i ciemne prążki dyfrakcyjne, zupełnie jak fala!** Doświadczenie z dwiema szczelinami udało się dla elektronów dopiero w 1961 roku (Claus Jönsson). Dualizm korpuskularno-falowy dotyczy więc nie tylko światła, lecz **całej materii**.

Dlaczego więc na co dzień nie widzisz, by piłka do koszykówki albo idąca osoba ulegały dyfrakcji w drzwiach? Sprawdźmy to na liczbach dla piłki o masie $m = 0{,}5\text{ kg}$ lecącej z prędkością $v = 10\text{ m/s}$:

```derivation
title: 'Sprawdźmy na liczbach: długość fali de Broglie''a dla piłki'
intro: 'Dane: masa piłki $m = 0{,}5\text{ kg}$, prędkość $v = 10\text{ m/s}$, $h = 6{,}63 \cdot 10^{-34}\text{ J}\cdot\text{s}$. Szukane: pęd piłki $p$ i długość fali materii $\lambda$.'
task: '\lambda = \frac{h}{p}'
idea: 'De Broglie odwrócił pytanie o światło: skoro fala ma cechy cząstki (foton), to cząstka – nawet piłka – ma cechy fali. Długość tej fali to stała Plancka podzielona przez pęd: im większy pęd (masa razy prędkość, jak w mechanice), tym krótsza fala.'
steps:
  - eq: 'p = m \cdot v = 0{,}5\text{ kg} \cdot 10\text{ m/s} = 5\text{ kg}\cdot\text{m/s}'
    op: 'Podstawiamy pęd i stałą Plancka do wzoru de Broglie''a'
    why: 'Pęd to wielkość znana z mechaniki – masa razy prędkość.'
  - eq: '\lambda = \frac{6{,}63 \cdot 10^{-34}\text{ J}\cdot\text{s}}{5\text{ kg}\cdot\text{m/s}}'
    op: 'Dzielimy: $6{,}63 : 5 \approx 1{,}3$; jednostki dają metr'
    why: 'Dżul to $\text{kg}\cdot\text{m}^2/\text{s}^2$, więc $\text{J}\cdot\text{s} = \text{kg}\cdot\text{m}^2/\text{s}$. Po podzieleniu przez $\text{kg}\cdot\text{m/s}$ kilogramy, sekundy i jeden metr się skracają – zostaje metr, jak dla długości.'
final: '\lambda \approx 1{,}3 \cdot 10^{-34}\text{ m}'
result: 'Długość fali de Broglie''a dla piłki wynosi zaledwie **$1{,}3 \cdot 10^{-34}\text{ m}$** – miliardy miliardów razy mniej niż rozmiar pojedynczego protonu!'
```

Dla dużych obiektów efekty falowe są całkowicie niemierzalne. Natomiast dla maleńkiego **elektronu** ($m_e \approx 9{,}11 \cdot 10^{-31}\text{ kg}$) długość fali de Broglie'a jest porównywalna z rozmiarami atomów!

```callout
kind: ciekawostka
title: 'Jak dualizm materii i fotonów zmienił technologię?'
text: '1. **Mikroskop elektronowy** (*electron microscope*): zwykły mikroskop optyczny nie zobaczy szczegółów mniejszych niż ok. $200\text{ nm}$ z powodu dyfrakcji światła. Zastępując światło rozpędzoną wiązką elektronów, których fala de Broglie''a jest tysiące razy krótsza, naukowcy oglądają wirusy, białka, nanostruktury skrzydeł motyla, a nawet pojedyncze rzędy atomów! 2. **Fotokomórki i panele fotowoltaiczne**: fotokomórki (np. z cezem o małej pracy wyjścia) sterują automatycznymi drzwiami i bramkami bezpieczeństwa, a **ogniwa fotowoltaiczne** wykorzystują wewnętrzny efekt fotoelektryczny w krzemie, by energię fotonów Słońca zamieniać bezpośrednio w prąd elektryczny.'
```

## Zadania i utrwalenie

```reveal
title: 'Zadanie 1: Foton niebieskozielony kontra cez i miedź'
prompt: 'Oblicz w dżulach i w elektronowoltach energię fotonu światła niebieskozielonego o częstotliwości $f = 6 \cdot 10^{14}\text{ Hz}$. Następnie rozstrzygnij, czy takie światło wywoła zjawisko fotoelektryczne na płytce z cezu ($W_{\text{Cs}} = 2{,}10\text{ eV}$) oraz na płytce z miedzi ($W_{\text{Cu}} = 4{,}70\text{ eV}$). Jeśli zjawisko zajdzie, oblicz $E_{k\max}$.'
hint: 'Użyj wzoru $E = h \cdot f$, potem podziel wynik w dżulach przez $1{,}6 \cdot 10^{-19}\text{ J/eV}$ i porównaj z pracą wyjścia obu metali.'
intro: 'Dane: $f = 6 \cdot 10^{14}\text{ Hz}$, $h = 6{,}63 \cdot 10^{-34}\text{ J}\cdot\text{s}$, $1\text{ eV} = 1{,}6 \cdot 10^{-19}\text{ J}$, $W_{\text{Cs}} = 2{,}10\text{ eV}$, $W_{\text{Cu}} = 4{,}70\text{ eV}$. Szukane: energia fotonu w $\text{J}$ i w $\text{eV}$, odpowiedź dla każdego metalu i – jeśli zjawisko zajdzie – $E_{k\max}$.'
idea: 'Energia fotonu zależy tylko od częstotliwości: $E = h \cdot f$. Elektron pochłania jeden foton naraz, więc zostanie wybity tylko wtedy, gdy ta jedna porcja wystarczy na pracę wyjścia metalu ($E \ge W$); nadwyżka $E - W$ zostaje mu jako energia ruchu.'
parts:
  - label: 'a) Energia fotonu'
    task: 'E = h \cdot f'
    steps:
      - eq: 'E = 6{,}63 \cdot 10^{-34}\text{ J}\cdot\text{s} \cdot 6 \cdot 10^{14}\text{ Hz}'
        op: 'Mnożymy $6{,}63 \cdot 6 = 39{,}78$ i dodajemy wykładniki: $-34 + 14 = -20$'
        why: 'Herc to „razy na sekundę”, $1\text{ Hz} = 1\text{ s}^{-1}$, więc sekunda ze stałej Plancka się skraca – zostają dżule.'
      - eq: 'E = 39{,}78 \cdot 10^{-20}\text{ J} = 3{,}978 \cdot 10^{-19}\text{ J}'
        op: 'Zamieniamy na elektronowolty: dzielimy przez $1{,}6 \cdot 10^{-19}\text{ J/eV}$'
        why: 'Zapis standardowy: $39{,}78 = 3{,}978 \cdot 10$, a ta dziesiątka podnosi wykładnik z $-20$ do $-19$ – teraz potęgi $10^{-19}$ skrócą się przy dzieleniu. Prace wyjścia podano w $\text{eV}$, więc w tej jednostce łatwo porównać.'
      - eq: 'E = \frac{3{,}978 \cdot 10^{-19}\text{ J}}{1{,}6 \cdot 10^{-19}\text{ J/eV}}'
        op: 'Skracamy $10^{-19}$ i dzielimy: $3{,}978 : 1{,}6 \approx 2{,}49$'
    final: 'E \approx 3{,}98 \cdot 10^{-19}\text{ J} \approx 2{,}49\text{ eV}'
  - label: 'b) Płytka z cezu'
    task: 'E_{k\max} = E - W_{\text{Cs}}'
    steps:
      - eq: '2{,}49\text{ eV} > 2{,}10\text{ eV}'
        op: 'Foton wystarcza – liczymy nadwyżkę'
        why: 'Energia fotonu przekracza pracę wyjścia cezu, więc jeden foton wyrywa elektron z metalu. Nadwyżka ponad pracę wyjścia zamienia się w energię kinetyczną elektronu – zasada zachowania energii.'
      - eq: 'E_{k\max} = 2{,}49\text{ eV} - 2{,}10\text{ eV}'
    final: 'E_{k\max} = 0{,}39\text{ eV}'
  - label: 'c) Płytka z miedzi'
    idea: 'Miedź trzyma elektrony mocniej – jej praca wyjścia jest prawie dwa razy większa niż energia jednego fotonu. Elektron nie zsumuje energii dwóch fotonów, więc pojedyncza porcja jest za mała.'
    final: '2{,}49\text{ eV} < 4{,}70\text{ eV}'
result: 'Foton ma energię ok. **$3{,}98 \cdot 10^{-19}\text{ J}$** (**$2{,}49\text{ eV}$**). Dla **cezu** zjawisko **zachodzi**, a maksymalna energia kinetyczna elektronów wynosi **$E_{k\max} = 0{,}39\text{ eV}$**. Dla **miedzi** zjawisko **nie zachodzi**, bo foton ma zbyt małą energię.'
```

```reveal
title: 'Zadanie 2: Dwukrotnie mocniejsza lampa tej samej barwy'
prompt: 'Na płytkę z cezu ($W = 2{,}10\text{ eV}$) pada światło o częstotliwości $f = 6 \cdot 10^{14}\text{ Hz}$ i wybija z niej elektrony. Co stanie się z: (a) liczbą wybijanych elektronów na sekundę, (b) maksymalną energią kinetyczną $E_{k\max}$ pojedynczego elektronu, jeśli zwiększysz moc lampy dwukrotnie, nie zmieniając barwy światła?'
hint: 'Pamiętaj, co w obrazie fotonowym oznacza większa moc (natężenie) światła, a od czego zależy energia pojedynczego fotonu.'
answer: |
  **(a) Liczba wybijanych elektronów na sekundę:** zwiększenie mocy lampy dwukrotnie przy tej samej barwie oznacza, że w każdej sekundzie na płytkę pada **dwa razy więcej fotonów**, więc liczba wybijanych elektronów na sekundę (natężenie prądu fotoelektrycznego) wzrośnie **dwukrotnie**.

  **(b) Maksymalna energia kinetyczna pojedynczego elektronu:** z równania Einsteina:

  $$
  E_{k\max} = h \cdot f - W
  $$

  Ponieważ częstotliwość $f$ (czyli energia pojedynczego fotonu $h \cdot f$) oraz praca wyjścia $W$ pozostały takie same, wartość $E_{k\max}$ **nie zmieni się**.
```

```flashcards
title: 'Fiszki polsko-angielskie: fotony i dualizm'
cards:
  - { front: 'foton (ang. ?) i wzór na jego energię', back: 'photon – kwant promieniowania elektromagnetycznego o energii $E = h \cdot f = \frac{h \cdot c}{\lambda}$' }
  - { front: 'stała Plancka (ang. ?) i jej wartość', back: 'Planck constant – $h \approx 6{,}63 \cdot 10^{-34}\text{ J}\cdot\text{s}$' }
  - { front: 'praca wyjścia (ang. ?) i symbol', back: 'work function ($W$) – minimalna energia potrzebna do wyrwania elektronu z powierzchni metalu' }
  - { front: 'elektronowolt (ang. ?) w dżulach', back: 'electronvolt ($\text{eV}$) – $1\text{ eV} = 1{,}6 \cdot 10^{-19}\text{ J}$' }
  - { front: 'dualizm korpuskularno-falowy (ang. ?)', back: 'wave-particle duality – właściwość światła i materii przejawiania cech falowych lub cząstkowych zależnie od rodzaju zjawiska' }
  - { front: 'fale materii de Broglie''a (ang. ?)', back: 'matter waves / de Broglie waves – każda poruszająca się cząstka ma długość fali $\lambda = \frac{h}{m \cdot v}$' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego bardzo silne światło czerwone nie wybija elektronów z płytki cynkowej, podczas gdy słabe światło nadfioletowe robi to natychmiast?'
    options:
      - text: 'Każdy elektron pochłania naraz pojedynczy foton; fotony czerwone mają energię mniejszą niż praca wyjścia cynku ($h f < W$), a fotony nadfioletu mają energię większą ($h f > W$).'
        correct: true
      - text: 'Światło czerwone odbija się od cynku w 100 procentach i w ogóle do niego nie dociera.'
        feedback: 'Metal pochłania część czerwonego światła (nagrzewa się), jednak pojedyncze fotony czerwone nie mają dość energii, aby wybić elektron ze studni energetycznej.'
      - text: 'Nadfiolet porusza się w powietrzu znacznie szybciej niż światło czerwone.'
        feedback: 'Wszystkie fale elektromagnetyczne biegną w próżni (i niemal dokładnie tak samo w powietrzu) z tą samą prędkością $c \approx 3 \cdot 10^8\text{ m/s}$.'
      - text: 'W świetle czerwonym fotony w ogóle nie występują – składa się ono wyłącznie z fali.'
        feedback: 'Każde promieniowanie elektromagnetyczne – od fal radiowych po gamma – składa się z fotonów o energii $E = h f$.'
    explanation: 'O wybiciu elektronu decyduje energia pojedynczego fotonu ($h f$), nie łączna moc wiązki. Foton nadfioletu ma większą częstotliwość, więc przekracza próg pracy wyjścia $W$.'
  - question: 'Ile wynosi energia fotonu promieniowania nadfioletowego o częstotliwości $f = 10^{15}\text{ Hz}$? Przyjmij $h = 6{,}63 \cdot 10^{-34}\text{ J}\cdot\text{s}$ oraz $1\text{ eV} = 1{,}6 \cdot 10^{-19}\text{ J}$.'
    options:
      - text: '$6{,}63 \cdot 10^{-19}\text{ J}$ (około $4{,}14\text{ eV}$)'
        correct: true
      - text: '$6{,}63 \cdot 10^{-49}\text{ J}$ (około $4{,}14 \cdot 10^{-30}\text{ eV}$)'
        feedback: 'Przy mnożeniu potęg dziesiątki wykładniki dodajemy: $-34 + 15 = -19$, a nie $-49$.'
      - text: '$1{,}6 \cdot 10^{-19}\text{ J}$ ($1\text{ eV}$)'
        feedback: 'Należy pomnożyć stałą Plancka przez częstotliwość: $6{,}63 \cdot 10^{-34} \cdot 10^{15} = 6{,}63 \cdot 10^{-19}\text{ J}$, a potem podzielić przez $1{,}6 \cdot 10^{-19}\text{ J/eV}$.'
      - text: '$1{,}06 \cdot 10^{-37}\text{ J}$'
        feedback: 'Nie mnożymy energii w dżulach przez ładunek elektronu – aby uzyskać $\text{eV}$, dzielimy przez $1{,}6 \cdot 10^{-19}\text{ J/eV}$.'
    explanation: |
      Energię fotonu w dżulach obliczamy ze wzoru $E = h \cdot f$:

      $$
      E = 6{,}63 \cdot 10^{-34}\text{ J}\cdot\text{s} \cdot 10^{15}\text{ Hz}
      $$

      $$
      E = 6{,}63 \cdot 10^{-19}\text{ J}
      $$

      Przeliczamy wynik na elektronowolty, dzieląc przez $1{,}6 \cdot 10^{-19}\text{ J/eV}$:

      $$
      E = \frac{6{,}63 \cdot 10^{-19}\text{ J}}{1{,}6 \cdot 10^{-19}\text{ J/eV}} \approx 4{,}14\text{ eV}
      $$
  - question: 'Płytka metalowa jest oświetlana światłem fioletowym wywołującym zjawisko fotoelektryczne. Jak można zwiększyć maksymalną energię kinetyczną $E_{k\max}$ wybijanych elektronów?'
    options:
      - text: 'Zastosować promieniowanie o jeszcze większej częstotliwości (krótszej długości fali), na przykład nadfiolet.'
        correct: true
      - text: 'Zwiększyć dwukrotnie jasność (moc) tej samej lampy fioletowej.'
        feedback: 'Większa jasność zwiększy liczbę wybijanych elektronów na sekundę, ale nie zmieni energii pojedynczego fotonu ani $E_{k\max}$.'
      - text: 'Przysunąć lampę fioletową bliżej płytki metalowej.'
        feedback: 'Przysunięcie lampy zwiększa tylko natężenie światła (liczbę fotonów na sekundę), lecz nie zmienia ich częstotliwości.'
      - text: 'Wydłużyć czas naświetlania płytki.'
        feedback: 'Elektrony nie gromadzą energii w czasie – każdy oddziałuje natychmiast z pojedynczym fotonem.'
    explanation: 'Z równania Einsteina $E_{k\max} = h \cdot f - W$ wynika, że dla danego metalu jedynym sposobem zwiększenia $E_{k\max}$ jest zwiększenie częstotliwości $f$ (skrócenie długości fali $\lambda$).'
  - question: 'Dlaczego mikroskop elektronowy pozwala oglądać struktury tysiące razy mniejsze niż mikroskop optyczny?'
    options:
      - text: 'Rozpędzone elektrony zachowują się jak fale materii de Broglie''a o długości fali znacznie krótszej niż długość fali światła widzialnego, co zmniejsza ograniczenia wynikające z dyfrakcji.'
        correct: true
      - text: 'Elektrony są całkowicie pozbawione właściwości falowych, więc w ogóle nie ulegają dyfrakcji.'
        feedback: 'Elektrony również mają naturę falową i ulegają dyfrakcji – przewaga mikroskopu elektronowego wynika z tego, że ich długość fali $\lambda = \frac{h}{m v}$ jest tysiące razy mniejsza niż dla światła.'
      - text: 'Elektrony poruszają się szybciej od prędkości światła w próżni.'
        feedback: 'Żadna cząstka o niezerowej masie nie może poruszać się szybciej od światła $c$.'
      - text: 'W mikroskopie elektronowym używa się zwykłych szklanych soczewek o większym powiększeniu.'
        feedback: 'Wiązkę elektronów skupia się za pomocą pól magnetycznych i elektrycznych, a kluczowa przewaga rozdzielczości wynika z krótkiej długości fali de Broglie''a.'
    explanation: 'Rozdzielczość mikroskopu jest ograniczona przez dyfrakcję rzędu długości używanej fali; szybkie elektrony mają długość fali de Broglie''a znacznie krótszą od fali światła widzialnego.'
```

## Podsumowanie

- **Zjawisko fotoelektryczne zewnętrzne** obaliło czysto falowy obraz światła: elektrony opuszczają metal tylko wtedy, gdy częstotliwość światła przekracza **częstotliwość graniczną $f_0$**, niezależnie od jasności wiązki.
- Światło wymienia energię z materią porcjami zwanymi **fotonami**, których energia zależy wyłącznie od częstotliwości: $E = h \cdot f = \frac{h \cdot c}{\lambda}$ (gdzie $h \approx 6{,}63 \cdot 10^{-34}\text{ J}\cdot\text{s}$), a do obliczeń wygodnie używać elektronowoltów ($1\text{ eV} = 1{,}6 \cdot 10^{-19}\text{ J}$).
- **Równanie Einsteina** $h \cdot f = W + E_{k\max}$ wyraża zasadę zachowania energii w zderzeniu jednego fotonu z jednym elektronem: część energii pokrywa **pracę wyjścia $W$**, a reszta staje się energią kinetyczną elektronu.
- Zwiększenie natężenia światła (przy $f > f_0$) zwiększa **liczbę** wybijanych elektronów na sekundę, ale nie zmienia ich maksymalnej energii kinetycznej.
- Zarówno promieniowanie, jak i materia (fale de Broglie'a, $\lambda = \frac{h}{m v}$) wykazują **dualizm korpuskularno-falowy**, który znajduje zastosowanie w fotokomórkach, panelach fotowoltaicznych i mikroskopach elektronowych.
