---
title: 'Powtórka i sprawdzian klasy I: warsztat pomiarowy, kinematyka, dynamika, pęd, energia i hydrostatyka'
requirements: ["I.1", "I.5", "I.9", "I.14", "II.4", "II.7", "II.9", "II.13", "II.15", "II.16", "II.17", "II.18", "II.20", "II.22", "II.23", "II.24", "II.25"]
minutes: 50
status: recenzja
goals:
  - rozpoznasz bez podpowiedzi w nagłówku zadania, który model fizyczny i które prawo (kinematyka, zasady dynamiki, zasada zachowania pędu, bilans energii czy hydrostatyka) rozwiązuje dany problem,
  - unikniesz siedmiu najczęstszych pułapek mechaniki i hydrostatyki rozszerzonej klasy I,
  - rozwiążesz pięć przekrojowych zadań otwartych w stylu maturalnym, przestrzegając pełnej kontroli znaków, wektorów i jednostek,
  - ocenisz samodzielnie swój poziom opanowania całego roku w ośmiopytaniowym sprawdzianie testowym.
keywords:
  - powtórka klasy I
  - sprawdzian z fizyki rozszerzonej
  - linearyzacja wykresu
  - rzut poziomy
  - równia pochyła
  - tarcie statyczne
  - układ nieinercjalny
  - wahadło balistyczne
  - twierdzenie o pracy i energii
  - U-rurka i prawo Archimedesa
---

## Zanim rozwiążesz sprawdzian: wybierz właściwe prawo i omiń pułapki

Podczas kartkówki z jednego tematu od razu wiadomo, z którego wzoru skorzystać – podpowiada to sam tytuł działu. Na sprawdzianie rocznym i na maturze rozszerzonej zadania z wykresów, kinematyki, dynamiki, zderzeń, energii i hydrostatyki są przemieszane, a jedno polecenie łączy często dwa różne działy (na przykład zasadę zachowania pędu podczas zderzenia z zasadą zachowania energii tuż po nim). Najwięcej punktów ucieka nie na skomplikowanej algebrze, lecz na **jednym naruszonym warunku modelu**: na użyciu wzoru $T_s = \mu_s N$ bez sprawdzenia nierówności, na zastosowaniu zasady zachowania energii kinetycznej w zderzeniu niesprężystym albo na zgubieniu znaku minus przy odbiciu lub pracy tarcia.

Ta lekcja pełni rolę kompletnej mapy kontrolnej całej klasy I. Najpierw masz pod ręką mapę ratunkową z podstaw matematyki i fizyki oraz zestawienie siedmiu najczęstszych pułapek klasy I, następnie pięć przekrojowych zadań otwartych rozwiązanych krok po kroku, a na koniec ośmiopytaniowy sprawdzian testowy.

```recap
title: Mapa ratunkowa – jeśli zacinają się podstawy fizyki lub matematyki
prompt: Jeśli podczas rozwiązywania zadań mechaniki trudność sprawia trygonometria na równi, układ równań, wzór skróconego mnożenia albo przedrostki układu SI, odśwież odpowiedni fundament.
tabs:
  - label: Trygonometria kąta ostrego
    text: 'W trójkącie prostokątnym z kątem ostrym $\alpha$: $\sin\alpha = \frac{\text{przyprostokątna naprzeciw }\alpha}{\text{przeciwprostokątna}}$, $\cos\alpha = \frac{\text{przyprostokątna przy }\alpha}{\text{przeciwprostokątna}}$ oraz $\tan\alpha = \frac{\sin\alpha}{\cos\alpha}$. Pamiętaj test kontrolny dla równi: gdy kąt $\alpha \to 0^\circ$, składowa ściągająca $mg\sin\alpha \to 0$, a nacisk $mg\cos\alpha \to mg$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Otwórz lekcję o sinusie, cosinusie i tangensie
  - label: Równania kwadratowe i układy równań
    text: 'Układy równań z dwiema niewiadomymi (na przykład przyspieszeniem $a$ i naciągiem nici $F_{\text{n}}$ dla dwóch klocków) rozwiązujesz metodą dodawania stronami (naciąg $+F_{\text{n}}$ i $-F_{\text{n}}$ natychmiast znika!) albo metodą podstawiania. W równaniach kwadratowych pamiętaj o odrzuceniu rozwiązań niefizycznych (na przykład ujemnego czasu $t < 0$).'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Otwórz lekcję o równaniach kwadratowych i układach równań
  - label: Wzory skróconego mnożenia
    text: 'Tożsamość $a^2 - b^2 = (a - b)(a + b)$ jest kluczem do zderzeń doskonale sprężystych (rozkład różnicy kwadratów prędkości $v_1^2 - u_1^2 = (v_1 - u_1)(v_1 + u_1)$) oraz do szybkiego przekształcania wzoru kinematycznego $v_2^2 - v_1^2 = 2as$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Otwórz lekcję o wzorach skróconego mnożenia
  - label: Skalary, wektory i przedrostki SI
    text: 'Wielkości wektorowe ($\vec{v}, \vec{a}, \vec{F}, \vec{p}$) mają wartość, kierunek i zwrot – w ruchu wzdłuż jednej prostej kierunek i zwrot zapisujemy znakiem składowej ($+$ albo $-$). Zanim wstawisz liczby do wzorów, przelicz przedrostki na jednostki SI: $1\ \text{km/h} = \frac{1}{3{,}6}\ \text{m/s}$, $1\ \text{g} = 10^{-3}\ \text{kg}$, $1\ \text{cm}^3 = 10^{-6}\ \text{m}^3$, $1\ \text{kPa} = 10^3\ \text{Pa}$.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/skalary-wektory-i-przedrostki
    linkLabel: Otwórz lekcję o skalarach, wektorach i przedrostkach SI
```

## Siedem najczęstszych pułapek mechaniki i hydrostatyki rozszerzonej

Przejrzyj poniższą listę kontrolną przed rozpoczęciem zadań. Przy każdej pułapce znajdziesz dokładny link do lekcji, w której dana zasada jest szczegółowo wyprowadzona i przećwiczona.

| Pułapka | Dlaczego prowadzi do błędu | Jak zrobić poprawnie |
|---|---|---|
| **1. Bezmyślne podstawienie $T_s = \mu_s N$ zamiast sprawdzenia nierówności $T_s \le \mu_s N$** | Wyrażenie $\mu_s N$ określa wyłącznie **maksymalną możliwą** siłę tarcia statycznego tuż przed ruszeniem. Gdy siła próbująca przesunąć ciało jest mniejsza niż $\mu_s N$, ciało stoi i tarcie statyczne równoważy dokładnie tę siłę – wstawienie $\mu_s N$ dawałoby absurdalne przyspieszenie „do tyłu”. | Najpierw porównaj siłę ciągnącą (lub $Q_x$) z granicą $T_{s,\max} = \mu_s N$. Jeśli $F_{\text{ciąg}} \le T_{s,\max}$, ciało pozostaje w spoczynku i $T_s = F_{\text{ciąg}}$; dopiero gdy $F_{\text{ciąg}} > T_{s,\max}$, ciało rusza i przechodzisz na tarcie kinetyczne $T_k = \mu_k N$. Powtórka: [Zasady dynamiki, tarcie i układy ciał](/lekcja/pp2026-lo-1-fizyka-rozszerzony/zasady-dynamiki-tarcie-i-uklady-cial). |
| **2. Pomylenie $mg\sin\alpha$ z $mg\cos\alpha$ albo przyjęcie $N = mg$ na równi lub przy sile ukośnej** | Na równi nacisk jest mniejszy od ciężaru ($N = mg\cos\alpha$), a na płaskim podłożu siła ukośna ciągnąca pod kątem $\beta$ w górę od poziomu dodatkowo odciąża podłoże ($N = mg - F\sin\beta$). Złe $N$ natychmiast psuje siłę tarcia $T = \mu N$. | Zawsze narysuj diagram sił i zapisz równowagę wzdłuż osi prostopadłej do powierzchni ($a_y = 0$), aby wyznaczyć $N$. Sprawdź granicę $\alpha \to 0^\circ$: nacisk $mg\cos 0^\circ = mg$, a składowa ściągająca $mg\sin 0^\circ = 0$. Powtórka: [Ruch na równi pochyłej i pomiar tarcia](/lekcja/pp2026-lo-1-fizyka-rozszerzony/ruch-na-rowni-pochylej-i-pomiar-tarcia). |
| **3. Pominięcie zmiany znaku prędkości w $\Delta p_x = m(v_{2x} - v_{1x})$ przy odbiciu** | Gdy piłka uderza prostopadle w ścianę z prędkością $+v$ i odbija się z prędkością $-v$, wstawienie samych wartości bez znaków daje błędny wynik $m(v - v) = 0$ zamiast rzeczywistej zmiany pędu o wartości $2mv$. | Przed liczeniem pędu i popędu wybierz jawnie zwrot osi $Ox$ i zapisz składowe prędkości ze znakami ($v_{1x} = +v$, $v_{2x} = -v$). Wtedy $\Delta p_x = m(-v - v) = -2mv$, czyli $|\Delta \vec{p}| = 2mv$. Powtórka: [Pęd, popęd i zasada zachowania pędu](/lekcja/pp2026-lo-1-fizyka-rozszerzony/ped-poped-i-zasada-zachowania-pedu). |
| **4. Użycie zasady zachowania energii kinetycznej w zderzeniu niesprężystym (wahadło balistyczne)** | Podczas wbijania się pocisku w drewniany klocek (zderzenie doskonale niesprężyste) zdecydowana większość energii kinetycznej – często ponad $90\%$ – zamienia się w ciepło i odkształcenia, więc $E_{k,\text{przed}} \neq E_{k,\text{po}}$. | Rozdziel zjawisko na **dwa etapy**: podczas samego zderzenia stosuj wyłącznie **zasadę zachowania pędu** ($m v_0 = (m + M)u$), a dopiero **po zderzeniu** (podczas wznoszenia się układu bez oporów powietrza) stosuj zasadę zachowania energii mechanicznej! Powtórka: [Zderzenia sprężyste i niesprężyste](/lekcja/pp2026-lo-1-fizyka-rozszerzony/zderzenia-sprezyste-i-niesprezyste). |
| **5. Zapomnienie o znaku minus w pracy tarcia $W_T = -T_k s$ lub o warunku $N \ge 0$ w pętli pionowej** | Dodanie $+T_k s$ po złej stronie równania sprawia, że tarcie „przyspiesza” ciało! Z kolei przyjęcie $h = 2R$ w pętli daje zerową prędkość na szczycie i odpadnięcie wózka od szyn. | Pisz księgowo $E_{m,1} = E_{m,2} + T_k s$ (albo $E_{m,2} - E_{m,1} = -T_k s$) i sprawdzaj, czy $E_{m,2} < E_{m,1}$. W pętli pionowej nakładaj na szczycie warunek $N + mg = \frac{mv^2}{R}$ z $N \ge 0 \implies v^2 \ge gR \implies h_{\min} = \frac{5}{2}R$. Powtórka: [Twierdzenie o pracy i energia z oporami ruchu](/lekcja/pp2026-lo-1-fizyka-rozszerzony/energia-mechaniczna-twierdzenie-o-pracy-i-tarcie). |
| **6. Wyznaczanie nachylenia prostej trendu z dwóch sąsiednich punktów tabeli bez jednostek** | Sąsiednie punkty pomiarowe leżą blisko siebie i są obarczone rozrzutem przypadkowym, co drastycznie powiększa błąd nachylenia; pominięcie jednostek osi uniemożliwia rozpoznanie wielkości fizycznej. | Dopasuj prostą trendu do wszystkich punktów, odczytaj z samej prostej **dwa szeroko rozstawione punkty** (nie muszą być punktami z tabeli!) i policz $a_{\text{pr}} = \frac{\Delta y}{\Delta x}$ razem z jednostką $\frac{[\text{oś } y]}{[\text{oś } x]}$. Powtórka: [Wykresy, dopasowanie prostej i modele fizyczne](/lekcja/pp2026-lo-1-fizyka-rozszerzony/wykresy-dopasowanie-prostej-i-modele-fizyczne). |
| **7. Pominięcie ciśnienia atmosferycznego $p_0$ lub zły poziom odniesienia w U-rurce z dwiema cieczami** | Na głębokości $h$ ciśnienie całkowite to $p_0 + \rho g h$, a nie samo $\rho g h$ (błąd przekracza $100\ \text{kPa}$!). W U-rurce przyrównanie ciśnień powyżej granicy styku porównuje punkty leżące w różnych cieczach, gdzie równość nie zachodzi. | Rozróżniaj ciśnienie hydrostatyczne ($p_h = \rho g h$) od całkowitego ($p = p_0 + \rho g h$). W otwartej U-rurce prowadź poziomą linię odniesienia **dokładnie na granicy styku obu cieczy** (poniżej jest jedna ciągła ciecz) i zapisuj $\rho_1 h_1 = \rho_2 h_2$. Powtórka: [Ciśnienie hydrostatyczne, naczynia połączone i Archimedes](/lekcja/pp2026-lo-1-fizyka-rozszerzony/cisnienie-hydrostatyczne-naczynia-polaczone-i-archimedes). |

## Przypomnij sobie w obrazie

Dwie pułapki z tabeli najłatwiej rozbroić na rysunku. W każdym przewodniku najpierw pada pytanie – odpowiedz w myślach, zanim przejdziesz dalej.

```scene
model: fizyka/rownia-sily-i-tarcie
title: 'Pułapka 1: ile wynosi tarcie statyczne?'
caption: 'Klocek 3 kg na równi, $\mu_s = 0{,}50$, $\mu_k = 0{,}30$, $g = 10\ \text{m/s}^2$. W krokach z pytaniem tarcie i rachunek są zakryte.'
height: 500
markers: false
params: { tryb: tarcie, katMax: 60, m: 3, mus: 0.5, muk: 0.3, dlugosc: 4 }
controls:
  - { id: kat, label: Kąt nachylenia równi, type: slider, min: 0, max: 60, step: 1, value: 20, unit: '°' }
steps:
  - title: Przypomnij – ile wynosi tarcie?
    text: 'Klocek 3 kg leży na równi nachylonej pod kątem 20°. Czy stoi? Jaką wartość ma siła tarcia: $\mu_s N$, $\mu_k N$, a może jeszcze inną?'
    state: { kat: 20, pytanie: true, wykres: false }
  - title: Sprawdź
    text: 'Składowa zsuwająca $mg\sin 20^\circ \approx 10{,}3\ \text{N}$ nie przekracza granicy $\mu_s N \approx 14{,}1\ \text{N}$, więc klocek stoi. Tarcie statyczne ma dokładnie **10,3 N** – tyle, ile trzeba do równowagi, a nie $\mu_s N$.'
    state: { kat: 20, pytanie: false, wykres: true }
  - title: Przypomnij – kiedy klocek ruszy?
    text: 'Unosimy deskę. Przy jakim kącie klocek zacznie się zsuwać? Czy klocek 6 kg ruszyłby przy innym kącie niż klocek 3 kg?'
    state: { kat: 20, pytanie: true, wykres: false }
  - title: Sprawdź
    text: 'Klocek rusza, gdy $\tan\alpha > \mu_s$, czyli powyżej $\alpha_{gr} \approx 26{,}6^\circ$ – linie na wykresie przecinają się właśnie tam. Masa skraca się, więc kąt graniczny jest taki sam dla każdego klocka z tego materiału. Przy 30° klocek już się zsuwa.'
    state: { kat: 30, pytanie: false, wykres: true }
parts:
  - id: tarcie
    name: Tarcie
    text: 'Statyczne: równe składowej zsuwającej, najwyżej $\mu_s N$. Kinetyczne: $\mu_k N$, przeciwnie do prędkości.'
  - id: wykres
    name: Wykres sił od kąta
    text: 'Fioletowa linia: $mg\sin\alpha$; przerywana: $\mu_s mg\cos\alpha$; gruba pomarańczowa: tarcie, które naprawdę działa.'
  - id: reakcja
    name: Reakcja równi
    text: '$N = mg\cos\alpha$ – mniejsza niż ciężar.'
  - id: klocek
    name: Klocek
    text: 'Masa 3 kg.'
```

```scene
model: fizyka/zderzenia-i-odrzut-rakiety
title: 'Pułapka 4: co się zachowuje w zderzeniu?'
caption: 'Tor powietrzny, prędkości ze znakiem (plus – w prawo). W krokach z pytaniem pokazujemy tylko chwilę przed zderzeniem.'
height: 450
markers: false
params: { tryb: zderzenie }
steps:
  - title: Przypomnij – zderzenie niesprężyste
    text: 'Wózek A (2 kg) jedzie w prawo z prędkością 5 m/s, wózek B (3 kg) stoi. Po zderzeniu sczepiają się. Z jaką prędkością pojadą i ile energii kinetycznej zostanie w ruchu?'
    state: { ma: 2, va: 5, mb: 3, vb: 0, rodzaj: niesprezyste, przed: true }
  - title: Sprawdź
    text: 'Pęd się zachowuje: $2 \cdot 5 = 5 \cdot v$, więc $v = 2\ \text{m/s}$. Energia kinetyczna spada z 25 J do 10 J – 15 J przeszło w energię wewnętrzną zderzaków. Liczenie prędkości z zachowania energii kinetycznej dałoby zły wynik.'
    state: { ma: 2, va: 5, mb: 3, vb: 0, rodzaj: niesprezyste, przed: false }
  - title: Przypomnij – zderzenie sprężyste
    text: 'Te same wózki, ale ze sprężystymi zderzakami. Czy wózek A po zderzeniu pojedzie dalej w prawo, stanie, czy odbije się w lewo? Ile energii kinetycznej zostanie?'
    state: { ma: 2, va: 5, mb: 3, vb: 0, rodzaj: sprezyste, przed: true }
  - title: Sprawdź
    text: 'Lżejszy wózek A odbija się: $u_A = \frac{2 - 3}{2 + 3} \cdot 5 = -1\ \text{m/s}$, a B rusza z $u_B = \frac{2 \cdot 2}{5} \cdot 5 = 4\ \text{m/s}$. Zachowane są oba bilanse: pęd $+10\ \text{kg·m/s}$ i energia kinetyczna 25 J.'
    state: { ma: 2, va: 5, mb: 3, vb: 0, rodzaj: sprezyste, przed: false }
parts:
  - id: ped
    name: Bilans pędu
    text: 'Suma pędów ze znakiem – taka sama przed zderzeniem i po nim w każdym rodzaju zderzenia.'
  - id: energia
    name: Energia kinetyczna
    text: 'Łączna energia kinetyczna obu wózków. Zachowuje się tylko w zderzeniu sprężystym.'
  - id: wozek-a
    name: Wózek A
    text: 'Masa 2 kg.'
  - id: wozek-b
    name: Wózek B
    text: 'Masa 3 kg.'
```

## Zadania otwarte – pięć przekrojowych prób w stylu maturalnym

Zanim weźmiesz kartkę i kalkulator, możesz rozwinąć krótką ściągę po czterech rozdziałach całego kursu klasy I.

```recap
title: Szybka ściąga po rozdziałach klasy I
prompt: Wybierz dział, aby przypomnieć sobie zestaw kluczowych równań i procedur przed rozwiązaniem pięciu zadań otwartych.
tabs:
  - label: Warsztat i wektory
    text: '1) Analiza wymiarowa: każdą jednostkę sprowadzasz do $\text{kg}, \text{m}, \text{s}$ ($1\ \text{N} = 1\ \frac{\text{kg}\cdot\text{m}}{\text{s}^2}$, $1\ \text{J} = 1\ \frac{\text{kg}\cdot\text{m}^2}{\text{s}^2}$, $1\ \text{Pa} = 1\ \frac{\text{kg}}{\text{m}\cdot\text{s}^2}$). 2) Niepewność zaokrąglasz do 1–2 cyfr znaczących, a wynik do tego samego rzędu dziesiętnego. 3) Wektor $\vec{A}$ tworzący kąt skierowany $\alpha$ z dodatnią półosią $Ox$ ma składowe $A_x = A\cos\alpha$, $A_y = A\sin\alpha$ oraz wartość $A = \sqrt{A_x^2 + A_y^2}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wektory-i-rozkladanie-na-skladowe
    linkLabel: Otwórz lekcję o wektorach i składowych
  - label: Kinematyka 1D, 2D i okrąg
    text: '1) Ruch prostoliniowy jednostajnie zmienny: $v_x = v_{0x} + a_x t$, $\Delta x = v_{0x} t + \frac{1}{2} a_x t^2$, $v_x^2 - v_{0x}^2 = 2 a_x \Delta x$; pole pod wykresem $v_x(t)$ ze znakiem daje składową przemieszczenia $\Delta x$, a dla $v_x \ge 0$ także drogę $s$. 2) Rzut poziomy: $x(t) = v_0 t$ i $y(t) = H - \frac{1}{2}gt^2$, czas lotu $t = \sqrt{\frac{2H}{g}}$, zasięg $Z = v_0 t$. 3) Okrąg: $\omega = \frac{2\pi}{T} = 2\pi f$, $v = \omega R$, $a_{\text{dośr}} = \frac{v^2}{R} = \omega^2 R$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/ruchy-zlozone-wzglednosc-i-rzut-poziomy
    linkLabel: Otwórz lekcję o ruchach złożonych i rzucie poziomym
  - label: Dynamika, równia i pęd
    text: '1) II zasada Newtona w układzie inercjalnym (dla stałej masy): $\vec{F}_{\text{wyp}} = m\vec{a}$, a dla siły uśrednionej w czasie $\vec{F}_{\text{wyp, śr}} = \frac{\Delta\vec{p}}{\Delta t}$. 2) Tarcie: $0 \le T_s \le \mu_s N$ (spoczynek), $T_k = \mu_k N$ (poślizg). 3) Układ nieinercjalny w ruchu postępowym o przyspieszeniu $\vec{a}_0$: dopisujemy siłę bezwładności $\vec{F}_b = -m\vec{a}_0$. 4) Zderzenia w układzie izolowanym: pęd całkowity jest zachowany zawsze; energia kinetyczna tylko w zderzeniu doskonale sprężystym.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/uklady-inercjalne-nieinercjalne-i-sila-bezwladnosci
    linkLabel: Otwórz lekcję o układach nieinercjalnych
  - label: Praca, energia i hydrostatyka
    text: '1) Praca: $W = F s \cos\alpha$, a dla siły zmiennej pole pod wykresem $F(x)$ (lub moc pod $P(t)$). 2) Bilans energii: $W_{\text{wyp}} = \Delta E_k$ oraz $E_{m,2} - E_{m,1} = W_{\text{niezach}}$ (dla tarcia $E_{m,1} = E_{m,2} + T_k s$). 3) Hydrostatyka: $p = p_0 + \rho g h$, w U-rurce $\rho_1 h_1 = \rho_2 h_2$, siła wyporu $F_w = \rho_c V_{\text{zan}} g$, dla pływającego ciała jednorodnego $\frac{V_{\text{zan}}}{V} = \frac{\rho_{\text{ciała}}}{\rho_c}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/praca-moc-i-pole-pod-wykresem
    linkLabel: Otwórz lekcję o pracy, mocy i polu pod wykresem
```

Rozwiąż każde z pięciu zadań na kartce, a dopiero potem sprawdź pełny tok rozumowania krok po kroku.

```reveal
title: 'Zadanie 1: Linearyzacja wykresu spadku swobodnego, zapis z niepewnością i rzut poziomy'
prompt: 'a) W doświadczeniu ze swobodnym spadkiem kulki zlinearyzowano zależność drogi $h$ od czasu, sporządzając wykres $h(t^2)$. Dopasowana prosta trendu przechodzi przez dwa szeroko rozstawione punkty odczytane z samej prostej: $A(0{,}000\ \text{s}^2;\; 0{,}00\ \text{m})$ oraz $B(0{,}400\ \text{s}^2;\; 1{,}96\ \text{m})$. Wyznacz współczynnik kierunkowy tej prostej $a_{\text{pr}}$ (wraz z jednostką) oraz przyspieszenie ziemskie $g$. Zapisz poprawnie wynik końcowy $g \pm \Delta g$, jeśli niepewność wyznaczenia przyspieszenia wynosi $\Delta g = 0{,}16\ \text{m/s}^2$ (zaokrąglij niepewność do jednej cyfry znaczącej). b) Tę samą kulkę wyrzucono poziomo ze stołu o wysokości $H = 1{,}225\ \text{m}$ z prędkością początkową $v_0 = 4{,}0\ \text{m/s}$ (przyjmujemy wyznaczone $g = 9{,}80\ \text{m/s}^2$, zaniedbujemy opór powietrza). Oblicz czas lotu $t$, zasięg poziomy $Z$ oraz wartość wektora prędkości końcowej $v_k$ tuż przed uderzeniem o podłogę.'
hint: 'W podpunkcie a) porównaj wzór $h = \frac{1}{2}g \cdot t^2$ z równaniem prostej $y = a_{\text{pr}} \cdot x$, więc $a_{\text{pr}} = \frac{1}{2}g$, czyli $g = 2a_{\text{pr}}$ (nie zgub czynnika $2$!). W podpunkcie b) rozdziel ruch na niezależny ruch jednostajny w poziomie i spadek swobodny w pionie, a wartość prędkości końcowej policz z twierdzenia Pitagorasa $v_k = \sqrt{v_x^2 + v_y^2}$.'
idea: 'Łączymy warsztat analizy wykresu z kinematyką dwuwymiarową: nachylenie prostej $h(t^2)$ daje połowę przyspieszenia ziemskiego, a w rzucie poziomym ruch pionowy wyznacza czas lotu, który podstawiamy do ruchu poziomego i do składowej pionowej prędkości.'
parts:
  - label: 'a) Nachylenie prostej trendu $h(t^2)$ i zapis $g \pm \Delta g$'
    task: 'a_{\text{pr}} = \;?, \quad g \pm \Delta g = \;?'
    steps:
      - text: 'Dla spadku swobodnego ze spoczynku obowiązuje model $h = \frac{1}{2} g t^2$. Na osi pionowej mamy $h$, a na osi poziomej $t^2$, więc współczynnik kierunkowy prostej trendu jest równy $a_{\text{pr}} = \frac{1}{2}g$. Obliczamy go ze współrzędnych dwóch odległych punktów prostej $A$ i $B$:'
        eq: '\begin{gathered} a_{\text{pr}} = \frac{h_B - h_A}{t_B^2 - t_A^2} \\ = \frac{1{,}96\ \text{m} - 0{,}00\ \text{m}}{0{,}400\ \text{s}^2 - 0{,}000\ \text{s}^2} \end{gathered}'
        op: 'Wykonujemy dzielenie i sprawdzamy jednostkę współczynnika kierunkowego'
        why: 'Iloraz metrów przez sekundy do kwadratu daje bezpośrednio $\text{m/s}^2$, co potwierdza fizyczny sens nachylenia.'
      - eq: 'a_{\text{pr}} = 4{,}90\ \text{m/s}^2'
        op: 'Wyznaczamy $g$ ze związku $a_{\text{pr}} = \frac{1}{2}g$, mnożąc obie strony przez $2$'
        why: 'Nachylenie prostej $h(t^2)$ to dopiero **połowa** przyspieszenia $g$ – bardzo częstym błędem jest utożsamienie $a_{\text{pr}}$ z samym $g$.'
      - eq: '\begin{gathered} g = 2 \cdot a_{\text{pr}} \\ = 2 \cdot 4{,}90\ \text{m/s}^2 = 9{,}80\ \text{m/s}^2 \end{gathered}'
        op: 'Zaokrąglamy niepewność $\Delta g = 0{,}16\ \text{m/s}^2$ do jednej cyfry znaczącej i dopasowujemy rząd dziesiętny wyniku $g$'
        why: 'Zaokrąglając niepewność $\Delta g = 0{,}16\ \text{m/s}^2$ do jednej cyfry znaczącej, otrzymujemy $\Delta g = 0{,}2\ \text{m/s}^2$ (pierwsze miejsce po przecinku), więc wynik $9{,}80$ również zapisujemy do pierwszego miejsca po przecinku: $9{,}8$.'
    final: '\begin{gathered} a_{\text{pr}} = 4{,}90\ \text{m/s}^2 \\ g = (9{,}8 \pm 0{,}2)\ \text{m/s}^2 \end{gathered}'
  - label: 'b) Czas lotu, zasięg i prędkość końcowa w rzucie poziomym'
    task: 't = \;?, \quad Z = \;?, \quad v_k = \;?'
    steps:
      - text: 'W pionie kulka wykonuje spadek swobodny z wysokości $H = 1{,}225\ \text{m}$ (niezależnie od poziomej prędkości $v_0$), więc $H = \frac{1}{2}g t^2$.'
        eq: '\begin{gathered} t = \sqrt{\frac{2H}{g}} = \sqrt{\frac{2 \cdot 1{,}225\ \text{m}}{9{,}80\ \text{m/s}^2}} \\ = \sqrt{\frac{2{,}45}{9{,}80}\ \text{s}^2} = \sqrt{0{,}25\ \text{s}^2} \end{gathered}'
        op: 'Obliczamy pierwiastek, aby otrzymać dodatni czas lotu $t$'
        why: 'Jednostki pod pierwiastkiem: $\frac{\text{m}}{\text{m/s}^2} = \text{s}^2$, a po spierwiastkowaniu dostajemy $\text{s}$.'
      - eq: 't = 0{,}50\ \text{s}'
        op: 'Wyznaczamy zasięg poziomy $Z = v_0 t$ oraz wartości składowych prędkości tuż przed uderzeniem o podłogę'
        why: 'W poziomie brak sił ($a_x = 0$), więc $v_x = v_0 = 4{,}0\ \text{m/s}$ jest stałe, a wartość składowej pionowej rośnie jednostajnie: $v_y = g t$.'
      - eq: '\begin{gathered} Z = v_0 \cdot t = 4{,}0\ \text{m/s} \cdot 0{,}50\ \text{s} = 2{,}0\ \text{m} \\ v_x = 4{,}0\ \text{m/s} \\ v_y = 9{,}80\ \text{m/s}^2 \cdot 0{,}50\ \text{s} = 4{,}9\ \text{m/s} \end{gathered}'
        op: 'Składamy prostopadłe składowe $v_x$ i $v_y$ z twierdzenia Pitagorasa, aby wyznaczyć wartość wektora prędkości końcowej $v_k$'
        why: 'Przy osi $Oy$ skierowanej w górę składowa pionowa prędkości wynosi $v_{ky} = -gt = -4{,}9\ \text{m/s}$, a wektor $\vec{v}_k = [v_x, -v_y]$ jest skierowany ukośnie w dół – nigdy nie dodajemy $v_x + v_y$ arytmetycznie!'
      - eq: '\begin{gathered} v_k = \sqrt{v_x^2 + v_y^2} = \sqrt{(4{,}0)^2 + (4{,}9)^2}\ \text{m/s} \\ = \sqrt{16{,}00 + 24{,}01}\ \text{m/s} = \sqrt{40{,}01}\ \text{m/s} \end{gathered}'
        op: 'Obliczamy pierwiastek i zaokrąglamy do dwóch cyfr znaczących (zgodnie z daną $v_0 = 4{,}0\ \text{m/s}$)'
    final: '\begin{gathered} t = 0{,}50\ \text{s}, \quad Z = 2{,}0\ \text{m} \\ v_k \approx 6{,}3\ \text{m/s} \end{gathered}'
result: 'Nachylenie prostej wynosi $a_{\text{pr}} = 4{,}90\ \text{m/s}^2$, a wynik pomiaru $g = (9{,}8 \pm 0{,}2)\ \text{m/s}^2$ jest zgodny w granicach niepewności z wartością tablicową $9{,}81\ \text{m/s}^2$. W rzucie poziomym kulka leci $t = 0{,}50\ \text{s}$, osiąga zasięg $Z = 2{,}0\ \text{m}$ i uderza o podłogę z prędkością o wartości $v_k \approx 6{,}3\ \text{m/s}$.'
```

```reveal
title: 'Zadanie 2: Klocek na równi pochyłej – test tarcia statycznego i przyspieszenie zjazdu'
prompt: 'Na równi pochyłej o wysokości $h = 3{,}0\ \text{m}$ i długości $l = 5{,}0\ \text{m}$ ($\sin\alpha = 0{,}60$, $\cos\alpha = 0{,}80$) położono nieruchomy klocek o masie $m = 4{,}0\ \text{kg}$ (przyjmujemy $g = 10\ \text{m/s}^2$, zaniedbujemy opór powietrza). Współczynnik tarcia statycznego wynosi $\mu_s = 0{,}50$, a tarcia kinetycznego $\mu_k = 0{,}30$. a) Sprawdź, czy klocek zacznie się samoczynnie zsuwać, porównując składową ciężaru $Q_x$ z maksymalnym tarciem statycznym $T_{s,\max}$. Podaj też, ile wynosiłaby rzeczywista siła tarcia statycznego $T_s$, gdyby współczynnik tarcia statycznego był równy $\mu_s'' = 0{,}80$. b) Oblicz wartość przyspieszenia $a$ zsuwającego się klocka (dla $\mu_k = 0{,}30$) oraz wartość jego prędkości $v$ u podnóża równi.'
hint: 'W podpunkcie a) oblicz najpierw $Q_x = mg\sin\alpha$ oraz $N = mg\cos\alpha$, a potem $T_{s,\max} = \mu_s N$. Pamiętaj, że gdy $T_{s,\max} \ge Q_x$, klocek stoi i $T_s = Q_x$ (nie $\mu_s N$!). W podpunkcie b) podczas zsuwania stosuj współczynnik tarcia kinetycznego $\mu_k = 0{,}30$, a prędkość u podnóża policz ze wzoru $v^2 = 2al$ (lub z bilansu energii!).'
idea: 'Najpierw weryfikujemy warunek ruszenia $Q_x > \mu_s N$, unikając pułapki z tarciem statycznym, a po potwierdzeniu poślizgu przechodzimy na tarcie kinetyczne $T_k = \mu_k N$, by wyznaczyć przyspieszenie $a$ i prędkość u podnóża $v$.'
parts:
  - label: 'a) Test tarcia statycznego dla $\mu_s = 0{,}50$ oraz dla $\mu_s'' = 0{,}80$'
    task: 'Q_x \;\text{ vs }\; T_{s,\max}'
    steps:
      - text: 'Rozkładamy ciężar klocka $Q = mg = 4{,}0\ \text{kg} \cdot 10\ \text{m/s}^2 = 40\ \text{N}$ na składową wzdłuż równi $Q_x$ oraz prostopadłą do równi $Q_y$ (która równoważy siłę reakcji równi $N$).'
        eq: '\begin{gathered} Q_x = mg\sin\alpha = 40\ \text{N} \cdot 0{,}60 = 24\ \text{N} \\ N = Q_y = mg\cos\alpha = 40\ \text{N} \cdot 0{,}80 = 32\ \text{N} \end{gathered}'
        op: 'Obliczamy maksymalną siłę tarcia statycznego $T_{s,\max} = \mu_s N$ dla $\mu_s = 0{,}50$'
        why: 'Klocek ruszy w dół równi dokładnie wtedy, gdy składowa ściągająca $Q_x$ przewyższy graniczną siłę tarcia statycznego $T_{s,\max}$.'
      - eq: '\begin{gathered} T_{s,\max} = \mu_s N \\ = 0{,}50 \cdot 32\ \text{N} = 16\ \text{N} < 24\ \text{N} = Q_x \end{gathered}'
        op: 'Sprawdzamy drugi przypadek z treści zadania: $\mu_s'' = 0{,}80$'
        why: 'Dla $\mu_s = 0{,}50$ klocek zsuwa się w dół. Teraz testujemy granicę tarcia statycznego przy bardziej chropowatej powierzchni ($\mu_s'' = 0{,}80$).'
      - eq: '\begin{gathered} T_{s,\max}'' = \mu_s'' N \\ = 0{,}80 \cdot 32\ \text{N} = 25{,}6\ \text{N} \ge 24\ \text{N} = Q_x \end{gathered}'
        op: 'Odczytujemy rzeczywistą wartość tarcia statycznego w spoczynku dla $\mu_s'' = 0{,}80$'
        why: 'Ponieważ granica $25{,}6\ \text{N}$ nie została przekroczona, klocek pozostaje w spoczynku – tarcie statyczne dostosowuje się dokładnie do siły ściągającej $Q_x = 24\ \text{N}$ (NIE wynosi $25{,}6\ \text{N}$!).'
    final: '\begin{gathered} \text{Dla } \mu_s = 0{,}50\text{: zsuwa się} \\ \text{Dla } \mu_s'' = 0{,}80\text{: stoi i } T_s = 24\ \text{N} \end{gathered}'
  - label: 'b) Przyspieszenie zjazdu $a$ i prędkość u podnóża $v$'
    task: 'a = \;?, \quad v = \;?'
    steps:
      - text: 'Skoro klocek zsuwa się w dół równi, działa na niego tarcie kinetyczne skierowane w górę równi o wartości $T_k = \mu_k N$ (z $\mu_k = 0{,}30$).'
        eq: 'T_k = \mu_k N = 0{,}30 \cdot 32\ \text{N} = 9{,}6\ \text{N}'
        op: 'Zapisujemy II zasadę dynamiki Newtona wzdłuż równi w dół ($F_{\text{wyp}} = Q_x - T_k$)'
        why: 'Składowa $Q_x$ ciągnie klocek w dół, a tarcie kinetyczne $T_k$ hamuje zjazd w górę równi.'
      - eq: '\begin{gathered} a = \frac{Q_x - T_k}{m} = \frac{24\ \text{N} - 9{,}6\ \text{N}}{4{,}0\ \text{kg}} \\ = \frac{14{,}4\ \text{N}}{4{,}0\ \text{kg}} = 3{,}6\ \text{m/s}^2 \end{gathered}'
        op: 'Wyznaczamy prędkość u podnóża równi po przebyciu drogi $l = 5{,}0\ \text{m}$ ze spoczynku ($v_0 = 0$) ze wzoru $v^2 = 2 a l$'
        why: 'Ruch wzdłuż równi odbywa się ze stałym przyspieszeniem $a = 3{,}6\ \text{m/s}^2$, więc wzór bez czasu natychmiast daje kwadrat prędkości końcowej.'
      - eq: '\begin{gathered} v = \sqrt{2 a l} \\ = \sqrt{2 \cdot 3{,}6\ \text{m/s}^2 \cdot 5{,}0\ \text{m}} = \sqrt{36\ \text{m}^2/\text{s}^2} \end{gathered}'
        op: 'Obliczamy pierwiastek'
    final: 'a = 3{,}6\ \text{m/s}^2, \quad v = 6{,}0\ \text{m/s}'
result: 'Dla $\mu_s = 0{,}50$ klocek zsuwa się z przyspieszeniem $a = 3{,}6\ \text{m/s}^2$ i u podnóża równi osiąga prędkość $v = 6{,}0\ \text{m/s}$ (kontrola energetyczna: $mgh - T_k l = 120\ \text{J} - 48\ \text{J} = 72\ \text{J} = \frac{1}{2} \cdot 4{,}0 \cdot 6{,}0^2\ \text{J}$!). Gdyby $\mu_s'' = 0{,}80$, klocek stałby nieruchomo z tarciem statycznym $T_s = 24\ \text{N}$.'
```

```reveal
title: 'Zadanie 3: Wahadło w przyspieszającym pociągu oraz bezpieczny zakręt samochodu'
prompt: 'a) W pociągu przyspieszającym poziomo ze stałym przyspieszeniem $\vec{a}_0$ nić wahadła o masie $m$ odchyliła się od pionu do tyłu o stały kąt $\alpha$ taki, że $\tan\alpha = 0{,}250$ (przyjmujemy $g = 9{,}81\ \text{m/s}^2$, pomijamy ruch powietrza w wagonie). Zapisz warunki równowagi kulki w układzie nieinercjalnym wagonu i oblicz wartość przyspieszenia pociągu $a_0$. b) Samochód wjeżdża na płaski, poziomy zakręt w kształcie łuku okręgu o promieniu $R = 50\ \text{m}$. Współczynnik tarcia statycznego opon o suchy asfalt wynosi $\mu_s = 0{,}80$ (przyjmujemy $g = 10\ \text{m/s}^2$). Oblicz maksymalną bezpieczną prędkość $v_{\max}$ (w $\text{m/s}$ i $\text{km/h}$), z jaką samochód może pokonać zakręt bez poślizgu bocznego.'
hint: 'W podpunkcie a) w układzie nieinercjalnym wagonu na kulkę działają trzy równoważące się siły: ciężar $mg$ w dół, naciąg nici $\vec{N}$ wzdłuż nici i siła bezwładności $F_b = m a_0$ poziomo w tył – podziel równanie poziome przez pionowe! W podpunkcie b) rolę siły dośrodkowej $\frac{mv^2}{R}$ pełni tarcie statyczne boczne $T_s \le \mu_s mg$.'
idea: 'Oba podpunkty pokazują dwa kluczowe mechanizmy dynamiki: opis pozornej równowagi za pomocą siły bezwładności w układzie nieinercjalnym oraz wyznaczanie granicznej prędkości w ruchu po okręgu z warunku tarcia statycznego.'
parts:
  - label: 'a) Przyspieszenie pociągu z odchylenia wahadła'
    task: 'a_0 = \;?'
    steps:
      - text: 'W układzie nieinercjalnym związanym z wagonem kulka pozostaje w spoczynku pod działaniem ciężaru $mg$ (w dół), siły bezwładności $F_b = m a_0$ (poziomo w tył, przeciwnie do $\vec{a}_0$) oraz naciągu nici $\vec{N}$ (rozłożonego na $N_x = N\sin\alpha$ w przód i $N_y = N\cos\alpha$ w górę).'
        eq: 'N\sin\alpha = m a_0 \qquad \text{oraz} \qquad N\cos\alpha = m g'
        op: 'Dzielimy pierwsze równanie stronami przez drugie równanie'
        why: 'Nieznany naciąg nici $N > 0$ oraz nieznana masa kulki $m > 0$ skracają się całkowicie, a $\frac{\sin\alpha}{\cos\alpha} = \tan\alpha$.'
      - eq: '\begin{gathered} \frac{N\sin\alpha}{N\cos\alpha} = \frac{m a_0}{m g} \\ \tan\alpha = \frac{a_0}{g} \end{gathered}'
        op: 'Mnożymy obie strony przez $g$ i podstawiamy $g = 9{,}81\ \text{m/s}^2$, $\tan\alpha = 0{,}250$'
        why: 'Tangens kąta jest bezwymiarowy, więc $a_0$ przyjmuje jednostkę przyspieszenia $g$ ($\text{m/s}^2$).'
      - eq: '\begin{gathered} a_0 = g \tan\alpha \\ = 9{,}81\ \text{m/s}^2 \cdot 0{,}250 = 2{,}4525\ \text{m/s}^2 \end{gathered}'
        op: 'Zaokrąglamy wynik do trzech cyfr znaczących (zgodnie z danymi $0{,}250$ i $9{,}81$)'
    final: 'a_0 \approx 2{,}45\ \text{m/s}^2'
  - label: 'b) Maksymalna prędkość na płaskim zakręcie'
    task: 'v_{\max} = \;?'
    steps:
      - text: 'Na płaskim zakręcie jedyną poziomą siłą skierowaną do środka łuku jest boczne tarcie statyczne opon o asfalt ($F_{\text{dośr}} = T_s = \frac{mv^2}{R}$). Ponieważ samochód nie wpada w poślizg, obowiązuje nierówność $T_s \le \mu_s N = \mu_s m g$.'
        eq: '\frac{m v^2}{R} \le \mu_s m g'
        op: 'Dzielimy obie strony przez dodatnią masę $m$ i mnożymy przez $R > 0$'
        why: 'Masa samochodu skraca się całkowicie: w modelu suchego tarcia bez aerodynamiki ciężarówka i lekkie auto mają tę samą graniczną prędkość przy jednakowym $\mu_s$!'
      - eq: 'v^2 \le \mu_s g R'
        op: 'Wyciągamy pierwiastek dla wartości granicznej ($v_{\max}$ odpowiada równości)'
        why: 'Z nierówności $v \le \sqrt{\mu_s g R}$ wynika, że największa bezpieczna prędkość bez poślizgu wynosi $v_{\max} = \sqrt{\mu_s g R}$.'
      - eq: 'v_{\max} = \sqrt{\mu_s g R}'
        op: 'Sprawdzamy jednostki i podstawiamy $\mu_s = 0{,}80$, $g = 10\ \text{m/s}^2$, $R = 50\ \text{m}$'
        why: 'Jednostki pod pierwiastkiem: $\frac{\text{m}}{\text{s}^2} \cdot \text{m} = \frac{\text{m}^2}{\text{s}^2}$, po spierwiastkowaniu $\text{m/s}$.'
      - eq: '\begin{gathered} v_{\max} = \sqrt{0{,}80 \cdot 10\ \text{m/s}^2 \cdot 50\ \text{m}} \\ = \sqrt{400\ \text{m}^2/\text{s}^2} = 20\ \text{m/s} \end{gathered}'
        op: 'Przeliczamy wynik z $\text{m/s}$ na $\text{km/h}$, mnożąc przez $3{,}6$'
        why: '$1\ \text{m/s} = 3{,}6\ \text{km/h}$, więc $20 \cdot 3{,}6 = 72$.'
    final: 'v_{\max} = 20\ \text{m/s} = 72\ \text{km/h}'
result: 'Pociąg przyspiesza z wartością $a_0 \approx 2{,}45\ \text{m/s}^2$, a maksymalna bezpieczna prędkość na płaskim zakręcie wynosi $v_{\max} = 20\ \text{m/s}$ ($72\ \text{km/h}$).'
```

```reveal
title: 'Zadanie 4: Wahadło balistyczne – kiedy zachowuje się pęd, a kiedy energia?'
prompt: 'Pocisk o masie $m = 20\ \text{g} = 0{,}020\ \text{kg}$ lecący poziomo z prędkością $v_0 = 200\ \text{m/s}$ uderza w spoczywający drewniany klocek wahadła balistycznego o masie $M = 1{,}98\ \text{kg}$ i grzęźnie w nim (zderzenie doskonale niesprężyste trwa bardzo krótko; zaniedbujemy opór powietrza i masę linek zawieszenia; przyjmujemy $g = 10\ \text{m/s}^2$). Oblicz: a) wartość prędkości $u$ klocka wraz z pociskiem tuż po zderzeniu, b) maksymalną wysokość $h$, na jaką wzniesie się klocek z pociskiem po zderzeniu, c) jaki procent początkowej energii kinetycznej pocisku zamienił się podczas zderzenia w ciepło i odkształcenie drewna.'
hint: 'Nie wolno pisać $\frac{1}{2}mv_0^2 = (m+M)gh$! Najpierw w etapie I (zderzenie) użyj wyłącznie zasady zachowania pędu $m v_0 = (m + M) u$, aby obliczyć $u$. Dopiero w etapie II (ruch wahadła w górę bez oporów) użyj zasady zachowania energii mechanicznej $\frac{1}{2}(m+M)u^2 = (m+M)gh$.'
idea: 'Rozdzielamy zjawisko na krótki akt zderzenia niesprężystego (zachowany jest pęd, ale nie energia kinetyczna) oraz następujące po nim swobodne wzniesienie wahadła (zachowana jest energia mechaniczna układu).'
parts:
  - label: 'a) Prędkość układu $u$ tuż po zderzeniu (zasada zachowania pędu)'
    task: 'u = \;?'
    steps:
      - text: 'Podczas bardzo krótkiego zderzenia linki zawieszenia wiszą pionowo (grawitacja i naciąg linek są pionowe), a opór powietrza pomijamy, więc brak poziomych sił zewnętrznych i składowa pozioma pędu układu „pocisk + klocek” jest zachowana:'
        eq: 'm v_0 + M \cdot 0 = (m + M) u'
        op: 'Dzielimy obie strony przez całkowitą masę układu $(m + M)$'
        why: 'Po zderzeniu pocisk i klocek tworzą jedno ciało o masie $m + M = 0{,}020\ \text{kg} + 1{,}98\ \text{kg} = 2{,}00\ \text{kg}$.'
      - eq: '\begin{gathered} u = \frac{m v_0}{m + M} \\ = \frac{0{,}020\ \text{kg} \cdot 200\ \text{m/s}}{0{,}020\ \text{kg} + 1{,}98\ \text{kg}} \\ = \frac{4{,}0\ \text{kg}\cdot\text{m/s}}{2{,}00\ \text{kg}} \end{gathered}'
        op: 'Wykonujemy dzielenie i sprawdzamy jednostkę ($\frac{\text{kg}\cdot\text{m/s}}{\text{kg}} = \text{m/s}$)'
    final: 'u = 2{,}0\ \text{m/s}'
  - label: 'b) Maksymalna wysokość wzniesienia $h$ (zasada zachowania energii po zderzeniu)'
    task: 'h = \;?'
    steps:
      - text: 'Tuż po zderzeniu układ o masie $(m + M)$ ma prędkość $u = 2{,}0\ \text{m/s}$ na poziomie odniesienia $h = 0$. Podczas wznoszenia na linkach siła naciągu jest prostopadła do toru ($W_N = 0$), a opór powietrza pomijamy, więc energia mechaniczna jest zachowana:'
        eq: '\frac{1}{2}(m + M) u^2 = (m + M) g h'
        op: 'Dzielimy obie strony przez dodatni iloczyn $(m + M) g$'
        why: 'Łączna masa $(m + M)$ skraca się po obu stronach równania.'
      - eq: '\begin{gathered} h = \frac{u^2}{2g} = \frac{(2{,}0\ \text{m/s})^2}{2 \cdot 10\ \text{m/s}^2} \\ = \frac{4{,}0\ \text{m}^2/\text{s}^2}{20\ \text{m/s}^2} \end{gathered}'
        op: 'Wykonujemy dzielenie'
    final: 'h = 0{,}20\ \text{m} = 20\ \text{cm}'
  - label: 'c) Procent utraconej energii kinetycznej w zderzeniu'
    task: '\frac{\Delta E_{\text{str}}}{E_{k,1}} \cdot 100\%'
    steps:
      - text: 'Obliczamy energię kinetyczną układu bezpośrednio przed zderzeniem ($E_{k,1}$) oraz bezpośrednio po zderzeniu ($E_{k,2}$):'
        eq: '\begin{gathered} E_{k,1} = \frac{1}{2} m v_0^2 \\ = \frac{1}{2} \cdot 0{,}020\ \text{kg} \cdot (200\ \text{m/s})^2 = 400\ \text{J} \\ E_{k,2} = \frac{1}{2}(m + M) u^2 \\ = \frac{1}{2} \cdot 2{,}00\ \text{kg} \cdot (2{,}0\ \text{m/s})^2 = 4{,}0\ \text{J} \end{gathered}'
        op: 'Obliczamy stratę energii $\Delta E_{\text{str}} = E_{k,1} - E_{k,2}$ i dzielimy ją przez $E_{k,1}$'
        why: 'Różnica $400\ \text{J} - 4{,}0\ \text{J} = 396\ \text{J}$ zamieniła się w ciepło oraz pracę rozrywania włókien drewna.'
      - eq: '\begin{gathered} \frac{\Delta E_{\text{str}}}{E_{k,1}} \cdot 100\% \\ = \frac{400\ \text{J} - 4{,}0\ \text{J}}{400\ \text{J}} \cdot 100\% \\ = \frac{396}{400} \cdot 100\% \end{gathered}'
        op: 'Obliczamy ułamek procentowy'
    final: '99\% \text{ początkowej energii kinetycznej}'
result: 'Tuż po zderzeniu klocek z pociskiem rusza z prędkością $u = 2{,}0\ \text{m/s}$ i wznosi się na wysokość $h = 20\ \text{cm}$. Aż $99\%$ początkowej energii kinetycznej pocisku rozproszyło się podczas zderzenia – dlatego bezpośrednie przyrównanie $\frac{1}{2}mv_0^2$ do $(m+M)gh$ dałoby wynik zawyżony stukrotnie ($20\ \text{m}$ zamiast $20\ \text{cm}$)!'
```

```reveal
title: 'Zadanie 5: Hydrostatyka – U-rurka z naftą i wodą oraz nośność drewnianej tratwy'
prompt: 'a) W otwartej U-rurce znajduje się woda o gęstości $\rho_w = 1\,000\ \text{kg/m}^3$. Do jednego ramienia dolano naftę o gęstości $\rho_n = 800\ \text{kg/m}^3$ (nie miesza się z wodą), uzyskując słupek nafty o wysokości $h_n = 15\ \text{cm}$. Oblicz różnicę poziomów $\Delta h = h_n - h_w$ górnych powierzchni nafty i wody. b) Płaska drewniana tratwa o masie $m_t = 180\ \text{kg}$ i całkowitej objętości $V = 0{,}30\ \text{m}^3$ pływa w wodzie słodkiej ($\rho_w = 1\,000\ \text{kg/m}^3$, przyjmujemy $g = 10\ \text{m/s}^2$). Oblicz, jaki procent objętości tratwy jest zanurzony bez ładunku, oraz jaką maksymalną masę $m_{\text{ład}}$ ładunku można położyć na tratwie, zanim jej górna powierzchnia zrówna się z lustrem wody.'
hint: 'W podpunkcie a) prowadź poziom odniesienia na granicy styku nafty i wody: $\rho_n h_n = \rho_w h_w$. W podpunkcie b) wyznacz średnią gęstość tratwy $\rho_t = \frac{m_t}{V}$ i użyj $\frac{V_{\text{zan}}}{V} = \frac{\rho_t}{\rho_w}$, a przy pełnym zanurzeniu zapisz $F_{w,\max} = (m_t + m_{\text{ład}}) g$.'
idea: 'W obu podpunktach stosujemy warunki równowagi hydrostatycznej: w U-rurce równoważymy ciśnienia na poziomie styku obu cieczy, a dla tratwy równoważymy ciężar tratwy (i ładunku) z siłą wyporu prawa Archimedesa.'
parts:
  - label: 'a) Różnica poziomów cieczy w U-rurce'
    task: '\Delta h = h_n - h_w'
    steps:
      - text: 'Wybieramy poziom odniesienia dokładnie na granicy styku nafty i wody. Poniżej tej linii w obu ramionach znajduje się ciągła woda, więc ciśnienia całkowite na tej linii są równe ($p_0$ i $g$ skracają się po obu stronach):'
        eq: '\rho_n h_n = \rho_w h_w'
        op: 'Dzielimy obie strony przez $\rho_w$ i podstawiamy $h_n = 15\ \text{cm}$, $\rho_n = 800\ \text{kg/m}^3$, $\rho_w = 1\,000\ \text{kg/m}^3$'
        why: 'Jednostki gęstości skracają się w ułamku $\frac{\rho_n}{\rho_w}$, więc $h_w$ otrzymamy od razu w centymetrach.'
      - eq: '\begin{gathered} h_w = h_n \cdot \frac{\rho_n}{\rho_w} \\ = 15\ \text{cm} \cdot \frac{800}{1\,000} = 12\ \text{cm} \end{gathered}'
        op: 'Obliczamy różnicę poziomów górnych powierzchni $\Delta h = h_n - h_w$'
        why: 'Obie wysokości mierzone są od wspólnej linii styku cieczy.'
      - eq: '\Delta h = 15\ \text{cm} - 12\ \text{cm}'
        op: 'Wykonujemy odejmowanie'
    final: '\Delta h = 3\ \text{cm}'
  - label: 'b) Stopień zanurzenia tratwy i maksymalna masa ładunku'
    task: '\frac{V_{\text{zan}}}{V} = \;?, \quad m_{\text{ład}} = \;?'
    steps:
      - text: 'Obliczamy średnią gęstość tratwy $\rho_t = \frac{m_t}{V}$ i stosujemy warunek pływania bez ładunku:'
        eq: '\begin{gathered} \rho_t = \frac{m_t}{V} = \frac{180\ \text{kg}}{0{,}30\ \text{m}^3} = 600\ \text{kg/m}^3 \\ \frac{V_{\text{zan}}}{V} = \frac{\rho_t}{\rho_w} \\ = \frac{600\ \text{kg/m}^3}{1\,000\ \text{kg/m}^3} = 0{,}60 = 60\% \end{gathered}'
        op: 'Zapisujemy warunek równowagi dla granicznego pełnego zanurzenia tratwy ($V_{\text{zan}} = V$) obciążonej masą $m_{\text{ład}}$'
        why: 'Maksymalna siła wyporu całej tratwy $F_{w,\max} = \rho_w V g$ musi zrównoważyć łączny ciężar tratwy i ładunku $(m_t + m_{\text{ład}})g$.'
      - eq: '\rho_w V g = (m_t + m_{\text{ład}}) g'
        op: 'Dzielimy obie strony przez $g > 0$ i odejmujemy $m_t$ od obu stron'
        why: 'Przyspieszenie ziemskie $g$ skraca się całkowicie.'
      - eq: '\begin{gathered} m_{\text{ład}} = \rho_w V - m_t \\ = 1\,000\ \text{kg/m}^3 \cdot 0{,}30\ \text{m}^3 - 180\ \text{kg} \\ = 300\ \text{kg} - 180\ \text{kg} \end{gathered}'
        op: 'Wykonujemy odejmowanie'
    final: '\frac{V_{\text{zan}}}{V} = 60\%, \quad m_{\text{ład}} = 120\ \text{kg}'
result: 'Powierzchnia nafty w U-rurce znajduje się o $\Delta h = 3\ \text{cm}$ wyżej niż powierzchnia wody. Pusta tratwa jest zanurzona w $60\%$ swojej objętości i może unieść dodatkowo do $m_{\text{ład}} = 120\ \text{kg}$ ładunku przed całkowitym zanurzeniem.'
```

## Sprawdzian diagnostyczny klasy I (część testowa)

Rozwiąż wszystkie osiem pytań bez zaglądania do notatek – każde pytanie sprawdza inny fragment materiału klasy I. Policz na końcu liczbę poprawnych odpowiedzi przy pierwszej próbie.

```quiz
title: 'Sprawdzian klasy I (8 pytań przekrojowych)'
questions:
  - question: 'Jak wyraża się jednostka ciśnienia – jeden paskal ($1\ \text{Pa}$) – poprzez jednostki podstawowe układu SI?'
    options:
      - text: '$1\ \frac{\text{kg}\cdot\text{m}}{\text{s}^2}$'
        feedback: 'To wyrażenie przedstawia jeden niuton ($1\ \text{N}$), czyli jednostkę siły, a nie ciśnienia ($p = \frac{F}{S}$).'
      - text: '$1\ \frac{\text{kg}}{\text{m}\cdot\text{s}^2}$'
        correct: true
      - text: '$1\ \frac{\text{kg}\cdot\text{m}^2}{\text{s}^2}$'
        feedback: 'To wyrażenie przedstawia jeden dżul ($1\ \text{J} = 1\ \text{N}\cdot\text{m}$), czyli jednostkę pracy i energii.'
      - text: '$1\ \frac{\text{kg}\cdot\text{m}^2}{\text{s}^3}$'
        feedback: 'To wyrażenie przedstawia jeden wat ($1\ \text{W} = 1\ \text{J/s}$), czyli jednostkę mocy.'
    explanation: |
      Z definicji ciśnienia $p = \frac{F_{\perp}}{S}$ i definicji niutona $1\ \text{N} = 1\ \frac{\text{kg}\cdot\text{m}}{\text{s}^2}$ mamy:

      $$
      1\ \text{Pa} = \frac{1\ \text{N}}{1\ \text{m}^2} = \frac{1\ \text{kg}\cdot\text{m}/\text{s}^2}{1\ \text{m}^2} = 1\ \frac{\text{kg}}{\text{m}\cdot\text{s}^2}
      $$
  - question: 'Samochód porusza się ruchem jednostajnie przyspieszonym prostoliniowym: na wykresie zależności prędkości od czasu $v(t)$ odcinek prostej biegnie od punktu $(t_1 = 0\ \text{s};\; v_1 = 4{,}0\ \text{m/s})$ do punktu $(t_2 = 6{,}0\ \text{s};\; v_2 = 16{,}0\ \text{m/s})$. Ile wynoszą wartość przyspieszenia $a$ oraz droga $s$ przebyta w czasie tych $6{,}0\ \text{s}$?'
    options:
      - text: '$a = 2{,}0\ \text{m/s}^2$ oraz $s = 36\ \text{m}$'
        feedback: 'Policzono wyłącznie pole górnego trójkąta ($\frac{1}{2} a t^2 = 36\ \text{m}$), zapominając o prostokącie $v_1 \cdot t = 4{,}0 \cdot 6{,}0 = 24\ \text{m}$!'
      - text: '$a = 2{,}7\ \text{m/s}^2$ oraz $s = 96\ \text{m}$'
        feedback: 'Podzielono $16{,}0$ przez $6{,}0$ zamiast przyrostu $\Delta v = 16{,}0 - 4{,}0 = 12{,}0\ \text{m/s}$, a jako drogę wzięto pole prostokąta $16{,}0 \cdot 6{,}0$.'
      - text: '$a = 2{,}0\ \text{m/s}^2$ oraz $s = 48\ \text{m}$'
        feedback: 'Jako pole pod wykresem wzięto trójkąt o wysokości $16{,}0\ \text{m/s}$ ($\frac{1}{2} \cdot 16{,}0 \cdot 6{,}0 = 48\ \text{m}$), ale wykres zaczyna się w $v_1 = 4{,}0\ \text{m/s}$ – figura pod wykresem to trapez!'
      - text: '$a = 2{,}0\ \text{m/s}^2$ oraz $s = 60\ \text{m}$'
        correct: true
    explanation: |
      Przyspieszenie to nachylenie prostej $v(t)$: $a = \frac{16{,}0 - 4{,}0}{6{,}0 - 0}\ \text{m/s}^2 = 2{,}0\ \text{m/s}^2$. Droga to pole trapezu pod wykresem $v(t)$:

      $$
      s = \frac{v_1 + v_2}{2} \cdot \Delta t = \frac{4{,}0 + 16{,}0}{2}\ \text{m/s} \cdot 6{,}0\ \text{s} = 60\ \text{m}
      $$
  - question: 'Z tej samej wysokości $H$ wyrzucono poziomo w próżni (bez oporu powietrza) dwie kulki: pierwszą z prędkością $v_0$, a drugą z dwukrotnie większą prędkością $2v_0$. Jak mają się do siebie czasy lotu ($t_1, t_2$) oraz zasięgi poziome ($Z_1, Z_2$) obu kulek?'
    options:
      - text: '$t_2 = t_1$ oraz $Z_2 = 2 Z_1$'
        correct: true
      - text: '$t_2 = 2 t_1$ oraz $Z_2 = 4 Z_1$'
        feedback: 'Prędkość pozioma nie wpływa na czas spadania w pionie! Obie kulki spadają pionowo dokładnie tak samo ze względu na niezależność ruchów prostopadłych.'
      - text: '$t_2 = \frac{1}{2} t_1$ oraz $Z_2 = Z_1$'
        feedback: 'Większa prędkość pozioma nie skraca czasu spadania z wysokości $H$ – obie kulki dotykają ziemi w tej samej chwili.'
      - text: '$t_2 = t_1$ oraz $Z_2 = 4 Z_1$'
        feedback: 'Zasięg poziomy wynosi $Z = v_0 \cdot t$ (jest proporcjonalny do pierwszej potęgi $v_0$, a nie do $v_0^2$).'
    explanation: |
      W rzucie poziomym ruch pionowy jest niezależny od poziomego, więc czas lotu $t = \sqrt{\frac{2H}{g}}$ jest identyczny dla obu kulek ($t_2 = t_1$). Zasięg poziomy wynosi $Z = v_0 t$, więc podwojenie prędkości początkowej podwaja zasięg: $Z_2 = (2v_0)t_1 = 2Z_1$.
  - question: 'Na równi pochyłej ($\sin\alpha = 0{,}60$, $\cos\alpha = 0{,}80$) położono nieruchomy klocek o masie $m = 5{,}0\ \text{kg}$ ($g = 10\ \text{m/s}^2$). Współczynnik tarcia statycznego klocka o równię wynosi $\mu_s = 0{,}90$. Ile wynosi wartość siły tarcia $T_s$ działającej na klocek?'
    options:
      - text: '$36\ \text{N}$'
        feedback: 'Taka odpowiedź to klasyczna pułapka nr 1! $36\ \text{N} = \mu_s N$ to dopiero **maksymalna** siła tarcia statycznego, a składowa ściągająca wynosi tylko $Q_x = 30\ \text{N}$!'
      - text: '$45\ \text{N}$'
        feedback: 'Pomnożono $\mu_s = 0{,}90$ przez cały ciężar $mg = 50\ \text{N}$ zamiast przez nacisk $N = mg\cos\alpha = 40\ \text{N}$, i jeszcze pominięto sprawdzenie nierówności $T_s \le T_{s,\max}$.'
      - text: '$30\ \text{N}$'
        correct: true
      - text: '$40\ \text{N}$'
        feedback: '$40\ \text{N}$ to wartość siły nacisku $N = mg\cos\alpha$, prostopadłej do równi, a nie siły tarcia.'
    explanation: |
      Obliczamy składową ściągającą $Q_x = mg\sin\alpha = 50 \cdot 0{,}60 = 30\ \text{N}$ oraz nacisk $N = mg\cos\alpha = 50 \cdot 0{,}80 = 40\ \text{N}$. Graniczna siła tarcia statycznego wynosi $T_{s,\max} = \mu_s N = 0{,}90 \cdot 40 = 36\ \text{N}$. Ponieważ $Q_x = 30\ \text{N} < 36\ \text{N}$, klocek stoi nieruchomo, a rzeczywista siła tarcia statycznego równoważy $Q_x$: $T_s = 30\ \text{N}$.
  - question: 'Piłka o masie $m = 0{,}50\ \text{kg}$ leci poziomo w prawo z prędkością $v = 8{,}0\ \text{m/s}$, uderza prostopadle w sztywną pionową ścianę i odbija się sprężyście w lewo z tą samą wartością prędkości $v = 8{,}0\ \text{m/s}$. Ile wynosi wartość zmiany pędu piłki $|\Delta \vec{p}|$ podczas tego odbicia?'
    options:
      - text: '$0\ \text{kg}\cdot\text{m/s}$'
        feedback: 'Zapomniano, że pęd jest wektorem! Wartość prędkości się nie zmieniła, ale jej **zwrot** odwrócił się na przeciwny ($+8{,}0 \to -8{,}0\ \text{m/s}$).'
      - text: '$4{,}0\ \text{kg}\cdot\text{m/s}$'
        feedback: '$4{,}0\ \text{kg}\cdot\text{m/s} = mv$ to dopiero wyhamowanie piłki do zera – ściana musi nadać drugie tyle pędu, aby odepchnąć ją w przeciwną stronę!'
      - text: '$16\ \text{kg}\cdot\text{m/s}$'
        feedback: 'Zapomniano pomnożyć przez masę $m = 0{,}50\ \text{kg}$: liczba $16$ to wartość samej zmiany prędkości $|\Delta v_x|$ w $\text{m/s}$, a nie zmiany pędu.'
      - text: '$8{,}0\ \text{kg}\cdot\text{m/s}$'
        correct: true
    explanation: |
      Wybieramy oś $Ox$ skierowaną w prawo: $v_{1x} = +8{,}0\ \text{m/s}$, $v_{2x} = -8{,}0\ \text{m/s}$. Składowa zmiany pędu wynosi:

      $$
      \Delta p_x = m(v_{2x} - v_{1x}) = 0{,}50\ \text{kg} \cdot (-8{,}0 - 8{,}0)\ \text{m/s} = -8{,}0\ \text{kg}\cdot\text{m/s}
      $$

      Wartość zmiany pędu to $|\Delta \vec{p}| = 8{,}0\ \text{kg}\cdot\text{m/s}$.
  - question: 'Osoba o masie $m = 60\ \text{kg}$ stoi na wadze łazienkowej (wyskalowanej w niutonach) wewnątrz windy ruszającej pionowo **w górę** z przyspieszeniem o wartości $a = 2{,}0\ \text{m/s}^2$ (przyjmujemy $g = 10\ \text{m/s}^2$). Jaką wartość siły nacisku $N$ na wagę wskaże waga podczas tego przyspieszania?'
    options:
      - text: '$720\ \text{N}$'
        correct: true
      - text: '$480\ \text{N}$'
        feedback: '$480\ \text{N} = m(g - a)$ występuje wtedy, gdy przyspieszenie windy jest skierowane **w dół** (niedociążenie). Przy przyspieszaniu w górę siła bezwładności dociska ciało do podłogi.'
      - text: '$600\ \text{N}$'
        feedback: '$600\ \text{N} = mg$ waga wskazuje w spoczynku lub w ruchu jednostajnym, a nie podczas przyspieszania.'
      - text: '$120\ \text{N}$'
        feedback: '$120\ \text{N} = ma$ to wyłącznie nadwyżka ponad ciężar (siła wypadkowa w górę), którą trzeba dodać do ciężaru $mg = 600\ \text{N}$.'
    explanation: |
      W układzie nieinercjalnym windy przyspieszającej w górę działa na osobę skierowana w dół siła bezwładności $F_b = ma$, więc nacisk na wagę wynosi $N = m(g + a)$. W układzie inercjalnym równanie ruchu osoby to $N_{\text{reakcji}} - mg = ma$, a z III zasady Newtona siła nacisku osoby na wagę ma tę samą wartość $N = N_{\text{reakcji}}$:

      $$
      N = m(g + a) = 60\ \text{kg} \cdot (10 + 2{,}0)\ \text{m/s}^2 = 720\ \text{N}
      $$
  - question: 'Na klocek o masie $m = 2{,}0\ \text{kg}$, początkowo spoczywający na idealnie gładkiej (beztarciowej) poziomej powierzchni, działa pozioma siła $F(x)$, której wartość rośnie liniowo z drogą od $0\ \text{N}$ w punkcie $x = 0\ \text{m}$ do $12\ \text{N}$ w punkcie $x = 6{,}0\ \text{m}$. Ile wynosi wykonana praca $W$ oraz wartość prędkości klocka $v$ w punkcie $x = 6{,}0\ \text{m}$?'
    options:
      - text: '$W = 72\ \text{J}$ oraz $v \approx 8{,}5\ \text{m/s}$'
        feedback: 'Siła nie była stała i równa $12\ \text{N}$ na całej drodze! Wykres $F(x)$ tworzy trójkąt, a nie prostokąt, więc pole wynosi połowę iloczynu $12 \cdot 6{,}0$.'
      - text: '$W = 36\ \text{J}$ oraz $v = 18\ \text{m/s}$'
        feedback: 'Praca $36\ \text{J}$ jest poprawna, ale przy wyznaczaniu prędkości z $\frac{1}{2}mv^2 = 36\ \text{J}$ zapomniano wyciągnąć pierwiastek kwadratowy (albo pomylono $v^2$ z $2v$).'
      - text: '$W = 36\ \text{J}$ oraz $v = 6{,}0\ \text{m/s}$'
        correct: true
      - text: '$W = 36\ \text{J}$ oraz $v = 3{,}0\ \text{m/s}$'
        feedback: 'Z równania $\frac{1}{2} \cdot 2{,}0 \cdot v^2 = 36$ dostajemy $v^2 = 36$, a nie $v^2 = 9$.'
    explanation: |
      Praca siły zmiennej to pole trójkąta pod wykresem $F(x)$: $W = \frac{1}{2} \cdot 6{,}0\ \text{m} \cdot 12\ \text{N} = 36\ \text{J}$. Z twierdzenia o pracy i energii kinetycznej ($v_1 = 0$):

      $$
      \frac{1}{2} m v^2 = W \iff \frac{1}{2} \cdot 2{,}0\ \text{kg} \cdot v^2 = 36\ \text{J} \iff v^2 = 36\ \text{m}^2/\text{s}^2 \implies v = 6{,}0\ \text{m/s}
      $$
  - question: 'Ile wynosi **ciśnienie całkowite** $p$ na głębokości $h = 15\ \text{m}$ pod powierzchnią jeziora słodkowodnego ($\rho_w = 1\,000\ \text{kg/m}^3$), jeśli przyjmujemy ciśnienie atmosferyczne $p_0 = 100\ \text{kPa}$ oraz $g = 10\ \text{m/s}^2$?'
    options:
      - text: '$150\ \text{kPa}$'
        feedback: 'Taka odpowiedź to pułapka nr 7! $150\ \text{kPa}$ to wyłącznie samo ciśnienie hydrostatyczne $p_h = \rho_w g h$ – zapomniano dodać ciśnienie atmosferyczne $p_0 = 100\ \text{kPa}$!'
      - text: '$250\ \text{kPa}$'
        correct: true
      - text: '$115\ \text{kPa}$'
        feedback: 'Każde $1\ \text{m}$ głębokości wody przy $g = 10\ \text{m/s}^2$ dokłada $10\ \text{kPa}$, a nie $1\ \text{kPa}$ ($15\ \text{m}$ daje $150\ \text{kPa}$).'
      - text: '$1\,600\ \text{kPa}$'
        feedback: 'Sprawdź rząd wielkości: $1\,000 \cdot 10 \cdot 15 = 150\,000\ \text{Pa} = 150\ \text{kPa}$, a nie $1\,500\ \text{kPa}$.'
    explanation: |
      Ciśnienie hydrostatyczne słupa wody wynosi $p_h = \rho_w g h = 1\,000 \cdot 10 \cdot 15\ \text{Pa} = 150\,000\ \text{Pa} = 150\ \text{kPa}$. Po dodaniu ciśnienia atmosferycznego $p_0 = 100\ \text{kPa}$ otrzymujemy ciśnienie całkowite:

      $$
      p = p_0 + p_h = 100\ \text{kPa} + 150\ \text{kPa} = 250\ \text{kPa}
      $$
```

```callout
kind: podsumowanie
title: Podsumowanie i jak ocenić swój wynik sprawdzianu
text: |
  Policz liczbę poprawnych odpowiedzi uzyskanych przy pierwszej próbie (maksymalnie $8$ punktów):
  - **7–8 punktów:** bardzo solidne opanowanie całego kursu klasy I fizyki rozszerzonej – dobór modeli, kontrola znaków wektorów, tarcie, energia i hydrostatyka działają już pewnie.
  - **5–6 punktów:** mocne podstawy, ale pojedyncze pułapki wciąż potrafią urwać punkty – sprawdź w tabeli siedmiu pułapek lekcje odpowiadające pytaniom, w których pojawiła się pomyłka, i przelicz jeszcze raz wybrane zadania otwarte.
  - **0–4 punkty:** wróć po kolei do kluczowych fundamentów: [jednostek i wykresów](/lekcja/pp2026-lo-1-fizyka-rozszerzony/wykresy-dopasowanie-prostej-i-modele-fizyczne), [kinematyki prostoliniowej](/lekcja/pp2026-lo-1-fizyka-rozszerzony/kinematyka-prostoliniowa-i-wykresy-ruchu), [dynamiki z tarciem i równią](/lekcja/pp2026-lo-1-fizyka-rozszerzony/ruch-na-rowni-pochylej-i-pomiar-tarcia), [pędu i zderzeń](/lekcja/pp2026-lo-1-fizyka-rozszerzony/zderzenia-sprezyste-i-niesprezyste) oraz [energii mechanicznej](/lekcja/pp2026-lo-1-fizyka-rozszerzony/energia-mechaniczna-twierdzenie-o-pracy-i-tarcie) i [hydrostatyki](/lekcja/pp2026-lo-1-fizyka-rozszerzony/cisnienie-hydrostatyczne-naczynia-polaczone-i-archimedes), a w razie kłopotów z rachunkami korzystaj z kart w otwierającej mapie ratunkowej.
```
