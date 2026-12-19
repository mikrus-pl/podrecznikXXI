---
title: "Moment pędu i zasada zachowania momentu pędu: od piruetu łyżwiarza po planety"
requirements: ["III.6", "III.7", "III.8.a"]
minutes: 50
status: recenzja
goals:
  - obliczysz moment pędu punktu materialnego oraz bryły sztywnej obracającej się wokół stałej osi i powiążesz jego zmianę z wypadkowym momentem siły,
  - zastosujesz zasadę zachowania momentu pędu w zjawiskach ze zmianą momentu bezwładności oraz w zderzeniach z udziałem ruchu obrotowego,
  - wyjaśnisz energetycznie, skąd bierze się wzrost energii kinetycznej podczas przyspieszania piruetu i gdzie znika energia w zderzeniu krążków,
  - uzasadnisz, dlaczego podczas uderzenia kuli w zawieszony pręt moment pędu względem osi jest zachowany, choć zwykły pęd liniowy nie jest zachowany.
keywords: [moment pędu, zasada zachowania momentu pędu, piruet, krzesło obrotowe, zderzenia obrotowe, energia kinetyczna obrotu, siła centralna]
---

## Jak przyspieszyć obrót bez odpychania się od czegokolwiek?

Obejrzyj finisz piruetu w łyżwiarstwie figurowym. Na początku sylwetka kręci się spokojnie z szeroko rozłożonymi ramionami. Chwilę później ramiona zostają gwałtownie przyciągnięte blisko klatki piersiowej i dzieje się coś niezwykłego: prędkość obrotowa rośnie dwu- lub trzykrotnie, mimo że żaden zewnętrzny moment siły nie rozkręcił ciała!

Co więcej, jeśli policzysz energię kinetyczną ruchu obrotowego przed i po przyciągnięciu ramion, odkryjesz jeszcze większą zagadkę: **energia kinetyczna obrotu gwałtownie wzrosła!** Czy piruet łamie zasadę zachowania energii? Skąd wzięły się dodatkowe dżule i dlaczego dokładnie to samo prawo przyrody każe planetom przyspieszać w pobliżu Słońca, a zapadającej się gwieździe zmienić się w pulsar wirujący setki razy na sekundę?

Wszystkie te zjawiska łączy jedno z najpotężniejszych praw zachowania w całej fizyce – **zasada zachowania momentu pędu**.

```recap
title: Zanim zaczniesz – odśwież pęd, dynamikę obrotu i pracę
prompt: Jeśli któreś z wcześniejszych pojęć wymaga szybkiego przypomnienia, otwórz wybraną kartę.
tabs:
  - label: Pęd i zasada zachowania pędu
    text: 'Pęd ciała wynosi $\vec{p} = m\vec{v}\ [\text{kg}\cdot\text{m/s}]$, a II zasada Newtona w postaci pędowej to $\vec{F}_{\text{wyp}} = \frac{\Delta\vec{p}}{\Delta t}$. W układzie izolowanym ($\vec{F}_{\text{zewn}} = \vec{0}$) całkowity pęd układu jest stały.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/ped-poped-i-zasada-zachowania-pedu
    linkLabel: Przypomnij pęd i jego zachowanie
  - label: Moment bezwładności i energia obrotu
    text: 'Moment bezwładności wynosi $I = \sum m_i r_i^2\ [\text{kg}\cdot\text{m}^2]$ (dla krążka $\frac{1}{2}MR^2$, dla pręta wokół końca $\frac{1}{3}Ml^2$), a energia kinetyczna ruchu obrotowego to $E_{k,\text{obr}} = \frac{1}{2}I\omega^2$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/dynamika-ruchu-obrotowego-i-moment-bezwladnosci
    linkLabel: Wróć do momentu bezwładności
  - label: Moment siły i ramię siły
    text: 'Wartość momentu siły względem punktu $O$ wynosi $M = r F\sin\alpha = r_{\perp} F$. Jeżeli prosta działania siły przechodzi przez punkt $O$ (siła centralna lub reakcja w osi obrotu), to $r_{\perp} = 0$ i $M = 0$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/srodek-masy-i-statyka-bryly-sztywnej
    linkLabel: Wróć do momentu siły
  - label: Praca mechaniczna
    text: 'Stała siła $\vec{F}$ wykonuje dodatnią pracę ($W = F s \cos\alpha > 0$), gdy przemieszczenie ciała ma dodatnią składową zgodną ze zwrotem tej siły ($0^\circ \le \alpha < 90^\circ$). Dodatnia praca sił niepotencjalnych (np. mięśni) zwiększa energię mechaniczną układu.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/praca-moc-i-pole-pod-wykresem
    linkLabel: Przypomnij definicję pracy
```

## Moment pędu punktu materialnego i bryły sztywnej

W poprzedniej lekcji zbudowaliśmy słownik analogii między ruchem postępowym a obrotowym: masie $m$ odpowiada moment bezwładności $I$, prędkości $v$ odpowiada prędkość kątowa $\omega$, a sile $F$ odpowiada moment siły $M$. Czym w takim razie jest obrotowy odpowiednik pędu $p = mv$? To **moment pędu** $L$.

Zacznijmy od pojedynczego punktu materialnego o masie $m$, który w danej chwili znajduje się w punkcie $P$ w odległości $r$ od wybranego nieruchomego punktu $O$ i porusza się w płaszczyźnie z pędem $\vec{p} = m\vec{v}$ tworzącym kąt $\alpha$ z wektorem wodzącym $\vec{r} = \overrightarrow{OP}$. Podobnie jak przy momencie siły, o „obrotowej zawartości” tego ruchu względem punktu $O$ decyduje iloczyn wartości pędu $p$ i jego ramienia $r_{\perp} = r\sin\alpha$ (najkrótszej odległości punktu $O$ od prostej toru ruchu).

Co szczególnie ciekawe: **nawet ciało poruszające się po idealnie prostej linii ma niezerowy moment pędu względem punktu $O$ leżącego obok tej prostej!** Ponieważ odległość $r_{\perp}$ punktu $O$ od prostej jest stała i szybkość $v$ w ruchu jednostajnym jest stała, moment pędu takiego ciała wynosi stale $L = m v r_{\perp}$. Gdy w dalszej części lekcji kula lecąca po linii prostej uderzy w koniec zawieszonego pręta, cały ten „liniowy” moment pędu $m v l$ przekształci się płynnie w obrót pręta!

A jak wygląda moment pędu całej bryły sztywnej obracającej się wokół stałej osi symetrii z prędkością kątową $\omega$? Dla każdej cząstki bryły o masie $m_i$ odległej o $r_i$ od osi prędkość $v_i = \omega r_i$ jest prostopadła do promienia ($\sin 90^\circ = 1$), więc jej moment pędu wynosi $L_i = m_i v_i r_i = m_i r_i^2 \omega$. Sumując po wszystkich cząstkach bryły, dostajemy:

$$
L = \sum_{i=1}^{n} m_i r_i^2 \omega = \left(\sum_{i=1}^{n} m_i r_i^2\right)\omega = I \omega
$$

```callout
kind: definicja
title: Moment pędu i ogólna postać II zasady dynamiki dla obrotu
text: |
  **Wartość momentu pędu punktu materialnego** o masie $m$ i pędzie $p = mv$ względem wybranego punktu (osi) $O$ wynosi:

  $$
  L = r p \sin\alpha = m v r \sin\alpha = r_{\perp} p \qquad \left[\frac{\text{kg}\cdot\text{m}^2}{\text{s}} = \text{J}\cdot\text{s}\right]
  $$

  **Moment pędu bryły sztywnej** o momencie bezwładności $I$ obracającej się wokół stałej osi symetrii z prędkością kątową $\omega$:

  $$
  L = I \omega
  $$

  **Moment pędu jako wektor $\vec{L}$:** w przestrzeni trójwymiarowej moment pędu jest wielkością wektorową. Dla bryły obracającej się wokół osi symetrii wektor $\vec{L}$ leży wzdłuż tej osi, a jego zwrot wyznacza **reguła prawej dłoni** (gdy zgięte palce prawej dłoni wskazują kierunek obrotu, odchylony kciuk wskazuje zwrot wektora $\vec{L}$). W zagadnieniach obrotu wokół jednej ustalonej osi kierunek wektora zapisujemy jako znak $+$ lub $-$ składowej momentu pędu wzdłuż tej osi.

  **Momentowa (ogólna) postać II zasady dynamiki dla ruchu obrotowego** (w inercjalnym układzie odniesienia, względem nieruchomego punktu lub ustalonej osi $O$): wypadkowy moment sił zewnętrznych jest równy szybkości zmian momentu pędu układu:

  $$
  \vec{M}_{\text{wyp}} = \frac{\Delta \vec{L}}{\Delta t}, \qquad M_{\text{wyp}} = \frac{\Delta L}{\Delta t}
  $$
```

Dlaczego postać $M_{\text{wyp}} = \frac{\Delta L}{\Delta t}$ jest **ogólniejsza i potężniejsza** od znanego z poprzedniej lekcji równania $M_{\text{wyp}} = I\varepsilon$? Gdy moment bezwładności $I$ jest stały, oba zapisy są równoważne: $\frac{\Delta(I\omega)}{\Delta t} = I\frac{\Delta\omega}{\Delta t} = I\varepsilon$. Kiedy jednak bryła lub układ ciał **zmienia swój kształt** w czasie obrotu (zmienia się $I$, jak podczas przyciągania ramion w piruecie), równanie $M_{\text{wyp}} = I\varepsilon$ przestaje wystarczać, a prawo $M_{\text{wyp}} = \frac{\Delta L}{\Delta t}$ nadal pozostaje w stu procentach prawdziwe!

Spójrz na poniższy model ciężarka krążącego na lince po gładkim stole. Zwróć uwagę na jedną kluczową cechę z punktu widzenia momentu pędu: naciąg linki celuje zawsze dokładnie w kołek (środek okręgu), więc jego ramię względem kołka wynosi $r_{\perp} = 0$, a moment siły wynosi $M = 0$. Dlatego moment pędu ciężarka względem kołka ($L = mvr$) jest zachowany – zarówno w ruchu po okręgu, jak i po przecięciu linki, gdy ciężarek leci dalej po stycznej (bo odległość prostej stycznej od kołka nadal jest równa $r$!).

```scene
experiment: 'Zachowaj promień i podwój szybkość. Jak zmieni się $v^2/r$? Sprawdź kierunek ruchu po usunięciu siły dośrodkowej.'
model: fizyka/zakret-i-sila-dosrodkowa
title: 'Siła dośrodkowa ciężarka na lince'
caption: 'Widok z góry na gładki stół; ciężarek ma masę 0,5 kg. Różowa strzałka to naciąg linki – jedyna pozioma siła. Jej długość jest proporcjonalna do wartości siły. Film jest zwolniony 3 razy.'
height: 460
markers: false
params: { obiekt: ciezarek, m: 0.5, pokaz: sily }
controls:
  - { id: v, label: Szybkość ciężarka, type: slider, min: 1, max: 6, step: 0.5, value: 4, unit: 'm/s' }
  - { id: r, label: Długość linki, type: slider, min: 0.4, max: 1.2, step: 0.1, value: 0.8, unit: m }
  - { id: przecieta, label: Przetnij linkę po 1¼ okrążenia, type: toggle, value: false }
steps:
  - title: Kto pełni rolę siły dośrodkowej?
    text: 'Linka ciągnie ciężarek do kołka. Naciąg linki pełni tu rolę siły dośrodkowej: $F_{\text{d}} = \frac{m v^2}{r} = \frac{0{,}5 \cdot 4^2}{0{,}8} = 10\ \text{N}$.'
    state: { v: 4, r: 0.8, przecieta: false }
  - title: Zawsze do środka, zawsze w poprzek
    text: 'Zatrzymaj film w dowolnej chwili: różowa strzałka siły celuje w środek, niebieska strzałka prędkości jest styczna – między nimi jest kąt prosty. Siła prostopadła do prędkości nie zmienia szybkości, tylko zagina tor.'
    state: { v: 4, r: 0.8, przecieta: false }
  - title: Dwa razy wolniej
    text: 'Przy $2\ \text{m/s}$ wystarcza $F_{\text{d}} = \frac{0{,}5 \cdot 2^2}{0{,}8} = 2{,}5\ \text{N}$ – **cztery** razy mniej, nie dwa. Strzałka siły skróciła się czterokrotnie.'
    state: { v: 2, r: 0.8, przecieta: false }
  - title: Dwa razy krótsza linka
    text: 'Wracamy do $4\ \text{m/s}$, ale linka ma $0{,}4\ \text{m}$. Ciaśniejszy okrąg wymaga ostrzejszego zaginania toru: $F_{\text{d}} = \frac{0{,}5 \cdot 16}{0{,}4} = 20\ \text{N}$ – dwa razy więcej.'
    state: { v: 4, r: 0.4, przecieta: false }
  - title: Linka pęka
    text: 'Po przecięciu naciąg znika – siła dośrodkowa wynosi zero. Żadna siła nie wypycha ciężarka „na zewnątrz”: po prostu nic już nie zagina toru i ciężarek leci **po stycznej**, ze stałą prędkością (I zasada dynamiki).'
    state: { v: 4, r: 0.8, przecieta: true }
  - title: Twoja kolej
    text: 'Ustaw taką szybkość i długość linki, żeby naciąg wynosił dokładnie $5\ \text{N}$. Czy jest tylko jeden sposób?'
    state: { v: 4, r: 0.8, przecieta: false }
parts:
  - id: cialo
    name: Ciężarek
    text: 'Masa $0{,}5\ \text{kg}$. Ślizga się bez tarcia po stole.'
  - id: predkosc
    name: Wektor prędkości
    text: 'Styczny do okręgu, prostopadły do siły dośrodkowej.'
  - id: sila-dosrodkowa
    name: Siła dośrodkowa
    text: 'Tutaj: naciąg linki. Celuje w środek okręgu i ma wartość $\frac{m v^2}{r}$.'
  - id: promien
    name: Linka
    text: 'Jej długość to promień okręgu $r$.'
  - id: srodek
    name: Kołek
    text: 'Środek okręgu. Linka ciągnie ciężarek właśnie tutaj.'
  - id: styczna
    name: Styczna
    text: 'Tor ciężarka po zniknięciu siły dośrodkowej.'
  - id: bilans
    name: Rachunek
    text: 'Siła dośrodkowa policzona ze wzoru $F_{\text{d}} = \frac{m v^2}{r}$ dla ustawionych liczb.'
```

## Zasada zachowania momentu pędu i zagadka energii piruetu

Z równania $M_{\text{zewn}} = \frac{\Delta L}{\Delta t}$ wynika natychmiast jedno z najistotniejszych praw przyrody. Gdy wypadkowy moment sił **zewnętrznych** względem wybranej osi wynosi zero ($M_{\text{zewn}} = 0$), to $\Delta L = 0$ – całkowity moment pędu układu nie może się zmienić, niezależnie od tego, jak skomplikowane siły **wewnętrzne** działają między częściami układu (ponieważ siły wewnętrzne występują parami akcji i reakcji wzdłuż tej samej prostej działania, ich momenty względem dowolnej osi sumują się do zera!).

```callout
kind: definicja
title: Zasada zachowania momentu pędu
text: |
  Jeżeli wypadkowy moment wszystkich sił zewnętrznych działających na układ względem wybranej osi obrotu wynosi zero ($M_{\text{zewn}} = 0$), to całkowity moment pędu tego układu względem tej osi jest **stały w czasie**:

  $$
  L = \text{const} \implies I_1 \omega_1 = I_2 \omega_2
  $$

  Jeśli w układzie obraca się kilka ciał (np. dwa krążki), sumujemy ich momenty pędu **ze znakiem** (zgodnie z wybranym kierunkiem dodatnim obrotu, np. $+$ przeciwnie do wskazówek zegara, $-$ zgodnie ze wskazówkami zegara).
```

### Rozwiązanie zagadki piruetu: skąd bierze się wzrost energii kinetycznej?

Zapiszmy energię kinetyczną ruchu obrotowego $E_{k,\text{obr}} = \frac{1}{2}I\omega^2$ w funkcji stałego momentu pędu $L = I\omega$. Mnożymy licznik i mianownik przez $I$:

$$
E_{k,\text{obr}} = \frac{1}{2} I \omega^2 = \frac{I^2 \omega^2}{2 I} = \frac{L^2}{2 I}
$$

Spójrz na ten ułamek! Podczas piruetu moment pędu $L$ jest stały, więc licznik $L^2$ się nie zmienia. Kiedy ramiona zostają przyciągnięte blisko osi obrotu, moment bezwładności **maleje** ($I_2 < I_1$). Skoro mianownik maleje przy stałym liczniku, to **energia kinetyczna ruchu obrotowego ROŚNIE** dokładnie w tym samym stosunku, w jakim rośnie prędkość kątowa:

$$
\frac{E_{k,2}}{E_{k,1}} = \frac{I_1}{I_2} = \frac{\omega_2}{\omega_1} > 1
$$

Skąd biorą się te dodatkowe dżule? **Z dodatniej pracy sił wewnętrznych – czyli mięśni!** Jeśli kiedyś spróbujesz przyciągnąć ciężkie hantle do klatki piersiowej, siedząc na szybko wirującym krześle obrotowym, poczujesz wyraźny opór: musisz działać na hantle siłą skierowaną **do środka** (ku osi obrotu) i jednocześnie zbliżać hantle do tej osi, więc promieniowa składowa przemieszczenia ma zwrot zgodny z siłą ciągnącą ku osi. Mięśnie zamieniają zatem zmagazynowaną energię chemiczną na dodatnią pracę mechaniczną $W_{\text{mięśni}} = \Delta E_{k,\text{obr}} = E_{k,2} - E_{k,1} > 0$! Przy ponownym rozłożeniu ramion sytuacja się odwraca: moment bezwładności rośnie, prędkość kątowa maleje, a energia kinetyczna spada.

```recap
title: Narzędzie przed obliczeniami – praca sił wewnętrznych a zmiana energii
prompt: W układzie izolowanym od zewnętrznych momentów siły zachowany jest moment pędu $L$, ale energia mechaniczna $E_k$ może rosnąć lub maleć dzięki pracy sił wewnętrznych.
tabs:
  - label: Twierdzenie o pracy i energii kinetycznej
    text: 'Zmiana energii kinetycznej układu jest równa całkowitej pracy wszystkich sił działających na elementy układu (zarówno zewnętrznych, jak i wewnętrznych): $\Delta E_k = W_{\text{cał}}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/energia-mechaniczna-twierdzenie-o-pracy-i-tarcie
    linkLabel: Przypomnij twierdzenie o pracy i energii
  - label: Praca siły przy przemieszczeniu
    text: 'Gdy przemieszczenie ciała ma dodatnią składową zgodną ze zwrotem działającej siły (np. mięśnie ciągną hantle ku osi obrotu i odległość hantli od osi maleje), praca tej siły jest dodatnia ($W > 0$) i zwiększa energię kinetyczną.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/praca-moc-i-pole-pod-wykresem
    linkLabel: Przypomnij znak pracy mechanicznej
```

```callout
kind: doswiadczenie
title: 'Doświadczenie pokazowe: zachowanie momentu pędu na krześle obrotowym i z kołem rowerowym'
text: |
  **Cel:** Jakościowa (oraz półilościowa) weryfikacja zasady zachowania momentu pędu podczas zmiany momentu bezwładności układu oraz podczas odwracania kierunku osi obrotu wirującego żyroskopu (koła rowerowego).

  **Przyrządy i rozdzielczość:** stabilne krzesło lub taboret obrotowy o małym tarciu w łożysku, dwie jednakowe hantle o masie $1\text{–}2\ \text{kg}$ (waga o rozdzielczości $10\ \text{g}$), wyważone koło rowerowe na osi z obustronnymi uchwytami (żyroskop demonstracyjny), stoper o rozdzielczości $0{,}01\ \text{s}$ lub nagranie wideo ($30\text{–}60\ \text{kl./s}$) do oszacowania okresu obrotu.

  **Zmienne w pokazie:**
  - *Część A:* zmienna niezależna – odległość hantli od osi obrotu (zmieniająca moment bezwładności $I$); zmienna zależna – okres $T$ (i prędkość kątowa $\omega = \frac{2\pi}{T}$) obrotu krzesła; zmienne kontrolowane – masa hantli i brak zewnętrznego momentu siły po rozkręceniu.
  - *Część B:* zmienna niezależna – zwrot pionowej osi wirującego koła rowerowego (obrót osi o $180^\circ$); zmienna zależna – kierunek i prędkość kątowa obrotu krzesła z osobą.

  **Bezpieczeństwo (BHP):** Odsuń wszystkie ławki i krzesła na odległość co najmniej $1{,}5\ \text{m}$ wokół stanowiska. Osoba na krześle powinna trzymać stopy na podnóżku (nie ocierając o podłogę) i nie używać cięższych hantli niż $2\ \text{kg}$. Początkową prędkość obrotową nadawaj **delikatnie** (ok. $0{,}5\ \text{obrotu/s}$), aby uniknąć zawrotów głowy i upadku, a przy kole rowerowym uważaj, by wirująca opona nie dotknęła ubrania.

  **Część A – Krzesło obrotowe z hantlami:**
  1. Osoba siedzi na krześle z rękami wyciągniętymi szeroko na boki, trzymając hantle. Asystent lekko wprawia krzesło w powolny ruch obrotowy, cofa ręce ($M_{\text{zewn}} \approx 0$) i mierzy czas jednego obrotu $T_1$.
  2. Siedząca osoba płynnie przyciąga hantle blisko klatki piersiowej (asystent mierzy nowy czas jednego obrotu $T_2$), a potem ponownie rozkłada ramiona.
  3. **Opracowanie i wyjaśnienie:** Po przyciągnięciu hantli okres obrotu wyraźnie maleje ($T_2 < T_1$), więc prędkość kątowa rośnie, a po ich rozłożeniu wraca do początkowej małej wartości. Moment bezwładności układu „osoba + krzesło + hantle” maleje z $I_1$ do $I_2$, więc przy zachowanym $L = I\omega$ prędkość kątowa rośnie zgodnie ze wzorem $\omega_2 = \omega_1 \frac{I_1}{I_2}$.

  **Część B – Wirujące koło rowerowe (wektorowy charakter momentu pędu):**
  1. Siedząca na nieruchomym krześle osoba trzyma przed sobą koło rowerowe o osi ustawionej pionowo, które wcześniej rozkręcono w stronę przeciwną do wskazówek zegara (patrząc z góry – zgodnie z regułą prawej dłoni wektor własnego momentu pędu $\vec{L}_{\text{koła}}$ wskazuje pionowo w górę, $+L_0$).
  2. Siedząca osoba odwraca oś wirującego koła do góry nogami (o $180^\circ$).
  3. **Obserwacja i wyjaśnienie:** W chwili odwrócenia osi koła **krzesło wraz z osobą zaczyna obracać się w pierwotną stronę obrotu koła**! Ponieważ moment pędu jest **wektorem**, a łożysko krzesła nie wytwarza pionowej składowej momentu siły, pionowa składowa całkowitego momentu pędu układu pozostaje stała ($+L_0$). Zmiana pionowej składowej własnego momentu pędu koła z $+L_0$ na $-L_0$ wymusza obrót krzesła z osobą (i unoszonym kołem) wokół osi pionowej z momentem pędu równym $+2L_0$, tak aby suma nadal wynosiła $+L_0$: $(-L_0) + (+2L_0) = +L_0$!
```

Zobaczmy teraz, jak dokładnie policzyć zarówno nową prędkość kątową, jak i przyrost energii kinetycznej w zadaniu z karuzelą.

```derivation
prediction:
  question: 'Dziecko idzie ku osi. Która wielkość dla układu dziecka i karuzeli pozwoli obliczyć nową prędkość kątową?'
  choices:
    - label: 'Energia kinetyczna obrotu'
      correct: false
      feedback: 'Dziecko wykonuje pracę. Przy stałym $L$ energia $L^2/(2I)$ rośnie, gdy maleje $I$. Skorzystaj z braku zewnętrznego momentu siły.'
    - label: 'Moment pędu'
      correct: true
      feedback: 'Moment sił zewnętrznych względem osi jest zerowy. Z $I_1\omega_1=I_2\omega_2$ dostajesz od razu $\omega_2/\omega_1=I_1/I_2$.'
title: 'Przykład 1 – Dziecko podchodzące ku środkowi wirującej karuzeli'
intro: 'Dane: pozioma karuzela w kształcie jednorodnego pełnego krążka o masie $M = 100\ \text{kg}$ i promieniu $R = 2{,}0\ \text{m}$ obraca się bez tarcia z prędkością kątową $\omega_1 = 1{,}5\ \text{rad/s}$. Na samym skraju karuzeli ($r_1 = 2{,}0\ \text{m}$) stoi dziecko o masie $m = 25\ \text{kg}$ (traktujemy je jako punkt materialny). Dziecko przechodzi powoli w stronę środka karuzeli i zatrzymuje się w odległości $r_2 = 1{,}0\ \text{m}$ od osi. a) Wyznacz końcową prędkość kątową karuzeli $\omega_2$. b) Oblicz zmianę energii kinetycznej układu $\Delta E_k$ i wyjaśnij jej znak.'
idea: 'Siły tarcia między butami dziecka a podłogą karuzeli są siłami wewnętrznymi układu „karuzela + dziecko”, więc wypadkowy moment sił zewnętrznych wynosi zero ($M_{\text{zewn}} = 0$). Korzystamy z zasady zachowania momentu pędu $I_1\omega_1 = I_2\omega_2$, a potem obliczamy $E_{k,1}$ i $E_{k,2}$.'
parts:
  - label: 'a) obliczenie momentów bezwładności i końcowej prędkości kątowej'
    task: '\omega_2 = \frac{I_1}{I_2}\,\omega_1'
    steps:
      - text: 'Najpierw wyznaczamy moment bezwładności samej jednorodnej karuzeli ($I_k = \frac{1}{2}MR^2$):'
        eq: '\begin{gathered} I_k = \frac{1}{2} M R^2 = \frac{1}{2} \cdot 100\ \text{kg} \cdot (2{,}0\ \text{m})^2 \\ I_k = 50\ \text{kg} \cdot 4{,}0\ \text{m}^2 = 200\ \text{kg}\cdot\text{m}^2 \end{gathered}'
        op: 'Obliczamy całkowity moment bezwładności układu przed ($I_1$) i po przejściu dziecka ($I_2$)'
        why: 'Moment bezwładności układu jest sumą momentu bezwładności karuzeli $I_k$ oraz momentu bezwładności dziecka $m r^2$.'
      - eq: '\begin{gathered} I_1 = I_k + m r_1^2 = 200\ \text{kg}\cdot\text{m}^2 + 25\ \text{kg} \cdot (2{,}0\ \text{m})^2 = 300\ \text{kg}\cdot\text{m}^2 \\ I_2 = I_k + m r_2^2 = 200\ \text{kg}\cdot\text{m}^2 + 25\ \text{kg} \cdot (1{,}0\ \text{m})^2 = 225\ \text{kg}\cdot\text{m}^2 \end{gathered}'
        op: 'Zapisujemy zasadę zachowania momentu pędu $I_1\omega_1 = I_2\omega_2$ i wyznaczamy $\omega_2$'
        why: 'Łożysko osi karuzeli nie ma tarcia, a ciężar i pionowa reakcja podłoża są równoległe do osi obrotu – dlatego $M_{\text{zewn}} = 0$.'
      - eq: '\omega_2 = \frac{I_1}{I_2}\,\omega_1'
        op: 'Kontrolujemy jednostki i podstawiamy dane liczbowe'
        why: 'Iloraz momentów bezwładności $\frac{I_1}{I_2}$ jest bezwymiarowy, więc $\omega_2$ przyjmuje jednostkę $\omega_1$, czyli $\text{rad/s}$.'
      - eq: '\begin{gathered} \omega_2 = \frac{300\ \text{kg}\cdot\text{m}^2}{225\ \text{kg}\cdot\text{m}^2} \cdot 1{,}5\ \text{rad/s} \\ \omega_2 = \frac{4}{3} \cdot 1{,}5\ \text{rad/s} \end{gathered}'
        op: 'Wykonujemy mnożenie'
        why: '$\frac{4}{3} \cdot 1{,}5 = 2{,}0\ \text{rad/s}$ – karuzela wyraźnie przyspieszyła!'
    final: '\omega_2 = 2{,}0\ \text{rad/s}'
  - label: 'b) bilans energii kinetycznej układu'
    task: '\Delta E_k = E_{k,2} - E_{k,1}'
    steps:
      - text: 'Obliczamy energię kinetyczną ruchu obrotowego układu na początku ($E_{k,1}$) oraz na końcu ($E_{k,2}$):'
        eq: '\begin{gathered} E_{k,1} = \frac{1}{2} I_1 \omega_1^2 = \frac{1}{2} \cdot 300\ \text{kg}\cdot\text{m}^2 \cdot (1{,}5\ \text{rad/s})^2 \\ E_{k,1} = 150 \cdot 2{,}25\ \text{J} = 337{,}5\ \text{J} \end{gathered}'
        op: 'Analogicznie obliczamy końcową energię kinetyczną $E_{k,2}$'
        why: 'Jednostka: $\text{kg}\cdot\text{m}^2 \cdot \text{s}^{-2} = \text{J}$.'
      - eq: '\begin{gathered} E_{k,2} = \frac{1}{2} I_2 \omega_2^2 = \frac{1}{2} \cdot 225\ \text{kg}\cdot\text{m}^2 \cdot (2{,}0\ \text{rad/s})^2 \\ E_{k,2} = 112{,}5 \cdot 4{,}0\ \text{J} = 450\ \text{J} \end{gathered}'
        op: 'Odejmujemy $E_{k,1}$ od $E_{k,2}$, aby otrzymać przyrost energii $\Delta E_k$'
        why: 'Dodatnia wartość $\Delta E_k = +112{,}5\ \text{J}$ oznacza, że energia kinetyczna wzrosła o dokładnie $\frac{1}{3}$ (bo $\frac{I_1}{I_2} = \frac{4}{3}$) kosztem dodatniej pracy mięśni dziecka idącego ku osi wbrew tendencji do odrzucania na zewnątrz!'
    final: '\Delta E_k = 450\ \text{J} - 337{,}5\ \text{J} = +112{,}5\ \text{J}'
result: 'Karuzela przyspiesza do $\omega_2 = 2{,}0\ \text{rad/s}$, a energia kinetyczna układu rośnie o $\Delta E_k = +112{,}5\ \text{J}$ dzięki dodatniej pracy wykonanej przez mięśnie dziecka.'
```

```scene
experiment: 'Ustaw ten sam czas i dwa różne promienie. Porównaj kąty obrotu i energię. Skąd pochodzi dodatkowa energia, gdy skracasz promień?'
model: fizyka/piruet
title: 'Piruet bez zewnętrznego momentu sił'
caption: 'Dwie masy po 1 kg na lekkim pręcie modelują ramiona. Zachowujemy L = 2 kg·m²/s. Dla każdego ustawienia mierzymy obrót od tej samej pozycji, już po zmianie promienia.'
height: 434
start: steps
controls:
  - { id: 'promien', label: 'Odległość od osi', type: 'slider', min: 0.5, max: 1, step: 0.05, unit: 'm', value: 1 }
  - { id: 'czas', playbackSeconds: 4, label: 'Czas obrotu', type: 'slider', min: 0, max: 1.5, step: 0.05, unit: 's', value: 1 }
steps:
  - title: 'Szeroki rozstaw'
    text: 'Zielony punkt startuje na prawo od osi. Odczytaj, jaki kąt zakreśli w sekundę.'
    state: { promien: 1, czas: 1 }
  - title: 'Ramiona przy osi'
    text: 'Promień zmalał o połowę. Kąt zakreślony w sekundę rośnie czterokrotnie, podobnie jak energia kinetyczna. Skąd pochodzi dodatkowa energia?'
    state: { promien: 0.5, czas: 1 }
  - title: 'Ten sam kąt'
    text: 'Skróć czas do ćwierci sekundy i porównaj kąt z pierwszą próbą. Wzrost energii pokrywa praca przy zbliżaniu mas do osi.'
    state: { promien: 0.5, czas: 0.25 }
```

## Zderzenia obrotowe i kluczowa różnica między pędem a momentem pędu

W mechanice bryły sztywnej zasada zachowania momentu pędu jest również podstawowym narzędziem w **zderzeniach niesprężystych z obrotem** – dokładnie tak jak zasada zachowania pędu w zderzeniach prostoliniowych z klasy pierwszej.

```recap
title: Narzędzie przed zderzeniami obrotowymi – zderzenia niesprężyste i bilans energii
prompt: Zaraz połączymy dwa krążki w jeden układ oraz zderzymy kulę z zawieszonym prętem.
tabs:
  - label: Zderzenia doskonale niesprężyste
    text: 'Gdy dwa ciała poruszające się z różnymi prędkościami łączą się po zderzeniu i poruszają dalej razem, część początkowej energii kinetycznej ZAWSZE zamienia się w energię wewnętrzną (wskutek pracy sił tarcia lub odkształcenia): $\Delta E_{\text{str}} = E_{k,\text{pocz}} - E_{k,\text{końc}} > 0$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/zderzenia-sprezyste-i-niesprezyste
    linkLabel: Przypomnij zderzenia niesprężyste
  - label: Kiedy pęd nie jest zachowany?
    text: 'Pęd liniowy jest zachowany wyłącznie wtedy, gdy wypadkowa siła ZEWNĘTRZNA wynosi zero. Jeżeli ciało jest zamocowane na nieruchomym zawiasie (osi), to podczas uderzenia oś wywiera na ciało silny impuls reakcji – pęd liniowy NIE jest wtedy zachowany!'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/ped-poped-i-zasada-zachowania-pedu
    linkLabel: Wróć do warunków zachowania pędu
```

Przeanalizuj dwa klasyczne przykłady zderzeń obrotowych. W pierwszym (dwa współosiowe krążki) energia kinetyczna **maleje** wskutek pracy tarcia ślizgowego, choć moment pędu jest ściśle zachowany – zjawisko to stanowi energetyczną odwrotność piruetu!

```derivation
title: 'Przykład 2 – Opadnięcie nieruchomego krążka na obracającą się płytę'
intro: 'Dane: na obracającą się bez tarcia w łożysku poziomą płytę o momencie bezwładności $I_1 = 0{,}60\ \text{kg}\cdot\text{m}^2$ i prędkości kątowej $\omega_1 = 10\ \text{rad/s}$ opuszczono delikatnie i współosiowo drugi, początkowo nieruchomy krążek o momencie bezwładności $I_2 = 0{,}40\ \text{kg}\cdot\text{m}^2$. Po krótkim poślizgu oba krążki obracają się razem ze wspólną prędkością kątową $\omega$. Oblicz: a) wspólną prędkość kątową $\omega$, b) ilość rozproszonej energii mechanicznej $Q$ zamienionej w energię wewnętrzną (tzw. ciepło tarcia) podczas wyrównywania obrotów.'
idea: 'Siły tarcia między powierzchniami stykających się krążków są siłami wewnętrznymi układu (zgodnie z III zasadą Newtona tworzą równe i przeciwne momenty sił), więc całkowity moment pędu względem osi jest zachowany: $I_1\omega_1 = (I_1 + I_2)\omega$. Różnica energii kinetycznych $E_{k,\text{pocz}} - E_{k,\text{końc}}$ daje szukane ciepło $Q$.'
parts:
  - label: 'a) wspólna prędkość kątowa obu krążków'
    task: '\omega = \frac{I_1}{I_1 + I_2}\,\omega_1'
    steps:
      - text: 'Przed zetknięciem drugi krążek spoczywa ($\omega_2 = 0$), a po ustaniu poślizgu oba krążki stanowią jedną bryłę o momencie bezwładności $I_1 + I_2$. Z zasady zachowania momentu pędu:'
        eq: 'I_1 \omega_1 + 0 = (I_1 + I_2)\omega'
        op: 'Dzielimy obie strony przez sumę momentów bezwładności $(I_1 + I_2)$'
        why: 'Wyznaczamy wzór symboliczny na końcową prędkość kątową $\omega$ (analogiczny do zderzenia niesprężystego $v = \frac{m_1}{m_1 + m_2}v_1$).'
      - eq: '\omega = \frac{I_1}{I_1 + I_2}\,\omega_1'
        op: 'Kontrolujemy jednostki i podstawiamy dane liczbowe'
        why: 'Iloraz momentów bezwładności jest bezwymiarowy, więc wynik ma jednostkę $\text{rad/s}$.'
      - eq: '\begin{gathered} \omega = \frac{0{,}60\ \text{kg}\cdot\text{m}^2}{0{,}60\ \text{kg}\cdot\text{m}^2 + 0{,}40\ \text{kg}\cdot\text{m}^2} \cdot 10\ \text{rad/s} \\ \omega = \frac{0{,}60}{1{,}00} \cdot 10\ \text{rad/s} \end{gathered}'
        op: 'Wykonujemy mnożenie'
        why: 'Wspólna prędkość kątowa spada do $6{,}0\ \text{rad/s}$.'
    final: '\omega = 6{,}0\ \text{rad/s}'
  - label: 'b) ilość ciepła wydzielonego wskutek tarcia między krążkami'
    task: 'Q = E_{k,\text{pocz}} - E_{k,\text{końc}}'
    steps:
      - text: 'Obliczamy początkową energię kinetyczną układu (obraca się tylko pierwsza płyta):'
        eq: '\begin{gathered} E_{k,\text{pocz}} = \frac{1}{2} I_1 \omega_1^2 = \frac{1}{2} \cdot 0{,}60\ \text{kg}\cdot\text{m}^2 \cdot (10\ \text{rad/s})^2 \\ E_{k,\text{pocz}} = 0{,}30 \cdot 100\ \text{J} = 30\ \text{J} \end{gathered}'
        op: 'Obliczamy końcową energię kinetyczną obu krążków obracających się razem'
        why: 'Po wyrównaniu prędkości kątowych całkowity moment bezwładności wynosi $I_1 + I_2 = 1{,}00\ \text{kg}\cdot\text{m}^2$, a prędkość kątowa $\omega = 6{,}0\ \text{rad/s}$.'
      - eq: '\begin{gathered} E_{k,\text{końc}} = \frac{1}{2}(I_1 + I_2)\omega^2 \\ E_{k,\text{końc}} = \frac{1}{2} \cdot 1{,}00\ \text{kg}\cdot\text{m}^2 \cdot (6{,}0\ \text{rad/s})^2 = 18\ \text{J} \end{gathered}'
        op: 'Obliczamy ubytek energii mechanicznej zamieniony w ciepło tarcia $Q = E_{k,\text{pocz}} - E_{k,\text{końc}}$'
        why: 'Tarcie ślizgowe podczas wyrównywania prędkości wykonało ujemną pracę wewnętrzną, zamieniając dokładnie $40\%$ początkowej energii w ciepło – dokładnie tak działa sprzęgło cierne w samochodzie!'
    final: 'Q = 30\ \text{J} - 18\ \text{J} = 12\ \text{J}'
result: 'Po połączeniu oba krążki obracają się z prędkością kątową $\omega = 6{,}0\ \text{rad/s}$, a tarcie podczas poślizgu zamienia $Q = 12\ \text{J}$ energii mechanicznej w ciepło.'
```

Teraz przejdźmy do jednego z najważniejszych zadań koncepcyjnych z mechaniki bryły sztywnej: **kula uderza niesprężyście w koniec swobodnie zawieszonego pręta**.

```callout
kind: uwaga
title: 'Dlaczego przy uderzeniu w zawieszony pręt pęd NIE jest zachowany, a moment pędu JEST?'
text: |
  Wyobraź sobie jednorodny pręt wiszący pionowo na gładkiej poziomej osi $O$ w swoim górnym końcu. W dolny koniec pręta uderza poziomo lecąca kula z plasteliny i przykleja się do niego.

  - **Czy zachowany jest zwykły pęd liniowy $\vec{p}$ układu „kula + pręt”?** **NIE!** W ułamku sekundy zderzenia pręt gwałtownie szarpie za górny zawias $O$, a zawias odpowiada silną poziomą **siłą zewnętrzną reakcji** $\vec{R}_O$. Skoro działa niezerowa zewnętrzna siła pozioma, pęd liniowy układu ulega zmianie!
  - **Czy zachowany jest moment pędu $L$ względem osi zawieszenia $O$?** **TAK!** Choć siła reakcji zawiasu $\vec{R}_O$ jest bardzo duża, działa ona dokładnie **w samej osi $O$**, więc jej ramię wynosi $r_{\perp} = 0$, a moment siły wynosi $M_R = 0$! Zakładamy przy tym, że zderzenie trwa bardzo krótko, więc pręt w trakcie uderzenia nie zdąży odchylić się od pionu – siła ciężkości działa wtedy pionowo przez punkt $O$ i jej moment również wynosi zero. Zatem $M_{\text{zewn}, O} = 0$ i **moment pędu względem osi $O$ jest w trakcie zderzenia ściśle zachowany**!
```

```derivation
title: 'Przykład 3 – Uderzenie niesprężyste kuli w dolny koniec zawieszonego pręta'
intro: 'Dane: jednorodny cienki pręt o masie $M = 1{,}5\ \text{kg}$ i długości $l = 1{,}0\ \text{m}$ wisi pionowo i może obracać się bez tarcia wokół poziomej osi $O$ przechodzącej przez jego górny koniec ($I_{\text{pr}} = \frac{1}{3}Ml^2$). W dolny koniec spoczywającego pręta uderza krótko i prostopadle (poziomo) mała kula z plasteliny (traktowana jako punkt materialny) o masie $m = 0{,}50\ \text{kg}$ lecąca z prędkością $v_0 = 8{,}0\ \text{m/s}$ i przykleja się do niego. Oblicz: a) prędkość kątową $\omega$ pręta z kulą tuż po zderzeniu, b) ubytek energii kinetycznej układu podczas zderzenia.'
idea: 'Względem górnej osi zawieszenia $O$ reakcja osi ma zerowe ramię, więc stosujemy zasadę zachowania momentu pędu $L_1 = L_2$. Przed zderzeniem moment pędu niesie lecąca kula ($L_1 = m v_0 l$), a po zderzeniu obraca się pręt z przyklejoną kulą ($I_{\text{cał}} = \frac{1}{3}Ml^2 + ml^2$).'
parts:
  - label: 'a) prędkość kątowa układu tuż po zderzeniu'
    task: '\omega = \frac{m v_0}{\left(\frac{1}{3}M + m\right)l}'
    steps:
      - text: 'Przed zderzeniem pręt spoczywa, a kula leci poziomo w odległości prostopadłej $r_{\perp} = l$ od górnej osi $O$ ($\sin 90^\circ = 1$). Jej moment pędu względem $O$ wynosi $L_1 = m v_0 l$. Tuż po przyklejeniu kuli moment bezwładności układu wynosi $I_{\text{cał}} = I_{\text{pr}} + ml^2$. Z zasady zachowania momentu pędu względem osi $O$:'
        eq: 'm v_0 l = \left(\frac{1}{3} M l^2 + m l^2\right) \omega'
        op: 'Wyłączamy $l^2$ przed nawias po prawej stronie i dzielimy obie strony przez $l > 0$'
        why: 'Upraszczamy równanie na literach, zanim wstawimy liczby.'
      - eq: 'm v_0 = \left(\frac{1}{3} M + m\right) l \omega'
        op: 'Dzielimy obie strony przez $\left(\frac{1}{3}M + m\right)l$'
        why: 'Zyskujemy zwięzły wzór symboliczny. Sprawdzamy jednostki: $\frac{\text{kg}\cdot\text{m/s}}{\text{kg}\cdot\text{m}} = \frac{1}{\text{s}} = \text{rad/s}$.'
      - eq: '\omega = \frac{m v_0}{\left(\frac{1}{3} M + m\right) l}'
        op: 'Podstawiamy dane liczbowe z jednostkami'
        why: 'Zauważ, że $\frac{1}{3}M = \frac{1}{3} \cdot 1{,}5\ \text{kg} = 0{,}50\ \text{kg}$, więc w nawiasie dostajemy dokładnie $1{,}00\ \text{kg}$.'
      - eq: '\begin{gathered} \omega = \frac{0{,}50\ \text{kg} \cdot 8{,}0\ \text{m/s}}{\left(\frac{1}{3} \cdot 1{,}5\ \text{kg} + 0{,}50\ \text{kg}\right) \cdot 1{,}0\ \text{m}} \\ \omega = \frac{4{,}0\ \text{kg}\cdot\text{m/s}}{1{,}00\ \text{kg} \cdot 1{,}0\ \text{m}} \end{gathered}'
        op: 'Wykonujemy dzielenie'
        why: 'Pręt z przyklejoną kulą rozpoczyna ruch w górę z prędkością kątową $4{,}0\ \text{rad/s}$ (dolny koniec ma prędkość liniową $v = \omega l = 4{,}0\ \text{m/s}$).'
    final: '\omega = 4{,}0\ \text{rad/s}'
  - label: 'b) strata energii mechanicznej podczas zderzenia niesprężystego'
    task: '\Delta E_{\text{str}} = E_{k,1} - E_{k,2}'
    steps:
      - text: 'Przed zderzeniem energię kinetyczną ma wyłącznie lecąca kula:'
        eq: '\begin{gathered} E_{k,1} = \frac{1}{2} m v_0^2 = \frac{1}{2} \cdot 0{,}50\ \text{kg} \cdot (8{,}0\ \text{m/s})^2 \\ E_{k,1} = 16\ \text{J} \end{gathered}'
        op: 'Obliczamy całkowity moment bezwładności po zderzeniu oraz energię kinetyczną obrotu $E_{k,2} = \frac{1}{2}I_{\text{cał}}\omega^2$'
        why: 'Po zderzeniu cały układ obraca się sztywno wokół nieruchomej osi $O$, więc jego całkowitą energią kinetyczną jest energia ruchu obrotowego $\frac{1}{2}I_{\text{cał}}\omega^2$.'
      - eq: '\begin{gathered} I_{\text{cał}} = \left(\frac{1}{3} \cdot 1{,}5 + 0{,}50\right)\ \text{kg} \cdot (1{,}0\ \text{m})^2 = 1{,}00\ \text{kg}\cdot\text{m}^2 \\ E_{k,2} = \frac{1}{2} \cdot 1{,}00\ \text{kg}\cdot\text{m}^2 \cdot (4{,}0\ \text{rad/s})^2 = 8{,}0\ \text{J} \end{gathered}'
        op: 'Odejmujemy $E_{k,2}$ od $E_{k,1}$'
        why: 'Dokładnie połowa początkowej energii kinetycznej ($8{,}0\ \text{J}$) zamieniła się w ciepło i energię trwałego odkształcenia plasteliny.'
    final: '\Delta E_{\text{str}} = 16\ \text{J} - 8{,}0\ \text{J} = 8{,}0\ \text{J}'
result: 'Tuż po zderzeniu pręt z kulą uzyskuje prędkość kątową $\omega = 4{,}0\ \text{rad/s}$, a podczas niesprężystego zderzenia $8{,}0\ \text{J}$ energii kinetycznej (czyli $50\%$) zamienia się w energię wewnętrzną.'
```

### Kosmiczny epilog: planety i pulsary

Zasada zachowania momentu pędu rządzi także skalą astronomiczną – wrócimy do niej już w następnym rozdziale przy prawach Keplera! Siła grawitacji, jaką Słońce przyciąga planetę lub kometę, jest **siłą centralną** – działa stale wzdłuż linii łączącej planetę ze Słońcem. Jej ramię względem Słońca wynosi więc zero ($r_{\perp} = 0$), a moment siły wynosi $M = 0$. Dlatego moment pędu planety względem Słońca ($L = m v r \sin\alpha$) jest stały na całej orbicie! Zarówno w punkcie najbliższym Słońcu (peryhelium), jak i w punkcie najdalszym (aphelium) wektor prędkości jest prostopadły do promienia wodzącego ($\alpha = 90^\circ$, $\sin 90^\circ = 1$). W peryhelium odległość $r_p$ jest najmniejsza, więc prędkość $v_p$ musi być największa; w aphelium odległość $r_a$ jest największa, więc prędkość $v_a$ jest najmniejsza:

$$
r_p v_p = r_a v_a
$$

Dokładnie tak samo, gdy masywna gwiazda pod koniec życia zapada się grawitacyjnie z promienia setek tysięcy kilometrów do gwiazdy neutronowej o promieniu zaledwie kilkunastu kilometrów, jej moment bezwładności spada miliardy razy – a prędkość kątowa rośnie odpowiednio miliardy razy, tworząc szybko wirujący **pulsar**!

## Zadania do samodzielnego rozwiązania

Rozwiąż poniższe trzy zadania na kartce. W każdym sprawdź najpierw, względem jakiej osi wypadkowy moment sił zewnętrznych wynosi zero, a dopiero potem odsłoń rozwiązanie.

```reveal
title: 'Zadanie 1: Piruet łyżwiarski – częstotliwość obrotów i praca mięśni'
prompt: 'Osoba wykonująca piruet na lodzie (zaniedbujemy tarcie łyżew o lód i opór powietrza) obraca się z rozłożonymi ramionami z częstotliwością $f_1 = 1{,}0\ \text{Hz}$, mając moment bezwładności $I_1 = 3{,}6\ \text{kg}\cdot\text{m}^2$. Następnie przyciąga ramiona blisko tułowia, zmniejszając swój moment bezwładności do $I_2 = 1{,}2\ \text{kg}\cdot\text{m}^2$. Oblicz: a) końcową częstotliwość obrotów $f_2$, b) pracę $W$ wykonaną przez mięśnie podczas przyciągania ramion (wynik podaj z dokładnością do trzech cyfr znaczących).'
hint: 'Skoro $\omega = 2\pi f$, zasada zachowania momentu pędu $I_1 \omega_1 = I_2 \omega_2$ pozwala zapisać od razu $I_1 f_1 = I_2 f_2$. Pracę mięśni oblicz z różnicy energii kinetycznych $W = E_{k,2} - E_{k,1}$.'
intro: 'Dane: $I_1 = 3{,}6\ \text{kg}\cdot\text{m}^2$, $I_2 = 1{,}2\ \text{kg}\cdot\text{m}^2$, $f_1 = 1{,}0\ \text{Hz}$.'
idea: 'Przy braku zewnętrznych momentów siły zachowany jest moment pędu, co wyznacza $f_2$. Przyrost energii kinetycznej ruchu obrotowego jest równy pracy wewnętrznych sił mięśni.'
parts:
  - label: 'a) końcowa częstotliwość obrotów'
    task: 'f_2 = \frac{I_1}{I_2}\,f_1'
    steps:
      - text: 'Podstawiamy $\omega_1 = 2\pi f_1$ oraz $\omega_2 = 2\pi f_2$ do zasady zachowania momentu pędu $I_1\omega_1 = I_2\omega_2$:'
        eq: 'I_1 \cdot 2\pi f_1 = I_2 \cdot 2\pi f_2'
        op: 'Dzielimy obie strony przez $2\pi I_2$'
        why: 'Czynnik $2\pi$ skraca się całkowicie, a częstotliwość rośnie odwrotnie proporcjonalnie do momentu bezwładności.'
      - eq: 'f_2 = \frac{I_1}{I_2}\,f_1'
        op: 'Podstawiamy dane liczbowe z jednostkami'
        why: 'Moment bezwładności zmalał trzy razy ($\frac{3{,}6}{1{,}2} = 3$), więc częstotliwość musi wzrosnąć trzy razy.'
      - eq: 'f_2 = \frac{3{,}6\ \text{kg}\cdot\text{m}^2}{1{,}2\ \text{kg}\cdot\text{m}^2} \cdot 1{,}0\ \text{Hz}'
        op: 'Wykonujemy dzielenie i mnożenie'
        why: 'Jednostka: $\text{Hz}$.'
    final: 'f_2 = 3{,}0\ \text{Hz}'
  - label: 'b) praca wykonana przez mięśnie podczas przyciągania ramion'
    task: 'W = E_{k,2} - E_{k,1}'
    steps:
      - text: 'Wyznaczamy prędkości kątowe: $\omega_1 = 2\pi f_1 = 2\pi\ \text{rad/s}$ oraz $\omega_2 = 2\pi f_2 = 6\pi\ \text{rad/s}$. Obliczamy początkową energię kinetyczną $E_{k,1}$:'
        eq: '\begin{gathered} E_{k,1} = \frac{1}{2} I_1 \omega_1^2 = \frac{1}{2} \cdot 3{,}6\ \text{kg}\cdot\text{m}^2 \cdot (2\pi\ \text{rad/s})^2 \\ E_{k,1} = 1{,}8 \cdot 4\pi^2\ \text{J} = 7{,}2\pi^2\ \text{J} \end{gathered}'
        op: 'Obliczamy końcową energię kinetyczną $E_{k,2} = \frac{1}{2}I_2\omega_2^2$'
        why: 'Sprawdź intuicję: skoro $I$ zmalało $3$ razy, a $\omega$ wzrosło $3$ razy, to $E_k = \frac{L^2}{2I}$ musi być dokładnie $3$ razy większe ($21{,}6\pi^2\ \text{J}$).'
      - eq: '\begin{gathered} E_{k,2} = \frac{1}{2} \cdot 1{,}2\ \text{kg}\cdot\text{m}^2 \cdot (6\pi\ \text{rad/s})^2 \\ E_{k,2} = 0{,}6 \cdot 36\pi^2\ \text{J} = 21{,}6\pi^2\ \text{J} \end{gathered}'
        op: 'Obliczamy pracę mięśni $W = E_{k,2} - E_{k,1}$ i wstawiamy $\pi^2 \approx 9{,}8696$'
        why: 'Różnica $21{,}6\pi^2 - 7{,}2\pi^2 = 14{,}4\pi^2\ \text{J} \approx 142{,}1\ \text{J}$.'
    final: 'W = 14{,}4\pi^2\ \text{J} \approx 142\ \text{J}'
result: 'Częstotliwość obrotów wzrasta trzykrotnie do $f_2 = 3{,}0\ \text{Hz}$, a mięśnie wykonują pracę $W \approx 142\ \text{J}$.'
```

```reveal
title: 'Zadanie 2: Prędkość komety w aphelium z zasady zachowania momentu pędu'
prompt: 'Kometa porusza się po wydłużonej orbicie eliptycznej wokół nieruchomego Słońca (pomijamy oddziaływanie z planetami). W punkcie najbliższym Słońcu (peryhelium), oddalonym od Słońca o $r_p = 0{,}50\ \text{j.a.}$ (jednostki astronomicznej), jej prędkość wynosi $v_p = 54\ \text{km/s}$. W punkcie najdalszym (aphelium) odległość od Słońca wynosi $r_a = 4{,}5\ \text{j.a.}$. Uzasadnij, dlaczego moment pędu komety względem Słońca jest zachowany, i oblicz jej prędkość $v_a$ w aphelium.'
hint: 'W obu skrajnych punktach elipsy (peryhelium i aphelium) wektor prędkości komety jest prostopadły do promienia wodzącego łączącego ją ze Słońcem ($\alpha = 90^\circ$), więc $L = m v r$. Zwróć uwagę, że jednostki odległości skracają się bez przeliczania $\text{j.a.}$ na metry!'
intro: 'Dane: $r_p = 0{,}50\ \text{j.a.}$, $v_p = 54\ \text{km/s}$, $r_a = 4{,}5\ \text{j.a.}$.'
idea: 'Siła grawitacji Słońca jest siłą centralną (celuje dokładnie w Słońce), więc jej moment względem Słońca wynosi zero. Z zachowania momentu pędu dostajemy $m v_p r_p = m v_a r_a$.'
parts:
  - task: 'v_a = v_p\,\frac{r_p}{r_a}'
    steps:
      - text: 'Prosta działania siły grawitacji przechodzi zawsze przez środek Słońca ($r_{\perp} = 0 \implies M = 0$), zatem moment pędu komety względem Słońca jest stały. W peryhelium i w aphelium wektor prędkości jest prostopadły do promienia wodzącego ($\sin 90^\circ = 1$):'
        eq: 'm v_p r_p = m v_a r_a'
        op: 'Dzielimy obie strony przez masę komety $m > 0$ oraz przez odległość $r_a$'
        why: 'Masa komety $m$ skraca się całkowicie, a prędkość w aphelium jest odwrotnie proporcjonalna do odległości od Słońca.'
      - eq: 'v_a = v_p\,\frac{r_p}{r_a}'
        op: 'Kontrolujemy jednostki i podstawiamy dane liczbowe'
        why: 'Jednostki odległości ($\text{j.a.}$) skracają się w ułamku $\frac{r_p}{r_a}$ – nie trzeba przeliczać ich na metry; wynik otrzymujemy bezpośrednio w $\text{km/s}$.'
      - eq: '\begin{gathered} v_a = 54\ \text{km/s} \cdot \frac{0{,}50\ \text{j.a.}}{4{,}5\ \text{j.a.}} \\ v_a = 54\ \text{km/s} \cdot \frac{1}{9} \end{gathered}'
        op: 'Wykonujemy dzielenie'
        why: 'Kometa jest w aphelium dziewięć razy dalej od Słońca niż w peryhelium, więc porusza się dziewięć razy wolniej.'
    final: 'v_a = 6{,}0\ \text{km/s}'
result: 'Ponieważ grawitacja Słońca jest siłą centralną ($M = 0$), moment pędu komety jest zachowany, a jej prędkość w aphelium wynosi $v_a = 6{,}0\ \text{km/s}$.'
```

```reveal
title: 'Zadanie 3: Zderzenie dwóch krążków obracających się w przeciwnych kierunkach'
prompt: 'Krążek 1 o momencie bezwładności $I_1 = 0{,}50\ \text{kg}\cdot\text{m}^2$ obraca się bez tarcia na pionowej osi przeciwnie do ruchu wskazówek zegara z wartością prędkości kątowej $\omega_1 = 8{,}0\ \text{rad/s}$. Opada na niego współosiowo krążek 2 o momencie bezwładności $I_2 = 0{,}30\ \text{kg}\cdot\text{m}^2$, obracający się **zgodnie z ruchem wskazówek zegara** z wartością prędkości kątowej $\omega_2 = 4{,}0\ \text{rad/s}$. Po ustaniu poślizgu oba krążki obracają się razem. Wyznacz: a) wspólną prędkość kątową $\omega$ oraz kierunek wspólnego obrotu, b) ilość energii mechanicznej $Q$ zamienionej wskutek tarcia w energię wewnętrzną (ciepło tarcia).'
hint: 'Pamiętaj o znakach! Przyjmij znak $+$ dla obrotu przeciwnie do wskazówek zegara (krążek 1) i znak $-$ dla obrotu zgodnie ze wskazówkami zegara (krążek 2). Całkowity początkowy moment pędu wynosi więc $L_{\text{pocz}} = I_1\omega_1 - I_2\omega_2$.'
intro: 'Dane: $I_1 = 0{,}50\ \text{kg}\cdot\text{m}^2$, $\omega_1 = 8{,}0\ \text{rad/s}$ (zwrot $+$), $I_2 = 0{,}30\ \text{kg}\cdot\text{m}^2$, $\omega_2 = 4{,}0\ \text{rad/s}$ (zwrot $-$).'
idea: 'Tarcie między krążkami jest siłą wewnętrzną ($M_{\text{zewn}} = 0$), więc algebraiczna suma momentów pędu (ze znakami!) jest zachowana. Znak wyniku $\omega$ wskaże kierunek końcowego obrotu.'
parts:
  - label: 'a) wspólna prędkość kątowa i kierunek obrotu'
    task: '\omega = \frac{I_1\omega_1 - I_2\omega_2}{I_1 + I_2}'
    steps:
      - text: 'Przyjmujemy obrót przeciwnie do wskazówek zegara za dodatni ($+$). Z zasady zachowania momentu pędu względem wspólnej osi obrotu:'
        eq: 'I_1 \omega_1 - I_2 \omega_2 = (I_1 + I_2)\omega'
        op: 'Dzielimy obie strony przez całkowity moment bezwładności $(I_1 + I_2)$'
        why: 'Znak licznika rozstrzygnie, który z krążków miał większy początkowy moment pędu i wyznaczy kierunek wspólnego obrotu.'
      - eq: '\omega = \frac{I_1\omega_1 - I_2\omega_2}{I_1 + I_2}'
        op: 'Podstawiamy dane liczbowe z jednostkami'
        why: 'Jednostka: $\frac{\text{kg}\cdot\text{m}^2 \cdot \text{rad/s}}{\text{kg}\cdot\text{m}^2} = \text{rad/s}$.'
      - eq: '\begin{gathered} \omega = \frac{(0{,}50 \cdot 8{,}0 - 0{,}30 \cdot 4{,}0)\ \text{kg}\cdot\text{m}^2\cdot\text{rad/s}}{(0{,}50 + 0{,}30)\ \text{kg}\cdot\text{m}^2} \\ \omega = \frac{(4{,}0 - 1{,}2)\ \text{kg}\cdot\text{m}^2/\text{s}}{0{,}80\ \text{kg}\cdot\text{m}^2} = \frac{+2{,}8}{0{,}80}\ \text{rad/s} \end{gathered}'
        op: 'Wykonujemy dzielenie i interpretujemy znak plus'
        why: 'Wynik dodatni ($+3{,}5\ \text{rad/s}$) oznacza, że oba połączone krążki obracają się w stronę pierwotnego obrotu krążka 1 (przeciwnie do wskazówek zegara).'
    final: '\omega = +3{,}5\ \text{rad/s}\ \text{(przeciwnie do wskazówek zegara)}'
  - label: 'b) ilość ciepła wydzielonego podczas poślizgu'
    task: 'Q = E_{k,\text{pocz}} - E_{k,\text{końc}}'
    steps:
      - text: 'Energia kinetyczna jest zawsze dodatnia (prędkość kątowa występuje w kwadracie!), więc początkowa energia kinetyczna stanowi **sumę** energii obu krążków:'
        eq: '\begin{gathered} E_{k,\text{pocz}} = \frac{1}{2} I_1 \omega_1^2 + \frac{1}{2} I_2 \omega_2^2 \\ E_{k,\text{pocz}} = \frac{1}{2}\cdot 0{,}50\ \text{kg}\cdot\text{m}^2 \cdot (8{,}0\ \text{rad/s})^2 \\ {} + \frac{1}{2}\cdot 0{,}30\ \text{kg}\cdot\text{m}^2 \cdot (4{,}0\ \text{rad/s})^2 \\ E_{k,\text{pocz}} = 16{,}0\ \text{J} + 2{,}4\ \text{J} = 18{,}4\ \text{J} \end{gathered}'
        op: 'Obliczamy końcową energię kinetyczną połączonych krążków'
        why: 'Łączny moment bezwładności to $0{,}80\ \text{kg}\cdot\text{m}^2$, a prędkość kątowa to $3{,}5\ \text{rad/s}$ ($3{,}5^2 = 12{,}25$).'
      - eq: '\begin{gathered} E_{k,\text{końc}} = \frac{1}{2}(I_1 + I_2)\omega^2 \\ E_{k,\text{końc}} = \frac{1}{2} \cdot 0{,}80\ \text{kg}\cdot\text{m}^2 \cdot (3{,}5\ \text{rad/s})^2 = 4{,}9\ \text{J} \end{gathered}'
        op: 'Odejmujemy $E_{k,\text{końc}}$ od $E_{k,\text{pocz}}$'
        why: 'Ponieważ krążki kręciły się w przeciwne strony, tarcie rozproszyło na ciepło aż $73\%$ początkowej energii kinetycznej!'
    final: 'Q = 18{,}4\ \text{J} - 4{,}9\ \text{J} = 13{,}5\ \text{J}'
result: 'Po ustaniu poślizgu oba krążki obracają się przeciwnie do wskazówek zegara z prędkością kątową $\omega = 3{,}5\ \text{rad/s}$, a tarcie wydziela $Q = 13{,}5\ \text{J}$ ciepła.'
```

## Sprawdź się

```quiz
title: 'Quiz: Moment pędu i zasada zachowania momentu pędu'
questions:
  - question: 'Mały klocek o masie $m = 2{,}0\ \text{kg}$ ślizga się po gładkim stole ze stałą prędkością $v = 3{,}0\ \text{m/s}$ wzdłuż prostej odległej od ustalonego punktu $O$ o $r_{\perp} = 0{,}50\ \text{m}$. Ile wynosi wartość momentu pędu tego klocka względem punktu $O$?'
    options:
      - text: '$0\ \text{kg}\cdot\text{m}^2/\text{s}$, ponieważ klocek porusza się po linii prostej i nie obraca się.'
        feedback: 'Moment pędu punktu materialnego względem punktu $O$ wynosi $L = m v r_{\perp}$ i jest niezerowy zawsze wtedy, gdy prosta ruchu nie przechodzi przez punkt $O$!'
      - text: '$6{,}0\ \text{kg}\cdot\text{m}^2/\text{s}$'
        feedback: '$6{,}0\ \text{kg}\cdot\text{m/s}$ to zwykły pęd liniowy $p = mv$. Zapomniano pomnożyć go przez ramię $r_{\perp} = 0{,}50\ \text{m}$.'
      - text: '$1{,}5\ \text{kg}\cdot\text{m}^2/\text{s}$'
        feedback: 'Z definicji $L = m v r_{\perp} = 2{,}0 \cdot 3{,}0 \cdot 0{,}50 = 3{,}0\ \text{kg}\cdot\text{m}^2/\text{s}$ – tu błędnie pomnożono jeszcze przez $\frac{1}{2}$.'
      - text: '$3{,}0\ \text{kg}\cdot\text{m}^2/\text{s}$'
        correct: true
    explanation: 'Moment pędu punktu materialnego względem punktu $O$ wynosi $L = r_{\perp} m v = 0{,}50\ \text{m} \cdot 2{,}0\ \text{kg} \cdot 3{,}0\ \text{m/s} = 3{,}0\ \text{kg}\cdot\text{m}^2/\text{s}$ i pozostaje stały podczas całego ruchu po tej prostej.'
  - question: 'Podczas piruetu na lodzie (bez oporów zewnętrznych) osoba przyciąga ramiona do tułowia, zmniejszając swój moment bezwładności dokładnie dwukrotnie ($I_2 = \frac{1}{2}I_1$). Jak zmieniają się jej prędkość kątowa $\omega$ oraz energia kinetyczna ruchu obrotowego $E_k$?'
    options:
      - text: 'Prędkość kątowa rośnie $2$ razy, a energia kinetyczna pozostaje bez zmian.'
        feedback: 'Moment pędu $L = I\omega$ jest stały, więc $E_k = \frac{L^2}{2I}$ NIE jest stałe – gdy $I$ maleje $2$ razy, $E_k$ rośnie $2$ razy!'
      - text: 'Zarówno prędkość kątowa, jak i energia kinetyczna rosną $2$ razy (dzięki dodatniej pracy mięśni).'
        correct: true
      - text: 'Prędkość kątowa rośnie $2$ razy, a energia kinetyczna rośnie $4$ razy.'
        feedback: 'W $E_k = \frac{1}{2}I\omega^2$ czynnik $\omega^2$ rośnie $4$ razy, ale jednocześnie moment bezwładności $I$ maleje $2$ razy, więc iloczyn $I\omega^2$ rośnie tylko $\frac{4}{2} = 2$ razy.'
      - text: 'Prędkość kątowa rośnie $4$ razy, a energia kinetyczna rośnie $2$ razy.'
        feedback: 'Z zasady zachowania momentu pędu $I_1\omega_1 = I_2\omega_2$: dwukrotny spadek $I$ powoduje dokładnie dwukrotny wzrost $\omega$.'
    explanation: 'Skoro $I_1\omega_1 = I_2\omega_2$ i $I_2 = \frac{1}{2}I_1$, to $\omega_2 = 2\omega_1$. Wówczas $E_{k,2} = \frac{L^2}{2I_2} = \frac{L^2}{2 \cdot \frac{1}{2}I_1} = 2 E_{k,1}$. Dodatkowa energia pochodzi z pracy mięśni.'
  - question: 'Na obracającą się bez tarcia płytę o momencie bezwładności $I$ i prędkości kątowej $\omega_0$ opada współosiowo druga, identyczna (początkowo nieruchoma) płyta o momencie bezwładności $I$. Jaka część początkowej energii kinetycznej zamienia się w ciepło wskutek tarcia między płytami?'
    options:
      - text: '$0\%$ – energia kinetyczna jest zachowana.'
        feedback: 'Podczas wyrównywania prędkości kątowych płyty ślizgają się względem siebie i działa tarcie kinetyczne, które rozprasza energię na ciepło.'
      - text: '$25\%$'
        feedback: 'Końcowa prędkość kątowa spada do $\frac{1}{2}\omega_0$, a łączny moment bezwładności rośnie do $2I$. Końcowa energia wynosi $\frac{1}{2}(2I)(\frac{1}{2}\omega_0)^2 = \frac{1}{2}E_{k,0}$, więc znika $50\%$, nie $25\%$.'
      - text: '$50\%$'
        correct: true
      - text: '$75\%$'
        feedback: 'Gdyby moment bezwładności się nie zmienił, spadek $\omega$ o połowę zmniejszyłby $E_k$ o $75\%$. Tu jednak łączny moment bezwładności wzrósł z $I$ do $2I$, więc zostaje połowa energii i znika $50\%$.'
    explanation: 'Z zachowania momentu pędu $I\omega_0 = 2I\omega \implies \omega = \frac{1}{2}\omega_0$. Końcowa energia wynosi $E_{k,2} = \frac{1}{2}(2I)\left(\frac{\omega_0}{2}\right)^2 = \frac{1}{4}I\omega_0^2 = \frac{1}{2}E_{k,1}$, więc dokładnie $50\%$ energii zamienia się w ciepło.'
  - question: 'Mała kula z plasteliny uderza poziomo w dolny koniec swobodnie wiszącego jednorodnego pręta zamocowanego bez tarcia na górnej poziomej osi $O$ i przykleja się do niego. Która wielkość jest zachowana w trakcie tego krótkiego zderzenia?'
    options:
      - text: 'Moment pędu układu „kula + pręt” względem osi zawieszenia $O$, natomiast ani pęd liniowy, ani energia kinetyczna nie są zachowane.'
        correct: true
      - text: 'Zarówno pęd liniowy, jak i moment pędu względem osi $O$, lecz nie energia kinetyczna.'
        feedback: 'Podczas uderzenia górna oś $O$ działa na pręt niezerową poziomą siłą zewnętrzną reakcji, dlatego pęd liniowy układu NIE jest zachowany!'
      - text: 'Zarówno moment pędu względem osi $O$, jak i energia kinetyczna układu.'
        feedback: 'Zderzenie z przyklejeniem kuli z plasteliny jest doskonale niesprężyste – część energii kinetycznej zamienia się w ciepło i energię odkształcenia.'
      - text: 'Żadna z tych wielkości nie jest zachowana, ponieważ oś $O$ wywiera na pręt siłę zewnętrzną.'
        feedback: 'Siła reakcji osi $O$ działa dokładnie w samej osi ($r_{\perp} = 0$), więc jej moment względem osi $O$ wynosi zero – dzięki temu moment pędu względem $O$ jest zachowany!'
    explanation: 'Siła reakcji osi zawieszenia $O$ zmienia pęd liniowy układu, ale ma zerowe ramię względem osi $O$ ($M_R = 0$), więc moment pędu względem $O$ jest ściśle zachowany. Zderzenie z przyklejeniem jest niesprężyste, więc energia kinetyczna maleje.'
  - question: 'Dlaczego prędkość liniowa planety obiegającej Słońce po orbicie eliptycznej rośnie, gdy planeta zbliża się do Słońca?'
    options:
      - text: 'Ponieważ Słońce wywiera na planetę niezerowy moment siły przyspieszający jej obrót.'
        feedback: 'Siła grawitacji jest siłą centralną skierowaną ku Słońcu – jej ramię względem Słońca wynosi zero, więc moment siły jest równy zeru!'
      - text: 'Ponieważ masa planety maleje w pobliżu Słońca.'
        feedback: 'Masa planety pozostaje stała wzdłuż całej orbity.'
      - text: 'Ponieważ siła grawitacji jest siłą centralną o zerowym momencie względem Słońca, więc przy zachowanym momencie pędu $L = m v r_{\perp}$ maleniu ramienia pędu $r_{\perp} = r\sin\alpha$ (od aphelium do peryhelium) towarzyszy wzrost prędkości $v$.'
        correct: true
      - text: 'Ponieważ energia kinetyczna planety na orbicie eliptycznej jest stała.'
        feedback: 'Stała jest suma energii kinetycznej i potencjalnej grawitacji – sama energia kinetyczna rośnie przy zbliżaniu się do Słońca kosztem spadku energii potencjalnej.'
    explanation: 'Siła grawitacji Słońca celuje dokładnie w Słońce ($r_{\perp, F} = 0$), więc jej moment wynosi $M = 0$ i moment pędu planety względem Słońca ($L = m v r_{\perp}$) jest zachowany. Gdy planeta zbliża się od aphelium do peryhelium, odległość prostej stycznej do orbity od Słońca ($r_{\perp} = r\sin\alpha$) maleje (w peryhelium i aphelium $\alpha = 90^\circ$, więc $r_p v_p = r_a v_a$), dlatego prędkość $v$ rośnie.'
```

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Moment pędu** punktu materialnego względem osi $O$ wynosi $L = r p \sin\alpha = m v r \sin\alpha = r_{\perp} p$, a bryły sztywnej wokół stałej osi symetrii $L = I\omega$ (jednostka SI: $\text{kg}\cdot\text{m}^2/\text{s} = \text{J}\cdot\text{s}$).
  - Ogólna postać **II zasady dynamiki dla ruchu obrotowego** brzmi $M_{\text{wyp}} = \frac{\Delta L}{\Delta t}$ i obowiązuje nawet wtedy, gdy moment bezwładności $I$ zmienia się w czasie.
  - **Zasada zachowania momentu pędu:** gdy wypadkowy moment sił zewnętrznych względem wybranej osi wynosi zero ($M_{\text{zewn}} = 0$), całkowity moment pędu układu pozostaje stały ($I_1\omega_1 = I_2\omega_2$).
  - Gdy podczas obrotu maleje moment bezwładności ($I_2 < I_1$) przy zachowanym $L$, energia kinetyczna $E_{k,\text{obr}} = \frac{L^2}{2I}$ **rośnie** dzięki dodatniej pracy sił wewnętrznych (np. mięśni). Natomiast w zderzeniach niesprężystych krążków lub kuli z prętem część energii kinetycznej zamienia się w ciepło.
  - W zderzeniu kuli z prętem na stałej osi $O$ zwykły pęd liniowy nie jest zachowany (działa siła reakcji osi), lecz moment pędu względem osi $O$ **jest zachowany**, ponieważ ramię siły reakcji osi wynosi zero.
```
