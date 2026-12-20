---
title: 'Energia w ruchu harmonicznym, drgania tłumione i rezonans mechaniczny'
requirements: ["V.6", "V.7", "V.8.d"]
minutes: 45
status: recenzja
goals:
  - udowodnisz stałość całkowitej energii mechanicznej idealnego oscylatora harmonicznego i obliczysz Eₚ, Eₖ oraz prędkość v(x) dla dowolnego wychylenia,
  - przeanalizujesz wykresy energii w funkcji wychylenia oraz czasu i wyjaśnisz, dlaczego okres przemian energii wynosi T/2,
  - opiszesz drgania tłumione i wymuszone oraz rolę oporów ruchu w kształcie krzywej rezonansowej,
  - wyjaśnisz warunek rezonansu mechanicznego na przykładzie wahadeł Bartona, huśtawki, mostów i zawieszeń pojazdów.
keywords:
  - energia potencjalna sprężystości
  - energia ruchu harmonicznego
  - zasada zachowania energii
  - prędkość jako funkcja wychylenia
  - drgania tłumione
  - drgania wymuszone
  - rezonans mechaniczny
  - krzywa rezonansowa
  - wahadła Bartona
---

## Dlaczego delikatne pchnięcia rozkołysują ciężką huśtawkę, a rytmiczne kroki potrafią rozhuśtać most?

Wyobraź sobie ciężką huśtawkę w parku. Jedno lekkie pchnięcie palcem ledwie poruszy siedzisko. Jeśli jednak powtarzasz takie same delikatne pchnięcia dokładnie w tym rytmie, w którym huśtawka wraca do Ciebie, jej amplituda rośnie z każdym wahnięciem, aż sięga kilku metrów! Z drugiej strony, gdyby pchać w przypadkowym, za szybkim albo za wolnym rytmie, huśtawka zaledwie drgnie. Skąd bierze się ta potężna selektywność przyrody?

Aby zrozumieć rezonans – zjawisko, które potrafi zarówno wzmocnić brzmienie skrzypiec, jak i doprowadzić do katastrofy inżynierskiej – musimy najpierw przyjrzeć się **księgowości energii** w ruchu harmonicznym. W tej lekcji pokażemy, jak energia nieustannie przelewa się między sprężyną a ruchem klocka, udowodnimy jej stałość przy użyciu jedynki trygonometrycznej, rozbroimy słynną pułapkę „połowy amplitudy”, a na koniec przeanalizujemy drgania tłumione, wymuszone i rezonans na wahadłach Bartona.

```recap
title: Zanim zaczniesz – przypomnij sobie pracę siły zmiennej, równania drgań i okres własny
prompt: Jeśli chcesz odświeżyć wzór na pole pod wykresem F(x), równania x(t) i v(t) albo pojęcie okresu własnego, otwórz odpowiednią kartę.
tabs:
  - label: Energia drgań z zakresu podstawowego
    text: 'Podczas drgań bez tarcia energia potencjalna sprężystości zamienia się cyklicznie w energię kinetyczną i z powrotem. W położeniu równowagi maksymalna jest energia kinetyczna, a w położeniach skrajnych maksymalna jest energia potencjalna.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/energia-drgan-i-rezonans
    linkLabel: Otwórz lekcję podstawową o energii drgań
  - label: Praca siły zmiennej jako pole pod wykresem
    text: 'Gdy wartość siły rośnie liniowo z wydłużeniem $x \ge 0$ ($F(x) = kx$), wykres $F(x)$ tworzy nad odcinkiem $[0; x]$ trójkąt prostokątny o podstawie $x$ i wysokości $kx$. Pole tego trójkąta daje pracę potrzebną do rozciągnięcia (lub ściśnięcia o $|x|$) sprężyny: $W = \frac{1}{2} \cdot |x| \cdot (k|x|) = \frac{1}{2}kx^2$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/praca-moc-i-pole-pod-wykresem
    linkLabel: Otwórz lekcję o pracy siły zmiennej
  - label: Równania ruchu harmonicznego
    text: 'Dla oscylatora o amplitudzie $A$ i częstości kołowej $\omega$ wychylenie wynosi $x(t) = A\sin(\omega t + \varphi_0)$, składowa prędkości to $v_x(t) = \omega A\cos(\omega t + \varphi_0)$, a maksymalna wartość prędkości wynosi $v_{\max} = \omega A$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/sila-sprezystosci-i-rownania-ruchu-harmonicznego
    linkLabel: Otwórz lekcję o równaniach drgań
  - label: Częstotliwość drgań własnych
    text: 'Dla ciężarka o masie $m$ na sprężynie o współczynniku $k$ zachodzi $\omega_0^2 = \frac{k}{m}$ oraz $T_0 = 2\pi\sqrt{\frac{m}{k}}$, a dla wahadła matematycznego o długości $l$ okres własny wynosi $T_0 = 2\pi\sqrt{\frac{l}{g}}$ (częstotliwość własna $f_0 = \frac{1}{T_0}$).'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/wahadlo-sprezyna-i-wyznaczanie-g
    linkLabel: Otwórz lekcję o okresie sprężyny i wahadła
```

## Energia potencjalna sprężystości, energia kinetyczna i dowód stałości energii całkowitej

Gdy rozciągasz lub ściskasz lekką idealną sprężynę o współczynniku sprężystości $k$ na odległość $|x|$ od położenia równowagi ($x = 0$), musisz pokonać rosnącą liniowo wartość siły sprężystości ($F = k|x|$). Jak pamiętasz z klasy I, praca wykonana przy odkształcaniu sprężyny równa się polu trójkąta pod wykresem $F(|x|)$, czyli $\frac{1}{2}k|x|^2 = \frac{1}{2}kx^2$. Ponieważ idealna siła sprężystości jest **siłą zachowawczą**, cała wykonana praca odkłada się w sprężynie jako **energia potencjalna sprężystości** (identyczna dla rozciągnięcia $+x$ i ściśnięcia $-x$):

$$
E_p(x) = \frac{1}{2} k x^2
$$

W tej samej chwili klocek o masie $m$ poruszający się ze składową prędkości $v_x$ posiada **energię kinetyczną**:

$$
E_k = \frac{1}{2} m v_x^2
$$

Sprawdźmy teraz ściśle, czy w idealnym oscylatorze harmonicznym bez tarcia suma $E(t) = E_p(t) + E_k(t)$ naprawdę jest stała w każdej sekundzie ruchu!

```recap
title: Narzędzie matematyczne – jedynka trygonometryczna i wykres paraboli
prompt: Do dowodu stałości energii używamy jedynki trygonometrycznej, a do rysowania wykresów Eₚ(x) i Eₖ(x) – kształtu paraboli.
tabs:
  - label: Jedynka trygonometryczna
    text: 'Dla dowolnego kąta (fazy) $\varphi$ zachodzi tożsamość $\sin^2\varphi + \cos^2\varphi = 1$. Co ważne, w obu funkcjach musi stać **dokładnie ten sam argument** $\varphi = \omega t + \varphi_0$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/trygonometria-w-obliczeniach-geometrycznych
    linkLabel: Otwórz lekcję o jedynce trygonometrycznej
  - label: Parabola z ramionami w górę i w dół
    text: 'Wykres funkcji $y = a x^2 + c$ jest parabolą symetryczną względem osi pionowej o wierzchołku w punkcie $(0; c)$. Dla $a > 0$ ramiona skierowane są w górę (tak wygląda $E_p(x) = \frac{1}{2}kx^2$), a dla $a < 0$ w dół (tak wygląda $E_k(x) = E - \frac{1}{2}kx^2$).'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/wlasnosci-funkcji-kwadratowej-z-wykresu-i-wzoru
    linkLabel: Otwórz lekcję o własnościach paraboli
```

Podstawmy równania kinematyczne $x(t) = A\sin(\omega t + \varphi_0)$ oraz $v_x(t) = \omega A\cos(\omega t + \varphi_0)$ do sumy $E(t) = E_p(t) + E_k(t)$:

$$
\begin{gathered}
E(t) = \frac{1}{2} k \left[A\sin(\omega t + \varphi_0)\right]^2 + \frac{1}{2} m \left[\omega A\cos(\omega t + \varphi_0)\right]^2 \\
= \frac{1}{2} k A^2 \sin^2(\omega t + \varphi_0) + \frac{1}{2} m \omega^2 A^2 \cos^2(\omega t + \varphi_0)
\end{gathered}
$$

Przypomnij sobie wynik z poprzedniej lekcji: dla oscylatora sprężynowego $\omega^2 = \frac{k}{m}$, czyli iloczyn **$m \omega^2 = k$**! Podstawiamy $m\omega^2 = k$ do drugiego składnika i wyłączamy wspólny czynnik $\frac{1}{2}kA^2$ przed nawias:

$$
\begin{gathered}
E(t) = \frac{1}{2} k A^2 \left[\sin^2(\omega t + \varphi_0) + \cos^2(\omega t + \varphi_0)\right] \\
= \frac{1}{2} k A^2 \cdot 1 = \frac{1}{2} k A^2 = \text{const}
\end{gathered}
$$

Czas $t$ zniknął całkowicie z wyniku! Całkowita energia mechaniczna idealnego oscylatora nie zależy od chwili $t$, a zależy od **kwadratu amplitudy**:

$$
E = E_p + E_k = \frac{1}{2} k A^2 = \frac{1}{2} m \omega^2 A^2 = \frac{1}{2} m v_{\max}^2
$$

### Prędkość jako funkcja wychylenia i pułapka połowy amplitudy

Ze stałości energii $\frac{1}{2}mv_x^2 + \frac{1}{2}kx^2 = \frac{1}{2}kA^2$ dostajemy natychmiast bardzo użyteczny wzór wiążący prędkość bezpośrednio z wychyleniem $x$ – bez znajomości czasu $t$! Mnożymy przez $2$, dzielimy przez $m$ i pamiętamy, że $\frac{k}{m} = \omega^2$:

$$
v_x^2 = \frac{k}{m}(A^2 - x^2) = \omega^2(A^2 - x^2) \implies v_x(x) = \pm \omega\sqrt{A^2 - x^2}
$$

Znak $+$ lub $-$ zależy od tego, czy klocek porusza się aktualnie w stronę dodatnią, czy ujemną osi $Ox$. Sprawdźmy teraz słynne pytanie egzaminacyjne: **przy jakim wychyleniu $x$ energia kinetyczna równa się energii potencjalnej ($E_k = E_p$)?**

Wiele osób intuicyjnie odpowiada „w połowie amplitudy, czyli $x = \frac{A}{2}$” – i wpada w pułapkę kwadratu! Policzmy dokładnie: warunek $E_k = E_p$ przy $E_k + E_p = E$ oznacza $E_p = \frac{1}{2}E$, czyli:

$$
\frac{1}{2} k x^2 = \frac{1}{2} \left(\frac{1}{2} k A^2\right) \implies x^2 = \frac{A^2}{2} \implies x = \pm\frac{A}{\sqrt{2}} \approx \pm 0{,}707 A
$$

A co dzieje się w połowie amplitudy ($x = \pm\frac{A}{2}$)? Wtedy $E_p = \frac{1}{2}k\left(\frac{A}{2}\right)^2 = \frac{1}{4}\left(\frac{1}{2}kA^2\right) = \frac{1}{4}E$, więc aż **$75\%$ energii ($\frac{3}{4}E$) ma jeszcze postać kinetyczną**!

### Wykresy E(x) oraz E(t) – uwaga na podwójną częstotliwość!

Porównajmy kształt wykresów energii na dwa sposoby:
1. **W funkcji wychylenia $x \in [-A; A]$:** energia potencjalna $E_p(x) = \frac{1}{2}kx^2$ jest **parabolą** z ramionami w górę (minimum $0$ w $x = 0$, maksimum $E$ na krańcach $\pm A$). Energia kinetyczna $E_k(x) = E - \frac{1}{2}kx^2$ jest **lustrzaną parabolą** z ramionami w dół (maksimum $E$ w $x = 0$, zera na krańcach $\pm A$). Obie parabole przecinają się w punktach $x = \pm\frac{A}{\sqrt{2}}$, a ich suma to pozioma linia $E = \text{const}$.
2. **W funkcji czasu $t$:** podczas **jednego pełnego okresu $T$** oscylator przechodzi przez położenie równowagi **dwukrotnie** (raz w jedną, raz w drugą stronę) i osiąga skrajne położenia również **dwukrotnie** (raz $+A$, raz $-A$). Ponieważ kwadrat kasuje znak minus ($E_p \propto \sin^2(\omega t) = \frac{1 - \cos(2\omega t)}{2}$), **energia potencjalna i energia kinetyczna wykonują dwa pełne cykle w ciągu jednego okresu $T$ drgań klocka!**

```callout
kind: zapamietaj
title: Okres i częstotliwość przemian energii w ruchu harmonicznym
text: |
  Jeśli ciało drga harmonicznie z okresem $T$ i częstotliwością $f$, to jego energia kinetyczna $E_k(t)$ oraz energia potencjalna $E_p(t)$ zmieniają się okresowo z **dwa razy krótszym okresem** i **dwa razy większą częstotliwością**:

  $$
  T_E = \frac{T}{2}, \qquad f_E = 2f
  $$

  Ponadto obie energie nigdy nie przyjmują wartości ujemnych ($0 \le E_p \le E$, $0 \le E_k \le E$) i oscylują między $0$ a $E$ w fazie przeciwnej względem siebie (gdy $E_p$ ma maksimum, $E_k$ ma minimum).
```

Obejrzyj teraz tę księgowość energii w ruchu – najpierw bez oporów, a potem po włączeniu oporów ruchu, które wprowadzają nas do drgań tłumionych!

```scene
experiment: 'Wyłącz opory ruchu. Zmień wychylenie początkowe z 20 cm na 10 cm. Odczytaj za każdym razem słupek sumy. Czy po zmniejszeniu wychylenia o połowę energia też maleje o połowę?'
model: fizyka/drgania-i-rezonans
title: Energia przelewa się tam i z powrotem
caption: 'Słupki pokazują energię kinetyczną Eₖ, energię potencjalną sprężystości Eₚ i ich sumę. Model: klocek 1 kg, sprężyna 10 N/m, tor bez tarcia; przy włączonych oporach ruchu pojawia się energia rozproszona Q.'
height: 460
params: { tryb: energia }
controls:
  - { id: amplituda, label: Wychylenie początkowe, type: slider, min: 5, max: 20, step: 5, value: 20, unit: cm }
  - { id: tlumienie, label: Opory ruchu, type: toggle, value: false }
  - { id: sila, label: Siła sprężystości, type: toggle, value: false }
steps:
  - title: Klocek w skrajnym położeniu
    text: 'Klocek odciągnięty o $20\ \text{cm}$ jeszcze stoi, więc jego energia kinetyczna wynosi zero. Rozciągnięta sprężyna ma za to **energię potencjalną sprężystości**: $0{,}20\ \text{J}$. To cała energia drgań.'
    focus: slupki
    state: { tryb: energia, amplituda: 20, tlumienie: false, chwila: skraj, sila: false }
  - title: W połowie drogi
    text: 'Klocek jest $10\ \text{cm}$ od położenia równowagi – w połowie drogi. Energia potencjalna spadła jednak nie do połowy, tylko do **ćwierci**: $0{,}05\ \text{J}$. Reszta, $0{,}15\ \text{J}$, to już energia kinetyczna.'
    focus: slupki
    state: { tryb: energia, amplituda: 20, tlumienie: false, chwila: polowa, sila: false }
  - title: Położenie równowagi
    text: 'Sprężyna ma tu swoją naturalną długość, więc $E_p = 0$. Cała energia jest kinetyczna, a klocek porusza się najszybciej: $0{,}63\ \frac{\text{m}}{\text{s}}$. Nie zatrzymuje się – mija równowagę i zaczyna ściskać sprężynę.'
    focus: predkosc
    state: { tryb: energia, amplituda: 20, tlumienie: false, chwila: rownowaga, sila: false }
  - title: Ruch tam i z powrotem
    text: 'Puszczamy klocek. Słupki $E_k$ i $E_p$ rosną i maleją na zmianę, a ich **suma stoi w miejscu**. Bez tarcia energia mechaniczna jest zachowana i drgania trwałyby bez końca.'
    focus: suma
    state: { tryb: energia, amplituda: 20, tlumienie: false, chwila: "", sila: false }
  - title: Siła zawsze ku środkowi
    text: 'Żółta strzałka to siła sprężystości. Zawsze jest skierowana ku położeniu równowagi, a jej wartość rośnie z odległością klocka od środka. W drodze do środka rozpędza klocek, a za środkiem go hamuje.'
    focus: klocek
    state: { tryb: energia, amplituda: 20, tlumienie: false, chwila: "", sila: true }
  - title: Opory ruchu
    text: 'Włączamy opory ruchu. Wychylenia maleją, a rośnie słupek $Q$ – energia **rozproszona**, która ogrzewa tor, klocek i powietrze. Suma wszystkich trzech słupków nadal się nie zmienia: energia nie znika, tylko zmienia postać.'
    focus: cieplo
    state: { tryb: energia, amplituda: 20, tlumienie: true, chwila: "", sila: false }
  - title: Twoja kolej
    text: 'Ustaw wychylenie $10\ \text{cm}$ i porównaj wysokość słupka sumy z wynikiem dla $20\ \text{cm}$. Ile razy mniej energii mają drgania o dwa razy mniejszej amplitudzie?'
    state: { tryb: energia, amplituda: 10, tlumienie: false, chwila: "", sila: false }
parts:
  - id: klocek
    name: Klocek
    text: 'Masa $1\ \text{kg}$. Jego energia kinetyczna $E_k = \frac{1}{2} m v^2$ jest największa w położeniu równowagi.'
  - id: sprezyna
    name: Sprężyna
    text: 'Rozciągnięta albo ściśnięta magazynuje energię potencjalną sprężystości. Jej współczynnik sprężystości to $10\ \frac{\text{N}}{\text{m}}$.'
  - id: rownowaga
    name: Położenie równowagi
    text: 'Sprężyna ma tu naturalną długość i nie działa na klocek. Tu $E_p = 0$, a prędkość jest największa.'
  - id: skraj
    name: Położenia skrajne
    text: 'Kreski w odległości amplitudy od położenia równowagi. Tu klocek na chwilę staje: $E_k = 0$, a $E_p$ jest największa.'
  - id: slupki
    name: Słupki energii
    text: 'Energia kinetyczna i potencjalna sprężystości w dżulach, w tej samej skali.'
  - id: suma
    name: Suma energii
    text: 'Bez oporów ruchu $E_k + E_p$ jest stała. Z oporami stała jest suma $E_k + E_p + Q$.'
  - id: predkosc
    name: Prędkość
    text: 'Strzałka nad klockiem. Najdłuższa w położeniu równowagi, zerowa w położeniach skrajnych.'
  - id: cieplo
    name: Energia rozproszona
    text: 'Energia, którą opory ruchu zamieniły na energię wewnętrzną toru, klocka i powietrza. Nie wraca już do drgań.'
  - id: sila
    name: Siła sprężystości
    text: 'Skierowana zawsze do położenia równowagi. Jej wartość $k \cdot x$ rośnie z odległością od środka.'
```

## Drgania tłumione, wymuszone i rezonans mechaniczny

W rzeczywistym świecie żadne wahadło ani sprężyna nie drga w nieskończoność. Działają zawsze siły oporu ośrodka (powietrza, cieczy) oraz tarcie wewnętrzne w sprężynie i zawieszeniu. Ponieważ siły oporu są stale skierowane przeciwnie do wektora prędkości, wykonują one **ujemną pracę**, stopniowo zamieniając energię mechaniczną drgań $E_k + E_p$ na energię wewnętrzną $Q$ (ciepło) układu i otoczenia.

Takie drgania nazywamy **drganiami tłumionymi**. Gdy siła oporu ośrodka jest proporcjonalna do prędkości ($\vec{F}_{\text{op}} = -b\vec{v}$, czyli $F_{\text{op},x} = -b v_x$, gdzie $b > 0$ to współczynnik oporu), kolejne maksymalne wychylenia (amplituda) maleją w czasie **wykładniczo** – w każdym równym odstępie czasu amplituda spada o ten sam ułamek, a wykres $x(t)$ mieści się wewnątrz dwóch zbiegających się krzywych wykładniczych. Jeśli tłumienie jest bardzo silne (jak w sprawnym **amortyzatorze samochodowym** wypełnionym olejem), układ po wybiciu z równowagi wraca do niej bez ani jednego wahnięcia!

Aby podtrzymać drgania mimo tłumienia, należy dostarczać układowi energię z zewnątrz za pomocą okresowo zmiennej **siły wymuszającej** o częstotliwości $f_{\text{wym}}$. Po krótkiej chwili przejściowej układ zaczyna wykonywać **drgania wymuszone** z częstotliwością dokładnie równą częstotliwości wymuszania $f_{\text{wym}}$ (niezależnie od tego, jaka była jego własna częstotliwość $f_0$!).

Kluczowe pytanie brzmi: jak duża będzie amplituda $A$ ustalonych drgań wymuszonych? Zależy ona dramatycznie od tego, jak blisko częstotliwości drgań własnych układu $f_0$ leży częstotliwość wymuszania $f_{\text{wym}}$!

```callout
kind: definicja
title: Rezonans mechaniczny i krzywa rezonansowa
text: |
  **Rezonans mechaniczny** to gwałtowny wzrost amplitudy drgań wymuszonych, gdy częstotliwość siły wymuszającej $f_{\text{wym}}$ jest równa (lub przy słabym tłumieniu bardzo bliska) częstotliwości drgań własnych układu $f_0$:

  $$
  f_{\text{wym}} = f_0 \qquad \left(\text{równoważnie } T_{\text{wym}} = T_0\right)
  $$

  **Sens energetyczny rezonansu:** przy $f_{\text{wym}} = f_0$ siła wymuszająca działa w każdej fazie ruchu **zgodnie ze zwrotem prędkości** drgającego ciała, więc wykonuje maksymalną dodatnią pracę i przekazuje układowi najwięcej energii w każdym okresie. Amplituda rośnie aż do chwili, gdy energia tracona na opory ruchu w jednym okresie zrówna się z energią dostarczaną przez siłę wymuszającą.

  **Wpływ tłumienia na krzywą rezonansową $A(f_{\text{wym}})$:**
  - przy **słabym tłumieniu** krzywa rezonansowa ma bardzo **wysoki i wąski (ostry) szczyt** dokładnie przy $f_{\text{wym}} \approx f_0$,
  - przy **silnym tłumieniu** szczyt krzywej rezonansowej jest **niski, spłaszczony i szeroki** – duże opory pochłaniają energię, zanim amplituda zdąży urosnąć.
```

Rezonans spotykamy zarówno jako sprzymierzeńca, jak i groźnego przeciwnika inżynierów:
- **Pożyteczny rezonans:** pudła rezonansowe gitary, skrzypiec i fortepianu (wzmacniają dźwięk strun), huśtawka w parku, wybijanie rytmu w zegarach kwarcowych, obrazowanie rezonansem magnetycznym (MRI) oraz dostrajanie obwodów radiowych (rezonans elektromagnetyczny, który poznasz w klasie III).
- **Groźny rezonans i ochrona przed nim:** oddziały wojskowe maszerujące przez most dostają rozkaz „nie w nogę!”, aby rytm kroków nie trafił w częstotliwość drgań własnych przęsła; szyny kolejowe układa się dziś bezstykowo (spawane), aby uniknąć rezonansowego kołysania wagonów przy określonej prędkości; w samochodach **amortyzatory** wprowadzają silne tłumienie, obniżając krzywą rezonansową zawieszenia na wybojach; a słynna katastrofa wiszącego mostu **Tacoma Narrows** w 1940 roku pokazała, jak silne aerodynamiczne drgania samowzbudne (flatter) potrafią rozkołysać konstrukcję aż do jej zniszczenia, gdy nie przewidziano odpowiedniego tłumienia i sztywności skrętnej.

Sprawdź teraz selektywność rezonansu i rolę tłumienia w klasycznym doświadczeniu z **wahadłami Bartona**!

```scene
experiment: 'Przy jednakowym tłumieniu szukaj długości dającej największą amplitudę. Jak ma się wtedy okres własny do okresu wymuszenia?'
model: fizyka/drgania-i-rezonans
title: Wahadła Bartona
caption: 'Ciężkie wahadło z dużą kulą rozkołysuje sznurek, a sznurek – lekkie wahadła. Słupki na dole to amplitudy lekkich wahadeł. Ruch przyspieszony 2×. W prawdziwym pokazie wahadła kołyszą się w stronę patrzącego; tu – dla czytelności – w płaszczyźnie rysunku.'
height: 460
params: { tryb: rezonans }
controls:
  - { id: dlugosc, label: Długość wahadła wymuszającego, type: slider, min: 40, max: 100, step: 15, value: 70, unit: cm }
  - id: tlumienie
    label: Tłumienie
    type: choice
    value: slabe
    options:
      - { value: slabe, label: słabe }
      - { value: silne, label: silne }
steps:
  - title: Pięć wahadeł i jedno wymuszające
    text: 'Ciężkie wahadło ma $70\ \text{cm}$. Lekkie wahadła mają od $40$ do $100\ \text{cm}$, więc każde ma inną częstotliwość drgań własnych. Kliknij „rozkołysz” i obserwuj przez kilkanaście sekund.'
    focus: wahadla
    state: { tryb: rezonans, dlugosc: 70, tlumienie: slabe, autostart: false }
  - title: Jedno wahadło odpowiada
    text: 'Najmocniej rozkołysuje się wahadło o długości $70\ \text{cm}$ – **takiej samej** jak wymuszające. Pozostałe tylko drżą. To jest **rezonans**.'
    focus: rezonans
    state: { tryb: rezonans, dlugosc: 70, tlumienie: slabe, autostart: true }
  - title: Krzywa rezonansowa
    text: 'Słupki amplitud układają się w „górkę” z wierzchołkiem przy wahadle o długości wymuszającego. Im bardziej długość wahadła różni się od $70\ \text{cm}$, tym słabiej drga.'
    focus: amplitudy
    state: { tryb: rezonans, dlugosc: 70, tlumienie: slabe, autostart: true }
  - title: Inny rytm wymuszania
    text: 'Skracamy wahadło wymuszające do $40\ \text{cm}$. Teraz kołysze się szybciej i rozkołysuje się najkrótsze z lekkich wahadeł. Rezonans „przeskoczył” razem z rytmem wymuszania.'
    focus: rezonans
    state: { tryb: rezonans, dlugosc: 40, tlumienie: slabe, autostart: true }
  - title: Silne tłumienie
    text: 'Zwiększamy opory ruchu lekkich wahadeł. Wierzchołek górki jest teraz niski i szeroki: przy dużych stratach energii nawet wymuszanie w rytm nie da dużych wychyleń.'
    focus: amplitudy
    state: { tryb: rezonans, dlugosc: 70, tlumienie: silne, autostart: true }
  - title: Twoja kolej
    text: 'Ustaw wahadło wymuszające na $85\ \text{cm}$ i przewidź, które lekkie wahadło rozkołysze się najmocniej. Sprawdź przyciskiem „rozkołysz”.'
    state: { tryb: rezonans, dlugosc: 85, tlumienie: slabe, autostart: false }
parts:
  - id: wahadlo-wymuszajace
    name: Wahadło wymuszające
    text: 'Ciężka kula na nici. Kołysze się w swoim rytmie i przez sznurek popycha lekkie wahadła z tą samą częstotliwością.'
  - id: sznurek
    name: Sznurek
    text: 'Przenosi drgania. Kołysanie ciężkiego wahadła lekko szarpie sznurek, a ten – punkty zawieszenia lekkich wahadeł.'
  - id: wahadla
    name: Lekkie wahadła
    text: 'Pięć wahadeł o długościach $40$, $55$, $70$, $85$ i $100\ \text{cm}$. Krótsze ma większą częstotliwość drgań własnych.'
  - id: rezonans
    name: Wahadło w rezonansie
    text: 'Ma tę samą długość co wymuszające, więc jego częstotliwość drgań własnych jest równa częstotliwości wymuszania.'
  - id: amplitudy
    name: Słupki amplitud
    text: 'Największe wychylenie każdego lekkiego wahadła z ostatniego okresu. Przerywana linia to wychylenie wahadła wymuszającego.'
```

**Sprawdź na modelu.** Znajdź wahadło o największej amplitudzie. Zwiększ tłumienie bez zmiany długości wahadła wymuszającego. Jak zmienia się różnica między sąsiadami?

```callout
kind: doswiadczenie
title: 'Doświadczenie: Pokaz rezonansu mechanicznego na wahadłach Bartona'
text: |
  - **Cel pokazu:** obserwacja zjawiska rezonansu mechanicznego – selektywnego przekazywania energii z układu wymuszającego do oscylatora o tej samej częstotliwości drgań własnych – oraz zbadanie wpływu tłumienia na amplitudę rezonansową.
  - **Układ doświadczalny:** dwa stabilne statywy rozstawione w odległości ok. $1\ \text{m}$, pomiędzy nimi poziomo rozpięty lekko ugięty sznurek (sprzęgający drgania), jedno ciężkie wahadło wymuszające o regulowanej długości (np. $l_{\text{wym}} = 70\ \text{cm}$, ciężka metalowa kula) oraz pięć lekkich wahadeł (np. papierowe stożki lub kulki styropianowe) o różnych długościach ($40, 55, 70, 85, 100\ \text{cm}$), przymiar liniowy (rozdzielczość $1\ \text{mm}$).
  - **Zmienne:** zmienną niezależną jest długość wahadła wymuszającego $l_{\text{wym}}$ (czyli częstotliwość wymuszania $f_{\text{wym}} = \frac{1}{2\pi}\sqrt{\frac{g}{l_{\text{wym}}}}$) oraz wielkość tłumienia (np. doczepienie lekkiego papierowego „żagielka” zwiększającego opór powietrza); zmienną zależną są amplitudy ustalonych drgań pięciu lekkich wahadeł.
  - **Przebieg i BHP:** umocuj oba statywy solidnie do stołu (np. ściskami stolarskimi), aby ciężka kula nie przewróciła zestawu. Odchyl ciężkie wahadło w płaszczyźnie **prostopadłej** do poziomego sznurka i puść swobodnie. Obserwuj przez $15\text{–}30\ \text{s}$, jak wszystkie lekkie wahadła zaczynają drgać z tą samą częstotliwością co wahadło ciężkie, lecz największą amplitudę osiąga wyłącznie wahadło o długości $l = l_{\text{wym}} = 70\ \text{cm}$. Następnie zmień długość wahadła ciężkiego na $40\ \text{cm}$ i powtórz obserwację – maksimum amplitudy przenosi się na wahadło o długości $40\ \text{cm}$!
  - **Wniosek fizyczny:** ponieważ $f_0 = \frac{1}{2\pi}\sqrt{\frac{g}{l}}$, równość długości $l = l_{\text{wym}}$ gwarantuje spełnienie warunku rezonansu $f_{\text{wym}} = f_0$. Pozostałe wahadła drgają ze znacznie mniejszą amplitudą, a zwiększenie oporów powietrza silnie obniża amplitudę wahadła rezonansowego.
```

## Przykłady rozwiązane krok po kroku

Zastosujmy bilans energii w trzech typowych problemach maturalnych: analizie oscylatora w połowie amplitudy, klasycznym połączeniu zderzenia niesprężystego z drganiami sprężyny oraz wyznaczeniu prędkości rezonansowej pociągu.

```derivation
prediction:
  question: 'Klocek jest w połowie drogi od równowagi do skrajnego wychylenia. Jaka część energii jest teraz kinetyczna?'
  choices:
    - label: '$1/2$'
      spoken: 'Jedna druga'
      correct: false
      feedback: 'Połowa odległości to połowa siły sprężystości. Energia sprężyny zależy od kwadratu odległości. Oblicz ją najpierw.'
    - label: '$3/4$'
      spoken: 'Trzy czwarte'
      correct: true
      feedback: 'Podziel $kx^2/2$ przez $kA^2/2$. Sprężyna przechowuje $(x/A)^2=1/4$ całej energii. Reszta przypada na ruch.'
  figure:
    model: fizyka/energia-wychylenia
    alt: 'Podział energii drgań między ruch a odkształcenie sprężyny zależnie od wychylenia.'
title: 'Przykład 1: Bilans energii i prędkość oscylatora w połowie amplitudy oraz dla Eₖ = Eₚ'
intro: 'Klocek o masie $m = 0{,}50\ \text{kg}$ przymocowany do poziomej idealnej sprężyny o współczynniku $k = 200\ \text{N/m}$ drga bez tarcia z amplitudą $A = 10\ \text{cm}$. Oblicz: a) całkowitą energię mechaniczną drgań $E$, b) energię potencjalną $E_p$, kinetyczną $E_k$ oraz wartość prędkości $v$ w chwili, gdy klocek znajduje się w połowie amplitudy ($x = \frac{A}{2} = 5{,}0\ \text{cm}$), c) wychylenie $x_r$, przy którym $E_k = E_p$.'
idea: 'Obliczamy stałą energię całkowitą $E = \frac{1}{2}kA^2$, a następnie dla zadanego wychylenia wyznaczamy $E_p = \frac{1}{2}kx^2$, z różnicy dostajemy $E_k = E - E_p$ i wyliczamy prędkość z $E_k = \frac{1}{2}mv^2$.'
parts:
  - label: 'a) Całkowita energia mechaniczna drgań E'
    task: 'E = \;?'
    steps:
      - text: 'W położeniu skrajnym ($|x| = A$) prędkość chwilowa jest zerowa, więc cała energia drgań ma postać energii potencjalnej sprężystości:'
        eq: 'E = \frac{1}{2} k A^2'
        op: 'Zamieniamy amplitudę na metry ($A = 0{,}10\ \text{m}$), sprawdzamy jednostkę i podstawiamy dane'
        why: 'Jednostka iloczynu to $\frac{\text{N}}{\text{m}}\cdot\text{m}^2 = \text{N}\cdot\text{m} = \text{J}$.'
      - eq: 'E = \frac{1}{2} \cdot 200\ \text{N/m} \cdot (0{,}10\ \text{m})^2 = 100 \cdot 0{,}010\ \text{J}'
        op: 'Wykonujemy mnożenie'
    final: 'E = 1{,}00\ \text{J}'
  - label: 'b) Energie i wartość prędkości w połowie amplitudy (x = 0,050 m)'
    task: 'E_p,\ E_k,\ v \text{ dla } x = \frac{A}{2}'
    steps:
      - text: 'Zapisujemy wzory na energię potencjalną sprężystości i energię kinetyczną z zasady zachowania energii:'
        eq: 'E_p = \frac{1}{2} k x^2, \qquad E_k = E - E_p'
        op: 'Podstawiamy $k = 200\ \text{N/m}$, $x = 0{,}050\ \text{m}$ oraz $E = 1{,}00\ \text{J}$'
        why: 'Dla $x = \frac{A}{2}$ energia potencjalna stanowi $\left(\frac{1}{2}\right)^2 = \frac{1}{4}$ energii całkowitej, a kinetyczna pozostałe $\frac{3}{4}$.'
      - eq: '\begin{gathered} E_p = \frac{1}{2} \cdot 200\ \text{N/m} \cdot (0{,}050\ \text{m})^2 = 0{,}25\ \text{J} = \frac{1}{4} E \\ E_k = 1{,}00\ \text{J} - 0{,}25\ \text{J} = 0{,}75\ \text{J} = \frac{3}{4} E \end{gathered}'
        op: 'Wyznaczamy wzór na wartość prędkości $v$ z definicji energii kinetycznej $E_k = \frac{1}{2}mv^2$'
        why: 'Mnożymy przez $2$, dzielimy przez $m > 0$ i wyciągamy pierwiastek dodatni.'
      - eq: 'v = \sqrt{\frac{2 E_k}{m}}'
        op: 'Podstawiamy $E_k = 0{,}75\ \text{J}$ i $m = 0{,}50\ \text{kg}$ oraz obliczamy pierwiastek (jednostka $\sqrt{\text{J}/\text{kg}} = \text{m/s}$)'
      - eq: 'v = \sqrt{\frac{2 \cdot 0{,}75\ \text{J}}{0{,}50\ \text{kg}}} = \sqrt{3{,}00\ \text{m}^2/\text{s}^2}'
        op: 'Zaokrąglamy wartość pierwiastka do trzech cyfr znaczących'
    final: '\begin{gathered} E_p = 0{,}25\ \text{J}, \quad E_k = 0{,}75\ \text{J}, \\ v \approx 1{,}73\ \text{m/s} \end{gathered}'
  - label: 'c) Wychylenie, przy którym Eₖ = Eₚ'
    task: 'x_r = \;?'
    steps:
      - text: 'Skoro $E_k = E_p$ oraz $E_k + E_p = E$, to energia potencjalna musi stanowić połowę energii całkowitej:'
        eq: '\frac{1}{2} k x_r^2 = \frac{1}{2} \left(\frac{1}{2} k A^2\right)'
        op: 'Dzielimy obie strony przez $\frac{1}{2}k > 0$ i wyciągamy pierwiastek (pamiętając o obu znakach $\pm$)'
        why: 'Równość $E_k = E_p$ zachodzi symetrycznie po obu stronach położenia równowagi.'
      - eq: 'x_r = \pm\frac{A}{\sqrt{2}} = \pm\frac{10\ \text{cm}}{1{,}414}'
        op: 'Wykonujemy dzielenie'
    final: 'x_r \approx \pm 7{,}1\ \text{cm}'
result: 'W połowie amplitudy ($5{,}0\ \text{cm}$) energia dzieli się nierówno: $E_p = 0{,}25\ \text{J}$ ($\frac{1}{4}E$) oraz $E_k = 0{,}75\ \text{J}$ ($\frac{3}{4}E$, $v \approx 1{,}73\ \text{m/s}$). Równy podział energii ($E_k = E_p = 0{,}50\ \text{J}$) zachodzi dopiero przy $x_r \approx \pm 7{,}1\ \text{cm}$.'
```

Przed kolejnym przykładem – klasykiem matury rozszerzonej łączącym dwa działy fizyki – przypomnij sobie regułę podziału zderzenia niesprężystego na dwa osobne etapy.

```recap
title: Kontekst z klasy I – zderzenie niesprężyste i podział problemu na dwa etapy
prompt: Gdy pocisk wbija się w klocek na sprężynie, NIE wolno od razu przyrównywać początkowej energii pocisku do energii sprężyny! Sprawdź dlaczego.
tabs:
  - label: Zderzenie doskonale niesprężyste
    text: 'W trakcie bardzo krótkiego zderzenia niesprężystego (gdy dwa ciała sklejają się w jedno) zachowany jest **pęd całkowity** ($m_1 v_1 = (m_1 + m_2)u$), ale **nie jest zachowana energia mechaniczna** – jej część zamienia się natychmiast w ciepło odkształcenia!'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/zderzenia-sprezyste-i-niesprezyste
    linkLabel: Otwórz lekcję o zderzeniach
  - label: Zachowanie energii po zderzeniu
    text: 'Dopiero **po zakończeniu zderzenia**, gdy sklejony układ o masie $M = m_1 + m_2$ porusza się bez tarcia pod działaniem zachowawczej siły sprężystości, stosujemy zasadę zachowania energii mechanicznej: $\frac{1}{2}Mu^2 = \frac{1}{2}kA^2$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/energia-mechaniczna-twierdzenie-o-pracy-i-tarcie
    linkLabel: Otwórz lekcję o zasadzie zachowania energii
```

```derivation
title: 'Przykład 2: Zderzenie niesprężyste kulki z klockiem na sprężynie'
intro: 'Kulka z plasteliny o masie $m_1 = 0{,}10\ \text{kg}$ lecąca poziomo z prędkością $v_1 = 10\ \text{m/s}$ uderza w spoczywający na gładkim stole klocek o masie $m_2 = 0{,}90\ \text{kg}$ połączony z poziomą sprężyną o współczynniku $k = 100\ \text{N/m}$ i przykleja się do niego. Zderzenie trwa ułamek milisekundy (sprężyna nie zdążyła się jeszcze odkształcić), a ruch po stole odbywa się bez tarcia. Oblicz: a) wartość prędkości $u$ połączonego układu tuż po zderzeniu, b) amplitudę $A$ i okres $T$ powstałych drgań, c) ilość energii mechanicznej $Q$ rozproszonej podczas zderzenia.'
idea: 'Rozdzielamy proces na dwa ścisłe etapy: Etap I (zderzenie) – wyłącznie zasada zachowania pędu; Etap II (drgania połączonego układu o masie $M = m_1 + m_2$) – zasada zachowania energii mechanicznej.'
parts:
  - label: 'a) Prędkość układu tuż po zderzeniu (Etap I – zasada zachowania pędu)'
    task: 'u = \;?'
    steps:
      - text: 'Podczas bardzo krótkiego zderzenia sprężyna jest jeszcze w położeniu równowagi ($F_s = 0$), więc układ kulka + klocek jest w poziomie izolowany i zachowuje pęd:'
        eq: 'm_1 v_1 = (m_1 + m_2) u'
        op: 'Dzielimy obie strony przez łączną masę $M = m_1 + m_2 > 0$'
        why: 'Wyznaczamy wzór symboliczny na wspólną prędkość tuż po sklejeniu.'
      - eq: 'u = \frac{m_1 v_1}{m_1 + m_2}'
        op: 'Podstawiamy $m_1 = 0{,}10\ \text{kg}$, $m_2 = 0{,}90\ \text{kg}$, $v_1 = 10\ \text{m/s}$'
        why: 'Łączna masa wynosi $M = 1{,}00\ \text{kg}$, a jednostki $\text{kg}$ skracają się, zostawiając $\text{m/s}$.'
      - eq: '\begin{gathered} u = \frac{0{,}10\ \text{kg} \cdot 10\ \text{m/s}}{0{,}10\ \text{kg} + 0{,}90\ \text{kg}} \\ = \frac{1{,}0\ \text{kg}\cdot\text{m/s}}{1{,}00\ \text{kg}} \end{gathered}'
        op: 'Wykonujemy dzielenie'
    final: 'u = 1{,}0\ \text{m/s}'
  - label: 'b) Amplituda i okres powstałych drgań (Etap II – zachowanie energii)'
    task: 'A,\ T = \;?'
    steps:
      - text: 'Tuż po zderzeniu układ o masie $M = 1{,}00\ \text{kg}$ mija położenie równowagi z prędkością $u = 1{,}0\ \text{m/s}$. W trakcie dalszego ruchu bez tarcia cała ta energia kinetyczna zamienia się w maksymalną energię potencjalną sprężystości:'
        eq: '\frac{1}{2} M u^2 = \frac{1}{2} k A^2'
        op: 'Mnożymy przez $2$, dzielimy przez $k > 0$ i wyciągamy pierwiastek dodatni'
        why: 'Amplituda $A$ jest wielkością nieujemną.'
      - eq: 'A = u\sqrt{\frac{M}{k}}'
        op: 'Sprawdzamy jednostki i podstawiamy $u = 1{,}0\ \text{m/s}$, $M = 1{,}00\ \text{kg}$, $k = 100\ \text{N/m}$'
        why: 'Jednostka to $\frac{\text{m}}{\text{s}}\cdot\sqrt{\text{s}^2} = \text{m}$.'
      - eq: '\begin{gathered} A = 1{,}0\ \text{m/s} \cdot \sqrt{\frac{1{,}00\ \text{kg}}{100\ \text{N/m}}} \\ = 1{,}0\ \text{m/s} \cdot 0{,}10\ \text{s} = 0{,}10\ \text{m} = 10\ \text{cm} \end{gathered}'
        op: 'Obliczamy okres drgań połączonej masy $M = 1{,}00\ \text{kg}$ ze wzoru $T = 2\pi\sqrt{\frac{M}{k}}$'
        why: 'Uwaga: drga **cały** układ o masie $M = m_1 + m_2$, nie sam klocek $m_2$!'
      - eq: 'T = 2\pi\sqrt{\frac{1{,}00\ \text{kg}}{100\ \text{N/m}}} = 2\pi \cdot 0{,}10\ \text{s}'
        op: 'Zapisujemy przybliżony wynik okresu'
    final: 'A = 0{,}10\ \text{m} = 10\ \text{cm}, \qquad T = 0{,}20\pi\ \text{s} \approx 0{,}63\ \text{s}'
  - label: 'c) Energia mechaniczna rozproszona podczas zderzenia'
    task: 'Q = E_1 - E_2'
    steps:
      - text: 'Obliczamy energię kinetyczną kulki przed zderzeniem ($E_1$) oraz energię drgań po zderzeniu ($E_2$):'
        eq: '\begin{gathered} E_1 = \frac{1}{2} m_1 v_1^2 = \frac{1}{2} \cdot 0{,}10\ \text{kg} \cdot (10\ \text{m/s})^2 = 5{,}0\ \text{J} \\ E_2 = \frac{1}{2} M u^2 = \frac{1}{2} \cdot 1{,}00\ \text{kg} \cdot (1{,}0\ \text{m/s})^2 = 0{,}50\ \text{J} \end{gathered}'
        op: 'Odejmujemy $E_2$ od $E_1$, aby znaleźć energię rozproszoną w ciepło'
        why: 'Różnica energii mechanicznej przed i po zderzeniu poszła na trwałe odkształcenie i ogrzanie plasteliny.'
      - eq: 'Q = 5{,}0\ \text{J} - 0{,}50\ \text{J}'
        op: 'Wykonujemy odejmowanie'
    final: 'Q = 4{,}5\ \text{J} \quad (90\% \text{ energii początkowej!})'
result: 'Po zderzeniu układ rusza z prędkością $1{,}0\ \text{m/s}$ i drga z amplitudą $10\ \text{cm}$ oraz okresem ok. $0{,}63\ \text{s}$. Aż $4{,}5\ \text{J}$ ($90\%$) energii kulki rozproszyło się podczas niesprężystego sklejenia – gdyby pominąć zasadę zachowania pędu, wyliczona amplituda byłaby ponad trzy razy za duża!'
```

```derivation
title: 'Przykład 3: Prędkość rezonansowa pociągu na szynach ze stykami'
intro: 'Wagon kolejowy o masie $m = 16\,000\ \text{kg}$ spoczywa na resorach o łącznym (zastępczym) współczynniku sprężystości $k = 1{,}6 \cdot 10^6\ \text{N/m}$. Pociąg jedzie ze stałą prędkością $v$ po torze złożonym z szyn o długości $L = 12{,}5\ \text{m}$ każda; przy każdym przejeździe kół przez łączenie szyn wagon doznaje okresowego impulsu pionowego. Przy jakiej prędkości $v_{\text{rez}}$ (w $\text{m/s}$ i $\text{km/h}$) wystąpi najsilniejsze pionowe kołysanie wagonu (rezonans mechaniczny)?'
task: 'v_{\text{rez}} = \;?'
idea: 'Wyznaczamy okres drgań własnych wagonu na resorach $T_0 = 2\pi\sqrt{\frac{m}{k}}$, a następnie przyrównujemy go do okresu uderzeń kół o styki szyn $T_{\text{wym}} = \frac{L}{v_{\text{rez}}}$.'
steps:
  - text: 'Wyznaczamy najpierw okres pionowych drgań własnych wagonu na resorach:'
    eq: 'T_0 = 2\pi\sqrt{\frac{m}{k}}'
    op: 'Zapisujemy okres impulsów wymuszających od styków oddalonych o $L$ przy prędkości $v_{\text{rez}}$'
    why: 'Wagon jedzie ruchem jednostajnym, więc czas między kolejnymi uderzeniami kół o styk wynosi $T_{\text{wym}} = \frac{L}{v_{\text{rez}}}$.'
  - eq: 'T_{\text{wym}} = \frac{L}{v_{\text{rez}}}'
    op: 'Stosujemy warunek rezonansu mechanicznego $T_{\text{wym}} = T_0$ i wyznaczamy $v_{\text{rez}}$ na literach'
    why: 'Rezonans zachodzi, gdy częstotliwość (a więc i okres) wymuszania pokrywa się z drganiami własnymi zawieszenia.'
  - eq: '\frac{L}{v_{\text{rez}}} = 2\pi\sqrt{\frac{m}{k}} \implies v_{\text{rez}} = \frac{L}{2\pi}\sqrt{\frac{k}{m}}'
    op: 'Sprawdzamy jednostki SI i podstawiamy $L = 12{,}5\ \text{m}$, $m = 1{,}6 \cdot 10^4\ \text{kg}$, $k = 1{,}6 \cdot 10^6\ \text{N/m}$'
    why: 'Jednostka $\sqrt{\frac{k}{m}}$ to $\frac{1}{\text{s}}$, więc $\text{m}\cdot\frac{1}{\text{s}} = \text{m/s}$.'
  - eq: '\begin{gathered} v_{\text{rez}} = \frac{12{,}5\ \text{m}}{2\pi}\sqrt{\frac{1{,}6 \cdot 10^6\ \text{N/m}}{1{,}6 \cdot 10^4\ \text{kg}}} \\ = \frac{12{,}5\ \text{m}}{2\pi}\sqrt{100\ \text{s}^{-2}} = \frac{125\ \text{m/s}}{2\pi} \end{gathered}'
    op: 'Dzielimy $125$ przez $2\pi \approx 6{,}283$ i przeliczamy wynik na $\text{km/h}$ (mnożąc przez $3{,}6$)'
    why: 'Okres własny wagonu wynosi tu $T_0 = 2\pi \cdot 0{,}10\ \text{s} \approx 0{,}628\ \text{s}$, więc w $0{,}628\ \text{s}$ pociąg musi przejechać dokładnie jedną szynę $12{,}5\ \text{m}$.'
final: 'v_{\text{rez}} \approx 19{,}9\ \text{m/s} \approx 71{,}6\ \text{km/h}'
result: 'Przy prędkości ok. $72\ \text{km/h}$ uderzenia o styki szyn trafiają dokładnie w okres własny resorów ($0{,}628\ \text{s}$), wywołując rezonans. Dlatego w rzeczywistych wagonach montuje się tłumiki (amortyzatory) i stosuje szyny bezstykowe.'
```

## Zadania do samodzielnej próby

```reveal
title: 'Zadanie 1: Energia całkowita oscylatora i wychylenie dla Eₖ = 3Eₚ'
prompt: 'Ciało o masie $m = 0{,}40\ \text{kg}$ wykonuje drgania harmoniczne bez tarcia z amplitudą $A = 5{,}0\ \text{cm}$ i okresem $T = 0{,}40\ \text{s}$ (przyjmij $\pi^2 \approx 9{,}87$). Oblicz: a) całkowitą energię mechaniczną drgań $E$, b) wychylenia $x$, przy których energia kinetyczna ciała jest trzykrotnie większa od jego energii potencjalnej ($E_k = 3 E_p$).'
hint: 'W podpunkcie a) użyj wzoru $E = \frac{1}{2}m\omega^2 A^2$ (gdzie $\omega = \frac{2\pi}{T}$). W podpunkcie b) wstaw $E_k = 3E_p$ do bilansu $E_k + E_p = E$, aby znaleźć stosunek $\frac{E_p}{E} = \frac{x^2}{A^2}$!'
idea: 'Wyznaczamy $\omega = \frac{2\pi}{T}$ i energię całkowitą $E = \frac{1}{2}m\omega^2 A^2$, a potem z warunku $4E_p = E$ znajdujemy $|x|$ bez potrzeby wyznaczania współczynnika $k$.'
parts:
  - label: 'a) Całkowita energia mechaniczna E'
    task: 'E = \;?'
    steps:
      - text: 'Wyznaczamy częstość kołową $\omega = \frac{2\pi}{T}$ i zapisujemy wzór na całkowitą energię oscylatora:'
        eq: '\omega = \frac{2\pi}{T}, \qquad E = \frac{1}{2} m \omega^2 A^2'
        op: 'Kontrolujemy jednostki i podstawiamy $T = 0{,}40\ \text{s}$, $m = 0{,}40\ \text{kg}$ oraz $A = 0{,}050\ \text{m}$'
        why: 'Mamy $\omega = \frac{2\pi}{0{,}40\ \text{s}} = 5\pi\ \text{rad/s}$, a jednostka energii to $\text{kg}\cdot\frac{1}{\text{s}^2}\cdot\text{m}^2 = \text{J}$.'
      - eq: '\begin{gathered} E = \frac{1}{2} \cdot 0{,}40\ \text{kg} \cdot (5\pi\ \text{rad/s})^2 \cdot (0{,}050\ \text{m})^2 \\ = 0{,}20 \cdot 25\pi^2 \cdot 0{,}0025\ \text{J} = 0{,}0125\pi^2\ \text{J} \end{gathered}'
        op: 'Wstawiamy $\pi^2 \approx 9{,}87$ i zaokrąglamy do trzech cyfr znaczących'
    final: 'E \approx 0{,}123\ \text{J}'
  - label: 'b) Wychylenia, przy których Eₖ = 3Eₚ'
    task: 'x = \;?'
    steps:
      - text: 'Wstawiamy warunek $E_k = 3E_p$ do zasady zachowania energii $E_k + E_p = E$:'
        eq: '3E_p + E_p = E \implies 4 E_p = E \implies E_p = \frac{1}{4} E'
        op: 'Rozpisujemy $E_p = \frac{1}{2}kx^2$ oraz $E = \frac{1}{2}kA^2$ i skracamy $\frac{1}{2}k > 0$'
        why: 'Stosunek energii potencjalnej do całkowitej zależy wyłącznie od kwadratu stosunku $\frac{x}{A}$.'
      - eq: 'x^2 = \frac{A^2}{4} \implies x = \pm\frac{A}{2}'
        op: 'Podstawiamy $A = 5{,}0\ \text{cm}$'
    final: 'x = \pm 2{,}5\ \text{cm}'
result: 'Całkowita energia oscylatora wynosi $E \approx 0{,}123\ \text{J}$, a warunek $E_k = 3E_p$ zachodzi dokładnie w połowie amplitudy ($x = \pm 2{,}5\ \text{cm}$).'
```

```reveal
title: 'Zadanie 2: Ubytek energii w drganiach tłumionych'
prompt: 'Klocek na sprężynie o współczynniku $k = 50\ \text{N/m}$ rozpoczął drgania ze spoczynku w skrajnym wychyleniu początkowym $A_1 = 10\ \text{cm}$. Wskutek oporów powietrza po dziesięciu pełnych drganiach skrajne wychylenie (w punkcie chwilowego zatrzymania) zmalało do $A_2 = 6{,}0\ \text{cm}$. Oblicz: a) jaką energię mechaniczną $Q$ układ rozproszył w postaci ciepła w trakcie tych dziesięciu drgań, b) jaki procent początkowej energii mechanicznej pozostał jeszcze w drganiach.'
hint: 'W punktach zwrotnych prędkość chwilowa wynosi zero ($E_k = 0$), więc cała energia mechaniczna ma postać potencjalną $E = \frac{1}{2}kA^2$ i zależy od **kwadratu** skrajnego wychylenia! Spadek amplitudy z $10\ \text{cm}$ do $6{,}0\ \text{cm}$ ($60\%$) oznacza spadek energii aż do $(0{,}60)^2 = 36\%$!'
idea: 'Obliczamy energie mechaniczne w obu punktach zwrotnych $E_1 = \frac{1}{2}kA_1^2$ i $E_2 = \frac{1}{2}kA_2^2$, a następnie ich różnicę $Q = E_1 - E_2$ oraz iloraz procentowy $\frac{E_2}{E_1}$.'
parts:
  - label: 'a) Energia rozproszona w ciepło Q'
    task: 'Q = E_1 - E_2'
    steps:
      - text: 'W obu punktach zwrotnych prędkość klocka wynosi zero, więc energia mechaniczna układu jest równa energii potencjalnej sprężystości:'
        eq: 'E_1 = \frac{1}{2} k A_1^2, \qquad E_2 = \frac{1}{2} k A_2^2, \qquad Q = E_1 - E_2'
        op: 'Zamieniamy wychylenia na metry ($A_1 = 0{,}10\ \text{m}$, $A_2 = 0{,}060\ \text{m}$) i podstawiamy dane'
        why: 'Jednostka energii to $\frac{\text{N}}{\text{m}}\cdot\text{m}^2 = \text{J}$.'
      - eq: '\begin{gathered} E_1 = \frac{1}{2} \cdot 50\ \text{N/m} \cdot (0{,}10\ \text{m})^2 = 0{,}250\ \text{J} \\ E_2 = \frac{1}{2} \cdot 50\ \text{N/m} \cdot (0{,}060\ \text{m})^2 = 0{,}090\ \text{J} \end{gathered}'
        op: 'Odejmujemy końcową energię mechaniczną od początkowej'
        why: 'Zgodnie z zasadą zachowania energii ubytek energii mechanicznej jest równy energii rozproszonej $Q$.'
      - eq: 'Q = 0{,}250\ \text{J} - 0{,}090\ \text{J}'
        op: 'Wykonujemy odejmowanie'
    final: 'Q = 0{,}160\ \text{J}'
  - label: 'b) Procent pozostałej energii mechanicznej'
    task: '\frac{E_2}{E_1} \cdot 100\% = \;?'
    steps:
      - text: 'Dzielimy energię końcową przez początkową (czynnik $\frac{1}{2}k$ skraca się):'
        eq: '\begin{gathered} \frac{E_2}{E_1} = \left(\frac{A_2}{A_1}\right)^2 = \left(\frac{6{,}0\ \text{cm}}{10\ \text{cm}}\right)^2 \\ = (0{,}60)^2 = 0{,}36 \end{gathered}'
        op: 'Wyrażamy wynik w procentach'
    final: '\frac{E_2}{E_1} = 36\% \quad (\text{rozproszono } 64\% \text{ energii})'
result: 'W czasie dziesięciu drgań układ rozproszył $Q = 0{,}160\ \text{J}$ ($64\%$ energii początkowej), mimo że amplituda spadła jedynie o $40\%$ – pozostało zaledwie $36\%$ początkowej energii drgań.'
```

```reveal
title: 'Zadanie 3: Częstotliwość rezonansowa huśtawki w parku'
prompt: 'Huśtawkę w parku o długości lin $l = 2{,}45\ \text{m}$ modelujemy jako wahadło matematyczne (małe kąty wychylenia, przyjmujemy $g = 9{,}80\ \text{m/s}^2$). Co jaki czas $T_{\text{wym}}$ i z jaką częstotliwością $f_{\text{wym}}$ trzeba delikatnie popychać siedzisko w skrajnym położeniu, aby wzbudzić rezonans mechaniczny?'
hint: 'Warunek rezonansu to $T_{\text{wym}} = T_0$ oraz $f_{\text{wym}} = f_0 = \frac{1}{T_0}$, gdzie okres własny huśtawki wyznaczamy ze wzoru wahadła matematycznego $T_0 = 2\pi\sqrt{\frac{l}{g}}$.'
idea: 'Obliczamy okres własny $T_0$ wahadła o długości $2{,}45\ \text{m}$, a następnie jego odwrotność $f_0$.'
steps:
  - text: 'Zapisujemy wzór na okres drgań własnych huśtawki traktowanej jako wahadło matematyczne:'
    eq: 'T_0 = 2\pi\sqrt{\frac{l}{g}}'
    op: 'Podstawiamy $l = 2{,}45\ \text{m}$ oraz $g = 9{,}80\ \text{m/s}^2$ i sprawdzamy jednostkę'
    why: 'Zauważamy, że $\frac{2{,}45}{9{,}80} = \frac{1}{4} = 0{,}250\ \text{s}^2$, co daje dokładny pierwiastek!'
  - eq: '\begin{gathered} T_0 = 2\pi\sqrt{\frac{2{,}45\ \text{m}}{9{,}80\ \text{m/s}^2}} \\ = 2\pi\sqrt{0{,}250\ \text{s}^2} = 2\pi \cdot 0{,}500\ \text{s} = \pi\ \text{s} \end{gathered}'
    op: 'Stosujemy warunek rezonansu $T_{\text{wym}} = T_0$ oraz $f_{\text{wym}} = \frac{1}{T_0}$'
    why: 'Popychanie raz na pełny okres zawsze w tej samej fazie przekazuje huśtawce energię w sposób optymalny.'
  - eq: 'T_{\text{wym}} = \pi\ \text{s} \approx 3{,}14\ \text{s}, \qquad f_{\text{wym}} = \frac{1}{\pi\ \text{s}}'
    op: 'Wykonujemy dzielenie $\frac{1}{3{,}1416}$'
final: 'T_{\text{wym}} \approx 3{,}14\ \text{s}, \qquad f_{\text{wym}} \approx 0{,}318\ \text{Hz}'
result: 'Aby wzbudzić rezonans huśtawki o długości lin $2{,}45\ \text{m}$, należy popychać ją raz na $3{,}14\ \text{s}$, czyli z częstotliwością ok. $0{,}318\ \text{Hz}$.'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: energia drgań, tłumienie i rezonans mechaniczny'
questions:
  - question: 'Jeśli przy niezmienionej sprężynie zwiększymy amplitudę drgań harmonicznych ciężarka **trzykrotnie** ($A'' = 3A$), to jak zmieni się całkowita energia mechaniczna drgań $E$?'
    options:
      - text: 'Pozostanie bez zmian, ponieważ energia jest zachowana.'
        feedback: 'Energia jest zachowana podczas drgań przy ustalonej amplitudzie, ale nadanie większej amplitudy początkowej wymaga dostarczenia większej energii!'
      - text: 'Wzrośnie $\sqrt{3}$ razy.'
        feedback: 'We wzorze $E = \frac{1}{2}kA^2$ amplituda występuje w kwadracie, nie pod pierwiastkiem.'
      - text: 'Wzrośnie trzykrotnie.'
        feedback: 'Trzykrotnie wzrośnie maksymalna siła ($F_{\max} = kA$) oraz maksymalna prędkość ($v_{\max} = \omega A$), lecz energia zależy od $A^2$!'
      - text: 'Wzrośnie dziewięciokrotnie.'
        correct: true
    explanation: |
      Całkowita energia oscylatora wynosi $E = \frac{1}{2}kA^2$. Po podstawieniu $A' = 3A$ otrzymujemy:

      $$
      E' = \frac{1}{2}k(3A)^2 = 9 \cdot \frac{1}{2}kA^2 = 9E
      $$
  - question: 'Klocek drga harmonicznie z częstotliwością $f = 4{,}0\ \text{Hz}$. Jaka jest częstotliwość $f_E$ zmian jego energii potencjalnej sprężystości $E_p(t)$?'
    options:
      - text: '$2{,}0\ \text{Hz}$'
        feedback: 'Podzielono częstotliwość przez $2$ zamiast pomnożyć! Energia potencjalna osiąga maksimum dwa razy w ciągu jednego pełnego okresu (zarówno w $+A$, jak i w $-A$).'
      - text: '$8{,}0\ \text{Hz}$'
        correct: true
      - text: '$4{,}0\ \text{Hz}$'
        feedback: 'Częstotliwość $4{,}0\ \text{Hz}$ ma położenie $x(t)$, ale $E_p(t) = \frac{1}{2}kx^2(t)$ ma ten sam szczyt przy $+A$ i przy $-A$, więc powtarza się dwa razy szybciej!'
      - text: '$16\ \text{Hz}$'
        feedback: 'Podniesiono częstotliwość do kwadratu zamiast pomnożyć przez $2$. Zależność wynosi $f_E = 2f$, a nie $f^2$.'
    explanation: |
      W trakcie jednego pełnego drgania klocka energia potencjalna przechodzi przez dwa maksima (w $+A$ i $-A$) oraz dwa zera (dwukrotne przejście przez $x = 0$). Zatem $T_E = \frac{T}{2}$ oraz $f_E = 2f = 2 \cdot 4{,}0\ \text{Hz} = 8{,}0\ \text{Hz}$.
  - question: 'Przy jakim wychyleniu $x$ drgającego harmonicznie oscylatora o amplitudzie $A$ jego energia kinetyczna $E_k$ jest dokładnie równa energii potencjalnej sprężystości $E_p$?'
    options:
      - text: '$x = \pm\frac{A}{2}$'
        feedback: 'Klasyczna pułapka! Przy $x = \pm\frac{A}{2}$ mamy $E_p = \frac{1}{4}E$, a $E_k = \frac{3}{4}E$ – energia kinetyczna jest aż trzy razy większa od potencjalnej!'
      - text: '$x = \pm\frac{A}{4}$'
        feedback: 'Przy $x = \pm\frac{A}{4}$ energia potencjalna stanowi zaledwie $\frac{1}{16}$ energii całkowitej.'
      - text: '$x = \pm\frac{A}{\sqrt{2}} \approx \pm 0{,}707 A$'
        correct: true
      - text: '$x = 0$'
        feedback: 'W położeniu równowagi $x = 0$ energia potencjalna wynosi $0$, a kinetyczna jest równa całej energii $E$.'
    explanation: |
      Warunek $E_k = E_p$ przy $E_k + E_p = E$ daje $E_p = \frac{1}{2}E$, czyli $\frac{1}{2}kx^2 = \frac{1}{2}\cdot\frac{1}{2}kA^2$, skąd $x^2 = \frac{A^2}{2}$ i $x = \pm\frac{A}{\sqrt{2}}$.
  - question: 'W doświadczeniu z wahadłami Bartona na jednym sznurku wisi ciężkie wahadło wymuszające o długości $l_{\text{wym}} = 60\ \text{cm}$ oraz cztery lekkie wahadła o długościach $40\ \text{cm}$, $60\ \text{cm}$, $80\ \text{cm}$ i $100\ \text{cm}$. Po rozkołysaniu wahadła ciężkiego wszystkie lekkie wahadła drgają, ale największą amplitudę osiąga wahadło $60\ \text{cm}$. Co się stanie z tą amplitudą, gdy do wahadła $60\ \text{cm}$ doczepimy lekkie papierowe skrzydełko silnie zwiększające opór powietrza?'
    options:
      - text: 'Amplituda ustalonych drgań wahadła $60\ \text{cm}$ wyraźnie zmaleje, ponieważ większe tłumienie obniża i poszerza szczyt krzywej rezonansowej.'
        correct: true
      - text: 'Amplituda wahadła $60\ \text{cm}$ pozostanie taka sama, ponieważ jego długość nici się nie zmieniła.'
        feedback: 'Długość wyznacza częstotliwość rezonansową, ale wysokość szczytu rezonansowego zależy krytycznie od tłumienia – im większe straty energii, tym niższa amplituda!'
      - text: 'Wahadło $60\ \text{cm}$ przestanie drgać całkowicie, a rezonans przeniesie się na wahadło $100\ \text{cm}$.'
        feedback: 'Rezonans nie przeniesie się na wahadło o innej długości, gdyż częstotliwość wymuszania nadal odpowiada $60\ \text{cm}$; spadnie jedynie wysokość maksimum.'
      - text: 'Amplituda wahadła $60\ \text{cm}$ wzrośnie, bo powietrze pomaga napędzać skrzydełko.'
        feedback: 'Opór powietrza zawsze przeciwdziała ruchowi i rozprasza energię drgań w ciepło, zmniejszając amplitudę.'
    explanation: |
      Zwiększenie oporu powietrza oznacza wzrost tłumienia drgań. Na krzywej rezonansowej $A(f_{\text{wym}})$ większe tłumienie zawsze obniża maksymalną amplitudę rezonansową i spłaszcza jej szczyt.
  - question: 'Dlaczego w układzie zawieszenia samochodu obok stalowych sprężyn (resorów) montuje się olejowe lub gazowe **amortyzatory**?'
    options:
      - text: 'Aby zwiększyć częstotliwość drgań własnych nadwozia podczas jazdy po wybojach.'
        feedback: 'Zadaniem amortyzatorów nie jest przyspieszenie kołysania, lecz jak najszybsze wygaszenie drgań!'
      - text: 'Aby wyeliminować tarcie w zawieszeniu i zachować energię mechaniczną drgań.'
        feedback: 'Jest dokładnie odwrotnie – gdyby zachować energię drgań, samochód po jednym wyboju podskakiwałby bez końca!'
      - text: 'Aby utrzymać ciężar samochodu w spoczynku, ponieważ sprężyny działają dopiero podczas jazdy.'
        feedback: 'Ciężar samochodu w spoczynku podtrzymują właśnie sprężyny (resory), a amortyzator stawia opór proporcjonalny do prędkości ruchu tłoka.'
      - text: 'Aby wprowadzić silne tłumienie, które zamienia energię drgań nadwozia na ciepło i zapobiega niebezpiecznemu rozkołysaniu (rezonansowi) na nierównościach.'
        correct: true
    explanation: |
      Sprężyny łagodzą uderzenia o nierówności, lecz bez tłumienia samochód kołysałby się długo po każdym wyboju i wpadałby w silny rezonans na powtarzających się nierównościach. Amortyzator rozprasza energię drgań w ciepło, szybko je wygaszając i silnie obniżając pik krzywej rezonansowej.
```

```callout
kind: podsumowanie
title: Podsumowanie – najkrótsza ściąga z lekcji
text: |
  - **Energia idealnego oscylatora harmonicznego:** $E_p(x) = \frac{1}{2}kx^2$, $E_k = \frac{1}{2}mv_x^2$, a ich suma $E = \frac{1}{2}kA^2 = \frac{1}{2}m\omega^2 A^2 = \frac{1}{2}mv_{\max}^2$ jest stała w czasie (dowód z $m\omega^2 = k$ i $\sin^2\varphi + \cos^2\varphi = 1$).
  - **Prędkość i podział energii:** $v_x(x) = \pm\omega\sqrt{A^2 - x^2}$. Równość $E_k = E_p$ zachodzi przy $x = \pm\frac{A}{\sqrt{2}} \approx \pm 0{,}707A$, natomiast w połowie amplitudy ($x = \pm\frac{A}{2}$) mamy $E_p = \frac{1}{4}E$ i $E_k = \frac{3}{4}E$.
  - **Wykresy energii:** $E_p(x)$ i $E_k(x)$ to dwie lustrzane parabole, a w funkcji czasu $E_p(t)$ i $E_k(t)$ zmieniają się dwa razy szybciej niż położenie ($T_E = \frac{T}{2}$, $f_E = 2f$).
  - **Drgania tłumione i zderzenia:** opory ruchu wykładniczo zmniejszają amplitudę, rozpraszając energię w ciepło $Q$; przy zderzeniu niesprężystym klocka ze sprężyną najpierw stosujemy zasadę zachowania pędu, a dopiero po zderzeniu zasadę zachowania energii!
  - **Rezonans mechaniczny:** zachodzi przy $f_{\text{wym}} = f_0$ (maksymalny przekaz energii z zewnątrz, jak w wahadłach Bartona); małe tłumienie daje wysoki i ostry szczyt krzywej rezonansowej, a duże tłumienie (np. amortyzatory) silnie go obniża.
```
