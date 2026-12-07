---
title: "Niemetale, aktywność fluorowców oraz laboratoryjne otrzymywanie i identyfikacja gazów"
requirements: ["X.7", "X.8", "X.9", "X.10"]
minutes: 50
status: recenzja
goals:
  - 'wyjaśnisz zmienność aktywności chemicznej niemetali w układzie okresowym, w szczególności szereg aktywności utleniającej fluorowców ($\text{F}_2 > \text{Cl}_2 > \text{Br}_2 > \text{I}_2$),'
  - 'zaprojektujesz doświadczenie wypierania halogenków z roztworów soli i zinterpretujesz barwę fluorowców w warstwie niepolarnej,'
  - 'zapiszesz równania reakcji wodoru z niemetalami, chlorowców i siarki z metalami oraz reakcji węgla, siarki i fosforu ze stężonymi kwasami utleniającymi,'
  - 'dobierzesz substraty, metodę zbierania i próbę identyfikacyjną do laboratoryjnego otrzymywania gazów: $\text{H}_2$, $\text{O}_2$, $\text{Cl}_2$, $\text{HCl}$, $\text{NH}_3$, $\text{CO}_2$, $\text{SO}_2$ oraz $\text{H}_2\text{S}$.'
keywords: [niemetale, fluorowce, szereg aktywności fluorowców, wypieranie halogenków, ekstrakcja, dysproporcjonowanie chloru, kwasy utleniające, otrzymywanie gazów, identyfikacja gazów]
---

## Jak zaplanować zestaw laboratoryjny, żeby gaz nie uciekł ani nie rozpuścił się w wodzie?

W pracy chemika i na maturze rozszerzonej nie wystarczy znać wzór gazu – trzeba umieć go otrzymać, bezpiecznie zebrać i jednoznacznie zidentyfikować. Jeśli spróbujesz zebrać amoniak ($\text{NH}_3$) albo chlorowodór ($\text{HCl}$) nad wodą, nie zbierzesz ani jednego mililitra: oba gazy rozpuszczają się w wodzie błyskawicznie. Z kolei jeśli odwrócisz probówkę dnem do góry podczas otrzymywania chloru ($\text{Cl}_2$) lub dwutlenku węgla ($\text{CO}_2$), ciężki gaz po prostu „wyleje się” w dół. W tej lekcji połączysz chemię niemetali – z kluczową rodziną fluorowców i reakcjami węgla, siarki i fosforu z kwasami utleniającymi – z kompletnym przewodnikiem po laboratoryjnej preparatyce i identyfikacji ośmiu najważniejszych gazów nieorganicznych.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Jeśli chcesz powtórzyć zbieranie gazów powietrza, trendy w układzie okresowym lub otrzymywanie wodoru, otwórz odpowiednią zakładkę.'
tabs:
  - label: Gazy powietrza w laboratorium
    text: 'Dobór ustawienia probówki zależy od gęstości gazu względem powietrza ($M_{\text{pow}} \approx 29\ \text{g/mol}$) oraz rozpuszczalności w wodzie.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/laboratorium-gazy-powietrza
    linkLabel: 'Wróć do laboratorium gazów (klasa I)'
  - label: Charakter niemetaliczny
    text: 'Charakter niemetaliczny (zdolność przyjmowania elektronów) rośnie w prawo w okresie i w górę grupy – najsilniejszym niemetalem jest fluor ($\text{F}_2$).'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/metale-niemetale-metaloidy-i-trendy
    linkLabel: 'Wróć do trendów w układzie okresowym'
  - label: Otrzymywanie wodoru
    text: 'Wodór jest bezbarwnym, palnym gazem $14{,}5$ razy lżejszym od powietrza; z powietrzem tworzy mieszaninę wybuchową.'
    link: /lekcja/pp2025-sp-7-chemia/laboratorium-wodor
    linkLabel: 'Wróć do laboratorium wodoru'
```

## 1. Trendy aktywności niemetali i rodzina fluorowców (grupa 17.)

Niemetale (prawy górny róg układu okresowego, blok $p$ plus wodór) mają wysoką energię jonizacji i wysoką elektroujemność, dlatego w reakcjach z metalami pełnią rolę **utleniaczy** (przyjmują elektrony, tworząc aniony proste, np. $\text{Cl}^-$, $\text{O}^{2-}$, $\text{S}^{2-}$). W przeciwieństwie do metali **aktywność chemiczna niemetali maleje w dół grupy i rośnie od lewej do prawej w okresie** (aż do grupy 17., ponieważ helowce z grupy 18. mają trwały oktet/dublet).

### Fluorowce (F₂, Cl₂, Br₂, I₂) – właściwości fizyczne i szereg aktywności

Wszystkie fluorowce występują jako dwuatomowe, niepolarne cząsteczki $\text{X}_2$ połączone pojedynczym wiązaniem kowalencyjnym niespolaryzowanym. W dół grupy rośnie masa molowa i liczba elektronów w cząsteczce, co wzmacnia międzycząsteczkowe **siły dyspersyjne (van der Waalsa)** i podnosi temperatury topnienia oraz wrzenia:

| Fluorowiec | Stan skupienia ($20\,^\circ\text{C}$) | Barwa czystego pierwiastka | Barwa w roztworze wodnym | Barwa w warstwie niepolarnej (np. heksan / cykloheksan) | Potencjał standardowy $E^\circ(\text{X}_2/2\text{X}^-)$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **$\text{F}_2$** | Gaz | Bladożółta | Reaguje gwałtownie z $\text{H}_2\text{O}$! | Nie stosuje się | $+2{,}87\ \text{V}$ |
| **$\text{Cl}_2$** | Gaz | Żółtozielona | Prawie bezbarwna / bladożółtozielona | Bladożółtozielona | $+1{,}36\ \text{V}$ |
| **$\text{Br}_2$** | Ciecz (lotna!) | Ciemnobrunatna (czerwonobrunatna) | Żółtopomarańczowa do brunatnej (woda bromowa) | **Pomarańczowobrunatna** | $+1{,}07\ \text{V}$ |
| **$\text{I}_2$** | Ciało stałe (sublimuje!) | Ciemnofioletowa (z metalicznym połyskiem) | Słabo rozpuszczalny (żółtobrunatna; ze skrobią **granatowa**!) | **Fioletowa (purpurowa)** | $+0{,}54\ \text{V}$ |

Z wartości potencjałów standardowych wynika **szereg aktywności utleniającej fluorowców**:

$$
\text{F}_2 > \text{Cl}_2 > \text{Br}_2 > \text{I}_2
$$

Natomiast **właściwości redukujące anionów halogenkowych** rosną w przeciwnym kierunku:

$$
\text{F}^- < \text{Cl}^- < \text{Br}^- < \text{I}^-
$$

Sprawdź na modelu doświadczenia obowiązkowego, który fluorowiec wypiera który.

```scene
model: chemia/fluorowce-wypieranie
title: Który fluorowiec wypiera który?
caption: 'Model doświadczenia (pod wyciągiem). Na dole wodny roztwór soli potasu z dodanym fluorowcem, na górze cykloheksan. Po każdej zmianie probówka jest wstrząsana. Liczba drobin jest umowna; kółka w szeregu pokazują względną wielkość atomów.'
height: 500
controls:
  - id: fluorowiec
    label: Dodajesz
    type: choice
    value: Cl
    options: [{ value: Cl, label: woda chlorowa }, { value: Br, label: woda bromowa }, { value: I, label: roztwór jodu }]
  - id: sol
    label: Do roztworu soli
    type: choice
    value: Br
    options: [{ value: Cl, label: 'KCl' }, { value: Br, label: 'KBr' }, { value: I, label: 'KI' }]
steps:
  - title: Chlor i bromek potasu
    text: 'Do bezbarwnego roztworu $\text{KBr}$ dodano wody chlorowej, a na wierzch – cykloheksanu. Po wstrząśnięciu górna warstwa barwi się na pomarańczowobrunatno: to brom. Każda cząsteczka $\text{Cl}_2$ zabrała elektrony dwóm jonom $\text{Br}^-$.'
    state: { fluorowiec: Cl, sol: Br }
  - title: Dlaczego brom trafia na górę?
    text: 'Cząsteczki $\text{Br}_2$ są niepolarne, więc znacznie lepiej rozpuszczają się w niepolarnym cykloheksanie niż w wodzie. Jony $\text{Cl}^-$ zostają w wodzie. Cykloheksan ma mniejszą gęstość niż woda, dlatego tworzy górną warstwę.'
    state: { fluorowiec: Cl, sol: Br }
    focus: warstwa
  - title: 'Szereg: kto komu zabiera elektrony'
    text: 'Z prawej potencjały standardowe z tabeli. Chlor stoi wyżej niż brom – jest silniejszym utleniaczem, więc elektrony przechodzą od jonów $\text{Br}^-$ do $\text{Cl}_2$. Mniejszy atom chloru silniej przyciąga dodatkowy elektron niż większy atom bromu.'
    state: { fluorowiec: Cl, sol: Br }
    focus: szereg
  - title: Brom i jodek potasu
    text: 'Brom stoi wyżej niż jod, więc wypiera jod z roztworu $\text{KI}$. Górna warstwa jest fioletowa – to jod.'
    state: { fluorowiec: Br, sol: I }
  - title: Reakcja odwrotna nie zachodzi
    text: 'Jod stoi niżej niż brom i nie utlenia jonów $\text{Br}^-$. Górna warstwa też się barwi – ale na fioletowo, od dodanego jodu. Gdyby powstał brom, byłaby pomarańczowobrunatna. Barwa warstwy mówi więc, który fluorowiec jest wolny.'
    state: { fluorowiec: I, sol: Br }
  - title: Twoja kolej
    text: 'Dodaj wodę bromową do roztworu $\text{KCl}$. Jaka będzie barwa górnej warstwy i czy zaszła reakcja? Sprawdź w szeregu, zanim wstrząśniesz.'
    state: { fluorowiec: Cl, sol: Cl }
parts:
  - id: probowka
    name: Warstwa wodna
    text: 'Roztwór halogenku potasu z dodanym fluorowcem. Zostają w nim jony – po reakcji jony dodanego fluorowca.'
  - id: warstwa
    name: Warstwa cykloheksanu
    text: 'Niepolarny rozpuszczalnik o mniejszej gęstości niż woda. Zbiera wolny fluorowiec: $\text{Br}_2$ barwi go pomarańczowobrunatno, $\text{I}_2$ fioletowo, $\text{Cl}_2$ ledwie bladożółtozielono.'
  - id: szereg
    name: Szereg aktywności fluorowców
    text: 'Potencjały $E^\circ(\text{X}_2/\text{X}^-)$: im wyżej, tym silniejszy utleniacz. Fluorowiec wyżej utlenia aniony fluorowca niżej, odwrotnie – nie. Fluoru nie bada się w wodzie, bo utlenia samą wodę.'
  - id: rownanie
    name: Równanie jonowe
    text: 'Zapis skrócony: $\text{X}_2 + 2\text{Y}^- \to 2\text{X}^- + \text{Y}_2$. Jony $\text{K}^+$ nie biorą udziału w reakcji.'
```

**Zasada wypierania w roztworze wodnym (doświadczenie obowiązkowe – badanie aktywności fluorowców):** bardziej aktywny fluorowiec (wyżej w grupie) utlenia aniony mniej aktywnego fluorowca (niżej w grupie) i wypiera go w postaci wolnego pierwiastka:

$$
\text{Cl}_2 + 2\text{Br}^- \longrightarrow 2\text{Cl}^- + \text{Br}_2 \qquad (\text{np.}\ \text{Cl}_2 + 2\text{KBr} \longrightarrow 2\text{KCl} + \text{Br}_2)
$$

$$
\text{Cl}_2 + 2\text{I}^- \longrightarrow 2\text{Cl}^- + \text{I}_2 \qquad (\text{np.}\ \text{Cl}_2 + 2\text{KI} \longrightarrow 2\text{KCl} + \text{I}_2)
$$

$$
\text{Br}_2 + 2\text{I}^- \longrightarrow 2\text{Br}^- + \text{I}_2 \qquad (\text{np.}\ \text{Br}_2 + 2\text{KI} \longrightarrow 2\text{KBr} + \text{I}_2)
$$

Reakcje odwrotne (np. $\text{I}_2 + \text{KBr}$ albo $\text{Br}_2 + \text{NaCl}$) **nie zachodzą**. Ponieważ niepolarne cząsteczki $\text{Br}_2$ i $\text{I}_2$ znacznie lepiej rozpuszczają się w rozpuszczalniku niepolarnym niż w polarnej wodzie, po dodaniu **heksanu lub cykloheksanu** i wstrząśnięciu probówki następuje **ekstrakcja**: górna warstwa organiczna (mniejsza gęstość niż woda!) barwi się wyraźnie na **pomarańczowobrunatno** (wykrycie $\text{Br}_2$) albo na **fioletowo** (wykrycie $\text{I}_2$).

```callout
kind: uwaga
title: 'Dlaczego fluoru (F₂) nie bada się w probówce z wodnym roztworem NaCl?'
text: |
  Fluor jest tak potężnym utleniaczem ($E^\circ = +2{,}87\ \text{V}$), że w roztworze wodnym natychmiast i gwałtownie utlenia samą wodę do tlenu (często z domieszką ozonu):
  $$
  2\text{F}_2 + 2\text{H}_2\text{O} \longrightarrow 4\text{HF} + \text{O}_2\uparrow
  $$
  Ponadto fluor roztwarza szkło (tworzy $\text{SiF}_4$). Dlatego w pracowni szkolnej aktywność fluorowców porównuje się doświadczalnie dla trójki $\text{Cl}_2$, $\text{Br}_2$ i $\text{I}_2$.
```

## 2. Typowe reakcje chemiczne niemetali

### A. Reakcje wodoru z niemetalami

Wodór reaguje z większością niemetali, tworząc kowalencyjne wodorki (w zależności od elektroujemności partnera wodór ma stopień utlenienia $+\text{I}$ w $\text{HCl}, \text{H}_2\text{O}, \text{NH}_3, \text{H}_2\text{S}$):

$$
\text{H}_2 + \text{Cl}_2 \xrightarrow{h\nu} 2\text{HCl}\ (\text{reakcja wybuchowa na świetle}), \qquad \text{H}_2 + \text{Br}_2 \xrightarrow{T} 2\text{HBr}
$$

$$
2\text{H}_2 + \text{O}_2 \xrightarrow{\text{iskra}} 2\text{H}_2\text{O}, \qquad \text{H}_2 + \text{S} \xrightarrow{T} \text{H}_2\text{S}
$$

$$
\text{N}_2 + 3\text{H}_2 \xrightleftharpoons{T,\ p,\ \text{kat. Fe}} 2\text{NH}_3 \qquad (\text{przemysłowa synteza Habera–Boscha})
$$

### B. Reakcje chloru, bromu i siarki z metalami (pułapka stopni utlenienia!)

Chlor i brom są bardzo silnymi utleniaczami – utleniają metale o zmiennej wartościowości (np. żelazo, miedź) do ich **wyższych** stopni utlenienia. Natomiast siarka jest wyraźnie słabszym utleniaczem i przeprowadza te same metale na **niższy** stopień utlenienia!

| Metal | Z chlorem ($\text{Cl}_2$) / bromem ($\text{Br}_2$) | Z siarką ($\text{S}$, ogrzewanie) |
| :--- | :--- | :--- |
| **$\text{Na}$, $\text{K}$** | $2\text{Na} + \text{Cl}_2 \to 2\text{NaCl}$ | $2\text{K} + \text{S} \xrightarrow{T} \text{K}_2\text{S}$ |
| **$\text{Mg}$, $\text{Ca}$** | $\text{Mg} + \text{Br}_2 \to \text{MgBr}_2$ | $\text{Ca} + \text{S} \xrightarrow{T} \text{CaS}$ |
| **$\text{Fe}$ (uwaga!)** | **$2\text{Fe} + 3\text{Cl}_2 \xrightarrow{T} 2\text{FeCl}_3$** ($\text{Fe}$ na $+\text{III}$!) | **$\text{Fe} + \text{S} \xrightarrow{T} \text{FeS}$** ($\text{Fe}$ na $+\text{II}$!) |
| **$\text{Cu}$ (uwaga!)** | **$\text{Cu} + \text{Cl}_2 \xrightarrow{T} \text{CuCl}_2$** ($\text{Cu}$ na $+\text{II}$!) | **$2\text{Cu} + \text{S} \xrightarrow{T} \text{Cu}_2\text{S}$** ($\text{Cu}$ na $+\text{I}$!) |

Warto też pamiętać o **dysproporcjonowaniu chloru** (samoutlenieniu-samoredukcji $\text{Cl}(0) \to \text{Cl}(-\text{I}) + \text{Cl}(+\text{I})$) w wodzie oraz w zimnym roztworze mocnej zasady (otrzymywanie wody chlorowej i wybielacza – wody Javelle’a):

$$
\text{Cl}_2 + \text{H}_2\text{O} \rightleftharpoons \text{HCl} + \text{HClO}
$$

$$
\text{Cl}_2 + 2\text{NaOH}_{\text{(zimny)}} \longrightarrow \text{NaCl} + \text{NaClO} + \text{H}_2\text{O}
$$

### C. Reakcje niemetali (C, S, P) ze stężonymi kwasami utleniającymi

Gorący stężony kwas azotowy(V) oraz gorący stężony kwas siarkowy(VI) utleniają również niemetale do ich tlenków lub kwasów tlenowych na maksymalnym stopniu utlenienia:

- **Węgiel ($\text{C}$ utlenia się do $\text{CO}_2$, czyli $+\text{IV}$):**

$$
\text{C} + 4\text{HNO}_{3\text{(stęż.)}} \xrightarrow{T} \text{CO}_2\uparrow + 4\text{NO}_2\uparrow + 2\text{H}_2\text{O}
$$

$$
\text{C} + 2\text{H}_2\text{SO}_{4\text{(stęż.)}} \xrightarrow{T} \text{CO}_2\uparrow + 2\text{SO}_2\uparrow + 2\text{H}_2\text{O}
$$

- **Siarka ($\text{S}$ ze stęż. $\text{HNO}_3$ do $\text{H}_2\text{SO}_4$, a ze stęż. $\text{H}_2\text{SO}_4$ w synproporcjonowaniu do $\text{SO}_2$):**

$$
\text{S} + 6\text{HNO}_{3\text{(stęż.)}} \xrightarrow{T} \text{H}_2\text{SO}_4 + 6\text{NO}_2\uparrow + 2\text{H}_2\text{O}
$$

$$
\text{S} + 2\text{H}_2\text{SO}_{4\text{(stęż.)}} \xrightarrow{T} 3\text{SO}_2\uparrow + 2\text{H}_2\text{O}
$$

- **Fosfor ($\text{P}$ lub $\text{P}_4$ ze stęż. $\text{HNO}_3$ do kwasu fosforowego(V) $\text{H}_3\text{PO}_4$):**

$$
\text{P}_4 + 20\text{HNO}_{3\text{(stęż.)}} \xrightarrow{T} 4\text{H}_3\text{PO}_4 + 20\text{NO}_2\uparrow + 4\text{H}_2\text{O}
$$

*(W zapisie uproszczonym dla fosforu czerwonego często spotyka się zapis $\text{P} + 5\text{HNO}_3 \xrightarrow{T} \text{H}_3\text{PO}_4 + 5\text{NO}_2\uparrow + \text{H}_2\text{O}$.)*

## 3. Laboratoryjne otrzymywanie, zbieranie i identyfikacja 8 gazów

Aby poprawnie zaprojektować aparaturę do zbierania gazu, sprawdzasz kolejno **dwie wielkości**:
1. **Rozpuszczalność gazu w wodzie:** jeśli gaz jest praktycznie nierozpuszczalny lub bardzo słabo rozpuszczalny w wodzie ($\text{H}_2$, $\text{O}_2$), najczystszą porcję zbierzesz **nad wodą** (w odwróconym cylindrze wypełnionym wodą). Gazów dobrze rozpuszczalnych lub reagujących z wodą ($\text{NH}_3$, $\text{HCl}$, $\text{SO}_2$, $\text{Cl}_2$, $\text{H}_2\text{S}$) **nie zbieramy nad czystą wodą**!
2. **Gęstość względem powietrza:** w tych samych warunkach $p$ i $T$ gęstość gazu jest proporcjonalna do jego masy molowej $M$. Porównujemy ją ze średnią masą molową powietrza:

$$
M_{\text{pow}} \approx 29\ \text{g/mol}
$$

   - Gdy $M_{\text{gazu}} < 29\ \text{g/mol}$ ($\text{H}_2$, $\text{NH}_3$) $\Rightarrow$ gaz jest **lżejszy od powietrza** $\Rightarrow$ zbieramy go przez wyparcie powietrza w probówce odwróconej **dnem do góry** (wylotem w dół).
   - Gdy $M_{\text{gazu}} > 29\ \text{g/mol}$ ($\text{O}_2$, $\text{H}_2\text{S}$, $\text{HCl}$, $\text{CO}_2$, $\text{SO}_2$, $\text{Cl}_2$) $\Rightarrow$ gaz jest **cięższy od powietrza** $\Rightarrow$ zbieramy go w probówce ustawionej **dnem do dołu** (wylotem w górę).

Przetestuj dobór metody zbierania dla wodoru, tlenu i dwutlenku węgla na interaktywnym modelu aparatury laboratoryjnej.

```scene
model: chemia/gazy-powietrza-lab
title: 'Jak zebrać wodór, tlen i dwutlenek węgla'
caption: 'Model doświadczenia wykonywanego w pracowni pod nadzorem osoby prowadzącej (okulary, rękawice). Zwróć uwagę na zależność między masą molową gazu, jego rozpuszczalnością w wodzie a ustawieniem probówki.'
height: 470
params: { etap: zbieranie }
controls:
  - id: gaz
    label: Gaz
    type: choice
    value: H2
    options: [{ value: H2, label: 'wodór H₂' }, { value: O2, label: 'tlen O₂' }, { value: CO2, label: 'dwutlenek węgla CO₂' }]
  - id: zbieranie
    label: Sposób zbierania
    type: choice
    value: dnem-do-gory
    options: [{ value: dnem-do-gory, label: dnem do góry }, { value: dnem-do-dolu, label: dnem do dołu }, { value: nad-woda, label: nad wodą }]
steps:
  - title: Wodór – lekki i słabo rozpuszczalny
    text: 'W probówce reakcyjnej zachodzi reakcja $\text{Zn} + 2\text{HCl} \to \text{ZnCl}_2 + \text{H}_2\uparrow$. Kliknij **Zbieraj gaz** – cząsteczki $\text{H}_2$ ($2\ \text{g/mol}$) unoszą się pod dno odwróconej probówki.'
    state: { gaz: H2, zbieranie: dnem-do-gory, gotowe: false }
  - title: Wyparcie powietrza w dół
    text: 'Wodór jest ok. $14{,}5$ razy lżejszy od powietrza ($29\ \text{g/mol}$), więc skutecznie wypiera powietrze w dół. Można go też zebrać nad wodą.'
    state: { gaz: H2, zbieranie: dnem-do-gory, gotowe: true }
    focus: probowka
  - title: Dwutlenek węgla – cięższy od powietrza
    text: 'Reakcja marmuru z kwasem solnym ($\text{CaCO}_3 + 2\text{HCl}$) wytwarza $\text{CO}_2$ ($44\ \text{g/mol} > 29\ \text{g/mol}$). Ciężki gaz opada na dno probówki ustawionej **dnem do dołu**.'
    state: { gaz: CO2, zbieranie: dnem-do-dolu, gotowe: true }
  - title: Błąd laboratoryjny – odwrócona probówka dla ciężkiego gazu
    text: 'Jeśli dla $\text{CO}_2$ (albo $\text{Cl}_2$, $\text{HCl}$, $\text{SO}_2$) odwrócisz probówkę dnem do góry, gaz „wyleje się” w dół, a w probówce zostanie powietrze.'
    state: { gaz: CO2, zbieranie: dnem-do-gory, gotowe: true }
  - title: Tlen – najczystszy nad wodą
    text: 'Tlen ($32\ \text{g/mol}$) ma gęstość zbliżoną do powietrza ($1{,}1\times$), więc zbieranie w powietrzu miesza go z azotem. Nad wodą zbierzesz czysty $\text{O}_2$.'
    state: { gaz: O2, zbieranie: nad-woda, gotowe: true }
  - title: Twoja kolej
    text: 'Sprawdź wszystkie trzy sposoby zbierania dla każdego z gazów. Dla którego gazu dobre są aż dwa sposoby? Pomyśl też, co stałoby się nad wodą z gazem, który świetnie się w niej rozpuszcza, jak $\text{NH}_3$ albo $\text{HCl}$.'
    state: { gaz: H2, zbieranie: nad-woda, gotowe: false }
parts:
  - id: naczynie
    name: Probówka reakcyjna
    text: 'Reaktor z substratami: ciało stałe (np. $\text{Zn}$, $\text{MnO}_2$, $\text{CaCO}_3$) i wkraplana ciecz (kwas albo roztwór $\text{H}_2\text{O}_2$).'
  - id: rurka
    name: Rurka odprowadzająca
    text: 'Kieruje strumień wytwarzanego gazu z reaktora do odbieralnika (probówki lub cylindra).'
  - id: probowka
    name: Probówka do zbierania
    text: 'Dnem do góry dla gazów lżejszych od powietrza ($\text{H}_2, \text{NH}_3$), dnem do dołu dla cięższych ($\text{CO}_2, \text{Cl}_2, \text{HCl}, \text{SO}_2, \text{H}_2\text{S}$).'
  - id: masa
    name: Masa molowa a gęstość powietrza
    text: 'Punkt odniesienia: $M_{\text{pow}} \approx 29\ \text{g/mol}$. Jeśli $M_{\text{gazu}} < 29$, gaz unosi się w powietrzu; jeśli $M_{\text{gazu}} > 29$, opada.'
  - id: rownanie
    name: Równanie reakcji
    text: 'Zapis stechiometryczny metody otrzymywania gazu w laboratorium.'
  - id: bhp
    name: Zasady BHP
    text: 'Okulary i rękawice to podstawa. Gazy toksyczne ($\text{Cl}_2$, $\text{H}_2\text{S}$, $\text{SO}_2$, $\text{HCl}$, $\text{NH}_3$) otrzymujemy wyłącznie pod sprawnym wyciągiem (dygestorium).'
```

### Kompletna tabela maturalna: otrzymywanie, zbieranie i identyfikacja 8 gazów

| Gaz ($M$ w $\text{g/mol}$) | Najważniejsze równania otrzymywania w laboratorium | Zbieranie (i osuszanie) | Identyfikacja (charakterystyczna próba) |
| :--- | :--- | :--- | :--- |
| **$\text{H}_2$** ($2$) | $\text{Zn} + 2\text{HCl} \to \text{ZnCl}_2 + \text{H}_2\uparrow$ (lub $\text{Ca} + 2\text{H}_2\text{O}$) | **Nad wodą** lub **dnem do góry** | Płonące łuczywko przy wylocie małej probówki – charakterystyczny **dźwięk (pisk/trzask)** wybuchu mieszaniny piorunującej. |
| **$\text{O}_2$** ($32$) | $2\text{H}_2\text{O}_2 \xrightarrow{\text{MnO}_2} 2\text{H}_2\text{O} + \text{O}_2\uparrow$<br>$2\text{KMnO}_4 \xrightarrow{T} \text{K}_2\text{MnO}_4 + \text{MnO}_2 + \text{O}_2\uparrow$ | **Nad wodą** (ew. dnem do dołu) | **Rozżarzone łuczywko** (bez płomienia) włożone do probówki natychmiast **zapala się jasnym płomieniem**. |
| **$\text{Cl}_2$** ($71$) | $\text{MnO}_2 + 4\text{HCl}_{\text{(stęż.)}} \xrightarrow{T} \text{MnCl}_2 + \text{Cl}_2\uparrow + 2\text{H}_2\text{O}$<br>$2\text{KMnO}_4 + 16\text{HCl}_{\text{(stęż.)}} \to 2\text{KCl} + 2\text{MnCl}_2 + 5\text{Cl}_2\uparrow + 8\text{H}_2\text{O}$ | **Dnem do dołu** (pod wyciągiem! Ewentualnie nad nasyconym roztworem $\text{NaCl}$) | Żółtozielona barwa, ostry zapach; wilgotny **papierek jodoskrobiowy** ($\text{KI}$ + skrobia) barwi się na **granatowo**; wilgotny papierek wskaźnikowy najpierw czerwienieje, potem **odbarwia się** ($\text{HClO}$). |
| **$\text{HCl}$** ($36{,}5$) | $\text{NaCl}_{\text{(s)}} + \text{H}_2\text{SO}_{4\text{(stęż.)}} \to \text{NaHSO}_4 + \text{HCl}\uparrow$ | **Dnem do dołu** (NIE nad wodą – b. dobrze rozpuszczalny!) | Biały dym $\text{NH}_4\text{Cl}$ przy bagietce zwilżonej stęż. $\text{NH}_3\text{(aq)}$; wilgotny papierek uniwersalny czerwienieje; z $\text{AgNO}_3$ daje biały serowaty osad $\text{AgCl}$. |
| **$\text{NH}_3$** ($17$) | $2\text{NH}_4\text{Cl} + \text{Ca(OH)}_2 \xrightarrow{T} \text{CaCl}_2 + 2\text{NH}_3\uparrow + 2\text{H}_2\text{O}$ | **Dnem do góry** (NIE nad wodą! Osuszanie $\text{CaO}$ lub $\text{NaOH}$, nigdy $\text{H}_2\text{SO}_4$!) | Ostry zapach; wilgotny papierek uniwersalny barwi na **niebiesko/zielono** (odczyn zasadowy); z parami $\text{HCl}$ daje biały dym $\text{NH}_4\text{Cl}$. |
| **$\text{CO}_2$** ($44$) | $\text{CaCO}_3 + 2\text{HCl} \to \text{CaCl}_2 + \text{H}_2\text{O} + \text{CO}_2\uparrow$ | **Dnem do dołu** (słabo rozpuszczalny w wodzie) | **Gasi płonące łuczywko**; powoduje **mętnienie wody wapiennej** $\text{Ca(OH)}_2$ (biały osad $\text{CaCO}_3$ rozpuszczający się w nadmiarze $\text{CO}_2$). |
| **$\text{SO}_2$** ($64$) | $\text{Na}_2\text{SO}_3 + \text{H}_2\text{SO}_4 \to \text{Na}_2\text{SO}_4 + \text{H}_2\text{O} + \text{SO}_2\uparrow$<br>(lub $\text{Cu} + 2\text{H}_2\text{SO}_{4\text{(stęż.)}} \xrightarrow{T}$) | **Dnem do dołu** (NIE nad wodą – dobrze rozpuszczalny!) | Ostry zapach palonej siarki; wilgotny papierek uniwersalny czerwienieje; **odbarwia zakwaszony roztwór $\text{KMnO}_4$ i wodę bromową** (właściwości redukujące!). |
| **$\text{H}_2\text{S}$** ($34$) | $\text{FeS} + 2\text{HCl} \to \text{FeCl}_2 + \text{H}_2\text{S}\uparrow$ | **Dnem do dołu** (wyłącznie pod wyciągiem – silna trucizna!) | Zapach zgniłych jaj; papierek zwilżony roztworem **octanu lub azotanu(V) ołowiu(II)** natychmiast **czernieje** ($\text{Pb}^{2+} + \text{H}_2\text{S} \to \text{PbS}\downarrow + 2\text{H}^+$). |

## 4. Przykłady problemowe i obliczeniowe krok po kroku

```derivation
title: 'Przykład 1 – Bilans elektronowo-jonowy laboratoryjnego otrzymywania chloru z KMnO₄ i HCl'
intro: 'Zbilansuj równanie otrzymywania chloru na zimno ze stałego $\text{KMnO}_4$ i stężonego kwasu solnego: $\text{KMnO}_4 + \text{HCl} \to \text{KCl} + \text{MnCl}_2 + \text{Cl}_2\uparrow + \text{H}_2\text{O}$, a następnie określ, jaka część zużytego $\text{HCl}$ pełni rolę reduktora.'
task: '\text{MnO}_4^- + \text{Cl}^- + \text{H}^+ \longrightarrow \text{Mn}^{2+} + \text{Cl}_2\uparrow + \text{H}_2\text{O}'
idea: 'Mangan redukuje się w środowisku kwasowym z $+\text{VII}$ do $+\text{II}$ ($+5e^-$), a dwa jony chlorkowe utleniają się do cząsteczki $\text{Cl}_2$ ($-2e^-$). Część jonów $\text{Cl}^-$ nie zmienia stopnia utlenienia i wiąże kationy $\text{K}^+$ oraz $\text{Mn}^{2+}$.'
steps:
  - label: 'Krok 1 – Równania połówkowe'
    eq: '\text{Redukcja:}\quad \text{MnO}_4^- + 8\text{H}^+ + 5e^- \longrightarrow \text{Mn}^{2+} + 4\text{H}_2\text{O} \qquad |\cdot 2'
    op: 'Zapisujemy utlenianie jonów chlorkowych do chloru'
  - eq: '\text{Utlenianie:}\quad 2\text{Cl}^- \longrightarrow \text{Cl}_2 + 2e^- \qquad |\cdot 5'
    op: 'Wyrównujemy liczbę elektronów ($\text{NWW}(5,2)=10$) i sumujemy stronami'
  - label: 'Krok 2 – Równanie jonowe skrócone'
    eq: '2\text{MnO}_4^- + 10\text{Cl}^- + 16\text{H}^+ \longrightarrow 2\text{Mn}^{2+} + 5\text{Cl}_2\uparrow + 8\text{H}_2\text{O}'
    op: 'Dopisujemy $2\ \text{K}^+$ i $6\ \text{Cl}^-$ jako jony obserwujące, aby utworzyć $16\ \text{HCl}$ oraz sole $\text{KCl}$ i $\text{MnCl}_2$'
    why: 'Potrzeba $16\ \text{H}^+$, czyli $16\ \text{HCl}$; z $16$ jonów $\text{Cl}^-$ tylko $10$ utlenia się do $5\ \text{Cl}_2$, a $6$ tworzy $2\text{KCl}$ i $2\text{MnCl}_2$.'
  - label: 'Krok 3 – Równanie cząsteczkowe i udział HCl jako reduktora'
    eq: '2\text{KMnO}_4 + 16\text{HCl} \longrightarrow 2\text{KCl} + 2\text{MnCl}_2 + 5\text{Cl}_2\uparrow + 8\text{H}_2\text{O}'
    op: 'Obliczamy ułamek moli $\text{HCl}$ pełniących rolę reduktora'
  - eq: '\frac{n_{\text{red}}(\text{HCl})}{n_{\text{całk}}(\text{HCl})} = \frac{10}{16} = \frac{5}{8} = 62{,}5\%'
final: '2\text{KMnO}_4 + 16\text{HCl} \longrightarrow 2\text{KCl} + 2\text{MnCl}_2 + 5\text{Cl}_2\uparrow + 8\text{H}_2\text{O}'
result: 'Dokładnie $\frac{5}{8}$ ($62{,}5\%$) zużytego kwasu solnego pełni rolę reduktora, a pozostałe $\frac{3}{8}$ ($37{,}5\%$) tworzy sole $\text{KCl}$ i $\text{MnCl}_2$.'
```

```derivation
title: 'Przykład 2 – Wydajność termicznego rozkładu KMnO₄ w celu otrzymania tlenu'
intro: 'Próbkę stałego $\text{KMnO}_4$ o masie $31{,}6\ \text{g}$ ogrzewano w probówce, zbierając wydzielony tlen nad wodą. Otrzymano $1{,}792\ \text{dm}^3$ tlenu (w przeliczeniu na warunki normalne). Oblicz wydajność tej reakcji. Przyjmij $M_{\text{KMnO}_4} = 158{,}0\ \text{g/mol}$, $V_m = 22{,}4\ \text{dm}^3/\text{mol}$.'
task: 'W\ \text{rozkładu}\ 31{,}6\ \text{g}\ \text{KMnO}_4\ \text{przy}\ V_{\text{rzecz}}(\text{O}_2) = 1{,}792\ \text{dm}^3'
idea: 'Zapisz równanie rozkładu termicznego $\text{KMnO}_4$, wyznacz teoretyczną objętość $\text{O}_2$ ze stosunku molowego $2:1$ i podziel objętość rzeczywistą przez teoretyczną.'
steps:
  - label: 'Krok 1 – Równanie rozkładu termicznego'
    eq: '2\text{KMnO}_4 \xrightarrow{T} \text{K}_2\text{MnO}_4 + \text{MnO}_2 + \text{O}_2\uparrow'
    op: 'Obliczamy początkową liczbę moli $\text{KMnO}_4$'
  - eq: 'n(\text{KMnO}_4) = \frac{31{,}6\ \text{g}}{158{,}0\ \text{g/mol}} = 0{,}200\ \text{mol}'
    op: 'Wyznaczamy teoretyczną liczbę moli i objętość tlenu ($n(\text{O}_2) = \frac{1}{2}n(\text{KMnO}_4)$)'
  - label: 'Krok 2 – Objętość teoretyczna tlenu'
    eq: 'n_{\text{teor}}(\text{O}_2) = \frac{1}{2} \cdot 0{,}200\ \text{mol} = 0{,}100\ \text{mol}'
    op: 'Przeliczamy na objętość w warunkach normalnych'
  - eq: 'V_{\text{teor}}(\text{O}_2) = 0{,}100\ \text{mol} \cdot 22{,}4\ \frac{\text{dm}^3}{\text{mol}} = 2{,}24\ \text{dm}^3'
    op: 'Obliczamy wydajność reakcji $W$'
  - label: 'Krok 3 – Wydajność'
    eq: 'W = \frac{V_{\text{rzecz}}(\text{O}_2)}{V_{\text{teor}}(\text{O}_2)} \cdot 100\% = \frac{1{,}792\ \text{dm}^3}{2{,}24\ \text{dm}^3} \cdot 100\% = 80{,}0\%'
final: 'W = 80{,}0\%'
```

## 5. Ćwiczenia samodzielne

```reveal
title: 'Zadanie 1 – Wypieranie halogenków w dwóch probówkach'
prompt: 'Do dwóch probówek z bezbarwnymi wodnymi roztworami soli dodano po $2\ \text{cm}^3$ bezbarwnego cykloheksanu (tworzy górną warstwę): w probówce 1 znajduje się $\text{KBr(aq)}$, a w probówce 2 – $\text{KI(aq)}$. Następnie do probówki 1 dodano wody chlorowej ($\text{Cl}_2\text{(aq)}$), a do probówki 2 – wody bromowej ($\text{Br}_2\text{(aq)}$), po czym obie probówki energicznie wytrząśnięto. Opisz barwę górnej warstwy w każdej probówce i zapisz skrócone równania jonowe obu reakcji.'
hint: 'Porównaj aktywność par $\text{Cl}_2/\text{Br}_2$ oraz $\text{Br}_2/\text{I}_2$, a potem przypomnij sobie barwę wydzielonego fluorowca w niepolarnym cykloheksanie.'
answer: |
  - **Probówka 1 ($\text{Cl}_2 + \text{KBr}$):** chlor jest aktywniejszy od bromu, więc wypiera go z roztworu. Wydzielony brom przechodzi do górnej warstwy cykloheksanu, barwiąc ją na **pomarańczowobrunatno**:

  $$
  \text{Cl}_2 + 2\text{Br}^- \longrightarrow 2\text{Cl}^- + \text{Br}_2
  $$

  - **Probówka 2 ($\text{Br}_2 + \text{KI}$):** brom jest aktywniejszy od jodu, więc wypiera jod. Wydzielony jod przechodzi do górnej warstwy cykloheksanu, barwiąc ją na **fioletowo (purpurowo)**:

  $$
  \text{Br}_2 + 2\text{I}^- \longrightarrow 2\text{Br}^- + \text{I}_2
  $$
```

```reveal
title: 'Zadanie 2 – Otrzymywanie i osuszanie amoniaku'
prompt: 'Uczeń zaplanował otrzymywanie amoniaku przez ogrzewanie mieszaniny stałego $\text{NH}_4\text{Cl}$ z $\text{Ca(OH)}_2$. Aby osuszyć gaz, postanowił przepuścić go przez płuczkę ze stężonym $\text{H}_2\text{SO}_4$, a następnie zebrać w probówce ustawionej dnem do dołu. Wskaż **dwa błędy** w tym projekcie, uzasadnij je (w tym równaniem reakcji) i zaproponuj poprawne rozwiązanie.'
hint: 'Sprawdź charakter chemiczny amoniaku (zasadowy!) oraz porównaj masę molową $\text{NH}_3$ z masą powietrza ($29\ \text{g/mol}$).'
answer: |
  1. **Błąd 1 – użycie stężonego $\text{H}_2\text{SO}_4$ do osuszania $\text{NH}_3$:** amoniak ma charakter zasadowy i natychmiast przereaguje z kwasem siarkowym(VI), dając nielotną sól:

  $$
  2\text{NH}_3 + \text{H}_2\text{SO}_4 \longrightarrow (\text{NH}_4)_2\text{SO}_4
  $$

  *Poprawka:* amoniak należy osuszać środkiem zasadowym, np. stałym tlenkiem wapnia ($\text{CaO}$) lub granulkami $\text{NaOH}$/$\text{KOH}$.

  2. **Błąd 2 – zbieranie probówką ustawioną dnem do dołu:** masa molowa amoniaku wynosi $M(\text{NH}_3) = 17\ \text{g/mol} < 29\ \text{g/mol}$, więc $\text{NH}_3$ jest wyraźnie **lżejszy od powietrza** i natychmiast ucieknie w górę.

  *Poprawka:* amoniak należy zbierać w probówce odwróconej **dnem do góry** (i nie nad wodą, bo jest w niej bardzo dobrze rozpuszczalny).
```

```reveal
title: 'Zadanie 3 – Reakcja siarki z gorącym stężonym kwasem azotowym(V)'
prompt: 'Oblicz objętość brunatnego tlenku azotu(IV) (w warunkach normalnych), jaka wydzieli się podczas całkowitego utlenienia $3{,}20\ \text{g}$ siarki gorącym stężonym kwasem azotowym(V) zgodnie z równaniem $\text{S} + 6\text{HNO}_3 \xrightarrow{T} \text{H}_2\text{SO}_4 + 6\text{NO}_2\uparrow + 2\text{H}_2\text{O}$ ($M_{\text{S}} = 32{,}0\ \text{g/mol}$, $V_m = 22{,}4\ \text{dm}^3/\text{mol}$).'
hint: 'Zwróć uwagę na wysoki współczynnik przy $\text{NO}_2$: na $1\ \text{mol}$ siarki przypada aż $6\ \text{moli}\ \text{NO}_2$, bo siarka zmienia stopień utlenienia z $0$ na $+\text{VI}$.'
idea: 'Przelicz $3{,}20\ \text{g}$ siarki na mole, pomnóż przez $6$ (stosunek $1:6$) i pomnóż przez objętość molową $22{,}4\ \text{dm}^3/\text{mol}$.'
steps:
  - eq: 'n(\text{S}) = \frac{3{,}20\ \text{g}}{32{,}0\ \text{g/mol}} = 0{,}100\ \text{mol}'
    op: 'Wyznaczamy liczbę moli wydzielonego $\text{NO}_2$'
  - eq: 'n(\text{NO}_2) = 6 \cdot n(\text{S}) = 6 \cdot 0{,}100\ \text{mol} = 0{,}600\ \text{mol}'
    op: 'Obliczamy objętość $\text{NO}_2$ w warunkach normalnych'
  - eq: 'V(\text{NO}_2) = 0{,}600\ \text{mol} \cdot 22{,}4\ \frac{\text{dm}^3}{\text{mol}} = 13{,}44\ \text{dm}^3'
final: 'V(\text{NO}_2) = 13{,}44\ \text{dm}^3'
```

## 6. Utrwalenie – identyfikacja gazów i szeregi

```match
title: 'Połącz gaz z jego najbardziej charakterystyczną próbą identyfikacyjną'
pairs:
  - left: '$\text{O}_2$'
    right: 'Rozżarzone łuczywko zapala się jasnym płomieniem'
  - left: '$\text{H}_2\text{S}$'
    right: 'Czernienie papierka zwilżonego roztworem soli ołowiu(II) ($\text{PbS}$)'
  - left: '$\text{CO}_2$'
    right: 'Mętnienie wody wapiennej ($\text{CaCO}_3$) i gaszenie płonącego łuczywka'
  - left: '$\text{Cl}_2$'
    right: 'Granatowienie wilgotnego papierka jodoskrobiowego ($\text{KI}$ + skrobia)'
  - left: '$\text{SO}_2$'
    right: 'Odbarwianie zakwaszonego roztworu $\text{KMnO}_4$ i drażniący zapach'
  - left: '$\text{NH}_3$'
    right: 'Zasadowy odczyn na wilgotnym papierku i biały dym z parami $\text{HCl}$'
```

```order
title: 'Ułóż fluorowce w kolejności MALEJĄCEJ aktywności utleniającej'
task: 'Ustaw pierwiastki od najsilniejszego utleniacza (na górze) do najsłabszego (na dole).'
items:
  - '$\text{F}_2$ ($E^\circ = +2{,}87\ \text{V}$)'
  - '$\text{Cl}_2$ ($E^\circ = +1{,}36\ \text{V}$)'
  - '$\text{Br}_2$ ($E^\circ = +1{,}07\ \text{V}$)'
  - '$\text{I}_2$ ($E^\circ = +0{,}54\ \text{V}$)'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – niemetale, fluorowce i otrzymywanie gazów'
questions:
  - question: 'Która z poniższych reakcji w roztworze wodnym ZACHODZI samorzutnie?'
    options:
      - text: '$\text{Br}_2 + 2\text{KI} \longrightarrow 2\text{KBr} + \text{I}_2$'
        correct: true
      - text: '$\text{I}_2 + 2\text{KBr} \longrightarrow 2\text{KI} + \text{Br}_2$'
        feedback: 'Jod jest słabszym utleniaczem niż brom i nie wypiera go z bromków.'
      - text: '$\text{Br}_2 + 2\text{NaCl} \longrightarrow 2\text{NaBr} + \text{Cl}_2$'
        feedback: 'Brom leży w grupie 17. poniżej chloru, więc nie potrafi utlenić jonów $\text{Cl}^-$.'
      - text: '$\text{Cl}_2 + 2\text{NaF} \longrightarrow 2\text{NaCl} + \text{F}_2$'
        feedback: 'Fluor jest najsilniejszym utleniaczem – żaden inny fluorowiec nie wyprze go z fluorków.'
    explanation: 'Zgodnie z szeregiem aktywności $\text{F}_2 > \text{Cl}_2 > \text{Br}_2 > \text{I}_2$ brom utlenia jony jodkowe $\text{I}^-$ do wolnego jodu $\text{I}_2$.'
  - question: 'Jakie produkty powstają w reakcji żelaza ogrzewanego w atmosferze chloru oraz żelaza ogrzewanego z siarką?'
    options:
      - text: 'Z chlorem: $\text{FeCl}_3$; z siarką: $\text{FeS}$.'
        correct: true
      - text: 'Z chlorem: $\text{FeCl}_2$; z siarką: $\text{Fe}_2\text{S}_3$.'
        feedback: 'Jest dokładnie odwrotnie: silniejszy utleniacz $\text{Cl}_2$ utlenia żelazo do $+\text{III}$, a słabsza siarka do $+\text{II}$.'
      - text: 'Z chlorem: $\text{FeCl}_2$; z siarką: $\text{FeS}$.'
        feedback: '$\text{FeCl}_2$ powstaje w reakcji żelaza z $\text{HCl}$, ale nie z wolnym chlorem $\text{Cl}_2$!'
      - text: 'Z chlorem: $\text{FeCl}_3$; z siarką: $\text{Fe}_2\text{S}_3$.'
        feedback: 'Siarka jest zbyt słabym utleniaczem, aby w bezpośredniej syntezie utworzyć $\text{Fe}_2\text{S}_3$ – powstaje siarczek żelaza(II) $\text{FeS}$.'
    explanation: 'Chlor jako bardzo silny utleniacz przeprowadza żelazo na stopień $+\text{III}$ ($\text{FeCl}_3$), natomiast siarka daje siarczek żelaza(II) ($\text{FeS}$).'
  - question: 'Który zestaw zawiera WYŁĄCZNIE gazy, które można zebrać w probówce ustawionej **dnem do góry** (wyparcie powietrza w dół)?'
    options:
      - text: '$\text{H}_2$ i $\text{NH}_3$'
        correct: true
      - text: '$\text{H}_2$ i $\text{O}_2$'
        feedback: 'Tlen ma $M = 32\ \text{g/mol} > 29\ \text{g/mol}$, więc jest cięższy od powietrza.'
      - text: '$\text{NH}_3$ i $\text{HCl}$'
        feedback: 'Chlorowodór ma $M = 36{,}5\ \text{g/mol} > 29\ \text{g/mol}$ – zbieramy go dnem do dołu.'
      - text: '$\text{CO}_2$ i $\text{SO}_2$'
        feedback: 'Oba tlenki ($44$ i $64\ \text{g/mol}$) są znacznie cięższe od powietrza.'
    explanation: 'Probówkę dnem do góry stosujemy wyłącznie dla gazów lżejszych od powietrza ($M < 29\ \text{g/mol}$), czyli wśród omawianych gazów dla $\text{H}_2$ ($2\ \text{g/mol}$) i $\text{NH}_3$ ($17\ \text{g/mol}$).'
  - question: 'Jaka barwa pojawi się w górnej warstwie heksanu po dodaniu wody chlorowej do roztworu $\text{KI}$ i wstrząśnięciu probówki?'
    options:
      - text: 'Fioletowa (purpurowa)'
        correct: true
      - text: 'Pomarańczowobrunatna'
        feedback: 'Barwa pomarańczowobrunatna w warstwie niepolarnej jest charakterystyczna dla bromu $\text{Br}_2$, a tu wydziela się jod.'
      - text: 'Granatowa'
        feedback: 'Granatowe zabarwienie powstaje dopiero w fazie wodnej w obecności skrobi, a nie w czystym heksanie.'
      - text: 'Bezbarwna'
        feedback: 'Jod wyparty przez chlor świetnie rozpuszcza się w niepolarnym heksanie, barwiąc go intensywnie.'
    explanation: 'Chlor wypiera jod ($\text{Cl}_2 + 2\text{I}^- \to 2\text{Cl}^- + \text{I}_2$), a roztwór $\text{I}_2$ w rozpuszczalnikach niepolarnych (heksan, cykloheksan) ma charakterystyczną fioletową barwę.'
  - question: 'Dlaczego chlorowodór ($\text{HCl}$) otrzymujemy w laboratorium ze stałego $\text{NaCl}$ i **stężonego** $\text{H}_2\text{SO}_4$, a nie z rozcieńczonego $\text{H}_2\text{SO}_4$?'
    options:
      - text: 'Ponieważ gazowy $\text{HCl}$ jest bardzo dobrze rozpuszczalny w wodzie – w rozcieńczonym kwasie pozostałby rozpuszczony w roztworze zamiast uchodzić jako gaz.'
        correct: true
      - text: 'Ponieważ w tej reakcji stężony $\text{H}_2\text{SO}_4$ musi utlenić jony $\text{Cl}^-$ do chloru.'
        feedback: 'Stężony $\text{H}_2\text{SO}_4$ nie utlenia $\text{Cl}^-$ do $\text{Cl}_2$ – to reakcja wypierania lotnego kwasu przez kwas nielotny (bez zmian stopni utlenienia!).'
      - text: 'Ponieważ $\text{NaCl}$ nie rozpuszcza się w rozcieńczonym kwasie siarkowym(VI).'
        feedback: 'Chlorek sodu doskonale rozpuszcza się w wodnych roztworach.'
      - text: 'Ponieważ rozcieńczony $\text{H}_2\text{SO}_4$ tworzy z $\text{NaCl}$ wybuchowy gaz $\text{Cl}_2$.'
        feedback: 'Nie zachodzi tu żadna reakcja redoks.'
    explanation: 'Otrzymywanie gazowego $\text{HCl}$ opiera się na wyparciu lotnego kwasu przez nielotny stężony $\text{H}_2\text{SO}_4$ w środowisku niemal bezwodnym ($\text{NaCl}_{\text{(s)}} + \text{H}_2\text{SO}_{4\text{(stęż.)}} \to \text{NaHSO}_4 + \text{HCl}\uparrow$).'
```

```callout
kind: podsumowanie
title: 'Podsumowanie'
text: |
  - **Aktywność niemetali** maleje w dół grupy i rośnie w prawo w okresie. Dla fluorowców szereg aktywności utleniającej to $\text{F}_2 > \text{Cl}_2 > \text{Br}_2 > \text{I}_2$; bardziej aktywny wypiera słabszy z roztworu halogenku ($\text{Br}_2$ w heksanie jest pomarańczowobrunatny, a $\text{I}_2$ fioletowy).
  - **Chlor i brom** utleniają żelazo do $\text{FeX}_3$ i miedź do $\text{CuX}_2$, podczas gdy **siarka** daje $\text{FeS}$ i $\text{Cu}_2\text{S}$. Gorące stężone $\text{HNO}_3$ i $\text{H}_2\text{SO}_4$ utleniają $\text{C}$, $\text{S}$ i $\text{P}$ odpowiednio do $\text{CO}_2$, $\text{H}_2\text{SO}_4$/$\text{SO}_2$ oraz $\text{H}_3\text{PO}_4$.
  - **Dobór metody zbierania gazu:** nad wodą zbieramy gazy słabo rozpuszczalne ($\text{H}_2, \text{O}_2$); przez wyparcie powietrza dnem do góry dla $M < 29\ \text{g/mol}$ ($\text{H}_2, \text{NH}_3$) oraz dnem do dołu dla $M > 29\ \text{g/mol}$ ($\text{Cl}_2, \text{HCl}, \text{CO}_2, \text{SO}_2, \text{H}_2\text{S}$).
  - **Charakterystyczne testy:** $\text{O}_2$ – rozżarzone łuczywko; $\text{H}_2$ – pisk/trzask; $\text{CO}_2$ – woda wapienna; $\text{Cl}_2$ – papierek jodoskrobiowy; $\text{H}_2\text{S}$ – czernienie soli $\text{Pb}^{2+}$; $\text{SO}_2$ – odbarwienie $\text{KMnO}_4$/$\text{H}^+$; $\text{HCl}$ i $\text{NH}_3$ – odczyn i biały dym $\text{NH}_4\text{Cl}$.
```
