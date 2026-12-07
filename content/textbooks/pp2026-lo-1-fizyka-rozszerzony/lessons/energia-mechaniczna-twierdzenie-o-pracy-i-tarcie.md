---
title: 'Twierdzenie o pracy i energii kinetycznej oraz zasada zachowania energii z oporami ruchu'
requirements: ["II.20", "II.21"]
minutes: 50
status: recenzja
goals:
  - wyprowadzisz twierdzenie o pracy i energii kinetycznej z drugiej zasady dynamiki Newtona i zastosujesz je w zadaniach z siłami stałymi oraz oporami ruchu,
  - rozróżnisz siły zachowawcze od sił niezachowawczych i wyjaśnisz rolę energii potencjalnej oraz energii rozproszonej,
  - ułożysz poprawny bilans energii mechanicznej z tarciem bez błędów znakowych i obliczysz sprawność równi pochyłej jako maszyny prostej,
  - połączysz zasadę zachowania energii z dynamiką ruchu po okręgu w analizie pętli pionowej.
keywords:
  - twierdzenie o pracy i energii kinetycznej
  - praca siły wypadkowej
  - zasada zachowania energii mechanicznej
  - siły zachowawcze
  - siły niezachowawcze
  - praca siły tarcia
  - energia rozproszona
  - pętla pionowa
  - sprawność równi pochyłej
---

## Dlaczego metoda energetyczna wygrywa na zakrzywionym torze?

Wyobraź sobie wagonik kolejki górskiej zjeżdżający z pierwszego wzniesienia po falistym, zakrzywionym torze. Gdyby trzeba było wyznaczyć wartość jego prędkości na dnie doliny wyłącznie z drugiej zasady dynamiki Newtona ($\vec{a} = \frac{\vec{F}_{\text{wyp}}}{m}$), rachunek natychmiast stałby się niezwykle trudny: w każdym punkcie zjazdu zmienia się kąt nachylenia toru, zmienia się składowa ciężaru styczna do toru, a siła reakcji szyn zależy dodatkowo od krzywizny łuku.

Metoda energetyczna omija całą złożoność kształtu toru. Zamiast śledzić wektor przyspieszenia $\vec{a}$ ułamek sekundy po ułamku sekundy, porównujemy jedynie **stan początkowy** ze **stanem końcowym** oraz sprawdzamy, jaką pracę wykonały po drodze opory ruchu. W tej lekcji zbudujemy ścisły most łączący drugą zasadę dynamiki z bilansem energii, nauczymy się bezbłędnie dopisywać pracę tarcia, a na koniec rozwiążemy klasyczny problem maturalny z pionową pętlą.

```recap
title: Zanim zaczniesz – przypomnij sobie fundamenty pracy, energii i równi
prompt: Jeśli potrzebujesz odświeżyć definicje energii kinetycznej, potencjalnej, znaku pracy albo sił na równi pochyłej, rozwiń właściwą kartę.
tabs:
  - label: Formy energii i jej zachowanie
    text: 'Energia nie powstaje z niczego i nie znika – zmienia jedynie postać (na przykład z potencjalnej w kinetyczną albo w energię wewnętrzną przy tarciu). W układzie izolowanym całkowita energia wszystkich form pozostaje stała.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-ii-1
    linkLabel: Otwórz lekcję o formach energii
  - label: Energia kinetyczna i potencjalna
    text: 'Dla ciała o masie $m$ poruszającego się z prędkością o wartości $v$ na wysokości $h$ nad przyjętym poziomem odniesienia energia kinetyczna wynosi $E_k = \frac{1}{2}mv^2$, a energia potencjalna grawitacji (w jednorodnym polu przy powierzchni Ziemi) wynosi $E_p = mgh$. Jednostką obu energii jest dżul ($1\ \text{J} = 1\ \text{N}\cdot\text{m}$).'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-ii-2
    linkLabel: Otwórz lekcję o energii kinetycznej i potencjalnej
  - label: Praca siły stałej i znak pracy
    text: 'Stała siła $\vec{F}$ działająca na ciało podczas prostoliniowego przemieszczenia $\Delta\vec{r}$ (o wartości $s$) pod kątem $\alpha$ między wektorami $\vec{F}$ i $\Delta\vec{r}$ wykonuje pracę $W = F \cdot s \cdot \cos\alpha$. Gdy $\alpha < 90^\circ$, praca jest dodatnia ($W > 0$); gdy $\alpha = 90^\circ$, praca jest równa zeru; gdy $\alpha > 90^\circ$ (na przykład dla tarcia kinetycznego przy ślizganiu się po nieruchomym podłożu $\alpha = 180^\circ$), praca jest ujemna ($W < 0$).'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/praca-moc-i-pole-pod-wykresem
    linkLabel: Otwórz lekcję o pracy i mocy
  - label: Siła nacisku i tarcie na równi
    text: 'Na równi pochyłej o kącie nachylenia $\alpha$ ciężar $Q = mg$ rozkładamy na składową wzdłuż równi $Q_x = mg\sin\alpha$ oraz składową prostopadłą do równi $Q_y = mg\cos\alpha$. Gdy na ciało nie działają inne siły prostopadłe do równi, wartość siły reakcji podłoża wynosi $N = mg\cos\alpha$, a siła tarcia kinetycznego ma wartość $T_k = \mu_k N = \mu_k mg\cos\alpha$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/ruch-na-rowni-pochylej-i-pomiar-tarcia
    linkLabel: Otwórz lekcję o ruchu na równi pochyłej
```

## Twierdzenie o pracy i energii kinetycznej – most między dynamiką a energią

Zacznijmy od najprostszego modelu, który pokaże, skąd dokładnie bierze się związek między pracą a prędkością ciała. Rozważmy ciało o stałej masie $m$ traktowane jako punkt materialny w układzie inercjalnym, które porusza się po linii prostej wzdłuż osi $Ox$ pod działaniem stałej siły wypadkowej $\vec{F}_{\text{wyp}}$ o kierunku osi $Ox$. Na odcinku przemieszczenia o składowej $\Delta x$ prędkość ciała zmienia składową od $v_{1x}$ do $v_{2x}$ ze stałym przyspieszeniem o składowej $a_x$.

Wyprowadźmy wzór łączący pracę siły wypadkowej $W_{\text{wyp}}$ ze zmianą energii kinetycznej $\Delta E_k$ bez żadnego skrótu myślowego.

```derivation
title: Wyprowadzenie twierdzenia o pracy i energii kinetycznej
intro: 'Dane w modelu: ciało o stałej masie $m$ w układzie inercjalnym porusza się prostoliniowo wzdłuż osi $Ox$ ze stałą składową siły wypadkowej $F_{\text{wyp},x}$ na przemieszczeniu $\Delta x$, zmieniając składową prędkości od $v_{1x}$ do $v_{2x}$.'
task: 'W_{\text{wyp}} = \Delta E_k'
idea: 'Wyrażamy siłę wypadkową $F_{\text{wyp},x}$ przez masę i przyspieszenie z drugiej zasady dynamiki, a iloczyn $a_x \Delta x$ zastępujemy różnicą kwadratów prędkości ze wzoru kinematycznego bez czasu.'
steps:
  - text: 'Praca stałej siły wypadkowej działającej wzdłuż osi $Ox$ równa się iloczynowi jej składowej $F_{\text{wyp},x}$ i składowej przemieszczenia $\Delta x$ (taki zapis automatycznie uwzględnia znak: dodatni dla zgodnych zwrotów i ujemny dla przeciwnych).'
    eq: 'W_{\text{wyp}} = F_{\text{wyp},x} \cdot \Delta x'
    op: 'Zastępujemy $F_{\text{wyp},x}$ wyrażeniem $m a_x$ z drugiej zasady dynamiki Newtona'
    why: 'W układzie inercjalnym siła wypadkowa działająca na ciało o stałej masie $m$ spełnia zależność $F_{\text{wyp},x} = m a_x$.'
  - eq: 'W_{\text{wyp}} = m \cdot a_x \cdot \Delta x'
    op: 'Wyznaczamy iloczyn $a_x \cdot \Delta x$ z kinematycznego wzoru bez czasu $v_{2x}^2 - v_{1x}^2 = 2 a_x \Delta x$'
    why: 'W ruchu prostoliniowym jednostajnie zmiennym zachodzi zależność kinematyczna $v_{2x}^2 - v_{1x}^2 = 2 a_x \Delta x$. Dzieląc obie strony tej równości przez $2$, otrzymujemy $a_x \Delta x = \frac{v_{2x}^2 - v_{1x}^2}{2}$.'
  - eq: 'W_{\text{wyp}} = m \cdot \frac{v_{2x}^2 - v_{1x}^2}{2}'
    op: 'Rozbijamy ułamek na różnicę dwóch składników i zauważamy, że $v_{1x}^2 = v_1^2$ oraz $v_{2x}^2 = v_2^2$'
    why: 'W ruchu prostoliniowym wzdłuż osi $Ox$ kwadrat składowej prędkości jest równy kwadratowi wartości prędkości (znak minus znika po podniesieniu do kwadratu).'
  - eq: 'W_{\text{wyp}} = \frac{1}{2} m v_2^2 - \frac{1}{2} m v_1^2'
    op: 'Identyfikujemy oba składniki jako końcową i początkową energię kinetyczną ciała'
    why: 'Z definicji $E_{k,2} = \frac{1}{2}mv_2^2$ i $E_{k,1} = \frac{1}{2}mv_1^2$, a różnica $E_{k,2} - E_{k,1}$ oznacza przyrost (zmianę) energii kinetycznej $\Delta E_k$.'
final: 'W_{\text{wyp}} = E_{k,2} - E_{k,1} = \Delta E_k'
result: 'Sprawdzenie jednostek: $[W_{\text{wyp}}] = \text{N}\cdot\text{m} = \frac{\text{kg}\cdot\text{m}}{\text{s}^2}\cdot\text{m} = \text{kg}\cdot\frac{\text{m}^2}{\text{s}^2} = \text{J}$, dokładnie tyle samo co jednostka $\frac{1}{2}mv^2$.'
```

```callout
kind: definicja
title: Twierdzenie o pracy i energii kinetycznej
text: |
  W układzie inercjalnym praca wykonana przez **siłę wypadkową** (czyli algebraiczna suma prac wszystkich sił działających na ciało traktowane jako punkt materialny) jest równa zmianie jego energii kinetycznej:

  $$
  W_{\text{wyp}} = \sum_i W_i = \Delta E_k = E_{k,2} - E_{k,1} = \frac{1}{2} m v_2^2 - \frac{1}{2} m v_1^2
  $$

  - Gdy $W_{\text{wyp}} > 0$, energia kinetyczna rośnie – końcowa wartość prędkości jest większa od początkowej ($v_2 > v_1$).
  - Gdy $W_{\text{wyp}} < 0$, energia kinetyczna maleje – końcowa wartość prędkości jest mniejsza od początkowej ($v_2 < v_1$).
  - Gdy $W_{\text{wyp}} = 0$, energia kinetyczna nie ulega zmianie ($v_2 = v_1$) – na przykład w ruchu jednostajnym prostoliniowym albo w ruchu jednostajnym po okręgu, gdzie siła dośrodkowa jest stale prostopadła do wektora prędkości $\vec{v}$.
```

```callout
kind: uwaga
title: Twierdzenie o pracy i energii kinetycznej działa ZAWSZE – również z tarciem i przy sile zmiennej!
text: 'Powyższe wyprowadzenie wykonaliśmy dla stałej siły na prostej, ale po podzieleniu dowolnego krzywoliniowego toru na bardzo krótkie odcinki prostoliniowe (na których siła jest niemal stała) otrzymujemy dokładnie tę samą równość $W_{\text{wyp}} = \Delta E_k$. Obowiązuje ona dla punktu materialnego w układzie inercjalnym przy **sile zmiennej**, na **zakrzywionym torze** i wtedy, **gdy działa tarcie lub opór powietrza** – pod warunkiem, że po lewej stronie zsumujesz prace **wszystkich** sił przyłożonych do ciała!'
```

## Siły zachowawcze i siły niezachowawcze

Zauważ, że wśród sił działających na poruszające się ciało istnieją dwie zasadniczo różne grupy. Wyobraź sobie skrzynię przenoszoną z podłogi na stół o wysokości $h$: możesz podnieść ją pionowo w górę albo wciągnąć po długiej, pochyłej rampie.

- **Praca siły grawitacji $\vec{Q}$** w obu przypadkach wynosi dokładnie $W_g = -mgh$! Zależy wyłącznie od różnicy wysokości $h_1 - h_2$, a **nie zależy od kształtu ani długości toru**. Gdyby skrzynia wróciła na podłogę (tor zamknięty), całkowita praca grawitacji wyniosłaby zero: $-mgh + mgh = 0$. Takie siły nazywamy **siłami zachowawczymi** (obok siły grawitacji należą do nich siła sprężystości idealnej sprężyny oraz siła elektrostatyczna).
- **Praca siły tarcia kinetycznego $\vec{T}_k$** zachowuje się zupełnie inaczej. Podczas ślizgania się po nieruchomej powierzchni wektor $\vec{T}_k$ jest w każdym punkcie skierowany dokładnie przeciwnie do wektora prędkości $\vec{v}$ ($\alpha = 180^\circ$, $\cos 180^\circ = -1$). Im dłuższa trasa $s$ (przy stałej wartości $T_k$), tym większa co do wartości ujemna praca tarcia $W_T = -T_k \cdot s < 0$. Nawet po powrocie do punktu startu praca tarcia **nie zeruje się** – tarcie ogrzało powierzchnię zarówno w jedną, jak i w drugą stronę! Siły o takiej własności nazywamy **siłami niezachowawczymi** (należą do nich tarcie kinetyczne, opory powietrza i wody, siła ciągu silnika, siła mięśni).

| Cecha | Siły zachowawcze | Siły niezachowawcze |
|---|---|---|
| Przykłady w mechanice | Siła grawitacji $\vec{Q}$, siła sprężystości idealnej sprężyny $\vec{F}_s$ | Siła tarcia kinetycznego $\vec{T}_k$, opór powietrza $\vec{F}_{\text{op}}$, siła silnika $\vec{F}_c$ |
| Zależność pracy od kształtu toru | Praca zależy **wyłącznie** od położenia początkowego i końcowego | Praca **zależy** od długości i przebiegu całej drogi |
| Praca na torze zamkniętym | Zawsze równa zeru ($W_{\text{zamk}} = 0$) | Zazwyczaj różna od zera (dla tarcia kinetycznego na nieruchomym podłożu zawsze $W_{\text{zamk}} < 0$) |
| Energia potencjalna | Istnieje funkcja $E_p$ spełniająca $W_{\text{zach}} = -\Delta E_p = E_{p,1} - E_{p,2}$ | Nie da się zdefiniować energii potencjalnej |

Sprawdźmy znak równości $W_{\text{zach}} = -\Delta E_p$ na przykładzie pionowo spadającej piłki: gdy piłka spada z wysokości $h_1$ na niższą wysokość $h_2 < h_1$, wektor ciężaru $\vec{Q}$ ma zwrot zgodny z przemieszczeniem, więc siła grawitacji wykonuje **dodatnią** pracę $W_g = mg(h_1 - h_2) > 0$. Jednocześnie energia potencjalna **maleje**: $\Delta E_p = mgh_2 - mgh_1 = -mg(h_1 - h_2) < 0$. Zatem istotnie $W_g = -\Delta E_p$!

Zobacz, jak w praktyce wygląda przepływ energii między formą potencjalną, kinetyczną i rozproszoną na torze kolejki górskiej – najpierw bez oporów, a potem po ich włączeniu.

```scene
model: fizyka/kolejka-energii
title: Księgowość energii na torze kolejki górskiej
caption: 'Wagonik ma masę 500 kg i rusza bez prędkości ($g = 10\ \text{m/s}^2$). Opory ruchu to w tym modelu stała siła równa wybranemu procentowi ciężaru. Tor jest w skali, wagonik powiększony, film przyspieszony.'
height: 460
params: { masa: 500, poziom: 0 }
controls:
  - { id: h, label: Wysokość startu, type: slider, min: 5, max: 20, step: 1, value: 20, unit: m }
  - { id: tarcie, label: Opory ruchu, type: slider, min: 0, max: 20, step: 1, value: 0, unit: '% ciężaru' }
  - { id: jazda, label: Jazda, type: toggle, value: false }
steps:
  - title: Zapas energii na górze
    text: 'Łańcuch wciągnął wagonik na wysokość **20 m**. Wagonik stoi, więc cała jego energia to **energia potencjalna grawitacji** – fioletowy słupek pokazuje 100 kJ. Energii kinetycznej jeszcze nie ma.'
    state: { h: 20, tarcie: 0, jazda: false }
  - title: 'Zjazd: wysokość zamienia się w ruch'
    text: 'Wagonik zjeżdża. Fioletowy słupek maleje, a błękitny – **energia kinetyczna** – rośnie dokładnie o tyle samo. Na dnie doliny cały zapas zamienił się w ruch: 100 kJ, czyli 20 m/s (72 km/h).'
    state: { h: 20, tarcie: 0, jazda: true, do: dolina }
  - title: 'Pod górę: ruch zamienia się w wysokość'
    text: 'Na szczycie 12-metrowego wzniesienia wagonik jedzie już wolniej: 60 kJ wróciło do postaci potencjalnej, 40 kJ zostało w ruchu. Energia przelewa się między dwiema formami jak pieniądze między dwoma kontami.'
    state: { h: 20, tarcie: 0, jazda: true, do: szczyt }
  - title: Suma się nie zmienia
    text: 'Po drugiej stronie wagonik zatrzymuje się na chwilę dokładnie na **poziomie startu**. Przez całą drogę limonkowy słupek ani drgnął: potencjalna + kinetyczna = 100 kJ. Tak działa **zasada zachowania energii**.'
    state: { h: 20, tarcie: 0, jazda: true, do: zwrot }
  - title: Włączamy opory ruchu
    text: 'Teraz na wagonik działają opory (tarcie, powietrze) równe 10% jego ciężaru. Na dole ma tylko 81 kJ energii kinetycznej. Brakujące **19 kJ nie zniknęło**: pomarańczowy słupek pokazuje energię **rozproszoną**, która ogrzała tor, koła i powietrze. Tor w miejscach przejazdu robi się pomarańczowy.'
    state: { h: 20, tarcie: 10, jazda: true, do: dolina }
  - title: Coraz niżej, aż do zatrzymania
    text: 'Z oporami każde wahnięcie jest niższe od poprzedniego – jak kolejne odbicia piłki. W końcu wagonik staje w drugiej dolinie. Bilans nadal się zgadza: 20 kJ zostało jako energia potencjalna (ta dolina leży 4 m wyżej), a 80 kJ rozproszyło się jako ciepło.'
    state: { h: 20, tarcie: 10, jazda: true, do: koniec, tempo: 2 }
  - title: A gdyby oporów nie było?
    text: 'Bez oporów wagonik wracałby na poziom startu i jeździł tam i z powrotem bez końca. Nie dałoby się jednak pobierać z niego energii: każdy odebrany dżul ubywałby z jego ruchu i wysokości, aż wagonik by stanął. A prawdziwych oporów nie da się wyłączyć. Teraz Ty: zmień wysokość startu i opory.'
    state: { h: 20, tarcie: 0, jazda: true, do: koniec }
parts:
  - id: wagonik
    name: Wagonik
    text: 'Ma masę 500 kg i rusza bez prędkości. Błękitna strzałka pokazuje jego prędkość: im dłuższa, tym szybciej jedzie. Gdy wagonik stoi na starcie, możesz go przeciągnąć po torze wyżej albo niżej.'
  - id: tor
    name: Tor
    text: 'Dolina, wzniesienie o wysokości 12 m, druga dolina (4 m nad pierwszą) i stroma ściana. Gdy włączysz opory ruchu, tor w miejscach przejazdu robi się pomarańczowy: tam energia mechaniczna zamienia się w ciepło.'
  - id: poziom-startu
    name: Poziom startu
    text: 'Bez oporów wagonik po drugiej stronie doliny dojeżdża dokładnie do tej linii – ani wyżej, ani niżej. Z oporami za każdym razem zatrzymuje się pod nią.'
  - id: energia-potencjalna
    name: Energia potencjalna grawitacji
    text: 'Zależy od wysokości wagonika nad dnem pierwszej doliny (fioletowa linia $h = 0$). Im wyżej wagonik, tym wyższy słupek.'
  - id: energia-kinetyczna
    name: Energia kinetyczna
    text: 'Energia ruchu. Największa jest w najniższym punkcie toru, a równa zero, gdy wagonik na chwilę staje.'
  - id: energia-rozproszona
    name: Energia rozproszona
    text: 'Energia, którą opory ruchu zamieniły w chaotyczny ruch cząsteczek toru, kół i powietrza, czyli w energię wewnętrzną (ciepło). Ten słupek może tylko rosnąć – rozproszonej energii nie da się łatwo zebrać z powrotem.'
  - id: energia-calkowita
    name: Suma energii
    text: 'Potencjalna + kinetyczna + rozproszona. Nie zmienia się w żadnej chwili: energia nie powstaje z niczego i nie ginie, tylko zmienia formę.'
  - id: bilans
    name: Bilans w liczbach
    text: 'Te same trzy energie zapisane w kilodżulach, w kolorach słupków. Zatrzymaj wagonik w dowolnej chwili i sprawdź, czy suma się zgadza.'
```

## Zasada zachowania energii mechanicznej i bilans z tarciem bez pułapek znakowych

Połączmy teraz twierdzenie o pracy i energii kinetycznej z podziałem sił na zachowawcze i niezachowawcze. Całkowita praca siły wypadkowej to suma prac sił zachowawczych oraz sił niezachowawczych:

$$
W_{\text{wyp}} = W_{\text{zach}} + W_{\text{niezach}} = \Delta E_k
$$

Ponieważ praca sił zachowawczych spełnia równość $W_{\text{zach}} = -\Delta E_p$, podstawiamy ją do powyższego równania i przenosimy $-\Delta E_p$ na prawą stronę:

$$
-\Delta E_p + W_{\text{niezach}} = \Delta E_k \quad \Longleftrightarrow \quad \Delta E_k + \Delta E_p = W_{\text{niezach}}
$$

Sumę energii kinetycznej i potencjalnej nazywamy **całkowitą energią mechaniczną** $E_m = E_k + E_p$. Otrzymujemy więc **uogólniony bilans energii mechanicznej**:

$$
\Delta E_m = E_{m,2} - E_{m,1} = W_{\text{niezach}}
$$

Z tego jednego równania wynikają natychmiast dwa kluczowe przypadki:

### Przypadek 1: Brak oporów ruchu i brak zewnętrznych sił napędowych

Gdy siła reakcji podłoża $\vec{N}$ jest prostopadła do toru ($W_N = 0$), a tarcie i opór powietrza pomijamy ($W_{\text{niezach}} = 0$), zachodzi **zasada zachowania energii mechanicznej**:

$$
E_{k,1} + E_{p,1} = E_{k,2} + E_{p,2}
$$

Zauważ ważną swobodę: **poziom odniesienia $h = 0$ możesz wybrać w dowolnym wygodnym miejscu** (najczęściej w najniższym punkcie ruchu). Przesunięcie poziomu zero o stałą wartość $h_0$ dodaje tę samą stałą $mgh_0$ do lewej i do prawej strony równania, więc wynik dla prędkości ani dla różnicy wysokości się nie zmienia.

### Przypadek 2: Działają siły oporu lub tarcia

Gdy jedyną siłą niezachowawczą wykonującą pracę jest stała co do wartości siła tarcia kinetycznego $T_k$ podczas ślizgania się po nieruchomej powierzchni na drodze $s$ (natomiast reakcja podłoża spełnia $W_N = 0$), jej praca jest **ujemna** ($W_{\text{niezach}} = W_T = -T_k \cdot s < 0$), więc energia mechaniczna w stanie końcowym jest mniejsza niż na początku:

$$
E_{m,2} - E_{m,1} = -T_k \cdot s
$$

Po przeniesieniu wyrazu $-T_k \cdot s$ na lewą stronę (lub $-E_{m,1}$ na prawą) dostajemy zapis księgowy, w którym **niemal nie sposób pomylić znaku**:

$$
E_{m,1} = E_{m,2} + T_k \cdot s
$$

Czytaj równanie $E_{m,1} = E_{m,2} + T_k \cdot s$ wprost po polsku: **energia mechaniczna na początku wystarcza na energię mechaniczną na końcu PLUS energię rozproszoną w postaci ciepła** ($E_{\text{rozpr}} = |W_T| = T_k \cdot s$).

```callout
kind: zapamietaj
title: Jak nigdy nie popełnić błędu ze znakiem pracy tarcia?
text: |
  Wybierz **jedną** z dwóch równoważnych postaci i nigdy ich nie mieszaj:
  - **Postać ze zmianą energii:** $E_{m,2} - E_{m,1} = W_T$, gdzie jawnie wstawiasz ujemną pracę $W_T = -T_k \cdot s$.
  - **Postać księgowa:** $E_{m,1} = E_{m,2} + |W_T|$, czyli $E_{k,1} + E_{p,1} = E_{k,2} + E_{p,2} + T_k \cdot s$ (przy wyborze poziomu odniesienia $h = 0$ w najniższym punkcie ruchu wszystkie składniki po obu stronach są nieujemne!).

  **Złoty test kontrolny:** po rozwiązaniu zadania z tarciem bez napędu końcowa energia mechaniczna $E_{m,2}$ **musi wyjść mniejsza** niż początkowa $E_{m,1}$. Jeśli wyszła większa – znak przy $T_k \cdot s$ został odwrócony!
```

Zastosujmy bilans energii z tarciem w pierwszym przykładzie, w którym metoda energetyczna oszczędza liczenia przyspieszenia i prędkości pośredniej u podnóża równi. Najpierw przypomnij sobie – w razie potrzeby – trygonometrię trójkąta prostokątnego i rozkład sił na równi.

```recap
title: Przypomnienie przed równią – trygonometria i siła tarcia kinetycznego
prompt: Zanim rozpiszesz pracę tarcia na równi pochyłej, sprawdź definicje funkcji trygonometrycznych oraz wzór na nacisk podłoża.
tabs:
  - label: Sinus, cosinus i tangens
    text: 'W trójkącie prostokątnym utworzonym przez równię pochyłą o długości $l$, wysokości $h$ i poziomej podstawie $d = \sqrt{l^2 - h^2}$ mamy $\sin\alpha = \frac{h}{l}$, $\cos\alpha = \frac{d}{l}$ oraz $\tan\alpha = \frac{h}{d}$. Zauważ stąd ważną równość: $l \cos\alpha = d$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Otwórz lekcję o sinusie, cosinusie i tangensie
  - label: Nacisk i tarcie na równi
    text: 'Wzdłuż osi prostopadłej do równi ciało nie przyspiesza ($a_y = 0$), więc gdy brak innych sił zewnętrznych, wartość siły reakcji równi wynosi $N = mg\cos\alpha$. Siła tarcia kinetycznego przy zsuwaniu ma wartość $T_k = \mu_k N = \mu_k mg\cos\alpha$ i zwrot przeciwny do ruchu – czyli w górę równi.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/ruch-na-rowni-pochylej-i-pomiar-tarcia
    linkLabel: Otwórz lekcję o równi pochyłej
```

### Przykład 1: Zjazd po równi z tarciem i hamowanie na odcinku poziomym

```derivation
title: 'Przykład 1 – Zjazd po równi i droga hamowania na płaskim odcinku'
intro: 'Dane: klocek o masie $m = 2{,}0\ \text{kg}$ zsuwa się bez prędkości początkowej ($v_1 = 0$) ze szczytu równi pochyłej o wysokości $h = 3{,}0\ \text{m}$ i długości $l = 5{,}0\ \text{m}$, a następnie wjeżdża płynnie na płaski odcinek poziomy (zakładamy $\mu_s < \tan\alpha$, brak strat energii przy załamaniu toru u podnóża równi oraz pomijamy opór powietrza). Na równi i na odcinku poziomym współczynnik tarcia kinetycznego wynosi $\mu_k = 0{,}20$. Przyjmujemy $g = 9{,}81\ \text{m/s}^2$. Szukane: droga hamowania $s$ na odcinku poziomym aż do zatrzymania ($v_2 = 0$).'
task: 's = \;?'
idea: 'Układamy jeden bilans energii między szczytem równi (stan 1) a punktem zatrzymania na płaskim odcinku (stan 2), bez wyznaczania prędkości u podnóża równi: początkowa energia potencjalna zamienia się w sumę strat na tarcie na równi i na odcinku poziomym.'
steps:
  - text: 'Wyznaczamy z twierdzenia Pitagorasa długość poziomej podstawy równi $d$ oraz $\cos\alpha$ kąta jej nachylenia (sprawdzamy też, że $\tan\alpha = \frac{3{,}0}{4{,}0} = 0{,}75 > 0{,}20 = \mu_k$, więc klocek podczas zsuwania przyspiesza w dół równi i nie zatrzyma się przed jej podnóżem).'
    eq: '\begin{gathered} d = \sqrt{l^2 - h^2} \\ = \sqrt{(5{,}0\ \text{m})^2 - (3{,}0\ \text{m})^2} = 4{,}0\ \text{m} \\ \cos\alpha = \frac{d}{l} = \frac{4{,}0\ \text{m}}{5{,}0\ \text{m}} = 0{,}80 \end{gathered}'
    op: 'Obliczamy pracę tarcia na równi ($W_{T,1}$) oraz na odcinku poziomym ($W_{T,2}$)'
    why: 'Na równi wartość nacisku wynosi $N_1 = mg\cos\alpha$, więc $T_1 = \mu_k mg\cos\alpha$, a z geometrii trójkąta równi mamy $l\cos\alpha = d$. Na odcinku poziomym wartość nacisku wynosi $N_2 = mg$, więc $T_2 = \mu_k mg$. Oba wektory tarcia są przeciwne do przemieszczenia ($\cos 180^\circ = -1$).'
  - eq: '\begin{gathered} W_{T,1} = -T_1 \cdot l = -\mu_k m g \cos\alpha \cdot l = -\mu_k m g d \\ W_{T,2} = -T_2 \cdot s = -\mu_k m g s \end{gathered}'
    op: 'Zapisujemy uogólniony bilans energii $E_{m,2} - E_{m,1} = W_{T,1} + W_{T,2}$ z poziomem odniesienia $h = 0$ na odcinku poziomym'
    why: 'W stanie 1 (szczyt równi) klocek ma tylko energię potencjalną $E_{m,1} = mgh$ ($v_1 = 0$), a w stanie 2 (zatrzymanie na dole) zarówno prędkość, jak i wysokość są równe zeru ($E_{m,2} = 0$). Reakcja podłoża $\vec{N}$ jest zawsze prostopadła do toru, więc nie wykonuje pracy ($W_N = 0$).'
  - eq: '0 - mgh = -\mu_k m g d - \mu_k m g s'
    op: 'Dzielimy obie strony równania przez niezerową liczbę $-mg$'
    why: 'Masa klocka $m > 0$ i przyspieszenie ziemskie $g > 0$ skracają się całkowicie, więc droga hamowania nie zależy ani od masy klocka, ani od wartości przyspieszenia grawitacyjnego.'
  - eq: 'h = \mu_k d + \mu_k s'
    op: 'Odejmujemy $\mu_k d$ od obu stron równania'
    why: 'Przenosimy wyraz z podstawą równi $d$ na lewą stronę, aby wyizolować wyraz zawierający szukaną drogę $s$.'
  - eq: '\mu_k s = h - \mu_k d'
    op: 'Dzielimy obie strony przez $\mu_k > 0$'
    why: 'Wyznaczamy wzór symboliczny na szukaną drogę $s$ przed podstawieniem liczb.'
  - eq: 's = \frac{h - \mu_k d}{\mu_k} = \frac{h}{\mu_k} - d'
    op: 'Sprawdzamy jednostki i podstawiamy dane liczbowe $h = 3{,}0\ \text{m}$, $d = 4{,}0\ \text{m}$, $\mu_k = 0{,}20$'
    why: 'Współczynnik $\mu_k$ jest bezwymiarowy, więc oba wyrazy $\frac{h}{\mu_k}$ oraz $d$ mają jednostkę metra ($\text{m}$).'
  - eq: '\begin{gathered} s = \frac{3{,}0\ \text{m}}{0{,}20} - 4{,}0\ \text{m} \\ = 15\ \text{m} - 4{,}0\ \text{m} \end{gathered}'
    op: 'Wykonujemy końcowe odejmowanie i zaokrąglamy do dwóch cyfr znaczących'
    why: 'Iloraz $\frac{3{,}0\ \text{m}}{0{,}20} = 15\ \text{m}$ ma dwie cyfry znaczące (rząd jedności), dlatego różnica $15\ \text{m} - 4{,}0\ \text{m}$ wynosi $11\ \text{m}$.'
final: 's = 11\ \text{m}'
result: 'Klocek zatrzyma się po przebyciu drogi $s = 11\ \text{m}$ na odcinku poziomym. Zauważ zaskakujący sens wyniku $d + s = \frac{h}{\mu_k} = 15\ \text{m}$: całkowita pozioma odległość od punktu startu do punktu zatrzymania nie zależy w ogóle od kąta nachylenia równi (o ile $\frac{h}{d} > \mu_k$, czyli klocek nie utknie na równi)!'
```

## Pionowa pętla – spotkanie zachowania energii z ruchem po okręgu

Jedno z najsłynniejszych zadań na poziomie rozszerzonym dotyczy wózka zjeżdżającego bez tarcia do pionowej pętli (jak w kolejce górskiej). Na pierwszy rzut oka kusi prosta odpowiedź: „Skoro szczyt pętli leży na wysokości $2R$, wystarczy puścić wózek z wysokości $h = 2R$!”.

```scene
model: fizyka/energia-mechaniczna-petla
title: Pętla pionowa – z jakiej wysokości ruszyć?
caption: 'Tor bez tarcia, pętla o promieniu $R = 4\ \text{m}$, $g = 10\ \text{m/s}^2$. Wózek jedzie po wewnętrznej stronie pętli i nic go nie trzyma od spodu. Na pętli: ciężar $mg$ (fioletowy) i reakcja toru $N$ (żółta, do środka pętli). Ruch w czasie rzeczywistym.'
height: 470
markers: false
params: { R: 4 }
controls:
  - { id: h, label: Wysokość startu h, type: slider, min: 1, max: 14, step: 0.5, value: 8, unit: m }
  - { id: sily, label: Pokaż siły, type: toggle, value: true }
steps:
  - title: Start z wysokości 2R
    text: 'Wózek rusza z 8 m – dokładnie z wysokości szczytu pętli. Energii wystarczyłoby, żeby dojechać na szczyt z zerową prędkością, ale wózek **odpada wcześniej**, na wysokości ok. 6,7 m, i spada na tor.'
    state: { h: 8, sily: true }
  - title: Dlaczego odpada?
    text: 'Na pętli tor dociska wózek do środka siłą $N$. Im wyżej i wolniej jedzie wózek, tym mniejsza $N$. W zaznaczonym punkcie $N$ spada do zera: sam ciężar zakrzywia tor bardziej niż pętla, więc wózek opuszcza szyny i leci po paraboli.'
    state: { h: 8, sily: true }
    focus: oderwanie
  - title: Na granicy – N = 0 w szczycie
    text: 'Start z 10 m. W szczycie $v^2 = 2g(h - 2R) = 40\ \text{m}^2/\text{s}^2 = gR$: siła dośrodkowa $\frac{mv^2}{R}$ równa się ciężarowi, więc tor nie musi już dociskać ($N = 0$). Wózek przejeżdża, ale bez żadnego zapasu.'
    state: { h: 10, sily: true }
  - title: Z zapasem
    text: 'Start z 11 m. W szczycie $v^2 = 60\ \text{m}^2/\text{s}^2 > gR$, więc tor dociska wózek siłą $N = 0{,}5\,mg$. Im wyżej start, tym mocniejszy docisk w szczycie.'
    state: { h: 11, sily: true }
  - title: Nisko – wraca bez odpadania
    text: 'Start z 3 m, poniżej środka pętli. Wózek wjeżdża na 3 m, staje i zjeżdża z powrotem. Na dolnej połowie pętli tor dociska go zawsze ($N > 0$), więc wózek nie odpada.'
    state: { h: 3, sily: true }
  - title: Twoja kolej
    text: 'Ustaw start z 9 m. Zanim puścisz wózek, oceń: przejedzie przez szczyt czy odpadnie? Jeśli odpadnie – wyżej czy niżej niż przy starcie z 8 m?'
    state: { h: 6, sily: true }
parts:
  - id: wozek
    name: Wózek
    text: 'Punkt materialny na gładkim torze. Jego prędkość zależy tylko od wysokości: $v^2 = 2g(h - y)$.'
  - id: petla
    name: Pętla
    text: 'Okrąg o promieniu 4 m. Wózek jedzie po wewnętrznej stronie – tor może go tylko pchać do środka ($N \ge 0$), nie może go przyciągać.'
  - id: szczyt
    name: Szczyt pętli
    text: 'Wysokość $2R = 8\ \text{m}$. Warunek przejazdu: $N + mg = \frac{mv^2}{R}$ i $N \ge 0$, czyli $v^2 \ge gR$.'
  - id: oderwanie
    name: Punkt oderwania
    text: 'Tu reakcja toru spada do zera. Dalej wózek porusza się jak ciało rzucone ukośnie.'
  - id: start
    name: Wysokość startu
    text: 'Wózek rusza bez prędkości. Cała energia mechaniczna to energia potencjalna $mgh$.'
  - id: tor
    name: Tor
    text: 'Pochylnia i poziomy odcinek przed pętlą. Bez tarcia, więc energia mechaniczna jest zachowana.'
  - id: rachunek
    name: Rachunek
    text: 'Warunek w szczycie i wynik przejazdu dla bieżącej wysokości startu.'
```

**Takie założenie to słynna pułapka!** Jeśli puścisz wózek z wysokości $h = 2R$, to z zasady zachowania energii jego prędkość na wysokości $2R$ musiałaby spaść do zera ($v = 0$). Wózek nie utrzymałby się jednak do góry kołami z zerową prędkością – odpadłby od szyn znacznie wcześniej, zanim w ogóle dotarłby na szczyt! Aby przejechać szczyt pętli po okręgu o promieniu $R$, wózek musi mieć w najwyższym punkcie odpowiednią **minimalną prędkość**, dla której sama siła grawitacji wystarczy jako siła dośrodkowa.

```recap
title: Ruch po okręgu i warunek nieoderwania się w najwyższym punkcie pętli
prompt: Przed wyprowadzeniem minimalnej wysokości startu odśwież rolę siły dośrodkowej oraz przekształcanie nierówności liniowych.
tabs:
  - label: Siła dośrodkowa w ruchu po okręgu
    text: 'Aby ciało o masie $m$ poruszało się po okręgu o promieniu $R$ z chwilową prędkością o wartości $v$, składowa dośrodkowa siły wypadkowej (skierowana do środka okręgu) musi mieć wartość $F_{\text{dośr}} = \frac{mv^2}{R}$. W najwyższym punkcie pionowej pętli zarówno ciężar $\vec{Q} = m\vec{g}$, jak i siła reakcji toru $\vec{N}$ działają pionowo w dół – ku środkowi pętli – więc $N + mg = \frac{mv^2}{R}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/ruch-po-okregu-jednostajny-i-niejednostajny
    linkLabel: Otwórz lekcję o ruchu po okręgu
  - label: Przekształcanie równań i nierówności
    text: 'Mnożenie lub dzielenie nierówności przez liczbę dodatnią (na przykład masę $m > 0$, promień $R > 0$ lub przyspieszenie $g > 0$) zachowuje zwrot znaku nierówności ($\ge$ pozostaje $\ge$).'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Otwórz lekcję o równaniach i nierównościach
```

### Przykład 2: Minimalna wysokość startu przed pionową pętlą

```derivation
title: 'Przykład 2 – Klasyk maturalny: minimalna wysokość startu w pętli pionowej'
intro: 'Dane: wózek o masie $m$ (traktowany jako punkt materialny) zjeżdża bez prędkości początkowej z wysokości $h$ po gładkim torze bez tarcia i bez oporu powietrza, a następnie wjeżdża od wewnętrznej strony w pionową pętlę o promieniu $R$ (bez dodatkowych uchwytów trzymających go na szynach). Szukane: minimalna wysokość startu $h_{\min}$, dla której wózek nie oderwie się od toru w najwyższym punkcie pętli, oraz wartość $h_{\min}$ dla $R = 4{,}0\ \text{m}$ (przyjmujemy dowolne stałe $g > 0$ – masa $m$ i przyspieszenie $g$ skrócą się w rachunku).'
idea: 'Zadanie dzielimy na dwa niezależne etapy: najpierw z dynamiki ruchu po okręgu znajdujemy minimalną prędkość na szczycie pętli (z warunku $N \ge 0$), a następnie z zasady zachowania energii wyznaczamy wysokość startu $h$, która tę prędkość zapewnia.'
parts:
  - label: 'a) Warunek nieoderwania się na szczycie pętli'
    task: 'v_{\min}^2 \;\text{ w najwyższym punkcie pętli}'
    steps:
      - text: 'W najwyższym punkcie pętli na wózek działają dwie siły, obie skierowane pionowo w dół (do środka okręgu): ciężar $\vec{Q} = m\vec{g}$ oraz siła reakcji toru $\vec{N}$. Ich suma pełni rolę siły dośrodkowej.'
        eq: 'N + mg = \frac{m v^2}{R}'
        op: 'Wyznaczamy z tego równania wartość siły reakcji toru $N$'
        why: 'Aby zbadać, czy wózek utrzymuje kontakt z torem, potrzebujemy jawnego wzoru na wartość siły nacisku (równą co do wartości sile reakcji $N$ z III zasady Newtona).'
      - eq: 'N = \frac{m v^2}{R} - mg'
        op: 'Nakładamy warunek fizyczny kontaktu z torem: $N \ge 0$'
        why: 'Zwykły tor (bez dodatkowych kół blokujących od spodu szyny) może wyłącznie odpychać wózek w dół ($N \ge 0$), nie potrafi go przyciągać. Wartość graniczna $N = 0$ oznacza moment tuż na granicy oderwania.'
      - eq: '\frac{m v^2}{R} - mg \ge 0'
        op: 'Dodajemy $mg$ do obu stron nierówności'
        why: 'Przenosimy wyraz $mg$ na prawą stronę, aby oddzielić składnik z prędkością.'
      - eq: '\frac{m v^2}{R} \ge mg'
        op: 'Dzielimy obie strony przez $m > 0$ i mnożymy przez $R > 0$'
        why: 'Obie liczby $m$ i $R$ są ściśle dodatnie, więc zwrot znaku nierówności $\ge$ pozostaje bez zmian.'
      - eq: 'v^2 \ge gR'
        op: 'Wyciągamy pierwiastek kwadratowy dla prędkości minimalnej ($v \ge 0$)'
        why: 'Wartość prędkości jest nieujemna, więc równość graniczna $v_{\min}^2 = gR$ daje $v_{\min} = \sqrt{gR}$.'
    final: 'v^2 \ge gR \quad \left(v_{\min} = \sqrt{gR}\right)'
  - label: 'b) Zasada zachowania energii mechanicznej'
    task: 'h_{\min} \;\text{ oraz obliczenie dla } R = 4{,}0\ \text{m}'
    steps:
      - text: 'Przyjmujemy poziom odniesienia $h = 0$ w najniższym punkcie pętli. Szczyt pętli leży na wysokości $h_2 = 2R$. Ponieważ tarcie i opór powietrza pomijamy, a reakcja toru $\vec{N}$ jest zawsze prostopadła do prędkości ($W_N = 0$), energia mechaniczna jest zachowana.'
        eq: 'E_{k,1} + E_{p,1} = E_{k,2} + E_{p,2}'
        op: 'Podstawiamy $v_1 = 0$, $h_1 = h$ oraz $v_2 = v$, $h_2 = 2R$'
        why: 'Wózek startuje ze spoczynku, a na szczycie pętli ma zarówno energię potencjalną $mg(2R)$, jak i kinetyczną $\frac{1}{2}mv^2$.'
      - eq: 'mgh = mg(2R) + \frac{1}{2} m v^2'
        op: 'Dzielimy obie strony przez dodatni czynnik $mg$'
        why: 'Zauważ, że masa $m$ oraz przyspieszenie $g$ skracają się w wyrazach po lewej i prawej stronie – wynik zależy wyłącznie od geometrii pętli!'
      - eq: 'h = 2R + \frac{v^2}{2g}'
        op: 'Wstawiamy warunek z podpunktu a): $v^2 \ge gR$'
        why: 'Zastępując $v^2$ minimalną wartością $gR$, dostajemy dolne ograniczenie na wysokość startu $h$.'
      - eq: 'h \ge 2R + \frac{gR}{2g} = 2R + \frac{1}{2}R = \frac{5}{2}R'
        op: 'Dla wartości granicznej $h_{\min} = \frac{5}{2}R$ podstawiamy $R = 4{,}0\ \text{m}$'
        why: 'Jednostką promienia $R$ jest metr, a ułamek $\frac{5}{2} = 2{,}5$ jest bezwymiarowy, więc $h_{\min}$ wychodzi w metrach.'
      - eq: 'h_{\min} = 2{,}5 \cdot 4{,}0\ \text{m}'
        op: 'Wykonujemy mnożenie i zachowujemy dwie cyfry znaczące (zgodnie z $R = 4{,}0\ \text{m}$)'
    final: 'h_{\min} = \frac{5}{2}R = 10\ \text{m}'
result: 'Aby wózek nie oderwał się w szczycie pętli o promieniu $R$, musi wystartować co najmniej z wysokości $h_{\min} = \frac{5}{2}R = 2{,}5R$ (dla $R = 4{,}0\ \text{m}$ wynik wynosi $10\ \text{m}$, czyli o $\frac{1}{2}R = 2{,}0\ \text{m}$ wyżej niż sam szczyt pętli na poziomie $8{,}0\ \text{m}$). Wysokość $2R$ daje zerową prędkość na szczycie i kończy się oderwaniem od toru.'
```

## Sprawność maszyny prostej – ile pracy pochłania tarcie na równi?

W poprzedniej lekcji zdefiniowaliśmy **sprawność mechaniczną** urządzenia jako stosunek pracy użytecznej do pracy całkowitej dostarczonej do układu:

$$
\eta = \frac{W_{\text{uż}}}{W_{\text{całk}}} \qquad (0 \le \eta \le 1 \;\text{ lub }\; 0\% \le \eta \le 100\%)
$$

Równia pochyła jest klasyczną maszyną prostą: pozwala wciągnąć ciężką skrzynię na wysokość $h$ za pomocą mniejszej siły niż ciężar $mg$, ale wymaga pokonania dłuższej drogi $l = \frac{h}{\sin\alpha}$. Gdyby nie było tarcia, praca użyteczna i całkowita byłyby sobie równe ($\eta = 100\%$). W rzeczywistości część włożonej pracy rozprasza się przez tarcie w ciepło, co obniża sprawność poniżej $100\%$.

### Przykład 3: Sprawność równi pochyłej przy wciąganiu skrzyni ze stałą prędkością

```derivation
title: 'Przykład 3 – Sprawność równi pochyłej jako maszyny prostej'
intro: 'Dane: skrzynię o masie $m$ wciągamy ruchem jednostajnym ($v = \text{const}$) na szczyt rampy załadunkowej (równi pochyłej) o wysokości $h = 1{,}8\ \text{m}$ i długości $l = 3{,}0\ \text{m}$, działając siłą $\vec{F}$ równoległą do powierzchni równi w górę. Współczynnik tarcia kinetycznego wynosi $\mu_k = 0{,}25$ (zaniedbujemy opór powietrza; $g = 9{,}81\ \text{m/s}^2$). Szukane: ogólny wzór na sprawność równi $\eta$ wyrażony przez $\alpha$ i $\mu_k$ oraz jej wartość procentowa dla podanych danych.'
task: '\eta = \frac{W_{\text{uż}}}{W_{\text{całk}}}'
idea: 'Z warunku ruchu jednostajnego wyznaczamy wartość siły ciągnącej $F$ (musi równoważyć zarówno składową ciężaru $Q_x$, jak i skierowane w dół tarcie $T_k$), a następnie dzielimy przyrost energii potencjalnej $mgh$ przez pracę całkowitą $F \cdot l$.'
steps:
  - text: 'Ponieważ skrzynia porusza się w górę równi ze stałą prędkością ($\vec{a} = \vec{0}$), siła wypadkowa wzdłuż równi wynosi zero. Siła $\vec{F}$ jest równoległa do powierzchni równi, więc nie zmienia siły nacisku ($N = mg\cos\alpha$). Składowa ciężaru $Q_x = mg\sin\alpha$ oraz tarcie kinetyczne $T_k = \mu_k mg\cos\alpha$ działają **w dół** równi, więc obie przeciwstawiają się sile ciągnącej $\vec{F}$.'
    eq: '\begin{gathered} F = Q_x + T_k = mg\sin\alpha + \mu_k mg\cos\alpha \\ = mg(\sin\alpha + \mu_k\cos\alpha) \end{gathered}'
    op: 'Zapisujemy pracę użyteczną $W_{\text{uż}}$ oraz pracę całkowitą $W_{\text{całk}}$ siły $\vec{F}$ na drodze $l$'
    why: 'Celem wciągania jest podniesienie skrzyni na wysokość $h = l\sin\alpha$, więc pracą użyteczną jest przyrost energii potencjalnej $W_{\text{uż}} = mgh = mgl\sin\alpha$. Siła $\vec{F}$ jest zgodna z przemieszczeniem ($\cos 0^\circ = 1$), więc $W_{\text{całk}} = F \cdot l$.'
  - eq: '\begin{gathered} W_{\text{uż}} = mgh = mgl\sin\alpha \\ W_{\text{całk}} = F \cdot l = mgl(\sin\alpha + \mu_k\cos\alpha) \end{gathered}'
    op: 'Podstawiamy obie prace do definicji sprawności $\eta = \frac{W_{\text{uż}}}{W_{\text{całk}}}$'
    why: 'Sprawność porównuje efekt użyteczny (zysk energii potencjalnej) z całkowitym nakładem pracy wykonanej przez pracownika lub silnik.'
  - eq: '\eta = \frac{mgl\sin\alpha}{mgl(\sin\alpha + \mu_k\cos\alpha)}'
    op: 'Skracamy niezerowy iloczyn $mgl$ w liczniku i mianowniku'
    why: 'Sprawność równi nie zależy od masy skrzyni, długości rampy ani wartości $g$ – zależy wyłącznie od kąta nachylenia $\alpha$ i współczynnika tarcia $\mu_k$.'
  - eq: '\eta = \frac{\sin\alpha}{\sin\alpha + \mu_k\cos\alpha}'
    op: 'Wyznaczamy $\sin\alpha$ i $\cos\alpha$ z wymiarów rampy ($h = 1{,}8\ \text{m}$, $l = 3{,}0\ \text{m}$) i podstawiamy do wzoru na $\eta$'
    why: 'Pozioma podstawa rampy wynosi $d = \sqrt{l^2 - h^2} = \sqrt{9{,}00 - 3{,}24}\ \text{m} = \sqrt{5{,}76}\ \text{m} = 2{,}4\ \text{m}$, więc $\sin\alpha = \frac{1{,}8}{3{,}0} = 0{,}60$ oraz $\cos\alpha = \frac{2{,}4}{3{,}0} = 0{,}80$.'
  - eq: '\begin{gathered} \eta = \frac{0{,}60}{0{,}60 + 0{,}25 \cdot 0{,}80} \\ = \frac{0{,}60}{0{,}60 + 0{,}20} = \frac{0{,}60}{0{,}80} \end{gathered}'
    op: 'Dzielimy licznik przez mianownik i zapisujemy wynik w procentach'
    why: 'Wszystkie wielkości we wzorze są bezwymiarowe; sprawdzamy też granicę $\mu_k = 0$: wtedy $\eta = \frac{\sin\alpha}{\sin\alpha} = 100\%$.'
final: '\eta = 0{,}75 = 75\%'
result: 'Sprawność opisanej rampy wynosi $\eta = 75\%$: dokładnie trzy czwarte wykonanej pracy zamieniło się w energię potencjalną skrzyni, a pozostałe $25\%$ rozproszyło się na ciepło wskutek tarcia.'
```

## Zadania do samodzielnego rozwiązania

Rozwiąż poniższe trzy zadania na kartce – w każdym najpierw zapisz założenia modelu, przekształć wzór na literach, a dopiero potem podstaw liczby i sprawdź jednostki.

```reveal
title: 'Zadanie 1: Droga hamowania samochodu a kwadrat prędkości'
prompt: 'Samochód o masie $m = 1\,200\ \text{kg}$ porusza się po poziomej drodze z prędkością $v_1 = 72\ \text{km/h}$ ($20\ \text{m/s}$), po czym rozpoczyna awaryjne hamowanie z poślizgiem (współczynnik tarcia kinetycznego opon o asfalt wynosi $\mu_k = 0{,}50$, przyjmujemy $g = 10\ \text{m/s}^2$, zaniedbujemy opór powietrza). a) Korzystając z twierdzenia o pracy i energii kinetycznej, oblicz drogę hamowania $s_1$. b) Oblicz drogę hamowania $s_2$, gdyby ten sam samochód jechał dwa razy szybciej ($v_2 = 144\ \text{km/h} = 40\ \text{m/s}$), i wyjaśnij wynik.'
hint: 'Na poziomej drodze siła nacisku ma wartość $N = mg$, a siłą wypadkową w poziomie jest samo tarcie kinetyczne $T_k = \mu_k mg$ działające przeciwnie do ruchu ($W_T = -\mu_k m g s$). Porównaj tę pracę ze zmianą energii kinetycznej $\Delta E_k = 0 - \frac{1}{2}mv^2$.'
idea: 'Stosujemy twierdzenie o pracy i energii kinetycznej $W_{\text{wyp}} = \Delta E_k$. Masa samochodu $m$ skraca się po obu stronach, a otrzymany wzór pokazuje, że droga hamowania rośnie proporcjonalnie do kwadratu prędkości.'
parts:
  - label: 'a) Droga hamowania dla $v_1 = 20\ \text{m/s}$'
    task: 's_1 = \;?'
    steps:
      - text: 'W pionie ciężar $\vec{Q}$ i reakcja asfaltu $\vec{N}$ równoważą się ($N = mg$) i nie wykonują pracy. Jedyną siłą wykonującą pracę w poziomie jest tarcie kinetyczne $\vec{T}_k$ o wartości $T_k = \mu_k mg$ skierowane przeciwnie do prędkości.'
        eq: 'W_{\text{wyp}} = W_T = -\mu_k m g s_1'
        op: 'Przyrównujemy pracę siły wypadkowej do zmiany energii kinetycznej $\Delta E_k = E_{k,\text{końc}} - E_{k,\text{pocz}}$'
        why: 'Na końcu hamowania samochód stoi ($E_{k,\text{końc}} = 0$), a na początku ma energię kinetyczną $E_{k,\text{pocz}} = \frac{1}{2}mv_1^2$.'
      - eq: '-\mu_k m g s_1 = 0 - \frac{1}{2} m v_1^2'
        op: 'Dzielimy obie strony przez niezerowe wyrażenie $-\mu_k m g$'
        why: 'Minusy po obu stronach oraz masa $m > 0$ skracają się – droga hamowania nie zależy od masy pojazdu w tym modelu.'
      - eq: 's_1 = \frac{v_1^2}{2 \mu_k g}'
        op: 'Sprawdzamy jednostki i podstawiamy $v_1 = 20\ \text{m/s}$, $\mu_k = 0{,}50$, $g = 10\ \text{m/s}^2$'
        why: 'Jednostki: $\frac{(\text{m/s})^2}{\text{m/s}^2} = \frac{\text{m}^2/\text{s}^2}{\text{m/s}^2} = \text{m}$.'
      - eq: '\begin{gathered} s_1 = \frac{(20\ \text{m/s})^2}{2 \cdot 0{,}50 \cdot 10\ \text{m/s}^2} \\ = \frac{400\ \text{m}^2/\text{s}^2}{10\ \text{m/s}^2} \end{gathered}'
        op: 'Wykonujemy dzielenie'
    final: 's_1 = 40\ \text{m}'
  - label: 'b) Droga hamowania przy dwukrotnie większej prędkości'
    task: 's_2 \;\text{ dla } v_2 = 40\ \text{m/s}'
    steps:
      - eq: '\begin{gathered} s_2 = \frac{v_2^2}{2 \mu_k g} = \frac{(2 v_1)^2}{2 \mu_k g} \\ = 4 \cdot \frac{v_1^2}{2 \mu_k g} = 4 s_1 \end{gathered}'
        op: 'Podstawiamy $s_1 = 40\ \text{m}$ (albo liczymy bezpośrednio z $v_2 = 40\ \text{m/s}$)'
        why: 'Energia kinetyczna zależy od kwadratu prędkości ($E_k \propto v^2$), więc przy dwukrotnie większej prędkości tarcie musi rozproszyć aż czterokrotnie większą energię!'
      - eq: 's_2 = 4 \cdot 40\ \text{m}'
        op: 'Wykonujemy mnożenie'
    final: 's_2 = 160\ \text{m}'
result: 'Przy prędkości $72\ \text{km/h}$ droga hamowania wynosi $s_1 = 40\ \text{m}$, a przy dwukrotnie większej prędkości $144\ \text{km/h}$ rośnie aż czterokrotnie – do $s_2 = 160\ \text{m}$.'
```

```reveal
title: 'Zadanie 2: Zjazd narciarza po pofałdowanym stoku z oporami ruchu'
prompt: 'Narciarz o masie $m = 70\ \text{kg}$ startuje ze szczytu pofałdowanego stoku o wysokości $h_1 = 25\ \text{m}$ z prędkością początkową $v_1 = 4{,}0\ \text{m/s}$ i zjeżdża na poziomą polanę ($h_2 = 0\ \text{m}$), osiągając na dole prędkość $v_2 = 18\ \text{m/s}$. Przyjmujemy $g = 10\ \text{m/s}^2$. Oblicz: a) pracę sił oporów ruchu (tarcia nart i oporu powietrza) $W_{\text{op}}$ wraz z jej znakiem, b) średnią wartość siły oporów ruchu $\overline{F}_{\text{op}}$, jeśli całkowita długość przebytego toru wynosi $s = 120\ \text{m}$.'
hint: 'Kształt pofałdowanego stoku nie ma żadnego znaczenia dla pracy grawitacji! Wyznacz całkowitą energię mechaniczną na starcie $E_{m,1} = \frac{1}{2}mv_1^2 + mgh_1$ oraz na mecie $E_{m,2} = \frac{1}{2}mv_2^2$, a następnie oblicz $W_{\text{op}} = E_{m,2} - E_{m,1}$.'
idea: 'Korzystamy z uogólnionego bilansu energii mechanicznej $W_{\text{op}} = E_{m,2} - E_{m,1}$. Siły oporu są stale skierowane przeciwnie do wektora prędkości, więc uśrednioną po drodze wartość siły oporu znajdujemy z relacji $W_{\text{op}} = -\overline{F}_{\text{op}} \cdot s$.'
parts:
  - label: 'a) Praca sił oporów ruchu'
    task: 'W_{\text{op}} = E_{m,2} - E_{m,1}'
    steps:
      - text: 'Przyjmujemy poziom odniesienia $h = 0$ na dolnej polanie i obliczamy początkową energię mechaniczną narciarza.'
        eq: '\begin{gathered} E_{m,1} = \frac{1}{2} m v_1^2 + m g h_1 \\ = \frac{1}{2} \cdot 70\ \text{kg} \cdot (4{,}0\ \text{m/s})^2 \\ + 70\ \text{kg} \cdot 10\ \text{m/s}^2 \cdot 25\ \text{m} \end{gathered}'
        op: 'Obliczamy oba składniki sumy ($E_{k,1}$ oraz $E_{p,1}$)'
        why: 'Mamy $\frac{1}{2} \cdot 70 \cdot 16 = 560\ \text{J}$ oraz $70 \cdot 10 \cdot 25 = 17\,500\ \text{J}$.'
      - eq: 'E_{m,1} = 560\ \text{J} + 17\,500\ \text{J} = 18\,060\ \text{J}'
        op: 'Obliczamy końcową energię mechaniczną na polanie ($h_2 = 0$, więc $E_{p,2} = 0$)'
        why: 'Na dole cała pozostała energia mechaniczna ma postać kinetyczną.'
      - eq: '\begin{gathered} E_{m,2} = \frac{1}{2} m v_2^2 \\ = \frac{1}{2} \cdot 70\ \text{kg} \cdot (18\ \text{m/s})^2 \\ = 35 \cdot 324\ \text{J} = 11\,340\ \text{J} \end{gathered}'
        op: 'Wyznaczamy pracę sił oporu z bilansu $W_{\text{op}} = E_{m,2} - E_{m,1}$'
        why: 'Siła reakcji podłoża jest prostopadła do toru ($W_N = 0$), więc jedyną pracą sił niezachowawczych jest praca oporów ruchu.'
      - eq: 'W_{\text{op}} = 11\,340\ \text{J} - 18\,060\ \text{J}'
        op: 'Wykonujemy odejmowanie'
    final: 'W_{\text{op}} = -6\,720\ \text{J} = -6{,}72\ \text{kJ}'
  - label: 'b) Średnia wartość siły oporów ruchu'
    task: '\overline{F}_{\text{op}} = \;?'
    steps:
      - text: 'Wektor sił oporu jest w każdym punkcie trasy styczny i przeciwny do prędkości, więc uśredniona po drodze $s$ wartość siły oporu $\overline{F}_{\text{op}}$ spełnia zależność:'
        eq: 'W_{\text{op}} = -\overline{F}_{\text{op}} \cdot s'
        op: 'Dzielimy obie strony przez $-s$ ($s > 0$)'
        why: 'Wyznaczamy dodatnią wartość (moduł) średniej siły oporu.'
      - eq: '\begin{gathered} \overline{F}_{\text{op}} = \frac{-W_{\text{op}}}{s} \\ = \frac{6\,720\ \text{J}}{120\ \text{m}} \end{gathered}'
        op: 'Dzielimy licznik przez mianownik i sprawdzamy jednostkę ($\frac{\text{J}}{\text{m}} = \frac{\text{N}\cdot\text{m}}{\text{m}} = \text{N}$)'
    final: '\overline{F}_{\text{op}} = 56\ \text{N}'
result: 'Siły oporów ruchu wykonały ujemną pracę $W_{\text{op}} = -6\,720\ \text{J}$ (rozproszyło się $6{,}72\ \text{kJ}$ energii mechanicznej w ciepło), co odpowiada średniej sile oporu $\overline{F}_{\text{op}} = 56\ \text{N}$.'
```

```reveal
title: 'Zadanie 3: Prędkość i siła nacisku wózka na szczycie pionowej pętli'
prompt: 'Wózek o masie $m = 2{,}00\ \text{kg}$ (traktowany jako punkt materialny) zjeżdża bez tarcia i bez prędkości początkowej z wysokości $h = 3{,}00R$ nad najniższym punktem pionowej pętli o promieniu $R = 2{,}00\ \text{m}$ (przyjmujemy $g = 9{,}81\ \text{m/s}^2$, zaniedbujemy opór powietrza). Oblicz: a) wartość prędkości wózka $v_{\text{szczyt}}$ w najwyższym punkcie pętli, b) wartość siły nacisku $N_{\text{szczyt}}$ wózka na tor w tym punkcie.'
hint: 'Zauważ, że $h = 3{,}00R > 2{,}5R$, więc wózek na pewno bezpiecznie przejedzie pętlę. Najpierw z zasady zachowania energii wyznacz $v_{\text{szczyt}}^2$ (pamiętając, że szczyt leży na wysokości $2R$), a potem wstaw $v_{\text{szczyt}}^2$ do równania ruchu po okręgu $N_{\text{szczyt}} + mg = \frac{m v_{\text{szczyt}}^2}{R}$.'
idea: 'Ponieważ brak tarcia, zasada zachowania energii daje od razu kwadrat prędkości na szczycie $v_{\text{szczyt}}^2 = 2gR$, a po podstawieniu do równania siły dośrodkowej promień $R$ skraca się i nacisk wynosi dokładnie jeden ciężar $mg$.'
parts:
  - label: 'a) Prędkość w najwyższym punkcie pętli'
    task: 'v_{\text{szczyt}} = \;?'
    steps:
      - text: 'Ustawiamy poziom odniesienia $h = 0$ na dole pętli. Start odbywa się z $h_1 = 3R$ przy $v_1 = 0$, szczyt pętli leży na wysokości $h_2 = 2R$, a siła reakcji toru nie wykonuje pracy ($W_N = 0$), więc energia mechaniczna jest zachowana:'
        eq: 'mg(3R) = mg(2R) + \frac{1}{2} m v_{\text{szczyt}}^2'
        op: 'Odejmujemy $2mgR$ od obu stron i dzielimy przez $m > 0$'
        why: 'Przenosimy energię potencjalną szczytu pętli na lewą stronę i skracamy niezerową masę $m$.'
      - eq: 'gR = \frac{1}{2} v_{\text{szczyt}}^2'
        op: 'Mnożymy obie strony przez $2$ i wyciągamy pierwiastek kwadratowy'
        why: 'Wartość prędkości jest nieujemna, więc bierzemy pierwiastek dodatni ($v_{\text{szczyt}}^2 = 2gR$).'
      - eq: 'v_{\text{szczyt}} = \sqrt{2gR}'
        op: 'Sprawdzamy jednostki i podstawiamy $g = 9{,}81\ \text{m/s}^2$, $R = 2{,}00\ \text{m}$'
        why: 'Jednostka pod pierwiastkiem wynosi $\frac{\text{m}}{\text{s}^2}\cdot\text{m} = \frac{\text{m}^2}{\text{s}^2}$, więc po spierwiastkowaniu dostajemy $\text{m/s}$.'
      - eq: '\begin{gathered} v_{\text{szczyt}} = \sqrt{2 \cdot 9{,}81\ \text{m/s}^2 \cdot 2{,}00\ \text{m}} \\ = \sqrt{39{,}24\ \text{m}^2/\text{s}^2} \end{gathered}'
        op: 'Obliczamy pierwiastek i zaokrąglamy wynik do trzech cyfr znaczących'
    final: 'v_{\text{szczyt}} \approx 6{,}26\ \text{m/s}'
  - label: 'b) Siła nacisku na tor w szczycie pętli'
    task: 'N_{\text{szczyt}} = \;?'
    steps:
      - text: 'W najwyższym punkcie ciężar $\vec{Q} = m\vec{g}$ i reakcja toru $\vec{N}_{\text{szczyt}}$ działają w dół (do środka pętli). Z III zasady Newtona wartość siły nacisku wózka na tor jest równa wartości reakcji toru $N_{\text{szczyt}}$.'
        eq: 'N_{\text{szczyt}} + mg = \frac{m v_{\text{szczyt}}^2}{R}'
        op: 'Podstawiamy dokładny wynik symboliczny $v_{\text{szczyt}}^2 = 2gR$ z podpunktu a)'
        why: 'Korzystanie ze wzoru symbolicznego zamiast zaokrąglonego $6{,}26\ \text{m/s}$ eliminuje błąd zaokrągleń i upraszcza rachunek.'
      - eq: 'N_{\text{szczyt}} + mg = \frac{m \cdot 2gR}{R} = 2mg'
        op: 'Odejmujemy $mg$ od obu stron i podstawiamy $m = 2{,}00\ \text{kg}$, $g = 9{,}81\ \text{m/s}^2$'
        why: 'Promień $R$ skrócił się całkowicie: dla startu z wysokości $3R$ nacisk w szczycie zawsze równa się ciężarowi wózka.'
      - eq: 'N_{\text{szczyt}} = mg = 2{,}00\ \text{kg} \cdot 9{,}81\ \text{m/s}^2'
        op: 'Wykonujemy mnożenie i zaokrąglamy do trzech cyfr znaczących'
    final: 'N_{\text{szczyt}} = 19{,}62\ \text{N} \approx 19{,}6\ \text{N}'
result: 'Na szczycie pętli wózek ma prędkość $v_{\text{szczyt}} \approx 6{,}26\ \text{m/s}$ i naciska na tor z siłą $N_{\text{szczyt}} \approx 19{,}6\ \text{N}$, czyli dokładnie równą jego własnemu ciężarowi.'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: praca, energia mechaniczna i opory ruchu'
questions:
  - question: 'Które z poniższych stwierdzeń dotyczących twierdzenia o pracy i energii kinetycznej ($W_{\text{wyp}} = \Delta E_k$) jest **prawdziwe**?'
    options:
      - text: 'Można je stosować wyłącznie wtedy, gdy na ciało nie działają żadne opory ruchu ani siły tarcia.'
        feedback: 'Brak oporów ruchu to warunek zachowania energii mechanicznej ($E_{m,1} = E_{m,2}$), a nie twierdzenia $W_{\text{wyp}} = \Delta E_k$! Jeśli uwzględnisz pracę tarcia w $W_{\text{wyp}}$, twierdzenie działa nadal.'
      - text: 'Obowiązuje dla punktu materialnego w układzie inercjalnym także przy siłach zmiennych, zakrzywionym torze oraz obecności tarcia – pod warunkiem, że $W_{\text{wyp}}$ jest sumą prac wszystkich działających sił.'
        correct: true
      - text: 'Działa wyłącznie wtedy, gdy siła wypadkowa ma kierunek zgodny z wektorem prędkości ciała.'
        feedback: 'Twierdzenie działa także podczas hamowania (gdy siła wypadkowa jest przeciwna do prędkości i $W_{\text{wyp}} < 0$) oraz na torze krzywoliniowym.'
      - text: 'Pozwala pominąć pracę siły grawitacji, ponieważ jest ona siłą zachowawczą.'
        feedback: 'Pracę grawitacji uwzględnia się albo w $W_{\text{wyp}}$ (wtedy nie piszemy $E_p$), albo przenosi się ją do zmiany energii potencjalnej $\Delta E_p$. Pominięcie jej zupełnie daje błędny wynik.'
    explanation: |
      Twierdzenie $W_{\text{wyp}} = \Delta E_k$ wynika wprost z drugiej zasady dynamiki Newtona i obowiązuje zawsze dla punktu materialnego w układzie inercjalnym – również przy zmiennych siłach i tarciu – o ile $W_{\text{wyp}}$ obejmuje prace wszystkich sił działających na ciało.
  - question: 'Sanki o masie $m = 10\ \text{kg}$ zjeżdżają ze spoczynku ze wzgórza o wysokości $h = 5{,}0\ \text{m}$ ($g = 10\ \text{m/s}^2$). Na samym dole osiągają energię kinetyczną $E_{k,2} = 350\ \text{J}$. Ile wynosi praca sił oporu ruchu $W_{\text{op}}$ wykonana podczas zjazdu?'
    options:
      - text: '$+500\ \text{J}$'
        feedback: '$500\ \text{J}$ to początkowa energia potencjalna ($mgh = 10 \cdot 10 \cdot 5{,}0\ \text{J}$), a nie praca oporów.'
      - text: '$+150\ \text{J}$'
        feedback: 'Uwaga na znak! Opory ruchu działają przeciwnie do przemieszczenia, więc odbierają energię mechaniczną i wykonują pracę ujemną.'
      - text: '$-350\ \text{J}$'
        feedback: '$350\ \text{J}$ to energia kinetyczna, która została na dole – szukamy różnicy $E_{m,2} - E_{m,1}$.'
      - text: '$-150\ \text{J}$'
        correct: true
    explanation: |
      Początkowa energia mechaniczna (na szczycie, względem dołu wzgórza) wynosi $E_{m,1} = mgh = 10\ \text{kg} \cdot 10\ \text{m/s}^2 \cdot 5{,}0\ \text{m} = 500\ \text{J}$, a końcowa $E_{m,2} = 350\ \text{J}$. Z bilansu energii mechanicznej:

      $$
      W_{\text{op}} = E_{m,2} - E_{m,1} = 350\ \text{J} - 500\ \text{J} = -150\ \text{J}
      $$
  - question: 'Z jakiej minimalnej wysokości $h_{\min}$ nad najniższym punktem toru musi ruszyć ze spoczynku wózek (traktowany jako punkt materialny, bez tarcia i oporu powietrza), aby przejechać od wewnętrznej strony pionową pętlę o promieniu $R = 3{,}0\ \text{m}$ bez oderwania się od toru?'
    options:
      - text: '$7{,}5\ \text{m}$'
        correct: true
      - text: '$6{,}0\ \text{m}$'
        feedback: '$6{,}0\ \text{m} = 2R$ to sama wysokość szczytu pętli. Przy starcie z $2R$ wózek miałby na szczycie zerową prędkość i odpadłby od szyn wcześniej!'
      - text: '$3{,}0\ \text{m}$'
        feedback: 'Wysokość $3{,}0\ \text{m} = R$ to dopiero połowa wysokości pętli – wózek nie dojechałby nawet do jej górnej połowy.'
      - text: '$9{,}0\ \text{m}$'
        feedback: 'Wysokość $3R = 9{,}0\ \text{m}$ zapewnia spory zapas nacisku ($N = mg$), ale pytanie dotyczy wysokości minimalnej $h_{\min} = \frac{5}{2}R$.'
    explanation: |
      Warunek nieoderwania się w szczycie ($N \ge 0$) wymaga $v^2 \ge gR$. Z zasady zachowania energii $mgh_{\min} = mg(2R) + \frac{1}{2}m(gR) = \frac{5}{2}mgR$, skąd:

      $$
      h_{\min} = \frac{5}{2}R = 2{,}5 \cdot 3{,}0\ \text{m} = 7{,}5\ \text{m}
      $$
  - question: 'Dwie identyczne kulki puszczono ze spoczynku z tej samej wysokości $h$ po dwóch różnych, gładkich (beztarciowych) zjeżdżalniach: jedna jest prostą równią, a druga ma kształt stromej krzywej przechodzącej w łagodny odcinek. Pomijamy opór powietrza i ruch obrotowy kulek. Porównaj wartości prędkości obu kulek na samym dole.'
    options:
      - text: 'Większą prędkość na dole ma kulka ze zjeżdżalni prostej, ponieważ jej droga jest najkrótsza.'
        feedback: 'Bez tarcia długość drogi nie wpływa na końcową energię kinetyczną – liczy się wyłącznie zmiana wysokości $h$.'
      - text: 'Większą prędkość na dole ma kulka ze zjeżdżalni stromej na początku, ponieważ na starcie szybciej się rozpędziła.'
        feedback: 'Stroma na początku zjeżdżalnia skraca **czas** zjazdu, ale nie zwiększa końcowej wartości prędkości, bo grawitacja jest siłą zachowawczą.'
      - text: 'Obie kulki osiągają na dole dokładnie taką samą wartość prędkości $v = \sqrt{2gh}$.'
        correct: true
      - text: 'Nie da się tego rozstrzygnąć bez podania mas obu kulek.'
        feedback: 'W równaniu $mgh = \frac{1}{2}mv^2$ masa $m$ skraca się całkowicie.'
    explanation: |
      Siła grawitacji jest zachowawcza, a siła reakcji gładkiego toru jest zawsze prostopadła do prędkości i nie wykonuje pracy. Dla obu torów z zasady zachowania energii otrzymujemy $mgh = \frac{1}{2}mv^2$, czyli $v = \sqrt{2gh}$ niezależnie od kształtu zjeżdżalni.
  - question: 'Skrzynię o ciężarze $Q = 400\ \text{N}$ wciągnięto ruchem jednostajnym na równię o wysokości $h = 2{,}0\ \text{m}$ i długości $l = 5{,}0\ \text{m}$, działając wzdłuż równi siłą $F = 200\ \text{N}$. Ile wynosi sprawność tej równi?'
    options:
      - text: '$50\%$'
        feedback: 'Policzono stosunek sił $\frac{F}{Q}$, pomijając różnicę między wysokością $h$ a długością równi $l$.'
      - text: '$80\%$'
        correct: true
      - text: '$40\%$'
        feedback: '$40\%$ to stosunek $\frac{h}{l} = \sin\alpha$, który nie uwzględnia stosunku siły $F$ do ciężaru $Q$.'
      - text: '$100\%$'
        feedback: 'Sprawność $100\%$ wystąpiłaby bez tarcia – wówczas wystarczyłaby siła $Q\sin\alpha = 400 \cdot 0{,}40 = 160\ \text{N}$, a użyto aż $200\ \text{N}$.'
    explanation: |
      Praca użyteczna to podniesienie ciężaru na wysokość $h$: $W_{\text{uż}} = Q \cdot h = 400\ \text{N} \cdot 2{,}0\ \text{m} = 800\ \text{J}$. Praca całkowita siły ciągnącej wynosi $W_{\text{całk}} = F \cdot l = 200\ \text{N} \cdot 5{,}0\ \text{m} = 1\,000\ \text{J}$. Stąd sprawność:

      $$
      \eta = \frac{W_{\text{uż}}}{W_{\text{całk}}} = \frac{800\ \text{J}}{1\,000\ \text{J}} = 0{,}80 = 80\%
      $$
```

```callout
kind: podsumowanie
title: Podsumowanie – najkrótsza ściąga z lekcji
text: |
  - **Twierdzenie o pracy i energii kinetycznej:** $W_{\text{wyp}} = \Delta E_k = \frac{1}{2}mv_2^2 - \frac{1}{2}mv_1^2$ działa zawsze (także przy oporach ruchu i sile zmiennej), gdy zsumujesz prace wszystkich sił.
  - **Siły zachowawcze vs niezachowawcze:** praca grawitacji zależy tylko od zmiany wysokości ($W_g = -\Delta E_p$), natomiast praca tarcia $W_T = -T_k \cdot s < 0$ zależy od całej długości drogi i rozprasza energię mechaniczną w ciepło.
  - **Bilans z tarciem bez błędów znakowych:** $E_{m,2} - E_{m,1} = W_{\text{niezach}}$, czyli dla samego tarcia $E_{k,1} + E_{p,1} = E_{k,2} + E_{p,2} + T_k \cdot s$.
  - **Pionowa pętla bez tarcia:** warunek nieoderwania się $N \ge 0$ w szczycie daje $v_{\min} = \sqrt{gR}$, co przez zasadę zachowania energii wymaga startu z co najmniej $h_{\min} = \frac{5}{2}R$.
  - **Sprawność równi pochyłej:** $\eta = \frac{W_{\text{uż}}}{W_{\text{całk}}} = \frac{mgh}{F \cdot l} = \frac{\sin\alpha}{\sin\alpha + \mu_k\cos\alpha}$ (dla wciągania ruchem jednostajnym równolegle do równi).
```
