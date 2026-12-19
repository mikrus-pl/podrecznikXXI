---
title: 'Rozszerzalność cieplna, bilans cieplny, przemiany fazowe i anomalie wody'
requirements: ["VI.1", "VI.2", "VI.4", "VI.5", "VI.6", "VI.7", "VI.17.a", "VI.17.b", "VI.17.c"]
minutes: 50
status: recenzja
goals:
  - obliczysz przyrost długości pręta oraz objętości cieczy i ciał stałych przy zmianie temperatury i wyprowadzisz związek $\beta \approx 3\alpha$ dla ciał izotropowych,
  - wyjaśnisz dwa sposoby zmiany energii wewnętrznej (ciepło i pracę) oraz przyczynę stałej temperatury podczas przemian fazowych w równowadze faz,
  - ułożysz i rozwiążesz pełny bilans cieplny układu izolowanego z udziałem kalorymetru i przemian fazowych, weryfikując warunek całkowitego lub częściowego stopienia lodu,
  - uzasadnisz przyrodnicze i klimatyczne skutki anomalnej rozszerzalności wody oraz jej dużego ciepła właściwego i ciepła parowania.
keywords: [rozszerzalność cieplna liniowa, rozszerzalność objętościowa, szczelina dylatacyjna, energia wewnętrzna, równowaga termodynamiczna, bilans cieplny, kalorymetr, ciepło właściwe, ciepło topnienia, ciepło parowania, anomalia wody]
---

## Dlaczego w upalne lato szyny kolejowe potrafią się wygiąć, a zimą jezioro zamarza wyłącznie od góry?

Gdy w środku lipcowego upału jedziesz pociągiem albo przechodzisz przez długi stalowy most, na łączeniach przęseł widać metalowe grzebienie ze szczelinami szerokości kilku centymetrów. Zimą te szczeliny są wyraźnie szersze, latem niemal się zamykają. Gdyby inżynierowie połączyli wielometrowe szyny „na styk” bez luzu, stal podczas nagrzewania nie miałaby się dokąd rozciągnąć i napierające na siebie odcinki wygięłyby tor w literę S.

A teraz przenieś się nad głębokie jezioro w mroźny styczeń. Powietrze ma $-15\ ^\circ\text{C}$, powierzchnię skuwa gruba warstwa lodu, ale przy dnie woda utrzymuje stabilną temperaturę około $+4\ ^\circ\text{C}$ – właśnie dlatego ryby i rośliny wodne przeżywają zimę. Niemal wszystkie znane substancje kurczą się podczas ochładzania, a ich faza stała jest gęstsza od ciekłej i tonie. Woda łamie obie te reguły! W tej lekcji połączymy mikroskopowy obraz drgających atomów i wiązań międzycząsteczkowych z precyzyjnymi równaniami rozszerzalności cieplnej, energii wewnętrznej, bilansu cieplnego i przemian fazowych.

```recap
title: Zanim zaczniesz – odśwież podstawy ciepła, temperatury i przemian fazowych
prompt: Wybierz kartę, jeśli chcesz szybko przypomnieć sobie definicję energii wewnętrznej, ciepła właściwego, przemian stanów skupienia albo rozszerzalności z kursu podstawowego.
tabs:
  - label: Rozszerzalność z podstawy
    text: 'Wzrost temperatury przyspiesza ruch chaotyczny atomów i cząsteczek, przez co rośnie średnia odległość między nimi. Ciała stałe, ciecze i gazy zazwyczaj zwiększają swoje wymiary podczas ogrzewania i kurczą się podczas stygnięcia.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/rozszerzalnosc-cieplna
    linkLabel: Otwórz lekcję o rozszerzalności cieplnej
  - label: Energia wewnętrzna i ciepło
    text: 'Energia wewnętrzna $U$ ciała to suma energii kinetycznych chaotycznego ruchu wszystkich jego cząsteczek oraz energii potencjalnych ich wzajemnych oddziaływań. Ciepło $Q$ to porcja energii przekazywana między ciałami wyłącznie wskutek różnicy temperatur.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-iii-1
    linkLabel: Otwórz lekcję o energii wewnętrznej i cieple
  - label: Ciepło właściwe i przemiany fazowe
    text: 'Aby zmienić temperaturę ciała o masie $m$ i cieple właściwym $c$ o $\Delta T$ bez zmiany stanu skupienia, potrzeba ciepła $Q = m c \Delta T$. Podczas topnienia lub wrzenia w stałej temperaturze ciepło wynosi $Q = m L$.'
    link: /lekcja/pp2026-lo-1-fizyka-podstawowy/t-iii-3
    linkLabel: Otwórz lekcję o cieple właściwym i przemianach fazowych
  - label: Zasada zachowania energii
    text: 'W układzie izolowanym całkowita energia jest stała – nie powstaje z niczego i nie znika. Gdy tarcie zatrzymuje klocek, jego energia mechaniczna zamienia się w przyrost energii wewnętrznej klocka i podłoża.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/energia-mechaniczna-twierdzenie-o-pracy-i-tarcie
    linkLabel: Otwórz lekcję o zachowaniu energii z oporami ruchu
```

## Rozszerzalność cieplna liniowa i objętościowa

W ciele stałym atomy tworzą uporządkowaną sieć krystaliczną i bez przerwy drgają wokół położeń równowagi. Siła odpychania między dwoma atomami przy zbliżaniu rośnie dużo gwałtowniej niż siła przyciągania przy oddalaniu (potencjał oddziaływania międzyatomowego jest niesymetryczny). Dlatego gdy podgrzewasz metalowy pręt i amplituda drgań atomów rośnie, atomy mogą odsunąć się od siebie łatwiej niż zbliżyć – **średnia odległość między sąsiednimi atomami rośnie**. Pomnożenie tego drobnego przyrostu przez miliardy atomów wzdłuż pręta daje mierzalne wydłużenie całego przedmiotu.

Sprawdź zależność wydłużenia pręta od temperatury i rodzaju metalu w poniższej symulacji na czujniku zegarowym dla czterech materiałów: stali, aluminium, miedzi oraz stopu inwar.

```scene
experiment: 'Porównaj materiały przy tej samej zmianie temperatury. We wzorze $\Delta l=\alpha l_0\Delta T$ wskaż czynnik zależny od materiału.'
model: fizyka/rozszerzalnosc-cieplna
title: Pręt na czujniku zegarowym
caption: 'Pręt ma 50 cm długości w 20 °C. Okienko pokazuje atomy metalu w ogromnym powiększeniu; przyrost odstępu między nimi jest na rysunku przesadzony 25 razy.'
height: 440
params: { tryb: pret }
controls:
  - { id: temperatura, label: Temperatura pręta, type: slider, min: 20, max: 320, step: 20, value: 20, unit: "°C" }
  - id: material
    label: Materiał
    type: choice
    value: stal
    options:
      - { value: stal, label: stal }
      - { value: aluminium, label: aluminium }
      - { value: miedz, label: miedź }
      - { value: inwar, label: inwar }
steps:
  - title: Zimny pręt
    text: 'Stalowy pręt ma $20\ ^\circ\text{C}$. Wskazówka czujnika stoi na zerze. W okienku atomy metalu drgają wokół swoich miejsc – tak jest zawsze, także w zimnym ciele.'
    focus: czujnik
    state: { tryb: pret, material: stal, temperatura: 20, atomy: true }
  - title: Grzejemy pręt
    text: 'Pręt nagrzał się do $320\ ^\circ\text{C}$. Czujnik pokazuje wydłużenie $1{,}80\ \text{mm}$. Gorący pręt wygląda prawie tak samo jak zimny – po kolorze nie poznasz, że parzy.'
    focus: czujnik
    state: { tryb: pret, material: stal, temperatura: 320, atomy: true }
  - title: Atomy drgają mocniej
    text: 'Wyższa temperatura to szybszy ruch drobin. Atomy drgają z większą amplitudą, a ich **średni odstęp** rośnie. Pręt to długi szereg takich odstępów – gdy rośnie każdy z nich, wydłuża się cały pręt.'
    focus: atomy
    state: { tryb: pret, material: stal, temperatura: 320, atomy: true }
  - title: Aluminium wydłuża się bardziej
    text: 'Pręt aluminiowy o tej samej długości i temperaturze wydłużył się o $3{,}45\ \text{mm}$ – prawie dwa razy bardziej niż stalowy. Każdy materiał rozszerza się w innym stopniu.'
    focus: pret
    state: { tryb: pret, material: aluminium, temperatura: 320, atomy: true }
  - title: Inwar prawie wcale
    text: 'Inwar to stop żelaza z niklem. W tych samych warunkach wydłużył się tylko o $0{,}18\ \text{mm}$. Robi się z niego części precyzyjnych przyrządów i wzorce długości.'
    focus: pret
    state: { tryb: pret, material: inwar, temperatura: 320, atomy: true }
  - title: Twoja kolej
    text: 'Sprawdź, jak wydłużenie zależy od przyrostu temperatury: porównaj wydłużenie stali przy $120\ ^\circ\text{C}$ i przy $220\ ^\circ\text{C}$. Ile razy większy jest przyrost temperatury, a ile razy – wydłużenie?'
    state: { tryb: pret, material: stal, temperatura: 20, atomy: true }
parts:
  - id: pret
    name: Pręt
    text: 'Ma $50\ \text{cm}$ długości w $20\ ^\circ\text{C}$. Lewy koniec jest unieruchomiony, więc całe wydłużenie widać przy prawym końcu.'
  - id: palnik
    name: Palnik
    text: 'Dostarcza ciepła. W modelu przyjmujemy, że cały pręt ma tę samą temperaturę.'
  - id: czujnik
    name: Czujnik zegarowy
    text: 'Duża wskazówka robi jeden obrót na każdy milimetr, a jedna działka to $0{,}01\ \text{mm}$.'
  - id: atomy
    name: Atomy w powiększeniu
    text: 'Atomy drgają wokół swoich miejsc. W wyższej temperaturze drgają mocniej, a średni odstęp między nimi jest większy.'
```

Doświadczenie pokazuje, że w umiarkowanym zakresie temperatur przyrost długości pręta $\Delta l = l - l_0$ jest wprost proporcjonalny zarówno do jego długości początkowej $l_0$, jak i do zmiany temperatury $\Delta T = T - T_0$ (a ponieważ stopień Celsjusza i kelwin mają identyczną szerokość, liczbowo $\Delta T\ [\text{K}] = \Delta t\ [^\circ\text{C}]$). Analogiczne prawo rządzi przyrostem objętości $\Delta V = V - V_0$ ciał stałych, cieczy oraz gazów ogrzewanych pod stałym ciśnieniem.

```callout
kind: definicja
title: Rozszerzalność cieplna liniowa i objętościowa
text: |
  1. **Rozszerzalność liniowa ciał stałych** (dla prętów, drutów, szyn, średnic otworów):

  $$
  \Delta l = \alpha \cdot l_0 \cdot \Delta T \qquad \Longleftrightarrow \qquad l = l_0\,(1 + \alpha\,\Delta T)
  $$

  gdzie $l_0$ to długość początkowa, $\Delta T = T - T_0$ to przyrost temperatury (ze znakiem: dodatni przy ogrzewaniu, ujemny przy ochładzaniu), a $\alpha$ to **współczynnik rozszerzalności liniowej** danej substancji o jednostce:

  $$
  [\alpha] = \frac{1}{\text{K}} = \text{K}^{-1}
  $$

  2. **Rozszerzalność objętościowa ciał stałych, cieczy i gazów** (pod stałym ciśnieniem):

  $$
  \Delta V = \beta \cdot V_0 \cdot \Delta T \qquad \Longleftrightarrow \qquad V = V_0\,(1 + \beta\,\Delta T)
  $$

  gdzie $V_0$ to objętość początkowa w temperaturze odniesienia $T_0$, a $\beta\ [\text{K}^{-1}]$ to **współczynnik rozszerzalności objętościowej** (dla wszystkich gazów doskonałych ogrzewanych pod stałym ciśnieniem od temperatury początkowej $T_0$ zachodzi $\beta = \frac{1}{T_0}$, czyli względem $0\ ^\circ\text{C}$ aż $\beta \approx \frac{1}{273{,}15\ \text{K}} \approx 3{,}66 \cdot 10^{-3}\ \text{K}^{-1}$).
```

### Skąd bierze się związek β ≈ 3α dla ciał stałych?

Wyobraź sobie jednorodny, izotropowy (mający takie same właściwości we wszystkich kierunkach) sześcian metalowy o krawędzi $a_0$ w temperaturze początkowej $T_0$. Jego objętość początkowa wynosi $V_0 = a_0^3$. Po ogrzaniu o $\Delta T$ **każda z trzech prostopadłych krawędzi** sześcianu wydłuża się zgodnie z prawem rozszerzalności liniowej do $a = a_0(1 + \alpha\Delta T)$. Obliczmy nową objętość sześcianu:

$$
V = a^3 = \left[a_0\,(1 + \alpha\Delta T)\right]^3 = a_0^3\,(1 + \alpha\Delta T)^3 = V_0\,(1 + \alpha\Delta T)^3
$$

Aby rozwinąć wyrażenie $(1 + \alpha\Delta T)^3$, korzystamy ze wzoru na sześcian sumy.

```recap
title: Sześcian sumy (a + b)³ oraz skalowanie objętości
prompt: Rozwiń kartę, jeśli chcesz odświeżyć wzór skróconego mnożenia na sześcian sumy lub geometryczną zasadę skalowania objętości brył.
tabs:
  - label: Wzór na sześcian sumy
    text: 'Dla dowolnych liczb $a$ i $b$ zachodzi $(a + b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3$. W szczególnym przypadku dla $a = 1$ oraz małej liczby $x = \alpha\Delta T \ll 1$ otrzymujemy $(1 + x)^3 = 1 + 3x + 3x^2 + x^3 \approx 1 + 3x$, ponieważ $x^2$ i $x^3$ są pomijalnie małe.'
    link: /lekcja/pp2026-lo-1-matematyka-rozszerzony/wzory-skroconego-mnozenia-wyzszych-stopni
    linkLabel: Otwórz lekcję o wzorach skróconego mnożenia wyższych stopni
  - label: Skalowanie objętości brył
    text: 'Gdy każdy wymiar liniowy bryły rośnie w skali $k = 1 + \alpha\Delta T$, pole jej powierzchni rośnie w skali $k^2$, a objętość w skali $k^3$. Dotyczy to nie tylko sześcianu, lecz każdego kształtu – kuli, walca i pustego w środku zbiornika.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/skalowanie-obwodow-pol-i-objetosci
    linkLabel: Otwórz lekcję o skali obwodów, pól i objętości
```

Podstawiając $x = \alpha\Delta T$ do rozwinięcia sześcianu sumy, dostajemy:

$$
V = V_0\left(1 + 3\alpha\Delta T + 3(\alpha\Delta T)^2 + (\alpha\Delta T)^3\right)
$$

Sprawdźmy rząd wielkości kolejnych wyrazów na przykładzie stali ($\alpha = 1{,}2 \cdot 10^{-5}\ \text{K}^{-1}$) ogrzanej nawet o $\Delta T = 100\ \text{K}$:
- wyraz liniowy: $3\alpha\Delta T = 3 \cdot 1{,}2 \cdot 10^{-3} = 3{,}6 \cdot 10^{-3}$,
- wyraz kwadratowy: $3(\alpha\Delta T)^2 = 3 \cdot 1{,}44 \cdot 10^{-6} = 4{,}32 \cdot 10^{-6}$ (ponad osiemset razy mniejszy!),
- wyraz sześcienny: $(\alpha\Delta T)^3 = 1{,}73 \cdot 10^{-9}$ (ponad dwa miliony razy mniejszy!).

Ponieważ dla ciał stałych zawsze $\alpha\Delta T \ll 1$, pominięcie wyrazów z $(\alpha\Delta T)^2$ oraz $(\alpha\Delta T)^3$ wprowadza błąd mniejszy niż ułamek procenta. Otrzymujemy wzór $V \approx V_0(1 + 3\alpha\Delta T)$. Porównując go z definicją $V = V_0(1 + \beta\Delta T)$, dostajemy niezwykle użyteczną zależność dla wszystkich izotropowych ciał stałych:

$$
\beta \approx 3\alpha
$$

| Substancja | Stan skupienia | Współczynnik $\alpha\ [\text{K}^{-1}]$ | Współczynnik $\beta\ [\text{K}^{-1}]$ |
| --- | --- | --- | --- |
| Inwar (stop Fe–Ni) | ciało stałe | $1{,}2 \cdot 10^{-6}$ | $3{,}6 \cdot 10^{-6}$ |
| Szkło zwykłe | ciało stałe | $9{,}0 \cdot 10^{-6}$ | $2{,}7 \cdot 10^{-5}$ |
| Stal / żelazo | ciało stałe | $1{,}2 \cdot 10^{-5}$ | $3{,}6 \cdot 10^{-5}$ |
| Miedź | ciało stałe | $1{,}7 \cdot 10^{-5}$ | $5{,}1 \cdot 10^{-5}$ |
| Aluminium | ciało stałe | $2{,}3 \cdot 10^{-5}$ | $6{,}9 \cdot 10^{-5}$ |
| Woda (w $20\ ^\circ\text{C}$) | ciecz | – | $2{,}1 \cdot 10^{-4}$ |
| Benzyna | ciecz | – | $1{,}0 \cdot 10^{-3}$ |
| Etanol (alkohol etylowy) | ciecz | – | $1{,}1 \cdot 10^{-3}$ |
| Powietrze i inne gazy (od $0\ ^\circ\text{C}$, $p = \text{const}$) | gaz | – | $3{,}66 \cdot 10^{-3}$ |

Zwróć uwagę na dwa ważne fakty techniczne i jedną klasyczną pułapkę:
- **Bimetal** to dwie trwale złączone listewki z różnych metali (np. stali i mosiądzu lub stali i aluminium). Podczas ogrzewania metal o większym $\alpha$ wydłuża się bardziej, więc pasek wygina się w stronę metalu o mniejszym $\alpha$. Bimetal działa jak samoczynny wyłącznik w żelazkach, czajnikach i bezpiecznikach termicznych.
- **Rozszerzanie otworów i zbiorników (klasyczna pułapka!):** co się dzieje ze średnicą otworu wywierconego w metalowej płycie albo z pojemnością wewnętrzną metalowego baku, gdy je podgrzejemy? **Otwór i pojemność zbiornika ROSNĄ** dokładnie tak samo, jakby były wypełnione tym samym materiałem co ścianki! Wyobraź sobie fotografię płyty powiększoną na kserokopiarce o $1\%$ – wszystko na zdjęciu, w tym biały okrągły otwór, powiększa się o $1\%$. Dlatego aby zdjąć ciasną stalową nakrętkę albo założyć metalowy pierścień na wałek, podgrzewamy właśnie pierścień!

### Przykład 1: Szczelina dylatacyjna między szynami i paliwo w nagrzanym baku

```derivation
title: 'Przykład 1: Szczelina dylatacyjna szyn kolejowych oraz paliwo przelewające się z baku'
intro: 'a) Stalowe szyny kolejowe ($\alpha_{\text{stali}} = 1{,}2 \cdot 10^{-5}\ \text{K}^{-1}$) o długości $l_0 = 25{,}0\ \text{m}$ układa się podczas mrozu $t_1 = -20\ ^\circ\text{C}$. Oblicz minimalną szerokość szczeliny dylatacyjnej $\Delta l$ między sąsiednimi szynami, aby w letnim upale po nagrzaniu toru do $t_2 = +50\ ^\circ\text{C}$ szyny nie napierały na siebie. b) Stalowy bak samochodowy o pojemności $V_0 = 60{,}0\ \text{dm}^3$ zatankowano benzyną ($\beta_{\text{benz}} = 1{,}0 \cdot 10^{-3}\ \text{K}^{-1}$) pod sam korek, po czym temperatura paliwa i baku wzrosła o $\Delta T = 25\ \text{K}$. Oblicz objętość benzyny $\Delta V_{\text{wyl}}$, która wyleje się ze zbiornika, pamiętając o rozszerzalności samego stalowego baku!'
parts:
  - label: 'a) Minimalna szczelina dylatacyjna między stalowymi szynami'
    task: '\begin{gathered}l_0 = 25{,}0\ \text{m},\; t_1 = -20\ ^\circ\text{C},\; t_2 = +50\ ^\circ\text{C}, \\ \alpha_{\text{stali}} = 1{,}2 \cdot 10^{-5}\ \text{K}^{-1} \implies \Delta l =\;?\end{gathered}'
    idea: 'Każda szyna o długości $l_0$ wydłuża się o $\Delta l = \alpha_{\text{stali}} l_0 \Delta T$ (po połowie w obie strony, więc w jednym łączeniu spotykają się połowy wydłużeń dwóch sąsiednich szyn – potrzebny luz jest równy pełnemu wydłużeniu jednej szyny $\Delta l$).'
    steps:
      - label: 'Obliczenie przyrostu temperatury i wzór na wydłużenie'
        eq: '\begin{gathered}\Delta t = t_2 - t_1 = 50\ ^\circ\text{C} - (-20\ ^\circ\text{C}) = 70\ ^\circ\text{C} \\ \Delta T = 70\ \text{K}, \qquad \Delta l = \alpha_{\text{stali}} \cdot l_0 \cdot \Delta T\end{gathered}'
        op: 'Sprawdzamy jednostki i podstawiamy dane: $\alpha_{\text{stali}} = 1{,}2 \cdot 10^{-5}\ \text{K}^{-1}$, $l_0 = 25{,}0\ \text{m}$, $\Delta T = 70\ \text{K}$'
        why: 'Kontrola jednostek: $\text{K}^{-1} \cdot \text{m} \cdot \text{K} = \text{m}$. Różnica temperatur w stopniach Celsjusza jest liczbowo równa różnicy w kelwinach.'
      - eq: '\Delta l = 1{,}2 \cdot 10^{-5}\ \text{K}^{-1} \cdot 25{,}0\ \text{m} \cdot 70\ \text{K}'
        op: 'Mnożymy najpierw $1{,}2 \cdot 25{,}0 = 30{,}0$, a następnie $30{,}0 \cdot 70 = 2100$'
        why: 'Grupowanie wygodnych czynników upraszcza rachunek bez kalkulatora.'
      - eq: '\Delta l = 2100 \cdot 10^{-5}\ \text{m} = 2{,}1 \cdot 10^{-2}\ \text{m}'
        op: 'Zamieniamy metry na centymetry i milimetry ($1\ \text{m} = 100\ \text{cm} = 1000\ \text{mm}$)'
        why: 'Dla szczelin dylatacyjnych naturalną jednostką techniczną są milimetry lub centymetry.'
    final: '\Delta l = 0{,}021\ \text{m} = 2{,}1\ \text{cm} = 21\ \text{mm}'
  - label: 'b) Objętość benzyny, która wyleje się ze stalowego baku w upale'
    task: '\begin{gathered}V_0 = 60{,}0\ \text{dm}^3,\; \Delta T = 25\ \text{K},\; \beta_{\text{benz}} = 1{,}0 \cdot 10^{-3}\ \text{K}^{-1}, \\ \alpha_{\text{stali}} = 1{,}2 \cdot 10^{-5}\ \text{K}^{-1} \implies \Delta V_{\text{wyl}} =\;?\end{gathered}'
    idea: 'Wyznaczamy współczynnik rozszerzalności objętościowej stali $\beta_{\text{stali}} \approx 3\alpha_{\text{stali}}$. Ze zbiornika wyleje się wyłącznie nadwyżka przyrostu objętości benzyny ponad przyrost pojemności stalowego baku: $\Delta V_{\text{wyl}} = \Delta V_{\text{benz}} - \Delta V_{\text{stali}}$.'
    steps:
      - label: 'Współczynnik objętościowy stali i wzór na nadwyżkę objętości'
        eq: '\begin{gathered}\beta_{\text{stali}} \approx 3\alpha_{\text{stali}} = 3 \cdot 1{,}2 \cdot 10^{-5}\ \text{K}^{-1} = 3{,}6 \cdot 10^{-5}\ \text{K}^{-1} \\ \Delta V_{\text{wyl}} = \Delta V_{\text{benz}} - \Delta V_{\text{stali}}\end{gathered}'
        op: 'Podstawiamy $\Delta V_{\text{benz}} = \beta_{\text{benz}} V_0 \Delta T$ oraz $\Delta V_{\text{stali}} = \beta_{\text{stali}} V_0 \Delta T$ i wyłączamy $V_0 \Delta T$ przed nawias'
        why: 'Ciecz i zbiornik startują z tej samej objętości początkowej $V_0$ i doznają tego samego przyrostu temperatury $\Delta T$.'
      - eq: '\Delta V_{\text{wyl}} = \left(\beta_{\text{benz}} - \beta_{\text{stali}}\right) V_0 \Delta T'
        op: 'Zapisujemy oba współczynniki z tą samą potęgą $10^{-5}$ ($\beta_{\text{benz}} = 100 \cdot 10^{-5}\ \text{K}^{-1}$) i odejmujemy je'
        why: 'Wspólna potęga dziesiątki chroni przed błędem przesunięcia przecinka: $1{,}0 \cdot 10^{-3} = 100 \cdot 10^{-5}$.'
      - eq: '\begin{gathered}\beta_{\text{benz}} - \beta_{\text{stali}} = (100 - 3{,}6) \cdot 10^{-5}\ \text{K}^{-1} \\ = 96{,}4 \cdot 10^{-5}\ \text{K}^{-1} = 9{,}64 \cdot 10^{-4}\ \text{K}^{-1}\end{gathered}'
        op: 'Podstawiamy różnicę współczynników, $V_0 = 60{,}0\ \text{dm}^3$ oraz $\Delta T = 25\ \text{K}$'
        why: 'Kontrola jednostek: $\text{K}^{-1} \cdot \text{dm}^3 \cdot \text{K} = \text{dm}^3$ (litry). Nie musimy zamieniać $\text{dm}^3$ na $\text{m}^3$, bo $\Delta V$ wyjdzie w tej samej jednostce co $V_0$.'
      - eq: '\Delta V_{\text{wyl}} = 9{,}64 \cdot 10^{-4}\ \text{K}^{-1} \cdot 60{,}0\ \text{dm}^3 \cdot 25\ \text{K}'
        op: 'Mnożymy $60{,}0 \cdot 25 = 1500$, a następnie $9{,}64 \cdot 10^{-4} \cdot 1500 = 9{,}64 \cdot 0{,}15$'
        why: 'Mamy $9{,}64 \cdot 0{,}10 = 0{,}964$ oraz $9{,}64 \cdot 0{,}05 = 0{,}482$; ich suma to $1{,}446\ \text{dm}^3 \approx 1{,}45\ \text{dm}^3$.'
    final: '\Delta V_{\text{wyl}} \approx 1{,}45\ \text{dm}^3 = 1{,}45\ \text{l}'
result: 'Między 25-metrowymi szynami trzeba zostawić co najmniej $2{,}1\ \text{cm}$ luzu. Ze stalowego baku o pojemności $60\ \text{l}$ zatankowanego po brzegi w chłodny poranek wylałoby się prawie półtora litra benzyny (rozszerzalność samego baku „uratowała” zaledwie ok. $0{,}054\ \text{l}$ – właśnie z tego powodu nowoczesne baki mają komorę wyrównawczą i nie wolno tankować po odbiciu pistoletu!).'
```

## Energia wewnętrzna, dwa sposoby jej zmiany i przemiany fazowe

Każde ciało makroskopowe składa się z ogromnej liczby atomów lub cząsteczek. **Energia wewnętrzna $U$** ciała to suma:
1. energii kinetycznych chaotycznego ruchu wszystkich cząsteczek (ruchu postępowego, obrotowego i drgającego),
2. energii potencjalnych wzajemnych oddziaływań między cząsteczkami (wiązań w sieci krystalicznej i sił przyciągania w cieczy).

Energia wewnętrzna **nie obejmuje** makroskopowej energii mechanicznej całego ciała (jego energii kinetycznej jako całości ani energii potencjalnej grawitacji względem Ziemi). Jeśli położysz na stole cegłę, a potem podniesiesz ją na półkę, jej energia wewnętrzna $U$ się nie zmieni. Jeśli jednak przesuniesz cegłę z tarciem po podłodze albo włożysz ją do gorącego piekarnika, energia wewnętrzna $U$ cegły wzrośnie.

Istnieją dokładnie **dwa fizyczne sposoby zmiany energii wewnętrznej** ciała (układu):
- **Przekaz ciepła $Q$** – przepływ energii wywołany wyłącznie różnicą temperatur między ciałem a otoczeniem (przez przewodnictwo cieplne, konwekcję lub promieniowanie).
- **Wykonanie pracy $W$** – przekaz energii mechanicznej przez siły zewnętrzne (np. sprężanie powietrza w pompce rowerowej, mieszanie wody łopatkami, tarcie dłoni o dłoń, wiercenie otworu w metalu).

Gdy dwa ciała o różnych temperaturach zetkną się w izolowanym otoczeniu, cieplejsze ciało przekazuje energię chłodniejszemu tak długo, aż ich temperatury się wyrównają. Stan, w którym ustaje wypadkowy przepływ ciepła między ciałami (a wszystkie parametry makroskopowe są stałe w czasie), nazywamy **równowagą termodynamiczną** (w węższym sensie: równowagą termiczną).

### Dlaczego podczas topnienia i wrzenia termometr stoi w miejscu?

Jeśli podgrzewasz bryłę lodu o temperaturze $-10\ ^\circ\text{C}$ palnikiem o stałej mocy, wskazanie termometru najpierw rośnie do $0\ ^\circ\text{C}$, a potem – choć palnik nadal grzeje bez przerwy – słupek **zastyga dokładnie na $0\ ^\circ\text{C}$** aż do stopienia ostatniego kryształka! Dokładnie tak samo dzieje się w $100\ ^\circ\text{C}$ podczas wrzenia wody (przy ciśnieniu normalnym $1013\ \text{hPa}$).

Prześledź krok po kroku tę słynną krzywą grzania w symulacji i obserwuj dwa osobne paski energii: średnią energię kinetyczną cząsteczek oraz energię zrywania wiązań.

```scene
experiment: 'Przesuń się wzdłuż poziomego odcinka. Dokąd trafia dostarczana energia, skoro temperatura się nie zmienia?'
model: fizyka/krzywa-grzania
title: Krzywa grzania 1 kg lodu
caption: 'Palnik ma stałą moc, więc oś $Q$ jest też osią czasu. Długości odcinków policzono z $c_{\text{lodu}} = 2100$, $c_{\text{wody}} = 4200\ \text{J/(kg}\cdot\text{K)}$, $L_t = 334\ \text{kJ/kg}$ i $L_p = 2260\ \text{kJ/kg}$ (dla pary przyjęto $c \approx 2000\ \text{J/(kg}\cdot\text{K)}$). Okno pokazuje tylko kilkadziesiąt cząsteczek, a ich ruch jest bardzo spowolniony.'
height: 480
start: steps
params: { q: 0, zakres: poczatek, odtwarzaj: false }
controls:
  - { id: q, label: Dostarczone ciepło, type: slider, min: 0, max: 3075, step: 5, value: 0, unit: kJ }
  - id: zakres
    label: Oś Q
    type: choice
    value: poczatek
    options:
      - { value: poczatek, label: '0–1000 kJ' }
      - { value: calosc, label: cały proces }
  - { id: odtwarzaj, label: Palnik włączony (odtwarzaj), type: toggle, value: false }
steps:
  - title: Lód o temperaturze −10 °C
    text: 'Niebieskie kulki to cząsteczki wody, sprężynki to **wiązania** między nimi. W lodzie każda cząsteczka ma stałe miejsce w sieci krystalicznej i tylko **drga** wokół niego.'
    state: { q: 0, zakres: poczatek, odtwarzaj: false }
  - title: Ogrzewanie lodu
    text: 'Pierwsze $21\ \text{kJ}$ podnosi temperaturę lodu do $0\ ^\circ\text{C}$ ($1\ \text{kg} \cdot 2100 \cdot 10\ \text{K}$). Cząsteczki drgają trochę szybciej, rośnie pomarańczowy wskaźnik średniej $E_k$.'
    state: { q: 21, zakres: poczatek, odtwarzaj: false }
  - title: Topnienie – temperatura stoi
    text: 'Palnik dalej grzeje, ale termometr stoi na $0\ ^\circ\text{C}$. Średnia $E_k$ się nie zmienia, rośnie za to limonkowy wskaźnik: ciepło **zrywa wiązania** sieci. Tu stopiła się połowa lodu.'
    state: { q: 188, zakres: poczatek, odtwarzaj: false }
  - title: Woda się ogrzewa
    text: 'Cały lód się stopił ($334\ \text{kJ}$). Teraz ciepło znowu przyspiesza cząsteczki i temperatura rośnie. Cząsteczki są blisko siebie, ale przesuwają się obok siebie – wiązania co chwilę pękają i tworzą się na nowo (kreski).'
    state: { q: 565, zakres: poczatek, odtwarzaj: false }
  - title: Wrzenie – najdłuższy odcinek
    text: 'W $100\ ^\circ\text{C}$ temperatura znowu stoi. Cząsteczki odrywają się od siebie i odlatują jako para. Spójrz na całą oś: wrzenie zabiera $2260\ \text{kJ}$ – więcej niż wszystkie pozostałe etapy razem.'
    state: { q: 1905, zakres: calosc, odtwarzaj: false }
  - title: Para wodna
    text: 'Gdy zniknie ostatnia kropla, ciepło znowu podnosi temperaturę – teraz pary. Limonkowy wskaźnik stoi na $334 + 2260 = 2594\ \text{kJ}$: tyle energii poszło na zerwanie wiązań.'
    state: { q: 3075, zakres: calosc, odtwarzaj: false }
  - title: Twoja kolej
    text: 'Włącz **palnik (odtwarzaj)** przy osi „cały proces”. Na którym etapie lód i woda spędzają najwięcej czasu? Kiedy pomarańczowy wskaźnik stoi, a limonkowy rośnie?'
    state: { q: 0, zakres: calosc, odtwarzaj: false }
parts:
  - id: wykres
    name: Wykres T(Q)
    text: 'Temperatura w zależności od dostarczonego ciepła. Pochyłe odcinki – ciepło podnosi temperaturę ($Q = m \cdot c \cdot \Delta T$), poziome – zmienia stan skupienia ($Q = m \cdot L$).'
  - id: polka-topnienia
    name: Płaski odcinek w 0 °C
    text: 'Topnienie lodu: $Q = 1\ \text{kg} \cdot 334\ \text{kJ/kg} = 334\ \text{kJ}$, a termometr przez cały ten czas pokazuje $0\ ^\circ\text{C}$.'
  - id: polka-wrzenia
    name: Płaski odcinek w 100 °C
    text: 'Wrzenie: $Q = 1\ \text{kg} \cdot 2260\ \text{kJ/kg} = 2260\ \text{kJ}$ – najdłuższy odcinek wykresu, ponad pięć razy dłuższy niż ogrzanie wody od $0$ do $100\ ^\circ\text{C}$ ($420\ \text{kJ}$).'
  - id: czasteczki
    name: Cząsteczki wody
    text: 'W lodzie drgają w stałych miejscach, w wodzie przesuwają się obok siebie, w parze latają daleko od siebie. Szybkość ruchu zależy tylko od temperatury.'
  - id: wiazania
    name: Wiązania między cząsteczkami
    text: 'Sprężynki to sztywne wiązania sieci lodu, kreski – słabsze, chwilowe wiązania w wodzie. W parze wiązań nie ma.'
  - id: wskaznik-ek
    name: Średnia energia kinetyczna (temperatura)
    text: 'Pasek jest proporcjonalny do temperatury w kelwinach. Na płaskich odcinkach stoi – choć ciepło cały czas dopływa.'
  - id: wskaznik-wiazan
    name: Energia zrywania wiązań
    text: 'Ile ciepła poszło na zwiększenie energii potencjalnej cząsteczek, czyli na rozrywanie wiązań. Rośnie tylko podczas topnienia (do kreski) i wrzenia.'
```

**Sprawdź na modelu.** Wskaż fragment, na którym energia wewnętrzna rośnie mimo stałej temperatury. Co zmienia się wtedy w próbce?

Stałość temperatury podczas przemiany fazowej ma przejrzyste wyjaśnienie mikroskopowe:
- **Temperatura** jest miarą wyłącznie **średniej energii kinetycznej** chaotycznego ruchu cząsteczek.
- Podczas przemiany fazowej (topnienia lub wrzenia) w temperaturze przemiany **obie fazy mogą współistnieć w równowadze** (np. lód i woda w $0\ ^\circ\text{C}$ albo wrząca woda i para nasycona w $100\ ^\circ\text{C}$ przy $1013\ \text{hPa}$).
- Całe ciepło dostarczane w trakcie topnienia lub wrzenia zostaje zużyte na **rozrywanie wiązań międzycząsteczkowych**, czyli na **skokowy wzrost energii potencjalnej cząsteczek** (a więc skokowy wzrost energii wewnętrznej $U$ przy zerowej zmianie temperatury!). Podczas krzepnięcia i skraplania zachodzi proces dokładnie odwrotny: tworzące się wiązania uwalniają energię i ciało **oddaje** otoczeniu ciepło $Q = m L$ w stałej temperaturze.

## Bilans cieplny układu izolowanego i kalorymetria

W zadaniach kalorymetrycznych zamykamy mieszane ciała w **kalorymetrze** – podwójnym, dobrze izolowanym termicznie naczyniu, które niemal całkowicie blokuje wymianę ciepła z otoczeniem. Jeśli w układzie nie jest wykonywana praca zewnętrzna i układ jest izolowany cieplnie, to z zasady zachowania energii wynika **równanie bilansu cieplnego**.

```callout
kind: definicja
title: Dwie równoważne postacie równania bilansu cieplnego
text: |
  Dla układu izolowanego cieplnie, złożonego z $n$ ciał wymieniających ze sobą wyłącznie ciepło:

  1. **Postać algebraiczna ze znakami** (najbardziej uniwersalna – $Q_i > 0$ dla ciała pobierającego ciepło, $Q_i < 0$ dla ciała oddającego ciepło):

  $$
  Q_1 + Q_2 + \dots + Q_n = 0 \qquad \text{czyli} \qquad \sum_{i=1}^{n} Q_i = 0
  $$

  2. **Postać modułowa** (często wygodna w zadaniach rachunkowych – po obu stronach stoją dodatnie ilości ciepła, więc w $\Delta T$ zawsze odejmujemy temperaturę niższą od wyższej!):

  $$
  Q_{\text{pobrane}} = Q_{\text{oddane}}
  $$

  gdzie na odcinkach ze zmianą temperatury stosujemy $Q = m c \Delta T$, a podczas przemian fazowych $Q = m L_t$ (topnienie/krzepnięcie) lub $Q = m L_p$ (parowanie/skraplanie).
```

Zanim rozwiążemy zadania z kalorymetrem i topnieniem lodu, odśwież sobie bezbłędne rozwiązywanie równań liniowych z jedną niewiadomą oraz przekształcanie wzorów na literach.

```recap
title: Jak czysto wyznaczyć temperaturę końcową t_k z bilansu cieplnego?
prompt: Bilans cieplny niemal zawsze sprowadza się do równania liniowego względem szukanej temperatury końcowej $t_k$. Rozwiń kartę, jeśli chcesz utrwalić bezpieczne rozbijanie nawiasów i wyłączanie niewiadomej.
tabs:
  - label: Równanie liniowe z jedną niewiadomą
    text: 'Gdy masz równanie postaci $A(t_k - t_1) = B(t_2 - t_k)$, wymnóż oba nawiasy ($A t_k - A t_1 = B t_2 - B t_k$), przenieś wszystkie wyrazy z $t_k$ na lewą stronę, a znane liczby na prawą: $(A + B)t_k = A t_1 + B t_2$, skąd $t_k = \frac{A t_1 + B t_2}{A + B}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Otwórz lekcję o równaniach i nierównościach
  - label: Przekształcanie wzorów na literach
    text: 'Zapisanie wzoru na $t_k$ najpierw na literach (z pojemnościami cieplnymi $C_i = m_i c_i$) natychmiast chroni przed błędem znaku: temperatura końcowa mieszaniny bez przemian fazowych to zawsze średnia ważona $t_k = \frac{\sum m_i c_i t_i}{\sum m_i c_i}$ i musi leżeć między najniższą a najwyższą temperaturą początkową!'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory
    linkLabel: Otwórz lekcję o przekształcaniu wzorów
```

### Przykład 2: Bilans cieplny z udziałem miedzianego kalorymetru

```derivation
title: 'Przykład 2: Gorący stalowy klocek w wodzie w miedzianym kalorymetrze'
intro: 'W miedzianym kalorymetrze o masie $m_k = 0{,}20\ \text{kg}$ znajduje się $m_w = 0{,}40\ \text{kg}$ wody. Początkowa temperatura kalorymetru i wody wynosi $t_1 = 20{,}0\ ^\circ\text{C}$. Do wody wrzucono rozgrzany stalowy blok o masie $m_s = 0{,}50\ \text{kg}$ i temperaturze $t_2 = 100{,}0\ ^\circ\text{C}$. Przyjmujemy: $c_{\text{Cu}} = 385\ \text{J/(kg}\cdot\text{K)}$, $c_w = 4200\ \text{J/(kg}\cdot\text{K)}$, $c_s = 460\ \text{J/(kg}\cdot\text{K)}$, brak strat ciepła do otoczenia oraz pomijalne odparowanie wody w chwili zanurzenia bloku. Oblicz końcową temperaturę równowagi $t_k$.'
task: '\begin{gathered}m_k = 0{,}20\ \text{kg},\; m_w = 0{,}40\ \text{kg},\; t_1 = 20{,}0\ ^\circ\text{C}, \\ m_s = 0{,}50\ \text{kg},\; t_2 = 100{,}0\ ^\circ\text{C} \implies t_k =\;?\end{gathered}'
idea: 'Ciepło pobiera nie tylko woda, ale także wewnętrzne miedziane naczynie kalorymetru – oba ogrzewają się od $t_1$ do $t_k$. Ciepło oddaje wyłącznie stalowy blok stygnący od $t_2$ do $t_k$. Zapisujemy bilans $Q_{\text{pobr}} = Q_{\text{odd}}$ najpierw na literach, obliczamy pojemności cieplne $C_i = m_i c_i$ i wyznaczamy $t_k$.'
steps:
  - label: 'Równanie bilansu cieplnego na literach'
    eq: 'm_w c_w (t_k - t_1) + m_k c_{\text{Cu}} (t_k - t_1) = m_s c_s (t_2 - t_k)'
    op: 'Wprowadzamy skrótowe pojemności cieplne $C_w = m_w c_w$, $C_k = m_k c_{\text{Cu}}$, $C_s = m_s c_s$ i wyłączamy wspólny czynnik $(t_k - t_1)$ przed nawias'
    why: 'Woda i kalorymetr mają tę samą temperaturę początkową $t_1$ i końcową $t_k$, a w obu nawiasach zapisaliśmy różnice dodatnie ($t_1 < t_k < t_2$).'
  - eq: '(C_w + C_k)(t_k - t_1) = C_s (t_2 - t_k)'
    op: 'Wymnażamy nawiasy i grupujemy wyrazy z $t_k$ po lewej stronie, a pozostałe po prawej'
    why: 'Rozwiązujemy równanie liniowe względem nieznanej temperatury końcowej $t_k$.'
  - eq: '(C_w + C_k + C_s)\, t_k = (C_w + C_k)\, t_1 + C_s\, t_2'
    op: 'Dzielimy obie strony przez sumę pojemności cieplnych $(C_w + C_k + C_s) > 0$'
    why: 'Otrzymujemy czysty wzór na literach – średnią ważoną temperatur początkowych.'
  - eq: 't_k = \frac{(C_w + C_k)\, t_1 + C_s\, t_2}{C_w + C_k + C_s}'
    op: 'Obliczamy osobno każdą pojemność cieplną $C_i = m_i c_i$ w jednostce $\text{J/K}$'
    why: 'Kontrola jednostek: $\text{kg} \cdot \frac{\text{J}}{\text{kg}\cdot\text{K}} = \text{J/K}$. W ułamku jednostki $\text{J/K}$ skrócą się i wynik wyjdzie w $^\circ\text{C}$.'
  - eq: '\begin{gathered}C_w = 0{,}40\ \text{kg} \cdot 4200\ \text{J/(kg}\cdot\text{K)} = 1680\ \text{J/K} \\ C_k = 0{,}20\ \text{kg} \cdot 385\ \text{J/(kg}\cdot\text{K)} = 77\ \text{J/K} \\ C_s = 0{,}50\ \text{kg} \cdot 460\ \text{J/(kg}\cdot\text{K)} = 230\ \text{J/K}\end{gathered}'
    op: 'Podstawiamy $C_w + C_k = 1757\ \text{J/K}$, $C_s = 230\ \text{J/K}$, $t_1 = 20{,}0\ ^\circ\text{C}$ oraz $t_2 = 100{,}0\ ^\circ\text{C}$'
    why: 'Zauważ, jak ogromna jest pojemność cieplna samej wody ($1680\ \text{J/K}$) w porównaniu z cięższym od niej stalowym blokiem ($230\ \text{J/K}$)!'
  - eq: '\begin{gathered}t_k = \frac{1757 \cdot 20{,}0\ ^\circ\text{C} + 230 \cdot 100{,}0\ ^\circ\text{C}}{1757 + 230} \\ = \frac{35\,140 + 23\,000}{1987}\ ^\circ\text{C}\end{gathered}'
    op: 'Dodajemy licznik ($58\,140$) i dzielimy przez $1987$'
    why: 'Sprawdzenie sensu fizycznego: $t_k \approx 29{,}3\ ^\circ\text{C}$ leży znacznie bliżej $20\ ^\circ\text{C}$ niż $100\ ^\circ\text{C}$, bo woda ma aż 7 razy większą pojemność cieplną niż stal.'
final: 't_k \approx 29{,}3\ ^\circ\text{C}'
result: 'Końcowa temperatura w kalorymetrze ustali się na poziomie około $29{,}3\ ^\circ\text{C}$. Gdyby zapomnieć o miedzianym kalorymetrze ($C_k = 0$), wynik wyszedłby zawyżony do $29{,}6\ ^\circ\text{C}$ – zawsze sprawdzaj w treści zadania, czy podano masę i materiał naczynia!'
```

### Przykład 3: Złota procedura sprawdzania, czy cały lód zdąży się stopić

W zadaniach maturalnych z lodem wrzucanym do ciepłej wody **nigdy nie wolno w ciemno zakładać**, że cały lód się stopi! Jeśli ciepła woda ma za mało energii, temperatura końcowa zatrzyma się na $0\ ^\circ\text{C}$ i w naczyniu zostanie mieszanina wody z niestopionym lodem. Dlatego zawsze zaczynaj od **dwóch liczb kontrolnych**:
1. ile maksymalnie ciepła może oddać woda, stygnąc do $0\ ^\circ\text{C}$ ($Q_{\text{odd, max}}$),
2. ile ciepła potrzebuje lód, by ogrzać się do $0\ ^\circ\text{C}$ ($Q_1$) i całkowicie stopić ($Q_2$).

Dopiero porównanie $Q_{\text{odd, max}}$ z $Q_1$ oraz $Q_1 + Q_2$ jednoznacznie wskazuje stan końcowy!

```derivation
prediction:
  question: 'Zanim wstawisz do bilansu temperaturę końcową, jak sprawdzisz, czy stopi się cały lód?'
  choices:
    - label: 'Uśrednię temperatury z wagami równymi masom'
      correct: false
      feedback: 'Taka średnia pomija różne ciepła właściwe i koszt topnienia. Podczas topnienia energia jest pobierana przy stałej temperaturze.'
    - label: 'Porównam energie przy 0 °C'
      correct: true
      feedback: 'Policz, ile ciepła może oddać woda stygnąc do 0 °C. Odejmij koszt ogrzania lodu do zera i stopienia go. Dopiero dodatnia reszta ogrzeje całą wodę.'
  figure:
    model: fizyka/topnienie-w-termosie
    alt: 'Porównaj ciepło oddawane przez wodę i potrzebne do całkowitego stopienia lodu.'
title: 'Przykład 3: Lód o temperaturze −10 °C wrzucony do ciepłej wody – test całkowitego stopienia'
intro: 'Do doskonale izolowanego termosu zawierającego $m_w = 0{,}80\ \text{kg}$ wody o temperaturze $t_w = 50{,}0\ ^\circ\text{C}$ wrzucono bryłę lodu o masie $m_l = 0{,}20\ \text{kg}$ i temperaturze $t_l = -10{,}0\ ^\circ\text{C}$. Przyjmujemy: $c_w = 4200\ \text{J/(kg}\cdot\text{K)}$, $c_l = 2100\ \text{J/(kg}\cdot\text{K)}$, $L_t = 334\,000\ \text{J/kg}$ oraz pomijalną pojemność cieplną ścianek termosu. Ustal stan końcowy układu i oblicz końcową temperaturę $t_k$.'
task: '\begin{gathered}m_w = 0{,}80\ \text{kg},\; t_w = 50{,}0\ ^\circ\text{C},\; m_l = 0{,}20\ \text{kg}, \\ t_l = -10{,}0\ ^\circ\text{C} \implies \text{stan końcowy i } t_k =\;?\end{gathered}'
idea: 'Najpierw wykonujemy test energetyczny przy $0\ ^\circ\text{C}$: porównujemy maksymalne ciepło, jakie może oddać ciepła woda stygnąca do $0\ ^\circ\text{C}$, z ciepłem potrzebnym na ogrzanie lodu do $0\ ^\circ\text{C}$ i jego całkowite stopienie. Gdy test potwierdzi całkowite stopienie lodu, układamy pełny bilans cieplny dla końcowej temperatury $t_k > 0\ ^\circ\text{C}$.'
steps:
  - label: 'Test energetyczny w temperaturze 0 °C'
    eq: '\begin{gathered}Q_{\text{odd, max}} = m_w c_w (t_w - 0\ ^\circ\text{C}) \\ Q_1 = m_l c_l (0\ ^\circ\text{C} - t_l), \qquad Q_2 = m_l L_t\end{gathered}'
    op: 'Podstawiamy dane liczbowe w jednostkach SI i obliczamy wszystkie trzy porcje ciepła'
    why: 'Zanim wyznaczymy $t_k$, musimy wiedzieć, czy energia gorącej wody wystarczy na ogrzanie i stopienie całego lodu.'
  - eq: '\begin{gathered}Q_{\text{odd, max}} = 0{,}80 \cdot 4200 \cdot 50{,}0\ \text{J} = 168\,000\ \text{J} \\ Q_1 = 0{,}20 \cdot 2100 \cdot 10{,}0\ \text{J} = 4200\ \text{J} \\ Q_2 = 0{,}20 \cdot 334\,000\ \text{J} = 66\,800\ \text{J}\end{gathered}'
    op: 'Porównujemy $Q_{\text{odd, max}} = 168\,000\ \text{J}$ z sumą $Q_1 + Q_2 = 71\,000\ \text{J}$ i zapisujemy pełny bilans cieplny dla $t_k > 0\ ^\circ\text{C}$'
    why: 'Ponieważ $168\,000\ \text{J} > 71\,000\ \text{J}$, cały lód na pewno się stopi, a powstała z niego woda o masie $m_l$ ogrzeje się jeszcze od $0\ ^\circ\text{C}$ do pewnej dodatniej temperatury końcowej $t_k > 0\ ^\circ\text{C}$!'
  - label: 'Pełny bilans cieplny dla t_k > 0 °C'
    eq: 'Q_1 + Q_2 + m_l c_w (t_k - 0\ ^\circ\text{C}) = m_w c_w (t_w - t_k)'
    op: 'Rozpisujemy nawiasy i przenosimy wyrazy z $t_k$ na lewą stronę, a znane porcje ciepła na prawą'
    why: 'Zauważ, że stopiony lód to już WODA, więc od $0\ ^\circ\text{C}$ do $t_k$ grzeje się z ciepłem właściwym WODY $c_w = 4200\ \text{J/(kg}\cdot\text{K)}$, a nie lodu!'
  - eq: '(m_l + m_w) c_w\, (t_k - 0\ ^\circ\text{C}) = m_w c_w (t_w - 0\ ^\circ\text{C}) - (Q_1 + Q_2)'
    op: 'Zastępujemy $m_w c_w (t_w - 0\ ^\circ\text{C})$ przez $Q_{\text{odd, max}}$ i dzielimy obie strony przez $(m_l + m_w) c_w$'
    why: 'Zwróć uwagę na przejrzysty sens prawej strony: to nadwyżka ciepła $Q_{\text{odd, max}} - (Q_1 + Q_2)$ dostępna na ogrzanie całej masy wody $(m_l + m_w)$ od $0\ ^\circ\text{C}$ do $t_k$!'
  - eq: 't_k - 0\ ^\circ\text{C} = \frac{Q_{\text{odd, max}} - (Q_1 + Q_2)}{(m_l + m_w) c_w}'
    op: 'Podstawiamy $Q_{\text{odd, max}} = 168\,000\ \text{J}$, $Q_1 + Q_2 = 71\,000\ \text{J}$, $m_l + m_w = 1{,}00\ \text{kg}$ i $c_w = 4200\ \text{J/(kg}\cdot\text{K)}$'
    why: 'Kontrola jednostek: $\frac{\text{J}}{\text{kg} \cdot \text{J/(kg}\cdot\text{K)}} = \text{K}$ (a ponieważ liczymy przyrost od $0\ ^\circ\text{C}$, dostajemy wprost $t_k$ w $^\circ\text{C}$).'
  - eq: '\begin{gathered}t_k = \frac{168\,000\ \text{J} - 71\,000\ \text{J}}{1{,}00\ \text{kg} \cdot 4200\ \text{J/(kg}\cdot\text{K)}} \\ = \frac{97\,000}{4200}\ ^\circ\text{C}\end{gathered}'
    op: 'Skracamy zera i dzielimy $970$ przez $42$'
    why: 'Mamy $42 \cdot 23 = 966$, więc $\frac{970}{42} = 23 + \frac{4}{42} \approx 23{,}1\ ^\circ\text{C}$.'
final: '\text{Cały lód się stopił;}\quad t_k \approx 23{,}1\ ^\circ\text{C}'
result: 'Cały lód stopił się i w termosie znajduje się $1{,}00\ \text{kg}$ wody o temperaturze około $23{,}1\ ^\circ\text{C}$. Zwróć uwagę: aż $66{,}8\ \text{kJ}$ (prawie $40\%$ dostępnego ciepła wody!) pochłonęło samo zerwanie wiązań krystalicznych podczas topnienia w $0\ ^\circ\text{C}$.'
```

## Szczególne własności wody – anomalia, która umożliwiła życie

Woda jest jedną z najbardziej niezwykłych substancji we Wszechświecie. Jej polarna budowa cząsteczki i sieć **wiązań wodorowych** sprawiają, że zachowuje się zupełnie inaczej niż niemal wszystkie inne ciecze:

1. **Anomalna rozszerzalność cieplna i maksimum gęstości w $+4\ ^\circ\text{C}$:**
   Gdy ochładzasz wodę z $20\ ^\circ\text{C}$ w dół, kurczy się ona normalnie tylko do temperatury **$+4\ ^\circ\text{C}$**, w której osiąga **maksymalną gęstość** ($\rho_{\max} \approx 1000\ \text{kg/m}^3$). Przy dalszym ochładzaniu od $+4\ ^\circ\text{C}$ do $0\ ^\circ\text{C}$ cząsteczki wody zaczynają wstępnie układać się w luźniejsze, ażurowe struktury z wiązaniami wodorowymi – dlatego **woda w tym przedziale rozszerza się przy ochładzaniu**, a jej gęstość maleje!
2. **Mniejsza gęstość lodu niż wody ciekłej:**
   W chwili zamarzania ($0\ ^\circ\text{C}$) sieć krystaliczna lodu ma dużo pustych przestrzeni (przypomina ażurowy plaster miodu), więc objętość wody skokowo rośnie o około $9\%$, a gęstość lodu spada do $\rho_{\text{lodu}} \approx 917\ \text{kg/m}^3$. Konsekwencje:
   - **Jeziora zamarzają od góry:** jesienią i zimą woda o temperaturze $+4\ ^\circ\text{C}$ jako najgęstsza opada na dno; chłodniejsza woda ($3\ ^\circ\text{C}, 2\ ^\circ\text{C}, 1\ ^\circ\text{C}, 0\ ^\circ\text{C}$) unosi się ku górze i tam zamarza. Lód pływa po powierzchni, tworząc warstwę termoizolacyjną chroniącą życie przy dnie!
   - **Wietrzenie mrozowe skał i pękanie rur:** woda zamarzająca w szczelinach skał, chodników lub nieosłoniętych rur rozszerza się o ok. $9\%$ z ogromną siłą, rozsadzając nawet stalowe rury i granit.
3. **Wyjątkowo duże ciepło właściwe ($c_w \approx 4200\ \text{J/(kg}\cdot\text{K)}$):**
   Aby podgrzać $1\ \text{kg}$ wody o $1\ \text{K}$, trzeba dostarczyć prawie 10 razy więcej energii niż dla $1\ \text{kg}$ żelaza i ponad 5 razy więcej niż dla suchego piasku. Dlatego:
   - morza i oceany działają jak gigantyczne **akumulatory ciepła**, łagodząc klimat nadmorski (chłodniejsze lata, łagodniejsze zimy i powstawanie bryzy morskiej oraz lądowej),
   - organizm ludzki (złożony w ok. $60$–$70\%$ z wody) łatwo utrzymuje stałą temperaturę wewnętrzną, a woda jest znakomitym czynnikiem w instalacjach centralnego ogrzewania i chłodnicach samochodowych.
4. **Ogromne ciepło parowania ($L_p \approx 2260\ \text{kJ/kg}$) i duże ciepło topnienia ($L_t \approx 334\ \text{kJ/kg}$):**
   Parowanie zaledwie kilku gramów potu ze skóry odbiera organizmowi dziesiątki kilodżuli ciepła – to nasz najskuteczniejszy naturalny mechanizm chłodzenia w upał. Z kolei duże ciepło topnienia spowalnia wiosenne roztopy (chroniąc przed nagłymi powodziami) i sprawia, że odrobina lodu skutecznie chłodzi napój.

## Pracownia doświadczalna – trzy klasyczne doświadczenia z termodynamiki

```callout
kind: doswiadczenie
title: 'Trzy doświadczenia: rozszerzalność, bilans cieplny w kalorymetrze i krzywa grzania'
text: |
  **Doświadczenie A – Badanie rozszerzalności cieplnej ciał stałych (pierścień Gravesande'a lub pręt z czujnikiem)**
  - **Cel:** wykazanie wzrostu wymiarów ciała stałego przy wzroście temperatury oraz porównanie różnych metali.
  - **Układ pomiarowy:** mosiężna kula na łańcuszku i dopasowany pierścień (przyrząd Gravesande'a) lub metalowy pręt (stal, aluminium) w uchwycie z czujnikiem zegarowym (rozdzielczość $0{,}01\ \text{mm}$), palnik lub podgrzewacz parowy, termometr (rozdzielczość $0{,}5\ ^\circ\text{C}$), przymiar milimetrowy.
  - **Zmienne:** niezależna – temperatura $T$ (i rodzaj metalu); zależna – przyrost długości $\Delta l$ (lub możliwość przejścia kuli przez pierścień); kontrolowane – długość początkowa $l_0 = 50{,}0\ \text{cm}$.
  - **Obserwacja i wniosek:** zimna kula swobodnie przechodzi przez pierścień; po podgrzaniu zatrzymuje się na nim, bo jej średnica wzrosła; po podgrzaniu samego pierścienia kula znów przechodzi (dowód, że otwór też się rozszerza!). Wykres $\Delta l(\Delta T)$ jest liniowy, a nachylenie prostej dzielone przez $l_0$ daje doświadczalne $\alpha$.

  **Doświadczenie B – Sprawdzanie bilansu cieplnego przy mieszaniu wody ciepłej i zimnej**
  - **Cel:** ilościowe zweryfikowanie równości $Q_{\text{pobr}} = Q_{\text{odd}}$ przy mieszaniu wody o różnych temperaturach.
  - **Układ pomiarowy:** kalorymetr z mieszadłem i pokrywką, waga elektroniczna (rozdzielczość $0{,}1\ \text{g}$), dwa termometry cyfrowe lub laboratoryjne (rozdzielczość $0{,}1\ ^\circ\text{C}$), czajnik z gorącą wodą i naczynie z zimną wodą.
  - **Przebieg i opracowanie wyników:** ważymy pusty kubek kalorymetru ($m_k$), nalewamy zimną wodę i wyznaczamy $m_1$ oraz jej temperaturę ustaloną $t_1$; mierzymy masę $m_2$ i temperaturę $t_2$ ciepłej wody, szybko wlewamy ją do kalorymetru, zamykamy pokrywkę, delikatnie mieszamy i odczytujemy najwyższą ustaloną temperaturę $t_k$. Porównujemy $Q_{\text{pobr}} = (m_1 c_w + m_k c_k)(t_k - t_1)$ z $Q_{\text{odd}} = m_2 c_w(t_2 - t_k)$. Drobny niedobór $Q_{\text{pobr}} < Q_{\text{odd}}$ wynika z nieuniknionych strat ciepła do otoczenia i parowania podczas przelewania.

  **Doświadczenie C – Rejestracja stałej temperatury podczas topnienia lodu lub wrzenia wody**
  - **Cel:** wyznaczenie krzywej grzania $T(t)$ i obserwacja płaskiego odcinka współistnienia faz.
  - **Układ pomiarowy:** zlewka z rozdrobnionym lodem (ok. $-5\ ^\circ\text{C}$ z zamrażarki), grzałka o stałej mocy (lub płyta grzewcza), mieszadełko, czujnik temperatury (rozdzielczość $0{,}1\ ^\circ\text{C}$) z rejestratorem lub stoper (odczyt co $30\ \text{s}$).
  - **BHP:** przy pracy z gorącą wodą, parą i palnikiem używaj okularów ochronnych, szczypiec termicznych oraz stabilnego statywu; nie dotykaj nagrzanych metali gołą dłonią (metal o $200\ ^\circ\text{C}$ nie świeci, a natychmiast parzy!).
  - **Opracowanie wyników:** na wykresie $T(t)$ wyraźnie widać poziomy odcinek przy $0\ ^\circ\text{C}$ (mieszanina lodu i wody), pochyły wzrost od $0\ ^\circ\text{C}$ do $100\ ^\circ\text{C}$ oraz drugi poziomy odcinek wrzenia w ok. $100\ ^\circ\text{C}$.
```

## Zadania do samodzielnej próby

Rozwiąż trzy zadania samodzielnie. W pierwszym pamiętaj o tym, jak zachowuje się średnica otworu przy ogrzewaniu, w drugim uwzględnij kalorymetr, a w trzecim koniecznie zacznij od testu energetycznego w temperaturze $0\ ^\circ\text{C}$!

```reveal
title: 'Zadanie 1: Montaż skurczowy – ogrzewanie stalowego pierścienia'
prompt: 'Stalowy pierścień ($\alpha_{\text{stali}} = 1{,}2 \cdot 10^{-5}\ \text{K}^{-1}$) ma w temperaturze $t_1 = 20\ ^\circ\text{C}$ średnicę wewnętrzną $d_0 = 50{,}00\ \text{mm}$. Aby zamontować go metodą skurczową na wale o średnicy $d = 50{,}15\ \text{mm}$, pierścień należy podgrzać. Oblicz minimalną temperaturę $t_2$, do jakiej trzeba nagrzać pierścień, aby dokładnie wszedł na wał.'
hint: 'Średnica wewnętrzna otworu w pierścieniu rozszerza się dokładnie według tego samego wzoru co długość pręta: $\Delta d = \alpha d_0 \Delta T$. Wyznacz najpierw $\Delta T = \frac{\Delta d}{\alpha d_0}$, a potem $t_2 = t_1 + \Delta T$.'
idea: 'Ponieważ otwór w jednorodnym metalu rozszerza się tak samo jak lity odcinek o długości $d_0$, korzystamy ze wzoru $\Delta d = \alpha_{\text{stali}} d_0 \Delta T$ i wyznaczamy wymagany przyrost temperatury $\Delta T$.'
steps:
  - eq: '\Delta d = \alpha_{\text{stali}} \cdot d_0 \cdot \Delta T'
    op: 'Dzielimy obie strony przez $\alpha_{\text{stali}} \cdot d_0$'
    why: 'Wyznaczamy szukany przyrost temperatury $\Delta T$ na literach przed podstawieniem liczb.'
  - eq: '\Delta T = \frac{\Delta d}{\alpha_{\text{stali}} \cdot d_0}'
    op: 'Obliczamy $\Delta d = 50{,}15\ \text{mm} - 50{,}00\ \text{mm} = 0{,}15\ \text{mm}$ i podstawiamy dane'
    why: 'Kontrola jednostek: $\frac{\text{mm}}{\text{K}^{-1}\cdot\text{mm}} = \text{K}$. Ponieważ w liczniku i mianowniku stoją milimetry, nie trzeba zamieniać ich na metry.'
  - eq: '\Delta T = \frac{0{,}15\ \text{mm}}{1{,}2 \cdot 10^{-5}\ \text{K}^{-1} \cdot 50{,}00\ \text{mm}}'
    op: 'Skracamy milimetry i obliczamy mianownik: $1{,}2 \cdot 10^{-5} \cdot 50{,}00 = 60{,}0 \cdot 10^{-5} = 6{,}0 \cdot 10^{-4}\ \text{K}^{-1}$'
    why: 'Uproszczenie mianownika ułatwia dokładne dzielenie.'
  - eq: '\begin{gathered}\Delta T = \frac{0{,}15}{6{,}0 \cdot 10^{-4}}\ \text{K} \\ = \frac{1500}{6{,}0}\ \text{K} = 250\ \text{K}\end{gathered}'
    op: 'Dodajemy przyrost temperatury $\Delta t = 250\ ^\circ\text{C}$ do temperatury początkowej $t_1 = 20\ ^\circ\text{C}$'
    why: 'Różnica temperatur w kelwinach jest równa różnicy temperatur w stopniach Celsjusza.'
final: 't_2 = 20\ ^\circ\text{C} + 250\ ^\circ\text{C} = 270\ ^\circ\text{C}'
result: 'Pierścień trzeba podgrzać co najmniej do $270\ ^\circ\text{C}$. Po nasunięciu na zimny wał i ostygnięciu stal skurczy się i stworzy niezwykle mocne, nierozłączne połączenie skurczowe.'
```

```reveal
title: 'Zadanie 2: Wyznaczanie ciepła właściwego nieznanego metalu w kalorymetrze'
prompt: 'W aluminiowym kalorymetrze o masie $m_k = 0{,}10\ \text{kg}$ ($c_{\text{Al}} = 900\ \text{J/(kg}\cdot\text{K)}$) znajduje się $m_w = 0{,}30\ \text{kg}$ wody ($c_w = 4200\ \text{J/(kg}\cdot\text{K)}$) o temperaturze $t_1 = 18{,}0\ ^\circ\text{C}$. Do kalorymetru wrzucono próbkę nieznanego metalu o masie $m_x = 0{,}40\ \text{kg}$ nagrzaną wcześniej w parze do $t_2 = 100{,}0\ ^\circ\text{C}$. Po wymieszaniu temperatura ustaliła się na poziomie $t_k = 24{,}0\ ^\circ\text{C}$. Zaniedbując straty ciepła do otoczenia, oblicz ciepło właściwe $c_x$ tego metalu.'
hint: 'Zapisz bilans $Q_{\text{pobr}} = Q_{\text{odd}}$: ciepło pobierają woda i kalorymetr (ogrzewają się o $6{,}0\ \text{K}$), a oddaje próbka metalu (stygnie o $76{,}0\ \text{K}$). Wyznacz $c_x$ z równania.'
idea: 'Układamy bilans cieplny układu izolowanego: $(m_w c_w + m_k c_{\text{Al}})(t_k - t_1) = m_x c_x (t_2 - t_k)$ i rozwiązujemy go względem szukanej $c_x$.'
steps:
  - eq: '(m_w c_w + m_k c_{\text{Al}})(t_k - t_1) = m_x c_x (t_2 - t_k)'
    op: 'Dzielimy obie strony przez $m_x (t_2 - t_k)$'
    why: 'Wyznaczamy szukane ciepło właściwe $c_x$ na literach.'
  - eq: 'c_x = \frac{(m_w c_w + m_k c_{\text{Al}})(t_k - t_1)}{m_x (t_2 - t_k)}'
    op: 'Obliczamy pojemności cieplne i przyrosty temperatur: $t_k - t_1 = 6{,}0\ \text{K}$, $t_2 - t_k = 76{,}0\ \text{K}$'
    why: 'Kontrola jednostek: $\frac{(\text{J/K})\cdot\text{K}}{\text{kg}\cdot\text{K}} = \text{J/(kg}\cdot\text{K)}$.'
  - eq: '\begin{gathered}m_w c_w + m_k c_{\text{Al}} = (0{,}30 \cdot 4200 + 0{,}10 \cdot 900)\ \text{J/K} = 1350\ \text{J/K} \\ t_k - t_1 = 6{,}0\ \text{K}, \quad t_2 - t_k = 76{,}0\ \text{K}\end{gathered}'
    op: 'Podstawiamy $1350\ \text{J/K}$, $6{,}0\ \text{K}$, $m_x = 0{,}40\ \text{kg}$ oraz $76{,}0\ \text{K}$ do wzoru na $c_x$'
    why: 'Wszystkie wartości wyrażone są w podstawowych jednostkach SI.'
  - eq: '\begin{gathered}c_x = \frac{1350\ \text{J/K} \cdot 6{,}0\ \text{K}}{0{,}40\ \text{kg} \cdot 76{,}0\ \text{K}} \\ = \frac{8100}{30{,}4}\ \text{J/(kg}\cdot\text{K)}\end{gathered}'
    op: 'Wykonujemy dzielenie $8100 : 30{,}4 \approx 266{,}4$'
    why: 'Wynik zaokrąglamy do trzech cyfr znaczących, zgodnie z dokładnością danych.'
final: 'c_x \approx 266\ \text{J/(kg}\cdot\text{K)}'
result: 'Ciepło właściwe badanego metalu wynosi około $266\ \text{J/(kg}\cdot\text{K)}$ (wartość typowa dla cięższych metali i ich stopów, np. molibdenu lub stopów cyny ze srebrem).'
```

```reveal
title: 'Zadanie 3: Niecałkowite topnienie lodu – sprawdź, co naprawdę zostanie w termosie!'
prompt: 'Do izolowanego termosu zawierającego $m_w = 0{,}50\ \text{kg}$ wody o temperaturze $t_w = 20{,}0\ ^\circ\text{C}$ wrzucono $m_l = 0{,}20\ \text{kg}$ lodu o temperaturze $t_l = 0\ ^\circ\text{C}$. Przyjmujemy $c_w = 4200\ \text{J/(kg}\cdot\text{K)}$, $L_t = 334\,000\ \text{J/kg}$ oraz pomijalną pojemność cieplną ścianek termosu. Wyznacz temperaturę końcową $t_k$ oraz masę lodu, który pozostanie niestopiony po ustaleniu równowagi.'
hint: 'Zrób najpierw test w $0\ ^\circ\text{C}$! Policz maksymalne ciepło, jakie może oddać $0{,}50\ \text{kg}$ wody stygnąc od $20\ ^\circ\text{C}$ do $0\ ^\circ\text{C}$, i porównaj je z ciepłem potrzebnym na stopienie $0{,}20\ \text{kg}$ lodu.'
idea: 'Sprawdzamy bilans energetyczny przy $0\ ^\circ\text{C}$. Skoro ciepła oddanego przez wodę nie wystarczy na stopienie całego lodu, temperatura końcowa musi wynieść dokładnie $0\ ^\circ\text{C}$, a masę stopionego lodu wyznaczymy z $m_{\text{stop}} L_t = Q_{\text{odd, max}}$.'
steps:
  - label: 'Test energetyczny w temperaturze 0 °C'
    eq: '\begin{gathered}Q_{\text{odd, max}} = m_w c_w (t_w - 0\ ^\circ\text{C}) \\ Q_{\text{stop, całk}} = m_l L_t\end{gathered}'
    op: 'Podstawiamy dane liczbowe i porównujemy obie ilości ciepła'
    why: 'Test pozwala uniknąć absurdalnego wyniku (ujemnej temperatury wody!), jaki wyszedłby z mechanicznego założenia całkowitego topnienia.'
  - eq: '\begin{gathered}Q_{\text{odd, max}} = 0{,}50 \cdot 4200 \cdot 20{,}0\ \text{J} = 42\,000\ \text{J} \\ Q_{\text{stop, całk}} = 0{,}20 \cdot 334\,000\ \text{J} = 66\,800\ \text{J}\end{gathered}'
    op: 'Porównujemy $42\,000\ \text{J} < 66\,800\ \text{J}$: woda ochłodzi się do $0\ ^\circ\text{C}$, ale stopi tylko CZĘŚĆ lodu o masie $m_{\text{stop}}$'
    why: 'W równowadze współistnieją woda i reszta lodu, więc temperatura końcowa wynosi dokładnie $t_k = 0\ ^\circ\text{C}$.'
  - label: 'Wyznaczenie masy stopionego i pozostałego lodu'
    eq: 'm_{\text{stop}} L_t = Q_{\text{odd, max}}'
    op: 'Dzielimy obie strony przez $L_t$ i podstawiamy dane'
    why: 'Całe $42\,000\ \text{J}$ oddane przez stygnącą wodę trafia w energię zrywania wiązań topniejącego lodu.'
  - eq: '\begin{gathered}m_{\text{stop}} = \frac{42\,000\ \text{J}}{334\,000\ \text{J/kg}} \\ \approx 0{,}126\ \text{kg}\end{gathered}'
    op: 'Odejmujemy masę stopionego lodu od początkowej masy lodu: $m_{\text{poz}} = m_l - m_{\text{stop}}$'
    why: 'Zadanie pyta o masę lodu, który pozostał niestopiony w termosie.'
  - eq: 'm_{\text{poz}} = m_l - m_{\text{stop}} \approx 0{,}200\ \text{kg} - 0{,}126\ \text{kg}'
    op: 'Wykonujemy odejmowanie i wyrażamy wynik również w gramach ($1\ \text{kg} = 1000\ \text{g}$)'
    why: 'W termosie pozostaje w równowadze $0{,}626\ \text{kg}$ wody i $0{,}074\ \text{kg}$ lodu w temperaturze $0\ ^\circ\text{C}$.'
final: 't_k = 0\ ^\circ\text{C}, \quad m_{\text{poz}} \approx 0{,}074\ \text{kg} = 74\ \text{g}'
result: 'Temperatura końcowa ustali się dokładnie na $0\ ^\circ\text{C}$, a w wodzie pozostanie około $74\ \text{g}$ niestopionego lodu.'
```

## Sprawdź się

```quiz
title: Sprawdź, czy pewnie opanowujesz rozszerzalność, bilans cieplny i przemiany fazowe
questions:
  - question: 'Jednorodną mosiężną płytę z okrągłym otworem pośrodku podgrzano równomiernie o $100\ \text{K}$. Co stało się ze średnicą otworu?'
    options:
      - text: 'Zmalała, ponieważ rozszerzający się mosiądz wniknął do wnętrza otworu'
        feedback: 'To bardzo częsty mit! Podgrzana płyta rozszerza się proporcjonalnie w każdym kierunku, dokładnie tak jak powiększone zdjęcie – obwód otworu też rośnie.'
      - text: 'Wzrosła dokładnie w takim samym stosunku, w jakim wydłużyła się zewnętrzna krawędź płyty'
        correct: true
      - text: 'Pozostała niezmieniona, bo w otworze nie ma atomów metalu'
        feedback: 'O rozmiarze otworu decyduje długość jego metalowego obwodu, który wydłuża się zgodnie z $\Delta l = \alpha l_0 \Delta T$.'
      - text: 'Najpierw zmalała, a po przekroczeniu $50\ ^\circ\text{C}$ zaczęła rosnąć'
        feedback: 'Mosiądz nie wykazuje anomalnej rozszerzalności jak woda – w tym zakresie temperatur jego wymiary rosną liniowo z temperaturą.'
    explanation: 'W jednorodnym ciele stałym ogrzewanie powiększa wszystkie wymiary liniowe w tej samej skali $(1 + \alpha\Delta T)$ – dotyczy to również średnic otworów i pojemności wewnętrznej naczyń.'
  - question: 'Współczynnik rozszerzalności liniowej pewnego stopu wynosi $\alpha = 1{,}5 \cdot 10^{-5}\ \text{K}^{-1}$. Ile wynosi w przybliżeniu współczynnik rozszerzalności objętościowej $\beta$ tego stopu?'
    options:
      - text: '$1{,}5 \cdot 10^{-5}\ \text{K}^{-1}$'
        feedback: 'Objętość zależy od wszystkich trzech prostopadłych wymiarów bryły, nie tylko od jednego!'
      - text: '$3{,}0 \cdot 10^{-5}\ \text{K}^{-1}$'
        feedback: 'Czynnik $2\alpha$ opisuje rozszerzalność powierzchniową (pole powierzchni), a dla objętości mamy trzy wymiary.'
      - text: '$3{,}375 \cdot 10^{-15}\ \text{K}^{-1}$'
        feedback: 'Podniesiono $\alpha$ do trzeciej potęgi zamiast zastosować przybliżenie $(1 + \alpha\Delta T)^3 \approx 1 + 3\alpha\Delta T$.'
      - text: '$4{,}5 \cdot 10^{-5}\ \text{K}^{-1}$'
        correct: true
    explanation: 'Dla izotropowych ciał stałych z rozwinięcia $(1 + \alpha\Delta T)^3 \approx 1 + 3\alpha\Delta T$ wynika związek $\beta \approx 3\alpha = 3 \cdot 1{,}5 \cdot 10^{-5}\ \text{K}^{-1} = 4{,}5 \cdot 10^{-5}\ \text{K}^{-1}$.'
  - question: 'Podczas topnienia krystalicznego lodu w temperaturze $0\ ^\circ\text{C}$ dostarczamy do niego ciepło z palnika. Co dzieje się wówczas ze średnią energią kinetyczną cząsteczek $\bar{E}_k$ oraz z całkowitą energią wewnętrzną $U$ układu lód–woda?'
    options:
      - text: '$\bar{E}_k$ pozostaje stała, a energia wewnętrzna $U$ rośnie (skokowo w funkcji temperatury) wskutek wzrostu energii potencjalnej oddziaływań międzycząsteczkowych'
        correct: true
      - text: 'Zarówno $\bar{E}_k$, jak i $U$ pozostają stałe, ponieważ temperatura się nie zmienia'
        feedback: 'Skoro układ pobiera ciepło z palnika ($Q > 0$), jego energia wewnętrzna $U$ musi wzrosnąć! Nie rośnie tylko jej część kinetyczna.'
      - text: '$\bar{E}_k$ rośnie, natomiast energia potencjalna wiązań maleje tak, by $U$ było stałe'
        feedback: 'Gdyby średnia energia kinetyczna $\bar{E}_k$ rosła, musiałaby rosnąć temperatura układu, a podczas topnienia temperatura jest stała.'
      - text: '$\bar{E}_k$ maleje, bo cząsteczki tracą prędkość na zrywanie wiązań'
        feedback: 'Spadek średniej energii kinetycznej oznaczałby spadek temperatury poniżej $0\ ^\circ\text{C}$.'
    explanation: 'Temperatura zależy wyłącznie od średniej energii kinetycznej ruchu cząsteczek, więc w stałej temperaturze $0\ ^\circ\text{C}$ wartość $\bar{E}_k$ jest stała. Całe pobrane ciepło $Q = m L_t$ zwiększa energię potencjalną cząsteczek (zrywa wiązania sieci krystalicznej), podnosząc energię wewnętrzną $U$.'
  - question: 'Dlaczego głębokie jeziora w strefie klimatu umiarkowanego zamarzają zimą od powierzchni, a przy dnie utrzymuje się woda o temperaturze około $+4\ ^\circ\text{C}$?'
    options:
      - text: 'Ponieważ lód ma większe ciepło właściwe niż woda ciekła'
        feedback: 'Ciepło właściwe lodu ($2100\ \text{J/(kg}\cdot\text{K)}$) jest dwa razy MNIEJSZE niż wody ciekłej ($4200\ \text{J/(kg}\cdot\text{K)}$).'
      - text: 'Ponieważ woda poniżej $+4\ ^\circ\text{C}$ ma większą gęstość niż woda o $+4\ ^\circ\text{C}$ i opada na dno'
        feedback: 'Jest dokładnie odwrotnie! To woda w $+4\ ^\circ\text{C}$ jest najgęstsza, a woda chłodniejsza ($0$–$3\ ^\circ\text{C}$) jest od niej mniej gęsta.'
      - text: 'Ponieważ woda osiąga największą gęstość w $+4\ ^\circ\text{C}$ (opada na dno), a chłodniejsza woda oraz lód mają mniejszą gęstość i pozostają przy powierzchni'
        correct: true
      - text: 'Ponieważ ciepło z wnętrza Ziemi podgrzewa dno każdego jeziora dokładnie do $+4\ ^\circ\text{C}$'
        feedback: 'Strumień ciepła geotermalnego na dnie zwykłego jeziora jest znikomy – kluczowa jest anomalia gęstości wody w $+4\ ^\circ\text{C}$.'
    explanation: 'Woda osiąga maksimum gęstości w temperaturze $+4\ ^\circ\text{C}$, dlatego ta właśnie warstwa opada na dno. Woda ochładzana poniżej $+4\ ^\circ\text{C}$ staje się lżejsza i unosi ku powierzchni, gdzie zamarza w jeszcze mniej gęsty lód pływający po wierzchu.'
  - question: 'Do izolowanego naczynia z $1{,}0\ \text{kg}$ wody o temperaturze $10\ ^\circ\text{C}$ wlano $1{,}0\ \text{kg}$ wody o temperaturze $50\ ^\circ\text{C}$, a w drugim doświadczeniu do $1{,}0\ \text{kg}$ wody o $10\ ^\circ\text{C}$ wrzucono $1{,}0\ \text{kg}$ żelaza ($c_{\text{Fe}} \approx 460\ \text{J/(kg}\cdot\text{K)}$) o temperaturze $50\ ^\circ\text{C}$. Jak mają się do siebie końcowe temperatury $t_{k,1}$ i $t_{k,2}$?'
    options:
      - text: '$t_{k,1} = t_{k,2} = 30\ ^\circ\text{C}$, bo w obu przypadkach zmieszano równe masy o tych samych temperaturach'
        feedback: 'Temperatura końcowa zależy od pojemności cieplnej $m \cdot c$, a nie samej masy $m$! Woda ma ponad dziewięciokrotnie większe ciepło właściwe niż żelazo.'
      - text: '$t_{k,1} = 30\ ^\circ\text{C}$, a $t_{k,2}$ jest znacznie niższa (blisko $14\ ^\circ\text{C}$), bo żelazo ma dużo mniejsze ciepło właściwe niż woda'
        correct: true
      - text: '$t_{k,1} = 30\ ^\circ\text{C}$, a $t_{k,2}$ jest znacznie wyższa (blisko $46\ ^\circ\text{C}$), bo metal lepiej przewodzi ciepło'
        feedback: 'Przewodnictwo cieplne wpływa na SZYBKOŚĆ wyrównania temperatur, a nie na temperaturę końcową równowagi.'
      - text: 'Nie da się ich porównać bez znajomości gęstości żelaza'
        feedback: 'W równaniu bilansu cieplnego występują masy, ciepła właściwe i temperatury – gęstość nie jest potrzebna.'
    explanation: 'Dla równych mas tej samej cieczy $t_{k,1} = \frac{10 + 50}{2} = 30\ ^\circ\text{C}$. Natomiast dla wody i żelaza $t_{k,2} = \frac{4200 \cdot 10 + 460 \cdot 50}{4200 + 460} \approx 13{,}9\ ^\circ\text{C}$, ponieważ $1\ \text{kg}$ gorącego żelaza magazynuje znacznie mniej ciepła niż $1\ \text{kg}$ gorącej wody.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie – rozszerzalność, energia wewnętrzna, bilans cieplny i woda
text: |
  - **Rozszerzalność cieplna:** przyrost długości pręta (oraz średnic otworów!) spełnia $\Delta l = \alpha l_0 \Delta T$, a przyrost objętości $\Delta V = \beta V_0 \Delta T$, przy czym dla izotropowych ciał stałych zachodzi $\beta \approx 3\alpha$ (ze wzoru $(1 + \alpha\Delta T)^3 \approx 1 + 3\alpha\Delta T$).
  - **Zmiana energii wewnętrznej $U$:** energię wewnętrzną można zmienić wyłącznie na dwa sposoby – przez przekaz ciepła $Q$ (różnica temperatur) albo przez wykonanie pracy $W$.
  - **Przemiany fazowe i równowaga faz:** podczas topnienia i wrzenia obie fazy współistnieją w stałej temperaturze, a całe dostarczone ciepło $Q = mL$ zwiększa skokowo energię wewnętrzną poprzez zrywanie wiązań międzycząsteczkowych (energia kinetyczna cząsteczek nie rośnie).
  - **Bilans cieplny układu izolowanego:** $\sum Q_i = 0$ (lub $Q_{\text{pobr}} = Q_{\text{odd}}$). Zawsze uwzględniaj pojemność cieplną kalorymetru, a w zadaniach z lodem najpierw wykonuj test energetyczny w $0\ ^\circ\text{C}$, aby sprawdzić, czy cały lód się stopi.
  - **Anomalie wody:** maksimum gęstości w $+4\ ^\circ\text{C}$, mniejsza gęstość lodu niż wody oraz rekordowo duże ciepło właściwe i parowania decydują o przetrwaniu życia w jeziorach zimą, łagodzeniu klimatu i termoregulacji organizmów.
```
