---
title: 'Rozchodzenie się fal, natężenie fali kulistej i ilościowy efekt Dopplera'
requirements: ["X.1", "X.2", "X.3", "X.12"]
minutes: 50
status: recenzja
goals:
  - wyjaśnisz pojęcia powierzchni falowej i promienia fali oraz powiążesz prędkość fali z jej długością i częstotliwością,
  - wyprowadzisz zależność natężenia i amplitudy fali kulistej od odległości od punktowego źródła izotropowego,
  - obliczysz częstotliwość fali dźwiękowej odbieranej przez obserwatora w ilościowym efekcie Dopplera,
  - wyznaczysz prędkość radialną odległych gwiazd i galaktyk z przesunięcia dopplerowskiego linii widmowych.
keywords:
  - powierzchnia falowa
  - promień fali
  - natężenie fali
  - fala kulista
  - prawo odwrotności kwadratu odległości
  - amplituda fali
  - efekt Dopplera
  - przesunięcie ku czerwieni
  - przesunięcie ku fioletowi
---

## Dlaczego w trzykrotnie większej odległości od punktowego źródła natężenie dźwięku maleje dziewięciokrotnie, a barwa światła gwiazdy zdradza jej prędkość?

Wyobraź sobie koncert plenerowy z dala od ścian i budynków. Jeśli odejdziesz od głośnika trzy razy dalej, Twoje ucho odbierze nie trzy razy, lecz aż **dziewięć razy mniej energii** na każdy metr kwadratowy błony bębenkowej – choć sama amplituda drgań cząsteczek powietrza zmaleje tylko trzykrotnie. Chwilę później ulicą obok przejeżdża karetka na sygnale: w momencie, gdy pojazd mija obserwatora, wysokość słyszanego dźwięku wyraźnie spada z wysokiego tonu na niski. Analogiczny efekt Dopplera, przeniesiony z fal dźwiękowych na fale elektromagnetyczne, pozwala astrofizykom zmierzyć prędkość gwiazd i galaktyk odległych o miliony lat świetlnych bez ruszania się z Ziemi!

W tej lekcji połączymy geometryczny obraz rozchodzenia się fal ze ścisłą księgowością energii. Pokażemy, dlaczego natężenie fali zależy od **kwadratu amplitudy**, wyprowadzimy prawo odwrotności kwadratu odległości dla fali kulistej, a następnie krok po kroku wyprowadzimy wzory ilościowego efektu Dopplera – zarówno dla dźwięku w powietrzu, jak i dla światła w próżni.

```recap
title: Zanim zaczniesz – przypomnij sobie podstawy fal i energię drgań
prompt: Jeśli chcesz odświeżyć pojęcie powierzchni falowej, jakościowy efekt Dopplera albo związek energii drgań z amplitudą, otwórz wybraną kartę.
tabs:
  - label: Powierzchnie falowe i promienie
    text: 'Powierzchnia falowa łączy punkty ośrodka drgające w tej samej fazie (np. grzbiet fali). Promienie fali wskazują kierunek biegu fali oraz przepływu energii i są zawsze prostopadłe do powierzchni falowych.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/powierzchnie-falowe-i-promienie
    linkLabel: Otwórz lekcję o powierzchniach falowych
  - label: Efekt Dopplera – intuicja
    text: 'Ruch źródła fali ściska grzbiety przed nim i rozciąga je za nim, zmieniając długość fali w ośrodku. Zbliżanie się źródła i obserwatora zawsze zwiększa odbieraną częstotliwość, a oddalanie ją zmniejsza.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/efekt-dopplera
    linkLabel: Otwórz lekcję o efekcie Dopplera
  - label: Energia drgań a kwadrat amplitudy
    text: 'Całkowita energia mechaniczna cząstki drgającej harmonicznie z amplitudą $A$ i częstością kołową $\omega$ wynosi $E = \frac{1}{2}kA^2 = \frac{1}{2}m\omega^2 A^2$, czyli jest wprost proporcjonalna do kwadratu amplitudy ($E \propto A^2$).'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/energia-drgan-tlumienie-i-rezonans
    linkLabel: Otwórz lekcję o energii w ruchu harmonicznym
  - label: Prędkość, długość i częstotliwość fali
    text: 'W czasie jednego okresu $T$ grzbiet fali przebywa drogę równą jednej długości fali $\lambda$, więc prędkość rozchodzenia się fali spełnia związek $v = \frac{\lambda}{T} = \lambda f$.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/fale-mechaniczne-i-elektromagnetyczne
    linkLabel: Otwórz lekcję o falach mechanicznych i EM
```

## Powierzchnie falowe, promienie i podstawowy związek falowy

Gdy w spokojną taflę wody uderza rytmicznie cienki pręcik, zaburzenie nie stoi w miejscu – rozbiega się na wszystkie strony z jednakową prędkością $v$. Punkty powierzchni wody leżące w tej samej odległości od źródła zostają wytrącone z równowagi w tej samej chwili i drgają dokładnie w tej samej fazie. Zbiór wszystkich punktów ośrodka, które w danej chwili mają jednakową fazę drgań (na przykład tworzą jeden wspólny grzbiet fali), nazywamy **powierzchnią falową**.

Kształt powierzchni falowych zależy od geometrii źródła i liczby wymiarów ośrodka:
- **Fala kolista** powstaje na dwuwymiarowej powierzchni cieczy wokół źródła punktowego – powierzchnie falowe (na płaszczyźnie mające postać linii czoła fali) są współśrodkowymi okręgami.
- **Fala kulista** rozchodzi się w trójwymiarowej, jednorodnej i izotropowej przestrzeni (o jednakowych własnościach w każdym kierunku) z małego, punktowego źródła – powierzchnie falowe są współśrodkowymi sferami (powierzchniami kul).
- **Fala płaska** powstaje np. od długiej drgającej listewki albo stanowi doskonałe przybliżenie niewielkiego wycinka fali kulistej w bardzo dużej odległości od źródła (tak jak światło Słońca docierające do Ziemi) – powierzchnie falowe są równoległymi płaszczyznami.

Kierunek rozchodzenia się fali oraz kierunek przenoszenia jej energii wyznaczają **promienie fali** – linie w każdym punkcie **prostopadłe** do powierzchni falowych. W fali kulistej promienie wybiegają promieniście na zewnątrz ze źródła (wzdłuż prostych przechodzących przez środek sfer), natomiast w fali płaskiej tworzą wiązkę prostych równoległych.

W każdym z tych przypadków odległość między dwiema sąsiednimi powierzchniami falowymi o tej samej fazie (np. dwoma kolejnymi grzbietami) to **długość fali $\lambda$**. Ponieważ w czasie jednego okresu $T = \frac{1}{f}$ źródło wysyła nowy grzbiet, a poprzedni grzbiet zdążył się w tym czasie oddalić o drogę $\lambda$, prędkość rozchodzenia się fali $v$ wynosi:

$$
v = \frac{\lambda}{T} = \lambda f
$$

```callout
kind: uwaga
title: Co zależy od źródła, a co od ośrodka?
text: |
  - **Częstotliwość $f$** (i okres $T = \frac{1}{f}$) fali zależy wyłącznie od **źródła** drgań. Ośrodek nie potrafi sam z siebie „dodawać” ani „usuwać” grzbietów fali!
  - **Prędkość fali mechanicznej $v$** zależy wyłącznie od **własności fizycznych ośrodka** (sprężystości, gęstości, temperatury – np. w powietrzu w temperaturze $15^\circ\text{C}$ wynosi ok. $340\ \text{m/s}$, w wodzie ok. $1480\ \text{m/s}$), a nie od częstotliwości ani od ruchu źródła.
  - **Długość fali $\lambda = \frac{v}{f}$** jest wielkością wynikową – zmienia się zarówno przy zmianie rytmu pracy źródła, jak i przy przejściu fali do innego ośrodka.
```

Prześledź powstawanie powierzchni falowych, promieni oraz zależność $\lambda = \frac{v}{f}$ w interaktywnej scenie na wodzie.

```scene
experiment: 'Sprawdź odległość między sąsiednimi frontami po zmianie częstotliwości. Co pozostaje stałe w tym samym ośrodku?'
model: fizyka/powierzchnie-falowe
title: Fala na wodzie z góry
caption: 'Jasne linie to grzbiety fali, cienkie – doliny. Limonkowe strzałki to promienie fali. Ruch jest zwolniony 10 razy; przycisk w scenie zatrzymuje i wznawia ruch.'
height: 460
params: { tryb: woda }
controls:
  - id: zrodlo
    label: Źródło
    type: choice
    options: [{ value: punkt, label: pręcik (punkt) }, { value: prosta, label: listewka (linia) }]
  - { id: czestotliwosc, label: Częstotliwość, type: slider, min: 6, max: 16, step: 1, value: 10, unit: Hz }
  - { id: promienie, label: Promienie, type: toggle, value: true }
steps:
  - title: Jedno stuknięcie
    text: 'Pręcik stuka w wodę jeden raz. Zaburzenie biegnie we wszystkie strony z tą samą prędkością, więc w każdej chwili tworzy okrąg. Wszystkie punkty tego okręgu fala osiągnęła w tej samej chwili – to **czoło fali**.'
    focus: powierzchnie
    state: { zrodlo: punkt, impuls: true, promienie: false, czestotliwosc: 10 }
  - title: Kierunek biegu fali
    text: 'Limonkowe strzałki pokazują, dokąd biegnie fala i dokąd płynie energia. To **promienie fali**. Każdy promień jest prostopadły do czoła fali.'
    focus: promienie
    state: { zrodlo: punkt, impuls: true, promienie: true, czestotliwosc: 10 }
  - title: Stukanie rytmiczne
    text: 'Pręcik stuka 10 razy na sekundę. Każde stuknięcie wysyła nowy grzbiet. Na wodzie widać rodzinę okręgów o wspólnym środku. Każdy okrąg łączy punkty, które drgają dokładnie tak samo – to **powierzchnie falowe**.'
    focus: powierzchnie
    state: { zrodlo: punkt, impuls: false, promienie: false, czestotliwosc: 10 }
  - title: Odstęp to długość fali
    text: 'Odległość między sąsiednimi grzbietami to **długość fali** $\lambda$. Przy 10 Hz wynosi 2,4 cm. Fala przesuwa się o $\lambda$ w czasie jednego stuknięcia.'
    focus: dlugosc-fali
    state: { zrodlo: punkt, impuls: false, promienie: true, czestotliwosc: 10 }
  - title: Częściej – gęściej
    text: 'Pręcik stuka 16 razy na sekundę. Prędkość fali się nie zmienia – zależy od wody, nie od pręcika. Grzbiety wysyłane częściej leżą więc bliżej siebie: $\lambda = \frac{v}{f}$.'
    focus: dlugosc-fali
    state: { zrodlo: punkt, impuls: false, promienie: true, czestotliwosc: 16 }
  - title: Listewka – fala płaska
    text: 'Zamiast pręcika w wodę uderza długa listewka. Grzbiety są proste i równoległe, a promienie to równoległe strzałki. To **fala płaska**.'
    focus: powierzchnie
    state: { zrodlo: prosta, impuls: false, promienie: true, czestotliwosc: 10 }
  - title: Twoja kolej
    text: 'Wróć do pręcika. Zmieniaj częstotliwość i sprawdź, że iloczyn $\lambda \cdot f$ za każdym razem daje tę samą prędkość.'
    state: { zrodlo: punkt, impuls: false, promienie: true, czestotliwosc: 8 }
parts:
  - id: zrodlo
    name: Źródło fali
    text: 'Pręcik albo listewka, która rytmicznie uderza w wodę. Częstotliwość fali to częstotliwość uderzeń.'
  - id: powierzchnie
    name: Powierzchnie falowe
    text: 'Linie łączące punkty, które drgają tak samo, na przykład wszystkie punkty jednego grzbietu. Na wodzie są to okręgi albo proste.'
  - id: promienie
    name: Promienie fali
    text: 'Pokazują kierunek rozchodzenia się fali i przenoszenia energii. Są zawsze prostopadłe do powierzchni falowych.'
  - id: dlugosc-fali
    name: Długość fali
    text: 'Odległość między sąsiednimi powierzchniami falowymi tego samego rodzaju, na przykład między dwoma grzbietami.'
```

## Natężenie fali, kwadrat amplitudy i prawo odwrotności kwadratu odległości

Fala nie przenosi materii na duże odległości – przenosi **energię**. Wyobraź sobie niewielką kwadratową ramkę o polu powierzchni $S$, ustawioną dokładnie prostopadle do promieni biegnącej fali (np. fali dźwiękowej lub świetlnej). Jeśli przez tę ramkę przepływa w czasie $t$ energia $E$, to moc fali padającej na ramkę wynosi $P = \frac{E}{t}$. Aby porównywać „siłę” fali w różnych punktach przestrzeni niezależnie od rozmiaru użytego detektora (błony bębenkowej, mikrofonu, panelu słonecznego), dzielimy tę moc przez pole powierzchni $S$.

```callout
kind: definicja
title: Natężenie fali I
text: |
  **Natężenie fali $I$** jest równe stosunkowi średniej energii $E$, jaką fala przenosi w czasie $t$ przez powierzchnię o polu $S$ ustawioną **prostopadle** do kierunku rozchodzenia się fali, do iloczynu pola tej powierzchni i czasu (czyli jest to średnia moc fali $P = \frac{E}{t}$ przypadająca na jednostkę pola powierzchni prostopadłej do promieni fali):

  $$
  I = \frac{E}{S \cdot t} = \frac{P}{S}
  $$

  Jednostką natężenia fali w układzie SI jest wat na metr kwadratowy:

  $$
  [I] = \frac{\text{J}}{\text{m}^2 \cdot \text{s}} = \frac{\text{W}}{\text{m}^2}
  $$
```

### Dlaczego natężenie fali jest proporcjonalne do kwadratu amplitudy?

Wyznaczmy energię niesioną przez płaską falę harmoniczną o częstotliwości $f$ (częstości kołowej $\omega = 2\pi f$), amplitudzie drgań cząstek $A$ i prędkości rozchodzenia się $v$ w jednorodnym ośrodku sprężystym o gęstości $\rho$. W czasie $t$ czoło fali pokonuje drogę $l = v t$, więc przez prostopadłe okienko o polu $S$ przepływa energia zgromadzona w prostopadłościanie ośrodka o objętości $V = S \cdot v t$ i masie $m = \rho V = \rho S v t$. Ponieważ każdy mały element tego ośrodka drga harmonicznie z amplitudą $A$ i częstością $\omega$, suma średniej energii kinetycznej ruchu cząstek oraz średniej energii potencjalnej odkształcenia sprężystego w tej objętości wynosi dokładnie:

$$
E = \frac{1}{2} m \omega^2 A^2 = \frac{1}{2} (\rho S v t)(2\pi f)^2 A^2 = 2\pi^2 \rho v f^2 A^2 \cdot S t
$$

Dzieląc energię $E$ przez iloczyn $S \cdot t$, otrzymujemy jawny wzór na natężenie fali mechanicznej:

$$
I = \frac{E}{S \cdot t} = \frac{1}{2}\rho v \omega^2 A^2 = 2\pi^2 \rho v f^2 A^2
$$

Przy ustalonej częstotliwości $f$ oraz stałych własnościach ośrodka (gęstości $\rho$ i prędkości fali $v$) natężenie fali zależy wyłącznie od **kwadratu amplitudy** (ta sama proporcjonalność zachodzi również dla fal elektromagnetycznych względem kwadratu amplitudy pola elektrycznego):

$$
I \propto A^2 \implies \frac{I_2}{I_1} = \left(\frac{A_2}{A_1}\right)^2
$$

Dwukrotne zwiększenie amplitudy drgań cząstek powietrza wymaga czterokrotnie większej energii drgań w każdej jednostce objętości ośrodka, a więc skutkuje **czterokrotnym wzrostem natężenia fali**.

### Fala kulista: jak maleją natężenie i amplituda wraz z odległością?

Rozważmy teraz wyidealizowany model: **punktowe źródło izotropowe** (wysyłające falę równomiernie we wszystkich kierunkach przestrzeni) o stałej mocy $P$, umieszczone w jednorodnym ośrodku **bez tłumienia** (energia fali nie zamienia się po drodze w ciepło i nie napotyka przeszkód odbijających).

```recap
title: Narzędzie matematyczne – pole powierzchni kuli i skalowanie pól
prompt: Do wyprowadzenia wzoru na natężenie fali kulistej potrzebujemy pola powierzchni sfery o promieniu r oraz reguły skalowania pól w skali k².
tabs:
  - label: Pole powierzchni kuli
    text: 'Pole powierzchni kuli (sfery) o promieniu $r$ wyraża się wzorem $S = 4\pi r^2$. Gdy promień rośnie $k$-krotnie, pole powierzchni rośnie $k^2$-krotnie.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/walec-stozek-i-kula
    linkLabel: Otwórz lekcję o kuli i bryłach obrotowych
  - label: Skalowanie pól (k²)
    text: 'Stosunek pól figur lub powierzchni podobnych równa się kwadratowi skali podobieństwa: $\frac{S_2}{S_1} = \left(\frac{r_2}{r_1}\right)^2$.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/skalowanie-obwodow-pol-i-objetosci
    linkLabel: Otwórz lekcję o skali k, k² i k³
```

Ponieważ zakładamy brak tłumienia i odbić, z zasady zachowania energii wynika, że **cała moc $P$** wyemitowana przez punktowe źródło izotropowe przechodzi prostopadle przez dowolną wyobrażoną sferę otaczającą źródło w odległości $r$. Podstawiając pole powierzchni sfery $S = 4\pi r^2$ do definicji natężenia $I = \frac{P}{S}$, otrzymujemy **prawo odwrotności kwadratu odległości dla fali kulistej**:

$$
I(r) = \frac{P}{4\pi r^2} \propto \frac{1}{r^2}
$$

Dla dwóch punktów odległych od tego samego punktowego źródła odpowiednio o $r_1$ i $r_2$ zachodzi proporcja:

$$
\frac{I_2}{I_1} = \left(\frac{r_1}{r_2}\right)^2
$$

A co dzieje się z **amplitudą drgań $A(r)$** w miarę oddalania się od źródła w tym samym jednorodnym ośrodku? Zestawmy obie ustalone wcześniej proporcjonalności: z jednej strony $I \propto A^2$, a z drugiej $I \propto \frac{1}{r^2}$. Z porównania tych dwóch zależności otrzymujemy proporcjonalność kwadratów $A^2 \propto \frac{1}{r^2}$, a po spierwiastkowaniu obu stron (ponieważ amplituda $A > 0$ oraz odległość $r > 0$):

$$
A(r) \propto \frac{1}{r} \implies \frac{A_2}{A_1} = \frac{r_1}{r_2}
$$

```callout
kind: zapamietaj
title: 'Kluczowa różnica: natężenie maleje jak 1/r², a amplituda jak 1/r!'
text: |
  Dla punktowego źródła izotropowego w jednorodnym ośrodku bez tłumienia, jeśli odległość od źródła wzrośnie **$n$-krotnie** ($r_2 = n \cdot r_1$):
  - powierzchnia sfery rośnie **$n^2$-krotnie**,
  - natężenie fali $I$ maleje **$n^2$-krotnie** ($I_2 = \frac{I_1}{n^2}$),
  - amplituda fali $A$ maleje tylko **$n$-krotnie** ($A_2 = \frac{A_1}{n}$).

  Na przykład w odległości $3\times$ większej od źródła natężenie fali spada **$9$-krotnie**, natomiast amplituda drgań ośrodka spada **$3$-krotnie**!
```

## Ilościowy efekt Dopplera dla fal dźwiękowych

Przejdźmy do słynnej zmiany wysokości dźwięku nadjeżdżającej karetki. Aby nigdy nie pomylić znaków we wzorze Dopplera, wyprowadzimy go osobno dla ruchu źródła i ruchu obserwatora – w oparciu o czystą kinematykę grzbietów fali. Przyjmujemy trzy jawne założenia modelu:
1. Ośrodek (powietrze) spoczywa względem Ziemi (**brak wiatru**), a wartości prędkości źródła $v_{\text{źr}}$ i obserwatora $v_{\text{obs}}$ mierzymy względem nieruchomego ośrodka.
2. Ruch odbywa się wzdłuż prostej łączącej źródło z obserwatorem.
3. Wartości prędkości źródła i obserwatora są mniejsze od prędkości dźwięku w powietrzu ($v_{\text{źr}} < v$ oraz $v_{\text{obs}} < v$).

### Przypadek 1: Porusza się źródło, obserwator spoczywa względem powietrza

Załóżmy, że syrena emituje falę o częstotliwości $f$ (okresie $T = \frac{1}{f}$) i zbliża się do nieruchomego obserwatora z prędkością $v_{\text{źr}} < v$.
1. W chwili $t = 0$ syrena wysyła pierwszy grzbiet fali. Grzbiet ten biegnie w powietrzu ze stałą prędkością dźwięku $v$, która **nie zależy od ruchu karetki**.
2. Po czasie jednego okresu $T$ pierwszy grzbiet przebył drogę $v T$. W tym samym czasie karetka podjechała w jego stronę na odległość $v_{\text{źr}} T$ i właśnie w tym miejscu wysyła drugi grzbiet.
3. Odległość między kolejnymi grzbietami przed karetką – czyli nowa, skrócona długość fali $\lambda'$ – wynosi więc:

$$
\lambda' = v T - v_{\text{źr}} T = (v - v_{\text{źr}}) T = \frac{v - v_{\text{źr}}}{f}
$$

4. Do nieruchomego obserwatora grzbiety nadbiegają ze stałą prędkością dźwięku $v$ w odstępach $\lambda'$, zatem odbierana częstotliwość wynosi:

$$
f' = \frac{v}{\lambda'} = \frac{v}{\frac{v - v_{\text{źr}}}{f}} = f \frac{v}{v - v_{\text{źr}}}
$$

Gdy źródło **oddala się** od obserwatora, w czasie $T$ odjeżdża w przeciwną stronę o $v_{\text{źr}} T$, więc odstęp między grzbietami rośnie do $\lambda' = (v + v_{\text{źr}})T$, a odbierana częstotliwość maleje:

$$
f' = f \frac{v}{v + v_{\text{źr}}}
$$

### Przypadek 2: Źródło spoczywa, porusza się obserwator względem powietrza

Teraz syrena stoi w miejscu, więc w powietrzu rozchodzą się równe grzbiety w niezmienionej odległości $\lambda = \frac{v}{f}$. Jeśli obserwator biegnie **w stronę źródła** z prędkością $v_{\text{obs}}$, to względem obserwatora grzbiety fali nadbiegają z większą prędkością względną $v_{\text{wzgl}} = v + v_{\text{obs}}$. Obserwator mija więc więcej grzbietów w ciągu sekundy:

$$
f' = \frac{v_{\text{wzgl}}}{\lambda} = \frac{v + v_{\text{obs}}}{v / f} = f \frac{v + v_{\text{obs}}}{v}
$$

Gdy obserwator **oddala się** od źródła (z prędkością $v_{\text{obs}} < v$), grzbiety doganiają obserwatora wolniej ($v_{\text{wzgl}} = v - v_{\text{obs}}$), więc odbierana częstotliwość wynosi $f' = f \frac{v - v_{\text{obs}}}{v}$.

### Ogólny wzór Dopplera dla dźwięku i intuicyjna reguła znaków

Łącząc oba efekty (gdy źródło wysyła w nieruchome powietrze falę o skróconej lub wydłużonej długości $\lambda' = \frac{v \mp v_{\text{źr}}}{f}$, a obserwator przecina jej grzbiety z prędkością względną $v \pm v_{\text{obs}}$), otrzymujemy **ogólny wzór na efekt Dopplera dla fal mechanicznych w spoczywającym ośrodku**:

$$
f' = f \frac{v \pm v_{\text{obs}}}{v \mp v_{\text{źr}}}
$$

Znaki w liczniku i w mianowniku dobieramy **niezależnie dla obserwatora i dla źródła** (znaki górne odpowiadają ruchowi danego ciała w stronę drugiego, a znaki dolne – ruchowi w stronę przeciwną).

```callout
kind: zapamietaj
title: Żelazna reguła znaków w efekcie Dopplera – zero zgadywania!
text: |
  Nie ucz się na pamięć, który znak jest „górny”, a który „dolny”. Zamiast tego oceniaj osobno ruch obserwatora i ruch źródła według fizycznej zasady:
  - **Ruch ku sobie (zbliżanie)** zawsze **ZWIĘKSZA** odbieraną częstotliwość $f'$:
    - gdy obserwator porusza się w stronę źródła, zwiększa **licznik**: $v + v_{\text{obs}}$,
    - gdy źródło porusza się w stronę obserwatora, zmniejsza **mianownik**: $v - v_{\text{źr}}$.
  - **Ruch od siebie (oddalanie)** zawsze **ZMNIEJSZA** odbieraną częstotliwość $f'$:
    - gdy obserwator oddala się od źródła, zmniejsza **licznik**: $v - v_{\text{obs}}$,
    - gdy źródło oddala się od obserwatora, zwiększa **mianownik**: $v + v_{\text{źr}}$.

  *(Przykład pościgu: gdy radiowóz goni uciekający samochód, źródło zbliża się do obserwatora $\to$ w mianowniku $v - v_{\text{źr}}$, a obserwator ucieka od źródła $\to$ w liczniku $v - v_{\text{obs}}$).*

  **Przybliżenie małych prędkości ($v_{\text{źr}}, v_{\text{obs}} \ll v$):** dla ruchomego źródła możemy pomnożyć licznik i mianownik ułamka $\frac{1}{1 \mp v_{\text{źr}}/v}$ przez $\left(1 \pm \frac{v_{\text{źr}}}{v}\right)$, uzyskując ze wzoru skróconego mnożenia $\frac{1 \pm v_{\text{źr}}/v}{1 - (v_{\text{źr}}/v)^2} \approx 1 \pm \frac{v_{\text{źr}}}{v}$ (gdyż kwadrat bardzo małego ułamka $\frac{v_{\text{źr}}}{v} \ll 1$ jest zaniedbywalnie mały wobec jedynki). Wówczas różnica między ruchem źródła a ruchem obserwatora zanika i względna zmiana częstotliwości zależy wyłącznie od prędkości względnej $v_{\text{wzgl}}$ obu ciał wzdłuż łączącej je prostej:

  $$
  \frac{\Delta f}{f} = \frac{f' - f}{f} \approx \pm\frac{v_{\text{wzgl}}}{v}
  $$

  (znak $+$ przy wzajemnym zbliżaniu, znak $-$ przy wzajemnym oddalaniu).
```

Zobacz w symulacji, jak ruch karetki fizycznie ściska grzbiety przed nią i rozciąga je za nią, podczas gdy prędkość samych okręgów dźwiękowych pozostaje niezmienna.

```scene
experiment: 'Porównaj odstępy między frontami przed i za źródłem. Gdzie nieruchomy obserwator zliczy więcej frontów w ciągu sekundy?'
model: fizyka/efekt-dopplera
title: Skąd zmiana tonu?
caption: 'Widok z góry, ruch bardzo zwolniony. Okręgi to grzbiety fali dźwiękowej (zagęszczenia powietrza). Odczyty u góry pokazują częstotliwość, którą słyszą nieruchomi obserwatorzy na linii ruchu karetki.'
height: 460
params: { rodzaj: dzwiek }
controls:
  - { id: predkosc, label: Prędkość karetki, type: slider, min: 0, max: 240, step: 10, value: 100, unit: m/s }
  - { id: slady, label: Miejsca wysłania grzbietów, type: toggle, value: false }
steps:
  - title: Karetka stoi
    text: 'Syrena wysyła 680 grzbietów na sekundę. Okręgi mają wspólny środek i są równo rozstawione. Do A i do B dociera tyle samo grzbietów na sekundę – A i B słyszą 680 Hz.'
    focus: grzbiety
    state: { predkosc: 0, slady: false }
  - title: Karetka rusza
    text: 'Każdy grzbiet rozchodzi się z miejsca, w którym karetka była w chwili jego wysłania. Limonkowe kropki pokazują te miejsca – przesuwają się razem z karetką.'
    focus: slady
    state: { predkosc: 100, slady: true }
  - title: Przed karetką gęściej
    text: 'Zanim karetka wyśle następny grzbiet, sama podjedzie za poprzednim. Przed karetką grzbiety leżą bliżej siebie – długość fali jest mniejsza. Do B dociera więcej grzbietów na sekundę, więc B słyszy wyższy ton.'
    focus: obserwator-b
    state: { predkosc: 100, slady: false }
  - title: Za karetką rzadziej
    text: 'Za karetką grzbiety są rozciągnięte – długość fali jest większa. Do A dociera mniej grzbietów na sekundę: A słyszy niższy ton.'
    focus: obserwator-a
    state: { predkosc: 100, slady: false }
  - title: Prędkość dźwięku się nie zmienia
    text: 'Okręgi rosną tak samo szybko we wszystkie strony. Dźwięk biegnie w powietrzu z prędkością 340 m/s niezależnie od tego, czy karetka jedzie. Ruch źródła zmienia odstępy między grzbietami, a nie ich prędkość.'
    focus: grzbiety
    state: { predkosc: 100, slady: true }
  - title: Twoja kolej
    text: 'Zwiększaj prędkość karetki. Co dzieje się z grzbietami przed nią, gdy jej prędkość zbliża się do prędkości dźwięku?'
    state: { predkosc: 160, slady: false }
parts:
  - id: zrodlo
    name: Karetka – źródło dźwięku
    text: 'Syrena wysyła stale 680 grzbietów na sekundę. Kierowca, który jedzie razem z nią, słyszy właśnie 680 Hz.'
  - id: grzbiety
    name: Grzbiety fali
    text: 'Każdy okrąg to jedno zagęszczenie powietrza. Rośnie z prędkością dźwięku, ze środkiem tam, gdzie został wysłany.'
  - id: slady
    name: Miejsca wysłania grzbietów
    text: 'Środki kolejnych okręgów. Leżą na drodze karetki, co tyle metrów, ile karetka przejedzie w czasie jednego drgania syreny.'
  - id: obserwator-a
    name: Obserwator A (z tyłu)
    text: 'Karetka się od niego oddala. Grzbiety są rozciągnięte – słyszy niższy ton.'
  - id: obserwator-b
    name: Obserwator B (z przodu)
    text: 'Karetka się do niego zbliża. Grzbiety są ściśnięte – słyszy wyższy ton.'
```

**Sprawdź na modelu.** Porównaj odległości między grzbietami przed źródłem i za nim. Czy do wyjaśnienia zmiany tonu trzeba zmieniać prędkość dźwięku w powietrzu?

## Efekt Dopplera dla fal elektromagnetycznych: gwiazdy, galaktyki i radary

Fale elektromagnetyczne (światło, fale radiowe, mikrofale) rozchodzą się w próżni z prędkością $c = 3{,}00 \cdot 10^8\ \text{m/s}$ i **nie potrzebują żadnego ośrodka materialnego**. Zgodnie ze szczególną teorią względności nie istnieje wyróżniony „eter” spoczynkowy – w efekcie Dopplera dla światła w próżni liczy się wyłącznie **prędkość względna $v$** oddalania lub zbliżania źródła i obserwatora wzdłuż linii widzenia (tzw. prędkość radialna).

Gdy wartość prędkości radialnej $v$ jest znacznie mniejsza od prędkości światła w próżni ($v \ll c$, przybliżenie nierelatywistyczne), zmiany częstotliwości $\Delta f = f' - f_0$ oraz długości fali $\Delta \lambda = \lambda' - \lambda_0$ względem wartości laboratoryjnych ($f_0$, $\lambda_0$ w układzie spoczynkowym źródła) mają taką samą względną wielkość:

$$
\frac{|\Delta f|}{f_0} \approx \frac{|\Delta \lambda|}{\lambda_0} \approx \frac{v}{c} \qquad (\text{dla } v \ll c)
$$

Skąd biorą się **przeciwne znaki** zmian $\Delta f$ oraz $\Delta \lambda$? W próżni iloczyn $\lambda' f' = \lambda_0 f_0 = c$ jest stały, więc $\frac{\lambda'}{\lambda_0} = \frac{f_0}{f'} = \frac{1}{1 + \Delta f / f_0} \approx 1 - \frac{\Delta f}{f_0}$ (dla $|\Delta f| \ll f_0$), czyli $\frac{\Delta \lambda}{\lambda_0} \approx -\frac{\Delta f}{f_0}$:
- **Źródło i obserwator oddalają się od siebie:** odbierana częstotliwość maleje ($\frac{\Delta f}{f_0} \approx -\frac{v}{c} < 0$), natomiast długość fali **rośnie** ($\frac{\Delta \lambda}{\lambda_0} \approx +\frac{v}{c} > 0$). W widmie światła widzialnego linie widmowe przesuwają się w stronę dłuższych fal (czerwieni) – zjawisko takie nazywamy **przesunięciem ku czerwieni** (ang. *redshift*).
- **Źródło i obserwator zbliżają się do siebie:** odbierana częstotliwość rośnie ($\frac{\Delta f}{f_0} \approx +\frac{v}{c} > 0$), natomiast długość fali **maleje** ($\frac{\Delta \lambda}{\lambda_0} \approx -\frac{v}{c} < 0$). Linie widmowe przesuwają się w stronę krótszych fal – zjawisko takie nazywamy **przesunięciem ku fioletowi** (ang. *blueshift*).

Efekt Dopplera dla fal elektromagnetycznych (oraz ultradźwięków) jest jednym z najpotężniejszych narzędzi współczesnej nauki i techniki:
- w **astrofizyce** pozwala mierzyć prędkości radialne gwiazd, rotację galaktyk, odkrywać planety pozasłoneczne (przez mikroskopijne kołysanie gwiazdy macierzystej wywołane przyciąganiem planety) oraz badać rozszerzanie się Wszechświata na podstawie przesunięcia ku czerwieni dalekich galaktyk,
- w **radarach drogowych i meteorologicznych** mikrofale odbite od jadącego pojazdu lub kropel deszczu wracają do anteny z przesuniętą częstotliwością (zachodzi tu dwukrotny efekt Dopplera: przy odbiorze fali przez ruchomy obiekt i przy jej ponownym wypromieniowaniu po odbiciu, więc $\frac{|\Delta f|}{f_0} \approx \frac{2v}{c}$),
- w **medycynie** ultrasonografia dopplerowska (USG Dopplera) wykorzystuje analogiczne odbicie fal ultradźwiękowych od płynących krwinek czerwonych do nieinwazyjnego pomiaru prędkości przepływu krwi w tętnicach i żyłach.

```recap
title: Narzędzie matematyczne – przekształcanie wzorów z ułamkami i równania wymierne
prompt: 'W zadaniach z natężenia fali i efektu Dopplera często szukamy zmiennej stojącej w mianowniku (np. odległości $r$ lub prędkości źródła $v_{\text{źr}}$). Przypomnij sobie bezpieczne przekształcenia ułamków.'
tabs:
  - label: Kolejność działań i ułamki
    text: 'W wyrażeniu typu $\frac{v}{v - v_{\text{źr}}}$ nie wolno skracać samej litery $v$ z licznika i mianownika, ponieważ w mianowniku stoi różnica! Najpierw mnożymy obie strony równania przez cały mianownik $(v - v_{\text{źr}})$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: Otwórz lekcję o nawiasach i ułamkach
  - label: Równania wymierne i mnożenie na krzyż
    text: 'Równanie postaci $\frac{a}{b} = \frac{c}{d}$ (dla $b \neq 0, d \neq 0$) zamieniamy na równość iloczynów $a \cdot d = b \cdot c$, a następnie porządkujemy wyrazy z szukaną niewiadomą po jednej stronie.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Otwórz lekcję o równaniach wymiernych
```

## Przykłady rozwiązane krok po kroku

Przeanalizuj trzy klasyczne zadania obliczeniowe: porównanie natężenia i amplitudy fali kulistej, efekt Dopplera dla poruszającej się karetki oraz wyznaczenie prędkości radialnej gwiazdy z widma wodoru.

```derivation
prediction:
  question: 'Dwa razy dalej od punktowego źródła w jednorodnym ośrodku bez strat mierzysz amplitudę fali kulistej. Jak się zmieni?'
  choices:
    - label: 'Zmaleje dwukrotnie'
      correct: true
      feedback: 'Moc rozkłada się na czterokrotnie większą powierzchnię. Natężenie spada do ćwierci, ale amplituda jest proporcjonalna do pierwiastka z natężenia.'
    - label: 'Zmaleje czterokrotnie'
      correct: false
      feedback: 'Tyle razy maleje natężenie. Odtwórz drugi krok z zależności $I\propto A^2$.'
title: 'Przykład 1: Natężenie i amplituda fali kulistej w odległości 5 m i 20 m od głośnika'
intro: 'Punktowy, izotropowy głośnik umieszczony na otwartej przestrzeni wysyła falę dźwiękową o stałej mocy akustycznej $P = 0{,}400\ \text{W}$. Pomijamy tłumienie dźwięku w powietrzu i odbicia od podłoża. Oblicz: a) natężenie fali dźwiękowej $I_1$ w odległości $r_1 = 5{,}00\ \text{m}$ od głośnika, b) natężenie fali $I_2$ w odległości $r_2 = 20{,}0\ \text{m}$ od głośnika oraz stosunek $\frac{I_2}{I_1}$, c) ile razy zmieni się amplituda drgań cząsteczek powietrza przy przejściu z $r_1$ do $r_2$.'
idea: 'Dla fali kulistej bez tłumienia cała moc $P$ rozkłada się na sferze o polu $S = 4\pi r^2$, więc $I = \frac{P}{4\pi r^2}$. Do porównania obu odległości wykorzystujemy proporcje $I \propto \frac{1}{r^2}$ oraz $A \propto \frac{1}{r}$.'
parts:
  - label: 'a) Natężenie fali I₁ w odległości r₁ = 5,00 m'
    task: 'I_1 = \;?'
    steps:
      - text: 'Zapisujemy wzór na natężenie fali kulistej emitowanej przez punktowe źródło izotropowe bez tłumienia:'
        eq: 'I_1 = \frac{P}{S_1} = \frac{P}{4\pi r_1^2}'
        op: 'Sprawdzamy jednostki SI i podstawiamy $P = 0{,}400\ \text{W}$ oraz $r_1 = 5{,}00\ \text{m}$'
        why: 'Jednostką wyniku jest $\frac{\text{W}}{\text{m}^2}$, czyli dokładnie jednostka natężenia fali.'
      - eq: '\begin{gathered} I_1 = \frac{0{,}400\ \text{W}}{4\pi \cdot (5{,}00\ \text{m})^2} \\ = \frac{0{,}400\ \text{W}}{100\pi\ \text{m}^2} \approx \frac{0{,}400\ \text{W}}{314{,}2\ \text{m}^2} \end{gathered}'
        op: 'Wykonujemy dzielenie i zapisujemy wynik z trzema cyframi znaczącymi w notacji naukowej'
        why: 'Wszystkie dane wejściowe ($0{,}400\ \text{W}$ i $5{,}00\ \text{m}$) podano z dokładnością do trzech cyfr znaczących.'
    final: 'I_1 \approx 1{,}27 \cdot 10^{-3}\ \text{W/m}^2'
  - label: 'b) Natężenie I₂ w odległości r₂ = 20,0 m i stosunek natężeń'
    task: '\frac{I_2}{I_1},\ I_2 = \;?'
    steps:
      - text: 'Dzielimy stronami wzory $I_2 = \frac{P}{4\pi r_2^2}$ oraz $I_1 = \frac{P}{4\pi r_1^2}$, dzięki czemu stały czynnik $\frac{P}{4\pi}$ się skraca:'
        eq: '\frac{I_2}{I_1} = \left(\frac{r_1}{r_2}\right)^2'
        op: 'Podstawiamy $r_1 = 5{,}00\ \text{m}$ oraz $r_2 = 20{,}0\ \text{m}$'
        why: 'Odległość wzrosła $4$-krotnie, więc pole sfery wzrosło $4^2 = 16$-krotnie.'
      - eq: '\frac{I_2}{I_1} = \left(\frac{5{,}00\ \text{m}}{20{,}0\ \text{m}}\right)^2 = \left(\frac{1}{4}\right)^2 = \frac{1}{16}'
        op: 'Obliczamy $I_2 = \frac{I_1}{16}$, używając niezaokrąglonej wartości pośredniej $I_1 \approx 1{,}2732 \cdot 10^{-3}\ \text{W/m}^2$'
        why: 'Korzystanie z pełnej dokładności na etapie pośrednim chroni przed narastaniem błędu zaokrąglenia.'
      - eq: 'I_2 = \frac{1{,}2732 \cdot 10^{-3}\ \text{W/m}^2}{16}'
        op: 'Wykonujemy dzielenie i zaokrąglamy do trzech cyfr znaczących'
        why: 'Czterokrotnie większa odległość oznacza rozłożenie tej samej mocy na $4^2 = 16$ razy większej powierzchni. Po podzieleniu przez 16 dostajemy około $0{,}0796 \cdot 10^{-3} = 7{,}96 \cdot 10^{-5}\ \text{W/m}^2$. Zmienia się zarówno wykładnik, jak i liczba przed potęgą dziesięciu.'
    final: '\frac{I_2}{I_1} = \frac{1}{16}, \qquad I_2 \approx 7{,}96 \cdot 10^{-5}\ \text{W/m}^2'
  - label: 'c) Zmiana amplitudy drgań cząsteczek powietrza'
    task: '\frac{A_2}{A_1} = \;?'
    steps:
      - text: 'Ponieważ w tym samym ośrodku przy stałej częstotliwości natężenie jest proporcjonalne do kwadratu amplitudy ($I \propto A^2$), zapisujemy związek:'
        eq: '\left(\frac{A_2}{A_1}\right)^2 = \frac{I_2}{I_1} = \frac{1}{16}'
        op: 'Wyciągamy dodatni pierwiastek kwadratowy z obu stron równania'
        why: 'Amplituda drgań jest wielkością dodatnią ($A_1 > 0$ oraz $A_2 > 0$).'
      - eq: '\frac{A_2}{A_1} = \sqrt{\frac{1}{16}} = \frac{1}{4}'
        op: 'Mnożymy obie strony przez $A_1$ i zapisujemy wniosek liczbowy'
        why: 'Amplituda fali kulistej bez tłumienia maleje odwrotnie proporcjonalnie do pierwszej potęgi odległości ($A \propto \frac{1}{r}$).'
    final: 'A_2 = \frac{1}{4} A_1 \quad (\text{amplituda zmaleje } 4\text{-krotnie})'
result: 'W odległości $5{,}00\ \text{m}$ natężenie fali wynosi ok. $1{,}27 \cdot 10^{-3}\ \text{W/m}^2$, a w odległości $20{,}0\ \text{m}$ ($4\times$ dalej) spada aż $16$-krotnie do ok. $7{,}96 \cdot 10^{-5}\ \text{W/m}^2$. Jednocześnie amplituda drgań powietrza maleje wyłącznie $4$-krotnie.'
```

```derivation
title: 'Przykład 2: Częstotliwość syreny karetki zbliżającej się i oddalającej się od przechodnia'
intro: 'Syrena karetki pogotowia wysyła dźwięk o częstotliwości $f = 680\ \text{Hz}$. Karetka jedzie po prostym odcinku drogi ze stałą prędkością $v_{\text{źr}} = 20\ \text{m/s}$ wzdłuż prostej przechodzącej przez nieruchomego przechodnia stojącego przy jezdni. Powietrze jest nieruchome (brak wiatru), a prędkość dźwięku w powietrzu wynosi $v = 340\ \text{m/s}$. Oblicz częstotliwość dźwięku słyszanego przez przechodnia oraz długość fali w powietrzu: a) gdy karetka zbliża się do przechodnia, b) gdy karetka oddala się od przechodnia.'
idea: 'Obserwator spoczywa względem powietrza ($v_{\text{obs}} = 0$), a źródło porusza się względem powietrza. Stosujemy regułę znaków: zbliżanie zmniejsza mianownik (wyższy ton), a oddalanie zwiększa mianownik (niższy ton).'
parts:
  - label: 'a) Karetka zbliża się do przechodnia'
    task: 'f_1,\ \lambda_1 = \;?'
    steps:
      - text: 'Dla nieruchomego obserwatora i zbliżającego się źródła częstotliwość musi być większa niż $f$, więc w mianowniku stawiamy znak minus:'
        eq: 'f_1 = f \frac{v}{v - v_{\text{źr}}}'
        op: 'Podstawiamy $f = 680\ \text{Hz}$, $v = 340\ \text{m/s}$, $v_{\text{źr}} = 20\ \text{m/s}$ i kontrolujemy jednostkę'
        why: 'Jednostki $\text{m/s}$ w liczniku i mianowniku skracają się, więc wynik otrzymujemy w hercach ($\text{Hz}$).'
      - eq: '\begin{gathered} f_1 = 680\ \text{Hz} \cdot \frac{340\ \text{m/s}}{340\ \text{m/s} - 20\ \text{m/s}} \\ = 680\ \text{Hz} \cdot \frac{340}{320} = 680\ \text{Hz} \cdot \frac{17}{16} = 722{,}5\ \text{Hz} \end{gathered}'
        op: 'Wyznaczamy skróconą długość fali przed karetką na literach i podstawiamy dane: $\lambda_1 = \frac{v}{f_1} = \frac{v - v_{\text{źr}}}{f}$'
        why: 'Prędkość rozchodzenia się dźwięku w powietrzu nie zależy od ruchu karetki i nadal wynosi $340\ \text{m/s}$ ($\frac{\text{m/s}}{\text{Hz}} = \frac{\text{m/s}}{\text{s}^{-1}} = \text{m}$).'
      - eq: '\lambda_1 = \frac{v - v_{\text{źr}}}{f} = \frac{320\ \text{m/s}}{680\ \text{Hz}} = \frac{8}{17}\ \text{m}'
        op: 'Zapisujemy wynik dziesiętny zaokrąglony do trzech cyfr znaczących'
        why: 'Wartość $\lambda_1 \approx 0{,}471\ \text{m}$ jest wyraźnie krótsza od długości fali nieruchomej syreny ($\lambda_0 = \frac{340}{680} = 0{,}500\ \text{m}$).'
    final: '\begin{gathered} f_1 = 722{,}5\ \text{Hz} \approx 723\ \text{Hz}, \\ \lambda_1 \approx 0{,}471\ \text{m} \end{gathered}'
  - label: 'b) Karetka oddala się od przechodnia'
    task: 'f_2,\ \lambda_2 = \;?'
    steps:
      - text: 'Gdy karetka oddala się od przechodnia, odbierana częstotliwość musi być mniejsza niż $f$, więc w mianowniku stawiamy znak plus:'
        eq: 'f_2 = f \frac{v}{v + v_{\text{źr}}}'
        op: 'Podstawiamy dane liczbowe i skracamy ułamek prędkości'
        why: 'Grzbiety fali za karetką są rozciągnięte, więc do ucha dociera mniej grzbietów na sekundę.'
      - eq: '\begin{gathered} f_2 = 680\ \text{Hz} \cdot \frac{340\ \text{m/s}}{340\ \text{m/s} + 20\ \text{m/s}} \\ = 680\ \text{Hz} \cdot \frac{340}{360} = 680\ \text{Hz} \cdot \frac{17}{18} \approx 642{,}2\ \text{Hz} \end{gathered}'
        op: 'Obliczamy wydłużoną długość fali za karetką ze wzoru $\lambda_2 = \frac{v + v_{\text{źr}}}{f}$'
        why: 'W czasie jednego okresu karetka odjeżdża o $v_{\text{źr}} T$, zwiększając odstęp między grzbietami ponad $\lambda_0 = 0{,}500\ \text{m}$.'
      - eq: '\lambda_2 = \frac{360\ \text{m/s}}{680\ \text{Hz}} = \frac{9}{17}\ \text{m}'
        op: 'Zapisujemy wyniki końcowe z trzema cyframi znaczącymi'
        why: 'Iloczyn $\lambda_2 \cdot f_2 = \frac{9}{17}\ \text{m} \cdot \left(680 \cdot \frac{17}{18}\ \text{Hz}\right) = 340\ \text{m/s}$ daje dokładnie prędkość dźwięku $v$.'
    final: 'f_2 \approx 642\ \text{Hz}, \qquad \lambda_2 \approx 0{,}529\ \text{m}'
result: 'Gdy karetka zbliża się z prędkością $20\ \text{m/s}$ ($72\ \text{km/h}$), przechodzień słyszy ton $722{,}5\ \text{Hz}$ (fala skrócona z $0{,}500\ \text{m}$ do $0{,}471\ \text{m}$), a po minięciu ton spada do ok. $642\ \text{Hz}$ (fala wydłużona do $0{,}529\ \text{m}$) – różnica odbieranych częstotliwości wynosi aż ok. $80\ \text{Hz}$!'
```

```derivation
title: 'Przykład 3: Wyznaczenie prędkości radialnej gwiazdy z przesunięcia linii wodoru Hα'
intro: 'W laboratorium czerwona linia widmowa wodoru $\text{H}_\alpha$ ma długość fali $\lambda_0 = 656{,}3\ \text{nm}$. W widmie pewnej odległej gwiazdy tę samą linię zaobserwowano przy długości fali $\lambda'' = 657{,}6\ \text{nm}$. Przyjmij prędkość światła w próżni $c = 3{,}00 \cdot 10^8\ \text{m/s}$. Określ, czy gwiazda zbliża się do Ziemi, czy oddala od niej, i oblicz wartość jej prędkości radialnej $v$.'
task: 'v = \;?'
idea: 'Porównujemy $\lambda''$ z $\lambda_0$: wzrost długości fali oznacza przesunięcie ku czerwieni (oddalanie). Następnie wyznaczamy $v$ z przybliżonego wzoru Dopplera dla fal EM $\frac{\Delta\lambda}{\lambda_0} \approx \frac{v}{c}$ i weryfikujemy warunek $v \ll c$.'
steps:
  - text: 'Obliczamy zmianę (przesunięcie) długości fali $\Delta\lambda = \lambda'' - \lambda_0$:'
    eq: '\Delta\lambda = 657{,}6\ \text{nm} - 656{,}3\ \text{nm} = +1{,}3\ \text{nm}'
    op: 'Interpretujemy znak $\Delta\lambda > 0$ i zapisujemy przybliżony wzór Dopplera dla fal elektromagnetycznych przy $v \ll c$'
    why: 'Długość fali wzrosła (przesunięcie ku czerwieni), zatem gwiazda **oddala się** od Ziemi.'
  - eq: '\frac{\Delta\lambda}{\lambda_0} \approx \frac{v}{c}'
    op: 'Mnożymy obie strony przez prędkość światła $c$, aby wyznaczyć $v$ na literach'
    why: 'Najpierw otrzymujemy wzór symboliczny, a dopiero potem podstawiamy liczby.'
  - eq: 'v \approx c \cdot \frac{\Delta\lambda}{\lambda_0}'
    op: 'Kontrolujemy jednostki i podstawiamy $c = 3{,}00 \cdot 10^8\ \text{m/s}$, $\Delta\lambda = 1{,}3\ \text{nm}$ oraz $\lambda_0 = 656{,}3\ \text{nm}$'
    why: 'Jednostki $\text{nm}$ w liczniku i mianowniku skracają się (ułamek jest bezwymiarowy), więc prędkość wyjdzie bezpośrednio w $\text{m/s}$.'
  - eq: '\begin{gathered} v \approx 3{,}00 \cdot 10^8\ \text{m/s} \cdot \frac{1{,}3\ \text{nm}}{656{,}3\ \text{nm}} \\ \approx 3{,}00 \cdot 10^8\ \text{m/s} \cdot 0{,}001981 \end{gathered}'
    op: 'Wykonujemy mnożenie, zaokrąglamy do dwóch cyfr znaczących (ze względu na $1{,}3\ \text{nm}$) i sprawdzamy założenie $v \ll c$'
    why: 'Stosunek $\frac{v}{c} \approx 0{,}0020 \ll 1$, więc użycie wzoru nierelatywistycznego było całkowicie uprawnione!'
final: '\begin{gathered} v \approx 5{,}9 \cdot 10^5\ \text{m/s} = 590\ \text{km/s} \\ (\text{gwiazda oddala się}) \end{gathered}'
result: 'Linia $\text{H}_\alpha$ jest przesunięta ku czerwieni o $1{,}3\ \text{nm}$, co oznacza, że gwiazda oddala się od Ziemi z prędkością radialną ok. $590\ \text{km/s}$ (ok. $0{,}20\%$ prędkości światła).'
```

## Zadania do samodzielnej próby

```reveal
title: 'Zadanie 1: Moc źródła punktowego i wyznaczanie odległości ze spadku natężenia'
prompt: 'Mikrofon pomiarowy ustawiony w odległości $r_1 = 4{,}0\ \text{m}$ od punktowego, izotropowego źródła dźwięku zarejestrował natężenie fali $I_1 = 8{,}0 \cdot 10^{-4}\ \text{W/m}^2$ (pomijamy tłumienie w powietrzu i odbicia). Oblicz: a) moc akustyczną $P$ źródła, b) w jakiej odległości $r_2$ od tego źródła natężenie dźwięku zmaleje do $I_2 = 5{,}0 \cdot 10^{-5}\ \text{W/m}^2$, c) ile razy mniejsza będzie w punkcie $r_2$ amplituda drgań cząsteczek powietrza w porównaniu z punktem $r_1$.'
hint: 'W podpunkcie a) wyznacz $P$ ze wzoru $I_1 = \frac{P}{4\pi r_1^2}$. W podpunkcie b) oblicz najpierw bezwymiarowy iloraz $\frac{I_1}{I_2}$ i skorzystaj z proporcji $\left(\frac{r_2}{r_1}\right)^2 = \frac{I_1}{I_2}$ – wtedy nie potrzebujesz nawet wartości $P$!'
idea: 'Wyznaczamy moc ze wzoru na pole sfery $P = 4\pi r_1^2 I_1$, a w kolejnych podpunktach korzystamy z prawa odwrotności kwadratu odległości oraz proporcjonalności $A \propto \frac{1}{r}$.'
parts:
  - label: 'a) Moc akustyczna źródła P'
    task: 'P = \;?'
    steps:
      - text: 'Ze wzoru na natężenie fali kulistej $I_1 = \frac{P}{4\pi r_1^2}$ wyznaczamy moc $P$ na literach:'
        eq: 'P = 4\pi r_1^2 I_1'
        op: 'Kontrolujemy jednostkę SI i podstawiamy $r_1 = 4{,}0\ \text{m}$ oraz $I_1 = 8{,}0 \cdot 10^{-4}\ \text{W/m}^2$'
        why: 'Jednostka to $\text{m}^2 \cdot \frac{\text{W}}{\text{m}^2} = \text{W}$.'
      - eq: '\begin{gathered} P = 4\pi \cdot (4{,}0\ \text{m})^2 \cdot 8{,}0 \cdot 10^{-4}\ \text{W/m}^2 \\ = 64\pi \cdot 8{,}0 \cdot 10^{-4}\ \text{W} = 0{,}0512\pi\ \text{W} \end{gathered}'
        op: 'Podstawiamy $\pi \approx 3{,}1416$ i zaokrąglamy do dwóch cyfr znaczących'
        why: 'Obie dane pomiarowe ($4{,}0\ \text{m}$ i $8{,}0 \cdot 10^{-4}\ \text{W/m}^2$) mają dwie cyfry znaczące ($0{,}16085\ \text{W} \approx 0{,}16\ \text{W}$).'
    final: 'P \approx 0{,}16\ \text{W}'
  - label: 'b) Odległość r₂, w której I₂ = 5,0 · 10⁻⁵ W/m²'
    task: 'r_2 = \;?'
    steps:
      - text: 'Z prawa odwrotności kwadratu odległości zapisujemy stosunek natężeń:'
        eq: '\left(\frac{r_2}{r_1}\right)^2 = \frac{I_1}{I_2}'
        op: 'Wyciągamy dodatni pierwiastek z obu stron i mnożymy przez $r_1$'
        why: 'Odległości i natężenia są wielkościami dodatnimi, a jednostką $r_2$ pozostają metry ($\text{m}$).'
      - eq: 'r_2 = r_1 \sqrt{\frac{I_1}{I_2}}'
        op: 'Podstawiamy $r_1 = 4{,}0\ \text{m}$, $I_1 = 8{,}0 \cdot 10^{-4}\ \text{W/m}^2$ oraz $I_2 = 5{,}0 \cdot 10^{-5}\ \text{W/m}^2$'
        why: 'Iloraz natężeń wynosi $\frac{8{,}0 \cdot 10^{-4}}{5{,}0 \cdot 10^{-5}} = \frac{80}{5} = 16$, a jego pierwiastek jest liczbą całkowitą.'
      - eq: 'r_2 = 4{,}0\ \text{m} \cdot \sqrt{16} = 4{,}0\ \text{m} \cdot 4'
        op: 'Wykonujemy mnożenie'
        why: '$16$-krotny spadek natężenia odpowiada dokładnie $4$-krotnemu zwiększeniu odległości od źródła.'
    final: 'r_2 = 16\ \text{m}'
  - label: 'c) Zmiana amplitudy drgań powietrza'
    task: '\frac{A_2}{A_1} = \;?'
    steps:
      - text: 'Dla fali kulistej bez tłumienia w jednorodnym ośrodku amplituda jest odwrotnie proporcjonalna do odległości ($A \propto \frac{1}{r}$):'
        eq: '\frac{A_2}{A_1} = \frac{r_1}{r_2}'
        op: 'Podstawiamy $r_1 = 4{,}0\ \text{m}$ oraz $r_2 = 16\ \text{m}$'
        why: 'Jednostki długości skracają się, dając bezwymiarowy stosunek amplitud.'
      - eq: '\frac{A_2}{A_1} = \frac{4{,}0\ \text{m}}{16\ \text{m}} = \frac{1}{4}'
        op: 'Zapisujemy końcową odpowiedź liczbową i słowną'
        why: 'Kwadrat stosunku amplitud $\left(\frac{1}{4}\right)^2 = \frac{1}{16}$ zgadza się ze stosunkiem natężeń $\frac{I_2}{I_1}$.'
    final: 'A_2 = \frac{1}{4} A_1 \quad (\text{amplituda będzie } 4\text{-krotnie mniejsza})'
result: 'Moc akustyczna źródła wynosi ok. $0{,}16\ \text{W}$. Natężenie spada $16$-krotnie (do $5{,}0 \cdot 10^{-5}\ \text{W/m}^2$) w odległości $r_2 = 16\ \text{m}$, gdzie amplituda drgań powietrza jest $4$ razy mniejsza niż w punkcie $r_1$.'
```

```reveal
title: 'Zadanie 2: Ruch obserwatora kontra ruch źródła w efekcie Dopplera dla dźwięku'
prompt: 'Syrena fabryczna emituje dźwięk o częstotliwości $f = 510\ \text{Hz}$, a prędkość dźwięku w nieruchomym powietrzu (brak wiatru) wynosi $v = 340\ \text{m/s}$. Oblicz częstotliwość dźwięku odbieraną przez osobę na rowerze w dwóch sytuacjach: a) syrena stoi w miejscu, a rower jedzie wprost w jej stronę z prędkością $v_{\text{obs}} = 10\ \text{m/s}$, b) rower stoi w miejscu, a to samo źródło dźwięku (zamontowane na pojeździe) zbliża się wzdłuż prostej z prędkością $v_{\text{źr}} = 10\ \text{m/s}$. Wyjaśnij fizycznie, dlaczego oba wyniki lekko się różnią!'
hint: 'W obu przypadkach dochodzi do zbliżania (częstotliwość rośnie!), ale w podpunkcie a) prędkość $10\ \text{m/s}$ dodajemy w liczniku, a w podpunkcie b) odejmujemy w mianowniku.'
idea: 'Stosujemy ogólny wzór Dopplera kolejno dla ruchomego obserwatora i ruchomego źródła, pokazując rolę powietrza jako wyróżnionego ośrodka materialnego.'
parts:
  - label: 'a) Obserwator na rowerze zbliża się do nieruchomej syreny'
    task: 'f''_a = \;?'
    steps:
      - text: 'Źródło spoczywa względem powietrza ($v_{\text{źr}} = 0$), a obserwator zbliża się do niego, więc dodajemy $v_{\text{obs}}$ w liczniku:'
        eq: 'f''_a = f \frac{v + v_{\text{obs}}}{v}'
        op: 'Kontrolujemy jednostkę i podstawiamy $f = 510\ \text{Hz}$, $v = 340\ \text{m/s}$, $v_{\text{obs}} = 10\ \text{m/s}$'
        why: 'Ułamek prędkości jest bezwymiarowy, a stosunek $\frac{510}{340}$ upraszcza się dokładnie do $\frac{3}{2} = 1{,}5$.'
      - eq: '\begin{gathered} f''_a = 510\ \text{Hz} \cdot \frac{340\ \text{m/s} + 10\ \text{m/s}}{340\ \text{m/s}} \\ = 1{,}5 \cdot 350\ \text{Hz} \end{gathered}'
        op: 'Wykonujemy mnożenie'
        why: 'Wzrost częstotliwości o $15\ \text{Hz}$ wynika z częstszego mijania niezmienionych grzbietów fali ($\lambda = \frac{340}{510} = \frac{2}{3}\ \text{m}$).'
    final: 'f''_a = 525\ \text{Hz}'
  - label: 'b) Syrena zbliża się do nieruchomego obserwatora'
    task: 'f''_b = \;?'
    steps:
      - text: 'Obserwator spoczywa względem powietrza ($v_{\text{obs}} = 0$), a źródło zbliża się do niego, więc odejmujemy $v_{\text{źr}}$ w mianowniku:'
        eq: 'f''_b = f \frac{v}{v - v_{\text{źr}}}'
        op: 'Podstawiamy $f = 510\ \text{Hz}$, $v = 340\ \text{m/s}$, $v_{\text{źr}} = 10\ \text{m/s}$'
        why: 'Tym razem ruch źródła fizycznie skraca długość fali w powietrzu do $\lambda'' = \frac{330}{510}\ \text{m}$.'
      - eq: '\begin{gathered} f''_b = 510\ \text{Hz} \cdot \frac{340\ \text{m/s}}{340\ \text{m/s} - 10\ \text{m/s}} \\ = 510\ \text{Hz} \cdot \frac{340}{330} = \frac{5780}{11}\ \text{Hz} \end{gathered}'
        op: 'Wykonujemy dzielenie i zaokrąglamy do czterech cyfr znaczących, aby wyraźnie uchwycić różnicę między podpunktami'
        why: 'Ponieważ $\frac{340}{330} = 1 + \frac{1}{33} \approx 1{,}0303$ jest nieco większe niż $\frac{350}{340} = 1 + \frac{1}{34} \approx 1{,}0294$, wynik w podpunkcie b) jest minimalnie wyższy.'
    final: 'f''_b \approx 525{,}5\ \text{Hz}'
result: 'Osoba na rowerze zbliżająca się do stojącej syreny słyszy dokładnie $525{,}0\ \text{Hz}$, natomiast gdy źródło jedzie w jej stronę z tą samą prędkością $10\ \text{m/s}$, częstotliwość wynosi ok. $525{,}5\ \text{Hz}$. Dla fal mechanicznych ruch źródła i ruch obserwatora nie są ściśle równoważne, ponieważ istnieje fizyczny ośrodek (powietrze), względem którego mierzymy prędkości – przy małych prędkościach ($10\ \text{m/s} \ll 340\ \text{m/s}$) różnica wynosi jednak poniżej $0{,}5\ \text{Hz}$.'
```

```reveal
title: 'Zadanie 3: Przesunięcie ku fioletowi w widmie Galaktyki Andromedy'
prompt: 'Charakterystyczna linia absorpcyjna w widmie Galaktyki Andromedy (M31), która w warunkach laboratoryjnych ma długość fali $\lambda_0 = 500{,}00\ \text{nm}$, jest obserwowana na Ziemi przy długości fali $\lambda'' = 499{,}50\ \text{nm}$. Przyjmij prędkość światła w próżni $c = 3{,}00 \cdot 10^8\ \text{m/s}$. Oceń kierunek ruchu radialnego Galaktyki Andromedy względem Układu Słonecznego i oblicz wartość jej prędkości radialnej $v$.'
hint: 'Oblicz $\Delta\lambda = \lambda'' - \lambda_0$. Znak ujemny oznacza skrócenie fali (przesunięcie ku fioletowi), czyli zbliżanie się obiektu!'
idea: 'Wyznaczamy znak i wartość bezwzględną przesunięcia $|\Delta\lambda|$, a następnie z przybliżonego wzoru Dopplera $\frac{|\Delta\lambda|}{\lambda_0} \approx \frac{v}{c}$ obliczamy prędkość radialną $v$ i sprawdzamy warunek $v \ll c$.'
parts:
  - task: 'v = \;?'
    steps:
      - text: 'Obliczamy zmianę długości fali $\Delta\lambda = \lambda'' - \lambda_0$:'
        eq: '\Delta\lambda = 499{,}50\ \text{nm} - 500{,}00\ \text{nm} = -0{,}50\ \text{nm}'
        op: 'Interpretujemy znak ujemny i zapisujemy na literach wzór na wartość prędkości radialnej dla $v \ll c$'
        why: 'Długość fali zmalała (przesunięcie ku fioletowi), więc Galaktyka Andromedy **zbliża się** do Układu Słonecznego!'
      - eq: '\frac{|\Delta\lambda|}{\lambda_0} \approx \frac{v}{c} \implies v \approx c \cdot \frac{|\Delta\lambda|}{\lambda_0}'
        op: 'Kontrolujemy jednostki i podstawiamy $c = 3{,}00 \cdot 10^8\ \text{m/s}$, $|\Delta\lambda| = 0{,}50\ \text{nm}$ oraz $\lambda_0 = 500{,}00\ \text{nm}$'
        why: 'Nanometry skracają się w bezwymiarowym ułamku, którego wartość wynosi dokładnie $1{,}0 \cdot 10^{-3}$.'
      - eq: '\begin{gathered} v \approx 3{,}00 \cdot 10^8\ \text{m/s} \cdot \frac{0{,}50\ \text{nm}}{500{,}00\ \text{nm}} \\ = 3{,}00 \cdot 10^8\ \text{m/s} \cdot 1{,}0 \cdot 10^{-3} \end{gathered}'
        op: 'Wykonujemy mnożenie, przeliczamy wynik na $\text{km/s}$ i weryfikujemy założenie $v \ll c$'
        why: 'Warunek $v \ll c$ jest spełniony z ogromnym zapasem ($\frac{v}{c} = 0{,}0010 \ll 1$), a dwie cyfry znaczące w $0{,}50\ \text{nm}$ wyznaczają dokładność wyniku.'
    final: 'v \approx 3{,}0 \cdot 10^5\ \text{m/s} = 300\ \text{km/s} \quad (\text{zbliża się})'
result: 'Ujemna zmiana długości fali ($\Delta\lambda = -0{,}50\ \text{nm}$) oznacza przesunięcie ku fioletowi – Galaktyka Andromedy zbliża się do Układu Słonecznego z prędkością radialną ok. $300\ \text{km/s}$ (za ok. $4{,}5\ \text{mld}$ lat dojdzie do jej zderzenia i połączenia z Drogą Mleczną).'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: fale, natężenie fali kulistej i efekt Dopplera'
questions:
  - question: 'Jeśli punktowe, izotropowe źródło dźwięku wysyła falę kulistą w jednorodnym ośrodku bez tłumienia, to przy **trzykrotnym** zwiększeniu odległości od źródła ($r_2 = 3 r_1$) natężenie fali $I$ oraz amplituda drgań cząstek $A$ zmienią się następująco:'
    options:
      - text: 'Natężenie $I$ zmaleje $3$-krotnie, a amplituda $A$ zmaleje $9$-krotnie.'
        feedback: 'Odwrotnie! To natężenie $I \propto \frac{1}{r^2}$ maleje z kwadratem odległości, a amplituda $A \propto \frac{1}{r}$ maleje liniowo.'
      - text: 'Zarówno natężenie $I$, jak i amplituda $A$ zmaleją $9$-krotnie.'
        feedback: 'Gdyby amplituda zmalała $9$-krotnie, to natężenie ($I \propto A^2$) musiałoby zmaleć aż $81$-krotnie!'
      - text: 'Natężenie $I$ zmaleje $9$-krotnie, a amplituda $A$ zmaleje $3$-krotnie.'
        correct: true
      - text: 'Zarówno natężenie $I$, jak i amplituda $A$ zmaleją $3$-krotnie.'
        feedback: 'Powierzchnia sfery $S = 4\pi r^2$ rośnie $3^2 = 9$-krotnie, więc moc na metr kwadratowy (natężenie $I$) musi spaść $9$-krotnie.'
    explanation: |
      Dla fali kulistej bez tłumienia $I(r) = \frac{P}{4\pi r^2} \propto \frac{1}{r^2}$, więc przy $r_2 = 3 r_1$ mamy $I_2 = \frac{I_1}{9}$. Ponieważ $I \propto A^2$, otrzymujemy $A_2 = \frac{A_1}{\sqrt{9}} = \frac{A_1}{3}$.
  - question: 'Dwukrotne zwiększenie amplitudy drgań w fali harmonicznej o niezmienionej częstotliwości, biegnącej w tym samym ośrodku, powoduje:'
    options:
      - text: 'dwukrotny wzrost natężenia fali.'
        feedback: 'Energia drgań oscylatora harmonicznego to $E = \frac{1}{2}kA^2$, więc natężenie zależy od kwadratu amplitudy, a nie od jej pierwszej potęgi.'
      - text: 'czterokrotny wzrost natężenia fali.'
        correct: true
      - text: 'dwukrotny wzrost prędkości rozchodzenia się fali.'
        feedback: 'Prędkość fali mechanicznej zależy od własności ośrodka, a nie od amplitudy drgań.'
      - text: 'dwukrotne zmniejszenie długości fali.'
        feedback: 'Długość fali $\lambda = \frac{v}{f}$ zależy od prędkości w ośrodku i częstotliwości źródła, nie od amplitudy.'
    explanation: |
      Natężenie fali jest proporcjonalne do kwadratu amplitudy drgań cząstek ośrodka ($I \propto A^2$). Zatem dla $A_2 = 2 A_1$ zachodzi $\frac{I_2}{I_1} = 2^2 = 4$.
  - question: 'Pociąg jadący ze stałą prędkością $v_{\text{źr}} = 34\ \text{m/s}$ zbliża się po prostym torze do nieruchomego peronu, używając gwizdka o częstotliwości $f = 450\ \text{Hz}$ (powietrze spoczywa, prędkość dźwięku $v = 340\ \text{m/s}$). Jaką częstotliwość $f''$ słyszy osoba stojąca na peronie?'
    options:
      - text: '$405\ \text{Hz}$'
        feedback: 'Użyto wzoru dla oddalającego się obserwatora $450 \cdot \frac{340 - 34}{340} = 405\ \text{Hz}$! Zbliżanie zawsze ZWIĘKSZA odbieraną częstotliwość.'
      - text: '$409\ \text{Hz}$'
        feedback: 'Wstawiono znak plus w mianowniku ($450 \cdot \frac{340}{340 + 34} \approx 409\ \text{Hz}$), co odpowiada pociągowi oddalającemu się, a nie zbliżającemu.'
      - text: '$495\ \text{Hz}$'
        feedback: 'Policzone dla ruchomego obserwatora ($450 \cdot \frac{340 + 34}{340} = 495\ \text{Hz}$), podczas gdy tutaj porusza się źródło!'
      - text: '$500\ \text{Hz}$'
        correct: true
    explanation: |
      Dla nieruchomego obserwatora i zbliżającego się źródła stosujemy wzór $f' = f \frac{v}{v - v_{\text{źr}}}$. Po podstawieniu danych:

      $$
      f' = 450\ \text{Hz} \cdot \frac{340\ \text{m/s}}{340\ \text{m/s} - 34\ \text{m/s}} = 450\ \text{Hz} \cdot \frac{340}{306} = 450\ \text{Hz} \cdot \frac{10}{9} = 500\ \text{Hz}
      $$
  - question: 'Które z poniższych stwierdzeń prawidłowo opisuje przyczynę efektu Dopplera dla poruszającego się źródła dźwięku w powietrzu?'
    options:
      - text: 'Prędkość dźwięku w powietrzu nie zmienia się, ale ruch źródła zmniejsza odstęp między kolejnymi grzbietami (długość fali) przed nim i zwiększa go za nim.'
        correct: true
      - text: 'Ruch źródła dodaje się wektorowo do prędkości dźwięku, więc fala przed pojazdem biegnie szybciej niż $340\ \text{m/s}$.'
        feedback: 'Prędkość fali dźwiękowej w powietrzu zależy wyłącznie od własności powietrza, a nie od prędkości pojazdu, który ją wyemitował!'
      - text: 'Podczas jazdy membrana syreny drga z większą częstotliwością z powodu naporu powietrza.'
        feedback: 'Kierowca wewnątrz pojazdu słyszy cały czas stałą częstotliwość $f$ – sama syrena nie zmienia rytmu swoich drgań.'
      - text: 'Fala dźwiękowa zmienia swój rodzaj z podłużnej na poprzeczną.'
        feedback: 'Dźwięk w powietrzu zawsze pozostaje falą podłużną; ruch źródła zmienia jedynie długość fali w ośrodku.'
    explanation: |
      Każdy wyemitowany grzbiet rozchodzi się w powietrzu ze stałą prędkością dźwięku $v$ ze środkiem w punkcie emisji. Ponieważ w czasie okresu $T$ źródło przesuwa się o $v_{\text{źr}} T$, grzbiety przed nim są ściśnięte ($\lambda' = (v - v_{\text{źr}})T$), a za nim rozciągnięte ($\lambda' = (v + v_{\text{źr}})T$).
  - question: 'W widmie odległej galaktyki długość fali charakterystycznej linii widmowej okazała się o $1{,}0\%$ **większa** niż w laboratorium na Ziemi ($\frac{\Delta\lambda}{\lambda_0} = +0{,}010$; przyjmij prędkość światła w próżni $c = 3{,}00 \cdot 10^8\ \text{m/s}$). Oznacza to, że galaktyka:'
    options:
      - text: 'zbliża się do Ziemi z prędkością ok. $3000\ \text{km/s}$.'
        feedback: 'Wzrost długości fali ($\Delta\lambda > 0$) to przesunięcie ku czerwieni, które świadczy o oddalaniu się, a nie zbliżaniu.'
      - text: 'oddala się od Ziemi z prędkością ok. $300\ \text{km/s}$.'
        feedback: 'Pomyłka o jeden rząd wielkości: $0{,}010 \cdot 3{,}00 \cdot 10^8\ \text{m/s} = 3{,}0 \cdot 10^6\ \text{m/s} = 3000\ \text{km/s}$, a nie $300\ \text{km/s}$.'
      - text: 'oddala się od Ziemi z prędkością ok. $3000\ \text{km/s}$.'
        correct: true
      - text: 'spoczywa względem Ziemi, ale ma niższą temperaturę niż źródło laboratoryjne.'
        feedback: 'Temperatura wpływa na jasność i kształt widma ciągłego, ale nie przesuwa systematycznie długości fal wszystkich linii widmowych o ten sam procent.'
    explanation: |
      Dodatnia zmiana długości fali ($\Delta\lambda > 0$) oznacza przesunięcie ku czerwieni, czyli oddalanie się źródła. Przy $v \ll c$ zachodzi $v \approx c \cdot \frac{\Delta\lambda}{\lambda_0} = 3{,}00 \cdot 10^8\ \text{m/s} \cdot 0{,}010 = 3{,}0 \cdot 10^6\ \text{m/s} = 3000\ \text{km/s}$.
```

```callout
kind: podsumowanie
title: Podsumowanie – najkrótsza ściąga z lekcji
text: |
  - **Geometria fali i związek falowy:** powierzchnie falowe łączą punkty drgające w tej samej fazie, promienie fali są do nich prostopadłe i wskazują kierunek przepływu energii; $v = \lambda f$ ($f$ wyznacza źródło, $v$ – ośrodek).
  - **Natężenie fali:** $I = \frac{P}{S} = \frac{E}{S \cdot t}\ [\text{W/m}^2]$. W tym samym ośrodku przy ustalonej częstotliwości $I \propto A^2$ (bo energia drgań $E = \frac{1}{2}kA^2$).
  - **Fala kulista bez tłumienia:** moc punktowego źródła izotropowego rozkłada się na sferze $S = 4\pi r^2$, więc $I(r) = \frac{P}{4\pi r^2} \propto \frac{1}{r^2}$ oraz $A(r) \propto \frac{1}{r}$ ($3\times$ dalej $\implies$ $9\times$ mniejsze $I$, ale $3\times$ mniejsza $A$).
  - **Efekt Dopplera dla dźwięku (w spoczywającym ośrodku):** $f' = f\frac{v \pm v_{\text{obs}}}{v \mp v_{\text{źr}}}$. Zbliżanie zawsze zwiększa $f'$ ($+$ w liczniku dla ruchu obserwatora ku źródłu, $-$ w mianowniku dla ruchu źródła ku obserwatorowi), a oddalanie zawsze zmniejsza $f'$ ($-$ w liczniku, $+$ w mianowniku); dla $v_{\text{wzgl}} \ll v$ zachodzi $\frac{\Delta f}{f} \approx \pm\frac{v_{\text{wzgl}}}{v}$.
  - **Efekt Dopplera dla światła w próżni (przy $v \ll c$):** $\frac{|\Delta f|}{f_0} \approx \frac{|\Delta\lambda|}{\lambda_0} \approx \frac{v}{c}$. Oddalanie wydłuża falę (przesunięcie ku czerwieni, $\Delta\lambda > 0$, $\Delta f < 0$), a zbliżanie ją skraca (przesunięcie ku fioletowi, $\Delta\lambda < 0$, $\Delta f > 0$).
```
