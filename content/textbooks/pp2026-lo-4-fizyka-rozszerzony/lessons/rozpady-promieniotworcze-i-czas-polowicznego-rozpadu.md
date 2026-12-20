---
title: 'Rozpady α, β⁻, β⁺ i γ, prawo rozpadu promieniotwórczego i datowanie ¹⁴C'
requirements: ["XII.9", "XII.10", "XII.11", "XII.12", "XII.13", "XII.14"]
minutes: 50
status: recenzja
goals:
  - wyjaśnisz związek stabilności jąder ze stosunkiem liczby neutronów do protonów N/Z oraz zapiszesz pełne równania przemian α, β⁻, β⁺ i γ,
  - porównasz właściwości promieniowania α, β⁻, β⁺ i γ pod względem ładunku, masy, odchylenia w polach E i B, zdolności jonizującej oraz przenikliwości,
  - zastosujesz prawo rozpadu promieniotwórczego dla dowolnego czasu t (także niecałkowitych wielokrotności T) z użyciem potęg o wykładnikach ułamkowych oraz logarytmów,
  - obliczysz wiek znaleziska organicznego metodą radiowęglową ¹⁴C oraz wyjaśnisz skutki biologiczne, zasady ochrony radiologicznej i zastosowania promieniotwórczości w medycynie i technice.
keywords: [rozpad alfa, rozpad beta minus, rozpad beta plus, promieniowanie gamma, neutrino, czas połowicznego rozpadu, prawo rozpadu promieniotwórczego, aktywność, bekerel, datowanie radiowęglowe, dawka pochłonięta, siwert, ochrona radiologiczna]
---

## Jak kawałek drewna z jaskini zdradza swój wiek sprzed kilkunastu tysięcy lat?

Archeolodzy odnajdują w jaskini zwęglone resztki ogniska i po kilku dniach analizy w laboratorium ogłaszają: drzewo, z którego pochodziło to drewno, przestało żyć około $14\,200$ lat temu. Skąd znamy tę datę, skoro nikt nie zapisał jej w kronice? Zegarem jest samo jądro atomowe izotopu węgla ${}^{14}_{\ 6}\text{C}$.

Pojedyncze jądro promieniotwórcze nie ma w sobie żadnego wewnętrznego „minutnika” – nikt na świecie nie potrafi przewidzieć, czy dany konkretny atom węgla-14 rozpadnie się za sekundę, czy za dziesięć tysięcy lat. A jednak gdy zbierzemy miliardy takich samych jąder, ich ubywanie staje się jednym z najbardziej precyzyjnych zegarów w przyrodzie! W tej lekcji poznasz mechanizm wszystkich czterech przemian jądrowych, wyprowadzisz ilościowe prawo rozpadu dla dowolnego czasu $t$ (z pomocą potęg ułamkowych i logarytmów) oraz zrozumiesz, jak bezpiecznie wykorzystywać promieniotwórczość w medycynie i technice.

```recap
title: Zanim zaczniesz – odśwież budowę jądra i podstawy promieniotwórczości
prompt: Wybierz kartę, jeśli chcesz szybko przypomnieć sobie oznaczenia jąder i izotopów, intuicję czasu połowicznego rozpadu lub wykres funkcji wykładniczej.
tabs:
  - label: Budowa jądra i bilansowanie reakcji
    text: 'W zapisie ${}^A_Z\text{X}$ liczba $Z$ oznacza liczbę protonów, $A$ łączną liczbę nukleonów, a $N = A - Z$ liczbę neutronów. W każdej przemianie jądrowej zachowane są suma górnych indeksów ($\sum A$) oraz suma dolnych indeksów ($\sum Z$).'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/jadro-atomowe-deficyt-masy-i-energia-wiazania
    linkLabel: Otwórz lekcję o budowie jądra i reakcjach jądrowych
  - label: Intuicja czasu połowicznego rozpadu
    text: 'Czas połowicznego rozpadu $T$ (oznaczany też $T_{1/2}$) to czas, po którym rozpada się dokładnie połowa początkowej liczby jąder danego izotopu. Po czasie $2T$ pozostaje $\frac{1}{4}$, a po $3T$ już tylko $\frac{1}{8}$ wyjściowej próbki.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/czas-polowicznego-rozpadu
    linkLabel: Otwórz lekcję podstawową o czasie połowicznego rozpadu
  - label: Promieniotwórczość w medycynie i technice
    text: 'Promieniowanie jonizujące potrafi niszczyć komórki nowotworowe, sterylizować sprzęt medyczny, prześwietlać spawy metalowe i uruchamiać czujniki dymu – pod warunkiem ścisłej kontroli dawki i osłon.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/zastosowania-promieniotworczosci
    linkLabel: Otwórz lekcję podstawową o zastosowaniach promieniotwórczości
  - label: Funkcja wykładnicza malejąca
    text: 'Funkcja $f(x) = a^x$ dla podstawy $0 < a < 1$ (np. $a = \frac{1}{2}$) jest ściśle malejąca i zawsze dodatnia – jej wykres zbliża się do osi poziomej, ale nigdy nie osiąga zera.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/funkcja-wykladnicza
    linkLabel: Otwórz lekcję o funkcji wykładniczej
```

## Jądra stabilne i niestabilne – rola stosunku N/Z

Dlaczego jedne izotopy (jak węgiel ${}^{12}_{\ 6}\text{C}$) trwają niezmiennie od miliardów lat, a inne (jak węgiel ${}^{14}_{\ 6}\text{C}$ czy uran ${}^{238}_{\ 92}\text{U}$) ulegają samorzutnemu rozpadowi? Decyduje o tym równowaga między przyciągającym, krótkodystansowym oddziaływaniem silnym wszystkich nukleonów a odpychającym, długozasięgowym oddziaływaniem elektrostatycznym protonów:
- W lekkich jądrach ($Z \le 20$) najtrwalsze są jądra mające mniej więcej tyle samo neutronów co protonów, czyli $\frac{N}{Z} \approx 1$ (np. ${}^4_2\text{He}$, ${}^{12}_{\ 6}\text{C}$, ${}^{16}_{\ 8}\text{O}$, ${}^{40}_{20}\text{Ca}$).
- W miarę wzrostu liczby protonów $Z$ ich wzajemne odpychanie elektrostatyczne rośnie bardzo szybko (w przybliżeniu proporcjonalnie do $Z^2$, bo każdy proton odpycha pozostałe $Z - 1$ protonów), więc jądro potrzebuje coraz większej nadwyżki obojętnych neutronów do utrzymania spójności: dla ciężkich stabilnych jąder (np. ołowiu ${}^{208}_{\ 82}\text{Pb}$) stosunek ten sięga już $\frac{N}{Z} \approx 1{,}54$.
- Dla wszystkich jąder o $Z > 82$ (cięższych od ołowiu) nawet duża nadwyżka neutronów nie gwarantuje pełnej stabilności – każde takie jądro jest promieniotwórcze.

Zanim zapiszemy równania rozpadów, porównaj w scenie interaktywnej skład izotopów węgla, wodoru i uranu – zwróć uwagę na to, jak rośnie nadwyżka szarych neutronów w ciężkim jądrze uranu-235.

```scene
experiment: 'Wybierz pierwiastek i kliknij kolejno dwa jego izotopy pod rysunkiem jądra. Porównaj liczby protonów Z, neutronów N i nukleonów A. Która liczba decyduje o tym, że to ten sam pierwiastek?'
model: fizyka/rozpad-jadra
title: Policz nukleony w jądrze
caption: 'Nukleony ułożyliśmy płasko, żeby każdy było widać: protony są różowe, neutrony szare. Model nie zachowuje skali – w dużych jądrach kulki są narysowane mniejsze.'
height: 440
params: { widok: izotopy, pierwiastek: wegiel, izotop: 0 }
controls:
  - id: pierwiastek
    label: Pierwiastek
    type: choice
    value: wegiel
    options:
      - { value: wodor, label: wodór }
      - { value: wegiel, label: węgiel }
      - { value: uran, label: uran }
steps:
  - title: Jądro węgla z bliska
    text: 'To jądro atomu węgla. Składa się z kulek dwóch rodzajów – razem nazywamy je **nukleonami**. Policz, ile ich jest.'
    state: { pierwiastek: wegiel, izotop: 0, podswietl: '' }
  - title: Protony, czyli liczba atomowa Z
    text: 'Różowe kulki z plusem to **protony** – mają ładunek dodatni. Jest ich $6$, więc **liczba atomowa** $Z = 6$. To ona decyduje, że patrzysz na węgiel.'
    state: { pierwiastek: wegiel, izotop: 0, podswietl: 'p' }
  - title: Neutrony, czyli liczba N
    text: 'Szare kulki to **neutrony** – nie mają ładunku. W tym jądrze też jest ich $6$, czyli $N = 6$.'
    state: { pierwiastek: wegiel, izotop: 0, podswietl: 'n' }
  - title: Razem, czyli liczba masowa A
    text: 'Wszystkich nukleonów jest $A = Z + N = 6 + 6 = 12$. Zapis ${}^{12}_{\ 6}\text{C}$ mówi to samo: u góry liczba masowa, u dołu liczba atomowa.'
    state: { pierwiastek: wegiel, izotop: 0, podswietl: '' }
  - title: Dwa neutrony więcej
    text: 'To nadal węgiel, bo protonów jest $6$. Neutronów jest jednak $8$, więc $A = 14$. Takie odmiany jednego pierwiastka to **izotopy**. Węgiel-14 jest nietrwały.'
    state: { pierwiastek: wegiel, izotop: 2, podswietl: '' }
  - title: Trzy izotopy wodoru
    text: 'Wodór ma zawsze jeden proton. Prot nie ma neutronów, **deuter** ma jeden, a promieniotwórczy **tryt** dwa. Klikaj izotopy pod jądrem i patrz, który licznik się zmienia.'
    state: { pierwiastek: wodor, izotop: 0, podswietl: '' }
  - title: Tłum nukleonów w uranie
    text: 'W jądrze uranu-235 są $92$ protony i $235 - 92 = 143$ neutrony. Tu liczenie kulek nie ma sensu – skład odczytasz z zapisu ${}^{235}_{\ 92}\text{U}$.'
    state: { pierwiastek: uran, izotop: 0, podswietl: '' }
parts:
  - id: proton
    name: Protony
    text: 'Różowe kulki z plusem. Każdy proton ma ładunek $+e$. Ich liczba to **liczba atomowa $Z$** – numer pierwiastka w układzie okresowym.'
  - id: neutron
    name: Neutrony
    text: 'Szare kulki bez ładunku. Dokładają przyciągające oddziaływanie silne, dzięki któremu odpychające się protony trzymają się razem. Ich liczbę oznaczamy $N$.'
  - id: liczniki
    name: Liczniki Z, N, A
    text: 'Scena liczy kulki za Ciebie: $Z$ – protony, $N$ – neutrony, $A = Z + N$ – wszystkie nukleony.'
  - id: zapis
    name: Zapis jądra
    text: 'Symbol ${}^A_Z\text{X}$: u góry liczba masowa $A$, u dołu liczba atomowa $Z$, obok symbol pierwiastka. Liczbę neutronów obliczysz jako $N = A - Z$.'
  - id: izotopy
    name: Izotopy pierwiastka
    text: 'Jądra o tej samej liczbie protonów i różnej liczbie neutronów. Kliknij jedno z nich. Węgiel-13 to rzadki, trwały izotop – stanowi ok. $1{,}1\%$ węgla w przyrodzie.'
```

## Przemiany promieniotwórcze α, β⁻, β⁺ oraz promieniowanie γ

Niestabilne jądro dąży samorzutnie do konfiguracji o wyższej energii wiązania na nukleon, emitując cząstki lub fotony. W każdym rozpadzie ściśle spełnione są zasady zachowania liczby nukleonów $A$, ładunku $Z$, energii i pędu.

```callout
kind: definicja
title: Cztery podstawowe przemiany jądrowe (reguły przesunięć)
text: |
  1. **Rozpad $\alpha$** (typowy dla bardzo ciężkich jąder, np. uranu, radu, polonu): jądro emituje cząstkę $\alpha$, czyli jądro helu ${}^4_2\text{He}$. Liczba masowa maleje o $4$, a liczba atomowa o $2$:

  $$
  {}^A_Z\text{X} \to {}^{A-4}_{Z-2}\text{Y} + {}^4_2\text{He}
  $$

  2. **Rozpad $\beta^-$** (typowy dla jąder ze zbyt dużym stosunkiem $\frac{N}{Z}$, np. ${}^{14}_{\ 6}\text{C}$, ${}^{131}_{\ 53}\text{I}$): wewnątrz jądra jeden neutron zamienia się w proton, elektron i **antyneutrino elektronowe** $\bar{\nu}_e$ (${}^1_0\text{n} \to {}^1_1\text{p} + {}^0_{-1}\text{e} + \bar{\nu}_e$). Liczba masowa $A$ pozostaje bez zmian, a liczba atomowa $Z$ rośnie o $1$:

  $$
  {}^A_Z\text{X} \to {}^{A}_{Z+1}\text{Y} + {}^0_{-1}\text{e} + \bar{\nu}_e
  $$

  3. **Rozpad $\beta^+$** (typowy dla sztucznych izotopów ze zbyt małym stosunkiem $\frac{N}{Z}$, np. ${}^{18}_{\ 9}\text{F}$ w diagnostyce PET): wewnątrz jądra jeden proton zamienia się w neutron, **pozyton** (antyelektron ${}^0_{+1}\text{e}$) oraz **neutrino elektronowe** $\nu_e$ (${}^1_1\text{p} \to {}^1_0\text{n} + {}^0_{+1}\text{e} + \nu_e$). Liczba masowa $A$ pozostaje bez zmian, a liczba atomowa $Z$ maleje o $1$:

  $$
  {}^A_Z\text{X} \to {}^{A}_{Z-1}\text{Y} + {}^0_{+1}\text{e} + \nu_e
  $$

  4. **Promieniowanie $\gamma$** (przejście elektromagnetyczne w jądrze): jądro powstałe po rozpadzie $\alpha$ lub $\beta$ znajduje się często w stanie wzbudzonym (${}^A_Z\text{X}^*$) i pozbywa się nadmiaru energii, emitując wysokoenergetyczny foton $\gamma$. Nie zmienia się ani $A$, ani $Z$:

  $$
  {}^A_Z\text{X}^* \to {}^A_Z\text{X} + \gamma
  $$
```

Skąd wiadomo, że w rozpadach $\beta^-$ i $\beta^+$ powstają niewidzialne, niemal bezmasowe neutrina ($\bar{\nu}_e$ i $\nu_e$)? Gdyby rozpad $\beta^-$ dawał tylko dwie cząstki (jądro potomne i elektron), to z zasad zachowania energii i pędu wszystkie elektrony musiałyby wylatywać z jedną, dokładnie określoną energią kinetyczną. Tymczasem doświadczenie pokazało widmo ciągłe – elektrony wylatują z różnymi energiami od zera aż do pewnego maksimum! Brakującą porcję energii i pędu unosi właśnie trzecia, obojętna elektrycznie cząstka: antyneutrino lub neutrino.

Porównajmy teraz właściwości fizyczne wszystkich rodzajów promieniowania jądrowego – ta tabela jest jednym z najczęściej sprawdzanych zestawień maturalnych:

| Cecha | Promieniowanie $\alpha$ | Promieniowanie $\beta^-$ | Promieniowanie $\beta^+$ | Promieniowanie $\gamma$ |
| :--- | :--- | :--- | :--- | :--- |
| **Natura fizyczna** | jądro helu ${}^4_2\text{He}$ | szybki elektron ${}^0_{-1}\text{e}$ | szybki pozyton ${}^0_{+1}\text{e}$ | fala EM (foton o dużej energii) |
| **Ładunek elektryczny** | $+2e$ | $-e$ | $+e$ | $0$ (obojętne) |
| **Masa spoczynkowa** | bardzo duża ($\approx 4\ \text{u} \approx 7300\,m_e$) | mała ($m_e$) | mała ($m_e$) | $0$ |
| **Odchylenie w polu $\vec{E}$ i $\vec{B}$** | niewielkie (duża masa i pęd!), w stronę bieguna „$-$” w polu $\vec{E}$ | bardzo silne (mała masa!), w stronę przeciwną niż $\alpha$ | bardzo silne, w tę samą stronę co $\alpha$ | brak odchylenia (biegnie prosto) |
| **Zdolność jonizująca** | bardzo duża (gęsty ślad jonów) | średnia | średnia (a po wyhamowaniu anihilacja!) | najsłabsza (jonizacja pośrednia) |
| **Przenikliwość i osłona** | bardzo mała (kilka cm powietrza, kartka papieru, naskórek) | średnia (kilka metrów powietrza, blacha aluminiowa ok. kilku mm) | średnia (w materii szybko anihiluje w $2\gamma$) | bardzo duża (gruba warstwa ołowiu lub metry betonu jedynie je osłabiają) |

```callout
kind: uwaga
title: Promień zakrzywienia toru w polu magnetycznym – dlaczego β zakręca ostrzej niż α?
text: |
  Gdy wiązka promieniowania wpada prostopadle w jednorodne pole magnetyczne $\vec{B}$, siła Lorentza pełni rolę siły dośrodkowej i zakrzywia tor w okrąg o promieniu $R = \frac{p}{|q|B}$ (dla prędkości nierelatywistycznych $p = mv$). Choć cząstka $\alpha$ ma dwukrotnie większy ładunek niż elektron $\beta^-$, to jej masa jest ponad $7300$ razy większa – nawet gdy elektrony $\beta^-$ wylatują z rozpadów znacznie szybciej (z prędkościami relatywistycznymi), ich pęd i iloraz $\frac{p}{|q|}$ są wciąż kilkadziesiąt razy mniejsze niż dla ciężkiej cząstki $\alpha$! Dlatego promień krzywizny toru cząstki $\alpha$ jest znacznie większy (tor jest tylko lekko wygięty), podczas gdy lekki elektron $\beta^-$ i pozyton $\beta^+$ zakręcają bardzo ciasno – elektron $\beta^-$ w stronę przeciwną niż dodatnie $\alpha$ i $\beta^+$, a obojętny foton $\gamma$ leci prosto bez żadnego odchylenia.
```

## Statystyczny charakter rozpadu i prawo rozpadu promieniotwórczego

Czy rozpad pojedynczego jądra można przyspieszyć przez ogrzanie próbki w piecu, ściśnięcie w prasie albo rozpuszczenie w kwasie? **Nie!** Procesy chemiczne i zmiany temperatury dotyczą elektronów w powłokach (energie rzędu elektronowoltów), natomiast jądro atomowe jest osłonięte barierą o energiach rzędu megaelektronowoltów. Czas połowicznego rozpadu $T$ jest niezmienną własnością fizyczną danego izotopu.

Co więcej, rozpad pojedynczego jądra ma charakter **czysto losowy (statystyczny)**. Jądro nie „starzeje się”: jeśli dany atom jodu-131 przetrwał już $8$ dni (jeden czas połowicznego rozpadu), to prawdopodobieństwo, że rozpadnie się w ciągu kolejnych $8$ dni, nadal wynosi dokładnie $50\%$. Dopiero dla ogromnej liczby jąder przypadkowe wahania uśredniają się i powstaje gładka, przewidywalna krzywa wykładnicza. Przekonaj się o tym bezpośrednio w poniższej symulacji – porównaj próbkę $16$ jąder i $400$ jąder!

```scene
experiment: 'Powtórz doświadczenie dla większej próbki. Porównaj odsetek pozostałych jąder i wielkość jego wahań po jednym okresie.'
model: fizyka/polowiczny-rozpad
title: Rozpad próbki jodu-131
caption: 'Każda kropka to jedno jądro: jasne – jeszcze się nie rozpadło, przygaszone – już się rozpadło. Wykres pokazuje, ile jąder zostało. Przerywana krzywa to przewidywanie dla bardzo wielu jąder.'
height: 470
markers: false
params: { izotop: jod-131, liczba: 400, proba: 1 }
controls:
  - id: liczba
    label: Liczba jąder
    type: choice
    value: 400
    options:
      - { value: 16, label: "16" }
      - { value: 100, label: "100" }
      - { value: 400, label: "400" }
  - id: izotop
    label: Izotop
    type: choice
    value: jod-131
    options:
      - { value: jod-131, label: jod-131 }
      - { value: radon-222, label: radon-222 }
      - { value: wegiel-14, label: węgiel-14 }
      - { value: uran-238, label: uran-238 }
steps:
  - title: 400 jąder jodu-131
    text: 'Na początku żadne jądro się nie rozpadło. Kliknij „start”: czas popłynie, a kropki zaczną gasnąć w przypadkowej kolejności.'
    focus: jadra
    state: { izotop: jod-131, liczba: 400, proba: 1, czas: 0 }
  - title: Po 8 dniach
    text: 'Minęło 8 dni. Zostało 198 jąder – prawie dokładnie połowa. Ten czas to **czas połowicznego rozpadu** jodu-131.'
    focus: licznik
    state: { izotop: jod-131, liczba: 400, proba: 1, czas: 1 }
  - title: Po 16 dniach
    text: 'Po kolejnych 8 dniach zostało 99 jąder. Rozpadła się połowa z tych, które zostały – zostaje ćwierć początkowej liczby, a nie zero.'
    focus: polowa
    state: { izotop: jod-131, liczba: 400, proba: 1, czas: 2 }
  - title: Po 24 dniach
    text: 'Po trzech czasach połowicznego rozpadu zostało 47 jąder – około jednej ósmej. Punkty układają się wzdłuż krzywej, która w każdym kolejnym odcinku 8 dni spada o połowę.'
    focus: krzywa
    state: { izotop: jod-131, liczba: 400, proba: 1, czas: 3 }
  - title: Tylko 16 jąder
    text: 'Bierzemy próbkę 16 jąder. Po 8 dniach zostało ich 11, a nie 8. Przy małej liczbie jąder przypadek ma duże znaczenie. Czas połowicznego rozpadu dobrze opisuje dopiero zachowanie bardzo wielu jąder – a w każdej próbce, którą da się zważyć, są ich miliardy miliardów.'
    focus: licznik
    state: { izotop: jod-131, liczba: 16, proba: 1, czas: 1 }
  - title: Inny izotop, ta sama krzywa
    text: 'Węgiel-14 ma czas połowicznego rozpadu $5730$ lat. Kliknij „start”. Krzywa ma ten sam kształt – zmienia się tylko podziałka osi czasu.'
    focus: zegar
    state: { izotop: wegiel-14, liczba: 400, proba: 1, czas: 0 }
  - title: Twoja kolej
    text: 'Wybierz izotop i liczbę jąder. Klikaj „+1 T½” i sprawdzaj, ile jąder zostaje po każdym kroku. Losuj nowe próbki i porównuj wyniki dla 16 i dla 400 jąder.'
    state: { izotop: radon-222, liczba: 400, proba: 1, czas: 0 }
parts:
  - id: jadra
    name: Jądra nierozpadnięte
    text: 'Jądra izotopu promieniotwórczego, które jeszcze się nie rozpadły. Każde może rozpaść się w dowolnej chwili.'
  - id: rozpadniete
    name: Jądra po rozpadzie
    text: 'Produkty rozpadu – jądra innego pierwiastka. Dla jodu-131 to ksenon-131.'
  - id: wykres
    name: Wykres N(t)
    text: 'Liczba nierozpadniętych jąder w zależności od czasu. Schodek to jeden rozpad.'
  - id: krzywa
    name: Krzywa rozpadu
    text: 'Przewidywanie dla bardzo wielu jąder: w każdym czasie połowicznego rozpadu liczba jąder maleje o połowę.'
  - id: polowa
    name: Połowa, ćwierć, ósma
    text: 'Poziomy $\frac{1}{2}$, $\frac{1}{4}$ i $\frac{1}{8}$ początkowej liczby jąder po jednym, dwóch i trzech czasach połowicznego rozpadu.'
  - id: licznik
    name: Licznik
    text: 'Ile jąder zostało w symulacji i ile przewiduje krzywa.'
  - id: zegar
    name: Zegar
    text: 'Czas od początku obserwacji – w dniach albo latach (zależnie od izotopu) i w czasach połowicznego rozpadu.'
```

**Sprawdź na modelu.** Po dwóch okresach połowicznego rozpadu porównaj liczbę pozostałych jąder z jedną czwartą liczby początkowej. Sprawdź, jak na względne odchylenie wpływa rozmiar próbki.

Ponieważ w każdym kolejnym przedziale czasu równym $T$ liczba nierozpadniętych jąder mnoży się przez czynnik $\frac{1}{2}$, a w przedziale czasu $t$ mieści się dokładnie $\frac{t}{T}$ takich okresów (również gdy iloraz $\frac{t}{T}$ nie jest liczbą całkowitą!), otrzymujemy ogólne **prawo rozpadu promieniotwórczego**.

```callout
kind: definicja
title: Prawo rozpadu promieniotwórczego dla liczby jąder, masy i aktywności
text: |
  Jeżeli w chwili początkowej $t = 0$ próbka zawiera $N_0$ jąder promieniotwórczych o czasie połowicznego rozpadu $T$, to po dowolnym czasie $t \ge 0$ liczba **nierozpadniętych** jąder tego izotopu wynosi:

  $$
  N(t) = N_0 \left(\frac{1}{2}\right)^{t/T}
  $$

  Ponieważ masa izotopu jest wprost proporcjonalna do liczby jego jąder ($m \propto N$), a **aktywność próbki** $A$ (liczba rozpadów zachodzących w ciągu jednej sekundy, wyrażana w **bekerelach**: $1\ \text{Bq} = 1\ \text{s}^{-1}$) jest także proporcjonalna do liczby pozostałych jąder, identyczną zależność spełniają masa oraz aktywność:

  $$
  m(t) = m_0 \left(\frac{1}{2}\right)^{t/T}, \qquad A(t) = A_0 \left(\frac{1}{2}\right)^{t/T}
  $$

  **Uwaga na częste pytanie w zadaniach:** liczba jąder, które **uległy rozpadowi** w czasie $t$, to różnica:

  $$
  \Delta N(t) = N_0 - N(t) = N_0 \left[1 - \left(\frac{1}{2}\right)^{t/T}\right]
  $$
```

```recap
title: Potęgi o wykładnikach ułamkowych i funkcja wykładnicza w prawie rozpadu
prompt: 'Na poziomie rozszerzonym czas t często nie jest całkowitą wielokrotnością okresu T. Rozwiń karty, aby odświeżyć obliczanie potęg o wykładniku ułamkowym oraz własności malejącej krzywej wykładniczej.'
tabs:
  - label: Potęgi o wykładnikach ułamkowych
    text: 'Dla dowolnej liczby dodatniej $a$ i liczb całkowitych $p, q$ ($q > 0$) zachodzi $a^{p/q} = \sqrt[q]{a^p}$. W szczególności $\left(\frac{1}{2}\right)^{1/2} = \frac{1}{\sqrt{2}} \approx 0{,}707$, a $\left(\frac{1}{2}\right)^{3/2} = \left(\frac{1}{2}\right)^1 \cdot \left(\frac{1}{2}\right)^{1/2} = \frac{1}{2\sqrt{2}} = \frac{\sqrt{2}}{4} \approx 0{,}354$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: Otwórz lekcję o potęgach o wykładnikach ułamkowych
  - label: Dlaczego krzywa rozpadu nie opada liniowo?
    text: 'W funkcji wykładniczej $f(x) = \left(\frac{1}{2}\right)^x$ wartość w połowie przedziału czasowego jest średnią geometryczną (a nie arytmetyczną!) wartości na końcach przedziału: między $40\ \text{mg}$ a $20\ \text{mg}$ leży $\sqrt{40 \cdot 20} \approx 28{,}3\ \text{mg}$, a nie $30\ \text{mg}$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/funkcja-wykladnicza
    linkLabel: Otwórz lekcję o funkcji wykładniczej
```

## Datowanie radiowęglowe ¹⁴C – jak działa zegar archeologii?

W górnych warstwach atmosfery neutrony z promieniowania kosmicznego nieustannie zderzają się z jądrami azotu-14, tworząc promieniotwórczy izotop węgla ${}^{14}_{\ 6}\text{C}$ (poznaliśmy tę reakcję w poprzedniej lekcji!). Węgiel-14 łączy się z tlenem w dwutlenek węgla $\text{CO}_2$, trafia w procesie fotosyntezy do roślin, a stamtąd do wszystkich zwierząt i ludzi. Dopóki organizm żyje, wymienia węgiel z otoczeniem, więc stosunek liczby atomów ${}^{14}\text{C}$ do stabilnego ${}^{12}\text{C}$ w jego tkankach pozostaje taki sam jak w atmosferze (około $1 : 10^{12}$).

W chwili śmierci organizmu wymiana węgla ustaje. Stabilny ${}^{12}\text{C}$ pozostaje niezmieniony, natomiast promieniotwórczy ${}^{14}\text{C}$ ulega rozpadowi $\beta^-$ (${}^{14}_{\ 6}\text{C} \to {}^{14}_{\ 7}\text{N} + {}^0_{-1}\text{e} + \bar{\nu}_e$) z czasem połowicznego rozpadu $T \approx 5730\ \text{lat}$. Mierząc stosunek $\frac{N(t)}{N_0}$ zawartości ${}^{14}\text{C}$ w próbce do zawartości w żywych organizmach, wyznaczamy czas $t$, jaki upłynął od śmierci organizmu.

```callout
kind: wskazowka
title: Dwa graniczne ograniczenia metody radiowęglowej ¹⁴C
text: |
  1. **Wyłącznie materia organiczna:** metoda działa dla drewna, węgla drzewnego, kości, tkanin z lnu czy pergaminu, czyli materiałów zawierających węgiel pobrany niegdyś z atmosfery. **Nie da się** datować metodą ${}^{14}\text{C}$ skał wulkanicznych, brązowych mieczy ani kamiennych narzędzi (nie zawierają węgla pochodzącego z obiegu biologicznego).
  2. **Zasięg do ok. $50\,000$ lat:** po $9\text{–}10$ czasach połowicznego rozpadu (czyli po ok. $50\,000\text{–}57\,000$ latach) pozostaje już mniej niż $\left(\frac{1}{2}\right)^{10} = \frac{1}{1024} < 0{,}1\%$ pierwotnej ilości ${}^{14}\text{C}$. Sygnał staje się tak słaby, że tonie w naturalnym promieniowaniu tła. Do datowania skał i skamieniałości sprzed milionów czy miliardów lat (np. kości dinozaurów) stosuje się inne izotopy o znacznie dłuższych czasach $T$, jak potas-40 ($1{,}25\ \text{mld lat}$) czy uran-238 ($4{,}47\ \text{mld lat}$).
```

## Wpływ promieniowania na organizmy żywe, ochrona i zastosowania

Promieniowanie $\alpha$, $\beta$ i $\gamma$ to **promieniowanie jonizujące**: pojedynczy foton $\gamma$ lub cząstka $\alpha$/$\beta$ niesie energię rzędu megaelektronowoltów, czyli setki tysięcy razy większą od energii wiązań chemicznych w komórkach. Przelatując przez tkanki, wybija elektrony z cząsteczek wody (tworząc reaktywne wolne rodniki) oraz bezpośrednio uszkadza nici DNA. Małe uszkodzenia komórki zazwyczaj naprawiają samodzielnie, ale duże dawki prowadzą do choroby popromiennej, mutacji lub rozwoju nowotworów.

Aby mierzyć skutki biologiczne promieniowania, fizyka i medycyna używają dwóch odrębnych wielkości:
- **Dawka pochłonięta $D = \frac{E}{m}$** – energia promieniowania pochłonięta przez jednostkę masy tkanki; jednostką jest **grej** ($1\ \text{Gy} = 1\ \text{J/kg}$).
- **Dawka równoważna $H = w_R \cdot D$** – uwzględnia, że ta sama energia $1\ \text{J/kg}$ przekazana przez ciężkie, gęsto jonizujące cząstki $\alpha$ niszczy DNA aż $20$ razy dotkliwiej ($w_R = 20$) niż przez promieniowanie $\beta$ czy $\gamma$ ($w_R = 1$); po dodatkowym uwzględnieniu wrażliwości poszczególnych narządów otrzymujemy **dawkę skuteczną**. Jednostką obu tych wielkości jest **siwert** ($1\ \text{Sv} = 1\ \text{J/kg}$). Statystyczna osoba w Polsce otrzymuje z naturalnego tła (radon, promieniowanie kosmiczne, gleba, potas-40 w pożywieniu) ok. $2{,}5\ \text{mSv}$ rocznie.

**Złota triada ochrony radiologicznej** sprowadza się do trzech prostych zasad:
1. **Czas** – jak najkrótszy czas przebywania w pobliżu źródła promieniowania.
2. **Odległość** – jak największa odległość od źródła (dla źródła punktowego natężenie spada jak $\frac{1}{r^2}$!).
3. **Osłona** – dobrana do rodzaju promieniowania (papier/rękawice dla $\alpha$, tworzywo/aluminium dla $\beta$, gruby ołów lub beton dla $\gamma$) oraz bezwzględne unikanie wdychania lub połknięcia źródeł $\alpha$ (wewnątrz organizmu nie chroni przed nimi naskórek!).

Dzięki precyzyjnej kontroli źródeł promieniotwórczość ratuje zdrowie i usprawnia przemysł:
- **Medycyna:** **radioterapia** (celowane niszczenie guzów nowotworowych wiązką $\gamma$, np. z kobaltu-60 lub akceleratorów), **diagnostyka izotopowa** (scyntygrafia z użyciem technetu-99m, badanie tarczycy jodem-131 oraz pozytonowa tomografia emisyjna **PET** z użyciem fluoru-18 emitującego pozytony $\beta^+$), **sterylizacja** radiacyjna jednorazowych strzykawek i opatrunków (bez wysokiej temperatury).
- **Technika i przemysł:** **defektoskopia** (prześwietlanie spawów rurociągów i kadłubów samolotów promieniami $\gamma$ w celu wykrycia mikropęknięć), **bezdotykowy pomiar grubości** folii i blach na taśmie produkcyjnej (im grubsza blacha, tym słabszy sygnał $\beta$ w detektorze po drugiej stronie) oraz **jonizacyjne czujniki dymu** (źródło $\alpha$ z ameryku-241 jonizuje powietrze w komorze; cząstki dymu przerywają słaby prąd jonowy i uruchamiają alarm).

## Przykłady rozwiązane krok po kroku

### Przykład 1: Szereg rozpadów promieniotwórczych uranu-238

Jądro uranu ${}^{238}_{\ 92}\text{U}$ nie zamienia się w stabilny ołów ${}^{206}_{\ 82}\text{Pb}$ w jednym kroku, lecz przechodzi przez cały łańcuch kilkunastu kolejnych rozpadów $\alpha$ i $\beta^-$. Choć nie znamy po drodze kolejności wszystkich ogniw, zasady zachowania $A$ i $Z$ pozwalają wyznaczyć dokładną liczbę przemian każdego rodzaju!

```derivation
title: 'Przykład 1: Ile rozpadów α i β⁻ prowadzi od uranu-238 do ołowiu-206?'
intro: 'Jądro izotopu uranu ${}^{238}_{\ 92}\text{U}$ w wyniku szeregu kolejnych rozpadów $\alpha$ oraz $\beta^-$ przekształca się w stabilne jądro ołowiu ${}^{206}_{\ 82}\text{Pb}$. Wyznacz liczbę rozpadów $\alpha$ ($k$) oraz liczbę rozpadów $\beta^-$ ($m$) zachodzących w tym szeregu.'
task: '{}^{238}_{\ 92}\text{U} \to {}^{206}_{\ 82}\text{Pb} + k\,{}^4_2\text{He} + m\,{}^0_{-1}\text{e} + m\,\bar{\nu}_e \implies k,\; m =\;?'
idea: 'Rozpad $\beta^-$ w ogóle nie zmienia liczby masowej $A$ (elektron i antyneutrino mają $A = 0$), dlatego liczbę rozpadów $\alpha$ ($k$) wyznaczamy natychmiast wyłącznie z bilansu górnych indeksów! Dopiero znając $k$, wstawiamy je do bilansu dolnych indeksów ($Z$) i obliczamy liczbę rozpadów $\beta^-$ ($m$).'
steps:
  - label: 'Bilans liczby masowej A (górne indeksy)'
    eq: '238 = 206 + 4k + 0 \cdot m'
    op: 'Odejmujemy $206$ od obu stron równania'
    why: 'Każda cząstka $\alpha$ unosi $4$ nukleony, a elektron i antyneutrino mają liczbę nukleonów równą $0$, więc tylko $k$ wpływa na zmianę $A$.'
  - eq: '4k = 32'
    op: 'Dzielimy obie strony przez $4$, wyznaczając liczbę rozpadów $\alpha$'
    why: 'Otrzymujemy dokładną liczbę całkowitą $k = 8$.'
  - eq: 'k = 8'
    op: 'Zapisujemy teraz bilans ładunku elektrycznego $Z$ (dolne indeksy)'
    why: 'Każdy rozpad $\alpha$ zabiera ładunek $+2$, a każdy elektron $\beta^-$ ma ładunek $-1$ (antyneutrino ma ładunek $0$).'
  - eq: '92 = 82 + 2k + (-1)\cdot m'
    op: 'Podstawiamy wyznaczoną wcześniej wartość $k = 8$'
    why: 'Zamieniamy równanie z dwiema niewiadomymi w proste równanie liniowe z jedną niewiadomą $m$.'
  - eq: '92 = 82 + 2 \cdot 8 - m'
    op: 'Obliczamy sumę $82 + 16 = 98$ i przenosimy $m$ na lewą stronę, a $92$ na prawą'
    why: 'Izolujemy szukaną liczbę rozpadów $\beta^-$.'
  - eq: 'm = 98 - 92'
    op: 'Wykonujemy odejmowanie ($m = 6$), sprawdzamy oba bilanse i zapisujemy pełną odpowiedź końcową'
    why: 'Sprawdzenie: $A$: $206 + 8 \cdot 4 = 238$; $Z$: $82 + 8 \cdot 2 - 6 \cdot 1 = 82 + 16 - 6 = 92$. Oba bilanse zgadzają się idealnie.'
final: 'k = 8\text{ (rozpadów }\alpha\text{)}, \quad m = 6\text{ (rozpadów }\beta^-\text{)}'
result: 'Aby dotrzeć od ${}^{238}_{\ 92}\text{U}$ do stabilnego ${}^{206}_{\ 82}\text{Pb}$, jądro musi przejść dokładnie $8$ rozpadów $\alpha$ oraz $6$ rozpadów $\beta^-$ (kolejność niektórych pośrednich kroków może się rozgałęziać, ale łączne liczby $8$ i $6$ są zawsze identyczne!).'
```

### Przykład 2: Prawo rozpadu dla całkowitego i ułamkowego czasu

W medycynie nuklearnej jod-131 (o czasie połowicznego rozpadu $T = 8{,}0\ \text{dni}$) wykorzystuje się w leczeniu chorób tarczycy. Obliczmy, jaka masa tego izotopu pozostanie w próbce po $24$ dniach oraz po $12$ dniach (czyli po $1{,}5$ czasu połowicznego rozpadu!).

```derivation
title: 'Przykład 2: Masa próbki jodu-131 po 24 dniach oraz po 12 dniach'
intro: 'Próbka zawiera początkowo $m_0 = 80\ \text{mg}$ promieniotwórczego jodu-131 o czasie połowicznego rozpadu $T = 8{,}0\ \text{dni}$. Oblicz masę nierozpadniętego jodu-131 po upływie: a) $t_1 = 24\ \text{dni}$, b) $t_2 = 12\ \text{dni}$.'
parts:
  - label: 'a) Czas t₁ = 24 dni (całkowita wielokrotność T)'
    task: '\begin{gathered}m_0 = 80\ \text{mg},\; T = 8{,}0\ \text{dni}, \\ t_1 = 24\ \text{dni} \implies m(t_1) =\;?\end{gathered}'
    idea: 'Obliczamy liczbę czasów połowicznego rozpadu $n_1 = \frac{t_1}{T}$ i podstawiamy do prawa rozpadu $m(t) = m_0 \left(\frac{1}{2}\right)^{t/T}$.'
    steps:
      - label: 'Prawo rozpadu dla masy próbki'
        eq: 'm(t_1) = m_0 \left(\frac{1}{2}\right)^{t_1 / T}'
        op: 'Podstawiamy $m_0 = 80\ \text{mg}$, $t_1 = 24\ \text{dni}$ i $T = 8{,}0\ \text{dni}$'
        why: 'Jednostki czasu (dni) w wykładniku skracają się, więc wykładnik jest bezwymiarowy, a wynik otrzymujemy w miligramach.'
      - eq: 'm(24\ \text{dni}) = 80\ \text{mg} \cdot \left(\frac{1}{2}\right)^{24 / 8{,}0}'
        op: 'Obliczamy wykładnik $\frac{24}{8{,}0} = 3$ oraz potęgę $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$'
        why: 'W ciągu $24$ dni upływają dokładnie trzy pełne okresy połowicznego rozpadu, więc masa maleje $2^3 = 8$ razy.'
      - eq: 'm(24\ \text{dni}) = 80\ \text{mg} \cdot \frac{1}{8}'
        op: 'Wykonujemy dzielenie $80 : 8 = 10$'
        why: 'Sprawdzenie krok po kroku: $80\ \text{mg} \xrightarrow{8\ \text{dni}} 40\ \text{mg} \xrightarrow{16\ \text{dni}} 20\ \text{mg} \xrightarrow{24\ \text{dni}} 10\ \text{mg}$.'
    final: 'm(24\ \text{dni}) = 10\ \text{mg}'
  - label: 'b) Czas t₂ = 12 dni (wykładnik ułamkowy!)'
    task: '\begin{gathered}m_0 = 80\ \text{mg},\; T = 8{,}0\ \text{dni}, \\ t_2 = 12\ \text{dni} \implies m(t_2) =\;?\end{gathered}'
    idea: 'Stosujemy dokładnie ten sam wzór, ale teraz $\frac{t_2}{T} = \frac{12}{8{,}0} = \frac{3}{2} = 1{,}5$. Rozbijamy potęgę ułamkową $\left(\frac{1}{2}\right)^{3/2} = \frac{1}{2} \cdot \frac{1}{\sqrt{2}}$ – bez pułapki brania zwykłej średniej arytmetycznej!'
    steps:
      - label: 'Podstawienie danych do prawa rozpadu'
        eq: 'm(12\ \text{dni}) = 80\ \text{mg} \cdot \left(\frac{1}{2}\right)^{12 / 8{,}0}'
        op: 'Skracamy ułamek w wykładniku: $\frac{12}{8{,}0} = \frac{3}{2} = 1 + \frac{1}{2}$'
        why: 'Zapisanie wykładnika jako sumy $1 + \frac{1}{2}$ pozwala użyć prawa działań na potęgach $a^{1 + 1/2} = a^1 \cdot a^{1/2}$.'
      - eq: 'm(12\ \text{dni}) = 80\ \text{mg} \cdot \left(\frac{1}{2}\right)^1 \cdot \left(\frac{1}{2}\right)^{1/2}'
        op: 'Mnożymy $80 \cdot \frac{1}{2} = 40$ i zapisujemy $\left(\frac{1}{2}\right)^{1/2} = \frac{1}{\sqrt{2}}$'
        why: 'Potęga o wykładniku $\frac{1}{2}$ oznacza pierwiastek kwadratowy.'
      - eq: 'm(12\ \text{dni}) = \frac{40}{\sqrt{2}}\ \text{mg}'
        op: 'Usuwamy niewymierność z mianownika: mnożymy licznik i mianownik przez $\sqrt{2}$'
        why: 'Ponieważ $\frac{40\sqrt{2}}{2} = 20\sqrt{2}$, dostajemy prostą postać dokładną przed przybliżeniem dziesiętnym.'
      - eq: '\begin{gathered}m(12\ \text{dni}) = 20\sqrt{2}\ \text{mg} \\ \approx 20 \cdot 1{,}414\ \text{mg}\end{gathered}'
        op: 'Wykonujemy mnożenie $20 \cdot 1{,}414 = 28{,}28$ i zaokrąglamy do $3$ cyfr znaczących'
        why: 'Wynik $28{,}3\ \text{mg}$ leży między $40\ \text{mg}$ (po $8$ dniach) a $20\ \text{mg}$ (po $16$ dniach), ale jest mniejszy niż ich średnia arytmetyczna $30\ \text{mg}$, bo krzywa rozpadu jest wygięta w dół (wypukła)!'
    final: 'm(12\ \text{dni}) = 20\sqrt{2}\ \text{mg} \approx 28{,}3\ \text{mg}'
result: 'Po $24$ dniach zostaje $10\ \text{mg}$ jodu-131 (a $70\ \text{mg}$ przekształciło się już w ksenon-131), natomiast po $12$ dniach zostaje ok. $28{,}3\ \text{mg}$. Zwróć uwagę na ważną lekcję: w połowie przedziału czasowego między $8$ a $16$ dniem masa nie jest średnią arytmetyczną ($\frac{40 + 20}{2} = 30\ \text{mg}$), lecz średnią geometryczną ($\sqrt{40 \cdot 20} \approx 28{,}3\ \text{mg}$)!'
```

### Przykład 3: Datowanie radiowęglowe znaleziska z użyciem logarytmu

Wróćmy do pytania ze wstępu lekcji! W kawałku drewna z prehistorycznego ogniska zawartość promieniotwórczego węgla ${}^{14}\text{C}$ wynosi $18\%$ zawartości charakterystycznej dla żywego drzewa. Aby wyznaczyć niewiadomy czas $t$ ukryty w wykładniku potęgi $\left(\frac{1}{2}\right)^{t/T}$, sięgamy po logarytmy.

```recap
title: Jak wyciągnąć czas t z wykładnika za pomocą logarytmu?
prompt: 'Jeśli w prawie rozpadu znasz ułamek N(t)/N₀, a szukasz czasu t albo okresu T, potrzebujesz definicji logarytmu i wzoru na zamianę podstawy. Odśwież te narzędzia przed Przykładem 3.'
tabs:
  - label: Definicja logarytmu i logarytm potęgi
    text: 'Jeśli $a^x = b$ (gdzie $a > 0, a \neq 1, b > 0$), to $x = \log_a b$. Równoważnie można obustronnie zlogarytmować równanie i użyć prawa $\log_{10}(a^x) = x \cdot \log_{10} a$, które sprowadza wykładnik $x = \frac{t}{T}$ na poziom zwykłego mnożenia.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/logarytm
    linkLabel: Otwórz lekcję o definicji logarytmu
  - label: Prawa działań na logarytmach
    text: 'Najważniejsza własność w zadaniach z fizyki jądrowej to logarytm potęgi: $\log_c(a^r) = r\log_c a$. Działa ona dla dowolnego wykładnika rzeczywistego $r$, w tym ułamkowego i niewymiernego.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/prawa-dzialan-na-logarytmach
    linkLabel: Otwórz lekcję o prawach działań na logarytmach
  - label: Zamiana podstawy logarytmu na kalkulatorze
    text: 'Ponieważ kalkulator naukowy ma przyciski $\log_{10}$ (oznaczany $\log$) oraz $\ln$, korzystamy ze wzoru $\log_{1/2}\!\left(\frac{N}{N_0}\right) = \frac{\log_{10}(N/N_0)}{\log_{10}(0{,}5)} = \frac{\ln(N/N_0)}{\ln(0{,}5)}$. Oba logarytmy liczb z przedziału $(0, 1)$ są ujemne, więc ich iloraz jest dodatni!'
    link: /lekcja/pp2026-lo-1-matematyka-rozszerzony/zamiana-podstawy-logarytmu
    linkLabel: Otwórz lekcję o zamianie podstawy logarytmu
```

```derivation
prediction:
  question: 'Pozostało 18% początkowej liczby jąder. W jakim przedziale powinien znaleźć się wynik jeszcze przed logarytmowaniem?'
  choices:
    - label: 'Między 2 a 3 okresami'
      correct: true
      feedback: 'Po dwóch okresach zostaje 25%, po trzech 12,5%. Logarytm doprecyzuje liczbę połowień $n=\ln(0{,}18)/\ln(1/2)$. Potem pomnóż ją przez okres połowicznego rozpadu.'
    - label: 'Między 3 a 4 okresami'
      correct: false
      feedback: 'Po trzech okresach zostałoby już tylko 12,5%. Każde kolejne połowienie dotyczy tego, co jeszcze zostało.'
  figure:
    model: fizyka/polowienia-probki
    alt: 'Porównanie pozostałego odsetka jąder z pomiarem 18 procent.'
title: 'Przykład 3: Wyznaczanie wieku drewna metodą ¹⁴C za pomocą logarytmu'
intro: 'W zwęglonej próbce drewna zmierzono, że zawartość izotopu ${}^{14}_{\ 6}\text{C}$ stanowi $18\%$ zawartości początkowej w żywym organizmie ($\frac{N(t)}{N_0} = 0{,}18$). Przyjmując czas połowicznego rozpadu węgla-14 równy $T = 5730\ \text{lat}$, oblicz wiek próbki $t$.'
task: '\begin{gathered}\frac{N(t)}{N_0} = 0{,}18,\; T = 5730\ \text{lat} \\ \implies t =\;?\end{gathered}'
idea: 'Ponieważ $0{,}18$ nie jest całkowitą potęgą liczby $\frac{1}{2}$ (leży między $0{,}25 = (\frac{1}{2})^2$ a $0{,}125 = (\frac{1}{2})^3$, więc od razu szacujemy wynik między $2T = 11\,460\ \text{lat}$ a $3T = 17\,190\ \text{lat}$!), przekształcamy prawo rozpadu na literach i wyznaczamy wykładnik $\frac{t}{T}$ za pomocą logarytmu dziesiętnego (lub naturalnego).'
steps:
  - label: 'Prawo rozpadu w postaci ilorazu N(t)/N₀'
    eq: '\frac{N(t)}{N_0} = \left(\frac{1}{2}\right)^{t/T}'
    op: 'Logarytmujemy obie strony równania logarytmem dziesiętnym $\log_{10}$ (obie strony są dodatnie!)'
    why: 'Z prawa działań na logarytmach $\log_{10}(a^x) = x \cdot \log_{10} a$ – logarytm pozwala „ściągnąć” niewiadomą $t$ z wykładnika na poziom zwykłego mnożenia.'
  - eq: '\log_{10}\!\left(\frac{N(t)}{N_0}\right) = \frac{t}{T} \cdot \log_{10}\!\left(\frac{1}{2}\right)'
    op: 'Dzielimy obie strony przez $\log_{10}(0{,}5) \neq 0$ i mnożymy przez $T$, wyznaczając szukany czas $t$'
    why: 'Otrzymujemy uniwersalny wzór na czas rozpadu dla dowolnego stosunku $\frac{N(t)}{N_0}$ – działa identycznie z $\ln$ zamiast $\log_{10}$!'
  - eq: 't = T \cdot \frac{\log_{10}\!\left(\frac{N(t)}{N_0}\right)}{\log_{10}(0{,}5)}'
    op: 'Sprawdzamy jednostki i podstawiamy $T = 5730\ \text{lat}$ oraz $\frac{N(t)}{N_0} = 0{,}18$'
    why: 'Iloraz dwóch logarytmów jest liczbą bezwymiarową, więc czas $t$ wychodzi w dokładnie tej samej jednostce co $T$ (w latach).'
  - eq: 't = 5730\ \text{lat} \cdot \frac{\log_{10}(0{,}18)}{\log_{10}(0{,}5)}'
    op: 'Odczytujemy z kalkulatora $\log_{10}(0{,}18) \approx -0{,}7447$ oraz $\log_{10}(0{,}5) \approx -0{,}3010$'
    why: 'Logarytm dziesiętny każdej liczby mniejszej od $1$ jest ujemny – oba minusy w liczniku i mianowniku skrócą się przy dzieleniu!'
  - eq: 't \approx 5730\ \text{lat} \cdot \frac{-0{,}7447}{-0{,}3010}'
    op: 'Obliczamy iloraz $\frac{-0{,}7447}{-0{,}3010} \approx 2{,}474$ i mnożymy przez $5730\ \text{lat}$'
    why: 'Liczba $2{,}474$ oznacza, że upłynęły prawie dwa i pół okresu połowicznego rozpadu ($2{,}474 \cdot 5730 \approx 14\,176\ \text{lat}$).'
final: 't \approx 14\,200\ \text{lat}'
result: 'Wiek znaleziska wynosi około $14\,200$ lat – wynik idealnie mieści się w naszym wstępnym oszacowaniu między $2T$ ($11\,460$ lat) a $3T$ ($17\,190$ lat). Jeśli na kalkulatorze użyjesz logarytmu naturalnego $\ln$, dostaniesz dokładnie to samo: $\frac{\ln(0{,}18)}{\ln(0{,}5)} = \frac{-1{,}7148}{-0{,}6931} \approx 2{,}474$.'
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania samodzielnie, zanim odsłonisz rozwiązania. W zadaniu 2 uważaj na różnicę między pytaniem o to, ile jąder *zostało*, a pytaniem o to, ile się *rozpadło*!

```reveal
title: 'Zadanie 1: Równania rozpadów β⁺ i α oraz odchylenie w polu magnetycznym'
prompt: 'a) Zapisz pełne równanie rozpadu $\beta^+$ izotopu fluoru ${}^{18}_{\ 9}\text{F}$ (stosowanego w skanerach PET). b) Zapisz równanie rozpadu $\alpha$ jądra radu ${}^{226}_{\ 88}\text{Ra}$ (odkrytego przez Marię Skłodowską-Curie i Piotra Curie). c) Wyobraź sobie, że cząstki naładowane $\alpha$, $\beta^-$ i $\beta^+$ (poruszające się z tą samą nierelatywistyczną prędkością początkową $v \ll c$) oraz foton $\gamma$ wpadają prostopadle do linii jednorodnego pola magnetycznego $\vec{B}$ skierowanego za płaszczyznę kartki. Które tory wygną się w tę samą stronę, który tor będzie miał najmniejszy promień krzywizny, a który pozostanie linią prostą?'
hint: 'W rozpadzie $\beta^+$ liczba $Z$ maleje o $1$ ($9 \to 8$, czyli tlen!), a oprócz pozytonu powstaje neutrino elektronowe $\nu_e$. Przy odchyleniu w polu magnetycznym kierunek siły Lorentza zależy od znaku ładunku, a promień okręgu $R = \frac{mv}{|q|B}$ od stosunku masy do ładunku.'
parts:
  - label: 'a) Rozpad β⁺ fluoru-18'
    task: '{}^{18}_{\ 9}\text{F} \to {}^A_Z\text{Y} + {}^0_{+1}\text{e} + \nu_e'
    idea: 'Bilansujemy liczbę masową $A$ ($18 = A + 0$) i ładunek $Z$ ($9 = Z + 1$).'
    steps:
      - eq: '\begin{gathered}18 = A + 0 \implies A = 18 \\ 9 = Z + 1 \implies Z = 8\end{gathered}'
        op: 'Odczytujemy pierwiastek o $Z = 8$ (tlen $\text{O}$) i zapisujemy równanie'
        why: 'W rozpadzie $\beta^+$ jeden proton zamienia się w neutron, więc jądro przesuwa się o jedno miejsce w lewo w układzie okresowym.'
    final: '{}^{18}_{\ 9}\text{F} \to {}^{18}_{\ 8}\text{O} + {}^0_{+1}\text{e} + \nu_e'
  - label: 'b) Rozpad α radu-226'
    task: '{}^{226}_{\ 88}\text{Ra} \to {}^A_Z\text{Y} + {}^4_2\text{He}'
    idea: 'Odejmujemy $4$ od liczby masowej i $2$ od liczby atomowej.'
    steps:
      - eq: '\begin{gathered}A = 226 - 4 = 222 \\ Z = 88 - 2 = 86\end{gathered}'
        op: 'Odczytujemy pierwiastek o $Z = 86$ (gaz szlachetny radon $\text{Rn}$) i zapisujemy równanie'
        why: 'Bilans sprawdza się od razu: $222 + 4 = 226$ oraz $86 + 2 = 88$.'
    final: '{}^{226}_{\ 88}\text{Ra} \to {}^{222}_{\ 86}\text{Rn} + {}^4_2\text{He}'
  - label: 'c) Analiza torów w jednorodnym polu magnetycznym'
    task: 'R = \frac{mv}{|q|B}'
    idea: 'Porównujemy znaki ładunków ($+2e, -e, +e, 0$) oraz stosunek masy do ładunku $\frac{m}{|q|}$ dla każdej z czterech cząstek.'
    steps:
      - eq: '\begin{gathered}q_\alpha = +2e > 0,\quad q_{\beta^+} = +e > 0, \\ q_{\beta^-} = -e < 0,\quad q_\gamma = 0\end{gathered}'
        op: 'Porównujemy stosunek $\frac{m}{|q|}$ dla cząstek dodatnich i ujemnych przy tej samej prędkości $v$'
        why: 'Cząstki o tym samym znaku ładunku ($\alpha$ i $\beta^+$) odchylają się w tę samą stronę, $\beta^-$ w stronę przeciwną, a obojętny foton $\gamma$ leci po linii prostej.'
      - eq: '\frac{m_{\beta^\pm}}{e} \ll \frac{m_\alpha}{2e} \approx 3650\,\frac{m_e}{e}'
        op: 'Wyciągamy wniosek o promieniach krzywizny torów'
        why: 'Ponieważ elektron i pozyton mają ok. $3650$ razy mniejszy stosunek $\frac{m}{|q|}$ niż cząstka $\alpha$, ich tory zakręcają o wiele ciaśniej.'
    final: '\begin{gathered}\alpha\text{ i }\beta^+\text{: ta sama strona; }\beta^-\text{: przeciwna;} \\ \gamma\text{: prosto; najmniejszy }R\text{: }\beta^-\text{ i }\beta^+\end{gathered}'
result: 'Cząstki $\alpha$ i pozyton $\beta^+$ wygną się w tę samą stronę (obie mają ładunek dodatni), ale tor pozytonu będzie miał tysiące razy mniejszy promień niż tor ciężkiej cząstki $\alpha$. Elektron $\beta^-$ wygnie się w stronę przeciwną z równie małym promieniem, a foton $\gamma$ nie dozna żadnego odchylenia.'
```

```reveal
title: 'Zadanie 2: Aktywność technetu-99m i ułamek rozpadniętych jąder'
prompt: 'Izotop technetu ${}^{99\text{m}}\text{Tc}$ (najczęściej stosowany radioizotop w diagnostyce obrazowej) ma czas połowicznego rozpadu $T = 6{,}0\ \text{h}$. W chwili podania pacjentowi aktywność preparatu wynosi $A_0 = 640\ \text{MBq}$. a) Oblicz aktywność preparatu po $t_1 = 18\ \text{h}$. b) Oblicz, jaki procent początkowej liczby jąder **uległ rozpadowi** w ciągu pierwszych $t_2 = 9{,}0\ \text{h}$.'
hint: 'W podpunkcie b) najpierw wyznacz ułamek jąder, które POZOSTAŁY: $\frac{N(t_2)}{N_0} = \left(\frac{1}{2}\right)^{9{,}0/6{,}0} = \left(\frac{1}{2}\right)^{3/2}$, a potem odejmij go od jedności ($100\%$)!'
parts:
  - label: 'a) Aktywność po 18 godzinach'
    task: '\begin{gathered}A_0 = 640\ \text{MBq},\; T = 6{,}0\ \text{h}, \\ t_1 = 18\ \text{h} \implies A(t_1) =\;?\end{gathered}'
    idea: 'Stosujemy prawo rozpadu dla aktywności $A(t) = A_0 \left(\frac{1}{2}\right)^{t/T}$.'
    steps:
      - eq: 'A(t_1) = A_0 \left(\frac{1}{2}\right)^{t_1/T}'
        op: 'Podstawiamy $A_0 = 640\ \text{MBq}$, $t_1 = 18\ \text{h}$ oraz $T = 6{,}0\ \text{h}$'
        why: 'Jednostki godzin w wykładniku skracają się: $\frac{18\ \text{h}}{6{,}0\ \text{h}} = 3$.'
      - eq: 'A(18\ \text{h}) = 640\ \text{MBq} \cdot \left(\frac{1}{2}\right)^3'
        op: 'Obliczamy $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$ i dzielimy $640$ przez $8$'
        why: 'Po trzech czasach połowicznego rozpadu aktywność spada ośmiokrotnie.'
    final: 'A(18\ \text{h}) = 80\ \text{MBq}'
  - label: 'b) Procent jąder rozpadniętych po 9,0 godzinach'
    task: '\begin{gathered}T = 6{,}0\ \text{h},\; t_2 = 9{,}0\ \text{h} \\ \implies \frac{\Delta N}{N_0} \cdot 100\% =\;?\end{gathered}'
    idea: 'Wyznaczamy ułamek pozostałych jąder $\frac{N}{N_0} = \left(\frac{1}{2}\right)^{t_2/T}$, a następnie szukany ułamek jąder rozpadniętych $\frac{\Delta N}{N_0} = 1 - \frac{N}{N_0}$.'
    steps:
      - eq: '\frac{N(t_2)}{N_0} = \left(\frac{1}{2}\right)^{9{,}0 / 6{,}0} = \left(\frac{1}{2}\right)^{3/2}'
        op: 'Rozpisujemy $\left(\frac{1}{2}\right)^{3/2} = \frac{1}{2\sqrt{2}} = \frac{\sqrt{2}}{4}$ i obliczamy wartość dziesiętną'
        why: 'Ponieważ $\sqrt{2} \approx 1{,}4142$, mamy $\frac{1{,}4142}{4} \approx 0{,}3536$ (czyli $35{,}4\%$ jąder pozostało nierozpadniętych).'
      - eq: '\frac{N(t_2)}{N_0} \approx 0{,}3536'
        op: 'Odejmujemy ułamek pozostałych jąder od $1$, aby wyznaczyć część jąder, które się rozpadły'
        why: 'Pytanie dotyczy jąder ROZPADNIĘTYCH ($\Delta N = N_0 - N$), nie pozostałych!'
      - eq: '\frac{\Delta N}{N_0} = 1 - 0{,}3536'
        op: 'Wykonujemy odejmowanie ($0{,}6464$), zamieniamy ułamek dziesiętny na procenty i zaokrąglamy do trzech cyfr znaczących'
        why: 'Mnożymy $0{,}6464$ przez $100\%$, otrzymując ok. $64{,}6\%$.'
    final: '\frac{\Delta N}{N_0} \approx 64{,}6\%'
result: 'Po $18\ \text{h}$ aktywność technetu spada do $80\ \text{MBq}$, a po pierwszych $9{,}0\ \text{h}$ rozpada się ok. $64{,}6\%$ początkowej liczby jąder (pozostaje $35{,}4\%$). Krótki czas połowicznego rozpadu $T = 6\ \text{h}$ sprawia, że technet-99m jest bezpieczny w diagnostyce – szybko znika z organizmu po badaniu!'
```

```reveal
title: 'Zadanie 3: Wyznaczanie nieznanego czasu połowicznego rozpadu z logarytmu'
prompt: 'W laboratorium zmierzono, że w ciągu $t = 10{,}0\ \text{dni}$ aktywność próbki pewnego izotopu promieniotwórczego spadła z $A_0 = 500\ \text{kBq}$ do $A(t) = 150\ \text{kBq}$. Wyznacz czas połowicznego rozpadu $T$ tego izotopu.'
hint: 'Zapisz $\frac{A(t)}{A_0} = \left(\frac{1}{2}\right)^{t/T}$, zlogarytmuj obie strony i wyznacz niewiadomą $T$ z mianownika wykładnika.'
idea: 'Stosunek aktywności wynosi $\frac{150}{500} = 0{,}30$ (leży między $0{,}50$ a $0{,}25$, więc w ciągu $10$ dni minęło od $1$ do $2$ okresów $T$, czyli $T$ musi leżeć między $5$ a $10$ dniami). Wyznaczamy $T$ dokładnie na literach z użyciem logarytmu.'
steps:
  - eq: '\frac{A(t)}{A_0} = \left(\frac{1}{2}\right)^{t/T}'
    op: 'Logarytmujemy obie strony logarytmem dziesiętnym $\log_{10}$'
    why: 'Z prawa $\log_{10}(a^x) = x\log_{10} a$ sprowadzamy równanie wykładnicze do równania algebraicznego względem $T$.'
  - eq: '\log_{10}\!\left(\frac{A(t)}{A_0}\right) = \frac{t}{T} \cdot \log_{10}(0{,}5)'
    op: 'Mnożymy obie strony przez $T$ i dzielimy przez $\log_{10}\!\left(\frac{A(t)}{A_0}\right) \neq 0$'
    why: 'Izolujemy szukany czas połowicznego rozpadu $T$ po lewej stronie wzoru.'
  - eq: 'T = t \cdot \frac{\log_{10}(0{,}5)}{\log_{10}\!\left(\frac{A(t)}{A_0}\right)}'
    op: 'Sprawdzamy jednostki i podstawiamy $t = 10{,}0\ \text{dni}$ oraz $\frac{A(t)}{A_0} = \frac{150\ \text{kBq}}{500\ \text{kBq}} = 0{,}30$'
    why: 'Kilobekerele w ułamku skracają się, iloraz logarytmów jest bezwymiarowy, a $T$ otrzymujemy w dniach.'
  - eq: 'T = 10{,}0\ \text{dni} \cdot \frac{\log_{10}(0{,}5)}{\log_{10}(0{,}30)}'
    op: 'Wstawiamy wartości z kalkulatora: $\log_{10}(0{,}5) \approx -0{,}3010$ oraz $\log_{10}(0{,}30) \approx -0{,}5229$'
    why: 'Znak minus w liczniku i mianowniku skraca się, dając dodatni czas $T$.'
  - eq: 'T \approx 10{,}0\ \text{dni} \cdot \frac{-0{,}3010}{-0{,}5229}'
    op: 'Obliczamy iloraz ($\approx 0{,}5756$), mnożymy przez $10{,}0\ \text{dni}$ i zaokrąglamy wynik do trzech cyfr znaczących'
    why: 'Sprawdzenie: $500 \cdot (0{,}5)^{10{,}0 / 5{,}76} \approx 500 \cdot 0{,}300 = 150\ \text{kBq}$.'
final: 'T \approx 5{,}76\ \text{dni}'
result: 'Czas połowicznego rozpadu badanego izotopu wynosi około $5{,}76\ \text{dni}$ (w zaokrągleniu do dwóch cyfr $5{,}8\ \text{dni}$) – dokładnie wewnątrz przedziału od $5$ do $10$ dni, który przewidzieliśmy przed użyciem kalkulatora!'
```

## Sprawdź się

```quiz
title: Sprawdź, czy pewnie stosujesz rozpady i prawo rozpadu promieniotwórczego
questions:
  - question: 'Jak zmieniają się liczba masowa $A$ oraz liczba atomowa $Z$ jądra w wyniku pojedynczego rozpadu $\beta^-$?'
    options:
      - text: 'Liczba $A$ maleje o $4$, a liczba $Z$ maleje o $2$.'
        feedback: 'Taka zmiana ($A - 4$, $Z - 2$) zachodzi w rozpadzie $\alpha$, a nie w rozpadzie $\beta^-$.'
      - text: 'Liczba $A$ nie zmienia się, a liczba $Z$ rośnie o $1$.'
        correct: true
      - text: 'Liczba $A$ nie zmienia się, a liczba $Z$ maleje o $1$.'
        feedback: 'Zmniejszenie $Z$ o $1$ bez zmiany $A$ to rozpad $\beta^+$ (emisja pozytonu), nie $\beta^-$.'
      - text: 'Liczba $A$ rośnie o $1$, a liczba $Z$ nie zmienia się.'
        feedback: 'W rozpadzie $\beta^-$ łączna liczba nukleonów nie rośnie – jeden neutron przekształca się w proton.'
    explanation: 'W rozpadzie $\beta^-$ neutron zamienia się w proton z emisją elektronu i antyneutrina: ${}^A_Z\text{X} \to {}^A_{Z+1}\text{Y} + {}^0_{-1}\text{e} + \bar{\nu}_e$. Łączna liczba nukleonów $A$ się nie zmienia, a liczba protonów $Z$ rośnie o $1$.'
  - question: 'Które uszeregowanie prawidłowo porządkuje trzy rodzaje promieniowania od **największej przenikliwości** do **najmniejszej przenikliwości** w materii?'
    options:
      - text: '$\alpha > \beta^- > \gamma$'
        feedback: 'To kolejność dla zdolności jonizującej, a nie dla przenikliwości! Cząstki $\alpha$ bardzo szybko tracą energię i zatrzymuje je już kartka papieru.'
      - text: '$\beta^- > \gamma > \alpha$'
        feedback: 'Promieniowanie $\gamma$ (fotony bez ładunku i masy) jest znacznie bardziej przenikliwe niż naładowane elektrony $\beta^-$.'
      - text: '$\gamma > \alpha > \beta^-$'
        feedback: 'Cząstki $\alpha$ mają większą masę i dwukrotnie większy ładunek niż elektrony $\beta^-$, więc są znacznie mniej przenikliwe niż $\beta^-$.'
      - text: '$\gamma > \beta^- > \alpha$'
        correct: true
    explanation: 'Największą przenikliwość ma obojętne promieniowanie elektromagnetyczne $\gamma$ (wymaga grubego ołowiu lub betonu), mniejszą elektrony $\beta^-$ (zatrzymuje je kilka milimetrów aluminium), a najmniejszą ciężkie i silnie jonizujące cząstki $\alpha$ (zatrzymuje je kartka papieru).'
  - question: 'Pojedyncze jądro izotopu promieniotwórczego o czasie połowicznego rozpadu $T$ nie rozpadło się w ciągu pierwszych $2T$ od początku obserwacji. Ile wynosi prawdopodobieństwo, że to konkretne jądro rozpadnie się w ciągu kolejnego przedziału czasu równego $T$?'
    options:
      - text: '$50\%$, ponieważ rozpad promieniotwórczy ma charakter losowy i jądro nie „pamięta” swojej przeszłości.'
        correct: true
      - text: '$100\%$, ponieważ po czasie $2T$ „zapas czasu” tego jądra już się skończył.'
        feedback: 'Jądro atomowe nie starzeje się i nie ma wewnętrznego licznika czasu – nawet po $10T$ szansa jego rozpadu w kolejnym okresie $T$ nadal wynosi dokładnie $50\%$.'
      - text: '$25\%$, ponieważ po czasie $2T$ pozostała już tylko ćwierć jąder.'
        feedback: 'Ćwierć to ułamek jąder z całej próbki, które dotrwały do chwili $2T$, ale dla każdego ocalałego jądra szansa rozpadu w następnym okresie $T$ wynosi zawsze połowę.'
      - text: '$12{,}5\%$, bo w każdym kolejnym okresie $T$ prawdopodobieństwo maleje dwukrotnie.'
        feedback: 'Maleje liczba pozostałych jąder, a nie prawdopodobieństwo rozpadu pojedynczego jądra w jednostce czasu.'
    explanation: 'Rozpad pojedynczego jądra jest procesem kwantowym pozbawionym pamięci. Niezależnie od tego, jak długo jądro już istnieje, prawdopodobieństwo jego rozpadu w następnym przedziale czasu równym $T$ wynosi dokładnie $\frac{1}{2}$ ($50\%$).'
  - question: 'Próbka promieniotwórcza zawierała początkowo $N_0$ jąder o czasie połowicznego rozpadu $T$. Jaka część początkowej liczby jąder **uległa rozpadowi** po upływie czasu $t = 2T$?'
    options:
      - text: '$25\%$'
        feedback: 'Uwaga na treść pytania! Po czasie $2T$ POZOSTAŁO nierozpadniętych $\left(\frac{1}{2}\right)^2 = \frac{1}{4} = 25\%$ jąder – pytanie dotyczy jednak tych, które się ROZPADŁY!'
      - text: '$50\%$'
        feedback: '$50\%$ jąder rozpada się już po jednym czasie połowicznego rozpadu $T$; w drugim okresie $T$ rozpada się kolejna połowa pozostałych (czyli następne $25\%$).'
      - text: '$75\%$'
        correct: true
      - text: '$100\%$'
        feedback: 'Po pierwszym czasie $T$ rozpada się połowa z $N_0$, a po drugim czasie $T$ połowa z pozostałej połowy (nie druga połowa $N_0$!). Zostaje jeszcze $25\%$ jąder.'
    explanation: 'Po czasie $t = 2T$ pozostaje $N(2T) = N_0 \left(\frac{1}{2}\right)^2 = 0{,}25\,N_0$ nierozpadniętych jąder. Rozpadło się zatem $\Delta N = N_0 - 0{,}25\,N_0 = 0{,}75\,N_0$, czyli $75\%$ wyjściowej próbki.'
  - question: 'Dlaczego metodą radiowęglową ${}^{14}\text{C}$ ($T \approx 5730\ \text{lat}$) NIE można wyznaczyć wieku skamieniałych kości dinozaura sprzed około $70\ \text{mln lat}$?'
    options:
      - text: 'Ponieważ kości dinozaurów nie zawierały pierwotnie żadnego węgla pochodzącego z obiegu biologicznego.'
        feedback: 'Dinozaury były organizmami żywymi i pobierały węgiel (w tym ${}^{14}\text{C}$) z pożywienia, dokładnie tak jak współczesne zwierzęta.'
      - text: 'Ponieważ w ciągu $70\ \text{mln lat}$ upłynęło ponad $12\,000$ czasów połowicznego rozpadu ${}^{14}\text{C}$ i w próbce nie pozostał już praktycznie ani jeden pierwotny atom tego izotopu.'
        correct: true
      - text: 'Ponieważ wysoka temperatura pod ziemią zmieniła czas połowicznego rozpadu węgla-14.'
        feedback: 'Czas połowicznego rozpadu $T$ nie zależy od temperatury, ciśnienia ani reakcji chemicznych.'
      - text: 'Ponieważ węgiel-14 ulega rozpadowi $\alpha$, który nie dociera do detektorów.'
        feedback: 'Węgiel-14 ulega rozpadowi $\beta^-$ (a ponadto w nowoczesnych laboratoriach atomy ${}^{14}\text{C}$ zlicza się bezpośrednio w spektrometrach mas AMS).'
    explanation: 'Metoda ${}^{14}\text{C}$ działa wyłącznie do około $50\,000$ lat (ok. $9\text{–}10$ okresów $T$). Po $70$ milionach lat ułamek $\left(\frac{1}{2}\right)^{12\,200}$ jest praktycznie równy zeru – z dawnego węgla-14 nie zostało nic do zmierzenia.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie – rozpady promieniotwórcze, prawo rozpadu i datowanie ¹⁴C
text: |
  - **Stabilność jąder i przemiany jądrowe:** trwałość jądra zależy od stosunku $\frac{N}{Z}$. W rozpadzie $\alpha$ ubywa $4$ z $A$ i $2$ z $Z$; w rozpadzie $\beta^-$ liczba $A$ nie zmienia się, a $Z$ rośnie o $1$ (emisja $e^-$ i $\bar{\nu}_e$); w rozpadzie $\beta^+$ liczba $A$ nie zmienia się, a $Z$ maleje o $1$ (emisja $e^+$ i $\nu_e$); emisja $\gamma$ obniża wzbudzenie jądra bez zmiany $A$ i $Z$.
  - **Właściwości promieniowania:** przenikliwość rośnie w kolejności $\alpha < \beta < \gamma$, a zdolność jonizująca maleje w kolejności $\alpha > \beta > \gamma$. W polach $\vec{E}$ i $\vec{B}$ promieniowanie $\gamma$ nie odchyla się wcale, natomiast lekkie cząstki $\beta^\pm$ zakręcają znacznie ostrzej niż ciężkie cząstki $\alpha$.
  - **Prawo rozpadu promieniotwórczego:** rozpad pojedynczego jądra jest czysto losowy, lecz dla dużej próbki $N(t) = N_0\left(\frac{1}{2}\right)^{t/T}$ (identycznie dla masy $m(t)$ i aktywności $A(t)$ w bekerelach). Dla niecałkowitych wielokrotności $T$ korzystamy z potęg ułamkowych, a szukany czas $t$ lub okres $T$ wyznaczamy za pomocą logarytmu: $\frac{t}{T} = \frac{\log_{10}(N/N_0)}{\log_{10}(0{,}5)}$.
  - **Datowanie ${}^{14}\text{C}$, bezpieczeństwo i zastosowania:** metoda radiowęglowa pozwala datować materię organiczną w wieku do ok. $50\,000$ lat. Skutki biologiczne opisują dawka pochłonięta ($\text{Gy}$) i dawka równoważna ($\text{Sv}$), ochronę zapewnia triada czas–odległość–osłona, a kontrolowane izotopy znajdują szerokie zastosowanie w radioterapii, diagnostyce PET/scyntygrafii, sterylizacji, defektoskopii i czujnikach dymu.
```
