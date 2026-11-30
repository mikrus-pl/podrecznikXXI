---
title: "Jak satelita spada i nigdy nie trafia w Ziemię? Prędkość orbitalna"
requirements: ["IX.3"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz za pomocą eksperymentu myślowego z armatą Newtona, dlaczego satelita na orbicie nieustannie spada, a mimo to nie uderza w Ziemię,
  - wyprowadzisz wzór na prędkość orbitalną i pierwszą prędkość kosmiczną, traktując siłę grawitacji jako siłę dośrodkową,
  - poprawnie zastosujesz związek $r = R + h$ w obliczeniach prędkości i okresu obiegu satelity,
  - porównasz właściwości niskiej orbity okołoziemskiej (LEO) oraz orbity geostacjonarnej (GEO).
keywords: [prędkość orbitalna, pierwsza prędkość kosmiczna, siła dośrodkowa, armata Newtona, promień orbity, orbita LEO, orbita geostacjonarna]
---

## Armata Newtona: sztuka spadania i pudłowania w planetę

Jeśli rzucisz kamień poziomo przed siebie, zakreśli on łuk i spadnie kilka metrów dalej. Jeśli rzucisz go mocniej, poleci dalej, zanim dotknie trawy. W 1687 roku Izaak Newton zaproponował słynny eksperyment myślowy, który genialnie wyjaśnia cały sekret lotów kosmicznych: **armatę Newtona** (*Newton's cannonball*).

Najpierw oddaj kilka strzałów z tej armaty – potem opiszemy słowami, co widać.

```scene
model: fizyka/dzialo-newtona
title: Armata Newtona – strzelaj coraz szybciej
caption: 'Kula wylatuje poziomo ze szczytu góry wystającej ponad atmosferę, więc nie hamuje jej powietrze. Tor jest liczony krok po kroku z prawa powszechnego ciążenia. Ziemia, góra i tory są w skali; kula jest powiększona, a lot – przyspieszony. Uproszczenie modelu: góra ma ok. 320 km, a przyciąganie dobrano tak, żeby orbita kołowa wymagała podręcznikowych 7,9 km/s (wartości liczonej tuż przy powierzchni).'
height: 460
controls:
  - { id: v, label: Prędkość początkowa kuli, type: slider, min: 2, max: 12, step: 0.1, value: 2, unit: km/s }
  - { id: bezgrawitacji, label: Wyłącz grawitację w locie, type: toggle, value: false }
  - { id: wektory, label: Strzałki prędkości i siły, type: toggle, value: true }
steps:
  - title: 'Strzał A: 2 km/s'
    text: 'Lufa jest ustawiona **poziomo**. Kula wylatuje z prędkością $2\ \text{km/s}$ (niebieska strzałka), a siła grawitacji (fioletowa strzałka) od pierwszej chwili ciągnie ją ku środkowi Ziemi. Tor zagina się w dół i po ok. 4,5 minuty kula spada ok. 530 km od góry.'
    state: { v: 2, bezgrawitacji: false }
  - title: 'Strzał B: 6 km/s'
    text: 'Trzy razy szybciej. Kula spada tak samo chętnie jak poprzednio, ale zanim dotknie gruntu, zdąży przelecieć ok. 2400 km. Blada kropkowana linia to ślad strzału A.'
    state: { v: 6, bezgrawitacji: false }
  - title: 'Prawie: 7,8 km/s'
    text: 'Teraz widać **kulistość Ziemi**: grunt „ucieka” spod kuli prawie tak szybko, jak ona spada. Kula okrąża niemal pół planety (ok. 17 800 km) i uderza w powierzchnię dopiero po 38 minutach.'
    state: { v: 7.8, bezgrawitacji: false }
  - title: 'Strzał C: 7,9 km/s'
    text: 'Wystarczyło dodać 0,1 km/s. Tor kuli zakrzywia się dokładnie tak samo jak powierzchnia Ziemi, więc kula **cały czas spada i ani trochę się nie zbliża** do gruntu. Po niecałych 90 minutach wraca nad szczyt góry z tą samą prędkością – to orbita kołowa. Zwróć uwagę: fioletowa strzałka jest stale prostopadła do niebieskiej, więc grawitacja skręca tor, ale nie zmienia szybkości.'
    state: { v: 7.9, bezgrawitacji: false }
  - title: Co by było bez grawitacji?
    text: 'Ta sama kula, ale po ćwierci okrążenia wyłączamy grawitację. Kula nie krąży dalej ani nie odlatuje „od środka” – leci **po prostej stycznej** do dawnego toru, ze stałą prędkością 7,9 km/s, tak jak każe I zasada Newtona. Wniosek: na orbicie nic nie pcha satelity do przodu. Potrzebna jest tylko siła, która stale zagina jego tor ku środkowi Ziemi.'
    state: { v: 7.9, bezgrawitacji: true }
  - title: 'Szybciej: 9 km/s'
    text: 'Kula jest za szybka, żeby grawitacja zagięła jej tor w okrąg. Oddala się od Ziemi (najdalej ok. 6000 km nad powierzchnię), po drodze zwalnia, zawraca i wraca nad górę po ok. 2,5 godziny. Tor zamyka się w **elipsę**. Kadr oddalił się, żeby ją zmieścić.'
    state: { v: 9, bezgrawitacji: false }
  - title: '11,2 km/s: bez powrotu'
    text: 'Grawitacja nadal hamuje kulę, ale z każdym kilometrem jest słabsza. Przy tej prędkości początkowej coraz słabsze hamowanie nigdy nie odbierze kuli całej prędkości, więc kula już nie zawróci – odlatuje od Ziemi na zawsze. To **druga prędkość kosmiczna**, o której przeczytasz w ciekawostce niżej.'
    state: { v: 11.2, bezgrawitacji: false }
  - title: Twoja kolej
    text: 'Przesuń suwak albo kliknij skalę prędkości pod rysunkiem. Sprawdź strzały tuż poniżej i tuż powyżej 7,9 km/s. Wyłącz grawitację przy innej prędkości i przewidź, w którą stronę poleci kula.'
    state: { v: 8.5, bezgrawitacji: false }
parts:
  - id: ziemia
    name: Ziemia
    text: 'Promień ok. 6370 km. Cienka obwódka to atmosfera – w tej skali ledwie ją widać.'
  - id: gora
    name: Góra z armatą
    text: 'Wymyślona góra, której szczyt wystaje ponad atmosferę, żeby kuli nie hamowało powietrze. Lufa jest ustawiona poziomo.'
  - id: kula
    name: Kula
    text: 'Po wystrzale działa na nią tylko jedna siła – grawitacja Ziemi. Nie ma silnika ani oporu powietrza. Jej masa nie ma znaczenia dla kształtu toru.'
  - id: tor
    name: Tor kuli
    text: 'Liczony krok po kroku: grawitacja w każdej chwili trochę zmienia prędkość kuli, a prędkość – jej położenie. Wolna kula spada blisko, szybsza coraz dalej, a przy 7,9 km/s tor zamyka się w okrąg.'
  - id: predkosc
    name: Prędkość kuli
    text: 'Niebieska strzałka – zawsze styczna do toru. Im dłuższa, tym szybciej leci kula.'
  - id: grawitacja
    name: Siła grawitacji
    text: 'Fioletowa strzałka – zawsze skierowana do środka Ziemi. Na orbicie kołowej to ona pełni rolę siły dośrodkowej.'
  - id: skala-predkosci
    name: Skala prędkości
    text: 'Kliknij albo przeciągnij, żeby zmienić prędkość. Znacznik 7,9 km/s to pierwsza prędkość kosmiczna (orbita kołowa), 11,2 km/s – druga (ucieczka). Pomiędzy nimi orbity są elipsami.'
```

Wyobraź sobie niewyobrażalnie wysoką górę, której szczyt wystaje ponad całą ziemską atmosferę (żeby powietrze nie hamowało pocisku). Na tym szczycie stoi potężna armata wycelowana dokładnie **poziomo**, równolegle do powierzchni Ziemi. Strzelamy z niej coraz szybciej:

- **Strzał A (zbyt wolny):** kula leci kilkaset kilometrów, grawitacja zagina jej tor i kula spada na Ziemię.
- **Strzał B (szybszy):** kula przelatuje pół kontynentu, ale wciąż uderza w powierzchnię.
- **Strzał C (w sam raz – prędkość orbitalna!):** kula leci w bok tak obłędnie szybko, że zanim grawitacja ściągnie ją w dół, **zakrzywiona powierzchnia Ziemi ucieka spod niej dokładnie tak samo szybko**!

**Co tu się TAK NAPRAWDĘ dzieje liczbowo?** Ziemia jest kulą o promieniu $R_Z \approx 6\,370\text{ km}$. Z geometrii koła wynika zadziwiający fakt: na każdych **$8\text{ kilometrach}$** w poziomie powierzchnia Ziemi opada (zakrzywia się w dół) o około **$5\text{ metrów}$**. A jak daleko spada w dół dowolne ciało w ciągu pierwszej sekundy swobodnego spadku przy Ziemi? Ze wzoru $s = \frac{1}{2}gt^2$ po podstawieniu $g \approx 9{,}81\text{ m/s}^2$ i $t = 1\text{ s}$ otrzymujemy:

$$
s = \frac{1}{2} \cdot 9{,}81\text{ m/s}^2 \cdot (1\text{ s})^2
$$

$$
s \approx 4{,}9\text{ m}
$$

Czyli również niemal dokładnie **$5\text{ metrów}$**!

Teraz połącz te dwie liczby! Jeżeli wystrzelisz satelitę poziomo z prędkością około **$7{,}9\text{ km/s}$** (prawie $8\text{ km}$ w jedną sekundę!), to w pierwszej sekundzie grawitacja ściągnie go w dół o $4{,}9\text{ m}$ – ale dokładnie w tej samej sekundzie krzywizna Ziemi „odsunie” grunt pod nim o te same $4{,}9\text{ m}$! Po sekundzie satelita nadal znajduje się na dokładnie tej samej wysokości i wciąż leci równolegle do powierzchni. W kolejnej sekundzie znów spada o $4{,}9\text{ m}$ i znów nie trafia w planetę. **Satelita na orbicie kołowej to po prostu obiekt, który nieustannie spada na Ziemię i za każdym razem w nią nie trafia!**

```text
Eksperyment myslowy z armata Newtona:

               [ARMATA] ====> A (za wolno: spada blisko)
              /  |  \  =====> B (szybciej: spada dalej)
             /   |   \ =====> C (ok. 7,9 km/s: orbita kolowa!)
            |  (   )  |   . '
            | (ZIEMIA)| .'    C stale spada ku srodkowi, ale krzywizna
            |  (   )  |/      Ziemi rownie szybko "ucieka" pod nim!
             \       /
              '-----'
```

## Grawitacja w roli siły dośrodkowej: wyprowadzamy prędkość orbitalną

Wiesz już z mechaniki, że ciało poruszające się po okręgu o promieniu $r$ ze stałą wartością prędkości $v$ nieustannie zmienia kierunek swojego ruchu – ma więc przyspieszenie dośrodkowe $a_d = \frac{v^2}{r}$. Aby je wywołać, na ciało musi działać **siła dośrodkowa** (*centripetal force*) skierowana zawsze do środka okręgu:

$$
F_d = \frac{m \cdot v^2}{r}
$$

Pamiętaj najważniejszą zasadę z dynamiki: siła dośrodkowa to nie żaden nowy rodzaj oddziaływania, lecz **rola**, którą pełni jakaś konkretna siła (na zakręcie drogi jest nią tarcie, na karuzeli napięcie łańcucha). Co trzyma satelitę na orbicie w pustce kosmosu? Żadnych linek ani szyn tam nie ma! Rolę siły dośrodkowej pełni w całości **siła grawitacji** między planetą a satelitą!

Zanim zapiszemy równanie, sprawdź polsko-angielskie pochodzenie symboli w tej lekcji:

| wielkość fizyczna | nazwa angielska | symbol | źródło symbolu | jednostka SI |
|---|---|---|---|---|
| prędkość orbitalna | *orbital velocity* | $v$ | *Velocity* (prędkość) | $\text{m/s}$ (lub $\text{km/s}$) |
| pierwsza prędkość kosmiczna | *first cosmic velocity* | $v_I$ | prędkość orbity tuż nad powierzchnią | $\text{m/s}$ (lub $\text{km/s}$) |
| siła dośrodkowa | *centripetal force* | $F_d$ (lub $F_c$) | *Force* + *centripetal* (dążąca do środka) | $\text{N}$ |
| promień orbity | *orbital radius* | $r$ | *Radius* – odległość od środka planety! | $\text{m}$ |
| promień planety | *planetary radius* | $R$ | *Radius* – od środka do powierzchni | $\text{m}$ |
| wysokość nad powierzchnią | *altitude / height* | $h$ | *Height* (wysokość ponad gruntem) | $\text{m}$ |
| okres obiegu | *orbital period* | $T$ | *Time* (czas jednego pełnego okrążenia) | $\text{s}$ |

Wyprowadźmy teraz wzór na prędkość orbitalną krok po kroku!

```derivation
title: 'Wyprowadzenie – Prędkość orbitalna satelity'
intro: 'Wyprowadźmy wzór na prędkość orbitalną $v$ satelity o masie $m$, który krąży po orbicie kołowej o promieniu $r$ wokół planety o masie $M$.'
steps:
  - label: 'Krok 1 – Siła grawitacji w roli siły dośrodkowej'
    eq: 'F_d = F_g'
    op: 'Podstawiamy wzory na siłę dośrodkową i prawo powszechnego ciążenia'
    why: 'W próżni kosmicznej jedyną siłą zakrzywiającą tor satelity ku środkowi planety jest grawitacja ($F_d$ – siła dośrodkowa, ang. *centripetal force*; $F_g$ – siła grawitacji, ang. *gravitational force*).'
  - eq: '\frac{m \cdot v^2}{r} = G \frac{M \cdot m}{r^2}'
    op: 'Dzielimy obie strony równania przez masę satelity $m$'
    why: 'Masa satelity $m$ (od ang. *mass*) jest dodatnia i stoi w liczniku po obu stronach, więc skraca się całkowicie! Ważąca ponad $400\text{ ton}$ stacja ISS i upuszczona $10$-gramowa śrubka potrzebują dokładnie tej samej prędkości na tej samej orbicie.'
  - label: 'Krok 2 – Skrócenie masy i wyznaczenie kwadratu prędkości'
    eq: '\frac{v^2}{r} = G \frac{M}{r^2}'
    op: 'Mnożymy obie strony przez promień orbity $r$'
    why: 'Promień orbity $r$ (od ang. *radius*, mierzony od środka planety) jest dodatni; po lewej stronie znosi się mianownik, a po prawej skraca się jedno $r$ z $r^2$.'
  - eq: 'v^2 = \frac{G \cdot M}{r}'
    op: 'Wyciągamy pierwiastek kwadratowy z obu stron'
    why: 'Szukamy wartości prędkości orbitalnej $v > 0$ (od ang. *velocity*, jednostka $\text{m/s}$), dlatego bierzemy pierwiastek dodatni.'
  - label: 'Krok 3 – Wzór na prędkość orbitalną'
    eq: 'v = \sqrt{\frac{G \cdot M}{r}}'
result: 'Prędkość orbitalna $v = \sqrt{\frac{G \cdot M}{r}}$ nie zależy od masy satelity $m$. Ponieważ promień orbity $r$ stoi w mianowniku, **im wyżej nad planetą krąży satelita, tym wolniej musi lecieć**!'
```

Zanim wyjaśnimy ten wzór słowami, sprawdź go suwakiem: podnoś orbitę i obserwuj prędkość oraz czas obiegu.

```scene
model: fizyka/dzialo-newtona
title: Im wyżej, tym wolniej – orbita kołowa na różnych wysokościach
caption: 'Po lewej Ziemia i orbita w prawdziwej skali; pod spodem przyciąganie na tej wysokości, prędkość orbitalna i czas obiegu. Scena liczy z promieniem Ziemi 6370 km i $g = 9{,}8\ \text{m/s}^2$ przy powierzchni, więc wyniki mogą się różnić od rachunków lekcji o ostatnią cyfrę. Po prawej kabina satelity: jabłko i waga spadają razem z nią, dlatego waga pokazuje 0 N.'
height: 460
params: { tryb: iss, miejsce: iss }
controls:
  - { id: h, label: Wysokość orbity h nad Ziemią, type: slider, min: 0, max: 2000, step: 50, value: 0, unit: km }
steps:
  - title: Tuż nad powierzchnią
    text: 'Wysokość $h = 0$, więc promień orbity to sam promień Ziemi: $r = 6370\ \text{km}$. Przyciąganie jest tu największe ($9{,}8\ \text{N/kg}$), więc tor trzeba zaginać najmocniej – satelita musi pędzić **7,9 km/s** i okrąża Ziemię w ok. 84 minuty. (Prawdziwy satelita tak nisko nie poleci, bo zahamuje go atmosfera).'
    state: { h: 0 }
  - title: Wysokość stacji ISS
    text: 'Dla $h = 400\ \text{km}$ promień orbity to $r = 6370\ \text{km} + 400\ \text{km} = 6770\ \text{km}$ – liczony od **środka** Ziemi. Przyciąganie spadło do $8{,}7\ \text{N/kg}$, a prędkość orbitalna do ok. **7,7 km/s**. Jedno okrążenie trwa ok. 92 minuty.'
    state: { h: 400 }
  - title: 1000 km
    text: 'Promień orbity $r = 7370\ \text{km}$. Prędkość maleje do ok. 7,3 km/s, a obieg wydłuża się do ok. 105 minut: droga do przebycia jest dłuższa, a satelita leci wolniej.'
    state: { h: 1000 }
  - title: Górna granica niskich orbit
    text: 'Przy $h = 2000\ \text{km}$ satelita leci już tylko ok. **6,9 km/s** i potrzebuje ponad 2 godzin na okrążenie. Fioletowa strzałka siły grawitacji przy stacji jest wyraźnie krótsza niż przy powierzchni: zostało $5{,}7\ \text{N/kg}$.'
    state: { h: 2000 }
  - title: Dlaczego wyżej znaczy wolniej?
    text: 'Grawitacja jest jedyną siłą, która zagina tor satelity. Wyżej jest słabsza, więc zagina go łagodniej. Gdyby satelita pędził tam 7,9 km/s, tor byłby za mało zakrzywiony na okrąg i satelita zacząłby się oddalać od Ziemi. Na okręgu utrzyma się tylko przy mniejszej prędkości – dokładnie takiej, przy której potrzebne przyspieszenie dośrodkowe $\frac{v^2}{r}$ jest równe temu, które daje grawitacja.'
    state: { h: 2000 }
  - title: Twoja kolej
    text: 'Satelity Starlink krążą ok. 550 km nad Ziemią. Policz najpierw promień orbity $r = R + h$, przewidź, czy lecą szybciej, czy wolniej niż ISS, a potem ustaw suwak i sprawdź.'
    state: { h: 400 }
parts:
  - id: ziemia
    name: Ziemia
    text: 'Promień $R \approx 6370\ \text{km}$. Środek Ziemi jest środkiem każdej orbity kołowej.'
  - id: orbita
    name: Orbita
    text: 'Okrąg o promieniu $r = R + h$. Ziemia i orbita są narysowane w tej samej skali – niskie orbity leżą tuż nad powierzchnią.'
  - id: stacja
    name: Satelita
    text: 'Niebieska strzałka to jego prędkość – styczna do orbity. Silniki nie pracują: satelita leci bezwładnie, a grawitacja zagina jego tor.'
  - id: g-powierzchnia
    name: Przyciąganie przy powierzchni
    text: '9,8 N na każdy kilogram. Strzałka celuje w środek Ziemi.'
  - id: g-orbita
    name: Przyciąganie na orbicie
    text: 'Słabsze niż przy powierzchni, ale nie zerowe. To ta siła pełni na orbicie rolę siły dośrodkowej.'
  - id: kabina
    name: Kabina satelity
    text: 'Kabina, waga i jabłko spadają razem, z tym samym przyspieszeniem – dlatego jabłko nie naciska na wagę.'
  - id: jablko
    name: Jabłko
    text: 'Masa 0,1 kg. Prędkość orbitalna nie zależy od masy, więc jabłko krąży razem z kabiną, choć nic go do niej nie przywiązuje.'
```

Dlaczego wyżej oznacza wolniej? Im dalej satelita znajduje się od środka planety, tym słabsze jest przyciąganie grawitacyjne ($F_g \propto \frac{1}{r^2}$). Gdyby na wysokiej orbicie satelita pędził tak szybko jak tuż nad Ziemią, słabsza grawitacja nie zdołałaby zakrzywić jego toru w okrąg i satelita odleciałby w głąb kosmosu! Dlatego Księżyc (odległy o $384\,000\text{ km}$) porusza się z prędkością zaledwie ok. $1\text{ km/s}$, podczas gdy satelity tuż nad Ziemią pędzą prawie $8\text{ km/s}$!

## Pierwsza prędkość kosmiczna i największa pułapka w zadaniach

A jaka jest największa możliwa prędkość orbity kołowej wokół danej planety? Taka, kiedy satelita leci niemal przy samej jej powierzchni ($h \approx 0$, więc $r = R$), przy założeniu, że pomijamy opór atmosfery. Nazywamy ją **pierwszą prędkością kosmiczną**.

```callout
kind: definicja
title: Pierwsza prędkość kosmiczna (*first cosmic velocity*, $v_I$)
text: 'Minimalna prędkość, jaką należy nadać ciału poziomo tuż przy powierzchni planety (z pominięciem oporu powietrza), aby weszło na orbitę kołową wokół tej planety ($r = R$). Wyraża się wzorem $v_I = \sqrt{\frac{GM}{R}}$, a ponieważ na powierzchni planety $g = \frac{GM}{R^2}$ (czyli $\frac{GM}{R} = gR$), można ją również bardzo wygodnie policzyć jako $v_I = \sqrt{g \cdot R}$.'
```

```derivation
title: 'Przykład – Pierwsza prędkość kosmiczna dla Ziemi'
intro: 'Obliczmy pierwszą prędkość kosmiczną $v_I$ dla Ziemi, przyjmując $g_Z \approx 9{,}81\text{ m/s}^2$ oraz promień Ziemi $R_Z \approx 6{,}37 \cdot 10^6\text{ m}$.'
steps:
  - label: 'Krok 1 – Wybór wygodnej postaci wzoru'
    eq: 'v_I = \sqrt{g_Z \cdot R_Z}'
    op: 'Podstawiamy przyspieszenie grawitacyjne $g_Z$ i promień Ziemi $R_Z$ w jednostkach SI'
    why: 'Zamiast szukać stałej $G$ i masy Ziemi $M_Z$, wykorzystujemy równoważny wzór z $g_Z$ (ang. *gravity*) i promieniem $R_Z$ (ang. *radius*) w metrach.'
  - eq: 'v_I = \sqrt{9{,}81\,\frac{\text{m}}{\text{s}^2} \cdot 6{,}37 \cdot 10^6\text{ m}}'
    op: 'Mnożymy liczby i jednostki pod pierwiastkiem'
    why: 'Iloczyn $9{,}81 \cdot 6{,}37 \approx 62{,}49$, co w notacji naukowej daje $6{,}249 \cdot 10^7$, a w jednostkach otrzymujemy $\frac{\text{m}^2}{\text{s}^2}$.'
  - eq: 'v_I \approx \sqrt{6{,}249 \cdot 10^7\,\frac{\text{m}^2}{\text{s}^2}}'
    op: 'Wyciągamy pierwiastek z liczby i z jednostki'
    why: 'Pierwiastek z $\frac{\text{m}^2}{\text{s}^2}$ daje bezpośrednio jednostkę prędkości $\text{m/s}$.'
  - label: 'Krok 2 – Przeliczenie na kilometry na sekundę'
    eq: 'v_I \approx 7\,905\,\frac{\text{m}}{\text{s}}'
    op: 'Dzielimy przez $1\,000$ i zaokrąglamy do dwóch cyfr znaczących'
    why: 'Prędkości kosmiczne podaje się zazwyczaj w $\text{km/s}$ ($1\text{ km} = 1\,000\text{ m}$).'
  - eq: 'v_I \approx 7{,}9\,\frac{\text{km}}{\text{s}}'
result: 'Pierwsza prędkość kosmiczna dla Ziemi wynosi około $7{,}9\text{ km/s}$ – to aż ok. **$28\,400\text{ km/h}$**, czyli ponad dwudziestokrotność prędkości dźwięku! Żaden zwykły samolot nie zbliża się nawet do jednej dziesiątej tej prędkości; dlatego wyniesienie satelity na orbitę wymaga potężnych wielostopniowych rakiet.'
```

```callout
kind: uwaga
title: 'Najczęstsza pułapka rachunkowa: $r = R + h$!'
text: 'W treści zadań prawie zawsze podana jest **wysokość $h$ nad powierzchnią planety** (np. $400\text{ km}$), a NIE promień orbity $r$. Promień orbity we wzorach $v = \sqrt{\frac{GM}{r}}$ oraz $T = \frac{2\pi r}{v}$ mierzymy ZAWSZE od **środka planety**! Zanim podstawisz cokolwiek do wzoru, dodaj promień planety: $r = R + h$ i zamień kilometry na metry!'
```

```callout
kind: ciekawostka
title: A co, jeśli wystrzelimy rakietę jeszcze szybciej?
text: 'Jeśli na powierzchni Ziemi rozpędzimy sondę szybciej niż $7{,}9\text{ km/s}$, jej orbita rozciągnie się w coraz dłuższą elipsę. Gdy osiągnie **drugą prędkość kosmiczną** (*escape velocity*, $v_{II} = \sqrt{2} \cdot v_I$, dla Ziemi ok. $11{,}2\text{ km/s}$), nie zawróci już ku Ziemi – ucieknie z ziemskiej studni grawitacyjnej na zawsze, jak sondy wysyłane w stronę Marsa czy Jowisza!'
```

## Nie każda orbita jest taka sama: LEO kontra orbita geostacjonarna

Dziś wokół Ziemi krążą tysiące satelitów. Inżynierowie dobierają ich wysokość $h$ zależnie od tego, jaką pracę mają wykonywać – bo wysokość jednocześnie narzuca prędkość $v$ i okres obiegu $T = \frac{2\pi r}{v}$!

| typ orbity | angielska nazwa | wysokość $h$ nad Ziemią | prędkość $v$ | czas jednego obiegu $T$ | główne zastosowania i przykłady |
|---|---|---|---|---|---|
| **niska orbita (LEO)** | *Low Earth Orbit* | ok. $200\text{–}2000\text{ km}$ | ok. $6{,}9\text{–}7{,}8\text{ km/s}$ | ok. $88\text{–}127\text{ min}$ | Międzynarodowa Stacja Kosmiczna ISS ($h \approx 400\text{ km}$), Teleskop Hubble'a, satelity fotografujące Ziemię, konstelacje internetowe Starlink ($h \approx 550\text{ km}$) |
| **średnia orbita (MEO)** | *Medium Earth Orbit* | ok. $2000\text{–}35\,000\text{ km}$ | ok. $3{,}1\text{–}6{,}9\text{ km/s}$ | ok. $2\text{–}24\text{ h}$ | satelity nawigacyjne GPS ($h \approx 20\,200\text{ km}$, $T \approx 12\text{ h}$) oraz europejski system Galileo ($h \approx 23\,200\text{ km}$) |
| **orbita geostacjonarna (GEO)** | *Geostationary Orbit* | ok. $35\,800\text{ km}$ ($35\,786\text{ km}$ nad równikiem!) | ok. $3{,}07\text{ km/s}$ | dokładnie $23\text{ h } 56\text{ min}$ (doba gwiazdowa) | satelity telewizyjne i meteorologiczne (np. Meteosat) – „wiszą” stale nad tym samym punktem równika |

**Dlaczego orbita geostacjonarna (*geostationary orbit*) jest tak wyjątkowa?**
Jeżeli umieścimy satelitę dokładnie nad **równikiem**, w kierunku zgodnym z obrotem Ziemi (z zachodu na wschód), na ściśle określonej wysokości $h \approx 35\,786\text{ km}$ (czyli $r \approx 42\,164\text{ km}$), to jego okres obiegu wyniesie dokładnie tyle, ile trwa jeden pełny obrót Ziemi wokół własnej osi (ok. $23\text{ h } 56\text{ min}$ – tyle trwa **doba gwiazdowa**; doba słoneczna trwa $24\text{ h}$, bo Ziemia dodatkowo przesuwa się po orbicie wokół Słońca). Z perspektywy obserwatora na Ziemi satelita „stoi” w jednym, niezmiennym punkcie nieba przez całą dobę! Właśnie dlatego talerz anteny telewizji satelitarnej na balkonie przykręca się raz na sztywno – nie musi śledzić uciekającego satelity.

Dlaczego w takim razie nie wrzucimy wszystkich satelitów (w tym internetu) na orbitę geostacjonarną? Bo $35\,800\text{ km}$ to strasznie daleko! Sygnał radiowy lecący w górę i z powrotem przebywa ponad $71\,000\text{ km}$, co wprowadza odczuwalne opóźnienie (prawie ćwierć sekundy – zabójcze dla rozmów wideo i gier), a zdjęcia z tej odległości nie mają dużej ostrości. Stąd pomysł na satelity na niskiej orbicie **LEO** (jak Starlink): są ponad $60\text{ razy}$ bliżej, mają minimalne opóźnienia, ale pędzą tak szybko, że przelatują nad horyzontem w kilka minut – trzeba ich więc wysłać tysiące, by jeden przekazywał pałeczkę następnemu!

## Przykład rozwiązany: jak szybko pędzi Międzynarodowa Stacja Kosmiczna?

```derivation
title: 'Przykład rozwiązany – Prędkość i okres obiegu stacji ISS'
intro: 'Międzynarodowa Stacja Kosmiczna (ISS) krąży wokół Ziemi na średniej wysokości $h = 400\text{ km}$. Obliczmy jej prędkość orbitalną $v$ oraz czas jednego pełnego okrążenia Ziemi $T$. Dane: $G = 6{,}67 \cdot 10^{-11}\,\frac{\text{N}\cdot\text{m}^2}{\text{kg}^2}$, $M_Z = 5{,}97 \cdot 10^{24}\text{ kg}$, $R_Z = 6\,370\text{ km}$.'
steps:
  - label: 'Krok 1 – Promień orbity w metrach'
    eq: 'r = R_Z + h'
    op: 'Dodajemy promień Ziemi $R_Z = 6\,370\text{ km}$ i wysokość $h = 400\text{ km}$'
    why: 'Pamiętamy o najczęstszej pułapce: promień orbity $r$ (ang. *radius*) mierzymy zawsze od środka Ziemi, a nie od jej powierzchni ($h$ od ang. *height*).'
  - eq: 'r = 6\,370\text{ km} + 400\text{ km}'
    op: 'Sumujemy i przeliczamy kilometry na metry'
    why: 'Stała grawitacji $G$ zawiera metry, więc $6\,770\text{ km}$ zamieniamy na jednostki układu SI ($1\text{ km} = 10^3\text{ m}$).'
  - eq: 'r = 6{,}77 \cdot 10^6\text{ m}'
    op: 'Przechodzimy do wzoru na prędkość orbitalną'
    why: 'Wszystkie wielkości są już w podstawowych jednostkach układu SI.'
  - label: 'Krok 2 – Prędkość orbitalna stacji ISS'
    eq: 'v = \sqrt{\frac{G \cdot M_Z}{r}}'
    op: 'Podstawiamy $G$, $M_Z$ oraz wyznaczony promień orbity $r$'
    why: 'Prędkość orbitalna $v$ (ang. *velocity*) zależy wyłącznie od masy Ziemi $M_Z$ i promienia orbity $r$ – nie zależy od masy samej stacji.'
  - eq: 'v = \sqrt{\frac{6{,}67 \cdot 10^{-11}\,\frac{\text{N}\cdot\text{m}^2}{\text{kg}^2} \cdot 5{,}97 \cdot 10^{24}\text{ kg}}{6{,}77 \cdot 10^6\text{ m}}}'
    op: 'Obliczamy wartość wyrażenia pod pierwiastkiem'
    why: 'Ponieważ $1\text{ N} = 1\,\frac{\text{kg}\cdot\text{m}}{\text{s}^2}$, po skróceniu kilogramów i metrów pod pierwiastkiem zostaje dokładnie $\frac{\text{m}^2}{\text{s}^2}$.'
  - eq: 'v \approx \sqrt{5{,}882 \cdot 10^7\,\frac{\text{m}^2}{\text{s}^2}}'
    op: 'Wyciągamy pierwiastek kwadratowy'
    why: 'Otrzymujemy prędkość w metrach na sekundę.'
  - eq: 'v \approx 7\,669\,\frac{\text{m}}{\text{s}}'
    note: 'Po zamianie na kilometry na sekundę: $v \approx 7{,}67\text{ km/s}$.'
    op: 'Obliczamy okres jednego pełnego obiegu $T$'
    why: 'W czasie jednego okresu $T$ (ang. *time* / *orbital period*) stacja pokonuje pełny obwód okręgu $2\pi r$ ze stałą szybkością $v$.'
  - label: 'Krok 3 – Okres jednego pełnego obiegu'
    eq: 'T = \frac{2\pi r}{v}'
    op: 'Podstawiamy $r = 6{,}77 \cdot 10^6\text{ m}$ oraz $v \approx 7\,669\text{ m/s}$'
    why: 'Metry skracają się w liczniku i mianowniku, więc okres obiegu otrzymamy w sekundach.'
  - eq: 'T \approx \frac{2 \cdot 3{,}1416 \cdot 6{,}77 \cdot 10^6\text{ m}}{7\,669\text{ m/s}}'
    op: 'Wykonujemy mnożenie w liczniku i dzielenie'
    why: 'Obwód orbity wynosi ok. $4{,}254 \cdot 10^7\text{ m}$, a po podzieleniu przez prędkość otrzymujemy czas w sekundach.'
  - eq: 'T \approx 5\,547\text{ s}'
    op: 'Przeliczamy sekundy na minuty (dzielimy przez $60$)'
    why: 'Minuty lepiej oddają czas jednego okrążenia Ziemi na niskiej orbicie.'
  - eq: 'T \approx 92{,}4\text{ min}'
result: 'Stacja ISS pędzi z prędkością ok. $7{,}67\text{ km/s}$, a jedno pełne okrążenie Ziemi zajmuje jej zaledwie ok. $92{,}4\text{ min}$ (półtorej godziny)! W ciągu jednej ziemskiej doby astronauci na pokładzie widzą aż **15–16 wschodów i zachodów Słońca**!'
```

## Zadania z rozwiązaniem

```reveal
title: 'Zadanie 1: Satelita na wysokości równej promieniowi Ziemi'
prompt: 'Satelita naukowy krąży po orbicie kołowej na wysokości $h = R_Z$ nad powierzchnią Ziemi. Wiedząc, że pierwsza prędkość kosmiczna dla Ziemi wynosi $v_I \approx 7{,}91\text{ km/s}$, oblicz prędkość orbitalną tego satelity bez używania masy Ziemi i stałej $G$.'
hint: 'Wyznacz promień orbity $r = R_Z + h$ i podstaw go do wzoru $v = \sqrt{\frac{GM_Z}{r}}$, a potem wyłącz $\sqrt{\frac{GM_Z}{R_Z}} = v_I$.'
steps:
  - label: 'Krok 1 – Wyznaczenie promienia orbity'
    eq: 'r = R_Z + h'
    op: 'Podstawiamy wysokość $h = R_Z$'
    why: 'Promień orbity $r$ (ang. *radius*) mierzymy zawsze od środka Ziemi, więc dodajemy promień Ziemi $R_Z$ do wysokości $h$ (ang. *height*) nad powierzchnią.'
  - eq: 'r = R_Z + R_Z'
    op: 'Dodajemy wyrazy podobne'
    why: 'Satelita znajduje się w odległości dwukrotnie większej od środka Ziemi niż powierzchnia planety.'
  - eq: 'r = 2R_Z'
    op: 'Podstawiamy $r = 2R_Z$ do wzoru na prędkość orbitalną $v = \sqrt{\frac{GM_Z}{r}}$'
    why: 'Zależność od $r$ pozwoli powiązać szukaną prędkość $v$ z pierwszą prędkością kosmiczną $v_I$.'
  - label: 'Krok 2 – Powiązanie z pierwszą prędkością kosmiczną'
    eq: 'v = \sqrt{\frac{GM_Z}{2R_Z}}'
    op: 'Wyłączamy czynnik $\frac{1}{\sqrt{2}}$ przed pierwiastek'
    why: 'Korzystamy z własności pierwiastka z iloczynu, aby wydzielić wyrażenie $\sqrt{\frac{GM_Z}{R_Z}}$, które jest dokładnie pierwszą prędkością kosmiczną $v_I$.'
  - eq: 'v = \frac{1}{\sqrt{2}} \cdot \sqrt{\frac{GM_Z}{R_Z}}'
    op: 'Zastępujemy $\sqrt{\frac{GM_Z}{R_Z}}$ symbolem $v_I$'
    why: 'Dzięki temu nie potrzebujemy ani stałej grawitacji $G$, ani masy Ziemi $M_Z$.'
  - eq: 'v = \frac{v_I}{\sqrt{2}}'
    op: 'Podstawiamy $v_I \approx 7{,}91\text{ km/s}$ oraz $\sqrt{2} \approx 1{,}414$'
    why: 'Ponieważ $\sqrt{2}$ jest bezwymiarowe, wynik od razu otrzymamy w $\text{km/s}$.'
  - label: 'Krok 3 – Obliczenie liczbowe'
    eq: 'v \approx \frac{7{,}91\text{ km/s}}{1{,}414}'
    op: 'Wykonujemy dzielenie'
    why: 'Otrzymujemy szukaną prędkość orbitalną satelity.'
  - eq: 'v \approx 5{,}59\text{ km/s}'
result: 'Prędkość orbitalna satelity wynosi ok. $5{,}59\text{ km/s}$ – na wysokości równej promieniowi Ziemi satelita porusza się o ok. $29\%$ wolniej niż tuż przy powierzchni!'
```

```reveal
title: 'Zadanie 2: Pierwsza prędkość kosmiczna na Księżycu'
prompt: 'Przyspieszenie grawitacyjne na powierzchni Księżyca wynosi $g_K \approx 1{,}62\text{ m/s}^2$, a jego promień to $R_K \approx 1{,}74 \cdot 10^6\text{ m}$. Oblicz pierwszą prędkość kosmiczną dla Księżyca i wyjaśnij, dlaczego lądownik misji Apollo mógł wystartować z Księżyca z powrotem na orbitę za pomocą stosunkowo niewielkiego silnika.'
hint: 'Użyj wygodnej postaci wzoru $v_{I,K} = \sqrt{g_K \cdot R_K}$.'
steps:
  - label: 'Krok 1 – Wzór na pierwszą prędkość kosmiczną Księżyca'
    eq: 'v_{I,K} = \sqrt{g_K \cdot R_K}'
    op: 'Podstawiamy $g_K = 1{,}62\text{ m/s}^2$ i $R_K = 1{,}74 \cdot 10^6\text{ m}$'
    why: 'Obie dane są podane w podstawowych jednostkach SI ($\text{m/s}^2$ i $\text{m}$), gdzie $g$ oznacza przyspieszenie grawitacyjne (ang. *gravity*), a $R$ promień (ang. *radius*).'
  - eq: 'v_{I,K} = \sqrt{1{,}62\text{ m/s}^2 \cdot 1{,}74 \cdot 10^6\text{ m}}'
    op: 'Mnożymy liczby oraz jednostki pod pierwiastkiem'
    why: 'Iloczyn $1{,}62 \cdot 1{,}74 = 2{,}8188$, a iloczyn jednostek $\text{m/s}^2 \cdot \text{m}$ daje $\text{m}^2/\text{s}^2$.'
  - eq: 'v_{I,K} = \sqrt{2{,}8188 \cdot 10^6\text{ m}^2/\text{s}^2}'
    op: 'Wyciągamy pierwiastek kwadratowy'
    why: 'Pierwiastek z $10^6$ to $10^3$, a $\sqrt{2{,}8188} \approx 1{,}679$; z jednostek otrzymujemy $\text{m/s}$.'
  - label: 'Krok 2 – Przeliczenie na kilometry na sekundę'
    eq: 'v_{I,K} \approx 1\,679\text{ m/s}'
    op: 'Dzielimy przez $1\,000$ i zaokrąglamy do dwóch miejsc po przecinku'
    why: 'Zapis w $\text{km/s}$ ułatwia bezpośrednie porównanie z pierwszą prędkością kosmiczną dla Ziemi ($7{,}9\text{ km/s}$).'
  - eq: 'v_{I,K} \approx 1{,}68\text{ km/s}'
result: 'Pierwsza prędkość kosmiczna dla Księżyca wynosi ok. $1{,}68\text{ km/s}$ – niemal pięć razy mniej niż na Ziemi ($7{,}9\text{ km/s}$), a do tego Księżyc nie ma atmosfery stawiającej opór! Dlatego powrót z Księżyca na orbitę wymagał wielokrotnie mniej paliwa niż start gigantycznej rakiety Saturn V z Ziemi.'
```

## Ułóż w kolejności i utrwal pojęcia

```order
task: 'Ułóż obiekty krążące wokół Ziemi od NAJMNIEJSZEJ do NAJWIĘKSZEJ prędkości orbitalnej (pamiętaj, jak prędkość zależy od wysokości!).'
items:
  - 'Księżyc (odległość ok. $384\,000\text{ km}$, $v \approx 1{,}0\text{ km/s}$)'
  - 'Satelita geostacjonarny (wysokość ok. $35\,800\text{ km}$, $v \approx 3{,}1\text{ km/s}$)'
  - 'Satelita nawigacyjny GPS (wysokość ok. $20\,200\text{ km}$, $v \approx 3{,}9\text{ km/s}$)'
  - 'Satelita internetowy Starlink (wysokość ok. $550\text{ km}$, $v \approx 7{,}6\text{ km/s}$)'
  - 'Międzynarodowa Stacja Kosmiczna ISS (wysokość ok. $400\text{ km}$, $v \approx 7{,}7\text{ km/s}$)'
```

```flashcards
title: Słowniczek polsko-angielski – ruch orbitalny
cards:
  - { front: 'Prędkość orbitalna ($v$)', back: '*Orbital velocity*: $v = \sqrt{\frac{GM}{r}}$ – nie zależy od masy satelity i maleje wraz ze wzrostem promienia $r$' }
  - { front: 'Pierwsza prędkość kosmiczna ($v_I$)', back: '*First cosmic velocity*: $v_I = \sqrt{\frac{GM}{R}}$ (równoważnie $v_I = \sqrt{gR}$); dla Ziemi ok. $7{,}9\text{ km/s}$' }
  - { front: 'Druga prędkość kosmiczna ($v_{II}$)', back: '*Escape velocity*: $v_{II} = \sqrt{2}\,v_I$; dla Ziemi ok. $11{,}2\text{ km/s}$ – prędkość ucieczki od planety' }
  - { front: 'Siła dośrodkowa ($F_d$)', back: '*Centripetal force*: $F_d = \frac{mv^2}{r}$ – na orbicie jej rolę pełni siła grawitacji' }
  - { front: 'Niska orbita okołoziemska (LEO)', back: '*Low Earth Orbit* – wysokość $200\text{–}2000\text{ km}$, np. stacja ISS i satelity Starlink' }
  - { front: 'Orbita geostacjonarna (GEO)', back: '*Geostationary orbit* – wysokość ok. $35\,800\text{ km}$ nad równikiem, okres równy dobie gwiazdowej ($23\text{ h } 56\text{ min}$)' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Co utrzymuje satelitę na kołowej orbicie wokół Ziemi i nie pozwala mu odlecieć po linii prostej w przestrzeń kosmiczną?'
    options:
      - text: 'Siła grawitacji Ziemi, która pełni rolę siły dośrodkowej i nieustannie zakrzywia tor lotu satelity.'
        correct: true
      - text: 'Ciągła praca silników rakietowych satelity popychających go do przodu.'
        feedback: 'W próżni na orbicie satelita porusza się bezwładnie i nie potrzebuje stale włączonych silników (wykonuje tylko sporadyczne korekty orbity).'
      - text: 'Równowaga siły grawitacji i siły odśrodkowej – siła wypadkowa działająca na satelitę wynosi zero.'
        feedback: 'Gdyby siła wypadkowa wynosiła zero, satelita z I zasady Newtona poleciałby po linii prostej! W układzie inercjalnym działa na niego niezrównoważona siła grawitacji skierowana do środka Ziemi.'
  - question: 'Satelita A ma masę $100\text{ kg}$, a satelita B ma masę $4000\text{ kg}$. Oba krążą wokół Ziemi po kołowych orbitach na tej samej wysokości $h = 600\text{ km}$. Porównaj ich prędkości orbitalne:'
    options:
      - text: 'Obie prędkości są dokładnie takie same, bo masa satelity skraca się we wzorze $v = \sqrt{\frac{GM}{r}}$.'
        correct: true
      - text: 'Satelita B musi lecieć szybciej, bo Ziemia przyciąga go $40\text{ razy}$ mocniej.'
        feedback: 'Ziemia przyciąga go $40\text{ razy}$ mocniej, ale satelita B potrzebuje też dokładnie $40\text{ razy}$ większej siły dośrodkowej ($F_d = \frac{mv^2}{r}$), żeby zakręcać po tym samym okręgu! Masa $m$ skraca się całkowicie.'
      - text: 'Satelita A leci szybciej, bo jest lżejszy.'
        feedback: 'W próżni ruch orbitalny pod wpływem samej grawitacji nie zależy od masy satelity.'
  - question: 'Jeśli promień kołowej orbity satelity zwiększymy $4\text{ razy}$, to jego prędkość orbitalna:'
    options:
      - text: 'zmaleje $2\text{ razy}$.'
        correct: true
      - text: 'zmaleje $4\text{ razy}$.'
        feedback: 'Promień $r$ znajduje się pod znakiem pierwiastka kwadratowego: $v = \sqrt{\frac{GM}{r}}$, a $\sqrt{4} = 2$.'
      - text: 'wzrośnie $2\text{ razy}$.'
        feedback: 'Im większy promień $r$, tym słabsza grawitacja i tym mniejsza prędkość orbitalna!'
      - text: 'zmaleje $16\text{ razy}$.'
        feedback: 'Siła grawitacji maleje $16\text{ razy}$, ale prędkość orbitalna zależy od $\frac{1}{\sqrt{r}}$, czyli maleje tylko $2\text{ razy}$.'
  - question: 'Który warunek MUSI spełnić satelita, aby pozostać pozornie nieruchomy nad jednym punktem Ziemi (orbita geostacjonarna)?'
    options:
      - text: 'Musi krążyć dokładnie nad równikiem (z zachodu na wschód) na wysokości ok. $35\,800\text{ km}$, z okresem równym okresowi obrotu Ziemi.'
        correct: true
      - text: 'Może krążyć nad dowolnym miastem (np. bezpośrednio nad Warszawą), byle jego okres obiegu wynosił $24\text{ godziny}$.'
        feedback: 'Środek każdej orbity musi pokrywać się ze środkiem Ziemi! Gdyby orbita przechodziła nad Warszawą ($52^\circ\text{ N}$), musiałaby też zahaczać o $52^\circ\text{ S}$ – satelita wędrowałby więc stale w górę i w dół na niebie.'
      - text: 'Musi znajdować się tak daleko, gdzie grawitacja Ziemi jest już równa zeru.'
        feedback: 'Na orbicie geostacjonarnej grawitacja wcale nie wynosi zero – to właśnie ona zawraca satelitę po okręgu!'
    explanation: 'Płaszczyzna każdej orbity przechodzi przez środek Ziemi. Jedyną płaszczyzną stale pokrywającą się z ruchem punktu na powierzchni obracającej się Ziemi jest płaszczyzna równika.'
```

## Podsumowanie

- **Satelita na orbicie nieustannie spada** w stronę planety, lecz porusza się poziomo tak szybko, że krzywizna planety „ucieka” pod nim w tym samym tempie (eksperyment myślowy z **armatą Newtona**).
- Rolę **siły dośrodkowej** na orbicie kołowej pełni **siła grawitacji**: $\frac{mv^2}{r} = G\frac{Mm}{r^2}$, co daje wzór na **prędkość orbitalną** $v = \sqrt{\frac{GM}{r}}$.
- Prędkość orbitalna **nie zależy od masy satelity** i **maleje** wraz ze wzrostem odległości $r$ od środka planety (pamiętaj zawsze: $r = R + h$!).
- **Pierwsza prędkość kosmiczna** $v_I = \sqrt{\frac{GM}{R}}$ (czyli $v_I = \sqrt{gR}$) to prędkość orbitalna tuż nad powierzchnią planety – dla Ziemi wynosi około **$7{,}9\text{ km/s}$**.
- Satelity na **niskiej orbicie (LEO)** – jak ISS czy Starlink – krążą szybko (ok. $90\text{ min}$), a satelity na **orbicie geostacjonarnej (GEO)** ok. $35\,800\text{ km}$ nad równikiem dotrzymują kroku obrotowi Ziemi i „wiszą” stale nad jednym punktem.
