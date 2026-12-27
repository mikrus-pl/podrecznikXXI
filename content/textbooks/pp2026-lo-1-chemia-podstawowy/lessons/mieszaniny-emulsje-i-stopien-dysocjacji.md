---
title: "Układy homogeniczne i heterogeniczne, emulsje i stopień dysocjacji"
requirements: ["V.1", "VI.2"]
minutes: 45
status: recenzja
goals:
  - 'odróżnisz układy homogeniczne od heterogenicznych na podstawie wielkości rozproszonych cząstek i obserwacji,'
  - 'wyjaśnisz, czym jest emulsja, jak powstaje i jaką rolę w jej stabilizacji pełni emulgator,'
  - 'zastosujesz pojęcie stopnia dysocjacji (α) do ilościowego opisu dysocjacji elektrolitycznej,'
  - 'rozróżnisz elektrolity mocne i słabe oraz obliczysz stopień dysocjacji z liczby moli lub stężeń.'
keywords: [układ homogeniczny, układ heterogeniczny, koloid, efekt Tyndalla, emulsja, emulgator, stopień dysocjacji, elektrolit mocny, elektrolit słaby]
---

## Dlaczego majonez nie rozwarstwia się jak olej w wodzie?

W kuchni i łazience codziennie korzystasz ze skomplikowanych mieszanin: mleka, majonezu, kremów nawilżających oraz octu czy roztworu soli kuchennej. Gdy energicznie wymieszasz wodę z olejem w słoiku, po kilku minutach ciecze rozwarstwiają się na nowo. Tymczasem majonez i mleko pozostają gładkie przez wiele dni, choć również łączą wodę z tłuszczem.

Zrozumienie, jak wielkość rozproszonych drobin oraz sposób rozpadu substancji na jony kształtują właściwości mieszanin, wyjaśnia zarówno trwałość żywności i kosmetyków, jak i różną moc kwasów w organizmie oraz w laboratorium. Ta wiedza przygotuje Cię bezpośrednio do kolejnej lekcji o skali pH oraz do świadomego czytania etykiet produktów spożywczych i leków.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Ta lekcja łączy polarność cząsteczek i podział mieszanin z procesem dysocjacji elektrolitycznej. Otwórz wybraną kartę, aby odświeżyć wcześniejsze pojęcia.'
tabs:
  - label: 'Polarność wiązań i dipol wody'
    text: 'Polarna woda przyciąga substancje polarne i jonowe, lecz odpycha niepolarne oleje i tłuszcze. Tę różnicę wykorzystują cząsteczki emulgatorów.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/elektroujemnosc-polaryzacja-i-dipol
    linkLabel: 'Wróć do lekcji o polarności'
  - label: 'Dysocjacja z udziałem dipoli wody'
    text: 'Polarne cząsteczki wody otaczają jony lub rozrywają wiązania polarne, powodując rozpad elektrolitu na swobodne kationy i aniony.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-jonowe-i-dysocjacja-dipolowa
    linkLabel: 'Wróć do lekcji o dysocjacji'
  - label: 'Rozdzielanie mieszanin'
    text: 'Mieszaniny niejednorodne rozdzielamy metodami mechanicznymi, takimi jak dekantacja i sączenie, a jednorodne przez odparowanie, destylację lub chromatografię.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/planowanie-syntezy-i-rozdzial-mieszanin
    linkLabel: 'Wróć do lekcji o rozdzielaniu mieszanin'
```

## Układy homogeniczne i heterogeniczne

Mieszaniny dzielimy na **układy homogeniczne** (jednorodne) oraz **układy heterogeniczne** (niejednorodne). O przynależności do jednej z tych grup decyduje wielkość rozproszonych cząstek oraz obecność granic fazowych. Uwaga na częsty błąd: **sama przezroczystość gołym okiem nie dowodzi**, że układ jest homogeniczny, ponieważ rozcieńczony koloid wygląda klarownie, a dopiero wiązka światła ujawnia w nim dwie fazy.

- **Układ homogeniczny (roztwór właściwy)** tworzy jedną fazę, w której nie da się odróżnić składników nawet pod mikroskopem optycznym. Średnica rozproszonych drobin (jonów lub pojedynczych cząsteczek) jest mniejsza niż $1\ \text{nm}$. Przykładem jest wodny roztwór chlorku sodu ($\text{NaCl}$), powietrze lub roztwór cukru w wodzie.
- **Układ heterogeniczny** składa się z co najmniej dwóch faz oddzielonych wyraźnymi powierzchniami granicznymi. Należą tu **zawiesiny** (cząstki większe niż $100\ \text{nm}$, np. kreda w wodzie, opadające na dno i zatrzymywane na bibule). Do tej grupy należą też **emulsje** oraz **koloidy** (cząstki $1\text{–}100\ \text{nm}$, np. białko jaja w wodzie).

```scene
model: chemia/mieszanina-tyndall
title: 'Roztwór właściwy, koloid i zawiesina pod lupą trzech badań'
caption: 'Przełączaj kolejne badania (światło dzienne, laser, sączek, odstawienie) i porównaj zachowanie trzech naczyń.'
height: 490
start: steps
params: { badanie: laser }
controls:
  - id: badanie
    label: 'Rodzaj badania'
    type: choice
    options:
      - { value: oko, label: 'Światło dzienne' }
      - { value: laser, label: 'Wiązka lasera (efekt Tyndalla)' }
      - { value: saczek, label: 'Sączenie przez bibułę' }
      - { value: odstawienie, label: 'Po odstawieniu' }
steps:
  - title: 'Gołym okiem zol wygląda jak roztwór'
    text: 'W świetle dziennym roztwór soli i rozcieńczony koloid białka są klarowne. Jedynie zawiesina kredy jest wyraźnie biała i mętna.'
    focus: roztwor
    state: { badanie: oko }
  - title: 'Laser ujawnia efekt Tyndalla'
    text: 'Wąska wiązka światła przechodzi przez roztwór $\text{NaCl}$ bez śladu, ale w koloidzie białka tworzy wyraźną jasną smugę (**efekt Tyndalla**). Cząstki białka rozpraszają światło.'
    focus: koloid
    state: { badanie: laser }
  - title: 'Sączenie oddziela tylko zawiesinę'
    text: 'Ziarna kredy ($> 100\ \text{nm}$) są większe od porów bibuły filtracyjnej i zostają na sączku. Jony soli oraz mniejsze cząstki koloidu swobodnie przechodzą do przesączu.'
    focus: zawiesina
    state: { badanie: saczek }
  - title: 'Sedymentacja po odstawieniu'
    text: 'Po kilkunastu minutach ciężkie ziarna kredy opadają na dno zlewki. Roztwór właściwy oraz koloid pozostają stabilne.'
    focus: rozmiary
    state: { badanie: odstawienie }
parts:
  - id: roztwor
    name: 'Roztwór właściwy (homogeniczny)'
    text: 'Jony i małe cząsteczki ($< 1\ \text{nm}$) nie rozpraszają światła i nie opadają na dno.'
  - id: koloid
    name: 'Koloid (układ heterogeniczny)'
    text: 'Cząstki wielkości $1\text{–}100\ \text{nm}$ rozpraszają światło (efekt Tyndalla), lecz przechodzą przez zwykły sączek.'
  - id: zawiesina
    name: 'Zawiesina (układ heterogeniczny)'
    text: 'Duże ziarna ciała stałego ($> 100\ \text{nm}$) opadają na dno i zatrzymują się na bibule.'
  - id: wiazka
    name: 'Wiązka światła'
    text: 'Pozwala błyskawicznie odróżnić roztwór właściwy od koloidu.'
  - id: rozmiary
    name: 'Skala wielkości cząstek'
    text: 'Pokazuje granice $1\ \text{nm}$ i $100\ \text{nm}$ oddzielające roztwór właściwy, koloid i zawiesinę.'
```

## Jak powstaje i utrzymuje się emulsja?

**Emulsja** to układ heterogeniczny złożony z dwóch niemieszających się ze sobą cieczy, w którym jedna ciecz jest rozproszona w drugiej w postaci drobnych kropelek. Emulsja **nie jest** roztworem właściwym – tłuszcz nie rozpuszcza się w wodzie na pojedyncze cząsteczki – ani zawiesiną ciała stałego. Ciecze tworzące emulsję różnią się polarnością: jedną jest zazwyczaj polarna woda, a drugą niepolarny olej lub tłuszcz.

Gdy energicznie mieszasz wodę z olejem, rozbijasz warstwę oleju na tysiące mikroskopijnych kropelek. Taka świeża emulsja jest jednak **nietrwała**, ponieważ kropelki szybko zderzają się, zlewają ze sobą (ulegają koalescencji) i ponownie tworzą dwie osobne warstwy.

Aby emulsja była **trwała**, dodaje się do niej trzecią substancję zwaną **emulgatorem**. Cząsteczki emulgatora mają budowę dwuczęściową: posiadają fragment polarny (przyciągany przez wodę) oraz fragment niepolarny (zanurzający się w kropelce tłuszczu). Otaczają one każdą kropelkę ochronną otoczką i uniemożliwiają ich ponowne zlewanie.

```steps
title: 'Dwa główne typy emulsji w życiu codziennym'
steps:
  - icon: '🥛'
    title: 'Emulsja typu olej w wodzie (O/W)'
    text: 'Kropelki tłuszczu są rozproszone w ciągłej fazie wodnej. Przykładem jest **mleko** (emulgatorem są białka mleka, m.in. kazeina), śmietana, majonez (emulgatorem jest lecytyna z żółtka jaja) oraz lekkie kremy nawilżające.'
  - icon: '🧈'
    title: 'Emulsja typu woda w oleju (W/O)'
    text: 'Drobne kropelki wody są zawieszone w ciągłej fazie tłuszczowej. Przykładem jest **masło**, margaryna oraz tłuste kremy ochronne do twarzy i rąk.'
done: 'Rozumiem budowę emulsji i rolę emulgatora'
```

## Stopień dysocjacji elektrolitycznej ($\alpha$)

Kiedy rozpuszczasz w wodzie dwa różne kwasy o takim samym stężeniu, na przykład kwas solny ($\text{HCl}$) i kwas octowy ($\text{CH}_3\text{COOH}$), ich roztwory różnią się przewodnictwem elektrycznym. Roztwór $\text{HCl}$ przewodzi prąd znakomicie, a roztwór kwasu octowego znacznie słabiej.

Dzieje się tak dlatego, że w kwasie solnym niemal **wszystkie** cząsteczki rozpadły się na jony $\text{H}^+$ i $\text{Cl}^-$. W kwasie octowym na jony rozpada się tylko niewielki ułamek cząsteczek, a zdecydowana większość pozostaje w wodzie w postaci obojętnych cząsteczek $\text{CH}_3\text{COOH}$.

```callout
kind: definicja
title: 'Stopień dysocjacji elektrolitycznej (α)'
text: '**Stopień dysocjacji ($\alpha$)** to stosunek liczby moli (lub cząsteczek) elektrolitu, które uległy rozpadowi na jony, do całkowitej liczby moli (lub cząsteczek) elektrolitu wprowadzonych do roztworu.'
```

Nie myl stopnia dysocjacji z rozpuszczalnością ani ze stężeniem roztworu. Substancja może doskonale rozpuszczać się w wodzie, jak kwas octowy lub cukier, a mimo to mieć bardzo niski albo zerowy stopień dysocjacji.

Stopień dysocjacji wyrażamy jako ułamek z przedziału od $0$ do $1$ albo w procentach (od $0\%$ do $100\%$):

$$
\alpha = \frac{n_{\text{zdysocjowane}}}{n_{\text{wprowadzone}}} \cdot 100\% = \frac{C_{\text{zdysocjowane}}}{C_0} \cdot 100\%
$$

Na podstawie wartości stopnia dysocjacji dzielimy substancje rozpuszczalne w wodzie na dwie główne grupy.

- **Elektrolity mocne** ($\alpha$ bliskie $100\%$ – niemal całkowity rozpad na jony, zapisujemy pojedynczą strzałką $\to$): należą tu m.in. $\text{HCl}$, $\text{HNO}_3$, $\text{H}_2\text{SO}_4$, $\text{NaOH}$, $\text{KOH}$ oraz większość rozpuszczalnych soli.
- **Elektrolity słabe** (małe wartości $\alpha$, zwykle poniżej kilku procent – rozpad częściowy i odwracalny, zapisujemy strzałkami równowagi $\rightleftharpoons$): należą tu m.in. $\text{CH}_3\text{COOH}$, $\text{H}_2\text{CO}_3$, $\text{H}_2\text{S}$ oraz $\text{NH}_3 \cdot \text{H}_2\text{O}$.

```scene
model: chemia/dysocjacja
title: 'Rozpad cząsteczek na jony w wodzie – mocne i słabe elektrolity'
caption: 'Przełączaj związki oraz stan rozpadu w wodzie. Porównaj strzałkę jednokierunkową w mocnych elektrolitach z równowagą w kwasie octowym i brakiem rozpuszczania osadu Cu(OH)₂.'
height: 490
start: steps
params: { zwiazek: hcl, rozpad: true, jony: true, rownanie: true }
controls:
  - id: zwiazek
    label: Substancja
    type: choice
    options:
      - { value: hcl, label: 'HCl (kwas mocny)' }
      - { value: hno3, label: 'HNO₃ (kwas mocny)' }
      - { value: ch3cooh, label: 'CH₃COOH (kwas słaby)' }
      - { value: naoh, label: 'NaOH (zasada mocna)' }
      - { value: cuoh2, label: 'Cu(OH)₂ (nierozpuszczalny)' }
  - id: rozpad
    label: 'Wprowadź do wody'
    type: toggle
    value: true
steps:
  - title: 'Kwas solny – elektrolit mocny'
    text: 'Chlorowodór w wodzie dysocjuje praktycznie w $100\%$ ($\alpha \approx 100\%$). Każda cząsteczka rozpada się na kation $\text{H}^+$ i anion $\text{Cl}^-$.'
    focus: rownanie
    state: { zwiazek: hcl, rozpad: true, jony: true, rownanie: true }
  - title: 'Kwas octowy – elektrolit słaby'
    text: 'W roztworze kwasu octowego o stężeniu $0{,}1\ \text{mol/dm}^3$ dysocjuje zaledwie około $1{,}3\%$ cząsteczek ($\alpha \approx 1{,}3\%$). Pozostałe cząsteczki pływają w wodzie niezdysocjowane.'
    focus: wodor
    state: { zwiazek: ch3cooh, rozpad: true, jony: true, rownanie: true }
  - title: 'Wodorotlenek sodu – zasada mocna'
    text: 'Kryształ $\text{NaOH}$ w wodzie rozpada się całkowicie na jony $\text{Na}^+$ i $\text{OH}^-$. Jest to silny elektrolit.'
    focus: grupa-oh
    state: { zwiazek: naoh, rozpad: true, jony: true, rownanie: true }
  - title: 'Nierozpuszczalny wodorotlenek nie tworzy roztworu zasady'
    text: 'Wodorotlenek miedzi(II) opada na dno jako niebieski osad. Brak swobodnych jonów w roztworze oznacza brak dysocjacji.'
    focus: osad
    state: { zwiazek: cuoh2, rozpad: true, jony: true, rownanie: true }
parts:
  - id: wodor
    name: 'Kationy wodorowe H⁺'
    text: 'Jony powstające po oderwaniu atomu wodoru kwasowego podczas dysocjacji kwasu.'
  - id: reszta
    name: 'Anion reszty kwasowej'
    text: 'Ujemnie naładowany fragment cząsteczki pozostający po oderwaniu kationów $\text{H}^+$.'
  - id: grupa-oh
    name: 'Aniony wodorotlenkowe OH⁻'
    text: 'Jony uwalniane podczas dysocjacji rozpuszczalnych wodorotlenków (zasad).'
  - id: osad
    name: 'Osad nierozpuszczalnego wodorotlenku'
    text: 'Substancja praktycznie nierozpuszczalna w wodzie pozostaje w fazie stałej na dnie naczynia.'
  - id: rownanie
    name: 'Równanie dysocjacji'
    text: 'Zapis przemiany z udziałem wody; pojedyncza strzałka oznacza elektrolit mocny, a podwójna – słaby.'
```

```derivation
title: 'Przykład 1: Obliczanie stopnia dysocjacji słabego kwasu'
intro: 'Dane: w roztworze przygotowanym z $n_0 = 0{,}20\ \text{mol}$ kwasu octowego ($\text{CH}_3\text{COOH}$) dysocjacji uległo $n_{\text{zdys}} = 0{,}0040\ \text{mol}$ tego kwasu. Szukane: stopień dysocjacji $\alpha$ wyrażony w procentach.'
idea: 'Dzielimy liczbę moli cząsteczek zdysocjowanych przez całkowitą liczbę moli kwasu wprowadzonego do wody i mnożymy wynik przez $100\%$.'
steps:
  - eq: '\alpha = \frac{n_{\text{zdysocjowane}}}{n_{\text{wprowadzone}}} \cdot 100\%'
    op: 'Zapisujemy definicję stopnia dysocjacji'
    why: 'Wzór bezpośrednio pokazuje, jaka część początkowej liczby cząsteczek rozpadła się na jony.'
  - eq: '\alpha = \frac{0{,}0040\ \text{mol}}{0{,}20\ \text{mol}} \cdot 100\%'
    op: 'Podstawiamy dane z zadania'
    why: 'Jednostki moli w liczniku i mianowniku skracają się.'
  - eq: '\alpha = 0{,}020 \cdot 100\% = 2{,}0\%'
    op: 'Obliczamy wynik w procentach'
    why: 'Z każdych $100$ cząsteczek kwasu octowego w tym roztworze tylko $2$ cząsteczki rozpadły się na jony.'
final: '\alpha = 2{,}0\%'
result: 'Stopień dysocjacji kwasu octowego w tym roztworze wynosi **$2{,}0\%$** – jest to słaby elektrolit.'
```

```reveal
title: 'Zadanie do przećwiczenia: Ile moli jonów H⁺ powstało w roztworze?'
prompt: 'W $1\ \text{dm}^3$ wodnego roztworu słabego kwasu jednoprotonowego $\text{HA}$ o stężeniu początkowym $C_0 = 0{,}50\ \text{mol/dm}^3$ stopień dysocjacji wynosi $\alpha = 4{,}0\%$. Oblicz stężenie jonów $\text{H}^+$ w tym roztworze.'
hint: 'Każda zdysocjowana cząsteczka kwasu $\text{HA}$ daje dokładnie jeden jon $\text{H}^+$, więc $[\text{H}^+] = C_{\text{zdys}} = C_0 \cdot \alpha$ (po zamianie procentów na ułamek dziesiętny).'
steps:
  - eq: '\alpha = 4{,}0\% = 0{,}040'
    op: 'Zamieniamy stopień dysocjacji z procentów na ułamek dziesiętny'
    why: 'Ułamek $0{,}040$ oznacza, że cztery setne wszystkich cząsteczek uległy dysocjacji.'
  - eq: '[\text{H}^+] = C_{\text{zdys}} = C_0 \cdot \alpha = 0{,}50\ \text{mol/dm}^3 \cdot 0{,}040'
    op: 'Mnożymy stężenie początkowe przez stopień dysocjacji'
    why: 'Z równania $\text{HA} \rightleftharpoons \text{H}^+ + \text{A}^-$ wynika, że stężenie jonów $\text{H}^+$ jest równe stężeniu zdysocjowanej części kwasu.'
  - eq: '[\text{H}^+] = 0{,}020\ \text{mol/dm}^3'
    op: 'Wykonujemy mnożenie'
    why: 'Otrzymujemy rzeczywiste stężenie kationów wodorowych obecnych w roztworze.'
final: '[\text{H}^+] = 0{,}020\ \text{mol/dm}^3'
result: 'Stężenie jonów wodorowych w tym roztworze wynosi **$0{,}020\ \text{mol/dm}^3$**.'
```

```scene
model: chemia/rozpad-elektrolitu
title: Czy po rozpadzie par liczymy wszystkie drobiny?
experiment: Rozdziel pięć par. Dlaczego stopień dysocjacji wynosi 50%, mimo że widzisz już piętnaście drobin?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: slider
    label: Rozpadło się
    min: 0
    max: 10
    step: 1
    value: 0
steps:
  - title: Punkt odniesienia
    text: Na początku było dziesięć cząsteczek AB. Zapisz tę liczbę. To mianownik ułamka.
    state:
      wartosc: 0
  - title: Trzy rozpady
    text: Trzy cząsteczki rozpadły się na jony A⁺ i B⁻. W liczniku wpisujesz trzy, choć powstało sześć jonów.
    state:
      wartosc: 3
  - title: Pełna dysocjacja
    text: Każda z dziesięciu cząsteczek uległa rozpadowi. Stopień dysocjacji osiągnął jeden.
    state:
      wartosc: 10
```

## Sprawdź się

```quiz
title: 'Mieszaniny, emulsje i stopień dysocjacji'
questions:
  - question: 'Przez dwie przezroczyste zlewki przepuszczono wiązkę lasera. W pierwszej zlewce promień pozostał niewidoczny, a w drugiej pojawiła się wyraźna świecąca smuga. Jakie układy znajdują się w tych zlewkach?'
    options:
      - text: 'W pierwszej jest zawiesina, a w drugiej roztwór właściwy.'
        feedback: 'Zawiesina jest mętna i blokuje światło, a roztwór właściwy nie wykazuje efektu Tyndalla.'
      - text: 'W pierwszej jest roztwór właściwy (homogeniczny), a w drugiej koloid (heterogeniczny).'
        correct: true
      - text: 'W obu zlewkach znajdują się roztwory właściwe o różnym stężeniu.'
        feedback: 'Roztwór właściwy nie rozprasza światła niezależnie od stężenia.'
      - text: 'W pierwszej jest koloid, a w drugiej emulsja wody w oleju.'
        feedback: 'To koloid daje wyraźną smugę (efekt Tyndalla), a emulsja jest mętna.'
    explanation: 'Rozpraszanie światła przez cząstki o rozmiarach $1\text{–}100\ \text{nm}$ to efekt Tyndalla, charakterystyczny dla koloidów.'

  - question: 'Jaką funkcję pełni lecytyna z żółtka jaja podczas przygotowywania majonezu z oleju i wody z octem?'
    options:
      - text: 'Rozpuszcza olej w wodzie, tworząc roztwór właściwy.'
        feedback: 'Olej nadal pozostaje w osobnych kropelkach – majonez jest emulsją, a nie roztworem właściwym.'
      - text: 'Działa jako emulgator, który stabilizuje kropelki oleju w wodzie i zapobiega rozwarstwieniu emulsji.'
        correct: true
      - text: 'Powoduje natychmiastowe wytrącenie osadu białka.'
        feedback: 'Wytrącenie osadu zniszczyłoby jednolitą konsystencję majonezu.'
      - text: 'Zwiększa temperaturę wrzenia oleju.'
        feedback: 'Rola lecytyny polega na działaniu powierzchniowo czynnym na granicy fazy olejowej i wodnej.'
    explanation: 'Emulgator otacza kropelki fazy rozproszonej warstwą ochronną, dzięki czemu emulsja staje się trwała i nie rozwarstwia się.'

  - question: 'Do wody wprowadzono $500$ cząsteczek pewnego kwasu, z czego na jony rozpadło się $15$ cząsteczek. Ile wynosi stopień dysocjacji $\alpha$ tego kwasu?'
    options:
      - text: '$15\%$'
        feedback: 'Liczba $15$ to liczba zdysocjowanych cząsteczek z $500$, a nie ze $100$.'
      - text: '$3{,}0\%$'
        correct: true
      - text: '$0{,}030\%$'
        feedback: 'Ułamek dziesiętny to $0{,}030$, co po pomnożeniu przez $100\%$ daje $3{,}0\%$.'
      - text: '$33{,}3\%$'
        feedback: 'Odwrócono licznik z mianownikiem.'
    explanation: 'Obliczamy $\alpha = \frac{15}{500} \cdot 100\% = 0{,}030 \cdot 100\% = 3{,}0\%$.'

  - question: 'Która z poniższych par zawiera wyłącznie elektrolity mocne (dysocjujące w wodzie niemal w $100\%$)?'
    options:
      - text: '$\text{CH}_3\text{COOH}$ i $\text{H}_2\text{CO}_3$'
        feedback: 'Zarówno kwas octowy, jak i kwas węglowy są słabymi elektrolitami.'
      - text: '$\text{HCl}$ i $\text{NaOH}$'
        correct: true
      - text: '$\text{H}_2\text{S}$ i $\text{NH}_3 \cdot \text{H}_2\text{O}$'
        feedback: 'Siarkowodór i woda amoniakalna to słabe elektrolity.'
      - text: '$\text{Cu(OH)}_2$ i $\text{H}_2\text{CO}_3$'
        feedback: '$\text{Cu(OH)}_2$ jest praktycznie nierozpuszczalny w wodzie, a $\text{H}_2\text{CO}_3$ jest słabym kwasem.'
    explanation: 'Kwas chlorowodorowy ($\text{HCl}$) i wodorotlenek sodu ($\text{NaOH}$) są klasycznymi elektrolitami mocnymi.'
```

## Podsumowanie

- **Układy homogeniczne** (roztwory właściwe, cząstki $< 1\ \text{nm}$) tworzą jedną fazę i nie rozpraszają światła; **układy heterogeniczne** (koloidy $1\text{–}100\ \text{nm}$ z efektem Tyndalla, zawiesiny $> 100\ \text{nm}$ i emulsje) mają wyraźne granice faz.
- **Emulsja** powstaje przez rozproszenie kropelek jednej cieczy w drugiej, niemieszającej się z nią cieczy; jej trwałość zapewnia **emulgator** (np. lecytyna w majonezie lub białka w mleku).
- **Stopień dysocjacji** $\alpha = \frac{n_{\text{zdys}}}{n_{\text{wpr}}} \cdot 100\%$ określa ilościowo, jaka część elektrolitu rozpadła się w wodzie na jony.
- **Elektrolity mocne** dysocjują niemal w $100\%$, natomiast w roztworach **elektrolitów słabych** dominują niezdysocjowane cząsteczki.
