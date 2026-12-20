---
title: "Ruch na równi pochyłej i doświadczalne wyznaczanie współczynnika tarcia statycznego"
requirements: ["II.17", "II.23", "II.26.d"]
minutes: 50
status: recenzja
goals:
  - uzasadnisz geometrycznie rozkład wektora ciężaru na składową zsuwającą oraz dociskającą na równi pochyłej bez zgadywania funkcji trygonometrycznych,
  - poprawnie wyznaczysz siłę reakcji normalnej oraz zwrot siły tarcia przy zsuwaniu w dół, hamowaniu pod górę oraz działaniu siły równoległej lub poziomej,
  - rozwiążesz zadania z klockiem wjeżdżającym pod górę równi oraz układem klocka na równi połączonego nicią z wiszącym ciężarkiem,
  - zaprojektujesz i opracujesz doświadczenie wyznaczania współczynnika tarcia statycznego z kąta granicznego równi wraz z analizą niepewności.
keywords: [równia pochyła, rozkład ciężaru, składowa zsuwająca, składowa dociskająca, kąt graniczny, współczynnik tarcia statycznego, tarcie na równi, układ z bloczkiem]
---

## Dlaczego zjeżdżalnia nie odróżnia ciężkiego saneczkarza od lekkiego?

Na ośnieżonym stoku narciarskim ruszają ze spoczynku obok siebie dziecko na lekkich sankach oraz dorosły narciarz na ciężkim sprzęcie. Gdy pominąć opór powietrza i założyć taki sam współczynnik tarcia ślizgów o śnieg, oboje zjeżdżają w dół z **dokładnie takim samym przyspieszeniem**. Co więcej, jeśli na drewnianej desce położysz najpierw jeden drewniany klocek, a potem drugi – dwukrotnie cięższy z tego samego drewna – oba zaczną się zsuwać dokładnie przy tym samym kącie uniesienia deski!

Dlaczego masa znika z końcowego wzoru? I jak bez użycia dynamometru, korzystając wyłącznie ze zwykłej deski i linijki, zmierzyć z dużą dokładnością współczynnik tarcia statycznego? W tej lekcji opanujemy geometrię i dynamikę równi pochyłej w każdym wariancie – tak, aby już nigdy nie zgadywać, w którym wzorze stoi sinus, a w którym cosinus.

```recap
title: Zanim zaczniesz – odśwież wektory, tarcie i geometrię trójkąta
prompt: Wybierz kartę, jeśli chcesz szybko przypomnieć narzędzia potrzebne do analizy równi pochyłej.
tabs:
  - label: Rozkładanie wektorów
    text: 'Dowolny wektor siły $\vec{Q}$ można zastąpić sumą dwóch prostopadłych składowych wzdłuż wybranych osi $OX$ i $OY$. Długości tych składowych odczytujemy z trójkąta prostokątnego, którego przeciwprostokątna ma długość równą wartości wektora $Q$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wektory-i-rozkladanie-na-skladowe
    linkLabel: Wróć do rozkładania wektorów
  - label: Tarcie statyczne i kinetyczne
    text: 'Tarcie statyczne spełnia nierówność $0 \le T_s \le \mu_s N$, a tarcie kinetyczne ma wartość $T_k = \mu_k N$, gdzie $N$ to wartość siły reakcji normalnej podłoża (prostopadłej do powierzchni styku).'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/zasady-dynamiki-tarcie-i-uklady-cial
    linkLabel: Wróć do lekcji o tarciu
  - label: Sinus, cosinus i tangens
    text: 'W trójkącie prostokątnym dla kąta ostrego $\alpha$: $\sin\alpha = \frac{\text{przyprostokątna naprzeciw }\alpha}{\text{przeciwprostokątna}}$, $\cos\alpha = \frac{\text{przyprostokątna przy }\alpha}{\text{przeciwprostokątna}}$ oraz $\tan\alpha = \frac{\sin\alpha}{\cos\alpha}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Przypomnij trygonometrię kąta ostrego
  - label: Trójkąty podobne
    text: 'Dwa trójkąty prostokątne mające wspólny (lub równy) jeden kąt ostry są do siebie podobne (cecha KK), więc ich pozostałe kąty ostre są również równe.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-1
    linkLabel: Przypomnij trójkąty podobne
```

## Dlaczego obracamy osie i skąd dokładnie biorą się sinus i cosinus?

Wyobraź sobie klocek o masie $m$ leżący na równi pochyłej nachylonej pod kątem $\alpha$ do poziomu. Gdyby zostawić tradycyjny układ współrzędnych (oś pozioma i oś pionowa), to aż **trzy** wektory leżałyby ukośnie względem osi: reakcja normalna podłoża $\vec{N}$, siła tarcia $\vec{T}$ oraz sam wektor przyspieszenia $\vec{a}$! Trzeba by rozkładać trzy wektory zamiast jednego i rozwiązywać układ równań, w którym obie niewiadome ($N$ oraz $a$) występują w obu równaniach naraz.

Dlatego na równi pochyłej wykonujemy jeden genialny ruch: **obracamy układ współrzędnych o kąt $\alpha$**:
- oś $OX$ prowadzimy **równolegle do powierzchni równi** (wzdłuż toru ruchu klocka),
- oś $OY$ prowadzimy **prostopadle do powierzchni równi** (skierowaną na zewnątrz podłoża).

Co dzięki temu zyskujemy? Wektor przyspieszenia $\vec{a}$ oraz wektor tarcia $\vec{T}$ leżą w całości na osi $OX$ (składowa przyspieszenia wzdłuż osi $OY$ wynosi dokładnie zero: $a_y = 0$), a wektor reakcji normalnej $\vec{N}$ leży w całości na osi $OY$. Jedyny wektor, który trzeba rozłożyć na dwie składowe, to pionowy wektor ciężaru $\vec{Q} = m\vec{g}$!

### Dowód geometrii kąta bez zgadywania

Zbadajmy dokładnie, gdzie w trójkącie rozkładu ciężaru leży kąt nachylenia równi $\alpha$. Prześledźmy każdy kąt krok po kroku:

```scene
model: fizyka/rownia-sily-i-tarcie
title: Skąd sinus i cosinus na równi?
caption: 'Klocek 2 kg na równi, $g = 10\ \text{m/s}^2$. Fioletowa strzałka to ciężar $Q$, przerywane fioletowe – jego składowe, żółta – reakcja równi $N$. Strzałki są w skali. Suwakiem zmieniasz kąt nachylenia.'
height: 500
markers: false
params: { tryb: rozklad, katMax: 80, m: 2 }
controls:
  - { id: kat, label: Kąt nachylenia równi, type: slider, min: 0, max: 80, step: 1, value: 30, unit: '°' }
steps:
  - title: Ciężar zawsze pionowo w dół
    text: 'Klocek 2 kg leży na równi o kącie 30°. Ziemia przyciąga go siłą $Q = mg = 20\ \text{N}$ **pionowo w dół** – nachylenie równi niczego tu nie zmienia. Reakcja równi $N$ jest prostopadła do jej powierzchni.'
    state: { kat: 30, skladowe: false, osie: false, katy: false }
  - title: Obracamy osie
    text: 'Oś $x$ prowadzimy wzdłuż równi, oś $y$ – prostopadle do niej. Wzdłuż osi $x$ leżą ruch, przyspieszenie i tarcie, wzdłuż osi $y$ – reakcja $N$. Ukośny względem osi zostaje tylko ciężar.'
    state: { kat: 30, skladowe: false, osie: true, katy: false }
    focus: osie
  - title: Ciężar na dwie składowe
    text: 'Zastępujemy ciężar dwiema składowymi: wzdłuż równi (**zsuwającą**) i prostopadłą do niej (**dociskającą**). Przerywane linie domykają prostokąt, którego przekątną jest $Q$.'
    state: { kat: 30, skladowe: true, osie: true, katy: false }
    focus: skladowe
  - title: Gdzie leży kąt α?
    text: 'Ciężar jest prostopadły do podstawy, więc z powierzchnią równi tworzy kąt $90^\circ - \alpha$. Składowa dociskająca jest prostopadła do równi, więc między nią a ciężarem zostaje dokładnie $\alpha$ – ten sam kąt, co przy podstawie.'
    state: { kat: 30, skladowe: true, osie: false, katy: true }
  - title: Sinus naprzeciw, cosinus przy kącie
    text: 'W prostokącie składowych przeciwprostokątną jest $Q = 20\ \text{N}$. Składowa zsuwająca leży naprzeciw kąta $\alpha$: $mg\sin 30^\circ = 10\ \text{N}$. Dociskająca leży przy kącie $\alpha$: $mg\cos 30^\circ \approx 17{,}3\ \text{N}$ – i tyle wynosi reakcja $N$.'
    state: { kat: 30, skladowe: true, osie: false, katy: true }
  - title: Stroma równia
    text: 'Przy kącie 75° prawie cały ciężar ściąga klocek wzdłuż równi (19,3 N), a docisk spada do 5,2 N. Im bliżej pionowej ściany, tym mniejszy docisk.'
    state: { kat: 75, skladowe: true, osie: false, katy: false }
  - title: Twoja kolej
    text: 'Przesuń suwak do 0° i do 80°. Zanim spojrzysz na liczby nad rysunkiem, powiedz, która składowa znika, a która równa się całemu ciężarowi.'
    state: { kat: 10, skladowe: true, osie: false, katy: true }
parts:
  - id: ciezar
    name: Ciężar Q
    text: 'Zawsze pionowo w dół, $Q = mg$. Na równi jako jedyna siła nie leży wzdłuż żadnej z obróconych osi.'
  - id: skladowe
    name: Składowe ciężaru
    text: 'Zsuwająca $mg\sin\alpha$ wzdłuż równi i dociskająca $mg\cos\alpha$ prostopadle do niej. Razem zastępują ciężar.'
  - id: reakcja
    name: Reakcja równi N
    text: 'Prostopadła do powierzchni równi. Równoważy składową dociskającą: $N = mg\cos\alpha$.'
  - id: katy
    name: Kąty
    text: 'Przy podstawie $\alpha$; między równią a ciężarem $90^\circ - \alpha$; między ciężarem a składową dociskającą znowu $\alpha$.'
  - id: osie
    name: Obrócone osie
    text: 'Oś $x$ wzdłuż równi, oś $y$ prostopadle. W kierunku $y$ klocek nie przyspiesza, więc $N = mg\cos\alpha$.'
  - id: rownia
    name: Równia
    text: 'Nachylona pod kątem $\alpha$ do poziomu.'
  - id: klocek
    name: Klocek
    text: 'Masa 2 kg, ciężar 20 N.'
  - id: rachunek
    name: Rachunek
    text: 'Wartości ciężaru i obu składowych liczone dla bieżącego kąta.'
```

1. Równia pochyła tworzy trójkąt prostokątny z poziomą podstawą (kąt przy podstawie po lewej wynosi $\alpha$, kąt między podstawą a pionową wysokością wynosi $90^\circ$).
2. Wektor ciężaru $\vec{Q}$ jest skierowany pionowo w dół – czyli **prostopadle do poziomej podstawy równi**. Przedłużenie kierunku ciężaru w dół przecina więc poziomą podstawę pod kątem $90^\circ$, tworząc mniejszy trójkąt prostokątny podobny do trójkąta całej równi!
3. Suma kątów w tym małym trójkącie prostokątnym wynosi $180^\circ$, zatem kąt ostry $\beta$ między powierzchnią równi a pionowym wektorem ciężaru $\vec{Q}$ jest równy:
   $$
   \beta = 180^\circ - 90^\circ - \alpha = 90^\circ - \alpha
   $$
4. Oś $OY$ (kierunek składowej prostopadłej $\vec{Q}_{\perp}$) jest **prostopadła do powierzchni równi**, czyli tworzy z powierzchnią równi kąt $90^\circ$. Zatem kąt $\gamma$ między pionowym wektorem ciężaru $\vec{Q}$ a osią prostopadłą $OY$ dopełnia kąt $\beta$ do $90^\circ$:
   $$
   \gamma = 90^\circ - \beta = 90^\circ - (90^\circ - \alpha) = \alpha
   $$

W trójkącie prostokątnym rozkładu wektora ciężaru przeciwprostokątną jest pełna wartość ciężaru $Q = mg$, a kąt przy składowej prostopadłej $\vec{Q}_{\perp}$ wynosi dokładnie $\alpha$. Stąd bezpośrednio z definicji funkcji trygonometrycznych otrzymujemy:

$$
Q_{\parallel} = Q\sin\alpha = mg\sin\alpha
$$

$$
Q_{\perp} = Q\cos\alpha = mg\cos\alpha
$$

- **Składowa zsuwająca** $\vec{Q}_{\parallel}$ (równoległa do równi, skierowana w dół równi, o wartości $mg\sin\alpha$) leży **naprzeciw kąta $\alpha$** i odpowiada za ściąganie klocka w dół pochyłości.
- **Składowa dociskająca** $\vec{Q}_{\perp}$ (prostopadła do równi, skierowana w głąb podłoża, o wartości $mg\cos\alpha$) leży **przy kącie $\alpha$** i odpowiada za dociskanie klocka do powierzchni równi.

```callout
kind: wskazowka
title: 'Szybki test graniczny – stuprocentowa ochrona przed pomyleniem sinusa z cosinusem'
text: |
  Jeśli na sprawdzianie albo maturze kiedykolwiek pojawi się sekunda wahania, przy której składowej ciężaru stoi $\sin\alpha$, a przy której $\cos\alpha$, wstaw w myślach dwa skrajne kąty:
  - **Równia płaska ($\alpha = 0^\circ$):** $\sin 0^\circ = 0$ oraz $\cos 0^\circ = 1$. Na płaskim stole nic nie zsuwa klocka ($Q_{\parallel} = mg\sin 0^\circ = 0$), a cały ciężar dociska blat ($Q_{\perp} = mg\cos 0^\circ = mg$).
  - **Pionowa ściana ($\alpha = 90^\circ$):** $\sin 90^\circ = 1$ oraz $\cos 90^\circ = 0$. Przy pionowej ścianie cały ciężar powoduje swobodny spadek w dół ($Q_{\parallel} = mg\sin 90^\circ = mg$), a nacisk na ścianę znika ($Q_{\perp} = mg\cos 90^\circ = 0$).

  Ten test trwa dwie sekundy i nigdy nie zawodzi!
```

## Cztery sytuacje na równi pochyłej z tarciem

W zadaniach z równią pochyłą o poprawnym znaku we wzorze decyduje jedna żelazna reguła: **wektor tarcia kinetycznego $\vec{T}_k$ jest zawsze skierowany przeciwnie do wektora prędkości $\vec{v}$ ciała (a tarcia statycznego $\vec{T}_s$ – przeciwnie do tendencji ruchu)**. Dlatego ten sam klocek na tej samej równi ma zupełnie inne przyspieszenie, gdy zsuwa się w dół, i zupełnie inne, gdy wjeżdża pod górę!

Zanim zapiszemy równania, zobacz na modelu, jak zachowuje się tarcie, gdy deska jest unoszona coraz wyżej, i gdy klocek wjeżdża pod górę.

```scene
model: fizyka/rownia-sily-i-tarcie
title: Tarcie na równi – od spoczynku do zsuwania
caption: 'Równia ma długość 5 m, $g = 10\ \text{m/s}^2$. Pomarańczowa strzałka to tarcie, błękitna – prędkość. Wykres pokazuje siły w zależności od kąta: fioletowa linia to $mg\sin\alpha$, przerywana – największe tarcie statyczne $\mu_s N$, gruba pomarańczowa – tarcie, które naprawdę działa.'
height: 500
markers: false
params: { tryb: tarcie, katMax: 60, mus: 0.45, muk: 0.25, m: 2, dlugosc: 5 }
controls:
  - { id: kat, label: Kąt nachylenia równi, type: slider, min: 0, max: 60, step: 1, value: 15, unit: '°' }
  - { id: m, label: Masa klocka, type: slider, min: 1, max: 10, step: 1, value: 2, unit: kg }
steps:
  - title: Mała pochyłość – klocek stoi
    text: 'Przy 15° składowa zsuwająca ma 5,2 N, a tarcie statyczne mogłoby urosnąć aż do $\mu_s N \approx 8{,}7\ \text{N}$. Klocek stoi, więc tarcie ma **dokładnie 5,2 N** – tyle, ile trzeba do równowagi. Kropka na wykresie leży na fioletowej linii, pod przerywaną granicą.'
    state: { kat: 15, m: 2, mus: 0.45, muk: 0.25, ruch: spoczynek, wykres: true }
  - title: Unosimy deskę
    text: 'Przy 22° składowa zsuwająca rośnie do 7,5 N, a granica $\mu_s N$ **maleje** do 8,3 N, bo maleje docisk $mg\cos\alpha$. Tarcie statyczne wciąż nadąża.'
    state: { kat: 22, m: 2, mus: 0.45, muk: 0.25, ruch: spoczynek, wykres: true }
  - title: Kąt graniczny
    text: 'Linie na wykresie przecinają się przy $\alpha_{gr} \approx 24^\circ$. Tam $mg\sin\alpha = \mu_s mg\cos\alpha$, czyli $\tan\alpha_{gr} = \mu_s = 0{,}45$. Przy 24° klocek jeszcze stoi – na samej granicy.'
    focus: wykres
    state: { kat: 24, m: 2, mus: 0.45, muk: 0.25, ruch: spoczynek, wykres: true }
  - title: Za granicą – zsuwanie
    text: 'Przy 30° tarcie statyczne nie nadąża i klocek rusza. Działa już tarcie kinetyczne $\mu_k N \approx 4{,}3\ \text{N}$ – na wykresie gruba linia spada w dół. Przyspieszenie $a = g(\sin\alpha - \mu_k\cos\alpha) \approx 2{,}83\ \text{m/s}^2$, a 5 m równi klocek przejeżdża w 1,88 s.'
    state: { kat: 30, m: 2, mus: 0.45, muk: 0.25, ruch: spoczynek, wykres: true }
  - title: Cięższy klocek – ten sam ruch
    text: 'Klocek 6 kg: wszystkie siły są trzy razy większe, ale ich stosunek się nie zmienia. Wykres ma ten sam kształt, kąt graniczny pozostaje przy 24°, a przyspieszenie zsuwania – 2,83 m/s². Masa się skraca.'
    state: { kat: 30, m: 6, mus: 0.45, muk: 0.25, ruch: spoczynek, wykres: true }
  - title: Pchnięcie pod górę
    text: 'Równia $3\text{–}4\text{–}5$ ($\sin\alpha = 0{,}6$), klocek pchnięty w górę z prędkością 8 m/s. Prędkość wskazuje w górę, więc tarcie kinetyczne działa **w dół równi**, razem ze składową zsuwającą: $a = g(\sin\alpha + \mu_k\cos\alpha) = 8{,}0\ \text{m/s}^2$. Klocek staje po 4,0 m i zostaje, bo $\tan\alpha = 0{,}75 \le \mu_s = 0{,}80$.'
    state: { kat: 36.87, m: 2, mus: 0.8, muk: 0.25, ruch: w-gore, v0: 8, wykres: false }
  - title: Twoja kolej
    text: 'Ta sama równia i ten sam rzut, ale $\mu_s = 0{,}60$. Przewidź, czy klocek po zatrzymaniu zostanie na górze, a jeśli zjedzie – czy szybciej, czy wolniej niż wjeżdżał. Naciśnij „puść” i sprawdź.'
    state: { kat: 36.87, m: 2, mus: 0.6, muk: 0.25, ruch: w-gore, v0: 8, wykres: false }
parts:
  - id: tarcie
    name: Tarcie
    text: 'Statyczne, gdy klocek stoi: równe składowej zsuwającej, najwyżej $\mu_s N$. Kinetyczne, gdy klocek się przesuwa: $\mu_k N$, zawsze przeciwnie do prędkości.'
  - id: wykres
    name: Wykres sił od kąta
    text: 'Fioletowa linia: $mg\sin\alpha$. Przerywana: $\mu_s mg\cos\alpha$. Gruba pomarańczowa: tarcie, które naprawdę działa – do kąta granicznego statyczne, potem kinetyczne.'
  - id: ciezar
    name: Ciężar Q
    text: 'Pionowo w dół, $Q = mg$.'
  - id: skladowe
    name: Składowe ciężaru
    text: 'Zsuwająca $mg\sin\alpha$ i dociskająca $mg\cos\alpha$.'
  - id: reakcja
    name: Reakcja równi N
    text: 'Prostopadła do równi, $N = mg\cos\alpha$. Od niej zależy największe tarcie statyczne i tarcie kinetyczne.'
  - id: klocek
    name: Klocek
    text: 'Rusza, gdy $\tan\alpha > \mu_s$ – niezależnie od masy.'
  - id: rachunek
    name: Rachunek
    text: 'Porównanie składowej zsuwającej z największym tarciem statycznym oraz przyspieszenie – dla bieżącego kąta, masy i ruchu.'
```

```recap
title: Narzędzie matematyczne – funkcje trygonometryczne i szybki test kątów
prompt: Przed zapisaniem równań ruchu na równi warto mieć pod ręką tabelę wartości dla typowych kątów.
tabs:
  - label: Definicje i tangens
    text: 'Dla równi o wysokości $h$, podstawie poziomej $d$ i długości zbocza $L = \sqrt{h^2 + d^2}$ mamy bezpośrednio: $\sin\alpha = \frac{h}{L}$, $\cos\alpha = \frac{d}{L}$ oraz $\tan\alpha = \frac{\sin\alpha}{\cos\alpha} = \frac{h}{d}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Otwórz lekcję o trygonometrii
  - label: Kąty 0, 30, 45, 60 i 90 stopni
    text: '$\sin 0^\circ = 0$, $\sin 30^\circ = \frac{1}{2}$, $\sin 45^\circ = \frac{\sqrt{2}}{2}$, $\sin 60^\circ = \frac{\sqrt{3}}{2}$, $\sin 90^\circ = 1$. Dla cosinusa wartości biegną w odwrotnej kolejności ($\cos 0^\circ = 1$, $\cos 30^\circ = \frac{\sqrt{3}}{2}$, $\cos 45^\circ = \frac{\sqrt{2}}{2}$, $\cos 60^\circ = \frac{1}{2}$, $\cos 90^\circ = 0$). Tangensy: $\tan 30^\circ = \frac{\sqrt{3}}{3} \approx 0{,}577$, $\tan 45^\circ = 1$, $\tan 60^\circ = \sqrt{3} \approx 1{,}732$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Przypomnij wartości funkcji trygonometrycznych
```

Przeanalizujmy cztery podstawowe sytuacje dynamiczne na równi o kącie nachylenia $\alpha$.

### Sytuacja 1: Swobodne zsuwanie się w dół równi

Wzdłuż osi $OY$ (prostopadłej do równi) klocek nie przyspiesza ($a_y = 0$), więc siła reakcji normalnej podłoża równoważy dokładnie składową dociskającą ciężaru:

$$
N = Q_{\perp} = mg\cos\alpha
$$

Aby spoczywający klocek w ogóle ruszył w dół, składowa zsuwająca $Q_{\parallel}$ musi przewyższyć maksymalne tarcie statyczne $T_{s,\max} = \mu_s N$ (dla $0^\circ < \alpha < 90^\circ$ mamy $mg\cos\alpha > 0$, więc dzielenie stronami nie zmienia zwrotu nierówności):

$$
mg\sin\alpha > \mu_s mg\cos\alpha \iff \frac{\sin\alpha}{\cos\alpha} > \mu_s \iff \tan\alpha > \mu_s
$$

Gdy klocek już się zsuwa w dół, tarcie kinetyczne $T_k = \mu_k N = \mu_k mg\cos\alpha$ działa **w górę równi**. Z II zasady Newtona wzdłuż osi $OX$ skierowanej w dół równi dostajemy:

$$
m a_{\text{zsuw}} = mg\sin\alpha - \mu_k mg\cos\alpha \implies a_{\text{zsuw}} = g(\sin\alpha - \mu_k\cos\alpha)
$$

Zwróć uwagę na dwa kluczowe fakty: masa $m$ skraca się z obu stron (stąd identyczne przyspieszenie lekkich i ciężkich sanek bez oporu powietrza, przy założeniu $\tan\alpha > \mu_k$, aby klocek przyspieszał w dół), a gdy brak tarcia ($\mu_k = 0$), równanie upraszcza się do słynnego wzoru Galileusza $a = g\sin\alpha$.

### Sytuacja 2: Ruch w górę równi po nadaniu prędkości początkowej (hamowanie)

Popychamy klocek u podnóża równi i puszczamy go – jedzie pod górę wyłącznie siłą rozpędu z prędkością początkową $\vec{v}_0$ skierowaną **w górę równi**. Skoro prędkość wskazuje w górę, to tarcie kinetyczne $\vec{T}_k$ działa **w dół równi** – dokładnie w tę samą stronę co składowa zsuwająca ciężaru $\vec{Q}_{\parallel}$! Obie siły hamują klocek wspólnie. Przyjmując oś $OX$ w dół równi (zgodnie z wektorem przyspieszenia hamującego $\vec{a}_{\text{ham}}$):

$$
m a_{\text{ham}} = mg\sin\alpha + \mu_k mg\cos\alpha \implies a_{\text{ham}} = g(\sin\alpha + \mu_k\cos\alpha)
$$

Porównaj oba wzory: $a_{\text{ham}} > a_{\text{zsuw}}$. Klocek wjeżdżający pod górę z tarciem zawsze hamuje szybciej, niż później zsuwa się w dół! A w chwili chwilowego zatrzymania na najwyższej wysokości ($v = 0$) sprawdzamy warunek równowagi statycznej: jeśli $\tan\alpha \le \mu_s$, klocek **zostaje na górze**; dopiero gdy $\tan\alpha > \mu_s$, zaczyna zsuwać się z powrotem.

### Sytuacja 3: Wciąganie w górę siłą równoległą do równi

Gdy ciągniesz klocek w górę równi liną równoległą do jej powierzchni siłą $\vec{F}$, wektor $\vec{F}$ nie ma żadnej składowej prostopadłej do podłoża ($F_y = 0$), więc nadal $N = mg\cos\alpha$. Ponieważ ruch odbywa się w górę równi, tarcie kinetyczne $T_k = \mu_k mg\cos\alpha$ działa w dół równi. Z osi $OX$ skierowanej w górę równi:

$$
m a = F - mg\sin\alpha - \mu_k mg\cos\alpha
$$

### Sytuacja 4: Pułapka siły poziomej działającej na klocek na równi

```callout
kind: uwaga
title: 'Pułapka egzaminacyjna: siła POZIOMA dociska klocek do równi!'
text: |
  Jeżeli popychasz (lub przytrzymujesz) klocek na równi za pomocą **siły poziomej** $\vec{F}$ (skierowanej w stronę równi, równolegle do jej podstawy), to wektor $\vec{F}$ tworzy z powierzchnią równi kąt $\alpha$. Musisz więc rozłożyć **także siłę $\vec{F}$** na osie równi:
  - składowa równoległa (w górę równi): $F_{\parallel} = F\cos\alpha$,
  - składowa prostopadła (wciskająca klocek w równię): $F_{\perp} = F\sin\alpha$.

  W konsekwencji wzdłuż osi $OY$ równowaga daje **większą** siłę reakcji normalnej:

  $$
  N = mg\cos\alpha + F\sin\alpha
  $$

  Rośnie więc również siła tarcia: $T_k = \mu_k(mg\cos\alpha + F\sin\alpha)$! Pominięcie członu $+F\sin\alpha$ w wyrażeniu na nacisk $N$ jest jednym z najczęstszych błędów na maturze rozszerzonej.
```

## Doświadczalne wyznaczanie współczynnika tarcia statycznego

Warunek graniczny ruszenia ciała na równi ($\tan\alpha_{\text{gr}} = \mu_s$) daje niezwykle elegancką metodę laboratoryjnego pomiaru współczynnika tarcia statycznego – bez ważenia klocka i bez siłomierza!

```callout
kind: doswiadczenie
title: 'Doświadczenie: wyznaczanie współczynnika tarcia statycznego za pomocą równi pochyłej'
text: |
  **Cel:** Wyznaczenie współczynnika tarcia statycznego $\mu_s$ między badanym klockiem (np. drewnianym lub gumowym) a gładką deską pełniącą rolę równi pochyłej.

  **Przyrządy:** równa deska o znanej długości $L$ (np. $L = 1{,}00\ \text{m}$), klocek z badanego materiału, przymiar liniowy (linijka lub taśma o rozdzielczości $1\ \text{mm}$).

  **Podstawa teoretyczna:** Gdy powoli i płynnie unosimy jeden koniec deski, kąt nachylenia $\alpha$ rośnie, a wraz z nim rośnie składowa zsuwająca $mg\sin\alpha$ i maleje maksymalne tarcie statyczne $\mu_s mg\cos\alpha$. Przy **kącie granicznym** $\alpha_{\text{gr}}$, w którym klocek zaczyna się zsuwać, oba wyrażenia zrównują się:

  $$
  mg\sin\alpha_{\text{gr}} = \mu_s mg\cos\alpha_{\text{gr}} \implies \mu_s = \frac{\sin\alpha_{\text{gr}}}{\cos\alpha_{\text{gr}}} = \tan\alpha_{\text{gr}} = \frac{h}{d}
  $$

  gdzie $h$ to pionowa wysokość uniesionego końca deski nad blatem stołu, a $d = \sqrt{L^2 - h^2}$ to długość poziomego rzutu deski na blat stołu.

  **Przebieg pomiarów i opracowanie wyników:**
  1. Oczyść i osusz powierzchnię deski oraz spód klocka (pył i wilgoć silnie zmieniają $\mu_s$).
  2. Połóż klocek w wyznaczonym miejscu deski i **bardzo powoli, bez wstrząsów** unoś jej koniec aż do chwili, gdy klocek ruszy z miejsca. Zatrzymaj deskę i zmierz pionową wysokość $h$ (z dokładnością do $1\ \text{mm}$).
  3. Powtórz pomiar co najmniej $5$ razy, oblicz średnią wysokość $h_{\text{śr}}$ oraz rozrzut wyników (np. połowę rozstępu $\Delta h = \frac{h_{\max} - h_{\min}}{2}$ lub maksymalne odchylenie od średniej).
  4. Wyznacz poziomą podstawę $d_{\text{śr}} = \sqrt{L^2 - h_{\text{śr}}^2}$ i oblicz $\mu_s = \frac{h_{\text{śr}}}{d_{\text{śr}}}$.

  **Uwaga na częsty błąd pomiarowy:** Iloraz $\frac{h}{L}$ to $\sin\alpha_{\text{gr}}$, a **nie** $\tan\alpha_{\text{gr}}$! Do wyznaczenia $\mu_s$ zawsze dzielimy wysokość $h$ przez rzut poziomy $d = \sqrt{L^2 - h^2}$. Zaletą pomiaru długości $h$ i $L$ linijką zamiast odczytu z małego kątomierza szkolnego jest kilkukrotnie lepsza rozdzielczość kątowa.
```

```recap
title: Warsztat pomiarowy – średnia, rozstęp i zapis wyniku z niepewnością
prompt: Przypomnij zasady opracowywania powtarzanych pomiarów i zaokrąglania niepewności.
tabs:
  - label: Średnia i niepewność
    text: 'Dla serii $n$ pomiarów ($h_1, h_2, \dots, h_n$) najlepszym przybliżeniem wyniku jest średnia arytmetyczna $h_{\text{śr}} = \frac{1}{n}\sum h_i$. Niepewność zaokrąglamy do $1$–$2$ cyfr znaczących, a wynik końcowy do tego samego rzędu dziesiętnego co niepewność.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: Wróć do niepewności pomiarowych
  - label: Wiarygodność pomiarów
    text: 'Powtarzanie pomiarów ogranicza wpływ przypadkowych drgań ręki i lokalnych nierówności powierzchni deski; eliminuje też pomyłki pojedynczego odczytu.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-i-3
    linkLabel: Przypomnij podstawy analizy niepewności
```

## Przykłady rozwiązane krok po kroku

Prześledź trzy typowe problemy maturalne na równi pochyłej. W każdym z nich najpierw pracujemy na literach, sprawdzamy jednostki, a dopiero potem podstawiamy liczby.

```derivation
title: 'Przykład 1 – Czy klocek zsunie się z równi o kącie 30° i w jakim czasie?'
intro: 'Dane: na równi pochyłej o kącie nachylenia $\alpha = 30^\circ$ i długości $s = 5{,}0\ \text{m}$ położono klocek o masie $m = 2{,}0\ \text{kg}$. Współczynniki tarcia między klockiem a równią wynoszą $\mu_s = 0{,}45$ oraz $\mu_k = 0{,}25$. Przyjmujemy $g = 10\ \text{m/s}^2$. a) Sprawdź, czy klocek zacznie się zsuwać ze spoczynku. b) Oblicz wartość przyspieszenia klocka $a$ oraz czas zjazdu $t$ z całej długości równi (wyniki podaj z dokładnością do trzech cyfr znaczących).'
idea: 'Najpierw sprawdzamy warunek ruszenia $\tan\alpha > \mu_s$. Jeśli jest spełniony, wyprowadzamy symboliczny wzór $a = g(\sin\alpha - \mu_k\cos\alpha)$, obliczamy $a$, a następnie wyznaczamy czas z równania kinematyki $s = \frac{1}{2}at^2$.'
parts:
  - label: 'a) sprawdzenie warunku ruszenia klocka'
    task: '\tan\alpha \stackrel{?}{>} \mu_s'
    steps:
      - text: 'Wzdłuż osi prostopadłej do równi $N = mg\cos\alpha$, więc maksymalne tarcie statyczne wynosi $T_{s,\max} = \mu_s mg\cos\alpha$. Aby klocek ruszył ze spoczynku, składowa zsuwająca musi przewyższyć ten próg:'
        eq: '\begin{gathered} Q_{\parallel} > T_{s,\max} \\ mg\sin\alpha > \mu_s mg\cos\alpha \end{gathered}'
        op: 'Dzielimy obie strony przez dodatnie $mg\cos\alpha$'
        why: 'Ponieważ kąt $\alpha = 30^\circ$ jest ostry, $\cos 30^\circ > 0$ i $mg > 0$, więc dzielenie nie zmienia zwrotu nierówności; masa $m$ skraca się całkowicie.'
      - eq: '\tan\alpha > \mu_s'
        op: 'Obliczamy $\tan 30^\circ$ i porównujemy z $\mu_s = 0{,}45$'
        why: 'Dokładna wartość $\tan 30^\circ$ wynosi $\frac{\sqrt{3}}{3} \approx 0{,}577$.'
      - eq: '\tan 30^\circ = \frac{\sqrt{3}}{3} \approx 0{,}577 > 0{,}45 = \mu_s'
        op: 'Formułujemy wniosek'
        why: 'Składowa zsuwająca ciężaru przewyższa maksymalne tarcie statyczne – klocek nie utrzyma się w spoczynku i zacznie zsuwać się w dół równi.'
    final: '\tan 30^\circ > \mu_s\quad (\text{klocek zsuwa się})'
  - label: 'b) przyspieszenie $a$ i czas zjazdu $t$'
    task: 'a = g(\sin\alpha - \mu_k\cos\alpha),\quad t = \sqrt{\frac{2s}{a}}'
    steps:
      - text: 'W ruchu w dół równi tarcie kinetyczne $T_k = \mu_k N = \mu_k mg\cos\alpha$ ma zwrot przeciwny do składowej zsuwającej $mg\sin\alpha$, więc wzdłuż osi $OX$ skierowanej w dół równi:'
        eq: 'm a = mg\sin\alpha - \mu_k mg\cos\alpha'
        op: 'Dzielimy obie strony przez masę $m$ i wyłączamy $g$ przed nawias'
        why: 'Masa $m$ występuje w każdym wyrazie po obu stronach równania, więc po podzieleniu skraca się całkowicie – przyspieszenie nie zależy od masy klocka.'
      - eq: 'a = g(\sin\alpha - \mu_k\cos\alpha)'
        op: 'Podstawiamy $g = 10\ \text{m/s}^2$, $\sin 30^\circ = 0{,}5$, $\cos 30^\circ = \frac{\sqrt{3}}{2} \approx 0{,}86603$, $\mu_k = 0{,}25$'
        why: 'Wyrażenie w nawiasie jest bezwymiarowe, więc wynik otrzymamy w jednostce przyspieszenia $\text{m/s}^2$. Zapisujemy pięć cyfr po przecinku dla $\cos 30^\circ$, aby uniknąć podwójnego błędu zaokrąglenia.'
      - eq: '\begin{gathered} a = 10\ \text{m/s}^2 \cdot (0{,}5 - 0{,}25 \cdot 0{,}86603) \\ a = 10\ \text{m/s}^2 \cdot (0{,}5 - 0{,}21651) \\ a = 10\ \text{m/s}^2 \cdot 0{,}28349 \approx 2{,}83\ \text{m/s}^2 \end{gathered}'
        op: 'Wyznaczamy czas $t$ z równania drogi w ruchu jednostajnie przyspieszonym ze spoczynku $s = \frac{1}{2}at^2$'
        why: 'Skoro siła wypadkowa na równi jest stała, przyspieszenie $a$ jest stałe, a prędkość początkowa wynosi zero.'
      - eq: '\begin{gathered} s = \frac{1}{2}at^2 \implies t^2 = \frac{2s}{a} \\ t = \sqrt{\frac{2s}{a}} \end{gathered}'
        op: 'Podstawiamy $s = 5{,}0\ \text{m}$ oraz niezaokrąglone $a \approx 2{,}8349\ \text{m/s}^2$'
        why: 'Sprawdzamy jednostki pod pierwiastkiem: $\frac{\text{m}}{\text{m/s}^2} = \text{s}^2$, więc po spierwiastkowaniu dostajemy sekundy ($\text{s}$).'
      - eq: '\begin{gathered} t = \sqrt{\frac{2 \cdot 5{,}0\ \text{m}}{2{,}8349\ \text{m/s}^2}} \\ t = \sqrt{\frac{10\ \text{m}}{2{,}8349\ \text{m/s}^2}} \approx \sqrt{3{,}5275\ \text{s}^2} \end{gathered}'
        op: 'Obliczamy pierwiastek kwadratowy i zaokrąglamy do trzech cyfr znaczących'
        why: 'Pierwiastek z $3{,}5275\ \text{s}^2$ wynosi $1{,}878\ \text{s} \approx 1{,}88\ \text{s}$.'
    final: 'a \approx 2{,}83\ \text{m/s}^2,\quad t \approx 1{,}88\ \text{s}'
result: 'Klocek rusza z miejsca (ponieważ $\tan 30^\circ > 0{,}45$), zsuwa się z przyspieszeniem ok. $2{,}83\ \text{m/s}^2$ i pokonuje równię o długości $5{,}0\ \text{m}$ w czasie ok. $1{,}88\ \text{s}$.'
```

```derivation
title: 'Przykład 2 – Klocek pchnięty w górę równi: jak wysoko wjedzie i czy zsunie się z powrotem?'
intro: 'Dane: równia pochyła ma długość zbocza $L = 5{,}0\ \text{m}$, wysokość $h = 3{,}0\ \text{m}$ i poziomą podstawę $d = 4{,}0\ \text{m}$. U podnóża równi nadano klockowi prędkość początkową $v_0 = 8{,}0\ \text{m/s}$ skierowaną w górę równi. Współczynniki tarcia wynoszą $\mu_s = 0{,}80$ oraz $\mu_k = 0{,}25$. Przyjmujemy $g = 10\ \text{m/s}^2$. a) Oblicz opóźnienie klocka podczas wjazdu. b) Wyznacz drogę wjazdu $s$ oraz osiągniętą wysokość $H$. c) Sprawdź, czy po zatrzymaniu klocek pozostanie na równi, czy zsunie się z powrotem.'
idea: 'Najpierw odczytujemy $\sin\alpha = \frac{h}{L}$, $\cos\alpha = \frac{d}{L}$ i $\tan\alpha = \frac{h}{d}$ z geometrii równi. Podczas wjazdu w górę tarcie kinetyczne działa w dół równi razem ze składową ciężaru, więc $a_{\text{ham}} = g(\sin\alpha + \mu_k\cos\alpha)$. Drogę zatrzymania wyznaczamy ze wzoru bez czasu, a zachowanie po zatrzymaniu sprawdzamy nierównością $\tan\alpha \le \mu_s$.'
parts:
  - label: 'a) opóźnienie podczas wjazdu w górę równi'
    task: 'a_{\text{ham}} = g(\sin\alpha + \mu_k\cos\alpha)'
    steps:
      - eq: '\begin{gathered} \sin\alpha = \frac{h}{L} = \frac{3{,}0\ \text{m}}{5{,}0\ \text{m}} = 0{,}60 \\ \cos\alpha = \frac{d}{L} = \frac{4{,}0\ \text{m}}{5{,}0\ \text{m}} = 0{,}80 \\ \tan\alpha = \frac{h}{d} = \frac{3{,}0\ \text{m}}{4{,}0\ \text{m}} = 0{,}75 \end{gathered}'
        op: 'Zapisujemy II zasadę Newtona wzdłuż osi $OX$ skierowanej w dół równi'
        why: 'W trakcie ruchu w górę równi wektor prędkości $\vec{v}$ wskazuje w górę, więc zarówno składowa zsuwająca $mg\sin\alpha$, jak i tarcie kinetyczne $\mu_k mg\cos\alpha$ działają w dół równi.'
      - eq: 'm a_{\text{ham}} = mg\sin\alpha + \mu_k mg\cos\alpha'
        op: 'Dzielimy obie strony przez masę $m$ i wyłączamy $g$ przed nawias'
        why: 'Masa klocka skraca się z obu stron – opóźnienie zależy wyłącznie od $g$, kąta równi i współczynnika $\mu_k$.'
      - eq: 'a_{\text{ham}} = g(\sin\alpha + \mu_k\cos\alpha)'
        op: 'Podstawiamy dane liczbowe z jednostkami'
        why: 'Obliczamy najpierw iloczyn $0{,}25 \cdot 0{,}80 = 0{,}20$, potem sumę $0{,}60 + 0{,}20 = 0{,}80$.'
      - eq: '\begin{gathered} a_{\text{ham}} = 10\ \text{m/s}^2 \cdot (0{,}60 + 0{,}25 \cdot 0{,}80) \\ a_{\text{ham}} = 10\ \text{m/s}^2 \cdot (0{,}60 + 0{,}20) \\ a_{\text{ham}} = 10\ \text{m/s}^2 \cdot 0{,}80 \end{gathered}'
        op: 'Wykonujemy mnożenie'
    final: 'a_{\text{ham}} = 8{,}0\ \text{m/s}^2'
  - label: 'b) droga wjazdu $s$ oraz osiągnięta wysokość $H$'
    task: 's = \frac{v_0^2}{2 a_{\text{ham}}},\quad H = s\sin\alpha'
    steps:
      - text: 'Wzdłuż osi skierowanej w górę równi klocek ma prędkość początkową $+v_0$ oraz przyspieszenie $-a_{\text{ham}}$ (hamuje), więc ze wzoru kinematyki bez czasu:'
        eq: 'v^2 - v_0^2 = -2 a_{\text{ham}} s'
        op: 'Wstawiamy prędkość końcową w najwyższym punkcie $v = 0$ i wyznaczamy $s$'
        why: 'Wzór bez czasu pozwala wyznaczyć drogę hamowania bezpośrednio z $v_0$ i $a_{\text{ham}}$, bez pośredniego liczenia czasu wjazdu.'
      - eq: '-v_0^2 = -2 a_{\text{ham}} s \implies s = \frac{v_0^2}{2 a_{\text{ham}}}'
        op: 'Podstawiamy $v_0 = 8{,}0\ \text{m/s}$ oraz $a_{\text{ham}} = 8{,}0\ \text{m/s}^2$'
        why: 'Kontrola jednostek: $\frac{(\text{m/s})^2}{\text{m/s}^2} = \frac{\text{m}^2/\text{s}^2}{\text{m/s}^2} = \text{m}$.'
      - eq: '\begin{gathered} s = \frac{(8{,}0\ \text{m/s})^2}{2 \cdot 8{,}0\ \text{m/s}^2} \\ s = \frac{64\ \text{m}^2/\text{s}^2}{16\ \text{m/s}^2} = 4{,}0\ \text{m} \end{gathered}'
        op: 'Sprawdzamy, czy $s \le L$, a następnie obliczamy wysokość $H = s\sin\alpha$'
        why: 'Ponieważ $4{,}0\ \text{m} < 5{,}0\ \text{m}$, klocek zatrzymuje się przed szczytem równi. Wysokość to przyprostokątna naprzeciw kąta $\alpha$ w trójkącie o przeciwprostokątnej $s$.'
      - eq: 'H = s\sin\alpha = 4{,}0\ \text{m} \cdot 0{,}60'
        op: 'Wykonujemy mnożenie'
    final: 's = 4{,}0\ \text{m},\quad H = 2{,}4\ \text{m}'
  - label: 'c) czy klocek zatrzyma się na górze, czy zsunie z powrotem?'
    task: '\tan\alpha \stackrel{?}{\le} \mu_s'
    steps:
      - text: 'W chwili zatrzymania prędkość spada do zera, więc o dalszym zachowaniu decyduje tarcie statyczne (warunek utrzymania się w spoczynku: $mg\sin\alpha \le \mu_s mg\cos\alpha \iff \tan\alpha \le \mu_s$):'
        eq: '\tan\alpha = 0{,}75,\qquad \mu_s = 0{,}80'
        op: 'Porównujemy $\tan\alpha$ ze współczynnikiem tarcia statycznego $\mu_s$'
        why: 'Ponieważ $\tan\alpha$ mierzy stosunek składowej zsuwającej do siły docisku, bezpośrednie porównanie z $\mu_s$ rozstrzyga równowagę bez liczenia ciężaru.'
      - eq: '\tan\alpha = 0{,}75 \le 0{,}80 = \mu_s'
        op: 'Odczytujemy wniosek fizyczny'
        why: 'Składowa zsuwająca ($0{,}60\,mg$) jest mniejsza od maksymalnego tarcia statycznego ($0{,}80 \cdot 0{,}80\,mg = 0{,}64\,mg$), więc tarcie statyczne bez trudu utrzyma klocek na miejscu.'
    final: '\text{Klocek zatrzymuje się i nie zsuwa z powrotem}'
result: 'Klocek hamuje z opóźnieniem $8{,}0\ \text{m/s}^2$, wjeżdża na odległość $4{,}0\ \text{m}$ wzdłuż równi (wysokość $2{,}4\ \text{m}$), a po zatrzymaniu pozostaje w spoczynku, ponieważ $\tan\alpha = 0{,}75 \le 0{,}80 = \mu_s$. Gdyby $\mu_s$ było mniejsze niż $0{,}75$, klocek zsunąłby się w dół z mniejszym przyspieszeniem $g(\sin\alpha - \mu_k\cos\alpha) = 4{,}0\ \text{m/s}^2$.'
```

Zanim policzysz trzeci przykład, zobacz, jak zwrot tarcia zależy od tego, który klocek „wygrywa”.

```scene
model: fizyka/dynamika-uklad-z-bloczkiem
title: Klocek na równi i ciężarek na nici
caption: 'Równia $3\text{–}4\text{–}5$ ($\sin\alpha = 0{,}60$, $\cos\alpha = 0{,}80$), $\mu_s = 0{,}30$, $\mu_k = 0{,}25$, $g = 10\ \text{m/s}^2$. Na każdym klocku tylko siły działające na ten klocek; limonkowe strzałki to przyspieszenia. Film jest zwolniony 2 razy, odległości są umowne.'
height: 460
markers: false
params: { kat: 36.87, m1: 5, m2: 5, mus: 0.3, muk: 0.25 }
controls:
  - { id: m2, label: Masa ciężarka 2, type: slider, min: 0.5, max: 8, step: 0.5, value: 5, unit: kg }
  - { id: skladowe, label: Pokaż składowe ciężaru klocka 1, type: toggle, value: false }
steps:
  - title: Ciężarek wygrywa
    text: 'Ciężarek 5 kg ciągnie nić siłą 50 N, a składowa zsuwająca klocka 1 to $m_1 g\sin\alpha = 30\ \text{N}$. Nadwyżka 20 N przewyższa największe tarcie statyczne 12 N, więc układ rusza: klocek 1 w górę równi.'
    state: { m2: 5, skladowe: true }
  - title: Tarcie w dół równi
    text: 'Klocek 1 jedzie w górę, więc tarcie kinetyczne (10 N) działa **w dół równi** – razem ze składową zsuwającą. Przyspieszenie układu: $a = 1{,}0\ \text{m/s}^2$, naciąg nici: 45 N.'
    state: { m2: 5, skladowe: false }
  - title: Prawie równowaga
    text: 'Ciężarek 3,5 kg: różnica $35\ \text{N} - 30\ \text{N} = 5\ \text{N}$ jest mniejsza od 12 N. Układ stoi, a tarcie statyczne ma tylko 5 N i działa w dół równi – przeciwnie do tendencji ruchu.'
    state: { m2: 3.5, skladowe: false }
  - title: Klocek wygrywa
    text: 'Ciężarek 1 kg: teraz składowa zsuwająca (30 N) przewyższa ciężar ciężarka (10 N) o 20 N. Klocek 1 zsuwa się w dół równi, ciężarek jedzie w górę, a tarcie **zmienia zwrot** – działa w górę równi.'
    state: { m2: 1, skladowe: false }
  - title: Twoja kolej
    text: 'Znajdź suwakiem najmniejszą i największą masę ciężarka, przy których układ jeszcze stoi. Sprawdź rachunkiem: granice wyznacza warunek $|m_2 g - m_1 g\sin\alpha| \le \mu_s m_1 g\cos\alpha$.'
    state: { m2: 3, skladowe: false }
parts:
  - id: klocek-1
    name: Klocek 1 na równi
    text: 'Masa 5 kg. Działają na niego ciężar, reakcja równi, tarcie i naciąg nici.'
  - id: klocek-2
    name: Ciężarek 2
    text: 'Działają na niego ciężar i naciąg nici.'
  - id: podloze
    name: Równia
    text: 'Reakcja $N = m_1 g\cos\alpha = 40\ \text{N}$, największe tarcie statyczne $\mu_s N = 12\ \text{N}$, kinetyczne $\mu_k N = 10\ \text{N}$.'
  - id: nic
    name: Nić
    text: 'Ten sam naciąg po obu stronach bloczka.'
  - id: bloczek
    name: Bloczek
    text: 'Lekki, bez tarcia na osi.'
  - id: rachunek
    name: Rachunek
    text: 'Porównanie siły ciągnącej z największym tarciem statycznym, potem przyspieszenie i naciąg.'
```

```derivation
title: 'Przykład 3 – Klocek na równi z tarciem połączony nicią z wiszącym ciężarkiem'
intro: 'Dane: na równi o parametrach $\sin\alpha = 0{,}60$ i $\cos\alpha = 0{,}80$ spoczywa klocek 1 o masie $m_1 = 5{,}0\ \text{kg}$ ($\mu_s = 0{,}30$, $\mu_k = 0{,}25$). Przez lekki bloczek bez tarcia u szczytu równi połączono go nieważką, nierozciągliwą nicią (równoległą do równi) z wiszącym pionowo klockiem 2 o masie $m_2 = 5{,}0\ \text{kg}$. Przyjmujemy $g = 10\ \text{m/s}^2$. Ustal kierunek ruchu i oblicz przyspieszenie układu $a$ oraz wartość siły naciągu nici $F_{\text{n}}$.'
idea: 'Najpierw porównujemy siły usiłujące ruszyć układ po obu stronach bloczka ($Q_2$ kontra $Q_{1\parallel}$), aby wyznaczyć kierunek tendencji ruchu oraz zwrot tarcia. Po potwierdzeniu, że układ rusza, zapisujemy II zasadę Newtona dla każdego klocka i dodajemy równania stronami.'
parts:
  - label: 'a) kierunek ruchu i sprawdzenie progu tarcia statycznego'
    task: '|Q_2 - Q_{1\parallel}| \stackrel{?}{>} T_{s,\max}'
    steps:
      - eq: '\begin{gathered} Q_2 = m_2 g = 5{,}0\ \text{kg} \cdot 10\ \text{m/s}^2 = 50\ \text{N} \\ Q_{1\parallel} = m_1 g \sin\alpha = 5{,}0\ \text{kg} \cdot 10\ \text{m/s}^2 \cdot 0{,}60 = 30\ \text{N} \\ Q_2 - Q_{1\parallel} = 50\ \text{N} - 30\ \text{N} = 20\ \text{N} \end{gathered}'
        op: 'Ustalamy zwrot tendencji ruchu i obliczamy maksymalne tarcie statyczne $T_{s,\max}$'
        why: 'Ponieważ $Q_2 = 50\ \text{N} > 30\ \text{N} = Q_{1\parallel}$, układ ma tendencję do ruchu z klockiem 2 w dół i klockiem 1 w górę równi; nadwyżka ciągnąca wynosi $20\ \text{N}$, a tarcie statyczne działa w dół równi.'
      - eq: '\begin{gathered} T_{s,\max} = \mu_s m_1 g \cos\alpha \\ T_{s,\max} = 0{,}30 \cdot 5{,}0\ \text{kg} \cdot 10\ \text{m/s}^2 \cdot 0{,}80 \\ T_{s,\max} = 12\ \text{N} \end{gathered}'
        op: 'Porównujemy nadwyżkę $Q_2 - Q_{1\parallel} = 20\ \text{N}$ z $T_{s,\max} = 12\ \text{N}$'
        why: 'Nadwyżka $20\ \text{N}$ przewyższa maksymalne tarcie statyczne $12\ \text{N}$, więc układ rusza: klocek 1 w górę równi, klocek 2 pionowo w dół, a tarcie kinetyczne na klocku 1 działa w dół równi.'
    final: '\begin{gathered} 20\ \text{N} > 12\ \text{N} \\ (\text{klocek 1 rusza w górę równi}) \end{gathered}'
  - label: 'b) przyspieszenie $a$ i siła naciągu nici $F_{\text{n}}$'
    task: 'a = \frac{m_2 - m_1(\sin\alpha + \mu_k\cos\alpha)}{m_1 + m_2}\,g'
    steps:
      - text: 'Dla klocka 1 obieramy oś w górę równi (tarcie kinetyczne działa w dół równi, przeciwnie do prędkości!), a dla klocka 2 pionowo w dół:'
        eq: '\begin{cases} F_{\text{n}} - m_1 g\sin\alpha - \mu_k m_1 g\cos\alpha = m_1 a \\ m_2 g - F_{\text{n}} = m_2 a \end{cases}'
        op: 'Dodajemy oba równania stronami'
        why: 'W pierwszym równaniu siła naciągu $F_{\text{n}}$ występuje ze znakiem $+$, a w drugim ze znakiem $-$, więc po zsumowaniu stronami siła wewnętrzna znika całkowicie.'
      - eq: '\begin{gathered} m_2 g - m_1 g\sin\alpha - \mu_k m_1 g\cos\alpha \\ = (m_1 + m_2) a \end{gathered}'
        op: 'Wyłączamy $g$ oraz $m_1$ przed nawias po lewej stronie'
        why: 'Grupowanie wyrazów wokół $g$ i $m_1$ uporządkuje wzór symboliczny i uprości obliczenia liczbowe.'
      - eq: 'g\bigl(m_2 - m_1(\sin\alpha + \mu_k\cos\alpha)\bigr) = (m_1 + m_2) a'
        op: 'Dzielimy obie strony przez $(m_1 + m_2)$'
        why: 'Otrzymujemy czysty wzór symboliczny na przyspieszenie $a$, w którym iloraz mas jest bezwymiarowy.'
      - eq: 'a = \frac{m_2 - m_1(\sin\alpha + \mu_k\cos\alpha)}{m_1 + m_2}\,g'
        op: 'Podstawiamy dane liczbowe z jednostkami'
        why: 'Najpierw obliczamy zawartość nawiasu: $\sin\alpha + \mu_k\cos\alpha = 0{,}60 + 0{,}25 \cdot 0{,}80 = 0{,}60 + 0{,}20 = 0{,}80$.'
      - eq: '\begin{gathered} a = \frac{5{,}0\ \text{kg} - 5{,}0\ \text{kg} \cdot 0{,}80}{5{,}0\ \text{kg} + 5{,}0\ \text{kg}} \cdot 10\ \text{m/s}^2 \\ a = \frac{5{,}0\ \text{kg} - 4{,}0\ \text{kg}}{10{,}0\ \text{kg}} \cdot 10\ \text{m/s}^2 \\ a = 0{,}10 \cdot 10\ \text{m/s}^2 = 1{,}0\ \text{m/s}^2 \end{gathered}'
        op: 'Wyznaczamy $F_{\text{n}}$ z równania wiszącego klocka 2'
        why: 'Równanie klocka 2 jest krótsze, bo nie występuje w nim tarcie ani funkcje trygonometryczne.'
      - eq: 'm_2 g - F_{\text{n}} = m_2 a \implies F_{\text{n}} = m_2(g - a)'
        op: 'Podstawiamy $m_2 = 5{,}0\ \text{kg}$, $g = 10\ \text{m/s}^2$ oraz $a = 1{,}0\ \text{m/s}^2$'
        why: 'Sprawdzamy jednostki: $\text{kg}\cdot\text{m/s}^2 = \text{N}$.'
      - eq: '\begin{gathered} F_{\text{n}} = 5{,}0\ \text{kg} \cdot (10\ \text{m/s}^2 - 1{,}0\ \text{m/s}^2) \\ F_{\text{n}} = 5{,}0\ \text{kg} \cdot 9{,}0\ \text{m/s}^2 \end{gathered}'
        op: 'Mnożymy i weryfikujemy wynik w równaniu klocka 1'
        why: 'Sprawdzenie: $F_{\text{n}} - Q_{1\parallel} - T_k = 45\ \text{N} - 30\ \text{N} - 10\ \text{N} = 5{,}0\ \text{N}$, co zgadza się z $m_1 a = 5{,}0\ \text{kg} \cdot 1{,}0\ \text{m/s}^2 = 5{,}0\ \text{N}$.'
    final: 'a = 1{,}0\ \text{m/s}^2,\quad F_{\text{n}} = 45\ \text{N}'
result: 'Klocek 1 wjeżdża w górę równi, a klocek 2 opada pionowo z przyspieszeniem $a = 1{,}0\ \text{m/s}^2$. Wartość siły naciągu nici wynosi $F_{\text{n}} = 45\ \text{N}$.'
```

## Zadania do samodzielnego rozwiązania

Rozwiąż poniższe trzy zadania na kartce: pierwsze dotyczy opracowania pomiarów z doświadczenia, drugie rozbraja pułapkę siły poziomej na równi, a trzecie łączy równię pochyłą z pomiarem czasu zjazdu.

```reveal
title: 'Zadanie 1: Opracowanie pomiaru współczynnika tarcia statycznego na desce'
prompt: 'Podczas lekcji laboratoryjnej położono drewniany klocek na gładkiej desce o długości $L = 1{,}000\ \text{m}$ ($100{,}0\ \text{cm}$) i powoli unoszono jej koniec aż do chwili rozpoczęcia poślizgu. W pięciu powtórzonych próbach zmierzono następujące wysokości końca deski nad blatem: $h_1 = 27{,}6\ \text{cm}$, $h_2 = 28{,}4\ \text{cm}$, $h_3 = 27{,}8\ \text{cm}$, $h_4 = 28{,}2\ \text{cm}$, $h_5 = 28{,}0\ \text{cm}$. Oblicz średnią wysokość $h_{\text{śr}}$ wraz z niepewnością szacowaną połową rozstępu $\Delta h$, wyznacz odpowiadający jej rzut poziomy deski $d_{\text{śr}} = \sqrt{L^2 - h_{\text{śr}}^2}$ oraz oblicz współczynnik tarcia statycznego $\mu_s$.'
hint: 'Najpierw przelicz $h_{\text{śr}}$ na metry (lub zapisz $L = 100{,}0\ \text{cm}$), oblicz $d_{\text{śr}}$ z twierdzenia Pitagorasa i zastosuj wzór $\mu_s = \tan\alpha_{\text{gr}} = \frac{h_{\text{śr}}}{d_{\text{śr}}}$. Pamiętaj, aby nie dzielić $h_{\text{śr}}$ przez $L$!'
intro: 'Dane: $L = 1{,}000\ \text{m}$, seria pięciu wysokości granicznych $h_i \in \{27{,}6;\ 28{,}4;\ 27{,}8;\ 28{,}2;\ 28{,}0\}\ \text{cm}$.'
idea: 'Wyznaczamy średnią arytmetyczną wysokości i połowę rozstępu, a następnie z trójkąta prostokątnego równi obliczamy poziomą podstawę $d_{\text{śr}}$ i tangens kąta granicznego $\mu_s = \frac{h_{\text{śr}}}{d_{\text{śr}}}$.'
parts:
  - label: 'a) średnia wysokość $h_{\text{śr}}$ i niepewność $\Delta h$'
    task: 'h_{\text{śr}} = \frac{1}{5}\sum_{i=1}^{5} h_i,\quad \Delta h = \frac{h_{\max} - h_{\min}}{2}'
    steps:
      - eq: '\begin{gathered} h_{\text{śr}} = \frac{27{,}6 + 28{,}4 + 27{,}8 + 28{,}2 + 28{,}0}{5}\ \text{cm} \\ h_{\text{śr}} = \frac{140{,}0\ \text{cm}}{5} = 28{,}0\ \text{cm} \\ h_{\text{śr}} = 0{,}280\ \text{m} \end{gathered}'
        op: 'Obliczamy połowę rozstępu wyników jako szacunek niepewności $\Delta h$'
        why: 'Wartości skrajne w serii pomiarowej to $h_{\min} = 27{,}6\ \text{cm}$ oraz $h_{\max} = 28{,}4\ \text{cm}$.'
      - eq: '\begin{gathered} \Delta h = \frac{28{,}4\ \text{cm} - 27{,}6\ \text{cm}}{2} \\ \Delta h = \frac{0{,}8\ \text{cm}}{2} = 0{,}4\ \text{cm} = 0{,}004\ \text{m} \end{gathered}'
        op: 'Zapisujemy wynik pomiaru wysokości z niepewnością'
        why: 'Niepewność $0{,}4\ \text{cm}$ ma jedną cyfrę znaczącą na pozycji dziesiątych części centymetra – dokładnie do tego samego miejsca zaokrąglony jest wynik $28{,}0\ \text{cm}$.'
    final: '\begin{gathered} h_{\text{śr}} = (28{,}0 \pm 0{,}4)\ \text{cm} \\ h_{\text{śr}} = (0{,}280 \pm 0{,}004)\ \text{m} \end{gathered}'
  - label: 'b) poziomy rzut $d_{\text{śr}}$ i współczynnik tarcia statycznego $\mu_s$'
    task: 'd_{\text{śr}} = \sqrt{L^2 - h_{\text{śr}}^2},\quad \mu_s = \frac{h_{\text{śr}}}{d_{\text{śr}}}'
    steps:
      - eq: '\begin{gathered} d_{\text{śr}} = \sqrt{(1{,}000\ \text{m})^2 - (0{,}280\ \text{m})^2} \\ d_{\text{śr}} = \sqrt{1{,}0000\ \text{m}^2 - 0{,}0784\ \text{m}^2} \\ d_{\text{śr}} = \sqrt{0{,}9216\ \text{m}^2} \end{gathered}'
        op: 'Obliczamy pierwiastek kwadratowy ($0{,}96^2 = 0{,}9216$)'
        why: 'Liczby $28$, $96$ i $100$ tworzą trójkę pitagorejską ($7\text{–}24\text{–}25$ pomnożoną przez $4$), stąd dokładny wynik $0{,}960\ \text{m}$.'
      - eq: 'd_{\text{śr}} = 0{,}960\ \text{m}'
        op: 'Obliczamy współczynnik tarcia statycznego $\mu_s = \tan\alpha_{\text{gr}} = \frac{h_{\text{śr}}}{d_{\text{śr}}}$'
        why: 'Metry w liczniku i mianowniku skracają się, więc $\mu_s$ jest liczbą bezwymiarową.'
      - eq: '\begin{gathered} \mu_s = \frac{0{,}280\ \text{m}}{0{,}960\ \text{m}} \\ \mu_s = \frac{7}{24} \approx 0{,}2917 \end{gathered}'
        note: 'Dzieląc wysokość przez długość deski, otrzymasz sinus zamiast tangensa. Iloraz obu wyników wynosi $\frac{h_{\text{śr}}/L}{h_{\text{śr}}/d_{\text{śr}}} = \frac{d_{\text{śr}}}{L} = 0{,}960$. Otrzymasz więc $96\%$ poprawnej wartości, czyli wynik zaniżony dokładnie o $4\%$.'
        op: 'Zaokrąglamy wynik do trzech cyfr znaczących (zgodnie z dokładnością $h_{\text{śr}}$ i $d_{\text{śr}}$)'
    final: '\mu_s \approx 0{,}292'
result: 'Średnia wysokość graniczna wynosi $(28{,}0 \pm 0{,}4)\ \text{cm}$, rzut poziomy deski to $0{,}960\ \text{m}$, a wyznaczony współczynnik tarcia statycznego wynosi $\mu_s \approx 0{,}292$ (z uwzględnieniem rozrzutu wysokości mieści się w przedziale od $0{,}287$ do $0{,}296$, czyli $\mu_s = 0{,}292 \pm 0{,}005$).'
```

```reveal
title: 'Zadanie 2: Wpychanie skrzyni w górę równi siłą poziomą'
prompt: 'Na równi pochyłej o kącie nachylenia $\alpha = 45^\circ$ leży skrzynia o masie $m = 10\ \text{kg}$. Współczynnik tarcia kinetycznego między skrzynią a równią wynosi $\mu_k = 0{,}20$. Jaką wartością **poziomej** siły $\vec{F}$ (skierowanej w stronę równi) należy działać na skrzynię, aby przesuwała się w górę równi ze stałą prędkością? Przyjmujemy $g = 10\ \text{m/s}^2$.'
hint: 'Pamiętaj, że pozioma siła $\vec{F}$ ma składową w górę równi $F\cos\alpha$ ORAZ składową dociskającą do równi $F\sin\alpha$! Zatem $N = mg\cos\alpha + F\sin\alpha$. Skoro prędkość jest stała, przyspieszenie wynosi zero.'
intro: 'Dane: $\alpha = 45^\circ$, $m = 10\ \text{kg}$, $\mu_k = 0{,}20$, $v = \text{const}$ ($a = 0$), $g = 10\ \text{m/s}^2$.'
idea: 'Zapisujemy warunki równowagi ($\sum F_x = 0$ i $\sum F_y = 0$) w obróconym układzie osi równi, pamiętając o dodatkowym nacisku $+F\sin\alpha$ od siły poziomej. Następnie grupujemy wyrazy zawierające niewiadomą $F$ po jednej stronie równania.'
steps:
  - text: 'Skoro skrzynia porusza się w górę równi ze stałą prędkością, tarcie kinetyczne działa w dół równi, a wypadkowa wzdłuż obu osi ($OY$ prostopadłej do równi oraz $OX$ w górę równi) wynosi zero:'
    eq: '\begin{cases} N - mg\cos\alpha - F\sin\alpha = 0 \\ F\cos\alpha - mg\sin\alpha - T_k = 0 \end{cases}'
    op: 'Wyznaczamy $N$ z pierwszego równania i podstawiamy $T_k = \mu_k N$ do drugiego'
    why: 'Pozioma siła $F$ sama wpływa na nacisk $N$, dlatego musimy podstawić $N = mg\cos\alpha + F\sin\alpha$, aby wszystkie wystąpienia szukanej siły $F$ znalazły się w jednym równaniu.'
  - eq: 'F\cos\alpha - mg\sin\alpha - \mu_k(mg\cos\alpha + F\sin\alpha) = 0'
    op: 'Rozwijamy nawias i przenosimy wyrazy bez $F$ na prawą stronę'
    why: 'Chcemy zgrupować wszystkie wyrazy zawierające szukaną siłę $F$ po lewej stronie równania.'
  - eq: 'F\cos\alpha - \mu_k F\sin\alpha = mg\sin\alpha + \mu_k mg\cos\alpha'
    op: 'Wyłączamy $F$ po lewej oraz $mg$ po prawej stronie przed nawias'
    why: 'Przygotowujemy równanie do podzielenia przez współczynnik przy $F$.'
  - eq: 'F(\cos\alpha - \mu_k\sin\alpha) = mg(\sin\alpha + \mu_k\cos\alpha)'
    op: 'Dzielimy obie strony przez $(\cos\alpha - \mu_k\sin\alpha)$'
    why: 'Otrzymujemy ogólny wzór symboliczny (sensowny fizycznie, dopóki $\cos\alpha - \mu_k\sin\alpha > 0$, czyli $\mu_k < \cot\alpha$; inaczej nastąpiłoby samohamowanie).'
  - eq: '\begin{gathered} F = mg\,\frac{\sin\alpha + \mu_k\cos\alpha}{\cos\alpha - \mu_k\sin\alpha} \end{gathered}'
    op: 'Dla $\alpha = 45^\circ$ korzystamy z równości $\sin 45^\circ = \cos 45^\circ = \frac{\sqrt{2}}{2}$ i skracamy wspólny czynnik'
    why: 'Podzielenie licznika i mianownika przez $\frac{\sqrt{2}}{2}$ upraszcza ułamek do wyjątkowo prostej postaci.'
  - eq: 'F = mg\,\frac{1 + \mu_k}{1 - \mu_k}'
    op: 'Podstawiamy $m = 10\ \text{kg}$, $g = 10\ \text{m/s}^2$ i $\mu_k = 0{,}20$'
    why: 'Ułamek $\frac{1 + \mu_k}{1 - \mu_k}$ jest bezwymiarowy, więc wynik otrzymamy w niutonach ($\text{kg}\cdot\text{m/s}^2 = \text{N}$).'
  - eq: '\begin{gathered} F = 10\ \text{kg} \cdot 10\ \text{m/s}^2 \cdot \frac{1 + 0{,}20}{1 - 0{,}20} \\ F = 100\ \text{N} \cdot \frac{1{,}20}{0{,}80} \\ F = 100\ \text{N} \cdot 1{,}5 \end{gathered}'
    op: 'Wykonujemy mnożenie'
final: 'F = 150\ \text{N}'
result: 'Aby wpychać skrzynię w górę równi ze stałą prędkością za pomocą siły poziomej, trzeba działać siłą o wartości $F = 150\ \text{N}$. Porównaj z częstym błędem: pominięcie członu $+F\sin\alpha$ w sile nacisku dałoby zaniżony wynik $100\ \text{N} \cdot 1{,}20 = 120\ \text{N}$ – błąd wynosiłby aż $30\ \text{N}$!'
```

```reveal
title: 'Zadanie 3: Wyznaczanie współczynnika tarcia kinetycznego z czasu zjazdu'
prompt: 'Z równi pochyłej o długości $L = 4{,}0\ \text{m}$ i kącie nachylenia $\alpha = 30^\circ$ zsuwa się ze spoczynku klocek. Czas zjazdu zmierzony fotobramkami wyniósł $t = 2{,}0\ \text{s}$. Przyjmujemy $g = 9{,}81\ \text{m/s}^2$. Oblicz przyspieszenie klocka $a$ oraz współczynnik tarcia kinetycznego $\mu_k$ między klockiem a równią (wynik podaj z dokładnością do dwóch cyfr znaczących).'
hint: 'Najpierw wyznacz przyspieszenie ze wzoru kinematyki $L = \frac{1}{2}at^2$, a następnie przekształć wzór $a = g(\sin\alpha - \mu_k\cos\alpha)$, aby wyznaczyć $\mu_k$.'
intro: 'Dane: $L = 4{,}0\ \text{m}$, $\alpha = 30^\circ$, $v_0 = 0$, $t = 2{,}0\ \text{s}$, $g = 9{,}81\ \text{m/s}^2$.'
idea: 'Z danych kinematycznych obliczamy przyspieszenie zjazdu $a = \frac{2L}{t^2}$, a potem z równania dynamiki równi wyznaczamy na literach współczynnik tarcia kinetycznego $\mu_k = \frac{g\sin\alpha - a}{g\cos\alpha}$.'
parts:
  - label: 'a) przyspieszenie klocka $a$'
    task: 'a = \frac{2L}{t^2}'
    steps:
      - text: 'Klocek rusza ze spoczynku ($v_0 = 0$) i porusza się w dół równi ze stałym przyspieszeniem $a$, więc droga zjazdu $L$ spełnia zależność:'
        eq: 'L = \frac{1}{2}at^2'
        op: 'Mnożymy obie strony przez $2$ i dzielimy przez $t^2$'
        why: 'Izolujemy szukane przyspieszenie $a$ po jednej stronie równania.'
      - eq: 'a = \frac{2L}{t^2}'
        op: 'Podstawiamy $L = 4{,}0\ \text{m}$ oraz $t = 2{,}0\ \text{s}$'
        why: 'Jednostka: $\frac{\text{m}}{\text{s}^2} = \text{m/s}^2$.'
      - eq: '\begin{gathered} a = \frac{2 \cdot 4{,}0\ \text{m}}{(2{,}0\ \text{s})^2} \\ a = \frac{8{,}0\ \text{m}}{4{,}0\ \text{s}^2} \end{gathered}'
        op: 'Wykonujemy dzielenie'
    final: 'a = 2{,}0\ \text{m/s}^2'
  - label: 'b) współczynnik tarcia kinetycznego $\mu_k$'
    task: '\mu_k = \frac{g\sin\alpha - a}{g\cos\alpha}'
    steps:
      - eq: 'a = g\sin\alpha - \mu_k g\cos\alpha'
        op: 'Przenosimy wyraz z $\mu_k$ na lewą stronę, a $a$ na prawą'
        why: 'Izolujemy wyraz zawierający szukaną wielkość $\mu_k$ ze znakiem dodatnim.'
      - eq: '\mu_k g\cos\alpha = g\sin\alpha - a'
        op: 'Dzielimy obie strony przez $g\cos\alpha$'
        why: 'Zarówno w liczniku, jak i w mianowniku stoją przyspieszenia ($\text{m/s}^2$), więc po podzieleniu otrzymamy wielkość bezwymiarową.'
      - eq: '\mu_k = \frac{g\sin\alpha - a}{g\cos\alpha}'
        note: 'Sprawdzenie graniczne: w przypadku braku tarcia ($a = g\sin 30^\circ \approx 4{,}91\ \text{m/s}^2$) licznik wyniósłby zero. Różnica $4{,}905 - 2{,}0 = 2{,}905\ \text{m/s}^2$ pokazuje dokładnie, o ile tarcie zmniejszyło przyspieszenie.'
        op: 'Podstawiamy $g = 9{,}81\ \text{m/s}^2$, $a = 2{,}0\ \text{m/s}^2$, $\sin 30^\circ = 0{,}5000$ i $\cos 30^\circ \approx 0{,}86603$'
        why: 'Wstawiamy dokładniejsze przybliżenie $\cos 30^\circ$, aby nie tracić precyzji przed końcowym zaokrągleniem.'
      - eq: '\begin{gathered} \mu_k = \frac{9{,}81\ \text{m/s}^2 \cdot 0{,}5000 - 2{,}0\ \text{m/s}^2}{9{,}81\ \text{m/s}^2 \cdot 0{,}86603} \\ \mu_k = \frac{4{,}905\ \text{m/s}^2 - 2{,}0\ \text{m/s}^2}{8{,}4958\ \text{m/s}^2} \\ \mu_k = \frac{2{,}905}{8{,}4958} \end{gathered}'
        op: 'Dzielimy i zaokrąglamy do dwóch cyfr znaczących'
        why: 'Iloraz wynosi $0{,}3419$, co zgodnie z dokładnością danych ($4{,}0\ \text{m}$ i $2{,}0\ \text{s}$) zaokrąglamy do $0{,}34$.'
    final: '\mu_k \approx 0{,}34'
result: 'Klocek zsuwa się z przyspieszeniem $a = 2{,}0\ \text{m/s}^2$, a współczynnik tarcia kinetycznego między klockiem a równią wynosi $\mu_k \approx 0{,}34$.'
```

## Sprawdź się

```quiz
title: 'Quiz: Ruch na równi pochyłej i pomiar tarcia'
questions:
  - question: 'Klocek o masie $m$ leży na równi pochyłej nachylonej pod kątem $\alpha$ do poziomu (nie działają żadne dodatkowe siły zewnętrzne). Które wzory poprawnie opisują składową zsuwającą $Q_{\parallel}$ oraz siłę reakcji normalnej podłoża $N$?'
    options:
      - text: '$Q_{\parallel} = mg\cos\alpha$ oraz $N = mg\sin\alpha$'
        feedback: 'Sprawdź test graniczny dla płaskiego stołu ($\alpha = 0^\circ$): wtedy $\cos 0^\circ = 1$, więc ten wzór twierdziłby, że na płaskim stole działa pełna siła zsuwająca $mg$!'
      - text: '$Q_{\parallel} = mg\tan\alpha$ oraz $N = mg$'
        feedback: 'Siła reakcji podłoża na równi jest zawsze mniejsza od $mg$ (dla $\alpha > 0^\circ$), a dla $\alpha \to 90^\circ$ tangens dąży do nieskończoności.'
      - text: '$Q_{\parallel} = mg\sin\alpha$ oraz $N = mg\cos\alpha$'
        correct: true
      - text: '$Q_{\parallel} = mg\sin\alpha$ oraz $N = mg$'
        feedback: 'Na równi podłoże równoważy wyłącznie składową prostopadłą ciężaru $Q_{\perp} = mg\cos\alpha$, a nie cały ciężar $mg$.'
    explanation: 'Kąt między pionowym wektorem ciężaru $\vec{Q}$ a osią prostopadłą do równi wynosi $\alpha$. Dlatego składowa dociskająca (przy kącie) to $mg\cos\alpha$ i tyle wynosi $N$, a składowa zsuwająca (naprzeciw kąta) to $mg\sin\alpha$.'
  - question: 'Klocek pchnięto w górę równi pochyłej z tarciem kinetycznym o współczynniku $\mu_k$, nadając mu prędkość początkową $v_0$. Jaką wartość ma przyspieszenie (opóźnienie) klocka podczas wjeżdżania pod górę?'
    options:
      - text: '$a_{\text{ham}} = g(\sin\alpha + \mu_k\cos\alpha)$'
        correct: true
      - text: '$a_{\text{ham}} = g(\sin\alpha - \mu_k\cos\alpha)$'
        feedback: 'Ten wzór dotyczy zsuwania się w dół równi, gdy tarcie działa w górę i przeciwdziała ciężarowi. Podczas wjazdu pod górę obie siły hamują klocek w dół równi!'
      - text: '$a_{\text{ham}} = g(\cos\alpha + \mu_k\sin\alpha)$'
        feedback: 'Zamieniono miejscami sinus i cosinus – dla $\alpha = 0^\circ$ taki wzór dawałby opóźnienie $g$, zamiast $\mu_k g$.'
      - text: '$a_{\text{ham}} = g\sin\alpha$'
        feedback: 'Ten wzór pomija siłę tarcia kinetycznego, która podczas wjazdu pod górę dodatkowo hamuje klocek.'
    explanation: 'Podczas wjazdu w górę wektor prędkości wskazuje w górę równi, więc tarcie kinetyczne $\mu_k mg\cos\alpha$ skierowane jest w dół równi – zgodnie ze składową ciężaru $mg\sin\alpha$. Siły dodają się: $a_{\text{ham}} = g(\sin\alpha + \mu_k\cos\alpha)$.'
  - question: 'Na równi pochyłej o kącie nachylenia $\alpha = 45^\circ$ położono drewniany klocek (masa $m$), który pozostał w spoczynku, choć przy minimalnym zwiększeniu kąta zaczyna się zsuwać. Następnie na tej samej równi pod tym samym kątem $45^\circ$ położono drugi klocek z tego samego drewna o masie $3m$. Co się stanie i ile wynosi współczynnik tarcia statycznego $\mu_s$?'
    options:
      - text: 'Cięższy klocek zsunie się natychmiast, a $\mu_s = 0{,}50$.'
        feedback: 'Większa masa zwiększa $3\times$ składową zsuwającą, ale jednocześnie zwiększa $3\times$ nacisk na równię i maksymalne tarcie statyczne.'
      - text: 'Cięższy klocek pozostanie na granicy spoczynku, a $\mu_s = \frac{\sqrt{2}}{2} \approx 0{,}71$.'
        feedback: '$\frac{\sqrt{2}}{2}$ to $\sin 45^\circ$ i $\cos 45^\circ$, natomiast warunek graniczny daje $\mu_s = \tan\alpha_{\text{gr}}$.'
      - text: 'Cięższy klocek zsunie się wolniej niż lekki, a $\mu_s = 1{,}0$.'
        feedback: 'Dla kąta granicznego $45^\circ$ maksymalne tarcie statyczne równoważy składową zsuwającą niezależnie od masy, więc klocek nie zacznie się zsuwać.'
      - text: 'Cięższy klocek również pozostanie na granicy spoczynku, a $\mu_s = \tan 45^\circ = 1{,}0$.'
        correct: true
    explanation: 'W warunku granicznym $mg\sin\alpha_{\text{gr}} = \mu_s mg\cos\alpha_{\text{gr}}$ masa $m$ skraca się całkowicie, więc kąt graniczny nie zależy od masy klocka. Stąd $\mu_s = \tan 45^\circ = 1{,}0$.'
  - question: 'Podczas wpychania skrzyni w górę równi pochyłej o kącie nachylenia $\alpha$ za pomocą siły **poziomej** $\vec{F}$ (skierowanej w stronę równi), jak zmienia się wartość siły reakcji normalnej podłoża $N$ w porównaniu z sytuacją bez tej siły?'
    options:
      - text: 'Nie zmienia się i nadal wynosi $mg\cos\alpha$.'
        feedback: 'Siła pozioma nie jest równoległa do równi – ma niezerową składową prostopadłą skierowaną w głąb równi.'
      - text: 'Rośnie do wartości $N = mg\cos\alpha + F\sin\alpha$, co jednocześnie zwiększa tarcie.'
        correct: true
      - text: 'Maleje do wartości $N = mg\cos\alpha - F\sin\alpha$, co ułatwia przesuwanie.'
        feedback: 'Taki efekt (odciążenie) dałaby siła ciągnąca odchylona ponad powierzchnię równi, a nie siła pozioma wciskająca skrzynię w zbocze.'
      - text: 'Rośnie do wartości $N = mg + F$.'
        feedback: 'Wektor ciężaru i wektor siły poziomej są do siebie prostopadłe i żaden z nich nie leży prostopadle do równi – obie siły trzeba zrzutować na oś $OY$.'
    explanation: 'Rzut poziomej siły $\vec{F}$ na oś prostopadłą do równi wynosi $F\sin\alpha$ i dociska skrzynię do podłoża. Równowaga na osi $OY$ daje zatem $N = mg\cos\alpha + F\sin\alpha$.'
  - question: 'W doświadczeniu wyznaczania $\mu_s$ klocek zaczął zsuwać się z deski o długości $L = 1{,}00\ \text{m}$, gdy jej koniec uniesiono na wysokość $h = 0{,}60\ \text{m}$. Ile wynosi wyznaczony współczynnik tarcia statycznego $\mu_s$?'
    options:
      - text: '$0{,}60$'
        feedback: 'Iloraz $\frac{h}{L} = 0{,}60$ to $\sin\alpha_{\text{gr}}$, a współczynnik tarcia statycznego jest równy $\tan\alpha_{\text{gr}} = \frac{h}{d}$!'
      - text: '$0{,}80$'
        feedback: '$0{,}80\ \text{m}$ to długość poziomej podstawy $d = \sqrt{L^2 - h^2}$ (a iloraz $\frac{d}{L} = 0{,}80$ to $\cos\alpha_{\text{gr}}$).'
      - text: '$0{,}75$'
        correct: true
      - text: '$1{,}33$'
        feedback: 'Podzielono $d$ przez $h$ ($\cot\alpha_{\text{gr}}$) zamiast $h$ przez $d$ ($\tan\alpha_{\text{gr}}$).'
    explanation: 'Najpierw obliczamy poziomą podstawę deski z twierdzenia Pitagorasa: $d = \sqrt{(1{,}00\ \text{m})^2 - (0{,}60\ \text{m})^2} = 0{,}80\ \text{m}$. Stąd $\mu_s = \tan\alpha_{\text{gr}} = \frac{h}{d} = \frac{0{,}60\ \text{m}}{0{,}80\ \text{m}} = 0{,}75$.'
```

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - Na równi pochyłej obracamy układ osi ($OX$ wzdłuż równi, $OY$ prostopadle do równi), dzięki czemu $a_y = 0$, a ciężar rozkładamy na **składową zsuwającą** $Q_{\parallel} = mg\sin\alpha$ i **składową dociskającą** $Q_{\perp} = mg\cos\alpha$ (sprawdzaj zawsze testem granicznym dla $\alpha = 0^\circ$!).
  - Zwrot tarcia kinetycznego jest **zawsze przeciwny do wektora prędkości** względem równi: przy zsuwaniu w dół $a_{\text{zsuw}} = g(\sin\alpha - \mu_k\cos\alpha)$, natomiast przy hamowaniu w górę równi obie siły działają w dół, więc $a_{\text{ham}} = g(\sin\alpha + \mu_k\cos\alpha)$.
  - Siła pozioma $\vec{F}$ działająca na klocek na równi zwiększa siłę nacisku na podłoże: $N = mg\cos\alpha + F\sin\alpha$.
  - W doświadczeniu na równi pochyłej klocek zaczyna się zsuwać przy kącie granicznym spełniającym równość $\mu_s = \tan\alpha_{\text{gr}} = \frac{h}{d}$, gdzie $d = \sqrt{L^2 - h^2}$ to poziomy rzut deski (niezależnie od masy klocka).
```
