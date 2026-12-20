---
title: 'Prawo powszechnego ciążenia, pole grawitacyjne i nieważkość'
requirements: ["IV.1", "IV.2", "IV.8"]
minutes: 45
status: recenzja
goals:
  - zastosujesz prawo powszechnego ciążenia do obliczania siły oddziaływania między masami kulistymi i wskażesz pary sił akcji i reakcji,
  - zdefiniujesz natężenie pola grawitacyjnego i wyprowadzisz zależność przyspieszenia grawitacyjnego od masy, promienia, średniej gęstości planety oraz wysokości nad jej powierzchnią,
  - wyznaczysz położenie punktu równowagi sił grawitacyjnych między dwoma ciałami niebieskimi bez błędów algebraicznych,
  - wyjaśnisz fizyczną przyczynę przeciążenia, niedociążenia i nieważkości w windzie, samolocie oraz na pokładzie Międzynarodowej Stacji Kosmicznej.
keywords: [prawo powszechnego ciążenia, stała grawitacji, pole grawitacyjne, natężenie pola grawitacyjnego, przyspieszenie grawitacyjne, gęstość planety, przeciążenie, niedociążenie, nieważkość, ISS]
---

## Jabłko, Księżyc i tajemnica unoszących się astronautów

Kiedy oglądasz transmisję z Międzynarodowej Stacji Kosmicznej (ISS), widzisz ludzi i krople wody swobodnie unoszące się w powietrzu. W potocznych rozmowach często pada wtedy zdanie: „na orbicie nie ma grawitacji”. Przekonanie o braku grawitacji na orbicie jest jednym z najbardziej mylących mitów w całej fizyce! Na wysokości $400\ \text{km}$, po której krąży stacja ISS, ziemskie przyciąganie grawitacyjne wciąż wynosi prawie **$89\%$** przyciągania odczuwanego na podłodze w klasie.

Skoro grawitacja na orbicie działa niemal z pełną mocą, to dlaczego astronauci w ogóle nie naciskają na podłogę stacji? I co łączy spadanie jabłka z gałęzi, ruch Księżyca wokół Ziemi oraz wskazanie wagi łazienkowej w przyspieszającej windzie?

W tej lekcji połączysz prawo powszechnego ciążenia Newtona z opisem pola grawitacyjnego, nauczysz się przeliczać przyspieszenie grawitacyjne na dowolnej wysokości i na innych planetach, a na koniec rozbroisz ostatecznie mit o „braku grawitacji w kosmosie”.

```recap
title: Zanim zaczniesz – przypomnij sobie podstawy grawitacji, nieważkości i dynamiki
prompt: Otwórz wybraną kartę, jeśli chcesz szybko odświeżyć wcześniejsze pojęcia przed przejściem do wyprowadzeń i obliczeń rozszerzonych.
tabs:
  - label: Prawo powszechnego ciążenia – podstawy
    text: 'Każde dwa ciała o masach $M$ i $m$ przyciągają się wzajemnie siłą wprost proporcjonalną do iloczynu ich mas i odwrotnie proporcjonalną do kwadratu odległości między ich środkami.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/prawo-powszechnego-ciazenia
    linkLabel: Otwórz lekcję o prawie powszechnego ciążenia
  - label: Przeciążenie, niedociążenie i nieważkość
    text: 'Waga sprężynowa lub łazienkowa nie mierzy bezpośrednio siły grawitacji, lecz siłę nacisku ciała na szalkę (równą co do wartości sile reakcji podłoża $N$). Gdy $N = 0$, ciało znajduje się w stanie nieważkości.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/przeciazenie-niedociazenie-i-niewazkosc
    linkLabel: Otwórz lekcję o nieważkości i przeciążeniu
  - label: Układy nieinercjalne i siła bezwładności
    text: 'W układzie odniesienia poruszającym się z przyspieszeniem $\vec{a}$ na ciało o masie $m$ wprowadzamy siłę bezwładności $\vec{F}_{\text{b}} = -m\vec{a}$, skierowaną przeciwnie do przyspieszenia układu.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/uklady-inercjalne-nieinercjalne-i-sila-bezwladnosci
    linkLabel: Otwórz lekcję o układach nieinercjalnych
  - label: III zasada dynamiki Newtona
    text: 'Siły wzajemnego oddziaływania dwóch ciał mają zawsze jednakowe wartości, ten sam kierunek i przeciwne zwroty, a działają na dwa różne ciała – nigdy się więc wzajemnie nie równoważą.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/zasady-dynamiki-tarcie-i-uklady-cial
    linkLabel: Otwórz lekcję o zasadach dynamiki Newtona
```

## Prawo powszechnego ciążenia Newtona

Przez stulecia sądzono, że na Ziemi obowiązują inne prawa ruchu niż na niebie. Izaak Newton zburzył ten podział jedną genialną ideą: **ta sama siła**, która przyciąga spadający kamień do ziemi, utrzymuje Księżyc na orbicie wokół Ziemi i planety na orbitach wokół Słońca. Co więcej, oddziaływanie grawitacyjne jest **powszechne** – przyciągają się nie tylko planety i gwiazdy, lecz także dwa ołówki leżące na biurku.

Dlaczego więc dwa ołówki na biurku nie zsuwają się ku sobie? Ponieważ oddziaływanie grawitacyjne jest skrajnie słabe w skali codziennych mas. Dopiero gdy przynajmniej jedno z ciał ma masę rzędu $10^{22}$–$10^{30}\ \text{kg}$ (jak księżyc, planeta lub gwiazda), siła grawitacji staje się ogromna.

```callout
kind: definicja
title: Prawo powszechnego ciążenia Newtona
text: |
  Dwa punkty materialne (albo dwie nieprzenikające się jednorodne kule lub ciała o sferycznie symetrycznym rozkładzie masy, dla których $r \ge R_1 + R_2$) o masach $M$ i $m$, których środki znajdują się w odległości $r$, przyciągają się wzajemnie wzdłuż prostej łączącej ich środki siłą o wartości:

  $$
  F_{\text{g}} = G \frac{M m}{r^2}
  $$

  gdzie **$G$** jest uniwersalną **stałą grawitacji**, niezależną od ośrodka, temperatury ani składu chemicznego ciał:

  $$
  G \approx 6{,}67 \cdot 10^{-11}\ \frac{\text{N}\cdot\text{m}^2}{\text{kg}^2} = 6{,}67 \cdot 10^{-11}\ \frac{\text{m}^3}{\text{kg}\cdot\text{s}^2}
  $$
```

Zwróć uwagę na trzy kluczowe cechy prawa powszechnego ciążenia, w których kryje się najwięcej pułapek maturalnych:

1. **Siła centralna i zawsze przyciągająca:** wektor siły $\vec{F}_{\text{g}}$ działa dokładnie wzdłuż prostej łączącej środki obu ciał i jest skierowany ku drugiemu ciału. Grawitacja nie odpycha (masa grawitacyjna jest zawsze dodatnia).
2. **Para akcji i reakcji z III zasady Newtona:** Ziemia przyciąga jabłko o masie $0{,}2\ \text{kg}$ siłą ok. $2\ \text{N}$, a jabłko przyciąga Ziemię **dokładnie taką samą siłą $2\ \text{N}$**! Podobnie Księżyc przyciąga Ziemię siłą o takiej samej wartości, z jaką Ziemia przyciąga Księżyc. Różne są wyłącznie ich przyspieszenia ($a = \frac{F_{\text{g}}}{m}$), bo masa Ziemi jest wielokrotnie większa.
3. **Odległość $r$ mierzymy między środkami kul, a nie między ich powierzchniami!** Dla obiektu znajdującego się na wysokości $h$ nad powierzchnią planety o promieniu $R$ odległość od środka planety wynosi zawsze $r = R + h$. Model ten opiera się na założeniu sferycznej symetrii rozkładu gęstości planety (na zewnątrz taka kula przyciąga dokładnie tak, jakby całą jej masę skupiono w jej geometrycznym środku).

## Pole grawitacyjne, natężenie pola i przyspieszenie grawitacyjne

W jaki sposób Słońce „wie”, że w odległości $150\ \text{mln km}$ znajduje się Ziemia, skoro między nimi panuje niemal całkowita próżnia? Fizyka wyjaśnia oddziaływanie na odległość za pomocą pojęcia **pola grawitacyjnego**. Każde ciało obdarzone masą $M$ (źródło pola) wytwarza wokół siebie w całej przestrzeni pole grawitacyjne, a każde inne ciało o masie próbnej $m$ umieszczone w tym polu doznaje działania siły $\vec{F}_{\text{g}}$.

Aby opisać, jak silne jest pole w danym punkcie przestrzeni niezależnie od masy badanego ciała, dzielimy wektor siły grawitacji $\vec{F}_{\text{g}}$ przez małą masę próbną $m$ (na tyle małą, by nie zaburzała źródła pola). Iloraz siły grawitacji i masy próbnej definiuje wektor **natężenia pola grawitacyjnego** $\vec{\gamma}$ (czyt. „gamma”).

```callout
kind: definicja
title: Natężenie pola grawitacyjnego i przyspieszenie grawitacyjne
text: |
  **Natężenie pola grawitacyjnego $\vec{\gamma}$** w danym punkcie przestrzeni to stosunek wektora siły grawitacji $\vec{F}_{\text{g}}$ działającej na małą masę próbną $m$ umieszczoną w tym punkcie do wartości tej masy:

  $$
  \vec{\gamma} = \frac{\vec{F}_{\text{g}}}{m} \qquad \left[\frac{\text{N}}{\text{kg}} = \frac{\text{m}}{\text{s}^2}\right]
  $$

  Dla pola centralnego wytwarzanego przez kulistą planetę (lub punkt materialny) o masie $M$ w odległości $r \ge R$ od jej środka wektor $\vec{\gamma}$ jest skierowany ku środkowi planety, a jego wartość wynosi:

  $$
  \gamma = \frac{G M}{r^2}
  $$

  Jeśli na ciało o masie $m$ działa wyłącznie siła grawitacji (spadek swobodny w próżni), z II zasady dynamiki otrzymujemy $m \vec{a} = \vec{F}_{\text{g}} = m \vec{\gamma}$, więc $\vec{a} = \vec{\gamma}$. Dlatego natężenie pola grawitacyjnego jest liczbowo i wektorowo równe **przyspieszeniu grawitacyjnemu** $\vec{g}$:

  $$
  g(r) = \frac{G M}{r^2}
  $$
```

Na samej powierzchni kulistej planety o promieniu $R$ (dla $r = R$, przy pominięciu spłaszczenia planety oraz niewielkiego wpływu jej ruchu obrotowego) wartość przyspieszenia grawitacyjnego wynosi:

$$
g_0 = \frac{G M}{R^2}
$$

Zależność $g_0 = \frac{G M}{R^2}$ wyjaśnia dwa fundamentalne fakty fizyczne:
- **Wszystkie ciała spadają w próżni z jednakowym przyspieszeniem** – masa spadającego ciała $m$ uprościła się w równaniu ruchu, ponieważ masa grawitacyjna (określająca siłę przyciągania) i masa bezwładna (określająca bezwładność ciała) są sobie równe.
- **Z iloczynu $g_0 R^2 = G M$** możemy wyznaczyć masę planety (a nawet „zważyć Ziemię”) bez umieszczania jej na żadnej wadze, albo zastąpić w zadaniach iloczyn $G M$ wygodnym wyrażeniem $g_0 R^2$!

### Jak przyspieszenie grawitacyjne zmienia się z wysokością i gęstością planety?

Gdy wznosimy się na wysokość $h$ nad powierzchnią planety o promieniu $R$, odległość od środka planety rośnie z $R$ do $r = R + h$. Dzieląc stronami $g(h) = \frac{G M}{(R + h)^2}$ przez $g_0 = \frac{G M}{R^2}$, skracamy stałą $G$ i masę planety $M$:

$$
\frac{g(h)}{g_0} = \frac{R^2}{(R + h)^2} \implies g(h) = g_0 \left(\frac{R}{R + h}\right)^2
$$

Wzór $g(h) = g_0 \left(\frac{R}{R + h}\right)^2$ jest na maturze niezwykle praktyczny: aby obliczyć wartość przyspieszenia grawitacyjnego na wysokości $h$, w ogóle nie trzeba znać ani stałej $G$, ani masy planety $M$ – wystarczą $g_0$, promień $R$ i wysokość $h$.

Często porównujemy też dwie sferycznie symetryczne planety o różnych promieniach $R$ i różnych średnich gęstościach $\rho$. Jak połączyć $g_0$ ze średnią gęstością? Kulista planeta o promieniu $R$ ma objętość $V = \frac{4}{3}\pi R^3$, więc przy średniej gęstości $\rho = \frac{M}{V}$ jej masa całkowita wynosi $M = \rho V = \frac{4}{3}\pi \rho R^3$. Podstawiając iloczyn $\frac{4}{3}\pi \rho R^3$ w miejsce $M$ do wzoru $g_0 = \frac{G M}{R^2}$, skracamy $R^2$ i otrzymujemy:

$$
g_0 = \frac{G \cdot \frac{4}{3}\pi \rho R^3}{R^2} = \frac{4}{3}\pi G \rho R
$$

```callout
kind: zapamietaj
title: Trzy postacie wzoru na przyspieszenie grawitacyjne
text: |
  1. **Z masy i odległości od środka:** $g(r) = \frac{G M}{r^2}$ (na powierzchni $g_0 = \frac{G M}{R^2}$).
  2. **Na wysokości $h$ nad powierzchnią:** $g(h) = g_0 \left(\frac{R}{R + h}\right)^2$ – rośnie odległość od środka, więc $g(h)$ maleje z kwadratem czynnika $\frac{R+h}{R}$.
  3. **Ze średniej gęstości $\rho$ i promienia $R$:** $g_0 = \frac{4}{3}\pi G \rho R$ – dla planet o **takiej samej gęstości** przyspieszenie przy powierzchni rośnie wprost proporcjonalnie do promienia $R$ (a nie maleje jak $\frac{1}{R^2}$!).
```

```recap
title: Potęgi, notacja naukowa i objętość kuli
prompt: Rozwiń odpowiednią kartę przed rozwiązaniem przykładów z masami planet i dużymi wykładnikami potęg dziesięciu.
tabs:
  - label: Potęgi i notacja wykładnicza
    text: 'Podczas mnożenia potęg o tej samej podstawie wykładniki dodajemy ($10^a \cdot 10^b = 10^{a+b}$), podczas dzielenia odejmujemy ($\frac{10^a}{10^b} = 10^{a-b}$), a przy podnoszeniu potęgi do potęgi mnożymy ($(10^a)^b = 10^{ab}$).'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: Otwórz lekcję o potęgach i pierwiastkach
  - label: Objętość kuli
    text: 'Objętość kuli o promieniu $R$ wynosi $V = \frac{4}{3}\pi R^3$. Dwukrotne zwiększenie promienia powoduje $2^3 = 8$-krotny wzrost objętości (i masy przy stałej gęstości).'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/walec-stozek-i-kula
    linkLabel: Otwórz lekcję o kuli i bryłach obrotowych
  - label: Jednostki SI i przedrostki
    text: 'Zanim podstawisz dane do wzoru ze stałą $G$ (wyrażoną w $\text{N}\cdot\text{m}^2/\text{kg}^2$), zamień kilometry na metry ($1\ \text{km} = 10^3\ \text{m}$) i tony na kilogramy ($1\ \text{t} = 10^3\ \text{kg}$).'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: Otwórz lekcję o jednostkach SI i szacowaniu
```

Przetestujmy te wzory w pierwszym przykładzie rachunkowym – sprawdzimy przyspieszenie grawitacyjne na Marsie oraz na orbicie stacji kosmicznej ISS.

```derivation
prediction:
  question: 'Na wysokości jednego promienia planety nad powierzchnią jaką część przyspieszenia powierzchniowego zmierzysz?'
  choices:
    - label: 'Połowę'
      correct: false
      feedback: 'Odległość od środka rzeczywiście się podwoiła. Zobacz, do której potęgi jest podniesiona w mianowniku $GM/r^2$.'
    - label: 'Jedną czwartą'
      correct: true
      feedback: 'Od środka dzieli cię $R+h=2R$. Dzieląc wzory na przyspieszenia, skracasz $GM$ i zostaje $(R/(R+h))^2$.'
title: 'Przykład 1 – przyspieszenie grawitacyjne na Marsie oraz na wysokości stacji ISS'
intro: 'Masa Marsa wynosi $M_{\text{M}} = 6{,}42 \cdot 10^{23}\ \text{kg}$, a jego średni promień $R_{\text{M}} = 3{,}39 \cdot 10^6\ \text{m}$. Promień Ziemi wynosi $R_{\text{Z}} = 6370\ \text{km}$, a przyspieszenie grawitacyjne na powierzchni Ziemi $g_0 = 9{,}81\ \text{m/s}^2$. Przyjmujemy sferycznie symetryczny model planet oraz stałą $G = 6{,}67 \cdot 10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2$. Oblicz: a) przyspieszenie grawitacyjne $g_{\text{M}}$ na powierzchni Marsa, b) przyspieszenie grawitacyjne $g(h)$ na wysokości orbity Międzynarodowej Stacji Kosmicznej $h = 400\ \text{km}$ nad powierzchnią Ziemi oraz jego udział procentowy względem $g_0$.'
idea: 'Dla Marsa używamy wzoru podstawowego $g_{\text{M}} = \frac{G M_{\text{M}}}{R_{\text{M}}^2}$ z pełną kontrolą jednostek SI. Dla stacji ISS nie musimy znać masy Ziemi – wygodniej zastosować stosunek promieni $g(h) = g_0 \left(\frac{R_{\text{Z}}}{R_{\text{Z}} + h}\right)^2$, gdzie kilometry w liczniku i mianowniku skracają się od razu.'
parts:
  - label: 'a) Przyspieszenie grawitacyjne na powierzchni Marsa'
    task: 'g_{\text{M}} = \,?'
    steps:
      - text: 'Zapisujemy wzór na przyspieszenie grawitacyjne na powierzchni planety o masie $M_{\text{M}}$ i promieniu $R_{\text{M}}$:'
        eq: 'g_{\text{M}} = \frac{G M_{\text{M}}}{R_{\text{M}}^2}'
        op: 'Kontrolujemy jednostkę wyniku w układzie SI (pamiętając, że $1\ \text{N} = 1\ \text{kg}\cdot\text{m/s}^2$)'
        why: 'Weryfikacja jednostek przed podstawieniem liczb chroni przed pomyłką w potędze promienia.'
      - eq: '\begin{gathered} [g_{\text{M}}] = \frac{\text{N}\cdot\text{m}^2}{\text{kg}^2} \cdot \frac{\text{kg}}{\text{m}^2} \\ = \frac{\text{N}}{\text{kg}} = \frac{\text{kg}\cdot\text{m/s}^2}{\text{kg}} = \text{m/s}^2 \end{gathered}'
        op: 'Podstawiamy dane liczbowe w jednostkach SI i rozdzielamy części dziesiętne od potęg dziesięciu'
        why: 'Oddzielne zsumowanie wykładników potęg $10$ zmniejsza ryzyko pomyłki w rzędzie wielkości.'
      - eq: '\begin{gathered} g_{\text{M}} = \frac{6{,}67 \cdot 10^{-11} \cdot 6{,}42 \cdot 10^{23}}{(3{,}39 \cdot 10^6)^2}\ \text{m/s}^2 \\ = \frac{42{,}821 \cdot 10^{12}}{11{,}492 \cdot 10^{12}}\ \text{m/s}^2 \end{gathered}'
        op: 'Skracamy $10^{12}$ w liczniku i mianowniku oraz dzielimy $42{,}821 : 11{,}492$'
        why: 'Czynnik $10^{12-12} = 10^0 = 1$ upraszcza się całkowicie, a w wyniku pośrednim zachowujemy jedną dodatkową cyfrę znaczącą.'
      - eq: 'g_{\text{M}} \approx 3{,}726\ \text{m/s}^2'
        op: 'Zaokrąglamy wynik końcowy do trzech cyfr znaczących'
        why: 'Wszystkie dane wejściowe ($G$, $M_{\text{M}}$, $R_{\text{M}}$) podano z trzema cyframi znaczącymi, więc z taką samą dokładnością zapisujemy odpowiedź.'
    final: 'g_{\text{M}} \approx 3{,}73\ \text{m/s}^2'
  - label: 'b) Przyspieszenie grawitacyjne na orbicie stacji ISS'
    task: 'g(h) = \,?,\qquad \frac{g(h)}{g_0} \cdot 100\% = \,?'
    steps:
      - text: 'Stosujemy zależność przyspieszenia grawitacyjnego od wysokości $h$ nad powierzchnią Ziemi:'
        eq: 'g(h) = g_0 \left(\frac{R_{\text{Z}}}{R_{\text{Z}} + h}\right)^2'
        op: 'Podstawiamy $R_{\text{Z}} = 6370\ \text{km}$ oraz $h = 400\ \text{km}$ (jednostki długości w ułamku skracają się)'
        why: 'Odległość stacji od środka Ziemi wynosi $R_{\text{Z}} + h = 6770\ \text{km}$ – nigdy nie wolno dzielić przez samo $h$!'
      - eq: '\begin{gathered} \frac{g(h)}{g_0} = \left(\frac{6370\ \text{km}}{6370\ \text{km} + 400\ \text{km}}\right)^2 \\ = \left(\frac{6370}{6770}\right)^2 \approx (0{,}9409)^2 \approx 0{,}8853 \end{gathered}'
        op: 'Mnożymy uzyskany bezwymiarowy współczynnik przez $g_0 = 9{,}81\ \text{m/s}^2$ oraz przeliczamy ułamek na procenty'
        why: 'Pomnożenie stosunku $\frac{g(h)}{g_0} \approx 0{,}8853$ przez $100\%$ pokazuje bezpośrednio, jaka część przyciągania powierzchniowego działa na orbicie.'
      - eq: '\begin{gathered} g(h) \approx 9{,}81\ \text{m/s}^2 \cdot 0{,}8853 \approx 8{,}685\ \text{m/s}^2 \\ \frac{g(h)}{g_0} \cdot 100\% \approx 88{,}53\% \end{gathered}'
        op: 'Zaokrąglamy wyniki końcowe do trzech cyfr znaczących'
        why: 'Dane $g_0$ oraz $R_{\text{Z}}$ są znane z dokładnością do trzech cyfr znaczących.'
    final: '\begin{gathered} g(h) \approx 8{,}69\ \text{m/s}^2 \\ \text{(ok. } 88{,}5\% \text{ wartości na Ziemi)} \end{gathered}'
result: 'Na Marsie ciężar każdego obiektu stanowi około $38\%$ ciężaru ziemskiego ($3{,}73 / 9{,}81 \approx 0{,}38$). Z kolei na pokładzie stacji ISS przyspieszenie grawitacyjne jest niemal tak duże jak na powierzchni Ziemi ($8{,}69\ \text{m/s}^2$, czyli prawie $89\%$ wartości $g_0$) – właśnie siła grawitacji Ziemi utrzymuje stację na orbicie okołoziemskiej!'
```

## Punkt równowagi pól grawitacyjnych i zasada superpozycji

Co się dzieje, gdy na ciało o masie $m$ działają jednocześnie dwa (lub więcej) ciała niebieskie – na przykład Ziemia i Księżyc na lecący między nimi statek kosmiczny? W mechanice obowiązuje **zasada superpozycji pól grawitacyjnych**: wypadkowa siła grawitacji (oraz wypadkowe natężenie pola $\vec{\gamma}_{\text{wyp}}$) jest po prostu **sumą wektorową** sił (lub natężeń) pochodzących od każdego źródła osobno:

$$
\vec{F}_{\text{wyp}} = \vec{F}_1 + \vec{F}_2, \qquad \vec{\gamma}_{\text{wyp}} = \vec{\gamma}_1 + \vec{\gamma}_2
$$

Na odcinku łączącym środki Ziemi i Księżyca oba wektory natężenia pola są skierowane dokładnie w **przeciwne strony**: Ziemia ciągnie statek ku sobie, a Księżyc w stronę przeciwną. Musi więc istnieć dokładnie jeden punkt między nimi, w którym wartości obu sił (i natężeń pól) są równe – wtedy siła wypadkowa wynosi zero!

Zanim wyznaczymy ten punkt, spójrz na sprytny skrót algebraiczny, który oszczędza mnóstwo czasu i błędów rachunkowych w równaniach z kwadratami w mianowniku.

```recap
title: Pierwiastkowanie równań z wielkościami dodatnimi i siła dośrodkowa na łuku
prompt: Otwórz wybraną kartę, jeśli chcesz przypomnieć sobie rozwiązywanie równań wymiernych bez rozwijania kwadratów albo dynamikę ruchu po pionowym okręgu.
tabs:
  - label: Równania wymierne i pierwiastkowanie dodatnich stron
    text: 'Gdy obie strony równania są dodatnie (np. $\frac{81}{x^2} = \frac{1}{(d - x)^2}$ dla $0 < x < d$), zamiast rozwijać $(d - x)^2$ i liczyć deltę, wystarczy spierwiastkować obie strony naraz: $\frac{9}{x} = \frac{1}{d - x}$!'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Otwórz lekcję o równaniach wymiernych
  - label: Ruch po okręgu i siła dośrodkowa
    text: 'Gdy ciało porusza się po łuku okręgu o promieniu $R$ z chwilową prędkością $v$, wypadkowa sił działających wzdłuż promienia ku środkowi łuku musi wynosić $F_{\text{d}} = \frac{m v^2}{R}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/ruch-po-okregu-jednostajny-i-niejednostajny
    linkLabel: Otwórz lekcję o ruchu po okręgu i sile dośrodkowej
```

```derivation
title: 'Przykład 2 – punkt równowagi sił grawitacyjnych między Ziemią a Księżycem'
intro: 'Odległość między środkami Ziemi i Księżyca wynosi $d = 3{,}84 \cdot 10^5\ \text{km}$. Przyjmujemy przybliżony stosunek mas $M_{\text{Z}} = 81\,M_{\text{K}}$ oraz model kulistych, nieruchomych w danej chwili źródeł pola (zaniedbujemy wpływ Słońca i ruchu obiegowego). Wyznacz odległość $x$ od środka Ziemi punktu leżącego na prostej łączącej oba środki, w którym wypadkowa siła grawitacji działająca na statek kosmiczny o masie $m$ jest równa zeru.'
task: '\begin{gathered} d = 3{,}84 \cdot 10^5\ \text{km},\quad M_{\text{Z}} = 81\,M_{\text{K}}, \\ \vec{F}_{\text{Z}} + \vec{F}_{\text{K}} = \vec{0},\quad x = \,? \end{gathered}'
idea: 'Szukany punkt musi leżeć między Ziemią a Księżycem ($0 < x < d$), ponieważ tylko na tym odcinku siły przyciągania od obu ciał mają przeciwne zwroty. Porównujemy wartości sił $F_{\text{Z}} = F_{\text{K}}$, skracamy $G$, $m$ oraz $M_{\text{K}}$, a następnie pierwiastkujemy obie dodatnie strony bez rozwijania kwadratu różnicy.'
steps:
  - text: 'W punkcie odległym o $x$ od środka Ziemi odległość od środka Księżyca wynosi $d - x$. Z warunku równowagi przeciwnie skierowanych sił $F_{\text{Z}} = F_{\text{K}}$ zapisujemy:'
    eq: 'G \frac{M_{\text{Z}} m}{x^2} = G \frac{M_{\text{K}} m}{(d - x)^2}'
    op: 'Dzielimy obie strony przez niezerowy iloczyn $G m$ i podstawiamy $M_{\text{Z}} = 81\,M_{\text{K}}$'
    why: 'Położenie punktu równowagi nie zależy od masy statku $m$ ani od wartości stałej $G$.'
  - eq: '\frac{81\,M_{\text{K}}}{x^2} = \frac{M_{\text{K}}}{(d - x)^2}'
    op: 'Dzielimy obie strony przez $M_{\text{K}} > 0$'
    why: 'Otrzymujemy równanie zawierające wyłącznie bezwymiarowy stosunek mas i szukane odległości.'
  - eq: '\frac{81}{x^2} = \frac{1}{(d - x)^2}'
    op: 'Ponieważ szukany punkt leży między środkami obu ciał ($x > 0$ i $d - x > 0$), wyciągamy pierwiastek kwadratowy z obu stron'
    why: 'Dla wielkości ściśle dodatnich $\sqrt{u^2} = u$. Unikamy w ten sposób równania kwadratowego (którego drugi pierwiastek leżałby za Księżycem, gdzie siły mają zgodne zwroty i nigdy się nie znoszą!).'
  - eq: '\frac{9}{x} = \frac{1}{d - x}'
    op: 'Mnożymy równanie na krzyż (przez dodatni iloczyn $x(d - x)$)'
    why: 'Pozbywamy się ułamków i przechodzimy do prostego równania liniowego.'
  - eq: '9(d - x) = x \implies 9 d - 9 x = x'
    op: 'Dodajemy $9 x$ do obu stron i dzielimy przez $10$'
    why: 'Wyznaczamy $x$ jako ułamek całkowitej odległości $d$ – jednostka wyniku ($[x] = [d] = \text{km}$) zgadza się automatycznie.'
  - eq: '10 x = 9 d \implies x = \frac{9}{10}\,d = 0{,}9\,d'
    op: 'Podstawiamy $d = 3{,}84 \cdot 10^5\ \text{km}$ oraz obliczamy również odległość od środka Księżyca $d - x$'
    why: 'Punkt leży $9$ razy bliżej znacznie lżejszego Księżyca niż Ziemi – dokładnie w stosunku pierwiastka ze stosunku mas ($\sqrt{81} = 9$).'
  - eq: '\begin{gathered} x = 0{,}9 \cdot 3{,}84 \cdot 10^5\ \text{km} = 3{,}456 \cdot 10^5\ \text{km} \\ d - x = 0{,}1 \cdot 3{,}84 \cdot 10^5\ \text{km} = 3{,}84 \cdot 10^4\ \text{km} \end{gathered}'
    op: 'Zaokrąglamy odległość $x$ do trzech cyfr znaczących'
    why: 'Odległość $d$ podano z trzema cyframi znaczącymi, więc wynik końcowy wyrażamy z taką samą dokładnością.'
final: '\begin{gathered} x \approx 3{,}46 \cdot 10^5\ \text{km} \\ (\text{czyli } 3{,}84 \cdot 10^4\ \text{km od środka Księżyca}) \end{gathered}'
result: 'Punkt równowagi sił przyciągania Ziemi i Księżyca leży aż w $90\%$ drogi od środka Ziemi do środka Księżyca! Dlatego podczas misji Apollo statek kosmiczny hamował pod wpływem przyciągania Ziemi niemal przez całą podróż, a dopiero w odległości ok. $38\,400\ \text{km}$ od środka Księżyca przyciąganie Srebrnego Globu zaczynało przeważać nad ziemskim.'
```

## Przeciążenie, niedociążenie i nieważkość

Teraz wracamy do pytania z początku lekcji: dlaczego na pokładzie stacji ISS astronauci unoszą się swobodnie, mimo że grawitacja wynosi tam aż $8{,}69\ \text{m/s}^2$?

Kluczem jest rozróżnienie dwóch sił działających na ciało stojące na wadze lub siedzące w fotelu:
- **siły grawitacji (ciężkości)** $\vec{F}_{\text{g}} = m\vec{g}$, którą Ziemia przyciąga każdą komórkę ciała z osobna (i której bezpośrednio nie czujemy w receptorach nacisku skóry ani mięśni!),
- **siły reakcji podłoża** $\vec{N}$ (równej co do wartości sile nacisku ciała na podłoże lub wagę), która ściska stopy, kręgosłup i sprężynę wagi – **właśnie wartość siły reakcji $\vec{N}$ (oraz równej jej co do wartości siły nacisku) odczuwamy jako swój ciężar pozorny**.

Prześledź tę różnicę w interaktywnej scenie z wagą łazienkową w kabinie windy. Zwróć uwagę na długość szarej strzałki ciężaru i różowej strzałki reakcji wagi w każdej fazie ruchu!

```scene
experiment: 'Wyłącz swobodny spadek i ustaw przyspieszenie na zero. Porównaj wskazania wagi, gdy winda stoi i gdy jedzie w górę. Teraz ustaw przyspieszenie +2 m/s². Co zmienia wskazanie wagi?'
model: fizyka/prawa-keplera-orbita
title: 'Waga w windzie: ciężar stały, nacisk się zmienia'
caption: 'Osoba ma masę 60 kg. Szara strzałka to siła ciężkości (zawsze taka sama), różowa – siła, z jaką waga podpiera stopy; to ją pokazuje wyświetlacz. Długości strzałek są proporcjonalne do wartości sił. Kreski przy szybie znaczą piętra co 3 m.'
height: 460
markers: false
params: { tryb: winda, m: 60 }
controls:
  - { id: a, label: 'Przyspieszenie windy (plus – w górę)', type: slider, min: -8, max: 6, step: 1, value: 0, unit: 'm/s²' }
  - id: v0
    label: Winda na początku
    type: choice
    value: 0
    options: [{ value: 0, label: stoi }, { value: 3, label: jedzie w górę }, { value: -3, label: jedzie w dół }]
  - { id: spadek, label: Swobodny spadek kabiny, type: toggle, value: false }
steps:
  - title: Winda stoi
    text: 'Dwie siły się równoważą: ciężar $F_g = 60 \cdot 9{,}81 = 588{,}6\ \text{N}$ w dół i nacisk wagi $F_N$ w górę – też $588{,}6\ \text{N}$. Waga pokazuje 60 kg.'
    state: { a: 0, v0: 0, spadek: false }
  - title: Rusza w górę – przeciążenie
    text: 'Przyspieszenie $2\ \text{m/s}^2$ w górę. Żeby rozpędzić ciało w górę, waga musi pchać **mocniej**, niż ciągnie grawitacja: $F_N = 60 \cdot (9{,}81 + 2) = 708{,}6\ \text{N}$. Wyświetlacz pokazuje 72,2 kg, choć ciężar (szara strzałka) się nie zmienił.'
    focus: sila-nacisku
    state: { a: 2, v0: 0, spadek: false }
  - title: Jedzie w górę ze stałą prędkością
    text: 'Winda mija piętra, ale $a = 0$. Siły znów się równoważą i waga wraca do 60 kg. Sam ruch niczego nie zmienia – liczy się przyspieszenie.'
    state: { a: 0, v0: 3, spadek: false }
  - title: Hamuje przed górnym piętrem – niedociążenie
    text: 'Winda wciąż jedzie w górę, ale zwalnia: przyspieszenie celuje **w dół** ($2\ \text{m/s}^2$). Waga podpiera słabiej: $F_N = 60 \cdot (9{,}81 - 2) = 468{,}6\ \text{N}$, czyli 47,8 kg.'
    state: { a: -2, v0: 3, spadek: false }
  - title: Jedzie w dół i hamuje – znów przeciążenie
    text: 'Podchwytliwe: ruch w dół, ale hamowanie, więc przyspieszenie celuje w górę. Liczby są takie same jak przy ruszaniu w górę: $708{,}6\ \text{N}$ i 72,2 kg. O wskazaniu wagi decyduje **zwrot przyspieszenia**, nie zwrot ruchu.'
    state: { a: 2, v0: -3, spadek: false }
  - title: Swobodny spadek – nieważkość
    text: 'Kabina spada z $a = g$. Osoba i waga spadają w tym samym tempie, więc waga niczego nie podpiera: $F_N = 60 \cdot (9{,}81 - 9{,}81) = 0$. Szara strzałka ciężaru jest tak samo długa jak na początku – grawitacja nie zniknęła. Tak samo, tylko bez przerwy, spada stacja ISS razem z załogą.'
    state: { a: 0, v0: 0, spadek: true }
  - title: Twoja kolej
    text: 'Znajdź suwakiem przyspieszenie, przy którym waga pokaże mniej więcej połowę zwykłego wskazania. W którą stronę musi być zwrócone i ile mniej więcej wynosi?'
    state: { a: 0, v0: 0, spadek: false }
parts:
  - id: kabina
    name: Kabina windy
    text: 'Jej przyspieszenie (nie prędkość) decyduje o tym, co pokaże waga.'
  - id: osoba
    name: Osoba
    text: 'Masa 60 kg. Odczuwa nie grawitację, lecz to, jak mocno podpiera ją podłoże.'
  - id: waga
    name: Waga łazienkowa
    text: 'Mierzy siłę nacisku $F_N$ i przelicza ją na kilogramy, dzieląc przez $9{,}81\ \text{m/s}^2$.'
  - id: sila-ciezkosci
    name: Siła ciężkości
    text: '$F_g = m \cdot g$ – taka sama w każdej fazie jazdy, także w swobodnym spadku.'
  - id: sila-nacisku
    name: Siła nacisku (reakcji wagi)
    text: '$F_N = m(g + a)$ dla przyspieszenia w górę, $F_N = m(g - a)$ dla przyspieszenia w dół. To „ciężar pozorny”.'
  - id: przyspieszenie
    name: Przyspieszenie windy
    text: 'W górę – przeciążenie, w dół – niedociążenie, równe $g$ w dół – nieważkość.'
```

**Sprawdź na modelu.** Porównaj jazdę w górę i w dół z tym samym przyspieszeniem. Która wielkość decyduje o odczycie wagi? Sprawdź też swobodny spadek.

Zapiszmy teraz dokładnie wszystkie trzy stany, stosując w inercjalnym układzie odniesienia związanym z Ziemią II zasadę dynamiki Newtona dla ciała o masie $m$ w pionowym ruchu z przyspieszeniem o wartości $a$ (ten sam wynik otrzymujemy w nieinercjalnym układzie kabiny po dodaniu siły bezwładności $\vec{F}_{\text{b}} = -m\vec{a}$):

```callout
kind: definicja
title: Przeciążenie, niedociążenie i stan nieważkości
text: |
  O odczuwanym ciężarze decyduje wartość siły reakcji podłoża $N$ (równej sile nacisku na podłoże lub naciągowi linki zawieszenia):

  1. **Przeciążenie ($N > m g$):** powstaje, gdy wektor przyspieszenia ma składową skierowaną **przeciwnie** do $\vec{g}$ (w windzie: przyspieszenie $\vec{a}$ w górę – ruszanie w górę lub hamowanie w dół; w samolocie: wyprowadzanie z lotu nurkowego; w rakiecie: start). Z II zasady dynamiki ($N - m g = m a$):

  $$
  N = m (g + a)
  $$

  Krotność przeciążenia definiujemy jako stosunek $n = \frac{N}{m g}$.

  2. **Niedociążenie ($0 < N < m g$):** powstaje, gdy przyspieszenie $\vec{a}$ jest skierowane **w dół** i ma wartość $a < g$ (w windzie: ruszanie w dół lub hamowanie w górę). Z II zasady dynamiki ($m g - N = m a$):

  $$
  N = m (g - a)
  $$

  3. **Stan nieważkości ($N = 0$):** występuje zawsze wtedy, gdy na układ (ciało wraz z kabiną lub statkiem) działa **wyłącznie siła grawitacji**, więc zarówno ciało, jak i jego otoczenie poruszają się dokładnie z przyspieszeniem grawitacyjnym ($\vec{a} = \vec{g}$). Ciało nie naciska wtedy na podłogę ani na ścianki ($N = m(g - g) = 0$).
```

```callout
kind: uwaga
title: Dlaczego na Międzynarodowej Stacji Kosmicznej panuje nieważkość?
text: |
  Stacja ISS krąży po orbicie okołoziemskiej na wysokości $h \approx 400\ \text{km}$ z ogromną prędkością poziomą ok. $7{,}67\ \text{km/s}$. Zarówno stacja, jak i każdy astronauta wewnątrz niej znajdują się w **nieustannym swobodnym spadku** ku środkowi Ziemi – jedyną istotną siłą działającą na nich jest ziemska grawitacja, która nadaje im dokładnie takie samo przyspieszenie dośrodkowe $a_{\text{d}} = g(h) \approx 8{,}69\ \text{m/s}^2$.

  Ponieważ stacja „spada” w tym samym tempie co załoga, a jej tor zakrzywia się tak samo jak powierzchnia Ziemi, ściany stacji nigdy nie muszą podpierać astronautów ($N = 0$). Nieważkość na orbicie **nie wynika z braku grawitacji**, lecz ze wspólnego swobodnego spadku w polu grawitacyjnym!
```

Przeanalizujmy teraz przeciążenie i nieważkość w locie samolotu – najpierw przy wyprowadzaniu z lotu nurkowego po dolnym łuku okręgu, a potem na grzbiecie lotu parabolicznego, wykorzystywanego do treningu astronautów na Ziemi.

```derivation
title: 'Przykład 3 – przeciążenie pilota przy wyprowadzaniu z lotu nurkowego i lot paraboliczny w nieważkości'
intro: 'Pilot o masie $m = 80\ \text{kg}$ wyprowadza samolot z lotu nurkowego, poruszając się w najniższym punkcie toru po pionowym łuku okręgu o promieniu $R = 900\ \text{m}$ z chwilową prędkością $v = 180\ \text{m/s}$ ($648\ \text{km/h}$). W obliczeniach przyjmujemy jednorodne pole grawitacyjne o przyspieszeniu $g = 10\ \text{m/s}^2$. Oblicz: a) wartość siły nacisku pilota na fotel (równą z III zasady dynamiki wartości siły reakcji fotela $N$ działającej na pilota) w najniższym punkcie toru oraz krotność przeciążenia $n = \frac{N}{m g}$, b) prędkość $v_0$, z jaką samolot musiałby przelecieć przez najwyższy punkt pionowego łuku o takim samym promieniu $R = 900\ \text{m}$, aby w tej chwili pilot znalazł się w stanie nieważkości ($N = 0$).'
idea: 'W inercjalnym układzie Ziemi w najniższym punkcie łuku środek okręgu leży nad samolotem, więc przyspieszenie dośrodkowe $a_{\text{d}} = \frac{v^2}{R}$ jest skierowane pionowo w górę – fotel musi zrównoważyć ciężar pilota i dodatkowo nadać mu przyspieszenie dośrodkowe ($N - m g = \frac{m v^2}{R}$). W najwyższym punkcie łuku środek okręgu leży pod samolotem, więc przyspieszenie dośrodkowe jest skierowane pionowo w dół ($m g - N = \frac{m v_0^2}{R}$).'
parts:
  - label: 'a) Nacisk na fotel i krotność przeciążenia w najniższym punkcie łuku'
    task: 'N = \,?,\qquad n = \,?'
    steps:
      - text: 'W najniższym punkcie łuku siła reakcji fotela $\vec{N}$ na pilota działa w górę (ku środkowi łuku), a siła ciężkości $m\vec{g}$ w dół. Z II zasady dynamiki:'
        eq: 'N - m g = \frac{m v^2}{R}'
        op: 'Dodajemy $m g$ do obu stron i wyłączamy masę $m$ przed nawias'
        why: 'Zapis w postaci $N = m\left(g + \frac{v^2}{R}\right)$ pokazuje wprost, że reakcja fotela przewyższa ciężar $m g$ o siłę dośrodkową $\frac{m v^2}{R}$.'
      - eq: 'N = m \left(g + \frac{v^2}{R}\right)'
        op: 'Sprawdzamy jednostkę w układzie SI ($\frac{(\text{m/s})^2}{\text{m}} = \text{m/s}^2$, więc $\text{kg}\cdot\text{m/s}^2 = \text{N}$) i podstawiamy dane'
        why: 'Najpierw obliczamy wartość przyspieszenia dośrodkowego $a_{\text{d}} = \frac{v^2}{R}$.'
      - eq: '\begin{gathered} N = 80\ \text{kg} \cdot \left(10\ \text{m/s}^2 + \frac{(180\ \text{m/s})^2}{900\ \text{m}}\right) \\ = 80\ \text{kg} \cdot \left(10\ \text{m/s}^2 + 36\ \text{m/s}^2\right) \end{gathered}'
        op: 'Dodajemy przyspieszenia w nawiasie ($46\ \text{m/s}^2$) i mnożymy przez $80\ \text{kg}$'
        why: 'Otrzymujemy siłę nacisku na fotel w niutonach.'
      - eq: 'N = 80\ \text{kg} \cdot 46\ \text{m/s}^2 = 3680\ \text{N} = 3{,}68\ \text{kN}'
        op: 'Obliczamy krotność przeciążenia $n = \frac{N}{m g}$, gdzie ciężar pilota wynosi $m g = 800\ \text{N}$'
        why: 'Krotność przeciążenia jest liczbą bezwymiarową, równą także $1 + \frac{v^2}{g R}$.'
      - eq: 'n = \frac{N}{m g} = \frac{3680\ \text{N}}{800\ \text{N}} = 4{,}6'
        op: 'Zestawiamy siłę nacisku i krotność przeciążenia'
    final: 'N = 3{,}68\ \text{kN}, \qquad n = 4{,}6\ (\text{przeciążenie } 4{,}6\,g)'
  - label: 'b) Prędkość zapewniająca stan nieważkości na szczycie łuku'
    task: 'v_0 = \,?'
    steps:
      - text: 'Na szczycie łuku środek okręgu leży pod samolotem, więc wypadkowa skierowana w dół wynosi $m g - N$:'
        eq: 'm g - N = \frac{m v_0^2}{R}'
        op: 'Wstawiamy warunek stanu nieważkości $N = 0$ (pilot przestaje naciskać na fotel)'
        why: 'W chwili gdy $N = 0$, rolę siły dośrodkowej pełni wyłącznie siła grawitacji – samolot i pilot wykonują dokładnie swobodny rzut ukośny.'
      - eq: 'm g = \frac{m v_0^2}{R}'
        op: 'Dzielimy obie strony przez masę $m > 0$, mnożymy przez $R > 0$ i pierwiastkujemy ($v_0 > 0$)'
        why: 'Wymagana prędkość nie zależy od masy pilota – cała załoga i luźne przedmioty w kabinie wchodzą w nieważkość jednocześnie!'
      - eq: '\begin{gathered} v_0 = \sqrt{g R} \\ [v_0] = \sqrt{\frac{\text{m}}{\text{s}^2} \cdot \text{m}} = \text{m/s} \end{gathered}'
        op: 'Podstawiamy $g = 10\ \text{m/s}^2$ oraz $R = 900\ \text{m}$'
        why: 'Obliczamy wartość pierwiastka $\sqrt{9000} = 30\sqrt{10} \approx 94{,}87$ z jedną cyfrą zapasu.'
      - eq: '\begin{gathered} v_0 = \sqrt{10\ \text{m/s}^2 \cdot 900\ \text{m}} \\ = \sqrt{9000\ \text{m}^2/\text{s}^2} \approx 94{,}87\ \text{m/s} \end{gathered}'
        op: 'Zaokrąglamy prędkość do trzech cyfr znaczących i przeliczamy pomocniczo na $\text{km/h}$ (mnożąc przez $3{,}6$)'
        why: 'Ponieważ $1\ \text{m/s} = 3{,}6\ \text{km/h}$, iloczyn $94{,}87 \cdot 3{,}6\ \text{km/h} \approx 341{,}5\ \text{km/h}$ daje po zaokrągleniu $342\ \text{km/h}$.'
    final: 'v_0 \approx 94{,}9\ \text{m/s}\ (\text{ok. } 342\ \text{km/h})'
result: 'Podczas wyprowadzania z nurkowania ciało pilota wciska się w fotel z siłą odpowiadającą masie $368\ \text{kg}$ ($4{,}6\,g$) – dlatego piloci myśliwców noszą kombinezony przeciwprzeciążeniowe zapobiegające odpływowi krwi z mózgu. Z kolei przelot po górnym łuku paraboli pozwala wytworzyć około $20$–$25\ \text{s}$ prawdziwej nieważkości bez opuszczania atmosfery Ziemi!'
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania samodzielnie – wyprowadź najpierw wzory na literach i sprawdź jednostki, a dopiero potem odsłoń pełne rozwiązania krok po kroku.

```reveal
title: 'Zadanie 1 – wysokość nad Ziemią i planeta o dwukrotnie większym promieniu'
prompt: 'Przyjmij sferycznie symetryczny model planet oraz wartość przyspieszenia na powierzchni Ziemi $g_0 = 9{,}81\ \text{m/s}^2$ i jej promień $R_{\text{Z}} = 6370\ \text{km}$. a) Na jakiej wysokości $h$ nad powierzchnią Ziemi wartość przyspieszenia grawitacyjnego spada dokładnie do $\frac{1}{9}\,g_0$? b) Odkryto skalistą egzoplanetę o takiej samej średniej gęstości jak Ziemia ($\rho_{\text{p}} = \rho_{\text{Z}}$), lecz o dwukrotnie większym promieniu ($R_{\text{p}} = 2\,R_{\text{Z}}$). Oblicz przyspieszenie grawitacyjne $g_{\text{p}}$ na powierzchni tej egzoplanety.'
hint: 'W podpunkcie a) wstaw $\frac{g(h)}{g_0} = \frac{1}{9}$ do wzoru $g(h) = g_0 \left(\frac{R_{\text{Z}}}{R_{\text{Z}} + h}\right)^2$ i spierwiastkuj obie dodatnie strony! W podpunkcie b) użyj zależności $g_0 = \frac{4}{3}\pi G \rho R$, a nie samego czynnika $\frac{1}{R^2}$, bo przy stałej gęstości masa planety rośnie aż ośmiokrotnie!'
idea: 'W obu podpunktach nie potrzebujemy ani stałej $G$, ani masy Ziemi – szukane wielkości wynikają bezpośrednio ze stosunku promieni i średnich gęstości planet.'
parts:
  - label: 'a) Wysokość, na której przyspieszenie spada do 1/9 wartości powierzchniowej'
    task: 'h = \,?'
    steps:
      - text: 'Wstawiamy warunek $g(h) = \frac{1}{9}\,g_0$ do wzoru na przyspieszenie na wysokości $h$:'
        eq: '\frac{1}{9}\,g_0 = g_0 \left(\frac{R_{\text{Z}}}{R_{\text{Z}} + h}\right)^2'
        op: 'Dzielimy obie strony przez $g_0 > 0$ i pierwiastkujemy (obie strony są dodatnie)'
        why: 'Zamiast rozwijać kwadrat sumy $(R_{\text{Z}} + h)^2$, spierwiastkowanie dodatnich stron prowadzi bezpośrednio do równania liniowego.'
      - eq: '\frac{1}{3} = \frac{R_{\text{Z}}}{R_{\text{Z}} + h}'
        op: 'Mnożymy obie strony przez $3(R_{\text{Z}} + h)$ i odejmujemy $R_{\text{Z}}$'
        why: 'Aby przyspieszenie zmalało $9$ razy, odległość od środka Ziemi musi wzrosnąć $3$ razy ($r = 3\,R_{\text{Z}}$), czyli wysokość nad powierzchnią wynosi $2\,R_{\text{Z}}$.'
      - eq: 'R_{\text{Z}} + h = 3\,R_{\text{Z}} \implies h = 2\,R_{\text{Z}}'
        op: 'Podstawiamy $R_{\text{Z}} = 6370\ \text{km}$'
        why: 'Jednostka wysokości pokrywa się z jednostką promienia Ziemi.'
      - eq: 'h = 2 \cdot 6370\ \text{km} = 12\,740\ \text{km}'
        op: 'Zapisujemy wynik (w kilometrach oraz w notacji naukowej z trzema cyframi znaczącymi)'
    final: 'h = 2\,R_{\text{Z}} = 12\,740\ \text{km} \approx 1{,}27 \cdot 10^4\ \text{km}'
  - label: 'b) Przyspieszenie na powierzchni egzoplanety o stałej gęstości'
    task: 'g_{\text{p}} = \,?'
    steps:
      - text: 'Korzystamy z wyprowadzonego wzoru wiążącego przyspieszenie powierzchniowe ze średnią gęstością i promieniem kuli:'
        eq: 'g_0 = \frac{4}{3}\pi G \rho_{\text{Z}} R_{\text{Z}}, \qquad g_{\text{p}} = \frac{4}{3}\pi G \rho_{\text{p}} R_{\text{p}}'
        op: 'Dzielimy równania stronami i podstawiamy $\rho_{\text{p}} = \rho_{\text{Z}}$ oraz $R_{\text{p}} = 2\,R_{\text{Z}}$'
        why: 'Czynnik $\frac{4}{3}\pi G$ oraz gęstość $\rho_{\text{Z}}$ skracają się w całości.'
      - eq: '\frac{g_{\text{p}}}{g_0} = \frac{\rho_{\text{p}} R_{\text{p}}}{\rho_{\text{Z}} R_{\text{Z}}} = \frac{\rho_{\text{Z}} \cdot 2\,R_{\text{Z}}}{\rho_{\text{Z}} R_{\text{Z}}} = 2'
        op: 'Mnożymy przez $g_0 = 9{,}81\ \text{m/s}^2$'
        why: 'Większy promień oznacza $8$ razy większą masę, a w mianowniku $R^2$ rośnie $4$ razy – iloraz $\frac{8}{4} = 2$ daje dwukrotnie większe przyspieszenie.'
      - eq: 'g_{\text{p}} = 2 \cdot 9{,}81\ \text{m/s}^2 = 19{,}62\ \text{m/s}^2'
        op: 'Zaokrąglamy wynik do trzech cyfr znaczących'
    final: 'g_{\text{p}} \approx 19{,}6\ \text{m/s}^2'
```

```reveal
title: 'Zadanie 2 – „ważenie Ziemi”: wyznaczenie masy i średniej gęstości Ziemi'
prompt: 'Przyjmując kulisty model Ziemi (z pominięciem wpływu jej obrotu) oraz znając przyspieszenie grawitacyjne na powierzchni Ziemi $g_0 = 9{,}81\ \text{m/s}^2$, średni promień Ziemi $R_{\text{Z}} = 6{,}37 \cdot 10^6\ \text{m}$ i stałą grawitacji $G = 6{,}67 \cdot 10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2$ (wyznaczoną po raz pierwszy przez Henry''ego Cavendisha w 1798 roku), oblicz: a) masę Ziemi $M_{\text{Z}}$, b) średnią gęstość Ziemi $\rho_{\text{Z}}$ (w $\text{kg/m}^3$ oraz w $\text{g/cm}^3$).'
hint: 'Wyznacz $M_{\text{Z}}$ ze wzoru $g_0 = \frac{G M_{\text{Z}}}{R_{\text{Z}}^2}$. W podpunkcie b) możesz podzielić $M_{\text{Z}}$ przez objętość kuli $V = \frac{4}{3}\pi R_{\text{Z}}^3$ albo od razu wyznaczyć $\rho_{\text{Z}}$ ze wzoru $g_0 = \frac{4}{3}\pi G \rho_{\text{Z}} R_{\text{Z}}$.'
idea: 'Pomiar stałej $G$ w laboratorium na Ziemi pozwolił natychmiast obliczyć masę i średnią gęstość całej planety – stąd słynne określenie, że Cavendish „zważył Ziemię”.'
parts:
  - label: 'a) Masa Ziemi'
    task: 'M_{\text{Z}} = \,?'
    steps:
      - text: 'Przekształcamy wzór na przyspieszenie przy powierzchni Ziemi $g_0 = \frac{G M_{\text{Z}}}{R_{\text{Z}}^2}$ względem $M_{\text{Z}}$:'
        eq: 'M_{\text{Z}} = \frac{g_0 R_{\text{Z}}^2}{G}'
        op: 'Sprawdzamy jednostkę w układzie SI'
        why: 'Podstawienie $1\ \text{N} = 1\ \text{kg}\cdot\text{m/s}^2$ pozwala skrócić metry i sekundy, zostawiając kilogramy.'
      - eq: '\begin{gathered} [M_{\text{Z}}] = \frac{(\text{m/s}^2)\cdot\text{m}^2}{(\text{kg}\cdot\text{m/s}^2)\cdot\text{m}^2/\text{kg}^2} \\ = \frac{\text{m}^3/\text{s}^2}{\text{m}^3/(\text{kg}\cdot\text{s}^2)} = \text{kg} \end{gathered}'
        op: 'Podstawiamy dane liczbowe w jednostkach SI'
        why: 'Obliczamy $(6{,}37 \cdot 10^6)^2 \approx 40{,}577 \cdot 10^{12}$, a po pomnożeniu przez $9{,}81$ otrzymujemy $398{,}06 \cdot 10^{12}$.'
      - eq: '\begin{gathered} M_{\text{Z}} = \frac{9{,}81\ \text{m/s}^2 \cdot (6{,}37 \cdot 10^6\ \text{m})^2}{6{,}67 \cdot 10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2} \\ \approx \frac{398{,}06 \cdot 10^{12}}{6{,}67 \cdot 10^{-11}}\ \text{kg} \approx 59{,}68 \cdot 10^{23}\ \text{kg} \end{gathered}'
        op: 'Zapisujemy wynik w poprawnej notacji naukowej z trzema cyframi znaczącymi'
    final: 'M_{\text{Z}} \approx 5{,}97 \cdot 10^{24}\ \text{kg}'
  - label: 'b) Średnia gęstość Ziemi'
    task: '\rho_{\text{Z}} = \,?'
    steps:
      - text: 'Wyznaczamy średnią gęstość $\rho_{\text{Z}}$ bezpośrednio z równania $g_0 = \frac{4}{3}\pi G \rho_{\text{Z}} R_{\text{Z}}$:'
        eq: '\rho_{\text{Z}} = \frac{3\,g_0}{4\pi G R_{\text{Z}}}'
        op: 'Sprawdzamy jednostkę ($\frac{\text{m/s}^2}{(\text{m}^3/(\text{kg}\cdot\text{s}^2))\cdot\text{m}} = \frac{\text{kg}}{\text{m}^3}$) i podstawiamy dane'
        why: 'Ten wzór nie wymaga podnoszenia promienia do trzeciej potęgi i wykorzystuje bezpośrednio dane wejściowe bez narastania błędów zaokrągleń.'
      - eq: '\begin{gathered} \rho_{\text{Z}} = \frac{3 \cdot 9{,}81\ \text{m/s}^2}{4\pi \cdot 6{,}67 \cdot 10^{-11}\ \frac{\text{m}^3}{\text{kg}\cdot\text{s}^2} \cdot 6{,}37 \cdot 10^6\ \text{m}} \\ = \frac{29{,}43}{5{,}339 \cdot 10^{-3}}\ \frac{\text{kg}}{\text{m}^3} \approx 5512\ \frac{\text{kg}}{\text{m}^3} \end{gathered}'
        op: 'Przeliczamy na notację naukową oraz na $\text{g/cm}^3$ ($1000\ \text{kg/m}^3 = 1\ \text{g/cm}^3$)'
    final: '\rho_{\text{Z}} \approx 5{,}51 \cdot 10^3\ \text{kg/m}^3 = 5{,}51\ \text{g/cm}^3'
result: 'Skały skorupy ziemskiej mają gęstość zaledwie ok. $2{,}7$–$3{,}0\ \text{g/cm}^3$. Skoro średnia gęstość całej planety wynosi aż $5{,}51\ \text{g/cm}^3$, to wnętrze Ziemi musi kryć bardzo gęste, metaliczne jądro (złożone głównie z żelaza i niklu)!'
```

```reveal
title: 'Zadanie 3 – wskazania wagi w trzech etapach jazdy windy w dół'
prompt: 'Osoba o masie $m = 70\ \text{kg}$ stoi na wadze łazienkowej w windzie zjeżdżającej z dziesiątego piętra na parter. Winda: 1) rusza w dół z przyspieszeniem o wartości $a_1 = 2{,}0\ \text{m/s}^2$, 2) jedzie w dół ze stałą prędkością, 3) hamuje przed parterem, zwalniając jednostajnie z opóźnieniem o wartości $a_3 = 2{,}5\ \text{m/s}^2$. Przyjmij $g = 10\ \text{m/s}^2$. Oblicz wartość siły nacisku osoby na wagę (równą wartości siły reakcji wagi $N$) oraz wskazanie wyświetlacza wagi $m_{\text{wsk}} = \frac{N}{g}$ w każdym z trzech etapów ruchu.'
hint: 'W etapie 1 przyspieszenie jest skierowane w dół (niedociążenie). W etapie 2 przyspieszenie wynosi zero. W etapie 3 winda jedzie w dół i hamuje – więc wektor jej przyspieszenia jest skierowany w GÓRĘ (przeciążenie)!'
idea: 'W każdym etapie ustalamy kierunek i zwrot wektora przyspieszenia windy (niezależnie od zwrotu prędkości!) i zapisujemy II zasadę dynamiki dla osoby stojącej na wadze.'
parts:
  - label: 'Etap 1 – ruszanie w dół (przyspieszenie w dół)'
    task: 'N_1 = \,?,\qquad m_{\text{wsk},1} = \,?'
    steps:
      - text: 'Wektor przyspieszenia $\vec{a}_1$ ma zwrot w dół, więc siła ciężkości przewyższa reakcję wagi ($m g - N_1 = m a_1$):'
        eq: 'N_1 = m(g - a_1)'
        op: 'Podstawiamy $m = 70\ \text{kg}$, $g = 10\ \text{m/s}^2$, $a_1 = 2{,}0\ \text{m/s}^2$ i obliczamy wskazanie wagi $m_{\text{wsk},1} = \frac{N_1}{g}$'
        why: 'Mamy tu stan niedociążenia – waga ugina się słabiej niż w spoczynku.'
      - eq: '\begin{gathered} N_1 = 70\ \text{kg} \cdot (10 - 2{,}0)\ \text{m/s}^2 = 560\ \text{N} \\ m_{\text{wsk},1} = \frac{560\ \text{N}}{10\ \text{m/s}^2} = 56\ \text{kg} \end{gathered}'
        op: 'Zapisujemy wyniki dla etapu 1'
    final: 'N_1 = 560\ \text{N}, \qquad m_{\text{wsk},1} = 56\ \text{kg}\ (\text{niedociążenie})'
  - label: 'Etap 2 – jazda w dół ze stałą prędkością'
    task: 'N_2 = \,?,\qquad m_{\text{wsk},2} = \,?'
    steps:
      - text: 'W ruchu jednostajnym przyspieszenie wynosi $a_2 = 0$, więc z II zasady dynamiki ($N_2 - m g = 0$) siła reakcji wagi równoważy siłę ciężkości:'
        eq: 'N_2 = m g'
        op: 'Podstawiamy $m = 70\ \text{kg}$ oraz $g = 10\ \text{m/s}^2$ i wyznaczamy wskazanie wagi $m_{\text{wsk},2} = \frac{N_2}{g}$'
        why: 'Stała prędkość (niezależnie od jej zwrotu) oznacza brak przeciążenia i brak niedociążenia.'
      - eq: '\begin{gathered} N_2 = 70\ \text{kg} \cdot 10\ \text{m/s}^2 = 700\ \text{N} \\ m_{\text{wsk},2} = \frac{700\ \text{N}}{10\ \text{m/s}^2} = 70\ \text{kg} \end{gathered}'
        op: 'Zapisujemy wyniki dla etapu 2'
    final: 'N_2 = 700\ \text{N}, \qquad m_{\text{wsk},2} = 70\ \text{kg}\ (\text{stan normalny})'
  - label: 'Etap 3 – hamowanie przy jeździe w dół (przyspieszenie w górę)'
    task: 'N_3 = \,?,\qquad m_{\text{wsk},3} = \,?'
    steps:
      - text: 'Winda jedzie w dół i zwalnia, więc wektor przyspieszenia $\vec{a}_3$ celuje w górę. Z II zasady dynamiki ($N_3 - m g = m a_3$):'
        eq: 'N_3 = m(g + a_3)'
        op: 'Podstawiamy $m = 70\ \text{kg}$, $g = 10\ \text{m/s}^2$, $a_3 = 2{,}5\ \text{m/s}^2$ i wyznaczamy $m_{\text{wsk},3}$'
        why: 'Mimo ruchu w dół występuje tu przeciążenie, bo podłoga musi wyhamować spadające ciało.'
      - eq: '\begin{gathered} N_3 = 70\ \text{kg} \cdot (10 + 2{,}5)\ \text{m/s}^2 = 875\ \text{N} \\ m_{\text{wsk},3} = \frac{875\ \text{N}}{10\ \text{m/s}^2} = 87{,}5\ \text{kg} \end{gathered}'
        op: 'Zapisujemy wyniki dla etapu 3'
    final: 'N_3 = 875\ \text{N}, \qquad m_{\text{wsk},3} = 87{,}5\ \text{kg}\ (\text{przeciążenie})'
```

## Sprawdź się

```quiz
title: 'Quiz podsumowujący – prawo powszechnego ciążenia, pole grawitacyjne i nieważkość'
questions:
  - question: 'Ziemia ma masę ok. $81$ razy większą niż Księżyc. Jak wartość siły grawitacji $F_{\text{K}\to\text{Z}}$, z jaką Księżyc przyciąga Ziemię, ma się do wartości siły $F_{\text{Z}\to\text{K}}$, z jaką Ziemia przyciąga Księżyc?'
    options:
      - text: 'Siła wywierana przez Księżyc na Ziemię jest $81$ razy mniejsza od siły wywieranej przez Ziemię na Księżyc.'
        feedback: 'To częsty błąd wynikający z pomylenia siły z przyspieszeniem! Przyspieszenie Ziemi jest $81$ razy mniejsze niż przyspieszenie Księżyca, ale siły wzajemne są zawsze równe (III zasada Newtona).'
      - text: 'Obie siły mają dokładnie taką samą wartość ($F_{\text{K}\to\text{Z}} = F_{\text{Z}\to\text{K}}$) i przeciwne zwroty.'
        correct: true
      - text: 'Siła wywierana przez Księżyc na Ziemię jest $9$ razy mniejsza, ponieważ w prawie ciążenia występuje kwadrat odległości.'
        feedback: 'Odległość $r$ między środkami obu ciał jest jedna i taka sama dla obu sił, a iloczyn mas $M_{\text{Z}} M_{\text{K}} = M_{\text{K}} M_{\text{Z}}$ jest symetryczny.'
      - text: 'Księżyc nie przyciąga Ziemi, ponieważ to Księżyc krąży wokół Ziemi.'
        feedback: 'Każde oddziaływanie grawitacyjne jest wzajemne; właśnie przyciąganie grawitacyjne Księżyca wywołuje na Ziemi pływy oceaniczne!'
    explanation: 'Zgodnie z III zasadą dynamiki Newtona oraz symetryczną postacią wzoru $F = G \frac{M_{\text{Z}} M_{\text{K}}}{r^2}$ Ziemia i Księżyc przyciągają się siłami o identycznej wartości i przeciwnych zwrotach.'
  - question: 'Satelitę wzniesiono z powierzchni Ziemi (odległość $R_{\text{Z}}$ od środka) na wysokość $h = R_{\text{Z}}$ nad powierzchnią. Jak zmieniła się działająca na niego siła grawitacji?'
    options:
      - text: 'Nie zmieniła się, bo wysokość $h$ jest równa promieniowi Ziemi.'
        feedback: 'Odległość od środka Ziemi wzrosła z $R_{\text{Z}}$ do $R_{\text{Z}} + h = 2\,R_{\text{Z}}$, więc siła musiała wyraźnie zmaleć.'
      - text: 'Zmalała $2$ razy.'
        feedback: 'Siła grawitacji jest odwrotnie proporcjonalna do KWADRATU odległości od środka planety, a nie do pierwszej potęgi.'
      - text: 'Zmalała do zera, ponieważ satelita wyszedł poza atmosferę.'
        feedback: 'Pole grawitacyjne sięga nieskończenie daleko i nie kończy się na granicy atmosfery.'
      - text: 'Zmalała $4$ razy.'
        correct: true
    explanation: 'Na wysokości $h = R_{\text{Z}}$ odległość od środka Ziemi wynosi $r = R_{\text{Z}} + R_{\text{Z}} = 2\,R_{\text{Z}}$. Ponieważ $F \propto \frac{1}{r^2}$, dwukrotny wzrost odległości od środka zmniejsza siłę $2^2 = 4$ razy.'
  - question: 'Dlaczego astronauci na pokładzie Międzynarodowej Stacji Kosmicznej (ISS, wysokość ok. $400\ \text{km}$) doświadczają stanu nieważkości?'
    options:
      - text: 'Ponieważ stacja i astronauci znajdują się we wspólnym swobodnym spadku w polu grawitacyjnym Ziemi, więc podłoga stacji nie musi ich podpierać ($N = 0$).'
        correct: true
      - text: 'Ponieważ na wysokości $400\ \text{km}$ ziemskie pole grawitacyjne praktycznie nie istnieje ($g \approx 0$).'
        feedback: 'Na wysokości $400\ \text{km}$ przyspieszenie grawitacyjne wynosi wciąż ok. $8{,}69\ \text{m/s}^2$, czyli aż $88{,}5\%$ wartości przy powierzchni Ziemi!'
      - text: 'Ponieważ na tej wysokości przyciąganie Ziemi dokładnie równoważy się z przyciąganiem Księżyca.'
        feedback: 'Punkt równowagi pól Ziemi i Księżyca leży w odległości ok. $346\,000\ \text{km}$ od Ziemi, a nie $400\ \text{km}$ nad jej powierzchnią.'
      - text: 'Ponieważ w próżni kosmicznej siła grawitacji nie może się rozchodzić.'
        feedback: 'Grawitacja rozchodzi się przez próżnię bez żadnych przeszkód – to dzięki niej Ziemia krąży wokół Słońca.'
    explanation: 'Nieważkość oznacza brak siły reakcji podłoża ($N = 0$). Na orbicie zarówno stacja ISS, jak i załoga spadają swobodnie ku środkowi Ziemi z takim samym przyspieszeniem dośrodkowym $a_{\text{d}} = g(h) \approx 8{,}69\ \text{m/s}^2$.'
  - question: 'Dwie jednorodne planety kuliste A i B mają taki sam promień ($R_A = R_B$), ale średnia gęstość planety B jest $1{,}5$ razy większa niż średnia gęstość planety A ($\rho_B = 1{,}5\,\rho_A$). Jaki jest stosunek przyspieszeń grawitacyjnych na ich powierzchniach $\frac{g_B}{g_A}$?'
    options:
      - text: '$\frac{g_B}{g_A} = 1$, bo mają jednakowy promień.'
        feedback: 'Przy jednakowym promieniu większa gęstość oznacza większą masę planety ($M = \rho V$), a więc silniejsze pole grawitacyjne.'
      - text: '$\frac{g_B}{g_A} = 2{,}25$, bo gęstość wchodzi do wzoru w kwadracie.'
        feedback: 'Sprawdź wzór $g_0 = \frac{4}{3}\pi G \rho R$: gęstość $\rho$ stoi w pierwszej potędze!'
      - text: '$\frac{g_B}{g_A} = 1{,}5$.'
        correct: true
      - text: '$\frac{g_B}{g_A} = \frac{2}{3}$, bo gęstsza planeta ma mniejsze przyspieszenie.'
        feedback: 'Większa gęstość przy tym samym promieniu daje większą masę, więc przyspieszenie na powierzchni planety B jest większe, a nie mniejsze.'
    explanation: 'Ze wzoru $g_0 = \frac{4}{3}\pi G \rho R$ dla jednakowych promieni ($R_A = R_B$) otrzymujemy wprost $\frac{g_B}{g_A} = \frac{\rho_B}{\rho_A} = 1{,}5$.'
  - question: 'W którym z poniższych przypadków osoba stojąca na wadze łazienkowej w windzie doświadcza **przeciążenia** (waga pokazuje więcej niż w spoczynku)?'
    options:
      - text: 'Winda jedzie w górę ze stałą prędkością $4\ \text{m/s}$.'
        feedback: 'Przy stałej prędkości przyspieszenie wynosi $a = 0$, więc $N = m g$ i waga pokazuje zwykłą wartość.'
      - text: 'Winda jedzie w dół i hamuje przed zatrzymaniem się na parterze.'
        correct: true
      - text: 'Winda jedzie w górę i hamuje przed zatrzymaniem się na ostatnim piętrze.'
        feedback: 'Hamowanie podczas jazdy w górę oznacza przyspieszenie skierowane w dół – wtedy $N = m(g - a) < m g$, czyli występuje niedociążenie.'
      - text: 'Liny windy pękły i kabina spada swobodnie w szybie.'
        feedback: 'W swobodnym spadku $a = g$ w dół, więc $N = 0$ – jest to stan nieważkości, a nie przeciążenia.'
    explanation: 'O przeciążeniu ($N = m(g + a) > m g$) decyduje zwrot przyspieszenia windy skierowany w górę. Podczas jazdy w dół i hamowania wektor przyspieszenia jest przeciwny do wektora prędkości, czyli wskazuje w górę.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Prawo powszechnego ciążenia:** każde dwa jednorodne ciała kuliste (lub punkty materialne) przyciągają się wzdłuż prostej łączącej ich środki siłą $F_{\text{g}} = G\frac{M m}{r^2}$ ($G = 6{,}67 \cdot 10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2$). Siły wzajemnego przyciągania stanowią parę akcji i reakcji o identycznych wartościach.
  - **Pole grawitacyjne i przyspieszenie $g$:** natężenie pola $\vec{\gamma} = \frac{\vec{F}_{\text{g}}}{m}$ jest równe przyspieszeniu swobodnego spadku $g(r) = \frac{G M}{r^2}$. Na powierzchni planety $g_0 = \frac{G M}{R^2} = \frac{4}{3}\pi G \rho R$, a na wysokości $h$ nad powierzchnią $g(h) = g_0\left(\frac{R}{R+h}\right)^2$.
  - **Punkt równowagi pól grawitacyjnych:** na odcinku łączącym dwa ciała niebieskie ich pola mają przeciwne zwroty, więc równowaga zachodzi w punkcie spełniającym $\frac{M_1}{x^2} = \frac{M_2}{(d - x)^2}$ – równanie to najbezpieczniej rozwiązać przez spierwiastkowanie obu dodatnich stron.
  - **Przeciążenie, niedociążenie i nieważkość:** waga i nasze ciało odczuwają siłę reakcji podłoża $N$, a nie bezpośrednio grawitację. Przeciążenie ($N > m g$) powstaje przy przyspieszeniu w górę, niedociążenie ($0 < N < m g$) przy przyspieszeniu $a < g$ w dół, a nieważkość ($N = 0$) podczas swobodnego spadku ($\vec{a} = \vec{g}$) – również na orbicie stacji ISS, gdzie grawitacja wynosi niemal $89\%$ wartości na Ziemi.
```
